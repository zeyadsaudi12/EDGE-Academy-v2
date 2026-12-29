const Course = require('../models/course.model');
const Video = require('../models/video.model');
const User = require('../../../models/user.model');
const Teacher = require('../../teachers/models/teacher.model');
const Code = require('../../../models/code.model');
const mongoose = require('mongoose');
const { cloudinary } = require('../../../middleware/upload');
const { getAudienceType, matchesStudentAudience, matchesStudentVideo } = require('../../../utils/studentAudience');
const { isContentAccessBlocked } = require('../../../utils/contentAccess');

const isTrue = value => value === true || value === 1 || value === '1' || value === 'true';
const hasValidCourseId = id => mongoose.Types.ObjectId.isValid(id);
const cleanText = value => String(value || '').trim();

function audienceMatchesStudent(user, content) {
    return matchesStudentAudience(user, content);
}

async function resolveAudience(body, teacherId) {
    const teacher = teacherId && mongoose.Types.ObjectId.isValid(String(teacherId))
        ? await Teacher.findById(teacherId).select('name providerType organization subjectAr').lean()
        : null;
    const providerType = teacher?.providerType || (['teacher', 'professor', 'company'].includes(body.providerType) ? body.providerType : 'teacher');
    const defaultAudience = providerType === 'professor' ? 'university'
        : providerType === 'company' ? 'professional' : 'school';
    const audienceType = ['school', 'university', 'professional'].includes(body.audienceType)
        ? body.audienceType : defaultAudience;
    return {
        providerType,
        audienceType,
        university: '',
        organization: cleanText(body.organization) || cleanText(teacher?.organization) || (providerType === 'company' ? cleanText(teacher?.name) : ''),
        specialty: cleanText(body.specialty) || cleanText(teacher?.subjectAr)
    };
}

function parseCoursePrice(value) {
    if (value === undefined || value === null || String(value).trim() === '') {
        return { valid: true, price: null };
    }
    const price = Number(value);
    return Number.isFinite(price) && price >= 0
        ? { valid: true, price }
        : { valid: false, price: null };
}

async function attachCourseAccessInfo(courses) {
    const list = Array.isArray(courses) ? courses : [courses];
    const legacyZeroPriceIds = list
        .filter(course => Number(course.price) === 0 && course.requiresCode == null)
        .map(course => course._id);
    const codedCourseIds = legacyZeroPriceIds.length
        ? await Code.distinct('videoId', { videoId: { $in: legacyZeroPriceIds } })
        : [];
    const codedCourseIdSet = new Set(codedCourseIds.map(String));

    list.forEach(course => {
        if (course.requiresCode == null) {
            course.requiresCode = Number(course.price) === 0 && codedCourseIdSet.has(String(course._id));
        }
        course.isFreeOpen = course.requiresCode !== true && (course.price == null || Number(course.price) === 0);
    });
    return Array.isArray(courses) ? list : list[0];
}

function extractCloudinaryPublicId(url) {
    if (!url || !url.includes('cloudinary.com')) return null;
    try {
        const parts = url.split('/');
        const uploadIndex = parts.indexOf('upload');
        if (uploadIndex === -1) return null;
        let startIdx = uploadIndex + 1;
        if (parts[startIdx] && /^v\d+$/.test(parts[startIdx])) startIdx++;
        const fileWithExt = parts.slice(startIdx).join('/');
        return fileWithExt.replace(/\.[^/.]+$/, '');
    } catch (e) {
        return null;
    }
}

