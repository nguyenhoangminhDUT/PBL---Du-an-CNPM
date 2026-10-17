import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import KeyboardHelpModal from './KeyboardHelpModal'
import ChangePasswordModal from './ChangePasswordModal'
import ThemeToggle from './ThemeToggle'
import { LogOut, LayoutDashboard, Plus, Trophy, Zap, Keyboard, Users, KeyRound } from 'lucide-react'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [showHelp, setShowHelp] = useState(false)
  const [showPasswordModal, setShowPasswordModal] = useState(false)

  // KEYBOARD ONLY: Lắng nghe phím tắt '?' toàn hệ thống
  useEffect(() => {
    const handleGlobalKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target?.tagName)) return

      if (e.key === '?' || (e.shiftKey && e.key === '/')) {
        e.preventDefault()
        setShowHelp(prev => !prev)
      } else if (e.key === 'Escape') {
        setShowHelp(false)
        setShowPasswordModal(false)
      }
    }
    window.addEventListener('keydown', handleGlobalKeyDown)
    return () => window.removeEventListener('keydown', handleGlobalKeyDown)
  }, [])

  const handleLogout = () => { logout(); navigate('/') }

  const isActive = (path) => location.pathname === path

  const roleText = {
    teacher: 'Giảng viên',
    student: 'Sinh viên',
    admin: 'Quản trị viên'
  }

  return (
    <nav className="sticky top-0 z-50 border-b dark:border-white/8 border-slate-200 dark:bg-black/50 bg-white/85 backdrop-blur-xl transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center group-hover:bg-brand-500 transition-colors shadow-sm shadow-brand-500/30">
            <Zap size={16} className="text-white" fill="white" />
          </div>
          <span className="font-display font-bold text-lg dark:text-white text-slate-900 tracking-tight transition-colors">
            AI Exam Platform
          </span>
        </Link>

        {user ? (
          <div className="flex items-center gap-2">
            {/* Nav links */}
            <Link
              to="/dashboard"
              className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                isActive('/dashboard')
                  ? 'dark:bg-white/10 bg-slate-100 dark:text-white text-slate-900 font-semibold'
                  : 'dark:text-white/60 text-slate-600 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5'
              }`}
            >
              <LayoutDashboard size={14} />
              Bảng Điều Khiển
            </Link>

            {user.role === 'admin' && (
              <Link
                to="/admin/users"
                className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive('/admin/users')
                    ? 'dark:bg-white/10 bg-slate-100 dark:text-white text-slate-900 font-semibold'
                    : 'dark:text-white/60 text-slate-600 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5'
                }`}
              >
                <Users size={14} />
                Quản Trị Người Dùng
              </Link>
            )}

            {(user.role === 'teacher' || user.role === 'admin') && (
              <Link
                to="/quiz/create"
                className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive('/quiz/create')
                    ? 'dark:bg-white/10 bg-slate-100 dark:text-white text-slate-900 font-semibold'
                    : 'dark:text-white/60 text-slate-600 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5'
                }`}
              >
                <Plus size={14} />
                Tạo Đề Thi
              </Link>
            )}

            {(user.role === 'student' || user.role === 'admin') && (
              <Link
                to="/my-results"
                className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive('/my-results')
                    ? 'dark:bg-white/10 bg-slate-100 dark:text-white text-slate-900 font-semibold'
                    : 'dark:text-white/60 text-slate-600 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5'
                }`}
              >
                <Trophy size={14} />
                Kết Quả Của Tôi
              </Link>
            )}

            {/* Theme Toggle Button */}
            <ThemeToggle className="ml-1" />

            {/* Keyboard Help Button */}
            <button
              onClick={() => setShowHelp(true)}
              className="p-2 rounded-xl dark:text-white/50 text-slate-500 hover:text-slate-900 dark:hover:text-white dark:hover:bg-white/10 hover:bg-slate-100 transition-colors border dark:border-white/10 border-slate-200 flex items-center gap-1.5"
              title="Hướng dẫn phím tắt (?)"
            >
              <Keyboard size={15} />
              <span className="kbd text-[10px] hidden sm:inline-block">?</span>
            </button>

            {/* User chip */}
            <div className="flex items-center gap-2 ml-1 pl-2 border-l dark:border-white/10 border-slate-200">
              <div className="w-7 h-7 rounded-full bg-brand-600/20 border border-brand-500/30 flex items-center justify-center text-brand-500 text-xs font-bold">
                {user.name ? user.name[0].toUpperCase() : 'U'}
              </div>
              <div className="hidden sm:block">
                <p className="text-xs font-semibold dark:text-white text-slate-900 leading-none">{user.name}</p>
                <p className="text-[11px] dark:text-white/40 text-slate-500 mt-0.5">{roleText[user.role] || user.role}</p>
              </div>

              {/* Change password button */}
              <button
                onClick={() => setShowPasswordModal(true)}
                className="p-1.5 rounded-lg dark:text-white/40 text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors ml-1"
                title="Đổi mật khẩu"
              >
                <KeyRound size={14} />
              </button>

              {/* Logout button */}
              <button
                onClick={handleLogout}
                className="p-1.5 rounded-lg dark:text-white/40 text-slate-400 hover:text-red-500 hover:bg-red-500/10 transition-colors"
                title="Đăng xuất"
              >
                <LogOut size={14} />
              </button>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            {/* Keyboard Help Button (Guest) */}
            <button
              onClick={() => setShowHelp(true)}
              className="p-2 rounded-xl dark:text-white/50 text-slate-500 hover:text-slate-900 dark:hover:text-white dark:hover:bg-white/10 hover:bg-slate-100 transition-colors border dark:border-white/10 border-slate-200 flex items-center gap-1.5"
              title="Hướng dẫn phím tắt (?)"
            >
              <Keyboard size={15} />
              <span className="kbd text-[10px] hidden sm:inline-block">?</span>
            </button>
            <ThemeToggle />
            <Link to="/login" className="btn-secondary text-sm py-2 px-4">Đăng nhập</Link>
            <Link to="/register" className="btn-primary text-sm py-2 px-4">Đăng ký ngay</Link>
          </div>
        )}
      </div>

      <KeyboardHelpModal isOpen={showHelp} onClose={() => setShowHelp(false)} />
      <ChangePasswordModal isOpen={showPasswordModal} onClose={() => setShowPasswordModal(false)} />
    </nav>
  )
}
