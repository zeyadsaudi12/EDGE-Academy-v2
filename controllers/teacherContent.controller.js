const Course = require('../models/course.model');
const Video = require('../models/video.model');
const Exam = require('../models/exam.model');
const Teacher = require('../models/teacher.model');
const mongoose = require('mongoose');
const { cloudinary } = require('../middleware/upload');

function teacherScope(req, res) {
    if (req.user?.role !== 'teacher' || !req.user.teacherId) {
        res.status(403).json({ success: false, message: 'هذه الصفحة متاحة لحساب المدرس فقط' });
        return null;
    }
    return String(req.user.teacherId);
}

function parseGrades(value) {
    if (Array.isArray(value)) return value.map(String).map(v => v.trim()).filter(Boolean);
    if (typeof value === 'string') return value.split(',').map(v => v.trim()).filter(Boolean);
    return [];
}

exports.getWorkspace = async (req, res, next) => {
    try {
        const teacherId = teacherScope(req, res);
        if (!teacherId) return;
        const [teacher, courses, videos, exams] = await Promise.all([
            Teacher.findById(teacherId).select('_id name subjectAr grades schedule').lean(),
            Course.find({ teacherId }).sort({ createdAt: -1 }).lean(),
            Video.find({ teacherId }).sort({ createdAt: -1 }).lean(),
            Exam.find({ teacherId }).select('_id title').sort({ createdAt: -1 }).lean()
        ]);
        if (!teacher) return res.status(404).json({ success: false, message: 'حساب المدرس غير مرتبط بملف مدرس صالح' });
        res.json({ success: true, teacher, courses, videos, exams });
    } catch (err) { next(err); }
};

exports.createVideo = async (req, res, next) => {
    let saved = false;
    try {
        const teacherId = teacherScope(req, res);
        if (!teacherId) return;
        const { title, link, price, playlistName, examLink, requiredExamId, startDate, endDate, courseId, releaseAfterDays, imagePath } = req.body;
        if (!String(title || '').trim()) {
            return res.status(400).json({ success: false, message: 'عنوان المحاضرة مطلوب' });
        }
        const videoLink = String(link || '').trim();
        if (!videoLink) {
            return res.status(400).json({ success: false, message: 'رابط الفيديو مطلوب' });
        }
        try {
            const parsedLink = new URL(videoLink);
            if (!['http:', 'https:'].includes(parsedLink.protocol)) throw new Error('invalid protocol');
        } catch (_) {
            return res.status(400).json({ success: false, message: 'أدخل رابط فيديو صحيح يبدأ بـ https://' });
        }
        let selectedCourse = null;
        if (courseId) {
            if (!mongoose.Types.ObjectId.isValid(courseId)) {
                return res.status(400).json({ success: false, message: 'الكورس المختار غير صالح' });
            }
            selectedCourse = await Course.findOne({ _id: courseId, teacherId }).select('_id imagePath grades').lean();
            if (!selectedCourse) return res.status(403).json({ success: false, message: 'لا يمكنك الإضافة إلى كورس مدرس آخر' });
        }
        if (requiredExamId) {
            if (!mongoose.Types.ObjectId.isValid(requiredExamId)) {
                return res.status(400).json({ success: false, message: 'الامتحان المختار غير صالح' });
            }
            const exam = await Exam.findOne({ _id: requiredExamId, teacherId }).select('_id').lean();
            if (!exam) return res.status(403).json({ success: false, message: 'لا يمكنك ربط امتحان لمدرس آخر' });
        }
        const normalizedPrice = price === '' || price === undefined || price === null ? null : Number(price);
        if (normalizedPrice !== null && (!Number.isFinite(normalizedPrice) || normalizedPrice < 0)) {
            return res.status(400).json({ success: false, message: 'سعر المحاضرة غير صالح' });
        }
        const coverFile = req.files?.image?.[0];
        const teacher = await Teacher.findById(teacherId).select('grades schedule').lean();
        if (!teacher) return res.status(404).json({ success: false, message: 'ملف المدرس غير موجود' });
        const allowedGrades = new Set((teacher.grades || []).map(String));
        const gradeValues = parseGrades(req.body.grades);
        const grades = gradeValues.length ? gradeValues : (selectedCourse?.grades?.length ? selectedCourse.grades : (teacher.grades || []));
        if (!grades.length) return res.status(400).json({ success: false, message: 'اختر صفًا دراسيًا واحدًا على الأقل' });
        if (allowedGrades.size && grades.some(grade => !allowedGrades.has(String(grade)))) {
            return res.status(403).json({ success: false, message: 'اختر صفوفًا ضمن المراحل المسجلة في حسابك فقط' });
        }
        if (selectedCourse?.grades?.length && grades.some(grade => !selectedCourse.grades.includes(grade))) {
            return res.status(400).json({ success: false, message: 'الصف المختار غير متاح في هذا الكورس' });
        }
        if (!coverFile && !String(imagePath || '').trim() && !selectedCourse?.imagePath) {
            return res.status(400).json({ success: false, message: 'أضف صورة غلاف أو اختر كورسًا له صورة' });
        }

        let scheduleGroup = null;
        if (req.body.scheduleIndex !== undefined && req.body.scheduleIndex !== '') {
            const index = Number(req.body.scheduleIndex);
            const schedule = Number.isInteger(index) && index >= 0 ? teacher?.schedule?.[index] : null;
            if (!schedule) return res.status(400).json({ success: false, message: 'حصة السنتر المختارة غير صالحة' });
            scheduleGroup = {
                center: schedule.center || '', day: schedule.day || '',
                grade: schedule.grade || '', time: schedule.time || ''
            };
        }

        const formatSize = bytes => bytes >= 1024 * 1024
            ? `${(bytes / (1024 * 1024)).toFixed(1)} MB`
            : `${(bytes / 1024).toFixed(1)} KB`;
        const toAttachments = key => (req.files?.[key] || []).map(file => ({
            name: file.originalname,
            url: file.path,
            size: formatSize(file.size)
        }));
        const video = await Video.create({
            title: String(title).trim(),
            link: videoLink,
            price: normalizedPrice,
            teacherId,
            courseId: courseId || '',
            grades,
            playlistName: String(playlistName || '').trim(),
            examLink: String(examLink || '').trim(),
            requiredExamId: requiredExamId || '',
            startDate: startDate || '',
            endDate: endDate || '',
            releaseAfterDays: Math.max(0, Number(releaseAfterDays) || 0),
            imagePath: coverFile?.path || String(imagePath || '').trim() || selectedCourse?.imagePath || 'imges/logo-light-mode.png',
            bookletFiles: toAttachments('bookletFiles'),
            homeworkFiles: toAttachments('homeworkFiles'),
            scheduleGroup,
            // New teacher uploads remain visible by default; the teacher never
            // receives authority to impersonate another teacher or hide data.
            hidden: false
        });
        saved = true;
        res.status(201).json({ success: true, message: 'تمت إضافة المحاضرة بنجاح', video });
    } catch (err) { next(err); }
    finally {
        if (!saved) {
            const uploaded = Object.values(req.files || {}).flat();
            await Promise.all(uploaded.filter(file => file.public_id).map(file =>
                cloudinary.uploader.destroy(file.public_id, { resource_type: file.resource_type || 'image' }).catch(() => {})
            ));
        }
    }
};
