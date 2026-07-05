const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  brand: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  discount_price: { type: Number, min: 0 },
  stock_count: { type: Number, required: true, min: 0, default: 0 },
  sku: { type: String, unique: true, sparse: true, trim: true },
  category: { type: String, required: true },
  specifications: {
    movement: { type: String }, // e.g. Quartz, Automatic, Mechanical
    case_material: { type: String }, // e.g. Stainless Steel, Titanium
    strap_material: { type: String }, // e.g. Leather, Metal Link, Rubber
    water_resistance: { type: String }, // e.g. 50m, 100m, 200m
    gender: { type: String, enum: ['Men', 'Women', 'Unisex'], default: 'Unisex' },
    warranty_years: { type: Number }
  },
  image_urls: [{ type: String }]
}, { timestamps: true });

module.exports = mongoose.model('Product', ProductSchema);
