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
    { id: 'dark', label: 'Giao diện Tối', icon: Moon, color: 'text-brand-400' },
    { id: 'system', label: 'Theo Hệ Thống', icon: Laptop, color: 'text-slate-400' }
  ]

  return (
    <div className={`relative inline-block ${className}`} ref={menuRef}>
      <button
        type="button"
        onClick={() => setIsOpen(o => !o)}
        className={`p-2 rounded-xl transition-all duration-200 border flex items-center justify-center gap-1.5 ${
          isDark
            ? 'bg-white/5 hover:bg-white/10 text-amber-300 border-white/10 hover:border-white/20'
            : 'bg-slate-100 hover:bg-slate-200 text-amber-600 border-slate-200 hover:border-slate-300 shadow-sm'
        }`}
        title={`Chế độ hiển thị: ${theme === 'dark' ? 'Tối' : theme === 'light' ? 'Sáng' : 'Hệ thống'} (Bấm để tùy chọn)`}
        aria-label="Tùy chọn giao diện Sáng / Tối"
      >
        {isDark ? (
          <Sun size={15} className="transition-transform duration-300 rotate-0 hover:rotate-45" />
        ) : (
          <Moon size={15} className="transition-transform duration-300 -rotate-12 hover:rotate-0" />
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 rounded-2xl modal-card p-1.5 shadow-xl z-50 animate-scale-in">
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
