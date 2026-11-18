import { useState, useEffect } from 'react'
import { CheckCircle2, XCircle, ChevronUp, ChevronDown, Filter } from 'lucide-react'

/**
 * Annotated Scrollbar Component (Tidwell - Designing Interfaces 2nd Edition, tr. 124 / Slide 24-25)
 * Cung cấp một thanh chỉ báo có chú thích màu sắc chạy dọc theo không gian cuộn lớn của bài thi.
 * Cho phép thí sinh và giảng viên nhận diện nhanh vị trí các câu đúng (xanh) và sai (đỏ),
 * click để nhảy thẳng (jump scroll) đến vị trí câu hỏi mong muốn mà không phải cuộn mò mẫm.
 *
 * @param {Array<{ isCorrect: boolean, originalIndex?: number, question?: string, questionType?: string }>} items - Danh sách các câu hỏi đang hiển thị
 * @param {string} prefixId - Tiền tố id phần tử DOM của câu hỏi (mặc định: 'review-question-')
 * @param {Function} onFilterWrong - Hàm lọc chỉ xem câu sai (tùy chọn)
 * @param {boolean} onlyWrongFilter - Trạng thái lọc chỉ câu sai
 * @param {number} totalCount - Tổng số câu hỏi của đề thi (để thống kê đầy đủ)
 */
export default function AnnotatedScrollbar({
  items = [],
  prefixId = 'review-question-',
  onFilterWrong,
  onlyWrongFilter = false,
  totalCount
}) {
  const [activeIdx, setActiveIdx] = useState(0)
  const [hoveredIdx, setHoveredIdx] = useState(null)

  const correctCount = items.filter(x => x.isCorrect).length
  const wrongCount = items.filter(x => !x.isCorrect).length

  // Theo dõi vị trí cuộn để làm sáng câu hỏi đang nằm trong viewport
  useEffect(() => {
    if (!items.length) return

    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight / 3
      let closestIdx = 0
      let minDistance = Infinity

      items.forEach((item, idx) => {
        const targetId = item.originalIndex !== undefined ? item.originalIndex : idx
        const el = document.getElementById(`${prefixId}${targetId}`)
        if (el) {
          const top = el.offsetTop
          const dist = Math.abs(top - scrollPos)
          if (dist < minDistance) {
            minDistance = dist
            closestIdx = idx
          }
        }
      })
      setActiveIdx(closestIdx)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [items, prefixId])

  // Cuộn mượt tới câu hỏi tương ứng và tạo hiệu ứng viền chớp sáng
  const scrollToQuestion = (targetId) => {
    const el = document.getElementById(`${prefixId}${targetId}`)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      el.classList.add('ring-4', 'ring-brand-500', 'transition-all', 'duration-500')
      setTimeout(() => {
        el.classList.remove('ring-4', 'ring-brand-500')
      }, 1200)
    }
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const scrollToBottom = () => {
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })
  }

  if (!items || items.length === 0) return null

  return (
    <aside
      aria-label="Annotated Scrollbar Navigation Minimap"
      className="fixed right-3 top-28 z-40 hidden md:flex flex-col items-center bg-white/95 dark:bg-slate-900/95 backdrop-blur-md p-2 rounded-2xl border border-slate-200 dark:border-white/10 shadow-xl select-none w-14 transition-all"
    >
      {/* Nút cuộn lên đỉnh */}
      <button
        onClick={scrollToTop}
        className="p-1 rounded-lg text-slate-400 hover:text-brand-600 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors mb-1"
        title="Cuộn lên đầu trang"
      >
        <ChevronUp size={16} />
      </button>

      {/* Thống kê nhanh đúng / sai */}
      <div className="flex flex-col items-center gap-1 my-1 text-[11px] font-bold">
        <span className="flex items-center gap-0.5 text-emerald-600 dark:text-emerald-400" title={`${correctCount} câu đúng`}>
          <CheckCircle2 size={12} /> {correctCount}
        </span>
        <span className="flex items-center gap-0.5 text-rose-600 dark:text-rose-400" title={`${wrongCount} câu sai`}>
          <XCircle size={12} /> {wrongCount}
        </span>
      </div>

      {/* Nút lọc nhanh chỉ xem câu sai */}
      {onFilterWrong && (
        <button
          onClick={onFilterWrong}
          className={`p-1 rounded-lg my-1 transition-all text-[11px] flex items-center justify-center ${
            onlyWrongFilter
              ? 'bg-rose-500 text-white shadow-sm ring-2 ring-rose-400/30'
              : 'text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10'
          }`}
          title={onlyWrongFilter ? 'Đang lọc câu sai (Nhấn để xem tất cả)' : 'Lọc chỉ xem các câu sai'}
        >
          <Filter size={13} />
        </button>
      )}

      {/* Vạch ngăn cách */}
      <div className="w-8 h-px bg-slate-200 dark:bg-white/10 my-1" />

      {/* Dải vạch màu chú thích cho từng câu hỏi (Annotated Track) */}
      <div className="flex flex-col items-center gap-1.5 py-1 max-h-[55vh] overflow-y-auto no-scrollbar relative">
        {items.map((item, idx) => {
          const isCorrect = item.isCorrect
          const targetId = item.originalIndex !== undefined ? item.originalIndex : idx
          const displayNum = targetId + 1
          const isActive = activeIdx === idx
          const isHovered = hoveredIdx === idx

          return (
            <div
              key={targetId}
              className="relative group flex items-center justify-center cursor-pointer py-0.5"
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              onClick={() => scrollToQuestion(targetId)}
            >
              {/* Vạch màu chỉ thị trạng thái câu */}
              <div
                className={`transition-all rounded-full ${
                  isActive
                    ? 'w-7 h-2.5 ring-2 ring-brand-500 shadow-md scale-110'
                    : 'w-5 h-1.5 hover:w-6 hover:h-2 opacity-80 hover:opacity-100'
                } ${
                  isCorrect
                    ? 'bg-emerald-500 dark:bg-emerald-400'
                    : 'bg-rose-500 dark:bg-rose-400'
                }`}
              />

              {/* Tooltip chú thích hiện khi rê chuột */}
              {isHovered && (
                <div className="absolute right-10 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg bg-slate-900 text-white dark:bg-white dark:text-slate-900 text-xs font-semibold whitespace-nowrap shadow-xl z-50 pointer-events-none flex items-center gap-1.5 animate-fade-in">
                  <span>Câu {displayNum}:</span>
                  <span className={isCorrect ? 'text-emerald-400 dark:text-emerald-600 font-bold' : 'text-rose-400 dark:text-rose-600 font-bold'}>
                    {isCorrect ? 'Đúng ✓' : 'Sai ✕'}
                  </span>
                  <span className="text-[10px] opacity-70">(Nhấn để tới)</span>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Vạch ngăn cách */}
      <div className="w-8 h-px bg-slate-200 dark:bg-white/10 my-1" />

      {/* Nút cuộn xuống đáy */}
      <button
        onClick={scrollToBottom}
        className="p-1 rounded-lg text-slate-400 hover:text-brand-600 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors mt-1"
        title="Cuộn xuống cuối trang"
      >
        <ChevronDown size={16} />
      </button>
    </aside>
  )
}
