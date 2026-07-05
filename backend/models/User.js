const mongoose = require('mongoose');

const OrderHistorySchema = new mongoose.Schema({
  orderId: { type: String, required: true },
  purchaseDate: { type: Date, default: Date.now },
  totalAmount: { type: Number, required: true },
  status: { type: String, enum: ['Processing', 'Shipped', 'Delivered'], default: 'Processing' },
  items: [
    {
      productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
      quantity: { type: Number, required: true },
      priceAtPurchase: { type: Number, required: true }
    }
  ]
});

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password_hash: { type: String, required: true },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  order_history: [OrderHistorySchema]
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
