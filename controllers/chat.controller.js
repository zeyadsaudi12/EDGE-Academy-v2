/**
 * controllers/chat.controller.js
 * مساعد المنصة: يدمج بيانات الكتالوج المباشرة مع ملفات PDF عند توفرها
 */

const MAX_MESSAGE_LENGTH = 1200;
const MAX_HISTORY_ITEMS = 5; // آخر 5 رسائل فقط تُرسل في الجلسة
const MAX_CATALOGUE_ITEMS = 30;

const Course = require('../models/course.model');
const Code = require('../models/code.model');
const Video = require('../models/video.model');
const Teacher = require('../models/teacher.model');
const { answerQuestion } = require('../services/rag.service');
const { searchKnowledge, formatKnowledgeContext } = require('../services/chatKnowledge.service');

// ─── Session Store: تخزين آخر 5 رسائل لكل sessionId في الذاكرة ──────────────
// (بسيط وكافي — يُفضَّل Redis في الإنتاج)
const sessionStore = new Map();
const SESSION_TTL_MS = 30 * 60 * 1000; // 30 دقيقة
const platformContextCache = new Map();
const PLATFORM_CONTEXT_TTL_MS = 15 * 1000;

function getSessionHistory(sessionId) {
    if (!sessionId) return [];
    const entry = sessionStore.get(sessionId);
    if (!entry) return [];
    // حذف الجلسة لو انتهت مدتها
    if (Date.now() - entry.updatedAt > SESSION_TTL_MS) {
        sessionStore.delete(sessionId);
        return [];
    }
    return entry.history;
}

function saveSessionHistory(sessionId, history) {
    if (!sessionId) return;
    sessionStore.set(sessionId, {
        history: history.slice(-MAX_HISTORY_ITEMS),
        updatedAt: Date.now()
    });
}

// ─── Fallback: ردود جاهزة عندما لا يكون ChromaDB متاحاً ────────────────────
function isPrivileged(user) {
    return ['admin', 'teacher', 'assistant'].includes(user?.role);
}

function readablePrice(value, requiresCode = false, openLabel = 'مجاني') {
    const price = Number(value);
    if (Number.isFinite(price) && price > 0) return `${price} جنيه`;
    return requiresCode ? 'مجاني بكود' : openLabel;
}

function courseMatchesStudent(course, user) {
    const audienceType = course?.providerType === 'professor' ? 'university'
        : course?.providerType === 'company' ? 'professional' : (course?.audienceType || 'school');
    if (['university', 'professional'].includes(audienceType)) {
        if (isPrivileged(user)) return true;
        if (!user || user.role !== 'student' || user.educationType !== 'university') return false;
        return !course.university || String(course.university).trim().toLocaleLowerCase() === String(user.university || '').trim().toLocaleLowerCase();
    }
    if (user?.role === 'student' && user.educationType === 'university' && audienceType === 'school') return false;
    return isPrivileged(user)
        || !Array.isArray(course.grades)
        || course.grades.length === 0
        || course.grades.includes(user?.grade);
}

function compactText(value, limit = 220) {
    return String(value || '').replace(/\s+/g, ' ').trim().slice(0, limit);
}

