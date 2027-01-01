const Teacher = require('../models/teacher.model');
const User = require('../../../models/user.model');
const Video = require('../../courses/models/video.model');
const Exam = require('../../exams/models/exam.model');
const VideoQuestion = require('../../courses/models/videoQuestion.model');
const Attendance = require('../models/attendance.model');
const Course = require('../../courses/models/course.model');
const Code = require('../../../models/code.model');
const WalletTransaction = require('../../wallet/models/walletTransaction.model');
const TeacherApplication = require('../models/teacherApplication.model');
const mongoose = require('mongoose');
const crypto = require('crypto');
const { cloudinary } = require('../../../middleware/upload');
const { matchesStudentTeacher } = require('../../../utils/studentAudience');
const { hasTeacherStudentRelationship } = require('../../../utils/authorization');

// المواد المعتمدة فقط؛ تمنع أخطاء الكتابة من إنشاء مادة جديدة في المنصة.
const ALLOWED_SUBJECTS = new Set([
    'اللغة العربية', 'اللغة الإنجليزية', 'الرياضيات', 'العلوم', 'الفيزياء',
    'الكيمياء', 'الأحياء', 'الجيولوجيا', 'التاريخ', 'الجغرافيا',
    'الفلسفة والمنطق', 'علم النفس والاجتماع', 'اللغة الفرنسية',
    'اللغة الألمانية', 'اللغة الإيطالية', 'البرمجة'
]);

function normalizeTeacherSubjects(value) {
    const subjects = String(value || '').split('|').map(subject => subject.trim()).filter(Boolean);
    if (!subjects.length || subjects.some(subject => !ALLOWED_SUBJECTS.has(subject))) return null;
    return [...new Set(subjects)].join(' | ');
}

function normalizeProviderSubject(value) {
    const subjects = String(value || '').split('|').map(subject => subject.trim()).filter(Boolean);
    if (!subjects.length || subjects.some(subject => subject.length > 140 || /[\r\n\u0000-\u001f]/.test(subject))) return null;
    return [...new Set(subjects)].join(' | ');
}

function normalizeTeacherSchedule(value) {
    let entries = value;
    if (typeof entries === 'string') {
        try { entries = JSON.parse(entries); }
        catch { return null; }
    }
    if (!Array.isArray(entries)) return null;
    return entries.map(entry => ({
        center: String(entry?.center || '').trim(),
        day: String(entry?.day || '').trim(),
        grade: String(entry?.grade || '').trim(),
        time: String(entry?.time || '').trim()
    })).filter(entry => entry.center && entry.day && entry.grade && entry.time);
}

function getStudentAcademicLabel(student) {
    if (student?.educationType === 'university') {
        return `طالب جامعي${student.university ? ` · ${String(student.university).trim()}` : ''}`;
    }
    return student?.grade || '—';
}

// استخراج public_id من Cloudinary URL لحذف الصورة
function extractCloudinaryPublicId(url) {
    if (!url || !url.includes('cloudinary.com')) return null;
    try {
        const parts = url.split('/');
        const uploadIndex = parts.indexOf('upload');
        if (uploadIndex === -1) return null;
        // تخطي version (v1234567)
        let startIdx = uploadIndex + 1;
        if (parts[startIdx] && /^v\d+$/.test(parts[startIdx])) startIdx++;
        const fileWithExt = parts.slice(startIdx).join('/');
        return fileWithExt.replace(/\.[^/.]+$/, ''); // إزالة الامتداد
    } catch (e) {
        return null;
    }
}

exports.getFollowerCounts = async (req, res, next) => {
    try {
        const students = await User.find({ role: 'student' }).select('followedTeachers');
        const counts = {};
        students.forEach(s => {
            (s.followedTeachers || []).forEach(tid => {
                counts[tid] = (counts[tid] || 0) + 1;
            });
        });
        res.json(counts);
    } catch (err) {
        next(err);
    }
};

exports.getAllTeachers = async (req, res, next) => {
    try {
        const includeHidden = req.query.includeHidden === 'true' && req.user?.role === 'admin';
        let teachers = await Teacher.find(includeHidden ? {} : { hidden: { $ne: true } }).lean();
        if (req.user?.role === 'student') {
            teachers = teachers.filter(teacher => matchesStudentTeacher(req.user, teacher));
        }
        res.json(teachers);
    } catch (err) {
        next(err);
    }
};

exports.getTeacherById = async (req, res, next) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(404).json({ success: false, message: 'المعلم غير موجود' });
        }

        const teacher = await Teacher.findById(req.params.id);
        const canViewHidden = req.query.includeHidden === 'true' && req.user?.role === 'admin';
        if (!teacher || (teacher.hidden && !canViewHidden)) {
            return res.status(404).json({ success: false, message: 'المعلم غير موجود' });
        }
        if (!matchesStudentTeacher(req.user, teacher)) {
            return res.status(404).json({ success: false, message: 'المعلم غير متاح لبيانات دراستك.' });
        }

        res.json(teacher);
    } catch (err) {
        next(err);
    }
};

