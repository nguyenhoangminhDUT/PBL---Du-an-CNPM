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
        setUser(u)
        localStorage.setItem('wg_user', JSON.stringify(u))
      })
      .catch(() => {
        const cached = localStorage.getItem('wg_user')
        if (cached && token) {
          try {
            setUser(JSON.parse(cached))
          } catch (e) {
            localStorage.removeItem('wg_token')
            localStorage.removeItem('wg_user')
            delete api.defaults.headers.common['Authorization']
          }
        } else {
          localStorage.removeItem('wg_token')
          delete api.defaults.headers.common['Authorization']
        }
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
