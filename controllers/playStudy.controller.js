const PlayStudy = require('../models/playStudy.model');
const Video = require('../models/video.model');
const Course = require('../models/course.model');
const Code = require('../models/code.model');
const User = require('../models/user.model');
const QuizSession = require('../models/quizSession.model');
const PlayStudyQuiz = require('../models/playStudyQuiz.model');
const WalletTransaction = require('../models/walletTransaction.model');
const crypto = require('crypto');
const mongoose = require('mongoose');
const { PDFParse } = require('pdf-parse');
const { parseExamText, parseAnswersText, cleanAnswerValue } = require('./exam.controller');
const { matchesStudentVideo } = require('../utils/studentAudience');
const { getWalletAmountForGamePoints } = require('../utils/gamePointsConversion');

const QUIZ_TOKEN_TTL_MS = 15 * 60 * 1000;
const QUIZ_TOKEN_BYTES = 32;

async function getVideoAudienceTarget(video) {
    if (video?.courseId) {
        const course = await Course.findById(video.courseId)
            .select('audienceType providerType university grades hidden')
            .lean();
        if (course) return course;
    }
    return video;
}

function hasVideoPlayStudyAccess(user, video, target = video) {
    if (!user || user.role !== 'student' || !video || video.hidden || target?.hidden) return false;
    if (video.courseId) {
        const enrollment = user.subscribedCourses?.find(entry => String(entry.courseId) === String(video.courseId));
        if (!enrollment) return false;
        const purchasedAt = new Date(enrollment.purchasedAt || 0);
        const releaseAfterDays = Math.max(0, Number(video.releaseAfterDays) || 0);
        if (releaseAfterDays && Number.isFinite(purchasedAt.getTime())) {
            purchasedAt.setDate(purchasedAt.getDate() + releaseAfterDays);
            if (Date.now() < purchasedAt.getTime()) return false;
        }
        return true;
    }

    const hasVideoPass = Array.isArray(user.subscribedVideos) &&
        user.subscribedVideos.some(id => String(id) === String(video._id));
    const isFreeStandalone = video.price == null || Number(video.price) === 0;
    return hasVideoPass || isFreeStandalone;
}

async function extractPdfText(buffer) {
    const parser = new PDFParse({ data: buffer });
    try {
        const result = await parser.getText();
        return result.text || '';
    } finally {
        await parser.destroy();
    }
}

function normalizeAnswerValue(value) {
    return String(value ?? '')
        .replace(/[٠-٩]/g, digit => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)))
        .replace(/[\u064B-\u065F\u0670]/g, '')
        .replace(/[إأآٱ]/g, 'ا')
        .replace(/[ـ]/g, '')
        .toLowerCase()
        .replace(/\s+/g, ' ')
        .trim();
}

function getCorrectOptionIndex(question) {
    const options = (question.options || []).map(option => String(option).trim()).filter(Boolean);
    const answer = cleanAnswerValue(question.correctAnswer || '');
    if (options.length < 2 || !answer) return -1;

    const normalizedAnswer = normalizeAnswerValue(answer);
    const exactOptionIndex = options.findIndex(option => normalizeAnswerValue(option) === normalizedAnswer);
    if (exactOptionIndex >= 0) return exactOptionIndex;

    const numericAnswer = normalizedAnswer.match(/^(\d+)$/);
    if (numericAnswer) {
        const number = Number(numericAnswer[1]);
        const index = number === 0 ? 0 : number - 1;
        return index >= 0 && index < options.length ? index : -1;
    }

    const marker = normalizedAnswer.match(/^([a-d]|[ابجدد])(?:\s|[).:\-،]|$)/i);
    if (marker) {
        const answerLetters = { a: 0, ا: 0, ب: 1, b: 1, ج: 2, c: 2, د: 3, d: 3 };
        const index = answerLetters[marker[1]];
        if (Number.isInteger(index) && index < options.length) return index;
    }

    const truthy = ['صح', 'صحيح', 'صواب', 'true', 'yes', 'نعم'];
    const falsy = ['خطا', 'خاطئ', 'غلط', 'false', 'no', 'لا'];
    if (truthy.includes(normalizedAnswer) || falsy.includes(normalizedAnswer)) {
        const expected = truthy.includes(normalizedAnswer) ? truthy : falsy;
        const matchingIndex = options.findIndex(option => expected.includes(normalizeAnswerValue(option)));
        if (matchingIndex >= 0) return matchingIndex;
    }

    return -1;
}

