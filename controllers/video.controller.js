const Video = require('../models/video.model');
const User = require('../models/user.model');
const Teacher = require('../models/teacher.model');
const Course = require('../models/course.model');
const Code = require('../models/code.model');
const PlayStudyQuiz = require('../models/playStudyQuiz.model');
const { cloudinary } = require('../middleware/upload');
const mongoose = require('mongoose');
const { getAudienceType, matchesStudentAudience, matchesStudentVideo } = require('../utils/studentAudience');
const { isAdmin, ownsTeacherContent } = require('../utils/authorization');
const CONTENT_POINTS_PER_EGP = 2;

const isTrue = value => value === true || value === 1 || value === '1' || value === 'true';
const cleanText = value => String(value || '').trim();

function audienceMatchesStudent(user, content) {
    return matchesStudentAudience(user, content);
}

function cloudinaryAssetFromUrl(value) {
    if (typeof value !== 'string' || !value) return null;
    try {
        const url = new URL(value);
        if (url.hostname !== 'res.cloudinary.com') return null;

        const segments = url.pathname.split('/').filter(Boolean);
        const uploadIndex = segments.indexOf('upload');
        if (uploadIndex < 2) return null;
        const resourceType = segments[uploadIndex - 1];
        if (!['image', 'video', 'raw'].includes(resourceType)) return null;

        const versionIndex = segments.findIndex((segment, index) => index > uploadIndex && /^v\d+$/.test(segment));
        const publicIdSegments = segments.slice(versionIndex >= 0 ? versionIndex + 1 : uploadIndex + 1);
        if (!publicIdSegments.length) return null;
        const lastSegment = publicIdSegments[publicIdSegments.length - 1];
        // Cloudinary raw public IDs include their extension; image/video IDs do not.
        if (resourceType !== 'raw') {
            publicIdSegments[publicIdSegments.length - 1] = lastSegment.replace(/\.[^.]+$/, '');
        }
        const publicId = publicIdSegments.join('/');
        return publicId ? { publicId, resourceType } : null;
    } catch (_) {
        return null;
    }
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

const audienceFields = ['providerType', 'audienceType', 'university', 'companyUniversity', 'organization', 'specialty'];

function audienceFromCourse(course) {
    const providerType = course.providerType || 'teacher';
    return {
        providerType,
        audienceType: providerType === 'professor' ? 'university' : providerType === 'company' ? 'professional' : (course.audienceType || 'school'),
        university: course.university || '',
        organization: course.organization || '',
        specialty: course.specialty || ''
    };
}

exports.toggleVideo = async (req, res, next) => {
    try {
        const video = await Video.findById(req.params.id);
        if (!video) return res.status(404).json({ success: false, message: 'المحاضرة غير موجودة' });
        video.closed = !video.closed; // عكس الحالة الحالية
        await video.save();
        res.json({ success: true, closed: video.closed });
    } catch (err) {
        next(err);
    }
};

exports.toggleVisibility = async (req, res, next) => {
    try {
        const video = await Video.findById(req.params.id);
        if (!video) return res.status(404).json({ success: false, message: 'المحاضرة غير موجودة' });
        video.hidden = !video.hidden; // عكس الحالة الحالية
        await video.save();
        res.json({ success: true, hidden: video.hidden });
    } catch (err) {
        next(err);
    }
};

exports.updateVideo = async (req, res, next) => {
    try {
        const { title, price, link, examLink, requiredExamId, bookletFiles, homeworkFiles, startDate, endDate, hidden, courseId, releaseAfterDays } = req.body;
        const updateData = { title, link, examLink, startDate, endDate, hidden };
        if (price !== undefined) {
            updateData.price = price === '' || price === null ? null : Number(price);
        }
        if (requiredExamId !== undefined) updateData.requiredExamId = requiredExamId;
        if (bookletFiles !== undefined) updateData.bookletFiles = bookletFiles;
        if (homeworkFiles !== undefined) updateData.homeworkFiles = homeworkFiles;
        if (courseId !== undefined) updateData.courseId = courseId;
        if (releaseAfterDays !== undefined) updateData.releaseAfterDays = Number(releaseAfterDays) || 0;
        const currentVideo = await Video.findById(req.params.id).select('teacherId courseId').lean();
        if (!currentVideo) return res.status(404).json({ success: false, message: 'المحاضرة غير موجودة' });
        const effectiveCourseId = courseId !== undefined ? courseId : currentVideo.courseId;
        if (effectiveCourseId) {
            const course = await Course.findById(effectiveCourseId).lean();
            if (!course) return res.status(400).json({ success: false, message: 'الكورس المحدد غير موجود' });
            updateData.teacherId = course.teacherId || currentVideo.teacherId;
            updateData.grades = getAudienceType(course) === 'school' ? (course.grades || []) : [];
            Object.assign(updateData, audienceFromCourse(course));
        } else if (audienceFields.some(field => req.body[field] !== undefined)) {
            const audience = await resolveAudience(req.body, req.body.teacherId || currentVideo.teacherId);
            if (audience.audienceType !== 'school') updateData.grades = [];
            Object.assign(updateData, audience);
        }
        const video = await Video.findByIdAndUpdate(req.params.id, updateData, { new: true });
        res.json({ success: true, video });
    } catch (err) {
        next(err);
    }
};

exports.deleteVideo = async (req, res, next) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ success: false, message: 'معرّف المحاضرة غير صالح.' });
        }
        const video = await Video.findById(req.params.id);
        if (!video) return res.status(404).json({ success: false, message: 'المحاضرة غير موجودة.' });

        // The lecture record is removed, while student attendance/questions
        // remain as history. Cloudinary files are cleaned up separately.
        await Video.findByIdAndDelete(video._id);

        let cleanupWarnings = 0;
        try {
            // Unused access codes cannot be redeemed after the lecture is
            // removed. Keep used codes as purchase/history records.
            await Code.deleteMany({ videoId: video._id, used: false });
        } catch (error) {
            cleanupWarnings += 1;
            console.error(`[Video] unused code cleanup failed for ${video._id}:`, error.name);
        }
        try {
            await PlayStudyQuiz.deleteOne({ videoId: String(video._id) });
        } catch (error) {
            cleanupWarnings += 1;
            console.error(`[Video] Play & Study question cleanup failed for ${video._id}:`, error.name);
        }

        const urls = [
            video.imagePath,
            video.videoPath,
            ...(Array.isArray(video.bookletFiles) ? video.bookletFiles.map(file => file?.url) : []),
            ...(Array.isArray(video.homeworkFiles) ? video.homeworkFiles.map(file => file?.url) : [])
        ];
        const assets = [...new Map(urls.map(cloudinaryAssetFromUrl).filter(Boolean)
            .map(asset => [`${asset.resourceType}:${asset.publicId}`, asset])).values()];
        const cleanupResults = await Promise.allSettled(assets.map(asset => cloudinary.uploader.destroy(asset.publicId, {
            resource_type: asset.resourceType,
            invalidate: true
        })));
        const failedCleanupCount = cleanupResults.filter(result => result.status === 'rejected' ||
            !['ok', 'not found'].includes(result.value?.result)).length;
        cleanupWarnings += failedCleanupCount;
        if (failedCleanupCount) {
            console.error(`[Video] ${failedCleanupCount} Cloudinary asset(s) could not be removed for ${video._id}`);
        }

        res.json({
            success: true,
            cleanupWarnings,
            message: cleanupWarnings
                ? 'تم حذف سجل المحاضرة، لكن تعذّر تنظيف بعض الملفات أو الأكواد غير المستخدمة.'
                : 'تم حذف المحاضرة وملفاتها المرتبطة.'
        });
    } catch (err) {
        next(err);
    }
};

