import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Card, Input, Button } from '../components/ui'
import {
  ShieldAlert,
  ShieldCheck,
  KeyRound,
  Mail,
  Send,
  Eye,
  EyeOff,
  UserCheck,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Lock
} from 'lucide-react'

export default function ActivateAccount() {
  const { user, sendActivationOtp, completeActivation, logout } = useAuth()
  const navigate = useNavigate()

  const studentId = user?.studentId || user?.student_code || user?.username || ''
  const hasExistingName = Boolean(user?.name && user.name.trim().length > 0)

  const [fullName, setFullName] = useState(user?.name || '')
  const [email, setEmail] = useState(`${studentId}@sv1.dut.udn.vn`)
  const [otpCode, setOtpCode] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const [otpSent, setOtpSent] = useState(false)
  const [countdown, setCountdown] = useState(0)
  const [otpPreview, setOtpPreview] = useState('')

  const [loadingOtp, setLoadingOtp] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [successMsg, setSuccessMsg] = useState('')

  // Đếm ngược 60s sau khi gửi OTP
  useEffect(() => {
    let timer = null
    if (countdown > 0) {
      timer = setTimeout(() => setCountdown(c => c - 1), 1000)
    }
    return () => clearTimeout(timer)
  }, [countdown])

  // Xử lý gửi mã OTP
  const handleSendOtp = async () => {
    if (!email || !email.includes('@')) {
      setError('Vui lòng nhập địa chỉ email hợp lệ do nhà trường cấp')
      return
    }
    setError('')
    setSuccessMsg('')
    setLoadingOtp(true)
    try {
      const res = await sendActivationOtp(email)
      setOtpSent(true)
      setCountdown(60)
      setSuccessMsg(res.message || 'Mã OTP gồm 6 chữ số đã được gửi tới email của bạn.')
      if (res.otpPreview) {
        setOtpPreview(res.otpPreview)
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Lỗi khi gửi mã OTP')
    } finally {
      setLoadingOtp(false)
    }
  }

  // Xử lý hoàn tất kích hoạt
  const handleCompleteActivation = async (e) => {
    e.preventDefault()
    setError('')
    setSuccessMsg('')

    if (!hasExistingName && (!fullName || fullName.trim().split(/\s+/).length < 2)) {
      setError('Vui lòng điền đầy đủ Họ và tên (tối thiểu 2 từ, ví dụ: Nguyễn Văn An)')
      return
    }

    if (!otpCode || otpCode.trim().length !== 6) {
      setError('Vui lòng nhập đủ 6 chữ số của mã xác thực OTP')
      return
    }

    if (newPassword.length < 8) {
      setError('Mật khẩu mới phải có tối thiểu 8 ký tự')
      return
    }

    if (!/[A-Z]/.test(newPassword) || !/[a-z]/.test(newPassword) || !/[0-9]/.test(newPassword)) {
      setError('Mật khẩu mới phải chứa ít nhất 1 chữ hoa, 1 chữ thường và 1 chữ số')
      return
    }

    if (newPassword.trim() === studentId) {
      setError('Mật khẩu mới không được trùng với Mã số sinh viên')
      return
    }

    if (newPassword !== confirmPassword) {
      setError('Mật khẩu xác nhận không khớp')
      return
    }

    setSubmitting(true)
    try {
      await completeActivation({
        email,
        otpCode: otpCode.trim(),
        newPassword,
        fullName: hasExistingName ? undefined : fullName.trim()
      })
      navigate('/dashboard', { replace: true })
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Kích hoạt tài khoản không thành công')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 sm:p-6 text-slate-100">
      <div className="w-full max-w-lg space-y-6 animate-fade-in">
        {/* Header Badge */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold tracking-wide uppercase">
            <ShieldAlert size={14} className="animate-pulse" />
            <span>Kích Hoạt Tài Khoản Lần Đầu (Bảo Mật Bắt Buộc)</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Thiết Lập Mật Khẩu Cá Nhân
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto">
            Tài khoản sinh viên của bạn được tạo tự động từ danh sách lớp học phần. Vui lòng xác thực email và đổi mật khẩu mới để bảo vệ tài khoản khi thi trực tuyến.
          </p>
        </div>

        {/* Card Form */}
        <Card className="bg-slate-800/90 border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-md space-y-5">
          {error && (
            <div className="bg-rose-500/10 border border-rose-500/20 rounded-2xl p-3.5 text-rose-300 text-xs sm:text-sm flex items-start gap-2.5">
              <AlertCircle size={18} className="shrink-0 text-rose-400 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {successMsg && (
            <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-3.5 text-emerald-300 text-xs sm:text-sm flex items-start gap-2.5">
              <CheckCircle2 size={18} className="shrink-0 text-emerald-400 mt-0.5" />
              <div className="space-y-1">
                <p>{successMsg}</p>
                {otpPreview && (
                  <p className="font-mono text-amber-300 text-xs bg-amber-500/10 px-2 py-1 rounded inline-block">
                    Mã OTP thử nghiệm (Dev Mode): <strong>{otpPreview}</strong>
                  </p>
                )}
              </div>
            </div>
          )}

          <form onSubmit={handleCompleteActivation} className="space-y-4 text-xs sm:text-sm">
            {/* MSSV (Read-only) */}
            <div>
              <label className="block text-slate-400 font-medium mb-1">
                Mã số sinh viên (MSSV) <span className="text-slate-500">(Cố định từ lớp)</span>
              </label>
              <div className="relative">
                <Input
                  type="text"
                  readOnly
                  value={studentId}
                  className="bg-slate-900/60 border-white/10 text-brand-400 font-mono font-bold cursor-not-allowed pl-3.5"
                />
                <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs bg-brand-500/20 text-brand-300 px-2 py-0.5 rounded font-mono">
                  DUT-ID
                </span>
              </div>
            </div>

            {/* Họ và tên */}
            <div>
              <label className="block text-slate-400 font-medium mb-1">
                Họ và tên sinh viên {hasExistingName ? '(Đã xác thực)' : <span className="text-rose-400">*</span>}
              </label>
              <Input
                type="text"
                readOnly={hasExistingName}
                required
                placeholder="Nhập họ và tên đầy đủ (Ví dụ: Nguyễn Văn An)"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className={`w-full ${hasExistingName ? 'bg-slate-900/60 border-white/10 text-white cursor-not-allowed' : 'bg-slate-900 border-white/20 text-white'}`}
              />
            </div>

            {/* Email trường cấp + Gửi OTP */}
            <div>
              <label className="block text-slate-400 font-medium mb-1">
                Email trường cấp (@sv1.dut.udn.vn) <span className="text-rose-400">*</span>
              </label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-900 border-white/15 text-white font-mono pl-9"
                  />
                  <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                </div>
                <Button
                  type="button"
                  onClick={handleSendOtp}
                  disabled={loadingOtp || countdown > 0}
                  className="shrink-0 bg-brand-600 hover:bg-brand-700 text-white font-medium text-xs px-3.5 py-2 rounded-xl flex items-center gap-1.5 disabled:opacity-50"
                >
                  {loadingOtp ? (
                    <Loader2 size={14} className="animate-spin" />
                  ) : countdown > 0 ? (
                    <span>Gửi lại ({countdown}s)</span>
                  ) : (
                    <>
                      <Send size={14} />
                      <span>{otpSent ? 'Gửi lại mã' : 'Nhận mã OTP'}</span>
                    </>
                  )}
                </Button>
              </div>
            </div>

            {/* Ô nhập mã OTP 6 số */}
            <div>
              <label className="block text-slate-400 font-medium mb-1">
                Mã xác thực OTP (6 chữ số) <span className="text-rose-400">*</span>
              </label>
              <Input
                type="text"
                maxLength={6}
                required
                placeholder="Nhập 6 số gửi về email"
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                className="w-full bg-slate-900 border-white/15 text-white font-mono text-center tracking-[0.5em] text-lg font-bold placeholder:tracking-normal placeholder:font-normal placeholder:text-xs"
              />
            </div>

            {/* Mật khẩu mới */}
            <div>
              <label className="block text-slate-400 font-medium mb-1">
                Mật khẩu mới bảo mật <span className="text-rose-400">*</span>
              </label>
              <div className="relative">
                <Input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="Tối thiểu 8 ký tự, có hoa, thường và số"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full bg-slate-900 border-white/15 text-white pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(s => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                Điều kiện: Ít nhất 8 ký tự, chứa cả chữ hoa, chữ thường và chữ số, không trùng MSSV.
              </p>
            </div>

            {/* Xác nhận mật khẩu */}
            <div>
              <label className="block text-slate-400 font-medium mb-1">
                Xác nhận mật khẩu mới <span className="text-rose-400">*</span>
              </label>
              <Input
                type={showPassword ? 'text' : 'password'}
                required
                placeholder="Nhập lại mật khẩu mới"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full bg-slate-900 border-white/15 text-white"
              />
            </div>

            {/* Nút hành động */}
            <div className="pt-3 space-y-2.5">
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white font-bold text-sm shadow-lg shadow-brand-500/25 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {submitting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>Đang xác thực & kích hoạt...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck size={18} />
                    <span>Kích Hoạt Tài Khoản & Bắt Đầu Ngay</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={logout}
                className="w-full py-2 text-xs text-slate-400 hover:text-slate-200 transition-colors"
              >
                ← Đăng xuất để dùng tài khoản khác
              </button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  )
}
