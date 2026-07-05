const express = require('express');
const router = express.Router();
const {
  getBanners,
  getAllBanners,
  createBanner,
  updateBanner,
  deleteBanner
} = require('../controllers/bannerController');
const { protect, admin } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.route('/')
  .get(getBanners)
  .post(protect, admin, upload.single('image'), createBanner);

router.route('/all')
  .get(protect, admin, getAllBanners);

router.route('/:id')
  .put(protect, admin, upload.single('image'), updateBanner)
  .delete(protect, admin, deleteBanner);

module.exports = router;
