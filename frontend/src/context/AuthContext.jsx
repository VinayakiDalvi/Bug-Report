import { createContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import * as authService from '../services/authService.js';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('bugpilot_token');
    const userJson = localStorage.getItem('bugpilot_user');
    if (token && userJson) {
      try {
        setUser(JSON.parse(userJson));
      } catch (e) {
        console.error('Failed to parse stored user:', e);
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const response = await authService.login(email, password);
    const { user: userData, token } = response.data.data;
    localStorage.setItem('bugpilot_token', token);
    localStorage.setItem('bugpilot_user', JSON.stringify(userData));
    setUser(userData);
    navigate('/dashboard');
  };

  const logout = async () => {
    await authService.logout();
    localStorage.removeItem('bugpilot_token');
    localStorage.removeItem('bugpilot_user');
    setUser(null);
    navigate('/login');
  };

  const register = async (name, email, password, role) => {
    await authService.register(name, email, password, role);
    navigate('/login');
  };

  const isAuthenticated = !!user && !!localStorage.getItem('bugpilot_token');

  return (
    <AuthContext.Provider
      value={{ user, login, logout, register, isAuthenticated, loading }}
    >
      {children}
    </AuthContext.Provider>
  );
}