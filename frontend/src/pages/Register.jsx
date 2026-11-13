import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Button, Card, Input } from '../components/ui'
import { Eye, EyeOff, Loader2, GraduationCap, BookOpen, ArrowRight, ShieldCheck } from 'lucide-react'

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
            Tạo tài khoản mới
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Tạo tài khoản để bắt đầu ôn thi hoặc soạn đề.
          </p>
        </div>

        {/* Main Card */}
        <Card className="p-6 sm:p-8">
          {error && (
            <div className="bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 rounded-xl px-4 py-3 text-rose-600 dark:text-rose-400 text-xs sm:text-sm mb-5 flex items-center gap-2 animate-fade-in font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="label">Họ và tên</label>
              <Input
                type="text"
                placeholder="Ví dụ: Nguyễn Văn An"
                value={form.name}
                onChange={e => set('name', e.target.value)}
                required
                autoFocus
                minLength={2}
              />
            </div>

            <div>
              <label className="label">Địa chỉ email</label>
              <Input
                type="email"
                placeholder="Nhập địa chỉ email"
                value={form.email}
                onChange={e => set('email', e.target.value)}
                required
              />
            </div>

            <div>
              <label className="label">Mật khẩu</label>
              <div className="relative">
                <Input
                  type={showPw ? 'text' : 'password'}
                  className="pr-11"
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
              <label className="label">Vai trò của bạn</label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: 'student', label: 'Sinh viên', icon: GraduationCap, desc: 'Làm bài thi và xem kết quả' },
                  { value: 'teacher', label: 'Giảng viên', icon: BookOpen, desc: 'Soạn đề và tạo câu hỏi bằng AI' }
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
                      <p className="text-sm font-bold text-slate-900 dark:text-white">{label}</p>
                      <p className="text-[11px] text-slate-600 dark:text-white/60 mt-0.5 leading-snug">{desc}</p>
                    </div>
                  </button>
                ))}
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
                  <span>Đang tạo tài khoản…</span>
                </>
              ) : (
                <>
                  <span>Đăng ký</span>
                  <ArrowRight size={15} />
                </>
              )}
            </Button>
          </form>
        </Card>

        {/* Footer Navigation */}
        <div className="text-center mt-6 space-y-2">
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Đã có tài khoản?{' '}
            <Link to="/login" className="text-brand-600 dark:text-brand-400 hover:underline font-semibold">
              Đăng nhập ngay
            </Link>
          </p>
          <p className="flex items-center justify-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
            <ShieldCheck size={12} className="text-emerald-500" />
            Dữ liệu cá nhân được bảo vệ theo tiêu chuẩn an toàn thông tin
          </p>
        </div>
      </div>
    </div>
  )
}
