const express = require('express');
const rateLimit = require('express-rate-limit');
const supportController = require('../controllers/support.controller');
const { authenticate, allowRoles } = require('../../../middleware/auth');

const router = express.Router();
const student = [authenticate, allowRoles('student')];
const admin = [authenticate, allowRoles('admin')];
const replyLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 60,
    standardHeaders: true,
    legacyHeaders: false,
    message: { success: false, message: 'أرسلت رسائل كثيرة، انتظر قليلاً ثم حاول مرة أخرى.' }
});

router.use((_req, res, next) => {
    res.set('Cache-Control', 'no-store');
    next();
});

router.get('/mine', ...student, supportController.listMine);
router.post('/mine', ...student, replyLimiter, supportController.createMine);
router.get('/mine/:id', ...student, supportController.getMine);
router.post('/mine/:id/messages', ...student, replyLimiter, supportController.replyMine);
router.get('/admin', ...admin, supportController.listAdmin);
router.get('/admin/:id', ...admin, supportController.getAdmin);
router.post('/admin/:id/messages', ...admin, replyLimiter, supportController.replyAdmin);
router.patch('/admin/:id/status', ...admin, supportController.updateStatus);

module.exports = router;
