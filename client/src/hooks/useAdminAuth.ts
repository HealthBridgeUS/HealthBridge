import { useState, useEffect } from 'react';

// Simple admin authentication hook
export function useAdminAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    // Check if admin is already authenticated via localStorage
    const adminAuth = localStorage.getItem('admin_auth');
    if (adminAuth === 'true') {
      setIsAuthenticated(true);
    }
    setIsLoading(false);
  }, []);

  const login = (password: string): boolean => {
    // Simple password check - for a real app, use proper server-side authentication
    const correctPassword = 'Healthbridge2025'; // This is a simple password, in production use environment variables
    
    if (password === correctPassword) {
      localStorage.setItem('admin_auth', 'true');
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem('admin_auth');
    setIsAuthenticated(false);
  };

  return { isAuthenticated, isLoading, login, logout };
}