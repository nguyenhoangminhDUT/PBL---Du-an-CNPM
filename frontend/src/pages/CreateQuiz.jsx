import { useState, useEffect, useLayoutEffect, useMemo } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import api from '../api'
import Breadcrumbs from '../components/Breadcrumbs'
import { Tabs } from '../components/ui'
import {
  answerKeywords, compactChoices, keywordText, selectedAnswers, validateQuizQuestion, validateQuizSettings
} from '../utils/quizValidation'
import {
  Plus,
  Trash2,
  Copy,
  Loader2,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Sliders,
  FileText,
  AlertCircle,
  Layers,
  Upload,
  FileUp,
  Database,
  Shuffle,
  KeyRound,
  Search,
  Check,
  ShieldAlert,
  Lightbulb
} from 'lucide-react'

// Starter Templates (Tâm lý SATISFICING: Smart Defaults & 1-Click Templates)
const STARTER_TEMPLATES = [
  {
    title: 'Kiểm Tra Clean Architecture & Design Patterns',
    category: 'Software Engineering',
    difficulty: 'medium',
    description: 'Đánh giá kiến thức phân tầng Clean Architecture, Nguyên lý SOLID và Design Patterns.'
  },
  {
    title: 'Trắc Nghiệm Cơ Sở Dữ Liệu & PostgreSQL',
    category: 'Database',
    difficulty: 'medium',
    description: 'Kiểm tra về SQL 3NF, Indexing, Khóa chính, Khóa ngoại và Transactions.'
  },
  {
    title: 'Lập Trình Web Hiện Đại (React & Node.js)',
    category: 'Web Development',
    difficulty: 'easy',
    description: 'Kiểm tra kiến thức cốt lõi về React hooks, RESTful API và Express middleware.'
  }
]

const createEmptyQuestion = () => ({
  _id: Math.random().toString(36).slice(2),
  question: '',
  questionType: 'single_choice', // 'single_choice' | 'multiple_choice' | 'true_false' | 'fill_blank' | 'short_answer'
  options: ['', '', '', ''],
  correctAnswer: 0,
  correctAnswers: [0],
  fillBlankKeywords: '',
  shortAnswerRubric: 'Độ chính xác khái niệm (40%), Ví dụ minh họa (30%), Lập luận logic (30%)',
  explanation: '',
  timeLimitSeconds: 30
})

function editableOptions(q) {
  const options = (q.options || []).map(o => typeof o === 'string' ? o : o?.text || o?.optionText || '')
  if (q.questionType === 'true_false') return ['Đúng', 'Sai']
  while (options.length < 4) options.push('')
  return options
}

function inputProps(field, errors, classes = '') {
  const invalid = Boolean(errors[field])
  return {
    id: `quiz-${field}`,
    'aria-invalid': invalid || undefined,
    'aria-describedby': invalid ? `quiz-${field}-error` : undefined,
    className: `input ${classes} ${invalid ? '!border-red-500 focus:!ring-red-500/25 focus-visible:!outline-red-600 dark:!border-red-400 dark:focus-visible:!outline-red-400' : ''}`
  }
}

function FieldError({ field, errors }) {
  if (!errors[field]) return null
  return (
    <p id={`quiz-${field}-error`} className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-red-700 dark:text-red-300">
      <AlertCircle size={16} aria-hidden="true" className="mt-0.5 shrink-0" />
      {errors[field]}
    </p>
  )
}

function ChoiceOptions({ question, errors, update }) {
  const multiple = question.questionType === 'multiple_choice'
  const selected = selectedAnswers(question)
  const selectedButton = multiple ? 'border-purple-500 bg-purple-600 text-white' : 'border-brand-500 bg-brand-600 text-white'
  const unselectedButton = errors.selection
    ? 'border-red-500 text-red-700 dark:text-red-300'
    : 'border-slate-300 text-slate-600 hover:border-brand-400 dark:border-white/25 dark:text-white/70'
  const selectedInput = multiple
    ? 'border-purple-500/60 bg-purple-50/40 dark:bg-purple-500/5'
    : 'border-brand-500/60 bg-brand-50/40 dark:bg-brand-500/5'
  const select = index => {
    if (!multiple) {
      update({ correctAnswer: index, correctAnswers: [index] })
      return
    }
    const correctAnswers = selected.includes(index) ? selected.filter(i => i !== index) : [...selected, index]
    update({ correctAnswers })
  }

  return (
    <fieldset className="min-w-0">
      <legend className="label">
        Các phương án trả lời *
        <span className="ml-1 text-xs font-normal text-slate-600 dark:text-slate-300">
          {multiple ? 'Tích các ô vuông để chọn đáp án đúng.' : 'Bấm nút tròn để chọn đáp án đúng.'}
        </span>
      </legend>
      <FieldError field="selection" errors={errors} />
      <div className="mt-2 space-y-3">
        {question.options.map((option, index) => {
          const field = `option-${index}`
          const letter = String.fromCharCode(65 + index)
          const correct = selected.includes(index)
          return (
            <div key={field}>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  id={index === 0 ? 'quiz-selection' : undefined}
                  aria-pressed={correct}
                  aria-label={`Chọn phương án ${letter} làm đáp án đúng`}
                  aria-invalid={errors.selection ? true : undefined}
                  aria-describedby={errors.selection ? 'quiz-selection-error' : undefined}
                  onClick={() => select(index)}
                  className={`h-8 w-8 shrink-0 border text-xs font-bold transition-colors focus-visible:ring-2 focus-visible:ring-brand-500 ${
                    multiple ? 'rounded-lg' : 'rounded-full'
                  } ${correct ? selectedButton : unselectedButton}`}
                >
                  {multiple && correct ? '✓' : letter}
                </button>
                <input
                  {...inputProps(field, errors, `min-w-0 text-sm py-2.5 ${correct && !errors[field] ? selectedInput : ''}`)}
                  type="text"
                  aria-label={`Phương án ${letter}`}
                  placeholder={`Phương án ${letter}`}
                  value={option}
                  onChange={e => {
                    const options = [...question.options]
                    options[index] = e.target.value
                    update({ options })
                  }}
                />
              </div>
              <div className="ml-10"><FieldError field={field} errors={errors} /></div>
            </div>
          )
        })}
      </div>
    </fieldset>
  )
}

