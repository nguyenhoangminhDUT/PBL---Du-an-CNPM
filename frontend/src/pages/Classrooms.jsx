import { useState, useEffect, useCallback } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import api from '../api'
import ClassroomForm from '../components/ClassroomForm'
import { parseRoster, downloadRoster, downloadGradebook } from '../utils/classroomFiles'
import Breadcrumbs from '../components/Breadcrumbs'
import {
  Users,
  BookOpen,
  Plus,
  Search,
  Calendar,
  MapPin,
  Clock,
  GraduationCap,
  Trash2,
  Edit,
  Download,
  FileSpreadsheet,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  ArrowLeft,
  ChevronRight,
  UserPlus,
  ClipboardList,
  Sparkles,
  BarChart2
} from 'lucide-react'

export default function Classrooms() {
  const { user } = useAuth()
  const [searchParams, setSearchParams] = useSearchParams()
  const canManage = user?.role === 'teacher' || user?.role === 'admin'

  const [classrooms, setClassrooms] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchQuery, setSearchQuery] = useState('')

  const [detail, setDetail] = useState(null)
  const [detailError, setDetailError] = useState('')
  const [grades, setGrades] = useState(null)
  const [gradeError, setGradeError] = useState('')
  const [studentQuery, setStudentQuery] = useState('')
  const [editing, setEditing] = useState(null)

  // Modals state
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showAddStudentModal, setShowAddStudentModal] = useState(false)
  const [showAssignQuizModal, setShowAssignQuizModal] = useState(false)

  // Tab & range state for Student Provisioning
  const [studentModalTab, setStudentModalTab] = useState('sequential') // 'sequential' | 'excel'
  const [rangeForm, setRangeForm] = useState({
    startStudentId: '102210101',
    count: 40,
    extraText: '',
    studentClass: '22T_DT1'
  })
  const [excludedIds, setExcludedIds] = useState([])

  const [availableQuizzes, setAvailableQuizzes] = useState([])
  const [batchText, setBatchText] = useState('')
  const { items: batchPreview, errors: batchErrors } = parseRoster(batchText)
  const [batchLoading, setBatchLoading] = useState(false)

  const [selectedQuizId, setSelectedQuizId] = useState('')
  const [quizDueDate, setQuizDueDate] = useState('')

  const [actionLoading, setActionLoading] = useState(false)

  const fetchClassrooms = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const res = await api.get('/classrooms')
      setClassrooms(res.data.data)
    } catch (err) {
      setError(err.message || 'Không thể tải danh sách lớp học phần')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchClassrooms() }, [fetchClassrooms])

  const requestedTab = searchParams.get('tab')
  const hasTab = ['gradebook', 'quizzes', 'students'].includes(requestedTab)
  const activeTab = hasTab ? requestedTab : 'students'
  const selectedClassId = searchParams.get('classId') || (hasTab ? classrooms[0]?.id : null)
  const setActiveTab = tab => setSearchParams({ classId: selectedClassId, tab }, { replace: true })
  const [revision, setRevision] = useState(0)
  const refreshClass = () => {
    setRevision(n => n + 1)
    fetchClassrooms()
  }
  const classDetail = detail?.classroom?.id === selectedClassId ? detail : null
  const gradebookData = grades?.classroom?.id === selectedClassId ? grades : null

  useEffect(() => {
    if (canManage && searchParams.get('action') === 'create') {
      setShowCreateModal(true)
      setSearchParams({}, { replace: true })
    }
  }, [canManage, searchParams, setSearchParams])

  useEffect(() => {
    setStudentQuery('')
    setDetail(null)
    setGrades(null)
    setDetailError('')
    setShowAddStudentModal(false)
    setShowAssignQuizModal(false)
    setEditing(null)
    setBatchText('')
    setRangeForm(prev => ({ ...prev, extraText: '' }))
    setExcludedIds([])
    setSelectedQuizId('')
    setQuizDueDate('')
  }, [selectedClassId])

  useEffect(() => {
    if (!selectedClassId) return
    const controller = new AbortController()
    const { signal } = controller
    setDetailError('')
    api.get(`/classrooms/${selectedClassId}`, { signal })
      .then(res => { if (!signal.aborted) setDetail(res.data.data) })
      .catch(err => { if (!signal.aborted) setDetailError(err.message) })
    return () => controller.abort()
  }, [selectedClassId, revision])

  useEffect(() => {
    setGrades(null)
    setGradeError('')
    if (!selectedClassId || activeTab !== 'gradebook') return
    const controller = new AbortController()
    const { signal } = controller
    api.get(`/classrooms/${selectedClassId}/gradebook`, { signal })
      .then(res => { if (!signal.aborted) setGrades(res.data.data) })
      .catch(err => { if (!signal.aborted) setGradeError(err.message) })
    return () => controller.abort()
  }, [selectedClassId, activeTab, revision])

  useEffect(() => {
    if (!showAssignQuizModal || !canManage) return
    api.get('/quizzes').then(res => setAvailableQuizzes(res.data.quizzes || res.data.data || []))
      .catch(err => { setAvailableQuizzes([]); alert(err.message) })
  }, [showAssignQuizModal, canManage])


  // Xử lý xóa lớp học phần
  const handleDeleteClassroom = async (id, name, e) => {
    e.stopPropagation()
    if (!window.confirm(`Bạn có chắc chắn muốn xóa lớp học phần "${name}"? Toàn bộ danh sách sinh viên trong lớp sẽ bị gỡ.`)) return
    try {
      await api.delete(`/classrooms/${id}`)
      await fetchClassrooms()
    } catch (err) {
      alert('Lỗi xóa lớp: ' + err.message)
    }
  }

  // Helper tính toán Live Preview cho Dải MSSV & SV học lại
  const computeRangePreview = () => {
    try {
      const cleanStart = (rangeForm.startStudentId || '').trim()
      if (!/^\d{8,12}$/.test(cleanStart)) return []
      const count = Number(rangeForm.count)
      if (!Number.isInteger(count) || count < 1 || count > 200) return []

      const excludedSet = new Set(excludedIds)
      const list = []
      const seen = new Set()

      const startBig = BigInt(cleanStart)
      if (String(startBig + BigInt(count - 1)).length > 12) return []
      const len = cleanStart.length

      for (let i = 0; i < count; i++) {
        const id = String(startBig + BigInt(i)).padStart(len, '0')
        if (!excludedSet.has(id) && !seen.has(id)) {
          seen.add(id)
          list.push({ studentId: id, source: 'sequential' })
        }
      }

      if (rangeForm.extraText) {
        const extraParts = rangeForm.extraText.split(/[,;\n\s]+/).map(s => s.trim()).filter(Boolean)
        for (const extra of extraParts) {
          if (/^\d{8,12}$/.test(extra) && !excludedSet.has(extra) && !seen.has(extra)) {
            seen.add(extra)
            list.push({ studentId: extra, source: 'extra' })
          }
        }
      }

      return list
    } catch {
      return []
    }
  }

  const invalidExtra = rangeForm.extraText.split(/[,;\s]+/).some(id => id && !/^\d{8,12}$/.test(id))
  const rangePreviewList = invalidExtra ? [] : computeRangePreview()

  const handleRemovePreviewId = (idToRemove) => {
    setExcludedIds(prev => [...prev, idToRemove])
  }

  const handleRestoreExcluded = () => {
    setExcludedIds([])
  }

  const handleProvisionSequential = async (e) => {
    e.preventDefault()
    if (rangePreviewList.length === 0) {
      alert('Vui lòng kiểm tra lại MSSV bắt đầu và số lượng sinh viên hợp lệ')
      return
    }
    setActionLoading(true)
    try {
      const payload = {
        items: rangePreviewList.map(item => ({
          studentId: item.studentId,
          studentClass: rangeForm.studentClass || '22T_DT1'
        }))
      }
      const res = await api.post(`/classrooms/${selectedClassId}/students/provision`, payload)
      alert([res.data.message, ...(res.data.errors || [])].join('\n'))
      setShowAddStudentModal(false)
      setExcludedIds([])
      refreshClass()
    } catch (err) {
      alert('Lỗi cấp phát: ' + (err.response?.data?.message || err.message))
    } finally {
      setActionLoading(false)
    }
  }

  const handleProvisionBatch = async () => {
    if (batchErrors.length > 0 || batchPreview.length === 0) {
      alert('Chưa có danh sách sinh viên hợp lệ để nhập')
      return
    }
    setBatchLoading(true)
    try {
      const payload = {
        items: batchPreview.map(item => ({
          studentId: item.studentCode,
          fullName: item.name,
          email: item.email,
          studentClass: item.studentClass
        }))
      }
      const res = await api.post(`/classrooms/${selectedClassId}/students/provision`, payload)
      alert([res.data.message, ...(res.data.errors || [])].join('\n'))
      setShowAddStudentModal(false)
      setBatchText('')
      refreshClass()
    } catch (err) {
      alert('Lỗi nhập danh sách: ' + (err.response?.data?.message || err.message))
    } finally {
      setBatchLoading(false)
    }
  }

  // Xóa sinh viên khỏi lớp
  const handleRemoveStudent = async (studentId, studentName) => {
    if (!window.confirm(`Bạn có chắc muốn xóa sinh viên "${studentName}" khỏi lớp học phần này?`)) return
    try {
      await api.delete(`/classrooms/${selectedClassId}/students/${studentId}`)
      refreshClass()
    } catch (err) {
      alert('Lỗi xóa sinh viên: ' + err.message)
    }
  }

  // Gán đề thi vào lớp
  const handleAssignQuiz = async (e) => {
    e.preventDefault()
    if (!selectedQuizId) {
      alert('Vui lòng chọn đề thi để gán')
      return
    }
    setActionLoading(true)
    try {
      await api.post(`/classrooms/${selectedClassId}/quizzes`, {
        quizId: selectedQuizId,
        dueDate: quizDueDate ? new Date(quizDueDate).toISOString() : null
      })
      setShowAssignQuizModal(false)
      setSelectedQuizId('')
      setQuizDueDate('')
      refreshClass()
    } catch (err) {
      alert('Lỗi gán đề thi: ' + err.message)
    } finally {
      setActionLoading(false)
    }
  }

  // Gỡ đề thi khỏi lớp
  const handleRemoveQuiz = async (quizId, quizTitle) => {
    if (!window.confirm(`Hủy gán đề thi "${quizTitle}" khỏi lớp học phần?`)) return
    try {
      await api.delete(`/classrooms/${selectedClassId}/quizzes/${quizId}`)
      refreshClass()
    } catch (err) {
      alert('Lỗi hủy gán đề thi: ' + err.message)
    }
  }

  // Filter classrooms by search
  const filteredClassrooms = classrooms.filter(c => {
    const q = searchQuery.trim().toLowerCase()
    return (
      (c.name || '').toLowerCase().includes(q) ||
      (c.code || '').toLowerCase().includes(q) ||
      (c.subject_name || '').toLowerCase().includes(q) ||
      (c.teacher_name || '').toLowerCase().includes(q)
    )
  })

  // Filter students in selected class
  const filteredStudents = classDetail?.students?.filter(st => {
    const q = studentQuery.trim().toLowerCase()
    return (
      (st.name || '').toLowerCase().includes(q) ||
      (st.student_code || '').toLowerCase().includes(q) ||
      (st.email || '').toLowerCase().includes(q) ||
      (st.student_class || '').toLowerCase().includes(q)
    )
  }) || []

  return (
    <div className="min-h-screen pb-16 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {/* Breadcrumbs - Mẫu Định hướng phân cấp (Tidwell tr. 121) */}
        <Breadcrumbs
          items={selectedClassId && classDetail ? [
            { label: 'Trang chủ', to: '/dashboard' },
            { label: 'Lớp học phần', to: '/classrooms' },
            { label: `${classDetail.classroom.name} (${classDetail.classroom.code})`, current: true }
          ] : [
            { label: 'Trang chủ', to: '/dashboard' },
            { label: 'Lớp học phần & DSSV', current: true }
          ]}
        />

        {/* Header Breadcrumb & Title */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-200 dark:border-white/10">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-brand-600 dark:text-brand-400 uppercase tracking-wider mb-1">
              <GraduationCap size={16} />
              <span>Hệ thống Đào tạo Đại học Bách Khoa — ĐHĐN (DUT)</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {selectedClassId && classDetail ? (
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setSearchParams({})}
                    className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-white/10 transition-colors text-slate-600 dark:text-white"
                    title="Quay lại danh sách lớp học phần"
                  >
                    <ArrowLeft size={22} />
                  </button>
                  <span>{classDetail.classroom.name}</span>
                  <span className="text-sm font-bold px-2.5 py-0.5 rounded-full bg-brand-100 dark:bg-brand-500/20 text-brand-700 dark:text-brand-300 border border-brand-300 dark:border-brand-500/30">
                    {classDetail.classroom.code}
                  </span>
                </div>
              ) : (
                'Quản lý Lớp học phần & Danh sách Sinh viên'
              )}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-white/60 mt-1">
              {selectedClassId && classDetail
                ? `Học kỳ: ${classDetail.classroom.semester || 'HK1'} | Phòng: ${classDetail.classroom.room || 'Chưa xếp'} | Lịch: ${classDetail.classroom.schedule || 'Chưa xếp lịch'}`
                : 'Theo dõi tiến độ học tập, sĩ số lớp, gán đề thi trắc nghiệm & adaptive CAT và xuất bảng điểm chuẩn trường.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {classDetail && canManage && (
              <button className="inline-flex items-center gap-2 px-3 py-2 border rounded-xl text-sm" onClick={() => setEditing(classDetail.classroom)}>
                <Edit size={16} /> Sửa lớp
              </button>
            )}
            {!selectedClassId && canManage && (
              <button
                onClick={() => setShowCreateModal(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-semibold text-sm shadow-sm transition-all"
              >
                <Plus size={16} />
                <span>Tạo Lớp Học Phần Mới</span>
              </button>
            )}

            {classDetail && canManage && activeTab === 'students' && (
              <>
                <button
                  onClick={() => { setShowAddStudentModal(true); setStudentModalTab('sequential'); }}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-medium text-xs sm:text-sm shadow-sm transition-all"
                >
                  <UserPlus size={16} />
                  <span>+ Cấp Phát Sinh Viên (Dải MSSV)</span>
                </button>
                <button
                  onClick={() => { setShowAddStudentModal(true); setStudentModalTab('excel'); }}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs sm:text-sm shadow-sm transition-all"
                >
                  <FileSpreadsheet size={16} />
                  <span>📥 Nhập Danh Sách (Excel / CSV)</span>
                </button>
                <button
                  onClick={() => downloadRoster(classDetail)}
                  disabled={!classDetail.students.length}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-300 dark:border-white/20 hover:bg-slate-100 dark:hover:bg-white/10 text-slate-700 dark:text-white font-medium text-xs sm:text-sm transition-all"
                  title="Xuất file danh sách sinh viên (.CSV)"
                >
                  <Download size={16} />
                  <span className="hidden sm:inline">Xuất CSV</span>
                </button>
              </>
            )}

            {classDetail && canManage && activeTab === 'quizzes' && (
              <button
                onClick={() => setShowAssignQuizModal(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-semibold text-sm shadow-sm transition-all"
              >
                <ClipboardList size={16} />
                <span>+ Gán Đề Thi Vào Lớp</span>
              </button>
            )}
          </div>
        </div>

        {(error || detailError) && (
          <p role="alert" className="my-4 text-rose-600">
            {detailError || error} <button className="underline" onClick={refreshClass}>Thử lại</button>
            {selectedClassId && <button className="ml-3 underline" onClick={() => setSearchParams({})}>Về danh sách</button>}
          </p>
        )}
        {selectedClassId && !classDetail && !detailError && <p>Đang tải chi tiết lớp…</p>}
        {classDetail && !classDetail.classroom.scheduleSlots?.length && (
          <p className="mb-4 text-sm text-amber-700 dark:text-amber-300">Lịch đã lưu không hợp lệ. {canManage && 'Chọn “Sửa lớp” để cập nhật.'}</p>
        )}

        {/* VIEW 1: DANH SÁCH LỚP HỌC PHẦN */}
        {!selectedClassId && (
          <div className="space-y-6">
            {/* Search and Filters */}
            <div className="flex flex-col sm:flex-row gap-3 items-center justify-between bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-white/10 shadow-sm">
              <div className="relative w-full sm:w-96">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Tìm theo mã lớp (ví dụ: 22.11) hoặc tên học phần..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
              <div className="text-xs text-slate-500 dark:text-white/50">
                Hiển thị <strong>{filteredClassrooms.length}</strong> lớp học phần
              </div>
            </div>

            {loading ? (
              <div className="py-20 text-center">
                <Loader2 size={36} className="animate-spin text-brand-500 mx-auto mb-3" />
                <p className="text-sm text-slate-500">Đang tải danh sách lớp học phần...</p>
              </div>
            ) : error ? null : classrooms.length && !filteredClassrooms.length ? (
              <p>Không tìm thấy lớp phù hợp. <button onClick={() => setSearchQuery('')} className="underline">Xóa bộ lọc</button></p>
            ) : filteredClassrooms.length === 0 ? (
              <div className="bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-white/15 rounded-3xl p-12 text-center space-y-4">
                <GraduationCap size={48} className="mx-auto text-slate-400" />
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Chưa có lớp học phần nào
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
                  {canManage
                    ? 'Bạn có thể tạo lớp học phần mới ngay để quản lý danh sách sinh viên, gán đề thi và lập sổ điểm quá trình.'
                    : 'Hiện tại bạn chưa được thêm vào lớp học phần nào. Vui lòng liên hệ giảng viên phụ trách.'}
                </p>
                {canManage && (
                  <button
                    onClick={() => setShowCreateModal(true)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-semibold text-sm transition-all"
                  >
                    <Plus size={16} /> Tạo Lớp Học Phần Đầu Tiên
                  </button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredClassrooms.map((cls) => (
                  <div
                    key={cls.id}
                    onClick={() => setSearchParams({ classId: cls.id })}
                    className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 hover:border-brand-500/50 dark:hover:border-brand-500/50 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-brand-50 dark:bg-brand-500/10 text-brand-600 dark:text-brand-400 border border-brand-200 dark:border-brand-500/20">
                          {cls.code}
                        </span>
                        {canManage && (
                          <div className="flex gap-2">
                            <button className="p-1 text-slate-400 hover:text-brand-600" title="Sửa lớp học phần"
                              onClick={e => { e.stopPropagation(); setEditing(cls) }}>
                              <Edit size={16} />
                            </button>
                            <button
                              onClick={(e) => handleDeleteClassroom(cls.id, cls.name, e)}
                              className="p-1 rounded-md text-slate-400 hover:text-rose-500 transition-colors"
                              title="Xóa lớp học phần"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        )}
                      </div>

                      <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors line-clamp-1">
                        {cls.name}
                      </h3>

                      {cls.subject_name && (
                        <p className="text-xs text-brand-600 dark:text-brand-300 font-medium mt-0.5">
                          {cls.subject_name}
                        </p>
                      )}

                      <div className="mt-4 space-y-1.5 text-xs text-slate-600 dark:text-white/60">
                        <div className="flex items-center gap-2">
                          <Calendar size={13} className="text-slate-400" />
                          <span>{cls.semester || 'Học kỳ 1 (2026-2027)'}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock size={13} className="text-slate-400" />
                          <span>{cls.schedule || 'Chưa xếp lịch'}</span>
                          {!cls.scheduleSlots?.length && <span className="flex gap-1 items-center text-amber-700 dark:text-amber-300"><AlertTriangle size={14} /> Lịch không hợp lệ</span>}
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin size={13} className="text-slate-400" />
                          <span>Phòng: {cls.room || 'Chưa xếp'}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-3">
                        <span className="font-semibold text-slate-800 dark:text-white flex items-center gap-1.5">
                          <Users size={14} className="text-brand-500" />
                          {cls.student_count || 0} sinh viên
                        </span>
                        <span className="text-slate-500 dark:text-white/50 flex items-center gap-1.5">
                          <BookOpen size={14} className="text-amber-500" />
                          {cls.quiz_count || 0} đề thi
                        </span>
                      </div>
                      <span className="text-brand-600 dark:text-brand-400 font-semibold group-hover:translate-x-1 transition-transform inline-flex items-center gap-0.5">
                        Chi tiết <ChevronRight size={14} />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* VIEW 2: CHI TIẾT LỚP HỌC PHẦN */}
        {selectedClassId && classDetail && (
          <div className="space-y-6">
            {/* Navigation Tabs */}
            <div className="flex overflow-x-auto border-b border-slate-200 dark:border-white/10 gap-2">
              <button
                onClick={() => setActiveTab('students')}
                className={`flex items-center gap-2 px-5 py-3 text-sm font-semibold border-b-2 transition-all ${
                  activeTab === 'students'
                    ? 'border-brand-600 text-brand-600 dark:text-brand-400'
                    : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Users size={16} />
                <span>Danh sách Sinh viên ({classDetail.students?.length || 0})</span>
              </button>

              <button
                onClick={() => setActiveTab('quizzes')}
                className={`flex items-center gap-2 px-5 py-3 text-sm font-semibold border-b-2 transition-all ${
                  activeTab === 'quizzes'
                    ? 'border-brand-600 text-brand-600 dark:text-brand-400'
                    : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <ClipboardList size={16} />
                <span>Đề thi của Lớp ({classDetail.quizzes?.length || 0})</span>
              </button>

              <button
                onClick={() => setActiveTab('gradebook')}
                className={`flex items-center gap-2 px-5 py-3 text-sm font-semibold border-b-2 transition-all ${
                  activeTab === 'gradebook'
                    ? 'border-brand-600 text-brand-600 dark:text-brand-400'
                    : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <BarChart2 size={16} />
                <span>Bảng điểm Quá trình (Gradebook)</span>
              </button>
            </div>

            {/* TAB 1: DANH SÁCH SINH VIÊN */}
            {activeTab === 'students' && (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-3 items-center justify-between bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-white/10 shadow-sm">
                  <div className="relative w-full sm:w-80">
                    <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Tìm kiếm MSSV, họ tên, email..."
                      value={studentQuery}
                      onChange={(e) => setStudentQuery(e.target.value)}
                      className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-slate-800 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                  </div>
                  <div className="text-xs text-slate-500">
                    Sĩ số hiện tại: <strong>{classDetail.students?.length || 0}</strong> sinh viên
                  </div>
                </div>

                {filteredStudents.length === 0 ? (
                  <div className="bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-white/10 rounded-2xl p-12 text-center space-y-3">
                    <Users size={40} className="mx-auto text-slate-400" />
                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                      {studentQuery.trim() ? 'Không tìm thấy sinh viên phù hợp' : 'Chưa có sinh viên nào trong lớp học phần này'}
                    </p>
                    <p className="text-xs text-slate-500 max-w-sm mx-auto">
                      {studentQuery.trim() ? <button className="underline" onClick={() => setStudentQuery('')}>Xóa bộ lọc</button> :
                        canManage && 'Chọn “Cấp Phát Sinh Viên (Dải MSSV)” hoặc “Nhập Danh Sách (Excel / CSV)” để thêm sinh viên.'}
                    </p>
                  </div>
                ) : (
                  <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-white/10 shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs sm:text-sm">
                        <thead>
                          <tr className="border-b border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-white/70 text-xs uppercase tracking-wider font-semibold">
                            <th className="py-3 px-4 w-12 text-center">STT</th>
                            <th className="py-3 px-4">Mã SV (MSSV)</th>
                            <th className="py-3 px-4">Họ và tên</th>
                            <th className="py-3 px-4">Email trường cấp</th>
                            <th className="py-3 px-4">Lớp sinh hoạt</th>
                            <th className="py-3 px-4 text-center">Bài đã nộp</th>
                            <th className="py-3 px-4 text-center">ĐTB (%)</th>
                            <th className="py-3 px-4 text-center">Trạng thái</th>
                            {canManage && <th className="py-3 px-4 text-center w-16">Thao tác</th>}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-white/5 font-medium">
                          {filteredStudents.map((st, idx) => (
                            <tr key={st.student_id} className="hover:bg-slate-50/80 dark:hover:bg-white/[0.02] transition-colors">
                              <td className="py-3 px-4 text-center text-slate-400 font-mono text-xs">{idx + 1}</td>
                              <td className="py-3 px-4 font-mono font-bold text-brand-600 dark:text-brand-400">
                                {st.student_code || '—'}
                              </td>
                              <td className="py-3 px-4">
                                <div className="flex items-center gap-2.5">
                                  <img
                                    src={st.avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(st.email)}`}
                                    alt=""
                                    className="w-7 h-7 rounded-full bg-slate-100 dark:bg-white/10 shrink-0"
                                  />
                                  <span className="font-semibold text-slate-900 dark:text-white">{st.name}</span>
                                </div>
                              </td>
                              <td className="py-3 px-4 text-slate-600 dark:text-white/60 font-mono text-xs">{st.email || '—'}</td>
                              <td className="py-3 px-4 text-slate-700 dark:text-white/80 font-medium">{st.student_class || '22T_DT1'}</td>
                              <td className="py-3 px-4 text-center font-bold text-slate-700 dark:text-white">
                                {st.quizzes_taken ?? '—'}
                              </td>
                              <td className="py-3 px-4 text-center">
                                {st.average_score != null ? (
                                  <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-bold ${
                                    st.average_score >= 80
                                      ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400'
                                      : st.average_score >= 50
                                      ? 'bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-400'
                                      : 'bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-400'
                                  }`}>
                                    {st.average_score}%
                                  </span>
                                ) : (
                                  <span className="text-slate-400 text-xs">Chưa thi</span>
                                )}
                              </td>
                              <td className="py-3 px-4 text-center">
                                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-200 dark:border-emerald-500/20">
                                  <CheckCircle2 size={12} /> Đang học
                                </span>
                              </td>
                              {canManage && (
                                <td className="py-3 px-4 text-center">
                                  <button
                                    onClick={() => handleRemoveStudent(st.student_id, st.name)}
                                    className="p-1 rounded text-slate-400 hover:text-rose-500 transition-colors"
                                    title="Xóa sinh viên khỏi lớp"
                                  >
                                    <Trash2 size={15} />
                                  </button>
                                </td>
                              )}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: ĐỀ THI CỦA LỚP */}
            {activeTab === 'quizzes' && (
              <div className="space-y-4">
                {classDetail.quizzes?.length === 0 ? (
                  <div className="bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-white/10 rounded-2xl p-12 text-center space-y-3">
                    <ClipboardList size={40} className="mx-auto text-slate-400" />
                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                      Chưa có đề thi nào được gán cho lớp học phần này
                    </p>
                    <p className="text-xs text-slate-500 max-w-sm mx-auto">
                      Gán các bài kiểm tra trắc nghiệm hoặc bài thi thích ứng (CAT) để sinh viên trong lớp có thể làm bài.
                    </p>
                    {canManage && (
                      <button
                        onClick={() => setShowAssignQuizModal(true)}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-semibold text-xs sm:text-sm"
                      >
                        <Plus size={16} /> Gán Đề Thi Ngay
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {classDetail.quizzes.map((qz) => (
                      <div
                        key={qz.quiz_id}
                        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-2xl p-5 shadow-sm space-y-3 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider ${
                                qz.difficulty === 'hard'
                                  ? 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-400'
                                  : qz.difficulty === 'easy'
                                  ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400'
                                  : 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400'
                              }`}>
                                {qz.difficulty || 'medium'}
                              </span>
                              {qz.is_adaptive && (
                                <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-md bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300 border border-purple-300 dark:border-purple-500/30">
                                  <Sparkles size={11} /> Thích ứng CAT (Elo)
                                </span>
                              )}
                            </div>
                            {canManage && (
                              <button
                                onClick={() => handleRemoveQuiz(qz.quiz_id, qz.title)}
                                className="text-slate-400 hover:text-rose-500 transition-colors p-1"
                                title="Hủy gán đề thi này khỏi lớp"
                              >
                                <Trash2 size={16} />
                              </button>
                            )}
                          </div>

                          {qz.due_date && <p className="text-xs mt-2">Hạn nộp {new Date(qz.due_date).toLocaleString('vi-VN')}</p>}
                          <h4 className="text-base font-bold text-slate-900 dark:text-white mt-2">
                            {qz.title}
                          </h4>

                          <div className="mt-3 flex items-center gap-4 text-xs text-slate-500 dark:text-white/60">
                            <span className="flex items-center gap-1">
                              <Clock size={13} /> {qz.time_limit_minutes > 0 ? `${qz.time_limit_minutes} phút` : 'Tự do'}
                            </span>
                            <span className="flex items-center gap-1">
                              <CheckCircle2 size={13} className="text-emerald-500" />
                              {qz.submission_count || 0}/{classDetail.students?.length || 0} bài nộp
                            </span>
                          </div>
                        </div>

                        <div className="pt-3 border-t border-slate-100 dark:border-white/5 flex items-center justify-between">
                          <span className="text-xs text-slate-500">
                            Điểm TB: <strong className="text-slate-800 dark:text-white">{qz.average_score != null ? `${qz.average_score}%` : 'Chưa có'}</strong>
                          </span>
                          <Link
                            to={`/quiz/play/${qz.quiz_id}`}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-50 hover:bg-brand-100 dark:bg-brand-500/10 dark:hover:bg-brand-500/20 text-brand-700 dark:text-brand-300 font-semibold text-xs transition-colors"
                          >
                            <span>Làm bài</span> <ChevronRight size={13} />
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: BẢNG ĐIỂM QUÁ TRÌNH (GRADEBOOK) */}
            {activeTab === 'gradebook' && (
              <div className="space-y-4">
                {gradeError ? <p role="alert">{gradeError} <button className="underline" onClick={refreshClass}>Thử lại</button></p> : !gradebookData ? (
                  <div className="py-12 text-center">
                    <Loader2 size={32} className="animate-spin text-brand-500 mx-auto mb-2" />
                    <p className="text-xs text-slate-500">Đang tổng hợp bảng điểm quá trình...</p>
                  </div>
                ) : (
                  <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-white/10 shadow-sm overflow-hidden">
                    <div className="p-4 border-b border-slate-200 dark:border-white/10 flex items-center justify-between">
                      <div>
                        <h3 className="text-base font-bold text-slate-900 dark:text-white">
                          Bảng Điểm Tổng Hợp Quá Trình — {classDetail.classroom.name}
                        </h3>
                        <p className="text-xs text-slate-500">
                          Ghi nhận điểm số của tất cả đề thi đã gán cho lớp học phần.
                        </p>
                      </div>
                      <button
                        onClick={() => downloadGradebook(gradebookData).catch(err => alert(err.message))}
                        disabled={!gradebookData.gradeMatrix.length}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs transition-all shadow-sm"
                      >
                        <Download size={14} /> Xuất Sổ Điểm Excel
                      </button>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-white/70 font-semibold">
                            <th className="py-3 px-3 w-10 text-center">STT</th>
                            <th className="py-3 px-3">MSSV</th>
                            <th className="py-3 px-3">Họ và tên</th>
                            <th className="py-3 px-3">Lớp</th>
                            {gradebookData.quizzes?.map((qz) => (
                              <th key={qz.id} className="py-3 px-3 text-center min-w-[100px]">
                                <div className="truncate max-w-[120px] font-bold" title={qz.title}>
                                  {qz.title}
                                </div>
                                <span className="text-[10px] text-slate-400 font-normal">
                                  {qz.is_adaptive ? 'CAT' : 'Chuẩn'}
                                </span>
                              </th>
                            ))}
                            <th className="py-3 px-3 text-center bg-brand-50/50 dark:bg-brand-500/10 font-bold text-brand-700 dark:text-brand-300">
                              ĐTB Quá Trình
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-white/5 font-medium">
                          {gradebookData.gradeMatrix?.map((row, idx) => (
                            <tr key={row.student_id} className="hover:bg-slate-50/60 dark:hover:bg-white/[0.02]">
                              <td className="py-2.5 px-3 text-center text-slate-400 font-mono">{idx + 1}</td>
                              <td className="py-2.5 px-3 font-mono font-bold text-brand-600 dark:text-brand-400">
                                {row.student_code}
                              </td>
                              <td className="py-2.5 px-3 font-semibold text-slate-900 dark:text-white">
                                {row.name}
                              </td>
                              <td className="py-2.5 px-3 text-slate-600 dark:text-white/70">
                                {row.student_class}
                              </td>
                              {gradebookData.quizzes?.map((qz) => {
                                const scoreInfo = row.scores[qz.id]
                                const scale10 = scoreInfo ? ((Number(scoreInfo.percentage) || 0) / 10).toFixed(2) : null
                                return (
                                  <td key={qz.id} className="py-2.5 px-3 text-center">
                                    {scoreInfo ? (
                                      <span className={`inline-block px-2 py-0.5 rounded font-bold ${
                                        scoreInfo.isDisqualified
                                          ? 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300 border border-rose-300/60'
                                          : scoreInfo.percentage >= 80
                                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400'
                                          : scoreInfo.percentage >= 50
                                          ? 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400'
                                          : 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-400'
                                      }`}>
                                        {scoreInfo.isDisqualified ? '0.00đ (Đình chỉ)' : `${scale10}đ (${scoreInfo.percentage}%)`}
                                      </span>
                                    ) : (
                                      <span className="text-slate-300 dark:text-slate-600 font-mono">-</span>
                                    )}
                                  </td>
                                )
                              })}
                              <td className="py-2.5 px-3 text-center bg-brand-50/30 dark:bg-brand-500/5 font-extrabold text-sm text-brand-700 dark:text-brand-300">
                                {row.completedCount > 0
                                  ? `${((Number(row.averageScore) || 0) / 10).toFixed(2)}đ (${row.averageScore}%)`
                                  : '-'}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {canManage && (showCreateModal || editing) && (
          <ClassroomForm
            classroom={editing}
            classrooms={classrooms}
            onClose={() => { setEditing(null); setShowCreateModal(false) }}
            onSaved={() => {
              setEditing(null)
              setShowCreateModal(false)
              setSearchQuery('')
              refreshClass()
            }}
          />
        )}

        {/* MODAL 2: CẤP PHÁT & THÊM SINH VIÊN VÀO LỚP (2 TABS: DẢI MSSV & EXCEL) */}
        {showAddStudentModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-3xl p-6 sm:p-8 max-w-2xl w-full shadow-2xl space-y-5 max-h-[92vh] overflow-y-auto">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-white/5 pb-3">
                <div className="flex items-center gap-2">
                  <UserPlus size={22} className="text-brand-600" />
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    Cấp Phát & Thêm Sinh Viên Vào Lớp
                  </h3>
                </div>
                <button onClick={() => setShowAddStudentModal(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-white">✕</button>
              </div>

              {/* 2 TABS */}
              <div className="flex border-b border-slate-200 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => setStudentModalTab('sequential')}
                  className={`pb-2.5 px-4 font-semibold text-xs sm:text-sm transition-all border-b-2 flex items-center gap-2 ${
                    studentModalTab === 'sequential'
                      ? 'border-brand-600 text-brand-600 dark:text-brand-400 font-bold'
                      : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  <Sparkles size={16} />
                  <span>⚡ Tạo theo dải MSSV & Học lại</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStudentModalTab('excel')}
                  className={`pb-2.5 px-4 font-semibold text-xs sm:text-sm transition-all border-b-2 flex items-center gap-2 ${
                    studentModalTab === 'excel'
                      ? 'border-emerald-600 text-emerald-600 dark:text-emerald-400 font-bold'
                      : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  <FileSpreadsheet size={16} />
                  <span>📄 Nhập từ Excel / CSV / Dán</span>
                </button>
              </div>

              {studentModalTab === 'sequential' ? (
                /* TAB 1: TẠO THEO DẢI MSSV VÀ HỌC LẠI */
                <form onSubmit={handleProvisionSequential} className="space-y-4 text-xs sm:text-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-slate-700 dark:text-white/80 mb-1">
                        MSSV bắt đầu <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ví dụ: 102210101"
                        value={rangeForm.startStudentId}
                        onChange={(e) => setRangeForm({ ...rangeForm, startStudentId: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-mono"
                      />
                      <p className="text-[11px] text-slate-500 mt-1">Độ dài 8–12 chữ số theo chuẩn DUT</p>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 dark:text-white/80 mb-1">
                        Số lượng sinh viên trong dải <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="200"
                        required
                        value={rangeForm.count}
                        onChange={(e) => setRangeForm({ ...rangeForm, count: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-mono"
                      />
                      <p className="text-[11px] text-slate-500 mt-1">Hỗ trợ từ 1 đến tối đa 200 sinh viên</p>
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-white/80 mb-1">
                      MSSV sinh viên học lại / ngoài dải (Tùy chọn)
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Nhập các MSSV học lại cách nhau bằng dấu phẩy hoặc xuống dòng. Ví dụ: 102200055, 102190088"
                      value={rangeForm.extraText}
                      onChange={(e) => setRangeForm({ ...rangeForm, extraText: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-mono text-xs"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-white/80 mb-1">
                      Lớp sinh hoạt mặc định
                    </label>
                    <input
                      type="text"
                      placeholder="Ví dụ: 22T_DT1"
                      value={rangeForm.studentClass}
                      onChange={(e) => setRangeForm({ ...rangeForm, studentClass: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-medium"
                    />
                  </div>

                  {/* KHU VỰC LIVE PREVIEW */}
                  <div className="rounded-2xl border border-slate-200 dark:border-white/10 p-3.5 bg-slate-50/70 dark:bg-slate-800/40 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-700 dark:text-slate-200">
                        🔍 Danh sách xem trước ({rangePreviewList.length} sinh viên sẽ được cấp phát & thêm vào lớp):
                      </span>
                      {excludedIds.length > 0 && (
                        <button
                          type="button"
                          onClick={handleRestoreExcluded}
                          className="text-xs text-brand-600 dark:text-brand-400 hover:underline font-medium"
                        >
                          Khôi phục {excludedIds.length} MSSV đã loại
                        </button>
                      )}
                    </div>

                    {rangePreviewList.length === 0 ? (
                      <p className="text-xs text-slate-400 italic py-2">
                        {invalidExtra ? 'Mỗi MSSV học lại cần 8–12 chữ số.' : 'Kiểm tra MSSV bắt đầu, số lượng và các MSSV đã loại.'}
                      </p>
                    ) : (
                      <div className="max-h-40 overflow-y-auto p-1 flex flex-wrap gap-1.5">
                        {rangePreviewList.map((item) => (
                          <span
                            key={item.studentId}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono border ${
                              item.source === 'extra'
                                ? 'bg-purple-50 dark:bg-purple-500/10 border-purple-200 dark:border-purple-500/20 text-purple-700 dark:text-purple-300'
                                : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-white/10 text-slate-800 dark:text-slate-200'
                            }`}
                          >
                            <span className="text-[10px] px-1 rounded font-sans uppercase font-bold bg-slate-100 dark:bg-white/10">
                              {item.source === 'extra' ? 'Học lại' : 'Dải'}
                            </span>
                            <span>{item.studentId}</span>
                            <button
                              type="button"
                              onClick={() => handleRemovePreviewId(item.studentId)}
                              title="Loại bỏ MSSV này (bảo lưu/nghỉ học)"
                              className="text-slate-400 hover:text-rose-500 p-0.5 rounded transition-colors"
                            >
                              ✕
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex justify-end gap-2.5 pt-2 border-t border-slate-100 dark:border-white/5">
                    <button
                      type="button"
                      onClick={() => setShowAddStudentModal(false)}
                      className="px-4 py-2 rounded-xl border border-slate-200 dark:border-white/10 text-slate-600 dark:text-white text-xs"
                    >
                      Hủy
                    </button>
                    <button
                      type="submit"
                      disabled={actionLoading || rangePreviewList.length === 0}
                      className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-semibold text-xs flex items-center gap-2 disabled:opacity-50 shadow-md shadow-brand-500/20"
                    >
                      {actionLoading ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={15} />}
                      <span>Xác nhận Cấp phát & Thêm ({rangePreviewList.length} SV)</span>
                    </button>
                  </div>
                </form>
              ) : (
                /* TAB 2: NHẬP TỪ EXCEL / CSV */
                <div className="space-y-4 text-xs sm:text-sm">
                  <p className="text-xs text-slate-500">
                    Dán (Paste) danh sách sinh viên từ file Excel của trường. Định dạng nhận diện tự động:
                    <br />
                    <code className="text-emerald-600 dark:text-emerald-400 font-mono">MSSV, Họ tên, [Email], [Lớp sinh hoạt]</code> hoặc chỉ cần danh sách MSSV trên từng dòng.
                  </p>

                  <textarea
                    rows={6}
                    placeholder={`Ví dụ:
123230197, Nguyễn Hoàng Minh, 123230197@sv1.dut.udn.vn, 22T_DT1
123230198, Lê Thị Quỳnh Thy, 123230198@sv1.dut.udn.vn, 22T_DT1
123230199, Nguyễn Anh Khoa, 123230199@sv1.dut.udn.vn, 22T_CLC2`}
                    value={batchText}
                    onChange={e => setBatchText(e.target.value)}
                    className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-mono text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />

                  {batchErrors.length > 0 && (
                    <div role="alert" className="max-h-24 overflow-y-auto text-xs text-rose-600 dark:text-rose-300">
                      {batchErrors.map(msg => <p key={msg}>{msg}</p>)}
                    </div>
                  )}
                  {batchPreview.length > 0 && (
                    <div className="space-y-2">
                      <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                        ✓ Đã nhận diện <strong>{batchPreview.length}</strong> sinh viên:
                      </div>
                      <div className="max-h-48 overflow-y-auto border border-slate-200 dark:border-white/10 rounded-xl overflow-hidden">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-white/70">
                            <tr>
                              <th className="p-2">#</th>
                              <th className="p-2">MSSV</th>
                              <th className="p-2">Họ và tên</th>
                              <th className="p-2">Email</th>
                              <th className="p-2">Lớp</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                            {batchPreview.map((s, idx) => (
                              <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-white/5">
                                <td className="p-2 text-slate-400">{idx + 1}</td>
                                <td className="p-2 font-mono font-bold text-slate-800 dark:text-white">{s.studentCode}</td>
                                <td className="p-2">{s.name}</td>
                                <td className="p-2 font-mono text-slate-500">{s.email}</td>
                                <td className="p-2">{s.studentClass}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  <div className="flex justify-end gap-2.5 pt-2 border-t border-slate-100 dark:border-white/5">
                    <button
                      type="button"
                      onClick={() => setShowAddStudentModal(false)}
                      className="px-4 py-2 rounded-xl border border-slate-200 dark:border-white/10 text-slate-600 dark:text-white text-xs"
                    >
                      Hủy
                    </button>
                    <button
                      type="button"
                      onClick={handleProvisionBatch}
                      disabled={batchLoading || batchErrors.length > 0 || batchPreview.length === 0}
                      className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs flex items-center gap-2 disabled:opacity-50 shadow-md shadow-emerald-500/20"
                    >
                      {batchLoading ? <Loader2 size={14} className="animate-spin" /> : <FileSpreadsheet size={15} />}
                      <span>Xác nhận Nhập Danh Sách ({batchPreview.length} SV)</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* MODAL 4: GÁN ĐỀ THI VÀO LỚP HỌC PHẦN */}
        {showAssignQuizModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl space-y-5">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-white/5 pb-3">
                <div className="flex items-center gap-2">
                  <ClipboardList size={20} className="text-brand-600" />
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    Gán Đề Thi Vào Lớp Học Phần
                  </h3>
                </div>
                <button onClick={() => setShowAssignQuizModal(false)} className="text-slate-400">✕</button>
              </div>

              <form onSubmit={handleAssignQuiz} className="space-y-4 text-xs sm:text-sm">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-white/80 mb-1">
                    Chọn đề thi trắc nghiệm / CAT <span className="text-rose-500">*</span>
                  </label>
                  <select
                    required
                    value={selectedQuizId}
                    onChange={(e) => setSelectedQuizId(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-500"
                  >
                    <option value="">-- Chọn đề thi --</option>
                    {availableQuizzes.map((qz) => (
                      <option key={qz.id} value={qz.id}>
                        {qz.title} ({qz.isAdaptive ? 'Thích ứng CAT' : 'Chuẩn'} - {qz.difficulty})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-white/80 mb-1">
                    Hạn chót làm bài (Tùy chọn)
                  </label>
                  <input
                    type="datetime-local"
                    value={quizDueDate}
                    onChange={(e) => setQuizDueDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                  />
                </div>

                <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-100 dark:border-white/5">
                  <button
                    type="button"
                    onClick={() => setShowAssignQuizModal(false)}
                    className="px-4 py-2 rounded-xl border border-slate-200 dark:border-white/10 text-slate-600 dark:text-white text-xs"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    disabled={actionLoading}
                    className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-semibold text-xs flex items-center gap-1.5"
                  >
                    {actionLoading && <Loader2 size={13} className="animate-spin" />}
                    <span>Xác Nhận Gán Đề</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
