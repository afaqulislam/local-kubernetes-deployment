'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { authApi, clearAuthState } from '@/src/utils/api';

type AuthState = 'unknown' | 'authenticated' | 'unauthenticated';

interface AuthContextType {
  user: any;
  authState: AuthState;
  login: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<any>(null);
  const [authState, setAuthState] = useState<AuthState>('unknown');
  const router = useRouter();

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    setAuthState('unknown');

    try {
      // Check authentication using cookies (credentials: 'include' is automatic)
      const userData = await authApi.getCurrentUser();

      if (userData) {
        setUser(userData);
        setAuthState('authenticated');
      } else {
        setUser(null);
        setAuthState('unauthenticated');
      }
    } catch (error: any) {
      // Any error means not authenticated
      setUser(null);
      setAuthState('unauthenticated');
    }
  };

  const login = async () => {
    try {
      // Wait for cookie to be set by browser
      await new Promise(resolve => setTimeout(resolve, 100));

      // Verify authentication
      const userData = await authApi.getCurrentUser();
      if (userData) {
        setUser(userData);
        setAuthState('authenticated');
      } else {
        await checkAuthStatus();
      }
    } catch (error) {
      console.error('Error updating auth state after login:', error);
      await checkAuthStatus();
    }
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } catch (error: any) {
      if (!(error.message && error.message.includes('Network error'))) {
        console.error('Logout API call failed:', error);
      }
    } finally {
      // Clear localStorage and state
      clearAuthState();
      setUser(null);
      setAuthState('unauthenticated');
      router.push('/auth/login');
    }
  };

  const value = {
    user,
    authState,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}