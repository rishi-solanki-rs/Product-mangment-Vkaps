import axios from 'axios';

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const getAssetUrl = (assetPath) => {
  if (!assetPath) {
    return '';
  }

  const origin = API_BASE_URL.replace(/\/api\/?$/, '');
  return `${origin}${assetPath}`;
};

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});


api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      localStorage.removeItem('user');

      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default api;
