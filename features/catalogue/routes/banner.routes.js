const express = require('express');
const router = express.Router();
const bannerController = require('../controllers/banner.controller');
const upload = require('../../../middleware/upload');
const { authenticate, allowRoles } = require('../../../middleware/auth');
const { cachePublic, invalidateOnMutate } = require('../../../utils/publicCache');

router.use(invalidateOnMutate('banners'));
router.get('/', cachePublic('banners', 60 * 1000, { browserMaxAge: 0 }), bannerController.getAllBanners);
router.post('/', authenticate, allowRoles('admin'), upload.single('image'), bannerController.createBanner);
router.put('/:id', authenticate, allowRoles('admin'), upload.single('image'), bannerController.updateBanner);
router.delete('/:id', authenticate, allowRoles('admin'), bannerController.deleteBanner);

module.exports = router;
