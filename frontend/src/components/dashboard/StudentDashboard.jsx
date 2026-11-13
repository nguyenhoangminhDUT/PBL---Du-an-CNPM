import { useState, useEffect, useMemo, useCallback } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../../api'
import {
  BookOpen,
  Trophy,
  School,
  Coffee,
  Search,
  Clock,
  ArrowRight,
  TrendingUp,
  Award,
  AlertCircle,
  Loader2,
  ChevronRight,
  CheckCircle2,
  Play,
  RotateCcw,
  Sparkles,
  Layers,
  KeyRound,
  Filter,
  Eye,
  LayoutGrid,
  List
} from 'lucide-react'

export default function StudentDashboard({ user }) {
  const navigate = useNavigate()

  // Card Stack Tabs: 'exams' | 'results' | 'classrooms' | 'quick-review'
  const [activeTab, setActiveTab] = useState('exams')

  // Common notification state
  const [error, setError] = useState('')

  // -------------------------------------------------------------
  // TAB 1: EXAMS & PRACTICE DATA
  // -------------------------------------------------------------
  const [quizzes, setQuizzes] = useState([])
  const [quizzesLoading, setQuizzesLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedDifficulty, setSelectedDifficulty] = useState('')
  const [selectedType, setSelectedType] = useState('all') // 'all' | 'exam' | 'practice'
  const [pinCode, setPinCode] = useState('')
  const [viewMode, setViewMode] = useState('grid')

  const fetchQuizzes = useCallback(async () => {
    setQuizzesLoading(true)
    setError('')
    try {
      const res = await api.get('/quizzes')
      setQuizzes(res.data.quizzes || [])
    } catch (err) {
      setError(err.message || 'Không thể tải danh sách đề thi')
    } finally {
      setQuizzesLoading(false)
    }
  }, [])

  // -------------------------------------------------------------
  // TAB 2: MY RESULTS DATA (User's core request)
  // -------------------------------------------------------------
  const [myResults, setMyResults] = useState([])
  const [resultsLoading, setResultsLoading] = useState(false)
  const [resultSearch, setResultSearch] = useState('')

  const fetchMyResults = useCallback(async () => {
    setResultsLoading(true)
    try {
      const res = await api.get('/results/my')
      setMyResults(res.data.results || [])
    } catch (err) {
      console.warn('Lỗi tải kết quả:', err.message)
    } finally {
      setResultsLoading(false)
    }
  }, [])

  // -------------------------------------------------------------
  // TAB 3: MY CLASSROOMS DATA
  // -------------------------------------------------------------
  const [classrooms, setClassrooms] = useState([])
  const [classroomsLoading, setClassroomsLoading] = useState(false)

  const fetchClassrooms = useCallback(async () => {
    setClassroomsLoading(true)
    try {
      const res = await api.get('/classrooms')
      setClassrooms(res.data.data || [])
    } catch (err) {
      console.warn('Lỗi tải lớp học:', err.message)
    } finally {
      setClassroomsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchQuizzes()
    fetchMyResults()
    fetchClassrooms()
  }, [fetchQuizzes, fetchMyResults, fetchClassrooms])

  // Summary Metrics
  const totalCompleted = myResults.length
  const avgScore = totalCompleted
    ? Math.round(myResults.reduce((acc, r) => acc + (Number(r.percentage) || 0), 0) / totalCompleted)
    : 0
  const maxScore = totalCompleted
    ? Math.max(...myResults.map(r => Number(r.percentage) || 0))
    : 0

  // Categories list
  const categories = useMemo(() => {
    const set = new Set(quizzes.map(q => q.category).filter(Boolean))
    return Array.from(set)
  }, [quizzes])

  // Filtered Quizzes
  const filteredQuizzes = useMemo(() => {
    return quizzes.filter(q => {
      const matchSearch = !searchTerm.trim() ||
        q.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.category?.toLowerCase().includes(searchTerm.toLowerCase())
      const matchCat = !selectedCategory || q.category === selectedCategory
      const matchDiff = !selectedDifficulty || q.difficulty === selectedDifficulty
      const matchType = selectedType === 'all' || (q.quizType || 'exam') === selectedType
      return matchSearch && matchCat && matchDiff && matchType
    })
  }, [quizzes, searchTerm, selectedCategory, selectedDifficulty, selectedType])

  // Filtered Results
  const filteredResults = useMemo(() => {
    if (!resultSearch.trim()) return myResults
    const term = resultSearch.toLowerCase()
    return myResults.filter(r =>
      (r.quiz?.title || '').toLowerCase().includes(term) ||
      (r.quiz?.category || '').toLowerCase().includes(term)
    )
  }, [myResults, resultSearch])

  // Quick PIN join
  const handleJoinByPin = (e) => {
    e.preventDefault()
    if (!pinCode.trim()) return
    const match = quizzes.find(q =>
      String(q.pin || '').trim() === pinCode.trim() ||
      String(q.id || q._id).toLowerCase().includes(pinCode.trim().toLowerCase())
    )
    if (match) {
      navigate(`/quiz/play/${match.id || match._id}`)
    } else {
      setError(`Không tìm thấy phòng thi nào khớp với mã PIN "${pinCode}"`)
    }
  }

  const firstName = user?.name ? user.name.split(' ').slice(-1)[0] : 'bạn'

  const navItems = [
    { id: 'exams', label: 'Phòng thi & Luyện tập', icon: BookOpen, count: quizzes.length },
    { id: 'results', label: 'Kết quả & Bài làm của tôi', icon: Trophy, count: myResults.length },
    { id: 'classrooms', label: 'Lớp học của tôi', icon: School, count: classrooms.length },
    { id: 'quick-review', label: 'Ôn nhanh 5 phút', icon: Coffee }
  ]

  return (
    <div className="dashboard-page mx-auto max-w-[1440px] px-4 py-6 sm:px-6 sm:py-8 animate-fade-in">
      <div className="dashboard-workspace has-sidebar">

        {/* ============================================================== */}
        {/* THANH SIDEBAR ĐIỀU HƯỚNG BÊN TRÁI (LEFT SIDEBAR PATTERN)      */}
        {/* ============================================================== */}
        <aside className="dashboard-sidebar">
          <div>
            <div className="px-3 py-2 mb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-white/40">
                Menu Sinh Viên
              </span>
            </div>
            <nav className="dashboard-sidebar-nav" aria-label="Điều hướng sinh viên">
              {navItems.map(({ id, label, icon: Icon, count }) => {
                const isActive = activeTab === id
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setActiveTab(id)}
                    className={`dashboard-sidebar-link ${isActive ? 'is-active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <Icon size={18} />
                    <span className="truncate">{label}</span>
                    {count !== undefined && (
                      <span className="dashboard-sidebar-count">{count}</span>
                    )}
                  </button>
                )
              })}
            </nav>
          </div>

          {/* User profile at bottom of sidebar */}
          <div className="dashboard-sidebar-user">
            <span className="dashboard-sidebar-avatar">
              {(user?.name || 'S').charAt(0).toUpperCase()}
            </span>
            <div className="dashboard-sidebar-user-copy">
              <strong>{user?.name || 'Sinh viên'}</strong>
              <span>Sinh viên DUT</span>
            </div>
          </div>
        </aside>

        {/* ============================================================== */}
        {/* VÙNG LÀM VIỆC TRỌNG TÂM (CENTER STAGE MAIN WORKSPACE)         */}
        {/* ============================================================== */}
        <main className="dashboard-main space-y-6">

          {/* Visual Hierarchy: Header & Hero Section */}
          <div className="rounded-3xl border border-brand-200/80 bg-gradient-to-r from-brand-500/10 via-brand-500/5 to-transparent p-6 sm:p-8 relative overflow-hidden">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="badge bg-brand-500/15 text-brand-700 dark:text-brand-300 border border-brand-500/30 text-xs font-semibold">
                    🎓 Không gian Học tập & Khảo thí Sinh viên
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold font-display text-slate-900 dark:text-white">
                  Chào bạn, {firstName}! Sẵn sàng cho bài kiểm tra?
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-white/60 mt-1 max-w-xl">
                  Luyện tập củng cố kiến thức, tham gia các kỳ thi chính thức và xem lại chi tiết bài làm cá nhân.
                </p>
              </div>

              {/* Action Panel: Vào thi nhanh bằng mã PIN (Instant Gratification Pattern) */}
              <form onSubmit={handleJoinByPin} className="flex items-center gap-2 bg-white dark:bg-slate-900/90 p-2 rounded-2xl border border-slate-200 dark:border-white/10 shadow-sm self-start lg:self-auto">
                <KeyRound size={18} className="text-brand-500 ml-2" />
                <input
                  type="text"
                  placeholder="Nhập mã PIN phòng thi..."
                  value={pinCode}
                  onChange={e => setPinCode(e.target.value)}
                  className="input border-0 py-1.5 px-2 text-xs w-44 font-mono font-bold focus:ring-0"
                />
                <button
                  type="submit"
                  className="btn-primary text-xs py-2 px-3.5 flex items-center gap-1.5 rounded-xl whitespace-nowrap"
                >
                  <span>Vào thi</span>
                  <ArrowRight size={14} />
                </button>
              </form>
            </div>
          </div>

          {/* 4 Summary Metrics (Designing Interface: Visual Framework) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="card p-4 flex items-center gap-3.5 shadow-sm border border-slate-200 dark:border-white/10">
              <div className="w-11 h-11 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
                <BookOpen size={20} />
              </div>
              <div>
                <span className="text-[11px] text-slate-500 dark:text-white/50 block font-medium">Bài thi đã làm</span>
                <span className="text-2xl font-bold font-display text-slate-900 dark:text-white">{totalCompleted}</span>
              </div>
            </div>

            <div className="card p-4 flex items-center gap-3.5 shadow-sm border border-slate-200 dark:border-white/10">
              <div className="w-11 h-11 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
                <TrendingUp size={20} />
              </div>
              <div>
                <span className="text-[11px] text-slate-500 dark:text-white/50 block font-medium">Điểm trung bình</span>
                <span className="text-2xl font-bold font-display text-emerald-600 dark:text-emerald-400">{avgScore}%</span>
              </div>
            </div>

            <div className="card p-4 flex items-center gap-3.5 shadow-sm border border-slate-200 dark:border-white/10">
              <div className="w-11 h-11 rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold">
                <Trophy size={20} />
              </div>
              <div>
                <span className="text-[11px] text-slate-500 dark:text-white/50 block font-medium">Điểm cao nhất</span>
                <span className="text-2xl font-bold font-display text-amber-600 dark:text-amber-400">{maxScore}%</span>
              </div>
            </div>

            <div className="card p-4 flex items-center gap-3.5 shadow-sm border border-slate-200 dark:border-white/10">
              <div className="w-11 h-11 rounded-2xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold">
                <School size={20} />
              </div>
              <div>
                <span className="text-[11px] text-slate-500 dark:text-white/50 block font-medium">Lớp học tham gia</span>
                <span className="text-2xl font-bold font-display text-slate-900 dark:text-white">{classrooms.length}</span>
              </div>
            </div>
          </div>

          {/* Notifications */}
          {error && (
            <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/25 text-red-700 dark:text-red-300 text-xs flex items-center gap-2">
              <AlertCircle size={16} className="text-red-500 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

      {/* ------------------------------------------------------------- */}
      {/* TAB 1: PHÒNG THI & ĐỀ ÔN TẬP */}
      {/* ------------------------------------------------------------- */}
      {activeTab === 'exams' && (
        <div>
          {/* Action Panel: Search, Type filter, Subject filter (Designing Interface) */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-6 p-4 rounded-2xl bg-slate-100/70 dark:bg-white/[0.03] border border-slate-200 dark:border-white/8">
            <div className="relative flex-1 max-w-sm">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-white/40" />
              <input
                type="text"
                placeholder="Tìm tên đề thi, môn học..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="input text-xs py-2 pl-9 w-full"
              />
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              {/* Type filter button group */}
              <div className="flex items-center bg-white dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-white/10 text-xs">
                <button
                  type="button"
                  onClick={() => setSelectedType('all')}
                  className={`px-3 py-1 rounded-lg font-medium transition-all ${
                    selectedType === 'all' ? 'bg-brand-500 text-white shadow-xs font-bold' : 'text-slate-600 dark:text-white/60'
                  }`}
                >
                  Tất cả
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedType('exam')}
                  className={`px-3 py-1 rounded-lg font-medium transition-all ${
                    selectedType === 'exam' ? 'bg-brand-500 text-white shadow-xs font-bold' : 'text-slate-600 dark:text-white/60'
                  }`}
                >
                  Phòng thi
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedType('practice')}
                  className={`px-3 py-1 rounded-lg font-medium transition-all ${
                    selectedType === 'practice' ? 'bg-emerald-600 text-white shadow-xs font-bold' : 'text-slate-600 dark:text-white/60'
                  }`}
                >
                  Ôn tập
                </button>
              </div>

              {/* Subject filter */}
              <select
                value={selectedCategory}
                onChange={e => setSelectedCategory(e.target.value)}
                className="input text-xs py-2 cursor-pointer font-medium"
              >
                <option value="">Tất cả môn học</option>
                {categories.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>

              {/* View mode toggle (Alternative Views pattern) */}
              <div className="hidden md:flex items-center gap-1 border-l pl-2 border-slate-300 dark:border-white/10">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded-lg ${viewMode === 'grid' ? 'bg-slate-200 dark:bg-white/15 text-slate-900 dark:text-white' : 'text-slate-400'}`}
                  title="Chế độ lưới"
                >
                  <LayoutGrid size={16} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded-lg ${viewMode === 'list' ? 'bg-slate-200 dark:bg-white/15 text-slate-900 dark:text-white' : 'text-slate-400'}`}
                  title="Chế độ danh sách"
                >
                  <List size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Quizzes List / Grid */}
          {quizzesLoading ? (
            <div className="flex flex-col items-center justify-center py-20 gap-3">
              <Loader2 size={32} className="animate-spin text-brand-500" />
              <p className="text-xs text-slate-500 dark:text-white/40">Đang nạp danh sách đề thi…</p>
            </div>
          ) : filteredQuizzes.length === 0 ? (
            <div className="card text-center py-16 border-dashed">
              <BookOpen size={36} className="text-slate-300 dark:text-white/20 mx-auto mb-2" />
              <p className="text-slate-800 dark:text-white/70 font-semibold text-sm">Không tìm thấy đề thi phù hợp</p>
              <p className="text-slate-500 dark:text-white/40 text-xs mt-1">Thử thay đổi từ khóa hoặc bộ lọc danh mục</p>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredQuizzes.map(quiz => {
                const qId = quiz.id || quiz._id
                const isPractice = quiz.quizType === 'practice'
                const totalQ = quiz.questions?.length || quiz.totalQuestions || 0

                return (
                  <div
                    key={qId}
                    className="card p-5 border border-slate-200 dark:border-white/10 hover:border-brand-500/40 transition-all shadow-sm hover:shadow-md flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className={`badge text-[10px] font-bold py-0.5 px-2.5 border ${
                          isPractice
                            ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
                            : 'bg-brand-500/10 text-brand-600 dark:text-brand-400 border-brand-500/20'
                        }`}>
                          {isPractice ? 'Ôn tập tự do' : 'Phòng thi chính thức'}
                        </span>
                        <span className="text-[11px] text-slate-400 font-mono">
                          {totalQ} câu hỏi
                        </span>
                      </div>

                      <h3 className="font-bold text-base text-slate-900 dark:text-white mb-1.5 line-clamp-2 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                        {quiz.title}
                      </h3>

                      <p className="text-xs text-slate-500 dark:text-white/50 line-clamp-2 mb-4 leading-relaxed">
                        {quiz.description || 'Bài kiểm tra đánh giá năng lực học phần.'}
                      </p>
                    </div>

                    <div className="pt-3.5 border-t border-slate-200 dark:border-white/5 flex items-center justify-between text-xs">
                      <div className="text-[11px] text-slate-400 font-medium">
                        {quiz.category || 'Công nghệ phần mềm'}
                      </div>

                      {/* Prominent Action Button / Hover Tool */}
                      <Link
                        to={`/quiz/play/${qId}`}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold shadow-xs transition-transform active:scale-95 ${
                          isPractice
                            ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                            : 'btn-primary'
                        }`}
                      >
                        <Play size={13} />
                        <span>{isPractice ? 'Bắt đầu ôn' : 'Vào thi ngay'}</span>
                      </Link>
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="card p-0 overflow-hidden shadow-sm">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-white/5 border-b border-slate-200 dark:border-white/10 text-slate-600 dark:text-white/60 font-semibold uppercase">
                  <tr>
                    <th className="py-3 px-4">Đề thi</th>
                    <th className="py-3 px-4">Môn học</th>
                    <th className="py-3 px-4 text-center">Phân loại</th>
                    <th className="py-3 px-4 text-center">Số câu</th>
                    <th className="py-3 px-4 text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-white/5">
                  {filteredQuizzes.map(quiz => {
                    const qId = quiz.id || quiz._id
                    const isPractice = quiz.quizType === 'practice'
                    return (
                      <tr key={qId} className="hover:bg-slate-50/70 dark:hover:bg-white/[0.02]">
                        <td className="py-3.5 px-4">
                          <div className="font-semibold text-slate-900 dark:text-white">{quiz.title}</div>
                          <div className="text-[11px] text-slate-400">{quiz.description}</div>
                        </td>
                        <td className="py-3.5 px-4 text-slate-600 dark:text-white/70">{quiz.category}</td>
                        <td className="py-3.5 px-4 text-center">
                          <span className={`badge text-[10px] font-bold ${isPractice ? 'bg-emerald-500/10 text-emerald-600' : 'bg-brand-500/10 text-brand-600'}`}>
                            {isPractice ? 'Ôn tập' : 'Thi'}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-center font-mono font-medium">{quiz.questions?.length || 0}</td>
                        <td className="py-3.5 px-4 text-right">
                          <Link to={`/quiz/play/${qId}`} className="btn-primary text-xs py-1.5 px-3 inline-flex items-center gap-1">
                            <span>Vào thi</span>
                            <ArrowRight size={12} />
                          </Link>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* TAB 2: KẾT QUẢ & BÀI LÀM CỦA TÔI (Core requirement) */}
      {/* ------------------------------------------------------------- */}
      {activeTab === 'results' && (
        <div>
          {/* Titled Section: Header & search */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-6 p-4 rounded-2xl bg-slate-100/70 dark:bg-white/[0.03] border border-slate-200 dark:border-white/8">
            <div className="relative flex-1 max-w-sm">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-white/40" />
              <input
                type="text"
                placeholder="Tìm theo tên bài thi đã làm..."
                value={resultSearch}
                onChange={e => setResultSearch(e.target.value)}
                className="input text-xs py-2 pl-9 w-full"
              />
            </div>

            <div className="text-xs text-slate-500 dark:text-white/40">
              Tổng số bài đã hoàn thành: <strong className="text-slate-900 dark:text-white">{myResults.length}</strong>
            </div>
          </div>

          {resultsLoading ? (
            <div className="flex flex-col items-center justify-center py-20 gap-3">
              <Loader2 size={32} className="animate-spin text-emerald-500" />
              <p className="text-xs text-slate-500 dark:text-white/40">Đang tải lịch sử điểm thi của bạn…</p>
            </div>
          ) : filteredResults.length === 0 ? (
            <div className="card text-center py-16 border-dashed">
              <Trophy size={36} className="text-slate-300 dark:text-white/20 mx-auto mb-2" />
              <p className="text-slate-800 dark:text-white/70 font-semibold text-sm">Chưa có kết quả làm bài nào</p>
              <p className="text-slate-500 dark:text-white/40 text-xs mt-1 mb-4">
                Hãy chọn một bài thi ở tab "Phòng Thi & Đề Ôn Tập" để thử sức nhé!
              </p>
              <button
                type="button"
                onClick={() => setActiveTab('exams')}
                className="btn-primary text-xs py-2 px-4 inline-flex items-center gap-1.5"
              >
                <BookOpen size={14} />
                <span>Khám phá đề thi ngay</span>
              </button>
            </div>
          ) : (
            <div className="card p-0 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 dark:bg-white/5 border-b border-slate-200 dark:border-white/10 text-slate-600 dark:text-white/60 font-semibold uppercase tracking-wider">
                    <tr>
                      <th className="py-3.5 px-4">#</th>
                      <th className="py-3.5 px-4">Tên bài thi</th>
                      <th className="py-3.5 px-4 text-center">Điểm số</th>
                      <th className="py-3.5 px-4 text-center">Tỷ lệ</th>
                      <th className="py-3.5 px-4 text-center">Giám sát</th>
                      <th className="py-3.5 px-4">Ngày nộp</th>
                      <th className="py-3.5 px-4 text-right">Chi tiết bài làm</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-white/5">
                    {filteredResults.map((r, idx) => {
                      const resId = r._id || r.id
                      const pct = Number(r.percentage) || 0
                      const pctColor = pct >= 80 ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20' :
                                       pct >= 50 ? 'text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/20' :
                                       'text-red-600 dark:text-red-400 bg-red-500/10 border-red-500/20'
                      const violations = Number(r.tabSwitchCount) || 0
                      const isDisq = Boolean(r.isDisqualified)

                      return (
                        <tr key={resId} className="hover:bg-slate-50/70 dark:hover:bg-white/[0.02] transition-colors">
                          <td className="py-3.5 px-4 text-slate-400 font-mono font-medium">
                            {idx + 1}
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="font-semibold text-slate-900 dark:text-white">
                              {r.quiz?.title || 'Bài kiểm tra trắc nghiệm'}
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-white/40">
                              {r.quiz?.category || 'Công nghệ phần mềm'}
                            </div>
                          </td>
                          <td className="py-3.5 px-4 text-center font-mono font-bold text-slate-900 dark:text-white">
                            {isDisq ? (
                              <span className="text-red-600 line-through">0/{r.totalQuestions}</span>
                            ) : (
                              `${r.score}/${r.totalQuestions}`
                            )}
                          </td>
                          <td className="py-3.5 px-4 text-center">
                            <span className={`inline-block px-2.5 py-0.5 rounded-full font-mono font-bold text-[11px] border ${isDisq ? 'bg-red-500/10 text-red-600' : pctColor}`}>
                              {isDisq ? '0%' : `${pct}%`}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-center">
                            {isDisq ? (
                              <span className="badge bg-red-500/15 text-red-600 border border-red-500/30 text-[10px] font-bold">
                                🚫 Bị hủy thi
                              </span>
                            ) : violations > 0 ? (
                              <span className="badge bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/30 text-[10px]">
                                ⚠️ Rời tab {violations} lần
                              </span>
                            ) : (
                              <span className="badge bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 text-[10px]">
                                ✓ Nghiêm túc
                              </span>
                            )}
                          </td>
                          <td className="py-3.5 px-4 text-slate-500 dark:text-white/50 font-mono text-[11px] whitespace-nowrap">
                            {new Date(r.completedAt || r.createdAt).toLocaleString('vi-VN')}
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            {/* One-Window Drilldown to review */}
                            <Link
                              to={`/quiz/results/${resId}`}
                              className="btn-secondary text-xs py-1.5 px-3 inline-flex items-center gap-1.5 text-brand-600 dark:text-brand-400 hover:text-brand-700"
                              title="Xem lại từng câu hỏi, đáp án đã chọn và giải thích chi tiết"
                            >
                              <Eye size={13} />
                              <span>Xem lại bài</span>
                              <ChevronRight size={13} />
                            </Link>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* TAB 3: LỚP HỌC CỦA TÔI */}
      {/* ------------------------------------------------------------- */}
      {activeTab === 'classrooms' && (
        <div>
          {classroomsLoading ? (
            <div className="flex flex-col items-center justify-center py-20 gap-3">
              <Loader2 size={32} className="animate-spin text-blue-500" />
              <p className="text-xs text-slate-500 dark:text-white/40">Đang tải danh sách lớp học…</p>
            </div>
          ) : classrooms.length === 0 ? (
            <div className="card text-center py-16 border-dashed">
              <School size={36} className="text-slate-300 dark:text-white/20 mx-auto mb-2" />
              <p className="text-slate-800 dark:text-white/70 font-semibold text-sm">Bạn chưa được thêm vào lớp học nào</p>
              <p className="text-slate-500 dark:text-white/40 text-xs mt-1">
                Giảng viên phụ trách sẽ thêm bạn vào lớp qua Email hoặc Mã sinh viên.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {classrooms.map(c => (
                <div key={c.id} className="card p-5 border border-slate-200 dark:border-white/10 hover:border-blue-500/40 transition-colors shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="badge bg-blue-500/10 text-blue-600 dark:text-blue-400 font-mono font-bold text-xs border border-blue-500/20">
                        {c.code}
                      </span>
                      <span className="text-[11px] text-slate-400">
                        {c.student_count || 1} sinh viên
                      </span>
                    </div>

                    <h3 className="font-bold text-base text-slate-900 dark:text-white mb-1.5">
                      {c.name}
                    </h3>

                    <p className="text-xs text-slate-500 dark:text-white/50 line-clamp-2 mb-4">
                      {c.description || 'Lớp học phần chính khóa tại Trường ĐH Bách Khoa.'}
                    </p>
                  </div>

                  <div className="pt-3.5 border-t border-slate-200 dark:border-white/5 flex items-center justify-between text-xs">
                    <span className="text-[11px] text-slate-500 dark:text-white/50">
                      GV: <strong className="text-slate-800 dark:text-white/80">{c.teacher_name || 'Giảng viên'}</strong>
                    </span>
                    <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">
                      Đang học
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* TAB 4: ÔN NHANH 5 PHÚT (Microbreaks Pattern) */}
      {/* ------------------------------------------------------------- */}
      {activeTab === 'quick-review' && (
        <div className="card p-6 border border-amber-200 dark:border-amber-500/20 bg-amber-50/40 dark:bg-amber-950/15 max-w-2xl mx-auto text-center">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto mb-3.5">
            <Coffee size={28} />
          </div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
            Góc Ôn Nhanh 5 Phút (Microbreaks)
          </h2>
          <p className="text-xs text-slate-600 dark:text-white/60 mb-5 leading-relaxed max-w-md mx-auto">
            Áp dụng mẫu thiết kế <strong>Microbreaks</strong>: Tận dụng vài phút rảnh rỗi giữa các tiết học để trả lời 3-5 câu trắc nghiệm ngắn, không áp lực thi cử và xem ngay đáp án giải thích.
          </p>

          <div className="flex items-center justify-center gap-3">
            <button
              onClick={() => {
                const practiceQuiz = quizzes.find(q => q.quizType === 'practice') || quizzes[0]
                if (practiceQuiz) {
                  navigate(`/quiz/play/${practiceQuiz.id || practiceQuiz._id}`)
                }
              }}
              className="btn-primary text-xs py-2.5 px-5 inline-flex items-center gap-2"
            >
              <Sparkles size={16} />
              <span>Bắt đầu phiên ôn 5 phút</span>
            </button>
          </div>
        </div>
      )}

        </main>
      </div>
    </div>
  )
}

