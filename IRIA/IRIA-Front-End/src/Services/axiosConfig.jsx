import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: 'https://api.iria2026.com/api/iria/',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

axiosInstance.interceptors.request.use((config) => {
  const token = sessionStorage.getItem('authToken');
  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`;
  }

  return config; // Ensure the config is returned
});

export default axiosInstance;