// GET /api/courses
exports.getCourses = async (req, res, next) => {
    try {
        const includeHidden = req.query.includeHidden === 'true' && req.user?.role === 'admin';
        let courses = await Course.find(includeHidden ? {} : { hidden: { $ne: true } })
            .sort({ createdAt: -1 })
            .lean();
        await attachCourseAccessInfo(courses);

        courses = courses.filter(course => audienceMatchesStudent(req.user, course));

        // The old implementation did two database requests *per course*
        // (video count + teacher lookup), which made the catalogue take many
        // seconds to load. Fetch the needed teachers and video counts once.
        const courseIds = courses.map(course => String(course._id));
        const teacherIds = [...new Set(courses
            .map(course => String(course.teacherId || ''))
            .filter(teacherId => mongoose.Types.ObjectId.isValid(teacherId)))];

        const [teachers, videoCounts, subscriberCounts] = await Promise.all([
            teacherIds.length
                ? Teacher.find(includeHidden ? { _id: { $in: teacherIds } } : {
                    _id: { $in: teacherIds }, hidden: { $ne: true }
                }).select('name imagePath subjectAr').lean()
                : [],
            courseIds.length
                ? Video.aggregate([
                    { $match: { courseId: { $in: courseIds } } },
                    { $group: { _id: '$courseId', count: { $sum: 1 } } }
                ])
                : [],
            courseIds.length
                ? User.aggregate([
                    { $match: { role: 'student', 'subscribedCourses.courseId': { $in: courseIds } } },
                    { $unwind: '$subscribedCourses' },
                    { $match: { 'subscribedCourses.courseId': { $in: courseIds } } },
                    { $group: { _id: { courseId: '$subscribedCourses.courseId', studentId: '$_id' } } },
                    { $group: { _id: '$_id.courseId', count: { $sum: 1 } } }
                ])
                : []
        ]);

        const teachersById = new Map(teachers.map(teacher => [String(teacher._id), teacher]));
        const videoCountsByCourseId = new Map(videoCounts.map(row => [String(row._id), row.count]));
        const subscriberCountsByCourseId = new Map(subscriberCounts.map(row => [String(row._id), row.count]));

        // Public users must not receive courses that belong to a hidden or
        // deleted teacher. Admins retain the full catalogue view.
        if (!includeHidden) {
            courses = courses.filter(course => !course.teacherId || teachersById.has(String(course.teacherId)));
        }

        courses.forEach(course => {
            course.videoCount = videoCountsByCourseId.get(String(course._id)) || 0;
            course.subscriberCount = subscriberCountsByCourseId.get(String(course._id)) || 0;
            const teacher = teachersById.get(String(course.teacherId));
            if (teacher) {
                course.teacherName = teacher.name;
                course.teacherImage = teacher.imagePath;
                course.teacherSubject = teacher.subjectAr;
            }
        });
        res.json(courses);
    } catch (err) {
        next(err);
    }
};

// GET /api/courses/:id
exports.getCourseById = async (req, res, next) => {
    try {
        if (!hasValidCourseId(req.params.id)) {
            return res.status(400).json({ success: false, message: 'معرف الكورس غير صالح' });
        }
        const course = await Course.findById(req.params.id).lean();
        if (!course) return res.status(404).json({ success: false, message: 'الكورس غير موجود' });
        if (isContentAccessBlocked(req.user, { courseId: course._id })) {
            return res.status(403).json({ success: false, message: 'تم إيقاف الوصول إلى هذا الكورس لهذا الطالب من الإدارة.' });
        }
        await attachCourseAccessInfo(course);
        const isAdminCatalogue = req.query.includeHidden === 'true' && req.user?.role === 'admin';
        if (course.hidden && !isAdminCatalogue) {
            return res.status(404).json({ success: false, message: 'الكورس غير موجود' });
        }
        if (!audienceMatchesStudent(req.user, course)) {
            return res.status(403).json({ success: false, message: 'هذا الكورس غير متاح لبيانات دراستك.' });
        }

        if (course.teacherId && mongoose.Types.ObjectId.isValid(course.teacherId)) {
            const teacher = await Teacher.findById(course.teacherId).lean();
            if (teacher && teacher.hidden && !isAdminCatalogue) {
                return res.status(404).json({ success: false, message: 'الكورس غير موجود' });
            }
            if (teacher) {
                course.teacherName = teacher.name;
                course.teacherImage = teacher.imagePath;
                course.teacherSubject = teacher.subjectAr;
            }
        }

        const videos = await Video.find({ courseId: req.params.id, hidden: { $ne: true } }).sort({ createdAt: 1 }).lean();
        // Do not expose stream/document URLs from the public course endpoint.
        course.videos = videos
            .filter(video => matchesStudentVideo(req.user, video, course))
            .map(({ link, videoPath, bookletFiles, homeworkFiles, ...safeVideo }) => safeVideo);
        course.videoCount = videos.length;

        res.json({ success: true, course });
    } catch (err) {
        next(err);
    }
};

