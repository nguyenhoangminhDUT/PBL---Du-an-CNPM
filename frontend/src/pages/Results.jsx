import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { useState, useEffect, useMemo } from 'react'
import api from '../api'
import { useAuth } from '../context/AuthContext'
import Breadcrumbs from '../components/Breadcrumbs'
import AnnotatedScrollbar from '../components/AnnotatedScrollbar'
import RichStudyText from '../components/RichStudyText'
import {
  CheckCircle2,
  XCircle,
  Trophy,
  RotateCcw,
  LayoutDashboard,
  Loader2,
  AlertCircle,
  Sparkles,
  ArrowRight,
  Filter,
  Eye,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  BrainCircuit,
  Share2,
  ShieldAlert,
  Lock,
  ShieldCheck,
  BookOpen
} from 'lucide-react'

function ScoreRing({ pct }) {
  const r = 58
  const circ = 2 * Math.PI * r
  const pctNum = Math.max(0, Math.min(100, Math.round(Number(pct) || 0)))
  const dash = circ * (pctNum / 100)
  const color = pctNum >= 80 ? 'var(--color-success)' : pctNum >= 50 ? 'var(--color-warning)' : 'var(--color-primary)'

  return (
    <div className="relative w-40 h-40 flex items-center justify-center mx-auto my-3">
      <svg className="-rotate-90 absolute inset-0" width="160" height="160" viewBox="0 0 160 160">
        <circle cx="80" cy="80" r={r} fill="none" stroke="currentColor" className="text-slate-200 dark:text-white/10" strokeWidth="10" />
        <circle
          cx="80"
          cy="80"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeDasharray={`${dash} ${circ}`}
          strokeLinecap="round"
          style={{ transition: 'stroke-dasharray 1.2s ease-out 0.2s' }}
        />
      </svg>
      <div className="text-center z-10">
        <p className="font-display text-4xl font-bold text-slate-900 dark:text-white tracking-tight">{pct}%</p>
        <p className="text-slate-500 dark:text-white/40 text-[11px] uppercase tracking-wider font-semibold mt-0.5">Tỷ lệ chính xác</p>
      </div>
    </div>
  )
}

