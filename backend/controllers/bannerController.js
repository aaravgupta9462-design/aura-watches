const Banner = require('../models/Banner');

// @desc    Get active banners for homepage
// @route   GET /api/banners
// @access  Public
const getBanners = async (req, res) => {
  try {
    const banners = await Banner.find({ is_active: true });
    res.json(banners);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error fetching banners' });
  }
};

// @desc    Get all banners (including inactive)
// @route   GET /api/banners/all
// @access  Private/Admin
const getAllBanners = async (req, res) => {
  try {
    const banners = await Banner.find({});
    res.json(banners);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error fetching all banners' });
  }
};

// @desc    Create a promotional banner
// @route   POST /api/banners
// @access  Private/Admin
const createBanner = async (req, res) => {
  try {
    const { title, link_target, is_active } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: 'Please upload a banner image' });
    }

    const image_url = `/uploads/${req.file.filename}`;

    const banner = new Banner({
      title,
      image_url,
      link_target: link_target || '/',
      is_active: is_active === 'false' ? false : true
    });

    const createdBanner = await banner.save();
    res.status(201).json(createdBanner);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error creating banner' });
  }
};

// @desc    Update a banner
// @route   PUT /api/banners/:id
// @access  Private/Admin
const updateBanner = async (req, res) => {
  try {
    const { title, link_target, is_active } = req.body;
    const banner = await Banner.findById(req.params.id);

    if (banner) {
      banner.title = title !== undefined ? title : banner.title;
      banner.link_target = link_target !== undefined ? link_target : banner.link_target;
      banner.is_active = is_active !== undefined ? (is_active === 'true' || is_active === true) : banner.is_active;

      if (req.file) {
        banner.image_url = `/uploads/${req.file.filename}`;
      }

      const updatedBanner = await banner.save();
      res.json(updatedBanner);
    } else {
      res.status(404).json({ message: 'Banner not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error updating banner' });
  }
};

// @desc    Delete a banner
// @route   DELETE /api/banners/:id
// @access  Private/Admin
const deleteBanner = async (req, res) => {
  try {
    const banner = await Banner.findById(req.params.id);

    if (banner) {
      await Banner.deleteOne({ _id: banner._id });
      res.json({ message: 'Banner removed successfully' });
    } else {
      res.status(404).json({ message: 'Banner not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error deleting banner' });
  }
};

module.exports = {
  getBanners,
  getAllBanners,
  createBanner,
  updateBanner,
  deleteBanner
};
