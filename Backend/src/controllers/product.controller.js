const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');

const Product = require('../models/Product.js');
const ApiError = require('../utils/ApiError.js');
const asyncHandler = require('../utils/asyncHandler.js');
const { validateProduct } = require('../validators/product.validator.js');

const removeImageFile = (imagePath) => {
  if (!imagePath || typeof imagePath !== 'string' || !imagePath.startsWith('/uploads/')) {
    return;
  }

  const fileName = imagePath.replace('/uploads/', '');
  const absolutePath = path.join(__dirname, '..', 'uploads', fileName);

  if (fs.existsSync(absolutePath)) {
    fs.unlinkSync(absolutePath);
  }
};

const normalizeId = (id) => {
  if (!mongoose.isValidObjectId(id)) {
    throw new ApiError(400, 'Invalid product id');
  }
};

const getProducts = asyncHandler(async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1 });

  res.json({
    success: true,
    message: 'Products fetched successfully',
    data: products,
  });
});

const getProductById = asyncHandler(async (req, res) => {
  normalizeId(req.params.id);

  const product = await Product.findById(req.params.id);

  if (!product) {
    throw new ApiError(404, 'Product not found');
  }

  res.json({
    success: true,
    message: 'Product fetched successfully',
    data: product,
  });
});

const createProduct = asyncHandler(async (req, res) => {
  const payload = validateProduct(req.body);
  const image = req.file ? `/uploads/${req.file.filename}` : null;

  const product = await Product.create({
    ...payload,
    image,
  });

  res.status(201).json({
    success: true,
    message: 'Product created successfully',
    data: product,
  });
});

const updateProduct = asyncHandler(async (req, res) => {
  normalizeId(req.params.id);

  const product = await Product.findById(req.params.id);

  if (!product) {
    throw new ApiError(404, 'Product not found');
  }

  const payload = validateProduct(req.body);
  const previousImage = product.image;

  product.name = payload.name;
  product.price = payload.price;
  product.category = payload.category;
  product.inStock = payload.inStock;

  if (req.file) {
    product.image = `/uploads/${req.file.filename}`;
  }

  await product.save();

  if (req.file && previousImage && previousImage !== product.image) {
    removeImageFile(previousImage);
  }

  res.json({
    success: true,
    message: 'Product updated successfully',
    data: product,
  });
});

const deleteProduct = asyncHandler(async (req, res) => {
  normalizeId(req.params.id);

  const product = await Product.findById(req.params.id);

  if (!product) {
    throw new ApiError(404, 'Product not found');
  }

  removeImageFile(product.image);
  await product.deleteOne();

  res.json({
    success: true,
    message: 'Product deleted successfully',
    data: null,
  });
});

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
