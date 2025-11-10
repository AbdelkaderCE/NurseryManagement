import React, { createContext, useState, useContext, useEffect } from 'react';
import authService from '../services/auth';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const token = localStorage.getItem('token');
      const userData = localStorage.getItem('user');
      
      console.log('🔍 Auth Check - Token:', token ? 'Exists' : 'Missing');
      console.log('🔍 Auth Check - User Data:', userData ? 'Exists' : 'Missing');
      
      if (token && userData) {
        setUser(JSON.parse(userData));
        console.log('✅ User restored from localStorage');
      }
    } catch (error) {
      console.error('❌ Auth check error:', error);
    } finally {
      setLoading(false);
      console.log('🔍 Auth loading complete');
    }
  };

  const login = async (email, password) => {
    if (process.env.NODE_ENV === 'development') {
      console.log('🚀 Login attempt with:', { email });
    }
    
    try {
      // Use real backend authentication
      const response = await authService.login(email, password);
      
      if (response.success && response.token) {
        const userData = response.user;
        
        // Store token and user data
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(userData));
        
        setUser(userData);
        
        console.log('✅ Login successful:', userData);
        
        return { 
          success: true, 
          user: userData,
          role: userData.role
        };
      } else {
        throw new Error('Invalid response from server');
      }
      
    } catch (error) {
      console.error('❌ Login error:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Login failed';
      return { 
        success: false, 
        error: errorMessage
      };
    }
  };

  const logout = () => {
    console.log('🚪 Logging out user');
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    console.log('✅ User logged out');
  };

  const value = {
    user,
    login,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;