async function parseLectureQuizFiles(questionFile, answerFile) {
    const questionText = await extractPdfText(questionFile.buffer);
    if (questionText.length > 2_000_000) {
        throw new Error('ملف الأسئلة كبير جداً أو يحتوي على نص غير معتاد. استخدم ملفاً أصغر.');
    }

    const questions = parseExamText(questionText);
    if (!questions.length) {
        throw new Error('لم أجد أسئلة مرقمة في الملف. استخدم أسئلة تبدأ بـ 1. ثم اكتب الاختيارات في أسطر منفصلة.');
    }
    if (questions.length > 100) {
        throw new Error('الحد الأقصى 100 سؤال لكل محاضرة.');
    }

    if (answerFile) {
        const answerText = await extractPdfText(answerFile.buffer);
        const answers = parseAnswersText(answerText);
        answers.forEach(answer => {
            if (answer.index >= 0 && answer.index < questions.length) {
                questions[answer.index].correctAnswer = answer.val;
            }
        });
    }

    const normalizedQuestions = questions.map(question => {
        const text = String(question.text || '').trim();
        const options = (question.options || []).map(option => String(option).trim()).filter(Boolean);
        const correctAnswer = getCorrectOptionIndex({ ...question, options });
        return { text, options, correctAnswer };
    });

    const incompleteCount = normalizedQuestions.filter(question =>
        !question.text || question.text.length > 1200 ||
        question.options.length < 2 || question.options.length > 6 ||
        question.options.some(option => option.length > 400) || question.correctAnswer < 0
    ).length;

    if (incompleteCount) {
        throw new Error(`تم العثور على ${questions.length} سؤالاً، لكن ${incompleteCount} منها ينقصها اختياران على الأقل وإجابة صحيحة. أضف سطر «الإجابة: ب» لكل سؤال أو ارفع ملف الإجابات المنفصل.`);
    }
    if (normalizedQuestions.length < 5) {
        throw new Error('أضف خمسة أسئلة اختيار من متعدد على الأقل حتى يكون التحدي عادلاً ويُحتسب رصيد النقاط بشكل صحيح.');
    }

    return normalizedQuestions;
}

exports.getLectureQuizStatus = async (req, res) => {
    try {
        const { videoId } = req.params;
        if (!mongoose.Types.ObjectId.isValid(videoId)) {
            return res.status(400).json({ success: false, message: 'معرف المحاضرة غير صالح' });
        }
        const video = await Video.findById(videoId).select('_id').lean();
        if (!video) return res.status(404).json({ success: false, message: 'المحاضرة غير موجودة' });

        const quiz = await PlayStudyQuiz.findOne({ videoId }).select('questions sourceFileName answerFileName updatedAt').lean();
        res.json({
            success: true,
            data: quiz ? {
                questionCount: quiz.questions.length,
                sourceFileName: quiz.sourceFileName,
                answerFileName: quiz.answerFileName,
                updatedAt: quiz.updatedAt
            } : null
        });
    } catch (err) {
        console.error('PlayStudy quiz status error:', err);
        res.status(500).json({ success: false, message: 'تعذر تحميل حالة أسئلة المحاضرة' });
    }
};

exports.uploadLectureQuiz = async (req, res) => {
    try {
        const { videoId } = req.params;
        if (!mongoose.Types.ObjectId.isValid(videoId)) {
            return res.status(400).json({ success: false, message: 'معرف المحاضرة غير صالح' });
        }
        const video = await Video.findById(videoId).select('_id').lean();
        if (!video) return res.status(404).json({ success: false, message: 'المحاضرة غير موجودة' });

        const questionFile = req.files?.questionsPdf?.[0];
        const answerFile = req.files?.answersPdf?.[0] || null;
        if (!questionFile) return res.status(400).json({ success: false, message: 'اختر ملف PDF للأسئلة أولاً' });
        for (const file of [questionFile, answerFile].filter(Boolean)) {
            if (file.buffer.length < 5 || file.buffer.subarray(0, 5).toString('ascii') !== '%PDF-') {
                return res.status(400).json({ success: false, message: 'الملف المختار ليس ملف PDF صالحاً' });
            }
        }

        const questions = await parseLectureQuizFiles(questionFile, answerFile);
        await PlayStudyQuiz.findOneAndUpdate(
            { videoId },
            {
                $set: {
                    videoId,
                    questions: questions.map(question => ({
                        text: question.text,
                        options: question.options,
                        correctAnswer: String(question.correctAnswer)
                    })),
                    sourceFileName: String(questionFile.originalname || 'questions.pdf').slice(0, 180),
                    answerFileName: String(answerFile?.originalname || '').slice(0, 180),
                    uploadedBy: String(req.user._id)
                }
            },
            { upsert: true, new: true, runValidators: true }
        );

        res.json({
            success: true,
            message: `تم حفظ ${questions.length} سؤالاً وربطها بالمحاضرة.`,
            data: { questionCount: questions.length }
        });
    } catch (err) {
        console.error('PlayStudy upload lecture quiz error:', err);
        const clientError = err.message && /ملف|سؤال|الحد الأقصى|اختيار|إجابة/.test(err.message);
        res.status(clientError ? 422 : 500).json({
            success: false,
            message: clientError ? err.message : 'تعذر قراءة ملف الأسئلة. تأكد أن الملف PDF نصي وواضح ثم حاول مرة أخرى.'
        });
    }
};

exports.deleteLectureQuiz = async (req, res) => {
    try {
        const { videoId } = req.params;
        if (!mongoose.Types.ObjectId.isValid(videoId)) {
            return res.status(400).json({ success: false, message: 'معرف المحاضرة غير صالح' });
        }
        const deleted = await PlayStudyQuiz.findOneAndDelete({ videoId });
        if (!deleted) return res.status(404).json({ success: false, message: 'لا توجد أسئلة مرتبطة بهذه المحاضرة' });
        res.json({ success: true, message: 'تم حذف أسئلة التحدي من المحاضرة' });
    } catch (err) {
        console.error('PlayStudy delete lecture quiz error:', err);
        res.status(500).json({ success: false, message: 'تعذر حذف أسئلة المحاضرة' });
    }
};

