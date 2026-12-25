import { useEffect, useState } from 'react'
import { CheckCircle2, GraduationCap, Loader2, Plus, Trash2, X } from 'lucide-react'
import api from '../api'
import rules from '../../../backend/src/domain/services/classroomRules.json'

const codePattern = new RegExp(rules.codePattern, 'i')
const days = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7', 'Chủ Nhật']
const periods = Array.from({ length: rules.lastPeriod }, (_, i) => i + 1)
const field = 'block mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-normal dark:border-white/10 dark:bg-slate-800 focus:ring-2 focus:ring-brand-500'
const label = 'block text-sm font-semibold'
const warning = 'text-xs text-rose-700 dark:text-rose-300 mt-1'

function useConflictCheck(payload) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState(null)
  const key = payload && JSON.stringify(payload)
  useEffect(() => {
    setResult(null)
    if (!key) return
    const controller = new AbortController()
    const timer = setTimeout(async () => {
      try {
        const res = await api.post('/classrooms/check-conflict', JSON.parse(key), { signal: controller.signal, timeout: 10000 })
        const check = res.data?.data
        if (typeof check?.hasConflict !== 'boolean') throw new Error('Không nhận được kết quả kiểm tra lịch.')
        if (!controller.signal.aborted) setResult({ key, ...check })
      } catch (error) {
        if (!controller.signal.aborted) setResult({ key, error: error.message })
      }
    }, 300)
    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [key, attempt])

  return {
    result: result?.key === key ? result : null,
    retry: () => { setResult(null); setAttempt(a => a + 1) }
  }
}

function formatSlot(slot) {
  return `${days[slot.dayOfWeek - 2]} (Tiết ${slot.startPeriod}-${slot.endPeriod})`
}

function getSlotError(slots, schedule) {
  if (slots.some(s => !s.dayOfWeek)) return 'Chọn ngày học cho từng buổi.'
  if (schedule.length > rules.maxScheduleLength) return 'Lịch quá dài. Vui lòng bớt buổi học.'
  for (const [i, s] of slots.entries()) {
    const j = slots.findIndex(t => t.dayOfWeek === s.dayOfWeek && t.startPeriod <= s.endPeriod && s.startPeriod <= t.endPeriod)
    if (j < i) return `Buổi ${j + 1} và buổi ${i + 1} bị trùng tiết. Hãy đổi ngày hoặc tiết học.`
  }
}