export default function CreateQuiz() {
  const navigate = useNavigate()
  const location = useLocation()

  // Wizard Steps (Kiến trúc thông tin WIZARD):
  // 1: Thông tin cơ bản -> 2: Soạn câu hỏi / AI -> 3: Xem trước & Xuất bản
  const [currentStep, setCurrentStep] = useState(1)

  // Meta Information (Bao gồm Khung giờ thi, Mã PIN & Tùy chọn xáo trộn)
  const [meta, setMeta] = useState({
    title: '',
    description: '',
    category: 'Software Engineering',
    difficulty: 'medium',
    isPublished: true,
    timeLimitMinutes: 15,
    accessCode: '',
    startTime: '',
    endTime: '',
    shuffleQuestions: false,
    shuffleOptions: false,
    isAdaptive: false,
    minQuestions: 8,
    maxQuestions: 15,
    quizType: 'exam' // 'exam' (Phòng thi chính thức) | 'practice' (Góc ôn tập tự luyện)
  })

  // Questions List
  const [questions, setQuestions] = useState([createEmptyQuestion()])
  const [activeQIndex, setActiveQIndex] = useState(0) // Dùng cho Two-Panel Selector

  // AI Generator state (Responsive Disclosure & RAG Document Upload)
  const [showAiModal, setShowAiModal] = useState(false)
  const [aiSourceMode, setAiSourceMode] = useState('prompt') // 'prompt' | 'document'
  const [aiTopic, setAiTopic] = useState('')
  const [aiCount, setAiCount] = useState(5)
  const [aiLoading, setAiLoading] = useState(false)
  const [aiError, setAiError] = useState('')

  // State cho RAG Upload tài liệu (PDF Slide / Bài giảng)
  const [docFile, setDocFile] = useState(null)
  const [docTopic, setDocTopic] = useState('')
  const [docCount, setDocCount] = useState(5)
  const [docDifficulty, setDocDifficulty] = useState('medium')
  const [customApiKey, setCustomApiKey] = useState(() => localStorage.getItem('gemini_api_key') || '')
  const [showKeyConfig, setShowKeyConfig] = useState(false)

  // Ma trận đề thi (FR-05 & FR-06 Matrix Generator)
  const [useMatrix, setUseMatrix] = useState(false)
  const [matrixEasy, setMatrixEasy] = useState(2)
  const [matrixMedium, setMatrixMedium] = useState(2)
  const [matrixHard, setMatrixHard] = useState(1)

  // Nhập đề thi hàng loạt từ Word / Excel / Văn bản
  const [showImportModal, setShowImportModal] = useState(false)
  const [importTab, setImportTab] = useState('text') // 'text' | 'file'
  const [importText, setImportText] = useState('')
  const [parsedImportQuestions, setParsedImportQuestions] = useState([])
  const [importError, setImportError] = useState('')

  // Ngân hàng câu hỏi độc lập (Question Bank Decoupling)
  const [showBankModal, setShowBankModal] = useState(false)
  const [bankQuestions, setBankQuestions] = useState([])
  const [bankLoading, setBankLoading] = useState(false)
  const [bankSearch, setBankSearch] = useState('')
  const [bankDifficulty, setBankDifficulty] = useState('')
  const [bankCategory, setBankCategory] = useState('')
  const [selectedBankIds, setSelectedBankIds] = useState([])
  const [randomCount, setRandomCount] = useState(5)

  // UI state
  const [showAdvancedOptions, setShowAdvancedOptions] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [checkSettings, setCheckSettings] = useState(false)
  const [checkQuestions, setCheckQuestions] = useState(false)
  const [incompleteDates, setIncompleteDates] = useState({})
  const [focusRequest, setFocusRequest] = useState(null)

  const checkDateInput = event => {
    const { name, validity } = event.currentTarget
    const incomplete = validity.badInput
    setIncompleteDates(prev => prev[name] === incomplete ? prev : { ...prev, [name]: incomplete })
  }

  const setMet = (field, val) => setMeta(prev => ({ ...prev, [field]: val }))

  // Chọn starter template (Satisficing & Streamlined Repetition)
  const applyTemplate = (tmpl) => {
    setMeta(prev => ({
      ...prev,
      title: tmpl.title,
      category: tmpl.category,
      difficulty: tmpl.difficulty,
      description: tmpl.description
    }))
  }

  // Tự động nạp dữ liệu khi người dùng bấm "Nhân bản đề thi" từ Dashboard (Streamlined Repetition)
  useEffect(() => {
    try {
      const cloneRaw = sessionStorage.getItem('pbl_quiz_clone_data')
      if (cloneRaw) {
        const cloneData = JSON.parse(cloneRaw)
        sessionStorage.removeItem('pbl_quiz_clone_data')
        if (cloneData.title) {
          setMeta(m => ({
            ...m,
            title: cloneData.title,
            description: cloneData.description || '',
            category: cloneData.category || m.category,
            difficulty: cloneData.difficulty || m.difficulty
          }))
        }
        if (cloneData.questions && cloneData.questions.length > 0) {
          setQuestions(cloneData.questions.map(q => ({
            _id: Math.random().toString(36).slice(2),
            question: q.questionText || q.question || '',
            questionType: q.questionType || 'single_choice',
            options: editableOptions(q),
            correctAnswer: q.correctAnswer || 0,
            correctAnswers: q.correctAnswers || [0],
            fillBlankKeywords: keywordText(q),
            shortAnswerRubric: q.shortAnswerRubric || 'Độ chính xác khái niệm (40%), Ví dụ minh họa (30%), Lập luận logic (30%)',
            explanation: q.explanation || '',
            timeLimitSeconds: q.timeLimitSeconds || 30
          })))
        }
      }
    } catch {
      // Nếu dữ liệu nhân bản bị lỗi, vẫn cho phép soạn đề mới.
    }
  }, [])

  useEffect(() => {
    const draft = location.state?.dashboardAiDraft
    if (!draft) return

    setAiTopic(draft.topic || '')
    const requestedCount = Number(draft.count)
    setAiCount([3, 5, 8, 10].includes(requestedCount) ? requestedCount : 5)
    setMeta(current => ({
      ...current,
      difficulty: ['easy', 'medium', 'hard'].includes(draft.difficulty)
        ? draft.difficulty
        : current.difficulty
    }))
    setShowAiModal(true)
    navigate(location.pathname, { replace: true, state: null })
  }, [location.pathname, location.state, navigate])

  // Quản lý câu hỏi trong Two-Panel Selector
  const activeQuestion = questions[activeQIndex] || questions[0]

  const updateCurrentQuestion = (updatedFields) => {
    setQuestions(prev => {
      const copy = [...prev]
      copy[activeQIndex] = { ...copy[activeQIndex], ...updatedFields }
      return copy
    })
  }

  const addQuestion = () => {
    const newQ = createEmptyQuestion()
    setQuestions(prev => [...prev, newQ])
    setActiveQIndex(questions.length)
  }

  // Streamlined Repetition: Nhân bản câu hỏi (Duplicate)
  const duplicateQuestion = (idx) => {
    const target = questions[idx]
    const duplicated = {
      ...target,
      _id: Math.random().toString(36).slice(2),
      question: `${target.question} (Bản sao)`
    }
    setQuestions(prev => {
      const copy = [...prev]
      copy.splice(idx + 1, 0, duplicated)
      return copy
    })
    setActiveQIndex(idx + 1)
  }

  // Xóa câu hỏi (Safe Exploration: giữ lại ít nhất 1 câu)
  const removeQuestion = (idx) => {
    if (questions.length <= 1) return
    setQuestions(prev => prev.filter((_, i) => i !== idx))
    setActiveQIndex(prev => Math.max(0, prev - 1))
  }

  // Sinh câu hỏi bằng AI Gemini (Hỗ trợ Text Prompt, Ma trận đề thi & RAG Upload File PDF)
  const generateAI = async () => {
    setAiLoading(true)
    setAiError('')

    try {
      let generated = []

      // NHÁNH 1: SINH TỪ TÀI LIỆU PDF / SLIDE BÀI GIẢNG (RAG)
      if (aiSourceMode === 'document') {
        if (!docFile) {
          setAiError('Vui lòng chọn tệp PDF tài liệu hoặc bài giảng để trích xuất.')
          setAiLoading(false)
          return
        }

        const formData = new FormData()
        formData.append('file', docFile)
        formData.append('count', docCount)
        formData.append('difficulty', docDifficulty)
        if (docTopic.trim()) formData.append('topic', docTopic.trim())
        if (customApiKey.trim()) formData.append('geminiApiKey', customApiKey.trim())

        const res = await api.post('/ai/generate-from-document', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        })

        generated = (res.data.questions || []).map(q => ({
          _id: Math.random().toString(36).slice(2),
          question: q.question || q.questionText || '',
          options: editableOptions(q),
          correctAnswer: Number.isInteger(q.correctAnswer) ? q.correctAnswer : 0,
          explanation: q.explanation || '',
          difficulty: q.difficulty || docDifficulty,
          timeLimitSeconds: 30
        }))

        if (!meta.title) {
          const cleanName = docFile.name.replace(/\.[^/.]+$/, '')
          setMet('title', `Đề kiểm tra trắc nghiệm: ${cleanName}`)
        }

      }
      // NHÁNH 2: SINH TỪ PROMPT / CHỦ ĐỀ HOẶC MA TRẬN
      else {
        if (!aiTopic.trim()) {
          setAiError('Vui lòng nhập chủ đề câu hỏi')
          setAiLoading(false)
          return
        }

        const extraData = customApiKey.trim() ? { geminiApiKey: customApiKey.trim() } : {}

        if (useMatrix) {
          const tasks = []
          if (matrixEasy > 0) tasks.push(api.post('/ai/generate', { topic: aiTopic, count: matrixEasy, difficulty: 'easy', ...extraData }))
          if (matrixMedium > 0) tasks.push(api.post('/ai/generate', { topic: aiTopic, count: matrixMedium, difficulty: 'medium', ...extraData }))
          if (matrixHard > 0) tasks.push(api.post('/ai/generate', { topic: aiTopic, count: matrixHard, difficulty: 'hard', ...extraData }))

          if (tasks.length === 0) {
            setAiError('Vui lòng chọn số lượng ít nhất cho 1 mức độ ma trận')
            setAiLoading(false)
            return
          }

          const responses = await Promise.all(tasks)
          for (const res of responses) {
            const qs = (res.data.questions || []).map(q => ({
              _id: Math.random().toString(36).slice(2),
              question: q.question || q.questionText || '',
              options: editableOptions(q),
              correctAnswer: Number.isInteger(q.correctAnswer) ? q.correctAnswer : 0,
              explanation: q.explanation || '',
              difficulty: q.difficulty || 'medium',
              timeLimitSeconds: 30
            }))
            generated = [...generated, ...qs]
          }
        } else {
          const res = await api.post('/ai/generate', {
            topic: aiTopic,
            count: aiCount,
            difficulty: meta.difficulty,
            ...extraData
          })
          generated = (res.data.questions || []).map(q => ({
            _id: Math.random().toString(36).slice(2),
            question: q.question || q.questionText || '',
            options: editableOptions(q),
            correctAnswer: Number.isInteger(q.correctAnswer) ? q.correctAnswer : 0,
            explanation: q.explanation || '',
            difficulty: q.difficulty || meta.difficulty,
            timeLimitSeconds: 30
          }))
        }

        if (!meta.title) setMet('title', `Đề kiểm tra trắc nghiệm: ${aiTopic}`)
      }

      if (!generated.length) {
        setAiError('Chưa tạo được câu hỏi. Hãy kiểm tra nội dung đầu vào và thử lại.')
        return
      }
      setQuestions(prev => {
        const clean = prev.filter(q => q.question.trim().length > 0)
        return [...clean, ...generated]
      })

      setShowAiModal(false)
      setActiveQIndex(0)
    } catch (e) {
      const msg = e.response?.data?.message || e.message || 'Lỗi khi gọi AI Gemini'
      setAiError(msg)
    } finally {
      setAiLoading(false)
    }
  }

  // ====================================================================
  // BATCH IMPORT: Phân tích cú pháp câu hỏi từ văn bản Word / Excel
  // ====================================================================
  const parseQuestionsFromText = (rawText) => {
    const text = rawText.replace(/\r\n/g, '\n').replace(/\r/g, '\n')
    const lines = text.split('\n')
    const results = []
    let current = null

    const optRegex = /^([A-Da-d])[.:)]\s*(.*)$/
    const ansRegex = /^(?:đáp án|câu trả lời đúng|answer|key)[\s:-]+([A-Da-d0-9])/i
    const expRegex = /^(?:giải thích|lời giải|explanation)[\s:-]+(.*)/i
    const qStartRegex = /^(?:câu\s*\d+[.:-]?|\d+[.:)])\s*(.*)/i

    for (let rawLine of lines) {
      const line = rawLine.trim()
      if (!line) continue

      const qMatch = line.match(qStartRegex)
      if (qMatch && !line.match(optRegex)) {
        if (current && current.question) {
          results.push(current)
        }
        current = {
          _id: Math.random().toString(36).slice(2),
          question: qMatch[1] ? qMatch[1].trim() : line,
          options: [],
          correctAnswer: 0,
          explanation: '',
          timeLimitSeconds: 30
        }
        continue
      }

      if (!current) {
        current = {
          _id: Math.random().toString(36).slice(2),
          question: line,
          options: [],
          correctAnswer: 0,
          explanation: '',
          timeLimitSeconds: 30
        }
        continue
      }

      const optMatch = line.match(optRegex)
      if (optMatch) {
        current.options.push(optMatch[2].trim())
        continue
      }

      const ansMatch = line.match(ansRegex)
      if (ansMatch) {
        const char = ansMatch[1].toUpperCase()
        if (['A', 'B', 'C', 'D'].includes(char)) {
          current.correctAnswer = char.charCodeAt(0) - 65
        } else if (['1', '2', '3', '4'].includes(char)) {
          current.correctAnswer = parseInt(char, 10) - 1
        }
        continue
      }

      const expMatch = line.match(expRegex)
      if (expMatch) {
        current.explanation = expMatch[1].trim()
        continue
      }

      if (current.options.length === 0) {
        current.question += ' ' + line
      }
    }

    if (current && current.question) {
      results.push(current)
    }

    return results.filter(q => q.options.length >= 2).map(q => {
      while (q.options.length < 4) {
        q.options.push('')
      }
      return q
    })
  }

  const handleProcessImportText = () => {
    setImportError('')
    if (!importText.trim()) {
      setImportError('Vui lòng dán nội dung văn bản câu hỏi.')
      return
    }
    const parsed = parseQuestionsFromText(importText)
    if (parsed.length === 0) {
      setImportError('Không nhận diện được câu hỏi nào theo định dạng chuẩn (Ví dụ: Câu 1: ... A. ... B. ... Đáp án: A).')
      return
    }
    setParsedImportQuestions(parsed)
  }

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setImportError('')
    const reader = new FileReader()
    reader.onload = (event) => {
      try {
        const content = event.target.result
        if (file.name.endsWith('.csv')) {
          const rows = content.split('\n').map(r => r.trim()).filter(Boolean)
          const parsed = []
          for (let row of rows) {
            const cols = row.split(',').map(c => c.replace(/^["']|["']$/g, '').trim())
            if (cols.length >= 3) {
              const qText = cols[0]
              const opts = cols.slice(1, 5)
              while (opts.length < 4) opts.push('')
              const correctChar = (cols[5] || 'A').toUpperCase()
              let ansIdx = 0
              if (['A', 'B', 'C', 'D'].includes(correctChar)) {
                ansIdx = correctChar.charCodeAt(0) - 65
              }
              parsed.push({
                _id: Math.random().toString(36).slice(2),
                question: qText,
                options: opts,
                correctAnswer: ansIdx,
                explanation: cols[6] || '',
                timeLimitSeconds: 30
              })
            }
          }
          if (parsed.length === 0) {
            setImportError('Không tìm thấy dòng câu hỏi hợp lệ trong file CSV.')
          } else {
            setParsedImportQuestions(parsed)
          }
        } else {
          const parsed = parseQuestionsFromText(content)
          if (parsed.length === 0) {
            setImportError('Không nhận diện được định dạng câu hỏi trong file.')
          } else {
            setParsedImportQuestions(parsed)
          }
        }
      } catch (err) {
        setImportError('Lỗi đọc file: ' + err.message)
      }
    }
    reader.readAsText(file)
  }

  const applyImportedQuestions = () => {
    if (!parsedImportQuestions.length) return
    setQuestions(prev => {
      const clean = prev.filter(q => q.question.trim().length > 0)
      return [...clean, ...parsedImportQuestions]
    })
    setShowImportModal(false)
    setParsedImportQuestions([])
    setImportText('')
    setActiveQIndex(0)
  }

  // ====================================================================
  // QUESTION BANK DECOUPLING: Tải & Bốc ngẫu nhiên câu hỏi từ ngân hàng
  // ====================================================================
  const openQuestionBankModal = async () => {
    setShowBankModal(true)
    setBankLoading(true)
    setSelectedBankIds([])
    try {
      const res = await api.get('/quizzes/bank/questions?limit=250')
      setBankQuestions(res.data.questions || [])
    } catch (err) {
      console.warn('Lỗi tải ngân hàng câu hỏi:', err)
    } finally {
      setBankLoading(false)
    }
  }

  const toggleSelectBankQuestion = (id) => {
    setSelectedBankIds(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    )
  }

  const availableCategories = useMemo(() => {
    const set = new Set()
    bankQuestions.forEach(q => {
      const cat = q.category || q.quizCategory
      if (cat && typeof cat === 'string') {
        set.add(cat.trim())
      }
    })
    return Array.from(set)
  }, [bankQuestions])

  const filteredBankQuestions = useMemo(() => {
    return bankQuestions.filter(q => {
      const qText = (q.questionText || q.question || '').toLowerCase()
      const qExpl = (q.explanation || '').toLowerCase()
      const qTitle = (q.quizTitle || '').toLowerCase()
      const cat = (q.category || q.quizCategory || '').toLowerCase()
      const s = bankSearch.trim().toLowerCase()
      const matchSearch = !s || qText.includes(s) || qExpl.includes(s) || qTitle.includes(s) || cat.includes(s)
      const matchDiff = !bankDifficulty || bankDifficulty === 'all' || q.difficulty === bankDifficulty
      const matchCat = !bankCategory || bankCategory === 'all' || cat === bankCategory.toLowerCase()
      return matchSearch && matchDiff && matchCat
    })
  }, [bankQuestions, bankSearch, bankDifficulty, bankCategory])

  const toggleSelectAllBank = () => {
    const allFilteredIds = filteredBankQuestions.map(q => q.id)
    const isAllSelected = allFilteredIds.length > 0 && allFilteredIds.every(id => selectedBankIds.includes(id))
    if (isAllSelected) {
      setSelectedBankIds(prev => prev.filter(id => !allFilteredIds.includes(id)))
    } else {
      setSelectedBankIds(prev => Array.from(new Set([...prev, ...allFilteredIds])))
    }
  }

  const pickRandomBankQuestions = (count) => {
    const pool = filteredBankQuestions.length > 0 ? filteredBankQuestions : bankQuestions
    if (!pool.length) return
    const shuffled = [...pool].sort(() => 0.5 - Math.random())
    const selected = shuffled.slice(0, Math.min(count, pool.length))
    setSelectedBankIds(selected.map(q => q.id))
  }

  const addBankQuestionsToQuiz = () => {
    const toAdd = bankQuestions
      .filter(q => selectedBankIds.includes(q.id))
      .map(q => {
        const qText = (q.questionText || q.question || '').trim()
        const correctIdx = Number(q.correctAnswerIndex ?? q.correctAnswer ?? 0)
        return {
          _id: Math.random().toString(36).slice(2),
          question: qText,
          questionType: q.questionType || 'single_choice',
          options: editableOptions(q),
          fillBlankKeywords: keywordText(q),
          correctAnswer: isNaN(correctIdx) ? 0 : correctIdx,
          correctAnswers: q.correctAnswers || [isNaN(correctIdx) ? 0 : correctIdx],
          explanation: q.explanation || '',
          difficulty: q.difficulty || 'medium',
          difficultyRating: q.difficultyRating || (q.difficulty === 'easy' ? 950 : q.difficulty === 'hard' ? 1550 : 1200),
          timeLimitSeconds: q.timeLimitSeconds || 30
        }
      })

    if (toAdd.length > 0) {
      setQuestions(prev => {
        const clean = prev.filter(q => q.question && q.question.trim().length > 0)
        return [...clean, ...toAdd]
      })
      const title = meta.title.trim() || `Đề kiểm tra từ Ngân hàng câu hỏi (${toAdd.length} câu)`
      setMet('title', title)
      setActiveQIndex(0)
      goToStep(2, validateQuizSettings({ ...meta, title }, incompleteDates))
    }
    setShowBankModal(false)
  }

  // Nút tiếp tục và thanh bước dùng chung quy tắc. Chỉ hiện lỗi sau lần thử đi tiếp.
  const settingsErrors = useMemo(() => validateQuizSettings(meta, incompleteDates), [meta, incompleteDates])
  const questionErrors = useMemo(() => questions.map(validateQuizQuestion), [questions])
  const metaErrors = checkSettings ? settingsErrors : {}
  const activeErrors = checkQuestions ? questionErrors[activeQIndex] : {}
  const invalidQuestionCount = checkQuestions ? questionErrors.filter(errors => Object.keys(errors).length).length : 0

  // Đợi React mở đúng bước, câu hỏi và tùy chọn nâng cao trước khi chuyển con trỏ.
  useLayoutEffect(() => {
    if (!focusRequest) return
    const target = document.getElementById(focusRequest.id)
    target?.focus({ preventScroll: true })
    target?.scrollIntoView({ block: 'center', behavior: 'instant' })
  }, [focusRequest])

  const focusError = errors => setFocusRequest({ id: `quiz-${Object.keys(errors)[0]}` })

  const openQuestion = (index, showErrors = checkQuestions) => {
    setActiveQIndex(index)
    const errors = questionErrors[index]
    if (showErrors && Object.keys(errors).length) {
      if (errors.timeLimitSeconds) setShowAdvancedOptions(true)
      focusError(errors)
    }
  }

  const validateThrough = (step, settings = settingsErrors) => {
    if (Object.keys(settings).length) {
      setCheckSettings(true)
      setCurrentStep(1)
      focusError(settings)
      return false
    }
    if (step >= 2) {
      const index = questionErrors.findIndex(errors => Object.keys(errors).length)
      if (index !== -1) {
        setCheckQuestions(true)
        setCurrentStep(2)
        openQuestion(index, true)
        return false
      }
    }
    return true
  }

  const goToStep = (step, settings) => {
    if (step === currentStep || saving) return
    setError('')
    if (step > currentStep && !validateThrough(step - 1, settings)) return
    setCurrentStep(step)
    setFocusRequest({ id: `quiz-step-${step}` })
  }

  // Lưu đề thi vào Database
  const submitQuiz = async () => {
    if (!validateThrough(2)) return

    setSaving(true)
    setError('')
    try {
      const payload = {
        title: meta.title.trim(),
        description: meta.description.trim(),
        category: meta.category.trim(),
        difficulty: meta.difficulty,
        isPublished: meta.isPublished,
        timeLimitMinutes: Number(meta.timeLimitMinutes) || 0,
        accessCode: meta.quizType === 'practice' ? null : (meta.accessCode?.trim() || null),
        startTime: meta.quizType === 'practice' ? null : (meta.startTime ? new Date(meta.startTime).toISOString() : null),
        endTime: meta.quizType === 'practice' ? null : (meta.endTime ? new Date(meta.endTime).toISOString() : null),
        shuffleQuestions: Boolean(meta.shuffleQuestions),
        shuffleOptions: Boolean(meta.shuffleOptions),
        isAdaptive: Boolean(meta.isAdaptive),
        minQuestions: meta.isAdaptive ? Number(meta.minQuestions) : 8,
        maxQuestions: meta.isAdaptive ? Number(meta.maxQuestions) : 15,
        quizType: meta.quizType || 'exam',
        questions: questions.map(({ _id, ...q }) => {
          const type = q.questionType || 'single_choice'
          let opts = []
          let correctAnswer = 0
          let correctAnswers = null

          if (type === 'single_choice' || type === 'multiple_choice') {
            const choices = compactChoices(q)
            opts = choices.options
            correctAnswer = choices.correctAnswer
            correctAnswers = choices.correctAnswers
          } else if (type === 'true_false') {
            opts = ['Đúng', 'Sai']
            correctAnswer = q.correctAnswer === 1 ? 1 : 0
            correctAnswers = [correctAnswer]
          } else if (type === 'fill_blank') {
            correctAnswers = answerKeywords(q)
          } else if (type === 'short_answer') {
            correctAnswers = {
              rubric: q.shortAnswerRubric || q.correctAnswers?.rubric || 'Độ chính xác khái niệm (40%), Ví dụ minh họa (30%), Lập luận logic (30%)',
              sampleAnswer: q.explanation || ''
            }
          }

          return {
            question: q.question.trim(),
            questionType: type,
            options: opts,
            correctAnswer,
            correctAnswers,
            explanation: q.explanation || '',
            difficulty: q.difficulty || meta.difficulty,
            difficultyRating: Number(q.difficultyRating) || (q.difficulty === 'easy' ? 950 : (q.difficulty === 'hard' ? 1550 : 1200)),
            timeLimitSeconds: Number(q.timeLimitSeconds)
          }
        })
      }

      await api.post('/quizzes', payload)
      navigate('/dashboard')
    } catch (e) {
      setError(e.message || 'Chưa thể xuất bản đề thi. Hãy thử lại.')
      setFocusRequest({ id: 'quiz-publish-error' })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="mx-auto max-w-[1160px] px-4 py-8 sm:px-6">
      <Breadcrumbs
        items={[
          { label: 'Trang chủ', to: '/dashboard' },
          { label: 'Kho đề thi', to: '/dashboard#quiz-library' },
          { label: 'Tạo đề thi mới', current: true }
        ]}
      />

      {/* WIZARD HEADER (Kiến trúc thông tin Wizard) */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold sm:text-4xl">Tạo đề thi mới</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Soạn câu hỏi theo từng bước hoặc để AI hỗ trợ tạo đề.
        </p>

        {/* Wizard Stepper Tabs */}
        <Tabs label="Các bước tạo đề" className="relative mt-6 flex max-w-2xl items-center justify-between">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-200 dark:bg-white/10 -translate-y-1/2 z-0" />
          {[
            { step: 1, label: 'Thông tin cơ bản' },
            { step: 2, label: 'Soạn thảo câu hỏi' },
            { step: 3, label: 'Xem trước & Xuất bản' }
          ].map(({ step, label }) => {
            const isActive = currentStep === step
            const isDone = currentStep > step
            return (
              <button
                key={step}
                id={`quiz-step-${step}`}
                aria-label={label}
                type="button"
                role="tab"
                aria-selected={isActive}
                tabIndex={isActive ? 0 : -1}
                onClick={() => goToStep(step)}
                className={`relative z-10 flex items-center gap-2.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-brand-600 text-white ring-4 ring-brand-500/20 shadow-lg'
                    : isDone
                      ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-500/30'
                      : 'bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-white/40 border border-slate-200 dark:border-white/10 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] ${
                  isActive ? 'bg-white text-brand-600 font-bold' : isDone ? 'bg-emerald-600 text-white font-bold' : 'bg-slate-200 dark:bg-white/10 text-slate-600 dark:text-white/60'
                }`}>
                  {isDone ? '✓' : step}
                </span>
                <span className="hidden sm:inline">{label}</span>
              </button>
            )
          })}
        </Tabs>
      </div>

      {/* STEP 1: BASIC INFO & TEMPLATES */}
      {currentStep === 1 && (
        <form
          noValidate
          onSubmit={event => {
            event.preventDefault()
            goToStep(2)
          }}
          className="space-y-6 max-w-3xl animate-fade-in"
        >
          {/* Quick Bank Decoupling: Tạo đề nhanh từ Ngân hàng câu hỏi */}
          <div className="card p-5 border-emerald-500/30 bg-emerald-50/40 dark:bg-emerald-950/20 shadow-sm hover:border-emerald-500/60 transition-all">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center flex-shrink-0 shadow-inner">
                  <Database size={22} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-display font-bold text-slate-900 dark:text-white text-sm">
                      Tạo đề từ ngân hàng câu hỏi
                    </h3>
                    <span className="text-[10px] bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-bold px-2 py-0.5 rounded-full border border-emerald-500/30">
                      1,200+ câu CSDL
                    </span>
                  </div>
                  <p className="text-slate-600 dark:text-white/60 text-xs mt-1 leading-relaxed">
                    Bốc ngẫu nhiên hoặc chọn lọc câu hỏi từ kho dữ liệu PostgreSQL đã chuẩn hóa. Tự động đổ câu hỏi vào đề thi chỉ với 1 click.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={openQuestionBankModal}
                className="btn-primary flex items-center justify-center gap-2 self-stretch whitespace-nowrap text-xs font-semibold sm:self-auto"
              >
                <Database size={15} />
                <span>Mở ngân hàng câu hỏi</span>
              </button>
            </div>
          </div>

          {/* Satisficing: Smart Starter Templates */}
          <div className="card p-5">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles size={16} className="text-brand-600 dark:text-brand-400" />
              <h3 className="text-base font-bold">Gợi ý mẫu đề</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {STARTER_TEMPLATES.map((tmpl, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => applyTemplate(tmpl)}
                  className="p-3 rounded-xl border border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-white/[0.02] hover:border-brand-500/40 hover:bg-brand-50/50 dark:hover:bg-brand-500/5 text-left transition-all group"
                >
                  <p className="text-slate-900 dark:text-white font-semibold text-xs group-hover:text-brand-600 dark:group-hover:text-brand-300 line-clamp-1">{tmpl.title}</p>
                  <p className="text-slate-500 dark:text-white/40 text-[11px] mt-1 line-clamp-2">{tmpl.description}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="card space-y-4">
            <h2 className="text-xl font-bold">Thông tin đề thi</h2>

            {/* Phân tách độc lập giữa Đề Thi Chính Thức và Bộ Đề Ôn Tập */}
            <div>
              <label className="label font-bold text-slate-800 dark:text-white mb-2">
                Mục đích đề thi *
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setMet('quizType', 'exam')}
                  className={`p-3.5 rounded-2xl border text-left transition-all flex items-start gap-3 ${
                    (meta.quizType || 'exam') === 'exam'
                      ? 'border-brand-500 bg-brand-50/60 dark:bg-brand-500/10 ring-2 ring-brand-500/30'
                      : 'border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.02] hover:border-slate-300'
                  }`}
                >
                  <div className={`p-2 rounded-xl shrink-0 ${
                    (meta.quizType || 'exam') === 'exam' ? 'bg-brand-600 text-white' : 'bg-slate-200 dark:bg-white/10 text-slate-500'
                  }`}>
                    <ShieldAlert size={18} />
                  </div>
                  <div>
                    <span className="font-bold text-xs text-slate-900 dark:text-white flex items-center gap-1.5">
                      Đề thi chính thức
                    </span>
                    <p className="text-[11px] text-slate-500 dark:text-white/50 mt-1 leading-relaxed">
                      Đáp án được ẩn trong khi thi. Bài làm có giới hạn thời gian, giám sát gian lận và ghi nhận kết quả.
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIncompleteDates({})
                    setMeta(prev => ({ ...prev, quizType: 'practice', accessCode: '', startTime: '', endTime: '' }))
                  }}
                  className={`p-3.5 rounded-2xl border text-left transition-all flex items-start gap-3 ${
                    meta.quizType === 'practice'
                      ? 'border-brand-500 bg-brand-50/60 dark:bg-brand-500/10 ring-2 ring-brand-500/30'
                      : 'border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.02] hover:border-slate-300'
                  }`}
                >
                  <div className={`p-2 rounded-xl shrink-0 ${
                    meta.quizType === 'practice' ? 'bg-brand-600 text-white' : 'bg-slate-200 dark:bg-white/10 text-slate-500'
                  }`}>
                    <Lightbulb size={18} />
                  </div>
                  <div>
                    <span className="font-bold text-xs text-slate-900 dark:text-white flex items-center gap-1.5">
                      Bộ đề ôn tập
                    </span>
                    <p className="text-[11px] text-slate-500 dark:text-white/50 mt-1 leading-relaxed">
                      Dành cho sinh viên tự học. Cung cấp đáp án và giải thích chi tiết tức thì cho từng câu, không tính giờ khắt khe và không phạt chuyển tab.
                    </p>
                  </div>
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="quiz-title" className="label">Tiêu đề đề thi *</label>
              <input
                type="text"
                {...inputProps('title', metaErrors)}
                placeholder="Ví dụ: Kiểm tra Kiến trúc Phần mềm & Clean Architecture"
                value={meta.title}
                onChange={e => setMet('title', e.target.value)}
                required
              />
              <FieldError field="title" errors={metaErrors} />
            </div>

            <div>
              <label htmlFor="quiz-description" className="label">Mô tả bài kiểm tra</label>
              <textarea
                id="quiz-description"
                className="input resize-none text-sm"
                rows={3}
                placeholder="Mô tả phạm vi kiến thức, mục tiêu đánh giá hoặc lưu ý cho sinh viên…"
                value={meta.description}
                onChange={e => setMet('description', e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="quiz-category" className="label">Môn học / Thể loại</label>
                <input
                  type="text"
                  {...inputProps('category', metaErrors, 'text-sm')}
                  value={meta.category}
                  onChange={e => setMet('category', e.target.value)}
                />
                <FieldError field="category" errors={metaErrors} />
              </div>

              <div>
                <label className="label">Độ khó đề thi</label>
                <select
                  className="input text-sm cursor-pointer"
                  value={meta.difficulty}
                  onChange={e => setMet('difficulty', e.target.value)}
                >
                  <option value="easy">Dễ (Easy)</option>
                  <option value="medium">Trung bình (Medium)</option>
                  <option value="hard">Khó (Hard)</option>
                </select>
              </div>

              <div>
                <label className="label">Thời gian làm bài</label>
                <select
                  className="input text-sm cursor-pointer"
                  value={meta.timeLimitMinutes}
                  onChange={e => setMet('timeLimitMinutes', e.target.value)}
                >
                  <option value="0">Không giới hạn</option>
                  <option value="10">10 phút</option>
                  <option value="15">15 phút</option>
                  <option value="30">30 phút</option>
                  <option value="45">45 phút</option>
                  <option value="60">60 phút</option>
                </select>
              </div>
            </div>

            {/* Cấu hình kỳ thi chính thức: Mã PIN, Khung giờ thi & Đảo câu hỏi */}
            <div className="pt-4 border-t border-slate-200 dark:border-white/10 space-y-4">
              <h3 className="font-display font-semibold text-slate-900 dark:text-white text-sm flex items-center gap-2">
                <KeyRound size={16} className="text-brand-600 dark:text-brand-400" />
                <span>Bảo Mật Phòng Thi & Lịch Trình (Exam Scheduling & Security)</span>
              </h3>

              <div className={`grid grid-cols-1 sm:grid-cols-3 gap-4 transition-opacity ${
                meta.quizType === 'practice' ? 'opacity-50' : ''
              }`}>
                <div>
                  <label htmlFor="quiz-accessCode" className="label">Mã PIN phòng thi (Access Code)</label>
                  <input
                    type="text"
                    {...inputProps('accessCode', metaErrors, 'text-sm font-mono uppercase tracking-wider')}
                    placeholder="Ví dụ: DUT2026 (Để trống nếu thi tự do)"
                    value={meta.accessCode}
                    onChange={e => setMet('accessCode', e.target.value.toUpperCase())}
                    disabled={meta.quizType === 'practice'}
                  />
                  <FieldError field="accessCode" errors={metaErrors} />
                  <p className="text-[11px] text-slate-500 dark:text-white/40 mt-1">
                    Thí sinh phải nhập đúng mã PIN này mới được phát đề.
                  </p>
                </div>

                <div>
                  <label htmlFor="quiz-startTime" className="label">Thời gian mở đề (Start Time)</label>
                  <input
                    type="datetime-local"
                    {...inputProps('startTime', metaErrors, 'text-sm')}
                    name="startTime"
                    onInput={checkDateInput}
                    onBlur={checkDateInput}
                    value={meta.startTime}
                    onChange={e => setMet('startTime', e.target.value)}
                    disabled={meta.quizType === 'practice'}
                  />
                  <FieldError field="startTime" errors={metaErrors} />
                  <p className="text-[11px] text-slate-500 dark:text-white/40 mt-1">
                    Hệ thống sẽ khóa đề trước thời điểm này.
                  </p>
                </div>

                <div>
                  <label htmlFor="quiz-endTime" className="label">Thời gian đóng đề (End Time)</label>
                  <input
                    type="datetime-local"
                    {...inputProps('endTime', metaErrors, 'text-sm')}
                    name="endTime"
                    onInput={checkDateInput}
                    onBlur={checkDateInput}
                    value={meta.endTime}
                    onChange={e => setMet('endTime', e.target.value)}
                    disabled={meta.quizType === 'practice'}
                  />
                  <FieldError field="endTime" errors={metaErrors} />
                  <p className="text-[11px] text-slate-500 dark:text-white/40 mt-1">
                    Hệ thống sẽ khóa đề sau thời điểm này.
                  </p>
                </div>
              </div>

              {/* Tùy chọn xáo trộn đề thi (Anti-Peeking Shuffle) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <label className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.02] cursor-pointer hover:bg-slate-100 dark:hover:bg-white/5 transition-all">
                  <input
                    type="checkbox"
                    checked={meta.shuffleQuestions}
                    onChange={e => setMet('shuffleQuestions', e.target.checked)}
                    className="rounded text-brand-600 focus:ring-brand-500 w-4 h-4"
                  />
                  <div>
                    <span className="text-xs font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                      <Shuffle size={13} className="text-brand-500" /> Đảo ngẫu nhiên thứ tự câu hỏi
                    </span>
                    <p className="text-[11px] text-slate-500 dark:text-white/40">Mỗi sinh viên sẽ nhìn thấy thứ tự các câu khác nhau.</p>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.02] cursor-pointer hover:bg-slate-100 dark:hover:bg-white/5 transition-all">
                  <input
                    type="checkbox"
                    checked={meta.shuffleOptions}
                    onChange={e => setMet('shuffleOptions', e.target.checked)}
                    className="rounded text-brand-600 focus:ring-brand-500 w-4 h-4"
                  />
                  <div>
                    <span className="text-xs font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                      <Shuffle size={13} className="text-brand-500" /> Đảo ngẫu nhiên các đáp án A, B, C, D
                    </span>
                    <p className="text-[11px] text-slate-500 dark:text-white/40">Hoán vị vị trí các phương án để chống nhìn bài nhau.</p>
                  </div>
                </label>
              </div>

              {/* Chế độ Trắc nghiệm Thích ứng (CAT - Computerized Adaptive Testing) */}
              <div className="p-4 rounded-xl border border-brand-500/30 bg-brand-50/60 dark:bg-brand-950/20 transition-all">
                <div className="flex items-start gap-3">
                  <input
                    id="quiz-adaptive"
                    type="checkbox"
                    checked={meta.isAdaptive}
                    onChange={e => setMet('isAdaptive', e.target.checked)}
                    className="mt-0.5 rounded text-brand-600 focus:ring-brand-500 w-4 h-4"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Sparkles size={14} className="text-brand-500 animate-pulse" />
                      <label htmlFor="quiz-adaptive" className="cursor-pointer text-xs font-bold text-slate-900 dark:text-white">
                        Chế độ Trắc nghiệm Thích ứng (Computerized Adaptive Testing - CAT)
                      </label>
                      <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-brand-500/15 text-brand-600 dark:text-brand-400">
                        Thuật toán Elo-IRT
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-white/60 mt-1 leading-relaxed">
                      Hệ thống tự động nâng cấp độ khó khi thí sinh làm đúng câu dễ và giảm độ khó khi làm sai. Bài thi sẽ tự động hội tụ năng lực và hoàn thành sớm khi đạt độ tin cậy chuẩn (tiết kiệm thời gian, tối ưu hóa đo lường).
                    </p>

                    {meta.isAdaptive && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3 pt-3 border-t border-brand-500/20">
                        <div>
                          <label htmlFor="quiz-minQuestions" className="text-[11px] font-semibold text-slate-700 dark:text-white/80">Số câu tối thiểu (Min Questions)</label>
                          <input
                            type="number"
                            min={3}
                            max={30}
                            required
                            value={meta.minQuestions}
                            onChange={e => setMet('minQuestions', e.target.value)}
                            {...inputProps('minQuestions', metaErrors, 'text-xs mt-1 w-full')}
                          />
                          <FieldError field="minQuestions" errors={metaErrors} />
                          <p className="text-[10px] text-slate-500 dark:text-white/40 mt-0.5">Số câu làm trước khi hệ thống bắt đầu xét độ hội tụ.</p>
                        </div>
                        <div>
                          <label htmlFor="quiz-maxQuestions" className="text-[11px] font-semibold text-slate-700 dark:text-white/80">Số câu tối đa (Max Questions)</label>
                          <input
                            type="number"
                            min={5}
                            max={50}
                            required
                            value={meta.maxQuestions}
                            onChange={e => setMet('maxQuestions', e.target.value)}
                            {...inputProps('maxQuestions', metaErrors, 'text-xs mt-1 w-full')}
                          />
                          <FieldError field="maxQuestions" errors={metaErrors} />
                          <p className="text-[10px] text-slate-500 dark:text-white/40 mt-0.5">Trần số câu hỏi tối đa của bài thi.</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            {Object.keys(metaErrors).length > 0 && (
              <p role="alert" className="mr-auto text-sm font-medium text-red-700 dark:text-red-300">
                Còn {Object.keys(metaErrors).length} mục cần sửa.{' '}
                <button type="button" className="underline underline-offset-2" onClick={() => focusError(metaErrors)}>
                  Đến lỗi đầu tiên
                </button>
              </p>
            )}
            <button
              type="submit"
              className="btn-primary flex items-center gap-2"
            >
              <span>Tiếp tục soạn câu hỏi</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </form>
      )}

      {/* STEP 2: TWO-PANEL SELECTOR FOR QUESTIONS EDITING */}
      {currentStep === 2 && (
        <div className="animate-fade-in">
          {/* Action Ribbon: Quick Add, Bank Picker, Batch Import & AI Trigger */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6 p-4 rounded-2xl bg-slate-100/80 dark:bg-white/[0.03] border border-slate-200 dark:border-white/8">
            <div className="flex items-center gap-2">
              <span className="font-display font-semibold text-slate-900 dark:text-white text-sm">
                Tổng cộng {questions.length} câu hỏi
              </span>
              <span className="text-slate-500 dark:text-white/40 text-xs">· Đang chỉnh sửa câu {activeQIndex + 1}</span>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={openQuestionBankModal}
                className="btn-secondary text-xs py-2 px-3 flex items-center gap-1.5 border-emerald-500/30 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/10"
                title="Bốc câu hỏi từ ngân hàng dùng chung"
              >
                <Database size={14} className="text-emerald-500" />
                <span>Ngân hàng câu hỏi</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowImportModal(true)
                  setImportError('')
                  setParsedImportQuestions([])
                }}
                className="btn-secondary text-xs py-2 px-3 flex items-center gap-1.5 border-blue-500/30 text-blue-600 dark:text-blue-400 hover:bg-blue-500/10"
                title="Nhập hàng loạt từ Word/Excel/văn bản có sẵn"
              >
                <FileUp size={14} className="text-blue-500" />
                <span>Nhập từ Word / Excel</span>
              </button>

              <button
                type="button"
                onClick={() => setShowAiModal(true)}
                className="btn-secondary text-xs py-2 px-3 flex items-center gap-1.5 border-brand-500/30 text-brand-600 dark:text-brand-300 hover:bg-brand-500/10"
              >
                <Sparkles size={14} className="text-brand-500 dark:text-brand-400" />
                <span>Sinh bằng AI Gemini</span>
              </button>

              <button
                type="button"
                onClick={addQuestion}
                className="btn-primary text-xs py-2 px-3 flex items-center gap-1.5"
              >
                <Plus size={14} />
                <span>Thêm câu mới</span>
              </button>
            </div>
          </div>

          {/* TWO-PANEL SELECTOR STRUCTURE */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

            {/* PANEL 1: Question Thumbnails List (Left Panel Selector) */}
            <div className="lg:col-span-4 panel-sidebar max-h-[70vh] overflow-y-auto">
              <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-200 dark:border-white/10 text-xs text-slate-500 dark:text-white/50">
                <span>Danh mục câu hỏi</span>
                <span className="font-mono font-medium">{questions.length} câu</span>
              </div>

              <div className="space-y-2">
                {questions.map((q, idx) => {
                  const isActive = activeQIndex === idx
                  return (
                    <div
                      key={q._id}
                      onClick={() => openQuestion(idx)}
                      className={`p-3 rounded-xl border cursor-pointer transition-all flex items-start gap-2.5 group ${
                        isActive
                          ? 'border-brand-500 bg-brand-50 dark:bg-brand-500/15 shadow-sm'
                          : 'border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-white/[0.02] hover:border-slate-300 dark:hover:border-white/15'
                      }`}
                    >
                      <span className={`w-5 h-5 rounded-lg flex items-center justify-center text-xs font-bold font-mono flex-shrink-0 mt-0.5 ${
                        isActive ? 'bg-brand-600 text-white' : 'bg-slate-200 dark:bg-white/10 text-slate-700 dark:text-white/60'
                      }`}>
                        {idx + 1}
                      </span>

                      <button
                        type="button"
                        className="flex-1 min-w-0 text-left"
                        aria-current={isActive ? 'true' : undefined}
                        aria-label={`Câu ${idx + 1}${checkQuestions && Object.keys(questionErrors[idx]).length ? ', cần sửa' : ''}`}
                      >
                        <span className={`block text-xs truncate ${isActive ? 'text-slate-900 dark:text-white font-semibold' : 'text-slate-700 dark:text-white/60'}`}>
                          {q.question.trim() || 'Câu hỏi chưa đặt tiêu đề…'}
                        </span>
                        <span className="block text-[10px] text-slate-500 dark:text-white/40 mt-0.5 font-medium">
                          {q.questionType === 'multiple_choice' ? 'Nhiều đáp án'
                            : q.questionType === 'true_false' ? (q.correctAnswer === 1 ? 'Đáp án: Sai' : 'Đáp án: Đúng')
                            : q.questionType === 'fill_blank' ? 'Điền khuyết'
                            : q.questionType === 'short_answer' ? 'Tự luận AI'
                            : `Đáp án: ${String.fromCharCode(65 + (q.correctAnswer || 0))}`}
                        </span>
                        {checkQuestions && Object.keys(questionErrors[idx]).length > 0 && (
                          <span className="mt-1 flex items-center gap-1 text-xs font-medium text-red-700 dark:text-red-300">
                            <AlertCircle size={13} aria-hidden="true" /> Cần sửa
                          </span>
                        )}
                      </button>

                      {/* HOVER TOOLS: Duplicate & Remove actions on question item */}
                      <div className="flex items-center gap-1 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity" onClick={e => e.stopPropagation()}>
                        <button
                          type="button"
                          onClick={() => duplicateQuestion(idx)}
                          className="p-1 rounded text-slate-400 dark:text-white/30 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-white/10 transition-colors"
                          title="[Hover Tool] Nhân bản câu hỏi này"
                        >
                          <Copy size={12} />
                        </button>
                        {questions.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeQuestion(idx)}
                            className="p-1 rounded text-slate-400 dark:text-white/30 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
                            title="[Hover Tool] Xóa câu hỏi này"
                          >
                            <Trash2 size={12} />
                          </button>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>

              <button
                type="button"
                onClick={addQuestion}
                className="w-full mt-3 py-2 border border-dashed border-slate-300 dark:border-white/15 rounded-xl text-slate-500 dark:text-white/40 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-white/30 text-xs flex items-center justify-center gap-1.5 transition-colors font-medium"
              >
                <Plus size={13} /> Thêm câu hỏi
              </button>
            </div>

            {/* PANEL 2: Active Question Detail Editor (Center Stage Inspector) */}
            <div className="lg:col-span-8 min-w-0">
              <div className="card space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-brand-500/20 text-brand-600 dark:text-brand-400 text-xs font-bold flex items-center justify-center">
                      {activeQIndex + 1}
                    </span>
                    <h3 className="font-display font-semibold text-slate-900 dark:text-white text-base">
                      Nội Dung Câu Hỏi Số {activeQIndex + 1}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => duplicateQuestion(activeQIndex)}
                      className="btn-secondary text-xs py-1.5 px-3 flex items-center gap-1.5"
                      title="Nhân bản câu này"
                    >
                      <Copy size={12} /> Nhân bản
                    </button>
                  </div>
                </div>

                {/* Question Type & Difficulty Selector */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="quiz-question-type" className="label">Dạng câu hỏi (Polymorphic Question Type)</label>
                    <select
                      className="input text-sm font-medium cursor-pointer"
                      id="quiz-question-type"
                      value={activeQuestion.questionType || 'single_choice'}
                      onChange={e => {
                        const nextType = e.target.value
                        const updates = { questionType: nextType }
                        if (nextType === 'true_false') {
                          updates.options = ['Đúng', 'Sai']
                          updates.correctAnswer = 0
                          updates.correctAnswers = [0]
                        } else if (nextType === 'fill_blank') {
                          updates.fillBlankKeywords = activeQuestion.fillBlankKeywords ?? ''
                        } else if (nextType === 'single_choice' || nextType === 'multiple_choice') {
                          if (activeQuestion.questionType === 'true_false' || !activeQuestion.options?.length) {
                            updates.options = ['', '', '', '']
                          }
                          updates.correctAnswer = activeQuestion.correctAnswer ?? 0
                          updates.correctAnswers = [updates.correctAnswer]
                        }
                        updateCurrentQuestion(updates)
                      }}
                    >
                      <option value="single_choice">Trắc nghiệm một đáp án</option>
                      <option value="multiple_choice">Trắc nghiệm nhiều đáp án</option>
                      <option value="true_false">Đúng / Sai</option>
                      <option value="fill_blank">Điền khuyết</option>
                      <option value="short_answer">Tự luận ngắn (AI đánh giá)</option>
                    </select>
                  </div>
                  <div>
                    <label className="label">Độ khó câu hỏi</label>
                    <select
                      className="input text-sm cursor-pointer"
                      value={activeQuestion.difficulty || meta.difficulty}
                      onChange={e => updateCurrentQuestion({ difficulty: e.target.value })}
                    >
                      <option value="easy">Dễ (Easy)</option>
                      <option value="medium">Trung bình (Medium)</option>
                      <option value="hard">Khó (Hard)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="quiz-question" className="label">Nội dung câu hỏi *</label>
                  <textarea
                    {...inputProps('question', activeErrors, 'resize-none text-sm')}
                    rows={3}
                    placeholder="Nhập nội dung câu hỏi…"
                    required
                    value={activeQuestion.question}
                    onChange={e => updateCurrentQuestion({ question: e.target.value })}
                  />
                  <FieldError field="question" errors={activeErrors} />
                </div>

                {/* POLYMORPHIC OPTIONS / ANSWER EDITOR */}
                {activeQuestion.questionType === 'fill_blank' ? (
                  <div className="space-y-3 p-4 rounded-xl bg-amber-50/50 dark:bg-amber-500/5 border border-amber-200 dark:border-amber-500/20">
                    <label htmlFor="quiz-keywords" className="label text-amber-900 dark:text-amber-300">
                      Từ khóa đáp án đúng được chấp nhận *
                    </label>
                    <input
                      type="text"
                      {...inputProps('keywords', activeErrors, 'text-sm')}
                      placeholder="Ví dụ: encapsulation, đóng gói, tính đóng gói (phân cách bởi dấu phẩy)"
                      required
                      value={keywordText(activeQuestion)}
                      onChange={e => updateCurrentQuestion({ fillBlankKeywords: e.target.value })}
                    />
                    <FieldError field="keywords" errors={activeErrors} />
                    <p className="text-[11px] text-slate-500 dark:text-white/40">
                      Khi chấm bài, hệ thống sẽ tự động so khớp không phân biệt chữ hoa, chữ thường với danh sách từ khóa này.
                    </p>
                  </div>
                ) : activeQuestion.questionType === 'short_answer' ? (
                  <div className="space-y-3 p-4 rounded-xl bg-emerald-50/50 dark:bg-emerald-500/5 border border-emerald-200 dark:border-emerald-500/20">
                    <div>
                      <label className="label text-emerald-900 dark:text-emerald-300">
                        Thang chấm điểm (Rubric) cho AI Evaluator
                      </label>
                      <input
                        type="text"
                        className="input text-sm"
                        placeholder="Tiêu chí chấm điểm: Khái niệm (40%), Ví dụ minh họa (30%), Lập luận logic (30%)"
                        value={activeQuestion.shortAnswerRubric || ''}
                        onChange={e => updateCurrentQuestion({ shortAnswerRubric: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="label text-xs">Gợi ý bài giải mẫu / Điểm mấu chốt (Sample Answer)</label>
                      <textarea
                        className="input resize-none text-xs"
                        rows={2}
                        placeholder="Ý chính bài làm của sinh viên cần có để đạt điểm tối đa…"
                        value={activeQuestion.explanation || ''}
                        onChange={e => updateCurrentQuestion({ explanation: e.target.value })}
                      />
                    </div>
                  </div>
                ) : activeQuestion.questionType === 'true_false' ? (
                  <div className="space-y-3">
                    <label className="label">Đáp án đúng cho mệnh đề:</label>
                    <div className="grid grid-cols-2 gap-4">
                      <button
                        type="button"
                        onClick={() => updateCurrentQuestion({ correctAnswer: 0, correctAnswers: [0] })}
                        className={`p-4 rounded-2xl border text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                          (activeQuestion.correctAnswer === 0)
                            ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 shadow'
                            : 'border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 text-slate-600 dark:text-white/60 hover:border-emerald-300'
                        }`}
                      >
                        <span>✓ Đúng (True)</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => updateCurrentQuestion({ correctAnswer: 1, correctAnswers: [1] })}
                        className={`p-4 rounded-2xl border text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                          (activeQuestion.correctAnswer === 1)
                            ? 'border-red-500 bg-red-50 dark:bg-red-500/20 text-red-700 dark:text-red-300 shadow'
                            : 'border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 text-slate-600 dark:text-white/60 hover:border-red-300'
                        }`}
                      >
                        <span>✕ Sai (False)</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <ChoiceOptions question={activeQuestion} errors={activeErrors} update={updateCurrentQuestion} />
                )}

                {/* EXTRAS ON DEMAND: Accordion Tùy chọn nâng cao */}
                <div className="pt-2 border-t border-white/5">
                  <button
                    type="button"
                    onClick={() => setShowAdvancedOptions(o => !o)}
                    className="text-xs text-brand-400 hover:text-brand-300 flex items-center gap-1.5 transition-colors"
                  >
                    <Sliders size={13} />
                    <span>{showAdvancedOptions ? 'Thu gọn tùy chọn nâng cao' : 'Mở rộng: Giải thích & Giới hạn thời gian'}</span>
                  </button>

                  {!showAdvancedOptions && activeErrors.timeLimitSeconds && (
                    <button type="button" className="mt-2 text-sm text-red-700 underline dark:text-red-300" onClick={() => {
                      setShowAdvancedOptions(true)
                      focusError({ timeLimitSeconds: activeErrors.timeLimitSeconds })
                    }}>
                      Sửa thời gian trả lời câu hỏi
                    </button>
                  )}
                  {showAdvancedOptions && (
                    <div className="mt-4 p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-3 animate-fade-in">
                      <div>
                        <label className="label text-xs">Giải thích chi tiết (Hiển thị sau khi thí sinh nộp bài)</label>
                        <textarea
                          className="input resize-none text-xs"
                          rows={2}
                          placeholder="Vì sao đây là đáp án chính xác? Căn cứ theo tài liệu/chuẩn nào…"
                          value={activeQuestion.explanation || ''}
                          onChange={e => updateCurrentQuestion({ explanation: e.target.value })}
                        />
                      </div>

                      <div className="max-w-xs">
                        <label htmlFor="quiz-timeLimitSeconds" className="label text-xs">Thời gian trả lời câu này (giây)</label>
                        <input
                          type="number"
                          {...inputProps('timeLimitSeconds', activeErrors, 'text-xs py-2')}
                          min={10}
                          max={300}
                          required
                          value={activeQuestion.timeLimitSeconds}
                          onChange={e => updateCurrentQuestion({ timeLimitSeconds: e.target.value })}
                        />
                        <FieldError field="timeLimitSeconds" errors={activeErrors} />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {invalidQuestionCount > 0 && (
                <p role="alert" className="mt-4 text-sm font-medium text-red-700 dark:text-red-300">
                  Còn {invalidQuestionCount} câu hỏi cần sửa.{' '}
                  <button type="button" className="underline underline-offset-2" onClick={() => goToStep(3)}>
                    Đến lỗi đầu tiên
                  </button>
                </p>
              )}

              {/* Bottom Navigation for Step 2 */}
              <div className="flex flex-wrap items-center justify-between gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => goToStep(1)}
                  className="btn-secondary text-sm flex items-center gap-2"
                >
                  <ArrowLeft size={16} /> Quay lại thông tin
                </button>

                <button
                  type="button"
                  onClick={() => goToStep(3)}
                  className="btn-primary text-sm flex items-center gap-2"
                >
                  <span>Xem trước đề thi</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STEP 3: PREVIEW SHEET & PUBLISH */}
      {currentStep === 3 && (
        <div className="space-y-6 max-w-3xl animate-fade-in">
          {/* Property Sheet Summary */}
          <div className="card space-y-4">
            <h2 className="font-display font-bold text-slate-900 dark:text-white text-xl">Tổng Quan & Xem Trước Đề Thi</h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-3 border-y border-slate-200 dark:border-white/10 text-xs">
              <div>
                <p className="text-slate-500 dark:text-white/40">Tiêu đề đề thi</p>
                <p className="text-slate-900 dark:text-white font-semibold text-sm mt-0.5 truncate">{meta.title}</p>
              </div>
              <div>
                <p className="text-slate-500 dark:text-white/40">Tổng số câu hỏi</p>
                <p className="text-brand-600 dark:text-brand-400 font-semibold text-sm mt-0.5">{questions.length} câu</p>
              </div>
              <div>
                <p className="text-slate-500 dark:text-white/40">Độ khó</p>
                <p className="text-slate-900 dark:text-white font-semibold text-sm mt-0.5 capitalize">{meta.difficulty}</p>
              </div>
              <div>
                <p className="text-slate-500 dark:text-white/40">Thời lượng</p>
                <p className="text-slate-900 dark:text-white font-semibold text-sm mt-0.5">{meta.timeLimitMinutes || 'Tự do'} phút</p>
              </div>
            </div>

            {/* Questions Preview Accordion */}
            <div className="space-y-3 mt-4">
              <h3 className="font-display font-semibold text-slate-900 dark:text-white text-sm">Danh Sách Câu Hỏi ({questions.length})</h3>
              <div className="space-y-2 max-h-[50vh] overflow-y-auto pr-1">
                {questions.map((question, idx) => {
                  const q = ['single_choice', 'multiple_choice'].includes(question.questionType || 'single_choice')
                    ? { ...question, ...compactChoices(question) }
                    : question
                  return (
                    <div key={q._id} className="p-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/5 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-slate-900 dark:text-white">Câu {idx + 1}:</span>
                        <span className="text-slate-800 dark:text-white/90">{q.question}</span>
                        <span className="badge text-[10px] bg-slate-200 dark:bg-white/10 text-slate-700 dark:text-white/60 ml-auto">
                          {q.questionType === 'multiple_choice' ? 'Nhiều đáp án'
                            : q.questionType === 'true_false' ? 'Đúng / Sai'
                            : q.questionType === 'fill_blank' ? 'Điền khuyết'
                            : q.questionType === 'short_answer' ? 'Tự luận AI'
                            : 'Trắc nghiệm đơn'}
                        </span>
                      </div>

                      {q.questionType === 'fill_blank' ? (
                        <div className="mt-2 p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-800 dark:text-amber-300 text-[11px]">
                          <strong>Từ khóa đáp án:</strong> {answerKeywords(q).join(', ')}
                        </div>
                      ) : q.questionType === 'short_answer' ? (
                        <div className="mt-2 p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-800 dark:text-emerald-300 text-[11px]">
                          <strong>Rubric AI:</strong> {q.shortAnswerRubric || 'Tiêu chuẩn đánh giá'}
                        </div>
                      ) : (
                        <div className="grid grid-cols-2 gap-2 mt-2">
                          {q.options.map((opt, oi) => {
                            const isCorrect = q.questionType === 'multiple_choice'
                              ? (Array.isArray(q.correctAnswers) ? q.correctAnswers.includes(oi) : q.correctAnswer === oi)
                              : (q.correctAnswer === oi)

                            return (
                              <span
                                key={oi}
                                className={`p-1.5 rounded-lg text-[11px] ${
                                  isCorrect
                                    ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-semibold border border-emerald-500/30'
                                    : 'text-slate-600 dark:text-white/50'
                                }`}
                              >
                                {String.fromCharCode(65 + oi)}. {opt}
                              </span>
                            )
                          })}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {error && (
            <div role="alert" id="quiz-publish-error" tabIndex={-1} className="flex items-start gap-2 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-800 dark:border-red-500/40 dark:bg-red-500/10 dark:text-red-300">
              <AlertCircle size={18} className="shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4">
            <button
              type="button"
              onClick={() => goToStep(2)}
              className="btn-secondary flex items-center gap-2 text-sm"
            >
              <ArrowLeft size={16} /> Quay lại chỉnh sửa
            </button>

            <button
              type="button"
              onClick={submitQuiz}
              disabled={saving}
              className="btn-primary flex items-center gap-2 text-sm py-2.5 px-6"
            >
              {saving ? <Loader2 size={16} className="animate-spin" /> : <CheckCircle2 size={16} />}
              <span>Xuất bản đề thi</span>
            </button>
          </div>
        </div>
      )}

      {/* AI GENERATOR MODAL (Responsive Disclosure) */}
      {showAiModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div
            className="modal-card max-w-md w-full relative"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="p-2 rounded-xl bg-brand-500/20 text-brand-600 dark:text-brand-400">
                <Sparkles size={20} />
              </div>
              <div>
                <h3 className="text-lg font-bold">Trợ lý AI tạo câu hỏi</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">Tạo bộ câu hỏi trắc nghiệm từ chủ đề hoặc tài liệu.</p>
              </div>
            </div>

            {/* TAB SELECTOR: Prompt vs Document Upload */}
            <div className="flex rounded-xl bg-slate-100 dark:bg-white/5 p-1 border border-slate-200 dark:border-white/10 text-xs mb-4">
              <button
                type="button"
                onClick={() => setAiSourceMode('prompt')}
                className={`flex-1 py-1.5 px-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-1.5 ${
                  aiSourceMode === 'prompt' ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Sparkles size={13} />
                <span>Theo Chủ Đề (Prompt)</span>
              </button>
              <button
                type="button"
                onClick={() => setAiSourceMode('document')}
                className={`flex-1 py-1.5 px-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-1.5 ${
                  aiSourceMode === 'document' ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <FileText size={13} />
                <span>Tài Liệu / Slide (RAG)</span>
              </button>
            </div>

            {/* TAB 1: GENERATE FROM TEXT PROMPT */}
            {aiSourceMode === 'prompt' && (
              <div className="space-y-4 my-4">
                <div>
                  <label className="label text-xs">Chủ đề trắc nghiệm cần sinh *</label>
                  <input
                    type="text"
                    className="input text-sm"
                    placeholder="Ví dụ: Lập trình Java, SQL Indexing, Clean Architecture…"
                    value={aiTopic}
                    onChange={e => setAiTopic(e.target.value)}
                    autoFocus
                  />
                </div>

                {/* Mode switch: Regular vs Matrix */}
                <div>
                  <label className="label text-xs">Chế độ phân bổ câu hỏi</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setUseMatrix(false)}
                      className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all ${
                        !useMatrix
                          ? 'border-brand-500 bg-brand-600 text-white shadow-sm'
                          : 'border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-white/60'
                      }`}
                    >
                      Đơn cấp độ ({meta.difficulty})
                    </button>
                    <button
                      type="button"
                      onClick={() => setUseMatrix(true)}
                      className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all flex items-center justify-center gap-1.5 ${
                        useMatrix
                          ? 'border-brand-500 bg-brand-600 text-white shadow-sm'
                          : 'border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-white/60'
                      }`}
                    >
                      <Layers size={13} />
                      <span>Theo Ma Trận Đề</span>
                    </button>
                  </div>
                </div>

                {!useMatrix ? (
                  <div>
                    <label className="label text-xs">Số lượng câu hỏi muốn sinh</label>
                    <div className="grid grid-cols-4 gap-2">
                      {[3, 5, 8, 10].map(cnt => (
                        <button
                          key={cnt}
                          type="button"
                          onClick={() => setAiCount(cnt)}
                          className={`py-2 rounded-xl text-xs font-semibold border transition-all ${
                            aiCount === cnt
                              ? 'border-brand-500 bg-brand-600 text-white shadow-sm'
                              : 'border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white'
                          }`}
                        >
                          {cnt} câu
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="p-3.5 rounded-2xl bg-slate-100/80 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-700 dark:text-white/70">Cấu hình tỷ lệ ma trận:</span>
                      <span className="font-mono text-brand-600 dark:text-brand-400 font-bold">
                        Tổng: {matrixEasy + matrixMedium + matrixHard} câu
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-center text-xs">
                      <div className="p-2 rounded-xl bg-white dark:bg-white/5 border border-emerald-500/30">
                        <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold mb-1">Dễ (Easy)</p>
                        <input
                          type="number"
                          min="0"
                          max="10"
                          value={matrixEasy}
                          onChange={e => setMatrixEasy(Math.max(0, parseInt(e.target.value) || 0))}
                          className="input text-center text-xs py-1 w-full"
                        />
                      </div>

                      <div className="p-2 rounded-xl bg-white dark:bg-white/5 border border-amber-500/30">
                        <p className="text-[11px] text-amber-600 dark:text-amber-400 font-semibold mb-1">TB (Medium)</p>
                        <input
                          type="number"
                          min="0"
                          max="10"
                          value={matrixMedium}
                          onChange={e => setMatrixMedium(Math.max(0, parseInt(e.target.value) || 0))}
                          className="input text-center text-xs py-1 w-full"
                        />
                      </div>

                      <div className="p-2 rounded-xl bg-white dark:bg-white/5 border border-red-500/30">
                        <p className="text-[11px] text-red-600 dark:text-red-400 font-semibold mb-1">Khó (Hard)</p>
                        <input
                          type="number"
                          min="0"
                          max="10"
                          value={matrixHard}
                          onChange={e => setMatrixHard(Math.max(0, parseInt(e.target.value) || 0))}
                          className="input text-center text-xs py-1 w-full"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: GENERATE FROM UPLOADED PDF DOCUMENT (RAG) */}
            {aiSourceMode === 'document' && (
              <div className="space-y-4 my-4">
                <div className="p-3 rounded-xl bg-brand-500/10 border border-brand-500/20 text-xs text-brand-700 dark:text-brand-300">
                  <p className="mb-0.5 font-semibold">Tạo câu hỏi theo tài liệu:</p>
                  <span>Backend sẽ trích xuất văn bản từ Slide/PDF bài giảng, sau đó ép AI tạo câu hỏi bám sát 100% nội dung tài liệu học tập của trường.</span>
                </div>

                <div>
                  <label className="label text-xs">Tài liệu bài giảng PDF hoặc Ảnh chụp đề thi (.JPG, .PNG) *</label>
                  <div className="relative border-2 border-dashed border-slate-300 dark:border-white/15 rounded-2xl p-4 text-center hover:border-brand-500 transition-colors bg-slate-50 dark:bg-white/[0.02]">
                    <input
                      type="file"
                      accept=".pdf,image/*,.png,.jpg,.jpeg,.webp"
                      onChange={e => {
                        const file = e.target.files?.[0]
                        if (file) setDocFile(file)
                      }}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    {docFile ? (
                      <div className="flex items-center justify-between gap-3 text-left">
                        <div className="flex items-center gap-2 overflow-hidden">
                          <FileText size={20} className="text-brand-500 flex-shrink-0" />
                          <div className="overflow-hidden">
                            <p className="font-semibold text-xs text-slate-900 dark:text-white truncate">{docFile.name}</p>
                            <p className="text-[10px] text-slate-500 dark:text-white/40">{(docFile.size / 1024).toFixed(1)} KB</p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            setDocFile(null)
                          }}
                          className="p-1 rounded-lg hover:bg-slate-200 dark:hover:bg-white/10 text-slate-500"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-1.5 py-2">
                        <Upload size={22} className="text-slate-400 dark:text-white/40" />
                        <span className="text-xs font-semibold text-slate-700 dark:text-white/70">Kéo thả hoặc nhấp để chọn Ảnh chụp đề thi hoặc File PDF bài giảng</span>
                        <span className="text-[10px] text-slate-400 dark:text-white/40">Hỗ trợ ảnh chụp đề thi (.JPG, .PNG, .WEBP) & tệp PDF tối đa 15MB</span>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <label className="label text-xs">Chủ đề hoặc phần trọng tâm (Tùy chọn)</label>
                  <input
                    type="text"
                    className="input text-sm"
                    placeholder="Ví dụ: Chương 3: Clean Architecture, Phần Database Indexing…"
                    value={docTopic}
                    onChange={e => setDocTopic(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="label text-xs">Số lượng câu hỏi</label>
                    <select
                      value={docCount}
                      onChange={e => setDocCount(Number(e.target.value))}
                      className="input text-xs py-2"
                    >
                      <option value={3}>3 câu</option>
                      <option value={5}>5 câu</option>
                      <option value={8}>8 câu</option>
                      <option value={10}>10 câu</option>
                    </select>
                  </div>
                  <div>
                    <label className="label text-xs">Mức độ khó</label>
                    <select
                      value={docDifficulty}
                      onChange={e => setDocDifficulty(e.target.value)}
                      className="input text-xs py-2"
                    >
                      <option value="easy">Dễ (Easy)</option>
                      <option value="medium">Trung bình (Medium)</option>
                      <option value="hard">Khó (Hard)</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Cấu hình Google Gemini API Key (Tùy chọn) */}
            <div className="border border-slate-200 dark:border-white/10 rounded-xl p-3 bg-slate-50/70 dark:bg-white/[0.02] mb-3">
              <div
                className="flex items-center justify-between cursor-pointer select-none"
                onClick={() => setShowKeyConfig(!showKeyConfig)}
              >
                <div className="flex items-center gap-2">
                  <Sparkles size={14} className="text-brand-500" />
                  <span className="text-xs font-semibold text-slate-800 dark:text-white/90">
                    Khóa Google Gemini API Key {customApiKey ? '(Đã cấu hình)' : '(Tùy chọn)'}
                  </span>
                </div>
                <span className="text-[11px] text-brand-600 dark:text-brand-400 font-medium">
                  {showKeyConfig ? 'Thu gọn ▲' : 'Cấu hình ▼'}
                </span>
              </div>
              {showKeyConfig && (
                <div className="mt-2.5 pt-2.5 border-t border-slate-200 dark:border-white/10 space-y-2">
                  <input
                    type="password"
                    className="input text-xs py-2 w-full font-mono"
                    placeholder="Nhập khóa API (Bắt đầu bằng AIzaSy...)"
                    value={customApiKey}
                    onChange={e => {
                      setCustomApiKey(e.target.value)
                      localStorage.setItem('gemini_api_key', e.target.value.trim())
                    }}
                  />
                  <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-white/50 leading-tight">
                    <span>
                      {aiSourceMode === 'document'
                        ? 'Nếu để trống, hệ thống sẽ dùng bộ Trích xuất Ngữ nghĩa PDF nội bộ để tạo câu hỏi trực tiếp từ bài giảng (100% miễn phí, không cần key).'
                        : 'Cần API Key hợp lệ để kết nối mô hình Google Gemini đám mây.'}
                    </span>
                    <a
                      href="https://aistudio.google.com/app/apikey"
                      target="_blank"
                      rel="noreferrer"
                      className="text-brand-600 dark:text-brand-400 underline flex-shrink-0 ml-2"
                    >
                      Lấy key miễn phí ↗
                    </a>
                  </div>
                </div>
              )}
            </div>

            {aiError && (
              <p className="text-red-600 dark:text-red-400 text-xs flex items-center gap-1.5 font-medium mb-3">
                <AlertCircle size={14} /> {aiError}
              </p>
            )}

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAiModal(false)}
                className="btn-secondary flex-1 text-xs py-2.5"
              >
                Hủy bỏ
              </button>
              <button
                type="button"
                onClick={generateAI}
                disabled={aiLoading}
                className="btn-primary flex-1 text-xs py-2.5 flex items-center justify-center gap-2"
              >
                {aiLoading ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />}
                <span>{aiLoading ? 'Đang tạo câu hỏi…' : 'Tạo câu hỏi'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL 1: NHẬP ĐỀ THI HÀNG LOẠT (BATCH IMPORT WORD / EXCEL) */}
      {/* ==================================================================== */}
      {showImportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="modal-card max-w-2xl w-full max-h-[90vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-blue-500/20 text-blue-500 flex items-center justify-center">
                  <FileUp size={18} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-slate-900 dark:text-white text-base">
                    Nhập Câu Hỏi Hàng Loạt từ Word / Excel
                  </h3>
                  <p className="text-slate-500 dark:text-white/40 text-xs">
                    Hỗ trợ dán văn bản chuẩn A, B, C, D hoặc tải tệp .xlsx / .csv / .txt
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowImportModal(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-white p-1"
              >
                ✕
              </button>
            </div>

            {/* Tabs chọn phương thức nhập */}
            <div className="flex gap-2 p-1 bg-slate-100 dark:bg-white/5 rounded-xl text-xs font-semibold">
              <button
                type="button"
                onClick={() => setImportTab('text')}
                className={`flex-1 py-1.5 rounded-lg transition-all ${
                  importTab === 'text'
                    ? 'bg-white dark:bg-white/15 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-500 dark:text-white/40 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Dán văn bản chuẩn (Word / Text)
              </button>
              <button
                type="button"
                onClick={() => setImportTab('file')}
                className={`flex-1 py-1.5 rounded-lg transition-all ${
                  importTab === 'file'
                    ? 'bg-white dark:bg-white/15 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-500 dark:text-white/40 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Tải tệp .csv / .txt
              </button>
            </div>

            {importTab === 'text' ? (
              <div className="space-y-3">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 text-[11px] text-slate-600 dark:text-white/60 space-y-1">
                  <p className="font-semibold text-slate-800 dark:text-white">Định dạng mẫu được hệ thống tự động bóc tách:</p>
                  <p className="font-mono text-[10px] text-brand-600 dark:text-brand-400">
                    Câu 1: Thủ đô của Việt Nam là gì?<br />
                    A. Hà Nội<br />
                    B. TP. Hồ Chí Minh<br />
                    C. Đà Nẵng<br />
                    D. Hải Phòng<br />
                    Đáp án: A<br />
                    Giải thích: Hà Nội là thủ đô của Việt Nam từ năm 1976.
                  </p>
                </div>

                <textarea
                  className="input font-mono text-xs w-full resize-none"
                  rows={8}
                  placeholder="Dán nội dung các câu hỏi từ Word vào đây..."
                  value={importText}
                  onChange={e => setImportText(e.target.value)}
                />

                <button
                  type="button"
                  onClick={handleProcessImportText}
                  className="btn-secondary w-full text-xs py-2"
                >
                  Phân tích nội dung văn bản
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="p-6 border-2 border-dashed border-slate-300 dark:border-white/15 rounded-2xl text-center hover:border-brand-500/50 transition-all bg-slate-50/50 dark:bg-white/[0.01]">
                  <Upload size={28} className="mx-auto text-slate-400 mb-2" />
                  <p className="text-xs font-semibold text-slate-900 dark:text-white">Chọn tệp từ máy tính</p>
                  <p className="text-[11px] text-slate-500 dark:text-white/40 mt-1">Hỗ trợ tệp .csv, .txt</p>
                  <input
                    type="file"
                    accept=".csv,.txt"
                    onChange={handleFileUpload}
                    className="mt-3 text-xs text-slate-500 file:mr-4 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-brand-50 file:text-brand-700 dark:file:bg-brand-500/10 dark:file:text-brand-300 cursor-pointer"
                  />
                </div>
              </div>
            )}

            {importError && (
              <div className="p-3 rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/25 text-red-600 dark:text-red-400 text-xs flex items-center gap-2">
                <AlertCircle size={15} className="flex-shrink-0" />
                <span>{importError}</span>
              </div>
            )}

            {parsedImportQuestions.length > 0 && (
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/25 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                    <CheckCircle2 size={15} /> Nhận diện thành công {parsedImportQuestions.length} câu hỏi!
                  </span>
                </div>
                <div className="max-h-36 overflow-y-auto space-y-1 text-[11px] pr-1">
                  {parsedImportQuestions.slice(0, 3).map((pq, idx) => (
                    <p key={idx} className="truncate text-slate-700 dark:text-white/70">
                      <strong>Câu {idx + 1}:</strong> {pq.question} (Đáp án: {String.fromCharCode(65 + pq.correctAnswer)})
                    </p>
                  ))}
                  {parsedImportQuestions.length > 3 && (
                    <p className="text-[10px] text-slate-400 italic">... và {parsedImportQuestions.length - 3} câu hỏi khác</p>
                  )}
                </div>
              </div>
            )}

            <div className="flex gap-2 pt-2 border-t border-slate-200 dark:border-white/10">
              <button
                type="button"
                onClick={() => setShowImportModal(false)}
                className="btn-secondary flex-1 text-xs py-2.5"
              >
                Hủy bỏ
              </button>
              <button
                type="button"
                onClick={applyImportedQuestions}
                disabled={parsedImportQuestions.length === 0}
                className="btn-primary flex-1 text-xs py-2.5 flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40"
              >
                <Check size={14} />
                <span>Nhập {parsedImportQuestions.length} câu vào đề thi</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL 2: NGÂN HÀNG CÂU HỎI ĐỘC LẬP (QUESTION BANK DECOUPLING) */}
      {/* ==================================================================== */}
      {showBankModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="modal-card max-w-4xl w-full max-h-[92vh] flex flex-col space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-white/10 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shadow-inner">
                  <Database size={20} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-display font-bold text-slate-900 dark:text-white text-base">
                      Kho Ngân Hàng Câu Hỏi Trắc Nghiệm Dùng Chung
                    </h3>
                    <span className="text-[10px] bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-bold px-2 py-0.5 rounded-full border border-emerald-500/30">
                      {bankQuestions.length} câu tải từ CSDL
                    </span>
                  </div>
                  <p className="text-slate-500 dark:text-white/40 text-xs mt-0.5">
                    Trích xuất câu hỏi từ cơ sở dữ liệu PostgreSQL. Hỗ trợ bốc ngẫu nhiên hoặc chọn lọc theo bộ lọc.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowBankModal(false)}
                className="w-8 h-8 rounded-xl flex items-center justify-center text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Thanh Công Cụ Bộ Lọc & Bốc Ngẫu Nhiên */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 p-3 rounded-2xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 shrink-0">
              {/* Ô tìm kiếm từ khóa */}
              <div className="sm:col-span-5 relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Tìm kiếm nội dung câu hỏi, từ khóa, đáp án..."
                  value={bankSearch}
                  onChange={e => setBankSearch(e.target.value)}
                  className="input text-xs py-2 pl-8.5 w-full"
                />
              </div>

              {/* Lọc theo độ khó */}
              <div className="sm:col-span-2">
                <select
                  value={bankDifficulty}
                  onChange={e => setBankDifficulty(e.target.value)}
                  className="input text-xs py-2 w-full cursor-pointer"
                >
                  <option value="">Tất cả độ khó</option>
                  <option value="easy">Dễ</option>
                  <option value="medium">Trung bình</option>
                  <option value="hard">Khó</option>
                </select>
              </div>

              {/* Lọc theo môn học / danh mục */}
              <div className="sm:col-span-2">
                <select
                  value={bankCategory}
                  onChange={e => setBankCategory(e.target.value)}
                  className="input text-xs py-2 w-full cursor-pointer"
                >
                  <option value="">Tất cả chủ đề</option>
                  {availableCategories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* Bốc ngẫu nhiên & Chọn tất cả */}
              <div className="sm:col-span-3 flex items-center gap-1.5 justify-end">
                <button
                  type="button"
                  onClick={toggleSelectAllBank}
                  className="btn-secondary text-xs py-2 px-2.5 whitespace-nowrap text-slate-700 dark:text-white/80"
                  title="Chọn hoặc bỏ chọn toàn bộ danh sách đang hiển thị"
                >
                  {filteredBankQuestions.length > 0 && filteredBankQuestions.every(q => selectedBankIds.includes(q.id))
                    ? 'Bỏ chọn hết'
                    : 'Chọn tất cả'}
                </button>
                <div className="flex items-center gap-1 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl p-0.5">
                  <input
                    type="number"
                    min="1"
                    max={filteredBankQuestions.length || 10}
                    value={randomCount}
                    onChange={e => setRandomCount(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-12 text-center text-xs py-1 bg-transparent border-none focus:outline-none font-bold"
                    title="Số câu muốn bốc ngẫu nhiên"
                  />
                  <button
                    type="button"
                    onClick={() => pickRandomBankQuestions(randomCount)}
                    disabled={!filteredBankQuestions.length}
                    className="btn-primary text-xs py-1 px-2.5 bg-brand-600 hover:bg-brand-500 flex items-center gap-1 whitespace-nowrap rounded-lg"
                    title="Bốc ngẫu nhiên theo số lượng đã nhập"
                  >
                    <Shuffle size={12} />
                    <span>Bốc</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Danh sách câu hỏi trong ngân hàng */}
            <div className="flex-1 overflow-y-auto pr-1 min-h-[300px] max-h-[55vh] space-y-2.5">
              {bankLoading ? (
                <div className="py-20 text-center text-xs text-slate-500">
                  <Loader2 size={28} className="animate-spin text-emerald-500 mx-auto mb-2.5" />
                  <p className="font-medium text-slate-700 dark:text-white/70">Đang kết nối cơ sở dữ liệu PostgreSQL & tải câu hỏi…</p>
                </div>
              ) : filteredBankQuestions.length === 0 ? (
                <div className="card text-center py-14 border-dashed text-xs text-slate-500 space-y-2">
                  <p className="font-semibold text-slate-700 dark:text-white/70 text-sm">
                    {bankQuestions.length === 0
                      ? 'Chưa có câu hỏi nào trong ngân hàng dữ liệu.'
                      : 'Không tìm thấy câu hỏi nào phù hợp với bộ lọc.'}
                  </p>
                  <p className="text-[11px] text-slate-400">
                    Hãy thử xóa từ khóa tìm kiếm hoặc chọn lại danh mục / độ khó để xem thêm câu hỏi.
                  </p>
                  {(bankSearch || bankDifficulty || bankCategory) && (
                    <button
                      type="button"
                      onClick={() => {
                        setBankSearch('')
                        setBankDifficulty('')
                        setBankCategory('')
                      }}
                      className="btn-secondary text-xs py-1 px-3 mx-auto mt-2"
                    >
                      Xóa bộ lọc
                    </button>
                  )}
                </div>
              ) : (
                filteredBankQuestions.map(q => {
                  const isSelected = selectedBankIds.includes(q.id)
                  const qText = q.questionText || q.question || 'Câu hỏi chưa có nội dung'
                  const correctIdx = Number(q.correctAnswerIndex ?? q.correctAnswer ?? 0)

                  return (
                    <div
                      key={q.id}
                      onClick={() => toggleSelectBankQuestion(q.id)}
                      className={`p-3.5 rounded-2xl border text-xs cursor-pointer transition-all flex items-start gap-3.5 ${
                        isSelected
                          ? 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-500/10 shadow-sm ring-1 ring-emerald-500/40'
                          : 'border-slate-200 dark:border-white/5 bg-white dark:bg-white/[0.02] hover:border-slate-300 dark:hover:border-white/15 hover:bg-slate-50/60 dark:hover:bg-white/[0.04]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleSelectBankQuestion(q.id)}
                        className="mt-1 rounded text-emerald-600 focus:ring-emerald-500 w-4 h-4 cursor-pointer"
                      />
                      <div className="flex-1 min-w-0">
                        {/* Huy hiệu Độ khó, Môn học, Đề gốc */}
                        <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                            q.difficulty === 'easy' ? 'bg-emerald-500/15 text-emerald-600 border-emerald-500/30' :
                            q.difficulty === 'hard' ? 'bg-red-500/15 text-red-600 border-red-500/30' :
                            'bg-amber-500/15 text-amber-600 border-amber-500/30'
                          }`}>
                            {q.difficulty === 'easy' ? 'Dễ' : q.difficulty === 'hard' ? 'Khó' : 'Vừa'}
                          </span>
                          {(q.category || q.quizCategory) && (
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-white/60 font-medium">
                              {q.category || q.quizCategory}
                            </span>
                          )}
                          {q.quizTitle && (
                            <span className="text-[10px] text-slate-400 dark:text-white/40 truncate max-w-[240px]" title={q.quizTitle}>
                              Thuộc đề: {q.quizTitle}
                            </span>
                          )}
                        </div>

                        {/* Tiêu đề câu hỏi */}
                        <p className="font-semibold text-slate-900 dark:text-white text-xs sm:text-sm line-clamp-2 leading-relaxed">
                          {qText}
                        </p>

                        {/* Các phương án A, B, C, D */}
                        {q.options && q.options.length > 0 && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mt-2.5">
                            {q.options.slice(0, 4).map((opt, oi) => {
                              const isCorrect = oi === correctIdx
                              const optText = typeof opt === 'string' ? opt : (opt.optionText || opt.text || '')
                              return (
                                <div
                                  key={oi}
                                  className={`text-[11px] px-2.5 py-1.5 rounded-lg border flex items-center gap-2 ${
                                    isCorrect
                                      ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-semibold'
                                      : 'border-slate-200/80 dark:border-white/5 bg-slate-50/80 dark:bg-white/[0.02] text-slate-600 dark:text-white/60'
                                  }`}
                                >
                                  <span className="font-mono text-[10px] text-slate-400 font-bold">{String.fromCharCode(65 + oi)}.</span>
                                  <span className="truncate">{optText}</span>
                                  {isCorrect && <Check size={12} className="text-emerald-500 ml-auto flex-shrink-0" />}
                                </div>
                              )
                            })}
                          </div>
                        )}

                        {/* Giải thích chi tiết nếu có */}
                        {q.explanation && (
                          <p className="text-[11px] text-slate-500 dark:text-white/40 mt-2 line-clamp-1 italic">
                            Giải thích: {q.explanation}
                          </p>
                        )}
                      </div>
                    </div>
                  )
                })
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-white/10 shrink-0">
              <span className="text-xs text-slate-600 dark:text-white/50">
                Đã chọn <strong className="text-emerald-600 dark:text-emerald-400 font-bold">{selectedBankIds.length}</strong> / {filteredBankQuestions.length} câu (Tổng kho: {bankQuestions.length} câu)
              </span>
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowBankModal(false)}
                  className="btn-secondary text-xs py-2 px-4"
                >
                  Đóng
                </button>
                <button
                  type="button"
                  onClick={addBankQuestionsToQuiz}
                  disabled={selectedBankIds.length === 0}
                  className="btn-primary text-xs py-2 px-4.5 flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white font-semibold shadow-md shadow-emerald-600/20"
                >
                  <Plus size={14} />
                  <span>Thêm {selectedBankIds.length} câu vào đề thi</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