async function buildPlatformContext(user) {
    const includeHidden = user?.role === 'admin';
    const scopedTeacherId = ['teacher', 'assistant'].includes(user?.role) && user?.teacherId
        ? String(user.teacherId)
        : '';
    const subscriptionSignature = [
        ...(user?.subscribedCourses || []).map(item => String(item?.courseId || item?._id || item)),
        ...(user?.subscribedVideos || []).map(item => String(item?.videoId || item?._id || item))
    ].sort().join(',');
    const cacheKey = [user?._id || 'guest', user?.role || 'guest', user?.educationType || '', user?.university || '', user?.grade || '', scopedTeacherId, subscriptionSignature].join('|');
    const cached = platformContextCache.get(cacheKey);
    if (cached && cached.expiresAt > Date.now()) return cached.value;

    const courseFilter = includeHidden ? {} : { hidden: { $ne: true } };
    const videoFilter = includeHidden ? {} : { hidden: { $ne: true } };
    if (scopedTeacherId) {
        courseFilter.teacherId = scopedTeacherId;
        videoFilter.teacherId = scopedTeacherId;
    }
    const teacherFilter = includeHidden ? {} : { hidden: { $ne: true } };

    try {
        const [allCourses, allVideos, allTeachers] = await Promise.all([
            Course.find(courseFilter)
                .select('title description price requiresCode grades hidden audienceType university organization specialty')
                .sort({ createdAt: -1 })
                .limit(MAX_CATALOGUE_ITEMS)
                .lean(),
            Video.find(videoFilter)
                .select('title price grades courseId playlistName startDate endDate closed releaseAfterDays hidden audienceType university organization specialty')
                .sort({ createdAt: -1 })
                .limit(MAX_CATALOGUE_ITEMS * 2)
                .lean(),
            Teacher.find(teacherFilter)
                .select('name subjectAr grades hidden')
                .sort({ name: 1 })
                .limit(100)
                .lean()
        ]);

        const legacyZeroPriceIds = allCourses
            .filter(course => Number(course.price) === 0 && course.requiresCode == null)
            .map(course => course._id);
        const codedLegacyCourseIds = legacyZeroPriceIds.length
            ? new Set((await Code.distinct('videoId', { videoId: { $in: legacyZeroPriceIds } })).map(String))
            : new Set();
        allCourses.forEach(course => {
            if (course.requiresCode == null) {
                course.requiresCode = Number(course.price) === 0 && codedLegacyCourseIds.has(String(course._id));
            }
            course.isFreeOpen = course.price == null || (Number(course.price) === 0 && !course.requiresCode);
        });

        const visibleCourses = allCourses.filter(course => courseMatchesStudent(course, user));
        const visibleCourseIds = new Set(visibleCourses.map(course => String(course._id)));
        const visibleVideos = allVideos.filter(video => video.courseId
            ? visibleCourseIds.has(String(video.courseId))
            : courseMatchesStudent(video, user));
        const subscriptionIds = new Set((user?.subscribedCourses || []).map(item => String(item.courseId)));
        const directVideoIds = new Set((user?.subscribedVideos || []).map(String));
        const courseSummaries = visibleCourses.map(course => {
            const lessonCount = visibleVideos.filter(video => String(video.courseId) === String(course._id)).length;
            const courseAudience = course.providerType === 'professor' ? 'university'
                : course.providerType === 'company' ? 'professional' : (course.audienceType || 'school');
            const universityOnly = ['university', 'professional'].includes(courseAudience);
            const target = courseAudience === 'university'
                ? `طلاب الجامعة${course.university ? ` (${compactText(course.university, 70)})` : ''}`
                : courseAudience === 'professional'
                    ? `الطلاب الجامعيون${course.university ? ` في ${compactText(course.university, 70)}` : ''}`
                    : `صفوف ${(course.grades || []).join('، ') || 'كل الصفوف'}`;
            const status = course.isFreeOpen
                ? (universityOnly ? 'متاح بدون اشتراك للطلاب الجامعيين المستهدفين' : 'مفتوح للجميع بدون اشتراك')
                : (subscriptionIds.has(String(course._id)) ? 'مشترك به بالفعل' : 'غير مشترك به');
            return `- كورس: ${compactText(course.title, 90)} | السعر: ${readablePrice(course.price, course.requiresCode, 'مجاني ومتاح للفئة المستهدفة')} | الفئة: ${target} | عدد المحاضرات الظاهر: ${lessonCount} | الحالة: ${status}${course.description ? ` | التفاصيل: ${compactText(course.description)}` : ''}`;
        });
        const standaloneVideos = visibleVideos
            .filter(video => !video.courseId)
            .slice(0, MAX_CATALOGUE_ITEMS)
            .map(video => `- محاضرة: ${compactText(video.title, 90)} | السعر: ${readablePrice(video.price)} | الفئة: ${video.audienceType === 'university' ? `طلاب جامعة${video.university ? ` (${compactText(video.university, 70)})` : ''}` : video.audienceType === 'professional' ? `الطلاب الجامعيون${video.university ? ` في ${compactText(video.university, 70)}` : ''}` : `صفوف ${(video.grades || []).join('، ') || 'كل الصفوف'}`}${video.startDate ? ` | يبدأ: ${video.startDate}` : ''}${video.endDate ? ` | ينتهي: ${video.endDate}` : ''}${video.closed ? ' | مغلقة حاليًا' : ''}${directVideoIds.has(String(video._id)) ? ' | مشترك بها بالفعل' : ''}`);
        const visibleTeachers = allTeachers
            .filter(teacher =>
                (!scopedTeacherId || String(teacher._id) === scopedTeacherId)
                && (user?.role !== 'student' || (user.educationType === 'university'
                    ? ['professor', 'company'].includes(teacher.providerType)
                    : (teacher.providerType === 'teacher' || !teacher.providerType)
                        && (!user.grade || !Array.isArray(teacher.grades) || teacher.grades.length === 0 || teacher.grades.includes(user.grade))))
            )
            .slice(0, MAX_CATALOGUE_ITEMS)
            .map(teacher => `- مدرس: ${compactText(teacher.name, 90)} | المادة: ${compactText(teacher.subjectAr, 90)} | الصفوف: ${(teacher.grades || []).join('، ') || 'كل الصفوف'}`);

        const identity = user
            ? user.educationType === 'university'
                ? `دور المستخدم الحالي: ${user.role}. طالب جامعي في ${user.university || 'جامعة غير محددة'}.`
                : `دور المستخدم الحالي: ${user.role}. الصف الدراسي: ${user.grade || 'غير محدد'}.`
            : 'المستخدم الحالي زائر غير مسجل؛ لا تدّعِ معرفة صفه أو اشتراكاته.';
        const context = [
            identity,
            `الكتالوج المتاح الآن: ${visibleCourses.length} كورس، ${visibleVideos.length} محاضرة، ${visibleTeachers.length} مدرس.`,
            'الكورسات:',
            courseSummaries.join('\n') || '- لا توجد كورسات ظاهرة حاليًا.',
            'محاضرات مستقلة:',
            standaloneVideos.join('\n') || '- لا توجد محاضرات مستقلة ظاهرة حاليًا.',
            'المدرسون:',
            visibleTeachers.join('\n') || '- لا يوجد مدرسون ظاهرون حاليًا.',
            'الدعم الفني:',
            'رقم التواصل مع الدعم الفني: 01556448880.'
        ].join('\n');
        platformContextCache.set(cacheKey, { value: context, expiresAt: Date.now() + PLATFORM_CONTEXT_TTL_MS });
        if (platformContextCache.size > 100) {
            const oldestKey = platformContextCache.keys().next().value;
            if (oldestKey) platformContextCache.delete(oldestKey);
        }
        return context;
    } catch (error) {
        console.error('Chat platform context unavailable:', error.name);
        return '';
    }
}

