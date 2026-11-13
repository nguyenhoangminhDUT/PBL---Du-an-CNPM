import { useState, useEffect, useCallback, useMemo } from 'react'
import { Link } from 'react-router-dom'
import api from '../../api'
import QuizSubmissionsModal from '../QuizSubmissionsModal'
import {
  Users,
  Shield,
  BookOpen,
  GraduationCap,
  Search,
  Loader2,
  AlertCircle,
  CheckCircle2,
  UserCheck,
  UserX,
  ChevronLeft,
  ChevronRight,
  Filter,
  Plus,
  KeyRound,
  History,
  Settings,
  School,
  RefreshCw,
  AlertTriangle,
  X,
  UserPlus,
  Trash2,
  Eye,
  BarChart2,
  Award,
  Layers,
  Sparkles
} from 'lucide-react'

export default function AdminDashboard({ user: currentUser }) {
  // Card Stack Tabs: 'users' | 'quizzes' | 'audit' | 'classrooms' | 'settings'
  const [activeTab, setActiveTab] = useState('users')

  // Common notifications
  const [actionSuccess, setActionSuccess] = useState('')
  const [error, setError] = useState('')

  // -------------------------------------------------------------
  // TAB 1: USERS STATE & ACTIONS
  // -------------------------------------------------------------
  const [users, setUsers] = useState([])
  const [totalUsers, setTotalUsers] = useState(0)
  const [usersLoading, setUsersLoading] = useState(true)
  const [searchUser, setSearchUser] = useState('')
  const [roleFilter, setRoleFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [userPage, setUserPage] = useState(1)
  const userLimit = 12
  const [updatingUserId, setUpdatingUserId] = useState(null)

  // Modals
  const [showCreateUserModal, setShowCreateUserModal] = useState(false)
  const [createUserData, setCreateUserData] = useState({ name: '', email: '', password: '', role: 'student' })
  const [creatingUser, setCreatingUser] = useState(false)

  const [showResetPasswordModal, setShowResetPasswordModal] = useState(false)
  const [targetUserForReset, setTargetUserForReset] = useState(null)
  const [newPassword, setNewPassword] = useState('')
  const [resettingPassword, setResettingPassword] = useState(false)

  const fetchUsers = useCallback(async () => {
    setUsersLoading(true)
    setError('')
    try {
      const params = {
        page: userPage,
        limit: userLimit,
        search: searchUser.trim() || undefined,
        role: roleFilter || undefined,
        status: statusFilter || undefined
      }
      const res = await api.get('/users', { params })
      setUsers(res.data.users || [])
      setTotalUsers(res.data.total || 0)
    } catch (err) {
      setError(err.message || 'Không thể tải danh sách người dùng')
    } finally {
      setUsersLoading(false)
    }
  }, [userPage, searchUser, roleFilter, statusFilter])

  // -------------------------------------------------------------
  // TAB 2: ALL QUIZZES STATE & ACTIONS
  // -------------------------------------------------------------
  const [allQuizzes, setAllQuizzes] = useState([])
  const [quizzesLoading, setQuizzesLoading] = useState(false)
  const [quizSearch, setQuizSearch] = useState('')
  const [submissionsQuiz, setSubmissionsQuiz] = useState(null)

  const fetchAllQuizzes = useCallback(async () => {
    setQuizzesLoading(true)
    try {
      const res = await api.get('/quizzes')
      setAllQuizzes(res.data.quizzes || [])
    } catch (err) {
      console.warn('Lỗi tải đề thi:', err.message)
    } finally {
      setQuizzesLoading(false)
    }
  }, [])

  const handleDeleteQuiz = async (quiz) => {
    const qId = quiz.id || quiz._id
    if (!window.confirm(`Bạn có chắc chắn muốn XÓA đề thi "${quiz.title}"? Thao tác này sẽ xóa toàn bộ câu hỏi và bài nộp liên quan!`)) return

    try {
      await api.delete(`/quizzes/${qId}`)
      setActionSuccess(`Đã xóa đề thi "${quiz.title}" thành công`)
      fetchAllQuizzes()
      setTimeout(() => setActionSuccess(''), 4000)
    } catch (err) {
      setError(err.message || 'Không thể xóa đề thi')
    }
  }

  // -------------------------------------------------------------
  // TAB 3: AUDIT LOGS STATE & ACTIONS
  // -------------------------------------------------------------
  const [auditLogs, setAuditLogs] = useState([])
  const [totalLogs, setTotalLogs] = useState(0)
  const [auditLoading, setAuditLoading] = useState(false)
  const [auditActionFilter, setAuditActionFilter] = useState('')
  const [auditPage, setAuditPage] = useState(1)
  const auditLimit = 15

  const fetchAuditLogs = useCallback(async () => {
    setAuditLoading(true)
    try {
      const params = {
        page: auditPage,
        limit: auditLimit,
        action: auditActionFilter || undefined
      }
      const res = await api.get('/admin/audit-logs', { params })
      setAuditLogs(res.data.logs || [])
      setTotalLogs(res.data.total || 0)
    } catch (err) {
      console.warn('Lỗi tải audit log:', err.message)
    } finally {
      setAuditLoading(false)
    }
  }, [auditPage, auditActionFilter])

  // -------------------------------------------------------------
  // TAB 4: CLASSROOMS STATE & ACTIONS
  // -------------------------------------------------------------
  const [classrooms, setClassrooms] = useState([])
  const [classesLoading, setClassesLoading] = useState(false)
  const [showCreateClassModal, setShowCreateClassModal] = useState(false)
  const [createClassData, setCreateClassData] = useState({ name: '', code: '', description: '' })
  const [creatingClass, setCreatingClass] = useState(false)
  const [showAddStudentModal, setShowAddStudentModal] = useState(false)
  const [targetClassroom, setTargetClassroom] = useState(null)
  const [studentInput, setStudentInput] = useState('')
  const [addingStudent, setAddingStudent] = useState(false)

  const fetchClassrooms = useCallback(async () => {
    setClassesLoading(true)
    try {
      const res = await api.get('/classrooms')
      setClassrooms(res.data.data || [])
    } catch (err) {
      console.warn('Lỗi tải lớp học:', err.message)
    } finally {
      setClassesLoading(false)
    }
  }, [])

  // -------------------------------------------------------------
  // TAB 5: SYSTEM SETTINGS
  // -------------------------------------------------------------
  const [cheatThreshold, setCheatThreshold] = useState(3)
  const [savingSettings, setSavingSettings] = useState(false)

  const fetchSettings = useCallback(async () => {
    try {
      const res = await api.get('/admin/settings')
      if (res.data?.settings?.maxCheatThreshold) {
        setCheatThreshold(res.data.settings.maxCheatThreshold)
      }
    } catch (err) {
      console.warn('Lỗi tải cài đặt:', err.message)
    }
  }, [])

  useEffect(() => {
    fetchUsers()
    fetchAllQuizzes()
    fetchAuditLogs()
    fetchClassrooms()
    fetchSettings()
  }, [fetchUsers, fetchAllQuizzes, fetchAuditLogs, fetchClassrooms, fetchSettings])

  // Toggle user active / suspended
  const handleToggleStatus = async (user) => {
    const newStatus = user.status === 'active' ? 'suspended' : 'active'
    const confirmMsg = newStatus === 'suspended'
      ? `Bạn có chắc chắn muốn KHÓA tài khoản của ${user.name} (${user.email})?`
      : `Bạn có muốn KÍCH HOẠT lại tài khoản của ${user.name}?`
    if (!window.confirm(confirmMsg)) return

    setUpdatingUserId(user.id)
    try {
      await api.patch(`/users/${user.id}/status`, { status: newStatus })
      setActionSuccess(`Đã cập nhật trạng thái của "${user.name}" thành ${newStatus === 'active' ? 'Hoạt động' : 'Tạm khóa'}`)
      fetchUsers()
      setTimeout(() => setActionSuccess(''), 4000)
    } catch (err) {
      setError(err.message || 'Lỗi khi cập nhật trạng thái')
    } finally {
      setUpdatingUserId(null)
    }
  }

  // Change Role
  const handleChangeRole = async (user, newRole) => {
    if (user.role === newRole) return
    if (!window.confirm(`Bạn có chắc muốn đổi vai trò của ${user.name} thành "${newRole.toUpperCase()}"?`)) return

    setUpdatingUserId(user.id)
    try {
      await api.patch(`/users/${user.id}/role`, { role: newRole })
      setActionSuccess(`Đã đổi vai trò của "${user.name}" thành ${newRole}`)
      fetchUsers()
      setTimeout(() => setActionSuccess(''), 4000)
    } catch (err) {
      setError(err.message || 'Lỗi khi cập nhật vai trò')
    } finally {
      setUpdatingUserId(null)
    }
  }

  // Create User
  const handleCreateUser = async (e) => {
    e.preventDefault()
    setCreatingUser(true)
    setError('')
    try {
      await api.post('/users', createUserData)
      setActionSuccess(`Tạo tài khoản ${createUserData.role} (${createUserData.email}) thành công!`)
      setShowCreateUserModal(false)
      setCreateUserData({ name: '', email: '', password: '', role: 'student' })
      fetchUsers()
      setTimeout(() => setActionSuccess(''), 4000)
    } catch (err) {
      setError(err.message || 'Không thể tạo tài khoản')
    } finally {
      setCreatingUser(false)
    }
  }

  // Reset Password
  const handleResetPassword = async (e) => {
    e.preventDefault()
    if (!newPassword || newPassword.length < 6) {
      setError('Mật khẩu mới phải có tối thiểu 6 ký tự')
      return
    }
    setResettingPassword(true)
    try {
      await api.post(`/users/${targetUserForReset.id}/reset-password`, { password: newPassword })
      setActionSuccess(`Đã đặt lại mật khẩu cho "${targetUserForReset.name}" thành công!`)
      setShowResetPasswordModal(false)
      setTargetUserForReset(null)
      setNewPassword('')
      setTimeout(() => setActionSuccess(''), 4000)
    } catch (err) {
      setError(err.message || 'Không thể đặt lại mật khẩu')
    } finally {
      setResettingPassword(false)
    }
  }

  // Create Classroom
  const handleCreateClassroom = async (e) => {
    e.preventDefault()
    setCreatingClass(true)
    try {
      await api.post('/classrooms', createClassData)
      setActionSuccess(`Tạo lớp học "${createClassData.name}" (${createClassData.code}) thành công!`)
      setShowCreateClassModal(false)
      setCreateClassData({ name: '', code: '', description: '' })
      fetchClassrooms()
      setTimeout(() => setActionSuccess(''), 4000)
    } catch (err) {
      setError(err.message || 'Không thể tạo lớp học')
    } finally {
      setCreatingClass(false)
    }
  }

  // Add Student to Classroom
  const handleAddStudentToClass = async (e) => {
    e.preventDefault()
    setAddingStudent(true)
    try {
      const payload = studentInput.includes('@')
        ? { studentEmail: studentInput.trim() }
        : { studentId: studentInput.trim() }
      const res = await api.post(`/classrooms/${targetClassroom.id}/students`, payload)
      setActionSuccess(res.data.message || 'Đã thêm sinh viên vào lớp thành công!')
      setShowAddStudentModal(false)
      setTargetClassroom(null)
      setStudentInput('')
      fetchClassrooms()
      setTimeout(() => setActionSuccess(''), 4000)
    } catch (err) {
      setError(err.message || 'Không thể thêm sinh viên vào lớp')
    } finally {
      setAddingStudent(false)
    }
  }

  // Save Cheat Threshold
  const handleSaveCheatThreshold = async (e) => {
    e.preventDefault()
    setSavingSettings(true)
    try {
      const res = await api.put('/admin/settings/cheat-threshold', { threshold: Number(cheatThreshold) })
      setActionSuccess(res.data.message || 'Cập nhật ngưỡng gian lận thành công!')
      setTimeout(() => setActionSuccess(''), 4000)
    } catch (err) {
      setError(err.message || 'Không thể cập nhật cấu hình')
    } finally {
      setSavingSettings(false)
    }
  }

  const filteredQuizzes = useMemo(() => {
    if (!quizSearch.trim()) return allQuizzes
    const term = quizSearch.toLowerCase()
    return allQuizzes.filter(q =>
      (q.title || '').toLowerCase().includes(term) ||
      (q.category || '').toLowerCase().includes(term) ||
      (q.teacher?.name || '').toLowerCase().includes(term)
    )
  }, [allQuizzes, quizSearch])

  const totalUserPages = Math.ceil(totalUsers / userLimit) || 1
  const totalAuditPages = Math.ceil(totalLogs / auditLimit) || 1

  const navItems = [
    { id: 'users', label: 'Người dùng & Quyền', icon: Users, count: totalUsers },
    { id: 'quizzes', label: 'Đề thi toàn trường', icon: BookOpen, count: allQuizzes.length },
    { id: 'audit', label: 'Nhật ký Kiểm toán', icon: History, count: totalLogs },
    { id: 'classrooms', label: 'Quản lý Lớp học', icon: School, count: classrooms.length },
    { id: 'settings', label: 'Cấu hình Gian lận', icon: Settings }
  ]

  return (
    <div className="dashboard-page mx-auto max-w-[1440px] px-4 py-6 sm:px-6 sm:py-8 animate-fade-in">
      <div className="dashboard-workspace has-sidebar">

        {/* ============================================================== */}
        {/* THANH SIDEBAR ĐIỀU HƯỚNG BÊN TRÁI (LEFT SIDEBAR PATTERN)      */}
        {/* ============================================================== */}
        <aside className="dashboard-sidebar">
          <div>
            <div className="px-3 py-2 mb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-white/40">
                Menu Quản Trị
              </span>
            </div>
            <nav className="dashboard-sidebar-nav" aria-label="Điều hướng quản trị">
              {navItems.map(({ id, label, icon: Icon, count }) => {
                const isActive = activeTab === id
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setActiveTab(id)}
                    className={`dashboard-sidebar-link ${isActive ? 'is-active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <Icon size={18} />
                    <span className="truncate">{label}</span>
                    {count !== undefined && (
                      <span className="dashboard-sidebar-count">{count}</span>
                    )}
                  </button>
                )
              })}
            </nav>

            {/* Quick Actions in Sidebar */}
            <div className="mt-6 pt-4 border-t border-slate-200 dark:border-white/10 px-1 space-y-2">
              <button
                type="button"
                onClick={() => setShowCreateUserModal(true)}
                className="btn-primary text-xs w-full py-2 flex items-center justify-center gap-1.5 rounded-xl shadow-sm"
              >
                <UserPlus size={15} />
                <span>+ Tạo tài khoản</span>
              </button>
              <button
                type="button"
                onClick={() => setShowCreateClassModal(true)}
                className="btn-secondary text-xs w-full py-2 flex items-center justify-center gap-1.5 rounded-xl shadow-sm"
              >
                <School size={15} />
                <span>+ Tạo lớp học</span>
              </button>
            </div>
          </div>

          {/* User profile at bottom of sidebar */}
          <div className="dashboard-sidebar-user">
            <span className="dashboard-sidebar-avatar">
              {(currentUser?.name || 'A').charAt(0).toUpperCase()}
            </span>
            <div className="dashboard-sidebar-user-copy">
              <strong>{currentUser?.name || 'Quản trị viên'}</strong>
              <span>Quản trị viên DUT</span>
            </div>
          </div>
        </aside>

        {/* ============================================================== */}
        {/* VÙNG LÀM VIỆC TRỌNG TÂM (CENTER STAGE MAIN WORKSPACE)         */}
        {/* ============================================================== */}
        <main className="dashboard-main space-y-6">

          {/* Visual Hierarchy: Header Section */}
          <div className="rounded-3xl border border-purple-500/20 bg-gradient-to-r from-purple-500/10 via-brand-500/5 to-transparent p-6 sm:p-8 relative overflow-hidden">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="badge bg-purple-500/15 text-purple-700 dark:text-purple-300 border border-purple-500/30 text-xs font-semibold">
                    🛡️ Trung Tâm Điều Hành & Quản Trị Hệ Thống Toàn Quyền
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold font-display text-slate-900 dark:text-white">
                  Bảng Điều Khiển Quản Trị Viên (Admin)
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-white/60 mt-1 max-w-xl">
                  Điều hành tài khoản thành viên, giám sát đề thi toàn trường, theo dõi nhật ký kiểm toán và thiết lập cấu hình phòng thi.
                </p>
              </div>

              {/* Action Panel: Buttons to quickly trigger administrative tasks (Button Groups Pattern) */}
              <div className="flex items-center gap-2.5 flex-wrap">
                <button
                  onClick={() => setShowCreateUserModal(true)}
                  className="btn-primary text-xs py-2.5 px-3.5 flex items-center gap-1.5 rounded-xl whitespace-nowrap shadow-xs"
                >
                  <UserPlus size={15} />
                  <span>Tạo Người Dùng</span>
                </button>
                <button
                  onClick={() => setShowCreateClassModal(true)}
                  className="btn-secondary text-xs py-2.5 px-3.5 flex items-center gap-1.5 rounded-xl whitespace-nowrap border border-slate-300 dark:border-white/10"
                >
                  <Plus size={15} />
                  <span>Tạo Lớp Học</span>
                </button>
              </div>
            </div>
          </div>

          {/* 4 Summary Metrics (Visual Framework Pattern) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="card p-4 flex items-center gap-3.5 shadow-sm border border-slate-200 dark:border-white/10">
              <div className="w-11 h-11 rounded-2xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold">
                <Users size={20} />
              </div>
              <div>
                <span className="text-[11px] text-slate-500 dark:text-white/50 block font-medium">Tổng người dùng</span>
                <span className="text-2xl font-bold font-display text-slate-900 dark:text-white">{totalUsers}</span>
              </div>
            </div>

            <div className="card p-4 flex items-center gap-3.5 shadow-sm border border-slate-200 dark:border-white/10">
              <div className="w-11 h-11 rounded-2xl bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center font-bold">
                <BookOpen size={20} />
              </div>
              <div>
                <span className="text-[11px] text-slate-500 dark:text-white/50 block font-medium">Đề thi toàn trường</span>
                <span className="text-2xl font-bold font-display text-slate-900 dark:text-white">{allQuizzes.length}</span>
              </div>
            </div>

            <div className="card p-4 flex items-center gap-3.5 shadow-sm border border-slate-200 dark:border-white/10">
              <div className="w-11 h-11 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
                <School size={20} />
              </div>
              <div>
                <span className="text-[11px] text-slate-500 dark:text-white/50 block font-medium">Lớp học hệ thống</span>
                <span className="text-2xl font-bold font-display text-slate-900 dark:text-white">{classrooms.length}</span>
              </div>
            </div>

            <div className="card p-4 flex items-center gap-3.5 shadow-sm border border-slate-200 dark:border-white/10">
              <div className="w-11 h-11 rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold">
                <History size={20} />
              </div>
              <div>
                <span className="text-[11px] text-slate-500 dark:text-white/50 block font-medium">Bản ghi kiểm toán</span>
                <span className="text-2xl font-bold font-display text-amber-600 dark:text-amber-400">{totalLogs}</span>
              </div>
            </div>
          </div>

      {/* Notifications */}
      {actionSuccess && (
        <div className="mb-6 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs flex items-center gap-2">
          <CheckCircle2 size={16} className="text-emerald-500 flex-shrink-0" />
          <span>{actionSuccess}</span>
        </div>
      )}

      {error && (
        <div className="mb-6 p-4 rounded-2xl bg-red-500/10 border border-red-500/25 text-red-700 dark:text-red-300 text-xs flex items-center gap-2">
          <AlertCircle size={16} className="text-red-500 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* TAB 1: USERS LIST & ROLES */}
      {/* ------------------------------------------------------------- */}
      {activeTab === 'users' && (
        <div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-6 p-4 rounded-2xl bg-slate-100/70 dark:bg-white/[0.03] border border-slate-200 dark:border-white/8">
            <div className="relative flex-1 max-w-sm">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-white/40" />
              <input
                type="text"
                placeholder="Tìm người dùng theo tên hoặc email…"
                value={searchUser}
                onChange={e => { setSearchUser(e.target.value); setUserPage(1) }}
                className="input text-xs py-2 pl-9 w-full"
              />
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <select
                value={roleFilter}
                onChange={e => { setRoleFilter(e.target.value); setUserPage(1) }}
                className="input text-xs py-2 cursor-pointer font-medium"
              >
                <option value="">Tất cả vai trò</option>
                <option value="student">Sinh viên (Student)</option>
                <option value="teacher">Giảng viên (Teacher)</option>
                <option value="admin">Quản trị viên (Admin)</option>
              </select>

              <select
                value={statusFilter}
                onChange={e => { setStatusFilter(e.target.value); setUserPage(1) }}
                className="input text-xs py-2 cursor-pointer font-medium"
              >
                <option value="">Tất cả trạng thái</option>
                <option value="active">Hoạt động (Active)</option>
                <option value="suspended">Tạm khóa (Suspended)</option>
              </select>
            </div>
          </div>

          <div className="card p-0 overflow-hidden shadow-sm">
            {usersLoading ? (
              <div className="flex flex-col items-center justify-center py-20 gap-3">
                <Loader2 size={32} className="animate-spin text-purple-500" />
                <p className="text-xs text-slate-500 dark:text-white/40">Đang tải danh sách người dùng…</p>
              </div>
            ) : users.length === 0 ? (
              <div className="text-center py-16">
                <Users size={36} className="text-slate-300 dark:text-white/20 mx-auto mb-2" />
                <p className="text-slate-800 dark:text-white/70 font-semibold text-sm">Không tìm thấy người dùng phù hợp</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 dark:bg-white/5 border-b border-slate-200 dark:border-white/10 text-slate-600 dark:text-white/60 font-semibold uppercase tracking-wider">
                    <tr>
                      <th className="py-3.5 px-4">Người dùng</th>
                      <th className="py-3.5 px-4">Vai trò (Role)</th>
                      <th className="py-3.5 px-4 text-center">Trạng thái</th>
                      <th className="py-3.5 px-4">Ngày tham gia</th>
                      <th className="py-3.5 px-4 text-right">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-white/5">
                    {users.map(u => {
                      const isSelf = String(u.id) === String(currentUser?.id)
                      const isUpdating = updatingUserId === u.id
                      const roleBadge = {
                        admin: { text: 'Quản trị viên', cls: 'bg-purple-500/15 text-purple-600 border-purple-500/30' },
                        teacher: { text: 'Giảng viên', cls: 'bg-blue-500/15 text-blue-600 border-blue-500/30' },
                        student: { text: 'Sinh viên', cls: 'bg-emerald-500/15 text-emerald-600 border-emerald-500/30' }
                      }[u.role] || { text: u.role, cls: 'bg-slate-500/15 text-slate-600' }

                      return (
                        <tr key={u.id} className="hover:bg-slate-50/70 dark:hover:bg-white/[0.02] transition-colors">
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-purple-500/10 text-purple-600 font-bold flex items-center justify-center flex-shrink-0">
                                {u.name ? u.name[0].toUpperCase() : 'U'}
                              </div>
                              <div>
                                <div className="font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                                  <span>{u.name}</span>
                                  {isSelf && <span className="text-[10px] bg-slate-200 dark:bg-white/10 px-1.5 py-0.2 rounded font-medium">Bạn</span>}
                                </div>
                                <div className="text-[11px] text-slate-500 dark:text-white/40 font-mono">{u.email}</div>
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 px-4">
                            {isSelf ? (
                              <span className={`inline-block px-2.5 py-0.5 rounded-full border text-[11px] font-semibold ${roleBadge.cls}`}>
                                {roleBadge.text}
                              </span>
                            ) : (
                              <select
                                value={u.role}
                                onChange={e => handleChangeRole(u, e.target.value)}
                                disabled={isUpdating}
                                className="input text-xs py-1 px-2 cursor-pointer font-medium"
                              >
                                <option value="student">Sinh viên</option>
                                <option value="teacher">Giảng viên</option>
                                <option value="admin">Quản trị viên</option>
                              </select>
                            )}
                          </td>
                          <td className="py-3.5 px-4 text-center">
                            <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                              u.status === 'active'
                                ? 'bg-emerald-500/15 text-emerald-600 border-emerald-500/25'
                                : 'bg-red-500/15 text-red-600 border-red-500/25'
                            }`}>
                              {u.status === 'active' ? 'Hoạt động' : 'Tạm khóa'}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-slate-500 dark:text-white/50 font-mono text-[11px]">
                            {new Date(u.createdAt).toLocaleDateString('vi-VN')}
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() => {
                                  setTargetUserForReset(u)
                                  setNewPassword('')
                                  setShowResetPasswordModal(true)
                                }}
                                className="p-1.5 rounded-lg text-xs font-semibold text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-500/10 inline-flex items-center gap-1"
                                title="Reset mật khẩu"
                              >
                                <KeyRound size={14} />
                                <span className="hidden md:inline">Reset MK</span>
                              </button>
                              {!isSelf && (
                                <button
                                  onClick={() => handleToggleStatus(u)}
                                  disabled={isUpdating}
                                  className={`p-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1 ${
                                    u.status === 'active' ? 'text-red-600 hover:bg-red-50' : 'text-emerald-600 hover:bg-emerald-50'
                                  }`}
                                  title={u.status === 'active' ? 'Khóa tài khoản' : 'Mở khóa'}
                                >
                                  {u.status === 'active' ? <UserX size={14} /> : <UserCheck size={14} />}
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {!usersLoading && totalUserPages > 1 && (
              <div className="p-4 border-t border-slate-200 dark:border-white/10 flex items-center justify-between text-xs">
                <span className="text-slate-500 dark:text-white/40">Trang {userPage} / {totalUserPages}</span>
                <div className="flex items-center gap-1.5">
                  <button onClick={() => setUserPage(p => Math.max(1, p - 1))} disabled={userPage === 1} className="btn-secondary text-xs p-1.5">
                    <ChevronLeft size={16} />
                  </button>
                  <button onClick={() => setUserPage(p => Math.min(totalUserPages, p + 1))} disabled={userPage === totalUserPages} className="btn-secondary text-xs p-1.5">
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* TAB 2: QUẢN LÝ ĐỀ THI TOÀN TRƯỜNG */}
      {/* ------------------------------------------------------------- */}
      {activeTab === 'quizzes' && (
        <div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-6 p-4 rounded-2xl bg-slate-100/70 dark:bg-white/[0.03] border border-slate-200 dark:border-white/8">
            <div className="relative flex-1 max-w-sm">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Tìm đề theo tiêu đề, GV hoặc môn học…"
                value={quizSearch}
                onChange={e => setQuizSearch(e.target.value)}
                className="input text-xs py-2 pl-9 w-full"
              />
            </div>
            <div className="text-xs text-slate-500 dark:text-white/40">
              Tổng số đề trong hệ thống: <strong className="text-slate-900 dark:text-white">{allQuizzes.length}</strong>
            </div>
          </div>

          <div className="card p-0 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-white/5 border-b border-slate-200 dark:border-white/10 text-slate-600 dark:text-white/60 font-semibold uppercase">
                  <tr>
                    <th className="py-3 px-4">Đề thi</th>
                    <th className="py-3 px-4">Môn học</th>
                    <th className="py-3 px-4">Giảng viên tạo</th>
                    <th className="py-3 px-4 text-center">Số câu</th>
                    <th className="py-3 px-4 text-center">Phân loại</th>
                    <th className="py-3 px-4 text-right">Thao tác Admin</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-white/5">
                  {filteredQuizzes.map(quiz => {
                    const qId = quiz.id || quiz._id
                    const isPractice = quiz.quizType === 'practice'
                    return (
                      <tr key={qId} className="hover:bg-slate-50/70 dark:hover:bg-white/[0.02]">
                        <td className="py-3.5 px-4">
                          <div className="font-semibold text-slate-900 dark:text-white">{quiz.title}</div>
                          <div className="text-[11px] text-slate-400">{quiz.description}</div>
                        </td>
                        <td className="py-3.5 px-4 text-slate-600 dark:text-white/70">{quiz.category}</td>
                        <td className="py-3.5 px-4 text-slate-700 dark:text-white/80 font-medium">
                          {quiz.teacher?.name || 'Giảng viên'}
                        </td>
                        <td className="py-3.5 px-4 text-center font-mono font-bold">{quiz.questions?.length || 0}</td>
                        <td className="py-3.5 px-4 text-center">
                          <span className={`badge text-[10px] font-bold ${isPractice ? 'bg-emerald-500/10 text-emerald-600' : 'bg-brand-500/10 text-brand-600'}`}>
                            {isPractice ? 'Ôn tập' : 'Phòng thi'}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            {/* Xem bảng điểm bài nộp */}
                            <button
                              onClick={() => setSubmissionsQuiz(quiz)}
                              className="btn-secondary text-xs py-1 px-2.5 inline-flex items-center gap-1 text-brand-600"
                              title="Xem kết quả bài nộp & can thiệp sửa điểm"
                            >
                              <BarChart2 size={13} />
                              <span>Điểm số</span>
                            </button>

                            {/* Xóa đề vi phạm (Safe Exploration) */}
                            <button
                              onClick={() => handleDeleteQuiz(quiz)}
                              className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10"
                              title="Xóa đề thi vi phạm quy chế"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* TAB 3: AUDIT LOGS */}
      {/* ------------------------------------------------------------- */}
      {activeTab === 'audit' && (
        <div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-6 p-4 rounded-2xl bg-slate-100/70 dark:bg-white/[0.03] border border-slate-200 dark:border-white/8">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-600 dark:text-white/70">Lọc theo hành vi:</span>
              <select
                value={auditActionFilter}
                onChange={e => { setAuditActionFilter(e.target.value); setAuditPage(1) }}
                className="input text-xs py-2 cursor-pointer font-medium"
              >
                <option value="">Tất cả hoạt động</option>
                <option value="UPDATE_SCORE">Sửa điểm thi (UPDATE_SCORE)</option>
                <option value="DISQUALIFY_QUIZ">Hủy bài thi gian lận (DISQUALIFY_QUIZ)</option>
                <option value="RESET_PASSWORD">Reset mật khẩu (RESET_PASSWORD)</option>
                <option value="CREATE_USER">Tạo người dùng mới (CREATE_USER)</option>
                <option value="LOCK_USER">Khóa tài khoản (LOCK_USER)</option>
                <option value="UPDATE_ROLE">Đổi vai trò RBAC (UPDATE_ROLE)</option>
                <option value="UPDATE_CHEAT_THRESHOLD">Đổi ngưỡng gian lận (UPDATE_CHEAT_THRESHOLD)</option>
              </select>
            </div>
            <button onClick={fetchAuditLogs} className="btn-secondary text-xs py-2 px-3 flex items-center gap-1.5">
              <RefreshCw size={14} className={auditLoading ? 'animate-spin' : ''} />
              <span>Làm mới nhật ký</span>
            </button>
          </div>

          <div className="card p-0 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-white/5 border-b border-slate-200 dark:border-white/10 text-slate-600 dark:text-white/60 font-semibold uppercase">
                  <tr>
                    <th className="py-3 px-4">Thời gian</th>
                    <th className="py-3 px-4">Người thực hiện</th>
                    <th className="py-3 px-4">Hành vi</th>
                    <th className="py-3 px-4">Đối tượng</th>
                    <th className="py-3 px-4">Chi tiết thay đổi</th>
                    <th className="py-3 px-4 text-right">IP</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-white/5">
                  {auditLogs.map(log => (
                    <tr key={log.id} className="hover:bg-slate-50/70 dark:hover:bg-white/[0.02]">
                      <td className="py-3.5 px-4 font-mono text-[11px] text-slate-500 whitespace-nowrap">
                        {new Date(log.created_at).toLocaleString('vi-VN')}
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-slate-900 dark:text-white">{log.user_name}</div>
                        <div className="text-[10px] text-slate-400 font-mono">Vai trò: {log.user_role}</div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="badge text-[10px] font-mono font-bold bg-amber-500/15 text-amber-700 border-amber-500/30">
                          {log.action}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-medium">{log.target_type}</td>
                      <td className="py-3.5 px-4 max-w-xs font-mono text-[11px] truncate">
                        {typeof log.details === 'object' ? JSON.stringify(log.details) : String(log.details || '-')}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono text-[11px] text-slate-400">
                        {log.ip_address || '127.0.0.1'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {!auditLoading && totalAuditPages > 1 && (
              <div className="p-4 border-t border-slate-200 dark:border-white/10 flex items-center justify-between text-xs">
                <span className="text-slate-500">Trang {auditPage} / {totalAuditPages}</span>
                <div className="flex items-center gap-1.5">
                  <button onClick={() => setAuditPage(p => Math.max(1, p - 1))} disabled={auditPage === 1} className="btn-secondary text-xs p-1.5">
                    <ChevronLeft size={16} />
                  </button>
                  <button onClick={() => setAuditPage(p => Math.min(totalAuditPages, p + 1))} disabled={auditPage === totalAuditPages} className="btn-secondary text-xs p-1.5">
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* TAB 4: QUẢN LÝ LỚP HỌC */}
      {/* ------------------------------------------------------------- */}
      {activeTab === 'classrooms' && (
        <div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {classrooms.map(c => (
              <div key={c.id} className="card p-5 border border-slate-200 dark:border-white/10 hover:border-blue-500/40 transition-colors shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="badge bg-blue-500/10 text-blue-600 dark:text-blue-400 font-mono font-bold text-xs border border-blue-500/20">
                      {c.code}
                    </span>
                    <span className="text-[11px] text-slate-400 font-mono">
                      {c.student_count || 0} sinh viên
                    </span>
                  </div>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white mb-1.5">{c.name}</h3>
                  <p className="text-xs text-slate-500 dark:text-white/50 line-clamp-2 mb-4">{c.description || 'Chưa có mô tả.'}</p>
                </div>
                <div className="pt-3.5 border-t border-slate-200 dark:border-white/5 flex items-center justify-between text-xs">
                  <span className="text-[11px] text-slate-500">GV: <strong className="text-slate-700 dark:text-white/70">{c.teacher_name}</strong></span>
                  <button
                    onClick={() => { setTargetClassroom(c); setStudentInput(''); setShowAddStudentModal(true) }}
                    className="btn-secondary text-xs py-1 px-2.5 flex items-center gap-1 text-blue-600"
                  >
                    <UserPlus size={12} />
                    <span>Thêm SV</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* TAB 5: CẤU HÌNH GIAN LẬN */}
      {/* ------------------------------------------------------------- */}
      {activeTab === 'settings' && (
        <div className="max-w-2xl card p-6 border border-slate-200 dark:border-white/10">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-600">
              <AlertTriangle size={24} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Thiết Lập Ngưỡng Gian Lận Mặc Định (Chỉ Admin)</h2>
              <p className="text-xs text-slate-500">Số lần rời tab tối đa cho phép trước khi tự động khóa bài thi.</p>
            </div>
          </div>
          <form onSubmit={handleSaveCheatThreshold} className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold mb-1">Số lần rời tab tối đa (1 - 20 lần)</label>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  min="1"
                  max="20"
                  value={cheatThreshold}
                  onChange={e => setCheatThreshold(e.target.value)}
                  className="input py-2 w-32 font-mono font-bold text-sm"
                  required
                />
                <span className="text-slate-500">lần (Mặc định: 3 lần)</span>
              </div>
            </div>
            <button type="submit" disabled={savingSettings} className="btn-primary text-xs py-2 px-4 inline-flex items-center gap-2">
              {savingSettings && <Loader2 size={14} className="animate-spin" />}
              <span>Lưu Cấu Hình</span>
            </button>
          </form>
        </div>
      )}

      {/* MODAL: TẠO NGƯỜI DÙNG */}
      {showCreateUserModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="card w-full max-w-md p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <UserPlus size={16} className="text-purple-500" /> Tạo Tài Khoản Mới
              </h3>
              <button onClick={() => setShowCreateUserModal(false)}><X size={18} /></button>
            </div>
            <form onSubmit={handleCreateUser} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold mb-1">Họ tên <span className="text-red-500">*</span></label>
                <input type="text" required value={createUserData.name} onChange={e => setCreateUserData({ ...createUserData, name: e.target.value })} className="input w-full py-2" />
              </div>
              <div>
                <label className="block font-semibold mb-1">Email <span className="text-red-500">*</span></label>
                <input type="email" required value={createUserData.email} onChange={e => setCreateUserData({ ...createUserData, email: e.target.value })} className="input w-full py-2" />
              </div>
              <div>
                <label className="block font-semibold mb-1">Mật khẩu khởi tạo <span className="text-red-500">*</span></label>
                <input type="password" required minLength={6} value={createUserData.password} onChange={e => setCreateUserData({ ...createUserData, password: e.target.value })} className="input w-full py-2" />
              </div>
              <div>
                <label className="block font-semibold mb-1">Vai trò</label>
                <select value={createUserData.role} onChange={e => setCreateUserData({ ...createUserData, role: e.target.value })} className="input w-full py-2">
                  <option value="student">Sinh viên</option>
                  <option value="teacher">Giảng viên</option>
                  <option value="admin">Quản trị viên</option>
                </select>
              </div>
              <div className="pt-2 flex justify-end gap-2 border-t">
                <button type="button" onClick={() => setShowCreateUserModal(false)} className="btn-secondary py-1.5 px-3">Hủy</button>
                <button type="submit" disabled={creatingUser} className="btn-primary py-1.5 px-4">Tạo Tài Khoản</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: RESET PASSWORD */}
      {showResetPasswordModal && targetUserForReset && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="card w-full max-w-sm p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 shadow-2xl">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <KeyRound size={16} className="text-amber-500" /> Đặt Lại Mật Khẩu
              </h3>
              <button onClick={() => setShowResetPasswordModal(false)}><X size={18} /></button>
            </div>
            <p className="text-xs text-slate-600 dark:text-white/60 mb-3">Đặt lại mật khẩu cho <strong>{targetUserForReset.name}</strong> ({targetUserForReset.email})</p>
            <form onSubmit={handleResetPassword} className="space-y-3 text-xs">
              <input type="password" required minLength={6} placeholder="Nhập mật khẩu mới..." value={newPassword} onChange={e => setNewPassword(e.target.value)} className="input w-full py-2" />
              <div className="pt-2 flex justify-end gap-2 border-t">
                <button type="button" onClick={() => setShowResetPasswordModal(false)} className="btn-secondary py-1.5 px-3">Hủy</button>
                <button type="submit" disabled={resettingPassword} className="btn-primary py-1.5 px-4">Xác Nhận Đổi</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: TẠO LỚP HỌC */}
      {showCreateClassModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="card w-full max-w-md p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <School size={16} className="text-blue-500" /> Tạo Lớp Học Mới
              </h3>
              <button onClick={() => setShowCreateClassModal(false)}><X size={18} /></button>
            </div>
            <form onSubmit={handleCreateClassroom} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold mb-1">Tên lớp <span className="text-red-500">*</span></label>
                <input type="text" required placeholder="Ví dụ: Công nghệ phần mềm - K21" value={createClassData.name} onChange={e => setCreateClassData({ ...createClassData, name: e.target.value })} className="input w-full py-2" />
              </div>
              <div>
                <label className="block font-semibold mb-1">Mã lớp <span className="text-red-500">*</span></label>
                <input type="text" required placeholder="CNPM-K21-01" value={createClassData.code} onChange={e => setCreateClassData({ ...createClassData, code: e.target.value.toUpperCase() })} className="input w-full py-2 font-mono uppercase" />
              </div>
              <div>
                <label className="block font-semibold mb-1">Mô tả</label>
                <textarea rows={2} value={createClassData.description} onChange={e => setCreateClassData({ ...createClassData, description: e.target.value })} className="input w-full py-2" />
              </div>
              <div className="pt-2 flex justify-end gap-2 border-t">
                <button type="button" onClick={() => setShowCreateClassModal(false)} className="btn-secondary py-1.5 px-3">Hủy</button>
                <button type="submit" disabled={creatingClass} className="btn-primary py-1.5 px-4">Tạo Lớp</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: THÊM SINH VIÊN VÀO LỚP */}
      {showAddStudentModal && targetClassroom && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="card w-full max-w-sm p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 shadow-2xl">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <UserPlus size={16} className="text-blue-500" /> Thêm Sinh Viên Vào Lớp
              </h3>
              <button onClick={() => setShowAddStudentModal(false)}><X size={18} /></button>
            </div>
            <p className="text-xs text-slate-600 dark:text-white/60 mb-3">Lớp: <strong>{targetClassroom.name}</strong> ({targetClassroom.code})</p>
            <form onSubmit={handleAddStudentToClass} className="space-y-3 text-xs">
              <input type="text" required placeholder="Email sinh viên..." value={studentInput} onChange={e => setStudentInput(e.target.value)} className="input w-full py-2" />
              <div className="pt-2 flex justify-end gap-2 border-t">
                <button type="button" onClick={() => setShowAddStudentModal(false)} className="btn-secondary py-1.5 px-3">Hủy</button>
                <button type="submit" disabled={addingStudent} className="btn-primary py-1.5 px-4">Thêm Vào Lớp</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Submissions Modal */}
      {submissionsQuiz && (
        <QuizSubmissionsModal quiz={submissionsQuiz} onClose={() => setSubmissionsQuiz(null)} />
      )}

        </main>
      </div>
    </div>
  )
}

