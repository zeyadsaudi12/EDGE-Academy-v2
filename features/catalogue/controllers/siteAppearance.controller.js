const SiteAppearance = require('../models/siteAppearance.model');
const { cloudinary } = require('../../../middleware/upload');
const { Readable } = require('node:stream');
const { pipeline } = require('node:stream/promises');
const crypto = require('node:crypto');

const DEFAULT_APPEARANCE = Object.freeze({
    primaryColor: '#1A6BDB',
    accentColor: '#00B894',
    backgroundColor: '#F0F4FF',
    surfaceColor: '#FFFFFF',
    cardBackgroundColor: '#FFFFFF',
    cardBorderColor: '#DDE7F7',
    cardBackgroundColorDark: '#152038',
    cardBorderColorDark: '#2A4070',
    navbarBackgroundColor: '#FFFFFF',
    navbarTextColor: '#1A2744',
    heroBackgroundColor: '#EAF2FF',
    teachersBackgroundColor: '#F6F8FC',
    subjectsBackgroundColor: '#EDF4FF',
    coursesBackgroundColor: '#FFFFFF',
    faqBackgroundColor: '#F6F8FC',
    benefitsBackgroundColor: '#EAF2FF',
    footerBackgroundColor: '#102B4E',
    sectionTitleColor: '#1A2744',
    textColor: '#1A2744',
    buttonTextColor: '#FFFFFF',
    fontFamily: 'Alexandria',
    customFontName: '',
    customFontFormat: '',
    customFontVersion: null,
    fontSize: 16,
    buttonRadius: 14,
    cardRadius: 8,
    buttonStyle: 'solid',
    cardStyle: 'elevated',
    courseCardStyle: 'elevated',
    teacherCardStyle: 'elevated',
    courseImageRatio: '16:9',
    teacherImageStyle: 'banner',
    teacherImageFit: 'contain',
    teacherImageHeight: 220
});

const COLOR_FIELDS = [
    'primaryColor', 'accentColor', 'backgroundColor', 'surfaceColor', 'cardBackgroundColor', 'cardBorderColor',
    'cardBackgroundColorDark', 'cardBorderColorDark', 'textColor', 'buttonTextColor',
    'navbarBackgroundColor', 'navbarTextColor', 'heroBackgroundColor', 'teachersBackgroundColor',
    'subjectsBackgroundColor', 'coursesBackgroundColor', 'faqBackgroundColor', 'benefitsBackgroundColor',
    'footerBackgroundColor', 'sectionTitleColor'
];
const FONT_FAMILIES = new Set(['Alexandria', 'Tajawal', 'Cairo', 'Arial', 'Custom']);
const BUTTON_STYLES = new Set(['solid', 'gradient', 'outline']);
const CARD_STYLES = new Set(['elevated', 'flat', 'outlined', 'glass']);
const COURSE_IMAGE_RATIOS = new Set(['16:9', '4:3', '1:1']);
const TEACHER_IMAGE_STYLES = new Set(['banner', 'circle']);
const TEACHER_IMAGE_FITS = new Set(['cover', 'contain']);

