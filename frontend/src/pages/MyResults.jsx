import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../api'
import Breadcrumbs from '../components/Breadcrumbs'
import { Trophy, BookOpen, Clock, Loader2, AlertCircle, TrendingUp, ChevronRight } from 'lucide-react'

export default function MyResults() {
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/results/my')
      .then(r => setResults(r.data.results))
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  const avg = results.length ? Math.round(results.reduce((s, r) => s + r.percentage, 0) / results.length) : 0
  const best = results.length ? Math.max(...results.map(r => r.percentage)) : 0

  return (
    <div className="mx-auto max-w-[1160px] px-4 py-8 sm:px-6">
      <Breadcrumbs
        items={[
          { label: 'Trang chủ', to: '/dashboard' },
          { label: 'Kết quả của tôi', current: true }
        ]}
      />
      <div className="mb-8">
        <h1 className="text-3xl font-bold sm:text-4xl">Kết quả của tôi</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Lịch sử làm bài và thống kê kết quả thi trực tuyến.</p>
      </div>

      {!loading && results.length > 0 && (
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { icon: BookOpen, label: 'Bài thi đã làm', value: results.length, color: 'text-brand-600 dark:text-brand-400' },
            { icon: TrendingUp, label: 'Điểm trung bình', value: `${avg}%`, color: 'text-amber-600 dark:text-amber-400' },
            { icon: Trophy, label: 'Điểm cao nhất', value: `${best}%`, color: 'text-emerald-600 dark:text-emerald-400' }
          ].map(({ icon: Icon, label, value, color }) => (
            <div key={label} className="card text-center">
              <Icon size={20} className={`${color} mx-auto mb-2`} />
              <p className={`font-display text-2xl font-bold ${color}`}>{value}</p>
              <p className="text-slate-500 dark:text-white/40 text-xs font-medium mt-0.5">{label}</p>
            </div>
          ))}
        </div>
      )}

      {loading && <div className="flex justify-center py-16"><Loader2 size={24} className="animate-spin text-brand-500" /></div>}
      {error && <div className="card text-red-600 dark:text-red-400 flex items-center gap-2"><AlertCircle size={16} />{error}</div>}

      {!loading && results.length === 0 && (
        <div className="card text-center py-16">
          <Trophy size={36} className="text-slate-300 dark:text-white/20 mx-auto mb-3" />
          <p className="text-slate-800 dark:text-white/70 font-semibold">Bạn chưa làm bài kiểm tra nào</p>
          <p className="text-slate-500 dark:text-white/40 text-sm mt-1 mb-5">Hãy chọn một đề thi để thử thách kiến thức của mình</p>
          <Link to="/dashboard" className="btn-primary inline-flex items-center gap-2"><BookOpen size={14} />Xem danh sách đề thi</Link>
        </div>
      )}

      <div className="space-y-3">
        {results.map(result => {
          const isDisqualified = Boolean(result.isDisqualified)
          const violations = Number(result.tabSwitchCount) || 0
          const pct = isDisqualified ? 0 : result.percentage
          const color = isDisqualified
            ? 'text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-500/10 border-red-200 dark:border-red-500/25'
            : pct >= 80
              ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/25'
              : pct >= 50
                ? 'text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/25'
                : 'text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-500/10 border-red-200 dark:border-red-500/25'
          return (
            <div key={result._id || result.id} className="card flex flex-col items-start gap-4 transition-all hover:border-brand-500/40 sm:flex-row sm:items-center">
              <div className={`w-14 h-14 rounded-xl border flex flex-col items-center justify-center flex-shrink-0 ${color}`}>
                <span className="font-display font-bold text-lg leading-none">{pct}%</span>
                <span className="text-[10px] font-medium opacity-80">{isDisqualified ? 'Đình chỉ' : 'Điểm'}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="font-semibold text-slate-900 dark:text-white truncate">{result.quiz?.title || 'Đề kiểm tra'}</p>
                  {isDisqualified ? (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300">
                      Bị đình chỉ
                    </span>
                  ) : violations > 0 ? (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">
                      Rời tab {violations} lần
                    </span>
                  ) : null}
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-white/40 mt-1 flex-wrap">
                  <span className="font-medium">
                    {isDisqualified ? `0/${result.totalQuestions} câu (Đã hủy)` : `${result.score}/${result.totalQuestions} câu đúng`}
                  </span>
                  {result.timeTaken > 0 && <span className="flex items-center gap-1"><Clock size={11} />{Math.floor(result.timeTaken / 60)}p {result.timeTaken % 60}s</span>}
                  {result.quiz?.category && (
                    <span className="bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-white/70 px-2 py-0.5 rounded-md border border-slate-200 dark:border-white/5 font-medium">
                      {result.quiz.category}
                    </span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                <div className="text-xs text-slate-500 dark:text-white/40 text-right font-medium hidden sm:block">
                  {new Date(result.completedAt).toLocaleDateString('vi-VN', { month: '2-digit', day: '2-digit', year: 'numeric' })}
                </div>
                <Link
                  to={`/quiz/results/${result._id || result.id}`}
                  className="btn-secondary text-xs py-1.5 px-3 flex items-center gap-1 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                  title="Xem lại chi tiết bài làm & đáp án"
                >
                  <span>Xem lại</span>
                  <ChevronRight size={14} />
                </Link>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
