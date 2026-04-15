const express = require('express');
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getMyProducts,
} = require('../controllers/productController');
const { verifyFirebaseToken, isAdmin, isAdminOrOutlet } = require('../middleware/auth');

const router = express.Router();

// Public routes
router.get('/', getProducts);
router.get('/me/my-products', verifyFirebaseToken, getMyProducts);
router.get('/:id', getProductById);

// Admin & Outlet can create/update/delete products
router.post('/', verifyFirebaseToken, isAdminOrOutlet, createProduct);
router.put('/:id', verifyFirebaseToken, isAdminOrOutlet, updateProduct);
router.delete('/:id', verifyFirebaseToken, isAdminOrOutlet, deleteProduct);

module.exports = router;
