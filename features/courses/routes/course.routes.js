const express = require('express');
const router = express.Router();
const courseController = require('../controllers/course.controller');
const upload = require('../../../middleware/upload');
const { authenticate, optionalAuthenticate, allowRoles } = require('../../../middleware/auth');
const { cachePublic, invalidateOnMutate } = require('../../../utils/publicCache');

router.use(invalidateOnMutate('courses'));
router.get('/', optionalAuthenticate, cachePublic('courses', 60 * 1000, { onlyAnonymous: true, browserMaxAge: 0 }), courseController.getCourses);
router.get('/:id', optionalAuthenticate, courseController.getCourseById);
router.get('/:id/videos', optionalAuthenticate, courseController.getCourseVideosForStudent);
router.get('/:id/students', authenticate, allowRoles('admin', 'teacher'), courseController.getCourseStudents);
router.post('/:id/buy', authenticate, courseController.subscribeToCourse);
router.post('/', authenticate, allowRoles('admin'), upload.single('image'), courseController.createCourse);
router.put('/:id', authenticate, allowRoles('admin'), upload.single('image'), courseController.updateCourse);
router.post('/:id', authenticate, allowRoles('admin'), upload.single('image'), courseController.updateCourse);
router.delete('/:id', authenticate, allowRoles('admin'), courseController.deleteCourse);

module.exports = router;
