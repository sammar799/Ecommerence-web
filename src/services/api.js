const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Helper function to get auth token
const getAuthToken = () => {
  return localStorage.getItem('token');
};

// Helper function for API requests
const apiRequest = async (endpoint, options = {}) => {
  const token = getAuthToken();
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers
  });

  const data = await response.json();

  if (!response.ok) {
    // Handle new backend response format
    const errorMessage = data.message || data.error || 'An error occurred';
    throw new Error(errorMessage);
  }

  // Handle new backend response format (wrapped in { success, message, data })
  // If response has 'data' property, return it; otherwise return the whole response
  if (data.success !== undefined && data.data !== undefined) {
    return data.data;
  }

  // For backward compatibility, return the whole response if it doesn't follow new format
  return data;
};

// Product API
export const productAPI = {
  getAll: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiRequest(`/products?${queryString}`);
  },
  getById: (id) => apiRequest(`/products/${id}`),
  getByCategory: (category) => apiRequest(`/products/category/${category}`),
  search: (query) => apiRequest(`/products?search=${encodeURIComponent(query)}`),
  create: (product) => apiRequest('/products', {
    method: 'POST',
    body: JSON.stringify(product)
  }),
  update: (id, product) => apiRequest(`/products/${id}`, {
    method: 'PUT',
    body: JSON.stringify(product)
  }),
  delete: (id) => apiRequest(`/products/${id}`, {
    method: 'DELETE'
  })
};

// Auth API
export const authAPI = {
  register: (userData) => apiRequest('/auth/register', {
    method: 'POST',
    body: JSON.stringify(userData)
  }),
  login: (credentials) => apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials)
  }),
  getMe: () => apiRequest('/auth/me')
};

// Cart API
export const cartAPI = {
  get: () => apiRequest('/cart'),
  addItem: (item) => apiRequest('/cart', {
    method: 'POST',
    body: JSON.stringify(item)
  }),
  updateItem: (itemId, updates) => apiRequest(`/cart/${itemId}`, {
    method: 'PUT',
    body: JSON.stringify(updates)
  }),
  removeItem: (itemId) => apiRequest(`/cart/${itemId}`, {
    method: 'DELETE'
  }),
  saveForLater: (itemId) => apiRequest(`/cart/save/${itemId}`, {
    method: 'POST'
  }),
  moveToCart: (itemId) => apiRequest(`/cart/move/${itemId}`, {
    method: 'POST'
  })
};

export default {
  productAPI,
  authAPI,
  cartAPI
};

