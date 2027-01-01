const User = require('../models/user.model');
const Code = require('../models/code.model');
const Course = require('../features/courses/models/course.model');
const Video = require('../features/courses/models/video.model');
const Attendance = require('../features/teachers/models/attendance.model');
const Teacher = require('../features/teachers/models/teacher.model');
const WalletTransaction = require('../features/wallet/models/walletTransaction.model');
const mongoose = require('mongoose');
const { cloudinary } = require('../middleware/upload');
const { getAudienceType, matchesStudentAudience, matchesStudentVideo } = require('../utils/studentAudience');
const { isContentAccessBlocked } = require('../utils/contentAccess');

const SELF_UPDATE_FIELDS = new Set([
    'firstName', 'secondName', 'thirdName', 'lastName', 'parentPhone',
    'governorate', 'section', 'secondLanguage'
]);
const ADMIN_UPDATE_FIELDS = new Set([
    ...SELF_UPDATE_FIELDS, 'phone', 'nationalId', 'birthDate', 'grade',
    'balance', 'role', 'isTeacherAccount', 'teacherId'
]);

// Letters (any language), combining marks, spaces, dot and hyphen only. This
// deliberately rejects quotes, angle brackets, semicolons, parentheses and
// backticks, which are the characters used to break out of inline JavaScript
// handlers in the admin UI.
const SAFE_NAME_PATTERN = /^[\p{L}\p{M}\s.-]+$/u;
const NAME_FIELDS = ['firstName', 'secondName', 'thirdName', 'lastName'];

const audienceMatchesStudent = matchesStudentAudience;

async function getAudienceTarget(content) {
    if (content.courseId) {
        const course = await Course.findById(content.courseId).select('audienceType providerType university grades').lean();
        if (course) return course;
    }
    return content;
}

function normalizeName(value) {
    return String(value).trim().replace(/\s+/g, ' ');
}

function validateNames(payload) {
    for (const field of NAME_FIELDS) {
        if (!Object.prototype.hasOwnProperty.call(payload, field)) continue;
        const normalized = normalizeName(payload[field] ?? '');
        const optionalMiddleName = field === 'secondName' || field === 'thirdName';
        // Middle names are optional on existing records, so an empty value is
        // accepted there. First/last names must still be real names.
        if (optionalMiddleName && normalized === '') {
            payload[field] = '';
            continue;
        }
        if (normalized.length > 60 || !SAFE_NAME_PATTERN.test(normalized)) {
            return { error: 'يجب أن يحتوي الاسم على حروف فقط بدون رموز أو علامات' };
        }
        if ((field === 'firstName' || field === 'lastName') && normalized.length < 2) {
            return { error: 'الاسم الأول واسم العائلة مطلوبان' };
        }
        payload[field] = normalized;
    }
    return null;
}

function escapeRegExp(value) {
    return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function pickAllowedUpdates(payload, allowedFields) {
    return Object.fromEntries(Object.entries(payload || {}).filter(([key]) => allowedFields.has(key)));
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

exports.follow = async (req, res, next) => {
    try {
        const { teacherId } = req.body;
        if (!mongoose.Types.ObjectId.isValid(req.params.id) || req.params.id === 'admin-master-id') {
            return res.status(400).json({ success: false, message: 'معرف مستخدم غير صالح' });
        }
        if (!mongoose.Types.ObjectId.isValid(teacherId)) {
            return res.status(400).json({ success: false, message: 'معرف المعلم غير صالح' });
        }
        const Teacher = require('../features/teachers/models/teacher.model');
        const teacher = await Teacher.findById(teacherId).select('hidden').lean();
        if (!teacher || teacher.hidden) {
            return res.status(404).json({ success: false, message: 'المعلم غير موجود' });
        }
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ success: false, message: 'المستخدم غير موجود' });

        if (!user.followedTeachers) user.followedTeachers = [];

        const index = user.followedTeachers.indexOf(teacherId);
        let isFollowing = false;

        if (index > -1) {
            user.followedTeachers.splice(index, 1); // إلغاء المتابعة
        } else {
            user.followedTeachers.push(teacherId); // تفعيل المتابعة
            isFollowing = true;
        }

        await user.save();
        res.json({ success: true, isFollowing, followedTeachers: user.followedTeachers });
    } catch (err) {
        next(err);
    }
};

