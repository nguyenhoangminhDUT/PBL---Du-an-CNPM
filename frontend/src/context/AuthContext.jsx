import { createContext, useContext, useState, useEffect } from 'react'
import api from '../api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('wg_token')
    if (token) {
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`
    }
    // Check auth either via Bearer token or HttpOnly cookie
    api.get('/auth/me')
      .then(res => {
        const u = res.data.user
        const normalizedUser = {
          ...u,
          requireActivation: Boolean(u?.requireActivation || u?.mustChangePassword || u?.must_change_password)
        }
        setUser(normalizedUser)
        localStorage.setItem('wg_user', JSON.stringify(normalizedUser))
      })
      .catch((err) => {
        const cached = localStorage.getItem('wg_user')
        // Chỉ dùng cache khi mất mạng/chưa nhận phản hồi HTTP; nếu server từ chối (401/403) thì xóa phiên
        if (!err?.response && cached && token) {
          try {
            const parsed = JSON.parse(cached)
            setUser({
              ...parsed,
              requireActivation: Boolean(parsed?.requireActivation || parsed?.mustChangePassword || parsed?.must_change_password)
            })
            return
          } catch {
            // fallback dọn cache bên dưới
          }
        }
        localStorage.removeItem('wg_token')
        localStorage.removeItem('wg_user')
        delete api.defaults.headers.common['Authorization']
        setUser(null)
      })
      .finally(() => setLoading(false))
  }, [])

  const login = async (identifier, password) => {
    const res = await api.post('/auth/login', {
      identifier: identifier.trim(),
      email: identifier.trim(),
      studentId: identifier.trim(),
      password
    })
    const { token, user, requireActivation } = res.data
    if (token) {
      localStorage.setItem('wg_token', token)
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`
    }
    const finalUser = {
      ...user,
      requireActivation: Boolean(requireActivation || user?.mustChangePassword || user?.must_change_password)
    }
    setUser(finalUser)
    localStorage.setItem('wg_user', JSON.stringify(finalUser))
    return { user: finalUser, requireActivation: finalUser.requireActivation }
  }

  const sendActivationOtp = async (email) => {
    const res = await api.post('/auth/send-activation-otp', { email })
    return res.data
  }

  const completeActivation = async ({ email, otpCode, newPassword, fullName }) => {
    const res = await api.post('/auth/complete-activation', {
      email,
      otpCode,
      newPassword,
      fullName
    })
    const { token, user } = res.data
    if (token) {
      localStorage.setItem('wg_token', token)
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`
    }
    const activeUser = { ...user, requireActivation: false, mustChangePassword: false }
    setUser(activeUser)
    localStorage.setItem('wg_user', JSON.stringify(activeUser))
    return activeUser
  }

  const logout = () => {
    api.post('/auth/logout').catch(() => {})
    localStorage.removeItem('wg_token')
    localStorage.removeItem('wg_user')
    try {
      sessionStorage.removeItem('dutquiz_library_cache_v1')
    } catch {
      // Bỏ qua nếu trình duyệt chặn sessionStorage
    }
    delete api.defaults.headers.common['Authorization']
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      login,
      sendActivationOtp,
      completeActivation,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
