import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import { Loader2, AlertCircle, ArrowLeft } from 'lucide-react'
import api from '../api'
import { useAuth } from '../context/AuthContext'

export default function MicrosoftCallback() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const [status, setStatus] = useState('processing') // 'processing' | 'error' | 'success'
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    const code = searchParams.get('code')
    const error = searchParams.get('error')
    const errorDesc = searchParams.get('error_description')

    if (error) {
      setStatus('error')
      setErrorMessage(errorDesc || error || 'Quá trình xác thực trên Microsoft đã bị hủy hoặc từ chối.')
      return
    }

    if (!code) {
      setStatus('error')
      setErrorMessage('Không nhận được mã xác thực (Authorization Code) từ Microsoft.')
      return
    }

    const redirectUri = `${window.location.origin}/auth/microsoft/callback`

    api.post('/auth/microsoft/callback', { code, redirectUri })
      .then(res => {
        const { token } = res.data
        if (token) {
          localStorage.setItem('wg_token', token)
          api.defaults.headers.common['Authorization'] = `Bearer ${token}`
        }
        setStatus('success')
        // Tải lại trang hoặc chuyển hướng vào Dashboard
        window.location.href = '/dashboard'
      })
      .catch(err => {
        setStatus('error')
        const msg = err.response?.data?.message || err.message || 'Lỗi kết nối tới máy chủ xác thực DUTQuiz'
        setErrorMessage(msg)
      })
  }, [searchParams, navigate])

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-md w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-2xl p-8 shadow-xl text-center space-y-5">
        <div className="flex justify-center">
          <svg width="40" height="40" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="1" y="1" width="9" height="9" fill="#F25022"/>
            <rect x="11" y="1" width="9" height="9" fill="#7FBA00"/>
            <rect x="1" y="11" width="9" height="9" fill="#00A4EF"/>
            <rect x="11" y="11" width="9" height="9" fill="#FFB900"/>
          </svg>
        </div>

        {status === 'processing' && (
          <div className="space-y-3">
            <Loader2 size={32} className="animate-spin text-brand-600 dark:text-brand-400 mx-auto" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Đang xác thực với Microsoft Identity Platform...
            </h2>
            <p className="text-xs text-slate-600 dark:text-white/60 leading-relaxed">
              Hệ thống đang đối chiếu hồ sơ sinh viên từ Microsoft Graph API và khởi tạo phiên làm việc bảo mật. Vui lòng chờ trong giây lát.
            </p>
          </div>
        )}

        {status === 'success' && (
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto text-xl font-bold">
              ✓
            </div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Đăng nhập thành công!
            </h2>
            <p className="text-xs text-slate-600 dark:text-white/60">
              Đang chuyển hướng vào bảng điều khiển sinh viên...
            </p>
          </div>
        )}

        {status === 'error' && (
          <div className="space-y-4">
            <div className="w-10 h-10 rounded-full bg-rose-100 dark:bg-rose-500/20 text-rose-600 dark:text-rose-400 flex items-center justify-center mx-auto">
              <AlertCircle size={22} />
            </div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Xác thực Microsoft thất bại
            </h2>
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-500/20 text-xs text-rose-700 dark:text-rose-300 text-left whitespace-pre-wrap leading-relaxed">
              {errorMessage}
            </div>
            <Link
              to="/login"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-medium text-xs transition-colors w-full"
            >
              <ArrowLeft size={14} /> Quay lại trang đăng nhập
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
