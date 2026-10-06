import { useState, useRef, useEffect } from 'react'
import { useTheme } from '../context/ThemeContext'
import { Sun, Moon, Laptop, Check } from 'lucide-react'

export default function ThemeToggle({ className = '' }) {
  const { theme, setTheme, isDark, toggleTheme } = useTheme()
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const options = [
    { id: 'light', label: 'Giao diện Sáng', icon: Sun, color: 'text-amber-500' },
    { id: 'dark', label: 'Giao diện Tối', icon: Moon, color: 'text-amber-300' },
    { id: 'system', label: 'Theo Hệ Thống', icon: Laptop, color: 'text-slate-400' }
  ]

  // Icon hiển thị chuẩn xác theo trạng thái thực tế hiện tại:
  // - Sáng (hoặc hệ thống đang sáng): Hiển thị Mặt trời ☀️
  // - Tối (hoặc hệ thống đang tối): Hiển thị Mặt trăng 🌙
  const CurrentIcon = isDark ? Moon : Sun

  // Xử lý chuyển đổi nhanh khi click nút chính
  const handleQuickToggle = () => {
    if (theme === 'system') {
      // Nếu đang ở hệ thống, đổi sang chế độ ngược với hệ thống
      setTheme(isDark ? 'light' : 'dark')
    } else {
      toggleTheme()
    }
  }

  return (
    <div className={`relative inline-flex items-center ${className}`} ref={menuRef}>
      {/* Nút bấm chuyển đổi nhanh */}
      <button
        type="button"
        onClick={handleQuickToggle}
        className={`p-2 rounded-xl transition-all duration-200 border flex items-center justify-center gap-1.5 ${
          isDark
            ? 'bg-slate-800/80 hover:bg-slate-800 text-amber-300 border-white/10 hover:border-amber-300/30'
            : 'bg-amber-50/80 hover:bg-amber-100 text-amber-600 border-amber-200/80 hover:border-amber-300 shadow-sm'
        }`}
        title={`Đang hiển thị: ${isDark ? 'Giao diện Tối (Bấm để chuyển Sáng)' : 'Giao diện Sáng (Bấm để chuyển Tối)'} ${theme === 'system' ? '• Đồng bộ Hệ thống' : ''}`}
        aria-label="Chuyển đổi giao diện Sáng / Tối"
      >
        <CurrentIcon
          size={16}
          className={`transition-transform duration-300 ${
            isDark
              ? 'text-amber-300 rotate-0 hover:-rotate-12'
              : 'text-amber-500 rotate-0 hover:rotate-45'
          }`}
        />
        {theme === 'system' && (
          <span className="w-1.5 h-1.5 rounded-full bg-brand-500 absolute top-1 right-1" title="Theo hệ thống" />
        )}
      </button>

      {/* Nút mở rộng tùy chọn chi tiết 3 chế độ */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          setIsOpen(o => !o)
        }}
        className={`p-1 -ml-1 rounded-r-lg text-[10px] transition-colors ${
          isDark
            ? 'text-white/40 hover:text-white'
            : 'text-slate-400 hover:text-slate-700'
        }`}
        title="Tùy chọn chi tiết (Sáng / Tối / Hệ thống)"
        aria-label="Mở rộng tùy chọn giao diện"
      >
        <span className="sr-only">Tùy chọn</span>
        ▾
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-48 rounded-2xl modal-card p-1.5 shadow-xl z-50 animate-scale-in">
          <div className="text-[10px] uppercase tracking-wider font-semibold px-2.5 py-1.5 text-slate-500 dark:text-white/40 border-b border-slate-200 dark:border-white/8 mb-1">
            Chế độ giao diện
          </div>
          {options.map(({ id, label, icon: Icon, color }) => {
            const isSelected = theme === id
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setTheme(id)
                  setIsOpen(false)
                }}
                className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs font-medium transition-all ${
                  isSelected
                    ? 'bg-brand-500/15 text-brand-600 dark:text-brand-300 font-semibold'
                    : 'text-slate-700 dark:text-white/70 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Icon size={14} className={color} />
                  <span>{label}</span>
                </div>
                {isSelected && <Check size={13} className="text-brand-600 dark:text-brand-400" />}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
