import Cart from '../models/cart.model.js';

export const getUserCart = async (userId) => {
  let cart = await Cart.findOne({ user: userId })
    .populate('items.product savedForLater.product');
  
  if (!cart) {
    cart = await Cart.create({ user: userId, items: [], savedForLater: [] });
  }
  
  return cart;
};

export const addItemToCart = async (userId, itemData) => {
  const { productId, quantity, size, color, material } = itemData;

  let cart = await Cart.findOne({ user: userId });

  if (!cart) {
    cart = await Cart.create({ user: userId, items: [], savedForLater: [] });
  }

  const existingItem = cart.items.find(
    item => item.product.toString() === productId
  );

  if (existingItem) {
    existingItem.quantity += quantity || 1;
  } else {
    cart.items.push({
      product: productId,
      quantity: quantity || 1,
      size,
      color,
      material
    });
  }

  await cart.save();
  await cart.populate('items.product');

  return cart;
};

export const updateCartItem = async (userId, itemId, updates) => {
  const { quantity } = updates;
  const cart = await Cart.findOne({ user: userId });

  if (!cart) {
    throw new Error('Cart not found');
  }

  const item = cart.items.id(itemId);
  if (!item) {
    throw new Error('Item not found');
  }

  if (quantity) {
    item.quantity = quantity;
  }

  await cart.save();
  await cart.populate('items.product');

  return cart;
};

export const removeCartItem = async (userId, itemId) => {
  const cart = await Cart.findOne({ user: userId });

  if (!cart) {
    throw new Error('Cart not found');
  }

  cart.items = cart.items.filter(
    item => item._id.toString() !== itemId
  );

  await cart.save();
  await cart.populate('items.product');

  return cart;
};

export const saveItemForLater = async (userId, itemId) => {
  const cart = await Cart.findOne({ user: userId });

  if (!cart) {
    throw new Error('Cart not found');
  }

  const item = cart.items.id(itemId);
  if (!item) {
    throw new Error('Item not found');
  }

  cart.savedForLater.push(item.toObject());
  cart.items = cart.items.filter(
    item => item._id.toString() !== itemId
  );

  await cart.save();
  await cart.populate('items.product savedForLater.product');

  return cart;
};

export const moveItemToCart = async (userId, itemId) => {
  const cart = await Cart.findOne({ user: userId });

  if (!cart) {
    throw new Error('Cart not found');
  }

  const item = cart.savedForLater.id(itemId);
  if (!item) {
    throw new Error('Item not found');
  }

  cart.items.push(item.toObject());
  cart.savedForLater = cart.savedForLater.filter(
    item => item._id.toString() !== itemId
  );

  await cart.save();
  await cart.populate('items.product savedForLater.product');

  return cart;
};

export default {
  getUserCart,
  addItemToCart,
  updateCartItem,
  removeCartItem,
  saveItemForLater,
  moveItemToCart
};
