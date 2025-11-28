import Product from '../models/product.model.js';

export const getAllProducts = async (filters = {}) => {
  const {
    category,
    brand,
    search,
    minPrice,
    maxPrice,
    rating,
    page = 1,
    limit = 10
  } = filters;

  const query = {};

  if (category) {
    query.category = { $regex: category, $options: 'i' };
  }

  if (brand) {
    query.brand = { $regex: brand, $options: 'i' };
  }

  if (search) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } }
    ];
  }

  if (minPrice || maxPrice) {
    query.price = {};
    if (minPrice) query.price.$gte = Number(minPrice);
    if (maxPrice) query.price.$lte = Number(maxPrice);
  }

  if (rating) {
    query.rating = { $gte: Number(rating) };
  }

  const skip = (Number(page) - 1) * Number(limit);

  const products = await Product.find(query)
    .skip(skip)
    .limit(Number(limit))
    .sort({ createdAt: -1 });

  const total = await Product.countDocuments(query);

  return {
    products,
    totalPages: Math.ceil(total / Number(limit)),
    currentPage: Number(page),
    total
  };
};

export const getProductById = async (id) => {
  const product = await Product.findById(id);
  if (!product) {
    throw new Error('Product not found');
  }
  return product;
};

export const getProductsByCategory = async (category) => {
  const products = await Product.find({
    category: { $regex: category, $options: 'i' }
  });
  return products;
};

export const createProduct = async (productData) => {
  const product = new Product(productData);
  await product.save();
  return product;
};

export const updateProduct = async (id, productData) => {
  const product = await Product.findByIdAndUpdate(
    id,
    productData,
    { new: true, runValidators: true }
  );
  if (!product) {
    throw new Error('Product not found');
  }
  return product;
};

export const deleteProduct = async (id) => {
  const product = await Product.findByIdAndDelete(id);
  if (!product) {
    throw new Error('Product not found');
  }
  return product;
};

export default {
  getAllProducts,
  getProductById,
  getProductsByCategory,
  createProduct,
  updateProduct,
  deleteProduct
};