exports.subscribe = async (req, res, next) => {
    try {
        const { codeStr, videoId } = req.body;
        if (!mongoose.Types.ObjectId.isValid(req.params.id) || req.params.id === 'admin-master-id') {
            return res.status(400).json({ success: false, message: 'معرف مستخدم غير صالح' });
        }
        if (!mongoose.Types.ObjectId.isValid(videoId)) {
            return res.status(400).json({ success: false, message: 'معرف المحاضرة غير صالح' });
        }

        const [video, code] = await Promise.all([
            Video.findById(videoId).select('hidden grades closed courseId audienceType providerType university').lean(),
            Code.findOne({ code: String(codeStr || '').trim().toUpperCase(), videoId })
        ]);
        if (!video || video.hidden || video.closed) {
            return res.status(404).json({ success: false, message: 'المحاضرة غير متاحة' });
        }
        if (video.courseId) {
            return res.status(400).json({ success: false, requiresCourseEnrollment: true, message: 'اشترك في الكورس أولاً؛ لا يمكن فتح محاضراته بكود منفصل.' });
        }
        // 1. التحقق من كود الشحن وصلاحيته لهذا الفيديو
        if (!code) {
            return res.status(404).json({ success: false, message: 'كود الشحن غير صحيح أو لا يخص هذه المحاضرة' });
        }
        if (code.used || code.views >= 1) {
            return res.status(400).json({ success: false, message: 'هذا الكود مستخدم بالفعل (صالح للاستخدام مرة واحدة فقط)' });
        }
        if (code.studentId && code.studentId.toString() !== req.params.id) {
            return res.status(403).json({ success: false, message: 'كود الشحن مستخدم بالفعل بواسطة طالب آخر' });
        }

        // 2. تحديث بيانات المستخدم (إضافة المحاضرة لكورسات الطالب)
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ success: false, message: 'المستخدم غير موجود' });
        if (isContentAccessBlocked(user, { videoId: video._id, courseId: video.courseId })) {
            return res.status(403).json({ success: false, message: 'تم إيقاف الوصول إلى هذه المحاضرة لهذا الطالب من الإدارة.' });
        }
        const target = await getAudienceTarget(video);
        if (!matchesStudentVideo(user, video, target)) {
            return res.status(403).json({ success: false, message: 'هذه المحاضرة غير متاحة لبيانات دراستك.' });
        }

        // Claim the code atomically so two students cannot spend it at once.
        const claimed = await Code.findOneAndUpdate(
            {
                _id: code._id,
                used: { $ne: true },
                views: { $lt: 1 },
                $or: [{ studentId: { $exists: false } }, { studentId: null }, { studentId: req.params.id }]
            },
            { $inc: { views: 1 }, $set: { used: true, studentId: req.params.id } },
            { new: true }
        );
        if (!claimed) {
            return res.status(400).json({ success: false, message: 'هذا الكود مستخدم بالفعل (صالح للاستخدام مرة واحدة فقط)' });
        }

        if (!user.subscribedVideos) user.subscribedVideos = [];
        const alreadySubscribed = user.subscribedVideos.map(String).includes(String(videoId));
        if (!alreadySubscribed) {
            user.subscribedVideos.push(videoId);
        }
        await user.save();
        res.json({ success: true, remainingViews: 0, user });
    } catch (err) {
        next(err);
    }
};

// Free lectures still require a one-click subscription.  This gives teachers
// an accurate watcher list without requiring a recharge code from students.
exports.subscribeFree = async (req, res, next) => {
    try {
        const { videoId } = req.body;
        const studentId = req.params.id;
        if (!mongoose.Types.ObjectId.isValid(studentId)) {
            return res.status(400).json({ success: false, message: 'معرف المستخدم غير صالح' });
        }
        if (!mongoose.Types.ObjectId.isValid(videoId)) {
            return res.status(400).json({ success: false, message: 'معرف المحاضرة غير صالح' });
        }

        const [user, video, codeCount] = await Promise.all([
            User.findById(studentId),
            Video.findById(videoId),
            Code.countDocuments({ videoId })
        ]);
        if (!user) return res.status(404).json({ success: false, message: 'المستخدم غير موجود' });
        if (!video || video.hidden) return res.status(404).json({ success: false, message: 'المحاضرة غير موجودة' });
        if (isContentAccessBlocked(user, { videoId: video._id, courseId: video.courseId })) {
            return res.status(403).json({ success: false, message: 'تم إيقاف الوصول إلى هذه المحاضرة لهذا الطالب من الإدارة.' });
        }
        if (video.closed) return res.status(403).json({ success: false, message: 'هذه المحاضرة مغلقة حالياً' });
        const target = await getAudienceTarget(video);
        if (!matchesStudentVideo(user, video, target)) {
            return res.status(403).json({ success: false, message: 'هذه المحاضرة غير متاحة لبيانات دراستك.' });
        }

        if (video.courseId) {
            return res.status(400).json({ success: false, requiresCourseEnrollment: true, message: 'اشترك في الكورس أولاً؛ الاشتراك المجاني الفردي لا يفتح محاضرات الكورسات.' });
        }

        // A zero/blank price with no generated codes is a free lecture.
        if (Number(video.price || 0) !== 0 || codeCount > 0) {
            return res.status(400).json({ success: false, requiresCode: true, message: 'هذه المحاضرة تحتاج كود اشتراك' });
        }

        if (!user.subscribedVideos) user.subscribedVideos = [];
        if (!user.subscribedVideos.map(String).includes(String(videoId))) {
            user.subscribedVideos.push(videoId);
            await user.save();
        }
        res.json({ success: true, message: 'تم الاشتراك المجاني في المحاضرة بنجاح', subscribedVideos: user.subscribedVideos });
    } catch (err) {
        next(err);
    }
};

