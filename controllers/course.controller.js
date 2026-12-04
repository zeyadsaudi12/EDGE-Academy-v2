const Course = require('../models/course.model');
const Video = require('../models/video.model');
const User = require('../models/user.model');
const Teacher = require('../models/teacher.model');
const Code = require('../models/code.model');
const mongoose = require('mongoose');
const { cloudinary } = require('../middleware/upload');

const isTrue = value => value === true || value === 1 || value === '1' || value === 'true';
const hasValidCourseId = id => mongoose.Types.ObjectId.isValid(id);
const cleanText = value => String(value || '').trim();

function audienceMatchesStudent(user, content) {
    if (['university', 'professional'].includes(content.audienceType)) {
        if (['admin', 'teacher', 'assistant'].includes(user?.role)) return true;
        if (!user || user.role !== 'student' || user.educationType !== 'university') return false;
        return !content.university || String(content.university).trim().toLocaleLowerCase() === String(user.university || '').trim().toLocaleLowerCase();
    }
    if (!user || user.role !== 'student') return true;
    if (content.audienceType === 'school') {
        if (user.educationType === 'university') return false;
        return !Array.isArray(content.grades) || !content.grades.length || content.grades.includes(user.grade);
    }
    if (!content.audienceType && Array.isArray(content.grades) && content.grades.length) {
        return content.grades.includes(user.grade);
    }
    return true;
}

