import { useState, useEffect, useMemo, useRef } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import api from '../api'
import Breadcrumbs from '../components/Breadcrumbs'
import QuizSubmissionsModal from '../components/QuizSubmissionsModal'
import {
  BookOpen,
  Search,
  LayoutGrid,
  List,
  Plus,
  Play,
  Edit2,
  Trash2,
  BarChart2,
  Share2,
  Check,
  Loader2,
  AlertCircle,
  Sparkles,
  Clock,
  Shield,
  Award,
  Filter,
  ArrowRight,
  Code2,
  Layers,
  GraduationCap,
  Copy,
  RotateCcw,
  CheckCircle2,
  Lightbulb,
  X,
  ChevronDown
} from 'lucide-react'

const CACHE_KEY = 'pbl_quiz_library_cache_v2'
const BATCH_SIZE = 9

function DifficultyBadge({ level }) {
  const map = {
    easy: { text: 'Dễ', cls: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20' },
    medium: { text: 'Vừa', cls: 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20' },
    hard: { text: 'Khó', cls: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20' }
  }
  const item = map[level] || map.medium
  return (
    <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${item.cls}`}>
      {item.text}
    </span>
  )
}

// 1. Skeleton Screen mô phỏng thẻ đề thi (Grid Mode)
function QuizCardSkeleton() {
  return (
    <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-white/10 dark:bg-[var(--card-bg)] animate-pulse">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="h-4 w-28 bg-slate-200 dark:bg-slate-700/60 rounded-full" />
          <div className="flex items-center gap-1.5">
            <div className="h-4 w-16 bg-slate-200 dark:bg-slate-700/60 rounded-full" />
            <div className="h-4 w-12 bg-slate-200 dark:bg-slate-700/60 rounded-full" />
          </div>
        </div>
        <div className="space-y-2 mt-1">
          <div className="h-5 w-4/5 bg-slate-200 dark:bg-slate-700/80 rounded" />
          <div className="h-5 w-2/3 bg-slate-200 dark:bg-slate-700/80 rounded" />
        </div>
        <div className="mt-3 space-y-1.5">
          <div className="h-3 w-full bg-slate-100 dark:bg-slate-800 rounded" />
          <div className="h-3 w-5/6 bg-slate-100 dark:bg-slate-800 rounded" />
        </div>
        <div className="mt-4 flex items-center gap-3 border-t border-slate-100 dark:border-white/5 pt-3">
          <div className="h-4 w-14 bg-slate-200 dark:bg-slate-700/60 rounded" />
          <div className="h-4 w-16 bg-slate-200 dark:bg-slate-700/60 rounded" />
          <div className="h-4 w-20 bg-slate-200 dark:bg-slate-700/60 rounded" />
        </div>
      </div>
      <div className="mt-5 pt-3 border-t border-slate-100 dark:border-white/10 flex items-center justify-between">
        <div className="h-8 w-24 bg-slate-200 dark:bg-slate-700/80 rounded-xl" />
        <div className="flex items-center gap-1.5">
          <div className="h-8 w-8 bg-slate-100 dark:bg-slate-800 rounded-lg" />
          <div className="h-8 w-8 bg-slate-100 dark:bg-slate-800 rounded-lg" />
          <div className="h-8 w-8 bg-slate-100 dark:bg-slate-800 rounded-lg" />
        </div>
      </div>
    </div>
  )
}

// 2. Skeleton Screen mô phỏng danh sách bảng (Table Mode)
function QuizTableSkeleton() {
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-white/10 dark:bg-[var(--card-bg)] animate-pulse">
      <div className="p-4 space-y-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex items-center justify-between gap-4 py-3 border-b border-slate-100 dark:border-white/5 last:border-none">
            <div className="space-y-1.5 flex-1 max-w-md">
              <div className="h-4 w-3/4 bg-slate-200 dark:bg-slate-700 rounded" />
              <div className="h-3 w-1/2 bg-slate-100 dark:bg-slate-800 rounded" />
            </div>
            <div className="h-4 w-24 bg-slate-100 dark:bg-slate-800 rounded hidden sm:block" />
            <div className="h-4 w-16 bg-slate-100 dark:bg-slate-800 rounded hidden md:block" />
            <div className="h-4 w-12 bg-slate-100 dark:bg-slate-800 rounded" />
            <div className="h-7 w-20 bg-slate-200 dark:bg-slate-700 rounded-lg" />
          </div>
        ))}
      </div>
    </div>
  )
}

export default function QuizLibrary() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()

  // 1. Cache-First (Stale-While-Revalidate): Khởi tạo ngay từ sessionStorage trong 0ms
  const [quizzes, setQuizzes] = useState(() => {
    try {
      const cached = sessionStorage.getItem(CACHE_KEY)
      if (cached) {
        const parsed = JSON.parse(cached)
        if (Array.isArray(parsed) && parsed.length > 0) return parsed
      }
    } catch (e) {}
    return []
  })

  const [loading, setLoading] = useState(() => {
    try {
      const cached = sessionStorage.getItem(CACHE_KEY)
      if (cached) {
        const parsed = JSON.parse(cached)
        if (Array.isArray(parsed) && parsed.length > 0) return false
      }
    } catch (e) {}
    return true
  })

  const [isUpdatingBackground, setIsUpdatingBackground] = useState(false)
  const [error, setError] = useState('')
  const [viewMode, setViewMode] = useState('grid')

  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState(() => searchParams.get('q') || '')
  const [selectedCategory, setSelectedCategory] = useState(() => searchParams.get('category') || '')
  const [selectedDifficulty, setSelectedDifficulty] = useState(() => searchParams.get('difficulty') || '')
  const [selectedQuizType, setSelectedQuizType] = useState(() => searchParams.get('type') || 'all') // 'all' | 'exam' | 'practice' | 'adaptive'

  // Progressive Batching: Hiển thị lũy tiến 9 thẻ đầu tiên
  const [visibleCount, setVisibleCount] = useState(BATCH_SIZE)
  const sentinelRef = useRef(null)

  // Modals & temporary states
  const [submissionsModalQuiz, setSubmissionsModalQuiz] = useState(null)
  const [shareSuccessId, setShareSuccessId] = useState(null)
  const [deletingId, setDeletingId] = useState(null)
  const searchInputRef = useRef(null)

  const canManage = user?.role === 'teacher' || user?.role === 'admin'
  const isAdmin = user?.role === 'admin'

  // Đồng bộ URL params khi filters thay đổi
  useEffect(() => {
    const params = new URLSearchParams()
    if (searchTerm) params.set('q', searchTerm)
    if (selectedCategory) params.set('category', selectedCategory)
    if (selectedDifficulty) params.set('difficulty', selectedDifficulty)
    if (selectedQuizType && selectedQuizType !== 'all') params.set('type', selectedQuizType)
    setSearchParams(params, { replace: true })
  }, [searchTerm, selectedCategory, selectedDifficulty, selectedQuizType, setSearchParams])

  // Reset visibleCount về 9 khi đổi từ khóa tìm kiếm hoặc bộ lọc
  useEffect(() => {
    setVisibleCount(BATCH_SIZE)
  }, [searchTerm, selectedCategory, selectedDifficulty, selectedQuizType])

  // Lấy danh sách đề thi từ backend với cơ chế Stale-While-Revalidate
  const fetchQuizzes = async (isBackground = false) => {
    if (!isBackground) {
      if (quizzes.length === 0) setLoading(true)
    } else {
      setIsUpdatingBackground(true)
    }
    setError('')

    try {
      const res = await api.get('/quizzes')
      const list = res.data.quizzes || []
      setQuizzes(list)
      try {
        sessionStorage.setItem(CACHE_KEY, JSON.stringify(list))
      } catch (e) {}
    } catch (err) {
      if (quizzes.length === 0) {
        setError(err.message || 'Không thể tải kho đề thi. Vui lòng thử lại.')
      }
    } finally {
      setLoading(false)
      setIsUpdatingBackground(false)
    }
  }

  useEffect(() => {
    const hasInitialCache = quizzes.length > 0
    fetchQuizzes(hasInitialCache)
  }, [])

  // Phím tắt / để tìm kiếm nhanh
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target?.tagName)) return
      if (e.key === '/' || ((e.metaKey || e.ctrlKey) && e.key === 'k')) {
        e.preventDefault()
        searchInputRef.current?.focus()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  // Danh sách chủ đề / danh mục duy nhất
  const categories = useMemo(() => {
    const set = new Set()
    quizzes.forEach(q => {
      if (q.category) set.add(q.category)
    })
    return Array.from(set).sort()
  }, [quizzes])

  // Lọc đề thi trên TOÀN BỘ mảng quizzes
  const filteredQuizzes = useMemo(() => {
    return quizzes.filter(q => {
      // 1. Tìm kiếm văn bản
      if (searchTerm) {
        const query = searchTerm.toLowerCase()
        const matchTitle = q.title?.toLowerCase().includes(query)
        const matchDesc = q.description?.toLowerCase().includes(query)
        const matchCat = q.category?.toLowerCase().includes(query)
        const matchCode = q.accessCode?.toLowerCase().includes(query)
        if (!matchTitle && !matchDesc && !matchCat && !matchCode) return false
      }

      // 2. Lọc theo danh mục
      if (selectedCategory && q.category !== selectedCategory) {
        return false
      }

      // 3. Lọc theo độ khó
      if (selectedDifficulty && q.difficulty !== selectedDifficulty) {
        return false
      }

      // 4. Lọc theo loại đề
      if (selectedQuizType === 'exam') {
        if (q.quizType === 'practice' || q.isAdaptive) return false
      } else if (selectedQuizType === 'practice') {
        if (q.quizType !== 'practice' && !q.title?.toLowerCase().includes('ôn tập')) return false
      } else if (selectedQuizType === 'adaptive') {
        if (!q.isAdaptive && !q.title?.toLowerCase().includes('thích ứng')) return false
      }

      return true
    })
  }, [quizzes, searchTerm, selectedCategory, selectedDifficulty, selectedQuizType])

  // Cắt mảng lũy tiến theo visibleCount
  const displayedQuizzes = useMemo(() => {
    return filteredQuizzes.slice(0, visibleCount)
  }, [filteredQuizzes, visibleCount])

  const hasMore = visibleCount < filteredQuizzes.length

  // IntersectionObserver tự động mở rộng cụm 9 thẻ tiếp theo khi cuộn xuống
  useEffect(() => {
    if (!sentinelRef.current || !hasMore) return

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setVisibleCount(prev => Math.min(prev + BATCH_SIZE, filteredQuizzes.length))
      }
    }, {
      rootMargin: '250px' // Nạp trước khi người dùng chạm đáy 250px
    })

    observer.observe(sentinelRef.current)
    return () => observer.disconnect()
  }, [hasMore, filteredQuizzes.length])

  // Xóa đề thi
  const handleDeleteQuiz = async (quiz) => {
    const qId = quiz._id || quiz.id
    if (!window.confirm(`Bạn có chắc chắn muốn xóa đề thi "${quiz.title}" không? Hành động này không thể hoàn tác.`)) {
      return
    }

    setDeletingId(qId)
    try {
      await api.delete(`/quizzes/${qId}`)
      const updated = quizzes.filter(item => (item._id || item.id) !== qId)
      setQuizzes(updated)
      try {
        sessionStorage.setItem(CACHE_KEY, JSON.stringify(updated))
      } catch (e) {}
    } catch (err) {
      alert(err.message || 'Xóa đề thi thất bại')
    } finally {
      setDeletingId(null)
    }
  }

  // Sao chép liên kết đề thi
  const handleShareQuiz = (quiz) => {
    const qId = quiz._id || quiz.id
    const shareUrl = `${window.location.origin}/quiz/play/${qId}`
    navigator.clipboard.writeText(shareUrl)
      .then(() => {
        setShareSuccessId(qId)
        setTimeout(() => setShareSuccessId(null), 2500)
      })
      .catch(() => alert('Không thể sao chép liên kết vào clipboard.'))
  }

  // Nhân bản đề thi
  const handleDuplicateQuiz = (quiz) => {
    sessionStorage.setItem('pbl_quiz_clone_data', JSON.stringify({
      title: `[Bản sao] ${quiz.title}`,
      description: quiz.description || '',
      category: quiz.category || 'Software Engineering',
      difficulty: quiz.difficulty || 'medium',
      timeLimitMinutes: quiz.timeLimitMinutes || 0,
      isAdaptive: Boolean(quiz.isAdaptive),
      quizType: quiz.quizType || 'exam',
      shuffleQuestions: Boolean(quiz.shuffleQuestions),
      shuffleOptions: Boolean(quiz.shuffleOptions),
      questions: quiz.questions || []
    }))
    navigate('/quiz/create')
  }

  // Điều hướng vào thi hoặc ôn tập
  const handlePlayQuiz = (quiz, forceMode = null) => {
    const qId = quiz._id || quiz.id
    if (forceMode === 'practice') {
      navigate(`/quiz/play/${qId}?mode=practice`)
    } else if (forceMode === 'adaptive') {
      navigate(`/quiz/play/${qId}?adaptive=true`)
    } else if (quiz.isAdaptive) {
      navigate(`/quiz/play/${qId}?adaptive=true`)
    } else if (quiz.quizType === 'practice') {
      navigate(`/quiz/play/${qId}?mode=practice`)
    } else {
      navigate(`/quiz/play/${qId}`)
    }
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6">
      {/* 1. Breadcrumbs */}
      <Breadcrumbs
        items={[
          { label: 'Trang chủ', to: '/dashboard' },
          { label: 'Kho đề thi', current: true }
        ]}
      />

      {/* 2. Tiêu đề trang & Nút hành động */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="badge bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-300 font-semibold">
              Ngân hàng đề thi chuẩn hóa
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              Đang hiển thị {displayedQuizzes.length} / {filteredQuizzes.length} bộ đề
            </span>
            {isUpdatingBackground && (
              <span className="inline-flex items-center gap-1 text-[11px] text-brand-600 dark:text-brand-400 animate-pulse">
                <Loader2 size={11} className="animate-spin" /> Đồng bộ ngầm…
              </span>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
            <BookOpen className="text-brand-600 dark:text-brand-400" size={28} />
            <span>Kho Đề Thi & Ngân Hàng Khảo Thí</span>
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Khám phá đề thi chính thức, bộ đề ôn tập tự luyện và các bài kiểm tra thích ứng năng lực (CAT - IRT/Elo).
          </p>
        </div>

        {canManage && (
          <div className="flex items-center gap-2 shrink-0">
            <Link
              to="/quiz/create"
              className="btn-primary flex items-center gap-2 text-sm px-4 py-2.5 rounded-xl shadow-sm"
            >
              <Plus size={16} />
              <span>Tạo đề thi mới</span>
            </Link>
          </div>
        )}
      </div>

      {/* 3. Thanh công cụ tìm kiếm, bộ lọc & chế độ xem */}
      <div className="mb-6 p-4 rounded-2xl bg-white dark:bg-[var(--card-bg)] border border-slate-200 dark:border-white/10 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-1 flex-wrap">
          {/* Ô tìm kiếm */}
          <div className="relative min-w-56 flex-1 max-w-sm">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-white/40" />
            <input
              ref={searchInputRef}
              type="text"
              className="input text-xs py-2 pl-9 pr-14 w-full"
              placeholder="Tìm theo tiêu đề, danh mục, PIN…"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
            {searchTerm ? (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
              >
                <X size={13} />
              </button>
            ) : (
              <kbd className="hidden sm:inline-block absolute right-2.5 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-[10px] font-mono text-slate-400 dark:text-white/40 bg-slate-100 dark:bg-white/10 rounded pointer-events-none">
                /
              </kbd>
            )}
          </div>

          {/* Bộ lọc loại đề (Segmented Control) */}
          <div className="inline-flex rounded-xl bg-slate-100 dark:bg-white/5 p-1 border border-slate-200 dark:border-white/10 text-xs shrink-0">
            <button
              type="button"
              onClick={() => setSelectedQuizType('all')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                selectedQuizType === 'all'
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Tất cả ({quizzes.length})
            </button>
            <button
              type="button"
              onClick={() => setSelectedQuizType('exam')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                selectedQuizType === 'exam'
                  ? 'bg-brand-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Phòng thi
            </button>
            <button
              type="button"
              onClick={() => setSelectedQuizType('practice')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                selectedQuizType === 'practice'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Ôn tập
            </button>
            <button
              type="button"
              onClick={() => setSelectedQuizType('adaptive')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                selectedQuizType === 'adaptive'
                  ? 'bg-purple-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              CAT (Elo)
            </button>
          </div>

          {/* Lọc danh mục */}
          {categories.length > 0 && (
            <select
              className="input text-xs py-2 max-w-44 cursor-pointer"
              value={selectedCategory}
              onChange={e => setSelectedCategory(e.target.value)}
            >
              <option value="">Tất cả môn học ({categories.length})</option>
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          )}

          {/* Lọc độ khó */}
          <select
            className="input text-xs py-2 max-w-36 cursor-pointer"
            value={selectedDifficulty}
            onChange={e => setSelectedDifficulty(e.target.value)}
          >
            <option value="">Tất cả độ khó</option>
            <option value="easy">Dễ (Easy)</option>
            <option value="medium">Vừa (Medium)</option>
            <option value="hard">Khó (Hard)</option>
          </select>
        </div>

        {/* Chuyển đổi Grid / List View */}
        <div className="flex items-center gap-2 self-end lg:self-auto">
          <button
            type="button"
            onClick={() => fetchQuizzes(false)}
            disabled={loading}
            className="btn-secondary text-xs py-1.5 px-2.5 flex items-center gap-1 rounded-lg"
            title="Tải lại danh sách"
          >
            <RotateCcw size={13} className={loading || isUpdatingBackground ? 'animate-spin' : ''} />
            <span className="hidden sm:inline">Làm mới</span>
          </button>
          <div className="inline-flex rounded-xl bg-slate-100 dark:bg-white/5 p-1 border border-slate-200 dark:border-white/10 text-xs">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-colors ${
                viewMode === 'grid' ? 'bg-brand-600 text-white shadow-xs' : 'text-slate-600 dark:text-white/60'
              }`}
              title="Dạng lưới thẻ (Grid View)"
              aria-label="Dạng lưới"
            >
              <LayoutGrid size={15} />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-lg transition-colors ${
                viewMode === 'table' ? 'bg-brand-600 text-white shadow-xs' : 'text-slate-600 dark:text-white/60'
              }`}
              title="Dạng danh sách bảng (Table View)"
              aria-label="Dạng bảng"
            >
              <List size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* 4. Nội dung danh sách: Skeleton Screen / Data View */}
      {filteredQuizzes.some(q => q.category === 'Lập trình .NET') && (
        <a href="/on-thi-dotnet.html"
          className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:underline dark:text-brand-300">
          <BookOpen size={17} /> Cẩm nang ôn thi .NET &amp; C# · 10 chủ đề <ArrowRight size={15} />
        </a>
      )}
      {loading && quizzes.length === 0 ? (
        viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 9 }).map((_, i) => (
              <QuizCardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <QuizTableSkeleton />
        )
      ) : error ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300">
          <AlertCircle size={32} className="mx-auto mb-2 text-red-500" />
          <p className="font-semibold text-base">{error}</p>
          <button
            onClick={() => fetchQuizzes(false)}
            className="mt-4 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-semibold"
          >
            Thử tải lại
          </button>
        </div>
      ) : filteredQuizzes.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-xs dark:border-white/10 dark:bg-[var(--card-bg)]">
          <BookOpen size={44} className="mx-auto mb-3 text-slate-300 dark:text-white/20" />
          <h3 className="text-lg font-bold text-slate-800 dark:text-white">Không tìm thấy đề thi phù hợp</h3>
          <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            Không có đề thi nào khớp với từ khóa tìm kiếm hoặc bộ lọc hiện tại. Thử chọn lại hoặc tạo đề mới.
          </p>
          <div className="mt-5 flex items-center justify-center gap-3">
            <button
              onClick={() => {
                setSearchTerm('')
                setSelectedCategory('')
                setSelectedDifficulty('')
                setSelectedQuizType('all')
              }}
              className="btn-secondary text-xs px-4 py-2"
            >
              Xóa toàn bộ bộ lọc
            </button>
            {canManage && (
              <Link to="/quiz/create" className="btn-primary text-xs px-4 py-2">
                Tạo đề thi mới
              </Link>
            )}
          </div>
        </div>
      ) : viewMode === 'grid' ? (
        /* DẠNG THẺ LƯỚI (GRID VIEW) - RENDER LŨY TIẾN 9 THẺ BATCHING */
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {displayedQuizzes.map(quiz => {
              const qId = quiz._id || quiz.id
              const questionCount = quiz.questionCount ?? (quiz.questions?.length || 0)
              const isOwner = user && (quiz.createdBy === user.id || quiz.createdBy?._id === user.id || quiz.createdBy?.id === user.id)
              const canEdit = canManage && (isAdmin || isOwner)
              const isPractice = quiz.quizType === 'practice' || quiz.title?.toLowerCase().includes('ôn tập')
              const isAdaptive = quiz.isAdaptive || quiz.title?.toLowerCase().includes('thích ứng')

              return (
                <div
                  key={qId}
                  className="group relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-brand-400 hover:shadow-md dark:border-white/10 dark:bg-[var(--card-bg)] dark:hover:border-brand-500"
                >
                  <div>
                    {/* Header badges */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="truncate max-w-[60%] text-xs font-bold text-brand-600 dark:text-brand-400">
                        {quiz.category || 'Môn học chung'}
                      </span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {isAdaptive ? (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300 border border-purple-200 dark:border-purple-500/30">
                            CAT (Elo)
                          </span>
                        ) : isPractice ? (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30">
                            Ôn tập
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300 border border-blue-200 dark:border-blue-500/30">
                            Phòng thi
                          </span>
                        )}
                        <DifficultyBadge level={quiz.difficulty} />
                      </div>
                    </div>

                    {/* Title & Description */}
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-brand-600 transition-colors dark:text-white line-clamp-2">
                      {quiz.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {quiz.description || 'Bài kiểm tra trắc nghiệm đánh giá kiến thức môn học.'}
                    </p>

                    {/* Specs */}
                    <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-white/5 pt-3">
                      <span className="flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-300">
                        <BookOpen size={13} className="text-brand-500" />
                        <span>{questionCount} câu</span>
                      </span>
                      {quiz.timeLimitMinutes > 0 ? (
                        <span className="flex items-center gap-1">
                          <Clock size={13} className="text-amber-500" />
                          <span>{quiz.timeLimitMinutes} phút</span>
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                          <Clock size={13} />
                          <span>Tự do</span>
                        </span>
                      )}
                      {quiz.accessCode && (
                        <span className="flex items-center gap-1 text-purple-600 dark:text-purple-400 font-mono text-[11px] font-semibold">
                          <Shield size={12} />
                          <span>PIN: {quiz.accessCode}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Bottom Actions */}
                  <div className="mt-5 pt-3 border-t border-slate-100 dark:border-white/10 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {isAdaptive ? (
                        <>
                          <button
                            type="button"
                            onClick={() => handlePlayQuiz(quiz, 'adaptive')}
                            className="btn-primary text-xs py-2 px-3 flex items-center gap-1.5 rounded-xl font-bold bg-purple-600 hover:bg-purple-700 text-white shadow-xs"
                            title="Làm bài khảo thí thích ứng CAT (8 - 15 câu chọn theo năng lực Elo-IRT)"
                          >
                            <Sparkles size={13} />
                            <span>Khảo thí CAT</span>
                          </button>
                          {isPractice && (
                            <button
                              type="button"
                              onClick={() => handlePlayQuiz(quiz, 'practice')}
                              className="btn-secondary text-xs py-2 px-3 flex items-center gap-1.5 rounded-xl font-semibold border-emerald-300 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-500/10"
                              title="Ôn tập tự do toàn bộ ngân hàng câu hỏi (không giới hạn, có xem giải thích)"
                            >
                              <BookOpen size={13} />
                              <span>Ôn tập</span>
                            </button>
                          )}
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handlePlayQuiz(quiz)}
                          className="btn-primary text-xs py-2 px-3.5 flex items-center gap-1.5 rounded-xl font-bold"
                        >
                          <Play size={13} />
                          <span>{isPractice ? 'Ôn tập ngay' : 'Vào làm bài'}</span>
                        </button>
                      )}
                    </div>

                    <div className="flex items-center gap-1">
                      {canManage && (
                        <button
                          onClick={() => setSubmissionsModalQuiz(quiz)}
                          className="p-2 text-slate-500 hover:text-brand-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/5 rounded-lg transition-colors"
                          title="Xem bảng điểm bài nộp"
                          aria-label="Xem bảng điểm"
                        >
                          <BarChart2 size={15} />
                        </button>
                      )}

                      <button
                        onClick={() => handleShareQuiz(quiz)}
                        className="p-2 text-slate-500 hover:text-brand-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/5 rounded-lg transition-colors"
                        title="Sao chép link làm bài"
                        aria-label="Chia sẻ đề thi"
                      >
                        {shareSuccessId === qId ? <Check size={15} className="text-emerald-500" /> : <Share2 size={15} />}
                      </button>

                      {canManage && (
                        <button
                          onClick={() => handleDuplicateQuiz(quiz)}
                          className="p-2 text-slate-500 hover:text-brand-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/5 rounded-lg transition-colors"
                          title="Nhân bản đề thi này"
                          aria-label="Nhân bản đề thi"
                        >
                          <Copy size={15} />
                        </button>
                      )}

                      {canEdit && (
                        <Link
                          to={`/quiz/edit/${qId}`}
                          className="p-2 text-slate-500 hover:text-brand-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/5 rounded-lg transition-colors"
                          title="Chỉnh sửa đề thi"
                          aria-label="Chỉnh sửa đề thi"
                        >
                          <Edit2 size={15} />
                        </Link>
                      )}

                      {canEdit && (
                        <button
                          onClick={() => handleDeleteQuiz(quiz)}
                          disabled={deletingId === qId}
                          className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-colors"
                          title="Xóa đề thi"
                          aria-label="Xóa đề thi"
                        >
                          {deletingId === qId ? <Loader2 size={15} className="animate-spin text-red-500" /> : <Trash2 size={15} />}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Sentinel & Nút Tải Thêm Lũy Tiến */}
          {hasMore && (
            <div className="mt-8 flex flex-col items-center justify-center gap-3">
              <div ref={sentinelRef} className="h-4 w-full" aria-hidden="true" />
              <button
                type="button"
                onClick={() => setVisibleCount(prev => Math.min(prev + BATCH_SIZE, filteredQuizzes.length))}
                className="btn-secondary text-xs py-2.5 px-5 flex items-center gap-2 rounded-xl font-bold shadow-xs hover:border-brand-400"
              >
                <span>Tải thêm đề thi</span>
                <span className="text-[11px] text-slate-500 font-normal">
                  ({filteredQuizzes.length - visibleCount} đề còn lại)
                </span>
                <ChevronDown size={14} />
              </button>
            </div>
          )}

          {filteredQuizzes.length > BATCH_SIZE && !hasMore && (
            <div className="mt-8 text-center text-xs text-slate-400 dark:text-slate-500 py-3">
              Đã hiển thị toàn bộ {filteredQuizzes.length} bộ đề
            </div>
          )}
        </>
      ) : (
        /* DẠNG DANH SÁCH BẢNG (TABLE VIEW) - RENDER LŨY TIẾN */
        <>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-white/10 dark:bg-[var(--card-bg)]">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:bg-white/[0.02] dark:text-slate-400 border-b border-slate-200 dark:border-white/10">
                <tr>
                  <th className="py-3.5 px-4">Đề thi</th>
                  <th className="py-3.5 px-3">Môn học</th>
                  <th className="py-3.5 px-3">Phân loại</th>
                  <th className="py-3.5 px-3">Độ khó</th>
                  <th className="py-3.5 px-3">Thời lượng</th>
                  <th className="py-3.5 px-3 text-center">Số câu</th>
                  <th className="py-3.5 px-4 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-white/5 font-medium text-slate-700 dark:text-slate-300">
                {displayedQuizzes.map(quiz => {
                  const qId = quiz._id || quiz.id
                  const questionCount = quiz.questionCount ?? (quiz.questions?.length || 0)
                  const isOwner = user && (quiz.createdBy === user.id || quiz.createdBy?._id === user.id || quiz.createdBy?.id === user.id)
                  const canEdit = canManage && (isAdmin || isOwner)
                  const isPractice = quiz.quizType === 'practice' || quiz.title?.toLowerCase().includes('ôn tập')
                  const isAdaptive = quiz.isAdaptive || quiz.title?.toLowerCase().includes('thích ứng')

                  return (
                    <tr key={qId} className="hover:bg-slate-50/80 dark:hover:bg-white/[0.02] transition-colors">
                      <td className="py-3 px-4">
                        <div className="font-bold text-slate-900 dark:text-white text-sm line-clamp-1">
                          {quiz.title}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                          {quiz.description || 'Chưa có mô tả'}
                        </div>
                      </td>
                      <td className="py-3 px-3 text-slate-600 dark:text-slate-300 font-semibold">
                        {quiz.category || 'Môn học chung'}
                      </td>
                      <td className="py-3 px-3">
                        {isAdaptive ? (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300">
                            CAT (Elo)
                          </span>
                        ) : isPractice ? (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
                            Ôn tập
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300">
                            Phòng thi
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-3">
                        <DifficultyBadge level={quiz.difficulty} />
                      </td>
                      <td className="py-3 px-3 text-slate-500 dark:text-slate-400">
                        {quiz.timeLimitMinutes > 0 ? `${quiz.timeLimitMinutes} phút` : 'Tự do'}
                      </td>
                      <td className="py-3 px-3 text-center font-bold text-slate-900 dark:text-white">
                        {questionCount}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          {isAdaptive ? (
                            <>
                              <button
                                type="button"
                                onClick={() => handlePlayQuiz(quiz, 'adaptive')}
                                className="btn-primary text-xs py-1.5 px-2.5 rounded-lg flex items-center gap-1 bg-purple-600 hover:bg-purple-700 text-white"
                                title="Khảo thí thích ứng CAT (Elo-IRT)"
                              >
                                <Sparkles size={12} />
                                <span>CAT</span>
                              </button>
                              {isPractice && (
                                <button
                                  type="button"
                                  onClick={() => handlePlayQuiz(quiz, 'practice')}
                                  className="btn-secondary text-xs py-1.5 px-2.5 rounded-lg flex items-center gap-1 text-emerald-700 dark:text-emerald-400 border-emerald-300"
                                  title="Ôn tập tự do"
                                >
                                  <BookOpen size={12} />
                                  <span>Ôn</span>
                                </button>
                              )}
                            </>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handlePlayQuiz(quiz)}
                              className="btn-primary text-xs py-1.5 px-3 rounded-lg flex items-center gap-1"
                            >
                              <Play size={12} />
                              <span>{isPractice ? 'Ôn' : 'Thi'}</span>
                            </button>
                          )}
                          {canManage && (
                            <button
                              onClick={() => setSubmissionsModalQuiz(quiz)}
                              className="p-1.5 text-slate-500 hover:text-brand-600 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5"
                              title="Xem bảng điểm"
                            >
                              <BarChart2 size={14} />
                            </button>
                          )}
                          {canEdit && (
                            <Link
                              to={`/quiz/edit/${qId}`}
                              className="p-1.5 text-slate-500 hover:text-brand-600 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5"
                              title="Chỉnh sửa"
                            >
                              <Edit2 size={14} />
                            </Link>
                          )}
                          {canEdit && (
                            <button
                              onClick={() => handleDeleteQuiz(quiz)}
                              disabled={deletingId === qId}
                              className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10"
                              title="Xóa"
                            >
                              {deletingId === qId ? <Loader2 size={14} className="animate-spin text-red-500" /> : <Trash2 size={14} />}
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {/* Sentinel & Nút Tải Thêm Lũy Tiến */}
          {hasMore && (
            <div className="mt-8 flex flex-col items-center justify-center gap-3">
              <div ref={sentinelRef} className="h-4 w-full" aria-hidden="true" />
              <button
                type="button"
                onClick={() => setVisibleCount(prev => Math.min(prev + BATCH_SIZE, filteredQuizzes.length))}
                className="btn-secondary text-xs py-2.5 px-5 flex items-center gap-2 rounded-xl font-bold shadow-xs hover:border-brand-400"
              >
                <span>Tải thêm đề thi</span>
                <span className="text-[11px] text-slate-500 font-normal">
                  ({filteredQuizzes.length - visibleCount} đề còn lại)
                </span>
                <ChevronDown size={14} />
              </button>
            </div>
          )}

          {filteredQuizzes.length > BATCH_SIZE && !hasMore && (
            <div className="mt-8 text-center text-xs text-slate-400 dark:text-slate-500 py-3">
              Đã hiển thị toàn bộ {filteredQuizzes.length} bộ đề
            </div>
          )}
        </>
      )}

      {/* 5. Modal Bảng điểm bài nộp */}
      {submissionsModalQuiz && (
        <QuizSubmissionsModal
          quiz={submissionsModalQuiz}
          onClose={() => setSubmissionsModalQuiz(null)}
        />
      )}
    </div>
  )
}