exports.subscribeCourse = (req, res, next) => exports.buyCourseBalance(req, res, next);

exports.buyCourseBalance = async (req, res, next) => {
    try {
        const { courseId } = req.body;
        const studentId = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(studentId) || studentId === 'admin-master-id') {
            return res.status(400).json({ success: false, message: 'معرف طالب غير صالح' });
        }
        if (!mongoose.Types.ObjectId.isValid(courseId)) {
            return res.status(400).json({ success: false, message: 'معرف الكورس غير صالح' });
        }

        const course = await Course.findById(courseId);
        if (!course || course.hidden) return res.status(404).json({ success: false, message: 'الكورس غير موجود' });

        const hasLegacyCourseCodes = Number(course.price) === 0 && course.requiresCode == null
            ? Boolean(await Code.exists({ videoId: courseId }))
            : false;
        const requiresCode = course.requiresCode === true || hasLegacyCourseCodes;
        const isOpenCourse = !requiresCode && (course.price == null || Number(course.price) === 0);
        if (isOpenCourse) {
            return res.status(400).json({ success: false, message: 'هذا الكورس مفتوح ومتاح بدون شراء' });
        }
        const price = Number(course.price);
        if (!Number.isFinite(price) || price <= 0) {
            return res.status(400).json({ success: false, message: 'سعر هذا الكورس غير محدد؛ لا يمكن الاشتراك إلا بعد تحديد سعر للمحفظة.' });
        }

        let session;
        try {
            session = await mongoose.startSession();
            let result;
            await session.withTransaction(async () => {
                const user = await User.findOne({ _id: studentId, role: 'student' }).session(session);
                if (!user) throw Object.assign(new Error('الطالب غير موجود'), { statusCode: 404 });
                if (isContentAccessBlocked(user, { courseId: course._id })) {
                    throw Object.assign(new Error('تم إيقاف الوصول إلى هذا الكورس لهذا الطالب من الإدارة.'), { statusCode: 403 });
                }
                if (!audienceMatchesStudent(user, course)) {
                    throw Object.assign(new Error('هذا الكورس متاح للطلاب الجامعيين فقط.'), { statusCode: 403 });
                }
                if (getAudienceType(course) === 'school' && Array.isArray(course.grades) && course.grades.length && !course.grades.includes(user.grade)) {
                    throw Object.assign(new Error('هذا الكورس غير متاح لصفك الدراسي.'), { statusCode: 403 });
                }

                if (!user.subscribedCourses) user.subscribedCourses = [];
                if (user.subscribedCourses.some(entry => String(entry.courseId) === String(courseId))) {
                    throw Object.assign(new Error('أنت مشترك بالفعل في هذا الكورس'), { statusCode: 400 });
                }
                if ((user.balance || 0) < price) {
                    throw Object.assign(new Error('رصيد المحفظة غير كافٍ لشراء هذا الكورس. اشحن المحفظة ثم حاول مرة أخرى.'), { statusCode: 400 });
                }

                user.balance = (Number(user.balance) || 0) - price;
                user.subscribedCourses.push({
                    courseId,
                    purchasedAt: new Date(),
                    codeUsed: 'WALLET_BALANCE'
                });
                await user.save({ session });

                if (price > 0) {
                    await WalletTransaction.create([{
                        userId: user._id,
                        type: 'course_purchase',
                        direction: 'debit',
                        amount: price,
                        balanceAfter: user.balance,
                        description: `شراء كورس: ${course.title || 'كورس'}`.slice(0, 250),
                        referenceId: String(course._id)
                    }], { session });
                }

                result = {
                    success: true,
                    message: 'تم شراء الكورس بنجاح من رصيد المحفظة 🎉',
                    balance: user.balance,
                    user
                };
            });
            res.json(result);
        } catch (err) {
            if (err.statusCode) return res.status(err.statusCode).json({ success: false, message: err.message });
            next(err);
        } finally {
            if (session) await session.endSession();
        }
    } catch (err) {
        next(err);
    }
};

