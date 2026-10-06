import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Zap, Eye, EyeOff, Loader2, GraduationCap, BookOpen } from 'lucide-react'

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
    if (form.password.length < 6) { setError('Mật khẩu phải có ít nhất 6 ký tự'); return }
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
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md animate-scale-in">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-brand-600 flex items-center justify-center mx-auto mb-4">
            <Zap size={22} className="text-white" fill="white" />
          </div>
          <h1 className="font-display text-3xl font-bold dark:text-white text-slate-900">Tạo tài khoản</h1>
          <p className="dark:text-white/40 text-slate-500 mt-1.5 text-sm">Gia nhập hệ thống AI Exam Platform miễn phí</p>
        </div>

        <div className="card">
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3 text-red-500 text-sm mb-5">
              {error}
            </div>
          )}

          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="label">Họ và tên</label>
              <input type="text" className="input" placeholder="Ví dụ: Nguyễn Văn An" value={form.name} onChange={e => set('name', e.target.value)} required autoFocus minLength={2} />
            </div>

            <div>
              <label className="label">Địa chỉ Email</label>
              <input type="email" className="input" placeholder="you@pbl.edu.vn" value={form.email} onChange={e => set('email', e.target.value)} required />
            </div>

            <div>
              <label className="label">Mật khẩu</label>
              <div className="relative">
                <input type={showPw ? 'text' : 'password'} className="input pr-11" placeholder="Tối thiểu 6 ký tự" value={form.password} onChange={e => set('password', e.target.value)} required minLength={6} />
                <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 dark:text-white/30 text-slate-400 hover:text-slate-700 dark:hover:text-white/60 transition-colors" onClick={() => setShowPw(s => !s)}>
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div>
              <label className="label">Vai trò của bạn</label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: 'student', label: 'Sinh viên', icon: GraduationCap, desc: 'Làm bài thi & xem điểm' },
                  { value: 'teacher', label: 'Giảng viên', icon: BookOpen, desc: 'Quản lý & tạo đề thi' }
                ].map(({ value, label, icon: Icon, desc }) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => set('role', value)}
                    className={`p-3.5 rounded-xl border text-left transition-all ${
                      form.role === value
                        ? 'bg-brand-600/15 border-brand-500 text-brand-600 dark:text-white font-semibold shadow-sm'
                        : 'dark:bg-white/5 dark:border-white/10 dark:text-white/50 bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:hover:border-white/20'
                    }`}
                  >
                    <Icon size={18} className="mb-1.5" />
                    <p className="font-semibold text-sm">{label}</p>
                    <p className="text-xs opacity-75">{desc}</p>
                  </button>
                ))}
              </div>
            </div>

            <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2 mt-2" disabled={loading}>
              {loading ? <><Loader2 size={16} className="animate-spin" /> Đang tạo tài khoản…</> : 'Đăng ký tài khoản'}
            </button>
          </form>
        </div>

        <p className="text-center dark:text-white/40 text-slate-500 text-sm mt-5">
          Đã có tài khoản?{' '}
          <Link to="/login" className="text-brand-500 hover:text-brand-600 dark:text-brand-400 dark:hover:text-brand-300 font-medium">Đăng nhập</Link>
        </p>
      </div>
    </div>
  )
}
