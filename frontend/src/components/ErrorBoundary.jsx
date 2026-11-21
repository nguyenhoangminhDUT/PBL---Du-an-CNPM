import React from 'react'
import { AlertCircle, RefreshCw, Home } from 'lucide-react'

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('DUTQuiz Uncaught UI Error:', error, errorInfo)
  }

  handleReload = () => {
    window.location.reload()
  }

  handleGoHome = () => {
    window.location.href = '/dashboard'
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50 dark:bg-[var(--page-bg)] text-slate-800 dark:text-white">
          <div className="card max-w-lg w-full text-center p-8 border border-red-200 dark:border-red-500/20 shadow-2xl">
            <div className="w-16 h-16 rounded-3xl bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400 mx-auto flex items-center justify-center mb-5 border border-red-200 dark:border-red-500/30">
              <AlertCircle size={32} />
            </div>
            
            <h2 className="font-display font-bold text-2xl text-slate-900 dark:text-white">
              Đã Xảy Ra Sự Cố Hiển Thị
            </h2>
            
            <p className="text-slate-600 dark:text-white/70 text-sm mt-3 leading-relaxed">
              Trang web gặp sự cố kết nối hoặc lỗi xử lý giao diện tạm thời. Toàn bộ tiến trình làm bài đã lưu của bạn vẫn được bảo vệ an toàn trên hệ thống.
            </p>

            {this.state.error?.message && (
              <div className="mt-4 p-3 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-500/30 rounded-xl text-left text-xs font-mono text-red-700 dark:text-red-300 overflow-x-auto">
                {this.state.error.message}
              </div>
            )}

            <div className="flex gap-3 mt-6 justify-center">
              <button
                type="button"
                onClick={this.handleReload}
                className="btn-primary py-2.5 px-5 text-xs flex items-center justify-center gap-2"
              >
                <RefreshCw size={14} />
                <span>Tải Lại Trang</span>
              </button>

              <button
                type="button"
                onClick={this.handleGoHome}
                className="btn-secondary py-2.5 px-5 text-xs flex items-center justify-center gap-2"
              >
                <Home size={14} />
                <span>Về Trang Chủ</span>
              </button>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