exports.getAllUsers = async (req, res, next) => {
    try {
        const users = await User.find({ role: 'student' }).select('-password');
        res.json(users);
    } catch (err) {
        next(err);
    }
};

exports.getUserById = async (req, res, next) => {
    try {
        if (req.params.id === 'admin-master-id') {
            return res.json({
                success: true,
                user: {
                    _id: 'admin-master-id',
                    role: 'admin',
                    firstName: 'الإدارة',
                    lastName: '',
                    phone: '01556448880'
                }
            });
        }

        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ success: false, message: 'معرف مستخدم غير صالح' });
        }

        const user = await User.findById(req.params.id).select('-password');
        if (!user) return res.status(404).json({ success: false, message: 'المستخدم غير موجود' });
        res.json({ success: true, user });
    } catch (err) {
        next(err);
    }
};

exports.updateContentAccessBlock = async (req, res, next) => {
    try {
        const { contentType, contentId, blocked } = req.body || {};
        if (!mongoose.Types.ObjectId.isValid(req.params.id) ||
            !['video', 'course'].includes(contentType) ||
            !mongoose.Types.ObjectId.isValid(String(contentId || '')) ||
            typeof blocked !== 'boolean') {
            return res.status(400).json({ success: false, message: 'بيانات إيقاف المحتوى غير صحيحة.' });
        }

        const ContentModel = contentType === 'video' ? Video : Course;
        const [student, content] = await Promise.all([
            User.findOne({ _id: req.params.id, role: 'student' }).select('_id contentAccessBlocks').lean(),
            ContentModel.findById(contentId).select('_id').lean()
        ]);
        if (!student) return res.status(404).json({ success: false, message: 'الطالب غير موجود.' });
        if (!content) return res.status(404).json({ success: false, message: 'المحتوى غير موجود.' });

        const lock = { contentType, contentId: String(content._id) };
        const alreadyBlocked = (student.contentAccessBlocks || []).some(item =>
            item.contentType === contentType && String(item.contentId) === lock.contentId
        );
        const updated = blocked
            ? alreadyBlocked
                ? student
                : await User.findOneAndUpdate(
                    {
                        _id: student._id,
                        role: 'student',
                        contentAccessBlocks: { $not: { $elemMatch: lock } }
                    },
                    { $push: { contentAccessBlocks: lock } },
                    { new: true }
                ).select('contentAccessBlocks').lean()
            : await User.findOneAndUpdate(
                { _id: student._id, role: 'student' },
                { $pull: { contentAccessBlocks: lock } },
                { new: true }
            ).select('contentAccessBlocks').lean();

        const latest = updated || await User.findById(student._id).select('contentAccessBlocks').lean();
        if (!latest) return res.status(404).json({ success: false, message: 'الطالب غير موجود.' });
        res.json({
            success: true,
            blocked,
            contentAccessBlocks: latest.contentAccessBlocks || [],
            message: blocked ? 'تم إيقاف وصول الطالب إلى المحتوى.' : 'تمت إعادة إتاحة المحتوى للطالب.'
        });
    } catch (err) {
        next(err);
    }
};

exports.deleteUser = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id);
        if (user && user.imagePath) {
            try {
                const publicId = extractCloudinaryPublicId(user.imagePath);
                if (publicId) await cloudinary.uploader.destroy(publicId);
            } catch (e) {
                console.error('Error deleting user avatar from Cloudinary:', e);
            }
        }
        await User.findByIdAndDelete(req.params.id);
        res.json({ success: true });
    } catch (err) {
        next(err);
    }
};

