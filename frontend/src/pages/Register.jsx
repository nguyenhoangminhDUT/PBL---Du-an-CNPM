import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Zap, Eye, EyeOff, Loader2, GraduationCap, BookOpen, ArrowRight, ShieldCheck } from 'lucide-react'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'student' })
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const submit = async (e) => {
    e.preventDefault()
    if (form.password.length < 6) {
      setError('Mật khẩu phải có ít nhất 6 ký tự')
      return
    }
    setError('')
    setLoading(true)
    try {
      await register(form.name, form.email, form.password, form.role)
      navigate('/dashboard')
    } catch (err) {
      setError(err.message === 'Email is already registered' ? 'Email này đã được sử dụng' : err.message)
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
            Tạo tài khoản mới
          </h1>
          <p className="text-slate-600 dark:text-white/60 mt-1.5 text-sm">
            Gia nhập nền tảng thi trắc nghiệm AI & Đánh giá năng lực CAT
          </p>
        </div>

        {/* Main Card */}
        <div className="card shadow-xl p-6 sm:p-8 backdrop-blur-xl bg-white/95 dark:bg-[#111628]/90 border border-slate-200/80 dark:border-white/10">
          {error && (
            <div className="bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 rounded-xl px-4 py-3 text-rose-600 dark:text-rose-400 text-xs sm:text-sm mb-5 flex items-center gap-2 animate-fade-in font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="label text-xs font-semibold text-slate-700 dark:text-white/80">Họ và tên</label>
              <input
                type="text"
                className="input text-sm"
                placeholder="Ví dụ: Nguyễn Văn An"
                value={form.name}
                onChange={e => set('name', e.target.value)}
                required
                autoFocus
                minLength={2}
              />
            </div>

            <div>
              <label className="label text-xs font-semibold text-slate-700 dark:text-white/80">Địa chỉ Email</label>
              <input
                type="email"
                className="input text-sm"
                placeholder="you@pbl.edu.vn hoặc email cá nhân"
                value={form.email}
                onChange={e => set('email', e.target.value)}
                required
              />
            </div>

            <div>
              <label className="label text-xs font-semibold text-slate-700 dark:text-white/80">Mật khẩu</label>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'}
                  className="input pr-11 text-sm font-sans"
                  placeholder="Tối thiểu 6 ký tự"
                  value={form.password}
                  onChange={e => set('password', e.target.value)}
                  required
                  minLength={6}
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

            <div>
              <label className="label text-xs font-semibold text-slate-700 dark:text-white/80">Vai trò của bạn</label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: 'student', label: 'Sinh viên', icon: GraduationCap, desc: 'Làm bài thi & xem điểm thích ứng' },
                  { value: 'teacher', label: 'Giảng viên', icon: BookOpen, desc: 'Soạn ngân hàng & sinh đề thi AI' }
                ].map(({ value, label, icon: Icon, desc }) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => set('role', value)}
                    className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between ${
                      form.role === value
                        ? 'border-brand-500 bg-brand-50 dark:bg-brand-500/15 text-brand-700 dark:text-brand-300 shadow-sm ring-1 ring-brand-500/30'
                        : 'border-slate-200 dark:border-white/5 bg-slate-50/50 dark:bg-white/[0.02] text-slate-600 dark:text-white/60 hover:border-slate-300 dark:hover:border-white/10'
                    }`}
                  >
                    <Icon size={20} className={form.role === value ? 'text-brand-600 dark:text-brand-400 mb-2' : 'text-slate-400 dark:text-white/40 mb-2'} />
                    <div>
                      <p className="font-bold text-sm text-slate-900 dark:text-white">{label}</p>
                      <p className="text-[11px] text-slate-600 dark:text-white/60 mt-0.5 leading-snug">{desc}</p>
                    </div>
                  </button>
                ))}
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
                  <span>Đang tạo tài khoản…</span>
                </>
              ) : (
                <>
                  <span>Hoàn Tất Đăng Ký</span>
                  <ArrowRight size={15} />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Footer Navigation */}
        <div className="text-center mt-6 space-y-2">
          <p className="text-slate-600 dark:text-white/50 text-sm">
            Đã có tài khoản?{' '}
            <Link to="/login" className="text-brand-600 dark:text-brand-400 hover:underline font-semibold">
              Đăng nhập ngay
            </Link>
          </p>
          <p className="text-[11px] text-slate-600 dark:text-white/50 flex items-center justify-center gap-1.5">
            <ShieldCheck size={12} className="text-emerald-500" />
            Dữ liệu cá nhân được bảo vệ theo tiêu chuẩn an toàn thông tin
          </p>
        </div>
      </div>
    </div>
  )
}
