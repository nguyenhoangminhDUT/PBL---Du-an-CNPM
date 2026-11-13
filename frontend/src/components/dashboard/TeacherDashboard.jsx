import { useState, useEffect, useCallback, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../../api'
import QuizSubmissionsModal from '../QuizSubmissionsModal'
import { getSocket } from '../../utils/socket'
import {
  BookOpen,
  School,
  Users,
  ShieldAlert,
  Search,
  Plus,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Eye,
  Edit2,
  Trash2,
  BarChart2,
  Sparkles,
  Layers,
  ArrowRight,
  Clock,
  Radio,
  FileSpreadsheet,
  Copy,
  Check,
  AlertTriangle,
  X,
  UserPlus,
  Compass,
  Filter,
  LayoutGrid,
  List,
  Edit3,
  Ban,
  ChevronRight,
  ChevronDown
} from 'lucide-react'

function DifficultyBadge({ level }) {
  const map = {
    easy: { text: 'Dễ', cls: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20' },
    medium: { text: 'Vừa', cls: 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20' },
    hard: { text: 'Khó', cls: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20' }
  }
  const badge = map[level] || map.medium
  return <span className={`badge text-[11px] font-medium py-0.5 px-2 ${badge.cls}`}>{badge.text}</span>
}

export default function TeacherDashboard({ user }) {
  const navigate = useNavigate()

  // Card Stack Tabs: 'quizzes' | 'proctoring' | 'classrooms' | 'knowledge'
  const [activeTab, setActiveTab] = useState('quizzes')

  // Common notifications
  const [actionSuccess, setActionSuccess] = useState('')
  const [error, setError] = useState('')

  // -------------------------------------------------------------
  // TAB 1: QUIZZES DATA & ACTIONS
  // -------------------------------------------------------------
  const [quizzes, setQuizzes] = useState([])
  const [quizzesLoading, setQuizzesLoading] = useState(true)
  const [searchQuiz, setSearchQuiz] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedDifficulty, setSelectedDifficulty] = useState('')
  const [quizViewMode, setQuizViewMode] = useState('grid') // 'grid' | 'list'
  const [copiedPin, setCopiedPin] = useState('')

  // Submissions drilldown modal for a single quiz
  const [submissionsQuiz, setSubmissionsQuiz] = useState(null)

  // Safe Exploration: Delete Quiz Modal
  const [deleteQuizTarget, setDeleteQuizTarget] = useState(null)
  const [deletingQuiz, setDeletingQuiz] = useState(false)

  // AI Prompt Assistant state
  const [aiTopic, setAiTopic] = useState('')
  const [aiCount, setAiCount] = useState(10)
  const [aiDifficulty, setAiDifficulty] = useState('medium')

  const fetchQuizzes = useCallback(async () => {
    setQuizzesLoading(true)
    setError('')
    try {
      // First try to fetch teacher's own quizzes
      const res = await api.get('/quizzes/my')
      setQuizzes(res.data.quizzes || [])
    } catch {
      // Fallback to all quizzes
      try {
        const res = await api.get('/quizzes')
        setQuizzes(res.data.quizzes || [])
      } catch (err2) {
        setError(err2.message || 'Không thể tải danh sách đề thi')
      }
    } finally {
      setQuizzesLoading(false)
    }
  }, [])

  // -------------------------------------------------------------
  // TAB 2: PROCTORING & SUBMISSIONS DATA
  // -------------------------------------------------------------
  const [submissions, setSubmissions] = useState([])
  const [submissionsLoading, setSubmissionsLoading] = useState(false)
  const [proctoringSearch, setProctoringSearch] = useState('')
  const [proctoringFilter, setProctoringFilter] = useState('all') // 'all' | 'flagged' | 'invalidated'
  const [liveAlerts, setLiveAlerts] = useState([])

  // Proctoring Action Modals
  const [editScoreTarget, setEditScoreTarget] = useState(null)
  const [newScoreInput, setNewScoreInput] = useState('')
  const [editReasonInput, setEditReasonInput] = useState('')
  const [savingScore, setSavingScore] = useState(false)

  const [invalidateTarget, setInvalidateTarget] = useState(null)
  const [invalidateReasonInput, setInvalidateReasonInput] = useState('')
  const [invalidating, setInvalidating] = useState(false)

  const fetchSubmissions = useCallback(async () => {
    setSubmissionsLoading(true)
    try {
      const res = await api.get('/results/teacher/submissions')
      setSubmissions(res.data.results || [])
    } catch (err) {
      console.warn('Lỗi tải bài nộp:', err.message)
    } finally {
      setSubmissionsLoading(false)
    }
  }, [])

  // Real-time socket listener for tab-switch violations
  useEffect(() => {
    const socket = getSocket()
    if (!socket) return

    const handleViolation = (alert) => {
      setLiveAlerts(prev => [alert, ...prev.slice(0, 4)])
      // Refresh submissions if on proctoring tab
      fetchSubmissions()
    }

    socket.on('violation_alert', handleViolation)
    return () => {
      socket.off('violation_alert', handleViolation)
    }
  }, [fetchSubmissions])

  // -------------------------------------------------------------
  // TAB 3: CLASSROOMS DATA & ACTIONS
  // -------------------------------------------------------------
  const [classrooms, setClassrooms] = useState([])
  const [classroomsLoading, setClassroomsLoading] = useState(false)
  const [classroomSearch, setClassroomSearch] = useState('')
  const [expandedClassId, setExpandedClassId] = useState(null)

  // Classroom Modals
  const [showCreateClassModal, setShowCreateClassModal] = useState(false)
  const [newClassName, setNewClassName] = useState('')
  const [newClassCode, setNewClassCode] = useState('')
  const [newClassDesc, setNewClassDesc] = useState('')
  const [creatingClass, setCreatingClass] = useState(false)

  const [showAddStudentModal, setShowAddStudentModal] = useState(false)
  const [selectedClassForStudent, setSelectedClassForStudent] = useState(null)
  const [studentEmailInput, setStudentEmailInput] = useState('')
  const [addingStudent, setAddingStudent] = useState(false)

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

  // Load initial data
  useEffect(() => {
    fetchQuizzes()
    fetchSubmissions()
    fetchClassrooms()
  }, [fetchQuizzes, fetchSubmissions, fetchClassrooms])

  // Reset notifications after 4 seconds
  useEffect(() => {
    if (actionSuccess || error) {
      const timer = setTimeout(() => {
        setActionSuccess('')
        setError('')
      }, 4000)
      return () => clearTimeout(timer)
    }
  }, [actionSuccess, error])

  // -------------------------------------------------------------
  // COMPUTED STATS (Center Stage Metrics)
  // -------------------------------------------------------------
  const totalViolationsCount = useMemo(() => {
    return submissions.reduce((sum, s) => sum + (s.tabSwitchCount || s.suspiciousActivitiesCount || 0), 0)
  }, [submissions])

  const categories = useMemo(() => {
    const set = new Set()
    quizzes.forEach(q => {
      const cat = q.category || q.subject?.name
      if (cat) set.add(cat)
    })
    return Array.from(set)
  }, [quizzes])

  // Filtered Quizzes
  const filteredQuizzes = useMemo(() => {
    return quizzes.filter(q => {
      const matchSearch = !searchQuiz.trim() ||
        q.title?.toLowerCase().includes(searchQuiz.toLowerCase()) ||
        q.description?.toLowerCase().includes(searchQuiz.toLowerCase()) ||
        (q.category || q.subject?.name || '').toLowerCase().includes(searchQuiz.toLowerCase())

      const matchCategory = !selectedCategory || (q.category || q.subject?.name) === selectedCategory
      const matchDifficulty = !selectedDifficulty || q.difficulty === selectedDifficulty

      return matchSearch && matchCategory && matchDifficulty
    })
  }, [quizzes, searchQuiz, selectedCategory, selectedDifficulty])

  // Filtered Submissions
  const filteredSubmissions = useMemo(() => {
    return submissions.filter(s => {
      const userName = s.user?.name || ''
      const userEmail = s.user?.email || ''
      const quizTitle = s.quiz?.title || ''

      const matchSearch = !proctoringSearch.trim() ||
        userName.toLowerCase().includes(proctoringSearch.toLowerCase()) ||
        userEmail.toLowerCase().includes(proctoringSearch.toLowerCase()) ||
        quizTitle.toLowerCase().includes(proctoringSearch.toLowerCase())

      const violations = s.tabSwitchCount || s.suspiciousActivitiesCount || 0
      const isInvalidated = s.isInvalidated

      if (proctoringFilter === 'flagged') {
        return matchSearch && violations > 0
      }
      if (proctoringFilter === 'invalidated') {
        return matchSearch && isInvalidated
      }
      return matchSearch
    })
  }, [submissions, proctoringSearch, proctoringFilter])

  // Filtered Classrooms
  const filteredClassrooms = useMemo(() => {
    if (!classroomSearch.trim()) return classrooms
    return classrooms.filter(c =>
      c.name?.toLowerCase().includes(classroomSearch.toLowerCase()) ||
      c.code?.toLowerCase().includes(classroomSearch.toLowerCase())
    )
  }, [classrooms, classroomSearch])

  // -------------------------------------------------------------
  // HANDLERS
  // -------------------------------------------------------------
  const handleCopyPin = (pin) => {
    if (!pin) return
    navigator.clipboard.writeText(pin)
    setCopiedPin(pin)
    setTimeout(() => setCopiedPin(''), 2000)
  }

  const handleCreateAiQuiz = (e) => {
    e.preventDefault()
    if (!aiTopic.trim()) return
    navigate('/quiz/create', {
      state: {
        dashboardAiDraft: {
          topic: aiTopic.trim(),
          count: aiCount,
          difficulty: aiDifficulty
        }
      }
    })
  }

  const handleDeleteQuizConfirm = async () => {
    if (!deleteQuizTarget) return
    setDeletingQuiz(true)
    setError('')
    try {
      const qId = deleteQuizTarget._id || deleteQuizTarget.id
      await api.delete(`/quizzes/${qId}`)
      setActionSuccess(`Đã xóa thành công đề thi "${deleteQuizTarget.title}"`)
      setDeleteQuizTarget(null)
      fetchQuizzes()
    } catch (err) {
      setError(err.message || 'Không thể xóa đề thi này')
    } finally {
      setDeletingQuiz(false)
    }
  }

  const handleSaveScore = async (e) => {
    e.preventDefault()
    if (!editScoreTarget) return
    if (!editReasonInput.trim()) {
      setError('Vui lòng nhập lý do sửa điểm (Bắt buộc theo quy định khảo thí)')
      return
    }
    const scoreVal = parseFloat(newScoreInput)
    if (isNaN(scoreVal) || scoreVal < 0 || scoreVal > 10) {
      setError('Điểm số phải nằm trong thang điểm từ 0 đến 10')
      return
    }

    setSavingScore(true)
    setError('')
    try {
      const sId = editScoreTarget._id || editScoreTarget.id
      await api.patch(`/results/${sId}/score`, {
        score: scoreVal,
        reason: editReasonInput.trim()
      })
      setActionSuccess(`Đã cập nhật điểm thành công cho sinh viên ${editScoreTarget.user?.name || ''}`)
      setEditScoreTarget(null)
      setNewScoreInput('')
      setEditReasonInput('')
      fetchSubmissions()
    } catch (err) {
      setError(err.message || 'Lỗi khi cập nhật điểm')
    } finally {
      setSavingScore(false)
    }
  }

  const handleInvalidateConfirm = async (e) => {
    e.preventDefault()
    if (!invalidateTarget) return
    setInvalidating(true)
    setError('')
    try {
      const sId = invalidateTarget._id || invalidateTarget.id
      await api.patch(`/results/${sId}/invalidate`, {
        reason: invalidateReasonInput.trim() || 'Hủy bài thi do vi phạm quy chế giám sát'
      })
      setActionSuccess(`Đã hủy kết quả thi của sinh viên ${invalidateTarget.user?.name || ''}`)
      setInvalidateTarget(null)
      setInvalidateReasonInput('')
      fetchSubmissions()
    } catch (err) {
      setError(err.message || 'Lỗi khi hủy bài thi')
    } finally {
      setInvalidating(false)
    }
  }

  const handleCreateClassroom = async (e) => {
    e.preventDefault()
    if (!newClassName.trim() || !newClassCode.trim()) {
      setError('Vui lòng nhập tên lớp và mã lớp')
      return
    }
    setCreatingClass(true)
    setError('')
    try {
      await api.post('/classrooms', {
        name: newClassName.trim(),
        code: newClassCode.trim().toUpperCase(),
        description: newClassDesc.trim()
      })
      setActionSuccess(`Đã tạo thành công lớp học "${newClassName}"`)
      setShowCreateClassModal(false)
      setNewClassName('')
      setNewClassCode('')
      setNewClassDesc('')
      fetchClassrooms()
    } catch (err) {
      setError(err.message || 'Lỗi khi tạo lớp học')
    } finally {
      setCreatingClass(false)
    }
  }

  const handleAddStudent = async (e) => {
    e.preventDefault()
    if (!selectedClassForStudent || !studentEmailInput.trim()) {
      setError('Vui lòng nhập email sinh viên')
      return
    }
    setAddingStudent(true)
    setError('')
    try {
      const cId = selectedClassForStudent._id || selectedClassForStudent.id
      await api.post(`/classrooms/${cId}/students`, {
        studentEmail: studentEmailInput.trim()
      })
      setActionSuccess(`Đã thêm sinh viên "${studentEmailInput}" vào lớp thành công`)
      setShowAddStudentModal(false)
      setSelectedClassForStudent(null)
      setStudentEmailInput('')
      fetchClassrooms()
    } catch (err) {
      setError(err.message || 'Lỗi khi thêm sinh viên vào lớp')
    } finally {
      setAddingStudent(false)
    }
  }

  const handleExportExcel = () => {
    const rawApiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5001/api'
    const exportUrl = `${rawApiUrl}/results/teacher/export-excel`
    window.open(exportUrl, '_blank')
  }

  const firstName = user?.name ? user.name.split(' ').slice(-1)[0] : 'Thầy/Cô'

  const navItems = [
    { id: 'quizzes', label: 'Kho đề thi của tôi', icon: BookOpen, count: quizzes.length },
    { id: 'proctoring', label: 'Bảng điểm & Giám sát', icon: ShieldAlert, count: totalViolationsCount > 0 ? `${totalViolationsCount}` : submissions.length },
    { id: 'classrooms', label: 'Lớp học của tôi', icon: School, count: classrooms.length },
    { id: 'knowledge', label: 'Gợi ý Khảo thí & Tri thức', icon: Compass }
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
                Menu Giảng Viên
              </span>
            </div>
            <nav className="dashboard-sidebar-nav" aria-label="Điều hướng giảng viên">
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

            {/* Quick Actions in Sidebar */}
            <div className="mt-6 pt-4 border-t border-slate-200 dark:border-white/10 px-1 space-y-2">
              <Link
                to="/quiz/create"
                className="btn-primary text-xs w-full py-2 flex items-center justify-center gap-1.5 rounded-xl shadow-sm"
              >
                <Plus size={15} />
                <span>Soạn đề thi mới</span>
              </Link>
              <button
                type="button"
                onClick={() => setShowCreateClassModal(true)}
                className="btn-secondary text-xs w-full py-2 flex items-center justify-center gap-1.5 rounded-xl shadow-sm"
              >
                <School size={15} />
                <span>+ Tạo lớp học</span>
              </button>
            </div>
          </div>

          {/* User profile at bottom of sidebar */}
          <div className="dashboard-sidebar-user">
            <span className="dashboard-sidebar-avatar">
              {(user?.name || 'T').charAt(0).toUpperCase()}
            </span>
            <div className="dashboard-sidebar-user-copy">
              <strong>{user?.name || 'Giảng viên'}</strong>
              <span>Giảng viên DUT</span>
            </div>
          </div>
        </aside>

        {/* ============================================================== */}
        {/* VÙNG LÀM VIỆC TRỌNG TÂM (CENTER STAGE MAIN WORKSPACE)         */}
        {/* ============================================================== */}
        <main className="dashboard-main space-y-6">

          {/* Visual Hierarchy: Header & Hero Section (Diagonal Balance Pattern) */}
          <div className="rounded-3xl border border-indigo-200/80 bg-gradient-to-r from-indigo-500/10 via-purple-500/5 to-transparent p-6 sm:p-8 relative overflow-hidden">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="badge bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-500/30 text-xs font-semibold">
                    👨‍🏫 Không gian Giảng viên & Khảo thí
                  </span>
                  <span className="badge bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 text-xs">
                    DUT Quiz Master
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold font-display text-slate-900 dark:text-white">
                  Chào {firstName}, hôm nay mình chuẩn bị đề thi nào?
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-white/60 mt-1 max-w-xl">
                  Biên soạn đề thi thông minh với AI, quản lý danh sách lớp học phụ trách, theo dõi giám sát gian lận trực tuyến và chấm thi minh bạch.
                </p>
              </div>

              {/* Action Panel: Quick Actions (Prominent "Done" / Primary Action Pattern) */}
              <div className="flex items-center gap-3 flex-wrap">
                <button
                  onClick={() => setShowCreateClassModal(true)}
                  className="btn-secondary text-xs py-2 px-3.5 flex items-center gap-1.5 rounded-xl whitespace-nowrap shadow-sm"
                >
                  <School size={16} className="text-indigo-600 dark:text-indigo-400" />
                  <span>+ Tạo lớp học</span>
                </button>
                <Link
                  to="/quiz/create"
                  className="btn-primary text-xs py-2.5 px-4 flex items-center gap-2 rounded-xl whitespace-nowrap shadow-md hover:shadow-indigo-500/20 transition-all"
                >
                  <Plus size={16} />
                  <span className="font-semibold">Soạn đề thi mới</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Notifications Alert Banner */}
          {actionSuccess && (
            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 flex items-center gap-3 animate-fade-in shadow-sm">
              <CheckCircle2 size={20} className="text-emerald-600 flex-shrink-0" />
              <p className="text-xs sm:text-sm font-medium">{actionSuccess}</p>
            </div>
          )}

          {error && (
            <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-200 flex items-center gap-3 animate-fade-in shadow-sm">
              <AlertCircle size={20} className="text-rose-600 flex-shrink-0" />
              <p className="text-xs sm:text-sm font-medium">{error}</p>
            </div>
          )}

          {/* Real-time Violation Banner */}
          {liveAlerts.length > 0 && (
            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 text-amber-950 dark:text-amber-100 flex items-center justify-between gap-4 animate-fade-in">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-2xl bg-amber-200 text-amber-800 dark:bg-amber-800/60 dark:text-amber-100">
                  <ShieldAlert size={22} />
                </span>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="flex items-center gap-1 rounded-full bg-amber-200 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-900 dark:bg-amber-800/60 dark:text-amber-100">
                      <Radio size={10} className="animate-pulse" /> Giám sát trực tiếp
                    </span>
                    <span className="text-xs font-semibold">
                      Phát hiện {liveAlerts[0].type === 'tab_switch' ? 'rời tab làm bài' : 'hành vi bất thường'}: {liveAlerts[0].studentName} ({liveAlerts[0].count} lần)
                    </span>
                  </div>
                  <p className="text-[11px] text-amber-800/80 dark:text-amber-200/80 mt-0.5">
                    Đề thi: {liveAlerts[0].quizTitle || 'Bài kiểm tra'} — Lúc {new Date().toLocaleTimeString('vi-VN')}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveTab('proctoring')}
                className="text-xs font-bold text-amber-900 dark:text-amber-200 underline hover:no-underline whitespace-nowrap"
              >
                Xem bảng điểm & xử lý &rarr;
              </button>
            </div>
          )}

          {/* Center Stage: Key Metrics Grid (4 Titled Cards) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div
              onClick={() => setActiveTab('quizzes')}
              className="card p-5 cursor-pointer hover:border-indigo-500/50 transition-all hover:shadow-md group relative overflow-hidden"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-slate-500 dark:text-white/50">Đề thi của tôi</span>
                <span className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform">
                  <BookOpen size={18} />
                </span>
              </div>
              <div className="text-2xl font-bold font-display text-slate-900 dark:text-white">
                {quizzesLoading ? <Loader2 size={24} className="animate-spin text-slate-400" /> : quizzes.length}
              </div>
              <p className="text-[11px] text-slate-500 dark:text-white/40 mt-1 flex items-center gap-1">
                <span>Ngân hàng đề đã tạo</span>
                <ChevronRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </p>
            </div>

            <div
              onClick={() => setActiveTab('classrooms')}
              className="card p-5 cursor-pointer hover:border-indigo-500/50 transition-all hover:shadow-md group relative overflow-hidden"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-slate-500 dark:text-white/50">Lớp học phụ trách</span>
                <span className="p-2 rounded-xl bg-purple-50 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform">
                  <School size={18} />
                </span>
              </div>
              <div className="text-2xl font-bold font-display text-slate-900 dark:text-white">
                {classroomsLoading ? <Loader2 size={24} className="animate-spin text-slate-400" /> : classrooms.length}
              </div>
              <p className="text-[11px] text-slate-500 dark:text-white/40 mt-1 flex items-center gap-1">
                <span>Lớp đang hoạt động</span>
                <ChevronRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </p>
            </div>

            <div
              onClick={() => setActiveTab('proctoring')}
              className="card p-5 cursor-pointer hover:border-indigo-500/50 transition-all hover:shadow-md group relative overflow-hidden"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-slate-500 dark:text-white/50">Lượt nộp bài</span>
                <span className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform">
                  <Users size={18} />
                </span>
              </div>
              <div className="text-2xl font-bold font-display text-slate-900 dark:text-white">
                {submissionsLoading ? <Loader2 size={24} className="animate-spin text-slate-400" /> : submissions.length}
              </div>
              <p className="text-[11px] text-slate-500 dark:text-white/40 mt-1 flex items-center gap-1">
                <span>Tổng bài thi tiếp nhận</span>
                <ChevronRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </p>
            </div>

            <div
              onClick={() => { setActiveTab('proctoring'); setProctoringFilter('flagged') }}
              className="card p-5 cursor-pointer hover:border-amber-500/50 transition-all hover:shadow-md group relative overflow-hidden"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-slate-500 dark:text-white/50">Cảnh báo rời tab</span>
                <span className="p-2 rounded-xl bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 group-hover:scale-110 transition-transform">
                  <ShieldAlert size={18} />
                </span>
              </div>
              <div className="text-2xl font-bold font-display text-slate-900 dark:text-white">
                {submissionsLoading ? <Loader2 size={24} className="animate-spin text-slate-400" /> : totalViolationsCount}
              </div>
              <p className="text-[11px] text-slate-500 dark:text-white/40 mt-1 flex items-center gap-1">
                <span>Ca vi phạm cần xử lý</span>
                <ChevronRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </p>
            </div>
          </div>

      {/* ========================================================================= */}
      {/* TAB 1: KHO ĐỀ THI CỦA TÔI */}
      {/* ========================================================================= */}
      {activeTab === 'quizzes' && (
        <div className="space-y-6">

          {/* AI Fast Draft Box (HCI Progressive Disclosure / Accordion pattern) */}
          <div className="card p-5 sm:p-6 bg-gradient-to-br from-indigo-50/50 via-white to-purple-50/30 dark:from-indigo-950/20 dark:via-slate-900 dark:to-purple-950/10 border-indigo-200/70 dark:border-indigo-500/20">
            <div className="flex items-center gap-2 mb-2 text-indigo-600 dark:text-indigo-400 font-semibold text-xs uppercase tracking-wider">
              <Sparkles size={16} />
              <span>Trợ lý AI Soạn đề trắc nghiệm tức thì</span>
            </div>
            <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
              Tạo đề thi mới bằng AI theo chuẩn Bloom & Ngân hàng câu hỏi
            </h3>
            <p className="text-xs text-slate-500 dark:text-white/60 mt-0.5 mb-4">
              Nhập chủ đề kiến thức Công nghệ phần mềm, AI sẽ tự động sinh câu hỏi kèm 4 phương án, đáp án và giải thích chi tiết.
            </p>

            <form onSubmit={handleCreateAiQuiz} className="space-y-3">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  placeholder="Ví dụ: 10 câu hỏi PERT & CPM trong Quản trị dự án phần mềm..."
                  value={aiTopic}
                  onChange={e => setAiTopic(e.target.value)}
                  className="input flex-1 text-xs sm:text-sm py-2.5"
                />
                <select
                  value={aiCount}
                  onChange={e => setAiCount(Number(e.target.value))}
                  className="input sm:w-28 text-xs py-2.5"
                >
                  <option value={5}>5 câu</option>
                  <option value={10}>10 câu</option>
                  <option value={15}>15 câu</option>
                  <option value={20}>20 câu</option>
                </select>
                <select
                  value={aiDifficulty}
                  onChange={e => setAiDifficulty(e.target.value)}
                  className="input sm:w-32 text-xs py-2.5"
                >
                  <option value="easy">Mức Dễ</option>
                  <option value="medium">Mức Vừa</option>
                  <option value="hard">Mức Khó</option>
                </select>
                <button
                  type="submit"
                  disabled={!aiTopic.trim()}
                  className="btn-primary text-xs py-2.5 px-4 flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <Sparkles size={14} />
                  <span>Sinh đề bằng AI</span>
                </button>
              </div>

              {/* Preset suggestion chips */}
              <div className="flex items-center gap-2 flex-wrap text-xs text-slate-500 dark:text-white/50 pt-1">
                <span>Gợi ý chủ đề nhanh:</span>
                {[
                  'Mô hình Agile & Scrum',
                  'Clean Architecture & SOLID',
                  'Kiểm thử hộp trắng White-box',
                  'Độ phức tạp Big-O & Cấu trúc dữ liệu'
                ].map(prompt => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => setAiTopic(prompt)}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-indigo-50 dark:bg-white/5 dark:hover:bg-indigo-900/30 text-slate-700 dark:text-white/80 border border-slate-200 dark:border-white/10 transition-colors text-[11px]"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </form>
          </div>

          {/* Action Panel & Filtering (HCI Button Groups & Action Panel Pattern) */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-white/10 shadow-sm">
            <div className="flex items-center gap-2 flex-1">
              <div className="relative flex-1">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Tìm kiếm theo tên đề, mô tả, môn học..."
                  value={searchQuiz}
                  onChange={e => setSearchQuiz(e.target.value)}
                  className="input pl-9 pr-3 py-2 text-xs w-full"
                />
              </div>

              {categories.length > 0 && (
                <select
                  value={selectedCategory}
                  onChange={e => setSelectedCategory(e.target.value)}
                  className="input py-2 text-xs max-w-[150px]"
                >
                  <option value="">Tất cả môn học</option>
                  {categories.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              )}

              <select
                value={selectedDifficulty}
                onChange={e => setSelectedDifficulty(e.target.value)}
                className="input py-2 text-xs max-w-[130px]"
              >
                <option value="">Mọi độ khó</option>
                <option value="easy">Dễ</option>
                <option value="medium">Vừa</option>
                <option value="hard">Khó</option>
              </select>
            </div>

            {/* View Mode Toggle Button Group */}
            <div className="flex items-center gap-1 bg-slate-100 dark:bg-white/5 p-1 rounded-xl border border-slate-200 dark:border-white/10 self-end sm:self-auto">
              <button
                type="button"
                onClick={() => setQuizViewMode('grid')}
                className={`p-1.5 rounded-lg text-xs transition-colors ${
                  quizViewMode === 'grid'
                    ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm font-semibold'
                    : 'text-slate-500 hover:text-slate-900 dark:text-white/60'
                }`}
                title="Hiển thị dạng thẻ (Grid)"
              >
                <LayoutGrid size={16} />
              </button>
              <button
                type="button"
                onClick={() => setQuizViewMode('list')}
                className={`p-1.5 rounded-lg text-xs transition-colors ${
                  quizViewMode === 'list'
                    ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm font-semibold'
                    : 'text-slate-500 hover:text-slate-900 dark:text-white/60'
                }`}
                title="Hiển thị dạng danh sách (List)"
              >
                <List size={16} />
              </button>
            </div>
          </div>

          {/* Quizzes Display */}
          {quizzesLoading ? (
            <div className="card p-12 text-center text-slate-400">
              <Loader2 size={32} className="animate-spin mx-auto mb-3 text-indigo-500" />
              <p className="text-sm">Đang tải danh sách đề thi của bạn...</p>
            </div>
          ) : filteredQuizzes.length === 0 ? (
            <div className="card p-12 text-center">
              <BookOpen size={40} className="mx-auto mb-3 text-slate-300 dark:text-white/20" />
              <h4 className="font-semibold text-slate-800 dark:text-white text-base">Không tìm thấy đề thi nào</h4>
              <p className="text-xs text-slate-500 dark:text-white/50 mt-1 max-w-sm mx-auto">
                {searchQuiz || selectedCategory || selectedDifficulty
                  ? 'Thử xóa bộ lọc để tìm kiếm các đề thi khác.'
                  : 'Bạn chưa tạo đề thi nào. Hãy bắt đầu bằng cách soạn một đề thi mới ngay bây giờ!'}
              </p>
              <Link to="/quiz/create" className="btn-primary text-xs py-2 px-4 inline-flex items-center gap-1.5 mt-4">
                <Plus size={14} />
                <span>Soạn đề thi ngay</span>
              </Link>
            </div>
          ) : quizViewMode === 'grid' ? (
            /* Grid View */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredQuizzes.map(quiz => {
                const qId = quiz._id || quiz.id
                const isOwner = (quiz.createdBy?._id === user?._id || quiz.createdBy === user?._id || quiz.author?._id === user?._id || quiz.author === user?._id)
                const pin = quiz.roomPin || qId.slice(-6).toUpperCase()

                return (
                  <div
                    key={qId}
                    className="card p-5 flex flex-col justify-between hover:border-indigo-500/40 hover:shadow-lg transition-all group relative"
                  >
                    <div>
                      {/* Top Badges */}
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="badge bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300 border border-indigo-500/20 text-[11px] font-semibold truncate max-w-[160px]">
                          {quiz.category || quiz.subject?.name || 'Chung'}
                        </span>
                        <div className="flex items-center gap-1.5">
                          {quiz.isAdaptive && (
                            <span className="badge bg-purple-50 text-purple-700 dark:bg-purple-500/10 dark:text-purple-300 border border-purple-500/20 text-[10px] font-bold">
                              CAT IRT
                            </span>
                          )}
                          <DifficultyBadge level={quiz.difficulty} />
                        </div>
                      </div>

                      {/* Title & Description */}
                      <h4 className="font-display font-bold text-base text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-2">
                        {quiz.title}
                      </h4>
                      {quiz.description && (
                        <p className="text-xs text-slate-500 dark:text-white/60 mt-1 line-clamp-2">
                          {quiz.description}
                        </p>
                      )}

                      {/* Meta Information */}
                      <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-white/50 mt-4 pt-3 border-t border-slate-100 dark:border-white/5">
                        <span className="flex items-center gap-1">
                          <Layers size={14} />
                          <span>{quiz.questions?.length || quiz.totalQuestions || 0} câu</span>
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock size={14} />
                          <span>{quiz.timeLimit ? `${quiz.timeLimit}p` : 'Không giới hạn'}</span>
                        </span>
                        <span className="flex items-center gap-1">
                          <Users size={14} />
                          <span>{quiz.attemptsCount || 0} lượt thi</span>
                        </span>
                      </div>

                      {/* PIN Quick Chip */}
                      <div className="mt-3 flex items-center justify-between p-2 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs">
                        <span className="text-slate-500 dark:text-white/40">Mã PIN phòng:</span>
                        <button
                          type="button"
                          onClick={() => handleCopyPin(pin)}
                          className="flex items-center gap-1 font-mono font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                          title="Sao chép mã PIN để gửi sinh viên"
                        >
                          <span>{pin}</span>
                          {copiedPin === pin ? <Check size={13} className="text-emerald-500" /> : <Copy size={13} />}
                        </button>
                      </div>
                    </div>

                    {/* Action Bar (HCI Hover Tools Pattern) */}
                    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/5 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setSubmissionsQuiz(quiz)}
                        className="btn-secondary text-xs py-1.5 px-3 flex-1 flex items-center justify-center gap-1.5"
                        title="Xem bảng điểm và giám sát bài nộp của đề này"
                      >
                        <BarChart2 size={14} className="text-indigo-500" />
                        <span>Bảng điểm</span>
                      </button>

                      {/* Matrix RBAC / ABAC: Sửa & Xóa đề của mình (Chỉ hiện nếu là chủ sở hữu đề) */}
                      {isOwner && (
                        <>
                          <Link
                            to={`/quiz/edit/${qId}`}
                            className="p-2 rounded-xl text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 transition-colors"
                            title="Chỉnh sửa đề thi của mình"
                          >
                            <Edit2 size={15} />
                          </Link>
                          <button
                            type="button"
                            onClick={() => setDeleteQuizTarget(quiz)}
                            className="p-2 rounded-xl text-slate-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
                            title="Xóa đề thi của mình"
                          >
                            <Trash2 size={15} />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            /* List View */
            <div className="card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 dark:bg-white/5 border-b border-slate-200 dark:border-white/10 text-slate-500 dark:text-white/60">
                    <tr>
                      <th className="py-3 px-4 font-semibold">Tên đề thi</th>
                      <th className="py-3 px-4 font-semibold">Môn học</th>
                      <th className="py-3 px-4 font-semibold">Độ khó</th>
                      <th className="py-3 px-4 font-semibold">Thời gian / Số câu</th>
                      <th className="py-3 px-4 font-semibold">Mã PIN</th>
                      <th className="py-3 px-4 font-semibold">Lượt thi</th>
                      <th className="py-3 px-4 font-semibold text-right">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-white/5">
                    {filteredQuizzes.map(quiz => {
                      const qId = quiz._id || quiz.id
                      const isOwner = (quiz.createdBy?._id === user?._id || quiz.createdBy === user?._id || quiz.author?._id === user?._id || quiz.author === user?._id)
                      const pin = quiz.roomPin || qId.slice(-6).toUpperCase()

                      return (
                        <tr key={qId} className="hover:bg-slate-50/50 dark:hover:bg-white/5 transition-colors">
                          <td className="py-3 px-4">
                            <span className="font-bold text-slate-900 dark:text-white text-xs block">{quiz.title}</span>
                            {quiz.isAdaptive && (
                              <span className="badge bg-purple-50 text-purple-700 dark:bg-purple-500/10 dark:text-purple-300 text-[10px] mt-0.5">
                                CAT IRT
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-4 text-slate-600 dark:text-white/70">
                            {quiz.category || quiz.subject?.name || 'Chung'}
                          </td>
                          <td className="py-3 px-4">
                            <DifficultyBadge level={quiz.difficulty} />
                          </td>
                          <td className="py-3 px-4 text-slate-500 dark:text-white/60">
                            {quiz.timeLimit ? `${quiz.timeLimit} phút` : 'Tự do'} / {quiz.questions?.length || quiz.totalQuestions || 0} câu
                          </td>
                          <td className="py-3 px-4">
                            <button
                              type="button"
                              onClick={() => handleCopyPin(pin)}
                              className="font-mono font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1 hover:underline"
                            >
                              <span>{pin}</span>
                              {copiedPin === pin ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
                            </button>
                          </td>
                          <td className="py-3 px-4 font-medium text-slate-700 dark:text-white/80">
                            {quiz.attemptsCount || 0}
                          </td>
                          <td className="py-3 px-4 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                type="button"
                                onClick={() => setSubmissionsQuiz(quiz)}
                                className="btn-secondary text-[11px] py-1 px-2.5 flex items-center gap-1"
                                title="Xem bảng điểm"
                              >
                                <BarChart2 size={13} className="text-indigo-500" />
                                <span>Bảng điểm</span>
                              </button>
                              {isOwner && (
                                <>
                                  <Link
                                    to={`/quiz/edit/${qId}`}
                                    className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-slate-100 dark:hover:bg-white/10"
                                    title="Sửa đề của mình"
                                  >
                                    <Edit2 size={14} />
                                  </Link>
                                  <button
                                    type="button"
                                    onClick={() => setDeleteQuizTarget(quiz)}
                                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-slate-100 dark:hover:bg-white/10"
                                    title="Xóa đề của mình"
                                  >
                                    <Trash2 size={14} />
                                  </button>
                                </>
                              )}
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
      )}

      {/* ========================================================================= */}
      {/* TAB 2: BẢNG ĐIỂM & GIÁM SÁT PHÒNG THI */}
      {/* ========================================================================= */}
      {activeTab === 'proctoring' && (
        <div className="space-y-6">

          {/* Action Panel for Proctoring */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-white/10 shadow-sm">
            <div className="flex items-center gap-2 flex-1">
              <div className="relative flex-1">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Tìm theo tên thí sinh, email, hoặc tên đề thi..."
                  value={proctoringSearch}
                  onChange={e => setProctoringSearch(e.target.value)}
                  className="input pl-9 pr-3 py-2 text-xs w-full"
                />
              </div>

              <select
                value={proctoringFilter}
                onChange={e => setProctoringFilter(e.target.value)}
                className="input py-2 text-xs max-w-[170px]"
              >
                <option value="all">Tất cả bài làm</option>
                <option value="flagged">Có cảnh báo rời tab</option>
                <option value="invalidated">Bài thi đã bị hủy</option>
              </select>
            </div>

            {/* Export Excel Button */}
            <button
              type="button"
              onClick={handleExportExcel}
              className="btn-secondary text-xs py-2 px-3.5 flex items-center justify-center gap-2 rounded-xl whitespace-nowrap border-emerald-500/30 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/30"
              title="Xuất bảng điểm toàn bộ sinh viên ra định dạng Excel (.xlsx)"
            >
              <FileSpreadsheet size={16} className="text-emerald-600" />
              <span>Xuất Excel bảng điểm</span>
            </button>
          </div>

          {/* Submissions Table */}
          {submissionsLoading ? (
            <div className="card p-12 text-center text-slate-400">
              <Loader2 size={32} className="animate-spin mx-auto mb-3 text-indigo-500" />
              <p className="text-sm">Đang tải danh sách bài thi và cảnh báo giám sát...</p>
            </div>
          ) : filteredSubmissions.length === 0 ? (
            <div className="card p-12 text-center">
              <ShieldAlert size={40} className="mx-auto mb-3 text-slate-300 dark:text-white/20" />
              <h4 className="font-semibold text-slate-800 dark:text-white text-base">Không có dữ liệu bài nộp phù hợp</h4>
              <p className="text-xs text-slate-500 dark:text-white/50 mt-1">
                Chưa có sinh viên nào nộp bài hoặc không tìm thấy kết quả khớp với tiêu chí lọc.
              </p>
            </div>
          ) : (
            <div className="card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 dark:bg-white/5 border-b border-slate-200 dark:border-white/10 text-slate-500 dark:text-white/60">
                    <tr>
                      <th className="py-3 px-4 font-semibold">Thí sinh</th>
                      <th className="py-3 px-4 font-semibold">Đề thi</th>
                      <th className="py-3 px-4 font-semibold">Điểm số / Tỷ lệ</th>
                      <th className="py-3 px-4 font-semibold">Cảnh báo rời tab</th>
                      <th className="py-3 px-4 font-semibold">Thời gian nộp</th>
                      <th className="py-3 px-4 font-semibold">Trạng thái</th>
                      <th className="py-3 px-4 font-semibold text-right">Tác vụ chấm thi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-white/5">
                    {filteredSubmissions.map(sub => {
                      const sId = sub._id || sub.id
                      const violations = sub.tabSwitchCount || sub.suspiciousActivitiesCount || 0
                      const isFlagged = violations >= 3
                      const dateStr = sub.completedAt || sub.createdAt
                        ? new Date(sub.completedAt || sub.createdAt).toLocaleString('vi-VN', {
                            day: '2-digit',
                            month: '2-digit',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })
                        : '—'

                      return (
                        <tr
                          key={sId}
                          className={`hover:bg-slate-50/50 dark:hover:bg-white/5 transition-colors ${
                            sub.isInvalidated ? 'bg-rose-50/30 dark:bg-rose-950/10' : ''
                          }`}
                        >
                          <td className="py-3 px-4">
                            <span className="font-bold text-slate-900 dark:text-white block">{sub.user?.name || 'Thí sinh'}</span>
                            <span className="text-[11px] text-slate-500 dark:text-white/50">{sub.user?.email || '—'}</span>
                          </td>
                          <td className="py-3 px-4">
                            <span className="font-medium text-slate-800 dark:text-white/90 block max-w-xs truncate">
                              {sub.quiz?.title || 'Đề kiểm tra'}
                            </span>
                            <span className="text-[10px] text-slate-400">
                              {sub.quiz?.category || sub.quiz?.subject?.name || ''}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-1.5">
                              <span className="font-bold text-sm text-slate-900 dark:text-white">
                                {sub.score !== undefined ? Number(sub.score).toFixed(1) : '—'}
                              </span>
                              <span className="text-slate-400">/ 10</span>
                              {sub.percentage !== undefined && (
                                <span className="text-[11px] text-slate-500 dark:text-white/40">
                                  ({Math.round(sub.percentage)}%)
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            {violations > 0 ? (
                              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold ${
                                isFlagged
                                  ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300'
                                  : 'bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300'
                              }`}>
                                <AlertTriangle size={12} />
                                <span>{violations} lần</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
                                <CheckCircle2 size={12} />
                                <span>Trung thực</span>
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-4 text-slate-500 dark:text-white/60">
                            {dateStr}
                          </td>
                          <td className="py-3 px-4">
                            {sub.isInvalidated ? (
                              <span className="badge bg-rose-500/10 text-rose-700 dark:text-rose-400 border border-rose-500/20 text-[10px] font-semibold">
                                Đã bị hủy bài
                              </span>
                            ) : (
                              <span className="badge bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 text-[10px] font-semibold">
                                Hợp lệ
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-4 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              {/* Sửa điểm: Lớp mình, có ghi lý do */}
                              <button
                                type="button"
                                onClick={() => {
                                  setEditScoreTarget(sub)
                                  setNewScoreInput(String(sub.score ?? ''))
                                  setEditReasonInput('')
                                }}
                                className="btn-secondary text-[11px] py-1 px-2.5 flex items-center gap-1 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50"
                                title="Sửa điểm bài thi kèm lý do phúc khảo/cộng điểm"
                              >
                                <Edit3 size={13} />
                                <span>Sửa điểm</span>
                              </button>

                              {/* Hủy bài thi do gian lận */}
                              {!sub.isInvalidated && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setInvalidateTarget(sub)
                                    setInvalidateReasonInput('')
                                  }}
                                  className="btn-secondary text-[11px] py-1 px-2.5 flex items-center gap-1 text-rose-600 dark:text-rose-400 hover:bg-rose-50"
                                  title="Hủy kết quả do phát hiện gian lận"
                                >
                                  <Ban size={13} />
                                  <span>Hủy bài</span>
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
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: LỚP HỌC CỦA TÔI */}
      {/* ========================================================================= */}
      {activeTab === 'classrooms' && (
        <div className="space-y-6">

          {/* Action Bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-white/10 shadow-sm">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Tìm theo tên lớp, mã lớp..."
                value={classroomSearch}
                onChange={e => setClassroomSearch(e.target.value)}
                className="input pl-9 pr-3 py-2 text-xs w-full"
              />
            </div>
            <button
              type="button"
              onClick={() => setShowCreateClassModal(true)}
              className="btn-primary text-xs py-2 px-3.5 flex items-center justify-center gap-1.5 rounded-xl whitespace-nowrap"
            >
              <Plus size={15} />
              <span>+ Tạo lớp học mới</span>
            </button>
          </div>

          {/* Classrooms Grid */}
          {classroomsLoading ? (
            <div className="card p-12 text-center text-slate-400">
              <Loader2 size={32} className="animate-spin mx-auto mb-3 text-indigo-500" />
              <p className="text-sm">Đang tải danh sách lớp học phụ trách...</p>
            </div>
          ) : filteredClassrooms.length === 0 ? (
            <div className="card p-12 text-center">
              <School size={40} className="mx-auto mb-3 text-slate-300 dark:text-white/20" />
              <h4 className="font-semibold text-slate-800 dark:text-white text-base">Chưa có lớp học nào</h4>
              <p className="text-xs text-slate-500 dark:text-white/50 mt-1 max-w-sm mx-auto">
                Tạo lớp học mới để quản lý danh sách sinh viên và giao bài thi trực tiếp cho từng lớp.
              </p>
              <button
                type="button"
                onClick={() => setShowCreateClassModal(true)}
                className="btn-primary text-xs py-2 px-4 inline-flex items-center gap-1.5 mt-4"
              >
                <Plus size={14} />
                <span>Tạo lớp học đầu tiên</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredClassrooms.map(classroom => {
                const cId = classroom._id || classroom.id
                const isExpanded = expandedClassId === cId
                const students = classroom.students || []

                return (
                  <div
                    key={cId}
                    className="card p-5 flex flex-col justify-between border-slate-200 dark:border-white/10 hover:border-indigo-500/40 transition-all shadow-sm"
                  >
                    <div>
                      {/* Header */}
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div>
                          <span className="badge bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300 font-mono font-bold text-xs">
                            {classroom.code}
                          </span>
                          <h4 className="font-display font-bold text-base text-slate-900 dark:text-white mt-1">
                            {classroom.name}
                          </h4>
                        </div>
                        <span className="badge bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-white/80 text-xs font-semibold">
                          {students.length} sinh viên
                        </span>
                      </div>

                      {classroom.description && (
                        <p className="text-xs text-slate-500 dark:text-white/60 mb-3">
                          {classroom.description}
                        </p>
                      )}

                      {/* Responsive Disclosure: Danh sách sinh viên (Accordion) */}
                      <div className="mt-3 pt-3 border-t border-slate-100 dark:border-white/5">
                        <button
                          type="button"
                          onClick={() => setExpandedClassId(isExpanded ? null : cId)}
                          className="flex items-center justify-between w-full text-xs font-semibold text-slate-600 dark:text-white/70 hover:text-indigo-600 dark:hover:text-indigo-400 py-1"
                        >
                          <span>Danh sách sinh viên trong lớp ({students.length})</span>
                          {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                        </button>

                        {isExpanded && (
                          <div className="mt-2 space-y-1.5 max-h-48 overflow-y-auto pr-1 animate-fade-in">
                            {students.length === 0 ? (
                              <p className="text-[11px] text-slate-400 italic py-1">
                                Lớp chưa có sinh viên nào. Bấm nút bên dưới để thêm sinh viên.
                              </p>
                            ) : (
                              students.map((st, idx) => (
                                <div
                                  key={st._id || st.id || idx}
                                  className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-white/5 text-xs"
                                >
                                  <div>
                                    <strong className="text-slate-800 dark:text-white block">{st.name || 'Sinh viên'}</strong>
                                    <span className="text-[10px] text-slate-400">{st.email}</span>
                                  </div>
                                </div>
                              ))
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/5 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedClassForStudent(classroom)
                          setStudentEmailInput('')
                          setShowAddStudentModal(true)
                        }}
                        className="btn-primary text-xs py-1.5 px-3 flex-1 flex items-center justify-center gap-1.5"
                      >
                        <UserPlus size={14} />
                        <span>Thêm sinh viên vào lớp</span>
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 4: GỢI Ý KHẢO THÍ & TRI THỨC HCI */}
      {/* ========================================================================= */}
      {activeTab === 'knowledge' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">

          <div className="card p-6 bg-gradient-to-br from-indigo-50/40 via-white to-purple-50/20 dark:from-indigo-950/20 dark:via-slate-900 dark:to-purple-950/10">
            <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-xs uppercase tracking-wider mb-2">
              <Compass size={16} />
              <span>Khảo thí thích ứng máy tính (CAT)</span>
            </div>
            <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-2">
              Lý thuyết Ứng đáp Câu hỏi (Item Response Theory - IRT)
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-white/70 leading-relaxed mb-4">
              Mô hình CAT liên tục ước lượng năng lực thí sinh $\theta$ (Theta) sau mỗi câu trả lời theo hàm Logistic 2 tham số:
            </p>
            <div className="p-3 rounded-xl bg-slate-100 dark:bg-white/5 font-mono text-xs text-center text-indigo-700 dark:text-indigo-300 mb-3 border border-slate-200 dark:border-white/10">
              P_i(\theta) = 1 / (1 + e^[-a_i (\theta - b_i)])
            </div>
            <p className="text-xs text-slate-500 dark:text-white/60">
              Trong đó: <strong>b_i</strong> là độ khó của câu hỏi, <strong>a_i</strong> là độ phân biệt, và <strong>\theta</strong> là năng lực thực thụ của sinh viên.
            </p>
          </div>

          <div className="card p-6 bg-gradient-to-br from-purple-50/40 via-white to-pink-50/20 dark:from-purple-950/20 dark:via-slate-900 dark:to-pink-950/10">
            <div className="flex items-center gap-2 text-purple-600 dark:text-purple-400 font-bold text-xs uppercase tracking-wider mb-2">
              <Sparkles size={16} />
              <span>Sư phạm đại học DUT</span>
            </div>
            <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-2">
              Thang đo nhận thức Bloom trong biên soạn trắc nghiệm
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-white/70 leading-relaxed mb-3">
              DUT Quiz hỗ trợ phân bổ câu hỏi theo 6 cấp độ tư duy:
            </p>
            <ul className="text-xs text-slate-600 dark:text-white/70 space-y-1.5 list-disc list-inside">
              <li><strong>Nhớ (Remembering):</strong> Thuật ngữ, định nghĩa chuẩn ISO/IEC.</li>
              <li><strong>Hiểu (Understanding):</strong> Phân biệt giữa Agile, Waterfall, Spiral.</li>
              <li><strong>Vận dụng (Applying):</strong> Tính thời gian PERT, đường găng CPM.</li>
              <li><strong>Phân tích (Analyzing):</strong> Tìm lỗi thiết kế Clean Architecture, code smell.</li>
            </ul>
          </div>

          <div className="card p-6 bg-gradient-to-br from-amber-50/40 via-white to-orange-50/20 dark:from-amber-950/20 dark:via-slate-900 dark:to-orange-950/10">
            <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-bold text-xs uppercase tracking-wider mb-2">
              <ShieldAlert size={16} />
              <span>Giám sát công bằng</span>
            </div>
            <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-2">
              Cơ chế chống gian lận & Giám sát phiên thi
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-white/70 leading-relaxed">
              Hệ thống theo dõi sự kiện <code>visibilitychange</code> và <code>window.blur</code> trên trình duyệt của thí sinh. Khi vượt quá ngưỡng cho phép, giảng viên nhận cảnh báo tức thời qua WebSockets và có toàn quyền hủy kết quả hoặc sửa điểm có ghi lý do kiểm toán.
            </p>
          </div>

          <div className="card p-6 bg-gradient-to-br from-sky-50/40 via-white to-blue-50/20 dark:from-sky-950/20 dark:via-slate-900 dark:to-blue-950/10">
            <div className="flex items-center gap-2 text-sky-600 dark:text-sky-400 font-bold text-xs uppercase tracking-wider mb-2">
              <Layers size={16} />
              <span>Thiết kế giao diện DUT</span>
            </div>
            <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-2">
              Nguyên tắc Designing Interfaces ứng dụng trong DUT Quiz
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-white/70 leading-relaxed">
              Áp dụng mẫu hình Center Stage, Card Stack, Action Panel, Hover Tools và Safe Exploration (hộp thoại xác nhận trước thao tác phá hủy), mang lại trải nghiệm chuẩn mực và minh bạch cho cả Giảng viên lẫn Sinh viên.
            </p>
          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* MODALS: SAFE EXPLORATION & DIRECT MANIPULATION */}
      {/* ========================================================================= */}

      {/* Modal 1: Xóa đề thi (Safe Exploration) */}
      {deleteQuizTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="modal-card max-w-md w-full p-6 shadow-2xl">
            <div className="flex items-center gap-3 text-rose-600 mb-3">
              <AlertTriangle size={24} />
              <h3 className="font-bold text-base text-slate-900 dark:text-white">Xác nhận xóa đề thi</h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-white/70 mb-4 leading-relaxed">
              Bạn có chắc chắn muốn xóa đề thi <strong>&quot;{deleteQuizTarget.title}&quot;</strong>? Tất cả câu hỏi và lượt thi liên quan đến đề này sẽ bị gỡ bỏ.
            </p>
            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-200 dark:border-white/10">
              <button
                type="button"
                onClick={() => setDeleteQuizTarget(null)}
                className="btn-secondary text-xs py-2 px-4"
                disabled={deletingQuiz}
              >
                Hủy bỏ
              </button>
              <button
                type="button"
                onClick={handleDeleteQuizConfirm}
                className="btn-primary text-xs py-2 px-4 bg-rose-600 hover:bg-rose-700 text-white flex items-center gap-1.5"
                disabled={deletingQuiz}
              >
                {deletingQuiz && <Loader2 size={14} className="animate-spin" />}
                <span>Xác nhận xóa</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal 2: Sửa điểm bài thi có lý do bắt buộc */}
      {editScoreTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="modal-card max-w-md w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-white/10 mb-4">
              <div className="flex items-center gap-2">
                <Edit3 size={18} className="text-indigo-600" />
                <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                  Sửa điểm bài thi của sinh viên
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditScoreTarget(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveScore} className="space-y-4">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-white/5 text-xs text-slate-600 dark:text-white/70 space-y-1">
                <p><strong>Thí sinh:</strong> {editScoreTarget.user?.name} ({editScoreTarget.user?.email})</p>
                <p><strong>Đề thi:</strong> {editScoreTarget.quiz?.title}</p>
                <p><strong>Điểm số hiện tại:</strong> {editScoreTarget.score !== undefined ? Number(editScoreTarget.score).toFixed(1) : '—'} / 10</p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-white/80 mb-1">
                  Điểm số mới (Thang điểm 10) *
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="10"
                  required
                  value={newScoreInput}
                  onChange={e => setNewScoreInput(e.target.value)}
                  className="input text-xs w-full py-2 font-mono font-bold"
                  placeholder="Ví dụ: 8.5"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-white/80 mb-1">
                  Lý do sửa điểm (Bắt buộc theo quy chế khảo thí) *
                </label>
                <textarea
                  required
                  rows={3}
                  value={editReasonInput}
                  onChange={e => setEditReasonInput(e.target.value)}
                  className="input text-xs w-full py-2"
                  placeholder="Ví dụ: Cộng điểm câu số 4 do đề có sai sót; hoặc duyệt đơn phúc khảo..."
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-200 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => setEditScoreTarget(null)}
                  className="btn-secondary text-xs py-2 px-4"
                  disabled={savingScore}
                >
                  Đóng
                </button>
                <button
                  type="submit"
                  className="btn-primary text-xs py-2 px-4 flex items-center gap-1.5"
                  disabled={savingScore}
                >
                  {savingScore && <Loader2 size={14} className="animate-spin" />}
                  <span>Lưu điểm mới</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal 3: Hủy bài thi do gian lận */}
      {invalidateTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="modal-card max-w-md w-full p-6 shadow-2xl">
            <div className="flex items-center gap-3 text-rose-600 mb-3">
              <Ban size={24} />
              <h3 className="font-bold text-base text-slate-900 dark:text-white">Xác nhận hủy bài thi do gian lận</h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-white/70 mb-3 leading-relaxed">
              Bạn chuẩn bị hủy bài thi của sinh viên <strong>{invalidateTarget.user?.name}</strong>. Điểm số bài thi sẽ được đặt về 0 và đánh dấu vi phạm.
            </p>

            <form onSubmit={handleInvalidateConfirm} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-white/80 mb-1">
                  Ghi chú lý do hủy bài
                </label>
                <textarea
                  rows={2}
                  value={invalidateReasonInput}
                  onChange={e => setInvalidateReasonInput(e.target.value)}
                  className="input text-xs w-full py-2"
                  placeholder="Ví dụ: Rời màn hình thi quá 5 lần, tra cứu tài liệu trái phép..."
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-200 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => setInvalidateTarget(null)}
                  className="btn-secondary text-xs py-2 px-4"
                  disabled={invalidating}
                >
                  Hủy bỏ
                </button>
                <button
                  type="submit"
                  className="btn-primary text-xs py-2 px-4 bg-rose-600 hover:bg-rose-700 text-white flex items-center gap-1.5"
                  disabled={invalidating}
                >
                  {invalidating && <Loader2 size={14} className="animate-spin" />}
                  <span>Xác nhận hủy bài thi</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal 4: Tạo lớp học mới */}
      {showCreateClassModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="modal-card max-w-md w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-white/10 mb-4">
              <div className="flex items-center gap-2">
                <School size={18} className="text-indigo-600" />
                <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">Tạo lớp học mới</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowCreateClassModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreateClassroom} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-white/80 mb-1">
                  Tên lớp học *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ví dụ: Công nghệ phần mềm - Nhóm 23.Nh14"
                  value={newClassName}
                  onChange={e => setNewClassName(e.target.value)}
                  className="input text-xs w-full py-2"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-white/80 mb-1">
                  Mã lớp học *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ví dụ: CNPM_23NH14"
                  value={newClassCode}
                  onChange={e => setNewClassCode(e.target.value)}
                  className="input text-xs w-full py-2 font-mono uppercase"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-white/80 mb-1">
                  Mô tả lớp học
                </label>
                <textarea
                  rows={2}
                  placeholder="Mô tả tóm tắt về học phần hoặc lịch sinh hoạt..."
                  value={newClassDesc}
                  onChange={e => setNewClassDesc(e.target.value)}
                  className="input text-xs w-full py-2"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-200 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => setShowCreateClassModal(false)}
                  className="btn-secondary text-xs py-2 px-4"
                  disabled={creatingClass}
                >
                  Đóng
                </button>
                <button
                  type="submit"
                  className="btn-primary text-xs py-2 px-4 flex items-center gap-1.5"
                  disabled={creatingClass}
                >
                  {creatingClass && <Loader2 size={14} className="animate-spin" />}
                  <span>Tạo lớp học</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal 5: Thêm sinh viên vào lớp học */}
      {showAddStudentModal && selectedClassForStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="modal-card max-w-md w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-white/10 mb-4">
              <div className="flex items-center gap-2">
                <UserPlus size={18} className="text-indigo-600" />
                <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                  Thêm sinh viên vào lớp
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAddStudentModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleAddStudent} className="space-y-4">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-white/5 text-xs text-slate-600 dark:text-white/70">
                <p><strong>Lớp:</strong> {selectedClassForStudent.name} ({selectedClassForStudent.code})</p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-white/80 mb-1">
                  Email sinh viên DUT *
                </label>
                <input
                  type="email"
                  required
                  placeholder="sinhvien@dut.udn.vn"
                  value={studentEmailInput}
                  onChange={e => setStudentEmailInput(e.target.value)}
                  className="input text-xs w-full py-2"
                />
                <p className="text-[11px] text-slate-400 mt-1">
                  Sinh viên phải có tài khoản trên hệ thống DUT Quiz.
                </p>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-200 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => setShowAddStudentModal(false)}
                  className="btn-secondary text-xs py-2 px-4"
                  disabled={addingStudent}
                >
                  Đóng
                </button>
                <button
                  type="submit"
                  className="btn-primary text-xs py-2 px-4 flex items-center gap-1.5"
                  disabled={addingStudent}
                >
                  {addingStudent && <Loader2 size={14} className="animate-spin" />}
                  <span>Thêm sinh viên</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal 6: Bảng điểm & Drilldown bài thi cá nhân (FR-12 Single Quiz Modal) */}
      {submissionsQuiz && (
        <QuizSubmissionsModal
          quiz={submissionsQuiz}
          onClose={() => setSubmissionsQuiz(null)}
        />
      )}

        </main>
      </div>
    </div>
  )
}

