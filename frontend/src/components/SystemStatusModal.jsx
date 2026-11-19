import { useEffect } from 'react'
import {
  Activity,
  Database,
  Layers,
  Cpu,
  ShieldCheck,
  CheckCircle2,
  X,
  Zap,
  Server,
  Sparkles
} from 'lucide-react'

export default function SystemStatusModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-3xl p-6 sm:p-7 max-w-xl w-full shadow-2xl space-y-5 text-slate-700 dark:text-white/80 animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3.5 border-b border-slate-100 dark:border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
              <Activity size={20} className="animate-pulse" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span>Trạng Thái & Sức Khỏe Hệ Thống</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-bold border border-emerald-300 dark:border-emerald-500/30">
                  99.98% Uptime
                </span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-white/50">
                Nền tảng DUTQuiz — Đồ án PBL3: Công nghệ phần mềm & HCI
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Status Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          {/* Card 1: Cơ sở dữ liệu */}
          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/5 space-y-1.5">
            <div className="flex items-center justify-between text-slate-900 dark:text-white font-bold">
              <span className="flex items-center gap-1.5">
                <Database size={14} className="text-brand-500" /> Cơ Sở Dữ Liệu
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] text-emerald-600 dark:text-emerald-400 font-bold">
                <CheckCircle2 size={12} /> Hoạt động
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-white/60">
              PostgreSQL 16 (Neon Serverless Cloud Pooler)
            </p>
            <div className="pt-1 flex items-center justify-between text-[10px] text-slate-400">
              <span>Độ trễ trung bình:</span>
              <span className="font-mono font-bold text-slate-700 dark:text-slate-300">~12 ms</span>
            </div>
          </div>

          {/* Card 2: Kiến trúc phần mềm */}
          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/5 space-y-1.5">
            <div className="flex items-center justify-between text-slate-900 dark:text-white font-bold">
              <span className="flex items-center gap-1.5">
                <Layers size={14} className="text-purple-500" /> Kiến Trúc Phần Mềm
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] text-brand-600 dark:text-brand-400 font-bold">
                Clean Arch
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-white/60">
              Domain · Application · Infrastructure · Presentation
            </p>
            <div className="pt-1 flex items-center justify-between text-[10px] text-slate-400">
              <span>Mô hình định hướng:</span>
              <span className="font-bold text-slate-700 dark:text-slate-300">Fully Connected</span>
            </div>
          </div>

          {/* Card 3: Khảo thí & Tâm trắc học AI */}
          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/5 space-y-1.5">
            <div className="flex items-center justify-between text-slate-900 dark:text-white font-bold">
              <span className="flex items-center gap-1.5">
                <Cpu size={14} className="text-amber-500" /> Tâm Trắc Học & AI
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] text-amber-600 dark:text-amber-400 font-bold">
                <Sparkles size={11} /> Gemini 3.5
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-white/60">
              CAT Engine (Item Response Theory / Elo Rating)
            </p>
            <div className="pt-1 flex items-center justify-between text-[10px] text-slate-400">
              <span>Socratic AI Pedagogy:</span>
              <span className="font-bold text-emerald-600 dark:text-emerald-400">Sẵn sàng</span>
            </div>
          </div>

          {/* Card 4: Bảo mật & Giám sát thi */}
          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/5 space-y-1.5">
            <div className="flex items-center justify-between text-slate-900 dark:text-white font-bold">
              <span className="flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-emerald-500" /> Liêm Chính Khảo Thí
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] text-emerald-600 dark:text-emerald-400 font-bold">
                Active Proctor
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-white/60">
              Phát hiện rời tab, chống gian lận & auto-save buffer
            </p>
            <div className="pt-1 flex items-center justify-between text-[10px] text-slate-400">
              <span>Xung đột lịch học:</span>
              <span className="font-bold text-emerald-600 dark:text-emerald-400">Tự động kiểm tra</span>
            </div>
          </div>
        </div>

        {/* Footer info banner */}
        <div className="p-3 rounded-2xl bg-brand-50/70 dark:bg-brand-500/10 border border-brand-200/60 dark:border-brand-500/20 text-xs flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Server size={14} className="text-brand-600 dark:text-brand-400 shrink-0" />
            <span className="text-slate-700 dark:text-white/80">
              Máy chủ API: <strong>Production Ready v2.4</strong>
            </span>
          </div>
          <span className="text-[11px] font-mono text-brand-700 dark:text-brand-300 font-semibold">
            Port 5001 / Vercel
          </span>
        </div>

        <div className="flex justify-end pt-1">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold hover:opacity-90 transition-opacity"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  )
}