exports.updateUser = async (req, res, next) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ success: false, message: 'معرف المستخدم غير صالح' });
        }
        const allowedFields = req.user.role === 'admin' ? ADMIN_UPDATE_FIELDS : SELF_UPDATE_FIELDS;
        const updateData = pickAllowedUpdates(req.body, allowedFields);
        const nameError = validateNames(updateData);
        if (nameError) {
            return res.status(400).json({ success: false, message: nameError.error });
        }
        if (Object.prototype.hasOwnProperty.call(updateData, 'balance')) {
            updateData.balance = Math.max(0, Number(updateData.balance) || 0);
        }
        if (Object.prototype.hasOwnProperty.call(updateData, 'role') && !['student', 'admin', 'teacher', 'assistant'].includes(updateData.role)) {
            return res.status(400).json({ success: false, message: 'صلاحية المستخدم غير صحيحة' });
        }
        if (!Object.keys(updateData).length) {
            return res.status(400).json({ success: false, message: 'لا توجد بيانات مسموح بتحديثها' });
        }

        if (Object.prototype.hasOwnProperty.call(updateData, 'balance')) {
            let session;
            try {
                session = await mongoose.startSession();
                let updated;
                await session.withTransaction(async () => {
                    const user = await User.findById(req.params.id).session(session);
                    if (!user) throw Object.assign(new Error('المستخدم غير موجود'), { statusCode: 404 });

                    const previousBalance = Math.max(0, Number(user.balance) || 0);
                    user.set(updateData);
                    await user.save({ session });

                    const difference = Number(user.balance) - previousBalance;
                    if (difference !== 0) {
                        await WalletTransaction.create([{
                            userId: user._id,
                            type: 'admin_adjustment',
                            direction: difference > 0 ? 'credit' : 'debit',
                            amount: Math.abs(difference),
                            balanceAfter: user.balance,
                            description: 'تعديل إداري للرصيد',
                            performedBy: req.user._id
                        }], { session });
                    }

                    updated = await User.findById(user._id).select('-password').session(session);
                });
                return res.json({ success: true, user: updated });
            } catch (err) {
                if (err.statusCode) return res.status(err.statusCode).json({ success: false, message: err.message });
                return next(err);
            } finally {
                if (session) await session.endSession();
            }
        }

        const updated = await User.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true }).select('-password');
        if (!updated) return res.status(404).json({ success: false, message: 'المستخدم غير موجود' });
        res.json({ success: true, user: updated });
    } catch (err) {
        next(err);
    }
};

exports.uploadAvatar = async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, message: 'لم يتم تحديد أي صورة لرفعها' });
        }

        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ success: false, message: 'المستخدم غير موجود' });
        }

        if (user.imagePath) {
            try {
                const publicId = extractCloudinaryPublicId(user.imagePath);
                if (publicId) await cloudinary.uploader.destroy(publicId);
            } catch (e) {
                console.error('Error deleting old avatar from Cloudinary:', e);
            }
        }

        user.imagePath = req.file.path;
        await user.save();

        const userData = user.toObject();
        delete userData.password;

        res.json({
            success: true,
            message: 'تم تحديث الصورة الشخصية بنجاح ✅',
            imagePath: user.imagePath,
            user: userData
        });
    } catch (err) {
        next(err);
    }
};

exports.removeDevice = async (req, res, next) => {
    try {
        const { id, deviceId } = req.params;
        if (!id || !deviceId) {
            return res.status(400).json({ success: false, message: 'معرف المستخدم ومعرف الجهاز مطلوبان' });
        }

        const user = await User.findById(id);
        if (!user) {
            return res.status(404).json({ success: false, message: 'المستخدم غير موجود' });
        }

        user.devices = (user.devices || []).filter(d => d.deviceId !== deviceId);
        await user.save();

        res.json({ success: true, message: 'تم إلغاء ربط الجهاز بنجاح ✅' });
    } catch (err) {
        next(err);
    }
};

exports.studentAttendance = async (req, res, next) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id) && id !== 'admin-master-id') {
            return res.status(400).json({ success: false, message: 'معرف غير صالح' });
        }

        const user = await User.findById(id);
        if (!user) return res.status(404).json({ success: false, message: 'المستخدم غير موجود' });

        const username = user.username || '';
        const phone = user.phone || '';
        const conditions = [{ studentId: id }];
        if (phone) conditions.push({ studentPhone: phone });
        if (username) {
            // Escape the username before building the prefix expression;
            // otherwise a crafted username turns the query into a wildcard
            // that returns every student's attendance records.
            conditions.push({ studentEmail: new RegExp('^' + escapeRegExp(username) + '@', 'i') });
        }

        const records = await Attendance.find({ $or: conditions }).sort({ scannedAt: -1 });

        res.json({ success: true, attendance: records });
    } catch (err) {
        next(err);
    }
};