export default function ClassroomForm({ classroom, classrooms, onClose, onSaved }) {
  const [name, setName] = useState(classroom?.name ?? '')
  const [code, setCode] = useState(classroom?.code ?? '')
  const [room, setRoom] = useState(classroom?.room ?? 'F302')
  const [subjectId, setSubjectId] = useState(classroom?.subject_id ?? '')
  const [description, setDescription] = useState(classroom?.description ?? '')
  const [subjects, setSubjects] = useState([])
  const [term, setTerm] = useState(classroom?.semester?.match(/^HK[123]/i)?.[0].toUpperCase() || 'HK1')
  const [year, setYear] = useState(classroom?.academic_year?.split('-')[0] || '2026')
  const [slots, setSlots] = useState(() => classroom?.scheduleSlots?.length
    ? classroom.scheduleSlots
    : [{ dayOfWeek: classroom ? 0 : 2, startPeriod: 1, endPeriod: 3 }])
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState('')

  useEffect(() => {
    api.get('/subjects').then(res => setSubjects(res.data.subjects || res.data.data || []))
      .catch(() => setSubjects(null))
  }, [])

  const cleanCode = code.trim().toUpperCase()
  const nameValid = name.trim().length >= 2 && /\p{L}/u.test(name)
  const roomValid = /[\p{L}\d]/u.test(room)
  const yearValid = /^[1-9]\d{3}$/.test(year) && Number(year) < 9999
  const academicYear = year + '-' + (Number(year) + 1)
  const semester = `${term} (${academicYear})`
  const duplicate = classrooms.some(c => c.id !== classroom?.id && c.code.trim().toUpperCase() === cleanCode)
  const validCode = codePattern.test(code.trim())
  const schedule = slots.map(formatSlot).join(', ')
  const slotError = getSlotError(slots, schedule)
  const meeting = { semester, academicYear, room: room.trim(), schedule }
  const { result, retry } = useConflictCheck(roomValid && yearValid && !slotError
    ? { ...meeting, excludeClassId: classroom?.id }
    : null)
  const canSave = !saving && nameValid && validCode && !duplicate && result?.hasConflict === false

  function updateSlot(index, change) {
    setSlots(slots.map((slot, i) => i === index ? { ...slot, ...change } : slot))
  }

  async function save(event) {
    event.preventDefault()
    if (!canSave) return
    setSaving(true)
    setSaveError('')
    const data = { ...meeting, code: cleanCode, name: name.trim(), subjectId: subjectId || null, description }
    try {
      const res = classroom ? await api.put('/classrooms/' + classroom.id, data) : await api.post('/classrooms', data)
      onSaved(res.data.data)
    } catch (error) {
      setSaveError(error.message)
      setSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-950/60 backdrop-blur-sm">
      <form role="dialog" aria-modal="true" aria-labelledby="class-form-title" onSubmit={save}
        onChange={() => setSaveError('')} onKeyDown={e => { if (e.key === 'Escape' && !saving) onClose() }}
        className="w-full max-w-xl max-h-[94dvh] overflow-y-auto rounded-3xl bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xl p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 id="class-form-title" className="flex items-center gap-2 font-bold text-lg">
            <GraduationCap className="text-brand-600" />{classroom ? 'Sửa lớp học phần' : 'Tạo lớp học phần mới'}
          </h2>
          <button type="button" aria-label="Đóng" onClick={onClose} disabled={saving}><X size={20} /></button>
        </div>
        <fieldset className="space-y-3" disabled={saving}>
          <div>
            <label className={label}>Tên lớp học phần *
              <input className={field} autoFocus required maxLength={150} value={name} placeholder="Công nghệ phần mềm (Nhóm 1)"
                onChange={e => setName(e.target.value)} />
            </label>
            {name && !nameValid && <p className={warning}>Nhập ít nhất 2 ký tự, trong đó có chữ cái.</p>}
          </div>
          <div>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className={label}>Mã lớp học phần *
                <input className={field + ' font-mono uppercase'} value={code} required maxLength={50}
                  aria-describedby="code-help" aria-invalid={!!code && (!validCode || duplicate)}
                  placeholder="22.11" onChange={e => setCode(e.target.value)} />
              </label>
              <label className={label}>Môn học liên kết
                <select className={field} value={subjectId} onChange={e => setSubjectId(e.target.value)}>
                  <option value="">Không liên kết</option>
                  {subjectId && !subjects?.some(s => s.id === subjectId) && <option value={subjectId}>{classroom?.subject_name || 'Môn đang liên kết'}</option>}
                  {subjects?.map(s => <option key={s.id} value={s.id}>{s.code} – {s.name}</option>)}
                </select>
              </label>
            </div>
            <p id="code-help" className={code && (!validCode || duplicate) ? warning : 'text-xs text-slate-500 dark:text-slate-400 mt-1'}>
              {duplicate ? 'Mã lớp đã tồn tại.' : (code && !validCode ? 'Mã chưa đúng. ' : '') + 'Ví dụ ' + rules.codeExamples + '.'}
            </p>
            {subjects === null && <p className={warning}>Không tải được danh sách môn học.</p>}
          </div>
          <div className="grid gap-3 grid-cols-2 sm:grid-cols-3">
            <label className={label}>Học kỳ *
              <select className={field} value={term} onChange={e => setTerm(e.target.value)}>
                <option>HK1</option><option>HK2</option><option>HK3</option>
              </select>
            </label>
            <label className={label}>Năm bắt đầu *
              <input className={field} inputMode="numeric" maxLength={4} required value={year} onChange={e => setYear(e.target.value)} />
            </label>
            <label className={label + ' col-span-2 sm:col-span-1'}>Phòng học *
              <input className={field} maxLength={50} required value={room} onChange={e => setRoom(e.target.value)} placeholder="F302 hoặc Online" />
            </label>
          </div>
          {!yearValid && <p className={warning}>Nhập năm bắt đầu có 4 chữ số.</p>}
          {!roomValid && <p className={warning}>Vui lòng nhập phòng học.</p>}
          <div className="border-t border-slate-200 dark:border-white/10 pt-3 space-y-2">
            <div className="flex items-center justify-between">
              <h3 className={label}>Lịch học {yearValid && <span className="font-normal">· {academicYear}</span>}</h3>
              <button type="button" className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 dark:text-brand-400"
                onClick={() => setSlots([...slots, { dayOfWeek: 0, startPeriod: 1, endPeriod: 3 }])}>
                <Plus size={15} /> Thêm buổi
              </button>
            </div>
            {classroom && !classroom.scheduleSlots?.length && (
              <p className={warning}>Lịch cũ “{classroom.schedule || 'trống'}” không hợp lệ. Hãy chọn lại ngày và tiết.</p>
            )}
            {slots.map((s, i) => (
              <div key={i} className="grid grid-cols-[1.5fr_1fr_1fr_auto] gap-2 items-end text-xs">
                <label>Ngày học
                  <select className={field + ' px-1'} required value={s.dayOfWeek || ''} onChange={e => updateSlot(i, { dayOfWeek: Number(e.target.value) })}>
                    <option value="" disabled>Chọn ngày</option>
                    {days.map((d, n) => <option key={d} value={n + 2}>{d}</option>)}
                  </select>
                </label>
                <label>Từ tiết
                  <select className={field} value={s.startPeriod} onChange={e => updateSlot(i, { startPeriod: Number(e.target.value), endPeriod: Math.max(s.endPeriod, Number(e.target.value)) })}>
                    {periods.map(p => <option key={p}>{p}</option>)}
                  </select>
                </label>
                <label>Đến tiết
                  <select className={field} value={s.endPeriod} onChange={e => updateSlot(i, { endPeriod: Number(e.target.value) })}>
                    {periods.filter(p => p >= s.startPeriod).map(p => <option key={p}>{p}</option>)}
                  </select>
                </label>
                {slots.length > 1 && <button type="button" className="p-2 text-rose-600" aria-label={`Xóa buổi ${i + 1}`}
                  onClick={() => setSlots(slots.filter((_, j) => i !== j))}><Trash2 size={16} /></button>}
              </div>
            ))}
            <div aria-live="polite" className="text-xs">
              {slotError ? <p className={warning}>{slotError}</p> : !roomValid || !yearValid ? null : !result ? (
                <p className="flex items-center gap-1"><Loader2 size={14} className="animate-spin" /> Đang kiểm tra lịch…</p>
              ) : result.error ? (
                <p className={warning}>Chưa kiểm tra được lịch. {result.error} <button type="button" className="underline" onClick={retry}>Thử lại</button></p>
              ) : result.hasConflict ? (
                <div className={warning}>{result.errors.map((message, i) => <p key={i}>{message}</p>)}</div>
              ) : (
                <p className="flex items-center gap-1 text-emerald-700 dark:text-emerald-400"><CheckCircle2 size={15} /> Không trùng lịch giảng viên và phòng học.</p>
              )}
            </div>
          </div>
          <label className={label}>Ghi chú
            <textarea className={field} rows={2} value={description} onChange={e => setDescription(e.target.value)} />
          </label>
        </fieldset>
        {saveError && <p className={warning} role="alert">{saveError}</p>}
        <div className="flex justify-end items-center gap-3">
          <button type="button" className="text-sm px-3 py-2" onClick={onClose} disabled={saving}>Hủy</button>
          <button type="submit" disabled={!canSave} className="inline-flex items-center gap-2 rounded-xl bg-brand-600 text-white text-sm font-semibold py-2.5 px-4 disabled:opacity-50 disabled:cursor-not-allowed">
            {saving && <Loader2 size={16} className="animate-spin" />}{classroom ? 'Lưu thay đổi' : 'Lưu lớp học phần'}
          </button>
        </div>
      </form>
    </div>
  )
}
