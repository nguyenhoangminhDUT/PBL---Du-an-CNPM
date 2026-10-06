import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Zap, Eye, EyeOff, Loader2 } from 'lucide-react'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(form.email, form.password)
      navigate('/dashboard')
    } catch (err) {
      setError(err.message === 'Invalid credentials' ? 'Email hoặc mật khẩu không chính xác' : err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md animate-scale-in">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-brand-600 flex items-center justify-center mx-auto mb-4">
            <Zap size={22} className="text-white" fill="white" />
          </div>
          <h1 className="font-display text-3xl font-bold dark:text-white text-slate-900">Chào mừng trở lại</h1>
          <p className="dark:text-white/40 text-slate-500 mt-1.5 text-sm">Đăng nhập vào hệ thống AI Exam Platform</p>
        </div>

        <div className="card">
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3 text-red-500 text-sm mb-5">
              {error}
            </div>
          )}

          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="label">Địa chỉ Email</label>
              <input
                type="email"
                className="input"
                placeholder="teacher@pbl.edu.vn hoặc student@pbl.edu.vn"
                value={form.email}
                onChange={e => set('email', e.target.value)}
                required
                autoFocus
              />
            </div>

            <div>
              <label className="label">Mật khẩu</label>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'}
                  className="input pr-11"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={e => set('password', e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 dark:text-white/30 text-slate-400 hover:text-slate-700 dark:hover:text-white/60 transition-colors"
                  onClick={() => setShowPw(s => !s)}
                >
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2 mt-2" disabled={loading}>
              {loading ? <><Loader2 size={16} className="animate-spin" /> Đang đăng nhập…</> : 'Đăng nhập'}
            </button>
          </form>
        </div>

        <p className="text-center dark:text-white/40 text-slate-500 text-sm mt-5">
          Chưa có tài khoản?{' '}
          <Link to="/register" className="text-brand-500 hover:text-brand-600 dark:text-brand-400 dark:hover:text-brand-300 font-medium">Đăng ký tài khoản mới</Link>
        </p>
      </div>
    </div>
  )
}
