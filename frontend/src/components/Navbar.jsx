import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import KeyboardHelpModal from './KeyboardHelpModal'
import ChangePasswordModal from './ChangePasswordModal'
import ThemeToggle from './ThemeToggle'
import {
  BarChart2,
  BookOpen,
  Coffee,
  GraduationCap,
  Keyboard,
  KeyRound,
  LayoutDashboard,
  LayoutGrid,
  LogOut,
  Menu,
  Plus,
  Shield,
  Trophy,
  Users
} from 'lucide-react'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [showHelp, setShowHelp] = useState(false)
  const [showPasswordModal, setShowPasswordModal] = useState(false)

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

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const isActive = (path) => location.pathname === path
  const isDashboardPage = location.pathname === '/dashboard'
  const isAuthPage = ['/login', '/activate-account'].includes(location.pathname)
  const roleText = {
    teacher: 'Giảng viên',
    student: 'Sinh viên',
    admin: 'Quản trị viên'
  }
  const canManage = user?.role === 'teacher' || user?.role === 'admin'

  const dashboardLinks = (
    <>
      {user?.role === 'admin' ? (
        <>
          <NavLink
            to="/dashboard"
            end
            className={({ isActive }) => `nav-item ${isActive && !location.search.includes('tab=admin_center') ? 'is-active' : ''}`}
          >
            <LayoutGrid size={16} /> Tổng quan
          </NavLink>
          <NavLink
            to="/dashboard?tab=admin_center"
            className={() => `nav-item ${(location.pathname === '/dashboard' && location.search.includes('tab=admin_center')) || location.pathname === '/admin/users' ? 'is-active' : ''}`}
          >
            <Shield size={16} /> Trung tâm quản trị
          </NavLink>
          <NavLink to="/classrooms" className={({ isActive }) => `nav-item ${isActive ? 'is-active' : ''}`}>
            <GraduationCap size={16} /> Lớp học phần
          </NavLink>
          <NavLink to="/quizzes" className={({ isActive }) => `nav-item ${isActive ? 'is-active' : ''}`}>
            <BookOpen size={16} /> Kho đề thi
          </NavLink>
          <NavLink to="/proctoring" className={({ isActive }) => `nav-item ${isActive ? 'is-active' : ''}`}>
            <BarChart2 size={16} /> Giám sát toàn hệ thống
            <span className="nav-alert-dot" aria-label="Có bài nộp cần xem" />
          </NavLink>
          <NavLink to="/quick-practice" className={({ isActive }) => `nav-item ${isActive ? 'is-active' : ''}`}>
            <Coffee size={16} /> Ôn nhanh
          </NavLink>
          <NavLink to="/quiz/create" className={({ isActive }) => `nav-item ${isActive ? 'is-active' : ''}`}>
            <Plus size={16} /> Tạo đề
          </NavLink>
        </>
      ) : user?.role === 'teacher' ? (
        <>
          <NavLink to="/dashboard" end className={({ isActive }) => `nav-item ${isActive ? 'is-active' : ''}`}>
            <LayoutDashboard size={16} /> Tổng quan
          </NavLink>
          <NavLink to="/classrooms" className={({ isActive }) => `nav-item ${isActive ? 'is-active' : ''}`}>
            <GraduationCap size={16} /> Quản lý lớp học phần
          </NavLink>
          <NavLink to="/quizzes" className={({ isActive }) => `nav-item ${isActive ? 'is-active' : ''}`}>
            <BookOpen size={16} /> Kho đề thi
          </NavLink>
          <NavLink to="/proctoring" className={({ isActive }) => `nav-item ${isActive ? 'is-active' : ''}`}>
            <BarChart2 size={16} /> Giám sát gian lận
            <span className="nav-alert-dot" aria-label="Có bài nộp cần xem" />
          </NavLink>
          <NavLink to="/quick-practice" className={({ isActive }) => `nav-item ${isActive ? 'is-active' : ''}`}>
            <Coffee size={16} /> Ôn nhanh
          </NavLink>
          <NavLink to="/quiz/create" className={({ isActive }) => `nav-item ${isActive ? 'is-active' : ''}`}>
            <Plus size={16} /> Tạo đề
          </NavLink>
        </>
      ) : (
        <>
          <NavLink to="/dashboard" end className={({ isActive }) => `nav-item ${isActive ? 'is-active' : ''}`}>
            <LayoutDashboard size={16} /> Trang chủ
          </NavLink>
          <NavLink to="/classrooms" className={({ isActive }) => `nav-item ${isActive ? 'is-active' : ''}`}>
            <GraduationCap size={16} /> Lớp học phần
          </NavLink>
          <NavLink to="/quizzes" className={({ isActive }) => `nav-item ${isActive ? 'is-active' : ''}`}>
            <BookOpen size={16} /> Kho đề thi
          </NavLink>
          <NavLink to="/quick-practice" className={({ isActive }) => `nav-item ${isActive ? 'is-active' : ''}`}>
            <Coffee size={16} /> Ôn nhanh
          </NavLink>
          <NavLink to="/my-results" className={({ isActive }) => `nav-item ${isActive ? 'is-active' : ''}`}>
            <Trophy size={16} /> Kết quả
          </NavLink>
        </>
      )}
    </>
  )

  return (
    <>
      <nav className={`site-nav sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-xl dark:border-white/10 dark:bg-[var(--card-bg)] ${isDashboardPage ? 'dashboard-nav' : ''} ${isAuthPage ? 'auth-nav' : ''}`}>
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6">
        <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="DUTQuiz - Trang chủ">
          <img src="/images/dutquiz-logo.png" alt="" className="h-9 w-9 rounded-xl object-cover shadow-sm" />
          <span className="text-lg font-bold tracking-tight text-brand-600">DUTQuiz</span>
        </Link>

        {user && (
          <div className="hidden items-center gap-1 lg:flex">
            {dashboardLinks}
          </div>
        )}

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />
          <button
            onClick={() => setShowHelp(true)}
            className="hidden rounded-xl border border-slate-200 p-2 text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/5 sm:inline-flex"
            title="Hướng dẫn phím tắt (?)"
            aria-label="Hướng dẫn phím tắt"
          >
            <Keyboard size={16} />
          </button>

          {user ? (
            <div className="hidden items-center gap-2 border-l border-slate-200 pl-3 dark:border-white/10 sm:flex">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-50 text-sm font-bold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                {user.name ? user.name[0].toUpperCase() : 'U'}
              </span>
              <span className="hidden max-w-36 lg:block">
                <span className="block truncate text-xs font-semibold text-slate-900 dark:text-white">{user.name}</span>
                <span className="mt-0.5 block text-[11px] text-slate-500 dark:text-slate-400">{roleText[user.role] || user.role}</span>
              </span>
              <button
                onClick={() => setShowPasswordModal(true)}
                className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-brand-600 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-brand-400"
                title="Đổi mật khẩu"
                aria-label="Đổi mật khẩu"
              >
                <KeyRound size={16} />
              </button>
              <button
                onClick={handleLogout}
                className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-red-50 hover:text-red-700 dark:text-slate-400 dark:hover:bg-red-500/10"
                title="Đăng xuất"
                aria-label="Đăng xuất"
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Link to="/login" className="btn-primary rounded-xl px-4 py-2 text-sm">Đăng nhập</Link>
            </div>
          )}

          <details className="relative xl:hidden">
            <summary className="grid h-10 w-10 cursor-pointer list-none place-items-center rounded-xl border border-slate-200 text-slate-700 dark:border-white/10 dark:text-slate-200">
              <Menu size={19} />
              <span className="sr-only">Mở menu</span>
            </summary>
            <div className="absolute right-0 top-12 z-50 grid w-[min(90vw,320px)] gap-1 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl dark:border-white/10 dark:bg-[var(--card-bg)]">
              {user ? (
                <>
                  <div className={isDashboardPage ? 'dashboard-mobile-links-hidden' : ''}>{dashboardLinks}</div>
                  <div className="my-1 border-t border-slate-200 pt-2 dark:border-white/10">
                    <span className="block px-3 py-1 text-sm font-semibold text-slate-900 dark:text-white">{user.name}</span>
                    <span className="block px-3 pb-2 text-xs text-slate-500 dark:text-slate-400">{roleText[user.role] || user.role}</span>
                    <button
                      onClick={(e) => {
                        e.currentTarget.closest('details')?.removeAttribute('open')
                        setShowPasswordModal(true)
                      }}
                      className="mobile-nav-item w-full text-left"
                    >
                      <KeyRound size={16} /> Đổi mật khẩu
                    </button>
                    <button onClick={handleLogout} className="mobile-nav-item w-full text-left text-red-700 dark:text-red-400">
                      <LogOut size={16} /> Đăng xuất
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <Link to="/login" className="mobile-nav-item"><Users size={16} /> Đăng nhập</Link>
                  <Link to="/#features" className="mobile-nav-item"><BookOpen size={16} /> Tính năng</Link>
                </>
              )}
            </div>
          </details>
        </div>
      </div>

      </nav>

      <KeyboardHelpModal isOpen={showHelp} onClose={() => setShowHelp(false)} />
      <ChangePasswordModal isOpen={showPasswordModal} onClose={() => setShowPasswordModal(false)} />
    </>
  )
}
