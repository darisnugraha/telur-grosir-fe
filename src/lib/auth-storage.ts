import type { AuthUser } from '../types/domain';

const AUTH_KEY = 'telur_grosir_auth';

interface StoredAuth {
  accessToken: string;
  refreshToken: string;
  user: AuthUser;
}

export const readAuthStorage = (): StoredAuth | null => {
  const value = localStorage.getItem(AUTH_KEY);
  if (!value) {
    return null;
  }

  try {
    return JSON.parse(value) as StoredAuth;
  } catch {
    return null;
  }
};

export const writeAuthStorage = (payload: StoredAuth) => {
  localStorage.setItem(AUTH_KEY, JSON.stringify(payload));
};

export const clearAuthStorage = () => {
  localStorage.removeItem(AUTH_KEY);
};

export const getAccessToken = () => readAuthStorage()?.accessToken;
export const getRefreshToken = () => readAuthStorage()?.refreshToken;