exports.likeVideo = async (req, res, next) => {
    try {
        const studentId = String(req.user._id);
        const video = await Video.findById(req.params.id);
        if (!video) return res.status(404).json({ success: false, message: 'المحاضرة غير موجودة' });

        if (!video.likes) video.likes = [];
        const index = video.likes.indexOf(studentId);
        let liked = false;

        if (index > -1) {
            video.likes.splice(index, 1); // إلغاء الإعجاب
        } else {
            video.likes.push(studentId); // الإعجاب
            liked = true;
        }

        await video.save();
        res.json({ success: true, liked, likesCount: video.likes.length, likes: video.likes });
    } catch (err) {
        next(err);
    }
};

exports.buyVideoWithPoints = async (req, res, next) => {
    try {
        if (req.user?.role !== 'student') {
            return res.status(403).json({ success: false, message: 'فتح المحاضرات بالنقاط متاح لحساب الطالب فقط.' });
        }
        const video = await Video.findById(req.params.id).select('_id title price hidden closed courseId grades audienceType providerType university').lean();
        if (!video || video.hidden) return res.status(404).json({ success: false, message: 'المحاضرة غير موجودة.' });
        if (video.closed) return res.status(403).json({ success: false, message: 'المحاضرة مغلقة حالياً.' });
        if (video.courseId) {
            return res.status(400).json({ success: false, message: 'هذه المحاضرة تابعة لكورس؛ اشترك في الكورس لفتح محاضراته.' });
        }
        const price = Number(video.price);
        if (!Number.isFinite(price) || price <= 0) {
            return res.status(400).json({ success: false, message: 'المحاضرة مجانية؛ استخدم زر الاشتراك المجاني.' });
        }
        if (!matchesStudentVideo(req.user, video, video)) {
            return res.status(403).json({ success: false, message: 'المحاضرة غير متاحة لبيانات دراستك.' });
        }

        const userId = String(req.user._id);
        if ((req.user.subscribedVideos || []).some(id => String(id) === String(video._id))) {
            return res.json({ success: true, alreadySubscribed: true, contentPoints: Number(req.user.contentPoints) || 0 });
        }
        const cost = Math.max(1, Math.ceil(price * CONTENT_POINTS_PER_EGP));
        const updated = await User.findOneAndUpdate(
            {
                _id: userId,
                role: 'student',
                contentPoints: { $gte: cost },
                subscribedVideos: { $nin: [String(video._id), video._id] }
            },
            {
                $inc: { contentPoints: -cost },
                $addToSet: { subscribedVideos: String(video._id) }
            },
            { new: true }
        ).select('_id contentPoints subscribedVideos').lean();
        if (!updated) {
            const latest = await User.findById(userId).select('contentPoints subscribedVideos').lean();
            if (latest?.subscribedVideos?.some(id => String(id) === String(video._id))) {
                return res.json({ success: true, alreadySubscribed: true, contentPoints: Number(latest.contentPoints) || 0 });
            }
            return res.status(400).json({
                success: false,
                requiredPoints: cost,
                contentPoints: Number(latest?.contentPoints) || 0,
                message: 'رصيد نقاط فتح المحتوى غير كافٍ. تحتاج إلى ' + cost + ' نقطة.'
            });
        }
        res.json({
            success: true,
            message: 'تم فتح المحاضرة بالنقاط وإضافتها إلى مكتبتك.',
            videoId: String(video._id),
            pointsSpent: cost,
            contentPoints: Math.max(0, Number(updated.contentPoints) || 0)
        });
    } catch (err) {
        next(err);
    }
};