// POST /api/courses
exports.createCourse = async (req, res, next) => {
    try {
        const { title, description, price, teacherId, grades, hidden } = req.body;
        const parsedPrice = parseCoursePrice(price);
        if (!parsedPrice.valid) return res.status(400).json({ success: false, message: 'سعر الكورس غير صالح' });
        const imagePath = req.file ? req.file.path : '';
        const rawGrades = req.body['grades[]'] || grades;
        const gradesArr = Array.isArray(rawGrades) ? rawGrades : (rawGrades ? rawGrades.split(',').map(s => s.trim()) : []);
        const audience = await resolveAudience(req.body, teacherId);
        if (audience.audienceType !== 'school') gradesArr.length = 0;
        const course = new Course({
            title,
            description: description || '',
            price: parsedPrice.price,
            requiresCode: parsedPrice.price === 0,
            teacherId: teacherId || null,
            grades: gradesArr,
            ...audience,
            imagePath,
            hidden: isTrue(hidden)
        });

        await course.save();
        res.status(201).json({ success: true, message: 'تم إنشاء الكورس بنجاح', course });
    } catch (err) {
        next(err);
    }
};

// PUT /api/courses/:id
exports.updateCourse = async (req, res, next) => {
    try {
        if (!hasValidCourseId(req.params.id)) {
            return res.status(400).json({ success: false, message: 'معرف الكورس غير صالح' });
        }
        const { title, description, price, teacherId, grades, hidden } = req.body;
        const updateData = {};
        if (title !== undefined) updateData.title = title;
        if (description !== undefined) updateData.description = description;
        if (price !== undefined) {
            const parsedPrice = parseCoursePrice(price);
            if (!parsedPrice.valid) return res.status(400).json({ success: false, message: 'سعر الكورس غير صالح' });
            updateData.price = parsedPrice.price;
            updateData.requiresCode = parsedPrice.price === 0;
        }
        if (teacherId !== undefined) {
            updateData.teacherId = teacherId;
            const teacher = teacherId && mongoose.Types.ObjectId.isValid(String(teacherId))
                ? await Teacher.findById(teacherId).select('providerType').lean() : null;
            updateData.providerType = teacher?.providerType || 'teacher';
        }
        if (req.body.audienceType !== undefined) {
            const previous = await Course.findById(req.params.id).lean();
            const audience = await resolveAudience(req.body, teacherId !== undefined ? teacherId : previous?.teacherId);
            for (const field of ['organization', 'specialty']) {
                if (req.body[field] === undefined && previous?.[field]) audience[field] = previous[field];
            }
            Object.assign(updateData, audience);
            if (audience.audienceType !== 'school') updateData.grades = [];
        }
        const rawGrades = req.body['grades[]'] || grades;
        if (rawGrades !== undefined) updateData.grades = Array.isArray(rawGrades) ? rawGrades : rawGrades.split(',').map(s => s.trim());
        if (updateData.audienceType && updateData.audienceType !== 'school') updateData.grades = [];
        if (hidden !== undefined) updateData.hidden = isTrue(hidden);

        if (req.file) {
            updateData.imagePath = req.file.path;
            try {
                const oldCourse = await Course.findById(req.params.id);
                if (oldCourse && oldCourse.imagePath) {
                    const publicId = extractCloudinaryPublicId(oldCourse.imagePath);
                    if (publicId) await cloudinary.uploader.destroy(publicId);
                }
            } catch (err) {
                console.error('Error deleting old course image from Cloudinary:', err);
            }
        }

        const updated = await Course.findByIdAndUpdate(req.params.id, updateData, { new: true });
        res.json({ success: true, message: 'تم تحديث الكورس بنجاح', course: updated });
    } catch (err) {
        next(err);
    }
};

// DELETE /api/courses/:id
exports.deleteCourse = async (req, res, next) => {
    try {
        if (!hasValidCourseId(req.params.id)) {
            return res.status(400).json({ success: false, message: 'معرف الكورس غير صالح' });
        }
        const course = await Course.findById(req.params.id);
        if (course && course.imagePath) {
            try {
                const publicId = extractCloudinaryPublicId(course.imagePath);
                if (publicId) await cloudinary.uploader.destroy(publicId);
            } catch (err) {
                console.error('Error deleting course image from Cloudinary:', err);
            }
        }

        await Course.findByIdAndDelete(req.params.id);
        await Video.updateMany({ courseId: req.params.id }, { $set: { courseId: '' } });
        res.json({ success: true, message: 'تم حذف الكورس بنجاح' });
    } catch (err) {
        next(err);
    }
};

