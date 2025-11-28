import * as productService from '../services/product.service.js';
import { successResponse, errorResponse } from '../utils/response.js';

export const getAllProducts = async (req, res) => {
  try {
    const result = await productService.getAllProducts(req.query);
    return successResponse(res, 200, 'Products retrieved successfully', result);
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

export const getProductById = async (req, res) => {
  try {
    const product = await productService.getProductById(req.params.id);
    return successResponse(res, 200, 'Product retrieved successfully', product);
  } catch (error) {
    if (error.message === 'Product not found') {
      return errorResponse(res, 404, error.message);
    }
    return errorResponse(res, 500, error.message);
  }
};

export const getProductsByCategory = async (req, res) => {
  try {
    const products = await productService.getProductsByCategory(req.params.category);
    return successResponse(res, 200, 'Products retrieved successfully', products);
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

export const createProduct = async (req, res) => {
  try {
    const product = await productService.createProduct(req.body);
    return successResponse(res, 201, 'Product created successfully', product);
  } catch (error) {
    return errorResponse(res, 400, error.message);
  }
};

export const updateProduct = async (req, res) => {
  try {
    const product = await productService.updateProduct(req.params.id, req.body);
    return successResponse(res, 200, 'Product updated successfully', product);
  } catch (error) {
    if (error.message === 'Product not found') {
      return errorResponse(res, 404, error.message);
    }
    return errorResponse(res, 400, error.message);
  }
};

export const deleteProduct = async (req, res) => {
  try {
    await productService.deleteProduct(req.params.id);
    return successResponse(res, 200, 'Product deleted successfully');
  } catch (error) {
    if (error.message === 'Product not found') {
      return errorResponse(res, 404, error.message);
    }
    return errorResponse(res, 500, error.message);
  }
};

export default {
  getAllProducts,
  getProductById,
  getProductsByCategory,
  createProduct,
  updateProduct,
  deleteProduct
};