// Helper: get or create PlayStudy
async function getOrCreatePlayStudy(userId) {
    let ps = await PlayStudy.findOne({ userId });
    if (!ps) {
        try {
            ps = new PlayStudy({
                userId,
                points: 0,
                dailyEnergy: 4,
                lastEnergyReset: new Date()
            });
            await ps.save();
        } catch (err) {
            // Two parallel first requests can race on the unique userId index.
            // The loser simply reuses the record created by the winner.
            if (err && err.code === 11000) {
                ps = await PlayStudy.findOne({ userId });
            } else {
                throw err;
            }
        }
    } else {
        const before = ps.dailyEnergy;
        ps.checkDailyEnergy();
        if (ps.dailyEnergy !== before) await ps.save();
    }
    return ps;
}

// 1. Mark Video as Watched by Student (Invoked when watching video)
exports.markVideoWatched = async (req, res) => {
    try {
        const userId = String(req.user._id);
        const { videoId } = req.body;
        if (!videoId) {
            return res.status(400).json({ success: false, message: 'بيانات غير مكتملة' });
        }
        if (!mongoose.Types.ObjectId.isValid(videoId)) {
            return res.status(400).json({ success: false, message: 'معرف المحاضرة غير صالح' });
        }

        const video = await Video.findById(videoId)
            .select('_id hidden price grades courseId releaseAfterDays audienceType providerType university')
            .lean();
        const user = req.user;
        if (!user) return res.status(404).json({ success: false, message: 'المستخدم غير موجود' });
        if (!video || video.hidden) {
            return res.status(404).json({ success: false, message: 'المحاضرة غير موجودة' });
        }
        const audienceTarget = await getVideoAudienceTarget(video);
        if (!matchesStudentVideo(user, video, audienceTarget)) {
            return res.status(403).json({ success: false, message: 'هذه المحاضرة غير متاحة لبيانات دراستك.' });
        }
        if (!hasVideoPlayStudyAccess(user, video, audienceTarget)) {
            return res.status(403).json({ success: false, message: 'اشترك في الكورس أولاً قبل تسجيل مشاهدة محاضراته.' });
        }

        const watchedAt = new Date();
        const updateExisting = await User.updateOne(
            { _id: userId, 'watchedVideos.videoId': video._id },
            {
                $set: { 'watchedVideos.$.watchedAt': watchedAt },
                $inc: { 'watchedVideos.$.watchCount': 1 }
            }
        );

        if (!updateExisting.matchedCount) {
            const insertWatch = await User.updateOne(
                { _id: userId, 'watchedVideos.videoId': { $ne: video._id } },
                { $push: { watchedVideos: { videoId: video._id, watchedAt, watchCount: 1 } } }
            );

            // A second tab can add the same lecture at the same time. In that
            // case, update the row it just created instead of adding a duplicate.
            if (!insertWatch.matchedCount) {
                const retryExisting = await User.updateOne(
                    { _id: userId, 'watchedVideos.videoId': video._id },
                    {
                        $set: { 'watchedVideos.$.watchedAt': watchedAt },
                        $inc: { 'watchedVideos.$.watchCount': 1 }
                    }
                );
                if (!retryExisting.matchedCount) {
                    return res.status(404).json({ success: false, message: 'المستخدم غير موجود' });
                }
            }
        }

        res.json({ success: true, message: 'تم تسجيل مشاهدة المحاضرة بنجاح' });
    } catch (err) {
        console.error('markVideoWatched error:', err);
        res.status(500).json({ success: false, message: 'خطأ في تسجيل المشاهدة' });
    }
};