// GET /api/courses/:id/videos?userId=xxx  → فيديوهات الكورس مع حالة الفتح لطالب معين
exports.getCourseVideosForStudent = async (req, res, next) => {
    try {
        if (!hasValidCourseId(req.params.id)) {
            return res.status(400).json({ success: false, message: 'معرف الكورس غير صالح' });
        }
        const course = await Course.findById(req.params.id).lean();
        if (!course) return res.status(404).json({ success: false, message: 'الكورس غير موجود' });
        if (isContentAccessBlocked(req.user, { courseId: course._id })) {
            return res.status(403).json({ success: false, message: 'تم إيقاف الوصول إلى هذا الكورس لهذا الطالب من الإدارة.' });
        }
        await attachCourseAccessInfo(course);
        if (!audienceMatchesStudent(req.user, course)) {
            return res.status(403).json({ success: false, message: 'هذا الكورس متاح للطلاب الجامعيين فقط.' });
        }
        if (course.teacherId && mongoose.Types.ObjectId.isValid(course.teacherId)) {
            const teacher = await Teacher.findById(course.teacherId).select('hidden').lean();
            if (teacher && teacher.hidden) return res.status(404).json({ success: false, message: 'الكورس غير موجود' });
        }

        // Hidden lectures are management-only and must never be sent to the
        // student course page.  Previously they were returned by this endpoint
        // and could be displayed by anyone who knew the course URL.
        const videos = (await Video.find({ courseId: req.params.id, hidden: { $ne: true } })
            .sort({ releaseAfterDays: 1, createdAt: 1 })
            .lean())
            .filter(video => matchesStudentVideo(req.user, video, course));

        const effectiveUserId = req.user?._id;
        const userId = effectiveUserId ? String(effectiveUserId) : null;
        let purchasedAt = null;
        let isEnrolled = false;

        // Some local admin sessions use a display identifier (for example
        // "admin-master-id") rather than a MongoDB ObjectId.  Do not pass
        // those values to findById, which would otherwise throw a CastError.
        if (userId && mongoose.Types.ObjectId.isValid(userId)) {
            const user = await User.findById(userId).lean();
            if (user && user.role === 'student' && getAudienceType(course) === 'school' && user.grade && Array.isArray(course.grades) && course.grades.length > 0 && !course.grades.includes(user.grade)) {
                return res.status(403).json({ success: false, message: 'هذا الكورس غير متاح لصفك الدراسي.' });
            }
            if (user && !audienceMatchesStudent(user, course)) {
                return res.status(403).json({ success: false, message: 'هذا الكورس غير متاح لبيانات دراستك.' });
            }
            if (user && user.subscribedCourses) {
                const enrollment = user.subscribedCourses.find(e => String(e.courseId) === String(req.params.id));
                if (enrollment) {
                    purchasedAt = new Date(enrollment.purchasedAt);
                    isEnrolled = true;
                }
            }
        }

        const now = new Date();
        const isAdmin = req.user?.role === 'admin';
        const accessStartedAt = isEnrolled && purchasedAt
            ? purchasedAt
            : (isAdmin ? new Date(course.createdAt || now) : null);
        const videosWithStatus = videos.map(v => {
            const accessBlocked = isContentAccessBlocked(req.user, { videoId: v._id, courseId: v.courseId });
            let isUnlocked = false;
            let unlocksAt = null;
            let daysRemaining = null;

            if (accessStartedAt && !accessBlocked) {
                const unlockDate = new Date(accessStartedAt);
                unlockDate.setDate(unlockDate.getDate() + (v.releaseAfterDays || 0));
                isUnlocked = now >= unlockDate;
                unlocksAt = unlockDate.toISOString();
                if (!isUnlocked) {
                    daysRemaining = Math.ceil((unlockDate - now) / (1000 * 60 * 60 * 24));
                }
            }

            return {
                _id: v._id,
                title: v.title,
                imagePath: v.imagePath,
                releaseAfterDays: v.releaseAfterDays || 0,
                isUnlocked,
                accessBlocked,
                unlocksAt,
                daysRemaining,
                // البيانات التالية فقط للفيديوهات المفتوحة
                ...(isUnlocked ? { link: v.link, videoPath: v.videoPath, examLink: v.examLink } : {})
            };
        });

        res.json({ success: true, course, videos: videosWithStatus, isEnrolled, isOpen: course.isFreeOpen });
    } catch (err) {
        next(err);
    }
};