// Dashboard data is deliberately resolved from the signed-in teacher account,
// not from a teacherId supplied by the browser alone.
exports.getTeacherDashboard = async (req, res, next) => {
    try {
        const { userId } = req.query;
        if (!mongoose.Types.ObjectId.isValid(req.params.id) || !mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json({ success: false, message: 'بيانات الحساب غير صالحة' });
        }

        const account = await User.findById(userId).select('role teacherId isTeacherAccount');
        const isAuthorizedTeacher = account && account.role === 'teacher' && String(account.teacherId) === String(req.params.id);
        const isAuthorizedAssistant = account && account.role === 'assistant' && String(account.teacherId) === String(req.params.id);
        const isAdmin = account && account.role === 'admin';
        if (!account || (!isAuthorizedTeacher && !isAdmin && !isAuthorizedAssistant)) {
            return res.status(403).json({ success: false, message: 'هذه اللوحة متاحة لحساب المدرس أو مساعده المعتمد فقط' });
        }

        const [teacher, videos, exams] = await Promise.all([
            Teacher.findById(req.params.id).lean(),
            Video.find({ teacherId: String(req.params.id) }).sort({ createdAt: -1 }).lean(),
            Exam.find({ teacherId: String(req.params.id) }).sort({ createdAt: -1 }).lean()
        ]);
        if (!teacher) return res.status(404).json({ success: false, message: 'المعلم غير موجود' });

        const videoIds = videos.map(video => String(video._id));
        const questions = videoIds.length
            ? await VideoQuestion.find({
                videoId: { $in: videoIds }
            }).sort({ createdAt: -1 }).lean()
            : [];

        const watchersByVideo = await Promise.all(videos.map(async video => {
            const conditions = [{ subscribedVideos: String(video._id) }];
            if (video.courseId) conditions.push({ 'subscribedCourses.courseId': String(video.courseId) });
            const watchers = await User.find({ role: 'student', $or: conditions })
                .select('_id firstName lastName username phone grade educationType university governorate')
                .lean();
            return [String(video._id), watchers.map(student => ({
                id: String(student._id),
                name: `${student.firstName || ''} ${student.lastName || ''}`.trim() || student.username || 'طالب',
                phone: student.phone || '—',
                grade: getStudentAcademicLabel(student),
                governorate: student.governorate || '—'
            }))];
        }));
        const watcherMap = Object.fromEntries(watchersByVideo);

        const resultStudentIds = [...new Set(exams.flatMap(exam => (exam.results || []).map(result => result.studentId).filter(Boolean)))];
        const resultStudents = resultStudentIds.length
            ? await User.find({ _id: { $in: resultStudentIds.filter(id => mongoose.Types.ObjectId.isValid(id)) } })
                .select('_id firstName lastName username phone parentPhone grade educationType university governorate').lean()
            : [];
        const studentsMap = Object.fromEntries(resultStudents.map(student => [String(student._id), student]));

        const videoRows = videos.map(video => ({ ...video, watchers: watcherMap[String(video._id)] || [] }));
        const examRows = exams.map(exam => ({
            ...exam,
            results: (exam.results || []).map(result => {
                const student = studentsMap[String(result.studentId)] || {};
                return {
                    ...result,
                    studentName: result.studentName || `${student.firstName || ''} ${student.lastName || ''}`.trim() || student.username || 'طالب',
                    studentPhone: student.phone || result.studentPhone || '—',
                    parentPhone: student.parentPhone || '—',
                    grade: (student._id ? getStudentAcademicLabel(student) : null) || result.grade || '—',
                    governorate: student.governorate || result.governorate || '—'
                };
            })
        }));
        const uniqueViewers = new Set(videoRows.flatMap(video => video.watchers.map(watcher => watcher.id)));
        const resultsCount = examRows.reduce((count, exam) => count + exam.results.length, 0);

        // Scope attendance by this teacher: records linked to this teacher's lectures
        // or in-person center sessions recorded with this teacher's teacherId.
        const attendances = await Attendance.find({
            $or: [
                { teacherId: String(req.params.id) },
                ...(videoIds.length ? [{ videoId: { $in: videoIds } }] : [])
            ]
        }).sort({ scannedAt: -1 }).lean();

        // Real students strictly associated with this teacher (followers, direct center students, video viewers, exam takers, attendees)
        const teacherCourses = await Course.find({ teacherId: String(req.params.id) }).lean();
        const teacherCourseIds = teacherCourses.map(course => String(course._id));
        const [followerStudents, directStudents, courseSubscriberStudents, videoSubscriberStudents] = await Promise.all([
            User.find({ role: 'student', followedTeachers: String(req.params.id) }).select('_id').lean(),
            User.find({ role: 'student', teacherId: String(req.params.id) }).select('_id').lean(),
            teacherCourseIds.length
                ? User.find({ role: 'student', 'subscribedCourses.courseId': { $in: teacherCourseIds } }).select('_id').lean()
                : [],
            videoIds.length
                ? User.find({ role: 'student', subscribedVideos: { $in: videoIds } }).select('_id').lean()
                : []
        ]);
        const followerIds = followerStudents.map(s => String(s._id));
        const directStudentIds = directStudents.map(s => String(s._id));
        const courseSubscriberIds = courseSubscriberStudents.map(s => String(s._id));
        const videoSubscriberIds = videoSubscriberStudents.map(s => String(s._id));

        const allRealTeacherStudents = new Set([
            ...followerIds,
            ...directStudentIds,
            ...courseSubscriberIds,
            ...videoSubscriberIds,
            ...uniqueViewers,
            ...resultStudentIds,
            ...attendances.map(a => String(a.studentId)).filter(Boolean)
        ]);

        // ── Comprehensive Real Analytics for Teacher Dashboard ──
        const [teacherStudents, allUsedCodes, coursePurchaseTransactions] = await Promise.all([
            User.find({
                role: 'student',
                _id: { $in: [...allRealTeacherStudents].filter(id => mongoose.Types.ObjectId.isValid(id)) }
            }).select('_id firstName lastName username phone parentPhone grade educationType university governorate createdAt subscribedVideos subscribedCourses balance lastActive').sort({ createdAt: -1 }).lean(),
            Code.find({ videoId: { $in: videoIds }, used: true }).sort({ updatedAt: -1 }).lean(),
            teacherCourseIds.length
                ? WalletTransaction.find({
                    type: 'course_purchase',
                    direction: 'debit',
                    referenceId: { $in: teacherCourseIds }
                }).lean()
                : []
        ]);

        // 1. Demographics & Groups — only THIS teacher's students
        // teacherStudents contains only students associated with this teacher.

        const gradesCounts = {};
        const govsCounts = {};
        teacherStudents.forEach(s => {
            if (s.grade && s.grade.trim()) {
                const g = s.grade.trim();
                gradesCounts[g] = (gradesCounts[g] || 0) + 1;
            }
            if (s.governorate && s.governorate.trim()) {
                const gov = s.governorate.trim();
                govsCounts[gov] = (govsCounts[gov] || 0) + 1;
            }
        });

        const topGrades = Object.entries(gradesCounts)
            .map(([grade, count]) => ({ grade, count }))
            .sort((a, b) => b.count - a.count)
            .slice(0, 3);

        const topGovs = Object.entries(govsCounts)
            .map(([governorate, count]) => ({ governorate, count }))
            .sort((a, b) => b.count - a.count)
            .slice(0, 10);

        // 2. Active vs Inactive — only from THIS teacher's students
        const activeStudentObjects = [];
        const inactiveStudentObjects = [];
        teacherStudents.forEach(s => {
            const sId = String(s._id);
            // "Active" = subscribed to any of this teacher's videos or courses
            const hasVideoSub = Array.isArray(s.subscribedVideos) &&
                s.subscribedVideos.some(vid => videoIds.includes(String(vid)));
            const hasCoursesSub = Array.isArray(s.subscribedCourses) &&
                s.subscribedCourses.some(c => {
                    const cId = c && (c.courseId || c);
                    return teacherCourses.some(tc => String(tc._id) === String(cId));
                });
            const isViewer = uniqueViewers.has(sId);
            const isAttendee = attendances.some(a => String(a.studentId) === sId);
            const hasResult = resultStudentIds.includes(sId);
            const fullName = `${s.firstName || ''} ${s.lastName || ''}`.trim() || s.username || 'طالب';

            const studentObj = {
                _id: s._id,
                name: fullName,
                phone: s.phone || '—',
                governorate: s.governorate || '—',
                grade: getStudentAcademicLabel(s),
                createdAt: s.createdAt ? new Date(s.createdAt).toISOString().replace('T', ' ').slice(0, 16) : '—'
            };

            if (hasVideoSub || hasCoursesSub || isViewer || isAttendee || hasResult) {
                activeStudentObjects.push({ ...studentObj, status: 'مفعل' });
            } else {
                inactiveStudentObjects.push({ ...studentObj, status: 'لم يشترك بعد' });
            }
        });

        const inactiveStudentsTable = inactiveStudentObjects.map((s, idx) => ({
            index: idx + 1,
            ...s
        }));

        // 3. Top Interactive Students (Strictly Real)
        const studentActivityScores = {};
        videoRows.forEach(v => {
            (v.watchers || []).forEach(w => {
                const wid = String(w.id || w._id);
                studentActivityScores[wid] = (studentActivityScores[wid] || { name: w.name, count: 0 });
                studentActivityScores[wid].count += 1;
            });
        });
        examRows.forEach(e => {
            (e.results || []).forEach(r => {
                const sid = String(r.studentId);
                if (sid) {
                    studentActivityScores[sid] = (studentActivityScores[sid] || { name: r.studentName, count: 0 });
                    studentActivityScores[sid].count += 1;
                }
            });
        });

        const topInteractiveStudents = Object.values(studentActivityScores)
            .sort((a, b) => b.count - a.count)
            .slice(0, 10);

        // 4. Recent Lists (Strictly Real)
        // Recent students = only THIS teacher's students, sorted by join date
        const recentStudents = teacherStudents
            .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
            .slice(0, 6)
            .map(s => {
                let timeAgo = 'حديثاً';
                if (s.createdAt) {
                    const diffHours = Math.round((Date.now() - new Date(s.createdAt).getTime()) / (1000 * 60 * 60));
                    if (diffHours < 1) timeAgo = 'الآن';
                    else if (diffHours < 24) timeAgo = `منذ ${diffHours} ساعة`;
                    else {
                        const days = Math.round(diffHours / 24);
                        timeAgo = days === 1 ? 'منذ يوم' : `منذ ${days} أيام`;
                    }
                }
                return {
                    name: `${s.firstName || ''} ${s.lastName || ''}`.trim() || s.username,
                    grade: getStudentAcademicLabel(s),
                    timeAgo
                };
            });

        const recentLectures = videoRows.slice(0, 6).map(v => ({
            title: v.title,
            teacherName: teacher.name,
            price: v.price != null ? v.price : 0
        }));

        const recentTeachers = [{
            _id: teacher._id,
            name: teacher.name,
            subjectAr: teacher.subjectAr,
            imagePath: teacher.imagePath || '',
            phone: teacher.phone || '',
            whatsapp: teacher.whatsapp || teacher.phone || ''
        }];

        // 5. Monthly Sales & Timeline (Strictly Real Last 6 Months)
        const now = new Date();
        const monthlySales = [];
        for (let i = 5; i >= 0; i--) {
            const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
            const m = String(d.getMonth() + 1).padStart(2, '0');
            const y = d.getFullYear();
            const monthKey = `${m}/${y}`;
            const nextD = new Date(d.getFullYear(), d.getMonth() + 1, 1);

            const codesInMonth = allUsedCodes.filter(c => {
                const cd = new Date(c.updatedAt || c.createdAt);
                return cd >= d && cd < nextD;
            });
            const lecturesAmount = codesInMonth.reduce((sum, c) => sum + (Number(c.value) || 0), 0);
            const coursePurchasesInMonth = coursePurchaseTransactions.filter(transaction => {
                const purchaseDate = new Date(transaction.createdAt);
                return purchaseDate >= d && purchaseDate < nextD;
            });
            const coursesAmount = coursePurchasesInMonth.reduce((sum, transaction) => sum + (Number(transaction.amount) || 0), 0);

            const regsInMonth = teacherStudents.filter(s => {
                const sd = new Date(s.createdAt);
                return sd >= d && sd < nextD;
            }).length;

            monthlySales.push({
                month: monthKey,
                total: lecturesAmount + coursesAmount,
                courses: coursesAmount,
                packages: 0,
                lectures: lecturesAmount,
                centers: 0,
                registrations: regsInMonth
            });
        }

        const totalUsedCodesAmount = allUsedCodes.reduce((sum, c) => sum + (Number(c.value) || 0), 0);
        const totalCoursePurchasesAmount = coursePurchaseTransactions.reduce((sum, transaction) => sum + (Number(transaction.amount) || 0), 0);

        const realStats = {
            videosCount: videoRows.length,
            viewersCount: uniqueViewers.size,
            questionsCount: questions.length,
            examsCount: examRows.length,
            resultsCount,
            attendancesCount: attendances.length,
            totalStudentsCount: allRealTeacherStudents.size,
            teachersCount: 1,
            coursesCount: teacherCourses.length,
            studentsCount: teacherStudents.length
        };

        res.json({
            success: true,
            teacher: {
                _id: teacher._id,
                name: teacher.name,
                subjectAr: teacher.subjectAr,
                providerType: teacher.providerType || 'teacher',
                organization: teacher.organization || '',
                website: teacher.website || '',
                imagePath: teacher.imagePath,
                grades: teacher.grades || []
            },
            stats: realStats,
            analytics: {
                teachersCount: 1,
                studentsCount: teacherStudents.length,
                coursesCount: teacherCourses.length,
                lecturesCount: videoRows.length,
                platformOverview: {
                    teachers: 1,
                    students: teacherStudents.length,
                    courses: teacherCourses.length,
                    lectures: videoRows.length
                },
                monthlySales,
                salesSummary: {
                    totalSales: totalUsedCodesAmount + totalCoursePurchasesAmount,
                    courses: { amount: totalCoursePurchasesAmount, count: coursePurchaseTransactions.length },
                    packages: { amount: 0, count: 0 },
                    lectures: { amount: totalUsedCodesAmount, count: allUsedCodes.length },
                    centers: { amount: 0, count: attendances.length }
                },
                topInteractiveStudents,
                topGrades,
                topGovs,
                activeStudentsStats: {
                    activeCount: activeStudentObjects.length,
                    inactiveCount: inactiveStudentObjects.length,
                    totalCount: teacherStudents.length
                },
                inactiveStudents: inactiveStudentsTable,
                recentLectures,
                recentTeachers,
                recentStudents
            },
            videos: videoRows,
            questions,
            exams: examRows,
            attendances
        });
    } catch (err) { next(err); }
};

