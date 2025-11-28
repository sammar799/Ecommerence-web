import express from 'express';
import * as productController from '../controllers/product.controller.js';
import { auth } from '../middlewares/auth.middleware.js';
import { admin } from '../middlewares/admin.middleware.js';

const router = express.Router();

// Public routes
router.get('/', productController.getAllProducts);
router.get('/:id', productController.getProductById);
router.get('/category/:category', productController.getProductsByCategory);

// Admin only routes
router.post('/', auth, admin, productController.createProduct);
router.put('/:id', auth, admin, productController.updateProduct);
router.delete('/:id', auth, admin, productController.deleteProduct);

export default router;
