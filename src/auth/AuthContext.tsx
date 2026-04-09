import { createContext, useContext, useMemo, useState } from 'react';
import { authApi } from '../api/endpoints';
import { clearAuthStorage, readAuthStorage, writeAuthStorage } from '../lib/auth-storage';
import type { AuthUser } from '../types/domain';

interface AuthContextValue {
  user: AuthUser | null;
  accessToken: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const initial = readAuthStorage();
  const [user, setUser] = useState<AuthUser | null>(initial?.user ?? null);
  const [accessToken, setAccessToken] = useState<string | null>(initial?.accessToken ?? null);

  const login = async (email: string, password: string) => {
    const data = await authApi.login({ email, password });
    writeAuthStorage({
      user: data.user,
      accessToken: data.accessToken,
      refreshToken: data.refreshToken,
    });
    setUser(data.user);
    setAccessToken(data.accessToken);
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } finally {
      clearAuthStorage();
      setUser(null);
      setAccessToken(null);
    }
  };

  const value = useMemo(
    () => ({ user, accessToken, login, logout }),
    [user, accessToken],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth harus dipakai di dalam AuthProvider');
  }
  return context;
};
