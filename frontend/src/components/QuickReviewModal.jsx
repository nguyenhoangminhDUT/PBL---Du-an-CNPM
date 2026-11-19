import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Coffee,
  Sparkles,
  ArrowRight,
  X,
  Code2,
  Layers,
  GraduationCap,
  Clock,
  HelpCircle,
  Lightbulb,
  CheckCircle2,
  Loader2
} from 'lucide-react'
import api from '../api'

export default function QuickReviewModal({ isOpen, onClose }) {
  const navigate = useNavigate()
  const [practiceQuizzes, setPracticeQuizzes] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedTopic, setSelectedTopic] = useState('all')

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
          // Ưu tiên các đề practice (ôn tập)
          const practices = list.filter(q => q.quiz_type === 'practice' || q.category?.includes('.NET') || q.category?.includes('Quản lý'))
          setPracticeQuizzes(practices.length > 0 ? practices : list.slice(0, 6))
        }
      })
      .catch(() => {})
      .finally(() => {
        if (isMounted) setLoading(false)
      })
    return () => { isMounted = false }
  }, [isOpen])

  const filteredQuizzes = practiceQuizzes.filter(q => {
    if (selectedTopic === 'dotnet') {
      return q.title?.toLowerCase().includes('.net') || q.category?.toLowerCase().includes('.net') || q.category?.toLowerCase().includes('c#')
    }
    if (selectedTopic === 'qlda') {
      return q.title?.toLowerCase().includes('quản lý dự án') || q.category?.toLowerCase().includes('quản lý dự án')
    }
    if (selectedTopic === 'cnpm') {
      return q.title?.toLowerCase().includes('công nghệ phần mềm') || q.category?.toLowerCase().includes('phần mềm') || q.category?.toLowerCase().includes('software')
    }
    return true
  })

  const handleStartReview = (quizId) => {
    onClose()
    navigate(`/quiz/play/${quizId}?mode=practice`)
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
        <div className="flex items-center justify-between p-5 sm:p-6 border-b border-slate-100 dark:border-white/10 bg-gradient-to-r from-amber-50/70 to-orange-50/70 dark:from-amber-950/20 dark:to-orange-950/20">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-amber-500/15 text-amber-600 dark:text-amber-400">
              <Coffee size={24} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Ôn Tập Nhanh Thông Minh (5 Phút)
                </h3>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 font-extrabold border border-amber-200 dark:border-amber-500/30">
                  Micro-learning
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-white/60 mt-0.5">
                Khoảng nghỉ có ích — Luyện tập trọng tâm & xem giải thích Socratic AI tức thì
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
          {/* Giới thiệu tính năng */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 flex items-start gap-3">
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 shrink-0">
              <Sparkles size={18} />
            </div>
            <div className="text-xs space-y-1">
              <h4 className="font-bold text-slate-900 dark:text-white">
                Có 5 phút rảnh rỗi giữa các giờ học?
              </h4>
              <p className="text-slate-500 dark:text-white/60 leading-relaxed">
                Hệ thống chuẩn bị sẵn các câu hỏi cốt lõi kèm giải thích đáp án chi tiết. Bạn sẽ biết ngay lý do đúng/sai và lời khuyên sư phạm AI để lấp đầy lỗ hổng kiến thức.
              </p>
            </div>
          </div>

          {/* Chọn chủ đề */}
          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-white/80 uppercase tracking-wider block mb-2.5">
              Chọn môn học / chủ đề muốn ôn tập
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <button
                type="button"
                onClick={() => setSelectedTopic('all')}
                className={`p-2.5 rounded-xl border text-center transition-all ${
                  selectedTopic === 'all'
                    ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-300 font-bold shadow-xs'
                    : 'border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 text-slate-600 dark:text-white/70 hover:border-slate-300'
                }`}
              >
                Tất cả chủ đề
              </button>
              <button
                type="button"
                onClick={() => setSelectedTopic('dotnet')}
                className={`p-2.5 rounded-xl border text-center transition-all ${
                  selectedTopic === 'dotnet'
                    ? 'border-purple-500 bg-purple-50 dark:bg-purple-950/20 text-purple-700 dark:text-purple-300 font-bold shadow-xs'
                    : 'border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 text-slate-600 dark:text-white/70 hover:border-slate-300'
                }`}
              >
                Lập trình .NET
              </button>
              <button
                type="button"
                onClick={() => setSelectedTopic('qlda')}
                className={`p-2.5 rounded-xl border text-center transition-all ${
                  selectedTopic === 'qlda'
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/20 text-blue-700 dark:text-blue-300 font-bold shadow-xs'
                    : 'border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 text-slate-600 dark:text-white/70 hover:border-slate-300'
                }`}
              >
                Quản lý dự án
              </button>
              <button
                type="button"
                onClick={() => setSelectedTopic('cnpm')}
                className={`p-2.5 rounded-xl border text-center transition-all ${
                  selectedTopic === 'cnpm'
                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-300 font-bold shadow-xs'
                    : 'border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 text-slate-600 dark:text-white/70 hover:border-slate-300'
                }`}
              >
                Công nghệ PM
              </button>
            </div>
          </div>

          {/* Danh sách đề ôn nhanh */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-white/80">
                Các bộ đề ôn tập sẵn sàng ({filteredQuizzes.length})
              </h4>
              <span className="text-[11px] text-amber-600 dark:text-amber-400 font-semibold flex items-center gap-1">
                <Lightbulb size={12} /> Xem giải thích tức thì
              </span>
            </div>

            {loading ? (
              <div className="flex justify-center py-10">
                <Loader2 size={24} className="animate-spin text-amber-500" />
              </div>
            ) : filteredQuizzes.length === 0 ? (
              <div className="p-6 text-center text-xs text-slate-400 bg-slate-50 dark:bg-white/5 rounded-2xl">
                Không tìm thấy đề ôn tập nào trong mục này.
              </div>
            ) : (
              <div className="space-y-2.5">
                {filteredQuizzes.slice(0, 5).map((quiz) => (
                  <div
                    key={quiz.id || quiz._id}
                    className="p-3.5 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/50 dark:bg-white/[0.02] hover:border-amber-300 dark:hover:border-amber-500/40 hover:bg-white dark:hover:bg-white/[0.04] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">
                          {quiz.category || 'Ôn tập'}
                        </span>
                        <span className="text-[10px] text-slate-500 dark:text-white/50 flex items-center gap-1">
                          <HelpCircle size={11} /> {quiz.questions?.length || quiz.questionCount || 40} câu
                        </span>
                      </div>
                      <h5 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors line-clamp-1">
                        {quiz.title}
                      </h5>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleStartReview(quiz.id || quiz._id)}
                      className="px-3.5 py-2 rounded-xl font-bold text-xs bg-amber-600 hover:bg-amber-500 text-white shadow-xs flex items-center justify-center gap-1.5 transition-all shrink-0"
                    >
                      <span>Ôn 5 phút</span>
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
            <CheckCircle2 size={13} className="text-emerald-500" /> Không giới hạn lượt ôn tập · Không tính vào điểm chính thức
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
