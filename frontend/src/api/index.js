import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5001/api',
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true
})

// Response interceptor - unwrap errors and handle expired auth
api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('wg_token');
      delete api.defaults.headers.common['Authorization'];
      const path = window.location.pathname;
      if (path !== '/login' && path !== '/activate-account' && path !== '/') {
        window.location.href = '/login?expired=1';
      }
    }
    const message = err.response?.data?.message || err.message || 'Đã xảy ra lỗi kết nối';
    return Promise.reject(new Error(message));
  }
)

export default api

