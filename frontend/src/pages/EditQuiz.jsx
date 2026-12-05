import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import api from '../api'
import Breadcrumbs from '../components/Breadcrumbs'
import {
  Plus,
  Trash2,
  Copy,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Sliders,
  ArrowLeft,
  Save,
  Layers,
  Sparkles
} from 'lucide-react'

const createEmptyQuestion = (order = 1) => ({
  _id: Math.random().toString(36).slice(2),
  question: '',
  options: ['', '', '', ''],
  correctAnswer: 0,
  explanation: '',
  timeLimitSeconds: 30
})

export default function EditQuiz() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [meta, setMeta] = useState({
    title: '',
    description: '',
    category: '',
    difficulty: 'medium',
    timeLimitMinutes: 15,
    isAdaptive: false,
    minQuestions: 8,
    maxQuestions: 15,
    quizType: 'exam',
    accessCode: '',
    shuffleQuestions: false,
    shuffleOptions: false,
    isPublished: true
  })
  const [questions, setQuestions] = useState([])
  const [activeQIndex, setActiveQIndex] = useState(0) // Two-Panel Selector
  const [showAdvancedOptions, setShowAdvancedOptions] = useState(false) // Extras on Demand

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    api.get(`/quizzes/${id}`)
      .then(r => {
        const qData = r.data.quiz
        setMeta({
          title: qData.title || '',
          description: qData.description || '',
          category: qData.category || '',
          difficulty: qData.difficulty || 'medium',
          timeLimitMinutes: qData.timeLimitMinutes ?? 15,
          isAdaptive: Boolean(qData.isAdaptive),
          minQuestions: Number(qData.minQuestions) || 8,
          maxQuestions: Number(qData.maxQuestions) || 15,
          quizType: qData.quizType || 'exam',
          accessCode: qData.accessCode || '',
          shuffleQuestions: Boolean(qData.shuffleQuestions),
          shuffleOptions: Boolean(qData.shuffleOptions),
          isPublished: qData.isPublished !== false
        })

        const mappedQuestions = (qData.questions || []).map(q => ({
          _id: q._id || q.id || Math.random().toString(36).slice(2),
          question: q.questionText || q.question || '',
          questionType: q.questionType || 'single_choice',
          options: (q.options || []).map(o => typeof o === 'string' ? o : o.text || o.optionText || ''),
          correctAnswer: q.correctAnswer ?? q.correctAnswerIndex ?? 0,
          correctAnswers: q.correctAnswers ?? null,
          difficulty: q.difficulty || qData.difficulty || 'medium',
          difficultyRating: q.difficultyRating || null,
          imageUrl: q.imageUrl || null,
          explanation: q.explanation || '',
          timeLimitSeconds: q.timeLimitSeconds || 30
        }))

        setQuestions(mappedQuestions.length > 0 ? mappedQuestions : [createEmptyQuestion()])
      })
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [id])

  const setMet = (k, v) => setMeta(m => ({ ...m, [k]: v }))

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

  // Streamlined Repetition: Duplicate Question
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

  const removeQuestion = (idx) => {
    if (questions.length <= 1) return
    setQuestions(prev => prev.filter((_, i) => i !== idx))
    setActiveQIndex(prev => Math.max(0, prev - 1))
  }

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    for (let i = 0; i < questions.length; i++) {
      const q = questions[i]
      if (!q.question.trim()) {
        setError(`Câu hỏi số ${i + 1} chưa có nội dung`)
        setActiveQIndex(i)
        return
      }
      const qType = q.questionType || 'single_choice'
      if (qType !== 'fill_blank' && qType !== 'short_answer') {
        const validOpts = q.options.filter(o => o.trim())
        if (validOpts.length < 2) {
          setError(`Câu hỏi số ${i + 1} cần có ít nhất 2 phương án trả lời`)
          setActiveQIndex(i)
          return
        }
      }
    }

    setSaving(true)
    try {
      await api.put(`/quizzes/${id}`, {
        ...meta,
        questions: questions.map(({ _id, ...q }) => ({
          ...q,
          options: q.options.filter(o => o.trim())
        }))
      })
      setSuccess('Đã lưu các thay đổi thành công!')
      setTimeout(() => navigate('/dashboard'), 1000)
    } catch (e) {
      setError(e.message || 'Lỗi khi cập nhật đề thi')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <Loader2 size={28} className="animate-spin text-brand-500" />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-[1160px] px-4 py-8 sm:px-6">
      <Breadcrumbs
        items={[
          { label: 'Trang chủ', to: '/dashboard' },
          { label: 'Kho đề thi', to: '/dashboard#quiz-library' },
          { label: meta.title ? `Sửa: ${meta.title}` : 'Chỉnh sửa đề thi', current: true }
        ]}
      />

      <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-200 dark:border-white/8">
        <div>
          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            className="mb-2 flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-brand-600 dark:text-slate-300 dark:hover:text-brand-300"
          >
            <ArrowLeft size={14} /> Quay về trang chủ
          </button>
          <h1 className="text-3xl font-bold sm:text-4xl">Chỉnh sửa đề thi</h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Cập nhật nội dung câu hỏi và thông tin đề thi.</p>
        </div>

        <button
          type="button"
          onClick={submit}
          disabled={saving}
          className="btn-primary flex items-center gap-2 text-sm py-2 px-5"
        >
          {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
          <span>{saving ? 'Đang lưu…' : 'Lưu thay đổi'}</span>
        </button>
      </div>

      {error && (
        <div className="card text-red-600 dark:text-red-400 flex items-center gap-2 mb-6 border border-red-200 dark:border-red-500/20 bg-red-50 dark:bg-red-500/10">
          <AlertCircle size={16} /> <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="card text-emerald-600 dark:text-emerald-400 flex items-center gap-2 mb-6 border border-emerald-200 dark:border-emerald-500/20 bg-emerald-50 dark:bg-emerald-500/10">
          <CheckCircle2 size={16} /> <span>{success}</span>
        </div>
      )}

      {/* Meta Card */}
      <div className="card space-y-4 mb-6">
        <h2 className="text-lg font-bold">Thông tin chung</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="sm:col-span-2">
            <label className="label">Tiêu đề đề thi</label>
            <input
              type="text"
              className="input"
              value={meta.title}
              onChange={e => setMet('title', e.target.value)}
              required
            />
          </div>
          <div>
            <label className="label">Thể loại / Môn học</label>
            <input
              type="text"
              className="input"
              value={meta.category}
              onChange={e => setMet('category', e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label">Độ khó</label>
            <select
              className="input cursor-pointer"
              value={meta.difficulty}
              onChange={e => setMet('difficulty', e.target.value)}
            >
              <option value="easy">Dễ</option>
              <option value="medium">Trung bình</option>
              <option value="hard">Khó</option>
            </select>
          </div>
          <div>
            <label className="label">Mô tả tóm tắt</label>
            <input
              type="text"
              className="input"
              value={meta.description}
              onChange={e => setMet('description', e.target.value)}
            />
          </div>
        </div>

        {/* Chế độ Trắc nghiệm Thích ứng (CAT - Computerized Adaptive Testing) */}
        <div className="p-4 rounded-xl border border-brand-500/30 bg-brand-50/60 dark:bg-brand-950/20 transition-all mt-3">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={meta.isAdaptive}
              onChange={e => setMet('isAdaptive', e.target.checked)}
              className="mt-0.5 rounded text-brand-600 focus:ring-brand-500 w-4 h-4"
            />
            <div className="flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <Sparkles size={14} className="text-brand-500 animate-pulse" />
                <span className="text-xs font-bold text-slate-900 dark:text-white">
                  Chế độ Trắc nghiệm Thích ứng (Computerized Adaptive Testing - CAT)
                </span>
                <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-brand-500/15 text-brand-600 dark:text-brand-400">
                  Rasch 1PL & Elo
                </span>
              </div>
              <p className="text-[11px] text-slate-600 dark:text-white/60 mt-1 leading-relaxed">
                Tự động điều chỉnh độ khó theo năng lực thí sinh trong thời gian thực.
              </p>

              {meta.isAdaptive && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3 pt-3 border-t border-brand-500/20">
                  <div>
                    <label className="text-[11px] font-semibold text-slate-700 dark:text-white/80">Số câu tối thiểu</label>
                    <input
                      type="number"
                      min={3}
                      max={30}
                      value={meta.minQuestions}
                      onChange={e => setMet('minQuestions', Number(e.target.value) || 8)}
                      className="input text-xs mt-1 w-full"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-slate-700 dark:text-white/80">Số câu tối đa</label>
                    <input
                      type="number"
                      min={5}
                      max={50}
                      value={meta.maxQuestions}
                      onChange={e => setMet('maxQuestions', Number(e.target.value) || 15)}
                      className="input text-xs mt-1 w-full"
                    />
                  </div>
                </div>
              )}
            </div>
          </label>
        </div>
      </div>

      {/* Two-Panel Selector For Questions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Thumbnails Panel */}
        <div className="lg:col-span-4 panel-sidebar max-h-[65vh] overflow-y-auto">
          <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-200 dark:border-white/10 text-xs text-slate-500 dark:text-white/50">
            <span>Danh sách ({questions.length} câu)</span>
            <button
              type="button"
              onClick={addQuestion}
              className="text-brand-600 dark:text-brand-400 hover:text-brand-500 flex items-center gap-1 font-semibold"
            >
              <Plus size={12} /> Thêm câu
            </button>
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
                      Đ/A: {String.fromCharCode(65 + q.correctAnswer)}
                    </p>
                  </div>

                  <div className="flex items-center gap-1" onClick={e => e.stopPropagation()}>
                    <button
                      type="button"
                      onClick={() => duplicateQuestion(idx)}
                      className="p-1 rounded text-slate-400 dark:text-white/30 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-white/10 transition-colors"
                      title="Nhân bản câu này"
                    >
                      <Copy size={12} />
                    </button>
                    {questions.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeQuestion(idx)}
                        className="p-1 rounded text-slate-400 dark:text-white/30 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
                        title="Xóa câu này"
                      >
                        <Trash2 size={12} />
                      </button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Right Detail Editor Panel */}
        <div className="lg:col-span-8">
          <div className="card space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-white/10">
              <h3 className="font-display font-semibold text-slate-900 dark:text-white text-base">
                Câu hỏi số {activeQIndex + 1}
              </h3>
              <button
                type="button"
                onClick={() => duplicateQuestion(activeQIndex)}
                className="btn-secondary text-xs py-1.5 px-3 flex items-center gap-1.5"
              >
                <Copy size={12} /> Nhân bản câu này
              </button>
            </div>

            <div>
              <label className="label">Nội dung câu hỏi</label>
              <textarea
                className="input resize-none text-sm"
                rows={3}
                value={activeQuestion?.question || ''}
                onChange={e => updateCurrentQuestion({ question: e.target.value })}
              />
            </div>

            {/* Options */}
            <div>
              <label className="label">Các phương án trả lời</label>
              <div className="space-y-3">
                {activeQuestion?.options?.map((opt, oi) => {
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

            {/* Extras on demand */}
            <div className="pt-2 border-t border-white/5">
              <button
                type="button"
                onClick={() => setShowAdvancedOptions(o => !o)}
                className="text-xs text-brand-400 hover:text-brand-300 flex items-center gap-1.5"
              >
                <Sliders size={13} />
                <span>{showAdvancedOptions ? 'Thu gọn giải thích' : 'Mở rộng lời giải chi tiết'}</span>
              </button>

              {showAdvancedOptions && (
                <div className="mt-4 p-4 rounded-xl bg-white/[0.02] border border-white/5">
                  <label className="label text-xs">Giải thích chi tiết đáp án</label>
                  <textarea
                    className="input resize-none text-xs"
                    rows={2}
                    value={activeQuestion?.explanation || ''}
                    onChange={e => updateCurrentQuestion({ explanation: e.target.value })}
                    placeholder="Giải thích vì sao phương án này chính xác…"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
