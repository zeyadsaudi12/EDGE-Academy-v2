const express = require('express');
const controller = require('../controllers/siteAppearance.controller');
const { authenticate, allowRoles } = require('../middleware/auth');

const router = express.Router();
router.get('/', controller.get);
router.put('/', authenticate, allowRoles('admin'), controller.save);
router.post('/reset', authenticate, allowRoles('admin'), controller.reset);

module.exports = router;