exports.toggleTeacherVisibility = async (req, res, next) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ success: false, message: 'معرف المعلم غير صالح' });
        }
        const teacher = await Teacher.findById(req.params.id);
        if (!teacher) return res.status(404).json({ success: false, message: 'المعلم غير موجود' });
        teacher.hidden = !teacher.hidden;
        await teacher.save();
        res.json({ success: true, hidden: teacher.hidden, message: teacher.hidden ? 'تم إخفاء المعلم ومحتواه عن الطلاب' : 'تم إظهار المعلم ومحتواه للطلاب' });
    } catch (err) { next(err); }
};

exports.createTeacher = async (req, res, next) => {
    try {
        const { name, subjectAr, bio, grades } = req.body;
        const providerType = String(req.body.providerType || 'teacher').trim();
        if (!['teacher', 'professor', 'company'].includes(providerType)) {
            return res.status(400).json({ success: false, message: 'نوع الإضافة غير صالح' });
        }
        const cleanName = String(name || '').trim();
        if (!cleanName || !subjectAr) {
            return res.status(400).json({ success: false, message: 'الاسم والمادة مطلوبان' });
        }
        const isSchoolTeacher = providerType === 'teacher';
        const normalizedSubjects = isSchoolTeacher
            ? normalizeTeacherSubjects(subjectAr)
            : normalizeProviderSubject(subjectAr);
        if (!normalizedSubjects) {
            return res.status(400).json({
                success: false,
                message: isSchoolTeacher
                    ? 'يرجى اختيار مادة دراسية معتمدة واحدة على الأقل'
                    : 'يرجى إدخال مادة أو تخصص صحيح'
            });
        }

        // req.file.path = Cloudinary URL بعد الرفع
        const imagePath = req.file ? req.file.path : '';
        let gradesArray = [];
        if (isSchoolTeacher && grades) {
            gradesArray = Array.isArray(grades) ? grades : grades.split(',').map(g => g.trim());
        }

        const defaultTitle = providerType === 'professor' ? 'دكتور'
            : providerType === 'company' ? 'أكاديمية / شركة' : 'أستاذ';
        const newTeacher = new Teacher({
            name: cleanName,
            subjectAr: normalizedSubjects,
            bio: bio || '',
            providerType,
            title: String(req.body.title || defaultTitle).trim().slice(0, 80) || defaultTitle,
            organization: String(req.body.organization || '').trim().slice(0, 160)
                || (providerType === 'company' ? cleanName : ''),
            website: String(req.body.website || '').trim().slice(0, 300),
            imagePath,
            grades: gradesArray
        });

        await newTeacher.save();

        // 1. توليد رقم هاتف عشوائي فريد يبدأ بـ 05
        let uniquePhone = '';
        let existing = null;
        do {
            uniquePhone = '05' + Math.floor(100000000 + Math.random() * 900000000);
            existing = await User.findOne({ phone: uniquePhone });
        } while (existing !== null);

        // 2. توليد كلمة مرور عشوائية
        const randomPassword = crypto.randomBytes(4).toString('hex');

        // 3. حساب المساعد منفصل تماماً عن حساب المدرس الشخصي.
        const assistantUser = new User({
            phone: uniquePhone,
            password: randomPassword,
            role: 'assistant',
            teacherId: newTeacher._id,
            firstName: 'مساعد ' + name,
            lastName: 'التعليمي',
            username: 'helper_' + uniquePhone,
            nationalId: 'helper_' + uniquePhone,
            grade: 'All',
            governorate: 'الكل',
            parentPhone: uniquePhone,
            birthDate: new Date()
        });

        await assistantUser.save();

        res.status(201).json({
            success: true,
            teacher: newTeacher,
            assistantAccount: {
                phone: uniquePhone,
                password: randomPassword
            }
        });
    } catch (err) {
        next(err);
    }
};

