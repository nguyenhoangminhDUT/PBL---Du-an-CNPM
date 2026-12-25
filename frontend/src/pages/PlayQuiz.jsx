import { useState, useEffect, useCallback, useMemo, useRef } from 'react'
import { useParams, useNavigate, useSearchParams } from 'react-router-dom'
import api from '../api'
import { useAuth } from '../context/AuthContext'
import KeyboardHelpModal from '../components/KeyboardHelpModal'
import RichStudyText from '../components/RichStudyText'
import { getSocket } from '../utils/socket'
import {
  Loader2,
  AlertCircle,
  XCircle,
  ChevronRight,
  ChevronLeft,
  Send,
  Clock,
  Flag,
  Maximize2,
  Minimize2,
  HelpCircle,
  CheckCircle2,
  LayoutGrid,
  Sparkles,
  ArrowRight,
  Coffee,
  Lock,
  KeyRound,
  AlertTriangle,
  ShieldAlert,
  ShieldCheck,
  SkipForward,
  PauseCircle,
  Move,
  GripVertical,
  Compass,
  BookOpen,
  ExternalLink,
  X,
  RefreshCw,
  Lightbulb,
  Check,
  Award
} from 'lucide-react'

function ProgressBar({ current, total, answeredCount }) {
  const progressPct = ((current + 1) / total) * 100
  const completionPct = Math.round((answeredCount / total) * 100)

  return (
    <div className="w-full">
      <div className="flex items-center justify-between text-xs text-slate-700 dark:text-white/70 mb-1.5 font-medium">
        <span>Tiến độ câu: <strong className="text-slate-900 dark:text-white font-mono font-bold">{current + 1}/{total}</strong></span>
        <span>Đã hoàn thành: <strong className="text-emerald-600 dark:text-emerald-400 font-mono font-bold">{completionPct}%</strong> ({answeredCount}/{total} câu)</span>
      </div>
      <div className="w-full bg-slate-200/90 dark:bg-white/10 rounded-full h-2.5 overflow-hidden relative shadow-inner">
        <div
          className="h-full rounded-full bg-brand-600 transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>
    </div>
  )
}

function TimerRing({ seconds, max = 30 }) {
  const pct = Math.max(0, Math.min(1, seconds / max))
  const r = 22
  const circ = 2 * Math.PI * r
  const dash = circ * pct
  const isUrgent = seconds <= 5
  const isWarning = seconds <= 10 && !isUrgent
  const color = isUrgent || isWarning ? 'var(--color-warning)' : 'var(--color-primary)'

  return (
    <div
      className="relative w-14 h-14 flex items-center justify-center flex-shrink-0 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 shadow-sm"
      title={`Thời gian còn lại: ${seconds}s`}
    >
      <svg className="-rotate-90 absolute inset-0 m-auto" width="48" height="48" viewBox="0 0 56 56">
        <circle cx="28" cy="28" r={r} fill="none" stroke="currentColor" className="text-slate-200 dark:text-white/10" strokeWidth="4" />
        <circle
          cx="28"
          cy="28"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="4"
          strokeDasharray={`${dash} ${circ}`}
          strokeLinecap="round"
          style={{ transition: 'stroke-dasharray 1s linear, stroke 0.3s' }}
        />
      </svg>
      <div className="text-center z-10 flex flex-col items-center">
        <span className={`font-mono font-bold text-base leading-none ${isUrgent ? 'text-amber-700 dark:text-amber-300 animate-pulse' : isWarning ? 'text-amber-700 dark:text-amber-300' : 'text-slate-900 dark:text-white'}`}>
          {seconds}
        </span>
        <span className="text-[9px] text-slate-500 dark:text-white/50 uppercase tracking-tighter mt-0.5 font-bold">giây</span>
      </div>
    </div>
  )
}

