import * as cartService from '../services/cart.service.js';
import { successResponse, errorResponse } from '../utils/response.js';

export const getCart = async (req, res) => {
  try {
    const cart = await cartService.getUserCart(req.user.id);
    return successResponse(res, 200, 'Cart retrieved successfully', cart);
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

export const addItem = async (req, res) => {
  try {
    const cart = await cartService.addItemToCart(req.user.id, req.body);
    return successResponse(res, 200, 'Item added to cart successfully', cart);
  } catch (error) {
    return errorResponse(res, 400, error.message);
  }
};

export const updateItem = async (req, res) => {
  try {
    const cart = await cartService.updateCartItem(req.user.id, req.params.itemId, req.body);
    return successResponse(res, 200, 'Cart item updated successfully', cart);
  } catch (error) {
    if (error.message === 'Cart not found' || error.message === 'Item not found') {
      return errorResponse(res, 404, error.message);
    }
    return errorResponse(res, 400, error.message);
  }
};

export const removeItem = async (req, res) => {
  try {
    const cart = await cartService.removeCartItem(req.user.id, req.params.itemId);
    return successResponse(res, 200, 'Item removed from cart successfully', cart);
  } catch (error) {
    if (error.message === 'Cart not found') {
      return errorResponse(res, 404, error.message);
    }
    return errorResponse(res, 400, error.message);
  }
};

export const saveForLater = async (req, res) => {
  try {
    const cart = await cartService.saveItemForLater(req.user.id, req.params.itemId);
    return successResponse(res, 200, 'Item saved for later successfully', cart);
  } catch (error) {
    if (error.message === 'Cart not found' || error.message === 'Item not found') {
      return errorResponse(res, 404, error.message);
    }
    return errorResponse(res, 400, error.message);
  }
};

export const moveToCart = async (req, res) => {
  try {
    const cart = await cartService.moveItemToCart(req.user.id, req.params.itemId);
    return successResponse(res, 200, 'Item moved to cart successfully', cart);
  } catch (error) {
    if (error.message === 'Cart not found' || error.message === 'Item not found') {
      return errorResponse(res, 404, error.message);
    }
    return errorResponse(res, 400, error.message);
  }
};

export default {
  getCart,
  addItem,
  updateItem,
  removeItem,
  saveForLater,
  moveToCart
};
