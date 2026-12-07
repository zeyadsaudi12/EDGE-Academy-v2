const Code = require('../models/code.model');
const Video = require('../models/video.model');
const Course = require('../models/course.model');
const User = require('../models/user.model');
const PlayStudy = require('../models/playStudy.model');
const { isAdmin, ownsTeacherContent } = require('../utils/authorization');
const mongoose = require('mongoose');
const crypto = require('crypto');
const { isContentAccessBlocked } = require('../utils/contentAccess');

function audienceMatchesStudent(user, content) {
    const audienceType = content?.providerType === 'professor' ? 'university'
        : content?.providerType === 'company' ? 'professional' : (content?.audienceType || 'school');
    if (['university', 'professional'].includes(audienceType)) {
        if (['admin', 'teacher', 'assistant'].includes(user?.role)) return true;
        if (!user || user.role !== 'student' || user.educationType !== 'university') return false;
        return !content.university || String(content.university).trim().toLocaleLowerCase() === String(user.university || '').trim().toLocaleLowerCase();
    }
    if (!user || user.role !== 'student') return true;
    return audienceType !== 'school' || user.educationType !== 'university';
}

exports.verifyCode = async (req, res, next) => {
    let session;
    try {
        const { codeStr, videoId } = req.body;
        const studentId = String(req.user._id);
        const normalizedCode = String(codeStr || '').trim().toUpperCase();
        if (!mongoose.Types.ObjectId.isValid(String(videoId || ''))) {
            return res.status(400).json({ success: false, message: 'المحاضرة غير صحيحة.' });
        }

        // 0. التحقق من حالة قفل المحاضرة أولاً
        const video = await Video.findById(videoId);
        if (!video) return res.status(404).json({ success: false, message: 'المحاضرة غير موجودة' });
        if (video.closed) {
            return res.status(403).json({ success: false, message: 'هذه المحاضرة مغلقة حالياً بواسطة الإدارة' });
        }

        const course = video.courseId ? await Course.findById(video.courseId).select('audienceType providerType university grades price requiresCode').lean() : null;
        if (isContentAccessBlocked(req.user, { videoId: video._id, courseId: video.courseId })) {
            return res.status(403).json({ success: false, message: 'تم إيقاف الوصول إلى هذا المحتوى لهذا الطالب من الإدارة.' });
        }
        const audienceTarget = course || video;
        if (!audienceMatchesStudent(req.user, audienceTarget)) {
            return res.status(403).json({ success: false, message: 'هذه المحاضرة متاحة للطلاب الجامعيين فقط.' });
        }
        if (course) {
            const isPrivileged = isAdmin(req.user) || ownsTeacherContent(req.user, course.teacherId);
            const enrolled = (req.user?.subscribedCourses || []).some(entry =>
                String(typeof entry === 'string' ? entry : (entry.courseId || entry._id || '')) === String(course._id)
            );
            if (!isPrivileged && !enrolled) {
                return res.status(403).json({ success: false, message: 'اشترك في الكورس أولاً قبل مشاهدة محاضراته.' });
            }
        }

        // 1. الأدمن والطلاب المشتركون فقط يمرون مباشرة. المحاضرة المجانية
        // تحتاج اشتراكاً مجانياً صريحاً حتى تظهر في قائمة المشاهدين.
        if (studentId === 'admin-master-id') {
            return res.json({ success: true, remainingViews: 'مفتوحة دائماً', alreadySubscribed: true });
        }

        if (studentId && mongoose.Types.ObjectId.isValid(studentId)) {
            const user = await User.findById(studentId);
            if (user) {
                const hasAdminAccess = isAdmin(user);
                const hasVideoSubscription = Array.isArray(user.subscribedVideos) && user.subscribedVideos
                    .map(id => String(id))
                    .includes(String(videoId));
                // الاشتراك في الكورس يفتح جميع محاضراته؛ كان التحقق ينظر
                // لاشتراك الفيديو المنفرد فقط، فيمنع الطالب المشترك في الكورس.
                const hasCourseSubscription = Boolean(video.courseId) && Array.isArray(user.subscribedCourses) && user.subscribedCourses
                    .some(enrollment => String(typeof enrollment === 'string' ? enrollment : enrollment.courseId) === String(video.courseId));
                if (hasAdminAccess || hasVideoSubscription || hasCourseSubscription) {
                    return res.json({ success: true, remainingViews: 'مفتوحة دائماً', alreadySubscribed: true });
                }
            }
        }

        // 2. إذا لم يكن مشتركاً، نطالبه بالتحقق من كود الشحن
        if (!normalizedCode) {
            return res.status(400).json({ success: false, message: 'يرجى إدخال كود الشحن لتفعيل الاشتراك' });
        }

        session = await mongoose.startSession();
        let remainingViews = 0;
        await session.withTransaction(async () => {
            let code = await Code.findOne({ code: normalizedCode, videoId }).session(session);
            if (!code) {
                const codeForOtherContent = await Code.exists({ code: normalizedCode }).session(session);
                if (codeForOtherContent) {
                    throw Object.assign(new Error('هذا الكود مخصص لمحاضرة أخرى.'), { statusCode: 400 });
                }
                // Older game-point redemptions could show a voucher that was not
                // stored in Code. Bind that student's unused voucher once, to
                // the selected standalone video, then complete activation below.
                if (video.courseId) {
                    throw Object.assign(new Error('أكواد النقاط تفتح المحاضرات المستقلة فقط.'), { statusCode: 400 });
                }
                const playStudy = await PlayStudy.findOne({
                    userId: studentId,
                    redeemedCoupons: { $elemMatch: { code: normalizedCode, used: { $ne: true } } }
                }).session(session);
                const coupon = playStudy?.redeemedCoupons?.find(item => item.code === normalizedCode);
                if (!coupon || coupon.used) {
                    throw Object.assign(new Error('كود غير صحيح أو تم استخدامه بالفعل.'), { statusCode: 404 });
                }
                if (coupon.videoId && String(coupon.videoId) !== String(video._id)) {
                    throw Object.assign(new Error('هذا الكود مخصص لمحاضرة أخرى.'), { statusCode: 400 });
                }
                const videoPrice = Number(video.price);
                if (!Number.isFinite(videoPrice) || videoPrice <= 0 || videoPrice > Number(coupon.value || 100)) {
                    throw Object.assign(new Error('قيمة الكود لا تكفي لفتح هذه المحاضرة.'), { statusCode: 400 });
                }
                [code] = await Code.create([{
                    code: normalizedCode,
                    videoId: video._id,
                    videoTitle: video.title,
                    value: Number(coupon.value || 100),
                    used: false,
                    views: 0,
                    studentId
                }], { session });
            }

            if (code.used || Number(code.views) >= 1) {
                throw Object.assign(new Error('هذا الكود تم استخدامه بالفعل (صالح للاستخدام مرة واحدة فقط).'), { statusCode: 400 });
            }
            if (code.studentId && String(code.studentId) !== studentId) {
                throw Object.assign(new Error('كود مستخدم من طالب آخر.'), { statusCode: 403 });
            }

            const claimed = await Code.findOneAndUpdate(
                {
                    _id: code._id,
                    used: { $ne: true },
                    $and: [
                        { $or: [{ views: { $lt: 1 } }, { views: { $exists: false } }] },
                        { $or: [{ studentId: { $exists: false } }, { studentId: null }, { studentId }] }
                    ]
                },
                { $inc: { views: 1 }, $set: { used: true, studentId } },
                { new: true, session }
            );
            if (!claimed) throw Object.assign(new Error('هذا الكود تم استخدامه بالفعل.'), { statusCode: 400 });

            if (mongoose.Types.ObjectId.isValid(studentId) && studentId !== 'admin-master-id') {
                await User.updateOne(
                    { _id: studentId },
                    { $addToSet: { subscribedVideos: String(video._id) } },
                    { session }
                );
                await PlayStudy.updateOne(
                    { userId: studentId, 'redeemedCoupons.code': normalizedCode },
                    { $set: { 'redeemedCoupons.$.used': true, 'redeemedCoupons.$.usedAt': new Date() } },
                    { session }
                );
            }
            remainingViews = Math.max(0, 1 - Number(claimed.views || 0));
        });

        res.json({ success: true, remainingViews });
    } catch (err) {
        if (err.statusCode) return res.status(err.statusCode).json({ success: false, message: err.message });
        if (err.code === 11000) return res.status(400).json({ success: false, message: 'هذا الكود تم استخدامه بالفعل أو غير صالح.' });
        next(err);
    } finally {
        if (session) await session.endSession();
    }
};

