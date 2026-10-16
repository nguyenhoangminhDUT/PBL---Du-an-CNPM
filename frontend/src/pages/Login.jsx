import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Zap, Eye, EyeOff, Loader2, Sparkles, UserCheck, ShieldCheck, GraduationCap, ArrowRight } from 'lucide-react'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [selectedDemoRole, setSelectedDemoRole] = useState(null)

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  // 1-Click Quick Demo Login (Satisficing & Instant Gratification)
  const handleQuickLogin = async (email, password, roleLabel) => {
    setSelectedDemoRole(roleLabel)
    setForm({ email, password })
    setError('')
    setLoading(true)
    try {
      await login(email, password)
      navigate('/dashboard')
    } catch (err) {
      setError(err.message === 'Invalid credentials' ? 'Email hoặc mật khẩu không chính xác' : err.message)
    } finally {
      setLoading(false)
    }
  }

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
    <div className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12 overflow-hidden">
      {/* Ambient Radial Lighting Aura */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-500/15 dark:bg-brand-600/10 blur-[130px] rounded-full pointer-events-none -z-10" />

      <div className="w-full max-w-md animate-scale-in">
        {/* Brand Header */}
        <div className="text-center mb-8">
          <div className="relative inline-block mb-3">
            <div className="w-13 h-13 rounded-2xl bg-gradient-to-tr from-brand-600 to-indigo-500 flex items-center justify-center mx-auto shadow-lg shadow-brand-500/30">
              <Zap size={24} className="text-white" fill="white" />
            </div>
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-white dark:border-[#090d16] animate-pulse" />
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Chào mừng trở lại
          </h1>
          <p className="text-slate-600 dark:text-white/60 mt-1.5 text-sm">
            Nền tảng thi trắc nghiệm AI & Đánh giá năng lực thích ứng CAT
          </p>
        </div>

        {/* 1-Click Demo Accounts Selector (Satisficing Pattern) */}
        <div className="mb-6 p-3.5 rounded-2xl bg-slate-100/80 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 backdrop-blur-md">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-white/60 mb-2.5 px-0.5">
            <span className="flex items-center gap-1.5 text-slate-900 dark:text-white">
              <Sparkles size={13} className="text-brand-500 animate-pulse" />
              Đăng nhập nhanh 1-Click (Demo)
            </span>
            <span className="text-[10px] text-slate-500 dark:text-white/40">Mật khẩu: 123456</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              disabled={loading}
              onClick={() => handleQuickLogin('mn@gmail.com', '123456', 'teacher')}
              className={`p-2.5 rounded-xl border text-center transition-all text-xs font-semibold flex flex-col items-center gap-1 group ${
                selectedDemoRole === 'teacher'
                  ? 'border-brand-500 bg-brand-50 dark:bg-brand-500/20 text-brand-700 dark:text-brand-300 shadow-sm'
                  : 'border-slate-200 dark:border-white/5 bg-white dark:bg-white/5 text-slate-700 dark:text-white/80 hover:border-brand-400 hover:bg-slate-50 dark:hover:bg-white/10'
              }`}
            >
              <UserCheck size={16} className="text-brand-600 dark:text-brand-400 group-hover:scale-110 transition-transform" />
              <span>Giảng Viên</span>
              <span className="text-[9px] text-slate-400 dark:text-white/40 font-mono">mn@gmail</span>
            </button>

            <button
              type="button"
              disabled={loading}
              onClick={() => handleQuickLogin('student@pbl.edu.vn', '123456', 'student')}
              className={`p-2.5 rounded-xl border text-center transition-all text-xs font-semibold flex flex-col items-center gap-1 group ${
                selectedDemoRole === 'student'
                  ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 shadow-sm'
                  : 'border-slate-200 dark:border-white/5 bg-white dark:bg-white/5 text-slate-700 dark:text-white/80 hover:border-emerald-400 hover:bg-slate-50 dark:hover:bg-white/10'
              }`}
            >
              <GraduationCap size={16} className="text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform" />
              <span>Sinh Viên</span>
              <span className="text-[9px] text-slate-400 dark:text-white/40 font-mono">student@pbl</span>
            </button>

            <button
              type="button"
              disabled={loading}
              onClick={() => handleQuickLogin('admin@pbl.edu.vn', '123456', 'admin')}
              className={`p-2.5 rounded-xl border text-center transition-all text-xs font-semibold flex flex-col items-center gap-1 group ${
                selectedDemoRole === 'admin'
                  ? 'border-purple-500 bg-purple-50 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 shadow-sm'
                  : 'border-slate-200 dark:border-white/5 bg-white dark:bg-white/5 text-slate-700 dark:text-white/80 hover:border-purple-400 hover:bg-slate-50 dark:hover:bg-white/10'
              }`}
            >
              <ShieldCheck size={16} className="text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform" />
              <span>Quản Trị</span>
              <span className="text-[9px] text-slate-400 dark:text-white/40 font-mono">admin@pbl</span>
            </button>
          </div>
        </div>

        {/* Main Login Card */}
        <div className="card shadow-xl p-6 sm:p-8 backdrop-blur-xl bg-white/95 dark:bg-[#111628]/90 border border-slate-200/80 dark:border-white/10">
          {error && (
            <div className="bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 rounded-xl px-4 py-3 text-rose-600 dark:text-rose-400 text-xs sm:text-sm mb-5 flex items-center gap-2 animate-fade-in font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="label text-xs font-semibold text-slate-700 dark:text-white/80">Địa chỉ Email</label>
              <input
                type="email"
                className="input text-sm"
                placeholder="Ví dụ: mn@gmail.com hoặc teacher@pbl.edu.vn"
                value={form.email}
                onChange={e => set('email', e.target.value)}
                required
                autoFocus
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="label mb-0 text-xs font-semibold text-slate-700 dark:text-white/80">Mật khẩu</label>
                <span className="text-[11px] text-slate-500 dark:text-white/40 font-medium">Mặc định: 123456</span>
              </div>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'}
                  className="input pr-11 text-sm font-sans"
                  placeholder="Nhập mật khẩu của bạn…"
                  value={form.password}
                  onChange={e => set('password', e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:text-white/40 dark:hover:text-white transition-colors p-1"
                  onClick={() => setShowPw(s => !s)}
                  title={showPw ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                >
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="btn-primary w-full py-3 flex items-center justify-center gap-2 mt-2 shadow-md shadow-brand-500/25 text-sm font-bold"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  <span>Đang xác thực thông tin…</span>
                </>
              ) : (
                <>
                  <span>Đăng Nhập Vào Hệ Thống</span>
                  <ArrowRight size={15} />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Footer Navigation */}
        <div className="text-center mt-6 space-y-2">
          <p className="text-slate-600 dark:text-white/50 text-sm">
            Chưa có tài khoản?{' '}
            <Link to="/register" className="text-brand-600 dark:text-brand-400 hover:underline font-semibold">
              Đăng ký tài khoản mới
            </Link>
          </p>
          <p className="text-[11px] text-slate-600 dark:text-white/50">
            Hệ thống bảo vệ dữ liệu với mã hóa chuẩn Bcrypt & Phân quyền RBAC/ABAC
          </p>
        </div>
      </div>
    </div>
  )
}
