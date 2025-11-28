import Product from '../models/product.model.js';
import User from '../models/user.model.js';
import Cart from '../models/cart.model.js';

export const getDashboardStats = async () => {
  const totalProducts = await Product.countDocuments();
  const totalUsers = await User.countDocuments();
  const totalCarts = await Cart.countDocuments();
  
  const lowStockProducts = await Product.find({ stock: { $lt: 10 } }).countDocuments();
  
  const recentProducts = await Product.find()
    .sort({ createdAt: -1 })
    .limit(5)
    .select('name price stock createdAt');

  return {
    totalProducts,
    totalUsers,
    totalCarts,
    lowStockProducts,
    recentProducts
  };
};

export const getAllUsers = async (page = 1, limit = 10) => {
  const skip = (page - 1) * limit;
  
  const users = await User.find()
    .select('-password')
    .skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 });
  
  const total = await User.countDocuments();
  
  return {
    users,
    totalPages: Math.ceil(total / limit),
    currentPage: page,
    total
  };
};

export const updateUserRole = async (userId, role) => {
  if (!['user', 'admin'].includes(role)) {
    throw new Error('Invalid role');
  }
  
  const user = await User.findByIdAndUpdate(
    userId,
    { role },
    { new: true }
  ).select('-password');
  
  if (!user) {
    throw new Error('User not found');
  }
  
  return user;
};

export default {
  getDashboardStats,
  getAllUsers,
  updateUserRole
};
