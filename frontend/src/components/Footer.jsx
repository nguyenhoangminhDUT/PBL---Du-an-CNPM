import { Link } from 'react-router-dom'
import { BookOpen } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="site-footer mt-12 bg-[var(--card-bg)]">
      <div className="mx-auto flex max-w-[1160px] flex-col gap-3 px-4 py-6 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6">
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
