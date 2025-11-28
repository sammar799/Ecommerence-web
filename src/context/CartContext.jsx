import { createContext, useContext, useState, useEffect } from 'react';
import { cartAPI } from '../services/api';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState({ items: [], savedForLater: [] });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load cart from localStorage if not logged in, or from API if logged in
  useEffect(() => {
    if (user) {
      loadCart();
    } else {
      loadCartFromLocalStorage();
    }
  }, [user]);

  const loadCart = async () => {
    try {
      setLoading(true);
      const cartData = await cartAPI.get();
      // Handle new response format
      const cart = cartData.cart || cartData;
      setCart(cart);
      setError(null);
    } catch (err) {
      console.error('Error loading cart:', err);
      setError(err.message);
      // Fallback to localStorage if API fails
      loadCartFromLocalStorage();
    } finally {
      setLoading(false);
    }
  };

  const loadCartFromLocalStorage = () => {
    try {
      const savedCart = localStorage.getItem('cart');
      if (savedCart) {
        setCart(JSON.parse(savedCart));
      }
    } catch (err) {
      console.error('Error loading cart from localStorage:', err);
    }
  };

  const saveCartToLocalStorage = (cartData) => {
    try {
      localStorage.setItem('cart', JSON.stringify(cartData));
    } catch (err) {
      console.error('Error saving cart to localStorage:', err);
    }
  };

  const addToCart = async (product, quantity = 1, options = {}) => {
    try {
      setLoading(true);
      setError(null);

      if (user) {
        // Use API if logged in
        const updatedCart = await cartAPI.addItem({
          productId: product._id || product.id,
          quantity,
          ...options
        });
        setCart(updatedCart);
      } else {
        // Use localStorage if not logged in
        const newItem = {
          product,
          quantity,
          ...options,
          id: Date.now()
        };
        const updatedCart = {
          ...cart,
          items: [...cart.items, newItem]
        };
        setCart(updatedCart);
        saveCartToLocalStorage(updatedCart);
      }
    } catch (err) {
      console.error('Error adding to cart:', err);
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const removeFromCart = async (itemId) => {
    try {
      setLoading(true);
      setError(null);

      if (user) {
        const updatedCart = await cartAPI.removeItem(itemId);
        setCart(updatedCart);
      } else {
        const updatedCart = {
          ...cart,
          items: cart.items.filter(item => item.id !== itemId)
        };
        setCart(updatedCart);
        saveCartToLocalStorage(updatedCart);
      }
    } catch (err) {
      console.error('Error removing from cart:', err);
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (itemId, quantity) => {
    try {
      setLoading(true);
      setError(null);

      if (user) {
        const updatedCart = await cartAPI.updateItem(itemId, { quantity });
        setCart(updatedCart);
      } else {
        const updatedCart = {
          ...cart,
          items: cart.items.map(item =>
            item.id === itemId ? { ...item, quantity } : item
          )
        };
        setCart(updatedCart);
        saveCartToLocalStorage(updatedCart);
      }
    } catch (err) {
      console.error('Error updating quantity:', err);
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const saveForLater = async (itemId) => {
    try {
      setLoading(true);
      setError(null);

      if (user) {
        const updatedCart = await cartAPI.saveForLater(itemId);
        setCart(updatedCart);
      } else {
        const item = cart.items.find(item => item.id === itemId);
        if (item) {
          const updatedCart = {
            items: cart.items.filter(item => item.id !== itemId),
            savedForLater: [...cart.savedForLater, item]
          };
          setCart(updatedCart);
          saveCartToLocalStorage(updatedCart);
        }
      }
    } catch (err) {
      console.error('Error saving for later:', err);
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const moveToCart = async (itemId) => {
    try {
      setLoading(true);
      setError(null);

      if (user) {
        const updatedCart = await cartAPI.moveToCart(itemId);
        setCart(updatedCart);
      } else {
        const item = cart.savedForLater.find(item => item.id === itemId);
        if (item) {
          const updatedCart = {
            items: [...cart.items, item],
            savedForLater: cart.savedForLater.filter(item => item.id !== itemId)
          };
          setCart(updatedCart);
          saveCartToLocalStorage(updatedCart);
        }
      }
    } catch (err) {
      console.error('Error moving to cart:', err);
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getCartTotal = () => {
    return cart.items.reduce((total, item) => {
      const price = item.product?.price || item.product?.price || 0;
      const quantity = item.quantity || 1;
      return total + (price * quantity);
    }, 0);
  };

  const getCartItemCount = () => {
    return cart.items.reduce((count, item) => count + (item.quantity || 1), 0);
  };

  const clearCart = () => {
    setCart({ items: [], savedForLater: [] });
    localStorage.removeItem('cart');
  };

  const value = {
    cart,
    loading,
    error,
    addToCart,
    removeFromCart,
    updateQuantity,
    saveForLater,
    moveToCart,
    getCartTotal,
    getCartItemCount,
    clearCart,
    loadCart
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

