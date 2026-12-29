const express = require('express');
const { authenticate, allowRoles } = require('../../../middleware/auth');
const controller = require('../controllers/chatKnowledge.controller');

const router = express.Router();
router.use(authenticate, allowRoles('admin'));
router.get('/', controller.list);
router.post('/', controller.create);
router.put('/:id', controller.update);
router.delete('/:id', controller.remove);

module.exports = router;