exports.updateTeacher = async (req, res, next) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(404).json({ success: false, message: 'المعلم غير موجود' });
        }

        const teacher = await Teacher.findById(req.params.id);
        if (!teacher) {
            return res.status(404).json({ success: false, message: 'المعلم غير موجود' });
        }

        const { name, subjectAr, bio, grades, schedule, teacherAccountPhone, teacherAccountPassword } = req.body;
        const isSchoolTeacher = !teacher.providerType || teacher.providerType === 'teacher';

        if (name) teacher.name = name;
        if (subjectAr !== undefined) {
            const normalizedSubjects = isSchoolTeacher
                ? normalizeTeacherSubjects(subjectAr)
                : normalizeProviderSubject(subjectAr);
            if (!normalizedSubjects) {
                return res.status(400).json({ success: false, message: isSchoolTeacher
                    ? 'يرجى اختيار مواد دراسية معتمدة فقط'
                    : 'يرجى إدخال تخصص صحيح لا يتجاوز 140 حرفًا' });
            }
            teacher.subjectAr = normalizedSubjects;
        }
        if (bio !== undefined) teacher.bio = bio;

        if (grades !== undefined) {
            teacher.grades = Array.isArray(grades) ? grades : grades.split(',').map(g => g.trim());
        }

        if (!isSchoolTeacher) {
            // سناتر ومواعيد المجموعات تخص معلمي المدارس فقط.
            teacher.schedule = [];
        } else if (schedule !== undefined) {
            const normalizedSchedule = normalizeTeacherSchedule(schedule);
            if (!normalizedSchedule) {
                return res.status(400).json({ success: false, message: 'بيانات مواعيد السنتر غير صالحة' });
            }
            teacher.schedule = normalizedSchedule;
        }

        if (req.file) {
            // حذف الصورة القديمة من Cloudinary
            const oldPublicId = extractCloudinaryPublicId(teacher.imagePath);
            if (oldPublicId) {
                cloudinary.uploader.destroy(oldPublicId).catch(e => console.error('خطأ في حذف الصورة القديمة من Cloudinary:', e));
            }
            teacher.imagePath = req.file.path; // Cloudinary URL الجديد
        }

        const phone = String(teacherAccountPhone || '').trim();
        const password = String(teacherAccountPassword || '');
        if (phone) {
            if (!/^01[0125]\d{8}$/.test(phone)) {
                return res.status(400).json({ success: false, message: 'رقم حساب المدرس غير صحيح' });
            }
            // teacherId was stored as either ObjectId or string in older data.
            const accountTeacherIds = [teacher._id, String(teacher._id)];
            let teacherAccount = await User.findOne({ teacherId: { $in: accountTeacherIds }, role: 'teacher', isTeacherAccount: true });
            const takenByAnother = await User.findOne({ phone, _id: { $ne: teacherAccount ? teacherAccount._id : null } });
            if (takenByAnother) {
                return res.status(409).json({
                    success: false,
                    code: 'PHONE_ALREADY_USED',
                    message: 'هذا الرقم مسجل بالفعل في حساب آخر. اختر رقمًا مختلفًا لحساب المدرس؛ لا يمكن ربط رقم واحد بحسابين.'
                });
            }
            if (!teacherAccount) {
                if (!password) return res.status(400).json({ success: false, message: 'أدخل كلمة المرور لإنشاء حساب المدرس' });
                teacherAccount = new User({
                    phone,
                    password,
                    role: 'teacher',
                    isTeacherAccount: true,
                    teacherId: teacher._id,
                    firstName: teacher.name,
                    lastName: 'المدرس',
                    username: `teacher_${phone}`,
                    nationalId: `teacher_${phone}`,
                    grade: 'All',
                    governorate: 'الكل',
                    parentPhone: phone,
                    birthDate: new Date()
                });
            } else {
                teacherAccount.phone = phone;
                teacherAccount.firstName = teacher.name;
                if (password) teacherAccount.password = password;
            }
            await teacherAccount.save();
            teacher.teacherAccountPhone = phone;
        }

        await teacher.save();
        res.json({ success: true, teacher });
    } catch (err) {
        next(err);
    }
};

