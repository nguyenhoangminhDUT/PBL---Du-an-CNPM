import { useState, useEffect, useMemo, useCallback, useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import api from '../api'
import Breadcrumbs from '../components/Breadcrumbs'
import QuizSubmissionsModal from '../components/QuizSubmissionsModal'
import { getSocket } from '../utils/socket'
import {
  ShieldAlert,
  BarChart2,
  Users,
  Search,
  RotateCcw,
  Download,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Loader2,
  AlertCircle,
  Eye,
  Radio,
  Award,
  Ban,
  Send,
  X
} from 'lucide-react'

const REASON_LABELS = {
  tab_hidden: 'Chuyển sang tab hoặc cửa sổ khác',
  tab_switch: 'Rời khỏi màn hình bài thi',
  toolbar_extension_access: 'Rời khung thi / Mở tiện ích trình duyệt',
  extension_iframe_click: 'Tương tác khung tiện ích mở rộng (Iframe)',
  extension_injected: 'Tiện ích mở rộng (Extension) can thiệp trang thi',
  sidebar_shortcut_blocked: 'Bấm phím tắt mở bảng điều khiển phụ',
  sidebar_opened_violation: 'Mở thanh bên (Side Panel) hoặc chia đôi màn hình',
  exit_fullscreen: 'Thoát chế độ toàn màn hình khi đang thi'
}

// Dùng thời gian còn lại do máy chủ tính để tránh lệch đồng hồ và trừ cả thời gian chờ mạng.
function getLiveSessions(sessions, requestedAt) {
  const now = Date.now()
  return sessions.filter(session => session.quiz?.quizType === 'exam')
    .map(session => ({
      ...session,
      expiresAt: Number.isFinite(session.liveForMs)
        ? requestedAt + session.liveForMs
        : Date.parse(session.lastHeartbeat) + 45000
    }))
    .filter(session => session.expiresAt > now)
}

export default function ProctoringMonitor() {
  const { user } = useAuth()
  const [searchParams, setSearchParams] = useSearchParams()

  const [submissions, setSubmissions] = useState([])
  const [liveSessions, setLiveSessions] = useState([])
  const [quizzes, setQuizzes] = useState([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState('')

  const requests = useRef({ number: 0, lastApplied: 0 })

  const [liveAlerts, setLiveAlerts] = useState([])

  // Search & Filter
  const [searchTerm, setSearchTerm] = useState(() => searchParams.get('q') || '')
  const [selectedQuizId, setSelectedQuizId] = useState(() => searchParams.get('quizId') || '')
  const [selectedViolationFilter, setSelectedViolationFilter] = useState(() => searchParams.get('filter') || 'all') // 'all' | 'violations_only' | 'disqualified_only' | 'clean_only'
  const [sortBy, setSortBy] = useState('newest') // 'newest' | 'violations_desc' | 'score_desc' | 'score_asc'

  // Modal xem bài nộp chi tiết / sửa điểm / hủy bài của đề
  const [selectedQuizForModal, setSelectedQuizForModal] = useState(null)
  const [forcingKey, setForcingKey] = useState(null)

  // Đồng bộ searchParams
  useEffect(() => {
    const params = new URLSearchParams()
    if (searchTerm) params.set('q', searchTerm)
    if (selectedQuizId) params.set('quizId', selectedQuizId)
    if (selectedViolationFilter !== 'all') params.set('filter', selectedViolationFilter)
    setSearchParams(params, { replace: true })
  }, [searchTerm, selectedQuizId, selectedViolationFilter, setSearchParams])

  // Lấy dữ liệu bài nộp, phiên đang thi và danh sách đề thi
  const fetchData = useCallback(async (silent = false) => {
    const queue = requests.current
    const request = ++queue.number
    const requestedAt = Date.now()
    if (silent) {
      setRefreshing(true)
    } else {
      setLoading(true)
      setError('')
    }
    try {
      const [submissionsRes, quizzesRes] = await Promise.all([
        api.get('/results/teacher/submissions?limit=200', { timeout: 15000 }),
        api.get(user?.role === 'teacher' ? '/quizzes/my' : '/quizzes', { timeout: 7000 }).catch(() => ({ data: { quizzes: [] } }))
      ])

      if (request < queue.lastApplied) return
      queue.lastApplied = request
      if (!Array.isArray(submissionsRes.data?.liveSessions)) {
        throw new Error('Máy chủ chưa trả về trạng thái phòng thi.')
      }
      setError('')
      const loadedResults = submissionsRes.data?.results || submissionsRes.data?.submissions || []
      const loadedLiveSessions = getLiveSessions(submissionsRes.data.liveSessions, requestedAt)
      const loadedViolations = submissionsRes.data?.recentViolations || []

      setSubmissions(loadedResults)
      setLiveSessions(loadedLiveSessions)
      setLiveAlerts(loadedViolations.slice(0, 15))

      // Với giảng viên, gộp cả đề tự tạo và đề từ bài nộp lớp học phần để dropdown lọc đủ 100%
      const rawQuizzes = quizzesRes.data?.quizzes || []
      const quizMap = new Map()
      rawQuizzes.forEach(q => {
        const qId = q._id || q.id
        if (qId) quizMap.set(String(qId), q)
      })
      loadedResults.forEach(sub => {
        const q = sub.quiz
        const qId = q?._id || q?.id
        if (qId && !quizMap.has(String(qId))) {
          quizMap.set(String(qId), q)
        }
      })
      loadedLiveSessions.forEach(sess => {
        const q = sess.quiz
        const qId = q?._id || q?.id
        if (qId && !quizMap.has(String(qId))) {
          quizMap.set(String(qId), q)
        }
      })
      setQuizzes(Array.from(quizMap.values()))
    } catch (err) {
      if (request < queue.lastApplied) return
      queue.lastApplied = request
      setLiveSessions([])
      setError(err.message || 'Không thể tải dữ liệu giám sát phòng thi.')
    } finally {
      if (request >= queue.lastApplied) {
        setLoading(false)
        setRefreshing(false)
      }
    }
  }, [user?.role])

  useEffect(() => {
    const queue = requests.current
    fetchData(false)
    // Đồng bộ định kỳ 8 giây để luôn bắt kịp dữ liệu ngay cả khi mở trang sau hoặc mạng chặn WebSocket
    const pollTimer = setInterval(() => {
      fetchData(true)
    }, 8000)
    return () => {
      clearInterval(pollTimer)
      queue.lastApplied = queue.number + 1
    }
  }, [fetchData])

  // Hết hạn ngay cả khi lần tải kế tiếp bị chậm hoặc mất kết nối.
  useEffect(() => {
    if (!liveSessions.length) return
    const nextExpiry = Math.min(...liveSessions.map(session => session.expiresAt))
    const expire = () => {
      const now = Date.now()
      setLiveSessions(previous => previous.filter(session => session.expiresAt > now))
    }
    const timer = setTimeout(expire, Math.max(0, nextExpiry - Date.now()))
    document.addEventListener('visibilitychange', expire)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', expire)
    }
  }, [liveSessions])

  // Kết nối Socket.io theo dõi trực tiếp phòng thi
  useEffect(() => {
    const socket = getSocket()
    if (!socket) return

    const joinRoom = () => {
      socket.emit('join_proctoring_dashboard')
    }
    joinRoom()
    socket.on('connect', joinRoom)

    // Cảnh báo có thể đến trễ. Chỉ máy chủ xác nhận phiên còn hoạt động và quyền xem.
    // Gộp các sự kiện đến cùng lúc khi cả lớp nộp bài.
    let refreshTimer
    const refreshRoom = () => {
      if (refreshTimer) return
      refreshTimer = setTimeout(() => {
        refreshTimer = null
        fetchData(true)
      }, 300)
    }
    socket.on('student_violation_alert', refreshRoom)
    socket.on('live_submission_created', refreshRoom)

    return () => {
      clearTimeout(refreshTimer)
      socket.off('connect', joinRoom)
      socket.off('student_violation_alert', refreshRoom)
      socket.off('live_submission_created', refreshRoom)
    }
  }, [fetchData])

  // Thống kê nhanh
  const stats = useMemo(() => {
    const total = submissions.length
    const submittedViolations = submissions.filter(s => (Number(s.tabSwitchCount) || 0) > 0 || s.isDisqualified).length
    const liveViolations = liveSessions.filter(s => (Number(s.tabSwitchCount) || 0) > 0).length
    const disqualifiedCount = submissions.filter(s => s.isDisqualified).length
    const violations = submittedViolations + liveViolations
    const complianceRate = total > 0 ? Math.round(((total - submittedViolations) / total) * 100) : 100
    const avgScore = total > 0
      ? Math.round(submissions.reduce((acc, cur) => acc + (Number(cur.percentage) || 0), 0) / total)
      : 0
    return { total, violations, submittedViolations, liveViolations, disqualifiedCount, complianceRate, avgScore }
  }, [submissions, liveSessions])

  // Lọc bài nộp
  const filteredSubmissions = useMemo(() => {
    const result = submissions.filter(sub => {
      if (searchTerm) {
        const query = searchTerm.toLowerCase()
        const matchName = sub.student?.name?.toLowerCase().includes(query)
        const matchEmail = sub.student?.email?.toLowerCase().includes(query)
        const matchQuiz = sub.quiz?.title?.toLowerCase().includes(query)
        if (!matchName && !matchEmail && !matchQuiz) return false
      }

      if (selectedQuizId) {
        const qId = sub.quiz?._id || sub.quiz?.id || sub.quizId || sub.quiz_id
        if (String(qId) !== String(selectedQuizId)) return false
      }

      const count = Number(sub.tabSwitchCount) || 0
      if (selectedViolationFilter === 'violations_only') {
        if (count === 0 && !sub.isDisqualified) return false
      } else if (selectedViolationFilter === 'disqualified_only') {
        if (!sub.isDisqualified) return false
      } else if (selectedViolationFilter === 'clean_only') {
        if (count > 0 || sub.isDisqualified) return false
      }

      return true
    })

    result.sort((a, b) => {
      if (sortBy === 'violations_desc') {
        return (Number(b.tabSwitchCount) || 0) - (Number(a.tabSwitchCount) || 0)
      }
      if (sortBy === 'score_desc') {
        return (Number(b.percentage) || 0) - (Number(a.percentage) || 0)
      }
      if (sortBy === 'score_asc') {
        return (Number(a.percentage) || 0) - (Number(b.percentage) || 0)
      }
      const timeA = new Date(a.completedAt || a.createdAt || a.created_at || 0).getTime()
      const timeB = new Date(b.completedAt || b.createdAt || b.created_at || 0).getTime()
      return timeB - timeA
    })

    return result
  }, [submissions, searchTerm, selectedQuizId, selectedViolationFilter, sortBy])

  // Cưỡng chế thu bài trực tiếp đối với thí sinh đang làm bài trong phòng thi (force_submit)
  const handleForceSubmitSession = async (sess, disqualify = false) => {
    const qId = sess.quizId || sess.quiz?.id || sess.quiz?._id
    const sId = sess.studentId || sess.student?.id || sess.student?._id
    if (!qId || !sId) return
    const studentName = sess.student?.name || 'Thí sinh'

    let reason = ''
    if (disqualify) {
      const defaultReason = (Number(sess.tabSwitchCount) || 0) > 0
        ? `Giám thị cưỡng chế đình chỉ thi do phát hiện rời màn hình thi ${sess.tabSwitchCount} lần`
        : 'Giám thị cưỡng chế đình chỉ bài thi do vi phạm quy chế phòng thi trực tuyến'
      const input = window.prompt(`Nhập lý do ĐÌNH CHỈ & THU BÀI (0 điểm) đối với "${studentName}":`, defaultReason)
      if (input === null) return
      if (input.trim().length < 5) {
        alert('Vui lòng nhập lý do đình chỉ tối thiểu 5 ký tự.')
        return
      }
      reason = input.trim()
    } else {
      const ok = window.confirm(`Xác nhận CƯỠNG CHẾ THU BÀI ngay lập tức theo tiến độ làm bài hiện tại của "${studentName}"?`)
      if (!ok) return
      reason = 'Giám thị chủ động thu bài trực tiếp từ Trung tâm Giám sát phòng thi.'
    }

    const lockKey = `${qId}_${sId}`
    setForcingKey(lockKey)
    try {
      await api.post('/results/force-submit', {
        quizId: qId,
        studentId: sId,
        disqualify,
        reason
      })
      await fetchData(true)
    } catch (err) {
      alert(err.message || 'Không thể cưỡng chế thu bài phiên thi này.')
      await fetchData(true)
    } finally {
      setForcingKey(null)
    }
  }

  // Hủy bài thi trực tiếp từ bảng giám sát
  const handleQuickInvalidate = async (sub) => {
    const subId = sub.id || sub._id
    const studentName = sub.student?.name || 'Thí sinh'
    const defaultReason = (Number(sub.tabSwitchCount) || 0) > 0
      ? `Rời màn hình thi ${sub.tabSwitchCount} lần vi phạm quy chế giám sát phòng thi`
      : 'Vi phạm quy chế phòng thi trực tuyến'
    const reason = window.prompt(`Nhập lý do hủy bài thi của "${studentName}" (tối thiểu 5 ký tự):`, defaultReason)
    if (reason === null) return
    if (reason.trim().length < 5) {
      alert('Vui lòng nhập lý do hủy bài tối thiểu 5 ký tự.')
      return
    }
    try {
      await api.patch(`/results/${subId}/invalidate`, { reason: reason.trim() })
      await fetchData(true)
    } catch (err) {
      alert(err.message || 'Không thể hủy bài thi.')
    }
  }

  // Xuất file CSV báo cáo giám sát
  const handleExportCSV = () => {
    if (filteredSubmissions.length === 0) {
      alert('Không có dữ liệu bài nộp để xuất file.')
      return
    }

    const headers = ['STT', 'Mã Bài Làm', 'Họ Và Tên Thí Sinh', 'Email Thí Sinh', 'Tên Đề Thi', 'Điểm Hệ 10', 'Số Câu Đúng', 'Tổng Câu', 'Tỷ Lệ (%)', 'Số Lần Rời Tab', 'Tình Trạng Giám Sát', 'Thời Gian Làm (giây)', 'Thời Gian Nộp']
    const rows = filteredSubmissions.map((sub, idx) => {
      const id = sub.id || sub._id
      const violations = Number(sub.tabSwitchCount) || 0
      const pct = sub.isDisqualified ? 0 : (Number(sub.percentage) || 0)
      const scale10 = (pct / 10).toFixed(2)
      const statusText = sub.isDisqualified ? 'Bị đình chỉ (0 điểm)' : violations > 0 ? `Vi phạm (${violations} lần)` : 'Hợp lệ'
      const dateText = sub.completedAt ? new Date(sub.completedAt).toLocaleString('vi-VN') : 'Chưa rõ'
      const durationSec = sub.timeTakenSeconds ?? sub.timeTaken ?? 0

      return [
        idx + 1,
        `"${id}"`,
        `"${(sub.student?.name || 'Thí sinh').replace(/"/g, '""')}"`,
        `"${(sub.student?.email || '').replace(/"/g, '""')}"`,
        `"${(sub.quiz?.title || 'Đề thi').replace(/"/g, '""')}"`,
        scale10,
        sub.score ?? 0,
        sub.totalQuestions ?? 0,
        pct,
        violations,
        `"${statusText}"`,
        durationSec,
        `"${dateText}"`
      ]
    })

    const csvContent = '\uFEFF' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n')
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `Bao_Cao_Giam_Sat_DUTQuiz_${new Date().toISOString().slice(0, 10)}.csv`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6">
      {/* 1. Breadcrumbs */}
      <Breadcrumbs
        items={[
          { label: 'Trang chủ', to: '/dashboard' },
          { label: 'Giám sát gian lận', current: true }
        ]}
      />

      {/* 2. Tiêu đề & Cảnh báo trực tiếp */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="badge bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300 font-semibold flex items-center gap-1.5">
              <Radio size={12} className="animate-pulse text-amber-600" /> Giám sát phòng thi trực tuyến
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              Tự động cập nhật mỗi 8 giây
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
            <ShieldAlert className="text-amber-600 dark:text-amber-400" size={28} />
            <span>Trung Tâm Giám Sát Phòng Thi & Chống Gian Lận</span>
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Phát hiện tức thì các hành vi chuyển tab, mất focus, mở tiện ích ngoài và quản lý toàn bộ bài nộp của thí sinh.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => fetchData(false)}
            disabled={loading || refreshing}
            className="btn-secondary text-xs py-2 px-3 flex items-center gap-1.5 rounded-xl"
            title="Làm mới dữ liệu bài nộp"
          >
            <RotateCcw size={14} className={loading || refreshing ? 'animate-spin' : ''} />
            <span>Làm mới</span>
          </button>
          <button
            type="button"
            onClick={handleExportCSV}
            className="btn-primary text-xs py-2 px-3.5 flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 border-emerald-600"
            title="Xuất bảng điểm và nhật ký vi phạm ra file CSV/Excel"
          >
            <Download size={14} />
            <span>Xuất báo cáo CSV</span>
          </button>
        </div>
      </div>

      {error ? (
        <p role="alert" className="mb-6 rounded-2xl border border-amber-300 p-4 text-sm text-amber-800 dark:text-amber-300">
          Chưa thể xác nhận ai đang thi. Hệ thống sẽ tự kết nối lại.
        </p>
      ) : !loading && liveSessions.length === 0 ? (
        <div role="status" className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-slate-900">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">Hiện không có thí sinh đang thi</p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Chỉ tính bài thi chính thức có tín hiệu trong 45 giây gần nhất.
          </p>
        </div>
      ) : liveSessions.length > 0 && (
        <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50/60 dark:border-amber-500/25 dark:bg-amber-500/5 p-4 shadow-xs">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-800 dark:text-amber-300 uppercase tracking-wider">
              <Radio size={14} className="animate-pulse text-amber-600" />
              <span>Thí sinh đang trong phòng thi ({liveSessions.length} phiên đang mở)</span>
            </div>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              Chỉ tính bài thi chính thức có tín hiệu trong 45 giây gần nhất
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {liveSessions.map((sess) => {
              const vCount = Number(sess.tabSwitchCount) || 0
              const qId = sess.quizId || sess.quiz?.id || sess.quiz?._id
              const sId = sess.studentId || sess.student?.id || sess.student?._id
              const isForcing = forcingKey === `${qId}_${sId}`
              const isPracticeSess = sess.quiz?.quizType === 'practice'

              return (
                <div
                  key={sess.id || `${qId}-${sId}`}
                  className={`rounded-xl p-3.5 border bg-white dark:bg-slate-900 flex flex-col gap-2.5 ${
                    vCount > 0
                      ? 'border-red-300 dark:border-red-500/40'
                      : 'border-slate-200 dark:border-white/10'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="min-w-0">
                      <div className="font-bold text-xs text-slate-900 dark:text-white truncate">
                        {sess.student?.name || 'Thí sinh'}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {sess.quiz?.title || 'Đề thi'} · Đang ở câu {(Number(sess.currentIdx) || 0) + 1}
                      </div>
                      <time dateTime={sess.lastHeartbeat} className="text-[11px] text-slate-500 dark:text-slate-400">
                        Tín hiệu gần nhất lúc {new Date(sess.lastHeartbeat).toLocaleTimeString('vi-VN')}
                      </time>
                    </div>
                    {vCount > 0 ? (
                      <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300">
                        <AlertTriangle size={12} /> Rời tab {vCount} lần
                      </span>
                    ) : (
                      <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
                        Chưa ghi nhận rời tab
                      </span>
                    )}
                  </div>

                  {!isPracticeSess && (
                    <div className="pt-2 border-t border-slate-100 dark:border-white/10 flex items-center justify-end gap-2">
                      <button
                        type="button"
                        disabled={isForcing}
                        onClick={() => handleForceSubmitSession(sess, false)}
                        className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-brand-50 text-brand-700 hover:bg-brand-100 dark:bg-brand-500/15 dark:text-brand-300 dark:hover:bg-brand-500/25 flex items-center gap-1 transition-colors disabled:opacity-50"
                        title="Cưỡng chế thu bài ngay theo tiến độ làm bài hiện tại của thí sinh"
                      >
                        <Send size={11} />
                        <span>Thu bài ngay</span>
                      </button>
                      <button
                        type="button"
                        disabled={isForcing}
                        onClick={() => handleForceSubmitSession(sess, true)}
                        className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-rose-50 text-rose-700 hover:bg-rose-100 dark:bg-rose-500/15 dark:text-rose-300 dark:hover:bg-rose-500/25 flex items-center gap-1 transition-colors disabled:opacity-50"
                        title="Cưỡng chế thu bài và lập biên bản đình chỉ 0 điểm"
                      >
                        <Ban size={11} />
                        <span>Đình chỉ 0đ</span>
                      </button>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}

      {liveAlerts.length > 0 && (
        <details className="mb-6 rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-slate-900 p-4">
          <summary className="cursor-pointer text-sm font-semibold text-slate-700 dark:text-slate-200">
            Lịch sử cảnh báo trong 24 giờ qua ({liveAlerts.length} sự kiện gần nhất)
          </summary>
          <div className="flex items-center gap-2.5 overflow-x-auto pt-3 pb-1">
            {liveAlerts.map((alert, idx) => (
              <div
                key={`${alert.studentId || idx}-${alert.quizId || idx}-${alert.tabSwitchCount || idx}`}
                className="shrink-0 flex flex-col gap-0.5 bg-white dark:bg-slate-800 rounded-xl px-3.5 py-2 border border-red-200 dark:border-red-500/30 text-xs shadow-xs"
              >
                <div className="flex items-center gap-1.5">
                  <AlertTriangle size={13} className="text-red-600 shrink-0" />
                  <span className="font-bold text-slate-900 dark:text-white">{alert.studentName || 'Thí sinh'}</span>
                  <span className="px-1.5 py-0.5 rounded-md bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300 font-bold text-[11px]">
                    Vi phạm lần {alert.tabSwitchCount || 1}
                  </span>
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-300">
                  {REASON_LABELS[alert.reason] || 'Rời màn hình phòng thi'} · <span className="text-slate-500">{alert.quizTitle || 'Phòng thi'}</span>
                </div>
                <time dateTime={alert.timestamp} className="text-[11px] text-slate-500 dark:text-slate-400">
                  {new Date(alert.timestamp).toLocaleString('vi-VN')}
                </time>
              </div>
            ))}
          </div>
        </details>
      )}

      {/* 4. Thống kê nhanh (Metric Chips) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="card p-4 rounded-2xl bg-white dark:bg-[var(--card-bg)] border border-slate-200 dark:border-white/10 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Tổng bài nộp</span>
            <Users size={16} className="text-brand-500" />
          </div>
          <div className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">{stats.total}</div>
          <div className="mt-1 text-[11px] text-slate-500">
            {liveSessions.length > 0 ? `${liveSessions.length} phiên đang thi` : 'Trên toàn bộ đề thi'}
          </div>
        </div>

        <div className="card p-4 rounded-2xl bg-white dark:bg-[var(--card-bg)] border border-slate-200 dark:border-white/10 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Phát hiện rời tab</span>
            <AlertTriangle size={16} className="text-amber-500" />
          </div>
          <div className="mt-2 text-2xl font-bold text-amber-600 dark:text-amber-400">{stats.violations}</div>
          <div className="mt-1 text-[11px] text-slate-500">
            {stats.disqualifiedCount > 0 ? `${stats.disqualifiedCount} bài bị đình chỉ quy chế` : 'Bài làm có ghi nhận vi phạm'}
          </div>
        </div>

        <div className="card p-4 rounded-2xl bg-white dark:bg-[var(--card-bg)] border border-slate-200 dark:border-white/10 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Độ trung thực</span>
            <CheckCircle2 size={16} className="text-emerald-500" />
          </div>
          <div className="mt-2 text-2xl font-bold text-emerald-600 dark:text-emerald-400">{stats.complianceRate}%</div>
          <div className="mt-1 text-[11px] text-slate-500">Tỷ lệ bài thi hoàn thành chuẩn</div>
        </div>

        <div className="card p-4 rounded-2xl bg-white dark:bg-[var(--card-bg)] border border-slate-200 dark:border-white/10 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Điểm trung bình</span>
            <Award size={16} className="text-purple-500" />
          </div>
          <div className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
            {(stats.avgScore / 10).toFixed(2)} <span className="text-sm font-medium text-slate-400">/ 10 ({stats.avgScore}%)</span>
          </div>
          <div className="mt-1 text-[11px] text-slate-500">Toàn bộ kỳ kiểm tra</div>
        </div>
      </div>

      {/* 5. Bộ lọc Ribbon Controls */}
      <div className="mb-6 p-4 rounded-2xl bg-white dark:bg-[var(--card-bg)] border border-slate-200 dark:border-white/10 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-1 flex-wrap">
          {/* Ô tìm kiếm */}
          <div className="relative min-w-56 flex-1 max-w-sm">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-white/40" />
            <input
              type="text"
              className="input text-xs py-2 pl-9 pr-8 w-full"
              placeholder="Tìm thí sinh, email, đề thi…"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
              >
                <X size={13} />
              </button>
            )}
          </div>

          {/* Lọc theo đề thi */}
          <select
            className="input text-xs py-2 max-w-56 cursor-pointer font-medium"
            value={selectedQuizId}
            onChange={e => setSelectedQuizId(e.target.value)}
          >
            <option value="">Tất cả đề thi ({quizzes.length})</option>
            {quizzes.map(q => {
              const qId = q._id || q.id
              return (
                <option key={qId} value={qId}>
                  {q.title}
                </option>
              )
            })}
          </select>

          {/* Lọc theo vi phạm */}
          <select
            className="input text-xs py-2 max-w-52 cursor-pointer font-medium"
            value={selectedViolationFilter}
            onChange={e => setSelectedViolationFilter(e.target.value)}
          >
            <option value="all">Tất cả bài nộp ({submissions.length})</option>
            <option value="violations_only">Có vi phạm rời tab ({stats.submittedViolations})</option>
            <option value="disqualified_only">Đã bị đình chỉ ({stats.disqualifiedCount})</option>
            <option value="clean_only">Hoàn thành trung thực</option>
          </select>

          {/* Sắp xếp */}
          <select
            className="input text-xs py-2 max-w-44 cursor-pointer"
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
          >
            <option value="newest">Thời gian nộp: Mới nhất</option>
            <option value="violations_desc">Số lần vi phạm: Nhiều nhất</option>
            <option value="score_desc">Điểm số: Cao đến thấp</option>
            <option value="score_asc">Điểm số: Thấp đến cao</option>
          </select>
        </div>

        <div className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
          Hiển thị: {filteredSubmissions.length} kết quả
        </div>
      </div>

      {/* 6. Bảng danh sách bài nộp & giám sát */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <Loader2 size={36} className="animate-spin text-amber-600 mb-3" />
          <p className="text-sm text-slate-500 dark:text-slate-400">Đang đồng bộ dữ liệu giám sát phòng thi…</p>
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300">
          <AlertCircle size={32} className="mx-auto mb-2 text-red-500" />
          <p className="font-semibold text-base">{error}</p>
          <button
            onClick={() => fetchData(false)}
            className="mt-4 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-semibold"
          >
            Thử tải lại
          </button>
        </div>
      ) : filteredSubmissions.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-xs dark:border-white/10 dark:bg-[var(--card-bg)]">
          <Users size={44} className="mx-auto mb-3 text-slate-300 dark:text-white/20" />
          <h3 className="text-lg font-bold text-slate-800 dark:text-white">Chưa có bài thi nào khớp bộ lọc</h3>
          <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            Không tìm thấy bài nộp nào phù hợp với điều kiện tìm kiếm. Hãy kiểm tra lại bộ lọc hoặc theo dõi các phiên đang thi ở phía trên.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-white/10 dark:bg-[var(--card-bg)]">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:bg-white/[0.02] dark:text-slate-400 border-b border-slate-200 dark:border-white/10">
              <tr>
                <th className="py-3.5 px-4">Thí sinh</th>
                <th className="py-3.5 px-3">Đề thi</th>
                <th className="py-3.5 px-3">Điểm số</th>
                <th className="py-3.5 px-3">Tình trạng giám sát</th>
                <th className="py-3.5 px-3">Thời gian</th>
                <th className="py-3.5 px-4 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5 font-medium text-slate-700 dark:text-slate-300">
              {filteredSubmissions.map(sub => {
                const subId = sub.id || sub._id
                const isDisqualified = Boolean(sub.isDisqualified)
                const pct = isDisqualified ? 0 : Math.min(100, Math.max(0, Number(sub.percentage) || 0))
                const violations = Number(sub.tabSwitchCount) || 0
                const studentName = sub.student?.name || 'Thí sinh'
                const studentEmail = sub.student?.email || ''
                const quizTitle = sub.quiz?.title || 'Đề thi'
                const completedDate = sub.completedAt ? new Date(sub.completedAt).toLocaleString('vi-VN') : 'Đang xử lý'
                const durationSec = Number(sub.timeTakenSeconds ?? sub.timeTaken ?? 0)
                const durationText = durationSec > 0 ? `${Math.floor(durationSec / 60)}p ${durationSec % 60}s` : '0p 0s'

                return (
                  <tr key={subId} className={`hover:bg-slate-50/80 dark:hover:bg-white/[0.02] transition-colors ${isDisqualified ? 'bg-rose-50/40 dark:bg-rose-950/10' : ''}`}>
                    {/* Thí sinh */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2.5">
                        <span className="grid h-8 w-8 place-items-center rounded-full bg-slate-100 dark:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 shrink-0">
                          {studentName.charAt(0).toUpperCase()}
                        </span>
                        <div className="min-w-0">
                          <div className="font-bold text-slate-900 dark:text-white line-clamp-1">
                            {studentName}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                            {studentEmail}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Đề thi */}
                    <td className="py-3 px-3">
                      <div className="font-semibold text-slate-900 dark:text-white line-clamp-1 max-w-xs">
                        {quizTitle}
                      </div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400">
                        {sub.quiz?.category || 'Môn học'} · {sub.quiz?.quizType === 'practice' ? 'Ôn tập' : 'Phòng thi chính thức'}
                      </div>
                    </td>

                    {/* Điểm số */}
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-16 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
                          <div
                            className={`h-full rounded-full ${isDisqualified ? 'bg-rose-500' : pct >= 80 ? 'bg-emerald-500' : pct >= 50 ? 'bg-sky-500' : 'bg-rose-500'}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className={`font-bold text-xs ${isDisqualified ? 'text-rose-600 dark:text-rose-400' : 'text-slate-900 dark:text-white'}`}>
                          {(pct / 10).toFixed(2)}đ ({pct}%)
                        </span>
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5">
                        {isDisqualified ? (
                          <span className="text-rose-600 dark:text-rose-400 font-semibold">
                            0/{sub.totalQuestions ?? 0} câu (Gốc: {sub.originalScore ?? sub.score ?? 0})
                          </span>
                        ) : (
                          <span>
                            {sub.score ?? 0}/{sub.totalQuestions ?? 0} câu
                            {sub.originalScore !== null && sub.originalScore !== undefined ? ` (Gốc: ${sub.originalScore})` : ''}
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Giám sát */}
                    <td className="py-3 px-3">
                      {isDisqualified ? (
                        <div className="space-y-0.5">
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-100 text-rose-800 dark:bg-rose-950/40 dark:text-rose-300 border border-rose-200 dark:border-rose-500/30">
                            <AlertCircle size={12} /> Bị đình chỉ ({violations} lần rời tab)
                          </span>
                        </div>
                      ) : violations > 0 ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300 border border-amber-200 dark:border-amber-500/30">
                          <AlertTriangle size={12} /> Rời tab {violations} lần
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30">
                          <CheckCircle2 size={12} /> Nghiêm túc (0)
                        </span>
                      )}
                    </td>

                    {/* Thời gian */}
                    <td className="py-3 px-3 text-slate-500 dark:text-slate-400 text-[11px]">
                      <div>{completedDate}</div>
                      <div className="text-[10px] flex items-center gap-1 mt-0.5">
                        <Clock size={10} /> {durationText}
                      </div>
                    </td>

                    {/* Thao tác */}
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <Link
                          to={`/quiz/results/${subId}`}
                          className="btn-secondary text-[11px] py-1 px-2.5 rounded-lg flex items-center gap-1"
                          title="Xem chi tiết bài làm của thí sinh"
                        >
                          <Eye size={12} />
                          <span>Chi tiết</span>
                        </Link>
                        {!isDisqualified && (
                          <button
                            type="button"
                            onClick={() => handleQuickInvalidate(sub)}
                            className="p-1.5 text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10 rounded-lg transition-colors"
                            title="Hủy bài thi do gian lận (chuyển về 0 điểm & ghi Audit Log)"
                          >
                            <Ban size={13} />
                          </button>
                        )}
                        {sub.quiz && (
                          <button
                            type="button"
                            onClick={() => setSelectedQuizForModal(sub.quiz)}
                            className="p-1.5 text-slate-500 hover:text-brand-600 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5"
                            title="Mở bảng điểm & phúc khảo điểm số đề thi này"
                          >
                            <BarChart2 size={13} />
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
      )}

      {/* 7. Modal Bảng điểm & Quản lý điểm số đề thi */}
      {selectedQuizForModal && (
        <QuizSubmissionsModal
          quiz={selectedQuizForModal}
          onClose={() => {
            setSelectedQuizForModal(null)
            fetchData(true)
          }}
        />
      )}
    </div>
  )
}
