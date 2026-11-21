import { useState, useEffect, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import api from '../api'
import Breadcrumbs from '../components/Breadcrumbs'
import {
  Coffee,
  Sparkles,
  ArrowRight,
  Code2,
  Layers,
  GraduationCap,
  Clock,
  HelpCircle,
  Lightbulb,
  CheckCircle2,
  Loader2,
  BookOpen,
  Shuffle,
  Target,
  Zap,
  RotateCcw,
  AlertCircle
} from 'lucide-react'

export default function QuickPractice() {
  const { user } = useAuth()
  const navigate = useNavigate()

  const [quizzes, setQuizzes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedTopic, setSelectedTopic] = useState('all')
  const [randomLoading, setRandomLoading] = useState(false)

  // Tải danh sách đề thi
  useEffect(() => {
    let isMounted = true
    setLoading(true)
    api.get('/quizzes')
      .then(res => {
        if (isMounted) {
          setQuizzes(res.data.quizzes || [])
        }
      })
      .catch(err => {
        if (isMounted) setError(err.message || 'Không thể tải danh sách đề ôn tập')
      })
      .finally(() => {
        if (isMounted) setLoading(false)
      })
    return () => { isMounted = false }
  }, [])

  // Phân loại đề ôn tập (ưu tiên đề có quizType = 'practice' hoặc có từ khóa ôn tập / .NET / QLDA / CNPM)
  const practiceQuizzes = useMemo(() => {
    return quizzes.filter(q => {
      const isPractice = q.quizType === 'practice' ||
        q.title?.toLowerCase().includes('ôn tập') ||
        q.title?.toLowerCase().includes('luyện tập') ||
        q.title?.toLowerCase().includes('thực hành') ||
        q.category?.toLowerCase().includes('.net') ||
        q.category?.toLowerCase().includes('quản lý dự án') ||
        q.category?.toLowerCase().includes('công nghệ phần mềm') ||
        q.isAdaptive
      return isPractice
    })
  }, [quizzes])

  // Lọc theo chủ đề được chọn
  const filteredQuizzes = useMemo(() => {
    return practiceQuizzes.filter(q => {
      if (selectedTopic === 'dotnet') {
        return q.title?.toLowerCase().includes('.net') || q.category?.toLowerCase().includes('.net') || q.category?.toLowerCase().includes('c#')
      }
      if (selectedTopic === 'qlda') {
        return q.title?.toLowerCase().includes('quản lý dự án') || q.category?.toLowerCase().includes('quản lý dự án') || q.category?.toLowerCase().includes('qldacntt')
      }
      if (selectedTopic === 'cnpm') {
        return q.title?.toLowerCase().includes('công nghệ phần mềm') || q.category?.toLowerCase().includes('phần mềm') || q.category?.toLowerCase().includes('software') || q.category?.toLowerCase().includes('architecture')
      }
      if (selectedTopic === 'cat') {
        return Boolean(q.isAdaptive) || q.title?.toLowerCase().includes('thích ứng') || q.title?.toLowerCase().includes('cat')
      }
      return true
    })
  }, [practiceQuizzes, selectedTopic])

  // Bắt đầu một đề ngẫu nhiên
  const handleStartRandom = () => {
    const pool = filteredQuizzes.length > 0 ? filteredQuizzes : practiceQuizzes
    if (pool.length === 0) {
      alert('Chưa có đề ôn tập nào trong hệ thống.')
      return
    }

    setRandomLoading(true)
    const randomQuiz = pool[Math.floor(Math.random() * pool.length)]
    const qId = randomQuiz._id || randomQuiz.id

    setTimeout(() => {
      if (randomQuiz.isAdaptive) {
        navigate(`/quiz/play/${qId}?adaptive=true`)
      } else {
        navigate(`/quiz/play/${qId}?mode=practice`)
      }
    }, 300)
  }

  // Vào đề cụ thể
  const handleStartQuiz = (quiz) => {
    const qId = quiz._id || quiz.id
    if (quiz.isAdaptive) {
      navigate(`/quiz/play/${qId}?adaptive=true`)
    } else {
      navigate(`/quiz/play/${qId}?mode=practice`)
    }
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6">
      {/* 1. Breadcrumbs */}
      <Breadcrumbs
        items={[
          { label: 'Trang chủ', to: '/dashboard' },
          { label: 'Ôn nhanh', current: true }
        ]}
      />

      {/* 2. Hero Banner: Khoảng nghỉ 5 phút có ích */}
      <div className="mb-8 overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-amber-500/10 via-orange-500/5 to-transparent p-6 sm:p-8 dark:border-white/10 dark:bg-white/[0.02]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="grid h-14 w-14 sm:h-16 sm:w-16 place-items-center rounded-2xl bg-amber-500 text-white shadow-md shrink-0">
              <Coffee size={32} />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30">
                  Micro-learning 5 Phút
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  Giải thích đáp án tức thì
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                Có 5 Phút Rảnh? Ôn Nhanh Củng Cố Kiến Thức
              </h1>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
                Tận dụng khoảng nghỉ ngắn giữa giờ để giải nhanh 5–10 câu trắc nghiệm. Hệ thống hiển thị ngay đáp án chuẩn và lời giải thích chuyên sâu sau mỗi câu để bạn ghi nhớ kiến thức lâu hơn.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={handleStartRandom}
              disabled={randomLoading || loading}
              className="btn-primary flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-bold bg-amber-600 hover:bg-amber-500 border-amber-600 shadow-sm transition-transform active:scale-95"
            >
              {randomLoading ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <Shuffle size={16} />
              )}
              <span>Ôn ngẫu nhiên ngay</span>
            </button>
          </div>
        </div>
      </div>

      {/* 3. Lựa chọn chuyên đề ôn tập (Category Pills) */}
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <button
          onClick={() => setSelectedTopic('all')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
            selectedTopic === 'all'
              ? 'bg-amber-500 text-white shadow-xs'
              : 'bg-white dark:bg-[var(--card-bg)] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/10 hover:border-amber-300'
          }`}
        >
          Tất cả chuyên đề ({practiceQuizzes.length})
        </button>

        <button
          onClick={() => setSelectedTopic('dotnet')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
            selectedTopic === 'dotnet'
              ? 'bg-purple-600 text-white shadow-xs'
              : 'bg-white dark:bg-[var(--card-bg)] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/10 hover:border-purple-300'
          }`}
        >
          <Code2 size={15} />
          <span>Lập trình .NET & C#</span>
        </button>

        <button
          onClick={() => setSelectedTopic('qlda')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
            selectedTopic === 'qlda'
              ? 'bg-sky-600 text-white shadow-xs'
              : 'bg-white dark:bg-[var(--card-bg)] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/10 hover:border-sky-300'
          }`}
        >
          <Target size={15} />
          <span>Quản lý Dự án CNTT</span>
        </button>

        <button
          onClick={() => setSelectedTopic('cnpm')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
            selectedTopic === 'cnpm'
              ? 'bg-emerald-600 text-white shadow-xs'
              : 'bg-white dark:bg-[var(--card-bg)] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/10 hover:border-emerald-300'
          }`}
        >
          <Layers size={15} />
          <span>Công nghệ Phần mềm & Kiến trúc</span>
        </button>

        <button
          onClick={() => setSelectedTopic('cat')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
            selectedTopic === 'cat'
              ? 'bg-rose-600 text-white shadow-xs'
              : 'bg-white dark:bg-[var(--card-bg)] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/10 hover:border-rose-300'
          }`}
        >
          <Zap size={15} />
          <span>Thích ứng Mini (CAT - Elo)</span>
        </button>
      </div>

      {/* 4. Danh sách đề ôn tập */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <Loader2 size={36} className="animate-spin text-amber-500 mb-3" />
          <p className="text-sm text-slate-500 dark:text-slate-400">Đang chọn lọc các bộ đề ôn nhanh 5 phút…</p>
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300">
          <AlertCircle size={32} className="mx-auto mb-2 text-red-500" />
          <p className="font-semibold text-base">{error}</p>
        </div>
      ) : filteredQuizzes.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-xs dark:border-white/10 dark:bg-[var(--card-bg)]">
          <Coffee size={44} className="mx-auto mb-3 text-slate-300 dark:text-white/20" />
          <h3 className="text-lg font-bold text-slate-800 dark:text-white">Chưa có đề ôn tập nào trong mục này</h3>
          <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            Hãy chuyển sang chuyên đề khác hoặc khám phá toàn bộ kho đề thi để chọn đề luyện tập.
          </p>
          <div className="mt-5">
            <Link to="/quizzes" className="btn-primary text-xs px-4 py-2">
              Khám phá toàn bộ kho đề
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredQuizzes.map((quiz, index) => {
            const qId = quiz._id || quiz.id
            const questionCount = quiz.questions?.length || quiz.questionCount || 0
            const isAdaptive = quiz.isAdaptive || quiz.title?.toLowerCase().includes('thích ứng')

            return (
              <div
                key={qId}
                className="group relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-amber-400 hover:shadow-md dark:border-white/10 dark:bg-[var(--card-bg)] dark:hover:border-amber-500"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="truncate max-w-[65%] text-xs font-bold text-amber-700 dark:text-amber-400">
                      {quiz.category || 'Ôn tập'}
                    </span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {isAdaptive ? (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300">
                          Thích ứng CAT
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
                          Ôn nhanh
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 group-hover:text-amber-600 transition-colors dark:text-white line-clamp-2">
                    {quiz.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {quiz.description || 'Bài ôn luyện trắc nghiệm với giải thích chi tiết cho từng câu.'}
                  </p>

                  <div className="mt-4 flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-white/5 pt-3">
                    <span className="flex items-center gap-1">
                      <BookOpen size={13} className="text-amber-500" />
                      <span>{questionCount} câu</span>
                    </span>
                    <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                      <Clock size={13} />
                      <span>Không giới hạn thời gian</span>
                    </span>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 dark:border-white/10 flex items-center justify-between gap-2">
                  <button
                    onClick={() => handleStartQuiz(quiz)}
                    className={`btn-primary text-xs py-2 px-4 flex items-center gap-1.5 rounded-xl font-bold ${
                      isAdaptive
                        ? 'bg-purple-600 hover:bg-purple-700 border-purple-600 text-white'
                        : 'bg-amber-600 hover:bg-amber-500 border-amber-600'
                    }`}
                  >
                    {isAdaptive ? <Sparkles size={13} /> : <Lightbulb size={13} />}
                    <span>{isAdaptive ? 'Khảo thí CAT' : 'Vào ôn ngay'}</span>
                    <ArrowRight size={13} />
                  </button>

                  <Link
                    to={`/quiz/play/${qId}`}
                    className="text-xs text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white px-2 py-1"
                  >
                    Xem trước
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
