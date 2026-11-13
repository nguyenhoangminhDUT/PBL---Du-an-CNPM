import { Link, useLocation } from 'react-router-dom'
import { BookOpen } from 'lucide-react'

export default function Footer() {
  const { pathname } = useLocation()
  const isDashboardPage = pathname === '/dashboard'
  const isAuthPage = ['/login', '/register'].includes(pathname)

  return (
    <footer className={`site-footer mt-12 bg-[var(--card-bg)] ${isDashboardPage ? 'dashboard-footer' : ''} ${isAuthPage ? 'auth-footer' : ''}`}>
      <div className={`mx-auto flex flex-col gap-3 px-4 py-6 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6 ${isDashboardPage ? 'max-w-[1440px]' : 'max-w-[1160px]'}`}>
        <Link to="/" className="inline-flex items-center gap-2 font-semibold text-brand-600">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-brand-600 text-white">
            <BookOpen size={15} />
          </span>
          DUTQuiz
        </Link>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Nền tảng ôn thi và tạo đề trắc nghiệm dành cho sinh viên, giảng viên.
        </p>
      </div>
    </footer>
  )
}