exports.getAllVideos = async (req, res, next) => {
    try {
        const isAdminCatalogue = req.query.includeHidden === 'true' && req.user?.role === 'admin';
        const videoQuery = Video.find(isAdminCatalogue ? {} : { hidden: { $ne: true } });
        if (!isAdminCatalogue) {
            // The public catalogue never returns playable URLs or file lists;
            // exclude those potentially large fields before loading documents.
            videoQuery.select('-link -videoPath -bookletFiles -homeworkFiles');
        }
        const sortedVideoQuery = videoQuery.sort({ createdAt: -1 }).lean();
        let videos;
        let visibleTeacherIds = new Set();
        if (isAdminCatalogue) {
            videos = await sortedVideoQuery;
        } else {
            const [loadedVideos, visibleTeachers] = await Promise.all([
                sortedVideoQuery,
                Teacher.find({ hidden: { $ne: true } }).select('_id').lean()
            ]);
            videos = loadedVideos;
            visibleTeacherIds = new Set(visibleTeachers.map(teacher => String(teacher._id)));
        }
        if (isAdminCatalogue) return res.json(videos);
        const linkedCourseIds = [...new Set(videos.map(video => String(video.courseId || '')).filter(id => mongoose.Types.ObjectId.isValid(id)))];
        const linkedCourses = linkedCourseIds.length
            ? await Course.find({ _id: { $in: linkedCourseIds } }).select('_id audienceType providerType university grades').lean()
            : [];
        const coursesById = new Map(linkedCourses.map(course => [String(course._id), course]));
        res.json(videos
            .filter(video => {
                const target = coursesById.get(String(video.courseId || '')) || video;
                return (!video.teacherId || visibleTeacherIds.has(String(video.teacherId)))
                    && matchesStudentVideo(req.user, video, target);
            })
            .map(video => {
                const target = coursesById.get(String(video.courseId || ''));
                const { link, videoPath, bookletFiles, homeworkFiles, ...safeVideo } = video;
                return target
                    ? { ...safeVideo, ...audienceFromCourse(target), grades: target.grades || [] }
                    : safeVideo;
            }));
    } catch (err) {
        next(err);
    }
};

