import axios from 'axios';

const BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Dodaj JWT u zaglavlje ako postoji
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auth
export const register = (email, password) =>
  api.post('/auth/register', { email, password });

export const login = (email, password) =>
  api.post('/auth/login', { email, password });

// Proizvodi (javno)
export const getProducts = () => api.get('/products');

// Korpa (zaštićeno)
export const getCart = () => api.get('/cart');
export const addToCart = (productId, quantity = 1) =>
  api.post('/cart/add', { productId, quantity });
export const removeFromCart = (productId) =>
  api.delete(`/cart/remove/${productId}`);

// Checkout (zaštićeno) – address i phone opciono u body
export const checkout = (data) => api.post('/checkout', data || {});

export default api;