function validateAppearance(body = {}, hasCustomFont = false) {
    const settings = {};
    for (const field of COLOR_FIELDS) {
        const value = typeof body[field] === 'string' ? body[field].trim()
            : (body[field] === undefined ? DEFAULT_APPEARANCE[field] : '');
        if (!/^#[\da-f]{6}$/i.test(value)) return { error: `قيمة اللون ${field} غير صالحة.` };
        settings[field] = value.toUpperCase();
    }

    if (!FONT_FAMILIES.has(body.fontFamily)) return { error: 'نوع الخط غير مدعوم.' };
    if (body.fontFamily === 'Custom' && !hasCustomFont) return { error: 'ارفع خطاً مخصصاً أولاً.' };
    settings.fontFamily = body.fontFamily;

    for (const [field, min, max] of [['fontSize', 14, 20], ['buttonRadius', 0, 28], ['cardRadius', 0, 36], ['teacherImageHeight', 160, 320]]) {
        const value = Number(body[field] === undefined ? DEFAULT_APPEARANCE[field] : body[field]);
        if (!Number.isInteger(value) || value < min || value > max) return { error: `قيمة ${field} خارج النطاق المسموح.` };
        settings[field] = value;
    }

    if (!BUTTON_STYLES.has(body.buttonStyle)) return { error: 'نمط الأزرار غير مدعوم.' };
    settings.buttonStyle = body.buttonStyle;
    for (const field of ['cardStyle', 'courseCardStyle', 'teacherCardStyle']) {
        const value = body[field] === undefined ? DEFAULT_APPEARANCE[field] : body[field];
        if (!CARD_STYLES.has(value)) return { error: 'نمط البطاقات غير مدعوم.' };
        settings[field] = value;
    }
    const courseImageRatio = body.courseImageRatio === undefined ? DEFAULT_APPEARANCE.courseImageRatio : body.courseImageRatio;
    if (!COURSE_IMAGE_RATIOS.has(courseImageRatio)) return { error: 'نسبة صورة الكورس غير مدعومة.' };
    settings.courseImageRatio = courseImageRatio;
    const teacherImageStyle = body.teacherImageStyle === undefined ? DEFAULT_APPEARANCE.teacherImageStyle : body.teacherImageStyle;
    if (!TEACHER_IMAGE_STYLES.has(teacherImageStyle)) return { error: 'شكل صورة المدرس غير مدعوم.' };
    settings.teacherImageStyle = teacherImageStyle;
    const teacherImageFit = body.teacherImageFit === undefined ? DEFAULT_APPEARANCE.teacherImageFit : body.teacherImageFit;
    if (!TEACHER_IMAGE_FITS.has(teacherImageFit)) return { error: 'طريقة عرض صورة المدرس غير مدعومة.' };
    settings.teacherImageFit = teacherImageFit;
    return { settings };
}

function publicSettings(saved) {
    const settings = { ...DEFAULT_APPEARANCE, ...(saved || {}) };
    if (!FONT_FAMILIES.has(settings.fontFamily)) {
        settings.fontFamily = DEFAULT_APPEARANCE.fontFamily;
    }
    // Replace the previous green default; custom footer colors remain intact.
    if (String(settings.footerBackgroundColor).toUpperCase() === '#13201C') {
        settings.footerBackgroundColor = DEFAULT_APPEARANCE.footerBackgroundColor;
    }
    delete settings.customFontUrl;
    delete settings.customFontPublicId;
    return settings;
}

function fontContentType(format) {
    return ({ woff2: 'font/woff2', woff: 'font/woff', ttf: 'font/ttf', otf: 'font/otf' })[format] || 'application/octet-stream';
}

function removeCloudinaryFont(publicId) {
    if (!publicId) return Promise.resolve();
    return cloudinary.uploader.destroy(publicId, { resource_type: 'raw', invalidate: true });
}

exports.get = async (_req, res) => {
    res.set('Cache-Control', 'no-store');
    try {
        const saved = await SiteAppearance.findById('global').select('-_id -__v').lean();
        return res.json({ success: true, settings: publicSettings(saved) });
    } catch (error) {
        console.error('[Site appearance] load failed:', error.name);
        return res.status(503).json({ success: false, settings: DEFAULT_APPEARANCE, message: 'تعذر تحميل إعدادات المظهر.' });
    }
};

exports.save = async (req, res) => {
    try {
        const current = await SiteAppearance.findById('global').select('customFontVersion').lean();
        const { settings, error } = validateAppearance(req.body, Boolean(current?.customFontVersion));
        if (error) return res.status(400).json({ success: false, message: error });
        const saved = await SiteAppearance.findOneAndUpdate(
            { _id: 'global' },
            { $set: settings },
            { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
        ).select('-_id -key -__v').lean();
        return res.json({ success: true, settings: publicSettings(saved) });
    } catch (saveError) {
        console.error('[Site appearance] save failed:', saveError.name);
        return res.status(500).json({ success: false, message: 'تعذر حفظ إعدادات المظهر.' });
    }
};

exports.uploadFont = async (req, res) => {
    const file = req.file;
    if (!file) return res.status(400).json({ success: false, message: 'اختر ملف خط أولاً.' });

    const extension = String(file.originalname || '').split('.').pop().toLowerCase();
    const signatures = {
        woff2: ['wOF2'],
        woff: ['wOFF'],
        otf: ['OTTO'],
        ttf: ['\u0000\u0001\u0000\u0000', 'true', 'typ1']
    };
    const signature = file.buffer.subarray(0, 4).toString('latin1');
    if (!signatures[extension]?.includes(signature)) {
        return res.status(400).json({ success: false, message: 'الملف لا يبدو خطاً صالحاً. ارفع ملف WOFF2 أو WOFF أو TTF أو OTF.' });
    }
    if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
        return res.status(503).json({ success: false, message: 'تخزين الخطوط غير مُعدّ حالياً على المنصة.' });
    }

    const safeName = `edge-font-${crypto.randomUUID()}.${extension}`;
    let uploaded;
    try {
        uploaded = await new Promise((resolve, reject) => {
            const stream = cloudinary.uploader.upload_stream({
                resource_type: 'raw',
                folder: 'edge-academy/site-fonts',
                public_id: safeName,
                overwrite: false,
                use_filename: false
            }, (error, result) => error ? reject(error) : resolve(result));
            Readable.from([file.buffer]).pipe(stream);
        });

        const old = await SiteAppearance.findById('global').select('customFontPublicId').lean();
        const originalName = String(file.originalname || 'خط مخصص').replace(/[\\/\0-\x1f]/g, '').slice(0, 120);
        const saved = await SiteAppearance.findOneAndUpdate(
            { _id: 'global' },
            { $set: {
                fontFamily: 'Custom',
                customFontName: originalName || 'خط مخصص',
                customFontFormat: extension,
                customFontVersion: Number(uploaded.version) || Date.now(),
                customFontUrl: uploaded.secure_url,
                customFontPublicId: uploaded.public_id
            } },
            { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
        ).select('-_id -__v').lean();

        if (old?.customFontPublicId && old.customFontPublicId !== uploaded.public_id) {
            removeCloudinaryFont(old.customFontPublicId).catch(error => console.error('[Site appearance] old font cleanup failed:', error.name));
        }
        res.set('Cache-Control', 'no-store');
        return res.json({ success: true, settings: publicSettings(saved), message: 'تم رفع الخط وتطبيقه على المنصة.' });
    } catch (error) {
        if (uploaded?.public_id) {
            removeCloudinaryFont(uploaded.public_id).catch(cleanupError => console.error('[Site appearance] failed upload cleanup:', cleanupError.name));
        }
        console.error('[Site appearance] font upload failed:', error.name);
        return res.status(502).json({ success: false, message: 'تعذر رفع الخط الآن. حاول مرة أخرى.' });
    }
};

exports.serveFont = async (_req, res) => {
    try {
        const saved = await SiteAppearance.findById('global').select('customFontUrl customFontVersion customFontFormat').lean();
        if (!saved?.customFontUrl || !saved.customFontVersion || !saved.customFontFormat) {
            return res.status(404).send('Font not found');
        }
        const fontUrl = new URL(saved.customFontUrl);
        if (fontUrl.protocol !== 'https:' || fontUrl.hostname !== 'res.cloudinary.com' || !fontUrl.pathname.includes('/raw/upload/')) {
            return res.status(404).send('Font not found');
        }

        const upstream = await fetch(fontUrl, { redirect: 'error' });
        if (!upstream.ok || !upstream.body) return res.status(502).send('Font unavailable');
        res.set({
            'Content-Type': fontContentType(saved.customFontFormat),
            'Cache-Control': `public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800`,
            'X-Content-Type-Options': 'nosniff',
            ETag: `"edge-font-${saved.customFontVersion}"`
        });
        await pipeline(Readable.fromWeb(upstream.body), res);
        return res;
    } catch (error) {
        console.error('[Site appearance] font delivery failed:', error.name);
        if (!res.headersSent) return res.status(502).send('Font unavailable');
        return res;
    }
};

exports.reset = async (_req, res) => {
    try {
        const current = await SiteAppearance.findById('global').select('customFontPublicId').lean();
        await SiteAppearance.deleteOne({ _id: 'global' });
        if (current?.customFontPublicId) {
            removeCloudinaryFont(current.customFontPublicId).catch(error => console.error('[Site appearance] reset font cleanup failed:', error.name));
        }
        return res.json({ success: true, settings: DEFAULT_APPEARANCE });
    } catch (error) {
        console.error('[Site appearance] reset failed:', error.name);
        return res.status(500).json({ success: false, message: 'تعذر استعادة المظهر الافتراضي.' });
    }
};