export default function Results() {
  const { state } = useLocation()
  const { resultId } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()

  const [result, setResult] = useState(state?.result || null)
  const [loading, setLoading] = useState(!state?.result)
  const [error, setError] = useState('')
  const [quizTitle, setQuizTitle] = useState(state?.quizTitle || '')
  const [quizCategory, setQuizCategory] = useState(state?.quizCategory || '')

  // Extras on demand: Filter review list
  const [filterMode, setFilterMode] = useState('all') // 'all' | 'wrong' | 'correct'
  const [expandAllExplanations, setExpandAllExplanations] = useState(true)

  // Gia sư Sư phạm AI Socratic (Gemini 3.5 - Trụ cột 4)
  const [activeSocraticIdx, setActiveSocraticIdx] = useState(null)
  const [socraticLoading, setSocraticLoading] = useState(false)
  const [socraticCache, setSocraticCache] = useState({})


  // Lọc danh sách câu hỏi xem lại (QUY TẮC HOOKS: Phải gọi vô điều kiện ở đầu component trước mọi return)
  // Gán kèm originalIndex để AnnotatedScrollbar và bộ lọc luôn ánh xạ chính xác tới chỉ số câu hỏi gốc
  const filteredReview = useMemo(() => {
    const rev = result?.review
    if (!Array.isArray(rev)) return []
    const mapped = rev.map((item, originalIndex) => ({ ...item, originalIndex }))
    if (filterMode === 'wrong' || filterMode === 'incorrect') return mapped.filter(item => !item.isCorrect)
    if (filterMode === 'correct') return mapped.filter(item => item.isCorrect)
    return mapped
  }, [result?.review, filterMode])

  useEffect(() => {
    if (!result && resultId) {
      setLoading(true)
      api.get(`/results/${resultId}`)
        .then(res => {
          const r = res.data.result
          setResult(r)
          setQuizTitle(r.quiz?.title || 'Hoàn thành bài kiểm tra')
          setQuizCategory(r.quiz?.category || 'Software Engineering')
        })
        .catch(err => {
          setError(err.message || 'Không thể tải kết quả bài thi')
        })
        .finally(() => setLoading(false))
    } else if (result) {
      setQuizTitle(state?.quizTitle || result.quiz?.title || 'Hoàn thành bài kiểm tra')
      setQuizCategory(state?.quizCategory || result.quiz?.category || 'Software Engineering')
    }
  }, [resultId])

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center min-h-[60vh] gap-3">
        <Loader2 size={36} className="animate-spin text-brand-600 dark:text-brand-400" />
        <p className="text-slate-600 dark:text-white/60 text-sm font-medium">Đang tải kết quả bài thi…</p>
      </div>
    )
  }

  if (error || !result) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16">
        <div className="card text-red-600 dark:text-red-400 flex items-center gap-3 mb-4 border border-red-200 dark:border-red-500/20 bg-red-50/60 dark:bg-red-500/10">
          <AlertCircle size={20} className="flex-shrink-0" />
          <div>
            <p className="font-semibold text-slate-900 dark:text-white">Không thể tải dữ liệu kết quả</p>
            <p className="text-xs text-slate-600 dark:text-white/60 mt-0.5">{error || 'Kết quả không tồn tại hoặc bạn không có quyền truy cập.'}</p>
          </div>
        </div>
        <button
          onClick={() => navigate('/dashboard')}
          className="btn-primary flex items-center gap-2 text-sm"
        >
          <LayoutDashboard size={15} /> Quay về Bảng điều khiển
        </button>
      </div>
    )
  }

  const rawScore = Number(result.score) || 0
  const originalScore = result.originalScore !== null && result.originalScore !== undefined ? Number(result.originalScore) : rawScore
  const totalQuestions = Number(result.totalQuestions) || 0
  const timeTaken = Number(result.timeTaken ?? result.timeTakenSeconds) || 0
  const review = Array.isArray(result.review) ? result.review : []
  const violations = Number(result.tabSwitchCount) || Number(state?.tabSwitchCount) || 0
  const isDisqualified = Boolean(state?.isDisqualified || result?.isDisqualified || result?.is_disqualified)
  const score = isDisqualified ? 0 : rawScore
  const percentage = isDisqualified ? 0 : Math.round(Number(result.percentage) || (totalQuestions > 0 ? (score / totalQuestions) * 100 : 0))
  const wrongCount = Math.max(0, totalQuestions - score)
  const rawReason = (result?.disqualificationReason || result?.disqualification_reason || (violations > 3 ? `Rời màn hình thi ${violations} lần (vượt quá giới hạn cho phép).` : '')).trim()
  const disqualificationReason = rawReason && !/[.!?]$/.test(rawReason) ? `${rawReason}.` : rawReason


  const handleSocraticExplain = async (item, idx) => {
    if (activeSocraticIdx === idx) {
      setActiveSocraticIdx(null)
      return
    }
    setActiveSocraticIdx(idx)
    if (socraticCache[idx]) return

    setSocraticLoading(true)
    try {
      const res = await api.post('/ai/socratic-explain', {
        question: item.question,
        chosenAnswer: item.selectedAnswer ?? item.selectedAnswers,
        correctAnswer: item.correctAnswer ?? item.correctAnswers,
        options: item.options || [],
        topic: result?.quiz?.title || 'Kiến thức khảo thí',
        difficulty: result?.quiz?.difficulty || 'medium'
      })
      if (res.data?.data) {
        setSocraticCache(prev => ({ ...prev, [idx]: res.data.data }))
      }
    } catch (err) {
      setSocraticCache(prev => ({
        ...prev,
        [idx]: {
          concept: 'Khái niệm trọng tâm',
          studentAnalysis: 'Cần chú ý đối chiếu với định nghĩa và nguyên tắc nền tảng của bài giảng.',
          correctAnalysis: item.explanation || 'Đáp án đúng dựa trên chuẩn kiến thức chương trình.',
          socraticHint: 'Ghi nhớ từ khóa quan trọng và suy luận loại trừ.'
        }
      }))
    } finally {
      setSocraticLoading(false)
    }
  }

  const isTeacherOrAdmin = user?.role === 'teacher' || user?.role === 'admin'
  const isPractice = Boolean(
    state?.isPractice === true ||
    state?.quizType === 'practice' ||
    result?.quizType === 'practice' ||
    result?.quiz?.quizType === 'practice'
  )
  const isProtected = Boolean(
    result?.isAnswerProtected || (!isPractice && !isTeacherOrAdmin)
  )

  const grade = isDisqualified
    ? 'HỦY BÀI (0Đ)'
    : (percentage >= 90 ? 'A+' : percentage >= 80 ? 'A' : percentage >= 70 ? 'B' : percentage >= 60 ? 'C' : 'D')
  const gradeColor = isDisqualified
    ? 'text-red-600 dark:text-red-400 text-2xl sm:text-3xl'
    : (percentage >= 70 ? 'text-emerald-500 dark:text-emerald-400 text-5xl' : percentage >= 50 ? 'text-amber-500 dark:text-amber-400 text-5xl' : 'text-red-500 dark:text-red-400 text-5xl')
  const message = isDisqualified
    ? 'Bài thi không được công nhận kết quả do vi phạm quy chế giám sát phòng thi.'
    : isProtected
      ? (percentage >= 80
          ? 'Kết quả bài thi chính thức đạt mức rất tốt.'
          : percentage >= 50
            ? 'Bài thi chính thức đã được hệ thống ghi nhận điểm số.'
            : 'Bài thi chính thức đã được lưu vào bảng điểm học phần.')
      : (percentage >= 80
          ? 'Xuất sắc! Bạn đã nắm rất vững kiến thức phần này.'
          : percentage >= 60
            ? 'Làm tốt lắm! Chỉ cần ôn lại một số câu chưa chính xác.'
            : 'Hãy luyện tập lại các câu sai để ghi nhớ tốt hơn.')

  // Trắc nghiệm Thích ứng (CAT Diagnostics)
  const hasAdaptiveData = Boolean(
    result.finalTheta ||
    result.proficiencyLevel ||
    state?.isAdaptive ||
    (!isProtected && Array.isArray(review) && review.some(r => r.thetaAfter !== undefined))
  )

  const finalTheta = result.finalTheta || (
    !isProtected && Array.isArray(review) && review.length > 0 && review[review.length - 1].thetaAfter
      ? review[review.length - 1].thetaAfter
      : 1200
  )

  const adaptiveLevel = result.proficiencyLevel || (
    finalTheta <= 1000 ? 'Cơ bản (Beginner)' :
    finalTheta <= 1350 ? 'Thông hiểu (Intermediate)' :
    finalTheta <= 1700 ? 'Vận dụng (Advanced)' : 'Thành thạo (Expert)'
  )

  const trajectoryData = result.trajectory || (
    !isProtected && Array.isArray(review) ? review.map((r, i) => ({
      step: i + 1,
      isCorrect: r.isCorrect,
      difficultyRating: r.difficultyRating,
      thetaAfter: r.thetaAfter
    })) : []
  )

  // INTRIGUING BRANCH 1: Luyện tập lại chỉ các câu làm sai (chỉ áp dụng cho chế độ ôn tập)
  const retryWrongQuestions = () => {
    if (isProtected) {
      navigate('/dashboard')
      return
    }
    if (!review) return
    const wrongQs = review
      .filter(item => !item.isCorrect)
      .map((item, idx) => ({
        id: `wrong-${idx}`,
        questionText: item.question,
        options: item.options,
        correctAnswerIndex: item.correctAnswer,
        explanation: item.explanation
      }))

    if (wrongQs.length === 0) {
      alert('Bạn không có câu sai nào! Xin chúc mừng!')
      return
    }

    // Chuyển sang thi thử mini-quiz
    alert(`Bắt đầu làm lại ${wrongQs.length} câu đã sai!`)
    navigate('/dashboard')
  }

  return (
    <div className="mx-auto max-w-[1160px] px-4 py-8 sm:px-6">
      <Breadcrumbs />
      <AnnotatedScrollbar
        items={filteredReview}
        prefixId="review-question-"
        onFilterWrong={() => setFilterMode(prev => (prev === 'wrong' || prev === 'incorrect') ? 'all' : 'wrong')}
        onlyWrongFilter={filterMode === 'wrong' || filterMode === 'incorrect'}
        totalCount={review.length}
      />

      {/* Top Banner & Header */}
      <div className="text-center mb-6">
        <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 dark:border-brand-500/20 dark:bg-brand-500/10 dark:text-brand-300">
          <Trophy size={14} /> Tổng kết điểm số
        </div>
        <h1 className="text-3xl font-bold sm:text-4xl">
          {quizTitle}
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          {isProtected
            ? 'Kết quả chính thức và thông tin giám sát phòng thi.'
            : 'Phân tích kết quả và gợi ý nội dung ôn tập.'}
        </p>
      </div>

      {/* THÔNG BÁO ĐÌNH CHỈ THI NẾU VI PHẠM QUÁ 3 LẦN */}
      {isDisqualified && (
        <div className="mb-6 p-4.5 rounded-2xl bg-red-500/10 border-2 border-red-500/30 text-red-600 dark:text-red-400 flex items-center gap-3.5 shadow-lg shadow-red-500/5 animate-fade-in">
          <div className="w-12 h-12 rounded-xl bg-red-500/20 text-red-500 flex items-center justify-center shrink-0">
            <ShieldAlert size={28} />
          </div>
          <div>
            <p className="font-bold text-base text-slate-900 dark:text-white">
              Bài thi đã bị đình chỉ do vi phạm quy chế.
            </p>
            <p className="text-xs text-slate-600 dark:text-white/70 mt-0.5 leading-relaxed">
              {disqualificationReason || `Bạn đã vi phạm ${violations} lần (vượt quá giới hạn cho phép).`} Hành vi đã được ghi nhận trong nhật ký giám sát phòng thi.
            </p>
          </div>
        </div>
      )}

      {/* CENTER STAGE: Vòng tròn điểm số & Thống kê kết quả */}
      <div className="card text-center mb-8 p-6 sm:p-8">
        <ScoreRing pct={percentage} />

        <div className="mt-4 mb-5">
          <p className={`font-display font-extrabold ${gradeColor}`}>{grade}</p>
          <p className="text-slate-800 dark:text-white text-base font-semibold mt-1.5">{message}</p>
        </div>

        {/* Property Sheet Thống Kê 4 Chỉ Số (Kèm Thang điểm 10 chuẩn Đại học Việt Nam) */}
        <div className="mx-auto mt-2 grid max-w-xl grid-cols-2 gap-3 border-t border-slate-200 pt-5 dark:border-white/10 sm:grid-cols-4">
          <div className="p-2.5 rounded-xl bg-brand-50/70 dark:bg-brand-500/10 border border-brand-200/70 dark:border-brand-500/20">
            <p className={`font-display font-bold text-xl ${isDisqualified ? 'text-red-600 dark:text-red-400' : 'text-brand-700 dark:text-brand-300'}`}>
              {isDisqualified ? '0.00' : (totalQuestions > 0 ? ((score / totalQuestions) * 10).toFixed(2) : (percentage / 10).toFixed(2))}
              <span className="text-xs font-semibold opacity-75"> / 10</span>
            </p>
            <p className="text-slate-500 dark:text-white/40 text-[11px] uppercase tracking-wider font-semibold mt-0.5">
              Điểm hệ 10
            </p>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.02]">
            <p className={`font-display font-bold text-xl ${isDisqualified ? 'text-red-600 dark:text-red-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
              {score}/{totalQuestions}
            </p>
            <p className="text-slate-500 dark:text-white/40 text-[11px] uppercase tracking-wider font-semibold mt-0.5">
              {isDisqualified ? `Đã hủy (Gốc: ${originalScore}/${totalQuestions})` : 'Số câu đúng'}
            </p>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.02]">
            <p className="font-display font-bold text-xl text-brand-600 dark:text-brand-400">{percentage}%</p>
            <p className="text-slate-500 dark:text-white/40 text-[11px] uppercase tracking-wider font-semibold mt-0.5">Tỷ lệ đúng</p>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.02]">
            <p className="font-display font-bold text-xl text-slate-900 dark:text-white">
              {timeTaken ? `${Math.floor(timeTaken / 60)}p ${timeTaken % 60}s` : '—'}
            </p>
            <p className="text-slate-500 dark:text-white/40 text-[11px] uppercase tracking-wider font-semibold mt-0.5">Thời gian thi</p>
          </div>
        </div>
      </div>

      {/* BÁO CÁO CHẨN ĐOÁN TRẮC NGHIỆM THÍCH ỨNG (CAT DIAGNOSTICS & TRAJECTORY) */}
      {hasAdaptiveData && (
        <div className="card mb-8 p-6">
          <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-200 dark:border-white/10 flex-wrap gap-2">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-brand-500/20 text-brand-600 dark:text-brand-400 flex items-center justify-center font-bold border border-brand-500/30 shadow-inner">
                <Sparkles size={18} />
              </div>
              <div>
                <h3 className="font-display font-bold text-slate-900 dark:text-white text-base">
                  Báo cáo năng lực thích ứng
                </h3>
                <p className="text-xs text-slate-500 dark:text-white/40">
                  Ước lượng năng lực tự động theo mô hình tâm trắc học Item Response Theory & Elo Rating
                </p>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand-500/15 text-brand-600 dark:text-brand-400 border border-brand-500/30">
              {adaptiveLevel}
            </span>
          </div>

          {/* 3 Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <div className="p-4 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.02]">
              <span className="text-[11px] text-slate-500 dark:text-white/40 uppercase font-semibold">Năng Lực Tiềm Ẩn (θ)</span>
              <p className="font-mono font-black text-2xl text-brand-600 dark:text-brand-400 mt-1">{finalTheta}</p>
              <p className="text-[11px] text-slate-500 dark:text-white/40 mt-0.5">Thang đo Elo (600 - 2400)</p>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.02]">
              <span className="text-[11px] text-slate-500 dark:text-white/40 uppercase font-semibold">Cấp Độ Thành Thạo</span>
              <p className="font-semibold text-base text-slate-900 dark:text-white mt-1">{adaptiveLevel}</p>
              <p className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-0.5">Hội tụ độ tin cậy cao</p>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.02]">
              <span className="text-[11px] text-slate-500 dark:text-white/40 uppercase font-semibold">Hiệu Suất Tối Ưu</span>
              <p className="font-mono font-black text-2xl text-slate-900 dark:text-white mt-1">{score}/{totalQuestions} câu</p>
              <p className="text-[11px] text-slate-500 dark:text-white/40 mt-0.5">Tiết kiệm ~50% thời gian thi</p>
            </div>
          </div>

          {/* Trajectory Steps */}
          {trajectoryData.length > 0 && (
            <div>
              <h4 className="text-xs font-bold text-slate-700 dark:text-white/70 uppercase tracking-wider mb-3">
                Hành Trình Biến Thiên Năng Lực (Adaptive Trajectory Steps)
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2">
                {trajectoryData.map((t, idx) => (
                  <div key={idx} className={`p-2.5 rounded-xl border text-center transition-all ${
                    t.isCorrect
                      ? 'border-emerald-300 dark:border-emerald-500/30 bg-emerald-50/60 dark:bg-emerald-500/10'
                      : 'border-rose-300 dark:border-rose-500/30 bg-rose-50/60 dark:bg-rose-500/10'
                  }`}>
                    <span className="text-[10px] font-semibold text-slate-500 dark:text-white/50 block">Bước #{t.step || (idx + 1)}</span>
                    <span className={`text-xs font-bold ${t.isCorrect ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                      {t.isCorrect ? 'ĐÚNG' : 'SAI'}
                    </span>
                    <div className="text-[11px] font-mono font-medium text-slate-700 dark:text-white/80 mt-1">
                      θ: {t.thetaAfter || '—'}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      <div className="mb-10">
        <h2 className="mb-3 flex items-center gap-2 text-xl font-bold">
          <BrainCircuit size={17} className="text-brand-600 dark:text-brand-400" />
          <span>Khám phá thêm kiến thức</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Branch 1: Chỉ luyện tập lại câu sai (cho ôn tập) hoặc Chuyển sang góc ôn tập (cho thi chính thức) */}
          {isProtected ? (
            <div
              onClick={() => navigate('/dashboard')}
              className="card border-brand-200 dark:border-brand-500/25 bg-brand-50/60 dark:bg-brand-500/5 hover:border-brand-400 dark:hover:bg-brand-500/10 cursor-pointer transition-all p-4 flex flex-col justify-between group"
            >
              <div>
                <span className="badge bg-brand-100 dark:bg-brand-500/20 text-brand-700 dark:text-brand-300 text-[11px] mb-2 font-semibold">
                  Tự học & Rèn luyện
                </span>
                <h4 className="font-display font-bold text-slate-900 dark:text-white text-sm group-hover:text-brand-600 dark:group-hover:text-brand-300 transition-colors">
                  Chuyển sang góc ôn tập
                </h4>
                <p className="text-slate-600 dark:text-white/40 text-xs mt-1">
                  Khám phá các bộ đề ôn tập tự do có hiển thị đáp án và lời giải chi tiết.
                </p>
              </div>
              <span className="text-brand-600 dark:text-brand-400 text-xs font-semibold mt-4 flex items-center gap-1">
                Góc ôn tập <ArrowRight size={13} />
              </span>
            </div>
          ) : wrongCount > 0 ? (
            <div
              onClick={retryWrongQuestions}
              className="card border-red-200 dark:border-red-500/25 bg-red-50/60 dark:bg-red-500/5 hover:border-red-400 dark:hover:bg-red-500/10 cursor-pointer transition-all p-4 flex flex-col justify-between group"
            >
              <div>
                <span className="badge bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300 text-[11px] mb-2 font-semibold">
                  Khắc phục {wrongCount} lỗ hổng
                </span>
                <h4 className="font-display font-bold text-slate-900 dark:text-white text-sm group-hover:text-red-600 dark:group-hover:text-red-300 transition-colors">
                  Luyện tập lại câu sai
                </h4>
                <p className="text-slate-600 dark:text-white/40 text-xs mt-1">
                  Chỉ làm lại {wrongCount} câu chưa chính xác để củng cố ngay lập tức.
                </p>
              </div>
              <span className="text-red-600 dark:text-red-400 text-xs font-semibold mt-4 flex items-center gap-1">
                Làm ngay <ArrowRight size={13} />
              </span>
            </div>
          ) : (
            <div className="card border-emerald-200 dark:border-emerald-500/20 bg-emerald-50/60 dark:bg-emerald-500/5 p-4 flex flex-col justify-between">
              <div>
                <span className="badge bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-[11px] mb-2 font-semibold">Điểm tuyệt đối</span>
                <h4 className="font-display font-bold text-slate-900 dark:text-white text-sm">Không Có Câu Sai</h4>
                <p className="text-slate-600 dark:text-white/40 text-xs mt-1">Bạn đã trả lời đúng 100% tất cả các câu hỏi!</p>
              </div>
            </div>
          )}

          {/* Branch 2: Sinh đề tương tự bằng AI (Giảng viên/Admin) hoặc Ôn nhanh chuyên đề (Sinh viên) */}
          <div
            onClick={() => navigate(isTeacherOrAdmin ? '/quiz/create' : '/quick-practice')}
            className="card border-brand-200 dark:border-brand-500/25 bg-brand-50/60 dark:bg-brand-500/5 hover:border-brand-400 dark:hover:bg-brand-500/10 cursor-pointer transition-all p-4 flex flex-col justify-between group"
          >
            <div>
              <span className="badge bg-brand-100 dark:bg-brand-500/20 text-brand-700 dark:text-brand-300 text-[11px] mb-2 font-semibold">
                {isTeacherOrAdmin ? 'Trợ lý AI' : 'Ôn nhanh 5 phút'}
              </span>
              <h4 className="font-display font-bold text-slate-900 dark:text-white text-sm group-hover:text-brand-600 dark:group-hover:text-brand-300 transition-colors">
                {isTeacherOrAdmin ? 'Tạo đề mới cùng chủ đề' : 'Ôn nhanh chuyên đề tương tự'}
              </h4>
              <p className="text-slate-600 dark:text-white/40 text-xs mt-1">
                {isTeacherOrAdmin
                  ? 'Sử dụng AI sinh nhanh bộ câu hỏi mới để kiểm tra mức độ cao hơn.'
                  : 'Rèn luyện nhanh các bộ đề tự luyện có hiển thị đáp án và lời giải thích.'}
              </p>
            </div>
            <span className="text-brand-600 dark:text-brand-400 text-xs font-semibold mt-4 flex items-center gap-1">
              {isTeacherOrAdmin ? 'Sinh đề AI' : 'Vào ôn nhanh'} <Sparkles size={13} />
            </span>
          </div>

          {/* Branch 3: Quay về hoặc xem bảng kết quả cá nhân */}
          <div
            onClick={() => navigate('/my-results')}
            className="card border-slate-200 dark:border-white/10 bg-slate-50/60 dark:bg-white/[0.02] hover:border-slate-300 dark:hover:bg-white/[0.06] cursor-pointer transition-all p-4 flex flex-col justify-between group"
          >
            <div>
              <span className="badge bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-white/60 text-[11px] mb-2 font-semibold">Lịch sử</span>
              <h4 className="font-display font-bold text-slate-900 dark:text-white text-sm group-hover:text-brand-600 dark:group-hover:text-white transition-colors">
                Xem lịch sử làm bài
              </h4>
              <p className="text-slate-600 dark:text-white/40 text-xs mt-1">
                Đối chiếu bảng điểm tiến bộ qua các lần làm bài trước đây.
              </p>
            </div>
            <span className="text-slate-600 dark:text-white/60 text-xs font-semibold mt-4 flex items-center gap-1">
              Xem lịch sử <ArrowRight size={13} />
            </span>
          </div>
        </div>
      </div>

      {/* EXTRAS ON DEMAND: Review Chi Tiết Từng Câu & Lời Giải HOẶC Hộp Khóa Bảo Mật Phòng Thi */}
      {isProtected ? (
        <div className="card my-8 border-2 border-brand-500/25 bg-brand-50/60 p-6 text-center dark:bg-brand-500/5 sm:p-8">
          <div className="w-14 h-14 rounded-2xl bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center mx-auto mb-4 border border-brand-500/20 shadow-inner">
            <Lock size={26} />
          </div>
          <span className="badge bg-brand-100 dark:bg-brand-500/20 text-brand-700 dark:text-brand-300 text-xs font-semibold mb-2">
            Chính sách bảo mật đề thi
          </span>
          <h3 className="font-display font-bold text-slate-900 dark:text-white text-lg sm:text-xl">
            Đáp án chi tiết được bảo vệ
          </h3>
          <p className="text-sm text-slate-600 dark:text-white/60 max-w-xl mx-auto mt-2 leading-relaxed">
            Đây là <strong>Đề thi chính thức (Exam Mode)</strong>. Để bảo đảm tính nghiêm túc, công bằng và ngăn chặn nguy cơ thí sinh thi trước sao chép hoặc tuồn đề ra ngoài cho các thí sinh thi sau, hệ thống <strong>chỉ hiển thị kết quả và điểm số tổng kết</strong>. Chi tiết đề thi và lời giải được lưu trữ an toàn trong cơ sở dữ liệu để phục vụ công tác chấm thi và phúc khảo của Giảng viên.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
            <button
              onClick={() => navigate('/dashboard')}
              className="btn-primary flex items-center gap-2 text-xs py-2.5 px-5"
            >
              <LayoutDashboard size={14} /> Quay về bảng điều khiển
            </button>
            <button
              onClick={() => navigate('/my-results')}
              className="btn-secondary flex items-center gap-2 text-xs py-2.5 px-5"
            >
              <Trophy size={14} /> Xem lịch sử điểm thi
            </button>
          </div>
        </div>
      ) : review && review.length > 0 ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-slate-200 dark:border-white/8">
            <div>
              <h3 className="font-display font-bold text-slate-900 dark:text-white text-lg">
                Đối Chiếu Đáp Án & Lời Giải Chi Tiết
              </h3>
              <p className="text-slate-500 dark:text-white/40 text-xs">
                Hiển thị {filteredReview.length} / {review.length} câu hỏi
              </p>
            </div>

            {/* Filter Buttons (Extras on Demand) */}
            <div className="flex items-center gap-2">
              <div className="inline-flex rounded-xl bg-slate-100 dark:bg-white/5 p-1 border border-slate-200 dark:border-white/10 text-xs">
                <button
                  type="button"
                  onClick={() => setFilterMode('all')}
                  className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                    filterMode === 'all' ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-600 dark:text-white/50 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  Tất cả ({review.length})
                </button>
                <button
                  type="button"
                  onClick={() => setFilterMode('wrong')}
                  className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                    filterMode === 'wrong' ? 'bg-red-600 text-white shadow-sm' : 'text-slate-600 dark:text-white/50 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  Câu sai ({wrongCount})
                </button>
                <button
                  type="button"
                  onClick={() => setFilterMode('correct')}
                  className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                    filterMode === 'correct' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 dark:text-white/50 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  Câu đúng ({score})
                </button>
              </div>
            </div>
          </div>

          {/* Question List */}
          <div className="space-y-3 pt-2">
            {filteredReview.map((item, idx) => {
              const originalIndex = item.originalIndex !== undefined ? item.originalIndex : idx
              const questionNum = originalIndex + 1
              return (
              <div
                key={originalIndex}
                id={`review-question-${originalIndex}`}
                className={`card border p-4 sm:p-5 transition-all ${
                  item.isCorrect
                    ? 'border-emerald-200 dark:border-emerald-500/25 bg-emerald-50/40 dark:bg-emerald-500/[0.03]'
                    : 'border-red-200 dark:border-red-500/25 bg-red-50/40 dark:bg-red-500/[0.03]'
                }`}
              >
                <div className="flex items-start gap-3 mb-3">
                  {item.isCorrect ? (
                    <CheckCircle2 size={18} className="text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                  ) : (
                    <XCircle size={18} className="text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className="font-bold text-slate-900 dark:text-white text-sm">Câu {questionNum}:</span>
                      {item.questionType === 'multiple_choice' && (
                        <span className="badge text-[10px] bg-purple-500/15 text-purple-700 dark:text-purple-300 border border-purple-500/25">
                          Nhiều đáp án
                        </span>
                      )}
                      {item.questionType === 'fill_blank' && (
                        <span className="badge text-[10px] bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/25">
                          Điền khuyết
                        </span>
                      )}
                      {item.questionType === 'short_answer' && (
                        <span className="badge text-[10px] bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
                          Tự luận AI Rubric
                        </span>
                      )}
                    </div>
                    <div className="text-slate-900 dark:text-white text-sm font-semibold leading-relaxed">
                      <RichStudyText text={item.question} />
                    </div>
                    {item.imageUrl && (
                      <div className="mt-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-white/10 flex flex-col items-center">
                        <img
                          src={item.imageUrl}
                          alt="Lược đồ minh họa"
                          className="max-h-60 w-auto object-contain rounded-lg shadow-sm"
                        />
                        <span className="mt-1 text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                          Lược đồ minh họa đi kèm câu hỏi
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* POLYMORPHIC REVIEW RENDERING */}
                {item.questionType === 'short_answer' ? (
                  <div className="space-y-3 ml-7">
                    <div className="p-3 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs">
                      <span className="font-semibold text-slate-700 dark:text-white/70 block mb-1">Bài làm của bạn:</span>
                      <p className="text-slate-900 dark:text-white whitespace-pre-line leading-relaxed">
                        {item.selectedAnswers || 'Chưa nhập câu trả lời'}
                      </p>
                    </div>

                    {item.feedback && (
                      <div className="p-3.5 rounded-xl bg-brand-50/70 dark:bg-brand-500/10 border border-brand-200 dark:border-brand-500/20 text-xs space-y-2.5">
                        <div className="flex items-center gap-1.5 text-brand-700 dark:text-brand-300 font-semibold">
                          <Sparkles size={14} className="text-brand-500" />
                          <span>Đánh giá chi tiết từ LLM-as-a-Judge:</span>
                        </div>
                        <p className="text-slate-800 dark:text-white/90 leading-relaxed font-sans">{item.feedback}</p>

                        {item.rubricScores && (
                          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-brand-200/60 dark:border-white/10 text-[11px]">
                            <div className="p-2 rounded-lg bg-white/80 dark:bg-white/5 border border-slate-200 dark:border-white/5">
                              <span className="text-slate-500 dark:text-white/40 block">Độ chính xác (40%)</span>
                              <span className="font-bold font-mono text-brand-600 dark:text-brand-400">{item.rubricScores.conceptualAccuracy || 0}/40</span>
                            </div>
                            <div className="p-2 rounded-lg bg-white/80 dark:bg-white/5 border border-slate-200 dark:border-white/5">
                              <span className="text-slate-500 dark:text-white/40 block">Ví dụ (30%)</span>
                              <span className="font-bold font-mono text-brand-600 dark:text-brand-400">{item.rubricScores.illustrativeExamples || 0}/30</span>
                            </div>
                            <div className="p-2 rounded-lg bg-white/80 dark:bg-white/5 border border-slate-200 dark:border-white/5">
                              <span className="text-slate-500 dark:text-white/40 block">Lập luận (30%)</span>
                              <span className="font-bold font-mono text-brand-600 dark:text-brand-400">{item.rubricScores.logicalReasoning || 0}/30</span>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ) : item.questionType === 'fill_blank' ? (
                  <div className="space-y-2 ml-7">
                    <div className="p-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 text-xs">
                      <span className="font-semibold text-slate-600 dark:text-white/60">Câu trả lời của bạn: </span>
                      <span className={`font-mono font-bold ${item.isCorrect ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
                        {item.selectedAnswers || item.selectedAnswer || '(Để trống)'}
                      </span>
                    </div>
                    <div className="p-2.5 rounded-xl border border-emerald-300 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10 text-xs">
                      <span className="font-semibold text-emerald-800 dark:text-emerald-300">Từ khóa được chấp nhận: </span>
                      <span className="font-mono text-emerald-700 dark:text-emerald-200">
                        {Array.isArray(item.correctAnswers) ? item.correctAnswers.join(', ') : item.explanation}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2 ml-7">
                    {item.options?.map((opt, oi) => {
                      const curChosen = Array.isArray(item.selectedAnswers)
                        ? item.selectedAnswers.includes(oi)
                        : item.selectedAnswer === oi
                      const curCorrect = item.questionType === 'multiple_choice'
                        ? (Array.isArray(item.correctAnswers) ? item.correctAnswers.includes(oi) : item.correctAnswer === oi)
                        : item.correctAnswer === oi

                      let rowCls = 'text-slate-600 dark:text-white/60 border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-white/[0.01]'
                      if (curCorrect) {
                        rowCls = 'text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10 font-medium'
                      } else if (curChosen && !curCorrect) {
                        rowCls = 'text-red-800 dark:text-red-300 border-red-300 dark:border-red-500/30 bg-red-50 dark:bg-red-500/10 line-through'
                      }

                      return (
                        <div
                          key={oi}
                          className={`text-xs p-2.5 rounded-xl border flex items-center justify-between gap-3 ${rowCls}`}
                        >
                          <div className="flex items-start gap-2">
                            <span className="font-mono font-bold w-4 shrink-0 mt-0.5">{String.fromCharCode(65 + oi)}.</span>
                            <RichStudyText text={opt} variant="inline" className="leading-snug" />
                          </div>
                          {curCorrect && (
                            <span className="badge bg-emerald-100 dark:bg-emerald-500/25 text-emerald-800 dark:text-emerald-300 text-[10px] py-0.5 font-semibold">
                              Đáp án đúng
                            </span>
                          )}
                          {curChosen && !curCorrect && (
                            <span className="badge bg-red-100 dark:bg-red-500/25 text-red-800 dark:text-red-300 text-[10px] py-0.5 font-semibold">
                              Bạn đã chọn
                            </span>
                          )}
                        </div>
                      )
                    })}
                  </div>
                )}

                {/* Explanation */}
                {item.explanation && (
                  <div className="mt-3 ml-7 p-3.5 rounded-xl bg-slate-100/80 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-xs text-slate-700 dark:text-white/80">
                    <div className="text-brand-600 dark:text-brand-400 font-bold mb-1.5">Giải thích chi tiết & Ghi nhớ:</div>
                    <RichStudyText text={item.explanation} variant="explanation" />
                  </div>
                )}

                {/* Socratic Tutor Trigger & Insight Box (Trụ cột 4) */}
                <div className="mt-3 ml-7 flex flex-col gap-2">
                  <div className="flex items-center">
                    <button
                      type="button"
                      onClick={() => handleSocraticExplain(item, originalIndex)}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-purple-500/10 hover:bg-purple-500/20 text-purple-600 dark:text-purple-400 border border-purple-500/25 flex items-center gap-1.5 transition-all shadow-sm"
                    >
                      {socraticLoading && activeSocraticIdx === originalIndex ? (
                        <Loader2 size={13} className="animate-spin text-purple-500" />
                      ) : (
                        <Sparkles size={13} className="text-purple-500 animate-pulse" />
                      )}
                      <span>
                        {activeSocraticIdx === originalIndex ? 'Ẩn phân tích Gia sư AI' : 'Gia sư AI Socratic (Gemini 3.5) phân tích'}
                      </span>
                    </button>
                  </div>

                  {activeSocraticIdx === originalIndex && socraticCache[originalIndex] && (
                    <div className="p-4 rounded-xl border border-purple-500/25 bg-gradient-to-br from-purple-50/70 to-indigo-50/70 dark:from-purple-950/20 dark:to-indigo-950/20 space-y-2.5 animate-in fade-in duration-200">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-purple-700 dark:text-purple-300 flex items-center gap-1.5">
                          <Sparkles size={14} /> Gia Sư AI Socratic · {socraticCache[originalIndex].concept}
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-500/15 text-purple-600 dark:text-purple-400">
                          Gemini 3.5
                        </span>
                      </div>
                      <p className="text-xs text-slate-700 dark:text-white/80 leading-relaxed">
                        <strong className="text-slate-900 dark:text-white">Phân tích lỗi sai / Bẫy tư duy: </strong>
                        {socraticCache[originalIndex].studentAnalysis}
                      </p>
                      <p className="text-xs text-slate-700 dark:text-white/80 leading-relaxed">
                        <strong className="text-emerald-600 dark:text-emerald-400">Bản chất kiến thức: </strong>
                        {socraticCache[originalIndex].correctAnalysis}
                      </p>
                      {socraticCache[originalIndex].socraticHint && (
                        <div className="p-2.5 rounded-lg bg-purple-500/10 border border-purple-500/15 text-xs text-purple-700 dark:text-purple-300 flex items-start gap-2">
                          <span className="font-bold">💡 Gợi ý tư duy:</span>
                          <span>{socraticCache[originalIndex].socraticHint}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )})}
          </div>
        </div>
      ) : null}

      {/* Bottom Navigation: BUTTON GROUPS & PROMINENT DONE ACTION */}
      <div className="flex flex-wrap items-center justify-center gap-3 mt-10 pt-6 border-t border-slate-200 dark:border-white/10">
        {!isProtected ? (
          <button
            type="button"
            onClick={() => navigate(`/quiz/play/${result?.quizId || result?.quiz?._id || result?.quiz?.id || ''}?mode=practice`)}
            className="btn-secondary flex items-center gap-2 text-sm py-2.5 px-4"
            title="Làm lại đề thi này ở chế độ Ôn tập có giải thích tức thì"
          >
            <RotateCcw size={15} />
            <span>Làm Lại Đề Này</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            className="btn-secondary flex items-center gap-2 text-sm py-2.5 px-4"
            title="Quay lại danh sách đề thi"
          >
            <RotateCcw size={15} />
            <span>Chọn Đề Thi Khác</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => navigate('/dashboard')}
          className="btn-primary flex items-center gap-2 text-sm py-2.5 px-6 bg-brand-600 hover:bg-brand-500 shadow-md shadow-brand-500/20"
          title="Hoàn tất xem kết quả và quay về trang chủ"
        >
          <LayoutDashboard size={15} />
          <span>Quay Về Bảng Điều Khiển</span>
        </button>

        <button
          type="button"
          onClick={() => navigate('/my-results')}
          className="btn-secondary flex items-center gap-2 text-sm py-2.5 px-4"
          title="Xem bảng lịch sử điểm số và tiến bộ cá nhân"
        >
          <Trophy size={15} />
          <span>Lịch Sử Bài Thi</span>
        </button>
      </div>
    </div>
  )
}
