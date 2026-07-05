import mongoose from 'mongoose';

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
    movement: { type: String },
    case_material: { type: String },
    strap_material: { type: String },
    water_resistance: { type: String },
    gender: { type: String, enum: ['Men', 'Women', 'Unisex'], default: 'Unisex' },
    warranty_years: { type: Number },
  },
  image_urls: [{ type: String }],
}, { timestamps: true });

const Product = mongoose.models.Product || mongoose.model('Product', ProductSchema);
export default Product;