exports.registerAttendance = async (req, res, next) => {
    try {
        const { studentId: scannedData, videoId, day, grade, time } = req.body;
        const center = req.body.center || req.body.centerName || '—';
        const scannedAt = req.body.scannedAt ? new Date(req.body.scannedAt) : new Date();

        if (!scannedData) {
            return res.status(400).json({ success: false, message: 'بيانات الطالب مطلوبة' });
        }

        const isAdmin = req.user.role === 'admin';
        const accountTeacherId = isAdmin
            ? String(req.body.teacherId || '')
            : String(req.user.teacherId || '');
        if (!mongoose.Types.ObjectId.isValid(accountTeacherId)) {
            return res.status(403).json({ success: false, message: 'الحساب غير مرتبط بمدرس معتمد' });
        }
        if (!Number.isFinite(scannedAt.getTime())) {
            return res.status(400).json({ success: false, message: 'تاريخ تسجيل الحضور غير صالح' });
        }

        const teacherExists = await Teacher.exists({ _id: accountTeacherId });
        if (!teacherExists) {
            return res.status(404).json({ success: false, message: 'المدرس غير موجود' });
        }

        const hasVideo = videoId && videoId !== 'none' && videoId !== 'pending' && videoId !== 'null' && String(videoId).trim() !== '';

        const attendanceTeacherId = accountTeacherId;
        let video = null;
        if (hasVideo) {
            if (!mongoose.Types.ObjectId.isValid(videoId)) {
                return res.status(400).json({ success: false, message: 'بيانات المحاضرة غير صالحة' });
            }
            video = await Video.findById(videoId).select('teacherId').lean();
            if (!video || !video.teacherId) {
                return res.status(404).json({ success: false, message: 'المحاضرة أو مدرسها غير موجود' });
            }
            if (String(video.teacherId) !== attendanceTeacherId) {
                return res.status(403).json({ success: false, message: 'المحاضرة لا تتبع المدرس المحدد' });
            }
        }

        const normalizedScannedData = String(scannedData).trim().toLowerCase();
        const username = normalizedScannedData.includes('@') ? normalizedScannedData.split('@')[0] : normalizedScannedData;

        const user = await User.findOne({
            role: 'student',
            $or: [
                { username: new RegExp('^' + username.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$', 'i') },
                { phone: username },
                ...(mongoose.Types.ObjectId.isValid(username) ? [{ _id: username }] : [])
            ]
        });

        if (!user) {
            return res.status(404).json({ success: false, message: 'الطالب غير مسجل بالمنصة' });
        }

        if (hasVideo) {
            if (!user.subscribedVideos) user.subscribedVideos = [];
            if (!user.subscribedVideos.map(String).includes(String(videoId))) {
                user.subscribedVideos.push(videoId);
                await user.save();
            }
        }

        const startOfDay = new Date(scannedAt);
        startOfDay.setHours(0, 0, 0, 0);
        const endOfDay = new Date(scannedAt);
        endOfDay.setHours(23, 59, 59, 999);
        const existing = await Attendance.findOne({
            studentId: user._id,
            teacherId: attendanceTeacherId,
            center: center || '—',
            scannedAt: { $gte: startOfDay, $lte: endOfDay }
        }).lean();
        if (existing) {
            return res.json({
                success: true,
                isDuplicate: true,
                message: 'الطالب مسجل بالفعل في هذا السنتر اليوم.',
                studentName: existing.studentName,
                hasVideo
            });
        }

        const attendance = new Attendance({
            studentId: user._id,
            studentName: `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.username,
            studentPhone: user.phone || '',
            studentEmail: `${user.username}@edgeacademy.edu`,
            videoId: hasVideo ? videoId : 'none',
            teacherId: attendanceTeacherId,
            center: center || '—',
            day: day || '—',
            grade: grade || user.grade || '—',
            time: time || '—',
            scannedAt: scannedAt
        });

        await attendance.save();

        res.json({
            success: true,
            message: hasVideo
                ? 'تم تسجيل الحضور وفتح المحاضرة للطالب بنجاح ✅'
                : 'تم تسجيل حضور الطالب في السنتر بنجاح ✅',
            studentName: attendance.studentName,
            hasVideo
        });
    } catch (err) {
        next(err);
    }
};

exports.syncOfflineAttendance = async (req, res, next) => {
    try {
        const { records } = req.body;
        if (!Array.isArray(records) || records.length === 0) {
            return res.status(400).json({ success: false, message: 'لا توجد تسجيلات للمزامنة' });
        }
        if (records.length > 250) {
            return res.status(413).json({ success: false, message: 'أرسل 250 تسجيلاً كحد أقصى في كل مزامنة' });
        }

        const isAdmin = req.user.role === 'admin';
        const accountTeacherId = isAdmin ? '' : String(req.user.teacherId || '');
        if (!isAdmin && !mongoose.Types.ObjectId.isValid(accountTeacherId)) {
            return res.status(403).json({ success: false, message: 'الحساب غير مرتبط بمدرس معتمد' });
        }

        const results = [];
        let syncedCount = 0;
        let duplicateCount = 0;
        let failedCount = 0;
        const teacherExistsCache = new Map();
        const videoCache = new Map();

        const pushResult = (index, result) => results.push({ index, ...result });

        for (const [index, rawRecord] of records.entries()) {
            const rec = rawRecord && typeof rawRecord === 'object' ? rawRecord : {};
            try {
                const scannedData = rec.studentId || rec.scannedData;
                if (!scannedData) {
                    failedCount++;
                    pushResult(index, { success: false, message: 'بيانات الطالب مطلوبة' });
                    continue;
                }

                const teacherId = isAdmin
                    ? String(rec.teacherId || req.body.teacherId || '')
                    : accountTeacherId;
                if (!mongoose.Types.ObjectId.isValid(teacherId)) {
                    failedCount++;
                    pushResult(index, { studentId: scannedData, success: false, message: 'المدرس المحدد غير صالح' });
                    continue;
                }
                if (!teacherExistsCache.has(teacherId)) {
                    teacherExistsCache.set(teacherId, Boolean(await Teacher.exists({ _id: teacherId })));
                }
                if (!teacherExistsCache.get(teacherId)) {
                    failedCount++;
                    pushResult(index, { studentId: scannedData, success: false, message: 'المدرس غير موجود' });
                    continue;
                }

                const videoId = rec.videoId;
                const hasVideo = videoId && videoId !== 'none' && videoId !== 'pending' && videoId !== 'null' && String(videoId).trim() !== '';
                let video = null;
                if (hasVideo) {
                    if (!mongoose.Types.ObjectId.isValid(videoId)) {
                        failedCount++;
                        pushResult(index, { studentId: scannedData, success: false, message: 'بيانات المحاضرة غير صالحة' });
                        continue;
                    }
                    if (!videoCache.has(String(videoId))) {
                        videoCache.set(String(videoId), await Video.findById(videoId).select('teacherId').lean());
                    }
                    video = videoCache.get(String(videoId));
                    if (!video || String(video.teacherId || '') !== teacherId) {
                        failedCount++;
                        pushResult(index, { studentId: scannedData, success: false, message: 'المحاضرة لا تتبع المدرس المحدد' });
                        continue;
                    }
                }

                const normalizedScannedData = String(scannedData).trim().toLowerCase();
                const username = normalizedScannedData.includes('@') ? normalizedScannedData.split('@')[0] : normalizedScannedData;

                const user = await User.findOne({
                    role: 'student',
                    $or: [
                        { username: new RegExp('^' + username.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$', 'i') },
                        { phone: username },
                        ...(mongoose.Types.ObjectId.isValid(username) ? [{ _id: username }] : [])
                    ]
                });

                if (!user) {
                    failedCount++;
                    pushResult(index, { studentId: scannedData, success: false, message: 'الطالب غير مسجل بالمنصة' });
                    continue;
                }

                const center = rec.center || rec.centerName || '—';
                const day = rec.day || '—';
                const grade = rec.grade || user.grade || '—';
                const time = rec.time || '—';
                const scannedAt = rec.scannedAt ? new Date(rec.scannedAt) : new Date();
                if (!Number.isFinite(scannedAt.getTime())) {
                    failedCount++;
                    pushResult(index, { studentId: scannedData, success: false, message: 'تاريخ تسجيل الحضور غير صالح' });
                    continue;
                }

                if (hasVideo) {
                    if (!user.subscribedVideos) user.subscribedVideos = [];
                    if (!user.subscribedVideos.map(String).includes(String(videoId))) {
                        user.subscribedVideos.push(videoId);
                        await user.save();
                    }
                }

                // Check for duplicate attendance on the same day for same student and center
                const startOfDay = new Date(scannedAt);
                startOfDay.setHours(0, 0, 0, 0);
                const endOfDay = new Date(scannedAt);
                endOfDay.setHours(23, 59, 59, 999);

                const existing = await Attendance.findOne({
                    studentId: user._id,
                    teacherId: teacherId,
                    center: center,
                    scannedAt: { $gte: startOfDay, $lte: endOfDay }
                });

                if (existing) {
                    duplicateCount++;
                    pushResult(index, {
                        studentId: scannedData,
                        studentName: existing.studentName,
                        success: true,
                        isDuplicate: true,
                        message: 'مسجل مسبقاً لهذا اليوم'
                    });
                    continue;
                }

                const attendance = new Attendance({
                    studentId: user._id,
                    studentName: `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.username,
                    studentPhone: user.phone || '',
                    studentEmail: `${user.username}@edgeacademy.edu`,
                    videoId: hasVideo ? videoId : 'none',
                    teacherId: teacherId,
                    center: center,
                    day: day,
                    grade: grade,
                    time: time,
                    scannedAt: scannedAt
                });

                await attendance.save();
                syncedCount++;
                pushResult(index, {
                    studentId: scannedData,
                    studentName: attendance.studentName,
                    success: true,
                    isDuplicate: false
                });

            } catch (err) {
                failedCount++;
                pushResult(index, { studentId: rec.studentId || rec.scannedData, success: false, message: 'تعذر حفظ تسجيل الحضور' });
            }
        }

        res.json({
            success: true,
            syncedCount,
            duplicateCount,
            failedCount,
            totalRecords: records.length,
            results,
            message: `تمت مزامنة ${syncedCount} تسجيل حضور بنجاح.`
        });
    } catch (err) {
        next(err);
    }
};

