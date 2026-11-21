import { Link, useLocation } from 'react-router-dom'
import { ChevronRight, Home } from 'lucide-react'

/**
 * Breadcrumbs Component (Tidwell - Designing Interfaces 2nd Edition, tr. 121 / Slide 22-23)
 * Biển chỉ đường phân cấp giúp người dùng xác định rõ vị trí hiện tại và dễ dàng quay về các cấp cha.
 * 
 * @param {Array<{ label: string, to?: string, icon?: any, current?: boolean }>} items - Danh sách các nút phân cấp
 * @param {string} className - Lớp CSS bổ sung
 */
export default function Breadcrumbs({ items, className = '' }) {
  const location = useLocation()

  // Nếu không truyền items thủ công, tự động suy luận từ pathname
  const pathnames = location.pathname.split('/').filter(x => x)

  const defaultItems = [
    { label: 'Trang chủ', to: '/dashboard', icon: Home }
  ]

  let resolvedItems = items

  if (!resolvedItems || resolvedItems.length === 0) {
    if (pathnames[0] === 'classrooms') {
      defaultItems.push({ label: 'Lớp học phần', to: '/classrooms', current: pathnames.length === 1 })
      if (pathnames.length > 1) {
        defaultItems.push({ label: 'Chi tiết lớp học phần', current: true })
      }
    } else if (pathnames[0] === 'quizzes') {
      defaultItems.push({ label: 'Kho đề thi', current: true })
    } else if (pathnames[0] === 'proctoring') {
      defaultItems.push({ label: 'Giám sát gian lận', current: true })
    } else if (pathnames[0] === 'quick-practice') {
      defaultItems.push({ label: 'Ôn nhanh', current: true })
    } else if (pathnames[0] === 'create-quiz') {
      defaultItems.push({ label: 'Kho đề thi', to: '/quizzes' })
      defaultItems.push({ label: 'Tạo đề thi mới', current: true })
    } else if (pathnames[0] === 'quiz') {
      if (pathnames[1] === 'create') {
        defaultItems.push({ label: 'Kho đề thi', to: '/quizzes' })
        defaultItems.push({ label: 'Tạo đề thi mới', current: true })
      } else if (pathnames[1] === 'edit') {
        defaultItems.push({ label: 'Kho đề thi', to: '/quizzes' })
        defaultItems.push({ label: 'Chỉnh sửa đề thi', current: true })
      } else if (pathnames[1] === 'play') {
        defaultItems.push({ label: 'Kho đề thi', to: '/quizzes' })
        defaultItems.push({ label: 'Phòng thi trực tuyến', current: true })
      } else if (pathnames[1] === 'results') {
        defaultItems.push({ label: 'Lịch sử thi', to: '/my-results' })
        defaultItems.push({ label: 'Kết quả bài thi & Phổ điểm', current: true })
      }
    } else if (pathnames[0] === 'my-results') {
      defaultItems.push({ label: 'Kết quả của tôi', current: true })
    } else if (pathnames[0] === 'admin') {
      defaultItems.push({ label: 'Trung tâm quản trị', current: true })
    }
    resolvedItems = defaultItems
  }

  if (resolvedItems.length <= 1) return null

  return (
    <nav
      aria-label="Breadcrumb"
      className={`flex items-center text-xs font-medium text-slate-500 dark:text-white/60 mb-4 overflow-x-auto py-1 ${className}`}
    >
      <ol className="flex items-center gap-1.5 flex-nowrap whitespace-nowrap">
        {resolvedItems.map((item, index) => {
          const isLast = index === resolvedItems.length - 1 || item.current
          const Icon = item.icon

          return (
            <li key={index} className="flex items-center gap-1.5">
              {index > 0 && (
                <ChevronRight size={13} className="text-slate-400 dark:text-white/30 shrink-0" />
              )}

              {isLast ? (
                <span
                  aria-current="page"
                  className="flex items-center gap-1.5 text-slate-900 dark:text-white font-bold cursor-default max-w-xs sm:max-w-md truncate"
                >
                  {Icon && <Icon size={14} className="shrink-0 text-brand-600 dark:text-brand-400" />}
                  <span className="truncate">{item.label}</span>
                </span>
              ) : item.to ? (
                <Link
                  to={item.to}
                  className="flex items-center gap-1.5 text-slate-600 hover:text-brand-600 dark:text-white/70 dark:hover:text-brand-400 transition-colors"
                >
                  {Icon && <Icon size={14} className="shrink-0" />}
                  <span>{item.label}</span>
                </Link>
              ) : (
                <span className="flex items-center gap-1.5 text-slate-600 dark:text-white/70">
                  {Icon && <Icon size={14} className="shrink-0" />}
                  <span>{item.label}</span>
                </span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
