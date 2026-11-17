import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import api from '../api'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Loader2,
  Sparkles
} from 'lucide-react'

const demoAccounts = {
  teacher: {
    label: 'Giảng viên',
    email: 'mn@gmail.com',
    password: '123456'
  },
  student: {
    label: 'Sinh viên',
    email: 'student@pbl.edu.vn',
    password: '123456'
  },
  admin: {
    label: 'Quản trị viên',
    email: 'admin@pbl.edu.vn',
    password: '123456'
  }
}

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [msLoading, setMsLoading] = useState(false)
  const [error, setError] = useState('')

  const fillDemo = (roleKey) => {
    const acc = demoAccounts[roleKey]
    if (acc) {
      setForm({ email: acc.email, password: acc.password })
      setError('')
    }
  }

  const submit = async event => {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      await login(form.email.trim(), form.password)
      navigate('/dashboard')
    } catch (err) {
      setError(err.message === 'Invalid credentials' ? 'Email hoặc mật khẩu không chính xác.' : err.message)
    } finally {
      setLoading(false)
    }
  }

  // Chuyển hướng trực tiếp đến trang đăng nhập chính thức của Microsoft (login.microsoftonline.com)
  const startMicrosoftOAuth = async () => {
    setError('')
    setMsLoading(true)
    const redirectUri = `${window.location.origin}/auth/microsoft/callback`

    try {
      // 1. Thử lấy URL từ Backend API
      const res = await api.get(`/auth/microsoft/url?redirectUri=${encodeURIComponent(redirectUri)}`)
      if (res.data?.url) {
        window.location.href = res.data.url
        return
      }
    } catch (apiErr) {
      console.warn('Backend chưa phản hồi URL, kích hoạt direct Microsoft Identity URL:', apiErr.message)
    }

    // 2. Resilient Direct OAuth URL: Đảm bảo người dùng luôn chuyển hướng sang Microsoft thành công
    try {
      const clientId = import.meta.env.VITE_MICROSOFT_CLIENT_ID || '90de713b-e8f0-4c66-ab17-7d840db98e2d'
      const nonce = Math.random().toString(36).slice(2) + Date.now().toString(36)
      const params = new URLSearchParams({
        client_id: clientId,
        response_type: 'code id_token',
        redirect_uri: redirectUri,
        response_mode: 'fragment',
        scope: 'openid profile email User.Read',
        nonce: nonce,
        prompt: 'select_account'
      })
      window.location.href = `https://login.microsoftonline.com/organizations/oauth2/v2.0/authorize?${params.toString()}`
    } catch (err) {
      setError('Chưa thể kết nối tới Microsoft Identity Platform. Vui lòng thử lại.')
      setMsLoading(false)
    }
  }

  return (
    <main className="login-page">
      <section className="login-showcase">
        <Link to="/" className="login-logo" aria-label="DUTQuiz - Trang chủ">
          <img src="/images/dutquiz-logo.png" alt="" />
          <span>DUTQuiz</span>
        </Link>
        <div className="login-showcase-heading">
          <span>Nền tảng thi trắc nghiệm & Khảo thí AI</span>
          <h2>Khảo thí thông minh & Đánh giá năng lực chuẩn xác.</h2>
        </div>
        <div className="login-preview">
          <span className="login-preview-tag"><Check size={15} /> Đã soạn xong 3 câu</span>
          <div className="login-preview-title"><Sparkles size={18} /> Tạo đề bằng AI</div>
          <div className="login-preview-prompt">3 câu về PERT và đường găng, mức vừa</div>
          <div className="login-preview-question">
            <strong>Câu 1. Thời gian kỳ vọng của PERT 3 điểm là gì?</strong>
            <span className="is-correct"><i>A</i>(O + 4M + P) / 6</span>
            <span><i>B</i>(O + M + P) / 3</span>
            <span><i>C</i>(O + P) / 2</span>
          </div>
        </div>
      </section>

      <section className="login-main">
        <Link to="/" className="login-back"><ArrowLeft size={17} /> Về trang chủ</Link>
        <div className="login-box">
          <div className="login-step">
            <h1>Đăng nhập</h1>
            <p className="login-subtitle">Nhập email và mật khẩu của bạn để vào DUTQuiz.</p>

            {error && <div className="login-error" role="alert">{error}</div>}

            <form className="login-form" onSubmit={submit}>
              <div className="login-field">
                <input
                  id="login-email"
                  type="email"
                  placeholder=" "
                  autoComplete="email"
                  required
                  value={form.email}
                  onChange={event => setForm(current => ({ ...current, email: event.target.value }))}
                />
                <label htmlFor="login-email">Địa chỉ email</label>
              </div>
              <div className="login-field">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder=" "
                  autoComplete="current-password"
                  required
                  value={form.password}
                  onChange={event => setForm(current => ({ ...current, password: event.target.value }))}
                />
                <label htmlFor="login-password">Mật khẩu</label>
                <button
                  className="login-password-toggle"
                  type="button"
                  aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                  onClick={() => setShowPassword(value => !value)}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
              <button className="login-submit" type="submit" disabled={loading}>
                {loading ? <><Loader2 size={18} className="login-spinner" /> Đang xác thực...</> : <>Đăng nhập <ArrowRight size={18} /></>}
              </button>
            </form>

            <div className="relative my-5 text-center">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200 dark:border-white/10"></div></div>
              <span className="relative px-3 text-xs uppercase tracking-wider text-slate-500 dark:text-white/40 bg-white dark:bg-slate-900 font-semibold">hoặc</span>
            </div>

            {/* Microsoft School Account OAuth2 SSO (Trụ cột 5 - login.microsoftonline.com) */}
            <button
              type="button"
              disabled={msLoading}
              onClick={startMicrosoftOAuth}
              className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl border border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 bg-slate-50 hover:bg-slate-100 dark:bg-white/5 dark:hover:bg-white/10 text-slate-800 dark:text-white font-medium text-sm transition-all shadow-sm group disabled:opacity-50"
              title="Chuyển hướng đến cổng xác thực tài khoản của Microsoft"
            >
              {msLoading ? (
                <Loader2 size={18} className="animate-spin text-brand-500" />
              ) : (
                <svg width="20" height="20" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="1" y="1" width="9" height="9" fill="#F25022"/>
                  <rect x="11" y="1" width="9" height="9" fill="#7FBA00"/>
                  <rect x="1" y="11" width="9" height="9" fill="#00A4EF"/>
                  <rect x="11" y="11" width="9" height="9" fill="#FFB900"/>
                </svg>
              )}
              <span>
                {msLoading ? 'Đang chuyển hướng sang Microsoft...' : 'Đăng nhập bằng tài khoản Microsoft (Teams / Office 365 / MST)'}
              </span>
            </button>

            <div className="login-demo-group">
              <span className="login-demo-label">Đăng nhập nhanh với tài khoản mẫu (MK: 123456):</span>
              <div className="login-demo-chips">
                <button type="button" className="login-demo-chip" onClick={() => fillDemo('teacher')}>
                  Giảng viên
                </button>
                <button type="button" className="login-demo-chip" onClick={() => fillDemo('student')}>
                  Sinh viên
                </button>
                <button type="button" className="login-demo-chip" onClick={() => fillDemo('admin')}>
                  Quản trị viên
                </button>
              </div>
            </div>

            <p className="login-register">Chưa có tài khoản? <Link to="/register">Đăng ký ngay</Link></p>
          </div>
        </div>
      </section>
    </main>
  )
}