// 2. Get Profile & Watched Videos List Ready for Quiz
exports.getProfile = async (req, res) => {
    try {
        const userId = String(req.user._id);
        if (!userId) {
            return res.status(401).json({ success: false, message: 'يجب تسجيل الدخول' });
        }

        const ps = await getOrCreatePlayStudy(userId);

        if (ps.isBanned) {
            return res.status(403).json({
                success: false,
                isBanned: true,
                message: ps.banReason || 'لقد تم حظرك بسبب الغش!'
            });
        }

        // The authentication middleware already loaded this student's record.
        // Reuse it instead of querying MongoDB a second time.
        const user = req.user;
        const watchedVideoIds = new Set();

        // 1. From user.watchedVideos
        if (user && Array.isArray(user.watchedVideos)) {
            user.watchedVideos.forEach(wv => {
                if (wv.videoId) watchedVideoIds.add(String(wv.videoId));
            });
        }

        // 2. From user.subscribedVideos (active lecture passes)
        if (user && Array.isArray(user.subscribedVideos)) {
            user.subscribedVideos.forEach(sv => {
                if (sv) watchedVideoIds.add(String(sv));
            });
        }

        const videoIds = Array.from(watchedVideoIds);
        const [rawVideos, leaderboard, availableQuizRows, redeemableVideos] = await Promise.all([
            videoIds.length
                ? Video.find({ _id: { $in: videoIds } })
                    .select('_id title imagePath teacherId playlistName grades courseId releaseAfterDays audienceType providerType university hidden price')
                    .lean()
                : Promise.resolve([]),
            PlayStudy.find()
                .sort({ points: -1 })
                .limit(10)
                .populate('userId', 'firstName lastName grade')
                .lean(),
            videoIds.length
                ? PlayStudyQuiz.find({ videoId: { $in: videoIds } }).select('videoId').lean()
                : Promise.resolve([]),
            Video.find({ hidden: { $ne: true }, closed: { $ne: true }, price: { $gt: 0, $lte: 100 }, $or: [{ courseId: '' }, { courseId: null }] })
                .select('_id title price grades audienceType providerType university')
                .sort({ title: 1 })
                .limit(200)
                .lean()
        ]);
        const studentRedeemableVideos = redeemableVideos
            .filter(video => matchesStudentVideo(user, video, video))
            .map(video => ({ id: String(video._id), title: video.title, price: Number(video.price) }));
        const videosWithQuizzes = new Set(availableQuizRows.map(row => String(row.videoId)));

        let eligibleLectures = [];
        if (rawVideos.length > 0) {
            const courseIds = [...new Set(rawVideos.map(video => String(video.courseId || '')).filter(id => mongoose.Types.ObjectId.isValid(id)))];
            const courses = courseIds.length
                ? await Course.find({ _id: { $in: courseIds } }).select('audienceType providerType university grades hidden').lean()
                : [];
            const coursesById = new Map(courses.map(course => [String(course._id), course]));

            eligibleLectures = rawVideos
                .filter(video => {
                    const target = coursesById.get(String(video.courseId || '')) || video;
                    return matchesStudentVideo(user, video, target) && hasVideoPlayStudyAccess(user, video, target);
                })
                .map(v => ({
                id: v._id,
                title: v.title,
                imagePath: v.imagePath || 'imges/logo-light-mode.png',
                playlistName: v.playlistName || 'محاضرة تعليمية',
                hasQuiz: videosWithQuizzes.has(String(v._id))
                }));
        }

        const formattedLeaderboard = leaderboard.map((item, idx) => ({
            rank: idx + 1,
            name: item.userId ? `${item.userId.firstName} ${item.userId.lastName}` : 'طالب متفوق',
            grade: item.userId ? item.userId.grade : '-',
            points: item.points
        }));

        res.json({
            success: true,
            data: {
                points: ps.points,
                walletBalance: Math.max(0, Number(req.user.balance) || 0),
                dailyEnergy: ps.dailyEnergy,
                totalAttempts: ps.totalAttempts,
                totalWins: ps.totalWins,
                perfectWins: ps.perfectWins,
                redeemedCoupons: ps.redeemedCoupons,
                history: ps.history.slice(-10).reverse(),
                leaderboard: formattedLeaderboard,
                eligibleLectures, // Only lectures the student actually watched!
                redeemableVideos: studentRedeemableVideos
            }
        });
    } catch (err) {
        console.error('PlayStudy getProfile error:', err);
        res.status(500).json({ success: false, message: 'حدث خطأ في تحميل بيانات اللعب والتعلم' });
    }
};