exports.deleteTeacher = async (req, res, next) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(404).json({ success: false, message: 'المعلم غير موجود' });
        }

        const teacher = await Teacher.findById(req.params.id);
        if (!teacher) {
            return res.status(404).json({ success: false, message: 'المعلم غير موجود' });
        }

        // Do not leave courses, lectures, exams, or student history pointing
        // at a deleted provider. Hide the profile while that content is still
        // in use, then remove the teacher after it has been safely handled.
        const [hasCourses, hasVideos, hasExams, hasAttendance, hasQuestions] = await Promise.all([
            Course.exists({ teacherId: String(teacher._id) }),
            Video.exists({ teacherId: String(teacher._id) }),
            Exam.exists({ teacherId: String(teacher._id) }),
            Attendance.exists({ teacherId: String(teacher._id) }),
            VideoQuestion.exists({ teacherId: String(teacher._id) })
        ]);
        if (hasCourses || hasVideos || hasExams || hasAttendance || hasQuestions) {
            return res.status(409).json({
                success: false,
                message: 'لا يمكن حذف هذا المعلم نهائيًا لوجود كورسات أو محاضرات أو امتحانات أو سجلات طلاب مرتبطة به. أخفه عن الطلاب أو تعامل مع المحتوى المرتبط أولًا.'
            });
        }

        await Teacher.findByIdAndDelete(teacher._id);

        // حذف الصورة من Cloudinary
        const publicId = extractCloudinaryPublicId(teacher.imagePath);
        let imageDeleted = true;
        if (publicId) {
            try {
                const result = await cloudinary.uploader.destroy(publicId, { resource_type: 'image', invalidate: true });
                imageDeleted = result?.result === 'ok' || result?.result === 'not found';
            } catch (error) {
                imageDeleted = false;
                console.error('خطأ في حذف صورة المعلم من Cloudinary:', error.name);
            }
        }

        await User.deleteMany({ teacherId: { $in: [String(teacher._id), teacher._id] } });
        await User.updateMany({ followedTeachers: String(teacher._id) }, {
            $pull: { followedTeachers: String(teacher._id) }
        });
        // Keep the approved application as an audit record without a dangling
        // reference to the removed teacher profile.
        await TeacherApplication.updateMany({ teacherId: teacher._id }, {
            $set: { teacherId: null }
        });

        res.json({
            success: true,
            imageDeleted,
            message: imageDeleted
                ? 'تم حذف المعلم وحسابه وصورته.'
                : 'تم حذف المعلم وحسابه، لكن تعذّر حذف الصورة من التخزين.'
        });
    } catch (err) {
        next(err);
    }
};

