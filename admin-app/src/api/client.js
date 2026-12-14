import axios from 'axios';

const configuredApiUrl = (import.meta.env.VITE_API_BASE_URL || '').trim();
if (import.meta.env.PROD && !configuredApiUrl) {
  console.warn('VITE_API_BASE_URL is not configured for production build');
}

const apiBaseUrl = (configuredApiUrl || 'http://localhost:5000/api/v1').replace(/\/+$/, '');

export function getFullImageUrl(url) {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://')) return url;
  const originBase = apiBaseUrl.replace(/\/api\/v1$/, '');
  const cleanPath = url.startsWith('/') ? url : `/${url}`;
  return `${originBase}${cleanPath}`;
}

const apiClient = axios.create({
  baseURL: apiBaseUrl,
  timeout: 65000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor: attach token
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('campusplus_admin_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor: extract data / handle 401
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      // Clear token on auth failure
      localStorage.removeItem('campusplus_admin_token');
      localStorage.removeItem('campusplus_admin_user');
      // If we are not already on login page, redirect
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }

    const errorResponse = error.response?.data?.error || {
      code: 'NETWORK_ERROR',
      message: error.message || 'Unable to connect to server. Please try again.',
    };
    return Promise.reject(errorResponse);
  }
);

export default apiClient;
