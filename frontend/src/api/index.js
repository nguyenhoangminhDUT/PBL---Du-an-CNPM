import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5001/api',
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true
})

// Response interceptor - unwrap errors and handle expired auth / activation enforcement
api.interceptors.response.use(
  res => res,
  err => {
    const status = err.response?.status
    const code = err.response?.data?.code
    const path = window.location.pathname

    if (status === 401) {
      localStorage.removeItem('wg_token')
      localStorage.removeItem('wg_user')
      delete api.defaults.headers.common['Authorization']
      if (path !== '/login' && path !== '/activate-account' && path !== '/') {
        window.location.href = '/login?expired=1'
      }
    } else if (status === 403 && code === 'ACCOUNT_ACTIVATION_REQUIRED') {
      try {
        const rawUser = localStorage.getItem('wg_user')
        if (rawUser) {
          const parsed = JSON.parse(rawUser)
          localStorage.setItem('wg_user', JSON.stringify({
            ...parsed,
            requireActivation: true,
            mustChangePassword: true
          }))
        }
      } catch {
        // Bỏ qua nếu JSON cache không hợp lệ
      }
      if (path !== '/activate-account' && path !== '/login' && path !== '/') {
        window.location.href = '/activate-account'
      }
    }

    const message = err.response?.data?.message || err.message || 'Đã xảy ra lỗi kết nối'
    return Promise.reject(new Error(message))
  }
)

export default api