exports.getTeacherStudentRecord = async (req, res, next) => {
    try {
        const { id: teacherId, studentId } = req.params;
        if (!mongoose.Types.ObjectId.isValid(teacherId)) {
            return res.status(400).json({ success: false, message: 'معرف المعلم غير صالح' });
        }

        // Authorization check: admin, teacher owner, or assistant of this teacher
        const isSelfTeacher = req.user.role === 'teacher' && String(req.user.teacherId) === String(teacherId);
        const isSelfAssistant = req.user.role === 'assistant' && String(req.user.teacherId) === String(teacherId);
        const isAdmin = req.user.role === 'admin';
        if (!isSelfTeacher && !isSelfAssistant && !isAdmin) {
            return res.status(403).json({ success: false, message: 'غير مصرح لك بعرض بيانات هذا الطالب' });
        }

        // Find student by ID or Phone or Username
        const studentQuery = mongoose.Types.ObjectId.isValid(studentId)
            ? { _id: studentId, role: 'student' }
            : { $or: [{ phone: studentId }, { username: studentId }], role: 'student' };
        
        const studentFields = '_id firstName secondName thirdName lastName username phone parentPhone governorate grade educationType university section secondLanguage createdAt imagePath subscribedVideos watchedVideos subscribedCourses';
        const student = await User.findOne(studentQuery)
            .select(isAdmin ? `${studentFields} nationalId balance lastActive` : studentFields)
            .lean();

        if (!student) {
            return res.status(404).json({ success: false, message: 'الطالب غير موجود' });
        }

        // Load only this teacher's catalogue before checking the student's
        // relationship to it. A teacher must not be able to look up arbitrary
        // students by phone, username, or database ID.
        const [teacher, courses, exams] = await Promise.all([
            Teacher.findById(teacherId).select('name subjectAr').lean(),
            Course.find({ teacherId: String(teacherId) }).select('_id title price').lean(),
            Exam.find({ teacherId: String(teacherId) }).select('_id title totalMarks duration questions results').lean()
        ]);

        const courseIds = courses.map(course => String(course._id));
        const videos = await Video.find({
            $or: [
                { teacherId: String(teacherId) },
                { courseId: { $in: courseIds } }
            ]
        }).select('_id title price playlistName').lean();
        const videoIds = videos.map(v => String(v._id));
        const videoMap = Object.fromEntries(videos.map(v => [String(v._id), v]));
        const courseMap = Object.fromEntries(courses.map(course => [String(course._id), course]));

        // 1. Attendance records for this student and this teacher (centers + online)
        const attendances = await Attendance.find({
            studentId: student._id,
            $or: [
                { teacherId: String(teacherId) },
                ...(videoIds.length ? [{ videoId: { $in: videoIds } }] : [])
            ]
        }).sort({ scannedAt: -1 }).lean();

        // 2. Exam results for this student on this teacher's exams
        const studentExamResults = [];
        exams.forEach(exam => {
            const result = (exam.results || []).find(r => String(r.studentId) === String(student._id));
            if (result) {
                studentExamResults.push({
                    examId: exam._id,
                    examTitle: exam.title,
                    totalMarks: exam.totalMarks || (exam.questions ? exam.questions.length : 0),
                    score: result.score != null ? result.score : 0,
                    percentage: result.percentage != null ? result.percentage : 0,
                    isGraded: result.isGraded !== false,
                    submittedAt: result.submittedAt || null
                });
            }
        });
        studentExamResults.sort((a, b) => new Date(b.submittedAt || 0) - new Date(a.submittedAt || 0));

        if (!isAdmin && !hasTeacherStudentRelationship(student, {
            courseIds,
            videoIds,
            hasAttendance: attendances.length > 0,
            hasExamResult: studentExamResults.length > 0
        })) {
            return res.status(404).json({ success: false, message: 'الطالب غير موجود ضمن سجلات هذا المعلم' });
        }

        // 3. Watched & Subscribed videos for this teacher
        const studentWatchedVideos = [];
        const watchedMap = Object.fromEntries((student.watchedVideos || []).map(w => [String(w.videoId), w]));

        videoIds.forEach(vid => {
            const vObj = videoMap[vid];
            const isSubscribed = Array.isArray(student.subscribedVideos) && student.subscribedVideos.some(entry =>
                String(typeof entry === 'object'
                    ? (entry.videoId?._id || entry.videoId || entry._id || '')
                    : entry) === vid
            );
            const watchInfo = watchedMap[vid];
            if (isSubscribed || watchInfo) {
                studentWatchedVideos.push({
                    videoId: vid,
                    title: vObj ? vObj.title : 'محاضرة',
                    playlistName: vObj ? vObj.playlistName : '',
                    price: vObj ? vObj.price : 0,
                    isSubscribed,
                    isWatched: !!watchInfo,
                    watchCount: watchInfo ? (watchInfo.watchCount || 1) : 0,
                    watchedAt: watchInfo ? watchInfo.watchedAt : null
                });
            }
        });

        const purchasedCourses = (student.subscribedCourses || [])
            .filter(entry => courseIds.includes(String(entry.courseId || entry._id || '')))
            .map(entry => {
                const courseId = String(entry.courseId || entry._id || '');
                const course = courseMap[courseId];
                return {
                    courseId,
                    title: course?.title || 'كورس',
                    price: course?.price ?? 0,
                    purchasedAt: entry.purchasedAt || null,
                    codeUsed: entry.codeUsed || ''
                };
            });

        const fullName = `${student.firstName || ''} ${student.secondName || ''} ${student.lastName || ''}`.replace(/\s+/g, ' ').trim() || student.username;
        const studentResponse = {
            _id: student._id,
            firstName: student.firstName,
            secondName: student.secondName,
            thirdName: student.thirdName,
            lastName: student.lastName,
            username: student.username,
            phone: student.phone,
            parentPhone: student.parentPhone,
            governorate: student.governorate,
            grade: student.grade,
            educationType: student.educationType,
            university: student.university,
            section: student.section,
            secondLanguage: student.secondLanguage,
            createdAt: student.createdAt,
            imagePath: student.imagePath,
            fullName
        };
        if (isAdmin) {
            Object.assign(studentResponse, {
                nationalId: student.nationalId,
                balance: student.balance,
                lastActive: student.lastActive
            });
        }

        res.json({
            success: true,
            teacher,
            student: studentResponse,
            attendances,
            examResults: studentExamResults,
            purchasedCourses,
            watchedVideos: studentWatchedVideos,
            stats: {
                attendancesCount: attendances.length,
                examsCount: studentExamResults.length,
                avgExamScore: studentExamResults.length 
                    ? Math.round(studentExamResults.reduce((sum, e) => sum + Number(e.percentage || 0), 0) / studentExamResults.length) 
                    : 0,
                watchedCount: studentWatchedVideos.filter(v => v.isWatched).length,
                totalTeacherVideos: videos.length
            }
        });
    } catch (err) {
        next(err);
    }
};

