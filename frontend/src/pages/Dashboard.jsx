import { useState, useEffect, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import api from '../api'
import QuizSubmissionsModal from '../components/QuizSubmissionsModal'
import {
  Plus,
  Play,
  Edit2,
  Trash2,
  BarChart2,
  BookOpen,
  Users,
  Loader2,
  AlertCircle,
  ShieldCheck,
  Compass,
  CheckCircle2,
  LayoutGrid,
  List,
  Sparkles,
  Search,
  SlidersHorizontal,
  Flame,
  Award,
  ArrowRight,
  X,
  Clock,
  Eye
} from 'lucide-react'

function DifficultyBadge({ level }) {
  const map = {
    easy: { text: 'Dễ', cls: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25' },
    medium: { text: 'Trung bình', cls: 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/25' },
    hard: { text: 'Khó', cls: 'bg-red-500/15 text-red-600 dark:text-red-400 border border-red-500/25' }
  }
  const badge = map[level] || map.medium
  return <span className={`badge ${badge.cls}`}>{badge.text}</span>
}

export default function Dashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()

  // Tab switch
  const [activeTab, setActiveTab] = useState('main') // 'main' | 'browse'

  // Alternative Views: Grid View vs Table List View
  const [viewMode, setViewMode] = useState('grid') // 'grid' | 'table'

  // Data states
  const [quizzes, setQuizzes] = useState([])
  const [browseQuizzes, setBrowseQuizzes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [deletingId, setDeletingId] = useState(null)

  // Filters & Search (Satisficing)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDifficulty, setSelectedDifficulty] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')

  // Quick Inspector Panel (Two-Panel / One-Window Drilldown)
  const [inspectQuiz, setInspectQuiz] = useState(null)

  // Gradebook / Submissions Modal (FR-12)
  const [submissionsQuiz, setSubmissionsQuiz] = useState(null)

  const isAdmin = user?.role === 'admin'
  const isTeacher = user?.role === 'teacher'
  const isStudent = user?.role === 'student'
  const canManage = isAdmin || isTeacher

  // Fetch management quizzes (Teacher: own, Admin: all)
  const fetchMyQuizzes = () => {
    setLoading(true)
    api.get('/quizzes/my')
      .then(r => setQuizzes(r.data.quizzes || []))
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }

  // Fetch public catalog
  const fetchPublicQuizzes = () => {
    api.get('/quizzes')
      .then(r => setBrowseQuizzes(r.data.quizzes || []))
      .catch(() => {})
  }

  useEffect(() => {
    if (canManage) {
      fetchMyQuizzes()
      fetchPublicQuizzes()
    } else {
      // Student: only fetch public
      setLoading(true)
      api.get('/quizzes')
        .then(r => setQuizzes(r.data.quizzes || []))
        .catch(e => setError(e.message))
        .finally(() => setLoading(false))
    }
  }, [user])

  // Delete Quiz (Safe Exploration with confirm)
  const deleteQuiz = async (id, title) => {
    const confirmMsg = isAdmin
      ? `[Admin] Bạn có chắc chắn muốn xóa đề thi "${title}" khỏi hệ thống không?`
      : `Bạn có chắc chắn muốn xóa đề thi "${title}" không? Thao tác này không thể hoàn tác.`

    if (!confirm(confirmMsg)) return
    setDeletingId(id)
    try {
      await api.delete(`/quizzes/${id}`)
      setQuizzes(q => q.filter(x => (x._id !== id && x.id !== id)))
      if (inspectQuiz && (inspectQuiz._id === id || inspectQuiz.id === id)) {
        setInspectQuiz(null)
      }
    } catch (e) {
      alert(e.message || 'Lỗi khi xóa đề thi')
    } finally {
      setDeletingId(null)
    }
  }

  // Lọc danh sách tức thì (Instant Gratification & Satisficing)
  const displayedList = activeTab === 'browse' ? browseQuizzes : quizzes

  const filteredQuizzes = useMemo(() => {
    return displayedList.filter(q => {
      const matchSearch = !searchTerm ||
        q.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.category?.toLowerCase().includes(searchTerm.toLowerCase())
      const matchDiff = !selectedDifficulty || q.difficulty === selectedDifficulty
      const matchCat = !selectedCategory || q.category === selectedCategory
      return matchSearch && matchDiff && matchCat
    })
  }, [displayedList, searchTerm, selectedDifficulty, selectedCategory])

  // Danh mục độc nhất
  const categories = useMemo(() => {
    const cats = new Set(displayedList.map(q => q.category).filter(Boolean))
    return Array.from(cats)
  }, [displayedList])

  // Personal Recommendations & Social Proof (Other People's Advice)
  const popularQuizzes = useMemo(() => {
    return [...displayedList]
      .filter(q => (q.totalAttempts || 0) > 0 || q.isPublished)
      .sort((a, b) => (b.totalAttempts || 0) - (a.totalAttempts || 0))
      .slice(0, 3)
  }, [displayedList])

  // Summary Metrics
  const totalAttempts = quizzes.reduce((sum, q) => sum + (q.totalAttempts || 0), 0)
  const avgSystemScore = quizzes.length > 0
    ? Math.round(quizzes.reduce((sum, q) => sum + (q.averageScore || 0), 0) / quizzes.length)
    : 0

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 animate-fade-in">

      {/* TOP PROFILE & DIAGONAL BALANCE BANNER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-200 dark:border-white/8">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Xin chào, {user?.name ? user.name.split(' ').slice(-1)[0] : 'Bạn'} 👋
            </h1>
            {isAdmin && (
              <span className="badge bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-500/30 flex items-center gap-1 text-xs font-semibold">
                <ShieldCheck size={13} /> Quản Trị Viên (Admin)
              </span>
            )}
            {isTeacher && (
              <span className="badge bg-brand-100 dark:bg-brand-500/20 text-brand-700 dark:text-brand-300 border border-brand-200 dark:border-brand-500/30 text-xs font-semibold">
                Giảng Viên
              </span>
            )}
            {isStudent && (
              <span className="badge bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30 text-xs font-semibold">
                Sinh Viên
              </span>
            )}
          </div>
          <p className="text-slate-600 dark:text-white/60 text-xs sm:text-sm mt-1">
            {isAdmin
              ? 'Toàn quyền kiểm duyệt, quản lý tất cả đề thi và số liệu toàn hệ thống'
              : isTeacher
                ? 'Hệ thống biên soạn và thống kê kết quả làm bài của sinh viên'
                : 'Khám phá các bài trắc nghiệm kiến thức và nâng cao kỹ năng'}
          </p>
        </div>

        {/* Tab & CTA Controls */}
        <div className="flex items-center gap-3 self-start md:self-auto flex-wrap">
          {canManage && (
            <div className="inline-flex rounded-xl bg-slate-100 dark:bg-white/5 p-1 border border-slate-200 dark:border-white/10 text-xs">
              <button
                type="button"
                onClick={() => setActiveTab('main')}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all flex items-center gap-1.5 ${
                  activeTab === 'main' ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-700 dark:text-white/60 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <BookOpen size={13} />
                <span>{isAdmin ? 'Quản Lý Tất Cả Đề' : 'Đề Thi Của Tôi'}</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('browse')}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all flex items-center gap-1.5 ${
                  activeTab === 'browse' ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-700 dark:text-white/60 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Compass size={13} />
                <span>Khám Phá & Thi Thử</span>
              </button>
            </div>
          )}

          {canManage && (
            <Link to="/quiz/create" className="btn-primary text-xs py-2 px-3.5 flex items-center gap-1.5">
              <Plus size={15} /> Tạo Đề Mới
            </Link>
          )}
        </div>
      </div>

      {/* METRIC PROPERTY SHEETS (FOR TEACHER / ADMIN) */}
      {canManage && activeTab === 'main' && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="card p-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-brand-500/20 text-brand-600 dark:text-brand-400">
                <BookOpen size={20} />
              </div>
              <div>
                <p className="text-slate-600 dark:text-white/60 text-xs font-semibold uppercase tracking-wider">
                  {isAdmin ? 'Tổng Số Đề Hệ Thống' : 'Đề Thi Bạn Đã Tạo'}
                </p>
                <p className="text-2xl font-bold font-display text-slate-900 dark:text-white mt-0.5">{quizzes.length}</p>
              </div>
            </div>
          </div>

          <div className="card p-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-600 dark:text-emerald-400">
                <Users size={20} />
              </div>
              <div>
                <p className="text-slate-600 dark:text-white/60 text-xs font-semibold uppercase tracking-wider">Lượt Thí Sinh Làm Bài</p>
                <p className="text-2xl font-bold font-display text-slate-900 dark:text-white mt-0.5">{totalAttempts}</p>
              </div>
            </div>
          </div>

          <div className="card p-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-600 dark:text-amber-400">
                <BarChart2 size={20} />
              </div>
              <div>
                <p className="text-slate-600 dark:text-white/60 text-xs font-semibold uppercase tracking-wider">Điểm Trung Bình</p>
                <p className="text-2xl font-bold font-display text-slate-900 dark:text-white mt-0.5">{avgSystemScore}%</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TITLED SECTION: PERSONAL RECOMMENDATIONS & OTHER PEOPLE'S ADVICE */}
      {popularQuizzes.length > 0 && (
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-3">
            <Flame size={16} className="text-amber-500" />
            <h2 className="font-display font-semibold text-slate-900 dark:text-white text-base">
              Đề Thi Nổi Bật & Được Quan Tâm Nhất (Social Proof & Recommendations)
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {popularQuizzes.map(quiz => {
              const qId = quiz._id || quiz.id
              return (
                <div
                  key={qId}
                  onClick={() => setInspectQuiz(quiz)}
                  className="card hover:border-brand-500/40 p-4 cursor-pointer transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <DifficultyBadge level={quiz.difficulty} />
                      <span className="text-[11px] text-slate-600 dark:text-white/50 flex items-center gap-1 font-mono font-medium">
                        <Users size={11} /> {quiz.totalAttempts || 0} lượt thi
                      </span>
                    </div>
                    <h4 className="font-display font-semibold text-slate-900 dark:text-white text-sm group-hover:text-brand-600 dark:group-hover:text-brand-300 transition-colors line-clamp-1">
                      {quiz.title}
                    </h4>
                    {quiz.description && (
                      <p className="text-slate-600 dark:text-white/60 text-xs mt-1 line-clamp-2">{quiz.description}</p>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-3 mt-3 border-t border-slate-200 dark:border-white/5 text-xs">
                    <span className="text-slate-600 dark:text-white/50 text-[11px] font-medium">{quiz.category || 'Chung'}</span>
                    <Link
                      to={`/quiz/play/${qId}`}
                      onClick={e => e.stopPropagation()}
                      className="text-brand-600 dark:text-brand-400 hover:text-brand-500 flex items-center gap-1 font-semibold"
                    >
                      <span>Vào thi</span> <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* TITLED SECTION: ALL QUIZZES WITH FILTERS & ALTERNATIVE VIEWS */}
      <div>
        {/* Ribbon: Filter Controls + Search + Grid/Table Toggle */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 p-4 rounded-2xl bg-slate-100/80 dark:bg-white/[0.03] border border-slate-200 dark:border-white/8">
          <div className="flex items-center gap-3 flex-1 flex-wrap">
            {/* Search Input */}
            <div className="relative min-w-48 flex-1 max-w-xs">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-white/40" />
              <input
                type="text"
                className="input text-xs py-2 pl-9"
                placeholder="Tìm kiếm theo tiêu đề, danh mục…"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Difficulty Filter */}
            <select
              className="input text-xs py-2 max-w-36 cursor-pointer"
              value={selectedDifficulty}
              onChange={e => setSelectedDifficulty(e.target.value)}
            >
              <option value="">Tất cả độ khó</option>
              <option value="easy">Dễ (Easy)</option>
              <option value="medium">Trung bình</option>
              <option value="hard">Khó (Hard)</option>
            </select>

            {/* Category Filter */}
            {categories.length > 0 && (
              <select
                className="input text-xs py-2 max-w-40 cursor-pointer"
                value={selectedCategory}
                onChange={e => setSelectedCategory(e.target.value)}
              >
                <option value="">Tất cả danh mục</option>
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            )}
          </div>

          {/* Alternative Views Switch: Grid vs Table */}
          <div className="flex items-center gap-1.5 self-end sm:self-auto">
            <span className="text-slate-600 dark:text-white/60 text-xs mr-1 hidden sm:inline font-medium">Hiển thị:</span>
            <div className="inline-flex rounded-xl bg-white dark:bg-white/5 p-1 border border-slate-200 dark:border-white/10 text-xs">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg transition-colors ${
                  viewMode === 'grid' ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white'
                }`}
                title="Dạng thẻ lưới (Grid View)"
              >
                <LayoutGrid size={14} />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className={`p-1.5 rounded-lg transition-colors ${
                  viewMode === 'table' ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white'
                }`}
                title="Dạng danh sách bảng (Table List View)"
              >
                <List size={14} />
              </button>
            </div>
          </div>
        </div>

        {loading && (
          <div className="flex justify-center py-16">
            <Loader2 size={28} className="animate-spin text-brand-500" />
          </div>
        )}

        {error && (
          <div className="card text-red-600 dark:text-red-400 flex items-center gap-2 mb-6 border border-red-200 dark:border-red-500/20">
            <AlertCircle size={16} /> <span>{error}</span>
          </div>
        )}

        {!loading && filteredQuizzes.length === 0 && (
          <div className="card text-center py-16">
            <BookOpen size={36} className="text-slate-300 dark:text-white/20 mx-auto mb-3" />
            <p className="text-slate-800 dark:text-white/70 font-semibold">Chưa có đề thi nào phù hợp</p>
            <p className="text-slate-500 dark:text-white/30 text-xs mt-1">
              Thử thay đổi từ khóa tìm kiếm hoặc bấm nút Tạo đề thi mới.
            </p>
          </div>
        )}

        {/* TWO-PANEL / ONE-WINDOW DRILLDOWN: MAIN LIST + QUICK INSPECTOR */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className={`${inspectQuiz ? 'lg:col-span-8' : 'lg:col-span-12'} transition-all duration-300`}>

            {/* VIEW MODE 1: CARD GRID VIEW */}
            {viewMode === 'grid' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredQuizzes.map(quiz => {
                  const qId = quiz._id || quiz.id
                  const creatorName = quiz.createdBy?.name || quiz.creatorName || 'Giảng viên'
                  const isOwner = user && (String(quiz.createdBy?.id || quiz.createdBy) === String(user.id))
                  const canEdit = isAdmin || isOwner

                  return (
                    <div
                      key={qId}
                      onClick={() => setInspectQuiz(quiz)}
                      className={`card hover:border-brand-500/40 transition-all cursor-pointer flex flex-col ${
                        inspectQuiz && (inspectQuiz._id === qId || inspectQuiz.id === qId)
                          ? 'border-brand-500 bg-brand-50/50 dark:bg-brand-500/[0.06] shadow-lg shadow-brand-500/10'
                          : ''
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="font-display font-semibold text-slate-900 dark:text-white text-base leading-snug line-clamp-1">
                          {quiz.title}
                        </h3>
                        <DifficultyBadge level={quiz.difficulty} />
                      </div>

                      {quiz.description && (
                        <p className="text-slate-600 dark:text-white/60 text-xs mb-3 line-clamp-2 flex-1">{quiz.description}</p>
                      )}

                      <div className="flex items-center gap-3 text-xs text-slate-600 dark:text-white/50 mb-3 pt-2.5 border-t border-slate-200 dark:border-white/5 flex-wrap">
                        <span className="flex items-center gap-1 font-medium">
                          <BookOpen size={11} /> {quiz.questions?.length || quiz.questionCount || 0} câu
                        </span>
                        <span className="flex items-center gap-1 font-medium">
                          <Users size={11} /> {quiz.totalAttempts || 0} lượt thi
                        </span>
                        {quiz.category && (
                          <span className="bg-slate-100 dark:bg-white/5 px-2 py-0.5 rounded text-[11px] text-slate-700 dark:text-white/60 border border-slate-200 dark:border-white/5 font-medium">
                            {quiz.category}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between text-xs text-slate-600 dark:text-white/50 pt-2 border-t border-slate-200 dark:border-white/5 mt-auto">
                        <span className="truncate max-w-[120px] font-medium">Bởi: {creatorName}</span>

                        <div className="flex items-center gap-1.5" onClick={e => e.stopPropagation()}>
                          {canEdit && (
                            <Link
                              to={`/quiz/edit/${qId}`}
                              className="p-1.5 rounded-lg text-slate-500 dark:text-white/40 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                              title="Chỉnh sửa đề thi"
                            >
                              <Edit2 size={13} />
                            </Link>
                          )}
                          {canEdit && (
                            <button
                              onClick={() => setSubmissionsQuiz(quiz)}
                              className="p-1.5 rounded-lg text-slate-500 dark:text-white/40 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 transition-colors"
                              title="Xem bảng điểm & kết quả làm bài"
                            >
                              <Award size={13} />
                            </button>
                          )}
                          {canEdit && (
                            <button
                              onClick={() => deleteQuiz(qId, quiz.title)}
                              disabled={deletingId === qId}
                              className="p-1.5 rounded-lg text-slate-500 dark:text-white/40 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
                              title="Xóa đề thi"
                            >
                              {deletingId === qId ? <Loader2 size={13} className="animate-spin" /> : <Trash2 size={13} />}
                            </button>
                          )}
                          <Link
                            to={`/quiz/play/${qId}`}
                            className="btn-primary text-xs py-1 px-3 ml-1 flex items-center gap-1"
                          >
                            <Play size={10} fill="currentColor" /> Thi
                          </Link>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}

            {/* VIEW MODE 2: TABLE LIST VIEW (Alternative Views) */}
            {viewMode === 'table' && (
              <div className="card p-0 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 dark:bg-white/5 border-b border-slate-200 dark:border-white/10 text-slate-600 dark:text-white/50 uppercase tracking-wider font-semibold">
                      <tr>
                        <th className="py-3 px-4">Tiêu đề đề thi</th>
                        <th className="py-3 px-4">Độ khó</th>
                        <th className="py-3 px-4">Số câu</th>
                        <th className="py-3 px-4">Lượt thi</th>
                        <th className="py-3 px-4">Người tạo</th>
                        <th className="py-3 px-4 text-right">Thao tác</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-white/5">
                      {filteredQuizzes.map(quiz => {
                        const qId = quiz._id || quiz.id
                        const creatorName = quiz.createdBy?.name || quiz.creatorName || 'Giảng viên'
                        const isOwner = user && (String(quiz.createdBy?.id || quiz.createdBy) === String(user.id))
                        const canEdit = isAdmin || isOwner

                        return (
                          <tr
                            key={qId}
                            onClick={() => setInspectQuiz(quiz)}
                            className="hover:bg-slate-50/80 dark:hover:bg-white/[0.04] cursor-pointer transition-colors"
                          >
                            <td className="py-3.5 px-4">
                              <p className="font-semibold text-slate-900 dark:text-white text-xs">{quiz.title}</p>
                              <p className="text-slate-600 dark:text-white/50 text-[11px] truncate max-w-xs">{quiz.description}</p>
                            </td>
                            <td className="py-3.5 px-4">
                              <DifficultyBadge level={quiz.difficulty} />
                            </td>
                            <td className="py-3.5 px-4 text-slate-700 dark:text-white/70 font-mono font-medium">
                              {quiz.questions?.length || quiz.questionCount || 0}
                            </td>
                            <td className="py-3.5 px-4 text-slate-700 dark:text-white/70 font-mono font-medium">
                              {quiz.totalAttempts || 0}
                            </td>
                            <td className="py-3.5 px-4 text-slate-700 dark:text-white/60 font-medium">
                              {creatorName}
                            </td>
                            <td className="py-3.5 px-4 text-right" onClick={e => e.stopPropagation()}>
                              <div className="flex items-center justify-end gap-1.5">
                                {canEdit && (
                                  <Link
                                    to={`/quiz/edit/${qId}`}
                                    className="p-1.5 rounded-lg text-slate-600 dark:text-white/50 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10"
                                    title="Chỉnh sửa"
                                  >
                                    <Edit2 size={13} />
                                  </Link>
                                )}
                                {canEdit && (
                                  <button
                                    onClick={() => setSubmissionsQuiz(quiz)}
                                    className="p-1.5 rounded-lg text-slate-600 dark:text-white/50 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 transition-colors"
                                    title="Xem bảng điểm & kết quả nộp bài"
                                  >
                                    <Award size={13} />
                                  </button>
                                )}
                                {canEdit && (
                                  <button
                                    onClick={() => deleteQuiz(qId, quiz.title)}
                                    disabled={deletingId === qId}
                                    className="p-1.5 rounded-lg text-slate-600 dark:text-white/50 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10"
                                    title="Xóa"
                                  >
                                    {deletingId === qId ? <Loader2 size={13} className="animate-spin" /> : <Trash2 size={13} />}
                                  </button>
                                )}
                                <Link
                                  to={`/quiz/play/${qId}`}
                                  className="btn-primary text-xs py-1 px-3 ml-1"
                                >
                                  Thi
                                </Link>
                              </div>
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

          {/* TWO-PANEL QUICK INSPECTOR DRAWER (One-Window Drilldown & Property Sheet) */}
          {inspectQuiz && (
            <div className="lg:col-span-4 panel-sidebar sticky top-20 animate-fade-in space-y-4">
              <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-200 dark:border-white/10">
                <div>
                  <span className="badge bg-brand-100 dark:bg-brand-500/20 text-brand-700 dark:text-brand-300 text-[11px] mb-1 font-semibold">Chi tiết đề thi</span>
                  <h3 className="font-display font-bold text-slate-900 dark:text-white text-base leading-snug">
                    {inspectQuiz.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setInspectQuiz(null)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 dark:text-white/40 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                  title="Đóng bảng chi tiết"
                >
                  <X size={16} />
                </button>
              </div>

              {inspectQuiz.description && (
                <p className="text-slate-600 dark:text-white/60 text-xs leading-relaxed">{inspectQuiz.description}</p>
              )}

              {/* Property Sheet */}
              <div className="grid grid-cols-2 gap-2 text-xs py-2 border-y border-slate-200 dark:border-white/5">
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5">
                  <p className="text-slate-600 dark:text-white/60 text-[10px] uppercase tracking-wider font-semibold">Độ khó</p>
                  <p className="text-slate-900 dark:text-white font-semibold mt-0.5 capitalize">{inspectQuiz.difficulty || 'Trung bình'}</p>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5">
                  <p className="text-slate-600 dark:text-white/60 text-[10px] uppercase tracking-wider font-semibold">Số câu hỏi</p>
                  <p className="text-brand-600 dark:text-brand-400 font-semibold font-mono mt-0.5">
                    {inspectQuiz.questions?.length || inspectQuiz.questionCount || 0} câu
                  </p>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5">
                  <p className="text-slate-600 dark:text-white/60 text-[10px] uppercase tracking-wider font-semibold">Lượt thi</p>
                  <p className="text-slate-900 dark:text-white font-semibold font-mono mt-0.5">{inspectQuiz.totalAttempts || 0}</p>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5">
                  <p className="text-slate-600 dark:text-white/60 text-[10px] uppercase tracking-wider font-semibold">Điểm trung bình</p>
                  <p className="text-emerald-600 dark:text-emerald-400 font-semibold font-mono mt-0.5">{inspectQuiz.averageScore || 0}%</p>
                </div>
              </div>

              <div className="text-xs text-slate-600 dark:text-white/60 font-medium">
                <span>Người tạo: </span>
                <span className="text-slate-900 dark:text-white font-semibold">
                  {inspectQuiz.createdBy?.name || inspectQuiz.creatorName || 'Giảng viên'}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-200 dark:border-white/10 flex gap-2">
                <Link
                  to={`/quiz/play/${inspectQuiz._id || inspectQuiz.id}`}
                  className="btn-primary flex-1 text-xs py-2.5 flex items-center justify-center gap-1.5"
                >
                  <Play size={13} fill="currentColor" /> Bắt Đầu Làm Bài
                </Link>

                {(isAdmin || (user && String(inspectQuiz.createdBy?.id || inspectQuiz.createdBy) === String(user.id))) && (
                  <>
                    <button
                      onClick={() => setSubmissionsQuiz(inspectQuiz)}
                      className="btn-secondary text-xs py-2.5 px-3 flex items-center justify-center gap-1.5"
                      title="Xem bảng điểm & kết quả nộp bài"
                    >
                      <Award size={13} />
                      <span>Bảng điểm</span>
                    </button>
                    <Link
                      to={`/quiz/edit/${inspectQuiz._id || inspectQuiz.id}`}
                      className="btn-secondary text-xs py-2.5 px-3 flex items-center justify-center"
                      title="Chỉnh sửa"
                    >
                      <Edit2 size={13} />
                    </Link>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Modal Bảng Điểm Thí Sinh (FR-12) */}
      {submissionsQuiz && (
        <QuizSubmissionsModal
          quiz={submissionsQuiz}
          onClose={() => setSubmissionsQuiz(null)}
        />
      )}
    </div>
  )
}
