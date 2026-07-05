const Product = require('../models/Product');

// @desc    Get all products with search, filter & sort
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res) => {
  // If MongoDB is not connected, return an empty list (frontend will show no products)
  const mongoose = require('mongoose');
  if (mongoose.connection.readyState !== 1) {
    console.warn('MongoDB not connected – returning empty product list');
    return res.json([]);
  }
  try {
    const { 
      brand, 
      gender, 
      movement, 
      strap_material, 
      minPrice, 
      maxPrice, 
      search, 
      sort 
    } = req.query;

    const query = {};

    // Search filter
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { brand: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // Direct filters
    if (brand) {
      query.brand = brand;
    }
    if (gender) {
      query['specifications.gender'] = gender;
    }
    if (movement) {
      query['specifications.movement'] = movement;
    }
    if (strap_material) {
      query['specifications.strap_material'] = strap_material;
    }

    // Price range filter
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    // Build query execution
    let productsQuery = Product.find(query);

    // Sorting
    if (sort === 'priceAsc') {
      productsQuery = productsQuery.sort({ price: 1 });
    } else if (sort === 'priceDesc') {
      productsQuery = productsQuery.sort({ price: -1 });
    } else {
      productsQuery = productsQuery.sort({ createdAt: -1 }); // Default: Newest First
    }

    const products = await productsQuery;
    res.json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error fetching products' });
  }
};

// @desc    Get single product by ID
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    console.error(error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.status(500).json({ message: 'Server error fetching product' });
  }
};

// @desc    Create a new product
// @route   POST /api/products
// @access  Private/Admin
const createProduct = async (req, res) => {
  try {
    const {
      title,
      brand,
      description,
      price,
      discount_price,
      stock_count,
      sku,
      category,
      movement,
      case_material,
      strap_material,
      water_resistance,
      gender,
      warranty_years
    } = req.body;

    // Handle uploaded images from multer
    let image_urls = [];
    if (req.files && req.files.length > 0) {
      // Generate server URLs
      image_urls = req.files.map(file => `/uploads/${file.filename}`);
    }

    const specifications = {
      movement,
      case_material,
      strap_material,
      water_resistance,
      gender,
      warranty_years: warranty_years ? Number(warranty_years) : undefined
    };

    const product = new Product({
      title,
      brand,
      description,
      price: Number(price),
      discount_price: discount_price ? Number(discount_price) : undefined,
      stock_count: Number(stock_count),
      sku,
      category,
      specifications,
      image_urls
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error creating product' });
  }
};

// @desc    Update an existing product
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = async (req, res) => {
  try {
    const {
      title,
      brand,
      description,
      price,
      discount_price,
      stock_count,
      sku,
      category,
      movement,
      case_material,
      strap_material,
      water_resistance,
      gender,
      warranty_years,
      existing_image_urls // Keep track of images they want to keep
    } = req.body;

    const product = await Product.findById(req.params.id);

    if (product) {
      product.title = title || product.title;
      product.brand = brand || product.brand;
      product.description = description || product.description;
      product.price = price !== undefined ? Number(price) : product.price;
      product.discount_price = discount_price !== undefined ? Number(discount_price) : product.discount_price;
      product.stock_count = stock_count !== undefined ? Number(stock_count) : product.stock_count;
      product.sku = sku || product.sku;
      product.category = category || product.category;

      // Update specifications
      product.specifications = {
        movement: movement || product.specifications.movement,
        case_material: case_material || product.specifications.case_material,
        strap_material: strap_material || product.specifications.strap_material,
        water_resistance: water_resistance || product.specifications.water_resistance,
        gender: gender || product.specifications.gender,
        warranty_years: warranty_years !== undefined ? Number(warranty_years) : product.specifications.warranty_years
      };

      // Handle image updates
      let updatedImages = [];
      
      // If client sent existing images list, parse it
      if (existing_image_urls) {
        updatedImages = Array.isArray(existing_image_urls) 
          ? existing_image_urls 
          : JSON.parse(existing_image_urls);
      } else {
        updatedImages = product.image_urls;
      }

      // Add newly uploaded images
      if (req.files && req.files.length > 0) {
        const newImages = req.files.map(file => `/uploads/${file.filename}`);
        updatedImages = [...updatedImages, ...newImages];
      }

      product.image_urls = updatedImages;

      const updatedProduct = await product.save();
      res.json(updatedProduct);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error updating product' });
  }
};

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      await Product.deleteOne({ _id: product._id });
      res.json({ message: 'Product removed' });
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error deleting product' });
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};
