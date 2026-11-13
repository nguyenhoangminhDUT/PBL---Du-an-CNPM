import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  GraduationCap,
  Loader2,
  ShieldCheck,
  Sparkles,
  UserRound
} from 'lucide-react'

const roles = {
  teacher: {
    name: 'Giảng viên',
    description: 'Soạn đề, theo dõi lớp và giám sát',
    email: 'mn@gmail.com',
    welcome: 'Minh',
    icon: UserRound,
    heading: 'Soạn đề trong vài giây.'
  },
  student: {
    name: 'Sinh viên',
    description: 'Ôn luyện, làm bài thi, xem kết quả',
    email: 'student@pbl.edu.vn',
    welcome: 'bạn',
    icon: GraduationCap,
    heading: 'Làm bài đúng sức của bạn.'
  },
  admin: {
    name: 'Quản trị',
    description: 'Quản lý người dùng và hệ thống',
    email: 'admin@pbl.edu.vn',
    welcome: 'quản trị viên',
    icon: ShieldCheck,
    heading: 'Nắm toàn bộ hệ thống.'
  }
}

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [role, setRole] = useState('teacher')
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [ready, setReady] = useState(false)

  const selectRole = selectedRole => {
    setRole(selectedRole)
    setForm({ email: '', password: '' })
    setError('')
    setReady(false)
    setStep(2)
  }

  const fillDemo = () => {
    setForm({ email: roles[role].email, password: '123456' })
    setError('')
  }

  const submit = async event => {
    event.preventDefault()
    setError('')
    setLoading(true)
    setReady(false)
    setStep(3)

    try {
      await login(form.email.trim(), form.password)
      setReady(true)
    } catch (err) {
      setError(err.message === 'Invalid credentials' ? 'Email hoặc mật khẩu không chính xác.' : err.message)
      setStep(2)
    } finally {
      setLoading(false)
    }
  }

  const activeRole = roles[role]
  const ActiveRoleIcon = activeRole.icon

  return (
    <main className="login-page">
      <section className="login-showcase">
        <Link to="/" className="login-logo" aria-label="DUTQuiz - Trang chủ">
          <img src="/images/dutquiz-logo.png" alt="" />
          <span>DUTQuiz</span>
        </Link>
        <div className="login-showcase-heading">
          <span>{role === 'teacher' ? 'Dành cho giảng viên' : role === 'student' ? 'Dành cho sinh viên' : 'Dành cho quản trị viên'}</span>
          <h2>{activeRole.heading}</h2>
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
          <div className="login-progress" aria-label={`Bước ${step} trên 3`}>
            {[1, 2, 3].map(item => <i key={item} className={step >= item ? 'is-active' : ''} />)}
          </div>

          {step === 1 && (
            <div className="login-step">
              <h1>Bạn đăng nhập với vai trò nào?</h1>
              <p className="login-subtitle">Chọn một vai trò, bước sau là nhập tài khoản.</p>
              <div className="login-role-list">
                {Object.entries(roles).map(([key, item]) => {
                  const Icon = item.icon
                  return (
                    <button className="login-role" key={key} type="button" onClick={() => selectRole(key)}>
                      <span className="login-role-icon"><Icon size={22} /></span>
                      <span className="login-role-copy"><strong>{item.name}</strong><small>{item.description}</small></span>
                      <ArrowRight size={19} className="login-role-arrow" />
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="login-step">
              <span className="login-selected-role"><ActiveRoleIcon size={17} /> {activeRole.name}</span>
              <h1>Chào mừng trở lại</h1>
              <p className="login-subtitle">Nhập email và mật khẩu của bạn.</p>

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

              <button className="login-back-role" type="button" onClick={() => { setError(''); setStep(1) }}>
                <ArrowLeft size={16} /> Chọn vai trò khác
              </button>
              <button className="login-demo" type="button" onClick={fillDemo}>
                Dùng tài khoản demo <span>(mật khẩu 123456)</span>
              </button>
              <p className="login-register">Chưa có tài khoản? <Link to="/register">Đăng ký ngay</Link></p>
            </div>
          )}

          {step === 3 && (
            <div className="login-step login-ready-step">
              <h1>{ready ? `Chào ${activeRole.welcome}, mọi thứ đã sẵn sàng` : 'Đang chuẩn bị cho bạn…'}</h1>
              <p className="login-subtitle">{ready ? 'Bạn đã đăng nhập thành công.' : 'Đang xác thực thông tin đăng nhập.'}</p>
              <ul className="login-checklist">
                <li className={ready ? 'is-done' : 'is-running'}>
                  <i>{ready ? <Check size={15} /> : <Loader2 size={15} />}</i>
                  Xác thực tài khoản
                </li>
                <li className={ready ? 'is-done' : ''}><i>{ready ? <Check size={15} /> : null}</i>Tải đề thi và dữ liệu lớp</li>
                <li className={ready ? 'is-done' : ''}><i>{ready ? <Check size={15} /> : null}</i>Sẵn sàng</li>
              </ul>
              <button className="login-submit" type="button" disabled={!ready} onClick={() => navigate('/dashboard')}>
                {ready ? <>Vào bảng điều khiển <ArrowRight size={18} /></> : <><Loader2 size={18} className="login-spinner" /> Đang xác thực...</>}
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
