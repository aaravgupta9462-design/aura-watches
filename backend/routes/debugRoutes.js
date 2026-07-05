const express = require('express');
const router = express.Router();
const { saveCart } = require('../controllers/debugController');

// Save cart data for debugging
router.post('/cart', saveCart);

module.exports = router;
