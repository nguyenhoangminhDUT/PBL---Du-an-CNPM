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
  const { login, loginWithMicrosoft } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showMsModal, setShowMsModal] = useState(false)
  const [msEmail, setMsEmail] = useState('')
  const [msLoading, setMsLoading] = useState(false)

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

  const handleMicrosoftLogin = async (customEmail = null) => {
    setError('')
    setMsLoading(true)
    const targetEmail = (customEmail || msEmail || '').trim()
    if (!targetEmail) {
      setError('Vui lòng nhập Email hoặc MSSV trường cấp')
      setMsLoading(false)
      return
    }

    try {
      // Tự động chuẩn hóa nếu người dùng chỉ nhập MSSV
      let finalEmail = targetEmail
      if (/^\d{9,10}$/.test(targetEmail)) {
        finalEmail = `${targetEmail}@sv.dut.udn.vn`
      }
      await loginWithMicrosoft({ email: finalEmail })
      setShowMsModal(false)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Lỗi đăng nhập qua Microsoft trường cấp')
    } finally {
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

            {/* Microsoft School SSO Button (Trụ cột 5) */}
            <button
              type="button"
              onClick={() => setShowMsModal(true)}
              className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl border border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 bg-slate-50 hover:bg-slate-100 dark:bg-white/5 dark:hover:bg-white/10 text-slate-800 dark:text-white font-medium text-sm transition-all shadow-sm group"
            >
              <svg width="20" height="20" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="1" y="1" width="9" height="9" fill="#F25022"/>
                <rect x="11" y="1" width="9" height="9" fill="#7FBA00"/>
                <rect x="1" y="11" width="9" height="9" fill="#00A4EF"/>
                <rect x="11" y="11" width="9" height="9" fill="#FFB900"/>
              </svg>
              <span>Đăng nhập với Microsoft Trường cấp (@sv.dut.udn.vn / MST)</span>
            </button>

            {/* Microsoft SSO Modal */}
            {showMsModal && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-white/10">
                    <div className="flex items-center gap-2.5">
                      <svg width="22" height="22" viewBox="0 0 21 21" fill="none">
                        <rect x="1" y="1" width="9" height="9" fill="#F25022"/>
                        <rect x="11" y="1" width="9" height="9" fill="#7FBA00"/>
                        <rect x="1" y="11" width="9" height="9" fill="#00A4EF"/>
                        <rect x="11" y="11" width="9" height="9" fill="#FFB900"/>
                      </svg>
                      <h3 className="font-bold text-slate-900 dark:text-white text-base">Cổng Đăng Nhập Microsoft DUT</h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowMsModal(false)}
                      className="text-slate-400 hover:text-slate-600 dark:hover:text-white text-lg font-bold"
                    >
                      ✕
                    </button>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-white/70 leading-relaxed">
                    Hệ thống tự động liên kết với tài khoản Office 365 / MS Teams của Trường ĐH Bách Khoa. Nhập MSSV hoặc Email trường của bạn:
                  </p>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-700 dark:text-white/80">MSSV hoặc Email Trường:</label>
                    <input
                      type="text"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                      placeholder="Ví dụ: 102230089 hoặc 102230089@sv.dut.udn.vn"
                      value={msEmail}
                      onChange={e => setMsEmail(e.target.value)}
                    />
                  </div>

                  <button
                    type="button"
                    disabled={msLoading}
                    onClick={() => handleMicrosoftLogin()}
                    className="w-full py-2.5 px-4 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-medium text-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
                  >
                    {msLoading ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
                    Xác thực & Vào hệ thống
                  </button>

                  <div className="pt-2 border-t border-slate-100 dark:border-white/10 space-y-1.5">
                    <span className="text-[11px] font-medium text-slate-500 dark:text-white/50 block">Thử nhanh tài khoản Microsoft mẫu:</span>
                    <div className="flex flex-col gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleMicrosoftLogin('102230089@sv.dut.udn.vn')}
                        className="text-left px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-xs text-brand-600 dark:text-brand-400 font-medium transition-colors"
                      >
                        🎓 Sinh viên: 102230089@sv.dut.udn.vn (Nhóm 23.89)
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMicrosoftLogin('nguyenvanan@dut.udn.vn')}
                        className="text-left px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-xs text-brand-600 dark:text-brand-400 font-medium transition-colors"
                      >
                        👨‍🏫 Giảng viên: nguyenvanan@dut.udn.vn (Khoa CNTT)
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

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
