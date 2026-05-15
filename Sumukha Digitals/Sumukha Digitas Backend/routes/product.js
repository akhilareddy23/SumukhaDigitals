const express = require('express');
const router = express.Router();
const { getProducts, getProductBySlug, createProduct, updateProduct, deleteProduct, getAdminProducts, deleteProductImage } = require('../controllers/productController');
const { protect, admin } = require('../middleware/auth');
const { upload } = require('../middleware/upload');

router.get('/', getProducts);
router.get('/admin/all', protect, admin, getAdminProducts);
router.get('/:slug', getProductBySlug);
router.post('/', protect, admin, upload.array('images', 10), createProduct);
router.put('/:id', protect, admin, upload.array('images', 10), updateProduct);
router.delete('/:id', protect, admin, deleteProduct);
router.delete('/:id/images/:publicId', protect, admin, deleteProductImage);

module.exports = router;
