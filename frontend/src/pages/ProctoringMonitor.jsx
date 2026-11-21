import { useState, useEffect, useMemo, useCallback } from 'react'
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
  ArrowRight,
  Loader2,
  AlertCircle,
  Eye,
  Radio,
  FileSpreadsheet,
  Award,
  BookOpen,
  Filter,
  Flame,
  X
} from 'lucide-react'

export default function ProctoringMonitor() {
  const { user } = useAuth()
  const [searchParams, setSearchParams] = useSearchParams()

  const [submissions, setSubmissions] = useState([])
  const [quizzes, setQuizzes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Real-time live alerts
  const [liveAlerts, setLiveAlerts] = useState([])

  // Search & Filter
  const [searchTerm, setSearchTerm] = useState(() => searchParams.get('q') || '')
  const [selectedQuizId, setSelectedQuizId] = useState(() => searchParams.get('quizId') || '')
  const [selectedViolationFilter, setSelectedViolationFilter] = useState(() => searchParams.get('filter') || 'all') // 'all' | 'violations_only' | 'clean_only'
  const [sortBy, setSortBy] = useState('newest') // 'newest' | 'violations_desc' | 'score_desc' | 'score_asc'

  // Modal xem bài nộp chi tiết của đề
  const [selectedQuizForModal, setSelectedQuizForModal] = useState(null)

  // Đồng bộ searchParams
  useEffect(() => {
    const params = new URLSearchParams()
    if (searchTerm) params.set('q', searchTerm)
    if (selectedQuizId) params.set('quizId', selectedQuizId)
    if (selectedViolationFilter !== 'all') params.set('filter', selectedViolationFilter)
    setSearchParams(params, { replace: true })
  }, [searchTerm, selectedQuizId, selectedViolationFilter, setSearchParams])

  // Lấy dữ liệu bài nộp và danh sách đề thi
  const fetchData = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const [submissionsRes, quizzesRes] = await Promise.all([
        api.get('/results/teacher/submissions').catch(() => ({ data: { submissions: [] } })),
        api.get('/quizzes').catch(() => ({ data: { quizzes: [] } }))
      ])
      setSubmissions(submissionsRes.data.submissions || [])
      setQuizzes(quizzesRes.data.quizzes || [])
    } catch (err) {
      setError(err.message || 'Không thể tải dữ liệu giám sát phòng thi.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  // Kết nối Socket.io theo dõi trực tiếp phòng thi
  useEffect(() => {
    const socket = getSocket()
    if (!socket) return

    socket.emit('join_proctoring_dashboard')

    const handleViolationAlert = (alertData) => {
      setLiveAlerts(prev => [alertData, ...prev.slice(0, 7)])

      // Cập nhật trạng thái vi phạm trực tiếp trong danh sách bài nộp nếu có
      setSubmissions(prev => {
        const index = prev.findIndex(s => s.id === alertData.submissionId || s._id === alertData.submissionId)
        if (index >= 0) {
          const updated = [...prev]
          updated[index] = {
            ...updated[index],
            tabSwitchCount: alertData.tabSwitchCount || (Number(updated[index].tabSwitchCount) || 0) + 1,
            isDisqualified: alertData.isDisqualified ?? updated[index].isDisqualified
          }
          return updated
        }
        return prev
      })
    }

    const handleLiveSubmission = (subData) => {
      setSubmissions(prev => [subData, ...prev])
    }

    socket.on('student_violation_alert', handleViolationAlert)
    socket.on('live_submission_created', handleLiveSubmission)

    return () => {
      socket.off('student_violation_alert', handleViolationAlert)
      socket.off('live_submission_created', handleLiveSubmission)
    }
  }, [])

  // Thống kê nhanh
  const stats = useMemo(() => {
    const total = submissions.length
    const violations = submissions.filter(s => (Number(s.tabSwitchCount) || 0) > 0).length
    const complianceRate = total > 0 ? Math.round(((total - violations) / total) * 100) : 100
    const avgScore = total > 0
      ? Math.round(submissions.reduce((acc, cur) => acc + (Number(cur.percentage) || 0), 0) / total)
      : 0
    return { total, violations, complianceRate, avgScore }
  }, [submissions])

  // Lọc bài nộp
  const filteredSubmissions = useMemo(() => {
    let result = submissions.filter(sub => {
      // 1. Tìm kiếm
      if (searchTerm) {
        const query = searchTerm.toLowerCase()
        const matchName = sub.student?.name?.toLowerCase().includes(query)
        const matchEmail = sub.student?.email?.toLowerCase().includes(query)
        const matchQuiz = sub.quiz?.title?.toLowerCase().includes(query)
        if (!matchName && !matchEmail && !matchQuiz) return false
      }

      // 2. Lọc theo đề
      if (selectedQuizId) {
        const qId = sub.quiz?._id || sub.quiz?.id || sub.quiz_id
        if (qId !== selectedQuizId) return false
      }

      // 3. Lọc theo vi phạm
      const count = Number(sub.tabSwitchCount) || 0
      if (selectedViolationFilter === 'violations_only') {
        if (count === 0 && !sub.isDisqualified) return false
      } else if (selectedViolationFilter === 'clean_only') {
        if (count > 0 || sub.isDisqualified) return false
      }

      return true
    })

    // Sắp xếp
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
      // 'newest'
      const timeA = new Date(a.completedAt || a.created_at || a.updated_at || 0).getTime()
      const timeB = new Date(b.completedAt || b.created_at || b.updated_at || 0).getTime()
      return timeB - timeA
    })

    return result
  }, [submissions, searchTerm, selectedQuizId, selectedViolationFilter, sortBy])

  // Xuất file CSV báo cáo giám sát
  const handleExportCSV = () => {
    if (filteredSubmissions.length === 0) {
      alert('Không có dữ liệu bài nộp để xuất file.')
      return
    }

    const headers = ['STT', 'Mã Bài Làm', 'Họ Và Tên Thí Sinh', 'Email Thí Sinh', 'Tên Đề Thi', 'Điểm Đạt', 'Tổng Điểm', 'Tỷ Lệ (%)', 'Số Lần Rời Tab', 'Tình Trạng Giám Sát', 'Thời Gian Nộp']
    const rows = filteredSubmissions.map((sub, idx) => {
      const id = sub.id || sub._id
      const violations = Number(sub.tabSwitchCount) || 0
      const statusText = sub.isDisqualified ? 'Bị đình chỉ' : violations > 0 ? `Vi phạm (${violations} lần)` : 'Hợp lệ'
      const dateText = sub.completedAt ? new Date(sub.completedAt).toLocaleString('vi-VN') : 'Chưa rõ'

      return [
        idx + 1,
        `"${id}"`,
        `"${sub.student?.name || 'Thí sinh'}"`,
        `"${sub.student?.email || ''}"`,
        `"${sub.quiz?.title || 'Đề thi'}"`,
        sub.score ?? 0,
        sub.totalQuestions ?? 0,
        sub.percentage ?? 0,
        violations,
        `"${statusText}"`,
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
              WebSockets (Socket.io) Active
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
            <ShieldAlert className="text-amber-600 dark:text-amber-400" size={28} />
            <span>Trung Tâm Giám Sát Phòng Thi & Chống Gian Lận</span>
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Phát hiện tức thì các hành vi chuyển tab, mất focus, mở ứng dụng khác và quản lý toàn bộ bài nộp của thí sinh.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={fetchData}
            disabled={loading}
            className="btn-secondary text-xs py-2 px-3 flex items-center gap-1.5 rounded-xl"
            title="Làm mới dữ liệu bài nộp"
          >
            <RotateCcw size={14} className={loading ? 'animate-spin' : ''} />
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

      {/* 3. Live Real-time Violation Toast Drawer */}
      {liveAlerts.length > 0 && (
        <div className="mb-6 rounded-2xl border border-red-200 bg-red-50/90 dark:border-red-500/30 dark:bg-red-500/10 p-4 shadow-sm animate-fade-in">
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-2 text-xs font-bold text-red-700 dark:text-red-400 uppercase tracking-wider">
              <span className="h-2 w-2 rounded-full bg-red-600 animate-ping" />
              <span>Cảnh báo vi phạm trực tiếp (Live Stream):</span>
            </div>
            <button
              onClick={() => setLiveAlerts([])}
              className="text-xs text-red-600 hover:underline dark:text-red-400"
            >
              Đóng cảnh báo
            </button>
          </div>
          <div className="flex items-center gap-2 overflow-x-auto py-1">
            {liveAlerts.map((alert, idx) => (
              <div
                key={idx}
                className="shrink-0 flex items-center gap-2 bg-white dark:bg-slate-800 rounded-xl px-3 py-1.5 border border-red-200 dark:border-red-500/30 text-xs shadow-xs"
              >
                <AlertTriangle size={13} className="text-red-600 shrink-0" />
                <span className="font-bold text-slate-900 dark:text-white">{alert.studentName || 'Thí sinh'}</span>
                <span className="text-red-600 font-semibold">Rời tab lần {alert.tabSwitchCount || 1}</span>
                <span className="text-slate-400 text-[10px]">({alert.quizTitle || 'Phòng thi'})</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. Thống kê nhanh (Metric Chips) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="card p-4 rounded-2xl bg-white dark:bg-[var(--card-bg)] border border-slate-200 dark:border-white/10 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Tổng bài nộp</span>
            <Users size={16} className="text-brand-500" />
          </div>
          <div className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">{stats.total}</div>
          <div className="mt-1 text-[11px] text-slate-500">Trên toàn bộ đề thi</div>
        </div>

        <div className="card p-4 rounded-2xl bg-white dark:bg-[var(--card-bg)] border border-slate-200 dark:border-white/10 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Phát hiện rời tab</span>
            <AlertTriangle size={16} className="text-amber-500" />
          </div>
          <div className="mt-2 text-2xl font-bold text-amber-600 dark:text-amber-400">{stats.violations}</div>
          <div className="mt-1 text-[11px] text-slate-500">Bài làm có ghi nhận vi phạm</div>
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
          <div className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">{stats.avgScore}%</div>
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
            className="input text-xs py-2 max-w-52 cursor-pointer font-medium"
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
            className="input text-xs py-2 max-w-48 cursor-pointer font-medium"
            value={selectedViolationFilter}
            onChange={e => setSelectedViolationFilter(e.target.value)}
          >
            <option value="all">Tất cả bài nộp ({submissions.length})</option>
            <option value="violations_only">Có vi phạm rời tab ({stats.violations})</option>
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
            onClick={fetchData}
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
            Không tìm thấy bài nộp nào phù hợp với điều kiện tìm kiếm. Hãy kiểm tra lại bộ lọc hoặc mời sinh viên làm bài.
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
                <th className="py-3.5 px-3">Thời gian nộp</th>
                <th className="py-3.5 px-4 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5 font-medium text-slate-700 dark:text-slate-300">
              {filteredSubmissions.map(sub => {
                const subId = sub.id || sub._id
                const pct = Math.min(100, Math.max(0, Number(sub.percentage) || 0))
                const violations = Number(sub.tabSwitchCount) || 0
                const isDisqualified = sub.isDisqualified
                const studentName = sub.student?.name || 'Thí sinh'
                const studentEmail = sub.student?.email || ''
                const quizTitle = sub.quiz?.title || 'Đề thi'
                const completedDate = sub.completedAt ? new Date(sub.completedAt).toLocaleString('vi-VN') : 'Đang xử lý'

                return (
                  <tr key={subId} className="hover:bg-slate-50/80 dark:hover:bg-white/[0.02] transition-colors">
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
                        {sub.quiz?.category || 'Môn học'}
                      </div>
                    </td>

                    {/* Điểm số */}
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-16 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
                          <div
                            className={`h-full rounded-full ${pct >= 80 ? 'bg-emerald-500' : pct >= 50 ? 'bg-sky-500' : 'bg-rose-500'}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="font-bold text-slate-900 dark:text-white text-xs">{pct}%</span>
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5">
                        {sub.score ?? 0}/{sub.totalQuestions ?? 0} câu
                      </div>
                    </td>

                    {/* Giám sát */}
                    <td className="py-3 px-3">
                      {isDisqualified ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-100 text-rose-800 dark:bg-rose-950/40 dark:text-rose-300 border border-rose-200 dark:border-rose-500/30">
                          <AlertCircle size={12} /> Bị đình chỉ
                        </span>
                      ) : violations > 0 ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300 border border-amber-200 dark:border-amber-500/30">
                          <AlertTriangle size={12} /> Rời tab {violations} lần
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30">
                          <CheckCircle2 size={12} /> Hoàn thành
                        </span>
                      )}
                    </td>

                    {/* Thời gian */}
                    <td className="py-3 px-3 text-slate-500 dark:text-slate-400 text-[11px]">
                      {completedDate}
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
                        {sub.quiz && (
                          <button
                            type="button"
                            onClick={() => setSelectedQuizForModal(sub.quiz)}
                            className="p-1.5 text-slate-500 hover:text-brand-600 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5"
                            title="Mở bảng điểm toàn bộ đề thi này"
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
            fetchData()
          }}
        />
      )}
    </div>
  )
}