// 3. Start Quiz on a Specific Watched Lecture
exports.startQuiz = async (req, res) => {
    try {
        const userId = String(req.user._id);
        const { videoId, subject } = req.body;
        if (!userId) {
            return res.status(401).json({ success: false, message: 'يجب تسجيل الدخول' });
        }

        const ps = await getOrCreatePlayStudy(userId);

        if (ps.isBanned) {
            return res.status(403).json({
                success: false,
                isBanned: true,
                message: ps.banReason || 'لقد تم حظرك بسبب الغش!'
            });
        }

        if (ps.dailyEnergy <= 0) {
            return res.status(400).json({
                success: false,
                message: 'نفدت محاولاتك اليومية (4/4)! ستتجدد الطاقة تلقائياً غداً ⏳'
            });
        }

        // Strict verification: Student must choose a lecture they actually watched
        if (!videoId) {
            return res.status(400).json({
                success: false,
                message: 'يجب تحديد محاضرة قمت بمشاهدتها أولاً لبدء التحدي!'
            });
        }
        if (!mongoose.Types.ObjectId.isValid(String(videoId))) {
            return res.status(400).json({ success: false, message: 'معرف المحاضرة غير صالح' });
        }

        const user = await User.findById(userId).lean();
        const watchedSet = new Set();
        if (user && Array.isArray(user.watchedVideos)) {
            user.watchedVideos.forEach(wv => {
                if (wv.videoId) watchedSet.add(String(wv.videoId));
            });
        }
        if (user && Array.isArray(user.subscribedVideos)) {
            user.subscribedVideos.forEach(sv => {
                if (sv) watchedSet.add(String(sv));
            });
        }

        if (!watchedSet.has(String(videoId))) {
            return res.status(403).json({
                success: false,
                message: 'لا يمكنك خوض التحدي على محاضرة لم تشاهدها بعد على المنصة!'
            });
        }

        let selectedLecture = null;
        let pool = [];

        // Check if testing on a specific watched lecture
        if (videoId) {
            selectedLecture = await Video.findById(videoId).lean();
            if (!selectedLecture) return res.status(404).json({ success: false, message: 'المحاضرة غير موجودة' });
            const audienceTarget = await getVideoAudienceTarget(selectedLecture);
            if (!matchesStudentVideo(user, selectedLecture, audienceTarget)) {
                return res.status(403).json({ success: false, message: 'هذه المحاضرة غير متاحة لبيانات دراستك.' });
            }
            if (!hasVideoPlayStudyAccess(user, selectedLecture, audienceTarget)) {
                return res.status(403).json({ success: false, message: 'اشترك في الكورس أولاً قبل بدء تحدي محاضراته.' });
            }
            const quizBank = await PlayStudyQuiz.findOne({ videoId: String(selectedLecture._id) })
                .select('questions')
                .lean();
            if (!quizBank || !Array.isArray(quizBank.questions) || quizBank.questions.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'لم تُجهّز أسئلة لهذه المحاضرة بعد. اختر محاضرة عليها علامة «التحدي جاهز» أو انتظر رفع أسئلتها.'
                });
            }
            pool = quizBank.questions
                .filter(question => question.text && Array.isArray(question.options) && question.options.length >= 2)
                .map(question => ({
                    text: question.text,
                    options: question.options,
                    correctAnswer: String(question.correctAnswer)
                }));
            if (pool.length < 5) {
                return res.status(422).json({ success: false, message: 'هذا التحدي يحتاج خمسة أسئلة صالحة على الأقل. راجع ملف الأسئلة من لوحة التحكم.' });
            }
        }

        if (pool.length === 0) {
            return res.status(422).json({ success: false, message: 'لا توجد أسئلة صالحة لبدء هذا التحدي.' });
        }

        // Deduct one attempt atomically so two parallel requests cannot spend
        // the same daily energy unit.
        const charged = await PlayStudy.findOneAndUpdate(
            { userId, dailyEnergy: { $gt: 0 }, isBanned: { $ne: true } },
            { $inc: { dailyEnergy: -1, totalAttempts: 1 } },
            { new: true }
        );
        if (!charged) {
            return res.status(400).json({
                success: false,
                message: 'نفدت محاولاتك اليومية (4/4)! ستتجدد الطاقة تلقائياً غداً ⏳'
            });
        }

        const selectedQuestions = pool.slice().sort(() => 0.5 - Math.random()).slice(0, 5);

        const clientQuestions = selectedQuestions.map((q, idx) => ({
            id: idx,
            text: q.text,
            options: q.options,
            subject: selectedLecture ? selectedLecture.title : (subject || 'عام')
        }));

        const rawAnswers = selectedQuestions.map(q => String(q.correctAnswer));
        const lectureTitle = selectedLecture ? selectedLecture.title : (subject || 'عام');

        // The answer key stays server-side. The browser only receives an opaque,
        // single-use token that expires quickly.
        const quizToken = crypto.randomBytes(QUIZ_TOKEN_BYTES).toString('hex');
        await QuizSession.create({
            token: quizToken,
            userId,
            answers: rawAnswers,
            lectureTitle,
            subject: subject || lectureTitle,
            expiresAt: new Date(Date.now() + QUIZ_TOKEN_TTL_MS)
        });

        res.json({
            success: true,
            quizToken,
            remainingEnergy: charged.dailyEnergy,
            lectureTitle,
            questions: clientQuestions
        });
    } catch (err) {
        console.error('PlayStudy startQuiz error:', err);
        res.status(500).json({ success: false, message: 'حدث خطأ في بدء التحدي' });
    }
};

