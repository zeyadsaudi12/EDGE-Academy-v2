const express = require('express');
const router = express.Router();
const userController = require('../../../controllers/user.controller');
const { authenticate, allowRoles } = require('../../../middleware/auth');

const staffRoles = allowRoles('admin', 'teacher', 'assistant');

router.post('/scan', authenticate, staffRoles, userController.registerAttendance);
router.post('/sync-offline', authenticate, staffRoles, userController.syncOfflineAttendance);
router.get('/pending-sessions', authenticate, allowRoles('admin', 'teacher', 'assistant'), userController.pendingSessions);

module.exports = router;
