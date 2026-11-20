import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Loader2,
  Sparkles,
  ShieldCheck,
  GraduationCap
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
      const res = await login(form.email.trim(), form.password)
      if (res?.requireActivation) {
        navigate('/activate-account', { replace: true })
      } else {
        navigate('/dashboard', { replace: true })
      }
    } catch (err) {
      const msg = err.response?.data?.message || err.message
      setError(msg === 'Invalid credentials' ? 'MSSV/Email hoặc mật khẩu không chính xác.' : msg)
    } finally {
      setLoading(false)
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
            <p className="login-subtitle">Nhập MSSV hoặc Email và mật khẩu của bạn để vào DUTQuiz.</p>

            {error && <div className="login-error" role="alert">{error}</div>}

            <form className="login-form" onSubmit={submit}>
              <div className="login-field">
                <input
                  id="login-email"
                  type="text"
                  placeholder=" "
                  autoComplete="username"
                  required
                  value={form.email}
                  onChange={event => setForm(current => ({ ...current, email: event.target.value }))}
                />
                <label htmlFor="login-email">MSSV hoặc Địa chỉ Email</label>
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

            <div className="mt-6 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs text-slate-700 dark:text-amber-200 leading-relaxed space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-amber-600 dark:text-amber-400">
                <GraduationCap size={16} />
                <span>Quy chế Cấp phát Tài khoản Sinh viên:</span>
              </div>
              <p>
                Tài khoản sinh viên được cấp phát tự động theo danh sách lớp học phần.
                Mật khẩu lần đầu tiên bằng chính <strong>Mã số sinh viên (MSSV)</strong> của bạn.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
