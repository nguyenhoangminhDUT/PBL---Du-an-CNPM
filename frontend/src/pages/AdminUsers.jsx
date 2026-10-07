import { useState, useEffect, useCallback } from 'react'
import api from '../api'
import { useAuth } from '../context/AuthContext'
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
  ArrowUpDown
} from 'lucide-react'

export default function AdminUsers() {
  const { user: currentUser } = useAuth()

  const [users, setUsers] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [actionSuccess, setActionSuccess] = useState('')

  // Filters & Pagination
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [page, setPage] = useState(1)
  const limit = 15

  // Action in progress (user id)
  const [updatingId, setUpdatingId] = useState(null)

  const fetchUsers = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const params = {
        page,
        limit,
        search: search.trim() || undefined,
        role: roleFilter || undefined,
        status: statusFilter || undefined
      }
      const res = await api.get('/users', { params })
      setUsers(res.data.users || [])
      setTotal(res.data.total || 0)
    } catch (err) {
      setError(err.message || 'Không thể nạp danh sách người dùng')
    } finally {
      setLoading(false)
    }
  }, [page, search, roleFilter, statusFilter])

  useEffect(() => {
    fetchUsers()
  }, [fetchUsers])

  // Cập nhật trạng thái người dùng (active / suspended)
  const handleToggleStatus = async (user) => {
    const newStatus = user.status === 'active' ? 'suspended' : 'active'
    const confirmMsg = newStatus === 'suspended'
      ? `Bạn có chắc chắn muốn KHÓA tài khoản của ${user.name} (${user.email})?`
      : `Bạn có muốn KÍCH HOẠT lại tài khoản của ${user.name}?`

    if (!window.confirm(confirmMsg)) return

    setUpdatingId(user.id)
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
      setUpdatingId(null)
    }
  }

  // Cập nhật vai trò (student / teacher / admin)
  const handleChangeRole = async (user, newRole) => {
    if (user.role === newRole) return

    const confirmMsg = `Bạn có chắc muốn đổi vai trò của ${user.name} thành "${newRole.toUpperCase()}"?`
    if (!window.confirm(confirmMsg)) return

    setUpdatingId(user.id)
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
      setUpdatingId(null)
    }
  }

  const totalPages = Math.ceil(total / limit) || 1

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="badge bg-purple-500/15 text-purple-600 dark:text-purple-400 border border-purple-500/25 text-xs font-semibold">
              Quản Trị Hệ Thống
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-display text-slate-900 dark:text-white">
            Quản Lý Người Dùng & Phân Quyền
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-white/50 mt-1">
            Điều hành tài khoản thành viên, kích hoạt/khóa tài khoản và cấu hình vai trò RBAC/ABAC
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs">
            <span className="text-slate-500 dark:text-white/40">Tổng tài khoản: </span>
            <span className="font-bold font-mono text-slate-900 dark:text-white ml-1">{total}</span>
          </div>
        </div>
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

      {/* Filter ribbon */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-6 p-4 rounded-2xl bg-slate-100/70 dark:bg-white/[0.03] border border-slate-200 dark:border-white/8">
        <div className="relative flex-1 max-w-sm">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-white/40" />
          <input
            type="text"
            placeholder="Tìm theo tên hoặc email…"
            value={search}
            onChange={e => {
              setSearch(e.target.value)
              setPage(1)
            }}
            className="input text-xs py-2 pl-9 w-full"
          />
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Role Filter */}
          <select
            value={roleFilter}
            onChange={e => {
              setRoleFilter(e.target.value)
              setPage(1)
            }}
            className="input text-xs py-2 cursor-pointer"
          >
            <option value="">Tất cả vai trò</option>
            <option value="student">Sinh viên (Student)</option>
            <option value="teacher">Giảng viên (Teacher)</option>
            <option value="admin">Quản trị viên (Admin)</option>
          </select>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={e => {
              setStatusFilter(e.target.value)
              setPage(1)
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
        {loading ? (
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
                  <th className="py-3.5 px-4">Vai trò (Role)</th>
                  <th className="py-3.5 px-4 text-center">Trạng thái</th>
                  <th className="py-3.5 px-4">Ngày đăng ký</th>
                  <th className="py-3.5 px-4 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-white/5">
                {users.map(u => {
                  const isSelf = String(u.id) === String(currentUser?.id)
                  const isUpdating = updatingId === u.id

                  const roleBadge = {
                    admin: { text: 'Quản trị viên', cls: 'bg-purple-500/15 text-purple-600 dark:text-purple-400 border-purple-500/30' },
                    teacher: { text: 'Giảng viên', cls: 'bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30' },
                    student: { text: 'Sinh viên', cls: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30' }
                  }[u.role] || { text: u.role, cls: 'bg-slate-500/15 text-slate-600' }

                  return (
                    <tr key={u.id} className="hover:bg-slate-50/70 dark:hover:bg-white/[0.02] transition-colors">
                      {/* Name & Email */}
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

                      {/* Role selection */}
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

                      {/* Status */}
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

                      {/* Registration Date */}
                      <td className="py-3.5 px-4 text-slate-500 dark:text-white/50 font-mono text-[11px]">
                        {new Date(u.createdAt).toLocaleDateString('vi-VN')}
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-4 text-right">
                        {isSelf ? (
                          <span className="text-[11px] text-slate-400 italic">Đang đăng nhập</span>
                        ) : (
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
                                <span className="hidden sm:inline">Khóa</span>
                              </>
                            ) : (
                              <>
                                <UserCheck size={14} />
                                <span className="hidden sm:inline">Kích hoạt</span>
                              </>
                            )}
                          </button>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination Footer */}
        {!loading && totalPages > 1 && (
          <div className="p-4 border-t border-slate-200 dark:border-white/10 flex items-center justify-between">
            <span className="text-xs text-slate-500 dark:text-white/40">
              Trang {page} / {totalPages} (Tổng {total} người dùng)
            </span>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="btn-secondary text-xs p-1.5 disabled:opacity-40"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="btn-secondary text-xs p-1.5 disabled:opacity-40"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
