import api from './api.js';

export const login = (email, password) =>
  api.post('/auth/login', { email, password });

export const register = (name, email, password, role) =>
  api.post('/auth/register', { name, email, password, role });

export const logout = () =>
  api.get('/auth/logout');

export default {
  login,
  register,
  logout,
};