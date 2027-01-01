const express = require('express');
const router = express.Router();
const teacherController = require('../controllers/teacher.controller');
const upload = require('../../../middleware/upload');
const { authenticate, optionalAuthenticate, allowRoles } = require('../../../middleware/auth');
const { cachePublic, invalidateOnMutate } = require('../../../utils/publicCache');

router.use(invalidateOnMutate('teachers'));
router.get('/follower-counts', cachePublic('teachers', 60 * 1000, { browserMaxAge: 0 }), teacherController.getFollowerCounts);
router.get('/dashboard/:id', authenticate, (req, _res, next) => { req.query.userId = String(req.user._id); next(); }, teacherController.getTeacherDashboard);
router.get('/:id/student-record/:studentId', authenticate, teacherController.getTeacherStudentRecord);
router.get('/:id/students-directory', authenticate, allowRoles('admin', 'coordinator'), teacherController.getCoordinatorStudents);
router.get('/', optionalAuthenticate, cachePublic('teachers', 60 * 1000, { onlyAnonymous: true, browserMaxAge: 0 }), teacherController.getAllTeachers);
router.put('/:id/toggle-visibility', authenticate, allowRoles('admin'), teacherController.toggleTeacherVisibility);
router.get('/:id', optionalAuthenticate, teacherController.getTeacherById);
router.post('/', authenticate, allowRoles('admin'), upload.single('image'), teacherController.createTeacher);
router.put('/:id', authenticate, allowRoles('admin'), upload.single('image'), teacherController.updateTeacher);
router.post('/:id/update', authenticate, allowRoles('admin'), upload.single('image'), teacherController.updateTeacher);
router.post('/:id', authenticate, allowRoles('admin'), upload.single('image'), teacherController.updateTeacher);
router.delete('/:id', authenticate, allowRoles('admin'), teacherController.deleteTeacher);

module.exports = router;
