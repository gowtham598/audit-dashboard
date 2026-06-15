const rawBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:8082';

export const API_BASE_URL = rawBaseUrl.replace(/\/$/, '');
export const API_TIMEOUT_MS = Number(import.meta.env.VITE_API_TIMEOUT_MS || 15000);

export const AUTH_STORAGE_KEYS = {
  token: 'token',
  username: 'username',
  role: 'role',
};

export const getStoredAuth = () => ({
  token: localStorage.getItem(AUTH_STORAGE_KEYS.token),
  username: localStorage.getItem(AUTH_STORAGE_KEYS.username),
  role: localStorage.getItem(AUTH_STORAGE_KEYS.role),
});

export const clearStoredAuth = () => {
  Object.values(AUTH_STORAGE_KEYS).forEach((key) => localStorage.removeItem(key));
};
