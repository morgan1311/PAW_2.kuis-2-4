import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { getMeApi, loginApi, registerApi } from '@/api/authApi';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('user');
    try {
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });
  const [loadingAuth, setLoadingAuth] = useState(() => Boolean(localStorage.getItem('token')));

  const saveSession = useCallback((nextToken, nextUser) => {
    localStorage.setItem('token', nextToken);
    localStorage.setItem('user', JSON.stringify(nextUser));
    setToken(nextToken);
    setUser(nextUser);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  }, []);

  useEffect(() => {
    let active = true;

    async function verifySession() {
      if (!token) {
        setLoadingAuth(false);
        return;
      }
      try {
        const res = await getMeApi();
        if (active && res?.user) {
          setUser(res.user);
          localStorage.setItem('user', JSON.stringify(res.user));
        }
      } catch {
        if (active) {
          logout();
        }
      } finally {
        if (active) setLoadingAuth(false);
      }
    }

    verifySession();
    return () => {
      active = false;
    };
  }, [token, logout]);

  useEffect(() => {
    const handleUnauthorized = () => logout();
    window.addEventListener('auth:unauthorized', handleUnauthorized);
    return () => window.removeEventListener('auth:unauthorized', handleUnauthorized);
  }, [logout]);

  const login = async (credentials) => {
    const data = await loginApi(credentials);
    saveSession(data.token, data.user);
    return data;
  };

  const register = async (payload) => {
    const data = await registerApi(payload);
    saveSession(data.token, data.user);
    return data;
  };

  const value = {
    token,
    user,
    loadingAuth,
    isAuthenticated: Boolean(token && user),
    isAdmin: user?.role === 'admin',
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth harus dipakai di dalam AuthProvider');
  }
  return ctx;
}