exports.getAllCodes = async (req, res, next) => {
    try {
        const codes = await Code.find().sort({ createdAt: -1 }).lean();
        res.json(codes);
    } catch (err) {
        next(err);
    }
};

exports.generateCodes = async (req, res, next) => {
    try {
        const { videoId, videoTitle, value } = req.body;
        // Sanitize and validate generated codes count between 1 and 1000
        const count = Math.min(Math.max(parseInt(req.body.count) || 1, 1), 1000);

        const newCodes = [];
        for (let i = 0; i < count; i++) {
            const codeStr = 'MS-' + crypto.randomBytes(6).toString('hex').toUpperCase();
            newCodes.push({ code: codeStr, videoId, videoTitle, value });
        }
        const savedCodes = await Code.insertMany(newCodes);
        res.status(201).json({ success: true, codes: savedCodes });
    } catch (err) {
        next(err);
    }
};

exports.updateCode = async (req, res, next) => {
    try {
        const { used } = req.body;
        await Code.findByIdAndUpdate(req.params.id, { used });
        res.json({ success: true });
    } catch (err) {
        next(err);
    }
};

exports.deleteCode = async (req, res, next) => {
    try {
        await Code.findByIdAndDelete(req.params.id);
        res.json({ success: true });
    } catch (err) {
        next(err);
    }
};

exports.deleteAllCodes = async (req, res, next) => {
    try {
        await Code.deleteMany({});
        res.json({ success: true });
    } catch (err) {
        next(err);
    }
};
