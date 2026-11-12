import { useState, useEffect, useMemo, useRef } from 'react'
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
  ShieldAlert,
  Compass,
  LayoutGrid,
  List,
  Sparkles,
  Search,
  Flame,
  Award,
  ArrowRight,
  X,
  Clock,
  Eye,
  Download,
  RotateCcw,
  Check,
  Radio,
  BellRing,
  FileSpreadsheet,
  Share2,
  Copy,
  Coffee,
  Star,
  Move,
  GripVertical,
  Lightbulb,
  GraduationCap,
  ChevronDown,
  ChevronUp,
  Layers,
  FolderOpen
} from 'lucide-react'
import { getSocket } from '../utils/socket'

function DifficultyBadge({ level }) {
  const map = {
    easy: { text: 'Dễ', cls: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20' },
    medium: { text: 'Vừa', cls: 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20' },
    hard: { text: 'Khó', cls: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20' }
  }
  const badge = map[level] || map.medium
  return <span className={`badge text-[11px] font-medium py-0.5 px-2 ${badge.cls}`}>{badge.text}</span>
}

function formatDuration(seconds) {
  if (!seconds || isNaN(seconds)) return '0s'
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  if (m === 0) return `${s}s`
  return `${m}p ${s < 10 ? '0' : ''}${s}s`
}

// KIẾN TRÚC THÔNG TIN: INTRIGUING BRANCHES (Jenifer Tidwell Chapter 2)
const INTRIGUING_BRANCHES_DATA = [
  {
    id: 'cat-irt',
    title: 'Item Response Theory (IRT) & Thuật toán CAT',
    time: '3 phút đọc',
    badge: 'Kiến trúc Thích ứng',
    summary: 'Khám phá cách đường cong đặc trưng câu hỏi 2PL và hàm thông tin Fisher ước lượng năng lực θ người học theo từng câu trả lời.',
    icon: Sparkles,
    color: 'indigo',
    concept: 'Mô hình 2 tham số (2PL - Two Parameter Logistic): Độ phân biệt (a) và Độ khó (b). Khi người dùng trả lời đúng/sai, mô hình Bayes/EAP cập nhật giá trị θ mới và chọn câu hỏi có Fisher Information lớn nhất I(θ).',
    application: 'Ứng dụng trong các kỳ thi chuẩn hóa quốc tế như GMAT, GRE, TOEFL iBT giúp rút ngắn 50% số câu hỏi mà vẫn đạt độ chính xác tương đương đề thi 100 câu truyền thống.',
    tip: 'Bạn có thể tự mình trải nghiệm tính năng này trực tiếp bằng cách chọn một đề thi và bật chế độ "Trắc nghiệm thích ứng (CAT)"!'
  },
  {
    id: 'realtime-proctoring',
    title: 'Giám sát gian lận trong phòng thi',
    time: '3 phút đọc',
    badge: 'Bảo mật & Thời gian thực',
    summary: 'Cách hệ thống phát hiện hành vi rời tab thi cử, chuyển cửa sổ ứng dụng và đồng bộ hóa tức thời tới bảng điều khiển Giảng viên.',
    icon: ShieldAlert,
    color: 'rose',
    concept: 'Hệ sinh thái kết hợp Page Visibility API (document.visibilityState) cùng sự kiện window blur/focus để đếm số lần vi phạm. Tín hiệu được đóng gói và phát qua WebSocket room riêng của phòng thi.',
    application: 'Đảm bảo tính công bằng tuyệt đối cho các kỳ thi học kỳ từ xa, giảm thiểu 95% hiện tượng tra cứu tài liệu lén lút bằng công cụ AI hoặc tab ẩn.',
    tip: 'Mọi lượt vi phạm đều được đánh dấu cờ màu đỏ trên Bảng Điểm Giám Sát và ghi nhận vào lịch sử bài nộp của thí sinh.'
  },
  {
    id: 'hci-design-patterns',
    title: 'Mẫu thiết kế giao diện theo Jenifer Tidwell',
    time: '4 phút đọc',
    badge: 'Tương tác Người - Máy',
    summary: 'Tìm hiểu các mẫu giao diện giúp xây dựng phần mềm dễ dùng và phù hợp với thói quen người học.',
    icon: Compass,
    color: 'emerald',
    concept: 'Cuốn sách Designing Interfaces (O\'Reilly) hệ thống hóa hơn 90 design patterns phân theo Tâm lý người dùng, Cấu trúc thông tin và Tổ chức bố cục. Mỗi pattern giải quyết một điểm nghẽn tâm lý cụ thể.',
    application: 'DUTQuiz sử dụng các mẫu giao diện như bảng điều khiển chi tiết và nội dung liên quan để giúp tra cứu nhanh mà không làm gián đoạn luồng học tập.',
    tip: 'Tất cả các thành phần trên giao diện của trang web này đều được gắn nhãn nhận diện pattern để bạn đối chiếu trực quan với lý thuyết học phần HCI.'
  }
]

export default function Dashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()

  const isAdmin = user?.role === 'admin'
  const isTeacher = user?.role === 'teacher'
  const canManage = isAdmin || isTeacher

  // Tab switch: 'main' (quizzes) | 'submissions' (gradebook & proctoring) | 'browse' (catalog)
  const [activeTab, setActiveTab] = useState('main')

  // Alternative Views: Grid View vs Table List View (for quizzes)
  const [viewMode, setViewMode] = useState('grid')

  // Data states
  const [quizzes, setQuizzes] = useState([])
  const [browseQuizzes, setBrowseQuizzes] = useState([])
  const [submissions, setSubmissions] = useState([])
  const [loadingSubmissions, setLoadingSubmissions] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [shareSuccess, setShareSuccess] = useState(false)

  // Streamlined Repetition: Nhân bản đề thi 1-Click
  const handleDuplicateQuiz = (quizToDup) => {
    sessionStorage.setItem('pbl_quiz_clone_data', JSON.stringify({
      title: `[Bản sao] ${quizToDup.title}`,
      description: quizToDup.description || '',
      category: quizToDup.category || 'Software Engineering',
      difficulty: quizToDup.difficulty || 'medium',
      questions: quizToDup.questions || []
    }))
    navigate('/quiz/create')
  }
  const [deletingId, setDeletingId] = useState(null)

  // Filters & Search for Quizzes
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDifficulty, setSelectedDifficulty] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedQuizType, setSelectedQuizType] = useState('all') // 'all' | 'exam' | 'practice'
  const searchInputRef = useRef(null)
  const [isCnpmExpanded, setIsCnpmExpanded] = useState(false)
  const [isQldaExpanded, setIsQldaExpanded] = useState(false)
  const [bannerSubjectTab, setBannerSubjectTab] = useState('qlda') // 'qlda' | 'cnpm'

  // Filters & Search for Submissions Gradebook
  const [submissionSearch, setSubmissionSearch] = useState('')
  const [submissionQuizFilter, setSubmissionQuizFilter] = useState('')
  const [submissionViolationFilter, setSubmissionViolationFilter] = useState('all') // 'all' | 'violations_only' | 'clean_only'
  const [submissionSortBy, setSubmissionSortBy] = useState('newest') // 'newest' | 'score_desc' | 'score_asc' | 'violations_desc' | 'name'

  // Quick Inspector Panel (Two-Panel / One-Window Drilldown)
  const [inspectQuiz, setInspectQuiz] = useState(null)

  // KIẾN TRÚC THÔNG TIN: INTRIGUING BRANCHES (Nhánh rẽ tri thức chuyên sâu)
  const [selectedBranch, setSelectedBranch] = useState(null)

  // PHÂN NHÓM & BỐ CỤC: MOVABLE PANELS (Khung kiểm tra chi tiết có thể kéo thả di chuyển)
  const [isFloatingInspector, setIsFloatingInspector] = useState(false)
  const [inspectorPos, setInspectorPos] = useState({ x: 80, y: 120 })
  const isDraggingInspectorRef = useRef(false)
  const dragOffsetInspectorRef = useRef({ x: 0, y: 0 })

  const handleInspectorDragStart = (e) => {
    isDraggingInspectorRef.current = true
    dragOffsetInspectorRef.current = {
      x: e.clientX - inspectorPos.x,
      y: e.clientY - inspectorPos.y
    }
  }

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDraggingInspectorRef.current) return
      const nextX = Math.max(10, Math.min(window.innerWidth - 390, e.clientX - dragOffsetInspectorRef.current.x))
      const nextY = Math.max(10, Math.min(window.innerHeight - 200, e.clientY - dragOffsetInspectorRef.current.y))
      setInspectorPos({ x: nextX, y: nextY })
    }
    const handleMouseUp = () => {
      isDraggingInspectorRef.current = false
    }
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [])

  // Gradebook / Submissions Modal (FR-12)
  const [submissionsQuiz, setSubmissionsQuiz] = useState(null)

  // Giám sát thời gian thực (Live Proctoring qua WebSockets)
  const [liveAlerts, setLiveAlerts] = useState([])
  const [latestViolation, setLatestViolation] = useState(null)
  const [exportingExcel, setExportingExcel] = useState(false)
  const [showLiveFeed, setShowLiveFeed] = useState(false)

  // KEYBOARD ONLY: Điều khiển toàn diện bằng phím tắt (Designing Interfaces)
  useEffect(() => {
    const handleDashboardKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) {
        if (e.key === 'Escape') {
          e.target.blur()
        }
        return
      }

      // 1, 2, 3 chuyển nhanh tab
      if (e.key === '1') {
        e.preventDefault()
        setActiveTab('main')
      } else if (e.key === '2' && canManage) {
        e.preventDefault()
        setActiveTab('submissions')
      } else if (e.key === '3') {
        e.preventDefault()
        setActiveTab('browse')
      } else if (e.key === '/' || ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K'))) {
        e.preventDefault()
        searchInputRef.current?.focus()
      } else if (e.key === 'Escape') {
        if (selectedBranch) setSelectedBranch(null)
        if (inspectQuiz) setInspectQuiz(null)
        if (submissionsQuiz) setSubmissionsQuiz(null)
      }
    }

    window.addEventListener('keydown', handleDashboardKeyDown)
    return () => window.removeEventListener('keydown', handleDashboardKeyDown)
  }, [canManage, inspectQuiz, submissionsQuiz, selectedBranch])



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

  // Fetch all submissions for teacher/admin (Live Gradebook & Proctoring Feed)
  const fetchTeacherSubmissions = () => {
    if (!canManage) return
    setLoadingSubmissions(true)
    api.get('/results/teacher/submissions')
      .then(r => setSubmissions(r.data.results || []))
      .catch(() => {})
      .finally(() => setLoadingSubmissions(false))
  }

  useEffect(() => {
    if (canManage) {
      fetchMyQuizzes()
      fetchPublicQuizzes()
      fetchTeacherSubmissions()
    } else {
      // Student: only fetch public catalog
      setLoading(true)
      api.get('/quizzes')
        .then(r => setQuizzes(r.data.quizzes || []))
        .catch(e => setError(e.message))
        .finally(() => setLoading(false))
    }
  }, [user])

  // Lắng nghe sự kiện giám sát thi thời gian thực qua WebSocket (Socket.io)
  useEffect(() => {
    if (!canManage) return

    const socket = getSocket()
    socket.emit('join_proctoring_dashboard')

    const playAlertSound = () => {
      try {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext
        if (!AudioContextClass) return
        const ctx = new AudioContextClass()
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'triangle'
        osc.frequency.setValueAtTime(587.33, ctx.currentTime) // Note D5
        osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15) // Note A5
        gain.gain.setValueAtTime(0.15, ctx.currentTime)
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.35)
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start()
        osc.stop(ctx.currentTime + 0.35)
      } catch {
        // Trình duyệt có thể yêu cầu click trước khi phát âm thanh
      }
    }

    const onViolationAlert = (alertData) => {
      playAlertSound()
      setLatestViolation(alertData)
      setLiveAlerts(prev => [alertData, ...prev.slice(0, 29)])

      // Cập nhật ngay lập tức danh sách điểm số nếu bài thi của thí sinh này đang hiển thị
      setSubmissions(prev => {
        return prev.map(item => {
          if (item.student?.id === alertData.studentId || item.studentId === alertData.studentId) {
            return { ...item, tabSwitchCount: alertData.tabSwitchCount }
          }
          return item
        })
      })
    }

    const onLiveSubmission = () => {
      fetchTeacherSubmissions()
    }

    socket.on('student_violation_alert', onViolationAlert)
    socket.on('live_submission_created', onLiveSubmission)

    return () => {
      socket.off('student_violation_alert', onViolationAlert)
      socket.off('live_submission_created', onLiveSubmission)
    }
  }, [canManage])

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

  // Lọc danh sách đề thi tức thì
  const displayedList = activeTab === 'browse' ? browseQuizzes : quizzes

  const filteredQuizzes = useMemo(() => {
    return displayedList.filter(q => {
      const matchSearch = !searchTerm ||
        q.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.category?.toLowerCase().includes(searchTerm.toLowerCase())
      const matchDiff = !selectedDifficulty || q.difficulty === selectedDifficulty
      const matchCat = !selectedCategory || q.category === selectedCategory
      const matchType = selectedQuizType === 'all' || (selectedQuizType === 'practice' ? q.quizType === 'practice' : q.quizType !== 'practice')
      return matchSearch && matchDiff && matchCat && matchType
    })
  }, [displayedList, searchTerm, selectedDifficulty, selectedCategory, selectedQuizType])

  // Danh mục độc nhất
  const categories = useMemo(() => {
    const cats = new Set(displayedList.map(q => q.category).filter(Boolean))
    return Array.from(cats)
  }, [displayedList])

  // Phân loại và gộp các đề thi thuộc Môn Học: Quản Lý Dự Án CNTT
  const isQldaQuiz = (quiz) => {
    const title = (quiz?.title || '').toLowerCase()
    const cat = (quiz?.category || '').toLowerCase()
    const sub = (quiz?.subject?.name || quiz?.subjectName || '').toLowerCase()
    return (
      cat.includes('quản lý dự án') ||
      cat.includes('qldacntt') ||
      title.includes('quản lý dự án') ||
      title.includes('qldacntt') ||
      title.includes('pmbok') ||
      title.includes('123doc') ||
      title.includes('is208') ||
      sub.includes('quản lý dự án')
    )
  }

  const getQldaOrder = (title) => {
    const t = (title || '').toLowerCase()
    if (t.includes('toàn diện ôn thi giữa kỳ') || (t.includes('toàn diện') && t.includes('giữa kỳ'))) return 1
    if (t.includes('giữa kỳ trọng tâm') && t.includes('đề 1')) return 2
    if (t.includes('giữa kỳ trọng tâm') && t.includes('đề 2')) return 3
    if (t.includes('giữa kỳ trọng tâm') && t.includes('đề 3')) return 4
    if (t.includes('chuyên đề 1')) return 5
    if (t.includes('chuyên đề 2')) return 6
    if (t.includes('chuyên đề 3')) return 7
    if (t.includes('123doc')) return 8
    if (t.includes('is208')) return 9
    return 10
  }

  // Phân loại và gộp các đề thi thuộc Môn Học: Công Nghệ Phần Mềm
  const isCnpmQuiz = (quiz) => {
    const title = (quiz?.title || '').toLowerCase()
    const cat = (quiz?.category || '').toLowerCase()
    return (
      cat.includes('công nghệ phần mềm') ||
      title.includes('công nghệ phần mềm') ||
      title.includes('se1') ||
      title.includes('se2') ||
      title.includes('se3') ||
      title.includes('se4') ||
      title.includes('se5') ||
      title.includes('luyện đề')
    )
  }

  const getCnpmOrder = (title) => {
    const t = (title || '').toLowerCase()
    if (t.includes('toàn diện') || t.includes('cuối kỳ')) return 1
    if (t.includes('giữa kỳ')) return 2
    if (t.includes('se1')) return 3
    if (t.includes('se2')) return 4
    if (t.includes('se3')) return 5
    if (t.includes('se4')) return 6
    if (t.includes('se5')) return 7
    if (t.includes('nâng cao') || t.includes('hard')) return 8
    if (t.includes('căn bản') || t.includes('easy')) return 9
    return 10
  }

  const {
    cnpmQuizzes,
    qldaQuizzes,
    otherQuizzes,
    finalExamQuiz,
    midtermQuiz,
    qldaMidtermMaster,
    qldaMidtermTest
  } = useMemo(() => {
    const cnpm = []
    const qlda = []
    const others = []
    filteredQuizzes.forEach(q => {
      if (isQldaQuiz(q)) {
        qlda.push(q)
      } else if (isCnpmQuiz(q)) {
        cnpm.push(q)
      } else {
        others.push(q)
      }
    })
    cnpm.sort((a, b) => getCnpmOrder(a.title) - getCnpmOrder(b.title))
    qlda.sort((a, b) => getQldaOrder(a.title) - getQldaOrder(b.title))

    const finalExam = cnpm.find(q => 
      (q.title.includes('Toàn Diện') || q.title.includes('Toàn diện') || q.title.includes('Cuối Kỳ')) && !q.title.includes('Chuyên Đề')
    ) || cnpm[0]

    const midterm = cnpm.find(q =>
      q.title.includes('Trọng Tâm SE1, SE2, SE3') ||
      (q.title.includes('Giữa Kỳ') && !q.title.includes('Toàn Diện') && !q.title.includes('Chuyên Đề') && !q.title.includes('Cuối Kỳ'))
    )

    const qldaMidMaster = qlda.find(q => q.title.includes('Tổng Hợp Toàn Diện Ôn Thi Giữa Kỳ')) || qlda[0]
    const qldaMidTest = qlda.find(q => q.title.includes('Đề Ôn Thi Giữa Kỳ Trọng Tâm') && q.title.includes('Đề 1')) || qlda[1] || qlda[0]

    return {
      cnpmQuizzes: cnpm,
      qldaQuizzes: qlda,
      otherQuizzes: others,
      finalExamQuiz: finalExam,
      midtermQuiz: midterm,
      qldaMidtermMaster: qldaMidMaster,
      qldaMidtermTest: qldaMidTest
    }
  }, [filteredQuizzes])

  // Đề được làm nhiều
  const popularQuizzes = useMemo(() => {
    return [...displayedList]
      .filter(q => (q.totalAttempts || 0) > 0 || q.isPublished)
      .sort((a, b) => (b.totalAttempts || 0) - (a.totalAttempts || 0))
      .slice(0, 3)
  }, [displayedList])

  // Lọc và sắp xếp bảng điểm bài nộp (Gradebook & Proctoring)
  const filteredSubmissions = useMemo(() => {
    let list = [...submissions]

    if (submissionSearch.trim()) {
      const term = submissionSearch.toLowerCase()
      list = list.filter(s =>
        (s.student?.name || '').toLowerCase().includes(term) ||
        (s.student?.email || '').toLowerCase().includes(term) ||
        (s.quiz?.title || '').toLowerCase().includes(term)
      )
    }

    if (submissionQuizFilter) {
      list = list.filter(s => String(s.quizId || s.quiz?.id || s.quiz?._id) === String(submissionQuizFilter))
    }

    if (submissionViolationFilter === 'violations_only') {
      list = list.filter(s => (Number(s.tabSwitchCount) || 0) > 0)
    } else if (submissionViolationFilter === 'clean_only') {
      list = list.filter(s => (Number(s.tabSwitchCount) || 0) === 0)
    }

    if (submissionSortBy === 'newest') {
      list.sort((a, b) => new Date(b.completedAt || b.createdAt) - new Date(a.completedAt || a.createdAt))
    } else if (submissionSortBy === 'score_desc') {
      list.sort((a, b) => (Number(b.percentage) || 0) - (Number(a.percentage) || 0))
    } else if (submissionSortBy === 'score_asc') {
      list.sort((a, b) => (Number(a.percentage) || 0) - (Number(b.percentage) || 0))
    } else if (submissionSortBy === 'violations_desc') {
      list.sort((a, b) => (Number(b.tabSwitchCount) || 0) - (Number(a.tabSwitchCount) || 0))
    } else if (submissionSortBy === 'name') {
      list.sort((a, b) => (a.student?.name || '').localeCompare(b.student?.name || ''))
    }

    return list
  }, [submissions, submissionSearch, submissionQuizFilter, submissionViolationFilter, submissionSortBy])

  // Xuất file CSV bảng điểm và giám sát (UTF-8 BOM hỗ trợ chuẩn tiếng Việt)
  const handleExportAllCSV = () => {
    if (!filteredSubmissions.length) return

    const headers = [
      'STT',
      'Họ và tên thí sinh',
      'Email',
      'Đề thi',
      'Điểm số',
      'Tổng câu',
      'Tỷ lệ (%)',
      'Giám sát (Lần rời tab)',
      'Thời gian làm (giây)',
      'Ngày nộp bài'
    ]
    const rows = filteredSubmissions.map((r, idx) => [
      idx + 1,
      `"${(r.student?.name || 'Vô danh').replace(/"/g, '""')}"`,
      `"${(r.student?.email || '').replace(/"/g, '""')}"`,
      `"${(r.quiz?.title || 'Đề thi').replace(/"/g, '""')}"`,
      r.score,
      r.totalQuestions,
      `${r.percentage}%`,
      r.tabSwitchCount || 0,
      r.timeTakenSeconds || 0,
      `"${new Date(r.completedAt || r.createdAt).toLocaleString('vi-VN')}"`
    ])

    const csvContent = '\uFEFF' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n')
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.setAttribute('href', url)
    link.setAttribute('download', `Bang_Diem_Giam_Sat_${new Date().toISOString().slice(0, 10)}.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  // Xuất file Excel (.xlsx) chuẩn hóa định dạng và màu sắc
  const handleExportAllExcel = async () => {
    setExportingExcel(true)
    try {
      const res = await api.get('/results/teacher/export-excel', {
        responseType: 'blob'
      })
      const blob = new Blob([res.data], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `DUTQuiz_Bang_diem_${new Date().toISOString().slice(0, 10)}.xlsx`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
    } catch (err) {
      console.error('Lỗi khi tải file Excel:', err)
      alert('Không thể xuất file Excel: ' + (err.message || 'Lỗi kết nối'))
    } finally {
      setExportingExcel(false)
    }
  }

  // Summary Metrics
  const totalAttempts = canManage
    ? (submissions.length > 0 ? submissions.length : quizzes.reduce((sum, q) => sum + (q.totalAttempts || 0), 0))
    : quizzes.reduce((sum, q) => sum + (q.totalAttempts || 0), 0)

  const avgSystemScore = useMemo(() => {
    if (canManage && submissions.length > 0) {
      return Math.round(submissions.reduce((sum, s) => sum + (Number(s.percentage) || 0), 0) / submissions.length)
    }
    return quizzes.length > 0
      ? Math.round(quizzes.reduce((sum, q) => sum + (q.averageScore || 0), 0) / quizzes.length)
      : 0
  }, [canManage, submissions, quizzes])

  const totalViolationsCount = useMemo(() => {
    return submissions.filter(s => (Number(s.tabSwitchCount) || 0) > 0).length
  }, [submissions])

  const complianceRate = useMemo(() => {
    if (!submissions.length) return 100
    const cleanCount = submissions.filter(s => (Number(s.tabSwitchCount) || 0) === 0).length
    return Math.round((cleanCount / submissions.length) * 100)
  }, [submissions])

  return (
    <div className="mx-auto max-w-[1160px] px-4 py-6 sm:px-6 sm:py-8 animate-fade-in">

      {/* BANNER CẢNH BÁO GIÁM SÁT THỜI GIAN THỰC (REAL-TIME PROCTORING ALERT) */}
      {latestViolation && (
        <div className="mb-6 flex items-center justify-between gap-4 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-amber-950 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-100">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-amber-200 text-amber-800 dark:bg-amber-800/60 dark:text-amber-100">
            <ShieldAlert size={24} />
            </span>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="flex items-center gap-1 rounded-full bg-amber-200 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-900 dark:bg-amber-800/60 dark:text-amber-100">
                <Radio size={10} /> Giám sát gian lận
                </span>
                <span className="text-[11px] text-amber-800/80 dark:text-amber-200/80">
                  {new Date(latestViolation.timestamp).toLocaleTimeString('vi-VN')}
                </span>
              </div>
              <p className="text-sm font-semibold mt-1">
                Thí sinh <span className="font-bold underline">{latestViolation.studentName}</span> vừa rời khỏi tab bài thi <span className="font-bold">"{latestViolation.quizTitle}"</span> (lần thứ <strong>{latestViolation.tabSwitchCount}</strong>)
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              type="button"
              onClick={() => {
                setActiveTab('submissions')
                setSubmissionViolationFilter('violations_only')
                setLatestViolation(null)
              }}
              className="rounded-xl bg-amber-800 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-amber-900"
            >
              Xem chi tiết
            </button>
            <button
              type="button"
              onClick={() => setLatestViolation(null)}
              className="rounded-xl p-1.5 text-amber-900 transition-colors hover:bg-amber-200 dark:text-amber-100 dark:hover:bg-amber-800/60"
              title="Đóng thông báo"
            >
              <X size={18} />
            </button>
          </div>
        </div>
      )}

      <section className="mb-6 overflow-hidden rounded-[24px] border border-[#F3C7CC] bg-[#FDECEE] dark:border-[#64343A] dark:bg-[#2B2025]">
        <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-[1.4fr_0.8fr] lg:items-center lg:p-8">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#C21423] dark:bg-white/10 dark:text-[#FF8A94]">
                {isAdmin ? 'Không gian quản trị' : isTeacher ? 'Không gian giảng viên' : 'Không gian học tập'}
              </span>
              <span className="text-xs font-medium text-slate-600 dark:text-slate-300">{isAdmin ? 'Quản trị viên' : isTeacher ? 'Giảng viên' : 'Sinh viên'}</span>
            </div>
            <h1 className="max-w-2xl text-2xl font-bold leading-tight text-[#1B1B24] dark:text-white sm:text-3xl lg:text-[38px]">
              Chào {user?.name ? user.name.split(' ').slice(-1)[0] : 'bạn'}, hôm nay mình ra đề gì?
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#6B6B7B] dark:text-slate-300 sm:text-base">
              Tạo đề bằng AI, theo dõi kết quả lớp học và giúp sinh viên ôn tập hiệu quả hơn.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {canManage ? (
                <Link to="/quiz/create" className="btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold">
                  <Sparkles size={16} /> Mở công cụ tạo đề bằng AI
                </Link>
              ) : (
                <button type="button" onClick={() => setActiveTab('browse')} className="btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold">
                  <Compass size={16} /> Khám phá đề ôn tập
                </button>
              )}
              {canManage && (
                <button type="button" onClick={() => setActiveTab('submissions')} className="inline-flex items-center gap-2 rounded-xl border border-[#E8A6AE] bg-white px-4 py-3 text-sm font-semibold text-[#A91B29] transition hover:bg-[#FFF7F8] dark:border-[#70434A] dark:bg-white/5 dark:text-[#FF9AA3] dark:hover:bg-white/10">
                  <BarChart2 size={16} /> Xem bảng điểm
                </button>
              )}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            <button type="button" onClick={() => { setActiveTab('submissions'); setSubmissionViolationFilter(totalViolationsCount > 0 ? 'violations_only' : 'all') }} className="flex items-center justify-between rounded-2xl border border-amber-200 bg-[#FEF3C7] p-4 text-left dark:border-amber-800 dark:bg-amber-950/40">
              <span>
                <span className="block text-xs font-medium text-amber-900 dark:text-amber-200">Ca rời tab nghi vấn</span>
                <span className="mt-1 block text-2xl font-bold text-amber-900 dark:text-amber-100">{totalViolationsCount}</span>
              </span>
              <ShieldAlert size={20} className="text-amber-700 dark:text-amber-300" />
            </button>
            <a href="#quick-review" className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-[#E8A6AE] dark:border-slate-700 dark:bg-[#1E1E28]">
              <span>
                <span className="block text-xs font-medium text-slate-600 dark:text-slate-300">Có 5 phút rảnh?</span>
                <span className="mt-1 block text-base font-semibold text-slate-900 dark:text-white">Ôn nhanh 5 phút</span>
              </span>
              <Coffee size={20} className="text-[#E11D2E] dark:text-[#FF5A68]" />
            </a>
            <button type="button" onClick={() => setActiveTab('main')} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-[#E8A6AE] dark:border-slate-700 dark:bg-[#1E1E28]">
              <span>
                <span className="block text-xs font-medium text-slate-600 dark:text-slate-300">Bộ đề giữa kỳ</span>
                <span className="mt-1 block text-base font-semibold text-slate-900 dark:text-white">{qldaMidtermMaster?.questions?.length || 385} câu hỏi</span>
              </span>
              <BookOpen size={20} className="text-[#E11D2E] dark:text-[#FF5A68]" />
            </button>
          </div>
        </div>

        {canManage && (
          <div className="flex flex-wrap gap-2 border-t border-[#F3C7CC] bg-white/60 px-5 py-3 dark:border-[#64343A] dark:bg-black/10 sm:px-7">
            <button type="button" onClick={() => setActiveTab('main')} className={`dashboard-tab ${activeTab === 'main' ? 'is-active' : ''}`}>
              <BookOpen size={15} /> {isAdmin ? 'Tất cả đề thi' : 'Đề thi của tôi'}
            </button>
            <button type="button" onClick={() => setActiveTab('submissions')} className={`dashboard-tab ${activeTab === 'submissions' ? 'is-active' : ''}`}>
              <Award size={15} /> Bảng điểm và giám sát
              {submissions.length > 0 && <span className="dashboard-tab-count">{submissions.length}</span>}
            </button>
            <button type="button" onClick={() => setActiveTab('browse')} className={`dashboard-tab ${activeTab === 'browse' ? 'is-active' : ''}`}>
              <Compass size={15} /> Khám phá đề thi
            </button>
          </div>
        )}
      </section>

      {/* Bốn chỉ số quan trọng trên dashboard */}
      {canManage && (
        <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-0 sm:divide-x sm:divide-slate-200 sm:rounded-2xl sm:border sm:border-slate-200 sm:bg-white sm:shadow-sm dark:sm:divide-slate-700 dark:sm:border-slate-700 dark:sm:bg-[#1E1E28]">
          <button type="button" onClick={() => setActiveTab('main')} className="dashboard-metric">
            <span className="dashboard-metric-value">{quizzes.length}</span>
            <span className="dashboard-metric-label">{isAdmin ? 'Tổng số đề thi' : 'Đề đã tạo'}</span>
          </button>
          <button type="button" onClick={() => setActiveTab('submissions')} className="dashboard-metric">
            <span className="dashboard-metric-value">{totalAttempts}</span>
            <span className="dashboard-metric-label">Lượt làm bài</span>
          </button>
          <div className="dashboard-metric">
            <span className="dashboard-metric-value">{avgSystemScore}%</span>
            <span className="dashboard-metric-label">Điểm trung bình</span>
          </div>
          <button type="button" onClick={() => { setActiveTab('submissions'); setSubmissionViolationFilter(totalViolationsCount > 0 ? 'violations_only' : 'all') }} className="dashboard-metric">
            <span className="dashboard-metric-value text-amber-700 dark:text-amber-300">{totalViolationsCount}</span>
            <span className="dashboard-metric-label">Cảnh báo rời tab</span>
          </button>
        </div>
      )}

      {activeTab !== 'submissions' && categories.length > 0 && (
        <section id="quiz-library" className="mb-8 scroll-mt-24">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-[#E11D2E] dark:text-[#FF5A68]">Thư viện học tập</p>
              <h2 className="mt-1 text-[22px] font-bold text-slate-900 dark:text-white">Kho đề theo chủ đề</h2>
            </div>
            <span className="text-sm text-slate-500 dark:text-slate-400">{categories.length} chủ đề</span>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {categories.map((category, index) => {
              const categoryQuizzes = displayedList.filter(quiz => quiz.category === category)
              const questionCount = categoryQuizzes.reduce((count, quiz) => count + (quiz.questions?.length || quiz.questionCount || 0), 0)
              const isPopularCategory = popularQuizzes[0]?.category === category

              return (
                <button
                  type="button"
                  key={category}
                  onClick={() => setSelectedCategory(selectedCategory === category ? '' : category)}
                  aria-pressed={selectedCategory === category}
                  className={`topic-card ${selectedCategory === category ? 'is-selected' : ''}`}
                >
                  <span className="flex items-start justify-between gap-2">
                    <span className="topic-icon">{index === 0 ? <BookOpen size={19} /> : index === 1 ? <Layers size={19} /> : <GraduationCap size={19} />}</span>
                    {isPopularCategory && <span className="topic-hot">Hot</span>}
                  </span>
                  <span className="mt-4 block line-clamp-2 text-sm font-semibold text-slate-900 dark:text-white">{category}</span>
                  <span className="mt-1 block text-xs text-slate-500 dark:text-slate-400">
                    {categoryQuizzes.length} đề · {questionCount} câu
                  </span>
                </button>
              )
            })}
            {canManage && (
              <Link to="/quiz/create" className="topic-card topic-card-create">
                <span className="topic-create-icon"><Plus size={20} /></span>
                <span className="mt-3 block text-sm font-semibold">Tạo đề mới</span>
                <span className="mt-1 block text-xs">Thêm đề cho chủ đề</span>
              </Link>
            )}
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* TAB 1: BẢNG ĐIỂM & GIÁM SÁT VI PHẠM PHÒNG THI (DEDICATED GRADEBOOK & PROCTORING FEED) */}
      {/* ========================================================================= */}
      {canManage && activeTab === 'submissions' && (
        <div className="space-y-6">
          {/* Section Header */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-[#1E1E28] sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-lg bg-brand-500 text-white">
                  <Award size={18} />
                </span>
                <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white">
                  Bảng Điểm Thí Sinh & Nhật Ký Giám Sát Phòng Thi
                </h2>
              </div>
              <p className="text-slate-600 dark:text-white/60 text-xs sm:text-sm mt-1.5 max-w-2xl">
                Theo dõi kết quả làm bài của từng thí sinh trong thời gian thực, phát hiện ngay các trường hợp chuyển tab mở Google / ChatGPT và tra cứu bài làm chi tiết.
              </p>
            </div>

            {/* Quick Metrics Chips */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="badge bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 text-xs py-1 px-2.5">
                Độ trung thực: {complianceRate}%
              </span>
              <button
                type="button"
                onClick={fetchTeacherSubmissions}
                disabled={loadingSubmissions}
                className="btn-secondary text-xs py-1.5 px-3 flex items-center gap-1.5"
                title="Tải lại dữ liệu mới nhất"
              >
                <RotateCcw size={13} className={loadingSubmissions ? 'animate-spin' : ''} />
                <span>Làm mới</span>
              </button>
            </div>
          </div>

          {/* Ribbon Controls: Search + Filter by Quiz + Filter by Violation + Sort + CSV Export */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 p-4 rounded-2xl bg-slate-100/80 dark:bg-white/[0.03] border border-slate-200 dark:border-white/8">
            <div className="flex items-center gap-3 flex-1 flex-wrap">
              {/* Search input */}
              <div className="relative min-w-56 flex-1 max-w-sm">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-white/40" />
                <input
                  type="text"
                  className="input text-xs py-2 pl-9 w-full"
                  placeholder="Tìm thí sinh, email, đề thi…"
                  value={submissionSearch}
                  onChange={e => setSubmissionSearch(e.target.value)}
                />
              </div>

              {/* Filter by Quiz */}
              <select
                className="input text-xs py-2 max-w-48 cursor-pointer"
                value={submissionQuizFilter}
                onChange={e => setSubmissionQuizFilter(e.target.value)}
              >
                <option value="">Tất cả đề thi ({quizzes.length})</option>
                {quizzes.map(q => (
                  <option key={q._id || q.id} value={q._id || q.id}>
                    {q.title}
                  </option>
                ))}
              </select>

              {/* Bộ lọc giám sát gian lận */}
              <select
                className="input text-xs py-2 max-w-56 cursor-pointer font-medium"
                value={submissionViolationFilter}
                onChange={e => setSubmissionViolationFilter(e.target.value)}
              >
                <option value="all">Tất cả bài thi ({submissions.length})</option>
                <option value="violations_only">Có vi phạm rời tab ({totalViolationsCount})</option>
                <option value="clean_only">Không có vi phạm</option>
              </select>

              {/* Sort by */}
              <select
                className="input text-xs py-2 max-w-48 cursor-pointer"
                value={submissionSortBy}
                onChange={e => setSubmissionSortBy(e.target.value)}
              >
                <option value="newest">Mới nộp nhất trước</option>
                <option value="violations_desc">Nhiều vi phạm nhất trước</option>
                <option value="score_desc">Điểm cao nhất</option>
                <option value="score_asc">Điểm thấp nhất</option>
                <option value="name">Tên thí sinh (A-Z)</option>
              </select>
            </div>

            {/* Export Actions & Live Proctoring Status */}
            <div className="flex items-center gap-2 self-end lg:self-auto flex-wrap">
              <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                <Radio size={12} className="animate-pulse text-emerald-500" />
                <span>Giám sát trực tiếp: Kết nối</span>
              </span>

              {liveAlerts.length > 0 && (
                <button
                  type="button"
                  onClick={() => setShowLiveFeed(f => !f)}
                  className={`btn-secondary text-xs py-2 px-3 flex items-center gap-1.5 ${showLiveFeed ? 'bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300' : ''}`}
                  title="Nhật ký vi phạm phòng thi thời gian thực"
                >
                  <BellRing size={13} className="text-amber-500" />
                  <span>Nhật ký vi phạm ({liveAlerts.length})</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleExportAllExcel}
                disabled={filteredSubmissions.length === 0 || exportingExcel}
                className="btn-primary text-xs py-2 px-3.5 flex items-center gap-1.5 whitespace-nowrap shadow-sm bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50"
                title="Xuất bảng điểm định dạng chuẩn Microsoft Excel (.xlsx) với định dạng màu sắc"
              >
                {exportingExcel ? <Loader2 size={14} className="animate-spin" /> : <FileSpreadsheet size={14} />}
                <span>Xuất Excel (.xlsx)</span>
              </button>

              <button
                type="button"
                onClick={handleExportAllCSV}
                disabled={filteredSubmissions.length === 0}
                className="btn-secondary text-xs py-2 px-3.5 flex items-center gap-1.5 whitespace-nowrap shadow-sm disabled:opacity-50"
                title="Xuất bảng điểm và danh sách vi phạm ra file CSV để mở bằng Excel"
              >
                <Download size={14} />
                <span>Xuất CSV</span>
              </button>
            </div>
          </div>

          {/* Real-time Violation Live Feed Drawer */}
          {showLiveFeed && liveAlerts.length > 0 && (
            <div className="mb-6 rounded-2xl border border-amber-300 bg-amber-50 p-4 dark:border-amber-800 dark:bg-amber-950/30">
              <div className="flex items-center justify-between mb-3 pb-2 border-b border-amber-500/20">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
                  <Radio size={14} className="animate-pulse text-amber-500" />
                  Nhật ký giám sát trực tiếp
                </span>
                <button
                  type="button"
                  onClick={() => setShowLiveFeed(false)}
                  className="text-xs text-amber-700 dark:text-amber-300 hover:underline"
                >
                  Thu gọn
                </button>
              </div>
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {liveAlerts.map((alert, aIdx) => (
                  <div key={aIdx} className="p-2.5 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="h-2 w-2 rounded-full bg-amber-600"></span>
                      <span className="font-bold text-slate-900 dark:text-white">{alert.studentName}</span>
                      <span className="text-slate-500 dark:text-white/40">({alert.quizTitle})</span>
                      {alert.reason && (
                        <span className="rounded border border-amber-300 bg-amber-100 px-1.5 py-0.5 text-[10px] font-medium text-amber-900 dark:border-amber-700 dark:bg-amber-900/40 dark:text-amber-100">
                          {alert.reason === 'sidebar_opened_violation' ? 'Mở Side Panel / Chia đôi MH'
                            : alert.reason === 'sidebar_shortcut_blocked' ? 'Bấm phím tắt Sidebar'
                            : alert.reason === 'extension_sidebar_detected' || alert.reason === 'extension_iframe_detected' ? 'Sidebar Extension can thiệp'
                            : alert.reason === 'loss_of_focus_extension' ? 'Mở Extension / Mất Focus'
                            : alert.reason === 'extension_injected' ? 'Extension AI tiêm DOM'
                            : alert.reason === 'exit_fullscreen' ? 'Thoát toàn màn hình'
                            : alert.reason === 'toolbar_extension_access' ? 'Rê chuột thanh công cụ'
                            : alert.reason === 'tab_hidden' ? 'Chuyển Tab'
                            : 'Mất tập trung'}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 font-mono shrink-0">
                      {alert.tabSwitchCount > 3 || alert.isDisqualified ? (
                        <span className="rounded-full bg-amber-800 px-2 py-0.5 text-[11px] font-bold text-white">
                          Đã đình chỉ thi ({alert.tabSwitchCount} lần)
                        </span>
                      ) : (
                        <span className="font-bold text-amber-800 dark:text-amber-300">Lần rời tab: {alert.tabSwitchCount}/3</span>
                      )}
                      <span className="text-slate-400 text-[11px]">{new Date(alert.timestamp).toLocaleTimeString('vi-VN')}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Loading state */}
          {loadingSubmissions && (
            <div className="flex flex-col items-center justify-center py-16 gap-3">
              <Loader2 size={32} className="animate-spin text-brand-500" />
              <p className="text-slate-600 dark:text-white/60 text-xs">Đang tải bảng điểm và nhật ký giám sát…</p>
            </div>
          )}

          {/* Empty state */}
          {!loadingSubmissions && filteredSubmissions.length === 0 && (
            <div className="card text-center py-16 border-dashed">
              <ShieldAlert size={40} className="text-slate-300 dark:text-white/20 mx-auto mb-3" />
              <p className="text-slate-800 dark:text-white/80 font-bold text-base">Không có dữ liệu bài nộp phù hợp</p>
              <p className="text-slate-500 dark:text-white/40 text-xs mt-1 max-w-md mx-auto">
                {submissionSearch || submissionQuizFilter || submissionViolationFilter !== 'all'
                  ? 'Không tìm thấy thí sinh nào khớp với bộ lọc hiện tại. Thử chọn "Tất cả bài thi" hoặc xóa từ khóa tìm kiếm.'
                  : 'Chưa có thí sinh nào làm và nộp bài thi nào của bạn.'}
              </p>
              {(submissionSearch || submissionQuizFilter || submissionViolationFilter !== 'all') && (
                <button
                  type="button"
                  onClick={() => {
                    setSubmissionSearch('')
                    setSubmissionQuizFilter('')
                    setSubmissionViolationFilter('all')
                    setSubmissionSortBy('newest')
                  }}
                  className="btn-secondary text-xs mt-4 py-1.5 px-3 inline-flex items-center gap-1.5"
                >
                  <RotateCcw size={13} /> Đặt lại bộ lọc
                </button>
              )}
            </div>
          )}

          {/* Bảng điểm và giám sát gian lận */}
          {!loadingSubmissions && filteredSubmissions.length > 0 && (
            <div className="card p-0 overflow-hidden border border-slate-200 dark:border-white/10 shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 dark:bg-white/5 border-b border-slate-200 dark:border-white/10 text-slate-600 dark:text-white/60 font-semibold uppercase tracking-wider">
                    <tr>
                      <th className="py-3.5 px-4 text-center w-12">#</th>
                      <th className="py-3.5 px-4 min-w-[200px]">Thí sinh</th>
                      <th className="py-3.5 px-4 min-w-[200px]">Đề thi</th>
                      <th className="py-3.5 px-4 text-center">Điểm số</th>
                      <th className="py-3.5 px-4 text-center">Tỷ lệ</th>
                      <th className="py-3.5 px-4 text-center min-w-[170px]">Giám sát gian lận</th>
                      <th className="py-3.5 px-4 text-center">Thời gian</th>
                      <th className="py-3.5 px-4">Thời điểm nộp</th>
                      <th className="py-3.5 px-4 text-right">Chi tiết</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-white/5">
                    {filteredSubmissions.map((sub, idx) => {
                      const subId = sub.id || sub._id
                      const pct = Number(sub.percentage) || 0
                      const pctColor = pct >= 80
                        ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/25'
                        : pct >= 50
                          ? 'text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/25'
                          : 'text-red-600 dark:text-red-400 bg-red-500/10 border-red-500/25'

                      const violations = Number(sub.tabSwitchCount) || 0
                      const studentName = sub.student?.name || 'Thí sinh ẩn danh'
                      const initial = studentName.charAt(0).toUpperCase()

                      return (
                        <tr
                          key={subId}
                          className="hover:bg-slate-50/80 dark:hover:bg-white/[0.03] transition-colors"
                        >
                          {/* STT */}
                          <td className="py-3 px-4 text-center text-slate-400 dark:text-white/40 font-mono font-medium">
                            {idx + 1}
                          </td>

                          {/* Student Info with Avatar */}
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2.5">
                              <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs bg-brand-500/15 text-brand-600 dark:text-brand-400 border border-brand-500/20 shrink-0">
                                {initial}
                              </div>
                              <div className="min-w-0">
                                <p className="font-semibold text-slate-900 dark:text-white truncate">
                                  {studentName}
                                </p>
                                <p className="text-[11px] text-slate-500 dark:text-white/40 font-mono truncate">
                                  {sub.student?.email || 'Chưa cung cấp email'}
                                </p>
                              </div>
                            </div>
                          </td>

                          {/* Quiz Title */}
                          <td className="py-3 px-4">
                            <p className="font-semibold text-slate-900 dark:text-white line-clamp-1">
                              {sub.quiz?.title || 'Đề thi trắc nghiệm'}
                            </p>
                            <div className="flex items-center gap-1.5 mt-0.5">
                              {sub.quiz?.category && (
                                <span className="text-[10px] bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-white/60 px-1.5 py-0.2 rounded font-medium">
                                  {sub.quiz.category}
                                </span>
                              )}
                              {sub.quiz?.difficulty && (
                                <DifficultyBadge level={sub.quiz.difficulty} />
                              )}
                            </div>
                          </td>

                          {/* Score */}
                          <td className="py-3 px-4 text-center font-mono font-bold text-slate-900 dark:text-white">
                            {sub.score}/{sub.totalQuestions}
                          </td>

                          {/* Percentage Badge */}
                          <td className="py-3 px-4 text-center">
                            <span className={`inline-block px-2.5 py-0.5 rounded-full font-mono font-bold text-[11px] border ${pctColor}`}>
                              {pct}%
                            </span>
                          </td>

                          {/* Trạng thái giám sát gian lận */}
                          <td className="py-3 px-4 text-center">
                            {violations > 0 ? (
                              <span className="inline-flex items-center gap-1 rounded-full border border-amber-300 bg-[#FEF3C7] px-2.5 py-0.5 text-[11px] font-semibold text-[#92400E] dark:border-amber-700 dark:bg-amber-900/40 dark:text-amber-200">
                                <AlertCircle size={12} />
                                <span>{violations} lần rời tab</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300">
                                <Check size={12} />
                                <span>Không có vi phạm</span>
                              </span>
                            )}
                          </td>

                          {/* Duration */}
                          <td className="py-3 px-4 text-center font-mono text-slate-600 dark:text-white/60">
                            {formatDuration(sub.timeTakenSeconds)}
                          </td>

                          {/* Completed At */}
                          <td className="py-3 px-4 text-slate-600 dark:text-white/60">
                            {sub.completedAt || sub.createdAt
                              ? new Date(sub.completedAt || sub.createdAt).toLocaleString('vi-VN', {
                                  day: '2-digit',
                                  month: '2-digit',
                                  year: 'numeric',
                                  hour: '2-digit',
                                  minute: '2-digit'
                                })
                              : '—'}
                          </td>

                          {/* Action Button: View Full Test Review */}
                          <td className="py-3 px-4 text-right">
                            <Link
                              to={`/quiz/results/${subId}`}
                              className="btn-secondary text-xs py-1.5 px-2.5 inline-flex items-center gap-1 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                              title="Xem chi tiết từng câu hỏi và đáp án của thí sinh"
                            >
                              <Eye size={13} />
                              <span className="hidden sm:inline">Xem bài</span>
                            </Link>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>

              {/* Table Footer Count */}
              <div className="p-3 bg-slate-50 dark:bg-white/[0.02] border-t border-slate-200 dark:border-white/5 flex items-center justify-between text-xs text-slate-500 dark:text-white/40">
                <span>Hiển thị <strong>{filteredSubmissions.length}</strong> / <strong>{submissions.length}</strong> bài làm</span>
                <span>Tự động đồng bộ từ cơ sở dữ liệu</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2 & 3: MAIN LIST (QUẢN LÝ ĐỀ THI / KHÁM PHÁ) */}
      {/* ========================================================================= */}
      {activeTab !== 'submissions' && (
        <>
          {/* LIVE RECENT SUBMISSIONS FEED BANNER (TÂM LÝ NGƯỜI DÙNG: CẬP NHẬT TỨC THÌ TRÊN TRANG CHỦ) */}
          {canManage && activeTab !== 'submissions' && (
            <section id="recent-submissions" className="mb-8 scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-[#1E1E28] sm:p-5">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#FDECEE] text-[#E11D2E] dark:bg-[#FF5A68]/15 dark:text-[#FF5A68]">
                    <Users size={17} />
                  </span>
                  <div>
                    <h2 className="text-base font-bold text-slate-900 dark:text-white">Bài nộp gần nhất</h2>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">Cập nhật điểm số và tình trạng giám sát</p>
                  </div>
                </div>
                <button
                  onClick={() => setActiveTab('submissions')}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#E11D2E] hover:underline dark:text-[#FF5A68]"
                >
                  Xem toàn bộ bảng điểm ({submissions.length}) <ArrowRight size={15} />
                </button>
              </div>

              {submissions.length > 0 ? (
                <div className="divide-y divide-slate-100 dark:divide-slate-700">
                  {submissions.slice(0, 4).map(sub => {
                  const subId = sub.id || sub._id
                  const violations = Number(sub.tabSwitchCount) || 0
                  const pct = Number(sub.percentage) || 0
                  return (
                    <Link
                      key={subId}
                      to={`/quiz/results/${subId}`}
                      className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 py-3 transition-colors hover:bg-slate-50 dark:hover:bg-white/[0.03] sm:grid-cols-[auto_minmax(0,1.3fr)_minmax(120px,0.8fr)_auto]"
                    >
                      <span className="grid h-9 w-9 place-items-center rounded-full bg-slate-100 text-sm font-bold text-slate-600 dark:bg-slate-700 dark:text-slate-200">
                        {(sub.student?.name || 'T').charAt(0).toUpperCase()}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-semibold text-slate-900 dark:text-white">{sub.student?.name || 'Thí sinh'}</span>
                        <span className="mt-0.5 block truncate text-xs text-slate-500 dark:text-slate-400">{sub.quiz?.title || 'Đề thi'}</span>
                      </span>
                      <span className="col-span-2 flex items-center gap-3 sm:col-span-1">
                        <span className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
                          <span className="block h-full rounded-full bg-[#12A36B]" style={{ width: `${Math.min(Math.max(pct, 0), 100)}%` }} />
                        </span>
                        <span className="w-10 text-right text-xs font-semibold text-slate-700 dark:text-slate-200">{pct}%</span>
                      </span>
                      <span className="justify-self-end">
                        {violations > 0 ? (
                          <span className="whitespace-nowrap rounded-full bg-[#FEF3C7] px-2.5 py-1 text-[11px] font-semibold text-[#92400E] dark:bg-amber-900/40 dark:text-amber-200">
                            Rời tab {violations} lần
                          </span>
                        ) : (
                          <span className="whitespace-nowrap rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
                            Hoàn thành
                          </span>
                        )}
                      </span>
                    </Link>
                  )
                  })}
                </div>
              ) : (
                <div className="rounded-xl bg-slate-50 px-4 py-6 text-center dark:bg-white/[0.03]">
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Chưa có bài nộp nào</p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Kết quả của sinh viên sẽ xuất hiện tại đây sau khi hoàn thành bài thi.</p>
                </div>
              )}
            </section>
          )}

          {/* BANNER NỔI BẬT: KHU VỰC ÔN THI TRỌNG TÂM CÁC MÔN HỌC (QUẢN LÝ DỰ ÁN CNTT & CÔNG NGHỆ PHẦN MỀM) */}
          <div className="mb-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-[#1E1E28]">

            {/* Subject Switcher Tabs */}
            <div className="px-5 sm:px-6 pt-4 pb-2 border-b border-slate-200/60 dark:border-white/10 flex flex-wrap items-center justify-between gap-3 relative z-10">
              <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-white/70 dark:bg-black/30 border border-slate-200/80 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => setBannerSubjectTab('qlda')}
                  className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all ${
                    bannerSubjectTab === 'qlda'
                      ? 'bg-brand-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-white/70 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Sparkles size={13} />
                  <span>Quản lý dự án CNTT · Ôn giữa kỳ</span>
                  <span className="ml-1 px-1.5 py-0.2 rounded-full text-[10px] bg-white/20 text-white font-mono">{qldaMidtermMaster?.questions?.length || 385} câu</span>
                </button>

                <button
                  type="button"
                  onClick={() => setBannerSubjectTab('cnpm')}
                  className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all ${
                    bannerSubjectTab === 'cnpm'
                      ? 'bg-brand-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-white/70 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <GraduationCap size={13} />
                  <span>Công nghệ phần mềm · Ôn cuối kỳ</span>
                  <span className="ml-1 px-1.5 py-0.2 rounded-full text-[10px] bg-white/20 text-white font-mono">133 câu</span>
                </button>
              </div>

              <div className="hidden sm:flex items-center gap-2 text-[11px] font-semibold text-slate-500 dark:text-white/50">
                <span>Có đáp án và giải thích chi tiết cho từng câu</span>
              </div>
            </div>

            {/* Tab 1: QUẢN LÝ DỰ ÁN CNTT (ÔN THI GIỮA KỲ) */}
            {bannerSubjectTab === 'qlda' && (
              <div className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5 relative z-10 animate-fade-in">
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-sky-500/20 text-sky-800 dark:text-sky-300 border border-sky-500/30 flex items-center gap-1">
                      <GraduationCap size={13} /> Ôn Thi Giữa Kỳ Bách Khoa
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-500/25">
                      Bám sát 3 Slide: 1.TongQuanQLDA • 2.ProjectDefinition • 3.Project planning
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/15 text-amber-800 dark:text-amber-300">
                      {qldaMidtermMaster?.questions?.length || 385} câu giữa kỳ · 27 bộ đề
                    </span>
                  </div>
                  <h2 className="font-display font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white leading-tight">
                    Ngân hàng ôn thi giữa kỳ: Quản lý dự án CNTT
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-white/70 mt-1.5 leading-relaxed">
                    <span className="font-semibold text-slate-900 dark:text-white">Đề ôn giữa kỳ ({qldaMidtermMaster?.questions?.length || 385} câu):</span>
                    <span> Ôn tập quản lý dự án, lập kế hoạch, tiến độ, chi phí, rủi ro và chất lượng phần mềm.</span>
                  </p>

                  {/* Chuyên đề tags QLDA */}
                  <div className="flex flex-wrap gap-2 mt-3.5 text-xs">
                    {qldaMidtermMaster && (
                      <Link
                        to={`/quiz/play/${qldaMidtermMaster._id || qldaMidtermMaster.id}?mode=practice`}
                        className="px-3 py-1.5 rounded-xl bg-white/95 dark:bg-white/10 hover:bg-sky-50 dark:hover:bg-sky-950/40 border border-sky-300 dark:border-sky-500/30 text-sky-700 dark:text-sky-300 font-bold transition-all flex items-center gap-1.5 shadow-sm"
                      >
                        <span>Toàn diện giữa kỳ ({qldaMidtermMaster.questions?.length || 385} câu)</span>
                      </Link>
                    )}
                    {qldaQuizzes.filter(q => q.title.includes('Trọng Tâm') || q.title.includes('Chuyên Đề')).slice(0, 5).map(q => (
                      <Link
                        key={q._id || q.id}
                        to={`/quiz/play/${q._id || q.id}?mode=practice`}
                        className="px-3 py-1.5 rounded-xl bg-white/90 dark:bg-white/10 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 border border-slate-200 dark:border-white/15 text-slate-800 dark:text-white font-medium hover:text-indigo-600 dark:hover:text-indigo-400 transition-all flex items-center gap-1.5 shadow-sm"
                      >
                        <span>{q.title.replace('Đề Ôn Thi Giữa Kỳ Trọng Tâm - Quản Lý Dự Án CNTT ', '').replace('Chuyên Đề ', '')}</span>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Main CTA QLDA */}
                <div className="flex flex-col sm:flex-row lg:flex-col gap-2 shrink-0">
                  {qldaMidtermMaster && (
                    <Link
                      to={`/quiz/play/${qldaMidtermMaster._id || qldaMidtermMaster.id}?mode=practice`}
                      className="btn-primary flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold"
                    >
                      <Lightbulb size={16} />
                      <span>Vào ôn giữa kỳ ({qldaMidtermMaster?.questions?.length || 385} câu)</span>
                    </Link>
                  )}
                  {qldaMidtermTest && (
                    <Link
                      to={`/quiz/play/${qldaMidtermTest._id || qldaMidtermTest.id}`}
                      className="btn-secondary py-2.5 px-4 text-xs font-semibold flex items-center justify-center gap-1.5 text-slate-700 dark:text-white/80 hover:text-slate-900 dark:hover:text-white"
                    >
                      <Play size={12} fill="currentColor" />
                      <span>Thi Thử Giữa Kỳ (40 Câu • 45p)</span>
                    </Link>
                  )}
                </div>
              </div>
            )}

            {/* Tab 2: CÔNG NGHỆ PHẦN MỀM (ÔN THI CUỐI KỲ) */}
            {bannerSubjectTab === 'cnpm' && (
              <div className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5 relative z-10 animate-fade-in">
                {(() => {
                  const allCount = finalExamQuiz?.questions?.length || 133
                  const midtermCount = midtermQuiz?.questions?.length || 99
                  const topicQuizzes = cnpmQuizzes.slice(0, 7)

                  return (
                    <>
                      <div className="max-w-2xl">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                            <GraduationCap size={13} /> Ôn Thi Cuối Kỳ Bách Khoa
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-brand-500/15 text-brand-700 dark:text-brand-300 border border-brand-500/25">
                            Trọn bộ 133 câu hỏi chuẩn hóa SE1–SE5
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/15 text-amber-800 dark:text-amber-300">
                            Có lời giải chi tiết
                          </span>
                        </div>
                        <h2 className="font-display font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white leading-tight">
                          Ngân hàng ôn thi cuối kỳ: Công nghệ phần mềm
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-white/70 mt-1.5 leading-relaxed">
                          <span className="font-semibold text-slate-900 dark:text-white">Đề ôn cuối kỳ ({allCount} câu):</span>
                          <span> Gồm năm chuyên đề từ kiến thức nền tảng đến thiết kế, kiến trúc và kiểm thử phần mềm.</span>
                        </p>

                        {/* Chuyên đề tags */}
                        <div className="flex flex-wrap gap-2 mt-3.5 text-xs">
                          {topicQuizzes.map(q => {
                            const count = q.questions?.length || 0
                            let label = q.title
                            if (q.title.includes('Toàn Diện') || q.title.includes('Toàn diện') || q.title.includes('Cuối Kỳ')) {
                              label = `Đề cuối kỳ (${count} câu)`
                            } else if (q.title.includes('Trọng Tâm SE1, SE2, SE3') || (q.title.includes('Giữa Kỳ') && !q.title.includes('Chuyên Đề'))) {
                              label = `Đề giữa kỳ (${count} câu)`
                            } else {
                              label = q.title.replace('Chuyên Đề ', '').replace(' (Ôn Giữa Kỳ)', ` (${count} câu)`).replace(' (Ôn Cuối Kỳ)', ` (${count} câu)`)
                            }
                            return (
                              <Link
                                key={q._id || q.id}
                                to={`/quiz/play/${q._id || q.id}?mode=practice`}
                                className="px-3 py-1.5 rounded-xl bg-white/90 dark:bg-white/10 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 border border-slate-200 dark:border-white/15 text-slate-800 dark:text-white font-medium hover:text-emerald-600 dark:hover:text-emerald-400 transition-all flex items-center gap-1.5 shadow-sm"
                              >
                                <span>{label}</span>
                              </Link>
                            )
                          })}
                        </div>
                      </div>

                      {/* Main CTA */}
                      <div className="flex flex-col sm:flex-row lg:flex-col gap-2 shrink-0">
                        {finalExamQuiz && (
                          <Link
                            to={`/quiz/play/${finalExamQuiz._id || finalExamQuiz.id}?mode=practice`}
                            className="btn-primary flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold"
                          >
                            <Lightbulb size={16} />
                            <span>Vào ôn cuối kỳ ({allCount} câu)</span>
                          </Link>
                        )}
                        {midtermQuiz && (
                          <Link
                            to={`/quiz/play/${midtermQuiz._id || midtermQuiz.id}?mode=practice`}
                            className="btn-secondary py-2.5 px-4 text-xs font-semibold flex items-center justify-center gap-1.5 text-slate-700 dark:text-white/80 hover:text-slate-900 dark:hover:text-white"
                          >
                            <BookOpen size={13} />
                            <span>Ôn Trọng Tâm Giữa Kỳ ({midtermCount} Câu)</span>
                          </Link>
                        )}
                      </div>
                    </>
                  )
                })()}
              </div>
            )}
          </div>

          {/* TITLED SECTION: MICROBREAKS - GÓC ÔN TẬP NHANH (Tâm lý MICROBREAKS) */}
          <section id="quick-review" className="mb-6 flex flex-col gap-4 rounded-2xl bg-[#E11D2E] p-5 text-white sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-white/15 text-white">
                <Coffee size={20} />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-bold text-white">
                    Có 5 phút rảnh?
                  </h3>
                  <span className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white">Ôn nhanh 5 phút</span>
                </div>
                <p className="mt-1 text-sm text-white/85">
                  Chọn một đề luyện tập ngắn và xem giải thích ngay sau mỗi câu.
                </p>
              </div>
            </div>
            {popularQuizzes[0] ? (
              <Link
                to={`/quiz/play/${popularQuizzes[0]._id || popularQuizzes[0].id}?mode=practice`}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-[#C21423] transition-colors hover:bg-[#FDECEE]"
              >
                <span>Vào ôn nhanh</span> <ArrowRight size={15} />
              </Link>
            ) : (
              <button type="button" onClick={() => setActiveTab('browse')} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-[#C21423] transition-colors hover:bg-[#FDECEE]">
                Chọn đề ôn tập <ArrowRight size={15} />
              </button>
            )}
          </section>

          {/* TITLED SECTION: PERSONAL RECOMMENDATIONS & OTHER PEOPLE'S ADVICE */}
          {popularQuizzes.length > 0 && (
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-3">
                <Flame size={16} className="text-amber-500" />
                <h2 className="text-[22px] font-bold text-slate-900 dark:text-white">
                  Đề được làm nhiều
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {popularQuizzes.map(quiz => {
                  const qId = quiz._id || quiz.id
                  const rating = Number(quiz.rating)
                  const author = quiz.createdBy?.name || quiz.creatorName || 'Giảng viên'
                  return (
                    <div
                      key={qId}
                      onClick={() => setInspectQuiz(quiz)}
                      className="card hover:border-brand-500/40 p-4 cursor-pointer transition-all flex flex-col justify-between group"
                    >
                      <div>
                        <div className="mb-3 flex items-center justify-between gap-2">
                          <DifficultyBadge level={quiz.difficulty} />
                          <span className="flex items-center gap-3 text-xs font-medium text-slate-500 dark:text-slate-400">
                            {rating > 0 && <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-300"><Star size={13} fill="currentColor" /> {rating.toFixed(1)}</span>}
                            <span>{quiz.totalAttempts || 0} lượt thi</span>
                          </span>
                        </div>
                        <h4 className="font-display font-semibold text-slate-900 dark:text-white text-sm group-hover:text-brand-600 dark:group-hover:text-brand-300 transition-colors line-clamp-1">
                          {quiz.title}
                        </h4>
                        {quiz.description && <p className="mt-1 line-clamp-2 text-sm text-slate-600 dark:text-slate-300">{quiz.description}</p>}
                        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">Tác giả: {author}</p>
                      </div>

                      <div className="flex items-center justify-between pt-3 mt-3 border-t border-slate-200 dark:border-white/5 text-xs">
                        <span className="text-slate-600 dark:text-white/50 text-[11px] font-medium">{quiz.category || 'Chung'}</span>
                        <div className="flex items-center gap-1.5">
                          {quiz.quizType === 'practice' ? (
                            <Link
                              to={`/quiz/play/${qId}?mode=practice`}
                              onClick={e => e.stopPropagation()}
                              className="btn-primary inline-flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-semibold"
                              title="Góc Ôn tập: xem Đúng/Sai và giải thích ngay"
                            >
                              <span>Ôn tập</span> <ArrowRight size={11} />
                            </Link>
                          ) : (
                            <Link
                              to={`/quiz/play/${qId}`}
                              onClick={e => e.stopPropagation()}
                              className="btn-primary inline-flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-semibold"
                              title="Phòng thi trực tuyến: tính giờ & giám sát vi phạm"
                            >
                              <span>Vào thi</span> <ArrowRight size={11} />
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* Khám phá thêm kiến thức */}
          <div className="mb-8">
            <div className="flex items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-300">
                  <Compass size={14} />
                </div>
                <h2 className="text-[22px] font-bold text-slate-900 dark:text-white">
                  Khám phá thêm kiến thức
                </h2>
              </div>
              <span className="hidden text-xs font-medium text-slate-500 dark:text-slate-400 sm:inline">
                Khám phá sâu kiến thức bổ trợ mà không làm gián đoạn luồng làm việc chính
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {INTRIGUING_BRANCHES_DATA.map((branch) => {
                const IconComp = branch.icon
                return (
                  <div
                    key={branch.id}
                    onClick={() => setSelectedBranch(branch)}
                    className="card group flex cursor-pointer flex-col justify-between p-4 transition-all hover:border-brand-300 hover:shadow-md dark:hover:border-brand-500"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="badge bg-brand-50 text-brand-700 border border-brand-200 text-[10px] font-bold dark:bg-brand-500/10 dark:text-brand-300 dark:border-brand-500/20">
                          {branch.badge}
                        </span>
                        <span className="text-[11px] text-slate-400 dark:text-white/40 flex items-center gap-1 font-mono">
                          <Clock size={11} /> {branch.time}
                        </span>
                      </div>
                      <div className="flex items-start gap-2.5 mb-2">
                        <div className="shrink-0 rounded-xl bg-brand-50 p-2 text-brand-600 transition-transform group-hover:scale-105 dark:bg-brand-500/10 dark:text-brand-300">
                          <IconComp size={16} />
                        </div>
                        <h3 className="font-display text-sm font-bold leading-snug text-slate-900 transition-colors group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-300">
                          {branch.title}
                        </h3>
                      </div>
                      <p className="text-slate-600 dark:text-white/60 text-xs leading-relaxed line-clamp-2">
                        {branch.summary}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-slate-200/80 pt-3 text-xs font-semibold text-brand-600 dark:border-white/5 dark:text-brand-300">
                      <span>Đọc thêm</span>
                      <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* TITLED SECTION: ALL QUIZZES WITH FILTERS & ALTERNATIVE VIEWS */}
          <div>
            {/* Ribbon: Filter Controls + Search + Grid/Table Toggle */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 p-4 rounded-2xl bg-slate-100/80 dark:bg-white/[0.03] border border-slate-200 dark:border-white/8">
              <div className="flex items-center gap-3 flex-1 flex-wrap">
                {/* Search Input */}
                <div className="relative min-w-48 flex-1 max-w-xs">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-white/40" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    className="input text-xs py-2 pl-9 pr-16"
                    placeholder="Tìm kiếm theo tiêu đề, danh mục…"
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                  />
                  <kbd className="hidden sm:inline-block absolute right-2.5 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-[10px] font-mono text-slate-400 dark:text-white/40 bg-slate-200/80 dark:bg-white/10 rounded pointer-events-none">
                    / hoặc ⌘K
                  </kbd>
                </div>

                {/* Bộ lọc Phân tách Độc lập: Thi vs Ôn tập */}
                <div className="inline-flex rounded-xl bg-slate-200/80 dark:bg-white/10 p-0.5 border border-slate-300 dark:border-white/10 text-xs shrink-0">
                  <button
                    type="button"
                    onClick={() => setSelectedQuizType('all')}
                    className={`px-2.5 py-1.5 rounded-lg font-bold transition-all ${
                      selectedQuizType === 'all'
                        ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    Tất cả
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedQuizType('exam')}
                    className={`px-2.5 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1 ${
                      selectedQuizType === 'exam'
                        ? 'bg-brand-600 text-white shadow-xs'
                        : 'text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <span>Phòng thi</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedQuizType('practice')}
                    className={`px-2.5 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1 ${
                      selectedQuizType === 'practice'
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <span>Ôn tập</span>
                  </button>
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
              <div className={`${inspectQuiz && !isFloatingInspector ? 'lg:col-span-8' : 'lg:col-span-12'} transition-all duration-300`}>

                {/* VIEW MODE 1: CARD GRID VIEW */}
                {viewMode === 'grid' && (
                  <div>
                    {/* MASTER SUBJECT HUB: QUẢN LÝ DỰ ÁN CNTT (GỘP TOÀN BỘ 27 ĐỀ THI & CHUYÊN ĐỀ VÀO 1 MỤC DUY NHẤT) */}
                    {qldaQuizzes.length > 0 && (
                      <div className="mb-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:border-brand-300 dark:border-slate-700 dark:bg-[#1E1E28] dark:hover:border-brand-500">
                        {/* Subject Header */}
                        <div className="p-5 sm:p-6">
                          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                            <div className="flex items-start gap-4">
                              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-300 sm:h-14 sm:w-14">
                                <BookOpen size={28} />
                              </div>
                              <div>
                                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                                  <span className="px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-bold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 flex items-center gap-1">
                                    <Sparkles size={11} /> Môn Học Trọng Tâm
                                  </span>
                                  <span className="px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-bold bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-500/25">
                                    Ôn thi giữa kỳ
                                  </span>
                                  <span className="px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-semibold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/25">
                                    629 Câu Độc Bản • {qldaMidtermMaster?.questions?.length || 385} Câu Giữa Kỳ • 27 Bộ Đề
                                  </span>
                                </div>
                                <h3 className="font-display font-extrabold text-slate-900 dark:text-white text-lg sm:text-xl leading-tight">
                                  Môn Học: Quản Lý Dự Án CNTT
                                </h3>
                                <p className="text-slate-600 dark:text-white/70 text-xs sm:text-sm mt-1.5 leading-relaxed max-w-2xl">
                                  Tổng hợp ngân hàng trắc nghiệm ôn thi giữa kỳ chuẩn hóa từ 3 tài liệu chính khóa (1.TongQuanQLDA, 2.ProjectDefinition, 3.Project planning) và đề thi đại học thực tế (319 câu độc bản từ 123DOC & IS208 Review). Đầy đủ lời giải thích chi tiết tức thì từng câu.
                                </p>
                              </div>
                            </div>

                            {/* Quick Actions */}
                            <div className="flex flex-wrap items-center gap-2 sm:self-start lg:self-center shrink-0">
                              {qldaMidtermMaster && (
                                <Link
                                  to={`/quiz/play/${qldaMidtermMaster._id || qldaMidtermMaster.id}?mode=practice`}
                                  className="btn-primary flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold sm:text-sm"
                                  title="Vào luyện đề thi giữa kỳ toàn diện ở chế độ ôn tập"
                                >
                                  <Lightbulb size={15} />
                                  <span>Vào Ôn Giữa Kỳ ({qldaMidtermMaster?.questions?.length || 385} Câu)</span>
                                </Link>
                              )}
                              {qldaMidtermTest && (
                                <Link
                                  to={`/quiz/play/${qldaMidtermTest._id || qldaMidtermTest.id}`}
                                  className="px-3.5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white/10 dark:hover:bg-white/15 text-white font-semibold text-xs flex items-center gap-1.5 transition-colors"
                                  title="Vào thi thử tính giờ 45 phút"
                                >
                                  <Play size={12} fill="currentColor" />
                                  <span>Thi Thử (40 Câu)</span>
                                </Link>
                              )}
                              <button
                                type="button"
                                onClick={() => setIsQldaExpanded(!isQldaExpanded)}
                                className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-white/5 hover:bg-slate-50 dark:hover:bg-white/10 text-slate-700 dark:text-white/80 font-medium text-xs flex items-center gap-1.5 transition-colors shadow-xs"
                              >
                                <FolderOpen size={13} className="text-sky-500" />
                                <span>{isQldaExpanded ? `Thu gọn ${qldaQuizzes.length} đề thi` : `Xem ${qldaQuizzes.length} đề thi & chuyên đề`}</span>
                                {isQldaExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                              </button>
                            </div>
                          </div>

                          {/* Topics Summary Chips */}
                          <div className="mt-4 pt-3.5 border-t border-slate-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-600 dark:text-white/60">
                              <span className="font-semibold text-slate-800 dark:text-white/80 mr-1">Bao gồm 27 bộ đề:</span>
                              <span className="px-2 py-0.5 rounded-md bg-sky-500/10 text-sky-700 dark:text-sky-300 font-semibold">Giữa Kỳ Toàn Diện ({qldaMidtermMaster?.questions?.length || 385} câu)</span>
                              <span className="px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 font-semibold">3 Đề Thi Thử (120 câu)</span>
                              <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/5 font-mono">Slide 1: Tổng quan (15)</span>
                              <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/5 font-mono">Slide 2: Xác lập & Rủi ro (73)</span>
                              <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/5 font-mono">Slide 3: Kế hoạch WBS/CPM/EVM (128)</span>
                              <span className="px-2 py-0.5 rounded-md bg-purple-50 dark:bg-purple-950/30 text-purple-700 dark:text-purple-300 font-mono">Đề ĐH 123DOC (169)</span>
                              <span className="px-2 py-0.5 rounded-md bg-teal-50 dark:bg-teal-950/30 text-teal-700 dark:text-teal-300 font-mono">IS208 Review (132)</span>
                              <span className="px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-300 font-mono">15 Bộ PMBOK (375)</span>
                            </div>
                            <button
                              type="button"
                              onClick={() => setIsQldaExpanded(!isQldaExpanded)}
                              className="text-xs text-sky-600 dark:text-sky-400 hover:underline font-semibold flex items-center gap-1"
                            >
                              <span>{isQldaExpanded ? 'Thu gọn danh sách đề' : `Mở rộng ${qldaQuizzes.length} đề con để chọn`}</span>
                              {isQldaExpanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                            </button>
                          </div>
                        </div>

                        {/* Sub-Quizzes Nested List (when expanded or when searching) */}
                        {(isQldaExpanded || searchTerm.trim().length > 0) && (
                          <div className="p-4 sm:p-5 bg-slate-50/80 dark:bg-black/25 border-t border-slate-200/80 dark:border-white/10 animate-fade-in">
                            <div className="flex items-center justify-between mb-3.5">
                              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-white/60 flex items-center gap-1.5">
                                <Layers size={14} className="text-sky-500" /> Các bộ đề & chuyên đề môn Quản Lý Dự Án CNTT ({qldaQuizzes.length})
                              </h4>
                              <span className="text-[11px] text-slate-500 dark:text-white/40">Chọn đề để ôn tập tức thì hoặc thi thử</span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                              {qldaQuizzes.map(quiz => {
                                const qId = quiz._id || quiz.id
                                const isMaster = quiz.title.includes('Toàn Diện') || quiz.title.includes('Giữa Kỳ')

                                return (
                                  <div
                                    key={qId}
                                    tabIndex={0}
                                    role="button"
                                    aria-label={`Xem chi tiết đề thi ${quiz.title}`}
                                    onClick={() => setInspectQuiz(quiz)}
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault()
                                        setInspectQuiz(quiz)
                                      }
                                    }}
                                    className={`card p-3.5 flex flex-col justify-between group focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 cursor-pointer transition-all ${
                                      inspectQuiz && (inspectQuiz._id === qId || inspectQuiz.id === qId)
                                        ? 'ring-2 ring-sky-500/80 bg-sky-50/40 dark:bg-sky-500/[0.08] shadow-md shadow-sky-500/10'
                                        : isMaster
                                        ? 'border-sky-500/40 bg-white/95 dark:bg-white/[0.04] shadow-sm hover:shadow-md hover:border-sky-500/60'
                                        : 'hover:border-slate-300 dark:hover:border-white/20 bg-white/80 dark:bg-white/[0.02]'
                                    }`}
                                  >
                                    <div>
                                      <div className="flex items-start justify-between gap-2 mb-1.5">
                                        <h4 className="font-display font-bold text-slate-900 dark:text-white text-xs sm:text-sm leading-snug line-clamp-1 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                                          {quiz.title}
                                        </h4>
                                        <DifficultyBadge level={quiz.difficulty} />
                                      </div>
                                      <p className="text-slate-600 dark:text-white/60 text-xs line-clamp-2 mb-3 leading-relaxed">
                                        {quiz.description || 'Đề thi trắc nghiệm Quản lý dự án CNTT.'}
                                      </p>
                                    </div>

                                    <div className="pt-2.5 border-t border-slate-100 dark:border-white/5 flex items-center justify-between gap-2">
                                      <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-white/50 font-mono">
                                        <span className="font-bold text-slate-700 dark:text-white/80">
                                          {quiz.questions?.length || quiz.totalQuestions || 0} câu
                                        </span>
                                        <span>•</span>
                                        <span>{quiz.timeLimitMinutes || quiz.durationMinutes || 45}p</span>
                                      </div>
                                      <div className="flex items-center gap-1.5">
                                        {quiz.quizType === 'practice' ? (
                                          <Link
                                            to={`/quiz/play/${qId}?mode=practice`}
                                            onClick={(e) => e.stopPropagation()}
                                            className="px-2.5 py-1 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs font-bold flex items-center gap-1 transition-colors"
                                            title="Góc Ôn tập: xem đáp án và giải thích chi tiết"
                                          >
                                            <Lightbulb size={12} />
                                            <span>Ôn tập</span>
                                          </Link>
                                        ) : (
                                          <Link
                                            to={`/quiz/play/${qId}`}
                                            onClick={(e) => e.stopPropagation()}
                                            className="px-2.5 py-1 rounded-lg bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold flex items-center gap-1 transition-colors shadow-sm"
                                            title="Phòng thi trực tuyến: tính giờ và giám sát vi phạm"
                                          >
                                            <Play size={11} fill="currentColor" />
                                            <span>Vào Thi</span>
                                          </Link>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                )
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* MASTER SUBJECT HUB: CÔNG NGHỆ PHẦN MỀM (GỘP TOÀN BỘ 9 ĐỀ THI & CHUYÊN ĐỀ VÀO 1 MỤC DUY NHẤT) */}
                    {cnpmQuizzes.length > 0 && (
                      <div className="mb-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:border-brand-300 dark:border-slate-700 dark:bg-[#1E1E28] dark:hover:border-brand-500">
                        {/* Subject Header */}
                        <div className="p-5 sm:p-6">
                          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                            <div className="flex items-start gap-4">
                              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-300 sm:h-14 sm:w-14">
                                <GraduationCap size={28} />
                              </div>
                              <div>
                                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                                  <span className="px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                                    <Sparkles size={11} /> Môn Học Trọng Tâm
                                  </span>
                                  <span className="px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-bold bg-brand-500/15 text-brand-700 dark:text-brand-300 border border-brand-500/25">
                                    Ôn thi cuối kỳ
                                  </span>
                                  <span className="px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-semibold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/25">
                                    133 Câu Độc Bản • 9 Bộ Đề
                                  </span>
                                </div>
                                <h3 className="font-display font-extrabold text-slate-900 dark:text-white text-lg sm:text-xl leading-tight">
                                  Môn Học: Công Nghệ Phần Mềm
                                </h3>
                                <p className="text-slate-600 dark:text-white/70 text-xs sm:text-sm mt-1.5 leading-relaxed max-w-2xl">
                                  Tổng hợp toàn diện ngân hàng câu hỏi ôn thi cuối kỳ được chuẩn hóa từ tài liệu chính khóa và đề thi thực tế (133 câu trắc nghiệm độc bản). Đầy đủ 5 chuyên đề từ SE1 đến SE5 kèm lời giải chi tiết tức thì.
                                </p>
                              </div>
                            </div>

                            {/* Quick Actions */}
                            <div className="flex flex-wrap items-center gap-2 sm:self-start lg:self-center shrink-0">
                              {finalExamQuiz && (
                                <Link
                                  to={`/quiz/play/${finalExamQuiz._id || finalExamQuiz.id}?mode=practice`}
                                  className="btn-primary flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold sm:text-sm"
                                  title="Vào luyện đề thi cuối kỳ toàn diện 133 câu ở chế độ ôn tập"
                                >
                                  <Lightbulb size={15} />
                                  <span>Vào Ôn Cuối Kỳ (133 Câu)</span>
                                </Link>
                              )}
                              {finalExamQuiz && (
                                <Link
                                  to={`/quiz/play/${finalExamQuiz._id || finalExamQuiz.id}`}
                                  className="px-3.5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white/10 dark:hover:bg-white/15 text-white font-semibold text-xs flex items-center gap-1.5 transition-colors"
                                  title="Vào thi thử tính giờ"
                                >
                                  <Play size={12} fill="currentColor" />
                                  <span>Thi Thử</span>
                                </Link>
                              )}
                              <button
                                type="button"
                                onClick={() => setIsCnpmExpanded(!isCnpmExpanded)}
                                className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-white/5 hover:bg-slate-50 dark:hover:bg-white/10 text-slate-700 dark:text-white/80 font-medium text-xs flex items-center gap-1.5 transition-colors shadow-xs"
                              >
                                <FolderOpen size={13} className="text-emerald-500" />
                                <span>{isCnpmExpanded ? 'Thu gọn 9 đề thi' : 'Xem 9 đề thi & chuyên đề'}</span>
                                {isCnpmExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                              </button>
                            </div>
                          </div>

                          {/* Topics Summary Chips */}
                          <div className="mt-4 pt-3.5 border-t border-slate-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-600 dark:text-white/60">
                              <span className="font-semibold text-slate-800 dark:text-white/80 mr-1">Bao gồm 9 bộ đề:</span>
                              <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-semibold">Cuối Kỳ (133 câu)</span>
                              <span className="px-2 py-0.5 rounded-md bg-teal-500/10 text-teal-700 dark:text-teal-300 font-semibold">Giữa Kỳ (99 câu)</span>
                              <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/5 font-mono">SE1 (21)</span>
                              <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/5 font-mono">SE2 (13)</span>
                              <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/5 font-mono">SE3 (65)</span>
                              <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/5 font-mono">SE4 (6)</span>
                              <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/5 font-mono">SE5 (28)</span>
                              <span className="px-2 py-0.5 rounded-md bg-rose-50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-300 font-mono">Khó (25)</span>
                              <span className="px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 font-mono">Dễ (22)</span>
                            </div>
                            <button
                              type="button"
                              onClick={() => setIsCnpmExpanded(!isCnpmExpanded)}
                              className="text-xs text-emerald-600 dark:text-emerald-400 hover:underline font-semibold flex items-center gap-1"
                            >
                              <span>{isCnpmExpanded ? 'Thu gọn danh sách đề' : 'Mở rộng 9 đề con để chọn'}</span>
                              {isCnpmExpanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                            </button>
                          </div>
                        </div>

                        {/* Sub-Quizzes Nested List (when expanded or when searching) */}
                        {(isCnpmExpanded || searchTerm.trim().length > 0) && (
                          <div className="p-4 sm:p-5 bg-slate-50/80 dark:bg-black/25 border-t border-slate-200/80 dark:border-white/10 animate-fade-in">
                            <div className="flex items-center justify-between mb-3.5">
                              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-white/60 flex items-center gap-1.5">
                                <Layers size={14} className="text-emerald-500" /> Các bộ đề & chuyên đề môn Công Nghệ Phần Mềm ({cnpmQuizzes.length})
                              </h4>
                              <span className="text-[11px] text-slate-500 dark:text-white/40">Chọn đề để ôn tập tức thì hoặc thi thử</span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                              {cnpmQuizzes.map(quiz => {
                                const qId = quiz._id || quiz.id
                                const creatorName = quiz.createdBy?.name || quiz.creatorName || 'Giảng viên'
                                const isOwner = user && (String(quiz.createdBy?.id || quiz.createdBy) === String(user.id))
                                const canEdit = isAdmin || isOwner
                                const isMaster = quiz.title.includes('Toàn Diện') || quiz.title.includes('Cuối Kỳ') || quiz.title.includes('Giữa Kỳ')

                                return (
                                  <div
                                    key={qId}
                                    tabIndex={0}
                                    role="button"
                                    aria-label={`Xem chi tiết đề thi ${quiz.title}`}
                                    onClick={() => setInspectQuiz(quiz)}
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault()
                                        setInspectQuiz(quiz)
                                      }
                                    }}
                                    className={`card p-3.5 flex flex-col justify-between group focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 cursor-pointer transition-all ${
                                      inspectQuiz && (inspectQuiz._id === qId || inspectQuiz.id === qId)
                                        ? 'ring-2 ring-emerald-500/80 bg-emerald-50/40 dark:bg-emerald-500/[0.08] shadow-md shadow-emerald-500/10'
                                        : isMaster
                                        ? 'border-emerald-500/40 bg-white/95 dark:bg-white/[0.04] shadow-sm hover:shadow-md hover:border-emerald-500/60'
                                        : 'hover:border-slate-300 dark:hover:border-white/20 bg-white/80 dark:bg-white/[0.02]'
                                    }`}
                                  >
                                    <div>
                                      <div className="flex items-start justify-between gap-2 mb-1.5">
                                        <h4 className="font-display font-bold text-slate-900 dark:text-white text-xs sm:text-sm leading-snug line-clamp-1 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                                          {quiz.title}
                                        </h4>
                                        <DifficultyBadge level={quiz.difficulty} />
                                      </div>

                                      {quiz.description && (
                                        <p className="text-slate-600 dark:text-white/60 text-[11px] mb-2.5 line-clamp-2 leading-relaxed">
                                          {quiz.description}
                                        </p>
                                      )}

                                      <div className="flex items-center gap-2.5 text-[11px] text-slate-500 dark:text-white/50 mb-2.5 pt-2 border-t border-slate-100 dark:border-white/5">
                                        <span className="flex items-center gap-1 font-semibold text-slate-700 dark:text-white/70">
                                          <BookOpen size={11} className="text-emerald-500" /> {quiz.questions?.length || quiz.questionCount || 0} câu
                                        </span>
                                        <span className="flex items-center gap-1">
                                          <Users size={11} className="text-slate-400" /> {quiz.totalAttempts || 0} lượt thi
                                        </span>
                                      </div>
                                    </div>

                                    <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-white/50 pt-2 border-t border-slate-100 dark:border-white/5 mt-auto">
                                      <span className="truncate max-w-[90px] text-[10px]">Bởi: {creatorName}</span>

                                      <div className="flex items-center gap-1" onClick={e => e.stopPropagation()}>
                                        {canEdit && (
                                          <div className="flex items-center gap-0.5 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-200 bg-slate-100/90 dark:bg-white/10 px-1 py-0.5 rounded-lg mr-1 border border-slate-200 dark:border-white/10">
                                            <Link
                                              to={`/quiz/edit/${qId}`}
                                              className="p-1 rounded text-slate-500 hover:text-brand-600 dark:hover:text-white hover:bg-white dark:hover:bg-white/20 transition-colors"
                                              title="[Hover Tool] Chỉnh sửa đề thi"
                                            >
                                              <Edit2 size={12} />
                                            </Link>
                                            <button
                                              onClick={() => handleDuplicateQuiz(quiz)}
                                              className="p-1 rounded text-slate-500 hover:text-brand-600 dark:hover:text-white hover:bg-white dark:hover:bg-white/20 transition-colors"
                                              title="[Hover Tool / Macro] Nhân bản đề thi 1-Click"
                                            >
                                              <Copy size={12} />
                                            </button>
                                            <button
                                              onClick={() => setSubmissionsQuiz(quiz)}
                                              className="p-1 rounded text-slate-500 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-white dark:hover:bg-white/20 transition-colors"
                                              title="[Hover Tool] Xem bảng điểm & vi phạm"
                                            >
                                              <Award size={12} />
                                            </button>
                                            <button
                                              onClick={() => deleteQuiz(qId, quiz.title)}
                                              disabled={deletingId === qId}
                                              className="p-1 rounded text-slate-500 hover:text-red-600 dark:hover:text-red-400 hover:bg-white dark:hover:bg-white/20 transition-colors"
                                              title="[Hover Tool] Xóa đề thi"
                                            >
                                              {deletingId === qId ? <Loader2 size={12} className="animate-spin" /> : <Trash2 size={12} />}
                                            </button>
                                          </div>
                                        )}
                                        {quiz.quizType === 'practice' ? (
                                          <Link
                                            to={`/quiz/play/${qId}?mode=practice`}
                                            className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 font-bold text-[10px] flex items-center gap-0.5"
                                            title="Góc Ôn tập: Hiện đáp án và giải thích ngay"
                                          >
                                            Ôn tập
                                          </Link>
                                        ) : (
                                          <Link
                                            to={`/quiz/play/${qId}`}
                                            className="px-2.5 py-1 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-bold text-[10px] flex items-center gap-0.5 shadow-sm"
                                            title="Phòng thi trực tuyến: tính giờ và giám sát vi phạm"
                                          >
                                            <Play size={9} fill="currentColor" /> Vào Thi
                                          </Link>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                )
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* OTHER QUIZZES (NẾU CÓ CÁC ĐỀ KHÁC NGOÀI CNPM) */}
                    {otherQuizzes.length > 0 && (
                      <div>
                        {cnpmQuizzes.length > 0 && (
                          <div className="flex items-center gap-2 mb-3 mt-2">
                            <BookOpen size={14} className="text-slate-400" />
                            <h3 className="font-display font-semibold text-slate-800 dark:text-white/80 text-sm">
                              Các Đề Thi Khác ({otherQuizzes.length})
                            </h3>
                          </div>
                        )}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {otherQuizzes.map(quiz => {
                            const qId = quiz._id || quiz.id
                            const creatorName = quiz.createdBy?.name || quiz.creatorName || 'Giảng viên'
                            const isOwner = user && (String(quiz.createdBy?.id || quiz.createdBy) === String(user.id))
                            const canEdit = isAdmin || isOwner

                            return (
                              <div
                                key={qId}
                                tabIndex={0}
                                role="button"
                                aria-label={`Xem chi tiết đề thi ${quiz.title}`}
                                onClick={() => setInspectQuiz(quiz)}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault()
                                    setInspectQuiz(quiz)
                                  }
                                }}
                                className={`interactive-card flex flex-col justify-between group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                                  inspectQuiz && (inspectQuiz._id === qId || inspectQuiz.id === qId)
                                    ? 'ring-2 ring-brand-500/80 bg-brand-50/30 dark:bg-brand-500/[0.07] shadow-md shadow-brand-500/10'
                                    : 'shadow-xs hover:shadow-md'
                                }`}
                              >
                                <div>
                                  <div className="flex items-start justify-between gap-2 mb-2">
                                    <h3 className="font-display font-bold text-slate-900 dark:text-white text-base leading-snug line-clamp-1 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                                      {quiz.title}
                                    </h3>
                                    <div className="flex items-center gap-1.5 flex-shrink-0">
                                      {quiz.isAdaptive && (
                                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20 flex items-center gap-1">
                                          <Sparkles size={10} /> CAT
                                        </span>
                                      )}
                                      <DifficultyBadge level={quiz.difficulty} />
                                    </div>
                                  </div>

                                  {quiz.description && (
                                    <p className="text-slate-600 dark:text-white/60 text-xs mb-3 line-clamp-2 leading-relaxed">{quiz.description}</p>
                                  )}

                                  <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-white/50 mb-3 pt-2.5 border-t border-slate-100 dark:border-white/5 flex-wrap">
                                    <span className="flex items-center gap-1 font-medium">
                                      <BookOpen size={12} className="text-slate-400" /> {quiz.questions?.length || quiz.questionCount || 0} câu
                                    </span>
                                    <span className="flex items-center gap-1 font-medium">
                                      <Users size={12} className="text-slate-400" /> {quiz.totalAttempts || 0} lượt thi
                                    </span>
                                    {quiz.category && (
                                      <span className="bg-slate-100 dark:bg-white/5 px-2 py-0.5 rounded-md text-[11px] text-slate-600 dark:text-white/60 font-medium">
                                        {quiz.category}
                                      </span>
                                    )}
                                  </div>
                                </div>

                                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-white/50 pt-2.5 border-t border-slate-100 dark:border-white/5 mt-auto">
                                  <span className="truncate max-w-[120px] text-[11px] font-medium">Bởi: {creatorName}</span>

                                  <div className="flex items-center gap-1" onClick={e => e.stopPropagation()}>
                                    {canEdit && (
                                      <div className="flex items-center gap-0.5 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-200 bg-slate-100/90 dark:bg-white/10 px-1 py-0.5 rounded-lg mr-1 border border-slate-200 dark:border-white/10">
                                        <Link
                                          to={`/quiz/edit/${qId}`}
                                          className="p-1 rounded text-slate-500 hover:text-brand-600 dark:hover:text-white hover:bg-white dark:hover:bg-white/20 transition-colors"
                                          title="[Hover Tool] Chỉnh sửa đề thi"
                                        >
                                          <Edit2 size={12} />
                                        </Link>
                                        <button
                                          onClick={() => handleDuplicateQuiz(quiz)}
                                          className="p-1 rounded text-slate-500 hover:text-brand-600 dark:hover:text-white hover:bg-white dark:hover:bg-white/20 transition-colors"
                                          title="[Hover Tool / Macro] Nhân bản đề thi 1-Click"
                                        >
                                          <Copy size={12} />
                                        </button>
                                        <button
                                          onClick={() => setSubmissionsQuiz(quiz)}
                                          className="p-1 rounded text-slate-500 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-white dark:hover:bg-white/20 transition-colors"
                                          title="[Hover Tool] Xem bảng điểm & vi phạm"
                                        >
                                          <Award size={12} />
                                        </button>
                                        <button
                                          onClick={() => deleteQuiz(qId, quiz.title)}
                                          disabled={deletingId === qId}
                                          className="p-1 rounded text-slate-500 hover:text-red-600 dark:hover:text-red-400 hover:bg-white dark:hover:bg-white/20 transition-colors"
                                          title="[Hover Tool] Xóa đề thi"
                                        >
                                          {deletingId === qId ? <Loader2 size={12} className="animate-spin" /> : <Trash2 size={12} />}
                                        </button>
                                      </div>
                                    )}
                                    {quiz.quizType === 'practice' ? (
                                      <Link
                                        to={`/quiz/play/${qId}?mode=practice`}
                                        className="px-2.5 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 font-bold text-xs flex items-center gap-1 transition-colors"
                                        title="Góc Ôn tập: Hiện đáp án đúng/sai & lời giải thích ngay khi chọn"
                                      >
                                        Ôn tập
                                      </Link>
                                    ) : (
                                      <Link
                                        to={`/quiz/play/${qId}`}
                                        className="btn-primary text-xs py-1.5 px-3.5 ml-1 flex items-center gap-1 shadow-none font-bold"
                                        title="Phòng thi trực tuyến: tính giờ & giám sát vi phạm"
                                      >
                                        <Play size={10} fill="currentColor" /> Vào Thi
                                      </Link>
                                    )}
                                  </div>
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* VIEW MODE 2: TABLE LIST VIEW (Alternative Views) */}
                {viewMode === 'table' && (
                  <div className="card p-0 overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-slate-50 dark:bg-white/5 border-b border-slate-200 dark:border-white/10 text-slate-600 dark:text-white/50 uppercase tracking-wider font-semibold">
                          <tr>
                            <th className="py-3 px-4">Tiêu đề đề thi / Môn học</th>
                            <th className="py-3 px-4">Độ khó</th>
                            <th className="py-3 px-4">Số câu</th>
                            <th className="py-3 px-4">Lượt thi</th>
                            <th className="py-3 px-4">Người tạo</th>
                            <th className="py-3 px-4 text-right">Thao tác</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-white/5">
                          {/* Master Subject Row for QLDA CNTT */}
                          {qldaQuizzes.length > 0 && (
                            <tr className="bg-sky-500/[0.08] dark:bg-sky-500/[0.06] border-y-2 border-sky-500/25">
                              <td className="py-3.5 px-4" colSpan={2}>
                                <div className="flex items-center gap-2.5">
                                  <div className="w-8 h-8 rounded-lg bg-sky-500/20 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                                    <BookOpen size={16} />
                                  </div>
                                  <div>
                                    <div className="flex items-center gap-2">
                                      <p className="font-bold text-slate-900 dark:text-white text-xs">
                                        Môn Học: Quản Lý Dự Án CNTT (Trọn Bộ 27 Đề Ôn Thi Giữa Kỳ)
                                      </p>
                                      <span className="badge bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/20 text-[10px] font-bold">
                                        {qldaMidtermMaster?.questions?.length || 385} câu GK • 27 đề
                                      </span>
                                    </div>
                                    <p className="text-slate-500 dark:text-white/50 text-[11px]">
                                      3 Slide chính khóa • 3 Đề Trọng Tâm • Đề ĐH 123DOC • IS208 Review • 15 Bộ PMBOK
                                    </p>
                                  </div>
                                </div>
                              </td>
                              <td className="py-3.5 px-4 font-mono font-bold text-sky-600 dark:text-sky-400">
                                {qldaMidtermMaster?.questions?.length || 385} câu
                              </td>
                              <td className="py-3.5 px-4 font-mono">
                                {qldaQuizzes.reduce((acc, q) => acc + (q.totalAttempts || 0), 0)}
                              </td>
                              <td className="py-3.5 px-4 text-slate-500 font-medium">
                                {qldaQuizzes.length} bộ đề
                              </td>
                              <td className="py-3.5 px-4 text-right">
                                <div className="flex items-center justify-end gap-1.5">
                                  {qldaMidtermMaster && (
                                    <Link
                                      to={`/quiz/play/${qldaMidtermMaster._id || qldaMidtermMaster.id}?mode=practice`}
                                      className="px-2.5 py-1 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs"
                                    >
                                      Ôn giữa kỳ
                                    </Link>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() => setIsQldaExpanded(!isQldaExpanded)}
                                    className="px-2.5 py-1 rounded-lg border border-slate-300 dark:border-white/20 bg-white dark:bg-white/10 text-slate-700 dark:text-white/80 font-semibold text-xs flex items-center gap-1 transition-colors"
                                  >
                                    <span>{isQldaExpanded ? 'Thu gọn' : `Xem ${qldaQuizzes.length} đề`}</span>
                                    {isQldaExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}

                          {/* Sub-rows for QLDA when expanded */}
                          {(isQldaExpanded || searchTerm.trim().length > 0) && qldaQuizzes.map(quiz => {
                            const qId = quiz._id || quiz.id
                            const isMaster = quiz.title.includes('Toàn Diện') || quiz.title.includes('Giữa Kỳ')

                            return (
                              <tr
                                key={qId}
                                tabIndex={0}
                                role="button"
                                aria-label={`Xem chi tiết đề thi: ${quiz.title}`}
                                onClick={() => setInspectQuiz(quiz)}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault()
                                    setInspectQuiz(quiz)
                                  }
                                }}
                                className={`cursor-pointer transition-colors focus:outline-none ${
                                  isMaster ? 'bg-sky-50/20 dark:bg-sky-950/10' : 'hover:bg-slate-50/80 dark:hover:bg-white/[0.04]'
                                }`}
                              >
                                <td className="py-3 px-4 pl-8">
                                  <div className="flex items-center gap-2">
                                    <span className="text-sky-500 font-bold">↳</span>
                                    <div>
                                      <p className="font-semibold text-slate-900 dark:text-white text-xs">{quiz.title}</p>
                                      <p className="text-slate-500 dark:text-white/40 text-[10px] truncate max-w-xs">{quiz.description}</p>
                                    </div>
                                  </div>
                                </td>
                                <td className="py-3 px-4">
                                  <DifficultyBadge level={quiz.difficulty} />
                                </td>
                                <td className="py-3 px-4 text-slate-700 dark:text-white/70 font-mono font-medium">
                                  {quiz.questions?.length || quiz.questionCount || 0}
                                </td>
                                <td className="py-3 px-4 text-slate-700 dark:text-white/70 font-mono font-medium">
                                  {quiz.totalAttempts || 0}
                                </td>
                                <td className="py-3 px-4 text-slate-700 dark:text-white/60 font-medium">
                                  {quiz.category || 'Quản lý dự án CNTT'}
                                </td>
                                <td className="py-3 px-4 text-right">
                                  <div className="flex items-center justify-end gap-1.5" onClick={(e) => e.stopPropagation()}>
                                    {quiz.quizType === 'practice' ? (
                                      <Link
                                        to={`/quiz/play/${qId}?mode=practice`}
                                        className="px-2.5 py-1 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-700 dark:text-emerald-300 font-bold text-xs"
                                        title="Góc Ôn tập: xem đáp án và giải thích"
                                      >
                                        Ôn tập
                                      </Link>
                                    ) : (
                                      <Link
                                        to={`/quiz/play/${qId}`}
                                        className="px-2.5 py-1 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow-xs"
                                        title="Phòng thi trực tuyến"
                                      >
                                        Vào Thi
                                      </Link>
                                    )}
                                  </div>
                                </td>
                              </tr>
                            )
                          })}

                          {/* Master Subject Row for CNPM */}
                          {cnpmQuizzes.length > 0 && (
                            <tr className="bg-emerald-500/[0.08] dark:bg-emerald-500/[0.06] border-y-2 border-emerald-500/25">
                              <td className="py-3.5 px-4" colSpan={2}>
                                <div className="flex items-center gap-2.5">
                                  <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                                    <GraduationCap size={16} />
                                  </div>
                                  <div>
                                    <div className="flex items-center gap-2">
                                      <p className="font-bold text-slate-900 dark:text-white text-xs">
                                        Môn Học: Công Nghệ Phần Mềm (Trọn Bộ 9 Đề Ôn Thi Cuối Kỳ)
                                      </p>
                                      <span className="badge bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 text-[10px] font-bold">
                                        133 câu
                                      </span>
                                    </div>
                                    <p className="text-slate-500 dark:text-white/50 text-[11px]">
                                      5 chuyên đề SE1-SE5 • Đề Toàn Diện Cuối Kỳ • Đề Trọng Tâm Giữa Kỳ
                                    </p>
                                  </div>
                                </div>
                              </td>
                              <td className="py-3.5 px-4 font-mono font-bold text-emerald-600 dark:text-emerald-400">
                                133 câu
                              </td>
                              <td className="py-3.5 px-4 font-mono">
                                {cnpmQuizzes.reduce((acc, q) => acc + (q.totalAttempts || 0), 0)}
                              </td>
                              <td className="py-3.5 px-4 text-slate-500 font-medium">
                                9 bộ đề
                              </td>
                              <td className="py-3.5 px-4 text-right">
                                <div className="flex items-center justify-end gap-1.5">
                                  {finalExamQuiz && (
                                    <Link
                                      to={`/quiz/play/${finalExamQuiz._id || finalExamQuiz.id}?mode=practice`}
                                      className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs"
                                    >
                                      Ôn cuối kỳ
                                    </Link>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() => setIsCnpmExpanded(!isCnpmExpanded)}
                                    className="px-2.5 py-1 rounded-lg border border-slate-300 dark:border-white/20 bg-white dark:bg-white/10 text-slate-700 dark:text-white/80 font-semibold text-xs flex items-center gap-1 transition-colors"
                                  >
                                    <span>{isCnpmExpanded ? 'Thu gọn' : 'Xem 9 đề'}</span>
                                    {isCnpmExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}

                          {/* Sub-rows for CNPM when expanded */}
                          {(isCnpmExpanded || searchTerm.trim().length > 0) && cnpmQuizzes.map(quiz => {
                            const qId = quiz._id || quiz.id
                            const creatorName = quiz.createdBy?.name || quiz.creatorName || 'Giảng viên'
                            const isOwner = user && (String(quiz.createdBy?.id || quiz.createdBy) === String(user.id))
                            const canEdit = isAdmin || isOwner
                            const isMaster = quiz.title.includes('Toàn Diện') || quiz.title.includes('Cuối Kỳ') || quiz.title.includes('Giữa Kỳ')

                            return (
                              <tr
                                key={qId}
                                tabIndex={0}
                                role="button"
                                aria-label={`Xem chi tiết đề thi: ${quiz.title}`}
                                onClick={() => setInspectQuiz(quiz)}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault()
                                    setInspectQuiz(quiz)
                                  }
                                }}
                                className={`cursor-pointer transition-colors focus:outline-none ${
                                  isMaster ? 'bg-emerald-50/20 dark:bg-emerald-950/10' : 'hover:bg-slate-50/80 dark:hover:bg-white/[0.04]'
                                }`}
                              >
                                <td className="py-3 px-4 pl-8">
                                  <div className="flex items-center gap-2">
                                    <span className="text-emerald-500 font-bold">↳</span>
                                    <div>
                                      <p className="font-semibold text-slate-900 dark:text-white text-xs">{quiz.title}</p>
                                      <p className="text-slate-500 dark:text-white/40 text-[10px] truncate max-w-xs">{quiz.description}</p>
                                    </div>
                                  </div>
                                </td>
                                <td className="py-3 px-4">
                                  <DifficultyBadge level={quiz.difficulty} />
                                </td>
                                <td className="py-3 px-4 text-slate-700 dark:text-white/70 font-mono font-medium">
                                  {quiz.questions?.length || quiz.questionCount || 0}
                                </td>
                                <td className="py-3 px-4 text-slate-700 dark:text-white/70 font-mono font-medium">
                                  {quiz.totalAttempts || 0}
                                </td>
                                <td className="py-3 px-4 text-slate-700 dark:text-white/60 font-medium">
                                  {creatorName}
                                </td>
                                <td className="py-3 px-4 text-right" onClick={e => e.stopPropagation()}>
                                  <div className="flex items-center justify-end gap-1.5">
                                    {canEdit && (
                                      <Link
                                        to={`/quiz/edit/${qId}`}
                                        className="p-1 rounded text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10"
                                        title="Chỉnh sửa"
                                      >
                                        <Edit2 size={12} />
                                      </Link>
                                    )}
                                    {canEdit && (
                                      <button
                                        onClick={() => setSubmissionsQuiz(quiz)}
                                        className="p-1 rounded text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-500/10"
                                        title="Bảng điểm"
                                      >
                                        <Award size={12} />
                                      </button>
                                    )}
                                    {canEdit && (
                                      <button
                                        onClick={() => deleteQuiz(qId, quiz.title)}
                                        disabled={deletingId === qId}
                                        className="p-1 rounded text-slate-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10"
                                        title="Xóa"
                                      >
                                        {deletingId === qId ? <Loader2 size={12} className="animate-spin" /> : <Trash2 size={12} />}
                                      </button>
                                    )}
                                    {quiz.quizType === 'practice' ? (
                                      <Link
                                        to={`/quiz/play/${qId}?mode=practice`}
                                        className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 font-bold text-[11px]"
                                        title="Góc Ôn tập: xem đáp án và giải thích"
                                      >
                                        Ôn tập
                                      </Link>
                                    ) : (
                                      <Link
                                        to={`/quiz/play/${qId}`}
                                        className="btn-primary text-[11px] py-1 px-3 ml-1 font-bold shadow-xs"
                                        title="Phòng thi trực tuyến"
                                      >
                                        Vào Thi
                                      </Link>
                                    )}
                                  </div>
                                </td>
                              </tr>
                            )
                          })}

                          {/* Rows for other quizzes */}
                          {otherQuizzes.map(quiz => {
                            const qId = quiz._id || quiz.id
                            const creatorName = quiz.createdBy?.name || quiz.creatorName || 'Giảng viên'
                            const isOwner = user && (String(quiz.createdBy?.id || quiz.createdBy) === String(user.id))
                            const canEdit = isAdmin || isOwner

                            return (
                              <tr
                                key={qId}
                                tabIndex={0}
                                role="button"
                                aria-label={`Xem chi tiết đề thi: ${quiz.title}`}
                                onClick={() => setInspectQuiz(quiz)}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault()
                                    setInspectQuiz(quiz)
                                  }
                                }}
                                className="hover:bg-slate-50/80 dark:hover:bg-white/[0.04] cursor-pointer transition-colors focus:outline-none focus-visible:bg-brand-50/70 dark:focus-visible:bg-brand-500/20"
                              >
                                <td className="py-3.5 px-4">
                                  <div className="flex items-center gap-1.5 flex-wrap">
                                    <p className="font-semibold text-slate-900 dark:text-white text-xs">{quiz.title}</p>
                                    {quiz.isAdaptive && (
                                      <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30">
                                        CAT
                                      </span>
                                    )}
                                  </div>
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
                                    {quiz.quizType === 'practice' ? (
                                      <Link
                                        to={`/quiz/play/${qId}?mode=practice`}
                                        className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 font-bold text-xs flex items-center gap-1 transition-colors"
                                        title="Góc Ôn tập: Hiện đáp án đúng/sai & lời giải thích"
                                      >
                                        Ôn tập
                                      </Link>
                                    ) : (
                                      <Link
                                        to={`/quiz/play/${qId}`}
                                        className="btn-primary text-xs py-1 px-3 ml-1 font-bold shadow-xs"
                                        title="Phòng thi trực tuyến"
                                      >
                                        Vào Thi
                                      </Link>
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

              {/* TWO-PANEL QUICK INSPECTOR DRAWER (One-Window Drilldown & Property Sheet - Docked Mode) */}
              {inspectQuiz && !isFloatingInspector && (
                <div className="lg:col-span-4 rounded-2xl p-5 border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#111628] shadow-lg sticky top-20 animate-fade-in space-y-4">
                  <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-200 dark:border-white/10">
                    <div>
                      <span className="badge bg-brand-100 dark:bg-brand-500/20 text-brand-700 dark:text-brand-300 text-[11px] mb-1 font-semibold">Chi tiết đề thi</span>
                      <h3 className="font-display font-bold text-slate-900 dark:text-white text-base leading-snug">
                        {inspectQuiz.title}
                      </h3>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setIsFloatingInspector(true)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 dark:text-white/40 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                        title="Tách thành Khung di động nổi (Movable Panel - Kéo thả tự do)"
                      >
                        <Move size={15} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setInspectQuiz(null)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 dark:text-white/40 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                        title="Đóng bảng chi tiết"
                      >
                        <X size={16} />
                      </button>
                    </div>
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
                  <div className="pt-3 border-t border-slate-200 dark:border-white/10 flex flex-wrap gap-2">
                    {inspectQuiz.quizType === 'practice' ? (
                      <Link
                        to={`/quiz/play/${inspectQuiz._id || inspectQuiz.id}?mode=practice`}
                        className="btn-primary flex-1 text-xs py-2.5 flex items-center justify-center gap-1.5 min-w-[130px] bg-emerald-600 hover:bg-emerald-500 font-bold"
                        title="Vào Ôn Tập: Xem đáp án và lời giải chi tiết tức thì"
                      >
                        <Lightbulb size={14} /> Vào Ôn Tập Ngay
                      </Link>
                    ) : (
                      <Link
                        to={`/quiz/play/${inspectQuiz._id || inspectQuiz.id}`}
                        className="btn-primary flex-1 text-xs py-2.5 flex items-center justify-center gap-1.5 min-w-[130px] font-bold"
                        title="Vào Phòng Thi: Tính giờ & giám sát chống gian lận"
                      >
                        <Play size={13} fill="currentColor" /> Vào Phòng Thi Ngay
                      </Link>
                    )}

                    {/* Chia sẻ đề thi (Tâm lý Personal Recommendations) */}
                    <button
                      type="button"
                      onClick={() => {
                        const url = `${window.location.origin}/quiz/play/${inspectQuiz._id || inspectQuiz.id}`
                        navigator.clipboard?.writeText(url)
                        setShareSuccess(true)
                        setTimeout(() => setShareSuccess(false), 2500)
                      }}
                      className="btn-secondary text-xs py-2.5 px-3 flex items-center justify-center gap-1.5"
                      title="Sao chép liên kết chia sẻ cho bạn bè (Tâm lý Personal Recommendations)"
                    >
                      {shareSuccess ? <Check size={13} className="text-emerald-500" /> : <Share2 size={13} />}
                      <span className="hidden sm:inline">{shareSuccess ? 'Đã sao chép' : 'Chia sẻ'}</span>
                    </button>

                    {(isAdmin || (user && String(inspectQuiz.createdBy?.id || inspectQuiz.createdBy) === String(user.id))) && (
                      <>
                        {/* Nhân bản đề thi (Tâm lý Streamlined Repetition) */}
                        <button
                          type="button"
                          onClick={() => handleDuplicateQuiz(inspectQuiz)}
                          className="btn-secondary text-xs py-2.5 px-3 flex items-center justify-center gap-1.5"
                          title="Nhân bản đề thi 1-Click (Tâm lý Streamlined Repetition)"
                        >
                          <Copy size={13} />
                          <span className="hidden sm:inline">Nhân bản</span>
                        </button>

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

            {/* PHÂN NHÓM & BỐ CỤC: MOVABLE PANELS - CỬA SỔ NỔI TỰ DO (Jenifer Tidwell Chapter 4) */}
            {inspectQuiz && isFloatingInspector && (
              <div
                style={{
                  position: 'fixed',
                  left: `${inspectorPos.x}px`,
                  top: `${inspectorPos.y}px`,
                  width: '380px',
                  zIndex: 45
                }}
                className="rounded-2xl border-2 border-indigo-500/50 dark:border-indigo-500/60 bg-white/95 dark:bg-[#111628]/95 backdrop-blur-xl shadow-2xl shadow-indigo-500/25 overflow-hidden animate-scale-up select-none space-y-3"
              >
                {/* Header as Drag Handle */}
                <div
                  onMouseDown={handleInspectorDragStart}
                  className="flex items-center justify-between px-4 py-2.5 bg-indigo-500/10 dark:bg-indigo-500/20 border-b border-indigo-200/50 dark:border-indigo-500/30 cursor-grab active:cursor-grabbing text-xs text-indigo-950 dark:text-indigo-200"
                  title="Nhấn và giữ chuột để kéo di chuyển Khung chi tiết (Movable Panel)"
                >
                  <div className="flex items-center gap-1.5 font-bold">
                    <GripVertical size={16} className="text-indigo-500" />
                    <span>Chi tiết đề thi (Movable)</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setIsFloatingInspector(false)}
                      className="px-2 py-0.5 rounded-lg bg-indigo-100 hover:bg-indigo-200 dark:bg-white/10 dark:hover:bg-white/20 text-indigo-700 dark:text-white font-medium text-[11px] transition-colors"
                      title="Ghim lại vào trang (Docking Panel)"
                    >
                      Ghim lại
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setInspectQuiz(null)
                        setIsFloatingInspector(false)
                      }}
                      className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-white/10 transition-colors"
                      title="Đóng bảng chi tiết"
                    >
                      <X size={14} />
                    </button>
                  </div>
                </div>

                {/* Body Content of Inspector */}
                <div className="p-4 space-y-3 max-h-[70vh] overflow-y-auto">
                  <div>
                    <span className="badge bg-brand-100 dark:bg-brand-500/20 text-brand-700 dark:text-brand-300 text-[10px] mb-1 font-semibold">
                      {inspectQuiz.category || 'Công nghệ phần mềm'}
                    </span>
                    <h3 className="font-display font-bold text-slate-900 dark:text-white text-base leading-snug">
                      {inspectQuiz.title}
                    </h3>
                  </div>

                  {inspectQuiz.description && (
                    <p className="text-slate-600 dark:text-white/60 text-xs leading-relaxed">{inspectQuiz.description}</p>
                  )}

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
                      <p className="text-slate-600 dark:text-white/60 text-[10px] uppercase tracking-wider font-semibold">Điểm TB</p>
                      <p className="text-emerald-600 dark:text-emerald-400 font-semibold font-mono mt-0.5">{inspectQuiz.averageScore || 0}%</p>
                    </div>
                  </div>

                  <div className="text-xs text-slate-600 dark:text-white/60 font-medium">
                    <span>Người tạo: </span>
                    <span className="text-slate-900 dark:text-white font-semibold">
                      {inspectQuiz.createdBy?.name || inspectQuiz.creatorName || 'Giảng viên'}
                    </span>
                  </div>

                  <div className="pt-2 flex flex-wrap gap-2">
                    {inspectQuiz.quizType === 'practice' ? (
                      <Link
                        to={`/quiz/play/${inspectQuiz._id || inspectQuiz.id}?mode=practice`}
                        className="btn-primary flex-1 text-xs py-2 flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 font-bold"
                        title="Vào Ôn Tập: Hiện đáp án đúng/sai & lời giải thích"
                      >
                        <Lightbulb size={13} /> Vào Ôn Tập Ngay
                      </Link>
                    ) : (
                      <Link
                        to={`/quiz/play/${inspectQuiz._id || inspectQuiz.id}`}
                        className="btn-primary flex-1 text-xs py-2 flex items-center justify-center gap-1.5 font-bold"
                        title="Vào Phòng Thi: Tính giờ & giám sát chống gian lận"
                      >
                        <Play size={13} fill="currentColor" /> Vào Phòng Thi Ngay
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        const url = `${window.location.origin}/quiz/play/${inspectQuiz._id || inspectQuiz.id}`
                        navigator.clipboard?.writeText(url)
                        setShareSuccess(true)
                        setTimeout(() => setShareSuccess(false), 2500)
                      }}
                      className="btn-secondary text-xs py-2 px-3 flex items-center justify-center gap-1.5"
                    >
                      {shareSuccess ? <Check size={13} className="text-emerald-500" /> : <Share2 size={13} />}
                      <span>Chia sẻ</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </>
      )}

      {/* KIẾN TRÚC THÔNG TIN: INTRIGUING BRANCH READER MODAL (Jenifer Tidwell Chapter 2) */}
      {selectedBranch && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div
            className="modal-card max-w-2xl w-full border border-indigo-500/40 bg-white dark:bg-[#0f111a] shadow-2xl p-6 relative animate-scale-up"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-200 dark:border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0">
                  <Compass size={24} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="badge bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20 text-[10px] font-bold uppercase tracking-wider">
                      {selectedBranch.badge}
                    </span>
                    <span className="text-[11px] text-slate-400 dark:text-white/40">{selectedBranch.time}</span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white mt-0.5">
                    {selectedBranch.title}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBranch(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                title="Đóng nhánh tri thức"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-4 space-y-4 max-h-[60vh] overflow-y-auto pr-1 text-slate-700 dark:text-white/80 text-xs sm:text-sm leading-relaxed">
              <div className="p-3.5 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/25 border border-indigo-200/80 dark:border-indigo-500/25">
                <p className="font-semibold text-indigo-950 dark:text-indigo-200 mb-1">Tóm lược nhánh rẽ:</p>
                <p className="text-slate-700 dark:text-white/70">{selectedBranch.summary}</p>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 dark:text-white mb-1.5 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                  Bản chất lý thuyết & Cơ sở toán học / kỹ thuật
                </h4>
                <p className="text-slate-600 dark:text-white/70 leading-relaxed">{selectedBranch.concept}</p>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 dark:text-white mb-1.5 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                  Ứng dụng thực tiễn trong ngành công nghiệp
                </h4>
                <p className="text-slate-600 dark:text-white/70 leading-relaxed">{selectedBranch.application}</p>
              </div>

              <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/70 dark:border-amber-500/20 text-amber-900 dark:text-amber-200 text-xs">
                <strong>Gợi ý:</strong> {selectedBranch.tip}
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 mt-4 border-t border-slate-200 dark:border-white/10">
              <span className="text-[11px] text-slate-500 dark:text-white/40">
                Nhấn <kbd className="kbd text-[10px]">Esc</kbd> để đóng
              </span>
              <button
                type="button"
                onClick={() => setSelectedBranch(null)}
                className="btn-primary px-5 py-2 text-xs"
              >
                Đã hiểu & Quay lại Dashboard
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Bảng Điểm Thí Sinh (FR-12 Single Quiz Drilldown) */}
      {submissionsQuiz && (
        <QuizSubmissionsModal
          quiz={submissionsQuiz}
          onClose={() => setSubmissionsQuiz(null)}
        />
      )}
    </div>
  )
}

