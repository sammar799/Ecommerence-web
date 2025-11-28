import express from 'express';
import * as cartController from '../controllers/cart.controller.js';
import { auth } from '../middlewares/auth.middleware.js';

const router = express.Router();

// All cart routes require authentication
router.get('/', auth, cartController.getCart);
router.post('/', auth, cartController.addItem);
router.put('/:itemId', auth, cartController.updateItem);
router.delete('/:itemId', auth, cartController.removeItem);
router.post('/save/:itemId', auth, cartController.saveForLater);
router.post('/move/:itemId', auth, cartController.moveToCart);

export default router;
