import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing session on app load
  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const token = localStorage.getItem('authToken');
      if (token) {
        // Verify token with server
        const response = await axios.get('http://localhost:5000/auth/verify', {
          headers: { Authorization: `Bearer ${token}` },
          timeout: 3000 // 3 second timeout
        });
        
        if (response.data.user) {
          setUser(response.data.user);
          setIsAuthenticated(true);
        } else {
          // Invalid token, clear it
          localStorage.removeItem('authToken');
        }
      }
    } catch (error) {
      // Silently fail if server is not running - don't block app loading
      console.warn('Auth check failed (server may not be running):', error.message);
      if (error.code !== 'ECONNABORTED' && error.code !== 'ERR_NETWORK') {
        localStorage.removeItem('authToken');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      const response = await axios.post('http://localhost:5000/auth/login', {
        email,
        password
      });

      const { user, token } = response.data;
      
      // Store token
      localStorage.setItem('authToken', token);
      
      // Update state
      setUser(user);
      setIsAuthenticated(true);
      
      return { success: true, user };
    } catch (error) {
      console.error('Login failed:', error);
      return { 
        success: false, 
        error: error.response?.data?.error || 'Login failed' 
      };
    }
  };

  const register = async (userData, registrationType = 'buyer') => {
    try {
      const response = await axios.post('http://localhost:5000/auth/register', {
        ...userData,
        role: registrationType // 'buyer' or 'seller'
      });

      const { user, token } = response.data;
      
      // Store token
      localStorage.setItem('authToken', token);
      
      // Update state
      setUser(user);
      setIsAuthenticated(true);
      
      return { success: true, user };
    } catch (error) {
      console.error('Registration failed:', error);
      return { 
        success: false, 
        error: error.response?.data?.error || 'Registration failed' 
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    setUser(null);
    setIsAuthenticated(false);
  };

  const updateUser = (updatedUser) => {
    setUser(updatedUser);
  };

  const value = {
    user,
    isAuthenticated,
    isLoading,
    login,
    register,
    logout,
    updateUser,
    checkAuthStatus
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};