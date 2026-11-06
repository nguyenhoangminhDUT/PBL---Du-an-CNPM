import { useState, useEffect, useMemo } from 'react'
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
  AlertCircle
} from 'lucide-react'

export default function QuizSubmissionsModal({ quiz, onClose }) {
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('newest') // newest, score_desc, score_asc, name

  const quizId = quiz?._id || quiz?.id

  useEffect(() => {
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
    const totalSeconds = results.reduce((acc, r) => acc + (Number(r.timeTakenSeconds) || 0), 0)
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

  // Xuất file CSV hỗ trợ tiếng Việt UTF-8
  const handleExportCSV = () => {
    if (!results.length) return

    const headers = ['STT', 'Họ và tên thí sinh', 'Email', 'Điểm số', 'Tổng câu', 'Tỷ lệ (%)', 'Giám sát (Lần rời tab)', 'Thời gian làm (giây)', 'Ngày nộp bài']
    const rows = filteredResults.map((r, idx) => [
      idx + 1,
      `"${(r.student?.name || 'Vô danh').replace(/"/g, '""')}"`,
      `"${(r.student?.email || '').replace(/"/g, '""')}"`,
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
    link.href = url
    link.setAttribute('download', `bang-diem-${quiz.title?.replace(/[^a-zA-Z0-9]/g, '_') || 'quiz'}.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const formatDuration = (seconds) => {
    if (!seconds && seconds !== 0) return '--'
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m > 0 ? `${m}p ` : ''}${s}s`
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-white/10 shadow-2xl flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-white/10 bg-slate-50/50 dark:bg-white/[0.02]">
          <div>
            <div className="flex items-center gap-2">
              <span className="badge bg-brand-500/15 text-brand-600 dark:text-brand-400 text-xs font-semibold">
                Bảng Điểm Thí Sinh
              </span>
              <span className="text-xs text-slate-500 dark:text-white/40 font-mono">
                Mã đề: #{quizId?.slice(-6) || ''}
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold font-display text-slate-900 dark:text-white mt-1">
              {quiz?.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-900 dark:text-white/40 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {error && (
            <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-sm flex items-center gap-2">
              <AlertCircle size={18} />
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
                  {stats.avgPct}%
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
                      <th className="py-3 px-4 text-right">Chi tiết</th>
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

                      return (
                        <tr key={resId} className="hover:bg-slate-50/80 dark:hover:bg-white/[0.02] transition-colors group">
                          <td className="py-3 px-4 text-slate-400 dark:text-white/40 font-mono font-medium">
                            {idx + 1}
                          </td>
                          <td className="py-3 px-4">
                            <div className="font-semibold text-slate-900 dark:text-white">
                              {r.student?.name || 'Thí sinh ẩn danh'}
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-white/40 font-mono">
                              {r.student?.email || 'Chưa cung cấp email'}
                            </div>
                          </td>
                          <td className="py-3 px-4 text-center font-mono font-bold text-slate-900 dark:text-white">
                            {r.score}/{r.totalQuestions}
                          </td>
                          <td className="py-3 px-4 text-center">
                            <span className={`inline-block px-2.5 py-0.5 rounded-full font-mono font-bold text-[11px] border ${pctColor}`}>
                              {pct}%
                            </span>
                          </td>
                          <td className="py-3 px-4 text-center">
                            {violations > 0 ? (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-mono font-bold text-[11px] bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/25">
                                ⚠️ {violations} lần rời tab
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-mono font-semibold text-[11px] bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25">
                                ✓ Nghiêm túc (0)
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-4 text-center font-mono text-slate-600 dark:text-white/60">
                            {formatDuration(r.timeTakenSeconds)}
                          </td>
                          <td className="py-3 px-4 text-slate-500 dark:text-white/50">
                            {new Date(r.completedAt || r.createdAt).toLocaleString('vi-VN', {
                              hour: '2-digit',
                              minute: '2-digit',
                              day: '2-digit',
                              month: '2-digit',
                              year: 'numeric'
                            })}
                          </td>
                          <td className="py-3 px-4 text-right">
                            <Link
                              to={`/quiz/results/${resId}`}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-brand-600 dark:text-brand-400 font-semibold text-xs sm:opacity-0 sm:group-hover:opacity-100 transition-opacity bg-brand-50 dark:bg-brand-500/10 px-2.5 py-1 rounded-lg border border-brand-500/20 hover:bg-brand-100 dark:hover:bg-brand-500/20"
                              title="[Hover Tool] Mở xem lại chi tiết bài làm trong tab mới"
                            >
                              <span>Xem bài</span>
                              <ExternalLink size={12} />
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
    </div>
  )
}
