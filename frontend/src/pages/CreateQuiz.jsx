import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api'
import {
  Plus,
  Trash2,
  Copy,
  Loader2,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  BookOpen,
  Settings,
  Eye,
  Sliders,
  HelpCircle,
  FileText,
  AlertCircle,
  Clock,
  Layers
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

const createEmptyQuestion = (order = 1) => ({
  _id: Math.random().toString(36).slice(2),
  question: '',
  options: ['', '', '', ''],
  correctAnswer: 0,
  explanation: '',
  timeLimitSeconds: 30
})

export default function CreateQuiz() {
  const navigate = useNavigate()

  // Wizard Steps (Kiến trúc thông tin WIZARD):
  // 1: Thông tin cơ bản -> 2: Soạn câu hỏi / AI -> 3: Xem trước & Xuất bản
  const [currentStep, setCurrentStep] = useState(1)

  // Meta Information
  const [meta, setMeta] = useState({
    title: '',
    description: '',
    category: 'Software Engineering',
    difficulty: 'medium',
    isPublished: true,
    timeLimitMinutes: 15
  })

  // Questions List
  const [questions, setQuestions] = useState([createEmptyQuestion(1)])
  const [activeQIndex, setActiveQIndex] = useState(0) // Dùng cho Two-Panel Selector

  // AI Generator state (Responsive Disclosure)
  const [showAiModal, setShowAiModal] = useState(false)
  const [aiTopic, setAiTopic] = useState('')
  const [aiCount, setAiCount] = useState(5)
  const [aiLoading, setAiLoading] = useState(false)
  const [aiError, setAiError] = useState('')
  const [aiSuccess, setAiSuccess] = useState('')

  // Ma trận đề thi (FR-05 & FR-06 Matrix Generator)
  const [useMatrix, setUseMatrix] = useState(false)
  const [matrixEasy, setMatrixEasy] = useState(2)
  const [matrixMedium, setMatrixMedium] = useState(2)
  const [matrixHard, setMatrixHard] = useState(1)

  // UI state
  const [showAdvancedOptions, setShowAdvancedOptions] = useState(false) // Extras on Demand
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const setMet = (field, val) => setMeta(prev => ({ ...prev, [field]: val }))

  // Chọn starter template (Satisficing)
  const applyTemplate = (tmpl) => {
    setMeta(prev => ({
      ...prev,
      title: tmpl.title,
      category: tmpl.category,
      difficulty: tmpl.difficulty,
      description: tmpl.description
    }))
  }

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
    const newQ = createEmptyQuestion(questions.length + 1)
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

  // Sinh câu hỏi bằng AI Gemini (Hỗ trợ cấu hình Ma trận đề thi FR-05)
  const generateAI = async () => {
    if (!aiTopic.trim()) {
      setAiError('Vui lòng nhập chủ đề câu hỏi')
      return
    }
    setAiLoading(true)
    setAiError('')
    setAiSuccess('')
    try {
      let generated = []

      if (useMatrix) {
        const tasks = []
        if (matrixEasy > 0) tasks.push(api.post('/ai/generate', { topic: aiTopic, count: matrixEasy, difficulty: 'easy' }))
        if (matrixMedium > 0) tasks.push(api.post('/ai/generate', { topic: aiTopic, count: matrixMedium, difficulty: 'medium' }))
        if (matrixHard > 0) tasks.push(api.post('/ai/generate', { topic: aiTopic, count: matrixHard, difficulty: 'hard' }))

        if (tasks.length === 0) {
          setAiError('Vui lòng chọn số lượng ít nhất cho 1 mức độ ma trận')
          setAiLoading(false)
          return
        }

        const responses = await Promise.all(tasks)
        for (const res of responses) {
          const qs = (res.data.questions || []).map(q => ({
            _id: Math.random().toString(36).slice(2),
            question: q.question,
            options: q.options || ['', '', '', ''],
            correctAnswer: q.correctAnswer || 0,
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
          difficulty: meta.difficulty
        })
        generated = (res.data.questions || []).map(q => ({
          _id: Math.random().toString(36).slice(2),
          question: q.question,
          options: q.options || ['', '', '', ''],
          correctAnswer: q.correctAnswer || 0,
          explanation: q.explanation || '',
          difficulty: q.difficulty || meta.difficulty,
          timeLimitSeconds: 30
        }))
      }

      setQuestions(prev => {
        const clean = prev.filter(q => q.question.trim().length > 0)
        return [...clean, ...generated]
      })

      if (!meta.title) setMet('title', `Đề kiểm tra trắc nghiệm: ${aiTopic}`)
      setAiSuccess(`Đã sinh tự động ${generated.length} câu hỏi ${useMatrix ? 'theo ma trận phân bổ ' : ''}thành công!`)
      setShowAiModal(false)
      setActiveQIndex(0)
    } catch (e) {
      setAiError(e.message || 'Lỗi khi gọi AI Gemini')
    } finally {
      setAiLoading(false)
    }
  }

  // Kiểm tra tính hợp lệ trước khi sang bước 3 hoặc lưu
  const validateQuestions = () => {
    for (let i = 0; i < questions.length; i++) {
      const q = questions[i]
      if (!q.question.trim()) {
        setError(`Câu hỏi số ${i + 1} chưa có nội dung`)
        setActiveQIndex(i)
        return false
      }
      const validOpts = q.options.filter(o => o.trim())
      if (validOpts.length < 2) {
        setError(`Câu hỏi số ${i + 1} cần có tối thiểu 2 phương án trả lời`)
        setActiveQIndex(i)
        return false
      }
    }
    setError('')
    return true
  }

  // Lưu đề thi vào Database
  const submitQuiz = async () => {
    if (!meta.title.trim()) {
      setError('Tiêu đề đề thi không được để trống')
      setCurrentStep(1)
      return
    }
    if (!validateQuestions()) {
      setCurrentStep(2)
      return
    }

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
        questions: questions.map(({ _id, ...q }) => ({
          ...q,
          options: q.options.filter(o => o.trim())
        }))
      }

      await api.post('/quizzes', payload)
      navigate('/dashboard')
    } catch (e) {
      setError(e.message || 'Lỗi khi tạo đề thi')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 animate-fade-in">

      {/* WIZARD HEADER (Kiến trúc thông tin Wizard) */}
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">Biên Soạn Đề Thi Mới</h1>
        <p className="text-slate-500 dark:text-white/40 text-sm mt-1">
          Thiết kế đề thi thông minh từng bước (Incremental Construction) hoặc tự động sinh với AI
        </p>

        {/* Wizard Stepper Tabs */}
        <div className="flex items-center justify-between max-w-2xl mt-6 relative">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-200 dark:bg-white/10 -translate-y-1/2 z-0" />
          {[
            { step: 1, label: 'Thông tin cơ bản', icon: FileText },
            { step: 2, label: 'Soạn thảo câu hỏi', icon: Layers },
            { step: 3, label: 'Xem trước & Xuất bản', icon: Eye }
          ].map(({ step, label, icon: Icon }) => {
            const isActive = currentStep === step
            const isDone = currentStep > step
            return (
              <button
                key={step}
                type="button"
                onClick={() => {
                  if (step < currentStep || validateQuestions()) setCurrentStep(step)
                }}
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
        </div>
      </div>

      {error && (
        <div className="card text-red-600 dark:text-red-400 flex items-center gap-2 mb-6 border border-red-200 dark:border-red-500/30 bg-red-50 dark:bg-red-500/10">
          <AlertCircle size={16} className="flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* STEP 1: BASIC INFO & TEMPLATES */}
      {currentStep === 1 && (
        <div className="space-y-6 max-w-3xl animate-fade-in">
          {/* Satisficing: Smart Starter Templates */}
          <div className="card p-5">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles size={16} className="text-brand-600 dark:text-brand-400" />
              <h3 className="font-display font-semibold text-slate-900 dark:text-white text-sm">Gợi Ý Mẫu Đề Nhanh (Smart Starter Templates)</h3>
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
            <h2 className="font-display font-semibold text-slate-900 dark:text-white text-lg">Thông Tin Bài Thi</h2>

            <div>
              <label className="label">Tiêu đề đề thi *</label>
              <input
                type="text"
                className="input"
                placeholder="Ví dụ: Kiểm tra Kiến trúc Phần mềm & Clean Architecture"
                value={meta.title}
                onChange={e => setMet('title', e.target.value)}
                required
              />
            </div>

            <div>
              <label className="label">Mô tả bài kiểm tra</label>
              <textarea
                className="input resize-none text-sm"
                rows={3}
                placeholder="Mô tả phạm vi kiến thức, mục tiêu đánh giá hoặc lưu ý cho sinh viên…"
                value={meta.description}
                onChange={e => setMet('description', e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="label">Môn học / Thể loại</label>
                <input
                  type="text"
                  className="input text-sm"
                  value={meta.category}
                  onChange={e => setMet('category', e.target.value)}
                />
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
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={() => {
                if (!meta.title.trim()) {
                  setError('Vui lòng nhập tiêu đề đề thi')
                  return
                }
                setError('')
                setCurrentStep(2)
              }}
              className="btn-primary flex items-center gap-2"
            >
              <span>Tiếp tục soạn câu hỏi</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: TWO-PANEL SELECTOR FOR QUESTIONS EDITING */}
      {currentStep === 2 && (
        <div className="animate-fade-in">
          {/* Action Ribbon: Quick Add & AI Trigger */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6 p-4 rounded-2xl bg-slate-100/80 dark:bg-white/[0.03] border border-slate-200 dark:border-white/8">
            <div className="flex items-center gap-2">
              <span className="font-display font-semibold text-slate-900 dark:text-white text-sm">
                Tổng cộng {questions.length} câu hỏi
              </span>
              <span className="text-slate-500 dark:text-white/40 text-xs">· Đang chỉnh sửa câu {activeQIndex + 1}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowAiModal(true)}
                className="btn-secondary text-xs py-2 px-3 flex items-center gap-1.5 border-brand-500/30 text-brand-600 dark:text-brand-300 hover:bg-brand-500/10"
              >
                <Sparkles size={14} className="text-brand-500 dark:text-brand-400" />
                <span>Sinh thêm bằng AI Gemini</span>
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
                      onClick={() => setActiveQIndex(idx)}
                      className={`p-3 rounded-xl border cursor-pointer transition-all flex items-start gap-2.5 ${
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

                      <div className="flex-1 min-w-0">
                        <p className={`text-xs truncate ${isActive ? 'text-slate-900 dark:text-white font-semibold' : 'text-slate-700 dark:text-white/60'}`}>
                          {q.question.trim() || 'Câu hỏi chưa đặt tiêu đề…'}
                        </p>
                        <p className="text-[10px] text-slate-500 dark:text-white/40 mt-0.5 font-medium">
                          Đáp án đúng: {String.fromCharCode(65 + q.correctAnswer)}
                        </p>
                      </div>

                      {/* Streamlined Repetition Actions: Duplicate & Remove */}
                      <div className="flex items-center gap-1" onClick={e => e.stopPropagation()}>
                        <button
                          type="button"
                          onClick={() => duplicateQuestion(idx)}
                          className="p-1 rounded text-slate-400 dark:text-white/30 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-white/10 transition-colors"
                          title="Nhân bản câu hỏi này"
                        >
                          <Copy size={12} />
                        </button>
                        {questions.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeQuestion(idx)}
                            className="p-1 rounded text-slate-400 dark:text-white/30 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
                            title="Xóa câu hỏi này"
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
            <div className="lg:col-span-8">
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

                <div>
                  <label className="label">Nội dung câu hỏi trắc nghiệm *</label>
                  <textarea
                    className="input resize-none text-sm"
                    rows={3}
                    placeholder="Nhập nội dung câu hỏi trắc nghiệm…"
                    value={activeQuestion.question}
                    onChange={e => updateCurrentQuestion({ question: e.target.value })}
                  />
                </div>

                {/* Options Group */}
                <div>
                  <label className="label">
                    Các phương án trả lời <span className="text-slate-500 dark:text-white/40 font-normal">(bấm chọn nút tròn để đánh dấu đáp án đúng)</span>
                  </label>

                  <div className="space-y-3">
                    {activeQuestion.options.map((opt, oi) => {
                      const isCorrect = activeQuestion.correctAnswer === oi
                      return (
                        <div key={oi} className="flex items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => updateCurrentQuestion({ correctAnswer: oi })}
                            className={`w-7 h-7 rounded-xl border flex items-center justify-center text-xs font-bold font-mono transition-all flex-shrink-0 ${
                              isCorrect
                                ? 'border-brand-500 bg-brand-600 text-white shadow'
                                : 'border-slate-300 dark:border-white/15 bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-white/40 hover:border-brand-400 hover:text-slate-900 dark:hover:text-white'
                            }`}
                            title="Chọn làm đáp án đúng"
                          >
                            {String.fromCharCode(65 + oi)}
                          </button>

                          <input
                            type="text"
                            className={`input text-sm py-2.5 ${isCorrect ? 'border-brand-500/60 bg-brand-50/40 dark:bg-brand-500/5' : ''}`}
                            placeholder={`Phương án ${String.fromCharCode(65 + oi)}`}
                            value={opt}
                            onChange={e => {
                              const opts = [...activeQuestion.options]
                              opts[oi] = e.target.value
                              updateCurrentQuestion({ options: opts })
                            }}
                          />
                        </div>
                      )
                    })}
                  </div>
                </div>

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
                        <label className="label text-xs">Thời gian trả lời câu này (giây)</label>
                        <input
                          type="number"
                          className="input text-xs py-2"
                          min={10}
                          max={300}
                          value={activeQuestion.timeLimitSeconds || 30}
                          onChange={e => updateCurrentQuestion({ timeLimitSeconds: Number(e.target.value) })}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom Navigation for Step 2 */}
              <div className="flex items-center justify-between gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setCurrentStep(1)}
                  className="btn-secondary text-sm flex items-center gap-2"
                >
                  <ArrowLeft size={16} /> Quay lại thông tin
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (validateQuestions()) setCurrentStep(3)
                  }}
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
                {questions.map((q, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/5 text-xs">
                    <p className="font-medium text-slate-900 dark:text-white">Câu {idx + 1}: {q.question}</p>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      {q.options.map((opt, oi) => (
                        <span
                          key={oi}
                          className={`p-1.5 rounded-lg text-[11px] ${
                            q.correctAnswer === oi
                              ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-semibold border border-emerald-500/30'
                              : 'text-slate-600 dark:text-white/50'
                          }`}
                        >
                          {String.fromCharCode(65 + oi)}. {opt}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 pt-4">
            <button
              type="button"
              onClick={() => setCurrentStep(2)}
              className="btn-secondary flex items-center gap-2 text-sm"
            >
              <ArrowLeft size={16} /> Quay lại chỉnh sửa
            </button>

            <button
              type="button"
              onClick={submitQuiz}
              disabled={saving}
              className="btn-primary flex items-center gap-2 text-sm py-2.5 px-6 bg-gradient-to-r from-brand-600 to-emerald-600 hover:from-brand-500 hover:to-emerald-500"
            >
              {saving ? <Loader2 size={16} className="animate-spin" /> : <CheckCircle2 size={16} />}
              <span>Xuất Bản Đề Thi Ngay</span>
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
                <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">Trợ Lý AI Sinh Câu Hỏi</h3>
                <p className="text-slate-500 dark:text-white/40 text-xs">Mô hình Google Gemini Flash tự động tạo bộ trắc nghiệm</p>
              </div>
            </div>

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

              {aiError && (
                <p className="text-red-600 dark:text-red-400 text-xs flex items-center gap-1.5 font-medium">
                  <AlertCircle size={14} /> {aiError}
                </p>
              )}
            </div>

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
                <span>{aiLoading ? 'Đang tạo câu hỏi…' : 'Bắt đầu sinh AI'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
