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
        setUser(res.data.user)
        localStorage.setItem('wg_user', JSON.stringify(res.data.user))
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

  const login = async (email, password) => {
    const res = await api.post('/auth/login', { email, password })
    const { token, user } = res.data
    if (token) {
      localStorage.setItem('wg_token', token)
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`
    }
    setUser(user)
    return user
  }

  const register = async (name, email, password, role) => {
    const res = await api.post('/auth/register', { name, email, password, role })
    const { token, user } = res.data
    if (token) {
      localStorage.setItem('wg_token', token)
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`
    }
    setUser(user)
    return user
  }

  const loginWithMicrosoft = async ({ email, name, microsoftId = null, avatar = '' }) => {
    const res = await api.post('/auth/microsoft', { email, name, microsoftId, avatar })
    const { token, user } = res.data
    if (token) {
      localStorage.setItem('wg_token', token)
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`
    }
    setUser(user)
    return res.data
  }

  const logout = () => {
    api.post('/auth/logout').catch(() => {})
    localStorage.removeItem('wg_token')
    delete api.defaults.headers.common['Authorization']
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, loginWithMicrosoft, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
