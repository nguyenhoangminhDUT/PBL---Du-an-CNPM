import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Sparkles,
  Award,
  Zap,
  TrendingUp,
  BrainCircuit,
  ArrowRight,
  X,
  Clock,
  HelpCircle,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Loader2
} from 'lucide-react'
import api from '../api'

export default function AdaptiveQuizModal({ isOpen, onClose }) {
  const navigate = useNavigate()
  const [adaptiveQuizzes, setAdaptiveQuizzes] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  useEffect(() => {
    if (!isOpen) return
    let isMounted = true
    setLoading(true)
    api.get('/quizzes')
      .then(res => {
        if (isMounted) {
          const list = res.data.quizzes || []
          // Lọc ra các đề có isAdaptive = true trước, nếu chưa có nhiều thì lấy thêm đề thi môn học tiêu biểu
          const adaptives = list.filter(q => q.isAdaptive || q.is_adaptive)
          if (adaptives.length > 0) {
            setAdaptiveQuizzes(adaptives)
          } else {
            // Fallback lấy 2-3 đề thi tiêu biểu có thể bật CAT
            setAdaptiveQuizzes(list.slice(0, 3))
          }
        }
      })
      .catch(() => {})
      .finally(() => {
        if (isMounted) setLoading(false)
      })
    return () => { isMounted = false }
  }, [isOpen])

  const handleStartAdaptive = (quizId) => {
    onClose()
    navigate(`/quiz/play/${quizId}?adaptive=true`)
  }

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-3xl max-w-2xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden text-slate-700 dark:text-white/80 animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between p-5 sm:p-6 border-b border-slate-100 dark:border-white/10 bg-gradient-to-r from-purple-50/70 to-indigo-50/70 dark:from-purple-950/20 dark:to-indigo-950/20">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-purple-500/15 text-purple-600 dark:text-purple-400">
              <BrainCircuit size={24} className="animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Khảo Thí Thích Ứng (CAT)
                </h3>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 font-extrabold border border-purple-200 dark:border-purple-500/30">
                  Elo-IRT Engine
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-white/60 mt-0.5">
                Computerized Adaptive Testing — Thuật toán điều chỉnh độ khó thích ứng
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-white/10 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
          {/* Nguyên lý hoạt động CAT */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400 flex items-center gap-1.5">
              <Zap size={14} /> Nguyên lý Khảo thí Thích ứng (CAT)
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5">
                <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1 mb-1">
                  <span className="w-5 h-5 rounded-full bg-purple-100 dark:bg-purple-500/20 text-purple-600 text-[11px] flex items-center justify-center font-bold">1</span>
                  Khởi đầu θ = 1200
                </div>
                <p className="text-[11px] text-slate-500 dark:text-white/60 leading-relaxed">
                  Bắt đầu bài thi ở độ khó trung bình để đo lường mức độ tiếp thu ban đầu.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5">
                <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1 mb-1">
                  <span className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 text-[11px] flex items-center justify-center font-bold">2</span>
                  Đúng tăng, sai giảm
                </div>
                <p className="text-[11px] text-slate-500 dark:text-white/60 leading-relaxed">
                  Trả lời đúng $\rightarrow$ câu tiếp theo khó hơn; Trả lời sai $\rightarrow$ hạ độ khó cho vừa sức.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5">
                <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1 mb-1">
                  <span className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-500/20 text-blue-600 text-[11px] flex items-center justify-center font-bold">3</span>
                  Độ chính xác cao
                </div>
                <p className="text-[11px] text-slate-500 dark:text-white/60 leading-relaxed">
                  Chỉ cần 8–15 câu hỏi để xác định chính xác năng lực thực sự của sinh viên.
                </p>
              </div>
            </div>
          </div>

          {/* Danh sách đề thi thích ứng sẵn có */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-white/80">
                Các đề thi hỗ trợ khảo thí thích ứng (CAT)
              </h4>
              <span className="text-xs text-purple-600 dark:text-purple-400 font-semibold">
                Sẵn sàng làm bài
              </span>
            </div>

            {loading ? (
              <div className="flex justify-center py-10">
                <Loader2 size={24} className="animate-spin text-purple-500" />
              </div>
            ) : adaptiveQuizzes.length === 0 ? (
              <div className="p-6 text-center text-xs text-slate-400 bg-slate-50 dark:bg-white/5 rounded-2xl">
                Không tìm thấy đề thi thích ứng nào.
              </div>
            ) : (
              <div className="space-y-2.5">
                {adaptiveQuizzes.map((quiz) => (
                  <div
                    key={quiz.id || quiz._id}
                    className="p-4 rounded-2xl border border-purple-200/80 dark:border-purple-500/20 bg-purple-50/30 dark:bg-purple-950/10 hover:border-purple-400 dark:hover:border-purple-500/40 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300">
                          {quiz.category || 'Software Engineering'}
                        </span>
                        <span className="text-[10px] text-slate-500 dark:text-white/50 flex items-center gap-1">
                          <Clock size={11} /> {quiz.time_limit_minutes || 45} phút
                        </span>
                      </div>
                      <h5 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                        {quiz.title}
                      </h5>
                      <p className="text-xs text-slate-500 dark:text-white/60 line-clamp-1">
                        {quiz.description || 'Thuật toán Elo-IRT tự động hội tụ năng lực sau 8-15 bước.'}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleStartAdaptive(quiz.id || quiz._id)}
                      className="px-4 py-2.5 rounded-xl font-bold text-xs bg-purple-600 hover:bg-purple-500 text-white shadow-xs flex items-center justify-center gap-1.5 transition-all shrink-0"
                    >
                      <span>Vào thi thích ứng</span>
                      <ArrowRight size={13} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-5 border-t border-slate-100 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.02] flex items-center justify-between text-xs">
          <span className="text-[11px] text-slate-500 dark:text-white/50 flex items-center gap-1.5">
            <ShieldCheck size={14} className="text-emerald-500" /> Chuẩn hóa theo khảo thí thích ứng quốc tế
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-200 hover:bg-slate-300 dark:bg-white/10 dark:hover:bg-white/20 text-slate-800 dark:text-white transition-colors"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  )
}
