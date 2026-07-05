const dotenv = require('dotenv');
const mongoose = require('mongoose');

dotenv.config();

try {
  console.log('Loading Mongoose Models...');
  const User = require('./models/User');
  const Product = require('./models/Product');
  const Banner = require('./models/Banner');

  console.log('Models loaded successfully:');
  console.log(' - User:', User.modelName);
  console.log(' - Product:', Product.modelName);
  console.log(' - Banner:', Banner.modelName);
  console.log('Verification Success!');
  process.exit(0);
} catch (error) {
  console.error('Error compiling models:', error);
  process.exit(1);
}
