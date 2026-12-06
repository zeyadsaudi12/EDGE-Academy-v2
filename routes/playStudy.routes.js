const express = require('express');
const router = express.Router();
const playStudyController = require('../controllers/playStudy.controller');
const { authenticate, allowRoles } = require('../middleware/auth');

// Student Play & Study routes. Identity always comes from the signed session;
// the browser cannot choose another student's id.
router.get('/profile', authenticate, allowRoles('student'), playStudyController.getProfile);
router.post('/mark-watched', authenticate, allowRoles('student'), playStudyController.markVideoWatched);
router.post('/start', authenticate, allowRoles('student'), playStudyController.startQuiz);
router.post('/submit', authenticate, allowRoles('student'), playStudyController.submitQuiz);
router.post('/redeem', authenticate, allowRoles('student'), playStudyController.redeemPoints);
router.post('/find-edge-robot', authenticate, allowRoles('student'), playStudyController.findEdgeRobot);

// Admin Management routes
router.get('/admin/players', authenticate, allowRoles('admin'), playStudyController.adminGetAllPlayers);
router.post('/admin/toggle-ban', authenticate, allowRoles('admin'), playStudyController.adminToggleBan);
router.post('/admin/adjust-points', authenticate, allowRoles('admin'), playStudyController.adminAdjustPoints);
router.post('/admin/reset-energy', authenticate, allowRoles('admin'), playStudyController.adminResetEnergy);

module.exports = router;
