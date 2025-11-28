import * as adminService from '../services/admin.service.js';
import { successResponse, errorResponse } from '../utils/response.js';

export const getDashboardStats = async (req, res) => {
  try {
    const stats = await adminService.getDashboardStats();
    return successResponse(res, 200, 'Dashboard stats retrieved successfully', stats);
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const result = await adminService.getAllUsers(Number(page), Number(limit));
    return successResponse(res, 200, 'Users retrieved successfully', result);
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

export const updateUserRole = async (req, res) => {
  try {
    const { role } = req.body;
    const user = await adminService.updateUserRole(req.params.userId, role);
    return successResponse(res, 200, 'User role updated successfully', user);
  } catch (error) {
    if (error.message === 'User not found') {
      return errorResponse(res, 404, error.message);
    }
    return errorResponse(res, 400, error.message);
  }
};

export default {
  getDashboardStats,
  getAllUsers,
  updateUserRole
};
