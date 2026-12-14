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

apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const errorResponse = error.response?.data?.error || {
      code: 'NETWORK_ERROR',
      message:
        error.message || 'Unable to connect to server. Please check your internet connection.',
    };
    return Promise.reject(errorResponse);
  }
);

export default apiClient;
