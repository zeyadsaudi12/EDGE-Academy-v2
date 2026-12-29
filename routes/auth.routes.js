const express = require('express');
const rateLimit = require('express-rate-limit');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const { authenticate, allowRoles } = require('../middleware/auth');

const resetRequestLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: { success: false, message: 'أرسلت طلبات كثيرة، انتظر 15 دقيقة ثم حاول مرة أخرى.' }
});

const resetVerifyLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 15,
    standardHeaders: true,
    legacyHeaders: false,
    message: { success: false, message: 'محاولات كثيرة، انتظر قليلاً ثم حاول مرة أخرى.' }
});

router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/logout', authController.logout);
router.post('/forgot-password', resetRequestLimiter, authController.requestPasswordReset);
router.post('/verify-reset-code', resetVerifyLimiter, authController.verifyPasswordResetCode);
router.post('/reset-password', resetVerifyLimiter, authController.resetPassword);
router.post('/users/ping', authenticate, authController.ping);
router.get('/users/online', authenticate, allowRoles('admin'), authController.online);

module.exports = router;
