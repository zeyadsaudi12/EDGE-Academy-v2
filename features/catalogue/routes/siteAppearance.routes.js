const express = require('express');
const controller = require('../controllers/siteAppearance.controller');
const { authenticate, allowRoles } = require('../../../middleware/auth');
const { cachePublic, invalidateOnMutate } = require('../../../utils/publicCache');
const multer = require('multer');

const router = express.Router();
const fontUpload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024, files: 1 },
    fileFilter(_req, file, callback) {
        const extension = String(file.originalname || '').split('.').pop().toLowerCase();
        const allowed = ['woff2', 'woff', 'ttf', 'otf'].includes(extension);
        callback(allowed ? null : new Error('ارفع ملف خط بصيغة WOFF2 أو WOFF أو TTF أو OTF.'), allowed);
    }
});
function parseFontUpload(req, res, next) {
    fontUpload.single('font')(req, res, error => {
        if (!error) return next();
        const tooLarge = error.code === 'LIMIT_FILE_SIZE';
        return res.status(tooLarge ? 413 : 400).json({
            success: false,
            message: tooLarge ? 'حجم الخط يجب ألا يتجاوز 5 ميجابايت.' : error.message
        });
    });
}

router.use(invalidateOnMutate('site-appearance'));
router.get('/', cachePublic('site-appearance', 60 * 1000, { browserMaxAge: 0 }), controller.get);
router.get('/font', controller.serveFont);
router.put('/', authenticate, allowRoles('admin'), controller.save);
router.post('/font', authenticate, allowRoles('admin'), parseFontUpload, controller.uploadFont);
router.post('/reset', authenticate, allowRoles('admin'), controller.reset);

module.exports = router;
