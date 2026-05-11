const express = require('express');

const authMiddleware = require('../middleware/auth.middleware');
const upload = require('../config/upload');
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/product.controller.js');

const router = express.Router();

router.route('/').get(getProducts);
router.route('/').post(authMiddleware, upload.single('image'), createProduct);
router.route('/:id').get(getProductById);
router.route('/:id').put(authMiddleware, upload.single('image'), updateProduct);
router.route('/:id').delete(authMiddleware, deleteProduct);

module.exports = router;