exports.pendingSessions = async (req, res, next) => {
    try {
        const match = { videoId: 'pending' };
        if (req.user.role !== 'admin') {
            if (!req.user.teacherId) {
                return res.status(403).json({ success: false, message: 'حساب المدرس أو المساعد غير مرتبط بمدرس' });
            }
            match.teacherId = String(req.user.teacherId);
        }
        const results = await Attendance.aggregate([
            { $match: match },
            {
                $group: {
                    _id: {
                        center: '$center',
                        day: '$day',
                        grade: '$grade'
                    },
                    count: { $sum: 1 }
                }
            }
        ]);

        const sessions = results.map(doc => ({
            center: doc._id.center,
            day: doc._id.day,
            grade: doc._id.grade,
            count: doc.count
        }));

        res.json({ success: true, sessions });
    } catch (err) {
        next(err);
    }
};

exports.listCoordinators = async (_req, res, next) => {
    try {
        const coordinators = await User.find({ role: 'coordinator' })
            .select('_id firstName lastName phone username createdAt')
            .sort({ createdAt: -1 })
            .lean();
        res.json({ success: true, coordinators });
    } catch (err) {
        next(err);
    }
};

exports.createCoordinator = async (req, res, next) => {
    try {
        const firstName = normalizeName(req.body?.firstName || '');
        const lastName = normalizeName(req.body?.lastName || '') || 'متابع';
        const phone = String(req.body?.phone || '').trim();
        const password = String(req.body?.password || '');

        if (firstName.length < 2 || !SAFE_NAME_PATTERN.test(firstName)) {
            return res.status(400).json({ success: false, message: 'أدخل اسماً صحيحاً لمسؤول المتابعة.' });
        }
        if (!/^01[0125]\d{8}$/.test(phone)) {
            return res.status(400).json({ success: false, message: 'أدخل رقم هاتف مصري صحيح مكون من 11 رقماً.' });
        }
        if (password.length < 6) {
            return res.status(400).json({ success: false, message: 'كلمة المرور يجب ألا تقل عن 6 أحرف.' });
        }

        const existing = await User.findOne({ phone }).lean();
        if (existing) {
            return res.status(409).json({ success: false, message: 'رقم الهاتف مسجل بالفعل لحساب آخر.' });
        }

        const suffix = `${Date.now().toString().slice(-6)}${Math.floor(100 + Math.random() * 900)}`;
        const coordinator = await User.create({
            username: `coord_${suffix}`,
            firstName,
            lastName,
            birthDate: new Date('1995-01-01'),
            phone,
            nationalId: `9${suffix.padEnd(13, '0').slice(0, 13)}`,
            governorate: 'القاهرة',
            grade: 'متابعة',
            educationType: 'school',
            password,
            role: 'coordinator'
        });

        const safe = coordinator.toObject();
        delete safe.password;
        res.status(201).json({ success: true, coordinator: safe, message: 'تم إنشاء حساب مسؤول المتابعة بنجاح.' });
    } catch (err) {
        if (err && err.code === 11000) {
            return res.status(409).json({ success: false, message: 'بيانات الحساب مسجلة بالفعل.' });
        }
        next(err);
    }
};
