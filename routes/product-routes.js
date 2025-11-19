// routes/product-routes.js
const express = require('express');
const router = express.Router();
const productController = require('../controllers/product-controller');

// Routes spéciales (avant les routes avec :id)
router.get('/search', productController.searchProducts);
router.get('/categories', productController.getCategories);

// Routes CRUD
router.get('/', productController.getAllProducts);
router.get('/:id', productController.getProductById);
router.post('/', productController.createProduct);
router.put('/:id', productController.updateProduct);
router.delete('/:id', productController.deleteProduct);

// Route pour mettre à jour le stock
router.patch('/:id/stock', productController.updateStock);

module.exports = router;