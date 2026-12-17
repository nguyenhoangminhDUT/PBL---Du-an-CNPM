import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import api from '../api'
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
  AlertCircle,
  AlertTriangle,
  CalendarX,
  Loader2,
  ArrowLeft,
  ChevronRight,
  UserPlus,
  ClipboardList,
  Sparkles,
  BarChart2,
  Award
} from 'lucide-react'

export default function Classrooms() {
  const { user } = useAuth()
  const [searchParams] = useSearchParams()
  const canManage = user?.role === 'teacher' || user?.role === 'admin'

  const [classrooms, setClassrooms] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchQuery, setSearchQuery] = useState('')

  // Detailed selected classroom
  const [selectedClassId, setSelectedClassId] = useState(null)
  const [classDetail, setClassDetail] = useState(null)
  const [detailLoading, setDetailLoading] = useState(false)
  const [activeTab, setActiveTab] = useState('students') // 'students' | 'quizzes' | 'gradebook'

  // Modals state
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showAddStudentModal, setShowAddStudentModal] = useState(false)
  const [showBatchModal, setShowBatchModal] = useState(false)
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

  // Form states
  const [classForm, setClassForm] = useState({
    name: '',
    code: '',
    semester: 'HK1 (2026-2027)',
    academicYear: '2026-2027',
    room: 'F302',
    schedule: 'Thứ 2 (Tiết 1-3)',
    description: '',
    subjectId: ''
  })
  const [subjects, setSubjects] = useState([])
  const [availableQuizzes, setAvailableQuizzes] = useState([])

  // Quản lý trạng thái xung đột lịch học / lịch giảng dạy realtime
  const [conflictState, setConflictState] = useState({
    checking: false,
    hasConflict: false,
    errors: [],
    teacherConflict: null,
    roomConflict: null
  })

  // Debounced check xung đột lịch học & lịch giảng dạy khi nhập form
  useEffect(() => {
    if (!showCreateModal) {
      setConflictState({ checking: false, hasConflict: false, errors: [], teacherConflict: null, roomConflict: null })
      return
    }

    if (!classForm.schedule || !classForm.schedule.trim()) {
      setConflictState({ checking: false, hasConflict: false, errors: [], teacherConflict: null, roomConflict: null })
      return
    }

    const timer = setTimeout(async () => {
      try {
        setConflictState(prev => ({ ...prev, checking: true }))
        const res = await api.post('/classrooms/check-conflict', {
          schedule: classForm.schedule,
          room: classForm.room,
          semester: classForm.semester,
          academicYear: classForm.academicYear
        })
        const data = res.data?.data || {}
        setConflictState({
          checking: false,
          hasConflict: !!data.hasConflict,
          errors: data.errors || [],
          teacherConflict: data.teacherConflict || null,
          roomConflict: data.roomConflict || null
        })
      } catch (err) {
        setConflictState(prev => ({ ...prev, checking: false }))
      }
    }, 350)

    return () => clearTimeout(timer)
  }, [showCreateModal, classForm.schedule, classForm.room, classForm.semester, classForm.academicYear])

  const [studentForm, setStudentForm] = useState({
    studentCode: '',
    studentName: '',
    studentEmail: '',
    studentClass: '22T_DT1'
  })

  const [batchText, setBatchText] = useState('')
  const [batchPreview, setBatchPreview] = useState([])
  const [batchLoading, setBatchLoading] = useState(false)

  const [selectedQuizId, setSelectedQuizId] = useState('')
  const [quizDueDate, setQuizDueDate] = useState('')

  const [gradebookData, setGradebookData] = useState(null)
  const [actionLoading, setActionLoading] = useState(false)

  // 1. Tải danh sách lớp học phần
  const fetchClassrooms = async () => {
    try {
      setLoading(true)
      const res = await api.get('/classrooms')
      const data = res.data?.data || []
      setClassrooms(data)

      // Nếu có query params tab hoặc classId thì tự động mở ngay lớp & tab tương ứng
      const tabParam = searchParams.get('tab')
      const classIdParam = searchParams.get('classId')
      if (tabParam && data.length > 0 && !selectedClassId) {
        const targetId = classIdParam || data[0].id
        fetchClassDetail(targetId)
        if (tabParam === 'gradebook') {
          fetchGradebook(targetId)
        }
      }
    } catch (err) {
      setError(err.message || 'Không thể tải danh sách lớp học phần')
    } finally {
      setLoading(false)
    }
  }

  // 2. Tải chi tiết 1 lớp học phần
  const fetchClassDetail = async (id) => {
    try {
      setDetailLoading(true)
      const res = await api.get(`/classrooms/${id}`)
      setClassDetail(res.data?.data || null)
      setSelectedClassId(id)
    } catch (err) {
      alert('Lỗi tải chi tiết lớp: ' + err.message)
    } finally {
      setDetailLoading(false)
    }
  }

  // 3. Tải sổ điểm (gradebook)
  const fetchGradebook = async (id) => {
    try {
      const res = await api.get(`/classrooms/${id}/gradebook`)
      setGradebookData(res.data?.data || null)
    } catch (err) {
      console.warn('Lỗi tải bảng điểm:', err.message)
    }
  }

  useEffect(() => {
    fetchClassrooms()
    // Tải danh sách môn học
    api.get('/subjects').then(res => setSubjects(res.data?.data || [])).catch(() => {})
    // Tải danh sách đề thi để gán
    api.get('/quizzes').then(res => setAvailableQuizzes(res.data?.data || res.data?.quizzes || [])).catch(() => {})
  }, [])

  // Lắng nghe query parameters (tab=students | tab=gradebook | tab=quizzes | action=create)
  useEffect(() => {
    const tabParam = searchParams.get('tab')
    const classIdParam = searchParams.get('classId')
    const actionParam = searchParams.get('action')

    if (actionParam === 'create') {
      setShowCreateModal(true)
    }

    if (tabParam && ['students', 'gradebook', 'quizzes'].includes(tabParam)) {
      setActiveTab(tabParam)
      if (classrooms.length > 0 && !selectedClassId) {
        const targetId = classIdParam || classrooms[0].id
        fetchClassDetail(targetId)
        if (tabParam === 'gradebook') {
          fetchGradebook(targetId)
        }
      }
    }
  }, [searchParams, classrooms])

  useEffect(() => {
    if (selectedClassId && activeTab === 'gradebook') {
      fetchGradebook(selectedClassId)
    }
  }, [selectedClassId, activeTab])

  // Xử lý tạo mới lớp học phần
  const handleCreateClassroom = async (e) => {
    e.preventDefault()
    if (!classForm.name || !classForm.code) {
      alert('Vui lòng nhập tên và mã lớp học phần')
      return
    }

    if (conflictState.hasConflict) {
      alert('Không thể lưu: Phát hiện trùng lịch học hoặc trùng lịch giảng dạy!\n' + conflictState.errors.join('\n'))
      return
    }

    setActionLoading(true)
    try {
      await api.post('/classrooms', classForm)
      setShowCreateModal(false)
      setClassForm({
        name: '',
        code: '',
        semester: 'HK1 (2026-2027)',
        academicYear: '2026-2027',
        room: 'F302',
        schedule: 'Thứ 2 (Tiết 1-3)',
        description: '',
        subjectId: ''
      })
      await fetchClassrooms()
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Lỗi tạo lớp học phần'
      alert('Lỗi: ' + msg)
    } finally {
      setActionLoading(false)
    }
  }

  // Xử lý xóa lớp học phần
  const handleDeleteClassroom = async (id, name, e) => {
    e.stopPropagation()
    if (!window.confirm(`Bạn có chắc chắn muốn xóa lớp học phần "${name}"? Toàn bộ danh sách sinh viên trong lớp sẽ bị gỡ.`)) return
    try {
      await api.delete(`/classrooms/${id}`)
      if (selectedClassId === id) {
        setSelectedClassId(null)
        setClassDetail(null)
      }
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

  const rangePreviewList = computeRangePreview()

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
      alert(res.data.message || 'Cấp phát và thêm sinh viên vào lớp thành công!')
      setShowAddStudentModal(false)
      setExcludedIds([])
      await fetchClassDetail(selectedClassId)
      await fetchClassrooms()
    } catch (err) {
      alert('Lỗi cấp phát: ' + (err.response?.data?.message || err.message))
    } finally {
      setActionLoading(false)
    }
  }

  const handleProvisionBatch = async () => {
    if (batchPreview.length === 0) {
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
      alert(res.data.message || `Đã nhập và cấp phát ${res.data?.newProvisionedCount || res.data?.addedCount} sinh viên thành công!`)
      setShowAddStudentModal(false)
      setShowBatchModal(false)
      setBatchText('')
      setBatchPreview([])
      await fetchClassDetail(selectedClassId)
      await fetchClassrooms()
    } catch (err) {
      alert('Lỗi nhập danh sách: ' + (err.response?.data?.message || err.message))
    } finally {
      setBatchLoading(false)
    }
  }

  // Xử lý thêm 1 sinh viên (fallback)
  const handleAddStudent = async (e) => {
    e.preventDefault()
    if (!studentForm.studentCode && !studentForm.studentEmail) {
      alert('Vui lòng nhập MSSV hoặc Email sinh viên')
      return
    }
    setActionLoading(true)
    try {
      await api.post(`/classrooms/${selectedClassId}/students`, studentForm)
      setShowAddStudentModal(false)
      setStudentForm({
        studentCode: '',
        studentName: '',
        studentEmail: '',
        studentClass: '22T_DT1'
      })
      await fetchClassDetail(selectedClassId)
      await fetchClassrooms()
    } catch (err) {
      alert('Lỗi thêm sinh viên: ' + err.message)
    } finally {
      setActionLoading(false)
    }
  }

  // Xử lý phân tích text hàng loạt (Batch Paste)
  const parseBatchText = (text) => {
    const lines = text.split('\n').map(l => l.trim()).filter(Boolean)
    const list = []

    for (const line of lines) {
      // Tách theo dấu phẩy, tab hoặc chấm phẩy
      const parts = line.split(/[,;\t]+/).map(p => p.trim())
      if (parts.length >= 2) {
        // Định dạng: MSSV, Họ tên, [Email], [Lớp]
        const code = parts[0]
        const name = parts[1]
        const email = parts[2] || (code.match(/^\d+$/) ? `${code}@sv1.dut.udn.vn` : '')
        const sClass = parts[3] || '22T_DT1'
        list.push({ studentCode: code, name, email, studentClass: sClass })
      } else {
        // Chỉ có 1 trường: MSSV hoặc Email
        const val = parts[0]
        if (val.includes('@')) {
          const match = val.match(/^(\d+)/)
          list.push({
            studentCode: match ? match[1] : '',
            name: `Sinh viên ${match ? match[1] : val.split('@')[0]}`,
            email: val,
            studentClass: '22T_DT1'
          })
        } else {
          list.push({
            studentCode: val,
            name: `Sinh viên DUT (${val})`,
            email: `${val}@sv1.dut.udn.vn`,
            studentClass: '22T_DT1'
          })
        }
      }
    }
    return list
  }

  const handleBatchTextChange = (e) => {
    const txt = e.target.value
    setBatchText(txt)
    setBatchPreview(parseBatchText(txt))
  }

  // Thực hiện import hàng loạt
  const handleBatchSubmit = async () => {
    if (batchPreview.length === 0) {
      alert('Chưa có danh sách sinh viên hợp lệ để nhập')
      return
    }
    setBatchLoading(true)
    try {
      const res = await api.post(`/classrooms/${selectedClassId}/students/batch`, {
        students: batchPreview
      })
      alert(res.data?.message || `Đã nhập ${res.data?.addedCount} sinh viên thành công!`)
      setShowBatchModal(false)
      setBatchText('')
      setBatchPreview([])
      await fetchClassDetail(selectedClassId)
      await fetchClassrooms()
    } catch (err) {
      alert('Lỗi nhập danh sách: ' + err.message)
    } finally {
      setBatchLoading(false)
    }
  }

  // Xóa sinh viên khỏi lớp
  const handleRemoveStudent = async (studentId, studentName) => {
    if (!window.confirm(`Bạn có chắc muốn xóa sinh viên "${studentName}" khỏi lớp học phần này?`)) return
    try {
      await api.delete(`/classrooms/${selectedClassId}/students/${studentId}`)
      await fetchClassDetail(selectedClassId)
      await fetchClassrooms()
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
        dueDate: quizDueDate || null
      })
      setShowAssignQuizModal(false)
      setSelectedQuizId('')
      setQuizDueDate('')
      await fetchClassDetail(selectedClassId)
      await fetchClassrooms()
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
      await fetchClassDetail(selectedClassId)
      await fetchClassrooms()
    } catch (err) {
      alert('Lỗi hủy gán đề thi: ' + err.message)
    }
  }

  // Xuất file CSV danh sách sinh viên
  const exportStudentsCSV = () => {
    if (!classDetail?.students?.length) return
    const headers = ['STT', 'MSSV', 'Họ và tên', 'Email', 'Lớp sinh hoạt', 'Số bài đã làm', 'Điểm trung bình', 'Trạng thái']
    const rows = classDetail.students.map((st, idx) => [
      idx + 1,
      `"${st.student_code || ''}"`,
      `"${st.name || ''}"`,
      `"${st.email || ''}"`,
      `"${st.student_class || ''}"`,
      st.quizzes_taken || 0,
      st.average_score != null ? st.average_score : 'Chưa có',
      st.status === 'enrolled' ? 'Đang học' : 'Nghỉ'
    ])

    const csvContent = '\uFEFF' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n')
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', `DSSV_${classDetail.classroom.code}_${Date.now()}.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  // Filter classrooms by search
  const filteredClassrooms = classrooms.filter(c => {
    const q = searchQuery.toLowerCase()
    return (
      (c.name || '').toLowerCase().includes(q) ||
      (c.code || '').toLowerCase().includes(q) ||
      (c.subject_name || '').toLowerCase().includes(q) ||
      (c.teacher_name || '').toLowerCase().includes(q)
    )
  })

  // Filter students in selected class
  const filteredStudents = classDetail?.students?.filter(st => {
    const q = searchQuery.toLowerCase()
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
                    onClick={() => { setSelectedClassId(null); setClassDetail(null); setSearchQuery(''); }}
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
                ? `Học kỳ: ${classDetail.classroom.semester || 'HK1'} | Phòng: ${classDetail.classroom.room || 'F302'} | Lịch: ${classDetail.classroom.schedule || 'Thứ 3 Tiết 1-3'}`
                : 'Theo dõi tiến độ học tập, sĩ số lớp, gán đề thi trắc nghiệm & adaptive CAT và xuất bảng điểm chuẩn trường.'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {!selectedClassId && canManage && (
              <button
                onClick={() => setShowCreateModal(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-semibold text-sm shadow-sm transition-all"
              >
                <Plus size={16} />
                <span>Tạo Lớp Học Phần Mới</span>
              </button>
            )}

            {selectedClassId && canManage && activeTab === 'students' && (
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
                  onClick={exportStudentsCSV}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-300 dark:border-white/20 hover:bg-slate-100 dark:hover:bg-white/10 text-slate-700 dark:text-white font-medium text-xs sm:text-sm transition-all"
                  title="Xuất file danh sách sinh viên (.CSV)"
                >
                  <Download size={16} />
                  <span className="hidden sm:inline">Xuất CSV</span>
                </button>
              </>
            )}

            {selectedClassId && canManage && activeTab === 'quizzes' && (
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
                    onClick={() => fetchClassDetail(cls.id)}
                    className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 hover:border-brand-500/50 dark:hover:border-brand-500/50 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-brand-50 dark:bg-brand-500/10 text-brand-600 dark:text-brand-400 border border-brand-200 dark:border-brand-500/20">
                          {cls.code}
                        </span>
                        {canManage && (
                          <button
                            onClick={(e) => handleDeleteClassroom(cls.id, cls.name, e)}
                            className="p-1 rounded-md text-slate-400 hover:text-rose-500 transition-colors"
                            title="Xóa lớp học phần"
                          >
                            <Trash2 size={16} />
                          </button>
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
                          <span>{cls.schedule || 'Thứ 3 (Tiết 1-3)'}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin size={13} className="text-slate-400" />
                          <span>Phòng: {cls.room || 'F302'}</span>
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
            <div className="flex border-b border-slate-200 dark:border-white/10 gap-2">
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
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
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
                      Chưa có sinh viên nào trong lớp học phần này
                    </p>
                    <p className="text-xs text-slate-500 max-w-sm mx-auto">
                      Nhấn nút "+ Thêm Sinh Viên" hoặc "📥 Nhập Hàng Loạt" để bổ sung danh sách sinh viên từ portal của trường.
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
                                {st.student_code || '123230197'}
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
                              <td className="py-3 px-4 text-slate-600 dark:text-white/60 font-mono text-xs">{st.email}</td>
                              <td className="py-3 px-4 text-slate-700 dark:text-white/80 font-medium">{st.student_class || '22T_DT1'}</td>
                              <td className="py-3 px-4 text-center font-bold text-slate-700 dark:text-white">
                                {st.quizzes_taken || 0}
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
                {!gradebookData ? (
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
                        onClick={exportStudentsCSV}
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

        {/* MODAL 1: TẠO LỚP HỌC PHẦN MỚI */}
        {showCreateModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-white/5 pb-4">
                <div className="flex items-center gap-2.5">
                  <GraduationCap size={22} className="text-brand-600" />
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    Tạo Lớp Học Phần Mới (DUT)
                  </h3>
                </div>
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-white"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleCreateClassroom} className="space-y-4 text-xs sm:text-sm">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-white/80 mb-1">
                    Tên Lớp Học Phần <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ví dụ: Công nghệ phần mềm (Nhóm 1)"
                    value={classForm.name}
                    onChange={(e) => setClassForm({ ...classForm, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 font-medium"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-white/80 mb-1">
                      Mã Lớp Học Phần <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ví dụ: 22.11 hoặc CNPM01"
                      value={classForm.code}
                      onChange={(e) => setClassForm({ ...classForm, code: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 font-mono uppercase"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-white/80 mb-1">
                      Môn học liên kết
                    </label>
                    <select
                      value={classForm.subjectId}
                      onChange={(e) => setClassForm({ ...classForm, subjectId: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                    >
                      <option value="">-- Chọn môn học --</option>
                      {subjects.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.code} - {s.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-white/80 mb-1">
                      Học kỳ
                    </label>
                    <input
                      type="text"
                      placeholder="HK1 (2026-2027)"
                      value={classForm.semester}
                      onChange={(e) => setClassForm({ ...classForm, semester: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-white/80 mb-1">
                      Phòng học
                    </label>
                    <input
                      type="text"
                      placeholder="F302 hoặc Lab 4"
                      value={classForm.room}
                      onChange={(e) => setClassForm({ ...classForm, room: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block font-semibold text-slate-700 dark:text-white/80">
                      Lịch học & Lịch giảng dạy <span className="text-rose-500">*</span>
                    </label>
                    {conflictState.checking && (
                      <span className="text-[11px] text-brand-600 dark:text-brand-400 flex items-center gap-1 font-medium">
                        <Loader2 size={12} className="animate-spin" /> Đang kiểm tra trùng lịch...
                      </span>
                    )}
                  </div>

                  <input
                    type="text"
                    required
                    placeholder="Ví dụ: Thứ 2 (Tiết 1-3) hoặc Thứ 4 (Tiết 7-9)"
                    value={classForm.schedule}
                    onChange={(e) => setClassForm({ ...classForm, schedule: e.target.value })}
                    className={`w-full px-3.5 py-2.5 rounded-xl border bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 font-medium transition-colors ${
                      conflictState.hasConflict
                        ? 'border-rose-400 dark:border-rose-500/50 focus:ring-rose-500'
                        : 'border-slate-200 dark:border-white/10 focus:ring-brand-500'
                    }`}
                  />

                  {/* Gợi ý chọn nhanh buổi học chuẩn DUT */}
                  <div className="mt-2 flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] text-slate-400 font-medium">Chọn nhanh:</span>
                    {[
                      'Thứ 2 (Tiết 1-3)',
                      'Thứ 3 (Tiết 7-9)',
                      'Thứ 4 (Tiết 1-3)',
                      'Thứ 5 (Tiết 7-9)',
                      'Thứ 6 (Tiết 1-3)',
                      'Thứ 7 (Tiết 7-9)'
                    ].map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setClassForm({ ...classForm, schedule: slot })}
                        className={`text-[11px] px-2 py-0.5 rounded-lg border transition-all ${
                          classForm.schedule === slot
                            ? 'bg-brand-50 dark:bg-brand-500/20 border-brand-300 dark:border-brand-500/40 text-brand-700 dark:text-brand-300 font-semibold'
                            : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-white/5 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>

                  {/* Hộp cảnh báo xung đột lịch học & lịch giảng dạy realtime */}
                  {conflictState.hasConflict && (
                    <div className="mt-3 p-3.5 rounded-2xl bg-rose-50/90 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 text-xs space-y-2 animate-in fade-in duration-200">
                      <div className="flex items-center gap-2 font-bold text-rose-800 dark:text-rose-300">
                        <AlertTriangle size={16} className="text-rose-600 shrink-0" />
                        <span>Phát hiện trùng lịch thời khóa biểu:</span>
                      </div>
                      <ul className="space-y-1.5 pl-1">
                        {conflictState.errors.map((msg, idx) => (
                          <li key={idx} className="flex items-start gap-1.5 text-slate-800 dark:text-white/90 leading-relaxed font-medium">
                            <span className="text-rose-500 shrink-0">•</span>
                            <span>{msg}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="text-[11px] text-rose-700 dark:text-rose-400 italic">
                        * Gợi ý: Giảng viên vui lòng đổi sang Thứ khác, Tiết khác hoặc chọn phòng học trống để tránh xung đột lịch.
                      </p>
                    </div>
                  )}

                  {!conflictState.hasConflict && !conflictState.checking && classForm.schedule && (
                    <div className="mt-2.5 p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-xs text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
                      <CheckCircle2 size={15} className="text-emerald-500 shrink-0" />
                      <span>Thời khóa biểu hợp lệ — Không bị trùng lịch giảng dạy và phòng học.</span>
                    </div>
                  )}
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-white/5">
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 text-slate-600 dark:text-white hover:bg-slate-100 dark:hover:bg-white/5 font-semibold text-xs transition-colors"
                  >
                    Hủy bỏ
                  </button>
                  <button
                    type="submit"
                    disabled={actionLoading || conflictState.hasConflict}
                    className={`px-5 py-2.5 rounded-xl text-white font-semibold text-xs shadow-md transition-all flex items-center gap-2 ${
                      conflictState.hasConflict
                        ? 'bg-slate-400 cursor-not-allowed opacity-70'
                        : 'bg-brand-600 hover:bg-brand-700'
                    }`}
                  >
                    {actionLoading && <Loader2 size={14} className="animate-spin" />}
                    <span>Lưu Lớp Học Phần</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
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
                        Vui lòng nhập MSSV bắt đầu và số lượng hợp lệ để xem trước danh sách...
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
                    onChange={handleBatchTextChange}
                    className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-mono text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />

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
                      disabled={batchLoading || batchPreview.length === 0}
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

        {/* MODAL 3: NHẬP HÀNG LOẠT (BATCH PASTE / EXCEL) */}
        {showBatchModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-3xl p-6 sm:p-8 max-w-2xl w-full shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-white/5 pb-3">
                <div className="flex items-center gap-2">
                  <FileSpreadsheet size={22} className="text-emerald-600" />
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    Nhập Danh Sách Sinh Viên Hàng Loạt
                  </h3>
                </div>
                <button onClick={() => setShowBatchModal(false)} className="text-slate-400">✕</button>
              </div>

              <div className="space-y-3 text-xs sm:text-sm">
                <p className="text-xs text-slate-500">
                  Dán (Paste) danh sách sinh viên trực tiếp từ Excel của trường. Định dạng hỗ trợ:
                  <br />
                  <code className="text-brand-600 dark:text-brand-400 font-mono">MSSV, Họ tên, [Email], [Lớp sinh hoạt]</code> hoặc chỉ cần danh sách MSSV/Email trên từng dòng.
                </p>

                <textarea
                  rows={6}
                  placeholder={`Ví dụ:
123230197, Nguyễn Hoàng Minh, 123230197@sv1.dut.udn.vn, 22T_DT1
123230198, Lê Thị Quỳnh Thy, 123230198@sv1.dut.udn.vn, 22T_DT1
123230199, Nguyễn Anh Khoa, 123230199@sv1.dut.udn.vn, 22T_CLC2`}
                  value={batchText}
                  onChange={handleBatchTextChange}
                  className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-mono text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />

                {batchPreview.length > 0 && (
                  <div className="space-y-2">
                    <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                      ✓ Đã nhận diện <strong>{batchPreview.length}</strong> sinh viên:
                    </div>
                    <div className="max-h-48 overflow-y-auto border border-slate-200 dark:border-white/10 rounded-xl overflow-hidden">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-white/70">
                          <tr>
                            <th className="p-2">MSSV</th>
                            <th className="p-2">Họ tên</th>
                            <th className="p-2">Email</th>
                            <th className="p-2">Lớp</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                          {batchPreview.slice(0, 8).map((st, i) => (
                            <tr key={i}>
                              <td className="p-2 font-mono font-bold text-brand-600">{st.studentCode}</td>
                              <td className="p-2">{st.name}</td>
                              <td className="p-2 text-slate-500 font-mono text-[11px]">{st.email}</td>
                              <td className="p-2">{st.studentClass}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      {batchPreview.length > 8 && (
                        <div className="p-2 text-center text-xs text-slate-400 bg-slate-50 dark:bg-slate-800/50">
                          và {batchPreview.length - 8} sinh viên khác...
                        </div>
                      )}
                    </div>
                  </div>
                )}

                <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-100 dark:border-white/5">
                  <button
                    type="button"
                    onClick={() => setShowBatchModal(false)}
                    className="px-4 py-2 rounded-xl border border-slate-200 dark:border-white/10 text-slate-600 dark:text-white text-xs"
                  >
                    Hủy
                  </button>
                  <button
                    type="button"
                    onClick={handleBatchSubmit}
                    disabled={batchLoading || batchPreview.length === 0}
                    className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-md transition-all flex items-center gap-1.5 disabled:opacity-50"
                  >
                    {batchLoading && <Loader2 size={13} className="animate-spin" />}
                    <span>Xác Nhận Nhập {batchPreview.length} Sinh Viên</span>
                  </button>
                </div>
              </div>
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
                        {qz.title} ({qz.is_adaptive ? 'Thích ứng CAT' : 'Chuẩn'} - {qz.difficulty})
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