// 4. Submit Answers and Calculate Points
exports.submitQuiz = async (req, res) => {
    try {
        const userId = String(req.user._id);
        const { quizToken, userAnswers } = req.body;
        if (!userId) {
            return res.status(401).json({ success: false, message: 'يجب تسجيل الدخول' });
        }
        if (!quizToken || typeof quizToken !== 'string' || !Array.isArray(userAnswers)) {
            return res.status(400).json({ success: false, message: 'بيانات التحدي غير مكتملة' });
        }
        if (userAnswers.length > 20) {
            return res.status(400).json({ success: false, message: 'بيانات التحدي غير صالحة' });
        }

        // Atomic single-use check: the same token can never be submitted twice,
        // even by two parallel requests.
        let session;
        try {
            session = await QuizSession.findOneAndUpdate(
                {
                    token: quizToken,
                    userId,
                    consumed: false,
                    expiresAt: { $gt: new Date() }
                },
                { $set: { consumed: true, consumedAt: new Date() } },
                { new: false }
            );
        } catch (_) {
            session = null;
        }

        if (!session) {
            return res.status(400).json({ success: false, message: 'رمز التحدي غير صالح أو منتهي الصلاحية' });
        }

        const correctAnswers = session.answers || [];
        const totalCount = correctAnswers.length || 5;
        let score = 0;

        correctAnswers.forEach((ans, idx) => {
            const userAns = String(userAnswers[idx] ?? '').trim();
            if (userAns !== '' && (userAns === String(ans).trim())) {
                score++;
            }
        });

        const percentage = Math.round((score / totalCount) * 100);
        let pointsEarned = 0;

        // Rules established:
        // 100% -> 10 points
        // 70% to 99% -> 5 points
        // < 70% -> 0 points
        if (percentage === 100) {
            pointsEarned = 10;
        } else if (percentage >= 70) {
            pointsEarned = 5;
        }

        await getOrCreatePlayStudy(userId);
        const historyEntry = {
            subject: session.lectureTitle || 'محاضرة تعليمية',
            score,
            percentage,
            pointsEarned,
            date: new Date()
        };
        const ps = await PlayStudy.findOneAndUpdate(
            { userId, isBanned: { $ne: true } },
            {
                $inc: {
                    points: pointsEarned,
                    ...(percentage >= 70 ? { totalWins: 1 } : {}),
                    ...(percentage === 100 ? { perfectWins: 1 } : {})
                },
                $push: { history: historyEntry }
            },
            { new: true }
        );
        if (!ps) return res.status(403).json({ success: false, message: 'حساب Play & Study موقوف.' });

        res.json({
            success: true,
            score,
            totalCount,
            percentage,
            pointsEarned,
            totalPoints: ps.points,
            dailyEnergy: ps.dailyEnergy,
            correctAnswers
        });
    } catch (err) {
        console.error('PlayStudy submitQuiz error:', err);
        res.status(500).json({ success: false, message: 'حدث خطأ في احتساب نتيجة التحدي' });
    }
};

// 5. Redeem game points for a lecture voucher or wallet balance.
exports.redeemPoints = async (req, res) => {
    let session;
    try {
        const userId = String(req.user._id);
        const { videoId } = req.body;
        if (!userId) {
            return res.status(401).json({ success: false, message: 'يجب تسجيل الدخول' });
        }

        if (req.body?.target === 'wallet') {
            const pointsToConvert = Number(req.body.points);
            const amount = getWalletAmountForGamePoints(req.body.points);
            if (amount === null) {
                return res.status(400).json({ success: false, message: 'أدخل عددًا صحيحًا زوجيًا من نقطتين إلى 200 نقطة للتحويل (بحد أقصى 100 جنيه لكل عملية).' });
            }

            session = await mongoose.startSession();
            let result;
            await session.withTransaction(async () => {
                const playStudy = await PlayStudy.findOneAndUpdate(
                    { userId, points: { $gte: pointsToConvert } },
                    { $inc: { points: -pointsToConvert } },
                    { new: true, session }
                );
                if (!playStudy) {
                    throw Object.assign(new Error('رصيد نقاط اللعبة غير كافٍ للتحويل.'), { statusCode: 400 });
                }

                const user = await User.findOne({ _id: userId, role: 'student' }).session(session);
                if (!user) throw Object.assign(new Error('المستخدم غير موجود'), { statusCode: 404 });
                user.balance = Math.max(0, Number(user.balance) || 0) + amount;
                await user.save({ session });

                await WalletTransaction.create([{
                    userId: user._id,
                    type: 'game_points_conversion',
                    direction: 'credit',
                    amount,
                    balanceAfter: user.balance,
                    description: `تحويل ${pointsToConvert} نقطة لعب إلى المحفظة`,
                    referenceId: String(playStudy._id)
                }], { session });

                result = {
                    success: true,
                    message: `تم تحويل ${pointsToConvert} نقطة إلى ${amount} جنيه في محفظتك.`,
                    convertedPoints: pointsToConvert,
                    amount,
                    balance: user.balance,
                    remainingPoints: playStudy.points
                };
            });
            return res.json(result || { success: true });
        }

        if (!videoId || !mongoose.Types.ObjectId.isValid(String(videoId))) {
            return res.status(400).json({ success: false, message: 'اختر محاضرة مستقلة لتحويل النقاط إليها.' });
        }
        const targetVideo = await Video.findById(videoId);
        if (!targetVideo || targetVideo.hidden || targetVideo.closed) {
            return res.status(404).json({ success: false, message: 'المحاضرة المختارة غير متاحة.' });
        }
        if (targetVideo.courseId) {
            return res.status(400).json({ success: false, message: 'اختَر محاضرة مستقلة؛ محاضرات الكورسات تُفتح باشتراك الكورس.' });
        }
        const cashPrice = Number(targetVideo.price);
        if (!Number.isFinite(cashPrice) || cashPrice <= 0 || cashPrice > 100) {
            return res.status(400).json({ success: false, message: 'كود 100 جنيه يفتح محاضرة مستقلة سعرها 100 جنيه أو أقل.' });
        }
        if (!matchesStudentVideo(req.user, targetVideo, targetVideo)) {
            return res.status(403).json({ success: false, message: 'هذا المحتوى غير متاح لبيانات دراستك.' });
        }
        session = await mongoose.startSession();
        let result;
        await session.withTransaction(async () => {
            const charged = await PlayStudy.findOneAndUpdate(
                { userId, points: { $gte: 200 } },
                { $inc: { points: -200 } },
                { new: true, session }
            );
            if (!charged) throw Object.assign(new Error('رصيد نقاط اللعبة غير كافٍ. تحتاج إلى 200 نقطة.'), { statusCode: 400 });

            const rawCode = 'EDGE-PLAY-' + crypto.randomBytes(6).toString('hex').toUpperCase();
            const createdAt = new Date();
            await Code.create([{
                code: rawCode,
                videoId: targetVideo._id,
                videoTitle: targetVideo.title,
                value: 100,
                used: false,
                views: 0,
                studentId: userId
            }], { session });
            await PlayStudy.updateOne(
                { _id: charged._id },
                { $push: { redeemedCoupons: { code: rawCode, value: 100, used: false, videoId: targetVideo._id, videoTitle: targetVideo.title, createdAt } } },
                { session }
            );
            result = {
                success: true,
                message: 'تم استبدال 200 نقطة بكود يفتح المحاضرة المختارة.',
                code: rawCode,
                value: 100,
                remainingPoints: charged.points,
                videoId: String(targetVideo._id),
                videoTitle: targetVideo.title
            };
        });
        res.json({
            ...(result || { success: true })
        });
    } catch (err) {
        if (err.statusCode) return res.status(err.statusCode).json({ success: false, message: err.message });
        console.error('PlayStudy redeem error:', err);
        res.status(500).json({ success: false, message: 'حدث خطأ في عملية استبدال النقاط' });
    } finally {
        if (session) await session.endSession();
    }
};

