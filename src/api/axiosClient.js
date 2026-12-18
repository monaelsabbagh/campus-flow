import axios from 'axios';

export const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001',
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    let message =
      error.response?.data?.message ||
      error.message ||
      'An unexpected network error occurred';
    if (status === 404) message = 'Resource not found';
    if (status >= 500) message = 'Server error. Please try again later.';
    return Promise.reject(new Error(message));
  }
);