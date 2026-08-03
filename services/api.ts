// services/api.ts - Versión CORREGIDA
import axios from 'axios';
import Constants from 'expo-constants';

// Obtener la IP del backend (cambiar por la IP de tu computadora)
const IP = '192.168.1.100'; // Cambia esto por tu IP local
const PORT = '8000';

// Crear instancia de axios
const api = axios.create({
  baseURL: `http://${IP}:${PORT}`,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ============ USUARIOS ============
export const getUsers = async () => {
  const response = await api.get('/api/users');
  return response.data;
};

export const createUser = async (data: FormData) => {
  const response = await api.post('/api/users', data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const loginUser = async (correo: string) => {
  const response = await api.post('/api/login', { correo });
  return response.data;
};

// ============ CATEGORIAS ============
export const getCategories = async () => {
  const response = await api.get('/api/categories');
  return response.data;
};

export const createCategory = async (data: { nombre: string }) => {
  const response = await api.post('/api/categories', data);
  return response.data;
};

export const updateCategory = async (id: number, data: { nombre: string }) => {
  const response = await api.put(`/api/categories/${id}`, data);
  return response.data;
};

export const deleteCategory = async (id: number) => {
  const response = await api.delete(`/api/categories/${id}`);
  return response.data;
};

// ============ PRODUCTOS ============
export const getProducts = async (params = {}) => {
  const response = await api.get('/api/products', { params });
  return response.data;
};

export const getProductsByCategory = async (categoryId: number) => {
  const response = await api.get(`/api/products/category/${categoryId}`);
  return response.data;
};

export const createProduct = async (data: FormData) => {
  const response = await api.post('/api/products', data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const updateProduct = async (id: number, data: FormData) => {
  const response = await api.put(`/api/products/${id}`, data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const deleteProduct = async (id: number, fisico = false) => {
  const response = await api.delete(`/api/products/${id}?fisico=${fisico}`);
  return response.data;
};

// ============ ORDENES ============
export const getOrders = async () => {
  const response = await api.get('/api/orders');
  return response.data;
};

export const getOrder = async (id: number) => {
  const response = await api.get(`/api/orders/${id}`);
  return response.data;
};

export const getUserOrders = async (userId: number) => {
  const response = await api.get(`/api/users/${userId}/orders`);
  return response.data;
};

export const createOrder = async (data: any) => {
  const response = await api.post('/api/orders', data);
  return response.data;
};

export const updateOrderStatus = async (id: number, estado: string) => {
  const response = await api.put(`/api/orders/${id}?estado=${estado}`);
  return response.data;
};

// Interceptor para manejar errores
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default api;