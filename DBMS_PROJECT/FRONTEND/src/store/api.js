import axios from 'axios';
import { API_BASE_URL, API_TIMEOUT_MS, AUTH_STORAGE_KEYS, clearStoredAuth } from '../config/apiConfig';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT_MS,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(AUTH_STORAGE_KEYS.token);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 || error.response?.status === 403) {
      clearStoredAuth();
    }
    return Promise.reject(error);
  }
);

export const getApiError = (error, fallback) => {
  if (error.code === 'ECONNABORTED') {
    return 'The API request timed out. Confirm the Spring Boot backend is running.';
  }
  if (!error.response) {
    return 'Cannot reach the Spring Boot API. Start the backend and verify VITE_API_URL.';
  }
  const data = error.response?.data;
  if (typeof data === 'string') return data;
  return data?.message || data?.error || error.message || fallback;
};

export default api;