// 4. Find Secret Robot "EDGE" Scavenger Hunt Reward (+15 Points)
exports.findEdgeRobot = async (req, res) => {
    // Deprecated: Robot EDGE is now the permanent AI Smart Assistant
    return res.json({
        success: false,
        message: 'تم إيقاف مسابقة البحث عن الروبوت، وأصبح روبوت EDGE رسمياً هو المساعد الذكي للمنصة!'
    });
};

// ══════════════════════════════════════════════════════════════════
// 5. ADMIN CONTROL PANEL ENDPOINTS (Play & Study Monitoring)
// ══════════════════════════════════════════════════════════════════

exports.adminGetAllPlayers = async (req, res) => {
    try {
        const [students, records] = await Promise.all([
            User.find({ role: 'student' }).select('_id firstName lastName phone grade contentPoints').lean(),
            PlayStudy.find().lean()
        ]);
        const recordsByUserId = new Map(records.map(record => [String(record.userId), record]));

        const players = students.map(u => {
            const r = recordsByUserId.get(String(u._id));
            const fullName = u ? `${u.firstName || ''} ${u.lastName || ''}`.trim() || 'طالب' : 'مستخدم محذوف';
            return {
                id: String(r?._id || u._id),
                userId: String(u._id),
                hasRecord: Boolean(r),
                name: fullName,
                phone: u.phone || '-',
                grade: u.grade || '-',
                contentPoints: Math.max(0, Number(u.contentPoints) || 0),
                points: Number(r?.points) || 0,
                dailyEnergy: r?.dailyEnergy !== undefined ? Number(r.dailyEnergy) : 4,
                totalAttempts: Number(r?.totalAttempts) || 0,
                totalWins: Number(r?.totalWins) || 0,
                perfectWins: Number(r?.perfectWins) || 0,
                isBanned: Boolean(r?.isBanned),
                banReason: r?.banReason || '',
                bannedAt: r?.bannedAt,
                edgeRobotFinds: r?.edgeRobotFindsCount || 0,
                couponsCount: (r?.redeemedCoupons || []).length
            };
        }).sort((a, b) => b.points - a.points || a.name.localeCompare(b.name, 'ar'));

        res.json({ success: true, players });
    } catch (err) {
        console.error('Admin getAllPlayers error:', err);
        res.status(500).json({ success: false, message: 'تعذر جلب سجلات الطلاب', error: err.message });
    }
};

exports.adminAdjustContentPoints = async (req, res) => {
    try {
        const { userId, operation = 'add', amount: rawAmount } = req.body || {};
        const amount = Number(rawAmount);
        if (!userId || !mongoose.Types.ObjectId.isValid(String(userId))) {
            return res.status(400).json({ success: false, message: 'حدد حساب الطالب بشكل صحيح.' });
        }
        if (!['add', 'deduct', 'set'].includes(operation) || !Number.isSafeInteger(amount) ||
            amount < (operation === 'set' ? 0 : 1) || amount > 1000000) {
            return res.status(400).json({ success: false, message: 'أدخل عدد نقاط صحيحًا بين 1 و1,000,000.' });
        }

        const student = await User.findOne({ _id: userId, role: 'student' }).select('_id').lean();
        if (!student) return res.status(404).json({ success: false, message: 'حساب الطالب غير موجود.' });

        const update = operation === 'add'
            ? { $inc: { contentPoints: amount } }
            : operation === 'deduct'
                ? { $inc: { contentPoints: -amount } }
                : { $set: { contentPoints: amount } };
        const query = { _id: student._id, role: 'student' };
        if (operation === 'deduct') query.contentPoints = { $gte: amount };

        const updated = await User.findOneAndUpdate(query, update, { new: true, runValidators: true })
            .select('_id contentPoints')
            .lean();
        if (!updated) return res.status(400).json({ success: false, message: 'رصيد نقاط المحتوى أقل من قيمة الخصم.' });

        res.json({
            success: true,
            currentContentPoints: Math.max(0, Number(updated.contentPoints) || 0),
            message: operation === 'add' ? 'تمت إضافة نقاط المحتوى.' : operation === 'deduct' ? 'تم خصم نقاط المحتوى.' : 'تم ضبط رصيد نقاط المحتوى.'
        });
    } catch (err) {
        console.error('Admin adjust content points error:', err);
        res.status(500).json({ success: false, message: 'تعذر تعديل نقاط فتح المحتوى.' });
    }
};

