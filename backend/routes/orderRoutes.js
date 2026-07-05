const express = require('express');
const router = express.Router();
const {
  getUserOrders,
  createOrder,
  getAllOrders,
  updateOrderStatus
} = require('../controllers/orderController');
const { protect, admin } = require('../middleware/auth');

// Customer creates an order
router.post('/', protect, createOrder);

// Customer fetches own orders
router.get('/me', protect, getUserOrders);

// Admin fetches all orders
router.get('/all', protect, admin, getAllOrders);

// Admin updates order status
router.put('/:id/status', protect, admin, updateOrderStatus);

module.exports = router;
