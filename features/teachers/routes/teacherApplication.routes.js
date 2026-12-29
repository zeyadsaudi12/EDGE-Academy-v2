const express = require('express');
const router = express.Router();
const controller = require('../controllers/teacherApplication.controller');
const { authenticate, allowRoles } = require('../../../middleware/auth');
const upload = require('../../../middleware/upload');
const rateLimit = require('express-rate-limit');

const applicationSubmissionLimit = rateLimit({
    windowMs: 60 * 60 * 1000,
    limit: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: { success: false, message: 'تم إرسال عدد كبير من الطلبات من هذا الاتصال. حاول مرة أخرى بعد قليل.' }
});

router.post('/', applicationSubmissionLimit, upload.single('photo'), controller.createApplication);
router.get('/', authenticate, allowRoles('admin'), controller.listApplications);
router.put('/:id/approve', authenticate, allowRoles('admin'), controller.approveApplication);
router.put('/:id/reject', authenticate, allowRoles('admin'), controller.rejectApplication);
router.delete('/:id', authenticate, allowRoles('admin'), controller.deleteRejectedApplication);

module.exports = router;