exports.adminToggleBan = async (req, res) => {
    try {
        const { recordId, isBanned, reason } = req.body;
        const record = await PlayStudy.findById(recordId);
        if (!record) {
            return res.status(404).json({ success: false, message: 'سجل الطالب غير موجود' });
        }

        record.isBanned = Boolean(isBanned);
        if (record.isBanned) {
            record.banReason = reason || 'لقد تم حظرك من نظام Play & Study بسبب انتهاك القواعد ومحاولات الغش.';
            record.bannedAt = new Date();
        } else {
            record.banReason = '';
            record.bannedAt = null;
        }

        await record.save();

        res.json({
            success: true,
            message: record.isBanned ? 'تم حظر الطالب بنجاح وإيقاف اللعبة عنده' : 'تم فك حظر الطالب بنجاح',
            isBanned: record.isBanned
        });
    } catch (err) {
        console.error('Admin toggleBan error:', err);
        res.status(500).json({ success: false, message: 'حدث خطأ في تعديل حالة الحظر' });
    }
};

exports.adminAdjustPoints = async (req, res) => {
    try {
        const { recordId, userId: requestedUserId, operation: requestedOperation, amount: requestedAmount, newPoints } = req.body || {};
        let userId = requestedUserId;
        if (!userId && recordId && mongoose.Types.ObjectId.isValid(String(recordId))) {
            const existingRecord = await PlayStudy.findById(recordId).select('userId').lean();
            userId = existingRecord?.userId;
        }
        if (!userId || !mongoose.Types.ObjectId.isValid(String(userId))) {
            return res.status(400).json({ success: false, message: 'حدد حساب الطالب بشكل صحيح.' });
        }
        const student = await User.findOne({ _id: userId, role: 'student' }).select('_id').lean();
        if (!student) return res.status(404).json({ success: false, message: 'حساب الطالب غير موجود.' });

        const operation = requestedOperation || 'set';
        const rawAmount = requestedAmount !== undefined ? requestedAmount : newPoints;
        const amount = Number(rawAmount);
        const allowZero = operation === 'set';
        if (!['add', 'deduct', 'set'].includes(operation) || !Number.isSafeInteger(amount) ||
            amount > 1000000 || amount < (allowZero ? 0 : 1)) {
            return res.status(400).json({ success: false, message: 'أدخل عدد نقاط صحيحًا بين 1 و1,000,000. ويمكن ضبط الرصيد على صفر.' });
        }

        let record;
        const defaults = { dailyEnergy: 4, lastEnergyReset: new Date() };
        if (operation === 'deduct') {
            record = await PlayStudy.findOneAndUpdate(
                { userId: student._id, points: { $gte: amount } },
                { $inc: { points: -amount } },
                { new: true }
            );
            if (!record) {
                return res.status(400).json({ success: false, message: 'رصيد الطالب أقل من قيمة الخصم.' });
            }
        } else {
            const update = operation === 'add'
                ? { $inc: { points: amount }, $setOnInsert: defaults }
                : { $set: { points: amount }, $setOnInsert: defaults };
            record = await PlayStudy.findOneAndUpdate(
                { userId: student._id },
                update,
                { new: true, upsert: true, setDefaultsOnInsert: true }
            );
        }

        res.json({
            success: true,
            message: operation === 'add' ? 'تمت إضافة النقاط بنجاح' : operation === 'deduct' ? 'تم خصم النقاط بنجاح' : 'تم ضبط رصيد النقاط بنجاح',
            currentPoints: record.points
        });
    } catch (err) {
        console.error('Admin adjustPoints error:', err);
        res.status(500).json({ success: false, message: 'حدث خطأ في تعديل النقاط' });
    }
};

exports.adminResetEnergy = async (req, res) => {
    try {
        const { recordId } = req.body;
        const record = await PlayStudy.findById(recordId);
        if (!record) {
            return res.status(404).json({ success: false, message: 'سجل الطالب غير موجود' });
        }

        record.dailyEnergy = 4;
        record.lastEnergyReset = new Date();
        await record.save();

        res.json({
            success: true,
            message: 'تمت استعادة محاولات الطاقة (4/4) بنجاح',
            dailyEnergy: record.dailyEnergy
        });
    } catch (err) {
        console.error('Admin resetEnergy error:', err);
        res.status(500).json({ success: false, message: 'حدث خطأ في إعادة شحن الطاقة' });
    }
};
