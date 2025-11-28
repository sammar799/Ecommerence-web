import * as authService from '../services/auth.service.js';
import { successResponse, errorResponse } from '../utils/response.js';

export const register = async (req, res) => {
  try {
    const result = await authService.registerUser(req.body);
    return successResponse(res, 201, 'User registered successfully', result);
  } catch (error) {
    return errorResponse(res, 400, error.message);
  }
};

export const login = async (req, res) => {
  try {
    const result = await authService.loginUser(req.body);
    return successResponse(res, 200, 'Login successful', result);
  } catch (error) {
    return errorResponse(res, 401, error.message);
  }
};

export const getMe = async (req, res) => {
  try {
    const user = await authService.getCurrentUser(req.user.id);
    return successResponse(res, 200, 'User retrieved successfully', { user });
  } catch (error) {
    return errorResponse(res, 404, error.message);
  }
};

export default {
  register,
  login,
  getMe
};