export default function PlayQuiz() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const { user } = useAuth()
  const isTeacherOrAdmin = user?.role === 'teacher' || user?.role === 'admin'

  // Chế độ Ôn tập (Practice Mode) vs Chế độ Thi thử (Exam Mode) vs Chế độ Thích ứng (Adaptive Mode)
  const initialIsPractice = searchParams.get('mode') === 'practice' || searchParams.get('practice') === 'true'
  const initialIsAdaptive = searchParams.get('mode') === 'adaptive' || searchParams.get('adaptive') === 'true'
  const [isPracticeMode, setIsPracticeMode] = useState(initialIsAdaptive ? false : initialIsPractice)
  const [practiceDifficulty, setPracticeDifficulty] = useState('all') // 'all' | 'easy' | 'medium' | 'hard'
  const [practiceTopic, setPracticeTopic] = useState('all') // 'all' | 'SE0'..'SE6' | 'PM1'..'PM5' | 'NET1'..'NET6'
  const [instantPracticeFeedback, setInstantPracticeFeedback] = useState(true)
  const [revealedMultiQuestions, setRevealedMultiQuestions] = useState({})

  const [quiz, setQuiz] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [submitError, setSubmitError] = useState('')
  const [restoredDraft, setRestoredDraft] = useState(false)

  // Phòng thi PIN & Lịch thi
  const [quizLocked, setQuizLocked] = useState(false)
  const [pinCodeInput, setPinCodeInput] = useState('')
  const [pinError, setPinError] = useState('')
  const [unlocking, setUnlocking] = useState(false)
  const [scheduledMessage, setScheduledMessage] = useState('')
  const [alreadySubmittedInfo, setAlreadySubmittedInfo] = useState(null)

  // Giám sát gian lận và ghi nhận thao tác rời tab (đồng bộ ngưỡng động từ Admin Settings)
  const MAX_ALLOWED_VIOLATIONS = Number(quiz?.cheatThreshold) > 0 ? Number(quiz.cheatThreshold) : 3
  const [tabSwitchCount, setTabSwitchCount] = useState(0)
  const [showTabWarningModal, setShowTabWarningModal] = useState(false)
  const [violationReason, setViolationReason] = useState('')
  const [isDisqualified, setIsDisqualified] = useState(false)
  const [disqualifiedCountdown, setDisqualifiedCountdown] = useState(3)
  const lastViolationTimeRef = useRef(0)
  const quizLoadedAtRef = useRef(Date.now())
  const isFullscreenRef = useRef(false)
  const lastViewportWidthRef = useRef(typeof window !== 'undefined' ? window.innerWidth : 1440)
  const tabSwitchCountRef = useRef(0)
  const isSubmittingRef = useRef(false)
  const doSubmitQuizRef = useRef(null)

  // Danh sách câu hỏi hiển thị sau khi áp dụng đảo thứ tự (Shuffle)
  const [displayQuestions, setDisplayQuestions] = useState([])
  const [restoredQuizId, setRestoredQuizId] = useState(null)
  const draftRequest = useRef(0)

  // State bài làm
  const [currentIdx, setCurrentIdx] = useState(0)
  const [answers, setAnswers] = useState([]) // mảng lưu index đáp án gốc
  const [flags, setFlags] = useState([]) // mảng lưu boolean câu nào được gắn cờ
  const [timeLeft, setTimeLeft] = useState(30)
  const [submitting, setSubmitting] = useState(false)
  const [startTime] = useState(Date.now())
  const sessionStartRef = useRef(Date.now())
  const elapsedOffsetRef = useRef(0)

  // Tùy chọn giao diện & trợ giúp
  const [isFocusMode, setIsFocusMode] = useState(false)
  const [showPalette, setShowPalette] = useState(true)
  const [showHelpModal, setShowHelpModal] = useState(false)
  const [showReviewModal, setShowReviewModal] = useState(false)
  const [showPauseModal, setShowPauseModal] = useState(false)
  const [microbreakMessage, setMicrobreakMessage] = useState(null)

  // BỐ CỤC MOVABLE PANELS: Bảng câu hỏi di động kéo thả tự do
  const [isFloatingPalette, setIsFloatingPalette] = useState(false)
  const [palettePos, setPalettePos] = useState({ x: 40, y: 160 })
  const isDraggingPaletteRef = useRef(false)
  const dragOffsetRef = useRef({ x: 0, y: 0 })

  // Nội dung kiến thức bổ trợ theo câu hỏi.
  const [showBranchModal, setShowBranchModal] = useState(false)

  // Trắc nghiệm Thích ứng (CAT - Computerized Adaptive Testing)
  const [isAdaptive, setIsAdaptive] = useState(false)
  const [adaptiveSession, setAdaptiveSession] = useState(null)
  const [adaptiveTheta, setAdaptiveTheta] = useState(1200)
  const [adaptiveStep, setAdaptiveStep] = useState(1)
  const [adaptiveDelta, setAdaptiveDelta] = useState(null)
  const [adaptiveSubmitting, setAdaptiveSubmitting] = useState(false)
  const [adaptiveHistory, setAdaptiveHistory] = useState([])

  // Gia sư Sư phạm AI Socratic (Gemini 3.5 - Trụ cột 4)
  const [socraticLoading, setSocraticLoading] = useState(false)
  const [socraticResult, setSocraticResult] = useState(null)
  const [showSocratic, setShowSocratic] = useState(false)

  const getProficiencyLabel = (theta) => {
    if (theta <= 1000) return 'Cơ bản (Beginner)'
    if (theta <= 1350) return 'Thông hiểu (Intermediate)'
    if (theta <= 1700) return 'Vận dụng (Advanced)'
    return 'Thành thạo (Expert)'
  }

  // Nhận sự kiện giám sát theo thời gian thực.
  const [securityNotice, setSecurityNotice] = useState('')
  const [isFullscreen, setIsFullscreen] = useState(false)
  const socketRef = useRef(null)

  // Khởi tạo kết nối Socket.io, tham gia phòng thi và lắng nghe lệnh cưỡng chế thu bài trực tiếp từ Giám thị
  useEffect(() => {
    const socket = getSocket()
    socketRef.current = socket
    const joinSession = () => {
      if (id) {
        socket.emit('join_quiz_session', { quizId: id })
      }
    }
    const handleForceSubmitCommand = (cmd = {}) => {
      if (String(cmd.quizId) !== String(id)) return
      if (user?.id && String(cmd.studentId) !== String(user.id)) return
      if (isSubmittingRef.current) return

      isSubmittingRef.current = true
      setQuizLocked(true)
      const draftKey = `pbl_quiz_draft_${id}_${user?.id || 'anon'}`
      try { localStorage.removeItem(draftKey) } catch {}

      if (cmd.resultId) {
        navigate(`/quiz/results/${cmd.resultId}`, {
          state: {
            quizTitle: cmd.quizTitle || quiz?.title,
            quizType: 'exam',
            isPractice: false,
            isDisqualified: Boolean(cmd.disqualify)
          }
        })
      } else if (doSubmitQuizRef.current) {
        isSubmittingRef.current = false
        doSubmitQuizRef.current(tabSwitchCountRef.current, Boolean(cmd.disqualify))
      }
    }

    joinSession()
    socket.on('connect', joinSession)
    socket.on('force_submit_command', handleForceSubmitCommand)
    return () => {
      socket.off('connect', joinSession)
      socket.off('force_submit_command', handleForceSubmitCommand)
    }
  }, [id, user?.id, navigate, quiz?.title])

  // Thông báo bảo mật tạm thời (Toast chống gian lận)
  const showSecurityNotice = useCallback((message) => {
    setSecurityNotice(message)
    setTimeout(() => {
      setSecurityNotice('')
    }, 3500)
  }, [])

  // Kiểm tra câu hỏi đã được làm hay chưa (đa hình theo loại câu hỏi)
  const isAnswerComplete = useCallback((val) => {
    if (val === null || val === undefined) return false
    if (Array.isArray(val)) return val.length > 0
    if (typeof val === 'string') return val.trim().length > 0
    return val !== -1
  }, [])

  // Kiểm tra tính chính xác của câu trả lời theo từng dạng câu hỏi (single_choice, multiple_choice, fill_blank)
  const isQuestionAnswerCorrect = useCallback((q, ans) => {
    if (!q || !isAnswerComplete(ans)) return false
    if (q.questionType === 'multiple_choice') {
      const chosen = (Array.isArray(ans) ? ans : [ans]).map(Number).sort((a, b) => a - b)
      const expected = (Array.isArray(q.correctAnswers) ? q.correctAnswers : [q.correctAnswer]).map(Number).sort((a, b) => a - b)
      return chosen.length === expected.length && chosen.every((v, idx) => v === expected[idx])
    }
    if (q.questionType === 'fill_blank') {
      const norm = (s) => String(s || '').trim().toLowerCase().replace(/\s+/g, ' ')
      const txt = norm(ans)
      const kws = Array.isArray(q.correctAnswers) ? q.correctAnswers.map(norm) : []
      return txt.length > 0 && kws.some(k => k.length > 0 && txt === k)
    }
    return ans === q.correctAnswer
  }, [isAnswerComplete])

  // Chuẩn hóa và đảo câu hỏi/đáp án (Shuffle Questions & Options — tôn trọng optionsMap từ Server Seed)
  const setupQuizQuestions = useCallback((qData) => {
    const rawQuestions = qData.questions || []
    let decorated = rawQuestions.map((q, qIndex) => {
      const rawOpts = (q.options || []).map((opt, oIndex) => {
        const text = typeof opt === 'string' ? opt : (opt.text || opt.optionText || '')
        const mappedOrigOptIdx = Array.isArray(q.optionsMap) && q.optionsMap[oIndex] !== undefined
          ? q.optionsMap[oIndex]
          : (typeof opt === 'object' && opt?.origOptIdx !== undefined ? opt.origOptIdx : oIndex)
        return { origOptIdx: mappedOrigOptIdx, text }
      })

      let finalOpts = [...rawOpts]
      // Nếu server chưa xáo trộn theo hạt giống seed
      if (qData.shuffleOptions && !qData.isSeededShuffled) {
        for (let i = finalOpts.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [finalOpts[i], finalOpts[j]] = [finalOpts[j], finalOpts[i]]
        }
      }

      const qType = q.questionType || q.question_type || 'single_choice'

      return {
        id: q.id || q._id,
        origQIdx: q.origQIdx !== undefined ? q.origQIdx : qIndex,
        questionText: q.questionText || q.question,
        questionType: qType,
        correctAnswers: q.correctAnswers || q.correct_answers,
        correctAnswer: q.correctAnswer !== undefined ? q.correctAnswer : (q.correct_answer_index !== undefined ? q.correct_answer_index : 0),
        explanation: q.explanation || '',
        topicName: q.topicName || q.topic_name || '',
        difficulty: q.difficulty || 'medium',
        difficultyRating: q.difficultyRating || 1200,
        timeLimitSeconds: q.timeLimitSeconds || q.timeLimit || 30,
        imageUrl: q.imageUrl || q.image_url || null,
        options: finalOpts
      }
    })

    if (qData.shuffleQuestions && !qData.isSeededShuffled) {
      for (let i = decorated.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [decorated[i], decorated[j]] = [decorated[j], decorated[i]]
      }
    }

    setDisplayQuestions(decorated)

    // Khởi tạo answers theo chỉ số câu hỏi gốc (origQIdx) và từng dạng câu hỏi
    const draftKey = `pbl_quiz_draft_${id}_${user?.id || 'anon'}`
    const rawCount = rawQuestions.length
    let initAnswers = new Array(rawCount).fill(-1)
    decorated.forEach((q, dIdx) => {
      const targetIdx = typeof q.origQIdx === 'number' && q.origQIdx >= 0 && q.origQIdx < rawCount ? q.origQIdx : dIdx
      const type = q.questionType || 'single_choice'
      if (type === 'multiple_choice') initAnswers[targetIdx] = []
      else if (type === 'fill_blank' || type === 'short_answer') initAnswers[targetIdx] = ''
      else initAnswers[targetIdx] = -1
    })
    let initFlags = new Array(decorated.length).fill(false)
    let initIdx = 0
    let localElapsed = 0

    // 1. Khôi phục từ localStorage (Fast local recovery)
    try {
      const saved = localStorage.getItem(draftKey)
      if (saved) {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed.answers) && parsed.answers.length === rawCount) {
          initAnswers = parsed.answers
          if (Array.isArray(parsed.flags) && parsed.flags.length === decorated.length) {
            initFlags = parsed.flags
          }
          if (typeof parsed.currentIdx === 'number' && parsed.currentIdx >= 0 && parsed.currentIdx < decorated.length) {
            initIdx = parsed.currentIdx
          }
          if (typeof parsed.elapsedSeconds === 'number' && parsed.elapsedSeconds > 0) {
            localElapsed = parsed.elapsedSeconds
          }
          setRestoredDraft(true)
        }
      }
    } catch (err) {
      console.warn('Không thể nạp bản lưu nháp từ localStorage:', err)
    }

    elapsedOffsetRef.current = localElapsed
    sessionStartRef.current = Date.now()
    if (qData.quizType !== 'practice' && !qData.isAdaptive && Number(qData.timeLimitMinutes) > 0) {
      const totalAllowed = Number(qData.timeLimitMinutes) * 60
      setTimeLeft(Math.max(1, totalAllowed - localElapsed))
    }

    setAnswers(initAnswers)
    setFlags(initFlags)
    setCurrentIdx(initIdx)

    // 2. Đồng bộ khôi phục bản nháp từ Server (Server-Side Draft Persistence — hỗ trợ cả snake_case từ PostgreSQL)
    const request = ++draftRequest.current
    setRestoredQuizId(null)
    api.get(`/results/draft/${id}`, { timeout: 10000 })
      .then(res => {
        if (request !== draftRequest.current) return
        if (res.data?.success && res.data.draft) {
          const sDraft = res.data.draft
          const serverIdx = sDraft.current_idx ?? sDraft.currentIdx
          const serverTabCount = Number(sDraft.tab_switch_count ?? sDraft.tabSwitchCount ?? 0)
          const serverElapsed = Number(sDraft.elapsed_seconds ?? sDraft.elapsedSeconds ?? 0)

          if (serverTabCount > 0) {
            setTabSwitchCount(prev => Math.max(prev, serverTabCount))
            tabSwitchCountRef.current = Math.max(tabSwitchCountRef.current, serverTabCount)
          }
          if (serverElapsed > elapsedOffsetRef.current) {
            elapsedOffsetRef.current = serverElapsed
            sessionStartRef.current = Date.now()
            if (qData.quizType !== 'practice' && !qData.isAdaptive && Number(qData.timeLimitMinutes) > 0) {
              const totalAllowed = Number(qData.timeLimitMinutes) * 60
              setTimeLeft(Math.max(0, totalAllowed - serverElapsed))
            }
          }

          if (Array.isArray(sDraft.answers) && sDraft.answers.length === rawCount) {
            setAnswers(sDraft.answers)
            if (Array.isArray(sDraft.flags) && sDraft.flags.length === decorated.length) {
              setFlags(sDraft.flags)
            }
            if (typeof serverIdx === 'number' && serverIdx >= 0 && serverIdx < decorated.length) {
              setCurrentIdx(serverIdx)
            }
            setRestoredDraft(true)
          }
        }
      })
      .catch(() => {
        // Dùng bản nháp cục bộ khi mất kết nối.
      })
      .finally(() => {
        if (request === draftRequest.current) setRestoredQuizId(id)
      })
  }, [id, user?.id])

  // Gia sư Sư phạm AI Socratic (Gemini 3.5 - Trụ cột 4)
  const askSocraticTutor = async () => {
    const q = displayQuestions[currentIdx]
    if (!q) return
    const qText = q.questionText || q.question || ''
    const chosenVal = answers[q.origQIdx]
    setSocraticLoading(true)
    setShowSocratic(true)
    try {
      const res = await api.post('/ai/socratic-explain', {
        quizId: id,
        question: qText,
        chosenAnswer: chosenVal,
        correctAnswer: q.correctAnswer,
        options: (q.options || []).map(o => typeof o === 'string' ? o : o.text),
        topic: quiz?.title || 'Kiến thức chuyên môn',
        difficulty: quiz?.difficulty || 'medium'
      })
      if (res.data?.data) {
        setSocraticResult(res.data.data)
      }
    } catch (err) {
      console.warn('Lỗi gọi Gia sư AI Socratic:', err)
      setSocraticResult({
        concept: 'Khái niệm trọng tâm của câu hỏi',
        isCorrect: chosenVal === q.correctAnswer,
        studentAnalysis: 'Bạn cần chú ý đối chiếu với định nghĩa lý thuyết cốt lõi để tránh các phương án gây nhiễu.',
        correctAnalysis: q.explanation || 'Đáp án đúng dựa trên kiến thức chuẩn của học phần.',
        socraticHint: 'Ghi nhớ từ khóa quan trọng và suy luận theo phương pháp loại trừ.'
      })
    } finally {
      setSocraticLoading(false)
    }
  }

  // Tải thông tin đề thi (hỗ trợ nhập mã PIN và chế độ Ôn tập)
  const loadQuiz = useCallback(async (pinCode = '', practiceModeOverride = isPracticeMode) => {
    setLoading(true)
    setError('')
    setPinError('')
    try {
      const modeParam = practiceModeOverride ? 'mode=practice' : 'mode=exam'
      const pinParam = pinCode ? `accessCode=${encodeURIComponent(pinCode)}` : ''
      const qParams = [modeParam, pinParam].filter(Boolean).join('&')
      const url = `/quizzes/${id}${qParams ? `?${qParams}` : ''}`
      const r = await api.get(url)
      const qData = r.data.quiz

      setQuiz(qData)

      // Phân tách dứt khoát theo loại đề:
      // Nếu là đề thi chính thức (exam), TUYỆT ĐỐI không bật ôn tập để chống lộ đề
      const isActuallyPractice = qData.quizType === 'practice'
      setIsPracticeMode(isActuallyPractice)

      if (qData.alreadySubmitted) {
        setAlreadySubmittedInfo({
          message: qData.message || 'Bạn đã hoàn thành và nộp bài kỳ thi chính thức này.',
          existingResultId: qData.existingResultId || null,
          isDisqualified: Boolean(qData.isDisqualified)
        })
        return
      }
      setAlreadySubmittedInfo(null)

      if (qData.isLocked || qData.requireAccessCode) {
        setQuizLocked(true)
        if (pinCode) {
          setPinError('Mã PIN phòng thi không chính xác! Vui lòng kiểm tra lại với Giảng viên.')
        }
        return
      }

      if (qData.isNotStarted) {
        setScheduledMessage(qData.message || 'Kỳ thi chưa mở theo lịch trình.')
        return
      }

      if (qData.isEnded) {
        setScheduledMessage(qData.message || 'Kỳ thi đã kết thúc theo lịch trình.')
        return
      }

      // Nếu người dùng chủ động yêu cầu ôn tập (?mode=practice), tôn trọng chế độ ôn tập
      const isAdaptiveQuiz = Boolean(initialIsAdaptive || (qData.isAdaptive && !initialIsPractice))

      if (isAdaptiveQuiz) {
        setIsAdaptive(true)
        setIsPracticeMode(false) // Đang thi thích ứng (CAT): Tuyệt đối không bật chế độ ôn tập để bảo mật phòng thi
        setQuizLocked(false)
        setScheduledMessage('')
        try {
          const startRes = await api.post('/adaptive/start', {
            quizId: id,
            accessCode: pinCode
          })
          const adaptiveData = startRes.data.data
          setAdaptiveSession(adaptiveData.session)
          setAdaptiveTheta(adaptiveData.session?.currentTheta || 1200)
          setAdaptiveStep(adaptiveData.session?.currentStep || 1)
          setAdaptiveHistory(adaptiveData.session?.history || [])
          if (adaptiveData.currentQuestion) {
            setupQuizQuestions({
              ...qData,
              questions: [adaptiveData.currentQuestion]
            })
          }
        } catch (err) {
          setError(err.message || 'Không thể khởi động phiên thi thích ứng')
        }
        return
      }

      setQuizLocked(false)
      setScheduledMessage('')
      setupQuizQuestions(qData)
    } catch (e) {
      setError(e.message || 'Lỗi khi tải đề thi')
    } finally {
      setLoading(false)
      setUnlocking(false)
      quizLoadedAtRef.current = Date.now()
      lastViewportWidthRef.current = typeof window !== 'undefined' ? window.innerWidth : 1440
    }
  }, [id, setupQuizQuestions])

  // Nộp câu trả lời thích ứng từng bước (Question-by-Question CAT loop)
  const submitAdaptiveStep = useCallback(async () => {
    if (!adaptiveSession) return
    const activeQ = displayQuestions[0]
    if (!activeQ) return
    const curAns = answers[activeQ.origQIdx]
    const isAnswered = isAnswerComplete(curAns)
    if (!isAnswered) {
      alert('Vui lòng chọn hoặc nhập câu trả lời trước khi chuyển sang câu thích ứng kế tiếp!')
      return
    }

    setAdaptiveSubmitting(true)
    try {
      const activeTimeLimit = activeQ.timeLimitSeconds || 30
      const timeTaken = Math.max(1, activeTimeLimit - timeLeft)
      const res = await api.post('/adaptive/answer', {
        sessionId: adaptiveSession.id,
        questionId: activeQ.id,
        selectedAnswer: curAns,
        timeTaken,
        tabSwitchCount
      })

      const data = res.data.data
      const delta = data.stepResult?.delta ?? 0
      setAdaptiveDelta(delta)

      // Bảo toàn đề thi: Không tiết lộ đúng/sai ngay lập tức, chỉ ghi nhận câu trả lời
      showSecurityNotice('✓ Đã ghi nhận câu trả lời. Hệ thống đang điều phối câu hỏi thích ứng tiếp theo...')

      if (data.completed) {
        // Hoàn tất bài thi thích ứng
        navigate(`/quiz/results/${data.resultId}`, {
          state: {
            result: data.summary,
            quizTitle: quiz?.title,
            quizCategory: quiz?.category,
            isAdaptive: true
          }
        })
        return
      }

      // Chưa kết thúc: Sang câu thích ứng tiếp theo
      setAdaptiveTheta(data.currentTheta)
      setAdaptiveStep(data.currentStep)
      setAdaptiveSession(prev => ({
        ...prev,
        currentTheta: data.currentTheta,
        currentStep: data.currentStep,
        history: [...(prev.history || []), data.stepResult]
      }))
      setAdaptiveHistory(prev => [...prev, data.stepResult])

      setupQuizQuestions({
        ...quiz,
        questions: [data.nextQuestion]
      })
      setCurrentIdx(0)
      setTimeLeft(data.nextQuestion?.timeLimit || data.nextQuestion?.timeLimitSeconds || 30)
    } catch (err) {
      alert(err.message || 'Lỗi khi gửi câu trả lời thích ứng')
    } finally {
      setAdaptiveSubmitting(false)
    }
  }, [adaptiveSession, displayQuestions, answers, isAnswerComplete, timeLeft, tabSwitchCount, navigate, quiz, setupQuizQuestions, showSecurityNotice])

  useEffect(() => {
    loadQuiz()
  }, [loadQuiz])

  // Giám sát chống gian lận: Lắng nghe sự kiện rời màn hình thi, mở Extension & Phát sự kiện qua Socket.io
  const handleViolation = useCallback((reason = 'tab_switch') => {
    if (isPracticeMode) return // Chế độ ôn tập: cho phép tự do tra cứu, không phạt gian lận
    if (isSubmittingRef.current) return // Đang trong quá trình nộp bài thì không ghi nhận thêm

    const now = Date.now()
    // Thời gian ổn định trang lúc mới mở đề (1.5 giây)
    if (!quizLoadedAtRef.current || now - quizLoadedAtRef.current < 1500) return

    if (now - lastViolationTimeRef.current < 1200) return // chống ghi nhận trùng cùng một thao tác
    lastViolationTimeRef.current = now

    setViolationReason(reason)
    setTabSwitchCount(prev => {
      const next = prev + 1
      tabSwitchCountRef.current = next

      const isOverLimit = next > MAX_ALLOWED_VIOLATIONS

      // BẮN SỰ KIỆN WEBSOCKET + ĐỒNG BỘ HTTP NGAY LẬP TỨC VỀ HỆ THỐNG GIÁM SÁT (Live + Persisted Monitoring)
      const violationPayload = {
        quizId: id,
        quizTitle: quiz?.title || 'Bài kiểm tra',
        studentId: user?.id,
        studentName: user?.name || 'Thí sinh',
        studentEmail: user?.email || '',
        tabSwitchCount: next,
        reason,
        isDisqualified: isOverLimit
      }
      if (socketRef.current) {
        socketRef.current.emit('student_tab_switch', violationPayload)
      }
      api.post('/results/proctoring-event', {
        ...violationPayload,
        currentIdx,
        elapsedSeconds: Math.round((Date.now() - startTime) / 1000)
      }).catch(() => {})

      // XỬ LÝ KHI VI PHẠM QUÁ 3 LẦN: DỪNG BÀI THI & TỰ ĐỘNG NỘP
      if (isOverLimit) {
        setQuizLocked(true) // Dừng bài thi lập tức, khóa mọi thao tác
        setIsDisqualified(true)
        setShowTabWarningModal(false) // Đóng modal cảnh báo thường

        // Đếm ngược 3 giây và tự động nộp bài
        let countdown = 3
        setDisqualifiedCountdown(countdown)
        const timer = setInterval(() => {
          countdown -= 1
          setDisqualifiedCountdown(countdown)
          if (countdown <= 0) {
            clearInterval(timer)
            if (doSubmitQuizRef.current) {
              doSubmitQuizRef.current(next, true)
            }
          }
        }, 1000)
      } else {
        setShowTabWarningModal(true)
      }

      return next
    })
  }, [id, quiz?.title, user?.id, user?.name, user?.email, isPracticeMode, MAX_ALLOWED_VIOLATIONS, currentIdx, startTime])

  const isAwayFromExamRef = useRef(false)
  const blurVerifyTimerRef = useRef(null)

  // Lớp 1: Bắt mọi hành vi rời trang thi bằng chuột (mở/chuyển tab, bấm ra ngoài), vuốt 3 ngón chuyển màn hình hoặc bấm mở Popup Extension
  useEffect(() => {
    if (isPracticeMode || !quiz || quizLocked || loading || submitting || scheduledMessage) return

    const clearPendingBlur = () => {
      if (blurVerifyTimerRef.current) {
        clearTimeout(blurVerifyTimerRef.current)
        blurVerifyTimerRef.current = null
      }
    }

    const onVisibilityChange = () => {
      if (document.hidden || document.visibilityState === 'hidden') {
        clearPendingBlur()
        if (!isAwayFromExamRef.current) {
          isAwayFromExamRef.current = true
          handleViolation('tab_hidden')
        }
      } else if (document.hasFocus()) {
        isAwayFromExamRef.current = false
      }
    }

    const triggerFocusLossCheck = () => {
      clearPendingBlur()
      blurVerifyTimerRef.current = setTimeout(() => {
        blurVerifyTimerRef.current = null
        if (document.hidden || document.visibilityState === 'hidden') {
          if (!isAwayFromExamRef.current) {
            isAwayFromExamRef.current = true
            handleViolation('tab_hidden')
          }
          return
        }
        // Khi vuốt 3 ngón sang Desktop/App khác, click chuột ra ngoài hoặc bấm icon Extension trên thanh công cụ trình duyệt:
        // document.visibilityState vẫn là 'visible' nhưng document.hasFocus() chuyển sang false
        if (!document.hasFocus() && !isAwayFromExamRef.current) {
          isAwayFromExamRef.current = true
          const activeTag = document.activeElement?.tagName
          handleViolation(activeTag === 'IFRAME' ? 'extension_iframe_click' : 'toolbar_extension_access')
        }
      }, 250)
    }

    const onFocus = () => {
      clearPendingBlur()
      if (!document.hidden && document.visibilityState === 'visible') {
        isAwayFromExamRef.current = false
      }
    }

    // Bộ canh gác định kỳ 600ms để bắt chắc chắn trường hợp macOS Fullscreen vuốt 3 ngón sang Space khác hoặc mở Popup Extension
    const focusWatchdog = setInterval(() => {
      if (document.hidden || document.visibilityState === 'hidden') {
        if (!isAwayFromExamRef.current) {
          isAwayFromExamRef.current = true
          handleViolation('tab_hidden')
        }
      } else if (!document.hasFocus()) {
        if (!isAwayFromExamRef.current && !blurVerifyTimerRef.current) {
          triggerFocusLossCheck()
        }
      } else {
        isAwayFromExamRef.current = false
      }
    }, 600)

    document.addEventListener('visibilitychange', onVisibilityChange)
    window.addEventListener('pagehide', onVisibilityChange)
    window.addEventListener('blur', triggerFocusLossCheck)
    window.addEventListener('focus', onFocus)

    return () => {
      clearPendingBlur()
      clearInterval(focusWatchdog)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      window.removeEventListener('pagehide', onVisibilityChange)
      window.removeEventListener('blur', triggerFocusLossCheck)
      window.removeEventListener('focus', onFocus)
    }
  }, [quiz, quizLocked, loading, submitting, scheduledMessage, handleViolation, isPracticeMode])

  // Lớp 2: Phát hiện, gỡ bỏ và cảnh báo ngay khi Tiện ích mở rộng (Extension / AI Sidebar / Iframe) chèn vào DOM trang thi
  useEffect(() => {
    if (isPracticeMode || !quiz || quizLocked || loading || submitting || scheduledMessage) return

    const aiCheatSelectors = [
      '#monica-sidebar', '#monica-content-root', 'monica-widget',
      '#sider-sidebar', 'sider-chatgpt', '#chatgpt-sidebar',
      '#harpa-app', '.ai-solver-panel', '#merlin-sidebar', 'merlin-component',
      '#USE_CHAT_GPT_AI_ROOT', '[id*="maxai"]', '[id*="ai-assistant-sidebar"]',
      '[id*="ai-solver"]', '[class*="ai-solver"]',
      'iframe[src^="chrome-extension://"]', 'iframe[src^="moz-extension://"]',
      '[src^="chrome-extension://"]', '[data-extension-id]',
      '#gtx-trans', '.goog-te-banner-frame'
    ]
    const combinedSelector = aiCheatSelectors.join(', ')

    const scanAndBlockExtensions = () => {
      let detected = false
      const matches = document.querySelectorAll(combinedSelector)
      matches.forEach(el => {
        detected = true
        try { el.remove() } catch {}
      })

      // Kiểm tra các phần tử lạ cố tình chèn trực tiếp vào body bên ngoài #root có shadowRoot (đặc trưng của AI Extension)
      Array.from(document.body?.children || []).forEach(child => {
        if (child.id === 'root' || child.tagName === 'SCRIPT' || child.tagName === 'LINK' || child.tagName === 'STYLE') return
        const tag = (child.tagName || '').toLowerCase()
        const idCls = `${child.id || ''} ${typeof child.className === 'string' ? child.className : ''}`.toLowerCase()
        if (
          tag.includes('-') ||
          Boolean(child.shadowRoot) ||
          /(monica|sider|merlin|harpa|copilot|chatgpt|extension|translate|solver)/i.test(idCls)
        ) {
          detected = true
          try { child.remove() } catch {}
        }
      })

      if (detected) {
        handleViolation('extension_injected')
        showSecurityNotice('Đã phát hiện và chặn tiện ích mở rộng (Extension) can thiệp vào trang thi!')
      }
    }

    scanAndBlockExtensions()
    const observer = new MutationObserver(() => {
      scanAndBlockExtensions()
    })
    if (document.body) {
      observer.observe(document.body, { childList: true, subtree: true })
    }
    const domScanInterval = setInterval(scanAndBlockExtensions, 1500)

    return () => {
      observer.disconnect()
      clearInterval(domScanInterval)
    }
  }, [quiz, quizLocked, loading, submitting, scheduledMessage, isPracticeMode, handleViolation, showSecurityNotice])

  // Lớp 5: Vô hiệu hóa bôi đen văn bản (Chặn Extension AI đọc đề thi)
  useEffect(() => {
    if (isPracticeMode || !quiz || quizLocked || loading || submitting || scheduledMessage) return

    const clearSelection = () => {
      const sel = window.getSelection()
      if (sel && sel.toString().trim().length > 0) {
        sel.removeAllRanges()
      }
    }

    document.addEventListener('selectionchange', clearSelection)
    document.addEventListener('mouseup', clearSelection)

    return () => {
      document.removeEventListener('selectionchange', clearSelection)
      document.removeEventListener('mouseup', clearSelection)
    }
  }, [quiz, quizLocked, loading, submitting, scheduledMessage, isPracticeMode])

  // Lớp 6: CHỐNG GIAN LẬN NÂNG CAO (Chặn phím tắt Sidebar, DevTools, chuột phải, Toàn màn hình)
  useEffect(() => {
    if (isPracticeMode || !quiz || quizLocked || loading || submitting || scheduledMessage) return

    // 1. Chặn hoàn toàn chuột phải (Context menu)
    const handleContextMenu = (e) => {
      e.preventDefault()
      showSecurityNotice('Chuột phải đã bị vô hiệu hóa trong phòng thi để đảm bảo tính công bằng.')
    }

    // 2. Chặn sao chép, cắt, dán văn bản
    const handleCopyPaste = (e) => {
      e.preventDefault()
      showSecurityNotice('Thao tác sao chép, cắt và dán bị chặn trong bài thi.')
    }

    // 3. Chặn phím tắt mở Sidebar, Side Panel, DevTools, Print/Save
    const handleSecurityKeyCombinations = (e) => {
      const keyLower = e.key.toLowerCase()

      // Bắt mọi tổ hợp phím tắt mở Chrome Side Panel, Edge Copilot Sidebar, Monica, Sider, Harpa
      const isSidebarCombo =
        // Chrome Side Panel: Cmd + Option + B (Mac) / Alt + Shift + B / Ctrl + Option + B
        ((e.ctrlKey || e.metaKey) && e.altKey) ||
        // Edge Copilot Sidebar: Ctrl + Shift + . (hoặc Cmd + Shift + .)
        ((e.ctrlKey || e.metaKey) && e.shiftKey && ['.', 'b', 'e', 's', 'm', 'p', 'i', 'j', 'c'].includes(keyLower)) ||
        // Extension hotkeys: Alt + S, Alt + A, Alt + C, Alt + M, Alt + E
        (e.altKey && ['a', 's', 'c', 'm', 'b', 'e', 'q', 'w'].includes(keyLower)) ||
        // Hotkeys phổ biến: Cmd + M, Cmd + B, Cmd + J
        ((e.ctrlKey || e.metaKey) && ['m', 'b', 'j', 'e', 'k'].includes(keyLower))

      if (isSidebarCombo) {
        e.preventDefault()
        e.stopPropagation()
        handleViolation('sidebar_shortcut_blocked')
        showSecurityNotice('Phím tắt mở bảng điều khiển phụ đã bị vô hiệu hóa.')
        return
      }

      // F12
      if (e.key === 'F12') {
        e.preventDefault()
        showSecurityNotice('Phím F12 đã bị vô hiệu hóa trong phòng thi.')
        return
      }

      // View Source (Ctrl/Cmd + U)
      if ((e.ctrlKey || e.metaKey) && (keyLower === 'u')) {
        e.preventDefault()
        showSecurityNotice('Thao tác xem mã nguồn đã bị vô hiệu hóa trong phòng thi.')
        return
      }

      // Print / Save (Ctrl/Cmd + P, S)
      if ((e.ctrlKey || e.metaKey) && ['p', 's'].includes(keyLower)) {
        e.preventDefault()
        showSecurityNotice('Phím tắt in và lưu trang đã bị vô hiệu hóa.')
        return
      }

      // Copy/Paste (Ctrl/Cmd + C, V, X) ngoài ô nhập liệu
      if ((e.ctrlKey || e.metaKey) && ['c', 'v', 'x'].includes(keyLower)) {
        if (!['INPUT', 'TEXTAREA'].includes(e.target.tagName)) {
          e.preventDefault()
          showSecurityNotice('Không thể sao chép nội dung bài thi.')
        }
      }
    }

    // 4. Phát hiện thoát toàn màn hình (sử dụng isFullscreenRef để tránh stale closure)
    const handleFullscreenChange = () => {
      const isFull = !!document.fullscreenElement
      setIsFullscreen(isFull)
      if (!isFull && isFullscreenRef.current) {
        handleViolation('exit_fullscreen')
      }
      isFullscreenRef.current = isFull
    }

    document.addEventListener('contextmenu', handleContextMenu)
    document.addEventListener('copy', handleCopyPaste)
    document.addEventListener('paste', handleCopyPaste)
    document.addEventListener('cut', handleCopyPaste)
    window.addEventListener('keydown', handleSecurityKeyCombinations, true) // capture phase để bắt trước browser
    document.addEventListener('fullscreenchange', handleFullscreenChange)

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu)
      document.removeEventListener('copy', handleCopyPaste)
      document.removeEventListener('paste', handleCopyPaste)
      document.removeEventListener('cut', handleCopyPaste)
      window.removeEventListener('keydown', handleSecurityKeyCombinations, true)
      document.removeEventListener('fullscreenchange', handleFullscreenChange)
    }
  }, [quiz, quizLocked, loading, submitting, scheduledMessage, handleViolation, showSecurityNotice, isPracticeMode])

  // Lớp 7: Giám sát kích thước Viewport (Bắt biến động mở Side Panel của Chrome/Edge hoặc Chia đôi màn hình)
  useEffect(() => {
    if (isPracticeMode || !quiz || quizLocked || loading || submitting || scheduledMessage) return

    const handleResize = () => {
      const now = Date.now()
      if (!quizLoadedAtRef.current || now - quizLoadedAtRef.current < 1500) {
        lastViewportWidthRef.current = window.innerWidth
        return
      }

      const currentWidth = window.innerWidth
      const widthShrink = lastViewportWidthRef.current - currentWidth

      // Khi mở Side Panel của Chrome/Edge hoặc Extension Sidebar, bề ngang trang bị thu hẹp đột ngột >= 140px (kể cả khi đang bật toàn màn hình)
      if (widthShrink >= 140 && document.visibilityState === 'visible') {
        handleViolation('sidebar_opened_violation')
      }
      lastViewportWidthRef.current = currentWidth
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [quiz, quizLocked, loading, submitting, scheduledMessage, handleViolation, isPracticeMode])

  // Chuyển đổi chế độ toàn màn hình có bảo vệ
  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen()
        setIsFullscreen(true)
        isFullscreenRef.current = true
      } else {
        await document.exitFullscreen()
        setIsFullscreen(false)
        isFullscreenRef.current = false
      }
    } catch (err) {
      console.warn('Lỗi toàn màn hình:', err)
    }
  }

  // MOVABLE PANELS: Xử lý kéo thả di chuyển bảng câu hỏi nổi tự do
  const handlePaletteDragStart = (e) => {
    isDraggingPaletteRef.current = true
    dragOffsetRef.current = {
      x: e.clientX - palettePos.x,
      y: e.clientY - palettePos.y
    }
  }

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDraggingPaletteRef.current) return
      const nextX = Math.max(10, Math.min(window.innerWidth - 300, e.clientX - dragOffsetRef.current.x))
      const nextY = Math.max(10, Math.min(window.innerHeight - 200, e.clientY - dragOffsetRef.current.y))
      setPalettePos({ x: nextX, y: nextY })
    }

    const handleMouseUp = () => {
      isDraggingPaletteRef.current = false
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [])

  // Tự động lưu tiến độ vào localStorage & Đồng bộ Heartbeat Server-side Draft
  useEffect(() => {
    if (!quiz || loading || submitting || quizLocked || scheduledMessage || alreadySubmittedInfo) return
    const draftKey = `pbl_quiz_draft_${id}_${user?.id || 'anon'}`
    const currentElapsed = elapsedOffsetRef.current + Math.max(0, Math.round((Date.now() - sessionStartRef.current) / 1000))
    try {
      localStorage.setItem(draftKey, JSON.stringify({
        quizId: id,
        answers,
        flags,
        currentIdx,
        elapsedSeconds: currentElapsed,
        updatedAt: Date.now()
      }))
    } catch (err) {
      console.warn('Lỗi autosave localStorage:', err)
    }
  }, [answers, flags, currentIdx, id, user?.id, quiz, loading, submitting, quizLocked, scheduledMessage, alreadySubmittedInfo])

  // Lưu sau khi ngừng chỉnh sửa 3 giây, đồng thời duy trì tín hiệu mỗi 15 giây
  // kể cả khi thí sinh chuyển câu liên tục. Chờ khôi phục xong mới gửi bản nháp.
  const canSyncDraft = restoredQuizId === id && String(quiz?.id || quiz?._id) === id &&
    displayQuestions.length > 0 && !loading && !error && !submitting && !quizLocked &&
    !scheduledMessage && !alreadySubmittedInfo
  const draftSnapshot = useRef(null)
  const sendHeartbeat = useCallback(() => {
    if (!draftSnapshot.current || isSubmittingRef.current) return
    const currentElapsed = elapsedOffsetRef.current + Math.max(0, Math.round((Date.now() - sessionStartRef.current) / 1000))
    api.post('/results/draft', {
      quizId: id,
      ...draftSnapshot.current,
      elapsedSeconds: currentElapsed,
      tabSwitchCount: tabSwitchCountRef.current
    }).catch(() => {
      // Lần đồng bộ tiếp theo sẽ gửi lại bản mới nhất.
    })
  }, [id])

  useEffect(() => {
    if (!canSyncDraft) return
    draftSnapshot.current = { answers, flags, currentIdx }
    const timer = setTimeout(sendHeartbeat, 3000)
    return () => clearTimeout(timer)
  }, [canSyncDraft, answers, flags, currentIdx, tabSwitchCount, sendHeartbeat])

  useEffect(() => {
    if (!canSyncDraft) return
    const timer = setInterval(sendHeartbeat, 15000)
    return () => clearInterval(timer)
  }, [canSyncDraft, sendHeartbeat])

  // Thống kê số câu theo độ khó & danh sách chương có trong bộ đề ôn tập
  const practiceMeta = useMemo(() => {
    const counts = { all: displayQuestions.length, hard: 0, medium: 0, easy: 0 }
    const chapterOrder = [
      'SE0', 'SE1', 'SE2', 'SE3A', 'SE3B', 'SE4', 'SE5', 'SE6',
      'PM1', 'PM2', 'PM3', 'PM4', 'PM5',
      'NET1', 'NET2', 'NET3', 'NET4', 'NET5', 'NET6'
    ]
    const chapterCounts = {}
    displayQuestions.forEach(q => {
      const d = q.difficulty || 'medium'
      if (counts[d] !== undefined) counts[d]++
      const tUpper = String(q.topicName || '').toUpperCase()
      const matched = chapterOrder.find(code => tUpper.startsWith(`${code}:`) || tUpper === code)
      if (matched) {
        chapterCounts[matched] = (chapterCounts[matched] || 0) + 1
      }
    })
    const chapters = chapterOrder.filter(c => chapterCounts[c] > 0).map(c => ({ code: c, count: chapterCounts[c] }))
    return { counts, chapters }
  }, [displayQuestions])

  // Lọc câu hỏi trong Chế độ Ôn tập (Practice Mode) — giữ nguyên thứ tự ưu tiên Khó -> Vừa -> Dễ
  const activeQuestions = useMemo(() => {
    if (!isPracticeMode) return displayQuestions
    return displayQuestions.filter(q => {
      if (practiceDifficulty !== 'all' && q.difficulty !== practiceDifficulty) {
        return false
      }
      if (practiceTopic !== 'all') {
        const tUpper = String(q.topicName || '').toUpperCase()
        if (practiceTopic === 'midterm') {
          if (!['SE0:', 'SE1:', 'SE2:', 'SE3A:', 'SE3B:', 'SE3:'].some(p => tUpper.startsWith(p))) return false
        } else {
          if (!tUpper.startsWith(`${practiceTopic}:`) && !tUpper.includes(practiceTopic)) return false
        }
      }
      return true
    })
  }, [displayQuestions, isPracticeMode, practiceDifficulty, practiceTopic])

  const resetPracticeProgress = useCallback(() => {
    if (!isPracticeMode) return
    const initAnswers = displayQuestions.map(q => {
      const type = q.questionType || 'single_choice'
      if (type === 'multiple_choice') return []
      if (type === 'fill_blank' || type === 'short_answer') return ''
      return -1
    })
    setAnswers(initAnswers)
    setFlags(new Array(displayQuestions.length).fill(false))
    setRevealedMultiQuestions({})
    setCurrentIdx(0)
    setRestoredDraft(false)
    elapsedOffsetRef.current = 0
    sessionStartRef.current = Date.now()
    const draftKey = `pbl_quiz_draft_${id}_${user?.id || 'anon'}`
    try { localStorage.removeItem(draftKey) } catch {}
    api.post('/results/draft', { quizId: id, answers: initAnswers, flags: [], currentIdx: 0, elapsedSeconds: 0, tabSwitchCount: 0, reset: true }).catch(() => {})
  }, [isPracticeMode, displayQuestions, id, user?.id])

  const totalQuestions = activeQuestions.length
  const safeCurrentIdx = totalQuestions > 0 ? Math.min(Math.max(0, currentIdx), totalQuestions - 1) : 0
  const currentQ = activeQuestions[safeCurrentIdx] || activeQuestions[0]
  const questionTimeLimit = currentQ?.timeLimitSeconds || 30
  const hasOverallTimeLimit = !isAdaptive && Number(quiz?.timeLimitMinutes) > 0

  // Thống kê kết quả ôn tập trực tiếp (Practice Stats — hỗ trợ đa dạng loại câu hỏi)
  const practiceStats = useMemo(() => {
    let answered = 0
    let correct = 0
    let wrong = 0
    activeQuestions.forEach(q => {
      const ans = answers[q.origQIdx]
      const complete = isAnswerComplete(ans)
      if (complete) {
        if (q.questionType === 'multiple_choice' && instantPracticeFeedback && !revealedMultiQuestions[q.origQIdx]) {
          return
        }
        answered++
        if (isQuestionAnswerCorrect(q, ans)) correct++
        else wrong++
      }
    })
    const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : 0
    return { answered, correct, wrong, accuracy, total: activeQuestions.length }
  }, [activeQuestions, answers, isAnswerComplete, isQuestionAnswerCorrect, instantPracticeFeedback, revealedMultiQuestions])

  // Đếm số câu đã trả lời
  const answeredCount = useMemo(() => {
    return answers.filter(isAnswerComplete).length
  }, [answers, isAnswerComplete])

  const flaggedCount = useMemo(() => {
    return flags.filter(Boolean).length
  }, [flags])

  // Khởi tạo timer từng câu CHỈ KHI đề thi không đặt tổng thời gian toàn bài (ví dụ CAT hoặc Speed-Quiz timeLimitMinutes === 0)
  // Với đề thi có timeLimitMinutes > 0, tuyệt đối KHÔNG reset đồng hồ khi chuyển qua lại các câu hỏi!
  useEffect(() => {
    if (isPracticeMode || hasOverallTimeLimit || !quiz || submitting || quizLocked || scheduledMessage || alreadySubmittedInfo) return
    setTimeLeft(questionTimeLimit)
  }, [currentIdx, quiz, questionTimeLimit, submitting, quizLocked, scheduledMessage, alreadySubmittedInfo, isPracticeMode, hasOverallTimeLimit])

  // Countdown timer (chỉ chạy trong chế độ Thi chính thức)
  useEffect(() => {
    if (isPracticeMode || !quiz || submitting || timeLeft <= 0 || quizLocked || scheduledMessage || alreadySubmittedInfo) return

    const timer = setInterval(() => {
      setTimeLeft(t => Math.max(0, t - 1))
    }, 1000)

    return () => clearInterval(timer)
  }, [timeLeft, quiz, submitting, quizLocked, scheduledMessage, alreadySubmittedInfo, isPracticeMode])

  // Chọn phương án đơn (single_choice, true_false)
  const selectOption = useCallback((displayOptionIdx) => {
    const activeQ = activeQuestions[currentIdx]
    if (!activeQ) return
    const chosenOpt = activeQ.options[displayOptionIdx]
    if (!chosenOpt) return

    setAnswers(prev => {
      const next = [...prev]
      next[activeQ.origQIdx] = chosenOpt.origOptIdx
      return next
    })
  }, [currentIdx, activeQuestions])

  // Chọn/bỏ chọn nhiều phương án (multiple_choice)
  const toggleOption = useCallback((displayOptionIdx) => {
    const activeQ = activeQuestions[currentIdx]
    if (!activeQ) return
    const chosenOpt = activeQ.options[displayOptionIdx]
    if (!chosenOpt) return

    setRevealedMultiQuestions(prev => (
      prev[activeQ.origQIdx] ? { ...prev, [activeQ.origQIdx]: false } : prev
    ))

    setAnswers(prev => {
      const next = [...prev]
      const cur = Array.isArray(next[activeQ.origQIdx]) ? [...next[activeQ.origQIdx]] : []
      const optIdx = chosenOpt.origOptIdx
      const foundPos = cur.indexOf(optIdx)
      if (foundPos >= 0) {
        cur.splice(foundPos, 1)
      } else {
        cur.push(optIdx)
      }
      next[activeQ.origQIdx] = cur
      return next
    })
  }, [currentIdx, activeQuestions])

  // Xác nhận kiểm tra đáp án cho câu hỏi chọn nhiều đáp án trong chế độ Ôn tập
  const revealCurrentMultiAnswer = useCallback(() => {
    const activeQ = activeQuestions[currentIdx]
    if (!activeQ) return
    setRevealedMultiQuestions(prev => ({ ...prev, [activeQ.origQIdx]: true }))
  }, [currentIdx, activeQuestions])

  const resetCurrentMultiAnswer = useCallback(() => {
    const activeQ = activeQuestions[currentIdx]
    if (!activeQ) return
    setRevealedMultiQuestions(prev => ({ ...prev, [activeQ.origQIdx]: false }))
    setAnswers(prev => {
      const next = [...prev]
      next[activeQ.origQIdx] = []
      return next
    })
  }, [currentIdx, activeQuestions])

  // Nhập đáp án văn bản (fill_blank, short_answer)
  const handleTextAnswer = useCallback((text) => {
    const activeQ = activeQuestions[currentIdx]
    if (!activeQ) return
    setAnswers(prev => {
      const next = [...prev]
      next[activeQ.origQIdx] = text
      return next
    })
  }, [currentIdx, activeQuestions])

  // Gắn cờ câu hỏi hiện tại
  const toggleFlag = useCallback(() => {
    setFlags(prev => {
      const next = [...prev]
      next[currentIdx] = !next[currentIdx]
      return next
    })
  }, [currentIdx])

  // Chuyển câu kế tiếp
  const goNext = useCallback(() => {
    if (currentIdx + 1 < totalQuestions) {
      const nextIdx = currentIdx + 1
      const halfMark = Math.floor(totalQuestions / 2)
      if (nextIdx === halfMark && totalQuestions >= 6) {
        setMicrobreakMessage('Bạn đã hoàn thành một nửa chặng đường. Hãy thả lỏng mắt và hít thở sâu trong 5 giây.')
        setTimeout(() => setMicrobreakMessage(null), 6000)
      }
      setCurrentIdx(nextIdx)
    }
  }, [currentIdx, totalQuestions])

  // Quay lại câu trước
  const goPrev = useCallback(() => {
    if (currentIdx > 0) {
      setCurrentIdx(i => i - 1)
    }
  }, [currentIdx])

  // Deferred Choices: Bỏ qua câu hỏi hiện tại để làm sau
  const skipQuestion = useCallback(() => {
    if (currentIdx + 1 < totalQuestions) {
      showSecurityNotice(`Đã chuyển sang câu ${currentIdx + 2}. Bạn có thể bấm lại câu ${currentIdx + 1} trên Bảng câu hỏi bất kỳ lúc nào!`)
      goNext()
    }
  }, [currentIdx, totalQuestions, goNext, showSecurityNotice])

  // Nhảy cóc đến câu bất kỳ
  const jumpToQuestion = useCallback((idx) => {
    if (idx >= 0 && idx < totalQuestions) {
      setCurrentIdx(idx)
    }
  }, [totalQuestions])

  // Nộp bài thi chính thức (kèm gửi tabSwitchCount và bắn socket)
  const doSubmitQuiz = useCallback(async (overrideTabCount = null, isDisqualifiedSubmit = false) => {
    if (isSubmittingRef.current) return
    isSubmittingRef.current = true
    setSubmitting(true)
    setQuizLocked(true)
    setSubmitError('')

    // Đảm bảo overrideTabCount là số nguyên hợp lệ, tránh React SyntheticEvent từ onClick
    const finalTabCount = typeof overrideTabCount === 'number' ? overrideTabCount : tabSwitchCountRef.current
    const isDisqualified = typeof isDisqualifiedSubmit === 'boolean' ? isDisqualifiedSubmit : false

    // Khử triệt để mọi tham chiếu vòng hoặc đối tượng DOM ngoài ý muốn trong answers
    const safeAnswers = Array.isArray(answers) ? answers.map(ans => {
      if (typeof ans === 'number' && !isNaN(ans)) return ans
      if (typeof ans === 'string') return ans
      if (Array.isArray(ans)) return ans.map(a => typeof a === 'number' ? a : Number(a) || 0)
      return -1
    }) : []

    try {
      const timeTaken = elapsedOffsetRef.current + Math.max(1, Math.round((Date.now() - sessionStartRef.current) / 1000))
      const res = await api.post('/results/submit', {
        quizId: id,
        answers: safeAnswers,
        timeTaken,
        tabSwitchCount: finalTabCount
      })

      // Thông báo nộp bài thành công qua WebSocket cho Giảng viên
      if (socketRef.current) {
        socketRef.current.emit('exam_submitted', {
          quizId: id,
          quizTitle: quiz?.title,
          studentId: user?.id,
          studentName: user?.name,
          studentEmail: user?.email,
          score: res.data?.result?.score,
          tabSwitchCount: finalTabCount,
          isDisqualified: isDisqualified || finalTabCount > MAX_ALLOWED_VIOLATIONS
        })
      }

      // Nộp thành công -> dọn dẹp nháp trong localStorage
      const draftKey = `pbl_quiz_draft_${id}_${user?.id || 'anon'}`
      localStorage.removeItem(draftKey)

      const isQuizPractice = Boolean(isPracticeMode || quiz?.quizType === 'practice')
      const finalDisqualified = !isQuizPractice && (Boolean(res.data?.result?.isDisqualified) || isDisqualified || finalTabCount > MAX_ALLOWED_VIOLATIONS)
      const resultId = res.data.result._id || res.data.result.id
      navigate(`/quiz/results/${resultId}`, {
        state: {
          result: res.data.result,
          quizTitle: quiz.title,
          quizCategory: quiz.category,
          quizType: isQuizPractice ? 'practice' : 'exam',
          isPractice: isQuizPractice,
          tabSwitchCount: finalTabCount,
          isDisqualified: finalDisqualified
        }
      })
    } catch (e) {
      setSubmitError(e.message || 'Lỗi khi nộp bài thi. Vui lòng thử lại!')
      setSubmitting(false)
      isSubmittingRef.current = false
      setShowReviewModal(true)
    }
  }, [id, answers, startTime, navigate, quiz, user?.id, user?.name, user?.email])

  useEffect(() => {
    doSubmitQuizRef.current = doSubmitQuiz
  }, [doSubmitQuiz])

  // Xử lý mở khóa phòng thi bằng PIN
  const handleUnlockWithPin = async (e) => {
    e.preventDefault()
    if (!pinCodeInput.trim()) return
    setUnlocking(true)
    await loadQuiz(pinCodeInput.trim())
  }

  // Tự động thu bài ngay khi hết Tổng thời gian làm bài (hoặc chuyển câu ở chế độ Speed-Quiz từng câu)
  useEffect(() => {
    if (isPracticeMode || !quiz || submitting || loading || quizLocked || scheduledMessage || alreadySubmittedInfo) return
    if (timeLeft === 0 && totalQuestions > 0) {
      if (hasOverallTimeLimit) {
        doSubmitQuiz()
      } else if (currentIdx + 1 < totalQuestions) {
        goNext()
      } else if (currentIdx === totalQuestions - 1) {
        doSubmitQuiz()
      }
    }
  }, [timeLeft, currentIdx, totalQuestions, goNext, doSubmitQuiz, quiz, submitting, loading, quizLocked, scheduledMessage, alreadySubmittedInfo, isPracticeMode, hasOverallTimeLimit])

  // Mở modal xác nhận an toàn (Safe Exploration)
  const handleOpenReview = useCallback(() => {
    setShowReviewModal(true)
  }, [])

  // KEYBOARD ONLY: Lắng nghe phím tắt toàn màn hình (Designing Interfaces)
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Bỏ qua nếu đang gõ trong input/textarea
      if (['INPUT', 'TEXTAREA'].includes(e.target?.tagName)) return

      const key = e.key.toLowerCase()

      // Nếu đang mở Review Modal (Xác nhận nộp bài)
      if (showReviewModal) {
        if (e.key === 'Enter') {
          e.preventDefault()
          doSubmitQuiz()
          return
        }
        if (e.key === 'Escape') {
          e.preventDefault()
          setShowReviewModal(false)
          return
        }
      }

      // Đóng các modal/palette khi nhấn Escape
      if (e.key === 'Escape') {
        e.preventDefault()
        setShowHelpModal(false)
        setShowReviewModal(false)
        setShowPauseModal(false)
        setShowPalette(false)
        setShowBranchModal(false)
        return
      }

      // 1–5 hoặc A–E để chọn phương án (tùy số lựa chọn của câu hỏi)
      if (['1', '2', '3', '4', '5'].includes(e.key)) {
        e.preventDefault()
        const optIdx = parseInt(e.key, 10) - 1
        if (currentQ && currentQ.options && optIdx < currentQ.options.length) {
          if (currentQ.questionType === 'multiple_choice') {
            toggleOption(optIdx)
          } else {
            selectOption(optIdx)
          }
        }
      } else if (['a', 'b', 'c', 'd', 'e'].includes(key)) {
        e.preventDefault()
        const optIdx = key.charCodeAt(0) - 97
        if (currentQ && currentQ.options && optIdx < currentQ.options.length) {
          if (currentQ.questionType === 'multiple_choice') {
            toggleOption(optIdx)
          } else {
            selectOption(optIdx)
          }
        }
      } else if (e.key === 'ArrowDown') {
        // Di chuyển xuống phương án kế tiếp
        e.preventDefault()
        if (currentQ && currentQ.options && currentQ.options.length > 0) {
          const rawAns = answers[currentQ.origQIdx]
          const curSelected = currentQ.options.findIndex(o => o.origOptIdx === rawAns)
          const nextOpt = curSelected < 0 ? 0 : Math.min(currentQ.options.length - 1, curSelected + 1)
          selectOption(nextOpt)
        }
      } else if (e.key === 'ArrowUp') {
        // Di chuyển lên phương án trước
        e.preventDefault()
        if (currentQ && currentQ.options && currentQ.options.length > 0) {
          const rawAns = answers[currentQ.origQIdx]
          const curSelected = currentQ.options.findIndex(o => o.origOptIdx === rawAns)
          const prevOpt = curSelected <= 0 ? 0 : curSelected - 1
          selectOption(prevOpt)
        }
      } else if (e.key === 'ArrowRight' || key === 'k' || key === 'n') {
        e.preventDefault()
        if (isAdaptive) {
          submitAdaptiveStep()
        } else {
          goNext()
        }
      } else if (e.key === 'ArrowLeft' || key === 'j' || key === 'p') {
        e.preventDefault()
        if (!isAdaptive) {
          goPrev()
        } else {
          showSecurityNotice('⚠️ Khảo thí Thích ứng (CAT): Không được phép quay lại sửa câu trước đó vì câu hỏi tiếp theo được chọn động từ năng lực câu hiện tại.')
        }
      } else if (key === 's') {
        e.preventDefault()
        skipQuestion()
      } else if (key === 'f') {
        e.preventDefault()
        toggleFlag()
      } else if (key === 'm') {
        e.preventDefault()
        setShowPalette(p => !p)
      } else if (key === 'z') {
        e.preventDefault()
        setIsFocusMode(f => !f)
      } else if (e.key === '?' || (e.shiftKey && e.key === '/')) {
        e.preventDefault()
        setShowHelpModal(h => !h)
      } else if (e.key === 'Enter') {
        e.preventDefault()
        handleOpenReview()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [currentQ, answers, showReviewModal, showHelpModal, showPauseModal, selectOption, toggleOption, goNext, goPrev, skipQuestion, toggleFlag, handleOpenReview, doSubmitQuiz])

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center min-h-[70vh] gap-3">
        <Loader2 size={32} className="animate-spin text-brand-600 dark:text-brand-400" />
        <p className="text-slate-600 dark:text-white/60 text-sm font-medium">Đang tải câu hỏi và thiết lập phòng thi…</p>
      </div>
    )
  }

  // Khóa phòng thi yêu cầu mã PIN
  if (quizLocked) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4">
        <div className="card max-w-md w-full text-center p-8 border border-slate-200 dark:border-white/10 shadow-xl">
          <div className="w-16 h-16 rounded-3xl bg-brand-500/10 dark:bg-brand-500/20 text-brand-600 dark:text-brand-400 mx-auto flex items-center justify-center mb-5 border border-brand-500/20">
            <Lock size={32} />
          </div>
          <h2 className="font-display font-bold text-2xl text-slate-900 dark:text-white">
            Phòng Thi Được Bảo Vệ
          </h2>
          <p className="text-slate-500 dark:text-white/60 text-xs mt-2 leading-relaxed">
            Đề thi yêu cầu <strong>Mã PIN phòng thi</strong> do Giảng viên cung cấp để xác thực thí sinh có mặt tại phòng thi.
          </p>

          <form onSubmit={handleUnlockWithPin} className="mt-6 space-y-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Nhập mã PIN (ví dụ: DUT2026)"
                value={pinCodeInput}
                onChange={e => {
                  setPinCodeInput(e.target.value.toUpperCase())
                  setPinError('')
                }}
                className="input text-center font-mono font-bold tracking-widest text-lg uppercase py-3 w-full"
                autoFocus
              />
            </div>

            {pinError && (
              <div className="rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/30 text-red-600 dark:text-red-400 text-xs p-3 flex items-center gap-2 text-left">
                <AlertCircle size={15} className="flex-shrink-0" />
                <span>{pinError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={unlocking || !pinCodeInput.trim()}
              className="w-full btn-primary py-3 text-sm flex items-center justify-center gap-2"
            >
              {unlocking ? <Loader2 size={16} className="animate-spin" /> : <KeyRound size={16} />}
              <span>Xác Nhận & Bắt Đầu Làm Bài</span>
            </button>
          </form>

          <button
            onClick={() => navigate('/dashboard')}
            className="mt-5 text-xs text-slate-500 dark:text-white/40 hover:text-slate-800 dark:hover:text-white transition-colors"
          >
            ← Quay lại Bảng điều khiển
          </button>
        </div>
      </div>
    )
  }

  // Khóa không cho thi lại nếu sinh viên đã hoàn thành hoặc đã bị đình chỉ ở kỳ thi chính thức này (1 lượt thi duy nhất)
  if (alreadySubmittedInfo) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4">
        <div className="card max-w-md w-full text-center p-8 border border-slate-200 dark:border-white/10 shadow-xl">
          <div className={`w-16 h-16 rounded-3xl mx-auto flex items-center justify-center mb-5 border ${
            alreadySubmittedInfo.isDisqualified
              ? 'bg-rose-500/10 dark:bg-rose-500/20 text-rose-600 dark:text-rose-400 border-rose-500/25'
              : 'bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border-emerald-500/25'
          }`}>
            {alreadySubmittedInfo.isDisqualified ? <ShieldAlert size={32} /> : <CheckCircle2 size={32} />}
          </div>
          <h2 className="font-display font-bold text-2xl text-slate-900 dark:text-white">
            {alreadySubmittedInfo.isDisqualified ? 'Bài Thi Đã Bị Đình Chỉ' : 'Đã Hoàn Thành Kỳ Thi'}
          </h2>
          <p className="text-slate-600 dark:text-white/70 text-sm mt-3 leading-relaxed">
            {alreadySubmittedInfo.message}
          </p>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            {alreadySubmittedInfo.existingResultId && (
              <button
                onClick={() => navigate(`/quiz/results/${alreadySubmittedInfo.existingResultId}`)}
                className="btn-primary text-xs py-2.5 px-5 inline-flex items-center gap-2"
              >
                <Award size={15} />
                <span>Xem Biên Bản Điểm Số</span>
              </button>
            )}
            <button
              onClick={() => navigate('/dashboard')}
              className="btn-secondary text-xs py-2.5 px-5 inline-flex items-center gap-2"
            >
              <span>Quay lại Bảng điều khiển</span>
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Khóa do chưa đến giờ hoặc đã qua giờ thi
  if (scheduledMessage) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4">
        <div className="card max-w-md w-full text-center p-8 border border-slate-200 dark:border-white/10 shadow-xl">
          <div className="w-16 h-16 rounded-3xl bg-amber-500/10 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 mx-auto flex items-center justify-center mb-5 border border-amber-500/20">
            <Clock size={32} />
          </div>
          <h2 className="font-display font-bold text-2xl text-slate-900 dark:text-white">
            Thông Báo Lịch Thi
          </h2>
          <p className="text-slate-600 dark:text-white/70 text-sm mt-3 leading-relaxed">
            {scheduledMessage}
          </p>
          <button
            onClick={() => navigate('/dashboard')}
            className="btn-primary mt-6 text-xs py-2.5 px-6 mx-auto inline-flex items-center gap-2"
          >
            Quay lại Bảng điều khiển
          </button>
        </div>
      </div>
    )
  }

  if (error || !quiz) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16">
        <div className="card flex items-center gap-3 border border-red-200 dark:border-red-500/20 bg-red-50/60 dark:bg-red-500/10">
          <AlertCircle size={22} className="flex-shrink-0 text-red-600 dark:text-red-400" />
          <div>
            <p className="font-semibold text-slate-900 dark:text-white text-base">Không thể tải đề thi</p>
            <p className="text-xs text-slate-600 dark:text-white/60 mt-0.5">{error || 'Đề thi không tồn tại hoặc đã bị gỡ bỏ.'}</p>
          </div>
        </div>
        <button
          onClick={() => navigate('/dashboard')}
          className="btn-primary mt-4 text-sm"
        >
          Quay lại Bảng điều khiển
        </button>
      </div>
    )
  }

  // Khóa nếu đề thi rỗng chưa có câu hỏi
  if (!loading && quiz && displayQuestions.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <div className="card p-8 border border-slate-200 dark:border-white/10 shadow-lg">
          <div className="w-16 h-16 rounded-3xl bg-slate-100 dark:bg-white/5 text-slate-400 dark:text-white/40 mx-auto flex items-center justify-center mb-4">
            <BookOpen size={32} />
          </div>
          <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white">
            {isAdaptive ? 'Đang tải câu hỏi thích ứng...' : 'Đề thi chưa có câu hỏi'}
          </h2>
          <p className="text-slate-500 dark:text-white/50 text-xs mt-2 max-w-sm mx-auto leading-relaxed">
            {isAdaptive
              ? 'Hệ thống đang điều phối câu hỏi phù hợp với năng lực xuất phát của bạn từ ngân hàng đề thi CAT.'
              : `Đề thi "${quiz.title}" hiện chưa được nạp câu hỏi trắc nghiệm vào ngân hàng đề. Vui lòng quay lại sau!`}
          </p>
          <button
            onClick={() => navigate('/dashboard')}
            className="btn-primary mt-6 text-xs py-2.5 px-6 inline-flex items-center gap-1.5"
          >
            Quay lại Bảng điều khiển
          </button>
        </div>
      </div>
    )
  }

  const rawAnswerForCurrent = currentQ ? answers[currentQ.origQIdx] : -1
  const selectedAnswerForCurrent = currentQ && Array.isArray(currentQ.options)
    ? currentQ.options.findIndex(o => o.origOptIdx === rawAnswerForCurrent)
    : -1
  const isCurrentAnswered = isAnswerComplete(rawAnswerForCurrent)
  const isMultiChoiceCurrent = currentQ?.questionType === 'multiple_choice'
  const isCurrentMultiRevealed = Boolean(currentQ && revealedMultiQuestions[currentQ.origQIdx])
  const isCurrentCorrect = isQuestionAnswerCorrect(currentQ, rawAnswerForCurrent)
  const showInstantFeedback = Boolean(
    isPracticeMode &&
    !isAdaptive &&
    instantPracticeFeedback &&
    isCurrentAnswered &&
    (!isMultiChoiceCurrent || isCurrentMultiRevealed)
  )
  const correctDisplayLetters = (() => {
    if (!currentQ || !Array.isArray(currentQ.options)) return ''
    if (currentQ.questionType === 'multiple_choice') {
      const expectedSet = new Set(
        (Array.isArray(currentQ.correctAnswers) ? currentQ.correctAnswers : [currentQ.correctAnswer]).map(Number)
      )
      return currentQ.options
        .map((o, idx) => (expectedSet.has(Number(o.origOptIdx)) ? String.fromCharCode(65 + idx) : null))
        .filter(Boolean)
        .join(', ')
    }
    const foundIdx = currentQ.options.findIndex(o => o.origOptIdx === currentQ.correctAnswer)
    return String.fromCharCode(65 + Math.max(0, foundIdx))
  })()
  const isCurrentFlagged = flags[safeCurrentIdx]
  const isLastQuestion = safeCurrentIdx === totalQuestions - 1

  return (
    <div className={`min-h-[calc(100vh-4rem)] ${isPracticeMode ? 'select-text' : 'select-none'} transition-all duration-300 ${isFocusMode ? 'bg-slate-100 py-4 dark:bg-[var(--page-bg)]' : 'py-8'}`}>
      {/* Toast Cảnh Báo An Toàn & Chống Gian Lận Nâng Cao */}
      {securityNotice && (
        <div className="fixed top-5 left-1/2 z-[100] flex -translate-x-1/2 items-center gap-2.5 rounded-2xl border border-amber-300 bg-amber-100 px-4 py-2.5 text-xs font-medium text-amber-950 shadow-2xl dark:border-amber-700 dark:bg-amber-950 dark:text-amber-100">
          <ShieldAlert size={16} className="flex-shrink-0 text-amber-700 dark:text-amber-300" />
          <span>{securityNotice}</span>
        </div>
      )}

      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">

        {/* Khôi phục bản nháp tự động thành công (Deferred Choices & Safe Exploration) */}
        {restoredDraft && (
          <div className="mb-4 px-4 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-800 dark:text-emerald-300 text-xs flex items-center justify-between shadow-sm animate-fadeIn">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-emerald-500 flex-shrink-0" />
              <span>Hệ thống đã tự động khôi phục các đáp án bạn đã chọn từ phiên làm bài trước đó!</span>
            </div>
            <button
              onClick={() => setRestoredDraft(false)}
              className="font-semibold text-emerald-600 dark:text-emerald-400 hover:underline ml-3"
            >
              Đóng
            </button>
          </div>
        )}

        {/* Thông báo nhắc người dùng nghỉ ngắn. */}
        {microbreakMessage && (
          <div className="fixed top-20 left-1/2 -translate-x-1/2 z-40 dark:bg-emerald-950/90 bg-emerald-100 border dark:border-emerald-500/30 border-emerald-300 dark:text-emerald-200 text-emerald-800 px-5 py-3 rounded-2xl shadow-2xl backdrop-blur-md flex items-center gap-3 text-sm animate-bounce">
            <Coffee size={18} className="text-emerald-500" />
            <span>{microbreakMessage}</span>
          </div>
        )}

        {/* Diagonal Balance Top Bar: Quiz Info + Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b dark:border-white/8 border-slate-200">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="badge bg-brand-500/15 text-brand-600 dark:text-brand-400 text-xs border border-brand-500/25">
                {quiz.category || 'Trắc nghiệm'}
              </span>
              <h1 className="font-display font-bold dark:text-white text-slate-900 text-xl sm:text-2xl">
                {quiz.title}
              </h1>
            </div>
            <p className="dark:text-white/40 text-slate-500 text-xs mt-1">
              Phòng thi trực tuyến · Nhấn <kbd className="kbd">?</kbd> để xem danh sách phím tắt
            </p>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex items-center gap-3">
            {/* Huy hiệu định danh loại đề: Thích ứng vs Ôn tập vs Thi chính thức */}
            {isAdaptive ? (
              <div
                className="flex items-center gap-2 rounded-xl bg-purple-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm"
                title="Khảo thí thích ứng (CAT): Tự động điều phối câu hỏi phù hợp với năng lực"
              >
                <Sparkles size={15} />
                <span>Khảo thí thích ứng (CAT)</span>
              </div>
            ) : isPracticeMode ? (
              <div
                className="flex items-center gap-2 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white"
                title="Góc Ôn Tập & Tự Luyện: Rèn luyện kiến thức tự do"
              >
                <Lightbulb size={15} />
                <span>Góc ôn tập và tự luyện</span>
              </div>
            ) : (
              <div
                className="px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-2 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-white/80"
                title="Phòng thi chính thức có giới hạn thời gian và giám sát gian lận"
              >
                <ShieldAlert size={14} className="text-amber-500" />
                <span>Phòng thi chính thức</span>
              </div>
            )}

            {/* Button Toàn Màn Hình Khóa Chống Gian Lận (ẩn khi ôn tập) */}
            {!isPracticeMode && (
              <button
                onClick={toggleFullscreen}
                className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  isFullscreen
                    ? 'bg-emerald-600 text-white border-emerald-500 shadow-md shadow-emerald-500/20'
                    : 'dark:bg-white/5 dark:border-white/10 dark:text-white/60 dark:hover:text-white dark:hover:bg-white/10 bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                }`}
                title="Toàn màn hình phòng thi có giám sát gian lận"
              >
                {isFullscreen ? <ShieldAlert size={15} className="text-emerald-300" /> : <Maximize2 size={15} />}
                <span className="hidden sm:inline">{isFullscreen ? 'Toàn màn hình (Bật)' : 'Toàn màn hình'}</span>
              </button>
            )}

            <button
              onClick={() => setIsFocusMode(f => !f)}
              className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all ${
                isFocusMode
                  ? 'bg-brand-600 text-white border-brand-500 shadow-md shadow-brand-500/20'
                  : 'dark:bg-white/5 dark:border-white/10 dark:text-white/60 dark:hover:text-white dark:hover:bg-white/10 bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-200'
              }`}
              title="Chế độ tập trung Zen Mode (Phím Z)"
            >
              {isFocusMode ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
              <span className="hidden sm:inline">{isFocusMode ? 'Thoát tập trung' : 'Tập trung (Z)'}</span>
            </button>

            <button
              onClick={() => setShowPalette(p => !p)}
              className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all ${
                showPalette
                  ? 'bg-slate-200 dark:bg-white/10 text-slate-900 dark:text-white border-slate-300 dark:border-white/20'
                  : 'bg-slate-100 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white'
              }`}
              title="Bật/Tắt lưới câu hỏi (Phím M)"
            >
              <LayoutGrid size={15} />
              <span className="hidden sm:inline">Bảng câu hỏi (M)</span>
            </button>

            {/* Chuyển đổi Khung Di Động (Bố cục MOVABLE PANELS - Jenifer Tidwell) */}
            <button
              type="button"
              onClick={() => {
                if (!showPalette) setShowPalette(true)
                setIsFloatingPalette(f => !f)
              }}
              className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all ${
                isFloatingPalette
                  ? 'bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-500/20'
                  : 'bg-slate-100 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white'
              }`}
              title="Tách bảng câu hỏi thành Khung di động nổi (Movable Panels - Kéo thả tự do)"
            >
              <Move size={15} />
              <span className="hidden sm:inline">{isFloatingPalette ? 'Ghim panel' : 'Khung di động'}</span>
            </button>

            <button
              onClick={() => setShowHelpModal(true)}
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white transition-colors"
              title="Hướng dẫn phím tắt (Phím ?)"
            >
              <HelpCircle size={16} />
            </button>

            {/* Nút Tạm Dừng chỉ hiển thị ở chế độ Ôn tập */}
            {isPracticeMode && (
              <button
                onClick={() => setShowPauseModal(true)}
                className="p-2 sm:px-3 sm:py-2.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 bg-slate-100 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-600 dark:text-white/70 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-white/10 transition-colors"
                title="Tạm dừng làm bài và lưu bản nháp an toàn"
              >
                <PauseCircle size={15} className="text-amber-500 flex-shrink-0" />
                <span className="hidden sm:inline">Tạm dừng</span>
              </button>
            )}

            {/* Minimalist High-Contrast Countdown Pill (chỉ hiện khi thi thật) */}
            {!isPracticeMode ? (() => {
              const urgentCutoff = hasOverallTimeLimit ? 60 : 5
              const warnCutoff = hasOverallTimeLimit ? 180 : 10
              const formattedClock = hasOverallTimeLimit || timeLeft >= 60
                ? `${String(Math.floor(timeLeft / 60)).padStart(2, '0')}:${String(timeLeft % 60).padStart(2, '0')}`
                : `${timeLeft}s`
              return (
                <div
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border transition-all ${
                    timeLeft <= urgentCutoff
                      ? 'bg-rose-500/15 border-rose-500/40 text-rose-600 dark:text-rose-400 animate-pulse shadow-sm shadow-rose-500/20'
                      : timeLeft <= warnCutoff
                        ? 'bg-amber-500/15 border-amber-500/30 text-amber-600 dark:text-amber-400'
                        : 'bg-slate-100 dark:bg-white/5 border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-white/80'
                  }`}
                  title={hasOverallTimeLimit ? `Tổng thời gian làm bài còn lại (${quiz?.timeLimitMinutes} phút)` : 'Thời gian còn lại của câu hiện tại'}
                >
                  <Clock size={14} className={timeLeft <= urgentCutoff ? 'text-rose-500' : 'text-brand-500'} />
                  <div className="flex items-baseline gap-1 font-mono">
                    <span className="text-sm font-bold leading-none">{formattedClock}</span>
                  </div>
                </div>
              )
            })() : (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
                <BookOpen size={14} className="text-emerald-500" />
                <span className="hidden sm:inline">Không giới hạn thời gian</span>
              </div>
            )}
          </div>
        </div>

        {/* Global Progress Bar hoặc Adaptive HUD */}
        <div className="mb-6">
          {isAdaptive ? (
            <div className="rounded-2xl border border-brand-200 bg-brand-50/60 p-4 shadow-sm dark:border-brand-500/20 dark:bg-brand-500/5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-500/20 text-brand-600 dark:text-brand-400 flex items-center justify-center border border-brand-500/30 shadow-inner">
                    <Sparkles size={20} className="animate-pulse" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                        Trắc nghiệm Thích ứng (CAT - Computerized Adaptive Testing)
                      </h4>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-brand-500/20 text-brand-600 dark:text-brand-300">
                        Mô hình Elo-IRT
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-white/60 mt-0.5">
                      Câu hỏi #{adaptiveStep} · Tối thiểu {adaptiveSession?.minQuestions || 8} câu · Tối đa {adaptiveSession?.maxQuestions || 15} câu
                    </p>
                  </div>
                </div>

                {/* Bảo mật phòng thi: Ẩn theta và biến thiên điểm số sau mỗi câu, chỉ công bố khi nộp bài */}
                <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/90 dark:bg-white/10 border border-slate-200 dark:border-white/10 shadow-sm">
                  <ShieldCheck size={18} className="text-emerald-500 shrink-0" />
                  <div className="text-left sm:text-right">
                    <div className="text-[11px] font-bold text-slate-900 dark:text-white">
                      Bảo mật phòng thi
                    </div>
                    <div className="text-[10px] text-slate-500 dark:text-white/60">
                      Điểm số & Năng lực tổng kết sẽ công bố khi nộp bài
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : totalQuestions > 0 ? (
            <ProgressBar current={safeCurrentIdx} total={totalQuestions} answeredCount={isPracticeMode ? practiceStats.answered : answeredCount} />
          ) : null}
        </div>

        {/* Thanh công cụ Học & Ôn tập thông minh (chỉ hiển thị trong Chế độ Ôn tập Practice Mode) */}
        {isPracticeMode && !isAdaptive && (
          <div className="mb-6 rounded-2xl border border-emerald-200/80 bg-emerald-50/50 p-3.5 sm:p-4 shadow-xs dark:border-emerald-500/20 dark:bg-emerald-500/[0.04]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              {/* Bộ lọc độ khó: ưu tiên Câu Khó lên đầu */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-white/50 mr-1">
                  Độ khó:
                </span>
                {[
                  { key: 'all', label: `Tất cả (${practiceMeta.counts.all})` },
                  { key: 'hard', label: `🔥 Câu khó (${practiceMeta.counts.hard})` },
                  { key: 'medium', label: `⚡ Vừa (${practiceMeta.counts.medium})` },
                  { key: 'easy', label: `🌱 Cơ bản (${practiceMeta.counts.easy})` }
                ].filter(item => item.key === 'all' || practiceMeta.counts[item.key] > 0).map(item => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => {
                      setPracticeDifficulty(item.key)
                      setCurrentIdx(0)
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                      practiceDifficulty === item.key
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'bg-white dark:bg-white/5 text-slate-700 dark:text-white/70 border border-slate-200 dark:border-white/10 hover:border-emerald-400'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Thống kê đúng/sai trực tiếp + Bật/tắt giải thích tức thì + Làm mới */}
              <div className="flex flex-wrap items-center gap-2">
                <div className="px-3 py-1.5 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs font-semibold flex items-center gap-2">
                  <span className="text-emerald-600 dark:text-emerald-400">✓ {practiceStats.correct} đúng</span>
                  <span className="text-slate-300 dark:text-white/20">·</span>
                  <span className="text-rose-600 dark:text-rose-400">✗ {practiceStats.wrong} sai</span>
                  {practiceStats.answered > 0 && (
                    <span className="ml-1 px-1.5 py-0.5 rounded-md bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-mono text-[11px]">
                      {practiceStats.accuracy}%
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setInstantPracticeFeedback(v => !v)}
                  className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all ${
                    instantPracticeFeedback
                      ? 'bg-brand-600 text-white border-brand-500 shadow-xs'
                      : 'bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-600 dark:text-white/70'
                  }`}
                  title="Hiển thị ngay đáp án chuẩn và lời giải thích chi tiết ngay khi chọn phương án"
                >
                  <Lightbulb size={13} />
                  <span>{instantPracticeFeedback ? 'Giải thích ngay: Bật' : 'Giải thích ngay: Tắt'}</span>
                </button>

                {practiceStats.answered > 0 && (
                  <button
                    type="button"
                    onClick={resetPracticeProgress}
                    className="px-2.5 py-1.5 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-600 dark:text-white/70 hover:text-rose-600 dark:hover:text-rose-400 flex items-center gap-1 transition-colors"
                    title="Xóa lựa chọn cũ để luyện lại từ câu khó đầu tiên"
                  >
                    <RefreshCw size={12} />
                    <span>Làm lại từ câu 1</span>
                  </button>
                )}
              </div>
            </div>

            {/* Lọc nhanh theo Chuyên đề (khi bộ đề tổng hợp có nhiều chương SE0..SE6) */}
            {practiceMeta.chapters.length > 1 && (
              <div className="mt-2.5 pt-2.5 border-t border-emerald-200/60 dark:border-white/10 flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-white/50 mr-1">
                  Chuyên đề:
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setPracticeTopic('all')
                    setCurrentIdx(0)
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                    practiceTopic === 'all'
                      ? 'bg-brand-600 text-white'
                      : 'bg-white dark:bg-white/5 text-slate-600 dark:text-white/70 border border-slate-200 dark:border-white/10 hover:border-brand-400'
                  }`}
                >
                  Tất cả ({displayQuestions.length})
                </button>
                {practiceMeta.chapters.map(ch => (
                  <button
                    key={ch.code}
                    type="button"
                    onClick={() => {
                      setPracticeTopic(ch.code)
                      setCurrentIdx(0)
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                      practiceTopic === ch.code
                        ? 'bg-brand-600 text-white'
                        : 'bg-white dark:bg-white/5 text-slate-600 dark:text-white/70 border border-slate-200 dark:border-white/10 hover:border-brand-400'
                    }`}
                  >
                    {ch.code} ({ch.count})
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {totalQuestions === 0 ? (
          <div className="card p-8 text-center border border-slate-200 dark:border-white/10">
            <p className="text-sm font-semibold text-slate-800 dark:text-white">
              Không có câu hỏi nào khớp với bộ lọc hiện tại.
            </p>
            <button
              type="button"
              onClick={() => {
                setPracticeDifficulty('all')
                setPracticeTopic('all')
                setCurrentIdx(0)
              }}
              className="btn-primary mt-4 text-xs px-4 py-2"
            >
              Hiển thị tất cả câu hỏi
            </button>
          </div>
        ) : (
        /* Two-Panel Selector Structure */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

          {/* CENTER STAGE: Vùng trọng tâm hiển thị câu hỏi hiện tại (Tự động mở rộng toàn màn hình khi bảng câu hỏi ở chế độ Movable Floating) */}
          <div className={`${showPalette && !isFloatingPalette ? 'lg:col-span-8 xl:col-span-9' : 'lg:col-span-12'} transition-all duration-300`}>
            <div className="center-stage-card">

              {/* Question Header */}
              <div className="flex items-start justify-between gap-4 mb-6 pb-4 border-b border-slate-200 dark:border-white/8">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-xl bg-brand-500/20 text-brand-600 dark:text-brand-400 font-bold font-display text-sm flex items-center justify-center border border-brand-500/30">
                    {isAdaptive ? adaptiveStep : (safeCurrentIdx + 1)}
                  </span>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs text-slate-500 dark:text-white/40 font-medium uppercase tracking-wider">
                        {isAdaptive ? `Bước thích ứng ${adaptiveStep}` : `Câu hỏi ${safeCurrentIdx + 1} / ${totalQuestions}`}
                      </span>
                      {currentQ?.difficulty && (
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                          currentQ.difficulty === 'hard'
                            ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/25'
                            : currentQ.difficulty === 'easy'
                              ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/25'
                              : 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/25'
                        }`}>
                          {currentQ.difficulty === 'hard' ? 'Mức Khó (Vận dụng)' : currentQ.difficulty === 'easy' ? 'Mức Cơ bản' : 'Mức Trung bình'}
                        </span>
                      )}
                      {isPracticeMode && currentQ?.topicName && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-white/75 border border-slate-200 dark:border-white/10">
                          {currentQ.topicName.split(':')[0]}
                        </span>
                      )}
                    </div>
                    {currentQ?.questionType === 'multiple_choice' && (
                      <span className="ml-2 badge bg-purple-500/15 text-purple-700 dark:text-purple-300 border border-purple-500/25 text-[10px]">
                        Nhiều đáp án
                      </span>
                    )}
                    {currentQ?.questionType === 'true_false' && (
                      <span className="ml-2 badge bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/25 text-[10px]">
                        Đúng / Sai
                      </span>
                    )}
                    {currentQ?.questionType === 'fill_blank' && (
                      <span className="ml-2 badge bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/25 text-[10px]">
                        Điền khuyết
                      </span>
                    )}
                    {currentQ?.questionType === 'short_answer' && (
                      <span className="ml-2 badge bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 text-[10px]">
                        Tự luận ngắn (AI)
                      </span>
                    )}
                  </div>
                </div>

                {/* Flag Button (Prospective Memory) */}
                <button
                  type="button"
                  onClick={toggleFlag}
                  className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all ${
                    isCurrentFlagged
                      ? 'bg-amber-50 dark:bg-amber-500/20 border-amber-300 dark:border-amber-500/40 text-amber-700 dark:text-amber-300 shadow-sm'
                      : 'bg-slate-100 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-600 dark:text-white/50 hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-white/20'
                  }`}
                  title="Gắn cờ câu hỏi để xem lại sau (Phím F)"
                >
                  <Flag size={13} fill={isCurrentFlagged ? 'currentColor' : 'none'} />
                  <span>{isCurrentFlagged ? 'Đã gắn cờ xem lại' : 'Gắn cờ (F)'}</span>
                </button>
              </div>

              {/* Question Content (Center Stage Focus — hỗ trợ định dạng mã nguồn & công thức chuẩn) */}
              <div className="mb-5 text-slate-900 dark:text-white font-medium text-base sm:text-lg leading-relaxed tracking-normal font-sans">
                <RichStudyText text={currentQ?.questionText || currentQ?.question} />
              </div>

              {/* Lược đồ / Hình minh họa câu hỏi nếu có */}
              {currentQ?.imageUrl && (
                <div className="mb-6 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-white/10 flex flex-col items-center justify-center shadow-sm">
                  <div className="w-full max-w-2xl bg-white dark:bg-slate-950 p-2 rounded-xl border border-slate-100 dark:border-white/5 shadow-inner">
                    <img
                      src={currentQ.imageUrl}
                      alt="Lược đồ / Sơ đồ minh họa"
                      className="w-full h-auto max-h-80 object-contain mx-auto rounded-lg"
                    />
                  </div>
                  <span className="mt-2.5 text-xs text-slate-500 dark:text-slate-400 font-medium flex items-center gap-1.5">
                    Lược đồ minh họa cho câu hỏi (quan sát các quan hệ và use case cơ bản)
                  </span>
                </div>
              )}

              {/* Gợi ý tìm hiểu thêm về chủ đề câu hỏi (chỉ hiển thị khi Ôn tập). */}
              {isPracticeMode && (
                <div className="mb-7 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-brand-200 bg-brand-50/60 p-3 text-xs dark:border-brand-500/20 dark:bg-brand-500/5">
                  <div className="flex items-center gap-2.5 text-slate-800 dark:text-slate-200">
                    <span className="flex-shrink-0 rounded-lg bg-brand-500/15 p-1.5 text-brand-600 dark:text-brand-300">
                      <Compass size={15} />
                    </span>
                    <span>
                      <strong>Khám phá thêm kiến thức:</strong> Tìm hiểu sâu hơn về lý thuyết và bối cảnh của câu hỏi này.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowBranchModal(true)}
                    className="flex items-center gap-1.5 rounded-xl bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white transition-all hover:bg-brand-700"
                    title="Mở bài đọc bổ trợ"
                  >
                    <BookOpen size={13} />
                    <span>Đọc bài bổ trợ (2 phút)</span>
                    <ExternalLink size={12} />
                  </button>
                </div>
              )}

              {/* POLYMORPHIC QUESTION RENDERING */}
              {currentQ?.questionType === 'fill_blank' ? (
                <div className="space-y-3 mb-8">
                  <label className="text-xs font-semibold text-slate-700 dark:text-white/70 flex items-center gap-2">
                    <span>Câu trả lời điền khuyết của bạn:</span>
                  </label>
                  <input
                    type="text"
                    className="input py-3.5 px-4 text-base font-medium w-full border-slate-300 dark:border-white/20 focus:border-brand-500"
                    placeholder="Nhập từ hoặc cụm từ chính xác cần điền vào đây..."
                    value={typeof rawAnswerForCurrent === 'string' ? rawAnswerForCurrent : ''}
                    onChange={(e) => handleTextAnswer(e.target.value)}
                    autoFocus
                  />
                  <p className="text-[11px] text-slate-500 dark:text-white/40">
                    Gợi ý: Hệ thống không phân biệt chữ hoa và chữ thường.
                  </p>
                </div>
              ) : currentQ?.questionType === 'short_answer' ? (
                <div className="space-y-3 mb-8">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-slate-700 dark:text-white/70 flex items-center gap-2">
                      <span>Bài làm tự luận ngắn (được AI đánh giá theo tiêu chí):</span>
                    </label>
                    <span className="text-[11px] font-mono text-slate-500 dark:text-white/40">
                      {(typeof rawAnswerForCurrent === 'string' ? rawAnswerForCurrent.length : 0)} ký tự
                    </span>
                  </div>
                  <textarea
                    rows={5}
                    className="input py-3 px-4 text-sm leading-relaxed w-full resize-y font-sans border-slate-300 dark:border-white/20 focus:border-brand-500"
                    placeholder="Trình bày câu trả lời của bạn, nêu rõ khái niệm cốt lõi, ví dụ thực tế hoặc lập luận logic..."
                    value={typeof rawAnswerForCurrent === 'string' ? rawAnswerForCurrent : ''}
                    onChange={(e) => handleTextAnswer(e.target.value)}
                  />
                  <div className="p-3 rounded-xl bg-brand-500/10 border border-brand-500/20 text-brand-800 dark:text-brand-300 text-xs flex items-center gap-2">
                    <Sparkles size={16} className="flex-shrink-0 text-brand-500" />
                    <span><strong>Thang chấm LLM-as-a-Judge:</strong> Độ chính xác khái niệm (40%), Ví dụ minh họa (30%), Lập luận logic (30%).</span>
                  </div>
                </div>
              ) : currentQ?.questionType === 'multiple_choice' ? (
                <div className="space-y-3.5 mb-6">
                  <div className="text-xs font-semibold text-purple-700 dark:text-purple-300 mb-1 flex flex-wrap items-center justify-between gap-2">
                    <span>Câu hỏi chọn nhiều đáp án (chọn từ 2 phương án đúng trở lên):</span>
                    <span className="px-2 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/25 text-[11px] font-bold">
                      Đã chọn {Array.isArray(rawAnswerForCurrent) ? rawAnswerForCurrent.length : 0} phương án
                    </span>
                  </div>
                  {currentQ?.options?.map((opt, oi) => {
                    const optText = typeof opt === 'string' ? opt : opt.text || opt.optionText
                    const currentSelectedArr = Array.isArray(rawAnswerForCurrent) ? rawAnswerForCurrent : []
                    const isSelected = currentSelectedArr.includes(opt.origOptIdx)
                    const expectedArr = (Array.isArray(currentQ.correctAnswers) ? currentQ.correctAnswers : [currentQ.correctAnswer]).map(Number)
                    const isCorrectOpt = expectedArr.includes(Number(opt.origOptIdx))
                    const optionChar = String.fromCharCode(65 + oi)

                    let optionBtnStyle = isSelected
                      ? 'border-purple-500 bg-purple-50 dark:bg-purple-500/15 text-slate-900 dark:text-white shadow-md shadow-purple-500/10 scale-[1.005]'
                      : 'border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] text-slate-700 dark:text-white/80 hover:border-purple-300 dark:hover:border-white/25 hover:bg-slate-50 dark:hover:bg-white/[0.06] hover:text-slate-900 dark:hover:text-white'

                    let badgeStyle = isSelected
                      ? 'border-purple-500 bg-purple-600 text-white shadow'
                      : 'border-slate-300 dark:border-white/20 bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-white/40'

                    if (showInstantFeedback) {
                      if (isCorrectOpt && isSelected) {
                        optionBtnStyle = 'border-emerald-500 bg-emerald-50/90 dark:bg-emerald-500/15 text-emerald-950 dark:text-white shadow-sm ring-1 ring-emerald-500/30'
                        badgeStyle = 'border-emerald-600 bg-emerald-600 text-white shadow'
                      } else if (isCorrectOpt && !isSelected) {
                        optionBtnStyle = 'border-amber-500 border-dashed bg-amber-50/85 dark:bg-amber-500/15 text-amber-950 dark:text-white shadow-sm ring-1 ring-amber-500/30'
                        badgeStyle = 'border-amber-600 bg-amber-600 text-white shadow'
                      } else if (!isCorrectOpt && isSelected) {
                        optionBtnStyle = 'border-rose-500 bg-rose-50/90 dark:bg-rose-500/15 text-rose-950 dark:text-white shadow-sm'
                        badgeStyle = 'border-rose-600 bg-rose-600 text-white shadow'
                      } else {
                        optionBtnStyle = 'border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-white/[0.02] text-slate-600 dark:text-white/60 opacity-85 hover:opacity-100'
                      }
                    }

                    return (
                      <button
                        key={oi}
                        type="button"
                        onClick={() => toggleOption(oi)}
                        className={`w-full p-4 sm:p-4.5 rounded-2xl border text-left flex items-start sm:items-center gap-3.5 transition-all duration-150 group relative ${optionBtnStyle}`}
                      >
                        <div className={`w-7 h-7 rounded-lg border flex items-center justify-center text-xs font-bold font-mono flex-shrink-0 transition-all ${badgeStyle}`}>
                          {showInstantFeedback
                            ? (isCorrectOpt ? '✓' : (isSelected ? '✗' : optionChar))
                            : (isSelected ? '✓' : optionChar)}
                        </div>

                        <span className="text-sm sm:text-base font-normal flex-1 leading-relaxed">
                          <RichStudyText text={optText} variant="inline" />
                        </span>

                        {showInstantFeedback && isCorrectOpt && isSelected ? (
                          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-600 text-white shrink-0">
                            Đáp án đúng
                          </span>
                        ) : showInstantFeedback && isCorrectOpt && !isSelected ? (
                          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-600 text-white shrink-0">
                            Đáp án đúng (chọn thiếu)
                          </span>
                        ) : showInstantFeedback && !isCorrectOpt && isSelected ? (
                          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-600 text-white shrink-0">
                            Bạn chọn sai
                          </span>
                        ) : (
                          <span className="kbd text-[10px] text-slate-400 dark:text-white/30 group-hover:text-slate-600 dark:group-hover:text-white/60 transition-colors shrink-0">
                            Phím {oi + 1} / {optionChar}
                          </span>
                        )}
                      </button>
                    )
                  })}

                  {/* Nút xác nhận kiểm tra đáp án trong chế độ Ôn tập để không lộ kết quả ngay từ click đầu tiên */}
                  {isPracticeMode && !isAdaptive && instantPracticeFeedback && (
                    <div className="pt-1.5 flex flex-wrap items-center justify-between gap-3">
                      {!isCurrentMultiRevealed ? (
                        <>
                          <span className="text-xs text-slate-500 dark:text-white/50">
                            Tích chọn đủ các phương án bạn cho là đúng rồi bấm kiểm tra đáp án.
                          </span>
                          <button
                            type="button"
                            disabled={!isCurrentAnswered}
                            onClick={revealCurrentMultiAnswer}
                            className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white shadow-md shadow-purple-500/20 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                          >
                            <CheckCircle2 size={16} />
                            <span>Kiểm tra đáp án đã chọn</span>
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={resetCurrentMultiAnswer}
                          className="px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/15 text-slate-700 dark:text-white/80 hover:border-purple-400 transition-colors ml-auto"
                        >
                          <RefreshCw size={13} />
                          <span>Chọn lại câu này</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-3.5 mb-6">
                  {currentQ?.options?.map((opt, oi) => {
                    const optText = typeof opt === 'string' ? opt : opt.text || opt.optionText
                    const isSelected = selectedAnswerForCurrent === oi
                    const isCorrectOpt = opt.origOptIdx === currentQ.correctAnswer
                    const optionChar = String.fromCharCode(65 + oi)

                    // Chế độ Thi chính thức (!showInstantFeedback): Bảo mật tuyệt đối, chỉ hiện trạng thái đang chọn.
                    // Chế độ Ôn tập (showInstantFeedback = true): Tô màu Đáp án chuẩn & cảnh báo phương án sai tức thì!
                    let optionBtnStyle = isSelected
                      ? 'border-brand-600 dark:border-brand-500 bg-brand-50/80 dark:bg-brand-500/15 text-slate-900 dark:text-white shadow-md shadow-brand-500/10 scale-[1.005]'
                      : 'border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] text-slate-700 dark:text-white/80 hover:border-brand-300 dark:hover:border-white/25 hover:bg-slate-50 dark:hover:bg-white/[0.06] hover:text-slate-900 dark:hover:text-white'

                    let badgeStyle = isSelected
                      ? 'border-brand-500 bg-brand-600 text-white shadow'
                      : 'border-slate-200 dark:border-white/15 bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-white/40'

                    if (showInstantFeedback) {
                      if (isCorrectOpt) {
                        optionBtnStyle = 'border-emerald-500 bg-emerald-50/90 dark:bg-emerald-500/15 text-emerald-950 dark:text-white shadow-sm ring-1 ring-emerald-500/30'
                        badgeStyle = 'border-emerald-600 bg-emerald-600 text-white shadow'
                      } else if (isSelected && !isCorrectOpt) {
                        optionBtnStyle = 'border-rose-500 bg-rose-50/90 dark:bg-rose-500/15 text-rose-950 dark:text-white shadow-sm'
                        badgeStyle = 'border-rose-600 bg-rose-600 text-white shadow'
                      } else {
                        optionBtnStyle = 'border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-white/[0.02] text-slate-600 dark:text-white/60 opacity-85 hover:opacity-100'
                      }
                    }

                    return (
                      <button
                        key={oi}
                        type="button"
                        onClick={() => selectOption(oi)}
                        className={`w-full p-4 sm:p-4.5 rounded-2xl border text-left flex items-start sm:items-center gap-3.5 transition-all duration-150 group relative ${optionBtnStyle}`}
                      >
                        <span className={`w-8 h-8 rounded-xl border flex items-center justify-center text-xs font-bold font-mono flex-shrink-0 transition-all ${badgeStyle}`}>
                          {showInstantFeedback && isCorrectOpt ? '✓' : (showInstantFeedback && isSelected && !isCorrectOpt ? '✗' : optionChar)}
                        </span>

                        <span className="text-sm sm:text-base font-normal flex-1 leading-relaxed">
                          <RichStudyText text={optText} variant="inline" />
                        </span>

                        {showInstantFeedback && isCorrectOpt ? (
                          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-600 text-white shrink-0">
                            Đáp án đúng
                          </span>
                        ) : showInstantFeedback && isSelected && !isCorrectOpt ? (
                          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-600 text-white shrink-0">
                            Bạn chọn sai
                          </span>
                        ) : (
                          <span className="kbd text-[10px] text-slate-400 dark:text-white/30 group-hover:text-slate-600 dark:group-hover:text-white/60 transition-colors shrink-0">
                            Phím {oi + 1} / {optionChar}
                          </span>
                        )}
                      </button>
                    )
                  })}
                </div>
              )}

              {/* HỘP GIẢI THÍCH TỨC THÌ TRONG CHẾ ĐỘ ÔN TẬP (Hiểu ngay kiến thức không cần đọc lại slide) */}
              {showInstantFeedback && (
                <div className={`mb-7 rounded-2xl border-2 p-4 sm:p-5 transition-all animate-fadeIn ${
                  isCurrentCorrect
                    ? 'border-emerald-400/60 bg-emerald-50/50 dark:border-emerald-500/35 dark:bg-emerald-950/20'
                    : 'border-rose-400/60 bg-rose-50/40 dark:border-rose-500/35 dark:bg-rose-950/20'
                }`}>
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-200/80 dark:border-white/10">
                    <div className="flex items-center gap-2">
                      {isCurrentCorrect ? (
                        <CheckCircle2 size={20} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                      ) : (
                        <XCircle size={20} className="text-rose-600 dark:text-rose-400 shrink-0" />
                      )}
                      <span className={`font-display font-bold text-sm sm:text-base ${
                        isCurrentCorrect ? 'text-emerald-800 dark:text-emerald-300' : 'text-rose-800 dark:text-rose-300'
                      }`}>
                        {isCurrentCorrect
                          ? 'Chính xác! Bạn đã nắm vững bản chất câu này.'
                          : (isMultiChoiceCurrent
                            ? `Chưa chính xác — Bộ đáp án chuẩn là: ${correctDisplayLetters}`
                            : `Chưa chính xác — Đáp án chuẩn là phương án ${correctDisplayLetters}`)}
                      </span>
                    </div>
                    {currentQ?.topicName && (
                      <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        {currentQ.topicName}
                      </span>
                    )}
                  </div>

                  {currentQ?.explanation ? (
                    <RichStudyText text={currentQ.explanation} variant="explanation" />
                  ) : (
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      Hãy đối chiếu phương án đúng với khái niệm cốt lõi của chuyên đề để ghi nhớ sâu hơn.
                    </p>
                  )}
                </div>
              )}

              {/* Bottom Visual Navigation (Right/Left Alignment) */}
              <div className="flex items-center justify-between gap-3 pt-5 border-t border-slate-200 dark:border-white/8">
                {/* Back & Skip Buttons (Left Aligned) - Disabled in Adaptive Mode */}
                {!isAdaptive ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={goPrev}
                      disabled={currentIdx === 0 || submitting}
                      className="btn-secondary flex items-center gap-2 text-sm py-2.5 px-4 disabled:opacity-25"
                    >
                      <ChevronLeft size={16} />
                      <span>Câu trước <kbd className="kbd ml-1">←</kbd></span>
                    </button>

                    {currentIdx + 1 < totalQuestions && (
                      <button
                        type="button"
                        onClick={skipQuestion}
                        className="btn-secondary flex items-center gap-1.5 text-xs sm:text-sm py-2.5 px-3 text-slate-600 dark:text-white/70 hover:text-slate-900 dark:hover:text-white"
                        title="Trì hoãn câu hỏi này để làm sau (Tâm lý Deferred Choices - Phím S)"
                      >
                        <SkipForward size={14} />
                        <span>Bỏ qua (Làm sau) <kbd className="kbd text-[10px] ml-1">S</kbd></span>
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="text-xs text-slate-500 dark:text-white/40 flex items-center gap-1.5 font-medium">
                    <Sparkles size={14} className="text-brand-500" />
                    <span>Thuật toán thích ứng CAT</span>
                  </div>
                )}

                {/* Center Help Hint */}
                <span className="hidden sm:inline text-xs text-slate-500 dark:text-white/30">
                  {isAdaptive ? 'Nhấn Enter hoặc nút bên cạnh để gửi câu' : 'Phím F gắn cờ · Phím Enter nộp bài'}
                </span>

                {/* Next / Submit Button (Right Aligned) */}
                {isAdaptive ? (
                  <button
                    type="button"
                    onClick={submitAdaptiveStep}
                    disabled={adaptiveSubmitting}
                    className="btn-primary flex items-center gap-2 text-sm py-2.5 px-6 bg-brand-600 hover:bg-brand-500 shadow-md shadow-brand-500/20"
                  >
                    {adaptiveSubmitting ? (
                      <Loader2 size={16} className="animate-spin" />
                    ) : (
                      <Sparkles size={16} />
                    )}
                    <span>Xác nhận & Sang câu kế tiếp <kbd className="kbd ml-1 text-white/80">Enter</kbd></span>
                  </button>
                ) : isLastQuestion ? (
                  <button
                    type="button"
                    onClick={handleOpenReview}
                    disabled={submitting}
                    className="btn-primary flex items-center gap-2 text-sm py-2.5 px-6 bg-emerald-600 hover:bg-emerald-500"
                  >
                    <Send size={15} />
                    <span>Xem lại & Nộp bài <kbd className="kbd ml-1 text-white/80">Enter</kbd></span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={goNext}
                    disabled={submitting}
                    className="btn-primary flex items-center gap-2 text-sm py-2.5 px-5"
                  >
                    <span>Câu kế tiếp <kbd className="kbd ml-1 text-white/80">→</kbd></span>
                    <ChevronRight size={16} />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* SECOND PANEL: QUESTION PALETTE HOẶC ADAPTIVE TRAJECTORY */}
          {showPalette && !isFloatingPalette && (
            <div className="lg:col-span-4 xl:col-span-3 panel-sidebar sticky top-20">
              {isAdaptive ? (
                <div>
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-200 dark:border-white/10">
                    <div className="flex items-center gap-2">
                      <Sparkles size={16} className="text-brand-600 dark:text-brand-400" />
                      <h3 className="font-display font-semibold text-slate-900 dark:text-white text-sm">Hành trình Thích ứng</h3>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setIsFloatingPalette(true)}
                        className="p-1 rounded-lg hover:bg-slate-200 dark:hover:bg-white/10 text-slate-500 dark:text-white/40 transition-colors"
                        title="Tách thành Khung di động nổi (Movable Panel - Kéo thả tự do)"
                      >
                        <Move size={14} />
                      </button>
                      <span className="text-xs text-brand-600 dark:text-brand-400 font-mono font-bold">
                        Bước {adaptiveStep}
                      </span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-brand-50/50 dark:bg-brand-950/20 border border-brand-500/20 text-xs mb-4 space-y-1.5">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-600 dark:text-white/70 font-medium">Trạng thái thích ứng:</span>
                      <span className="font-semibold text-brand-600 dark:text-brand-400 flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                        Đang diễn ra
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-[11px] text-slate-500 dark:text-white/60">
                      <span>Mô hình đo lường:</span>
                      <span className="font-mono font-medium">Elo-IRT Cân bằng</span>
                    </div>
                    <p className="text-[10px] text-slate-500 dark:text-white/50 pt-1 border-t border-brand-500/10 leading-relaxed">
                      Điểm năng lực và kết quả từng câu được bảo mật tuyệt đối cho đến khi nộp bài.
                    </p>
                  </div>

                  <h4 className="text-xs font-bold text-slate-700 dark:text-white/70 uppercase tracking-wider mb-2">
                    Các câu đã làm ({adaptiveHistory.length})
                  </h4>
                  <div className="space-y-2 max-h-[48vh] overflow-y-auto pr-1">
                    {adaptiveHistory.length === 0 ? (
                      <p className="text-xs text-slate-400 dark:text-white/40 italic py-2">
                        Đang làm câu khởi đầu... Tiến trình sẽ cập nhật sau mỗi câu trả lời.
                      </p>
                    ) : (
                      adaptiveHistory.map((h, i) => (
                        <div key={i} className="flex items-center justify-between p-2.5 rounded-lg border border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-white/[0.02] text-xs">
                          <div className="flex items-center gap-2">
                            <span className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white bg-brand-600">
                              ✓
                            </span>
                            <span className="font-medium text-slate-800 dark:text-white">Câu #{h.step || (i + 1)}</span>
                          </div>
                          <span className="text-slate-400 text-xs font-mono">Đã ghi nhận</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-200 dark:border-white/10">
                    <div className="flex items-center gap-2">
                      <LayoutGrid size={16} className="text-brand-600 dark:text-brand-400" />
                      <h3 className="font-display font-semibold text-slate-900 dark:text-white text-sm">Bảng Lưới Câu Hỏi</h3>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setIsFloatingPalette(true)}
                        className="p-1 rounded-lg hover:bg-slate-200 dark:hover:bg-white/10 text-slate-500 dark:text-white/40 transition-colors"
                        title="Tách thành Khung di động nổi (Movable Panel - Kéo thả tự do)"
                      >
                        <Move size={14} />
                      </button>
                      <span className="text-xs text-slate-500 dark:text-white/40 font-mono font-medium">
                        {answeredCount}/{totalQuestions} đã làm
                      </span>
                    </div>
                  </div>

              {/* Status Legend (Bảo mật: Không phân biệt đúng/sai trong khi thi) */}
              <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-600 dark:text-white/50 mb-4 pb-3 border-b border-slate-200 dark:border-white/5">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-brand-500"></span> Đang làm
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Đã chọn
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span> Đã gắn cờ
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-white/20"></span> Chưa làm
                </span>
              </div>

              {/* Spatial Grid: Nút bấm trực quan các câu 1..N */}
              <div className="grid grid-cols-5 sm:grid-cols-6 lg:grid-cols-5 gap-2 max-h-[48vh] overflow-y-auto pr-1">
                {activeQuestions.map((dq, qIdx) => {
                  const ans = answers[dq.origQIdx]
                  const isAnswered = isAnswerComplete(ans)
                  const isFlagged = flags[qIdx]
                  const isCurrent = currentIdx === qIdx

                  let btnStyle = 'border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-white/40 hover:border-slate-300 dark:hover:border-white/25 hover:text-slate-900 dark:hover:text-white'

                  if (isCurrent) {
                    btnStyle = 'border-brand-500 bg-brand-600 text-white font-bold ring-2 ring-brand-400/50 shadow-md'
                  } else if (isFlagged) {
                    btnStyle = 'border-amber-300 dark:border-amber-500/50 bg-amber-50 dark:bg-amber-500/25 text-amber-700 dark:text-amber-300 font-semibold'
                  } else if (isAnswered) {
                    if (isPracticeMode && instantPracticeFeedback && dq.questionType === 'multiple_choice' && !revealedMultiQuestions[dq.origQIdx]) {
                      btnStyle = 'border-purple-400 dark:border-purple-500/40 bg-purple-50 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 font-semibold'
                    } else {
                      const isCellRight = isPracticeMode && instantPracticeFeedback ? isQuestionAnswerCorrect(dq, ans) : true
                      btnStyle = isCellRight
                        ? 'border-emerald-400 dark:border-emerald-500/40 bg-emerald-50 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-semibold'
                        : 'border-rose-400 dark:border-rose-500/40 bg-rose-50 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300 font-semibold'
                    }
                  }

                  return (
                    <button
                      key={qIdx}
                      type="button"
                      onClick={() => jumpToQuestion(qIdx)}
                      className={`h-9 rounded-xl border text-xs font-mono transition-all flex items-center justify-center relative ${btnStyle}`}
                      title={`Câu ${qIdx + 1}${isFlagged ? ' (Đã gắn cờ)' : isAnswered ? ' (Đã trả lời)' : ''}`}
                    >
                      {qIdx + 1}
                      {isFlagged && (
                        <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-amber-400 ring-2 ring-black" />
                      )}
                    </button>
                  )
                })}
              </div>

              {/* Submit CTA in Sidebar */}
              <div className="mt-6 pt-4 border-t border-slate-200 dark:border-white/10">
                <button
                  type="button"
                  onClick={handleOpenReview}
                  disabled={submitting}
                  className="w-full btn-primary text-xs py-2.5 flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500"
                >
                  <Send size={14} />
                  <span>Nộp Bài Thi Ngay</span>
                </button>
              </div>
                </>
              )}
            </div>
          )}
        </div>
        )}
      </div>

      {/* PHÂN NHÓM & BỐ CỤC: MOVABLE PANELS (Jenifer Tidwell Chapter 4) */}
      {showPalette && isFloatingPalette && (
        <div
          style={{
            position: 'fixed',
            left: `${palettePos.x}px`,
            top: `${palettePos.y}px`,
            width: 'min(320px, calc(100vw - 32px))',
            zIndex: 45
          }}
          className="select-none overflow-hidden rounded-2xl border-2 border-brand-300 bg-white shadow-2xl dark:border-brand-500/60 dark:bg-[var(--card-bg)]"
        >
          {/* Header as Drag Handle */}
          <div
            onMouseDown={handlePaletteDragStart}
            className="flex cursor-grab items-center justify-between border-b border-brand-200 bg-brand-50 px-3.5 py-2.5 text-xs text-brand-900 active:cursor-grabbing dark:border-brand-500/30 dark:bg-brand-500/10 dark:text-brand-200"
            title="Nhấn giữ và kéo để di chuyển bảng câu hỏi"
          >
            <div className="flex items-center gap-1.5 font-bold">
              <GripVertical size={16} className="text-brand-600 dark:text-brand-300" />
              <span>Bảng câu hỏi nổi</span>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setIsFloatingPalette(false)}
                className="px-2 py-0.5 rounded-lg bg-indigo-100 hover:bg-indigo-200 dark:bg-white/10 dark:hover:bg-white/20 text-indigo-700 dark:text-white font-medium text-[11px] transition-colors"
                title="Ghim lại về thanh bên cạnh (Docking Panel)"
              >
                Ghim lại
              </button>
              <button
                type="button"
                onClick={() => setShowPalette(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-white/10 transition-colors"
                title="Đóng bảng câu hỏi"
              >
                <X size={14} />
              </button>
            </div>
          </div>

          {/* Palette Content */}
          <div className="p-3.5 max-h-[70vh] overflow-y-auto">
            {isAdaptive ? (
              <div>
                <div className="p-2.5 rounded-xl bg-brand-50/50 dark:bg-brand-950/20 border border-brand-500/20 text-xs mb-3 space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600 dark:text-white/70 font-medium">Trạng thái:</span>
                    <span className="font-semibold text-brand-600 dark:text-brand-400 text-[11px]">Đang thích ứng</span>
                  </div>
                  <p className="text-[10px] text-slate-500 dark:text-white/50 leading-relaxed">
                    Năng lực (θ) và kết quả được bảo mật đến khi nộp bài.
                  </p>
                </div>

                <h4 className="text-[11px] font-bold text-slate-700 dark:text-white/70 uppercase tracking-wider mb-2">
                  Lịch sử ({adaptiveHistory.length})
                </h4>
                <div className="space-y-1.5 max-h-[35vh] overflow-y-auto pr-1">
                  {adaptiveHistory.length === 0 ? (
                    <p className="text-xs text-slate-400 dark:text-white/40 italic py-1">
                      Đang thực hiện câu mở đầu...
                    </p>
                  ) : (
                    adaptiveHistory.map((h, i) => (
                      <div key={i} className="flex items-center justify-between p-2 rounded-lg border border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-white/[0.02] text-xs">
                        <div className="flex items-center gap-1.5">
                          <span className="w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold text-white bg-brand-600">
                            ✓
                          </span>
                          <span className="font-medium text-slate-800 dark:text-white">Câu #{h.step || (i + 1)}</span>
                        </div>
                        <span className="text-[11px] text-slate-400 font-mono">Đã nộp</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            ) : (
              <div>
                <div className="grid grid-cols-2 gap-1.5 text-[10px] text-slate-600 dark:text-white/50 mb-3 pb-2 border-b border-slate-200 dark:border-white/5">
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Đã chọn
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-amber-400"></span> Gắn cờ
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-brand-500"></span> Đang làm
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-white/20"></span> Chưa làm
                  </span>
                </div>

                <div className="grid grid-cols-5 gap-1.5 max-h-[40vh] overflow-y-auto pr-1">
                  {activeQuestions.map((dq, qIdx) => {
                    const ans = answers[dq.origQIdx]
                    const isAnswered = isAnswerComplete(ans)
                    const isFlagged = flags[qIdx]
                    const isCurrent = currentIdx === qIdx

                    let btnStyle = 'border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-white/40 hover:border-slate-300 dark:hover:border-white/25 hover:text-slate-900 dark:hover:text-white'

                    if (isCurrent) {
                      btnStyle = 'border-brand-500 bg-brand-600 text-white font-bold ring-2 ring-brand-400/50 shadow-md'
                    } else if (isFlagged) {
                      btnStyle = 'border-amber-300 dark:border-amber-500/50 bg-amber-50 dark:bg-amber-500/25 text-amber-700 dark:text-amber-300 font-semibold'
                    } else if (isAnswered) {
                      if (isPracticeMode && instantPracticeFeedback && dq.questionType === 'multiple_choice' && !revealedMultiQuestions[dq.origQIdx]) {
                        btnStyle = 'border-purple-300 dark:border-purple-500/40 bg-purple-50 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 font-semibold'
                      } else {
                        const isCellRight = isPracticeMode && instantPracticeFeedback ? isQuestionAnswerCorrect(dq, ans) : true
                        btnStyle = isCellRight
                          ? 'border-emerald-300 dark:border-emerald-500/40 bg-emerald-50 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-semibold'
                          : 'border-rose-300 dark:border-rose-500/40 bg-rose-50 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300 font-semibold'
                      }
                    }

                    return (
                      <button
                        key={qIdx}
                        type="button"
                        onClick={() => jumpToQuestion(qIdx)}
                        className={`h-8 rounded-lg border text-xs font-mono transition-all flex items-center justify-center relative ${btnStyle}`}
                      >
                        {qIdx + 1}
                        {isFlagged && (
                          <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-amber-400 ring-1 ring-black" />
                        )}
                      </button>
                    )
                  })}
                </div>

                <div className="mt-3 pt-3 border-t border-slate-200 dark:border-white/10">
                  <button
                    type="button"
                    onClick={handleOpenReview}
                    disabled={submitting}
                    className="w-full btn-primary text-xs py-2 flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-500"
                  >
                    <Send size={13} />
                    <span>Nộp Bài Thi</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Cửa sổ hiển thị nội dung kiến thức bổ trợ. */}
      {showBranchModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div
            className="modal-card relative w-full max-w-xl p-6 shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-200 dark:border-white/10">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-300">
                  <Compass size={22} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="badge border border-brand-500/20 bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-300">
                      Khám phá thêm kiến thức
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">Bài đọc bổ trợ · 2 phút</span>
                  </div>
                  <h3 className="mt-1 text-lg font-bold">
                    Tìm hiểu sâu hơn về chủ đề
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowBranchModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                title="Đóng nhánh tri thức"
              >
                <X size={18} />
              </button>
            </div>

            {/* Branch Content Body */}
            <div className="mt-4 max-h-[60vh] space-y-4 overflow-y-auto pr-1 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
              <div className="rounded-xl border border-brand-200 bg-brand-50/60 p-3.5 dark:border-brand-500/20 dark:bg-brand-500/5">
                <p className="mb-1 flex items-center gap-1.5 font-semibold text-slate-900 dark:text-white">
                  <BookOpen size={15} className="text-brand-600 dark:text-brand-300" />
                  Chủ đề câu hỏi #{currentIdx + 1}:
                </p>
                <p className="italic text-slate-700 dark:text-white/70">
                  "{currentQ?.questionText || currentQ?.question}"
                </p>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 dark:text-white mb-1.5 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-600"></span>
                  Bối cảnh và giải thích trọng tâm
                </h4>
                {(isTeacherOrAdmin || isPracticeMode) && currentQ?.explanation ? (
                  <RichStudyText text={currentQ.explanation} variant="explanation" />
                ) : (
                  <p className="text-slate-600 dark:text-white/70">
                    Bối cảnh học phần: Câu hỏi này đánh giá năng lực hiểu biết và vận dụng kiến thức chuyên ngành. Thí sinh lưu ý phân tích kỹ đề bài và vận dụng lý thuyết cốt lõi để đưa ra lựa chọn chính xác nhất.
                  </p>
                )}
              </div>

              <div>
                <h4 className="font-bold text-slate-900 dark:text-white mb-1.5 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-600"></span>
                  Góc nhìn mở rộng và ứng dụng
                </h4>
                <p className="text-slate-600 dark:text-white/70">
                  Hãy liên hệ khái niệm trong câu hỏi với tình huống thực tế. Việc tìm hiểu thêm giúp củng cố kiến thức và mở rộng hiểu biết mà không làm mất tiến trình bài thi.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/70 dark:border-amber-500/20 text-amber-900 dark:text-amber-200 text-xs">
                <strong>Gợi ý ôn tập:</strong> Sau khi đọc, bạn có thể quay lại làm bài. Tiến trình và thời gian làm bài vẫn được giữ nguyên.
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-between pt-4 mt-4 border-t border-slate-200 dark:border-white/10">
              <span className="text-[11px] text-slate-500 dark:text-white/40">
                Nhấn <kbd className="kbd text-[10px]">Esc</kbd> để đóng nhanh
              </span>
              <button
                type="button"
                onClick={() => setShowBranchModal(false)}
                className="btn-primary text-xs py-2 px-5 bg-indigo-600 hover:bg-indigo-500 text-white"
              >
                Quay lại làm bài thi
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SAFE EXPLORATION: Review & Submit Confirmation Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div
            className="modal-card max-w-lg w-full relative"
            onClick={e => e.stopPropagation()}
          >
            <div className="text-center pb-4 border-b border-slate-200 dark:border-white/10 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-500/20 text-brand-600 dark:text-brand-400 mx-auto flex items-center justify-center mb-3">
                <CheckCircle2 size={24} />
              </div>
              <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white">Kiểm Tra Lại Trước Khi Nộp Bài</h3>
              <p className="text-slate-500 dark:text-white/40 text-xs mt-1">Đảm bảo bạn đã hoàn thành trọn vẹn bài kiểm tra</p>
            </div>

            {/* Summary Property Sheet */}
            <div className="grid grid-cols-3 gap-3 my-4">
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-center">
                <p className="font-mono font-bold text-xl text-emerald-600 dark:text-emerald-400">{answeredCount}</p>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 font-medium mt-0.5">Đã trả lời</p>
              </div>
              <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 text-center">
                <p className="font-mono font-bold text-xl text-amber-600 dark:text-amber-400">{flaggedCount}</p>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 font-medium mt-0.5">Gắn cờ xem lại</p>
              </div>
              <div className="p-3 rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-center">
                <p className="font-mono font-bold text-xl text-red-600 dark:text-red-400">{totalQuestions - answeredCount}</p>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 font-medium mt-0.5">Chưa làm</p>
              </div>
            </div>

            {totalQuestions - answeredCount > 0 && (
              <div className="rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 text-amber-800 dark:text-amber-300 text-xs flex items-start gap-2 p-3 mb-4">
                <AlertCircle size={15} className="flex-shrink-0 mt-0.5" />
                <span>
                  Bạn vẫn còn <strong>{totalQuestions - answeredCount} câu chưa chọn đáp án</strong>. Các câu chưa làm sẽ không được tính điểm.
                </span>
              </div>
            )}

            {submitError && (
              <div className="rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/30 text-red-700 dark:text-red-300 text-xs flex items-start gap-2.5 p-3.5 mb-4 shadow-sm">
                <AlertCircle size={18} className="flex-shrink-0 mt-0.5 text-red-600 dark:text-red-400" />
                <div>
                  <p className="font-bold text-red-800 dark:text-red-200">Không thể nộp bài thi:</p>
                  <p className="mt-0.5 text-red-700 dark:text-red-300">{submitError}</p>
                </div>
              </div>
            )}

            <div className="flex gap-3 mt-6">
              <button
                type="button"
                onClick={() => setShowReviewModal(false)}
                className="btn-secondary flex-1 text-sm py-2.5"
              >
                Tiếp tục làm bài
              </button>
              <button
                type="button"
                onClick={() => doSubmitQuiz()}
                disabled={submitting}
                className="btn-primary flex-1 text-sm py-2.5 flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500"
              >
                {submitting ? <Loader2 size={16} className="animate-spin" /> : <Send size={15} />}
                <span>Xác nhận Nộp Bài</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TẠM DỪNG & RỜI PHÒNG THI (Tâm lý Changes in Midstream & Safe Exploration) */}
      {showPauseModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="modal-card max-w-md w-full p-6 text-center">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/15 text-amber-500 mx-auto flex items-center justify-center mb-3.5">
              <PauseCircle size={32} />
            </div>
            <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
              Tạm dừng và lưu tiến trình bài thi?
            </h3>
            <p className="text-slate-600 dark:text-white/60 text-xs mt-2 leading-relaxed">
              Toàn bộ đáp án bạn đã chọn đã được hệ thống lưu nháp an toàn. Bạn có thể rời phòng thi và quay lại Bảng điều khiển để tiếp tục làm bài bất cứ khi nào bạn rảnh!
            </p>
            <div className="flex gap-2.5 mt-5">
              <button
                type="button"
                onClick={() => setShowPauseModal(false)}
                className="btn-secondary flex-1 py-2 text-xs"
              >
                Tiếp tục làm bài
              </button>
              <button
                type="button"
                onClick={() => navigate('/dashboard')}
                className="btn-primary flex-1 py-2 text-xs bg-brand-600 hover:bg-brand-500 text-white"
              >
                Về bảng điều khiển
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cảnh báo giám sát khi rời tab hoặc có thao tác đáng ngờ. */}
      {!isPracticeMode && showTabWarningModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
          <div className="modal-card max-w-md w-full border-2 border-amber-500/60 p-6 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-amber-500/15 text-amber-700 dark:text-amber-300">
              <AlertTriangle size={36} />
            </div>
            <span className="badge mb-3 bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-200">
              Giám sát gian lận
            </span>
            <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white">
              {violationReason === 'sidebar_opened_violation'
                ? 'Phát hiện mở bảng điều khiển bên'
                : violationReason === 'sidebar_shortcut_blocked'
                  ? 'Đã chặn phím tắt mở bảng điều khiển bên'
                : violationReason === 'extension_sidebar_detected' || violationReason === 'extension_iframe_detected'
                  ? 'Phát hiện tiện ích mở rộng trên trang thi'
                : violationReason === 'loss_of_focus_extension' || violationReason === 'toolbar_extension_access'
                  ? 'Phát hiện rời màn hình thi hoặc mở Tiện ích'
                : violationReason === 'extension_injected'
                  ? 'Phát hiện tiện ích can thiệp vào đề thi'
                : violationReason === 'extension_iframe_click' || violationReason === 'foreign_element_focus'
                  ? 'Tương tác với cửa sổ phụ'
                : violationReason === 'exit_fullscreen'
                  ? 'Đã thoát chế độ toàn màn hình'
                  : 'Cảnh báo giám sát thi trực tuyến'}
            </h3>
            <div className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800 dark:bg-amber-500/15 dark:text-amber-200">
              Số lần rời trang: {tabSwitchCount}/3
            </div>
            <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-left text-xs leading-relaxed text-amber-950 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-100">
              {violationReason === 'sidebar_opened_violation' ? (
                <>
                  Hệ thống phát hiện giao diện phòng thi bị thu hẹp do bạn vừa <strong>mở Bảng điều khiển phụ (Chrome Side Panel, Edge Copilot Sidebar hoặc chia đôi màn hình)</strong>!
                </>
              ) : violationReason === 'sidebar_shortcut_blocked' ? (
                <>
                  Hệ thống vừa phát hiện và <strong>chặn tổ hợp phím tắt mở Bảng điều khiển phụ (Sidebar / Tiện ích mở rộng AI)</strong>!
                </>
              ) : violationReason === 'extension_sidebar_detected' || violationReason === 'extension_iframe_detected' ? (
                <>
                  Hệ thống vừa phát hiện và <strong>tự động gỡ bỏ khung tiện ích mở rộng (Sidebar / Iframe)</strong> vừa xuất hiện trên trang thi của bạn!
                </>
              ) : violationReason === 'loss_of_focus_extension' || violationReason === 'toolbar_extension_access' ? (
                <>
                  Hệ thống phát hiện bạn vừa <strong>rời khỏi cửa sổ bài thi (mở cửa sổ khác, vuốt chuyển không gian màn hình) hoặc bấm mở Tiện ích mở rộng (Extension)</strong> trên thanh công cụ trình duyệt!
                </>
              ) : violationReason === 'extension_injected' ? (
                <>
                  Hệ thống vừa phát hiện và <strong>tự động chặn/tiêu hủy một Tiện ích mở rộng (Extension)</strong> vừa cố tình can thiệp vào trang thi của bạn!
                </>
              ) : violationReason === 'exit_fullscreen' ? (
                <>
                  Bạn vừa <strong>thoát chế độ Toàn Màn Hình</strong> hoặc thu nhỏ cửa sổ trình duyệt!
                </>
              ) : (
                <>
                  Bạn vừa rời khỏi tab bài thi hoặc chuyển sang cửa sổ trình duyệt/ứng dụng khác!
                </>
              )}
              <br /><br />
              <strong>Lưu ý:</strong> Hành vi này (lần thứ <strong>{tabSwitchCount}</strong>) đã được gửi đến bảng điều khiển của giảng viên. Nếu vượt quá giới hạn, bài thi có thể bị đánh dấu gian lận và hủy kết quả.
            </p>

            {tabSwitchCount === 3 && (
              <div className="mt-3 rounded-xl border border-amber-500/40 bg-amber-100 p-3.5 text-left text-xs font-semibold text-amber-950 dark:bg-amber-500/15 dark:text-amber-100">
                Bạn đã đạt giới hạn 3 lần rời trang. Nếu tiếp tục, hệ thống sẽ dừng bài thi và tự động nộp bài.
              </div>
            )}

            <div className="flex flex-col gap-2 mt-5">
              {!isFullscreen && (
                <button
                  type="button"
                  onClick={async () => {
                    setShowTabWarningModal(false)
                    try {
                      await document.documentElement.requestFullscreen()
                      setIsFullscreen(true)
                      isFullscreenRef.current = true
                    } catch {}
                  }}
                  className="btn-primary flex w-full items-center justify-center gap-2 py-2.5 text-xs font-bold"
                >
                  <Maximize2 size={15} />
                  Bật toàn màn hình và tiếp tục làm bài
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowTabWarningModal(false)}
                className="w-full py-2.5 text-xs bg-slate-100 hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/15 text-slate-700 dark:text-white font-bold rounded-xl transition"
              >
                Đã hiểu, tiếp tục làm bài
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cửa sổ thông báo đình chỉ bài thi theo quy chế. */}
      {!isPracticeMode && isDisqualified && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-red-950/90 backdrop-blur-xl animate-fade-in">
          <div className="modal-card w-full max-w-lg border-2 border-red-500 p-8 text-center">
            <div className="w-20 h-20 rounded-full bg-red-500/20 text-red-500 mx-auto flex items-center justify-center mb-5 ring-8 ring-red-500/10 animate-bounce">
              <ShieldAlert size={44} className="text-red-500" />
            </div>

            <span className="px-3.5 py-1 rounded-full bg-red-500/15 text-red-600 dark:text-red-400 font-mono font-bold text-xs uppercase tracking-wider border border-red-500/30">
              Vi phạm quy chế: {tabSwitchCount} lần (vượt quá giới hạn 3 lần)
            </span>

            <h2 className="font-display font-bold text-2xl text-slate-900 dark:text-white mt-4">
              Bài thi đã bị đình chỉ
            </h2>

            <p className="text-slate-600 dark:text-white/70 text-sm mt-3 leading-relaxed text-left bg-slate-100/70 dark:bg-white/5 p-4 rounded-xl border border-slate-200/80 dark:border-white/10">
              Hệ thống ghi nhận bạn đã vi phạm quy chế thi <strong>quá 3 lần</strong> (rời màn hình, mở tiện ích mở rộng hoặc thanh bên)!
              <br /><br />
              Theo quy chế phòng thi, bài thi của bạn đã bị <strong>dừng ngay lập tức</strong>. Toàn bộ câu trả lời hiện tại đang được hệ thống tự động khóa và nộp lên máy chủ.
            </p>

            <div className="mt-6 p-4 rounded-2xl bg-red-500/10 border border-red-500/25 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Loader2 size={24} className="animate-spin text-red-500 shrink-0" />
                <span className="text-xs font-bold text-red-600 dark:text-red-400 text-left">
                  {submitting ? 'Đang nộp bài thi lên máy chủ…' : `Tự động nộp bài sau ${disqualifiedCountdown}s…`}
                </span>
              </div>
              <button
                type="button"
                disabled={submitting}
                onClick={() => {
                  if (doSubmitQuizRef.current) {
                    doSubmitQuizRef.current(tabSwitchCountRef.current, true)
                  }
                }}
                className="btn-primary py-2 px-4 text-xs bg-red-600 hover:bg-red-500 text-white font-bold shrink-0 shadow-lg shadow-red-500/30"
              >
                Nộp ngay
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Keyboard Shortcuts Discovery Modal */}
      <KeyboardHelpModal isOpen={showHelpModal} onClose={() => setShowHelpModal(false)} />
    </div>
  )
}