// POST /api/courses/:id/buy  → التسجيل في كورس مجاني فقط
exports.subscribeToCourse = async (req, res, next) => {
    let session;
    try {
        const effectiveUserId = req.user?._id;
        const userId = effectiveUserId ? String(effectiveUserId) : null;
        const courseId = req.params.id;
        const paymentMethod = String(req.body?.paymentMethod || '');

        if (!mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json({ success: false, message: 'معرف مستخدم غير صالح' });
        }
        if (req.user?.role !== 'student') {
            return res.status(403).json({ success: false, message: 'الاشتراك في الكورسات متاح لحسابات الطلاب فقط.' });
        }
        if (!hasValidCourseId(courseId)) {
            return res.status(400).json({ success: false, message: 'معرف الكورس غير صالح' });
        }

        session = await mongoose.startSession();
        let result;
        await session.withTransaction(async () => {
            const course = await Course.findOne({ _id: courseId, hidden: { $ne: true } }).session(session);
            if (!course) throw Object.assign(new Error('الكورس غير موجود'), { statusCode: 404 });

            const user = await User.findOne({ _id: userId, role: 'student' }).session(session);
            if (!user) throw Object.assign(new Error('المستخدم غير موجود'), { statusCode: 404 });
            if (isContentAccessBlocked(user, { courseId: course._id })) {
                throw Object.assign(new Error('تم إيقاف الوصول إلى هذا الكورس لهذا الطالب من الإدارة.'), { statusCode: 403 });
            }
            if (!audienceMatchesStudent(user, course)) {
                throw Object.assign(new Error('هذا الكورس غير متاح لبيانات دراستك.'), { statusCode: 403 });
            }
            if (getAudienceType(course) === 'school' && Array.isArray(course.grades) && course.grades.length && !course.grades.includes(user.grade)) {
                throw Object.assign(new Error('هذا الكورس غير متاح لصفك الدراسي.'), { statusCode: 403 });
            }
            if ((user.subscribedCourses || []).some(entry => String(entry.courseId) === courseId)) {
                throw Object.assign(new Error('أنت مشترك في هذا الكورس بالفعل'), { statusCode: 409 });
            }

            const hasLegacyCourseCodes = course.requiresCode == null && Number(course.price) === 0
                ? Boolean(await Code.exists({ videoId: courseId }).session(session))
                : false;
            const requiresCode = course.requiresCode === true || hasLegacyCourseCodes;
            const isFreeOpen = !requiresCode && (course.price == null || Number(course.price) === 0);
            if (!isFreeOpen) {
                throw Object.assign(new Error('الاشتراك في الكورسات المدفوعة متاح من رصيد المحفظة فقط.'), { statusCode: 400 });
            }
            if (paymentMethod !== 'free') {
                throw Object.assign(new Error('هذا الكورس مجاني؛ اختر الاشتراك المجاني للمتابعة.'), { statusCode: 400 });
            }

            const enrollment = {
                courseId,
                purchasedAt: new Date(),
                codeUsed: 'FREE_OPEN'
            };
            const enrolled = await User.updateOne(
                { _id: user._id, role: 'student', 'subscribedCourses.courseId': { $ne: courseId } },
                { $push: { subscribedCourses: enrollment } },
                { session }
            );
            if (enrolled.modifiedCount !== 1) {
                throw Object.assign(new Error('أنت مشترك في هذا الكورس بالفعل'), { statusCode: 409 });
            }

            result = {
                success: true,
                message: `تم الاشتراك المجاني في كورس "${course.title}". يمكنك الآن مشاهدة محاضراته.`,
                courseId,
                codeUsed: 'FREE_OPEN'
            };
        });

        res.json(result || { success: true });
    } catch (err) {
        if (err.statusCode) return res.status(err.statusCode).json({ success: false, message: err.message });
        next(err);
    } finally {
        if (session) await session.endSession();
    }
};

// GET /api/courses/:id/students  → قائمة الطلاب المشتركين في الكورس
exports.getCourseStudents = async (req, res, next) => {
    try {
        const courseId = req.params.id;
        const course = await Course.findById(courseId).select('teacherId').lean();
        if (!course) return res.status(404).json({ success: false, message: 'الكورس غير موجود' });
        if (req.user.role === 'teacher' && String(course.teacherId) !== String(req.user.teacherId)) {
            return res.status(403).json({ success: false, message: 'لا تملك صلاحية طلاب هذا الكورس' });
        }
        const students = await User.find({
            'subscribedCourses.courseId': courseId
        }).select('_id firstName lastName phone grade parentPhone').lean();

        res.json({ success: true, students });
    } catch (err) {
        next(err);
    }
};
