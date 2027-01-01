const Banner = require('../models/banner.model');
const { cloudinary } = require('../../../middleware/upload');

// استخراج public_id من Cloudinary URL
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

exports.getAllBanners = async (req, res, next) => {
    try {
        const banners = await Banner.find().sort({ order: 1, createdAt: 1 });
        res.json({ success: true, banners });
    } catch (err) {
        next(err);
    }
};

function parseGrades(rawGrades, fallbackGrade) {
    let list = [];
    if (Array.isArray(rawGrades)) {
        list = rawGrades;
    } else if (typeof rawGrades === 'string' && rawGrades.trim()) {
        const trimmed = rawGrades.trim();
        if (trimmed.startsWith('[')) {
            try {
                const parsed = JSON.parse(trimmed);
                if (Array.isArray(parsed)) list = parsed;
            } catch (_) {
                list = trimmed.split(',');
            }
        } else {
            list = trimmed.split(',');
        }
    } else if (typeof fallbackGrade === 'string' && fallbackGrade.trim()) {
        list = fallbackGrade.split('·').map(s => s.trim());
    }
    const clean = [...new Set(list.map(g => String(g || '').trim()).filter(Boolean))];
    return { grades: clean, grade: clean.join(' · ') };
}

exports.createBanner = async (req, res, next) => {
    try {
        const { title, subtitle, badge, teacherId, teacherName, teacherSubject, grade, grades, ctaText, link, order } = req.body;
        // req.file.path = Cloudinary URL بعد الرفع عبر multer-storage-cloudinary
        const imagePath = req.file ? req.file.path : req.body.imagePath;
        if (!imagePath) return res.status(400).json({ success: false, message: 'الصورة مطلوبة' });
        const normalizedGrades = parseGrades(grades, grade);
        
        const banner = new Banner({ 
            imagePath,   // Cloudinary URL مثل: https://res.cloudinary.com/...
            title: String(title || '').trim(),
            subtitle: String(subtitle || '').trim(),
            badge: String(badge || '').trim(),
            teacherId: String(teacherId || '').trim(),
            teacherName: String(teacherName || '').trim(),
            teacherSubject: String(teacherSubject || '').trim(),
            grade: normalizedGrades.grade,
            grades: normalizedGrades.grades,
            ctaText: String(ctaText || '').trim(),
            link: String(link || '').trim(), 
            order: parseInt(order, 10) || 0 
        });
        await banner.save();
        res.status(201).json({ success: true, banner });
    } catch (err) {
        next(err);
    }
};

exports.updateBanner = async (req, res, next) => {
    try {
        const banner = await Banner.findById(req.params.id);
        if (!banner) return res.status(404).json({ success: false, message: 'الإعلان غير موجود' });

        const { title, subtitle, badge, teacherId, teacherName, teacherSubject, grade, grades, ctaText, link, order } = req.body;
        if (title !== undefined) banner.title = String(title || '').trim();
        if (subtitle !== undefined) banner.subtitle = String(subtitle || '').trim();
        if (badge !== undefined) banner.badge = String(badge || '').trim();
        if (teacherId !== undefined) banner.teacherId = String(teacherId || '').trim();
        if (teacherName !== undefined) banner.teacherName = String(teacherName || '').trim();
        if (teacherSubject !== undefined) banner.teacherSubject = String(teacherSubject || '').trim();
        if (grades !== undefined || grade !== undefined) {
            const normalizedGrades = parseGrades(grades, grade);
            banner.grades = normalizedGrades.grades;
            banner.grade = normalizedGrades.grade;
        }
        if (ctaText !== undefined) banner.ctaText = String(ctaText || '').trim();
        if (link !== undefined) banner.link = String(link || '').trim();
        if (order !== undefined) banner.order = parseInt(order, 10) || 0;

        if (req.file && req.file.path) {
            const oldPublicId = extractCloudinaryPublicId(banner.imagePath);
            banner.imagePath = req.file.path;
            if (oldPublicId) {
                cloudinary.uploader.destroy(oldPublicId).catch(e => console.error('خطأ في حذف صورة البانر القديمة من Cloudinary:', e));
            }
        }

        await banner.save();
        res.json({ success: true, banner });
    } catch (err) {
        next(err);
    }
};

exports.deleteBanner = async (req, res, next) => {
    try {
        const banner = await Banner.findByIdAndDelete(req.params.id);
        if (!banner) return res.status(404).json({ success: false, message: 'الإعلان غير موجود' });
        
        // حذف الصورة من Cloudinary
        const publicId = extractCloudinaryPublicId(banner.imagePath);
        if (publicId) {
            cloudinary.uploader.destroy(publicId).catch(e => console.error('خطأ في حذف صورة البانر من Cloudinary:', e));
        }

        res.json({ success: true });
    } catch (err) {
        next(err);
    }
};