function isPlatformQuestion(message) {
    return /(كورس|كورسات|محاضرة|محاضرات|درس|دروس|فيديو|فيديوهات|مدرس|معلم|مادة|مواد|سعر|بكام|اشتراك|مشترك|متاح|صف|مرحلة|جدول|موعد|مواعيد|امتحان|اختبار|رياضيات|عربي|انجليزي|إنجليزي|فيزياء|كيمياء|أحياء|علوم|تاريخ|جغرافيا|برمجة|دعم|مساعدة|تواصل|رقم)/i.test(message);
}

async function getPlatformContextForQuestion(message, user) {
    if (!isPlatformQuestion(message)) return '';
    if (/(الدعم الفني|الدعم|خدمة العملاء|تواصل.*(دعم|منصة)|رقم.*(دعم|تواصل|هاتف|تليفون|واتساب|المنصة)|واتساب.*(دعم|المنصة))/.test(message)) {
        return 'الدعم الفني:\nرقم التواصل مع الدعم الفني: 01556448880.';
    }

    let timeoutId;
    try {
        return await Promise.race([
            buildPlatformContext(user),
            new Promise(resolve => {
                timeoutId = setTimeout(() => resolve(''), 2500);
            })
        ]);
    } catch (_) {
        return '';
    } finally {
        clearTimeout(timeoutId);
    }
}

