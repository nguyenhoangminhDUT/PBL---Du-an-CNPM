import { useState, useEffect, useMemo, useCallback } from 'react'
import { Link } from 'react-router-dom'
import api from '../api'
import {
  X,
  Loader2,
  Users,
  Award,
  Clock,
  TrendingUp,
  Download,
  Search,
  ExternalLink,
  AlertCircle,
  Edit3,
  Ban,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react'

export default function QuizSubmissionsModal({ quiz, onClose }) {
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [actionSuccess, setActionSuccess] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('newest') // newest, score_desc, score_asc, name

  // Modals for Score Edit & Invalidate
  const [editScoreTarget, setEditScoreTarget] = useState(null)
  const [newScoreInput, setNewScoreInput] = useState('')
  const [editReasonInput, setEditReasonInput] = useState('')
  const [savingScore, setSavingScore] = useState(false)

  const [invalidateTarget, setInvalidateTarget] = useState(null)
  const [invalidateReasonInput, setInvalidateReasonInput] = useState('')
  const [invalidating, setInvalidating] = useState(false)

  const quizId = quiz?._id || quiz?.id

  const fetchSubmissions = useCallback(() => {
    if (!quizId) return
    setLoading(true)
    setError('')
    api.get(`/results/quiz/${quizId}`)
      .then(res => {
        setResults(res.data.results || [])
      })
      .catch(err => {
        setError(err.message || 'Không thể tải danh sách kết quả bài làm')
      })
      .finally(() => setLoading(false))
  }, [quizId])

  useEffect(() => {
    fetchSubmissions()
  }, [fetchSubmissions])

  // Thống kê nhanh
  const stats = useMemo(() => {
    if (!results.length) {
      return { total: 0, avgPct: 0, maxPct: 0, minPct: 0, avgDuration: 0 }
    }
    const total = results.length
    const pcts = results.map(r => Number(r.percentage) || 0)
    const avgPct = Math.round(pcts.reduce((a, b) => a + b, 0) / total)
    const maxPct = Math.max(...pcts)
    const minPct = Math.min(...pcts)
    const totalSeconds = results.reduce((acc, r) => acc + (Number(r.timeTakenSeconds ?? r.timeTaken) || 0), 0)
    const avgDuration = Math.round(totalSeconds / total)

    return { total, avgPct, maxPct, minPct, avgDuration }
  }, [results])

  // Lọc và sắp xếp
  const filteredResults = useMemo(() => {
    let list = [...results]
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase()
      list = list.filter(r =>
        (r.student?.name || '').toLowerCase().includes(term) ||
        (r.student?.email || '').toLowerCase().includes(term)
      )
    }

    if (sortBy === 'newest') {
      list.sort((a, b) => new Date(b.completedAt || b.createdAt) - new Date(a.completedAt || a.createdAt))
    } else if (sortBy === 'score_desc') {
      list.sort((a, b) => (b.percentage || 0) - (a.percentage || 0))
    } else if (sortBy === 'score_asc') {
      list.sort((a, b) => (a.percentage || 0) - (b.percentage || 0))
    } else if (sortBy === 'name') {
      list.sort((a, b) => (a.student?.name || '').localeCompare(b.student?.name || ''))
    }

    return list
  }, [results, searchTerm, sortBy])

  // Sửa điểm
  const handleSaveScore = async (e) => {
    e.preventDefault()
    if (!editScoreTarget) return
    const scoreNum = Math.round(parseFloat(newScoreInput))
    if (isNaN(scoreNum) || scoreNum < 0 || scoreNum > editScoreTarget.totalQuestions) {
      setError(`Điểm số phải là số nguyên từ 0 đến ${editScoreTarget.totalQuestions}`)
      return
    }
    if (!editReasonInput || editReasonInput.trim().length < 5) {
      setError('Bắt buộc phải ghi rõ lý do sửa điểm (tối thiểu 5 ký tự)')
      return
    }

    setSavingScore(true)
    setError('')
    try {
      const resId = editScoreTarget._id || editScoreTarget.id
      await api.patch(`/results/${resId}/score`, {
        score: scoreNum,
        newScore: scoreNum,
        reason: editReasonInput.trim()
      })
      setActionSuccess('Cập nhật điểm và ghi nhận vào Audit Log thành công!')
      setEditScoreTarget(null)
      fetchSubmissions()
      setTimeout(() => setActionSuccess(''), 4000)
    } catch (err) {
      setError(err.message || 'Không thể cập nhật điểm số')
    } finally {
      setSavingScore(false)
    }
  }

  // Hủy bài thi gian lận
  const handleInvalidateQuiz = async (e) => {
    e.preventDefault()
    if (!invalidateTarget) return
    if (!invalidateReasonInput || invalidateReasonInput.trim().length < 5) {
      setError('Vui lòng nêu rõ lý do hủy bài thi (tối thiểu 5 ký tự)')
      return
    }

    setInvalidating(true)
    setError('')
    try {
      const resId = invalidateTarget._id || invalidateTarget.id
      await api.patch(`/results/${resId}/invalidate`, {
        reason: invalidateReasonInput.trim()
      })
      setActionSuccess('Đã hủy bài thi gian lận và ghi nhận vào Audit Log hệ thống!')
      setInvalidateTarget(null)
      fetchSubmissions()
      setTimeout(() => setActionSuccess(''), 4000)
    } catch (err) {
      setError(err.message || 'Không thể hủy bài thi')
    } finally {
      setInvalidating(false)
    }
  }

  // Xuất file CSV hỗ trợ tiếng Việt UTF-8
  const handleExportCSV = () => {
    if (!results.length) return

    const headers = ['STT', 'Họ và tên thí sinh', 'Email', 'Điểm hệ 10', 'Số câu đúng', 'Tổng câu', 'Tỷ lệ (%)', 'Giám sát (Lần rời tab)', 'Trạng thái', 'Thời gian làm (giây)', 'Ngày nộp bài']
    const rows = filteredResults.map((r, idx) => {
      const pct = r.isDisqualified ? 0 : (Number(r.percentage) || 0)
      return [
        idx + 1,
        `"${(r.student?.name || 'Vô danh').replace(/"/g, '""')}"`,
        `"${(r.student?.email || '').replace(/"/g, '""')}"`,
        (pct / 10).toFixed(2),
        r.score,
        r.totalQuestions,
        `${pct}%`,
        r.tabSwitchCount || 0,
        r.isDisqualified ? '"BỊ HỦY (GIAN LẬN)"' : '"HỢP LỆ"',
        r.timeTakenSeconds ?? r.timeTaken ?? 0,
        `"${new Date(r.completedAt || r.createdAt).toLocaleString('vi-VN')}"`
      ]
    })

    const csvContent = '\uFEFF' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n')
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.setAttribute('href', url)
    link.setAttribute('download', `Bang_diem_${quiz?.title ? quiz.title.replace(/\s+/g, '_') : 'Quiz'}_${new Date().toISOString().slice(0, 10)}.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const formatDuration = (seconds) => {
    const s = Number(seconds) || 0
    const mins = Math.floor(s / 60)
    const rem = s % 60
    return `${mins}p ${rem}s`
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="card w-full max-w-5xl max-h-[92vh] flex flex-col p-0 overflow-hidden shadow-2xl animate-scaleUp bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10">

        {/* Modal Header */}
        <div className="p-4 sm:p-6 border-b border-slate-200 dark:border-white/10 flex items-center justify-between bg-slate-50/50 dark:bg-white/[0.02]">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="badge bg-brand-500/10 text-brand-600 dark:text-brand-400 font-semibold text-[11px] border border-brand-500/20">
                Bảng Điểm & Quản Lý Bài Nộp
              </span>
              <span className="text-xs text-slate-400 font-mono">
                {quiz?.subjectCode || quiz?.category}
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold font-display text-slate-900 dark:text-white line-clamp-1">
              {quiz?.title || 'Danh sách bài nộp của thí sinh'}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-4 flex-1">

          {/* Action Success / Error notifications */}
          {actionSuccess && (
            <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs flex items-center gap-2">
              <CheckCircle2 size={16} className="text-emerald-500 flex-shrink-0" />
              <span>{actionSuccess}</span>
            </div>
          )}

          {error && (
            <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/25 text-red-700 dark:text-red-300 text-xs flex items-center gap-2">
              <AlertCircle size={16} className="text-red-500 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Quick Metrics Bar */}
          {!loading && !error && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3.5 rounded-2xl bg-slate-100/70 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/5">
                <div className="flex items-center gap-2 text-slate-500 dark:text-white/50 text-xs font-medium">
                  <Users size={14} className="text-brand-500" /> Lượt nộp bài
                </div>
                <div className="text-xl font-bold font-display text-slate-900 dark:text-white mt-1">
                  {stats.total}
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-100/70 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/5">
                <div className="flex items-center gap-2 text-slate-500 dark:text-white/50 text-xs font-medium">
                  <TrendingUp size={14} className="text-emerald-500" /> Điểm TB
                </div>
                <div className="text-xl font-bold font-display text-emerald-600 dark:text-emerald-400 mt-1">
                  {(stats.avgPct / 10).toFixed(2)}đ <span className="text-xs font-normal text-slate-400">({stats.avgPct}%)</span>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-100/70 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/5">
                <div className="flex items-center gap-2 text-slate-500 dark:text-white/50 text-xs font-medium">
                  <Award size={14} className="text-amber-500" /> Cao / Thấp nhất
                </div>
                <div className="text-xl font-bold font-display text-slate-900 dark:text-white mt-1">
                  {stats.maxPct}% <span className="text-xs font-normal text-slate-400 dark:text-white/40">/ {stats.minPct}%</span>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-100/70 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/5">
                <div className="flex items-center gap-2 text-slate-500 dark:text-white/50 text-xs font-medium">
                  <Clock size={14} className="text-blue-500" /> Thời gian TB
                </div>
                <div className="text-xl font-bold font-display text-slate-900 dark:text-white mt-1">
                  {formatDuration(stats.avgDuration)}
                </div>
              </div>
            </div>
          )}

          {/* Action Ribbon: Search, Sort, Export */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
            <div className="relative flex-1 max-w-sm">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-white/40" />
              <input
                type="text"
                placeholder="Tìm thí sinh theo tên hoặc email…"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="input text-xs py-2 pl-9 w-full"
              />
            </div>

            <div className="flex items-center gap-2">
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
                className="input text-xs py-2 cursor-pointer"
              >
                <option value="newest">Mới nhất trước</option>
                <option value="score_desc">Điểm cao đến thấp</option>
                <option value="score_asc">Điểm thấp đến cao</option>
                <option value="name">Tên A-Z</option>
              </select>

              <button
                onClick={handleExportCSV}
                disabled={!results.length}
                className="btn-secondary text-xs py-2 px-3 flex items-center gap-1.5 whitespace-nowrap disabled:opacity-50"
                title="Xuất bảng điểm ra file CSV để mở bằng Excel"
              >
                <Download size={14} /> Xuất CSV
              </button>
            </div>
          </div>

          {/* Table List */}
          {loading ? (
            <div className="flex flex-col items-center justify-center py-16 gap-3">
              <Loader2 size={32} className="animate-spin text-brand-500" />
              <p className="text-slate-500 dark:text-white/50 text-xs">Đang tải bảng điểm thí sinh…</p>
            </div>
          ) : filteredResults.length === 0 ? (
            <div className="card text-center py-12 border-dashed">
              <Users size={32} className="text-slate-300 dark:text-white/20 mx-auto mb-2" />
              <p className="text-slate-800 dark:text-white/70 font-semibold text-sm">Chưa có kết quả nộp bài nào</p>
              <p className="text-slate-500 dark:text-white/40 text-xs mt-1">
                {searchTerm ? 'Không tìm thấy thí sinh khớp với từ khóa tìm kiếm.' : 'Chưa có thí sinh nào hoàn thành bài thi này.'}
              </p>
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 dark:bg-white/5 border-b border-slate-200 dark:border-white/10 text-slate-600 dark:text-white/60 font-semibold uppercase tracking-wider">
                    <tr>
                      <th className="py-3 px-4">#</th>
                      <th className="py-3 px-4">Thí sinh</th>
                      <th className="py-3 px-4 text-center">Điểm số</th>
                      <th className="py-3 px-4 text-center">Tỷ lệ</th>
                      <th className="py-3 px-4 text-center">Giám sát thi</th>
                      <th className="py-3 px-4 text-center">Thời gian</th>
                      <th className="py-3 px-4">Thời điểm nộp</th>
                      <th className="py-3 px-4 text-right">Thao tác</th>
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
                      const isAdjusted = r.originalScore !== null && r.originalScore !== undefined

                      return (
                        <tr key={resId} className={`hover:bg-slate-50/80 dark:hover:bg-white/[0.02] transition-colors group ${isDisq ? 'bg-red-500/5' : ''}`}>
                          <td className="py-3 px-4 text-slate-400 dark:text-white/40 font-mono font-medium">
                            {idx + 1}
                          </td>
                          <td className="py-3 px-4">
                            <div className="font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                              <span>{r.student?.name || 'Thí sinh ẩn danh'}</span>
                              {isDisq && (
                                <span className="badge bg-red-500/15 text-red-600 dark:text-red-400 border border-red-500/30 text-[10px] font-bold">
                                  HỦY THI
                                </span>
                              )}
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-white/40 font-mono">
                              {r.student?.email || 'Chưa cung cấp email'}
                            </div>
                          </td>

                          {/* Score column */}
                          <td className="py-3 px-4 text-center font-mono">
                            {isDisq ? (
                              <div>
                                <span className="font-bold text-red-600 line-through">
                                  {r.originalScore ?? r.score}/{r.totalQuestions}
                                </span>
                                <span className="block text-[10px] text-red-500 font-semibold">0 điểm (Hủy)</span>
                              </div>
                            ) : (
                              <div>
                                <span className="font-bold text-slate-900 dark:text-white">
                                  {r.score}/{r.totalQuestions}
                                </span>
                                {isAdjusted && (
                                  <span className="block text-[10px] text-amber-600 dark:text-amber-400 font-semibold" title={`Lý do: ${r.scoreAdjustmentReason}`}>
                                    (Gốc: {r.originalScore})
                                  </span>
                                )}
                              </div>
                            )}
                          </td>

                          <td className="py-3 px-4 text-center">
                            <span className={`inline-block px-2.5 py-0.5 rounded-full font-mono font-bold text-[11px] border ${isDisq ? 'bg-red-500/10 text-red-600 border-red-500/20' : pctColor}`}>
                              {isDisq ? '0.00đ (0%)' : `${(pct / 10).toFixed(2)}đ (${pct}%)`}
                            </span>
                          </td>

                          <td className="py-3 px-4 text-center">
                            {violations > 0 ? (
                              <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/25 bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800 dark:bg-amber-500/15 dark:text-amber-200">
                                {violations} lần rời tab
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-mono font-semibold text-[11px] bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25">
                                ✓ Không có vi phạm (0)
                              </span>
                            )}
                          </td>

                          <td className="py-3 px-4 text-center font-mono text-slate-600 dark:text-white/60">
                            {formatDuration(r.timeTakenSeconds ?? r.timeTaken ?? 0)}
                          </td>

                          <td className="py-3 px-4 text-slate-500 dark:text-white/50 whitespace-nowrap">
                            {new Date(r.completedAt || r.createdAt).toLocaleString('vi-VN', {
                              hour: '2-digit',
                              minute: '2-digit',
                              day: '2-digit',
                              month: '2-digit'
                            })}
                          </td>

                          {/* Actions column */}
                          <td className="py-3 px-4 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              {/* Sửa điểm button */}
                              <button
                                onClick={() => {
                                  setEditScoreTarget(r)
                                  setNewScoreInput(r.score)
                                  setEditReasonInput('')
                                }}
                                className="p-1.5 rounded-lg text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-500/10 transition-colors"
                                title="Sửa điểm bài thi (bắt buộc nhập lý do)"
                              >
                                <Edit3 size={14} />
                              </button>

                              {/* Hủy bài thi gian lận button */}
                              {!isDisq && (
                                <button
                                  onClick={() => {
                                    setInvalidateTarget(r)
                                    setInvalidateReasonInput(violations > 0 ? `Rời tab ${violations} lần vi phạm quy chế thi` : '')
                                  }}
                                  className="p-1.5 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
                                  title="Hủy bài thi do gian lận"
                                >
                                  <Ban size={14} />
                                </button>
                              )}

                              {/* Xem chi tiết bài làm */}
                              <Link
                                to={`/quiz/results/${resId}`}
                                target="_blank"
                                rel="noreferrer"
                                className="p-1.5 rounded-lg text-brand-600 dark:text-brand-400 hover:bg-brand-50 dark:hover:bg-brand-500/10 transition-colors"
                                title="Mở xem chi tiết bài làm trong tab mới"
                              >
                                <ExternalLink size={14} />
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

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 dark:border-white/10 bg-slate-50/50 dark:bg-white/[0.02] flex items-center justify-between">
          <span className="text-xs text-slate-500 dark:text-white/40">
            Hiển thị {filteredResults.length} / {results.length} bài nộp
          </span>
          <button
            onClick={onClose}
            className="btn-secondary text-xs py-2 px-4"
          >
            Đóng bảng điểm
          </button>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* MODAL: SỬA ĐIỂM (CÓ GHI LÝ DO BẮT BUỘC) */}
      {/* ------------------------------------------------------------- */}
      {editScoreTarget && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="card w-full max-w-sm p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 shadow-2xl animate-scaleUp">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <Edit3 size={16} className="text-amber-500" /> Sửa Điểm Bài Thi
              </h3>
              <button
                onClick={() => setEditScoreTarget(null)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                <X size={16} />
              </button>
            </div>

            <p className="text-xs text-slate-600 dark:text-white/60 mb-3">
              Thí sinh: <strong>{editScoreTarget.student?.name}</strong> (Điểm hiện tại: {editScoreTarget.score}/{editScoreTarget.totalQuestions})
            </p>

            <form onSubmit={handleSaveScore} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-white/80 mb-1">
                  Điểm số mới (0 - {editScoreTarget.totalQuestions}) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  step="1"
                  min="0"
                  max={editScoreTarget.totalQuestions}
                  required
                  value={newScoreInput}
                  onChange={e => setNewScoreInput(e.target.value)}
                  className="input w-full py-2 font-mono font-bold"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-white/80 mb-1">
                  Lý do điều chỉnh điểm <span className="text-red-500">* (Ghi vào Audit Log)</span>
                </label>
                <textarea
                  rows={3}
                  required
                  minLength={5}
                  placeholder="Ví dụ: Phúc khảo câu 3 đáp án được chấp nhận bổ sung..."
                  value={editReasonInput}
                  onChange={e => setEditReasonInput(e.target.value)}
                  className="input w-full py-2"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2 border-t border-slate-200 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => setEditScoreTarget(null)}
                  className="btn-secondary py-1.5 px-3"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={savingScore}
                  className="btn-primary py-1.5 px-3.5 flex items-center gap-1.5"
                >
                  {savingScore && <Loader2 size={13} className="animate-spin" />}
                  <span>Lưu Điểm</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* MODAL: HỦY BÀI THI DO GIAN LẬN */}
      {/* ------------------------------------------------------------- */}
      {invalidateTarget && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="card w-full max-w-sm p-6 bg-white dark:bg-slate-900 border border-red-500/30 shadow-2xl animate-scaleUp">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-sm text-red-600 dark:text-red-400 flex items-center gap-2">
                <Ban size={16} /> Hủy bài thi do gian lận
              </h3>
              <button
                onClick={() => setInvalidateTarget(null)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                <X size={16} />
              </button>
            </div>

            <div className="mb-3 space-y-1 rounded-xl border border-amber-300 bg-amber-100 p-3 text-[11px] text-amber-950 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-100">
              <p className="font-semibold">Lưu ý trước khi tiếp tục</p>
              <p>Bài thi của <strong>{invalidateTarget.student?.name}</strong> sẽ được chuyển về 0 điểm và gắn nhãn vi phạm quy chế. Thao tác này sẽ được ghi vào <strong>nhật ký kiểm toán</strong>.</p>
            </div>

            <form onSubmit={handleInvalidateQuiz} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-white/80 mb-1">
                  Lý do hủy bài thi <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={3}
                  required
                  minLength={5}
                  placeholder="Ví dụ: Rời tab 4 lần tra cứu tài liệu trên Google..."
                  value={invalidateReasonInput}
                  onChange={e => setInvalidateReasonInput(e.target.value)}
                  className="input w-full py-2"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2 border-t border-slate-200 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => setInvalidateTarget(null)}
                  className="btn-secondary py-1.5 px-3"
                >
                  Hủy bỏ
                </button>
                <button
                  type="submit"
                  disabled={invalidating}
                  className="btn-danger py-1.5 px-3.5 flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white rounded-xl font-semibold"
                >
                  {invalidating && <Loader2 size={13} className="animate-spin" />}
                  <span>Xác Nhận Hủy</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  )
}
