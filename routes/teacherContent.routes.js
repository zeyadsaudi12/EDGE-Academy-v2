const express = require('express');
const router = express.Router();
const controller = require('../controllers/teacherContent.controller');
const { authenticate, allowRoles } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.use(authenticate, allowRoles('teacher'));
router.get('/', controller.getWorkspace);
router.post('/videos', upload.fields([
    { name: 'image', maxCount: 1 },
    { name: 'bookletFiles', maxCount: 10 },
    { name: 'homeworkFiles', maxCount: 5 }
]), controller.createVideo);

module.exports = router;
