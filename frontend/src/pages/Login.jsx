import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Button, Card, Input } from '../components/ui'
import { BookOpen, Eye, EyeOff, Loader2, Sparkles, UserCheck, ShieldCheck, GraduationCap, ArrowRight } from 'lucide-react'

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
    <div className="auth-page mx-auto flex min-h-[calc(100vh-10rem)] max-w-[1160px] items-center justify-center px-4 py-10 sm:py-14">
      <div className="w-full max-w-md">
        {/* Brand Header */}
        <div className="text-center mb-8">
          <div className="mb-6 inline-flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-600 text-white">
              <BookOpen size={22} />
            </span>
            <span className="text-xl font-bold text-brand-600">DUTQuiz</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Chào mừng trở lại
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Đăng nhập để tiếp tục ôn thi và quản lý đề trắc nghiệm.
          </p>
        </div>

        {/* 1-Click Demo Accounts Selector (Satisficing Pattern) */}
        <div className="mb-6 p-3.5 rounded-2xl bg-slate-100/80 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 backdrop-blur-md">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-white/60 mb-2.5 px-0.5">
            <span className="flex items-center gap-1.5 text-slate-900 dark:text-white">
              <Sparkles size={13} className="text-brand-500 animate-pulse" />
              Đăng nhập nhanh để dùng thử
            </span>
            <span className="text-[10px] text-slate-500 dark:text-slate-400">Mật khẩu demo: 123456</span>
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
              <span>Giảng viên</span>
            </button>

            <button
              type="button"
              disabled={loading}
              onClick={() => handleQuickLogin('student@pbl.edu.vn', '123456', 'student')}
              className={`p-2.5 rounded-xl border text-center transition-all text-xs font-semibold flex flex-col items-center gap-1 group ${
                selectedDemoRole === 'student'
                  ? 'border-brand-500 bg-brand-50 dark:bg-brand-500/20 text-brand-700 dark:text-brand-300 shadow-sm'
                  : 'border-slate-200 dark:border-white/5 bg-white dark:bg-white/5 text-slate-700 dark:text-white/80 hover:border-brand-400 hover:bg-slate-50 dark:hover:bg-white/10'
              }`}
            >
              <GraduationCap size={16} className="text-brand-600 dark:text-brand-400 group-hover:scale-110 transition-transform" />
              <span>Sinh viên</span>
            </button>

            <button
              type="button"
              disabled={loading}
              onClick={() => handleQuickLogin('admin@pbl.edu.vn', '123456', 'admin')}
              className={`p-2.5 rounded-xl border text-center transition-all text-xs font-semibold flex flex-col items-center gap-1 group ${
                selectedDemoRole === 'admin'
                  ? 'border-brand-500 bg-brand-50 dark:bg-brand-500/20 text-brand-700 dark:text-brand-300 shadow-sm'
                  : 'border-slate-200 dark:border-white/5 bg-white dark:bg-white/5 text-slate-700 dark:text-white/80 hover:border-brand-400 hover:bg-slate-50 dark:hover:bg-white/10'
              }`}
            >
              <ShieldCheck size={16} className="text-brand-600 dark:text-brand-400 group-hover:scale-110 transition-transform" />
              <span>Quản trị viên</span>
            </button>
          </div>
        </div>

        {/* Main Login Card */}
        <Card className="p-6 sm:p-8">
          {error && (
            <div className="bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 rounded-xl px-4 py-3 text-rose-600 dark:text-rose-400 text-xs sm:text-sm mb-5 flex items-center gap-2 animate-fade-in font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="label">Địa chỉ email</label>
              <Input
                type="email"
                placeholder="Nhập địa chỉ email"
                value={form.email}
                onChange={e => set('email', e.target.value)}
                required
                autoFocus
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="label mb-0">Mật khẩu</label>
              </div>
              <div className="relative">
                <Input
                  type={showPw ? 'text' : 'password'}
                  className="pr-11"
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

            <Button
              type="submit"
              className="mt-2 flex w-full items-center justify-center gap-2 py-3"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  <span>Đang xác thực thông tin…</span>
                </>
              ) : (
                <>
                  <span>Đăng nhập</span>
                  <ArrowRight size={15} />
                </>
              )}
            </Button>
          </form>
        </Card>

        {/* Footer Navigation */}
        <div className="text-center mt-6 space-y-2">
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Chưa có tài khoản?{' '}
            <Link to="/register" className="text-brand-600 dark:text-brand-400 hover:underline font-semibold">
              Đăng ký tài khoản mới
            </Link>
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Tài khoản của bạn được bảo vệ an toàn.
          </p>
        </div>
      </div>
    </div>
  )
}
