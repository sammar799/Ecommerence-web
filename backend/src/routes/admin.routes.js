import express from 'express';
import * as adminController from '../controllers/admin.controller.js';
import { auth } from '../middlewares/auth.middleware.js';
import { admin } from '../middlewares/admin.middleware.js';

const router = express.Router();

// All admin routes require authentication and admin role
router.get('/dashboard', auth, admin, adminController.getDashboardStats);
router.get('/users', auth, admin, adminController.getAllUsers);
router.put('/users/:userId/role', auth, admin, adminController.updateUserRole);

export default router;