async function resolveAudience(body, teacherId) {
    const teacher = teacherId && mongoose.Types.ObjectId.isValid(String(teacherId))
        ? await Teacher.findById(teacherId).select('providerType organization subjectAr').lean()
        : null;
    const providerType = teacher?.providerType || (['teacher', 'professor', 'company'].includes(body.providerType) ? body.providerType : 'teacher');
    const defaultAudience = providerType === 'professor' ? 'university'
        : providerType === 'company' ? 'professional' : 'school';
    const audienceType = providerType === 'professor' ? 'university'
        : providerType === 'company' ? 'professional'
            : ['school', 'university', 'professional'].includes(body.audienceType) ? body.audienceType : defaultAudience;
    return {
        providerType,
        audienceType,
        university: cleanText(audienceType === 'professional'
            ? (body.companyUniversity || body.university)
            : body.university),
        organization: cleanText(body.organization) || cleanText(teacher?.organization),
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
        course.isFreeOpen = course.price == null || (Number(course.price) === 0 && !course.requiresCode);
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

        const [teachers, videoCounts] = await Promise.all([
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
                : []
        ]);

        const teachersById = new Map(teachers.map(teacher => [String(teacher._id), teacher]));
        const videoCountsByCourseId = new Map(videoCounts.map(row => [String(row._id), row.count]));

        // Public users must not receive courses that belong to a hidden or
        // deleted teacher. Admins retain the full catalogue view.
        if (!includeHidden) {
            courses = courses.filter(course => !course.teacherId || teachersById.has(String(course.teacherId)));
        }

        courses.forEach(course => {
            course.videoCount = videoCountsByCourseId.get(String(course._id)) || 0;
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
        course.videos = videos.map(({ link, videoPath, bookletFiles, homeworkFiles, ...safeVideo }) => safeVideo);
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
        if (audience.audienceType === 'university' && !audience.university) {
            return res.status(400).json({ success: false, message: 'حدد الجامعة للكورس الجامعي.' });
        }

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
            for (const field of ['university', 'organization', 'specialty']) {
                if (req.body[field] === undefined && previous?.[field]) audience[field] = previous[field];
            }
            if (audience.audienceType === 'university' && !audience.university) {
                return res.status(400).json({ success: false, message: 'حدد الجامعة للكورس الجامعي.' });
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
        const videos = await Video.find({ courseId: req.params.id, hidden: { $ne: true } })
            .sort({ releaseAfterDays: 1, createdAt: 1 })
            .lean();

        const effectiveUserId = req.user?._id;
        const userId = effectiveUserId ? String(effectiveUserId) : null;
        let purchasedAt = null;
        let isEnrolled = false;

        // Some local admin sessions use a display identifier (for example
        // "admin-master-id") rather than a MongoDB ObjectId.  Do not pass
        // those values to findById, which would otherwise throw a CastError.
        if (userId && mongoose.Types.ObjectId.isValid(userId)) {
            const user = await User.findById(userId).lean();
            if (user && user.role === 'student' && !['university', 'professional'].includes(course.audienceType) && user.grade && Array.isArray(course.grades) && course.grades.length > 0 && !course.grades.includes(user.grade)) {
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
        const isFreeOpen = course.isFreeOpen;
        const accessStartedAt = isEnrolled && purchasedAt
            ? purchasedAt
            : (isFreeOpen ? new Date(course.createdAt || now) : null);
        const videosWithStatus = videos.map(v => {
            let isUnlocked = false;
            let unlocksAt = null;
            let daysRemaining = null;

            if (accessStartedAt) {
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
                unlocksAt,
                daysRemaining,
                // البيانات التالية فقط للفيديوهات المفتوحة
                ...(isUnlocked ? { link: v.link, videoPath: v.videoPath, examLink: v.examLink } : {})
            };
        });

        res.json({ success: true, course, videos: videosWithStatus, isEnrolled, isOpen: isFreeOpen });
    } catch (err) {
        next(err);
    }
};

// POST /api/courses/:id/buy  → شراء الكورس بكود
exports.subscribeToCourse = async (req, res, next) => {
    try {
        const mongoose = require('mongoose');
        const { codeStr } = req.body;
        const effectiveUserId = req.user?._id;
        const userId = effectiveUserId ? String(effectiveUserId) : null;
        const courseId = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json({ success: false, message: 'معرف مستخدم غير صالح' });
        }
        if (!hasValidCourseId(courseId)) {
            return res.status(400).json({ success: false, message: 'معرف الكورس غير صالح' });
        }

        const course = await Course.findById(courseId);
        if (!course || course.hidden) return res.status(404).json({ success: false, message: 'الكورس غير موجود' });

        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ success: false, message: 'المستخدم غير موجود' });
        if (!audienceMatchesStudent(user, course)) {
            return res.status(403).json({ success: false, message: 'هذا الكورس غير متاح لبيانات دراستك.' });
        }
        if (user.role === 'student' && !['university', 'professional'].includes(course.audienceType) && Array.isArray(course.grades) && course.grades.length && !course.grades.includes(user.grade)) {
            return res.status(403).json({ success: false, message: 'هذا الكورس غير متاح لصفك الدراسي.' });
        }

        const hasCourseCodes = course.requiresCode == null && Number(course.price) === 0
            ? Boolean(await Code.exists({ videoId: courseId }))
            : false;
        const isFreeOpen = course.price == null || (Number(course.price) === 0 && course.requiresCode !== true && !hasCourseCodes);
        if (isFreeOpen) {
            return res.status(400).json({ success: false, message: 'هذا الكورس مفتوح ومتاح بدون اشتراك أو كود' });
        }

        // التحقق من الكود
        const code = await Code.findOne({ code: codeStr, videoId: courseId });
        if (!code) {
            return res.status(404).json({ success: false, message: 'كود الاشتراك غير صحيح أو لا يخص هذا الكورس' });
        }
        if (code.views >= 1) {
            return res.status(400).json({ success: false, message: 'هذا الكود مستخدم بالفعل' });
        }
        if (code.studentId && String(code.studentId) !== userId) {
            return res.status(403).json({ success: false, message: 'هذا الكود مستخدم بالفعل بواسطة طالب آخر' });
        }

        // التحقق إذا الطالب مشترك بالفعل
        const alreadyEnrolled = user.subscribedCourses && user.subscribedCourses.some(e => e.courseId === courseId);
        if (alreadyEnrolled) {
            return res.status(400).json({ success: false, message: 'أنت مشترك في هذا الكورس بالفعل' });
        }

        // Claim the code atomically so two students cannot spend it at once.
        const claimed = await Code.findOneAndUpdate(
            {
                _id: code._id,
                views: { $lt: 1 },
                $or: [{ studentId: { $exists: false } }, { studentId: null }, { studentId: userId }]
            },
            { $inc: { views: 1 }, $set: { used: true, studentId: userId } },
            { new: true }
        );
        if (!claimed) {
            return res.status(400).json({ success: false, message: 'هذا الكود مستخدم بالفعل' });
        }

        // إضافة الاشتراك
        if (!user.subscribedCourses) user.subscribedCourses = [];
        user.subscribedCourses.push({ courseId, purchasedAt: new Date(), codeUsed: codeStr });

        await user.save();

        res.json({ success: true, message: `تم الاشتراك في كورس "${course.title}" بنجاح! 🎉` });
    } catch (err) {
        next(err);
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