function fallbackReply(message, platformContext = '') {
    const text = message.toLowerCase().trim();
    if (/(الدعم الفني|الدعم|خدمة العملاء|تواصل.*(دعم|منصة)|رقم.*(دعم|تواصل|هاتف|تليفون|واتساب|المنصة)|واتساب.*(دعم|المنصة))/.test(text)) {
        return 'تقدر تتواصل مع الدعم الفني على الرقم 01556448880.';
    }
    if (/(ازيك|عامل ايه|شخبارك|أهلاً|اهلا|مرحبا|سلام عليكم|السلام عليكم|صباح الخير|مساء الخير|هلا)/.test(text)) {
        return 'أهلاً بك يا بطل! 👋 أنا روبوت EDGE، مساعدك الذكي في منصة EDGE Academy. أنا هنا لمساعدتك في أي سؤال عن الكورسات، المحاضرات، الامتحانات، وشحن الأكواد.. اسألني أي وقت!';
    }
    if (/(شكرا|شكراً|تسلم|الله يخليك|تمام)/.test(text)) {
        return 'العفو، أنا في خدمتك دايماً وبتمنى لك أعلى درجات التفوق! 🚀✨ لو احتجت أي مساعدة تانية ناديني.';
    }
    if (/(مين انت|اسمك ايه|انت مين|عرفني بيك)/.test(text)) {
        return 'أنا روبوت EDGE، المساعد الذكي الرسمي لمنصة EDGE Academy التعليمية! 🤖✨ تم برمجتي لمساعدتك في الوصول لدروسك، حل مشاكلك، وإرشادك لكل ما تحتاجه في المنصة.';
    }
    if (/(نكت|نكتة|اضحك|ضحكني)/.test(text)) {
        const jokes = [
            'مرة طالب قال للمدرس: ينفع أتعلم من غير ما أذاكر؟ قاله: ينفع، بس النتيجة مش هتتعلم معاك 😄',
            'ليه الكتاب زعلان؟ عشان كل يوم بيتفتح في الامتحان ويتقفل بسرعة 😂',
            'طالب سأل: الامتحان سهل؟ المدرس قال: سهل جدًا… بس الإجابات محتاجة شوية مذاكرة 😅'
        ];
        return jokes[Math.floor(Math.random() * jokes.length)];
    }
    if (/(كود|شحن|تفعيل)/.test(text)) return 'لتفعيل كود محاضرة، افتح المحاضرة من الكورسات ثم أدخل كود الشحن في المكان المخصص. تأكد أن الكود يخص نفس المحاضرة.';
    if (/(امتحان|اختبار|درجات)/.test(text)) return 'هتلاقي الامتحانات من قسم «الامتحانات». اختَر الامتحان المناسب لصفك، وجهّز اتصال إنترنت ثابت قبل البدء.';
    if (/(فيديو|محاضرة|مش شغال|لا تعمل)/.test(text)) return 'جرّب تحديث الصفحة، وتأكد أنك مشترك في المحاضرة وأن اتصال الإنترنت ثابت. لو استمرت المشكلة، أرسل للدعم اسم المحاضرة وصورة للخطأ.';
    if (/(كورس|كورسات|درس|دروس|محاضرة|محاضرات|مادة|مواد|متاح|سعر|بكام|رياضيات|عربي|انجليزي|إنجليزي|فيزياء|كيمياء|أحياء|علوم|تاريخ|جغرافيا|برمجة)/.test(text)) {
        const courseLines = platformContext.split('\n')
            .filter(line => line.startsWith('- كورس: ') || line.startsWith('- محاضرة: '))
            .slice(0, 4);
        const teacherLines = platformContext.split('\n').filter(line => line.startsWith('- مدرس: ')).slice(0, 6);
        const results = courseLines.length ? courseLines : teacherLines;
        return results.length
            ? `هذه بعض المعلومات الظاهرة لك الآن:\n${results.join('\n')}`
            : 'لا أستطيع الوصول للكتالوج الآن. جرّب فتح صفحة الكورسات أو أعد المحاولة بعد قليل.';
    }
    if (/(مدرس|مدرسين|معلم|المعلمين)/.test(text)) {
        const teacherLines = platformContext.split('\n').filter(line => line.startsWith('- مدرس: ')).slice(0, 6);
        return teacherLines.length
            ? `المدرسون المتاحون حسب بيانات المنصة الآن:\n${teacherLines.join('\n')}`
            : 'لا أستطيع الوصول إلى قائمة المدرسين الآن. جرّب مرة أخرى بعد قليل.';
    }
    return 'أنا جاهز أساعدك في الكورسات والامتحانات وأكواد الاشتراك، أو نحكي نكتة خفيفة 😄 اكتب سؤالك بالطريقة التي تحبها.';
}

