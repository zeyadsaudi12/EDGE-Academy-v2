const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const playStudyController = require('../controllers/playStudy.controller');
const { authenticate, allowRoles } = require('../middleware/auth');

const quizPdfUpload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 10 * 1024 * 1024, files: 2 },
    fileFilter: (_req, file, callback) => {
        const isPdf = path.extname(file.originalname || '').toLowerCase() === '.pdf' &&
            ['application/pdf', 'application/octet-stream'].includes(file.mimetype);
        callback(isPdf ? null : new Error('ارفع ملف PDF فقط'), isPdf);
    }
}).fields([
    { name: 'questionsPdf', maxCount: 1 },
    { name: 'answersPdf', maxCount: 1 }
]);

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
router.post('/admin/adjust-content-points', authenticate, allowRoles('admin'), playStudyController.adminAdjustContentPoints);
router.post('/admin/reset-energy', authenticate, allowRoles('admin'), playStudyController.adminResetEnergy);
router.get('/admin/videos/:videoId/questions', authenticate, allowRoles('admin'), playStudyController.getLectureQuizStatus);
router.post('/admin/videos/:videoId/questions', authenticate, allowRoles('admin'), quizPdfUpload, playStudyController.uploadLectureQuiz);
router.delete('/admin/videos/:videoId/questions', authenticate, allowRoles('admin'), playStudyController.deleteLectureQuiz);

module.exports = router;
