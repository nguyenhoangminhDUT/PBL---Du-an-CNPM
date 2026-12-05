import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { X, Keyboard, CheckCircle2 } from 'lucide-react'

export default function KeyboardHelpModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === '?') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const shortcutSections = [
    {
      title: 'Điều hướng chung',
      items: [
        { key: '?', alt: 'Help', desc: 'Hiện hoặc ẩn bảng phím tắt này' },
        { key: 'Tab', alt: 'Shift+Tab', desc: 'Di chuyển giữa các nút, ô nhập và nội dung' },
        { key: 'Esc', alt: 'Escape', desc: 'Đóng cửa sổ đang mở hoặc hủy tìm kiếm' }
      ]
    },
    {
      title: 'Bảng điều khiển',
      items: [
        { key: '/', alt: '⌘K / Ctrl+K', desc: 'Nhảy nhanh đến ô tìm kiếm đề thi' },
        { key: '1, 2, 3', alt: 'Tabs', desc: 'Chuyển giữa đề thi, bảng điểm và mục khám phá' },
        { key: 'Enter', alt: 'Space', desc: 'Xem chi tiết đề thi đang chọn' }
      ]
    },
    {
      title: 'Phòng thi',
      items: [
        { key: '1, 2, 3, 4', alt: 'A, B, C, D', desc: 'Chọn phương án trả lời tương ứng' },
        { key: '↑, ↓', alt: 'Arrow', desc: 'Di chuyển chọn qua lại giữa các phương án A - D' },
        { key: '→ hoặc K', alt: 'N', desc: 'Chuyển sang câu hỏi kế tiếp' },
        { key: '← hoặc J', alt: 'P', desc: 'Quay lại câu hỏi phía trước (chế độ tiêu chuẩn)' },
        { key: 'S', alt: 'Skip', desc: 'Bỏ qua câu hỏi hiện tại để làm sau (Deferred Choices)' },
        { key: 'F', alt: 'Flag', desc: 'Gắn cờ / Bỏ cờ câu hỏi (Đánh dấu xem lại)' },
        { key: 'M', alt: 'Palette', desc: 'Bật / Tắt bảng lưới câu hỏi (Question Palette)' },
        { key: 'Z', alt: 'Zen Mode', desc: 'Bật / Tắt chế độ toàn màn hình tập trung (Focus Mode)' },
        { key: 'Enter', alt: 'Submit', desc: 'Mở hộp thoại kiểm tra & nộp bài thi' }
      ]
    }
  ]

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto p-4 bg-black/70 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="modal-card my-auto max-h-[90vh] overflow-y-auto max-w-xl w-full relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3.5 border-b dark:border-white/10 border-slate-200 mb-3.5">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-brand-500/20 text-brand-600 dark:text-brand-400">
              <Keyboard size={20} />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">Phím Tắt Điều Hướng Nhanh</h3>
              <p className="text-slate-500 dark:text-white/40 text-xs">Chuẩn tương tác Keyboard-Only (Designing Interfaces - Jenifer Tidwell)</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 dark:text-white/40 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
            title="Đóng"
          >
            <X size={18} />
          </button>
        </div>

        <div className="space-y-4 max-h-[62vh] overflow-y-auto pr-1">
          {shortcutSections.map((section, sIdx) => (
            <div key={sIdx} className="space-y-1.5">
              <h4 className="text-[11px] font-bold text-brand-600 dark:text-brand-400 uppercase tracking-wider px-1">
                {section.title}
              </h4>
              <div className="space-y-1.5">
                {section.items.map((s, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-2 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/15 transition-colors"
                  >
                    <div className="flex items-center gap-1.5">
                      <span className="kbd text-brand-600 dark:text-brand-400 font-bold">{s.key}</span>
                      {s.alt && <span className="text-slate-500 dark:text-white/40 text-[11px] font-mono">hoặc <span className="kbd text-[10px]">{s.alt}</span></span>}
                    </div>
                    <span className="text-slate-700 dark:text-white/80 text-xs text-right ml-2 font-medium">{s.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 pt-4 border-t border-slate-200 dark:border-white/10 flex items-center justify-between text-xs text-slate-500 dark:text-white/40">
          <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
            <CheckCircle2 size={13} /> Sẵn sàng điều hướng không cần chuột
          </span>
          <button
            onClick={onClose}
            className="btn-primary py-1.5 px-4 text-xs"
          >
            Đã hiểu (Esc)
          </button>
        </div>
      </div>
    </div>,
    document.body
  )
}
