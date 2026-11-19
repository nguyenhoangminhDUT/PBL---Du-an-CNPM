import { useState, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  BookOpen,
  Search,
  Clock,
  HelpCircle,
  Sparkles,
  ArrowRight,
  X,
  GraduationCap,
  Layers,
  Code2,
  Database,
  ExternalLink,
  Loader2,
  Filter
} from 'lucide-react'
import api from '../api'

export default function QuizBankModal({ isOpen, onClose }) {
  const navigate = useNavigate()
  const [quizzes, setQuizzes] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedType, setSelectedType] = useState('all') // 'all' | 'exam' | 'practice'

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
          setQuizzes(res.data.quizzes || [])
        }
      })
      .catch(() => {})
      .finally(() => {
        if (isMounted) setLoading(false)
      })
    return () => { isMounted = false }
  }, [isOpen])

  // Trích xuất danh mục
  const categories = useMemo(() => {
    const set = new Set()
    quizzes.forEach(q => {
      if (q.category) set.add(q.category)
    })
    return Array.from(set)
  }, [quizzes])

  // Lọc danh sách đề thi
  const filteredQuizzes = useMemo(() => {
    return quizzes.filter(q => {
      const matchSearch = !searchTerm ||
        q.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.category?.toLowerCase().includes(searchTerm.toLowerCase())
      
      const matchCategory = !selectedCategory || q.category === selectedCategory
      const matchType = selectedType === 'all' || q.quiz_type === selectedType

      return matchSearch && matchCategory && matchType
    })
  }, [quizzes, searchTerm, selectedCategory, selectedType])

  const handleStartQuiz = (quiz, mode) => {
    onClose()
    const targetMode = mode || (quiz.quiz_type === 'practice' ? 'practice' : 'exam')
    navigate(`/quiz/play/${quiz.id || quiz._id}?mode=${targetMode}`)
  }

  const handleGoToDashboard = () => {
    onClose()
    navigate('/dashboard#main-quizzes-hub')
  }

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-slate-700 dark:text-white/80 animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between p-5 sm:p-6 border-b border-slate-100 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.02]">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-brand-500/15 text-brand-600 dark:text-brand-400">
              <BookOpen size={22} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Kho Đề Thi Trắc Nghiệm Chuẩn Hóa
                </h3>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-brand-100 dark:bg-brand-500/20 text-brand-700 dark:text-brand-300 font-bold border border-brand-200 dark:border-brand-500/30">
                  {quizzes.length} đề thi
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-white/60 mt-0.5">
                Ngân hàng đề thi trắc nghiệm trường Đại học Bách Khoa — ĐH Đà Nẵng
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

        {/* Filter & Search Bar */}
        <div className="p-4 sm:p-5 border-b border-slate-100 dark:border-white/10 bg-white dark:bg-slate-900/50 space-y-3">
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Tìm kiếm theo tên đề thi, từ khóa hoặc môn học..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>

            {/* Filter by Type */}
            <div className="inline-flex rounded-xl bg-slate-100 dark:bg-white/5 p-1 border border-slate-200 dark:border-white/10 text-xs shrink-0">
              <button
                type="button"
                onClick={() => setSelectedType('all')}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                  selectedType === 'all'
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Tất cả ({quizzes.length})
              </button>
              <button
                type="button"
                onClick={() => setSelectedType('exam')}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                  selectedType === 'exam'
                    ? 'bg-brand-600 text-white shadow-xs'
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Phòng thi
              </button>
              <button
                type="button"
                onClick={() => setSelectedType('practice')}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                  selectedType === 'practice'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Ôn tập
              </button>
            </div>
          </div>

          {/* Quick Categories Pills */}
          {categories.length > 0 && (
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs no-scrollbar">
              <span className="text-slate-400 text-[11px] shrink-0 mr-1 flex items-center gap-1">
                <Filter size={11} /> Chủ đề:
              </span>
              <button
                type="button"
                onClick={() => setSelectedCategory('')}
                className={`px-2.5 py-1 rounded-lg shrink-0 transition-colors ${
                  !selectedCategory
                    ? 'bg-brand-50 dark:bg-brand-500/20 text-brand-600 dark:text-brand-300 font-bold border border-brand-200 dark:border-brand-500/30'
                    : 'bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-white/60 hover:bg-slate-200 dark:hover:bg-white/10'
                }`}
              >
                Tất cả
              </button>
              {categories.map(c => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setSelectedCategory(selectedCategory === c ? '' : c)}
                  className={`px-2.5 py-1 rounded-lg shrink-0 transition-colors ${
                    selectedCategory === c
                      ? 'bg-brand-50 dark:bg-brand-500/20 text-brand-600 dark:text-brand-300 font-bold border border-brand-200 dark:border-brand-500/30'
                      : 'bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-white/60 hover:bg-slate-200 dark:hover:bg-white/10'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Modal Body - Quiz List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-16 gap-3 text-slate-400">
              <Loader2 size={32} className="animate-spin text-brand-500" />
              <p className="text-xs">Đang tải ngân hàng đề thi...</p>
            </div>
          ) : filteredQuizzes.length === 0 ? (
            <div className="text-center py-16 text-slate-400">
              <BookOpen size={40} className="mx-auto mb-3 opacity-30" />
              <p className="font-semibold text-slate-700 dark:text-slate-300">Không tìm thấy đề thi phù hợp</p>
              <p className="text-xs mt-1 text-slate-400">Thử xóa bộ lọc hoặc đổi từ khóa tìm kiếm</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {filteredQuizzes.map((quiz) => {
                const isPractice = quiz.quiz_type === 'practice'
                const isAdaptive = quiz.is_adaptive
                const questionCount = quiz.questions?.length || quiz.questionCount || quiz.max_questions || 40

                return (
                  <div
                    key={quiz.id || quiz._id}
                    className="p-4 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/50 dark:bg-white/[0.02] hover:border-brand-300 dark:hover:border-brand-500/50 hover:bg-white dark:hover:bg-white/[0.04] transition-all flex flex-col justify-between group"
                  >
                    <div>
                      {/* Tags */}
                      <div className="flex flex-wrap items-center gap-1.5 mb-2 text-[10px]">
                        <span className={`px-2 py-0.5 rounded-full font-bold ${
                          isPractice
                            ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30'
                            : 'bg-brand-100 dark:bg-brand-500/20 text-brand-700 dark:text-brand-300 border border-brand-200 dark:border-brand-500/30'
                        }`}>
                          {isPractice ? 'Ôn tập tự do' : 'Thi chính thức'}
                        </span>

                        {isAdaptive && (
                          <span className="px-2 py-0.5 rounded-full font-bold bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-500/30 flex items-center gap-1">
                            <Sparkles size={9} /> CAT Elo
                          </span>
                        )}

                        <span className="px-2 py-0.5 rounded-md bg-slate-200/70 dark:bg-white/10 text-slate-700 dark:text-white/70 font-medium">
                          {quiz.category || 'Chung'}
                        </span>
                      </div>

                      {/* Title */}
                      <h4 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors line-clamp-2">
                        {quiz.title}
                      </h4>

                      {/* Description */}
                      {quiz.description && (
                        <p className="text-xs text-slate-500 dark:text-white/60 mt-1 line-clamp-2">
                          {quiz.description}
                        </p>
                      )}
                    </div>

                    {/* Metadata & Actions */}
                    <div className="pt-3.5 mt-3 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-3 text-slate-500 dark:text-white/50 text-[11px]">
                        <span className="flex items-center gap-1">
                          <HelpCircle size={12} /> {questionCount} câu
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock size={12} /> {quiz.time_limit_minutes || 45} phút
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleStartQuiz(quiz, 'practice')}
                          className="px-2.5 py-1 rounded-lg text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 transition-colors"
                        >
                          Ôn tập
                        </button>
                        <button
                          type="button"
                          onClick={() => handleStartQuiz(quiz, 'exam')}
                          className="px-3 py-1 rounded-lg text-xs font-bold bg-brand-600 hover:bg-brand-500 text-white shadow-xs flex items-center gap-1 transition-all"
                        >
                          <span>Làm bài</span>
                          <ArrowRight size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-5 border-t border-slate-100 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.02] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <p className="text-slate-500 dark:text-white/50 text-[11px]">
            Đề thi hỗ trợ giải thích AI tức thì, lưu trữ bảng điểm và phân tích lỗ hổng kiến thức.
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleGoToDashboard}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold text-brand-600 dark:text-brand-400 hover:bg-brand-50 dark:hover:bg-brand-500/10 transition-colors flex items-center gap-1.5"
            >
              <span>Xem trên Bảng điều khiển</span>
              <ExternalLink size={13} />
            </button>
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
    </div>
  )
}
