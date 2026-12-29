const express = require('express');
const multer = require('multer');
const router = express.Router();
const walletController = require('../controllers/wallet.controller');
const { authenticate, allowRoles } = require('../../../middleware/auth');

const proofUpload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 3 * 1024 * 1024, files: 1 },
    fileFilter(_req, file, callback) {
        const supported = ['image/jpeg', 'image/png', 'image/webp'].includes(file.mimetype);
        callback(supported ? null : new Error('ارفع صورة JPG أو PNG أو WEBP فقط.'), supported);
    }
});

function receiveProof(req, res, next) {
    proofUpload.single('proof')(req, res, err => {
        if (!err) return next();
        const status = err.code === 'LIMIT_FILE_SIZE' ? 413 : 400;
        return res.status(status).json({ success: false, message: err.message || 'تعذر استقبال صورة الإثبات.' });
    });
}

router.get('/summary', authenticate, allowRoles('student'), walletController.summary);
router.get('/invoices', authenticate, allowRoles('student'), walletController.listInvoices);
router.get('/deposits', authenticate, allowRoles('student'), walletController.listMine);
router.post('/deposits', authenticate, allowRoles('student'), receiveProof, walletController.createDeposit);
router.get('/deposits/:id/proof', authenticate, walletController.getProof);
router.get('/admin/deposits', authenticate, allowRoles('admin'), walletController.listAdmin);
router.post('/admin/deposits/:id/review', authenticate, allowRoles('admin'), walletController.reviewDeposit);

module.exports = router;