exports.createVideo = async (req, res, next) => {
    try {
        const { title, link, price, teacherId, playlistName, examLink, requiredExamId, startDate, endDate, hidden, scheduleGroup, courseId, releaseAfterDays } = req.body;
        // Handle both 'grades' and 'grades[]' sent by FormData
        const rawGrades = req.body['grades[]'] || req.body['grades'];
        const imageFile = req.files && req.files['image'] ? req.files['image'][0] : null;
        const videoFile = req.files && req.files['video'] ? req.files['video'][0] : null;

        const imagePath = (imageFile ? imageFile.path : (req.body.image || req.body.imagePath)) || 'imges/logo-light-mode.png';
        const gradesArray = rawGrades ? (Array.isArray(rawGrades) ? rawGrades : rawGrades.split(",").map(g => g.trim())) : [];
        const videoPath = videoFile ? videoFile.path : '';

        // Process booklet files
        const bookletFiles = [];
        if (req.files && req.files['bookletFiles']) {
            req.files['bookletFiles'].forEach(f => {
                const sizeStr = f.size >= 1048576 
                    ? (f.size / 1048576).toFixed(1) + ' MB' 
                    : (f.size / 1024).toFixed(1) + ' KB';
                bookletFiles.push({
                    name: f.originalname,
                    url: f.path,
                    size: sizeStr
                });
            });
        }

        // Process homework files
        const homeworkFiles = [];
        if (req.files && req.files['homeworkFiles']) {
            req.files['homeworkFiles'].forEach(f => {
                const sizeStr = f.size >= 1048576 
                    ? (f.size / 1048576).toFixed(1) + ' MB' 
                    : (f.size / 1024).toFixed(1) + ' KB';
                homeworkFiles.push({
                    name: f.originalname,
                    url: f.path,
                    size: sizeStr
                });
            });
        }

        let parsedScheduleGroup = undefined;
        if (scheduleGroup) {
            try {
                parsedScheduleGroup = typeof scheduleGroup === 'string' ? JSON.parse(scheduleGroup) : scheduleGroup;
            } catch (e) {
                console.error("Error parsing scheduleGroup:", e);
            }
        }

        let audience = await resolveAudience(req.body, teacherId);
        let finalTeacherId = teacherId || null;
        let finalGrades = gradesArray;
        if (courseId) {
            const course = await Course.findById(courseId).lean();
            if (!course) return res.status(400).json({ success: false, message: 'الكورس المحدد غير موجود' });
            finalTeacherId = course.teacherId || finalTeacherId;
            finalGrades = getAudienceType(course) === 'school' ? (course.grades || []) : [];
            audience = audienceFromCourse(course);
        }
        if (audience.audienceType !== 'school') finalGrades = [];
        if (audience.audienceType === 'school' && finalGrades.length === 0) {
            return res.status(400).json({ success: false, message: 'حدد صفاً دراسياً واحداً على الأقل للمحاضرة.' });
        }

        const newVideo = new Video({
            title,
            link,
            price: price === '' || price === null || price === undefined ? null : Number(price),
            imagePath,
            videoPath,
            grades: finalGrades,
            teacherId: finalTeacherId,
            ...audience,
            playlistName: playlistName || "", 
            examLink: examLink || "", 
            requiredExamId: requiredExamId || "",
            bookletFiles,
            homeworkFiles,
            courseId: courseId || "",
            releaseAfterDays: Number(releaseAfterDays) || 0,
            startDate: startDate || "",
            endDate: endDate || "",
            hidden: isTrue(hidden),
            scheduleGroup: parsedScheduleGroup
        });

        await newVideo.save();
        res.status(201).json({ success: true, video: newVideo });
    } catch (err) {
        next(err);
    }
};