exports.getCoordinatorStudents = async (req, res, next) => {
    try {
        const teacherId = String(req.params.id || '').trim();
        if (!mongoose.Types.ObjectId.isValid(teacherId)) {
            return res.status(400).json({ success: false, message: 'معرّف المدرس غير صالح.' });
        }

        const teacher = await Teacher.findById(teacherId).select('_id name subject').lean();
        if (!teacher) {
            return res.status(404).json({ success: false, message: 'المدرس غير موجود.' });
        }

        const [videos, courses, exams] = await Promise.all([
            Video.find({ teacherId }).select('_id').lean(),
            Course.find({ teacherId }).select('_id').lean(),
            Exam.find({ teacherId }).select('results.studentId').lean()
        ]);

        const videoIds = videos.map(v => String(v._id));
        const videoObjectIds = videos.map(v => v._id);
        const courseIds = courses.map(c => String(c._id));
        const resultStudentIds = exams.flatMap(exam => (exam.results || []).map(r => String(r.studentId || '')).filter(Boolean));

        const [followerStudents, directStudents, courseStudents, videoStudents, watcherStudents, attendances] = await Promise.all([
            User.find({ role: 'student', followedTeachers: teacherId }).select('_id').lean(),
            User.find({ role: 'student', teacherId }).select('_id').lean(),
            courseIds.length ? User.find({ role: 'student', 'subscribedCourses.courseId': { $in: courseIds } }).select('_id').lean() : [],
            videoIds.length ? User.find({ role: 'student', subscribedVideos: { $in: videoIds } }).select('_id').lean() : [],
            videoObjectIds.length ? User.find({ role: 'student', 'watchedVideos.videoId': { $in: videoObjectIds } }).select('_id').lean() : [],
            Attendance.find({
                $or: [
                    { teacherId },
                    ...(videoIds.length ? [{ videoId: { $in: videoIds } }] : [])
                ]
            }).select('studentId').lean()
        ]);

        const uniqueIds = new Set([
            ...followerStudents.map(s => String(s._id)),
            ...directStudents.map(s => String(s._id)),
            ...courseStudents.map(s => String(s._id)),
            ...videoStudents.map(s => String(s._id)),
            ...watcherStudents.map(s => String(s._id)),
            ...resultStudentIds,
            ...attendances.map(a => String(a.studentId || '')).filter(Boolean)
        ]);

        const validObjectIds = [...uniqueIds].filter(id => mongoose.Types.ObjectId.isValid(id));
        const students = validObjectIds.length
            ? await User.find({ role: 'student', _id: { $in: validObjectIds } })
                .select('_id firstName secondName thirdName lastName phone grade educationType university governorate')
                .lean()
            : [];

        const groupedMap = new Map();
        const normalizedStudents = students.map(s => {
            const fullName = [s.firstName, s.secondName, s.thirdName, s.lastName]
                .map(part => String(part || '').trim())
                .filter(Boolean)
                .join(' ') || 'طالب';
            const grade = getStudentAcademicLabel(s) || 'غير محدد';
            const record = {
                id: String(s._id),
                fullName,
                phone: String(s.phone || '').trim() || '—',
                grade,
                governorate: String(s.governorate || '').trim() || ''
            };
            if (!groupedMap.has(grade)) groupedMap.set(grade, []);
            groupedMap.get(grade).push(record);
            return record;
        });

        const gradeOrder = [
            'الصف الأول الإعدادي', 'الصف الثاني الإعدادي', 'الصف الثالث الإعدادي',
            'الصف الأول الثانوي', 'الصف الثاني الثانوي', 'الصف الثالث الثانوي'
        ];
        const groups = [...groupedMap.entries()]
            .sort(([a], [b]) => {
                const ia = gradeOrder.indexOf(a);
                const ib = gradeOrder.indexOf(b);
                if (ia !== -1 && ib !== -1) return ia - ib;
                if (ia !== -1) return -1;
                if (ib !== -1) return 1;
                return a.localeCompare(b, 'ar');
            })
            .map(([grade, list]) => ({
                grade,
                count: list.length,
                students: list.sort((a, b) => a.fullName.localeCompare(b.fullName, 'ar'))
            }));

        res.json({
            success: true,
            teacher,
            totalStudents: normalizedStudents.length,
            groups
        });
    } catch (err) {
        next(err);
    }
};
