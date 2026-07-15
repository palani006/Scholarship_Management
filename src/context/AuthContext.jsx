import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

const parseJwt = (token) => {
  try {
    return JSON.parse(atob(token.split('.')[1]));
  } catch (e) {
    return null;
  }
};

const isTokenExpired = (token) => {
  const payload = parseJwt(token);
  if (!payload || !payload.exp) return true;
  return payload.exp * 1000 < Date.now();
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchUser = async () => {
    try {
      const response = await api.get('/auth/me');
      setUser(response.data);
    } catch (error) {
      logout();
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    setUser(null);
    setLoading(false);
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      if (isTokenExpired(token)) {
        logout();
      } else {
        fetchUser();
        
        // Auto logout timing setup
        const payload = parseJwt(token);
        const timeLeft = payload.exp * 1000 - Date.now();
        const logoutTimer = setTimeout(() => {
          logout();
          window.location.href = '/login?expired=true';
        }, timeLeft);
        
        return () => clearTimeout(logoutTimer);
      }
    } else {
      setLoading(false);
    }
  }, []);


  const login = async (email, password) => {
    setLoading(true);
    try {
      const response = await api.post('/auth/login', { email, password });
      const { access_token, role } = response.data;
      localStorage.setItem('token', access_token);
      localStorage.setItem('role', role);
      await fetchUser();
      return { success: true, role };
    } catch (error) {
      setLoading(false);
      const detail = error.response?.data?.detail || 'Login failed';
      throw new Error(detail);
    }
  };

  const register = async (email, password, role = 'student') => {
    setLoading(true);
    try {
      await api.post('/auth/register', { email, password, role });
      setLoading(false);
      return { success: true };
    } catch (error) {
      setLoading(false);
      const detail = error.response?.data?.detail || 'Registration failed';
      throw new Error(detail);
    }
  };



  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, fetchUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
