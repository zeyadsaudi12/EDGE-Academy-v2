const SiteAppearance = require('../models/siteAppearance.model');

const DEFAULT_APPEARANCE = Object.freeze({
    primaryColor: '#1A6BDB',
    accentColor: '#00B894',
    backgroundColor: '#F0F4FF',
    surfaceColor: '#FFFFFF',
    textColor: '#1A2744',
    buttonTextColor: '#FFFFFF',
    fontFamily: 'Tajawal',
    fontSize: 16,
    buttonRadius: 14,
    cardRadius: 20,
    buttonStyle: 'solid'
});

const COLOR_FIELDS = [
    'primaryColor', 'accentColor', 'backgroundColor', 'surfaceColor', 'textColor', 'buttonTextColor'
];
const FONT_FAMILIES = new Set(['Tajawal', 'Cairo', 'Arial']);
const BUTTON_STYLES = new Set(['solid', 'gradient', 'outline']);

function validateAppearance(body = {}) {
    const settings = {};
    for (const field of COLOR_FIELDS) {
        const value = typeof body[field] === 'string' ? body[field].trim() : '';
        if (!/^#[\da-f]{6}$/i.test(value)) return { error: `قيمة اللون ${field} غير صالحة.` };
        settings[field] = value.toUpperCase();
    }

    if (!FONT_FAMILIES.has(body.fontFamily)) return { error: 'نوع الخط غير مدعوم.' };
    settings.fontFamily = body.fontFamily;

    for (const [field, min, max] of [['fontSize', 14, 20], ['buttonRadius', 0, 28], ['cardRadius', 0, 36]]) {
        const value = Number(body[field]);
        if (!Number.isInteger(value) || value < min || value > max) return { error: `قيمة ${field} خارج النطاق المسموح.` };
        settings[field] = value;
    }

    if (!BUTTON_STYLES.has(body.buttonStyle)) return { error: 'نمط الأزرار غير مدعوم.' };
    settings.buttonStyle = body.buttonStyle;
    return { settings };
}

exports.get = async (_req, res) => {
    res.set('Cache-Control', 'no-store');
    try {
        const saved = await SiteAppearance.findById('global').select('-_id -__v').lean();
        return res.json({ success: true, settings: { ...DEFAULT_APPEARANCE, ...(saved || {}) } });
    } catch (error) {
        console.error('[Site appearance] load failed:', error.name);
        return res.status(503).json({ success: false, settings: DEFAULT_APPEARANCE, message: 'تعذر تحميل إعدادات المظهر.' });
    }
};

exports.save = async (req, res) => {
    const { settings, error } = validateAppearance(req.body);
    if (error) return res.status(400).json({ success: false, message: error });

    try {
        const saved = await SiteAppearance.findOneAndUpdate(
            { _id: 'global' },
            { $set: settings },
            { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
        ).select('-_id -key -__v').lean();
        return res.json({ success: true, settings: { ...DEFAULT_APPEARANCE, ...(saved || {}) } });
    } catch (saveError) {
        console.error('[Site appearance] save failed:', saveError.name);
        return res.status(500).json({ success: false, message: 'تعذر حفظ إعدادات المظهر.' });
    }
};

exports.reset = async (_req, res) => {
    try {
        await SiteAppearance.deleteOne({ _id: 'global' });
        return res.json({ success: true, settings: DEFAULT_APPEARANCE });
    } catch (error) {
        console.error('[Site appearance] reset failed:', error.name);
        return res.status(500).json({ success: false, message: 'تعذر استعادة المظهر الافتراضي.' });
    }
};
