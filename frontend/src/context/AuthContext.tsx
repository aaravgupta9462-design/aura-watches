'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import api from '../utils/api';
import { useToast } from './ToastContext';

interface User {
  _id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  order_history?: any[];
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<User | null>;
  register: (name: string, email: string, password: string) => Promise<User | null>;
  logout: () => void;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { error: toastError, success: toastSuccess } = useToast();

  useEffect(() => {
    const initializeAuth = async () => {
      if (typeof window !== 'undefined') {
        const storedToken = localStorage.getItem('token');
        const storedUser  = localStorage.getItem('user');

        if (storedToken && storedUser) {
          // Load user from cache immediately (no flicker)
          setToken(storedToken);
          setUser(JSON.parse(storedUser));

          // Silently verify token in background – don't throw 401 noise on public pages
          try {
            const { data } = await api.get('/auth/profile');
            setUser(data);
            localStorage.setItem('user', JSON.stringify(data));
          } catch (err: any) {
            const status = err?.response?.status;
            if (status === 401 || status === 403) {
              // Token expired or invalid – silently clear session
              localStorage.removeItem('token');
              localStorage.removeItem('user');
              setToken(null);
              setUser(null);
            }
            // Any other error (network/500) – keep existing cached user, don't log noise
          }
        }
      }
      setLoading(false);
    };

    initializeAuth();
  }, []);


  const login = async (email: string, password: string): Promise<User | null> => {
    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', { email, password });
      
      setToken(data.token);
      const userData: User = {
        _id: data._id,
        name: data.name,
        email: data.email,
        role: data.role,
      };
      setUser(userData);

      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(userData));

      toastSuccess('Successfully logged in!');
      
      if (userData.role === 'admin') {
        router.push('/admin');
      } else {
        router.push('/');
      }
      return userData;
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Login failed. Please check your credentials.';
      toastError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const register = async (name: string, email: string, password: string): Promise<User | null> => {
    setLoading(true);
    try {
      const { data } = await api.post('/auth/register', { name, email, password });
      
      setToken(data.token);
      const userData: User = {
        _id: data._id,
        name: data.name,
        email: data.email,
        role: data.role,
      };
      setUser(userData);

      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(userData));

      toastSuccess('Account created successfully!');
      router.push('/');
      return userData;
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Registration failed. Please try again.';
      toastError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
    toastSuccess('Logged out successfully');
    router.push('/login');
  };

  const refreshProfile = async () => {
    try {
      const { data } = await api.get('/auth/profile');
      setUser(data);
      localStorage.setItem('user', JSON.stringify(data));
    } catch (err) {
      console.error('Failed to refresh profile', err);
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, refreshProfile }}>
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
