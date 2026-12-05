const Video = require('../models/video.model');
const User = require('../models/user.model');
const Teacher = require('../models/teacher.model');
const Course = require('../models/course.model');
const Code = require('../models/code.model');
const mongoose = require('mongoose');

const isTrue = value => value === true || value === 1 || value === '1' || value === 'true';
const cleanText = value => String(value || '').trim();

function getAudienceType(content) {
    if (content?.providerType === 'professor') return 'university';
    if (content?.providerType === 'company') return 'professional';
    return content?.audienceType || 'school';
}

function audienceMatchesStudent(user, content) {
    if (!user) return true;
    const audienceType = getAudienceType(content);
    if (['university', 'professional'].includes(audienceType)) {
        if (['admin', 'teacher', 'assistant'].includes(user?.role)) return true;
        if (user.role !== 'student' || user.educationType !== 'university') return false;
        return !content.university || String(content.university).trim().toLocaleLowerCase() === String(user.university || '').trim().toLocaleLowerCase();
    }
    if (user.role !== 'student') return true;
    if (audienceType === 'school') {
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
        await Video.findByIdAndDelete(req.params.id);
        res.json({ success: true });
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
                return (!video.teacherId || visibleTeacherIds.has(String(video.teacherId))) && audienceMatchesStudent(req.user, target);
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
        const isPrivileged = ['admin', 'teacher', 'assistant'].includes(req.user.role);
        if (video.hidden && !isPrivileged) return res.status(404).json({ success: false, message: 'الفيديو غير موجود' });
        let target = video;
        if (video.courseId) {
            const course = await Course.findById(video.courseId).lean();
            if (course) target = course;
        }
        if (!audienceMatchesStudent(req.user, target)) {
            return res.status(403).json({ success: false, message: 'هذه المحاضرة غير متاحة لبيانات دراستك.' });
        }
        if (!isPrivileged && getAudienceType(target) === 'school' && Array.isArray(video.grades) && video.grades.length && !video.grades.includes(req.user.grade)) {
            return res.status(403).json({ success: false, message: 'هذه المحاضرة غير متاحة لصفك الدراسي' });
        }
        const subscribed = (req.user.subscribedVideos || []).some(id => String(id) === String(video._id));
        const courseSubscribed = video.courseId && (req.user.subscribedCourses || []).some(e => String(e.courseId) === String(video.courseId));
        let hasCourseAccess = false;
        if (!isPrivileged && video.courseId) {
            const course = await Course.findById(video.courseId).select('price requiresCode').lean();
            if (course) {
                const hasLegacyCourseCodes = Number(course.price) === 0 && course.requiresCode == null
                    ? Boolean(await Code.exists({ videoId: course._id }))
                    : false;
                const isOpenCourse = course.price == null || (Number(course.price) === 0 && course.requiresCode !== true && !hasLegacyCourseCodes);
                hasCourseAccess = isOpenCourse || Boolean(courseSubscribed);
            }
        }
        const isFreeStandaloneVideo = !video.courseId && Number(video.price || 0) === 0;
        if (!isPrivileged && !subscribed && !hasCourseAccess && !isFreeStandaloneVideo) {
            return res.status(403).json({ success: false, message: 'يلزم اشتراك صالح لمشاهدة هذه المحاضرة' });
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
