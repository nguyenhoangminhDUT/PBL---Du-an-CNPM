import { useEffect } from 'react'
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

  const shortcuts = [
    { key: '1, 2, 3, 4', alt: 'A, B, C, D', desc: 'Chọn nhanh phương án trả lời tương ứng' },
    { key: '→ hoặc K', alt: 'N / Space', desc: 'Chuyển sang câu hỏi kế tiếp' },
    { key: '← hoặc J', alt: 'P', desc: 'Quay lại câu hỏi phía trước' },
    { key: 'F', alt: 'Flag', desc: 'Gắn cờ / Bỏ gắn cờ câu hỏi (Đánh dấu xem lại sau)' },
    { key: 'M', alt: 'Menu', desc: 'Đóng / Mở bảng lưới danh mục câu hỏi (Question Palette)' },
    { key: 'Z', alt: 'Zen', desc: 'Bật / Tắt chế độ làm bài toàn màn hình tập trung (Focus Mode)' },
    { key: 'Enter', alt: 'Submit', desc: 'Mở hộp thoại kiểm tra & nộp bài thi' },
    { key: '?', alt: 'Help', desc: 'Đóng / Mở bảng hướng dẫn phím tắt này' },
    { key: 'Esc', alt: 'Close', desc: 'Đóng các hộp thoại thông báo' }
  ]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div
        className="modal-card max-w-lg w-full relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b dark:border-white/10 border-slate-200 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-brand-500/20 text-brand-600 dark:text-brand-400">
              <Keyboard size={20} />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">Phím Tắt Điều Hướng Nhanh</h3>
              <p className="text-slate-500 dark:text-white/40 text-xs">Thao tác 100% bằng bàn phím (Keyboard-Only Interaction)</p>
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

        <div className="space-y-2.5 max-h-[60vh] overflow-y-auto pr-1">
          {shortcuts.map((s, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/15 transition-colors"
            >
              <div className="flex items-center gap-2">
                <span className="kbd text-brand-600 dark:text-brand-400 font-bold">{s.key}</span>
                {s.alt && <span className="text-slate-500 dark:text-white/40 text-xs font-mono">hoặc <span className="kbd">{s.alt}</span></span>}
              </div>
              <span className="text-slate-700 dark:text-white/80 text-xs text-right ml-2 font-medium">{s.desc}</span>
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
    </div>
  )
}
