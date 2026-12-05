import { useState, useEffect, useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import api from '../api'
import { useAuth } from '../context/AuthContext'
import Breadcrumbs from '../components/Breadcrumbs'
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
  FileText,
  AlertTriangle,
  X,
  UserPlus
} from 'lucide-react'

export default function AdminUsers({ isEmbedded = false, initialTab = null }) {
  const { user: currentUser } = useAuth()
  const [searchParams] = useSearchParams()
  const requestedTab = initialTab || searchParams.get('tab')

  // Active Tab: 'users' | 'audit' | 'settings' | 'classrooms'
  const [activeTab, setActiveTab] = useState(() =>
    ['users', 'audit', 'settings', 'classrooms'].includes(requestedTab) ? requestedTab : 'users'
  )

  useEffect(() => {
    if (initialTab && ['users', 'audit', 'settings', 'classrooms'].includes(initialTab)) {
      setActiveTab(initialTab)
    }
  }, [initialTab])

  // Common notification state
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
      setError(err.message || 'Không thể nạp danh sách người dùng')
    } finally {
      setUsersLoading(false)
    }
  }, [userPage, searchUser, roleFilter, statusFilter])

  useEffect(() => {
    if (activeTab === 'users') {
      fetchUsers()
    }
  }, [activeTab, fetchUsers])

  const handleToggleStatus = async (user) => {
    const newStatus = user.status === 'active' ? 'suspended' : 'active'
    const confirmMsg = newStatus === 'suspended'
      ? `Bạn có chắc chắn muốn KHÓA tài khoản của ${user.name} (${user.email})?`
      : `Bạn có muốn KÍCH HOẠT lại tài khoản của ${user.name}?`

    if (!window.confirm(confirmMsg)) return

    setUpdatingUserId(user.id)
    setActionSuccess('')
    setError('')
    try {
      await api.patch(`/users/${user.id}/status`, { status: newStatus })
      setActionSuccess(`Đã cập nhật trạng thái người dùng "${user.name}" thành ${newStatus === 'active' ? 'Hoạt động' : 'Tạm khóa'}`)
      fetchUsers()
      setTimeout(() => setActionSuccess(''), 4000)
    } catch (err) {
      setError(err.message || 'Lỗi khi cập nhật trạng thái người dùng')
    } finally {
      setUpdatingUserId(null)
    }
  }

  const handleChangeRole = async (user, newRole) => {
    if (user.role === newRole) return
    const confirmMsg = `Bạn có chắc muốn đổi vai trò của ${user.name} thành "${newRole.toUpperCase()}"?`
    if (!window.confirm(confirmMsg)) return

    setUpdatingUserId(user.id)
    setActionSuccess('')
    setError('')
    try {
      await api.patch(`/users/${user.id}/role`, { role: newRole })
      setActionSuccess(`Đã đổi vai trò của "${user.name}" thành ${newRole}`)
      fetchUsers()
      setTimeout(() => setActionSuccess(''), 4000)
    } catch (err) {
      setError(err.message || 'Lỗi khi cập nhật vai trò người dùng')
    } finally {
      setUpdatingUserId(null)
    }
  }

  const handleCreateUser = async (e) => {
    e.preventDefault()
    if (!createUserData.name || !createUserData.email || !createUserData.password) {
      setError('Vui lòng nhập đầy đủ họ tên, email và mật khẩu')
      return
    }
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
      setError(err.message || 'Không thể tạo tài khoản người dùng')
    } finally {
      setCreatingUser(false)
    }
  }

  const handleResetPassword = async (e) => {
    e.preventDefault()
    if (!newPassword || newPassword.length < 6) {
      setError('Mật khẩu mới phải có tối thiểu 6 ký tự')
      return
    }
    setResettingPassword(true)
    setError('')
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

  // -------------------------------------------------------------
  // TAB 2: AUDIT LOGS STATE & ACTIONS
  // -------------------------------------------------------------
  const [auditLogs, setAuditLogs] = useState([])
  const [totalLogs, setTotalLogs] = useState(0)
  const [auditLoading, setAuditLoading] = useState(false)
  const [auditActionFilter, setAuditActionFilter] = useState('')
  const [auditPage, setAuditPage] = useState(1)
  const auditLimit = 20

  const fetchAuditLogs = useCallback(async () => {
    setAuditLoading(true)
    setError('')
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
      setError(err.message || 'Không thể nạp nhật ký kiểm toán')
    } finally {
      setAuditLoading(false)
    }
  }, [auditPage, auditActionFilter])

  useEffect(() => {
    if (activeTab === 'audit') {
      fetchAuditLogs()
    }
  }, [activeTab, fetchAuditLogs])

  // -------------------------------------------------------------
  // Tab cấu hình ngưỡng giám sát gian lận.
  // -------------------------------------------------------------
  const [cheatThreshold, setCheatThreshold] = useState(3)
  const [settingsLoading, setSettingsLoading] = useState(false)
  const [savingSettings, setSavingSettings] = useState(false)

  const fetchSettings = useCallback(async () => {
    setSettingsLoading(true)
    setError('')
    try {
      const res = await api.get('/admin/settings')
      if (res.data?.settings?.maxCheatThreshold) {
        setCheatThreshold(res.data.settings.maxCheatThreshold)
      }
    } catch (err) {
      setError(err.message || 'Không thể nạp cấu hình hệ thống')
    } finally {
      setSettingsLoading(false)
    }
  }, [])

  useEffect(() => {
    if (activeTab === 'settings') {
      fetchSettings()
    }
  }, [activeTab, fetchSettings])

  const handleSaveCheatThreshold = async (e) => {
    e.preventDefault()
    setSavingSettings(true)
    setError('')
    try {
      const res = await api.put('/admin/settings/cheat-threshold', { threshold: Number(cheatThreshold) })
      setActionSuccess(res.data.message || 'Cập nhật ngưỡng gian lận thành công!')
      setTimeout(() => setActionSuccess(''), 4000)
    } catch (err) {
      setError(err.message || 'Không thể cập nhật cấu hình gian lận')
    } finally {
      setSavingSettings(false)
    }
  }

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
    setError('')
    try {
      const res = await api.get('/classrooms')
      setClassrooms(res.data.data || [])
    } catch (err) {
      setError(err.message || 'Không thể nạp danh sách lớp học')
    } finally {
      setClassesLoading(false)
    }
  }, [])

  useEffect(() => {
    if (activeTab === 'classrooms') {
      fetchClassrooms()
    }
  }, [activeTab, fetchClassrooms])

  const handleCreateClassroom = async (e) => {
    e.preventDefault()
    if (!createClassData.name || !createClassData.code) {
      setError('Tên lớp và mã lớp là bắt buộc')
      return
    }
    setCreatingClass(true)
    setError('')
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

  const handleAddStudentToClass = async (e) => {
    e.preventDefault()
    if (!studentInput.trim()) {
      setError('Vui lòng nhập Email hoặc ID của sinh viên')
      return
    }
    setAddingStudent(true)
    setError('')
    try {
      const payload = studentInput.includes('@')
        ? { studentEmail: studentInput.trim() }
        : { studentCode: studentInput.trim(), studentId: studentInput.trim() }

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

  const totalUserPages = Math.ceil(totalUsers / userLimit) || 1
  const totalAuditPages = Math.ceil(totalLogs / auditLimit) || 1

  return (
    <div className={isEmbedded ? "w-full pb-8 animate-fade-in" : "mx-auto max-w-[1160px] px-4 py-8 sm:px-6"}>
      {!isEmbedded && (
        <Breadcrumbs
          items={[
            { label: 'Trang chủ', to: '/dashboard' },
            { label: 'Trung tâm quản trị Admin', current: true }
          ]}
        />
      )}
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="badge bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-300 font-semibold">
              Quản trị hệ thống
            </span>
            {isEmbedded && (
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                Toàn quyền quản trị
              </span>
            )}
          </div>
          <h1 className={isEmbedded ? "text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white" : "text-3xl font-bold sm:text-4xl"}>
            Trung tâm quản trị
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
            Quản lý tài khoản, phân quyền vai trò, cấu hình hệ thống, nhật ký kiểm toán và lớp học toàn trường.
          </p>
        </div>

        {/* Action button based on tab */}
        {activeTab === 'users' && (
          <button
            onClick={() => setShowCreateUserModal(true)}
            className="btn-primary text-xs py-2.5 px-4 flex items-center gap-2 self-start sm:self-auto"
          >
            <UserPlus size={16} />
            <span>Tạo tài khoản</span>
          </button>
        )}
        {activeTab === 'classrooms' && (
          <button
            onClick={() => setShowCreateClassModal(true)}
            className="btn-primary text-xs py-2.5 px-4 flex items-center gap-2 self-start sm:self-auto"
          >
            <Plus size={16} />
            <span>Tạo lớp học</span>
          </button>
        )}
      </div>

      {/* Tabs Navigation */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-white/10 mb-6 overflow-x-auto pb-1">
        <button
          onClick={() => setActiveTab('users')}
          className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-t-xl transition-all border-b-2 whitespace-nowrap ${
            activeTab === 'users'
              ? 'border-brand-500 text-brand-600 dark:text-brand-400 bg-brand-500/5'
              : 'border-transparent text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Users size={16} />
          <span>Người dùng và phân quyền</span>
          <span className="ml-1 px-2 py-0.5 rounded-full text-[10px] bg-slate-200 dark:bg-white/10">
            {totalUsers}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('audit')}
          className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-t-xl transition-all border-b-2 whitespace-nowrap ${
            activeTab === 'audit'
              ? 'border-brand-500 text-brand-600 dark:text-brand-400 bg-brand-500/5'
              : 'border-transparent text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <History size={16} />
          <span>Nhật ký kiểm toán</span>
        </button>

        <button
          onClick={() => setActiveTab('settings')}
          className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-t-xl transition-all border-b-2 whitespace-nowrap ${
            activeTab === 'settings'
              ? 'border-brand-500 text-brand-600 dark:text-brand-400 bg-brand-500/5'
              : 'border-transparent text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Settings size={16} />
          <span>Giám sát gian lận</span>
        </button>

        <button
          onClick={() => setActiveTab('classrooms')}
          className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-t-xl transition-all border-b-2 whitespace-nowrap ${
            activeTab === 'classrooms'
              ? 'border-brand-500 text-brand-600 dark:text-brand-400 bg-brand-500/5'
              : 'border-transparent text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <School size={16} />
          <span>Quản lý lớp học</span>
        </button>
      </div>

      {/* Notifications */}
      {actionSuccess && (
        <div className="mb-6 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 size={16} className="text-emerald-500 flex-shrink-0" />
          <span>{actionSuccess}</span>
        </div>
      )}

      {error && (
        <div className="mb-6 p-4 rounded-2xl bg-red-500/10 border border-red-500/25 text-red-700 dark:text-red-300 text-xs flex items-center gap-2 animate-fadeIn">
          <AlertCircle size={16} className="text-red-500 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* TAB 1: USERS LIST */}
      {/* ------------------------------------------------------------- */}
      {activeTab === 'users' && (
        <div>
          {/* Filters */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-6 p-4 rounded-2xl bg-slate-100/70 dark:bg-white/[0.03] border border-slate-200 dark:border-white/8">
            <div className="relative flex-1 max-w-sm">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-white/40" />
              <input
                type="text"
                placeholder="Tìm theo tên hoặc email…"
                value={searchUser}
                onChange={e => {
                  setSearchUser(e.target.value)
                  setUserPage(1)
                }}
                className="input text-xs py-2 pl-9 w-full"
              />
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <select
                value={roleFilter}
                onChange={e => {
                  setRoleFilter(e.target.value)
                  setUserPage(1)
                }}
                className="input text-xs py-2 cursor-pointer"
              >
                <option value="">Tất cả vai trò</option>
                <option value="student">Sinh viên (Student)</option>
                <option value="teacher">Giảng viên (Teacher)</option>
                <option value="admin">Quản trị viên (Admin)</option>
              </select>

              <select
                value={statusFilter}
                onChange={e => {
                  setStatusFilter(e.target.value)
                  setUserPage(1)
                }}
                className="input text-xs py-2 cursor-pointer"
              >
                <option value="">Tất cả trạng thái</option>
                <option value="active">Hoạt động (Active)</option>
                <option value="suspended">Tạm khóa (Suspended)</option>
              </select>
            </div>
          </div>

          {/* Users Table */}
          <div className="card p-0 overflow-hidden shadow-sm">
            {usersLoading ? (
              <div className="flex flex-col items-center justify-center py-20 gap-3">
                <Loader2 size={32} className="animate-spin text-brand-500" />
                <p className="text-xs text-slate-500 dark:text-white/40">Đang tải danh sách người dùng…</p>
              </div>
            ) : users.length === 0 ? (
              <div className="text-center py-16">
                <Users size={36} className="text-slate-300 dark:text-white/20 mx-auto mb-2" />
                <p className="text-slate-800 dark:text-white/70 font-semibold text-sm">Không tìm thấy người dùng phù hợp</p>
                <p className="text-slate-500 dark:text-white/40 text-xs mt-1">Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 dark:bg-white/5 border-b border-slate-200 dark:border-white/10 text-slate-600 dark:text-white/60 font-semibold uppercase tracking-wider">
                    <tr>
                      <th className="py-3.5 px-4">Người dùng</th>
                      <th className="py-3.5 px-4">Vai trò</th>
                      <th className="py-3.5 px-4 text-center">Trạng thái</th>
                      <th className="py-3.5 px-4">Ngày đăng ký</th>
                      <th className="py-3.5 px-4 text-right">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-white/5">
                    {users.map(u => {
                      const isSelf = String(u.id) === String(currentUser?.id)
                      const isUpdating = updatingUserId === u.id

                      const roleBadge = {
                        admin: { text: 'Quản trị viên', cls: 'bg-purple-500/15 text-purple-600 dark:text-purple-400 border-purple-500/30' },
                        teacher: { text: 'Giảng viên', cls: 'bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30' },
                        student: { text: 'Sinh viên', cls: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30' }
                      }[u.role] || { text: u.role, cls: 'bg-slate-500/15 text-slate-600' }

                      return (
                        <tr key={u.id} className="hover:bg-slate-50/70 dark:hover:bg-white/[0.02] transition-colors">
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-600 dark:text-brand-400 flex items-center justify-center font-bold text-xs flex-shrink-0">
                                {u.name ? u.name[0].toUpperCase() : 'U'}
                              </div>
                              <div>
                                <div className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                                  <span>{u.name}</span>
                                  {isSelf && (
                                    <span className="text-[10px] bg-slate-200 dark:bg-white/10 text-slate-700 dark:text-white/70 px-1.5 py-0.2 rounded font-medium">
                                      Bạn
                                    </span>
                                  )}
                                </div>
                                <div className="text-[11px] text-slate-500 dark:text-white/40 font-mono mt-0.5">
                                  {u.email}
                                </div>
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
                                title="Thay đổi vai trò người dùng"
                              >
                                <option value="student">Sinh viên</option>
                                <option value="teacher">Giảng viên</option>
                                <option value="admin">Quản trị viên</option>
                              </select>
                            )}
                          </td>

                          <td className="py-3.5 px-4 text-center">
                            <span
                              className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                                u.status === 'active'
                                  ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/25'
                                  : 'bg-red-500/15 text-red-600 dark:text-red-400 border-red-500/25'
                              }`}
                            >
                              {u.status === 'active' ? 'Hoạt động' : 'Tạm khóa'}
                            </span>
                          </td>

                          <td className="py-3.5 px-4 text-slate-500 dark:text-white/50 font-mono text-[11px]">
                            {new Date(u.createdAt).toLocaleDateString('vi-VN')}
                          </td>

                          <td className="py-3.5 px-4 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              {/* Reset Password Button */}
                              <button
                                onClick={() => {
                                  setTargetUserForReset(u)
                                  setNewPassword('')
                                  setShowResetPasswordModal(true)
                                }}
                                className="p-1.5 rounded-lg text-xs font-semibold text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-500/10 transition-colors inline-flex items-center gap-1"
                                title="Đặt lại mật khẩu cho người dùng này"
                              >
                                <KeyRound size={14} />
                                <span className="hidden md:inline">Reset MK</span>
                              </button>

                              {/* Toggle Status Button */}
                              {!isSelf && (
                                <button
                                  onClick={() => handleToggleStatus(u)}
                                  disabled={isUpdating}
                                  className={`p-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1 transition-colors ${
                                    u.status === 'active'
                                      ? 'text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10'
                                      : 'text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-500/10'
                                  }`}
                                  title={u.status === 'active' ? 'Khóa tài khoản' : 'Kích hoạt lại tài khoản'}
                                >
                                  {isUpdating ? (
                                    <Loader2 size={14} className="animate-spin" />
                                  ) : u.status === 'active' ? (
                                    <>
                                      <UserX size={14} />
                                      <span className="hidden md:inline">Khóa</span>
                                    </>
                                  ) : (
                                    <>
                                      <UserCheck size={14} />
                                      <span className="hidden md:inline">Mở</span>
                                    </>
                                  )}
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

            {/* Pagination */}
            {!usersLoading && totalUserPages > 1 && (
              <div className="p-4 border-t border-slate-200 dark:border-white/10 flex items-center justify-between">
                <span className="text-xs text-slate-500 dark:text-white/40">
                  Trang {userPage} / {totalUserPages} (Tổng {totalUsers} tài khoản)
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setUserPage(p => Math.max(1, p - 1))}
                    disabled={userPage === 1}
                    className="btn-secondary text-xs p-1.5 disabled:opacity-40"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    onClick={() => setUserPage(p => Math.min(totalUserPages, p + 1))}
                    disabled={userPage === totalUserPages}
                    className="btn-secondary text-xs p-1.5 disabled:opacity-40"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* TAB 2: AUDIT LOGS */}
      {/* ------------------------------------------------------------- */}
      {activeTab === 'audit' && (
        <div>
          {/* Audit Ribbon */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-6 p-4 rounded-2xl bg-slate-100/70 dark:bg-white/[0.03] border border-slate-200 dark:border-white/8">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-600 dark:text-white/70">Lọc theo hành vi:</span>
              <select
                value={auditActionFilter}
                onChange={e => {
                  setAuditActionFilter(e.target.value)
                  setAuditPage(1)
                }}
                className="input text-xs py-2 cursor-pointer"
              >
                <option value="">Tất cả hoạt động</option>
                <option value="EXAM_VIOLATION">Cảnh báo rời tab phòng thi (EXAM_VIOLATION)</option>
                <option value="AUTO_DISQUALIFY_EXAM">Đình chỉ thi tự động (AUTO_DISQUALIFY_EXAM)</option>
                <option value="INVALIDATE_RESULT">Hủy bài thi gian lận (INVALIDATE_RESULT)</option>
                <option value="UPDATE_SCORE">Sửa điểm thi phúc khảo (UPDATE_SCORE)</option>
                <option value="RESET_PASSWORD">Đặt lại mật khẩu (RESET_PASSWORD)</option>
                <option value="CREATE_TEACHER_ACCOUNT">Tạo tài khoản Giảng viên (CREATE_TEACHER_ACCOUNT)</option>
                <option value="CREATE_STUDENT_ACCOUNT">Tạo tài khoản Sinh viên (CREATE_STUDENT_ACCOUNT)</option>
                <option value="LOCK_USER">Khóa tài khoản (LOCK_USER)</option>
                <option value="ACTIVATE_USER">Mở khóa tài khoản (ACTIVATE_USER)</option>
                <option value="CHANGE_USER_ROLE">Đổi vai trò RBAC (CHANGE_USER_ROLE)</option>
                <option value="UPDATE_CHEAT_THRESHOLD">Đổi ngưỡng gian lận (UPDATE_CHEAT_THRESHOLD)</option>
                <option value="CREATE_CLASSROOM">Tạo lớp học phần (CREATE_CLASSROOM)</option>
              </select>
            </div>

            <button
              onClick={fetchAuditLogs}
              disabled={auditLoading}
              className="btn-secondary text-xs py-2 px-3 flex items-center gap-1.5 self-start sm:self-auto"
            >
              <RefreshCw size={14} className={auditLoading ? 'animate-spin' : ''} />
              <span>Làm mới nhật ký</span>
            </button>
          </div>

          {/* Audit Table */}
          <div className="card p-0 overflow-hidden shadow-sm">
            {auditLoading ? (
              <div className="flex flex-col items-center justify-center py-20 gap-3">
                <Loader2 size={32} className="animate-spin text-purple-500" />
                <p className="text-xs text-slate-500 dark:text-white/40">Đang tải nhật ký kiểm toán…</p>
              </div>
            ) : auditLogs.length === 0 ? (
              <div className="text-center py-16">
                <History size={36} className="text-slate-300 dark:text-white/20 mx-auto mb-2" />
                <p className="text-slate-800 dark:text-white/70 font-semibold text-sm">Chưa ghi nhận nhật ký nào</p>
                <p className="text-slate-500 dark:text-white/40 text-xs mt-1">Các thao tác quan trọng sẽ được lưu vết tự động tại đây</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 dark:bg-white/5 border-b border-slate-200 dark:border-white/10 text-slate-600 dark:text-white/60 font-semibold uppercase tracking-wider">
                    <tr>
                      <th className="py-3.5 px-4">Thời gian</th>
                      <th className="py-3.5 px-4">Người thực hiện</th>
                      <th className="py-3.5 px-4">Hành vi</th>
                      <th className="py-3.5 px-4">Đối tượng</th>
                      <th className="py-3.5 px-4">Chi tiết thay đổi</th>
                      <th className="py-3.5 px-4 text-right">Địa chỉ IP</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-white/5">
                    {auditLogs.map(log => {
                      const actionBadge = {
                        EXAM_VIOLATION: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
                        AUTO_DISQUALIFY_EXAM: 'bg-red-500/15 text-red-700 dark:text-red-300 border-red-500/30',
                        INVALIDATE_RESULT: 'bg-red-500/15 text-red-700 dark:text-red-300 border-red-500/30',
                        UPDATE_SCORE: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
                        DISQUALIFY_QUIZ: 'bg-red-500/15 text-red-700 dark:text-red-300 border-red-500/30',
                        RESET_PASSWORD: 'bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30',
                        CREATE_TEACHER_ACCOUNT: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
                        CREATE_STUDENT_ACCOUNT: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
                        CREATE_USER: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
                        LOCK_USER: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30',
                        ACTIVATE_USER: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
                        CHANGE_USER_ROLE: 'bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/30',
                        UPDATE_ROLE: 'bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/30'
                      }[log.action] || 'bg-slate-500/15 text-slate-700 dark:text-slate-300 border-slate-500/30'

                      return (
                        <tr key={log.id} className="hover:bg-slate-50/70 dark:hover:bg-white/[0.02] transition-colors">
                          <td className="py-3.5 px-4 font-mono text-[11px] text-slate-500 dark:text-white/50 whitespace-nowrap">
                            {new Date(log.created_at).toLocaleString('vi-VN')}
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="font-semibold text-slate-900 dark:text-white">
                              {log.user_name}
                            </div>
                            <div className="text-[10px] text-slate-500 dark:text-white/40 font-mono">
                              Vai trò: {log.user_role}
                            </div>
                          </td>
                          <td className="py-3.5 px-4">
                            <span className={`inline-block px-2 py-0.5 rounded-full border text-[10px] font-mono font-bold ${actionBadge}`}>
                              {log.action}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-slate-600 dark:text-white/70">
                            <span className="font-medium">{log.target_type}</span>
                            {log.target_id && (
                              <span className="block text-[10px] text-slate-400 font-mono truncate max-w-[120px]">
                                {log.target_id}
                              </span>
                            )}
                          </td>
                          <td className="py-3.5 px-4 max-w-xs text-[11px] text-slate-600 dark:text-white/70 font-mono">
                            {typeof log.details === 'object' ? JSON.stringify(log.details) : String(log.details || '-')}
                          </td>
                          <td className="py-3.5 px-4 text-right font-mono text-[11px] text-slate-400">
                            {log.ip_address || '127.0.0.1'}
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {/* Audit Pagination */}
            {!auditLoading && totalAuditPages > 1 && (
              <div className="p-4 border-t border-slate-200 dark:border-white/10 flex items-center justify-between">
                <span className="text-xs text-slate-500 dark:text-white/40">
                  Trang {auditPage} / {totalAuditPages} (Tổng {totalLogs} bản ghi)
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setAuditPage(p => Math.max(1, p - 1))}
                    disabled={auditPage === 1}
                    className="btn-secondary text-xs p-1.5 disabled:opacity-40"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    onClick={() => setAuditPage(p => Math.min(totalAuditPages, p + 1))}
                    disabled={auditPage === totalAuditPages}
                    className="btn-secondary text-xs p-1.5 disabled:opacity-40"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* Tab cấu hình giám sát gian lận. */}
      {/* ------------------------------------------------------------- */}
      {activeTab === 'settings' && (
        <div className="max-w-3xl">
          <div className="card p-6 shadow-sm border border-slate-200 dark:border-white/10">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                <AlertTriangle size={24} />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Thiết Lập Ngưỡng Gian Lận Mặc Định (Chỉ Admin)
                </h2>
                <p className="text-xs text-slate-500 dark:text-white/50">
                  Cấu hình số lần rời tab tối đa cho phép trong các bài thi chính thức trước khi hệ thống tự động khóa đề
                </p>
              </div>
            </div>

            {settingsLoading ? (
              <div className="flex items-center justify-center py-10">
                <Loader2 size={24} className="animate-spin text-amber-500" />
              </div>
            ) : (
              <form onSubmit={handleSaveCheatThreshold} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-white/80 mb-1.5">
                    Số lần rời tab tối đa cho phép (Ngưỡng mặc định toàn hệ thống)
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="number"
                      min="1"
                      max="20"
                      value={cheatThreshold}
                      onChange={e => setCheatThreshold(e.target.value)}
                      className="input text-sm font-bold font-mono py-2 w-32"
                      required
                    />
                    <span className="text-xs text-slate-500 dark:text-white/50">
                      lần (Khuyến nghị: 3 lần)
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-white/40 mt-1.5">
                    Khi sinh viên làm bài thi chính thức (`quizType === 'exam'`), nếu số lần rời tab trình duyệt vượt quá ngưỡng này, bài thi sẽ bị tự động khóa hoặc đánh dấu vi phạm.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 text-xs text-slate-600 dark:text-white/60 space-y-2">
                  <div className="font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Shield size={14} className="text-brand-500" /> Cơ chế bảo mật và giám sát
                  </div>
                  <ul className="list-disc list-inside space-y-1 text-[11px]">
                    <li>Mọi lần thay đổi ngưỡng mặc định đều được tự động lưu vào <strong>Audit Log</strong> hệ thống.</li>
                    <li>Giảng viên không có quyền thay đổi ngưỡng mặc định này (chỉ Quản trị viên mới được phép).</li>
                    <li>Giảng viên và Quản trị viên có quyền xem log gian lận và Hủy bài thi do gian lận bất cứ lúc nào.</li>
                  </ul>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={savingSettings}
                    className="btn-primary text-xs py-2.5 px-5 flex items-center gap-2"
                  >
                    {savingSettings && <Loader2 size={14} className="animate-spin" />}
                    <span>Lưu Cấu Hình Mới</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* TAB 4: CLASSROOMS */}
      {/* ------------------------------------------------------------- */}
      {activeTab === 'classrooms' && (
        <div>
          {classesLoading ? (
            <div className="flex flex-col items-center justify-center py-20 gap-3">
              <Loader2 size={32} className="animate-spin text-blue-500" />
              <p className="text-xs text-slate-500 dark:text-white/40">Đang tải danh sách lớp học…</p>
            </div>
          ) : classrooms.length === 0 ? (
            <div className="card text-center py-16 border-dashed">
              <School size={36} className="text-slate-300 dark:text-white/20 mx-auto mb-2" />
              <p className="text-slate-800 dark:text-white/70 font-semibold text-sm">Chưa có lớp học nào</p>
              <p className="text-slate-500 dark:text-white/40 text-xs mt-1">Bấm vào "Tạo Lớp Học Mới" để thiết lập lớp đầu tiên</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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

                    <h3 className="font-bold text-base text-slate-900 dark:text-white mb-1">
                      {c.name}
                    </h3>

                    <p className="text-xs text-slate-500 dark:text-white/50 line-clamp-2 mb-3">
                      {c.description || 'Chưa có mô tả cho lớp học này.'}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-200 dark:border-white/5 flex items-center justify-between text-xs">
                    <div className="text-slate-500 dark:text-white/40 text-[11px]">
                      GV: <span className="font-semibold text-slate-700 dark:text-white/70">{c.teacher_name || 'Hệ thống'}</span>
                    </div>

                    <button
                      onClick={() => {
                        setTargetClassroom(c)
                        setStudentInput('')
                        setShowAddStudentModal(true)
                      }}
                      className="btn-secondary text-xs py-1 px-2.5 flex items-center gap-1 text-blue-600 dark:text-blue-400"
                    >
                      <UserPlus size={12} />
                      <span>Thêm SV</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* MODAL: TẠO TÀI KHOẢN MỚI (Admin) */}
      {/* ------------------------------------------------------------- */}
      {showCreateUserModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="card w-full max-w-md p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 shadow-2xl animate-scaleUp">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <UserPlus size={18} className="text-brand-500" /> Tạo Tài Khoản Trực Tiếp
              </h3>
              <button
                onClick={() => setShowCreateUserModal(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreateUser} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-white/80 mb-1">
                  Họ và tên <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ví dụ: Nguyễn Văn A"
                  value={createUserData.name}
                  onChange={e => setCreateUserData({ ...createUserData, name: e.target.value })}
                  className="input w-full py-2"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-white/80 mb-1">
                  Email đăng nhập <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="name@university.edu.vn"
                  value={createUserData.email}
                  onChange={e => setCreateUserData({ ...createUserData, email: e.target.value })}
                  className="input w-full py-2"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-white/80 mb-1">
                  Mật khẩu khởi tạo <span className="text-red-500">*</span>
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  placeholder="Tối thiểu 6 ký tự"
                  value={createUserData.password}
                  onChange={e => setCreateUserData({ ...createUserData, password: e.target.value })}
                  className="input w-full py-2"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-white/80 mb-1">
                  Vai trò người dùng (Role)
                </label>
                <select
                  value={createUserData.role}
                  onChange={e => setCreateUserData({ ...createUserData, role: e.target.value })}
                  className="input w-full py-2 cursor-pointer font-medium"
                >
                  <option value="student">Sinh viên (Student)</option>
                  <option value="teacher">Giảng viên (Teacher)</option>
                  <option value="admin">Quản trị viên (Admin)</option>
                </select>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-slate-200 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => setShowCreateUserModal(false)}
                  className="btn-secondary py-2 px-3.5"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={creatingUser}
                  className="btn-primary py-2 px-4 flex items-center gap-1.5"
                >
                  {creatingUser && <Loader2 size={14} className="animate-spin" />}
                  <span>Xác Nhận Tạo</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* MODAL: RESET PASSWORD (Admin) */}
      {/* ------------------------------------------------------------- */}
      {showResetPasswordModal && targetUserForReset && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="card w-full max-w-sm p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 shadow-2xl animate-scaleUp">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <KeyRound size={18} className="text-amber-500" /> Đặt Lại Mật Khẩu
              </h3>
              <button
                onClick={() => setShowResetPasswordModal(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <p className="text-xs text-slate-600 dark:text-white/60 mb-3">
              Đặt lại mật khẩu cho tài khoản <strong>{targetUserForReset.name}</strong> ({targetUserForReset.email})
            </p>

            <form onSubmit={handleResetPassword} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-white/80 mb-1">
                  Mật khẩu mới <span className="text-red-500">*</span>
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  placeholder="Nhập mật khẩu mới (tối thiểu 6 ký tự)"
                  value={newPassword}
                  onChange={e => setNewPassword(e.target.value)}
                  className="input w-full py-2"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-slate-200 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => setShowResetPasswordModal(false)}
                  className="btn-secondary py-2 px-3.5"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={resettingPassword}
                  className="btn-primary py-2 px-4 flex items-center gap-1.5"
                >
                  {resettingPassword && <Loader2 size={14} className="animate-spin" />}
                  <span>Đổi Mật Khẩu</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* MODAL: TẠO LỚP HỌC MỚI */}
      {/* ------------------------------------------------------------- */}
      {showCreateClassModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="card w-full max-w-md p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 shadow-2xl animate-scaleUp">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <School size={18} className="text-blue-500" /> Tạo Lớp Học Mới
              </h3>
              <button
                onClick={() => setShowCreateClassModal(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreateClassroom} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-white/80 mb-1">
                  Tên lớp học <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ví dụ: Công nghệ phần mềm - K21"
                  value={createClassData.name}
                  onChange={e => setCreateClassData({ ...createClassData, name: e.target.value })}
                  className="input w-full py-2"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-white/80 mb-1">
                  Mã lớp (Duy nhất) <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ví dụ: CNPM-K21-01"
                  value={createClassData.code}
                  onChange={e => setCreateClassData({ ...createClassData, code: e.target.value.toUpperCase() })}
                  className="input w-full py-2 font-mono uppercase"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-white/80 mb-1">
                  Mô tả / Ghi chú
                </label>
                <textarea
                  rows={3}
                  placeholder="Mô tả thông tin học phần, giảng viên..."
                  value={createClassData.description}
                  onChange={e => setCreateClassData({ ...createClassData, description: e.target.value })}
                  className="input w-full py-2"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-slate-200 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => setShowCreateClassModal(false)}
                  className="btn-secondary py-2 px-3.5"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={creatingClass}
                  className="btn-primary py-2 px-4 flex items-center gap-1.5"
                >
                  {creatingClass && <Loader2 size={14} className="animate-spin" />}
                  <span>Tạo Lớp</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* MODAL: THÊM SINH VIÊN VÀO LỚP */}
      {/* ------------------------------------------------------------- */}
      {showAddStudentModal && targetClassroom && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="card w-full max-w-sm p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 shadow-2xl animate-scaleUp">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <UserPlus size={18} className="text-blue-500" /> Thêm Sinh Viên Vào Lớp
              </h3>
              <button
                onClick={() => setShowAddStudentModal(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <p className="text-xs text-slate-600 dark:text-white/60 mb-3">
              Lớp: <strong>{targetClassroom.name}</strong> ({targetClassroom.code})
            </p>

            <form onSubmit={handleAddStudentToClass} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-white/80 mb-1">
                  Email hoặc ID của sinh viên <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="student@example.com hoặc UUID"
                  value={studentInput}
                  onChange={e => setStudentInput(e.target.value)}
                  className="input w-full py-2"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-slate-200 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => setShowAddStudentModal(false)}
                  className="btn-secondary py-2 px-3.5"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={addingStudent}
                  className="btn-primary py-2 px-4 flex items-center gap-1.5"
                >
                  {addingStudent && <Loader2 size={14} className="animate-spin" />}
                  <span>Thêm Vào Lớp</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  )
}
