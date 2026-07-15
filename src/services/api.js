import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to automatically attach JWT tokens
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle unauthorized access and format errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Automatic logout on 401 Unauthorized
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('role');
      
      const currentPath = window.location.pathname;
      if (currentPath !== '/login' && currentPath !== '/' && currentPath !== '/register') {
        window.location.href = '/login?expired=true';
      }
    }
    
    // Extract server detail errors or default to browser message
    const message = error.response?.data?.detail || error.message || 'Server communication error';
    const parsedError = new Error(message);
    parsedError.status = error.response?.status;
    parsedError.response = error.response;
    
    return Promise.reject(parsedError);
  }
);

export default api;