exports.getVideoById = async (req, res, next) => {
    try {
        const video = await Video.findById(req.params.id);
        if (!video) return res.status(404).json({ success: false, message: 'الفيديو غير موجود' });
        const adminAccess = isAdmin(req.user);
        let target = video;
        let course = null;
        if (video.courseId) {
            course = await Course.findById(video.courseId).lean();
            if (course) target = course;
        }
        const ownerIds = [video.teacherId, course?.teacherId].filter(Boolean);
        const staffAccess = ownsTeacherContent(req.user, ownerIds);
        if (['teacher', 'assistant'].includes(req.user.role) && !staffAccess) {
            return res.status(404).json({ success: false, message: 'الفيديو غير موجود' });
        }
        const isPrivileged = adminAccess || staffAccess;
        if (video.hidden && !isPrivileged) return res.status(404).json({ success: false, message: 'الفيديو غير موجود' });
        if (course?.hidden && !isPrivileged) return res.status(404).json({ success: false, message: 'الفيديو غير موجود' });
        if (!isPrivileged && !matchesStudentVideo(req.user, video, target)) {
            return res.status(403).json({ success: false, message: 'هذه المحاضرة غير متاحة لبيانات دراستك.' });
        }
        const subscribed = (req.user.subscribedVideos || []).some(id => String(id) === String(video._id));
        const courseEnrollment = video.courseId && (req.user.subscribedCourses || []).find(e => String(e.courseId) === String(video.courseId));
        const courseSubscribed = Boolean(courseEnrollment);
        // A free/open course is visible in the catalogue, but its lectures are
        // only playable after the student explicitly enrolls in it.
        const hasCourseAccess = Boolean(courseSubscribed);
        const isFreeStandaloneVideo = !video.courseId && Number(video.price || 0) === 0;
        if (!isPrivileged && !subscribed && !hasCourseAccess && !isFreeStandaloneVideo) {
            return res.status(403).json({ success: false, message: 'يلزم اشتراك صالح لمشاهدة هذه المحاضرة' });
        }
        if (!isPrivileged && courseSubscribed && !subscribed) {
            const purchasedAt = new Date(courseEnrollment.purchasedAt || 0);
            purchasedAt.setDate(purchasedAt.getDate() + Math.max(0, Number(video.releaseAfterDays) || 0));
            if (Date.now() < purchasedAt.getTime()) {
                return res.status(403).json({ success: false, message: 'هذه المحاضرة لم يحن موعد إتاحتها بعد.' });
            }
        }
        if (video.teacherId && mongoose.Types.ObjectId.isValid(video.teacherId) && req.query.includeHidden !== 'true') {
            const teacher = await Teacher.findById(video.teacherId).select('hidden').lean();
            if (teacher && teacher.hidden) return res.status(404).json({ success: false, message: 'الفيديو غير موجود' });
        }
        res.json({ success: true, video });
    } catch (err) {
        next(err);
    }
};

exports.getVideoWatchers = async (req, res, next) => {
    try {
        const videoId = req.params.id;
        const video = await Video.findById(videoId).select('teacherId').lean();
        if (!video) return res.status(404).json({ success: false, message: 'الفيديو غير موجود' });
        if (req.user.role === 'teacher' && String(video.teacherId) !== String(req.user.teacherId)) {
            return res.status(403).json({ success: false, message: 'لا تملك صلاحية قائمة المشاهدين' });
        }
        const query = {
            $or: [
                { subscribedVideos: videoId },
                ...(mongoose.Types.ObjectId.isValid(videoId) ? [{ subscribedVideos: new mongoose.Types.ObjectId(videoId) }] : [])
            ]
        };

        const watchers = await User.find(query)
            .select('_id firstName lastName phone grade governorate')
            .lean();

        const watcherRows = watchers.map(student => ({
            ...student,
            name: `${student.firstName || ''} ${student.lastName || ''}`.trim() || '—',
            governorate: student.governorate || '—'
        }));
        res.json({ success: true, watchers: watcherRows });
    } catch (err) {
        next(err);
    }
};