function normaliseHistory(history) {
    if (!Array.isArray(history)) return [];
    return history.slice(-MAX_HISTORY_ITEMS).flatMap(item => {
        if (!item || !['user', 'assistant'].includes(item.role) || typeof item.content !== 'string') return [];
        return [{ role: item.role, content: item.content.slice(0, MAX_MESSAGE_LENGTH) }];
    });
}

function stripSourceAttribution(answer) {
    return String(answer || '')
        .replace(/\s*(?:المصدر|مصدر المعلومات|المصادر|مصادر المعلومات|source)\s*[:：].*$/gim, '')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
}

// ─── Handler الرئيسي ─────────────────────────────────────────────────────────

/**
 * POST /api/chat
 * يستقبل { message, sessionId, history } ويرد من نظام RAG أو fallback
 */
exports.reply = async (req, res) => {
    const message = typeof req.body.message === 'string'
        ? req.body.message.trim().slice(0, MAX_MESSAGE_LENGTH)
        : '';

    if (!message) {
        return res.status(400).json({ success: false, message: 'اكتب رسالة أولاً' });
    }

    // استخدام sessionId لتتبع المحادثة (اختياري)
    const sessionId = typeof req.body.sessionId === 'string'
        ? req.body.sessionId.trim().slice(0, 64)
        : null;

    // استرجاع سجل المحادثة: من الـ session store أو من req.body.history
    const incomingHistory = normaliseHistory(req.body.history);
    const storedHistory = getSessionHistory(sessionId);
    const sessionHistory = storedHistory.length > 0 ? storedHistory : incomingHistory;

    const timestamp = new Date().toISOString();

    // Load current catalogue data only for questions that need platform facts.
    // This keeps ordinary chat and jokes from adding database traffic.
    const platformContext = await getPlatformContextForQuestion(message, req.user);
    const isCasualMessage = /(ازيك|عامل ايه|شخبارك|أهلاً|اهلا|مرحبا|سلام عليكم|السلام عليكم|صباح الخير|مساء الخير|هلا|شكرا|شكراً|تسلم|الله يخليك|نكت|اضحك|ضحكني)/i.test(message);
    const knowledge = isCasualMessage ? { matches: [], best: null } : await searchKnowledge(message);
    const manualContext = formatKnowledgeContext(knowledge.matches);

    // ─── المسار الأساسي: RAG من ملفات PDF ───────────────────────────────────
    if (process.env.GEMINI_API_KEY) {
        try {
            const { answer } = await answerQuestion(message, sessionHistory, platformContext, manualContext);

            if (answer) {
                const cleanAnswer = stripSourceAttribution(answer) || fallbackReply(message, platformContext);
                const updatedHistory = [
                    ...sessionHistory,
                    { role: 'user', content: message },
                    { role: 'assistant', content: cleanAnswer }
                ];
                saveSessionHistory(sessionId, updatedHistory);

                return res.json({
                    success: true,
                    reply: cleanAnswer,
                    timestamp,
                    provider: 'rag'
                });
            }
        } catch (ragErr) {
            console.error('[Chat] RAG error:', ragErr.message);
        }
    }

    // ─── Fallback: كتالوج المنصة أو ردود جاهزة ──────────────────────────────
    const fallback = knowledge.best && (knowledge.best.score >= 0.8 || knowledge.best.exactPhrase)
        ? knowledge.best.entry.answer
        : fallbackReply(message, platformContext);

    // تحديث سجل الجلسة أيضاً في الـ fallback
    const updatedHistory = [
        ...sessionHistory,
        { role: 'user', content: message },
        { role: 'assistant', content: fallback }
    ];
    saveSessionHistory(sessionId, updatedHistory);

    return res.json({
        success: true,
        reply: fallback,
        timestamp,
        provider: 'fallback'
    });
};
