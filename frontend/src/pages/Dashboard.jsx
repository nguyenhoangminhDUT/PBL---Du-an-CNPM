import { useState, useEffect, useMemo, useRef } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import api from '../api'
import QuizSubmissionsModal from '../components/QuizSubmissionsModal'
import AdminUsers from './AdminUsers'
import {
  Plus,
  Play,
  Edit2,
  Trash2,
  BarChart2,
  BookOpen,
  Users,
  Loader2,
  AlertCircle,
  Shield,
  ShieldAlert,
  Compass,
  LayoutGrid,
  List,
  Sparkles,
  Search,
  Flame,
  Award,
  ArrowRight,
  X,
  Clock,
  Eye,
  Download,
  RotateCcw,
  Check,
  Radio,
  BellRing,
  FileSpreadsheet,
  Share2,
  Copy,
  Coffee,
  Star,
  Move,
  GripVertical,
  Lightbulb,
  GraduationCap,
  ChevronDown,
  ChevronUp,
  Layers,
  FolderOpen,
  Target,
  TrendingUp,
  Code2,
  CheckCircle2
} from 'lucide-react'
import { getSocket } from '../utils/socket'

function DifficultyBadge({ level }) {
  const map = {
    easy: { text: 'Dễ', cls: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20' },
    medium: { text: 'Vừa', cls: 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20' },
    hard: { text: 'Khó', cls: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20' }
  }
  const badge = map[level] || map.medium
  return <span className={`badge text-[11px] font-medium py-0.5 px-2 ${badge.cls}`}>{badge.text}</span>
}

function formatDuration(seconds) {
  if (!seconds || isNaN(seconds)) return '0s'
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  if (m === 0) return `${s}s`
  return `${m}p ${s < 10 ? '0' : ''}${s}s`
}

function DashboardSidebar({ user, activeTab, totalViolationsCount, onTabChange, onScrollTo }) {
  const isAdmin = user?.role === 'admin'
  const isStudent = user?.role === 'student'

  const navItems = isStudent
    ? [
        { id: 'main', label: 'Tổng quan', icon: LayoutGrid },
        { id: 'classrooms', label: 'Lớp học phần', icon: GraduationCap, to: '/classrooms' },
        { id: 'browse', label: 'Khám phá đề thi', icon: Compass },
        { id: 'results', label: 'Kết quả của tôi', icon: Award, to: '/my-results' }
      ]
    : isAdmin
    ? [
        { id: 'admin_center', label: 'Trung tâm quản trị', icon: Shield },
        { id: 'main', label: 'Tổng quan', icon: LayoutGrid },
        { id: 'classrooms', label: 'Quản lý lớp học phần', icon: GraduationCap, to: '/classrooms' },
        { id: 'quizzes', label: 'Tất cả đề thi', icon: BookOpen },
        { id: 'submissions', label: 'Giám sát toàn hệ thống', icon: ShieldAlert },
        { id: 'browse', label: 'Khám phá', icon: Compass }
      ]
    : [
        { id: 'main', label: 'Tổng quan', icon: LayoutGrid },
        { id: 'classrooms', label: 'Quản lý lớp học phần', icon: GraduationCap, to: '/classrooms' },
        { id: 'quizzes', label: 'Đề thi của tôi', icon: BookOpen },
        { id: 'submissions', label: 'Giám sát gian lận', icon: ShieldAlert },
        { id: 'browse', label: 'Khám phá', icon: Compass }
      ]

  return (
    <aside className="dashboard-sidebar">
      <nav className="dashboard-sidebar-nav" aria-label="Điều hướng bảng điều khiển">
        {navItems.map(({ id, label, icon: Icon, to }) => {
          const tab = id === 'quizzes' ? 'main' : id
          const isActive = activeTab === tab && id !== 'quizzes' && !to
          if (to) {
            return (
              <Link key={id} to={to} className="dashboard-sidebar-link">
                <Icon size={18} />
                <span>{label}</span>
              </Link>
            )
          }

          return (
            <button
              key={id}
              type="button"
              onClick={() => id === 'quizzes' ? onScrollTo('quiz-library') : onTabChange(tab)}
              className={`dashboard-sidebar-link ${isActive ? 'is-active' : ''}`}
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon size={18} />
              <span>{label}</span>
              {id === 'submissions' && totalViolationsCount > 0 && (
                <span className="dashboard-sidebar-count">{totalViolationsCount}</span>
              )}
            </button>
          )
        })}
        {user?.role !== 'admin' && (
          <button type="button" onClick={() => onScrollTo('quick-review')} className="dashboard-sidebar-link">
            <Coffee size={18} />
            <span>Ôn nhanh 5 phút</span>
          </button>
        )}
      </nav>

      <div className="dashboard-sidebar-user">
        <span className="dashboard-sidebar-avatar">
          {(user?.name || 'U').charAt(0).toUpperCase()}
        </span>
        <span className="dashboard-sidebar-user-copy">
          <strong>{user?.name || 'Người dùng'}</strong>
          <span>{user?.role === 'admin' ? 'Quản trị viên' : user?.role === 'student' ? 'Sinh viên' : 'Giảng viên'}</span>
        </span>
      </div>
    </aside>
  )
}

function DashboardOverview({
  user,
  activeTab,
  searchTerm,
  onSearchChange,
  searchInputRef,
  promptRef,
  onCreateFromPrompt,
  onApplyPrompt,
  onOpenSubmissions,
  onTabChange,
  onOpenAdminTab,
  categories,
  quizzes,
  submissions,
  liveAlerts,
  totalAttempts,
  avgSystemScore,
  totalViolationsCount,
  activityDays,
  topicPerformance
}) {
  const firstName = user?.name ? user.name.split(' ').slice(-1)[0] : 'bạn'
  const isAdmin = user?.role === 'admin'
  const maxActivity = Math.max(1, ...activityDays.map(day => day.count))
  const recentSubmissions = [...submissions]
    .sort((a, b) => new Date(b.completedAt || b.createdAt) - new Date(a.completedAt || a.createdAt))
    .slice(0, 4)

  return (
    <>
      <div className="dashboard-topbar">
        <label className="dashboard-search">
          <Search size={17} />
          <input
            ref={searchInputRef}
            type="search"
            value={searchTerm}
            onChange={event => onSearchChange(event.target.value)}
            placeholder="Tìm đề, chủ đề..."
            aria-label="Tìm kiếm đề thi và chủ đề"
          />
          <kbd>Ctrl K</kbd>
        </label>
        <button
          type="button"
          className="dashboard-notifications"
          onClick={onOpenSubmissions}
          aria-label={`Mở giám sát, ${totalViolationsCount} bài có cảnh báo`}
        >
          <BellRing size={18} />
          {totalViolationsCount > 0 && <span>{totalViolationsCount}</span>}
        </button>
      </div>

      <header className="dashboard-welcome">
        <div>
          <p className="dashboard-welcome-kicker">{isAdmin ? 'Tổng quan hệ thống' : 'Không gian giảng viên'}</p>
          <h1>{isAdmin ? `Xin chào ${firstName}, quản trị hệ thống` : `Chào ${firstName}, hôm nay lớp thế nào?`}</h1>
          <p>{isAdmin
            ? 'Theo dõi đề thi, kết quả và hoạt động trên toàn hệ thống.'
            : 'Tạo đề, theo dõi lớp học và hỗ trợ sinh viên ôn tập hiệu quả hơn.'}</p>
        </div>
        <span className="dashboard-welcome-role">
          {isAdmin ? 'Quản trị viên' : 'Giảng viên'}
        </span>
      </header>

      <section className={`mb-5 flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center sm:justify-between ${isAdmin
        ? 'border-violet-200 bg-violet-50 dark:border-violet-500/30 dark:bg-violet-500/10'
        : 'border-sky-200 bg-sky-50 dark:border-sky-500/30 dark:bg-sky-500/10'}`}>
        <div>
          <p className={`text-xs font-bold uppercase tracking-wide ${isAdmin ? 'text-violet-700 dark:text-violet-300' : 'text-sky-700 dark:text-sky-300'}`}>
            {isAdmin ? 'Phạm vi quyền: toàn hệ thống' : 'Phạm vi quyền: nội dung bạn phụ trách'}
          </p>
          <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">
            {isAdmin
              ? 'Admin quản lý mọi đề thi, lớp học, tài khoản và kết quả; được cấu hình giám sát và xem nhật ký kiểm toán.'
              : 'Giảng viên quản lý đề thi, lớp học, điểm và nhật ký gian lận thuộc phạm vi mình phụ trách; không quản lý tài khoản hay cấu hình hệ thống.'}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <Link to="/classrooms" className="btn-primary inline-flex shrink-0 items-center justify-center gap-2 px-4 py-2 text-sm font-semibold">
            <GraduationCap size={16} /> Quản lý Lớp học phần
          </Link>
          {isAdmin && (
            <button
              type="button"
              onClick={() => onTabChange ? onTabChange('admin_center') : null}
              className="btn-secondary inline-flex shrink-0 items-center justify-center gap-2 px-4 py-2 text-sm font-semibold"
            >
              <Users size={16} /> Trung tâm quản trị
            </button>
          )}
        </div>
      </section>

      {isAdmin && activeTab === 'main' && (
        <section className="dashboard-panel mb-5 border-violet-200 dark:border-violet-500/30">
          <div className="dashboard-panel-heading">
            <div>
              <span className="dashboard-eyebrow">Chỉ dành cho quản trị viên</span>
              <h2><ShieldAlert size={18} /> Quản trị toàn hệ thống</h2>
            </div>
            <span className="dashboard-panel-note">Các quyền giảng viên không có</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {[
              { title: 'Tài khoản & vai trò', detail: 'Tạo, khóa/mở, đổi vai trò và reset mật khẩu', tab: 'users', icon: Users },
              { title: 'Nhật ký kiểm toán', detail: 'Theo dõi thao tác quản trị toàn hệ thống', tab: 'audit', icon: FileSpreadsheet },
              { title: 'Ngưỡng gian lận', detail: 'Cấu hình mặc định cho các kỳ thi', tab: 'settings', icon: ShieldAlert },
              { title: 'Lớp học toàn hệ thống', detail: 'Xem lớp và thêm sinh viên vào mọi lớp', tab: 'classrooms', icon: GraduationCap }
            ].map(({ title, detail, tab, icon: Icon }) => (
              <button
                key={tab}
                type="button"
                onClick={() => onOpenAdminTab ? onOpenAdminTab(tab) : (onTabChange && onTabChange('admin_center'))}
                className="group rounded-xl border border-slate-200 bg-white p-4 text-left transition hover:border-violet-300 hover:bg-violet-50/60 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-violet-500/40 dark:hover:bg-violet-500/10"
              >
                <span className="mb-3 grid h-9 w-9 place-items-center rounded-lg bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300">
                  <Icon size={18} />
                </span>
                <strong className="block text-sm text-slate-900 dark:text-white">{title}</strong>
                <span className="mt-1 block text-xs leading-5 text-slate-500 dark:text-slate-400">{detail}</span>
              </button>
            ))}
          </div>
          <p className="mt-4 rounded-lg bg-violet-50 px-3 py-2 text-xs text-violet-800 dark:bg-violet-500/10 dark:text-violet-200">
            Admin còn có thể sửa đề thi và xem điểm của mọi giảng viên. Mọi lần sửa điểm đều cần ghi lý do và được lưu vào audit log.
          </p>
        </section>
      )}

      {activeTab === 'main' && (
        <div className="dashboard-overview-grid">
          <form className="dashboard-panel dashboard-ai-panel" onSubmit={onCreateFromPrompt}>
            <div className="dashboard-panel-heading">
              <div>
                <span className="dashboard-eyebrow">Soạn đề nhanh</span>
                <h2><Sparkles size={18} /> Tạo đề bằng AI</h2>
              </div>
              <span className="dashboard-panel-note">Mô tả bằng lời của bạn</span>
            </div>
            <textarea
              ref={promptRef}
              name="topic"
              required
              rows={2}
              placeholder="Ví dụ: 10 câu về PERT và đường găng, mức vừa, kèm giải thích..."
              aria-label="Mô tả đề thi cần tạo"
            />
            <div className="dashboard-ai-options">
              <fieldset>
                <legend>Số câu</legend>
                {['5', '8', '10'].map(count => (
                  <label key={count} className="dashboard-choice">
                    <input type="radio" name="count" value={count} defaultChecked={count === '10'} />
                    <span>{count} câu</span>
                  </label>
                ))}
              </fieldset>
              <fieldset>
                <legend>Độ khó</legend>
                {[
                  { value: 'easy', label: 'Dễ' },
                  { value: 'medium', label: 'Vừa' },
                  { value: 'hard', label: 'Khó' }
                ].map((level, index) => (
                  <label key={level.value} className="dashboard-choice">
                    <input type="radio" name="difficulty" value={level.value} defaultChecked={index === 1} />
                    <span>{level.label}</span>
                  </label>
                ))}
              </fieldset>
              <button type="submit" className="dashboard-create-button">
                Tạo đề <ArrowRight size={16} />
              </button>
            </div>
          </form>

          <section className="dashboard-panel dashboard-suggestions">
            <div className="dashboard-panel-heading">
              <div>
                <span className="dashboard-eyebrow">Bắt đầu từ gợi ý</span>
                <h2><Sparkles size={18} /> Gợi ý cho bạn</h2>
              </div>
            </div>
            {categories.length > 0 ? categories.slice(0, 2).map(category => {
              const count = quizzes.filter(quiz => quiz.category === category).length
              return (
                <button
                  type="button"
                  key={category}
                  className="dashboard-suggestion"
                  onClick={() => onApplyPrompt(`Tạo 10 câu trắc nghiệm về ${category}, mức độ vừa, có giải thích.`)}
                >
                  <strong>{category}</strong>
                  <span>{count} đề trong kho · Bấm để soạn thêm</span>
                </button>
              )
            }) : (
              <div className="dashboard-suggestion-empty">
                <p>Chưa có chủ đề gợi ý trong kho đề.</p>
                <span>Nhập chủ đề bạn muốn tạo ở khung bên cạnh.</span>
              </div>
            )}
          </section>

          <section className="dashboard-panel dashboard-live-panel">
            <div className="dashboard-panel-heading">
              <div>
                <span className="dashboard-eyebrow">Cập nhật trực tiếp</span>
                <h2><Radio size={18} /> Giám sát phòng thi</h2>
              </div>
              <button type="button" className="dashboard-text-action" onClick={onOpenSubmissions}>
                Mở bảng giám sát <ArrowRight size={14} />
              </button>
            </div>
            {liveAlerts.length > 0 ? (
              <div className="dashboard-live-list">
                {liveAlerts.slice(0, 3).map((alert, index) => (
                  <div className="dashboard-live-item" key={`${alert.studentId || alert.studentName}-${alert.timestamp || index}`}>
                    <span className="dashboard-live-indicator" />
                    <span className="dashboard-live-copy">
                      <strong>{alert.studentName || 'Thí sinh'}</strong>
                      <span>{alert.quizTitle || 'Đề thi'} · Rời tab {alert.tabSwitchCount || 1} lần</span>
                    </span>
                    <span className="dashboard-warning-badge">Cần xem lại</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="dashboard-empty-inline">Chưa ghi nhận cảnh báo mới trong phiên giám sát này.</p>
            )}
          </section>

          <section className="dashboard-stat-grid" aria-label="Chỉ số tổng quan">
            {[
              { label: isAdmin ? 'Đề thi toàn hệ thống' : 'Đề đã tạo', value: quizzes.length, icon: BookOpen },
              { label: isAdmin ? 'Lượt làm bài toàn hệ thống' : 'Lượt làm bài', value: totalAttempts, icon: Users },
              { label: 'Điểm trung bình', value: `${avgSystemScore}%`, icon: BarChart2 },
              { label: 'Bài có cảnh báo', value: totalViolationsCount, icon: ShieldAlert, warning: true }
            ].map(({ label, value, icon: Icon, warning }) => (
              <article className={`dashboard-panel dashboard-stat ${warning ? 'is-warning' : ''}`} key={label}>
                <span className="dashboard-stat-icon"><Icon size={17} /></span>
                <span className="dashboard-stat-label">{label}</span>
                <strong>{value}</strong>
              </article>
            ))}
          </section>

          <section className="dashboard-panel dashboard-topic-panel">
            <div className="dashboard-panel-heading">
              <div>
                <span className="dashboard-eyebrow">Phân tích lớp học</span>
                <h2>{isAdmin ? 'Điểm theo chủ đề toàn hệ thống' : 'Điểm theo chủ đề lớp mình'}</h2>
              </div>
              <span className="dashboard-panel-note">Trung bình bài nộp</span>
            </div>
            {topicPerformance.length > 0 ? (
              <div className="dashboard-topic-list">
                {topicPerformance.map(topic => (
                  <div className="dashboard-topic-row" key={topic.name}>
                    <span title={topic.name}>{topic.name}</span>
                    <span className="dashboard-progress"><i style={{ width: `${topic.average}%` }} /></span>
                    <strong>{topic.average}%</strong>
                  </div>
                ))}
              </div>
            ) : (
              <p className="dashboard-chart-empty">Chưa có đủ bài nộp để tổng hợp điểm theo chủ đề.</p>
            )}
          </section>

          <section className="dashboard-panel dashboard-activity-panel">
            <div className="dashboard-panel-heading">
              <div>
                <span className="dashboard-eyebrow">Nhịp độ học tập</span>
                <h2>Lượt làm bài mỗi ngày</h2>
              </div>
              <span className="dashboard-panel-note">7 ngày gần nhất</span>
            </div>
            <div className="dashboard-activity-chart" role="img" aria-label="Biểu đồ lượt nộp bài theo 7 ngày gần nhất">
              {activityDays.map(day => (
                <div className="dashboard-activity-day" key={day.key} title={`${day.label}: ${day.count} lượt`}>
                  <strong>{day.count || ''}</strong>
                  <span className="dashboard-activity-track">
                    <i style={{ height: `${day.count ? Math.max(8, day.count / maxActivity * 100) : 3}%` }} />
                  </span>
                  <small>{day.label}</small>
                </div>
              ))}
            </div>
          </section>

          <section id="recent-submissions" className="dashboard-panel dashboard-submission-panel">
            <div className="dashboard-panel-heading">
              <div>
                <span className="dashboard-eyebrow">Hoạt động gần đây</span>
                <h2>{isAdmin ? 'Bài nộp gần nhất toàn hệ thống' : 'Bài nộp gần nhất của lớp'}</h2>
              </div>
              <button type="button" className="dashboard-text-action" onClick={onOpenSubmissions}>
                Xem bảng điểm <ArrowRight size={14} />
              </button>
            </div>
            {recentSubmissions.length > 0 ? (
              <div className="dashboard-table-wrap">
                <table className="dashboard-table">
                  <thead>
                    <tr><th>Sinh viên</th><th>Đề thi</th><th>Điểm</th><th>Giám sát</th><th /></tr>
                  </thead>
                  <tbody>
                    {recentSubmissions.map(submission => {
                      const id = submission.id || submission._id
                      const percentage = Math.min(100, Math.max(0, Number(submission.percentage) || 0))
                      const violations = Number(submission.tabSwitchCount) || 0
                      return (
                        <tr key={id}>
                          <td>
                            <span className="dashboard-student-cell">
                              <span className="dashboard-student-avatar">{(submission.student?.name || 'T').charAt(0).toUpperCase()}</span>
                              <strong>{submission.student?.name || 'Thí sinh'}</strong>
                            </span>
                          </td>
                          <td className="dashboard-table-quiz">{submission.quiz?.title || 'Đề thi trắc nghiệm'}</td>
                          <td>
                            <span className="dashboard-score-cell">
                              <span className="dashboard-progress"><i style={{ width: `${percentage}%` }} /></span>
                              <strong>{percentage}%</strong>
                            </span>
                          </td>
                          <td>
                            {violations > 0
                              ? <span className="dashboard-warning-badge">Rời tab {violations} lần</span>
                              : <span className="dashboard-success-badge">Hoàn thành</span>}
                          </td>
                          <td><Link className="dashboard-row-action" to={`/quiz/results/${id}`} aria-label={`Xem bài của ${submission.student?.name || 'thí sinh'}`}><ArrowRight size={16} /></Link></td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="dashboard-chart-empty">Chưa có bài nộp nào. Kết quả sẽ xuất hiện tại đây sau khi sinh viên hoàn thành bài thi.</p>
            )}
          </section>
        </div>
      )}
    </>
  )
}

function StudentLearningWidgets({ results, loading, error, userId, onSelectTopic }) {
  const [weeklyGoal, setWeeklyGoal] = useState(3)
  const [goalStorageError, setGoalStorageError] = useState('')
  const goalStorageKey = `dutquiz.weekly-goal:${userId}`

  useEffect(() => {
    setWeeklyGoal(3)
    setGoalStorageError('')
    try {
      const savedGoal = Number(window.localStorage.getItem(goalStorageKey))
      if (Number.isInteger(savedGoal) && savedGoal >= 1 && savedGoal <= 20) {
        setWeeklyGoal(savedGoal)
      }
    } catch {
      setGoalStorageError('Không thể tải mục tiêu tuần đã lưu trên trình duyệt.')
    }
  }, [goalStorageKey])

  const completedResults = useMemo(
    () => results.filter(result => Number.isFinite(Number(result.percentage))),
    [results]
  )
  const averageScore = completedResults.length
    ? Math.round(completedResults.reduce((sum, result) => sum + Number(result.percentage), 0) / completedResults.length)
    : 0
  const bestScore = completedResults.length
    ? Math.max(...completedResults.map(result => Number(result.percentage)))
    : 0
  const latestResult = useMemo(
    () => [...results].sort((a, b) =>
      new Date(b.completedAt || b.createdAt).getTime() - new Date(a.completedAt || a.createdAt).getTime()
    )[0],
    [results]
  )
  const categoryPerformance = useMemo(() => {
    const categories = new Map()
    results.forEach(result => {
      const category = result.quiz?.category?.trim()
      const percentage = Number(result.percentage)
      if (!category || !Number.isFinite(percentage)) return

      const current = categories.get(category) || { attempts: 0, total: 0 }
      current.attempts += 1
      current.total += percentage
      categories.set(category, current)
    })

    return Array.from(categories, ([category, stats]) => ({
      category,
      attempts: stats.attempts,
      average: Math.round(stats.total / stats.attempts)
    }))
      .filter(topic => topic.average < 70)
      .sort((a, b) => a.average - b.average)
      .slice(0, 3)
  }, [results])
  const completedThisWeek = useMemo(() => {
    const weekStart = new Date()
    weekStart.setHours(0, 0, 0, 0)
    weekStart.setDate(weekStart.getDate() - ((weekStart.getDay() + 6) % 7))
    const now = new Date()

    return results.filter(result => {
      const completedAt = new Date(result.completedAt || result.createdAt)
      return !Number.isNaN(completedAt.getTime()) && completedAt >= weekStart && completedAt <= now
    }).length
  }, [results])

  const latestQuiz = latestResult?.quiz
  const latestQuizId = latestQuiz?.id || latestQuiz?._id
  const latestResultId = latestResult?.id || latestResult?._id
  const canRetryLatest = latestQuiz?.quizType === 'practice' && latestQuizId
  const continueUrl = canRetryLatest
    ? `/quiz/play/${latestQuizId}?mode=practice`
    : latestResultId
      ? `/quiz/results/${latestResultId}`
      : '/my-results'

  const changeWeeklyGoal = (change) => {
    const nextGoal = Math.min(20, Math.max(1, weeklyGoal + change))
    setWeeklyGoal(nextGoal)
    try {
      window.localStorage.setItem(goalStorageKey, String(nextGoal))
      setGoalStorageError('')
    } catch {
      setGoalStorageError('Không thể lưu mục tiêu tuần trên trình duyệt.')
    }
  }

  return (
    <section className="mb-8 grid gap-4 xl:grid-cols-2" aria-label="Tiến độ và kế hoạch học tập">
      {error && (
        <div className="xl:col-span-2 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300" role="alert">
          <AlertCircle size={16} />
          <span>Không tải được lịch sử kết quả cá nhân: {error}</span>
        </div>
      )}

      <article className="dashboard-panel">
        <div className="dashboard-panel-heading">
          <div>
            <span className="dashboard-eyebrow">Dựa trên kết quả của bạn</span>
            <h2><TrendingUp size={18} /> Tiến độ cá nhân</h2>
          </div>
          <Link to="/my-results" className="dashboard-text-action">Lịch sử <ArrowRight size={14} /></Link>
        </div>
        {loading ? (
          <div className="flex justify-center py-8"><Loader2 size={22} className="animate-spin text-brand-500" /></div>
        ) : error ? (
          <p className="py-5 text-sm text-slate-600 dark:text-slate-300">Chưa thể tính tiến độ cá nhân khi lịch sử làm bài chưa tải được.</p>
        ) : completedResults.length ? (
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: 'Bài đã làm', value: completedResults.length },
              { label: 'Điểm trung bình', value: `${averageScore}%` },
              { label: 'Điểm cao nhất', value: `${bestScore}%` }
            ].map(item => (
              <div key={item.label} className="rounded-xl bg-slate-50 p-3 text-center dark:bg-white/[0.04]">
                <strong className="block text-xl font-bold text-slate-900 dark:text-white">{item.value}</strong>
                <span className="mt-1 block text-[11px] leading-4 text-slate-500 dark:text-slate-400">{item.label}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-5 text-center">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">Chưa có kết quả để tổng hợp</p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Hoàn thành một đề thi để theo dõi tiến độ của bạn.</p>
          </div>
        )}
      </article>

      <article className="dashboard-panel">
        <div className="dashboard-panel-heading">
          <div>
            <span className="dashboard-eyebrow">Luyện tập gần đây</span>
            <h2><RotateCcw size={18} /> Ôn tiếp từ đâu?</h2>
          </div>
        </div>
        {loading ? (
          <div className="flex justify-center py-8"><Loader2 size={22} className="animate-spin text-brand-500" /></div>
        ) : error ? (
          <p className="py-5 text-sm text-slate-600 dark:text-slate-300">Chưa thể gợi ý bài ôn tiếp theo.</p>
        ) : latestResult ? (
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <strong className="block truncate text-sm text-slate-900 dark:text-white">{latestQuiz?.title || 'Bài làm gần nhất'}</strong>
              <span className="mt-1 block text-xs text-slate-500 dark:text-slate-400">
                Kết quả gần nhất: {Math.round(Number(latestResult.percentage) || 0)}%
                {latestQuiz?.category ? ` · ${latestQuiz.category}` : ''}
              </span>
            </div>
            <Link to={continueUrl} className="btn-primary inline-flex shrink-0 items-center justify-center gap-2 px-4 py-2 text-xs">
              {canRetryLatest ? 'Ôn lại đề' : 'Xem kết quả'} <ArrowRight size={14} />
            </Link>
          </div>
        ) : (
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-600 dark:text-slate-300">Chọn một đề để bắt đầu hành trình ôn tập.</p>
            <a href="#quiz-library" className="dashboard-text-action">Tìm đề thi <ArrowRight size={14} /></a>
          </div>
        )}
      </article>

      <article className="dashboard-panel">
        <div className="dashboard-panel-heading">
          <div>
            <span className="dashboard-eyebrow">Gợi ý từ lịch sử làm bài</span>
            <h2><BookOpen size={18} /> Chủ đề cần ôn lại</h2>
          </div>
        </div>
        {loading ? (
          <div className="flex justify-center py-8"><Loader2 size={22} className="animate-spin text-brand-500" /></div>
        ) : error ? (
          <p className="py-5 text-sm text-slate-600 dark:text-slate-300">Chưa thể phân tích chủ đề khi lịch sử làm bài chưa tải được.</p>
        ) : categoryPerformance.length ? (
          <div className="space-y-3">
            {categoryPerformance.map(topic => (
              <button
                key={topic.category}
                type="button"
                onClick={() => onSelectTopic(topic.category)}
                className="w-full rounded-xl bg-slate-50 p-3 text-left transition hover:bg-brand-50 dark:bg-white/[0.04] dark:hover:bg-brand-500/10"
              >
                <span className="flex items-center justify-between gap-3 text-xs">
                  <strong className="truncate text-slate-800 dark:text-slate-200">{topic.category}</strong>
                  <span className="shrink-0 font-semibold text-amber-700 dark:text-amber-300">{topic.average}% · {topic.attempts} bài</span>
                </span>
                <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                  <span className="block h-full rounded-full bg-amber-500" style={{ width: `${topic.average}%` }} />
                </span>
              </button>
            ))}
          </div>
        ) : (
          <p className="py-5 text-sm text-slate-600 dark:text-slate-300">
            {completedResults.length
              ? 'Bạn đang làm tốt ở các chủ đề đã có kết quả. Tiếp tục duy trì nhé!'
              : 'Làm một vài đề để nhận gợi ý chủ đề cần ôn tập.'}
          </p>
        )}
      </article>

      <article className="dashboard-panel">
        <div className="dashboard-panel-heading">
          <div>
            <span className="dashboard-eyebrow">Mục tiêu cá nhân</span>
            <h2><Target size={18} /> Mục tiêu tuần</h2>
          </div>
          <span className="dashboard-panel-note">{completedThisWeek} / {weeklyGoal} bài</span>
        </div>
        {error ? (
          <p className="text-xs text-slate-600 dark:text-slate-300">Chưa tải được số bài đã hoàn thành trong tuần.</p>
        ) : (
          <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10" role="progressbar" aria-label="Tiến độ mục tiêu tuần" aria-valuemin={0} aria-valuemax={weeklyGoal} aria-valuenow={Math.min(completedThisWeek, weeklyGoal)}>
            <span className="block h-full rounded-full bg-brand-500 transition-all" style={{ width: `${Math.min(100, (completedThisWeek / weeklyGoal) * 100)}%` }} />
          </div>
        )}
        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="text-xs text-slate-600 dark:text-slate-300">Số bài muốn hoàn thành trong tuần này</p>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => changeWeeklyGoal(-1)} disabled={weeklyGoal <= 1} className="btn-secondary grid h-8 w-8 place-items-center p-0 disabled:opacity-40" aria-label="Giảm mục tiêu tuần">
              <span aria-hidden="true">−</span>
            </button>
            <strong className="min-w-6 text-center text-sm text-slate-900 dark:text-white">{weeklyGoal}</strong>
            <button type="button" onClick={() => changeWeeklyGoal(1)} disabled={weeklyGoal >= 20} className="btn-secondary grid h-8 w-8 place-items-center p-0 disabled:opacity-40" aria-label="Tăng mục tiêu tuần">
              <Plus size={14} />
            </button>
          </div>
        </div>
        {goalStorageError && <p className="mt-2 text-xs text-rose-600 dark:text-rose-400" role="alert">{goalStorageError}</p>}
      </article>
    </section>
  )
}

// Nội dung khám phá kiến thức liên quan.
const INTRIGUING_BRANCHES_DATA = [
  {
    id: 'cat-irt',
    title: 'Item Response Theory (IRT) & Thuật toán CAT',
    time: '3 phút đọc',
    badge: 'Kiến trúc Thích ứng',
    summary: 'Khám phá cách đường cong đặc trưng câu hỏi 2PL và hàm thông tin Fisher ước lượng năng lực θ người học theo từng câu trả lời.',
    icon: Sparkles,
    color: 'indigo',
    concept: 'Mô hình 2 tham số (2PL - Two Parameter Logistic): Độ phân biệt (a) và Độ khó (b). Khi người dùng trả lời đúng/sai, mô hình Bayes/EAP cập nhật giá trị θ mới và chọn câu hỏi có Fisher Information lớn nhất I(θ).',
    application: 'Ứng dụng trong các kỳ thi chuẩn hóa quốc tế như GMAT, GRE, TOEFL iBT giúp rút ngắn 50% số câu hỏi mà vẫn đạt độ chính xác tương đương đề thi 100 câu truyền thống.',
    tip: 'Bạn có thể tự mình trải nghiệm tính năng này trực tiếp bằng cách chọn một đề thi và bật chế độ "Trắc nghiệm thích ứng (CAT)"!'
  },
  {
    id: 'realtime-proctoring',
    title: 'Giám sát gian lận trong phòng thi',
    time: '3 phút đọc',
    badge: 'Bảo mật & Thời gian thực',
    summary: 'Cách hệ thống phát hiện hành vi rời tab thi cử, chuyển cửa sổ ứng dụng và đồng bộ hóa tức thời tới bảng điều khiển Giảng viên.',
    icon: ShieldAlert,
    color: 'rose',
    concept: 'Hệ sinh thái kết hợp Page Visibility API (document.visibilityState) cùng sự kiện window blur/focus để đếm số lần vi phạm. Tín hiệu được đóng gói và phát qua WebSocket room riêng của phòng thi.',
    application: 'Đảm bảo tính công bằng tuyệt đối cho các kỳ thi học kỳ từ xa, giảm thiểu 95% hiện tượng tra cứu tài liệu lén lút bằng công cụ AI hoặc tab ẩn.',
    tip: 'Mọi lượt vi phạm đều được đánh dấu cờ màu đỏ trên Bảng Điểm Giám Sát và ghi nhận vào lịch sử bài nộp của thí sinh.'
  },
  {
    id: 'hci-design-patterns',
    title: 'Mẫu thiết kế giao diện theo Jenifer Tidwell',
    time: '4 phút đọc',
    badge: 'Tương tác Người - Máy',
    summary: 'Tìm hiểu các mẫu giao diện giúp xây dựng phần mềm dễ dùng và phù hợp với thói quen người học.',
    icon: Compass,
    color: 'emerald',
    concept: 'Cuốn sách Designing Interfaces (O\'Reilly) hệ thống hóa hơn 90 design patterns phân theo Tâm lý người dùng, Cấu trúc thông tin và Tổ chức bố cục. Mỗi pattern giải quyết một điểm nghẽn tâm lý cụ thể.',
    application: 'DUTQuiz sử dụng các mẫu giao diện như bảng điều khiển chi tiết và nội dung liên quan để giúp tra cứu nhanh mà không làm gián đoạn luồng học tập.',
    tip: 'Tất cả các thành phần trên giao diện của trang web này đều được gắn nhãn nhận diện pattern để bạn đối chiếu trực quan với lý thuyết học phần HCI.'
  }
]

export default function Dashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const isAdmin = user?.role === 'admin'
  const isTeacher = user?.role === 'teacher'
  const canManage = isAdmin || isTeacher

  const [adminActiveTab, setAdminActiveTab] = useState('users')

  // Tab switch: 'admin_center' (quản trị admin) | 'main' (tổng quan) | 'submissions' (gradebook & proctoring) | 'browse' (catalog)
  const [activeTab, setActiveTab] = useState(() => {
    const params = new URLSearchParams(window.location.search)
    const tabParam = params.get('tab')
    if (tabParam === 'overview' || tabParam === 'main') return 'main'
    if (tabParam === 'admin_center' || tabParam === 'admin') return 'admin_center'
    if (tabParam === 'submissions') return 'submissions'
    if (tabParam === 'browse') return 'browse'
    return user?.role === 'admin' ? 'admin_center' : 'main'
  })

  // Lắng nghe hash (#quiz-library, #quick-review, #recent-submissions) và query params từ Footer / Navbar
  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const tabParam = params.get('tab')
    if (tabParam === 'overview' || tabParam === 'main') {
      setActiveTab('main')
    } else if (tabParam === 'admin_center' || tabParam === 'admin') {
      if (isAdmin) setActiveTab('admin_center')
    } else if (['users', 'audit', 'settings', 'classrooms'].includes(tabParam)) {
      if (isAdmin) {
        setAdminActiveTab(tabParam)
        setActiveTab('admin_center')
      }
    }

    if (location.hash) {
      const hashId = location.hash.replace('#', '')
      if (hashId === 'recent-submissions') {
        setActiveTab('submissions')
      } else if (hashId === 'quiz-library' || hashId === 'quiz-library-hub' || hashId === 'main-quizzes-hub') {
        setActiveTab('main')
      } else if (hashId === 'quick-review') {
        setActiveTab('main')
      }

      const timer = setTimeout(() => {
        const targetId = (hashId === 'quiz-library' || hashId === 'quiz-library-hub') ? 'main-quizzes-hub' : hashId
        const el = document.getElementById(targetId) || document.getElementById(hashId)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
          el.classList.add('ring-4', 'ring-brand-500', 'transition-all', 'duration-700')
          setTimeout(() => el.classList.remove('ring-4', 'ring-brand-500'), 1500)
        }
      }, 150)
      return () => clearTimeout(timer)
    }

    const filter = params.get('filter')
    if (filter === 'adaptive' || filter === 'cat') {
      setActiveTab('main')
      const timer = setTimeout(() => {
        const el = document.getElementById('main-quizzes-hub') || document.getElementById('quiz-library')
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
          el.classList.add('ring-4', 'ring-purple-500', 'transition-all', 'duration-700')
          setTimeout(() => el.classList.remove('ring-4', 'ring-purple-500'), 1500)
        }
      }, 150)
      return () => clearTimeout(timer)
    }
  }, [location.hash, location.search, location.pathname, isAdmin])

  // Alternative Views: Grid View vs Table List View (for quizzes)
  const [viewMode, setViewMode] = useState('grid')

  // Data states
  const [quizzes, setQuizzes] = useState([])
  const [browseQuizzes, setBrowseQuizzes] = useState([])
  const [submissions, setSubmissions] = useState([])
  const [studentResults, setStudentResults] = useState([])
  const [studentResultsLoading, setStudentResultsLoading] = useState(true)
  const [studentResultsError, setStudentResultsError] = useState('')
  const [loadingSubmissions, setLoadingSubmissions] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [shareSuccess, setShareSuccess] = useState(false)

  // Streamlined Repetition: Nhân bản đề thi 1-Click
  const handleDuplicateQuiz = (quizToDup) => {
    sessionStorage.setItem('pbl_quiz_clone_data', JSON.stringify({
      title: `[Bản sao] ${quizToDup.title}`,
      description: quizToDup.description || '',
      category: quizToDup.category || 'Software Engineering',
      difficulty: quizToDup.difficulty || 'medium',
      questions: quizToDup.questions || []
    }))
    navigate('/quiz/create')
  }
  const [deletingId, setDeletingId] = useState(null)

  // Filters & Search for Quizzes
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDifficulty, setSelectedDifficulty] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedQuizType, setSelectedQuizType] = useState('all') // 'all' | 'exam' | 'practice'
  const searchInputRef = useRef(null)
  const dashboardPromptRef = useRef(null)
  const [isCnpmExpanded, setIsCnpmExpanded] = useState(false)
  const [isQldaExpanded, setIsQldaExpanded] = useState(false)
  const [isDotnetExpanded, setIsDotnetExpanded] = useState(true)
  const [bannerSubjectTab, setBannerSubjectTab] = useState('dotnet') // 'dotnet' | 'qlda' | 'cnpm'

  // Tự động đồng bộ banner và mở rộng đề khi thí sinh lọc theo chủ đề
  useEffect(() => {
    if (selectedCategory) {
      const cat = selectedCategory.toLowerCase()
      if (cat.includes('.net') || cat.includes('c#') || cat.includes('csharp')) {
        setBannerSubjectTab('dotnet')
        setIsDotnetExpanded(true)
      } else if (cat.includes('quản lý dự án') || cat.includes('qldacntt')) {
        setBannerSubjectTab('qlda')
        setIsQldaExpanded(true)
      } else if (cat.includes('công nghệ phần mềm')) {
        setBannerSubjectTab('cnpm')
        setIsCnpmExpanded(true)
      }
    }
  }, [selectedCategory])

  // Filters & Search for Submissions Gradebook
  const [submissionSearch, setSubmissionSearch] = useState('')
  const [submissionQuizFilter, setSubmissionQuizFilter] = useState('')
  const [submissionViolationFilter, setSubmissionViolationFilter] = useState('all') // 'all' | 'violations_only' | 'clean_only'
  const [submissionSortBy, setSubmissionSortBy] = useState('newest') // 'newest' | 'score_desc' | 'score_asc' | 'violations_desc' | 'name'

  // Quick Inspector Panel (Two-Panel / One-Window Drilldown)
  const [inspectQuiz, setInspectQuiz] = useState(null)

  // Nội dung gợi ý khám phá kiến thức chuyên sâu.
  const [selectedBranch, setSelectedBranch] = useState(null)

  // PHÂN NHÓM & BỐ CỤC: MOVABLE PANELS (Khung kiểm tra chi tiết có thể kéo thả di chuyển)
  const [isFloatingInspector, setIsFloatingInspector] = useState(false)
  const [inspectorPos, setInspectorPos] = useState({ x: 80, y: 120 })
  const isDraggingInspectorRef = useRef(false)
  const dragOffsetInspectorRef = useRef({ x: 0, y: 0 })

  const handleInspectorDragStart = (e) => {
    isDraggingInspectorRef.current = true
    dragOffsetInspectorRef.current = {
      x: e.clientX - inspectorPos.x,
      y: e.clientY - inspectorPos.y
    }
  }

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDraggingInspectorRef.current) return
      const nextX = Math.max(10, Math.min(window.innerWidth - 390, e.clientX - dragOffsetInspectorRef.current.x))
      const nextY = Math.max(10, Math.min(window.innerHeight - 200, e.clientY - dragOffsetInspectorRef.current.y))
      setInspectorPos({ x: nextX, y: nextY })
    }
    const handleMouseUp = () => {
      isDraggingInspectorRef.current = false
    }
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [])

  // Gradebook / Submissions Modal (FR-12)
  const [submissionsQuiz, setSubmissionsQuiz] = useState(null)

  // Giám sát thời gian thực (Live Proctoring qua WebSockets)
  const [liveAlerts, setLiveAlerts] = useState([])
  const [latestViolation, setLatestViolation] = useState(null)
  const [exportingExcel, setExportingExcel] = useState(false)
  const [showLiveFeed, setShowLiveFeed] = useState(false)

  // KEYBOARD ONLY: Điều khiển toàn diện bằng phím tắt (Designing Interfaces)
  useEffect(() => {
    const handleDashboardKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) {
        if (e.key === 'Escape') {
          e.target.blur()
        }
        return
      }

      // 1, 2, 3 chuyển nhanh tab
      if (e.key === '1') {
        e.preventDefault()
        setActiveTab('main')
      } else if (e.key === '2' && canManage) {
        e.preventDefault()
        setActiveTab('submissions')
      } else if (e.key === '3') {
        e.preventDefault()
        setActiveTab('browse')
      } else if (e.key === '/' || ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K'))) {
        e.preventDefault()
        searchInputRef.current?.focus()
      } else if (e.key === 'Escape') {
        if (selectedBranch) setSelectedBranch(null)
        if (inspectQuiz) setInspectQuiz(null)
        if (submissionsQuiz) setSubmissionsQuiz(null)
      }
    }

    window.addEventListener('keydown', handleDashboardKeyDown)
    return () => window.removeEventListener('keydown', handleDashboardKeyDown)
  }, [canManage, inspectQuiz, submissionsQuiz, selectedBranch])



  // Fetch management quizzes (Teacher: own, Admin: all)
  const fetchMyQuizzes = () => {
    setLoading(true)
    api.get('/quizzes/my')
      .then(r => setQuizzes(r.data.quizzes || []))
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }

  // Fetch public catalog
  const fetchPublicQuizzes = () => {
    api.get('/quizzes')
      .then(r => setBrowseQuizzes(r.data.quizzes || []))
      .catch(() => {})
  }

  // Fetch all submissions for teacher/admin (Live Gradebook & Proctoring Feed)
  const fetchTeacherSubmissions = () => {
    if (!canManage) return
    setLoadingSubmissions(true)
    api.get('/results/teacher/submissions')
      .then(r => setSubmissions(r.data.results || []))
      .catch(() => {})
      .finally(() => setLoadingSubmissions(false))
  }

  useEffect(() => {
    if (canManage) {
      fetchMyQuizzes()
      fetchPublicQuizzes()
      fetchTeacherSubmissions()
    } else {
      // Student: only fetch public catalog
      setLoading(true)
      api.get('/quizzes')
        .then(r => setQuizzes(r.data.quizzes || []))
        .catch(e => setError(e.message))
        .finally(() => setLoading(false))

      setStudentResultsLoading(true)
      setStudentResultsError('')
      api.get('/results/my')
        .then(response => {
          if (!Array.isArray(response.data?.results)) {
            throw new Error('Dữ liệu lịch sử làm bài không hợp lệ.')
          }
          setStudentResults(response.data.results)
        })
        .catch(err => setStudentResultsError(err.message || 'Không thể tải lịch sử làm bài.'))
        .finally(() => setStudentResultsLoading(false))
    }
  }, [user])

  // Lắng nghe sự kiện giám sát thi thời gian thực qua WebSocket (Socket.io)
  useEffect(() => {
    if (!canManage) return

    const socket = getSocket()
    socket.emit('join_proctoring_dashboard')

    const playAlertSound = () => {
      try {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext
        if (!AudioContextClass) return
        const ctx = new AudioContextClass()
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'triangle'
        osc.frequency.setValueAtTime(587.33, ctx.currentTime) // Note D5
        osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15) // Note A5
        gain.gain.setValueAtTime(0.15, ctx.currentTime)
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.35)
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start()
        osc.stop(ctx.currentTime + 0.35)
      } catch {
        // Trình duyệt có thể yêu cầu click trước khi phát âm thanh
      }
    }

    const onViolationAlert = (alertData) => {
      playAlertSound()
      setLatestViolation(alertData)
      setLiveAlerts(prev => [alertData, ...prev.slice(0, 29)])

      // Cập nhật ngay lập tức danh sách điểm số nếu bài thi của thí sinh này đang hiển thị
      setSubmissions(prev => {
        return prev.map(item => {
          if (item.student?.id === alertData.studentId || item.studentId === alertData.studentId) {
            return { ...item, tabSwitchCount: alertData.tabSwitchCount }
          }
          return item
        })
      })
    }

    const onLiveSubmission = () => {
      fetchTeacherSubmissions()
    }

    socket.on('student_violation_alert', onViolationAlert)
    socket.on('live_submission_created', onLiveSubmission)

    return () => {
      socket.off('student_violation_alert', onViolationAlert)
      socket.off('live_submission_created', onLiveSubmission)
    }
  }, [canManage])

  // Delete Quiz (Safe Exploration with confirm)
  const deleteQuiz = async (id, title) => {
    const confirmMsg = isAdmin
      ? `[Admin] Bạn có chắc chắn muốn xóa đề thi "${title}" khỏi hệ thống không?`
      : `Bạn có chắc chắn muốn xóa đề thi "${title}" không? Thao tác này không thể hoàn tác.`

    if (!confirm(confirmMsg)) return
    setDeletingId(id)
    try {
      await api.delete(`/quizzes/${id}`)
      setQuizzes(q => q.filter(x => (x._id !== id && x.id !== id)))
      if (inspectQuiz && (inspectQuiz._id === id || inspectQuiz.id === id)) {
        setInspectQuiz(null)
      }
    } catch (e) {
      alert(e.message || 'Lỗi khi xóa đề thi')
    } finally {
      setDeletingId(null)
    }
  }

  // Lọc danh sách đề thi tức thì
  const displayedList = activeTab === 'browse' ? browseQuizzes : quizzes

  const filteredQuizzes = useMemo(() => {
    return displayedList.filter(q => {
      const matchSearch = !searchTerm ||
        q.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.category?.toLowerCase().includes(searchTerm.toLowerCase())
      const matchDiff = !selectedDifficulty || q.difficulty === selectedDifficulty
      const matchCat = !selectedCategory || q.category === selectedCategory
      const matchType = selectedQuizType === 'all' || (selectedQuizType === 'practice' ? q.quizType === 'practice' : q.quizType !== 'practice')
      return matchSearch && matchDiff && matchCat && matchType
    })
  }, [displayedList, searchTerm, selectedDifficulty, selectedCategory, selectedQuizType])

  // Danh mục độc nhất
  const categories = useMemo(() => {
    const cats = new Set(displayedList.map(q => q.category).filter(Boolean))
    return Array.from(cats)
  }, [displayedList])

  // Phân loại và gộp các đề thi thuộc Môn Học: Quản Lý Dự Án CNTT
  const isQldaQuiz = (quiz) => {
    const title = (quiz?.title || '').toLowerCase()
    const cat = (quiz?.category || '').toLowerCase()
    const sub = (quiz?.subject?.name || quiz?.subjectName || '').toLowerCase()
    return (
      cat.includes('quản lý dự án') ||
      cat.includes('qldacntt') ||
      title.includes('quản lý dự án') ||
      title.includes('qldacntt') ||
      title.includes('pmbok') ||
      title.includes('123doc') ||
      title.includes('is208') ||
      sub.includes('quản lý dự án')
    )
  }

  const getQldaOrder = (title) => {
    const t = (title || '').toLowerCase()
    if (t.includes('toàn diện ôn thi giữa kỳ') || (t.includes('toàn diện') && t.includes('giữa kỳ'))) return 1
    if (t.includes('giữa kỳ trọng tâm') && t.includes('đề 1')) return 2
    if (t.includes('giữa kỳ trọng tâm') && t.includes('đề 2')) return 3
    if (t.includes('giữa kỳ trọng tâm') && t.includes('đề 3')) return 4
    if (t.includes('chuyên đề 1')) return 5
    if (t.includes('chuyên đề 2')) return 6
    if (t.includes('chuyên đề 3')) return 7
    if (t.includes('123doc')) return 8
    if (t.includes('is208')) return 9
    return 10
  }

  // Phân loại và gộp các đề thi thuộc Môn Học: Công Nghệ Phần Mềm
  const isCnpmQuiz = (quiz) => {
    const title = (quiz?.title || '').toLowerCase()
    const cat = (quiz?.category || '').toLowerCase()
    return (
      cat.includes('công nghệ phần mềm') ||
      title.includes('công nghệ phần mềm') ||
      title.includes('se1') ||
      title.includes('se2') ||
      title.includes('se3') ||
      title.includes('se4') ||
      title.includes('se5') ||
      title.includes('luyện đề')
    )
  }

  const getCnpmOrder = (title) => {
    const t = (title || '').toLowerCase()
    if (t.includes('toàn diện') || t.includes('cuối kỳ')) return 1
    if (t.includes('giữa kỳ')) return 2
    if (t.includes('se1')) return 3
    if (t.includes('se2')) return 4
    if (t.includes('se3')) return 5
    if (t.includes('se4')) return 6
    if (t.includes('se5')) return 7
    if (t.includes('nâng cao') || t.includes('hard')) return 8
    if (t.includes('căn bản') || t.includes('easy')) return 9
    return 10
  }

  // Phân loại và gộp các đề thi thuộc Môn Học: Lập trình .NET & C#
  const isDotnetQuiz = (quiz) => {
    const title = (quiz?.title || '').toLowerCase()
    const cat = (quiz?.category || '').toLowerCase()
    const sub = (quiz?.subject?.name || quiz?.subjectName || '').toLowerCase()
    return (
      cat.includes('.net') ||
      cat.includes('c#') ||
      cat.includes('csharp') ||
      title.includes('.net') ||
      title.includes('c#') ||
      title.includes('csharp') ||
      title.includes('entity framework') ||
      title.includes('ado.net') ||
      sub.includes('.net') ||
      sub.includes('c#')
    )
  }

  const getDotnetOrder = (title) => {
    const t = (title || '').toLowerCase()
    if (t.includes('đề 1') || t.includes('tổng hợp') || t.includes('fundamental')) return 1
    if (t.includes('đề 2') || t.includes('entity framework') || t.includes('linq')) return 2
    return 3
  }

  // Danh sách đề .NET toàn cục từ displayedList (để Banner và Tabs luôn có dữ liệu đầy đủ)
  const globalDotnetQuizzes = useMemo(() => {
    return displayedList.filter(isDotnetQuiz).sort((a, b) => getDotnetOrder(a.title) - getDotnetOrder(b.title))
  }, [displayedList])
  const globalDotnetQuiz1 = globalDotnetQuizzes.find(q => q.title.includes('Đề 1') || q.title.includes('Tổng hợp') || q.title.includes('Fundamental')) || globalDotnetQuizzes[0]
  const globalDotnetQuiz2 = globalDotnetQuizzes.find(q => q.title.includes('Đề 2') || q.title.includes('Entity Framework') || q.title.includes('LINQ')) || globalDotnetQuizzes[1]
  const globalDotnetTotalCount = globalDotnetQuizzes.reduce((acc, q) => acc + (q.questions?.length || q.questionCount || 0), 0) || 313

  const {
    cnpmQuizzes,
    qldaQuizzes,
    dotnetQuizzes,
    otherQuizzes,
    finalExamQuiz,
    midtermQuiz,
    qldaMidtermMaster,
    qldaMidtermTest,
    dotnetQuiz1,
    dotnetQuiz2,
    dotnetTotalQuestions
  } = useMemo(() => {
    const cnpm = []
    const qlda = []
    const dotnet = []
    const others = []
    filteredQuizzes.forEach(q => {
      if (isDotnetQuiz(q)) {
        dotnet.push(q)
      } else if (isQldaQuiz(q)) {
        qlda.push(q)
      } else if (isCnpmQuiz(q)) {
        cnpm.push(q)
      } else {
        others.push(q)
      }
    })
    dotnet.sort((a, b) => getDotnetOrder(a.title) - getDotnetOrder(b.title))
    cnpm.sort((a, b) => getCnpmOrder(a.title) - getCnpmOrder(b.title))
    qlda.sort((a, b) => getQldaOrder(a.title) - getQldaOrder(b.title))

    const finalExam = cnpm.find(q => 
      (q.title.includes('Toàn Diện') || q.title.includes('Toàn diện') || q.title.includes('Cuối Kỳ')) && !q.title.includes('Chuyên Đề')
    ) || cnpm[0]

    const midterm = cnpm.find(q =>
      q.title.includes('Trọng Tâm SE1, SE2, SE3') ||
      (q.title.includes('Giữa Kỳ') && !q.title.includes('Toàn Diện') && !q.title.includes('Chuyên Đề') && !q.title.includes('Cuối Kỳ'))
    )

    const qldaMidMaster = qlda.find(q => q.title.includes('Tổng Hợp Toàn Diện Ôn Thi Giữa Kỳ')) || qlda[0]
    const qldaMidTest = qlda.find(q => q.title.includes('Đề Ôn Thi Giữa Kỳ Trọng Tâm') && q.title.includes('Đề 1')) || qlda[1] || qlda[0]

    const dQuiz1 = dotnet.find(q => q.title.includes('Đề 1') || q.title.includes('Tổng hợp') || q.title.includes('Fundamental')) || dotnet[0]
    const dQuiz2 = dotnet.find(q => q.title.includes('Đề 2') || q.title.includes('Entity Framework') || q.title.includes('LINQ')) || dotnet[1]
    const dTotalQuestions = dotnet.reduce((acc, q) => acc + (q.questions?.length || q.questionCount || 0), 0)

    return {
      cnpmQuizzes: cnpm,
      qldaQuizzes: qlda,
      dotnetQuizzes: dotnet,
      otherQuizzes: others,
      finalExamQuiz: finalExam,
      midtermQuiz: midterm,
      qldaMidtermMaster: qldaMidMaster,
      qldaMidtermTest: qldaMidTest,
      dotnetQuiz1: dQuiz1,
      dotnetQuiz2: dQuiz2,
      dotnetTotalQuestions: dTotalQuestions
    }
  }, [filteredQuizzes])

  // Đề được làm nhiều
  const popularQuizzes = useMemo(() => {
    return [...displayedList]
      .filter(q => (q.totalAttempts || 0) > 0 || q.isPublished)
      .sort((a, b) => (b.totalAttempts || 0) - (a.totalAttempts || 0))
      .slice(0, 3)
  }, [displayedList])

  // Lọc và sắp xếp bảng điểm bài nộp (Gradebook & Proctoring)
  const filteredSubmissions = useMemo(() => {
    let list = [...submissions]

    if (submissionSearch.trim()) {
      const term = submissionSearch.toLowerCase()
      list = list.filter(s =>
        (s.student?.name || '').toLowerCase().includes(term) ||
        (s.student?.email || '').toLowerCase().includes(term) ||
        (s.quiz?.title || '').toLowerCase().includes(term)
      )
    }

    if (submissionQuizFilter) {
      list = list.filter(s => String(s.quizId || s.quiz?.id || s.quiz?._id) === String(submissionQuizFilter))
    }

    if (submissionViolationFilter === 'violations_only') {
      list = list.filter(s => (Number(s.tabSwitchCount) || 0) > 0)
    } else if (submissionViolationFilter === 'clean_only') {
      list = list.filter(s => (Number(s.tabSwitchCount) || 0) === 0)
    }

    if (submissionSortBy === 'newest') {
      list.sort((a, b) => new Date(b.completedAt || b.createdAt) - new Date(a.completedAt || a.createdAt))
    } else if (submissionSortBy === 'score_desc') {
      list.sort((a, b) => (Number(b.percentage) || 0) - (Number(a.percentage) || 0))
    } else if (submissionSortBy === 'score_asc') {
      list.sort((a, b) => (Number(a.percentage) || 0) - (Number(b.percentage) || 0))
    } else if (submissionSortBy === 'violations_desc') {
      list.sort((a, b) => (Number(b.tabSwitchCount) || 0) - (Number(a.tabSwitchCount) || 0))
    } else if (submissionSortBy === 'name') {
      list.sort((a, b) => (a.student?.name || '').localeCompare(b.student?.name || ''))
    }

    return list
  }, [submissions, submissionSearch, submissionQuizFilter, submissionViolationFilter, submissionSortBy])

  // Xuất file CSV bảng điểm và giám sát (UTF-8 BOM hỗ trợ chuẩn tiếng Việt)
  const handleExportAllCSV = () => {
    if (!filteredSubmissions.length) return

    const headers = [
      'STT',
      'Họ và tên thí sinh',
      'Email',
      'Đề thi',
      'Điểm số',
      'Tổng câu',
      'Tỷ lệ (%)',
      'Giám sát (Lần rời tab)',
      'Thời gian làm (giây)',
      'Ngày nộp bài'
    ]
    const rows = filteredSubmissions.map((r, idx) => [
      idx + 1,
      `"${(r.student?.name || 'Vô danh').replace(/"/g, '""')}"`,
      `"${(r.student?.email || '').replace(/"/g, '""')}"`,
      `"${(r.quiz?.title || 'Đề thi').replace(/"/g, '""')}"`,
      r.score,
      r.totalQuestions,
      `${r.percentage}%`,
      r.tabSwitchCount || 0,
      r.timeTakenSeconds || 0,
      `"${new Date(r.completedAt || r.createdAt).toLocaleString('vi-VN')}"`
    ])

    const csvContent = '\uFEFF' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n')
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.setAttribute('href', url)
    link.setAttribute('download', `Bang_Diem_Giam_Sat_${new Date().toISOString().slice(0, 10)}.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  // Xuất file Excel (.xlsx) chuẩn hóa định dạng và màu sắc
  const handleExportAllExcel = async () => {
    setExportingExcel(true)
    try {
      const res = await api.get('/results/teacher/export-excel', {
        responseType: 'blob'
      })
      const blob = new Blob([res.data], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `DUTQuiz_Bang_diem_${new Date().toISOString().slice(0, 10)}.xlsx`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
    } catch (err) {
      console.error('Lỗi khi tải file Excel:', err)
      alert('Không thể xuất file Excel: ' + (err.message || 'Lỗi kết nối'))
    } finally {
      setExportingExcel(false)
    }
  }

  // Summary Metrics
  const totalAttempts = canManage
    ? (submissions.length > 0 ? submissions.length : quizzes.reduce((sum, q) => sum + (q.totalAttempts || 0), 0))
    : studentResults.length

  const avgSystemScore = useMemo(() => {
    if (canManage && submissions.length > 0) {
      return Math.round(submissions.reduce((sum, s) => sum + (Number(s.percentage) || 0), 0) / submissions.length)
    }
    if (!canManage) {
      return studentResults.length
        ? Math.round(studentResults.reduce((sum, result) => sum + (Number(result.percentage) || 0), 0) / studentResults.length)
        : 0
    }
    return quizzes.length > 0
      ? Math.round(quizzes.reduce((sum, q) => sum + (q.averageScore || 0), 0) / quizzes.length)
      : 0
  }, [canManage, submissions, quizzes, studentResults])

  const totalViolationsCount = useMemo(() => {
    return submissions.filter(s => (Number(s.tabSwitchCount) || 0) > 0).length
  }, [submissions])

  const complianceRate = useMemo(() => {
    if (!submissions.length) return 100
    const cleanCount = submissions.filter(s => (Number(s.tabSwitchCount) || 0) === 0).length
    return Math.round((cleanCount / submissions.length) * 100)
  }, [submissions])

  const activityDays = useMemo(() => {
    const today = new Date()
    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - (6 - index))
      const count = submissions.reduce((total, submission) => {
        const submittedAt = submission.completedAt || submission.createdAt
        if (!submittedAt) return total
        const submittedDate = new Date(submittedAt)
        return submittedDate.toDateString() === date.toDateString() ? total + 1 : total
      }, 0)
      return {
        key: `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`,
        label: date.toLocaleDateString('vi-VN', { weekday: 'short' }),
        count
      }
    })
  }, [submissions])

  const topicPerformance = useMemo(() => {
    const grouped = new Map()
    submissions.forEach(submission => {
      const category = submission.quiz?.category || submission.quiz?.subject?.name
      const percentage = Number(submission.percentage)
      if (!category || !Number.isFinite(percentage)) return
      const current = grouped.get(category) || { total: 0, count: 0 }
      current.total += percentage
      current.count += 1
      grouped.set(category, current)
    })

    return Array.from(grouped, ([name, values]) => ({
      name,
      average: Math.round(values.total / values.count),
      count: values.count
    }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5)
  }, [submissions])

  const handleOverviewCreate = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const topic = String(formData.get('topic') || '').trim()
    if (!topic) {
      dashboardPromptRef.current?.focus()
      return
    }

    navigate('/quiz/create', {
      state: {
        dashboardAiDraft: {
          topic,
          count: Number(formData.get('count')) || 10,
          difficulty: String(formData.get('difficulty') || 'medium')
        }
      }
    })
  }

  const applyOverviewPrompt = (prompt) => {
    if (!dashboardPromptRef.current) return
    dashboardPromptRef.current.value = prompt
    dashboardPromptRef.current.focus()
  }

  const scrollToDashboardSection = (tab, sectionId) => {
    setActiveTab(tab)
    window.setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 0)
  }

  return (
    <div className="dashboard-page mx-auto max-w-[1440px] px-4 py-6 sm:px-6 sm:py-8 animate-fade-in">

      {/* BANNER CẢNH BÁO GIÁM SÁT THỜI GIAN THỰC (REAL-TIME PROCTORING ALERT) */}
      {latestViolation && (
        <div className="mb-6 flex items-center justify-between gap-4 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-amber-950 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-100">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-amber-200 text-amber-800 dark:bg-amber-800/60 dark:text-amber-100">
            <ShieldAlert size={24} />
            </span>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="flex items-center gap-1 rounded-full bg-amber-200 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-900 dark:bg-amber-800/60 dark:text-amber-100">
                <Radio size={10} /> Giám sát gian lận
                </span>
                <span className="text-[11px] text-amber-800/80 dark:text-amber-200/80">
                  {new Date(latestViolation.timestamp).toLocaleTimeString('vi-VN')}
                </span>
              </div>
              <p className="text-sm font-semibold mt-1">
                Thí sinh <span className="font-bold underline">{latestViolation.studentName}</span> vừa rời khỏi tab bài thi <span className="font-bold">"{latestViolation.quizTitle}"</span> (lần thứ <strong>{latestViolation.tabSwitchCount}</strong>)
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              type="button"
              onClick={() => {
                setActiveTab('submissions')
                setSubmissionViolationFilter('violations_only')
                setLatestViolation(null)
              }}
              className="rounded-xl bg-amber-800 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-amber-900"
            >
              Xem chi tiết
            </button>
            <button
              type="button"
              onClick={() => setLatestViolation(null)}
              className="rounded-xl p-1.5 text-amber-900 transition-colors hover:bg-amber-200 dark:text-amber-100 dark:hover:bg-amber-800/60"
              title="Đóng thông báo"
            >
              <X size={18} />
            </button>
          </div>
        </div>
      )}

      <div className={`dashboard-workspace ${canManage || user?.role === 'student' ? 'has-sidebar' : ''}`}>
        {(canManage || user?.role === 'student') && (
          <DashboardSidebar
            user={user}
            activeTab={activeTab}
            totalViolationsCount={totalViolationsCount}
            onTabChange={setActiveTab}
            onScrollTo={sectionId => scrollToDashboardSection('main', sectionId)}
          />
        )}

        <main className="dashboard-main">
          {isAdmin && activeTab === 'admin_center' ? (
            <AdminUsers isEmbedded={true} initialTab={adminActiveTab} />
          ) : (
            <>
              {canManage && (
                <DashboardOverview
                  user={user}
                  activeTab={activeTab}
                  searchTerm={searchTerm}
                  onSearchChange={setSearchTerm}
                  searchInputRef={searchInputRef}
                  promptRef={dashboardPromptRef}
                  onCreateFromPrompt={handleOverviewCreate}
                  onApplyPrompt={applyOverviewPrompt}
                  onOpenSubmissions={() => {
                    setActiveTab('submissions')
                    setSubmissionViolationFilter(totalViolationsCount > 0 ? 'violations_only' : 'all')
                  }}
                  onTabChange={setActiveTab}
                  onOpenAdminTab={(tab) => {
                    setAdminActiveTab(tab)
                    setActiveTab('admin_center')
                  }}
                  categories={categories}
                  quizzes={quizzes}
                  submissions={submissions}
                  liveAlerts={liveAlerts}
                  totalAttempts={totalAttempts}
                  avgSystemScore={avgSystemScore}
                  totalViolationsCount={totalViolationsCount}
                  activityDays={activityDays}
                  topicPerformance={topicPerformance}
                />
              )}

      {!canManage && (
      <section className="mb-6 overflow-hidden rounded-[24px] border border-brand-200 bg-brand-50 dark:border-brand-800 dark:bg-[var(--color-primary-soft)]">
        <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-[1.4fr_0.8fr] lg:items-center lg:p-8">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand-700 dark:bg-white/10 dark:text-brand-400">
                {isAdmin ? 'Không gian quản trị' : isTeacher ? 'Không gian giảng viên' : 'Không gian học tập'}
              </span>
              <span className="text-xs font-medium text-slate-600 dark:text-slate-300">{isAdmin ? 'Quản trị viên' : isTeacher ? 'Giảng viên' : 'Sinh viên'}</span>
            </div>
            <h1 className="max-w-2xl text-2xl font-bold leading-tight sm:text-3xl lg:text-[38px]">
              {user?.role === 'student'
                ? `Chào ${user?.name ? user.name.split(' ').slice(-1)[0] : 'bạn'}, hôm nay bạn muốn ôn môn nào?`
                : `Chào ${user?.name ? user.name.split(' ').slice(-1)[0] : 'bạn'}, hôm nay mình ra đề gì?`}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--text-secondary)] sm:text-base">
              {user?.role === 'student'
                ? 'Khám phá đề thi, luyện tập và theo dõi kết quả học tập của bạn.'
                : 'Tạo đề bằng AI, theo dõi kết quả lớp học và giúp sinh viên ôn tập hiệu quả hơn.'}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {canManage ? (
                <Link to="/quiz/create" className="btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold">
                  <Sparkles size={16} /> Mở công cụ tạo đề bằng AI
                </Link>
              ) : (
                <button type="button" onClick={() => setActiveTab('browse')} className="btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold">
                  <Compass size={16} /> Khám phá đề ôn tập
                </button>
              )}
              {canManage && (
                <button type="button" onClick={() => setActiveTab('submissions')} className="btn-secondary inline-flex items-center gap-2 px-4 py-3 text-sm">
                  <BarChart2 size={16} /> Xem bảng điểm
                </button>
              )}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <a href="#quick-review" className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-brand-300 dark:border-slate-700 dark:bg-[var(--card-bg)]">
              <span>
                <span className="block text-xs font-medium text-slate-600 dark:text-slate-300">Có 5 phút rảnh?</span>
                <span className="mt-1 block text-base font-semibold text-slate-900 dark:text-white">Ôn nhanh 5 phút</span>
              </span>
              <Coffee size={20} className="text-brand-600 dark:text-brand-400" />
            </a>
            <button type="button" onClick={() => setActiveTab('main')} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-brand-300 dark:border-slate-700 dark:bg-[var(--card-bg)]">
              <span>
                <span className="block text-xs font-medium text-slate-600 dark:text-slate-300">Bộ đề giữa kỳ</span>
                <span className="mt-1 block text-base font-semibold text-slate-900 dark:text-white">{qldaMidtermMaster?.questions?.length || 385} câu hỏi</span>
              </span>
              <BookOpen size={20} className="text-brand-600 dark:text-brand-400" />
            </button>
          </div>
        </div>

        {canManage && (
          <div className="flex flex-wrap gap-2 border-t border-brand-200 bg-white/60 px-5 py-3 dark:border-brand-800 dark:bg-black/10 sm:px-7">
            <button type="button" onClick={() => setActiveTab('main')} className={`dashboard-tab ${activeTab === 'main' ? 'is-active' : ''}`}>
              <BookOpen size={15} /> {isAdmin ? 'Tất cả đề thi' : 'Đề thi của tôi'}
            </button>
            <button type="button" onClick={() => setActiveTab('submissions')} className={`dashboard-tab ${activeTab === 'submissions' ? 'is-active' : ''}`}>
              <Award size={15} /> Bảng điểm và giám sát
              {submissions.length > 0 && <span className="dashboard-tab-count">{submissions.length}</span>}
            </button>
            <button type="button" onClick={() => setActiveTab('browse')} className={`dashboard-tab ${activeTab === 'browse' ? 'is-active' : ''}`}>
              <Compass size={15} /> Khám phá đề thi
            </button>
          </div>
        )}
      </section>
      )}

      {/* Bốn chỉ số quan trọng trên dashboard */}
      {!canManage && (
        <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-slate-200 sm:rounded-2xl sm:border sm:border-slate-200 sm:bg-white sm:shadow-sm dark:sm:divide-slate-700 dark:sm:border-slate-700 dark:sm:bg-[var(--card-bg)]">
          <button type="button" onClick={() => setActiveTab('main')} className="dashboard-metric">
            <span className="dashboard-metric-value">{quizzes.length}</span>
            <span className="dashboard-metric-label">{isAdmin ? 'Tổng số đề thi' : isTeacher ? 'Đề đã tạo' : 'Đề thi có sẵn'}</span>
          </button>
          <button type="button" onClick={() => navigate('/my-results')} className="dashboard-metric">
            <span className="dashboard-metric-value">{totalAttempts}</span>
            <span className="dashboard-metric-label">Lượt làm bài</span>
          </button>
          <div className="dashboard-metric">
            <span className="dashboard-metric-value">{avgSystemScore}%</span>
            <span className="dashboard-metric-label">Điểm trung bình</span>
          </div>
        </div>
      )}

      {user?.role === 'student' && (
        <StudentLearningWidgets
          results={studentResults}
          loading={studentResultsLoading}
          error={studentResultsError}
          userId={user?.id}
          onSelectTopic={category => {
            setSelectedCategory(category)
            scrollToDashboardSection('browse', 'quiz-library')
          }}
        />
      )}

      {activeTab !== 'submissions' && (categories.length > 0 || canManage) && (
        <section id="quiz-library" className="mb-8 scroll-mt-24">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-brand-600 dark:text-brand-400">Thư viện học tập</p>
              <h2 className="mt-1 text-[22px] font-bold text-slate-900 dark:text-white">Kho đề theo chủ đề</h2>
            </div>
            <span className="text-sm text-slate-500 dark:text-slate-400">{categories.length} chủ đề</span>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {categories.map((category, index) => {
              const categoryQuizzes = displayedList.filter(quiz => quiz.category === category)
              const questionCount = categoryQuizzes.reduce((count, quiz) => count + (quiz.questions?.length || quiz.questionCount || 0), 0)
              const isPopularCategory = popularQuizzes[0]?.category === category

              return (
                <button
                  type="button"
                  key={category}
                  onClick={() => {
                    const isDotnet = category.toLowerCase().includes('.net') || category.toLowerCase().includes('c#')
                    const isQlda = category.toLowerCase().includes('quản lý dự án') || category.toLowerCase().includes('qldacntt')
                    const isCnpm = category.toLowerCase().includes('công nghệ phần mềm')

                    if (selectedCategory === category) {
                      setSelectedCategory('')
                    } else {
                      setSelectedCategory(category)
                      if (isDotnet) {
                        setBannerSubjectTab('dotnet')
                        setIsDotnetExpanded(true)
                      } else if (isQlda) {
                        setBannerSubjectTab('qlda')
                        setIsQldaExpanded(true)
                      } else if (isCnpm) {
                        setBannerSubjectTab('cnpm')
                        setIsCnpmExpanded(true)
                      }
                      setTimeout(() => {
                        const target = document.getElementById('featured-exam-section') || document.getElementById('main-quizzes-hub')
                        if (target) {
                          target.scrollIntoView({ behavior: 'smooth', block: 'start' })
                        }
                      }, 80)
                    }
                  }}
                  aria-pressed={selectedCategory === category}
                  className={`topic-card ${selectedCategory === category ? 'is-selected' : ''}`}
                >
                  <span className="flex items-start justify-between gap-2">
                    <span className="topic-icon">
                      {category.toLowerCase().includes('.net') || category.toLowerCase().includes('c#') ? (
                        <Code2 size={19} />
                      ) : index === 0 ? (
                        <BookOpen size={19} />
                      ) : index === 1 ? (
                        <Layers size={19} />
                      ) : (
                        <GraduationCap size={19} />
                      )}
                    </span>
                    {isPopularCategory && <span className="topic-hot">Hot</span>}
                  </span>
                  <span className="mt-4 block line-clamp-2 text-sm font-semibold text-slate-900 dark:text-white">{category}</span>
                  <span className="mt-1 block text-xs text-slate-500 dark:text-slate-400">
                    {categoryQuizzes.length} đề · {questionCount} câu
                  </span>
                </button>
              )
            })}
            {canManage && (
              <Link to="/quiz/create" className="topic-card topic-card-create">
                <span className="topic-create-icon"><Plus size={20} /></span>
                <span className="mt-3 block text-sm font-semibold">Tạo đề mới</span>
                <span className="mt-1 block text-xs">Thêm đề cho chủ đề</span>
              </Link>
            )}
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* TAB 1: BẢNG ĐIỂM & GIÁM SÁT VI PHẠM PHÒNG THI (DEDICATED GRADEBOOK & PROCTORING FEED) */}
      {/* ========================================================================= */}
      {canManage && activeTab === 'submissions' && (
        <div className="space-y-6">
          {/* Section Header */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-[var(--card-bg)] sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-lg bg-brand-500 text-white">
                  <Award size={18} />
                </span>
                <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white">
                  Bảng Điểm Thí Sinh & Nhật Ký Giám Sát Phòng Thi
                </h2>
              </div>
              <p className="text-slate-600 dark:text-white/60 text-xs sm:text-sm mt-1.5 max-w-2xl">
                Theo dõi kết quả làm bài của từng thí sinh trong thời gian thực, phát hiện ngay các trường hợp chuyển tab mở Google / ChatGPT và tra cứu bài làm chi tiết.
              </p>
            </div>

            {/* Quick Metrics Chips */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="badge bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 text-xs py-1 px-2.5">
                Độ trung thực: {complianceRate}%
              </span>
              <button
                type="button"
                onClick={fetchTeacherSubmissions}
                disabled={loadingSubmissions}
                className="btn-secondary text-xs py-1.5 px-3 flex items-center gap-1.5"
                title="Tải lại dữ liệu mới nhất"
              >
                <RotateCcw size={13} className={loadingSubmissions ? 'animate-spin' : ''} />
                <span>Làm mới</span>
              </button>
            </div>
          </div>

          {/* Ribbon Controls: Search + Filter by Quiz + Filter by Violation + Sort + CSV Export */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 p-4 rounded-2xl bg-slate-100/80 dark:bg-white/[0.03] border border-slate-200 dark:border-white/8">
            <div className="flex items-center gap-3 flex-1 flex-wrap">
              {/* Search input */}
              <div className="relative min-w-56 flex-1 max-w-sm">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-white/40" />
                <input
                  type="text"
                  className="input text-xs py-2 pl-9 w-full"
                  placeholder="Tìm thí sinh, email, đề thi…"
                  value={submissionSearch}
                  onChange={e => setSubmissionSearch(e.target.value)}
                />
              </div>

              {/* Filter by Quiz */}
              <select
                className="input text-xs py-2 max-w-48 cursor-pointer"
                value={submissionQuizFilter}
                onChange={e => setSubmissionQuizFilter(e.target.value)}
              >
                <option value="">Tất cả đề thi ({quizzes.length})</option>
                {quizzes.map(q => (
                  <option key={q._id || q.id} value={q._id || q.id}>
                    {q.title}
                  </option>
                ))}
              </select>

              {/* Bộ lọc giám sát gian lận */}
              <select
                className="input text-xs py-2 max-w-56 cursor-pointer font-medium"
                value={submissionViolationFilter}
                onChange={e => setSubmissionViolationFilter(e.target.value)}
              >
                <option value="all">Tất cả bài thi ({submissions.length})</option>
                <option value="violations_only">Có vi phạm rời tab ({totalViolationsCount})</option>
                <option value="clean_only">Không có vi phạm</option>
              </select>

              {/* Sort by */}
              <select
                className="input text-xs py-2 max-w-48 cursor-pointer"
                value={submissionSortBy}
                onChange={e => setSubmissionSortBy(e.target.value)}
              >
                <option value="newest">Mới nộp nhất trước</option>
                <option value="violations_desc">Nhiều vi phạm nhất trước</option>
                <option value="score_desc">Điểm cao nhất</option>
                <option value="score_asc">Điểm thấp nhất</option>
                <option value="name">Tên thí sinh (A-Z)</option>
              </select>
            </div>

            {/* Export Actions & Live Proctoring Status */}
            <div className="flex items-center gap-2 self-end lg:self-auto flex-wrap">
              <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                <Radio size={12} className="animate-pulse text-emerald-500" />
                <span>Giám sát trực tiếp: Kết nối</span>
              </span>

              {liveAlerts.length > 0 && (
                <button
                  type="button"
                  onClick={() => setShowLiveFeed(f => !f)}
                  className={`btn-secondary text-xs py-2 px-3 flex items-center gap-1.5 ${showLiveFeed ? 'bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300' : ''}`}
                  title="Nhật ký vi phạm phòng thi thời gian thực"
                >
                  <BellRing size={13} className="text-amber-500" />
                  <span>Nhật ký vi phạm ({liveAlerts.length})</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleExportAllExcel}
                disabled={filteredSubmissions.length === 0 || exportingExcel}
                className="btn-primary text-xs py-2 px-3.5 flex items-center gap-1.5 whitespace-nowrap shadow-sm bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50"
                title="Xuất bảng điểm định dạng chuẩn Microsoft Excel (.xlsx) với định dạng màu sắc"
              >
                {exportingExcel ? <Loader2 size={14} className="animate-spin" /> : <FileSpreadsheet size={14} />}
                <span>Xuất Excel (.xlsx)</span>
              </button>

              <button
                type="button"
                onClick={handleExportAllCSV}
                disabled={filteredSubmissions.length === 0}
                className="btn-secondary text-xs py-2 px-3.5 flex items-center gap-1.5 whitespace-nowrap shadow-sm disabled:opacity-50"
                title="Xuất bảng điểm và danh sách vi phạm ra file CSV để mở bằng Excel"
              >
                <Download size={14} />
                <span>Xuất CSV</span>
              </button>
            </div>
          </div>

          {/* Real-time Violation Live Feed Drawer */}
          {showLiveFeed && liveAlerts.length > 0 && (
            <div className="mb-6 rounded-2xl border border-amber-300 bg-amber-50 p-4 dark:border-amber-800 dark:bg-amber-950/30">
              <div className="flex items-center justify-between mb-3 pb-2 border-b border-amber-500/20">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
                  <Radio size={14} className="animate-pulse text-amber-500" />
                  Nhật ký giám sát trực tiếp
                </span>
                <button
                  type="button"
                  onClick={() => setShowLiveFeed(false)}
                  className="text-xs text-amber-700 dark:text-amber-300 hover:underline"
                >
                  Thu gọn
                </button>
              </div>
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {liveAlerts.map((alert, aIdx) => (
                  <div key={aIdx} className="p-2.5 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="h-2 w-2 rounded-full bg-amber-600"></span>
                      <span className="font-bold text-slate-900 dark:text-white">{alert.studentName}</span>
                      <span className="text-slate-500 dark:text-white/40">({alert.quizTitle})</span>
                      {alert.reason && (
                        <span className="rounded border border-amber-300 bg-amber-100 px-1.5 py-0.5 text-[10px] font-medium text-amber-900 dark:border-amber-700 dark:bg-amber-900/40 dark:text-amber-100">
                          {alert.reason === 'sidebar_opened_violation' ? 'Mở Side Panel / Chia đôi MH'
                            : alert.reason === 'sidebar_shortcut_blocked' ? 'Bấm phím tắt Sidebar'
                            : alert.reason === 'extension_sidebar_detected' || alert.reason === 'extension_iframe_detected' ? 'Sidebar Extension can thiệp'
                            : alert.reason === 'loss_of_focus_extension' ? 'Mở Extension / Mất Focus'
                            : alert.reason === 'extension_injected' ? 'Extension AI tiêm DOM'
                            : alert.reason === 'exit_fullscreen' ? 'Thoát toàn màn hình'
                            : alert.reason === 'toolbar_extension_access' ? 'Rê chuột thanh công cụ'
                            : alert.reason === 'tab_hidden' ? 'Chuyển Tab'
                            : 'Mất tập trung'}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 font-mono shrink-0">
                      {alert.tabSwitchCount > 3 || alert.isDisqualified ? (
                        <span className="rounded-full bg-amber-800 px-2 py-0.5 text-[11px] font-bold text-white">
                          Đã đình chỉ thi ({alert.tabSwitchCount} lần)
                        </span>
                      ) : (
                        <span className="font-bold text-amber-800 dark:text-amber-300">Lần rời tab: {alert.tabSwitchCount}/3</span>
                      )}
                      <span className="text-slate-400 text-[11px]">{new Date(alert.timestamp).toLocaleTimeString('vi-VN')}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Loading state */}
          {loadingSubmissions && (
            <div className="flex flex-col items-center justify-center py-16 gap-3">
              <Loader2 size={32} className="animate-spin text-brand-500" />
              <p className="text-slate-600 dark:text-white/60 text-xs">Đang tải bảng điểm và nhật ký giám sát…</p>
            </div>
          )}

          {/* Empty state */}
          {!loadingSubmissions && filteredSubmissions.length === 0 && (
            <div className="card text-center py-16 border-dashed">
              <ShieldAlert size={40} className="text-slate-300 dark:text-white/20 mx-auto mb-3" />
              <p className="text-slate-800 dark:text-white/80 font-bold text-base">Không có dữ liệu bài nộp phù hợp</p>
              <p className="text-slate-500 dark:text-white/40 text-xs mt-1 max-w-md mx-auto">
                {submissionSearch || submissionQuizFilter || submissionViolationFilter !== 'all'
                  ? 'Không tìm thấy thí sinh nào khớp với bộ lọc hiện tại. Thử chọn "Tất cả bài thi" hoặc xóa từ khóa tìm kiếm.'
                  : 'Chưa có thí sinh nào làm và nộp bài thi nào của bạn.'}
              </p>
              {(submissionSearch || submissionQuizFilter || submissionViolationFilter !== 'all') && (
                <button
                  type="button"
                  onClick={() => {
                    setSubmissionSearch('')
                    setSubmissionQuizFilter('')
                    setSubmissionViolationFilter('all')
                    setSubmissionSortBy('newest')
                  }}
                  className="btn-secondary text-xs mt-4 py-1.5 px-3 inline-flex items-center gap-1.5"
                >
                  <RotateCcw size={13} /> Đặt lại bộ lọc
                </button>
              )}
            </div>
          )}

          {/* Bảng điểm và giám sát gian lận */}
          {!loadingSubmissions && filteredSubmissions.length > 0 && (
            <div className="card p-0 overflow-hidden border border-slate-200 dark:border-white/10 shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 dark:bg-white/5 border-b border-slate-200 dark:border-white/10 text-slate-600 dark:text-white/60 font-semibold uppercase tracking-wider">
                    <tr>
                      <th className="py-3.5 px-4 text-center w-12">#</th>
                      <th className="py-3.5 px-4 min-w-[200px]">Thí sinh</th>
                      <th className="py-3.5 px-4 min-w-[200px]">Đề thi</th>
                      <th className="py-3.5 px-4 text-center">Điểm số</th>
                      <th className="py-3.5 px-4 text-center">Tỷ lệ</th>
                      <th className="py-3.5 px-4 text-center min-w-[170px]">Giám sát gian lận</th>
                      <th className="py-3.5 px-4 text-center">Thời gian</th>
                      <th className="py-3.5 px-4">Thời điểm nộp</th>
                      <th className="py-3.5 px-4 text-right">Chi tiết</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-white/5">
                    {filteredSubmissions.map((sub, idx) => {
                      const subId = sub.id || sub._id
                      const pct = Number(sub.percentage) || 0
                      const pctColor = pct >= 80
                        ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/25'
                        : pct >= 50
                          ? 'text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/25'
                          : 'text-red-600 dark:text-red-400 bg-red-500/10 border-red-500/25'

                      const violations = Number(sub.tabSwitchCount) || 0
                      const studentName = sub.student?.name || 'Thí sinh ẩn danh'
                      const initial = studentName.charAt(0).toUpperCase()

                      return (
                        <tr
                          key={subId}
                          className="hover:bg-slate-50/80 dark:hover:bg-white/[0.03] transition-colors"
                        >
                          {/* STT */}
                          <td className="py-3 px-4 text-center text-slate-400 dark:text-white/40 font-mono font-medium">
                            {idx + 1}
                          </td>

                          {/* Student Info with Avatar */}
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2.5">
                              <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs bg-brand-500/15 text-brand-600 dark:text-brand-400 border border-brand-500/20 shrink-0">
                                {initial}
                              </div>
                              <div className="min-w-0">
                                <p className="font-semibold text-slate-900 dark:text-white truncate">
                                  {studentName}
                                </p>
                                <p className="text-[11px] text-slate-500 dark:text-white/40 font-mono truncate">
                                  {sub.student?.email || 'Chưa cung cấp email'}
                                </p>
                              </div>
                            </div>
                          </td>

                          {/* Quiz Title */}
                          <td className="py-3 px-4">
                            <p className="font-semibold text-slate-900 dark:text-white line-clamp-1">
                              {sub.quiz?.title || 'Đề thi trắc nghiệm'}
                            </p>
                            <div className="flex items-center gap-1.5 mt-0.5">
                              {sub.quiz?.category && (
                                <span className="text-[10px] bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-white/60 px-1.5 py-0.2 rounded font-medium">
                                  {sub.quiz.category}
                                </span>
                              )}
                              {sub.quiz?.difficulty && (
                                <DifficultyBadge level={sub.quiz.difficulty} />
                              )}
                            </div>
                          </td>

                          {/* Score */}
                          <td className="py-3 px-4 text-center font-mono font-bold text-slate-900 dark:text-white">
                            {sub.score}/{sub.totalQuestions}
                          </td>

                          {/* Percentage Badge */}
                          <td className="py-3 px-4 text-center">
                            <span className={`inline-block px-2.5 py-0.5 rounded-full font-mono font-bold text-[11px] border ${pctColor}`}>
                              {pct}%
                            </span>
                          </td>

                          {/* Trạng thái giám sát gian lận */}
                          <td className="py-3 px-4 text-center">
                            {violations > 0 ? (
                              <span className="inline-flex items-center gap-1 rounded-full border border-amber-300 bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 dark:border-amber-700 dark:bg-amber-900/40 dark:text-amber-200">
                                <AlertCircle size={12} />
                                <span>{violations} lần rời tab</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300">
                                <Check size={12} />
                                <span>Không có vi phạm</span>
                              </span>
                            )}
                          </td>

                          {/* Duration */}
                          <td className="py-3 px-4 text-center font-mono text-slate-600 dark:text-white/60">
                            {formatDuration(sub.timeTakenSeconds)}
                          </td>

                          {/* Completed At */}
                          <td className="py-3 px-4 text-slate-600 dark:text-white/60">
                            {sub.completedAt || sub.createdAt
                              ? new Date(sub.completedAt || sub.createdAt).toLocaleString('vi-VN', {
                                  day: '2-digit',
                                  month: '2-digit',
                                  year: 'numeric',
                                  hour: '2-digit',
                                  minute: '2-digit'
                                })
                              : '—'}
                          </td>

                          {/* Action Button: View Full Test Review */}
                          <td className="py-3 px-4 text-right">
                            <Link
                              to={`/quiz/results/${subId}`}
                              className="btn-secondary text-xs py-1.5 px-2.5 inline-flex items-center gap-1 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                              title="Xem chi tiết từng câu hỏi và đáp án của thí sinh"
                            >
                              <Eye size={13} />
                              <span className="hidden sm:inline">Xem bài</span>
                            </Link>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>

              {/* Table Footer Count */}
              <div className="p-3 bg-slate-50 dark:bg-white/[0.02] border-t border-slate-200 dark:border-white/5 flex items-center justify-between text-xs text-slate-500 dark:text-white/40">
                <span>Hiển thị <strong>{filteredSubmissions.length}</strong> / <strong>{submissions.length}</strong> bài làm</span>
                <span>Tự động đồng bộ từ cơ sở dữ liệu</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2 & 3: MAIN LIST (QUẢN LÝ ĐỀ THI / KHÁM PHÁ) */}
      {/* ========================================================================= */}
      {activeTab !== 'submissions' && (
        <>
          {/* LIVE RECENT SUBMISSIONS FEED BANNER (TÂM LÝ NGƯỜI DÙNG: CẬP NHẬT TỨC THÌ TRÊN TRANG CHỦ) */}
          {canManage && activeTab === 'browse' && (
            <section id="recent-submissions" className="mb-8 scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-[var(--card-bg)] sm:p-5">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                    <Users size={17} />
                  </span>
                  <div>
                    <h2 className="text-base font-bold text-slate-900 dark:text-white">Bài nộp gần nhất</h2>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">Cập nhật điểm số và tình trạng giám sát</p>
                  </div>
                </div>
                <button
                  onClick={() => setActiveTab('submissions')}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:underline dark:text-brand-400"
                >
                  Xem toàn bộ bảng điểm ({submissions.length}) <ArrowRight size={15} />
                </button>
              </div>

              {submissions.length > 0 ? (
                <div className="divide-y divide-slate-100 dark:divide-slate-700">
                  {submissions.slice(0, 4).map(sub => {
                  const subId = sub.id || sub._id
                  const violations = Number(sub.tabSwitchCount) || 0
                  const pct = Number(sub.percentage) || 0
                  return (
                    <Link
                      key={subId}
                      to={`/quiz/results/${subId}`}
                      className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 py-3 transition-colors hover:bg-slate-50 dark:hover:bg-white/[0.03] sm:grid-cols-[auto_minmax(0,1.3fr)_minmax(120px,0.8fr)_auto]"
                    >
                      <span className="grid h-9 w-9 place-items-center rounded-full bg-slate-100 text-sm font-bold text-slate-600 dark:bg-slate-700 dark:text-slate-200">
                        {(sub.student?.name || 'T').charAt(0).toUpperCase()}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-semibold text-slate-900 dark:text-white">{sub.student?.name || 'Thí sinh'}</span>
                        <span className="mt-0.5 block truncate text-xs text-slate-500 dark:text-slate-400">{sub.quiz?.title || 'Đề thi'}</span>
                      </span>
                      <span className="col-span-2 flex items-center gap-3 sm:col-span-1">
                        <span className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
                          <span className="block h-full rounded-full bg-[var(--color-success)]" style={{ width: `${Math.min(Math.max(pct, 0), 100)}%` }} />
                        </span>
                        <span className="w-10 text-right text-xs font-semibold text-slate-700 dark:text-slate-200">{pct}%</span>
                      </span>
                      <span className="justify-self-end">
                        {violations > 0 ? (
                          <span className="whitespace-nowrap rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-semibold text-amber-800 dark:bg-amber-900/40 dark:text-amber-200">
                            Rời tab {violations} lần
                          </span>
                        ) : (
                          <span className="whitespace-nowrap rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
                            Hoàn thành
                          </span>
                        )}
                      </span>
                    </Link>
                  )
                  })}
                </div>
              ) : (
                <div className="rounded-xl bg-slate-50 px-4 py-6 text-center dark:bg-white/[0.03]">
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Chưa có bài nộp nào</p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Kết quả của sinh viên sẽ xuất hiện tại đây sau khi hoàn thành bài thi.</p>
                </div>
              )}
            </section>
          )}

          {/* BANNER NỔI BẬT: KHU VỰC ÔN THI TRỌNG TÂM CÁC MÔN HỌC (.NET, QLDA CNTT & CÔNG NGHỆ PHẦN MỀM) */}
          <div id="featured-exam-section" className="featured-exam mb-6 scroll-mt-24">

            {/* Subject Switcher Tabs */}
            <div className="featured-exam__tabs">
              <div className="featured-exam__tab-list">
                <button
                  type="button"
                  onClick={() => {
                    setBannerSubjectTab('dotnet')
                    setIsDotnetExpanded(true)
                  }}
                  className={`featured-exam__tab ${bannerSubjectTab === 'dotnet' ? 'is-active' : ''}`}
                >
                  <Code2 size={13} />
                  <span>Lập trình .NET · Ôn tập</span>
                  <span className="featured-exam__tab-count">{globalDotnetTotalCount} câu</span>
                </button>

                <button
                  type="button"
                  onClick={() => setBannerSubjectTab('qlda')}
                  className={`featured-exam__tab ${bannerSubjectTab === 'qlda' ? 'is-active' : ''}`}
                >
                  <Sparkles size={13} />
                  <span>Quản lý dự án CNTT · Ôn giữa kỳ</span>
                  <span className="featured-exam__tab-count">{qldaMidtermMaster?.questions?.length || 385} câu</span>
                </button>

                <button
                  type="button"
                  onClick={() => setBannerSubjectTab('cnpm')}
                  className={`featured-exam__tab ${bannerSubjectTab === 'cnpm' ? 'is-active' : ''}`}
                >
                  <GraduationCap size={13} />
                  <span>Công nghệ phần mềm · Ôn cuối kỳ</span>
                  <span className="featured-exam__tab-count">133 câu</span>
                </button>
              </div>

              <div className="featured-exam__aside-note">
                <span>Có đáp án và giải thích chi tiết cho từng câu</span>
              </div>
            </div>

            {/* Tab: LẬP TRÌNH .NET & C# (CHẾ ĐỘ ÔN TẬP TỔNG HỢP & CHUYÊN ĐỀ) */}
            {bannerSubjectTab === 'dotnet' && (
              <div className="featured-exam__body animate-fade-in">
                <div className="featured-exam__copy">
                  <div className="featured-exam__meta">
                    <span className="featured-exam__pill featured-exam__pill--school">
                      <GraduationCap size={13} /> Ôn Tập Bách Khoa (DUT)
                    </span>
                    <span className="featured-exam__pill">
                      C# Fundamental • OOP • Exception • Generic • Interface • ADO.NET • Entity Framework
                    </span>
                    <span className="featured-exam__pill featured-exam__pill--count">
                      {globalDotnetTotalCount} câu ôn tập · {globalDotnetQuizzes.length} bộ đề
                    </span>
                  </div>
                  <h2 className="featured-exam__title">
                    Ngân hàng câu hỏi ôn tập: Lập trình .NET & C#
                  </h2>
                  <p className="featured-exam__description">
                    <strong>Chế độ ôn tập ({globalDotnetTotalCount} câu):</strong>
                    <span> Tự luyện không giới hạn thời gian, xem ngay đáp án Đúng/Sai và giải thích chi tiết sau mỗi câu. Đề 1 tổng hợp toàn diện C#, ADO.NET, Entity Framework & LINQ ({globalDotnetQuiz1?.questions?.length || 303} câu), Đề 2 chuyên sâu Entity Framework & LINQ ({globalDotnetQuiz2?.questions?.length || 10} câu).</span>
                  </p>

                  {/* Chuyên đề tags .NET */}
                  <div className="featured-exam__topics">
                    {globalDotnetQuiz1 && (
                      <Link
                        to={`/quiz/play/${globalDotnetQuiz1._id || globalDotnetQuiz1.id}?mode=practice`}
                        className="featured-exam__topic"
                      >
                        <span>Đề 1: C#, ADO.NET & EF ({globalDotnetQuiz1.questions?.length || 303} câu)</span>
                      </Link>
                    )}
                    {globalDotnetQuiz2 && (
                      <Link
                        to={`/quiz/play/${globalDotnetQuiz2._id || globalDotnetQuiz2.id}?mode=practice`}
                        className="featured-exam__topic"
                      >
                        <span>Đề 2: Entity Framework ({globalDotnetQuiz2.questions?.length || 10} câu)</span>
                      </Link>
                    )}
                    <span className="featured-exam__topic"><span>OOP & Interface</span></span>
                    <span className="featured-exam__topic"><span>Exception & Generics</span></span>
                    <span className="featured-exam__topic"><span>3-Layers Architecture</span></span>
                  </div>
                </div>

                <aside className="featured-exam__spotlight">
                  <div className="featured-exam__stat">
                    <span className="featured-exam__stat-label">Ngân hàng câu hỏi</span>
                    <div className="featured-exam__stat-value">
                      <strong>{globalDotnetTotalCount}</strong>
                      <span>câu</span>
                    </div>
                    <span className="featured-exam__stat-detail">
                      {globalDotnetQuizzes.length} bộ đề ôn tập có đáp án & lời giải
                    </span>
                  </div>
                  <div className="featured-exam__actions">
                    {globalDotnetQuiz1 && (
                      <Link
                        to={`/quiz/play/${globalDotnetQuiz1._id || globalDotnetQuiz1.id}?mode=practice`}
                        className="btn-primary flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold bg-emerald-600 hover:bg-emerald-500 border-emerald-600"
                      >
                        <Lightbulb size={16} />
                        <span>Vào ôn tập Đề 1 ({globalDotnetQuiz1.questions?.length || 303} câu)</span>
                      </Link>
                    )}
                    {globalDotnetQuiz2 && (
                      <Link
                        to={`/quiz/play/${globalDotnetQuiz2._id || globalDotnetQuiz2.id}?mode=practice`}
                        className="btn-secondary flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold"
                      >
                        <BookOpen size={13} />
                        <span>Vào ôn tập Đề 2 - Entity Framework ({globalDotnetQuiz2.questions?.length || 10} câu)</span>
                      </Link>
                    )}
                  </div>
                </aside>
              </div>
            )}

            {/* Tab 1: QUẢN LÝ DỰ ÁN CNTT (ÔN THI GIỮA KỲ) */}
            {bannerSubjectTab === 'qlda' && (
              <div className="featured-exam__body animate-fade-in">
                <div className="featured-exam__copy">
                  <div className="featured-exam__meta">
                    <span className="featured-exam__pill featured-exam__pill--school">
                      <GraduationCap size={13} /> Ôn Thi Giữa Kỳ Bách Khoa
                    </span>
                    <span className="featured-exam__pill">
                      Bám sát 3 Slide: 1.TongQuanQLDA • 2.ProjectDefinition • 3.Project planning
                    </span>
                    <span className="featured-exam__pill featured-exam__pill--count">
                      {qldaMidtermMaster?.questions?.length || 385} câu giữa kỳ · 27 bộ đề
                    </span>
                  </div>
                  <h2 className="featured-exam__title">
                    Ngân hàng ôn thi giữa kỳ: Quản lý dự án CNTT
                  </h2>
                  <p className="featured-exam__description">
                    <strong>Đề ôn giữa kỳ ({qldaMidtermMaster?.questions?.length || 385} câu):</strong>
                    <span> Ôn tập quản lý dự án, lập kế hoạch, tiến độ, chi phí, rủi ro và chất lượng phần mềm.</span>
                  </p>

                  {/* Chuyên đề tags QLDA */}
                  <div className="featured-exam__topics">
                    {qldaMidtermMaster && (
                      <Link
                        to={`/quiz/play/${qldaMidtermMaster._id || qldaMidtermMaster.id}?mode=practice`}
                        className="featured-exam__topic"
                      >
                        <span>Toàn diện giữa kỳ ({qldaMidtermMaster.questions?.length || 385} câu)</span>
                      </Link>
                    )}
                    {qldaQuizzes.filter(q => q.title.includes('Trọng Tâm') || q.title.includes('Chuyên Đề')).slice(0, 5).map(q => (
                      <Link
                        key={q._id || q.id}
                        to={`/quiz/play/${q._id || q.id}?mode=practice`}
                        className="featured-exam__topic"
                      >
                        <span>{q.title.replace('Đề Ôn Thi Giữa Kỳ Trọng Tâm - Quản Lý Dự Án CNTT ', '').replace('Chuyên Đề ', '')}</span>
                      </Link>
                    ))}
                  </div>
                </div>

                <aside className="featured-exam__spotlight">
                  <div className="featured-exam__stat">
                    <span className="featured-exam__stat-label">Ngân hàng câu hỏi</span>
                    <div className="featured-exam__stat-value">
                      <strong>{qldaMidtermMaster?.questions?.length || 385}</strong>
                      <span>câu</span>
                    </div>
                    <span className="featured-exam__stat-detail">
                      {qldaQuizzes.length > 0 ? `${qldaQuizzes.length} bộ đề theo chủ đề` : 'Đang cập nhật chủ đề'}
                    </span>
                  </div>
                  <div className="featured-exam__actions">
                    {qldaMidtermMaster && (
                      <Link
                        to={`/quiz/play/${qldaMidtermMaster._id || qldaMidtermMaster.id}?mode=practice`}
                        className="btn-primary flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold"
                      >
                        <Lightbulb size={16} />
                        <span>Vào ôn giữa kỳ</span>
                      </Link>
                    )}
                    {qldaMidtermTest && (
                      <Link
                        to={`/quiz/play/${qldaMidtermTest._id || qldaMidtermTest.id}`}
                        className="btn-secondary py-2.5 px-4 text-xs font-semibold flex items-center justify-center gap-1.5 text-slate-700 dark:text-white/80 hover:text-slate-900 dark:hover:text-white"
                      >
                        <Play size={12} fill="currentColor" />
                        <span>Thi thử · 40 câu · 45 phút</span>
                      </Link>
                    )}
                    {!qldaMidtermMaster && !qldaMidtermTest && (
                      <p className="featured-exam__empty">Bộ đề đang cập nhật. Bạn có thể khám phá kho đề bên dưới.</p>
                    )}
                  </div>
                </aside>
              </div>
            )}

            {/* Tab 2: CÔNG NGHỆ PHẦN MỀM (ÔN THI CUỐI KỲ) */}
            {bannerSubjectTab === 'cnpm' && (
              <div className="featured-exam__body animate-fade-in">
                {(() => {
                  const allCount = finalExamQuiz?.questions?.length || 133
                  const midtermCount = midtermQuiz?.questions?.length || 99
                  const topicQuizzes = cnpmQuizzes.slice(0, 7)

                  return (
                    <>
                      <div className="featured-exam__copy">
                        <div className="featured-exam__meta">
                          <span className="featured-exam__pill featured-exam__pill--school">
                            <GraduationCap size={13} /> Ôn Thi Cuối Kỳ Bách Khoa
                          </span>
                          <span className="featured-exam__pill">
                            Trọn bộ 133 câu hỏi chuẩn hóa SE1–SE5
                          </span>
                          <span className="featured-exam__pill featured-exam__pill--count">
                            Có lời giải chi tiết
                          </span>
                        </div>
                        <h2 className="featured-exam__title">
                          Ngân hàng ôn thi cuối kỳ: Công nghệ phần mềm
                        </h2>
                        <p className="featured-exam__description">
                          <strong>Đề ôn cuối kỳ ({allCount} câu):</strong>
                          <span> Gồm năm chuyên đề từ kiến thức nền tảng đến thiết kế, kiến trúc và kiểm thử phần mềm.</span>
                        </p>

                        {/* Chuyên đề tags */}
                        <div className="featured-exam__topics">
                          {topicQuizzes.map(q => {
                            const count = q.questions?.length || 0
                            let label = q.title
                            if (q.title.includes('Toàn Diện') || q.title.includes('Toàn diện') || q.title.includes('Cuối Kỳ')) {
                              label = `Đề cuối kỳ (${count} câu)`
                            } else if (q.title.includes('Trọng Tâm SE1, SE2, SE3') || (q.title.includes('Giữa Kỳ') && !q.title.includes('Chuyên Đề'))) {
                              label = `Đề giữa kỳ (${count} câu)`
                            } else {
                              label = q.title.replace('Chuyên Đề ', '').replace(' (Ôn Giữa Kỳ)', ` (${count} câu)`).replace(' (Ôn Cuối Kỳ)', ` (${count} câu)`)
                            }
                            return (
                              <Link
                                key={q._id || q.id}
                                to={`/quiz/play/${q._id || q.id}?mode=practice`}
                                className="featured-exam__topic"
                              >
                                <span>{label}</span>
                              </Link>
                            )
                          })}
                        </div>
                      </div>

                      <aside className="featured-exam__spotlight">
                        <div className="featured-exam__stat">
                          <span className="featured-exam__stat-label">Ngân hàng câu hỏi</span>
                          <div className="featured-exam__stat-value">
                            <strong>{allCount}</strong>
                            <span>câu</span>
                          </div>
                          <span className="featured-exam__stat-detail">
                            {topicQuizzes.length > 0 ? `${topicQuizzes.length} bộ đề theo chủ đề` : 'Đang cập nhật chủ đề'}
                          </span>
                        </div>
                        <div className="featured-exam__actions">
                          {finalExamQuiz && (
                            <Link
                              to={`/quiz/play/${finalExamQuiz._id || finalExamQuiz.id}?mode=practice`}
                              className="btn-primary flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold"
                            >
                              <Lightbulb size={16} />
                              <span>Vào ôn cuối kỳ</span>
                            </Link>
                          )}
                          {midtermQuiz && (
                            <Link
                              to={`/quiz/play/${midtermQuiz._id || midtermQuiz.id}?mode=practice`}
                              className="btn-secondary py-2.5 px-4 text-xs font-semibold flex items-center justify-center gap-1.5 text-slate-700 dark:text-white/80 hover:text-slate-900 dark:hover:text-white"
                            >
                              <BookOpen size={13} />
                              <span>Ôn giữa kỳ · {midtermCount} câu</span>
                            </Link>
                          )}
                          {!finalExamQuiz && !midtermQuiz && (
                            <p className="featured-exam__empty">Bộ đề đang cập nhật. Bạn có thể khám phá kho đề bên dưới.</p>
                          )}
                        </div>
                      </aside>
                    </>
                  )
                })()}
              </div>
            )}
          </div>

          {/* Khu vực ôn nhanh 5 phút. */}
          <section id="quick-review" className="quick-review-panel mb-6 scroll-mt-24">
            <div className="quick-review-mark">
                <span>05</span>
                <small>phút</small>
            </div>
            <div className="quick-review-copy">
                <p className="quick-review-eyebrow">Khoảng nghỉ có ích</p>
                <div className="quick-review-heading">
                  <h3>Có 5 phút rảnh?</h3>
                  <span>Ôn nhanh 5 phút</span>
                </div>
                <p className="quick-review-description">
                  Chọn một đề luyện tập ngắn và xem giải thích ngay sau mỗi câu.
                </p>
            </div>
            {popularQuizzes[0] ? (
              <Link
                to={`/quiz/play/${popularQuizzes[0]._id || popularQuizzes[0].id}?mode=practice`}
                className="quick-review-action"
              >
                <span>Vào ôn nhanh</span> <ArrowRight size={15} />
              </Link>
            ) : (
              <button type="button" onClick={() => setActiveTab('browse')} className="quick-review-action">
                Chọn đề ôn tập <ArrowRight size={15} />
              </button>
            )}
          </section>

          {/* Đề được làm nhiều */}
          {popularQuizzes.length > 0 && (
            <section className="popular-section mb-8">
              <div className="dashboard-editorial-heading">
                <div>
                  <p className="dashboard-section-eyebrow">Luyện tập cùng cộng đồng</p>
                  <h2><Flame size={19} /> Đề được làm nhiều</h2>
                </div>
                <span className="dashboard-section-count">{popularQuizzes.length} bộ đề</span>
              </div>

              <div className="popular-quiz-grid">
                {popularQuizzes.map((quiz, index) => {
                  const qId = quiz._id || quiz.id
                  const rating = Number(quiz.rating)
                  const author = quiz.createdBy?.name || quiz.creatorName || 'Giảng viên'
                  return (
                    <div
                      key={qId}
                      onClick={() => setInspectQuiz(quiz)}
                      className="popular-quiz-card group"
                    >
                      <span className="popular-quiz-rank" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                      <div className="popular-quiz-content">
                        <div className="popular-quiz-meta">
                          <DifficultyBadge level={quiz.difficulty} />
                          <span className="popular-quiz-attempts">
                            {rating > 0 && <span className="popular-quiz-rating"><Star size={13} fill="currentColor" /> {rating.toFixed(1)}</span>}
                            <span>{quiz.totalAttempts || 0} lượt thi</span>
                          </span>
                        </div>
                        <h3 className="popular-quiz-title">
                          {quiz.title}
                        </h3>
                        {quiz.description && <p className="popular-quiz-description">{quiz.description}</p>}
                        <p className="popular-quiz-author">Biên soạn bởi {author}</p>
                      </div>

                      <div className="popular-quiz-footer">
                        <span className="popular-quiz-category">{quiz.category || 'Chung'}</span>
                        <div>
                          {quiz.quizType === 'practice' ? (
                            <Link
                              to={`/quiz/play/${qId}?mode=practice`}
                              onClick={e => e.stopPropagation()}
                              className="popular-quiz-action"
                              title="Góc Ôn tập: xem Đúng/Sai và giải thích ngay"
                            >
                              <span>Ôn tập</span> <ArrowRight size={11} />
                            </Link>
                          ) : (
                            <Link
                              to={`/quiz/play/${qId}`}
                              onClick={e => e.stopPropagation()}
                              className="popular-quiz-action"
                              title="Phòng thi trực tuyến: tính giờ & giám sát vi phạm"
                            >
                              <span>Vào thi</span> <ArrowRight size={11} />
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </section>
          )}

          {/* Khám phá thêm kiến thức */}
          {!isAdmin && <section className="knowledge-section mb-8">
            <div className="dashboard-editorial-heading">
              <div>
                <p className="dashboard-section-eyebrow">Mở rộng góc nhìn</p>
                <h2><Compass size={19} /> Khám phá thêm kiến thức</h2>
              </div>
              <span className="dashboard-section-note">
                Khám phá sâu kiến thức bổ trợ mà không làm gián đoạn luồng làm việc chính
              </span>
            </div>

            <div className="knowledge-grid">
              {INTRIGUING_BRANCHES_DATA.map((branch) => {
                const IconComp = branch.icon
                return (
                  <div
                    key={branch.id}
                    onClick={() => setSelectedBranch(branch)}
                    className="knowledge-card group"
                  >
                    <div className="knowledge-card-content">
                      <div className="knowledge-card-meta">
                        <span className="knowledge-card-category">
                          {branch.badge}
                        </span>
                        <span className="knowledge-card-time">
                          <Clock size={11} /> {branch.time}
                        </span>
                      </div>
                      <div className="knowledge-card-heading">
                        <div className="knowledge-card-icon">
                          <IconComp size={16} />
                        </div>
                        <h3 className="knowledge-card-title">
                          {branch.title}
                        </h3>
                      </div>
                      <p className="knowledge-card-summary">
                        {branch.summary}
                      </p>
                    </div>

                    <div className="knowledge-card-footer">
                      <span>Đọc thêm</span>
                      <ArrowRight size={13} />
                    </div>
                  </div>
                )
              })}
            </div>
          </section>}

          {/* TITLED SECTION: ALL QUIZZES WITH FILTERS & ALTERNATIVE VIEWS */}
          <div id="main-quizzes-hub" className="scroll-mt-24">
            {/* Ribbon: Filter Controls + Search + Grid/Table Toggle */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 p-4 rounded-2xl bg-slate-100/80 dark:bg-white/[0.03] border border-slate-200 dark:border-white/8">
              <div className="flex items-center gap-3 flex-1 flex-wrap">
                {/* Search Input */}
                <div className="relative min-w-48 flex-1 max-w-xs">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-white/40" />
                  <input
                    ref={!canManage ? searchInputRef : undefined}
                    type="text"
                    className="input text-xs py-2 pl-9 pr-16"
                    placeholder="Tìm kiếm theo tiêu đề, danh mục…"
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                  />
                  <kbd className="hidden sm:inline-block absolute right-2.5 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-[10px] font-mono text-slate-400 dark:text-white/40 bg-slate-200/80 dark:bg-white/10 rounded pointer-events-none">
                    / hoặc ⌘K
                  </kbd>
                </div>

                {/* Bộ lọc Phân tách Độc lập: Thi vs Ôn tập */}
                <div className="inline-flex rounded-xl bg-slate-200/80 dark:bg-white/10 p-0.5 border border-slate-300 dark:border-white/10 text-xs shrink-0">
                  <button
                    type="button"
                    onClick={() => setSelectedQuizType('all')}
                    className={`px-2.5 py-1.5 rounded-lg font-bold transition-all ${
                      selectedQuizType === 'all'
                        ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    Tất cả
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedQuizType('exam')}
                    className={`px-2.5 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1 ${
                      selectedQuizType === 'exam'
                        ? 'bg-brand-600 text-white shadow-xs'
                        : 'text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <span>Phòng thi</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedQuizType('practice')}
                    className={`px-2.5 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1 ${
                      selectedQuizType === 'practice'
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <span>Ôn tập</span>
                  </button>
                </div>

                {/* Difficulty Filter */}
                <select
                  className="input text-xs py-2 max-w-36 cursor-pointer"
                  value={selectedDifficulty}
                  onChange={e => setSelectedDifficulty(e.target.value)}
                >
                  <option value="">Tất cả độ khó</option>
                  <option value="easy">Dễ (Easy)</option>
                  <option value="medium">Trung bình</option>
                  <option value="hard">Khó (Hard)</option>
                </select>

                {/* Category Filter */}
                {categories.length > 0 && (
                  <select
                    className="input text-xs py-2 max-w-40 cursor-pointer"
                    value={selectedCategory}
                    onChange={e => setSelectedCategory(e.target.value)}
                  >
                    <option value="">Tất cả danh mục</option>
                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                )}
              </div>

              {/* Alternative Views Switch: Grid vs Table */}
              <div className="flex items-center gap-1.5 self-end sm:self-auto">
                <span className="text-slate-600 dark:text-white/60 text-xs mr-1 hidden sm:inline font-medium">Hiển thị:</span>
                <div className="inline-flex rounded-xl bg-white dark:bg-white/5 p-1 border border-slate-200 dark:border-white/10 text-xs">
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    className={`p-1.5 rounded-lg transition-colors ${
                      viewMode === 'grid' ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white'
                    }`}
                    title="Dạng thẻ lưới (Grid View)"
                  >
                    <LayoutGrid size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('table')}
                    className={`p-1.5 rounded-lg transition-colors ${
                      viewMode === 'table' ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white'
                    }`}
                    title="Dạng danh sách bảng (Table List View)"
                  >
                    <List size={14} />
                  </button>
                </div>
              </div>
            </div>

            {loading && (
              <div className="flex justify-center py-16">
                <Loader2 size={28} className="animate-spin text-brand-500" />
              </div>
            )}

            {error && (
              <div className="card text-red-600 dark:text-red-400 flex items-center gap-2 mb-6 border border-red-200 dark:border-red-500/20">
                <AlertCircle size={16} /> <span>{error}</span>
              </div>
            )}

            {!loading && filteredQuizzes.length === 0 && (
              <div className="card text-center py-16">
                <BookOpen size={36} className="text-slate-300 dark:text-white/20 mx-auto mb-3" />
                <p className="text-slate-800 dark:text-white/70 font-semibold">Chưa có đề thi nào phù hợp</p>
                <p className="text-slate-500 dark:text-white/30 text-xs mt-1">
                  Thử thay đổi từ khóa tìm kiếm hoặc bấm nút Tạo đề thi mới.
                </p>
              </div>
            )}

            {/* TWO-PANEL / ONE-WINDOW DRILLDOWN: MAIN LIST + QUICK INSPECTOR */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className={`${inspectQuiz && !isFloatingInspector ? 'lg:col-span-8' : 'lg:col-span-12'} transition-all duration-300`}>

                {/* VIEW MODE 1: CARD GRID VIEW */}
                {viewMode === 'grid' && (
                  <div>
                    {/* MASTER SUBJECT HUB: LẬP TRÌNH .NET & C# (GỘP TOÀN BỘ 2 BỘ ĐỀ ÔN TẬP CHUẨN DUT) */}
                    {dotnetQuizzes.length > 0 && (
                      <div className="mb-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:border-brand-300 dark:border-slate-700 dark:bg-[var(--card-bg)] dark:hover:border-brand-500">
                        {/* Subject Header */}
                        <div className="p-5 sm:p-6">
                          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                            <div className="flex items-start gap-4">
                              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-purple-50 text-purple-600 dark:bg-purple-500/15 dark:text-purple-300 sm:h-14 sm:w-14">
                                <Code2 size={28} />
                              </div>
                              <div>
                                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                                  <span className="px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-bold bg-purple-500/15 text-purple-700 dark:text-purple-300 border border-purple-500/30 flex items-center gap-1">
                                    <Sparkles size={11} /> Môn Học Trọng Tâm
                                  </span>
                                  <span className="px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
                                    Chế độ ôn tập
                                  </span>
                                  <span className="px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-semibold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/25">
                                    {dotnetTotalQuestions || 75} Câu Độc Bản • {dotnetQuizzes.length} Bộ Đề
                                  </span>
                                </div>
                                <h3 className="font-display font-extrabold text-slate-900 dark:text-white text-lg sm:text-xl leading-tight">
                                  Môn Học: Lập Trình .NET & C#
                                </h3>
                                <p className="text-slate-600 dark:text-white/70 text-xs sm:text-sm mt-1.5 leading-relaxed max-w-2xl">
                                  Tổng hợp ngân hàng trắc nghiệm ôn tập chuẩn hóa Đại học Bách Khoa (DUT): C# Fundamental, OOP, Exception, Generic Programming, Interface, ADO.NET, 3-Layers và Chuyên đề Entity Framework. Kèm đáp án chuẩn và lời giải thích chi tiết tức thì cho từng câu.
                                </p>
                              </div>
                            </div>

                            {/* Quick Actions */}
                            <div className="flex flex-wrap items-center gap-2 sm:self-start lg:self-center shrink-0">
                              {dotnetQuiz1 && (
                                <Link
                                  to={`/quiz/play/${dotnetQuiz1._id || dotnetQuiz1.id}?mode=practice`}
                                  className="btn-primary flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold sm:text-sm bg-emerald-600 hover:bg-emerald-500 border-emerald-600"
                                  title="Vào luyện Đề 1 tổng hợp 65 câu ở chế độ ôn tập"
                                >
                                  <Lightbulb size={15} />
                                  <span>Vào Ôn Đề 1 ({dotnetQuiz1.questions?.length || 65} Câu)</span>
                                </Link>
                              )}
                              {dotnetQuiz2 && (
                                <Link
                                  to={`/quiz/play/${dotnetQuiz2._id || dotnetQuiz2.id}?mode=practice`}
                                  className="px-3.5 py-2.5 rounded-xl border border-purple-200 dark:border-purple-500/30 bg-purple-50 dark:bg-purple-950/30 hover:bg-purple-100 text-purple-700 dark:text-purple-300 font-semibold text-xs flex items-center gap-1.5 transition-colors"
                                  title="Vào luyện Đề 2 chuyên đề Entity Framework 10 câu ở chế độ ôn tập"
                                >
                                  <BookOpen size={13} />
                                  <span>Ôn Đề 2 - EF ({dotnetQuiz2.questions?.length || 10} Câu)</span>
                                </Link>
                              )}
                              <button
                                type="button"
                                onClick={() => setIsDotnetExpanded(!isDotnetExpanded)}
                                className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-white/5 hover:bg-slate-50 dark:hover:bg-white/10 text-slate-700 dark:text-white/80 font-medium text-xs flex items-center gap-1.5 transition-colors shadow-xs"
                              >
                                <FolderOpen size={13} className="text-purple-500" />
                                <span>{isDotnetExpanded ? `Thu gọn ${dotnetQuizzes.length} đề ôn tập` : `Xem ${dotnetQuizzes.length} đề ôn tập`}</span>
                                {isDotnetExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                              </button>
                            </div>
                          </div>

                          {/* Topics Summary Chips */}
                          <div className="mt-4 pt-3.5 border-t border-slate-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-600 dark:text-white/60">
                              <span className="font-semibold text-slate-800 dark:text-white/80 mr-1">Chủ đề ôn tập:</span>
                              <span className="px-2 py-0.5 rounded-md bg-purple-500/10 text-purple-700 dark:text-purple-300 font-semibold">C# Fundamental</span>
                              <span className="px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 font-semibold">OOP C# & Interface</span>
                              <span className="px-2 py-0.5 rounded-md bg-rose-500/10 text-rose-700 dark:text-rose-300 font-semibold">Exception Handling</span>
                              <span className="px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-700 dark:text-blue-300 font-semibold">Generic Programming</span>
                              <span className="px-2 py-0.5 rounded-md bg-teal-500/10 text-teal-700 dark:text-teal-300 font-semibold">ADO.NET & 3-Layers</span>
                              <span className="px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-700 dark:text-amber-300 font-semibold">Entity Framework & LINQ (Đề 2)</span>
                            </div>
                            <button
                              type="button"
                              onClick={() => setIsDotnetExpanded(!isDotnetExpanded)}
                              className="text-xs text-purple-600 dark:text-purple-400 hover:underline font-semibold flex items-center gap-1"
                            >
                              <span>{isDotnetExpanded ? 'Thu gọn danh sách đề' : `Mở rộng ${dotnetQuizzes.length} đề để chọn`}</span>
                              {isDotnetExpanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                            </button>
                          </div>
                        </div>

                        {/* Sub-Quizzes Nested List (when expanded or when searching) */}
                        {(isDotnetExpanded || searchTerm.trim().length > 0) && (
                          <div className="p-4 sm:p-5 bg-slate-50/80 dark:bg-black/25 border-t border-slate-200/80 dark:border-white/10 animate-fade-in">
                            <div className="flex items-center justify-between mb-3.5">
                              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-white/60 flex items-center gap-1.5">
                                <Layers size={14} className="text-purple-500" /> Các bộ đề ôn tập Lập Trình .NET ({dotnetQuizzes.length})
                              </h4>
                              <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">Chế độ ôn tập: hiện đáp án và giải thích ngay</span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
                              {dotnetQuizzes.map(quiz => {
                                const qId = quiz._id || quiz.id
                                const creatorName = quiz.createdBy?.name || quiz.creatorName || 'Giảng viên'
                                const isOwner = user && (String(quiz.createdBy?.id || quiz.createdBy) === String(user.id))
                                const canEdit = isAdmin || isOwner

                                return (
                                  <div
                                    key={qId}
                                    tabIndex={0}
                                    role="button"
                                    aria-label={`Xem chi tiết đề ôn tập ${quiz.title}`}
                                    onClick={() => setInspectQuiz(quiz)}
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault()
                                        setInspectQuiz(quiz)
                                      }
                                    }}
                                    className={`card p-4 flex flex-col justify-between group focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 cursor-pointer transition-all ${
                                      inspectQuiz && (inspectQuiz._id === qId || inspectQuiz.id === qId)
                                        ? 'ring-2 ring-purple-500/80 bg-purple-50/40 dark:bg-purple-500/[0.08] shadow-md shadow-purple-500/10'
                                        : 'border-purple-500/30 bg-white/95 dark:bg-white/[0.04] shadow-sm hover:shadow-md hover:border-purple-500/60'
                                    }`}
                                  >
                                    <div>
                                      <div className="flex items-start justify-between gap-2 mb-2">
                                        <h4 className="font-display font-bold text-slate-900 dark:text-white text-sm leading-snug line-clamp-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                                          {quiz.title}
                                        </h4>
                                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 whitespace-nowrap">
                                          Ôn tập
                                        </span>
                                      </div>

                                      {quiz.description && (
                                        <p className="text-slate-600 dark:text-white/60 text-xs mb-3 line-clamp-3 leading-relaxed">
                                          {quiz.description}
                                        </p>
                                      )}

                                      <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-white/50 mb-3 pt-2 border-t border-slate-100 dark:border-white/5">
                                        <span className="flex items-center gap-1 font-semibold text-slate-800 dark:text-white/80">
                                          <BookOpen size={12} className="text-purple-500" /> {quiz.questions?.length || quiz.questionCount || 0} câu
                                        </span>
                                        <span>•</span>
                                        <span className="flex items-center gap-1">
                                          <CheckCircle2 size={12} className="text-emerald-500" /> Lời giải chi tiết
                                        </span>
                                      </div>
                                    </div>

                                    <div className="flex items-center justify-between text-xs pt-3 border-t border-slate-100 dark:border-white/5 mt-auto">
                                      <span className="text-slate-500 dark:text-white/50 text-[11px]">Bởi: {creatorName}</span>

                                      <div className="flex items-center gap-2" onClick={e => e.stopPropagation()}>
                                        {canEdit && (
                                          <div className="flex items-center gap-0.5 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-200 bg-slate-100/90 dark:bg-white/10 px-1 py-0.5 rounded-lg mr-1 border border-slate-200 dark:border-white/10">
                                            <Link
                                              to={`/quiz/edit/${qId}`}
                                              className="p-1 rounded text-slate-500 hover:text-brand-600 dark:hover:text-white hover:bg-white dark:hover:bg-white/20 transition-colors"
                                              title="[Hover Tool] Chỉnh sửa đề thi"
                                            >
                                              <Edit2 size={12} />
                                            </Link>
                                            <button
                                              onClick={() => handleDuplicateQuiz(quiz)}
                                              className="p-1 rounded text-slate-500 hover:text-brand-600 dark:hover:text-white hover:bg-white dark:hover:bg-white/20 transition-colors"
                                              title="[Hover Tool / Macro] Nhân bản đề thi 1-Click"
                                            >
                                              <Copy size={12} />
                                            </button>
                                            <button
                                              onClick={() => deleteQuiz(qId, quiz.title)}
                                              disabled={deletingId === qId}
                                              className="p-1 rounded text-slate-500 hover:text-red-600 dark:hover:text-red-400 hover:bg-white dark:hover:bg-white/20 transition-colors"
                                              title="[Hover Tool] Xóa đề thi"
                                            >
                                              {deletingId === qId ? <Loader2 size={12} className="animate-spin" /> : <Trash2 size={12} />}
                                            </button>
                                          </div>
                                        )}
                                        <Link
                                          to={`/quiz/play/${qId}?mode=practice`}
                                          className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition-all"
                                          title="Góc Ôn tập: Hiện đáp án và giải thích ngay sau mỗi câu"
                                        >
                                          <Lightbulb size={13} />
                                          <span>Ôn tập</span>
                                        </Link>
                                      </div>
                                    </div>
                                  </div>
                                )
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* MASTER SUBJECT HUB: QUẢN LÝ DỰ ÁN CNTT (GỘP TOÀN BỘ 27 ĐỀ THI & CHUYÊN ĐỀ VÀO 1 MỤC DUY NHẤT) */}
                    {qldaQuizzes.length > 0 && (
                      <div className="mb-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:border-brand-300 dark:border-slate-700 dark:bg-[var(--card-bg)] dark:hover:border-brand-500">
                        {/* Subject Header */}
                        <div className="p-5 sm:p-6">
                          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                            <div className="flex items-start gap-4">
                              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-300 sm:h-14 sm:w-14">
                                <BookOpen size={28} />
                              </div>
                              <div>
                                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                                  <span className="px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-bold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 flex items-center gap-1">
                                    <Sparkles size={11} /> Môn Học Trọng Tâm
                                  </span>
                                  <span className="px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-bold bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-500/25">
                                    Ôn thi giữa kỳ
                                  </span>
                                  <span className="px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-semibold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/25">
                                    629 Câu Độc Bản • {qldaMidtermMaster?.questions?.length || 385} Câu Giữa Kỳ • 27 Bộ Đề
                                  </span>
                                </div>
                                <h3 className="font-display font-extrabold text-slate-900 dark:text-white text-lg sm:text-xl leading-tight">
                                  Môn Học: Quản Lý Dự Án CNTT
                                </h3>
                                <p className="text-slate-600 dark:text-white/70 text-xs sm:text-sm mt-1.5 leading-relaxed max-w-2xl">
                                  Tổng hợp ngân hàng trắc nghiệm ôn thi giữa kỳ chuẩn hóa từ 3 tài liệu chính khóa (1.TongQuanQLDA, 2.ProjectDefinition, 3.Project planning) và đề thi đại học thực tế (319 câu độc bản từ 123DOC & IS208 Review). Đầy đủ lời giải thích chi tiết tức thì từng câu.
                                </p>
                              </div>
                            </div>

                            {/* Quick Actions */}
                            <div className="flex flex-wrap items-center gap-2 sm:self-start lg:self-center shrink-0">
                              {qldaMidtermMaster && (
                                <Link
                                  to={`/quiz/play/${qldaMidtermMaster._id || qldaMidtermMaster.id}?mode=practice`}
                                  className="btn-primary flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold sm:text-sm"
                                  title="Vào luyện đề thi giữa kỳ toàn diện ở chế độ ôn tập"
                                >
                                  <Lightbulb size={15} />
                                  <span>Vào Ôn Giữa Kỳ ({qldaMidtermMaster?.questions?.length || 385} Câu)</span>
                                </Link>
                              )}
                              {qldaMidtermTest && (
                                <Link
                                  to={`/quiz/play/${qldaMidtermTest._id || qldaMidtermTest.id}`}
                                  className="px-3.5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white/10 dark:hover:bg-white/15 text-white font-semibold text-xs flex items-center gap-1.5 transition-colors"
                                  title="Vào thi thử tính giờ 45 phút"
                                >
                                  <Play size={12} fill="currentColor" />
                                  <span>Thi Thử (40 Câu)</span>
                                </Link>
                              )}
                              <button
                                type="button"
                                onClick={() => setIsQldaExpanded(!isQldaExpanded)}
                                className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-white/5 hover:bg-slate-50 dark:hover:bg-white/10 text-slate-700 dark:text-white/80 font-medium text-xs flex items-center gap-1.5 transition-colors shadow-xs"
                              >
                                <FolderOpen size={13} className="text-sky-500" />
                                <span>{isQldaExpanded ? `Thu gọn ${qldaQuizzes.length} đề thi` : `Xem ${qldaQuizzes.length} đề thi & chuyên đề`}</span>
                                {isQldaExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                              </button>
                            </div>
                          </div>

                          {/* Topics Summary Chips */}
                          <div className="mt-4 pt-3.5 border-t border-slate-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-600 dark:text-white/60">
                              <span className="font-semibold text-slate-800 dark:text-white/80 mr-1">Bao gồm 27 bộ đề:</span>
                              <span className="px-2 py-0.5 rounded-md bg-sky-500/10 text-sky-700 dark:text-sky-300 font-semibold">Giữa Kỳ Toàn Diện ({qldaMidtermMaster?.questions?.length || 385} câu)</span>
                              <span className="px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 font-semibold">3 Đề Thi Thử (120 câu)</span>
                              <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/5 font-mono">Slide 1: Tổng quan (15)</span>
                              <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/5 font-mono">Slide 2: Xác lập & Rủi ro (73)</span>
                              <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/5 font-mono">Slide 3: Kế hoạch WBS/CPM/EVM (128)</span>
                              <span className="px-2 py-0.5 rounded-md bg-purple-50 dark:bg-purple-950/30 text-purple-700 dark:text-purple-300 font-mono">Đề ĐH 123DOC (169)</span>
                              <span className="px-2 py-0.5 rounded-md bg-teal-50 dark:bg-teal-950/30 text-teal-700 dark:text-teal-300 font-mono">IS208 Review (132)</span>
                              <span className="px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-300 font-mono">15 Bộ PMBOK (375)</span>
                            </div>
                            <button
                              type="button"
                              onClick={() => setIsQldaExpanded(!isQldaExpanded)}
                              className="text-xs text-sky-600 dark:text-sky-400 hover:underline font-semibold flex items-center gap-1"
                            >
                              <span>{isQldaExpanded ? 'Thu gọn danh sách đề' : `Mở rộng ${qldaQuizzes.length} đề con để chọn`}</span>
                              {isQldaExpanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                            </button>
                          </div>
                        </div>

                        {/* Sub-Quizzes Nested List (when expanded or when searching) */}
                        {(isQldaExpanded || searchTerm.trim().length > 0) && (
                          <div className="p-4 sm:p-5 bg-slate-50/80 dark:bg-black/25 border-t border-slate-200/80 dark:border-white/10 animate-fade-in">
                            <div className="flex items-center justify-between mb-3.5">
                              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-white/60 flex items-center gap-1.5">
                                <Layers size={14} className="text-sky-500" /> Các bộ đề & chuyên đề môn Quản Lý Dự Án CNTT ({qldaQuizzes.length})
                              </h4>
                              <span className="text-[11px] text-slate-500 dark:text-white/40">Chọn đề để ôn tập tức thì hoặc thi thử</span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                              {qldaQuizzes.map(quiz => {
                                const qId = quiz._id || quiz.id
                                const isMaster = quiz.title.includes('Toàn Diện') || quiz.title.includes('Giữa Kỳ')

                                return (
                                  <div
                                    key={qId}
                                    tabIndex={0}
                                    role="button"
                                    aria-label={`Xem chi tiết đề thi ${quiz.title}`}
                                    onClick={() => setInspectQuiz(quiz)}
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault()
                                        setInspectQuiz(quiz)
                                      }
                                    }}
                                    className={`card p-3.5 flex flex-col justify-between group focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 cursor-pointer transition-all ${
                                      inspectQuiz && (inspectQuiz._id === qId || inspectQuiz.id === qId)
                                        ? 'ring-2 ring-sky-500/80 bg-sky-50/40 dark:bg-sky-500/[0.08] shadow-md shadow-sky-500/10'
                                        : isMaster
                                        ? 'border-sky-500/40 bg-white/95 dark:bg-white/[0.04] shadow-sm hover:shadow-md hover:border-sky-500/60'
                                        : 'hover:border-slate-300 dark:hover:border-white/20 bg-white/80 dark:bg-white/[0.02]'
                                    }`}
                                  >
                                    <div>
                                      <div className="flex items-start justify-between gap-2 mb-1.5">
                                        <h4 className="font-display font-bold text-slate-900 dark:text-white text-xs sm:text-sm leading-snug line-clamp-1 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                                          {quiz.title}
                                        </h4>
                                        <DifficultyBadge level={quiz.difficulty} />
                                      </div>
                                      <p className="text-slate-600 dark:text-white/60 text-xs line-clamp-2 mb-3 leading-relaxed">
                                        {quiz.description || 'Đề thi trắc nghiệm Quản lý dự án CNTT.'}
                                      </p>
                                    </div>

                                    <div className="pt-2.5 border-t border-slate-100 dark:border-white/5 flex items-center justify-between gap-2">
                                      <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-white/50 font-mono">
                                        <span className="font-bold text-slate-700 dark:text-white/80">
                                          {quiz.questions?.length || quiz.totalQuestions || 0} câu
                                        </span>
                                        <span>•</span>
                                        <span>{quiz.timeLimitMinutes || quiz.durationMinutes || 45}p</span>
                                      </div>
                                      <div className="flex items-center gap-1.5">
                                        {quiz.quizType === 'practice' ? (
                                          <Link
                                            to={`/quiz/play/${qId}?mode=practice`}
                                            onClick={(e) => e.stopPropagation()}
                                            className="px-2.5 py-1 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs font-bold flex items-center gap-1 transition-colors"
                                            title="Góc Ôn tập: xem đáp án và giải thích chi tiết"
                                          >
                                            <Lightbulb size={12} />
                                            <span>Ôn tập</span>
                                          </Link>
                                        ) : (
                                          <Link
                                            to={`/quiz/play/${qId}`}
                                            onClick={(e) => e.stopPropagation()}
                                            className="px-2.5 py-1 rounded-lg bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold flex items-center gap-1 transition-colors shadow-sm"
                                            title="Phòng thi trực tuyến: tính giờ và giám sát vi phạm"
                                          >
                                            <Play size={11} fill="currentColor" />
                                            <span>Vào Thi</span>
                                          </Link>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                )
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* MASTER SUBJECT HUB: CÔNG NGHỆ PHẦN MỀM (GỘP TOÀN BỘ 9 ĐỀ THI & CHUYÊN ĐỀ VÀO 1 MỤC DUY NHẤT) */}
                    {cnpmQuizzes.length > 0 && (
                      <div className="mb-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:border-brand-300 dark:border-slate-700 dark:bg-[var(--card-bg)] dark:hover:border-brand-500">
                        {/* Subject Header */}
                        <div className="p-5 sm:p-6">
                          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                            <div className="flex items-start gap-4">
                              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-300 sm:h-14 sm:w-14">
                                <GraduationCap size={28} />
                              </div>
                              <div>
                                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                                  <span className="px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                                    <Sparkles size={11} /> Môn Học Trọng Tâm
                                  </span>
                                  <span className="px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-bold bg-brand-500/15 text-brand-700 dark:text-brand-300 border border-brand-500/25">
                                    Ôn thi cuối kỳ
                                  </span>
                                  <span className="px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-semibold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/25">
                                    133 Câu Độc Bản • 9 Bộ Đề
                                  </span>
                                </div>
                                <h3 className="font-display font-extrabold text-slate-900 dark:text-white text-lg sm:text-xl leading-tight">
                                  Môn Học: Công Nghệ Phần Mềm
                                </h3>
                                <p className="text-slate-600 dark:text-white/70 text-xs sm:text-sm mt-1.5 leading-relaxed max-w-2xl">
                                  Tổng hợp toàn diện ngân hàng câu hỏi ôn thi cuối kỳ được chuẩn hóa từ tài liệu chính khóa và đề thi thực tế (133 câu trắc nghiệm độc bản). Đầy đủ 5 chuyên đề từ SE1 đến SE5 kèm lời giải chi tiết tức thì.
                                </p>
                              </div>
                            </div>

                            {/* Quick Actions */}
                            <div className="flex flex-wrap items-center gap-2 sm:self-start lg:self-center shrink-0">
                              {finalExamQuiz && (
                                <Link
                                  to={`/quiz/play/${finalExamQuiz._id || finalExamQuiz.id}?mode=practice`}
                                  className="btn-primary flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold sm:text-sm"
                                  title="Vào luyện đề thi cuối kỳ toàn diện 133 câu ở chế độ ôn tập"
                                >
                                  <Lightbulb size={15} />
                                  <span>Vào Ôn Cuối Kỳ (133 Câu)</span>
                                </Link>
                              )}
                              {finalExamQuiz && (
                                <Link
                                  to={`/quiz/play/${finalExamQuiz._id || finalExamQuiz.id}`}
                                  className="px-3.5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white/10 dark:hover:bg-white/15 text-white font-semibold text-xs flex items-center gap-1.5 transition-colors"
                                  title="Vào thi thử tính giờ"
                                >
                                  <Play size={12} fill="currentColor" />
                                  <span>Thi Thử</span>
                                </Link>
                              )}
                              <button
                                type="button"
                                onClick={() => setIsCnpmExpanded(!isCnpmExpanded)}
                                className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-white/5 hover:bg-slate-50 dark:hover:bg-white/10 text-slate-700 dark:text-white/80 font-medium text-xs flex items-center gap-1.5 transition-colors shadow-xs"
                              >
                                <FolderOpen size={13} className="text-emerald-500" />
                                <span>{isCnpmExpanded ? 'Thu gọn 9 đề thi' : 'Xem 9 đề thi & chuyên đề'}</span>
                                {isCnpmExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                              </button>
                            </div>
                          </div>

                          {/* Topics Summary Chips */}
                          <div className="mt-4 pt-3.5 border-t border-slate-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-600 dark:text-white/60">
                              <span className="font-semibold text-slate-800 dark:text-white/80 mr-1">Bao gồm 9 bộ đề:</span>
                              <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-semibold">Cuối Kỳ (133 câu)</span>
                              <span className="px-2 py-0.5 rounded-md bg-teal-500/10 text-teal-700 dark:text-teal-300 font-semibold">Giữa Kỳ (99 câu)</span>
                              <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/5 font-mono">SE1 (21)</span>
                              <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/5 font-mono">SE2 (13)</span>
                              <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/5 font-mono">SE3 (65)</span>
                              <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/5 font-mono">SE4 (6)</span>
                              <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/5 font-mono">SE5 (28)</span>
                              <span className="px-2 py-0.5 rounded-md bg-rose-50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-300 font-mono">Khó (25)</span>
                              <span className="px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 font-mono">Dễ (22)</span>
                            </div>
                            <button
                              type="button"
                              onClick={() => setIsCnpmExpanded(!isCnpmExpanded)}
                              className="text-xs text-emerald-600 dark:text-emerald-400 hover:underline font-semibold flex items-center gap-1"
                            >
                              <span>{isCnpmExpanded ? 'Thu gọn danh sách đề' : 'Mở rộng 9 đề con để chọn'}</span>
                              {isCnpmExpanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                            </button>
                          </div>
                        </div>

                        {/* Sub-Quizzes Nested List (when expanded or when searching) */}
                        {(isCnpmExpanded || searchTerm.trim().length > 0) && (
                          <div className="p-4 sm:p-5 bg-slate-50/80 dark:bg-black/25 border-t border-slate-200/80 dark:border-white/10 animate-fade-in">
                            <div className="flex items-center justify-between mb-3.5">
                              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-white/60 flex items-center gap-1.5">
                                <Layers size={14} className="text-emerald-500" /> Các bộ đề & chuyên đề môn Công Nghệ Phần Mềm ({cnpmQuizzes.length})
                              </h4>
                              <span className="text-[11px] text-slate-500 dark:text-white/40">Chọn đề để ôn tập tức thì hoặc thi thử</span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                              {cnpmQuizzes.map(quiz => {
                                const qId = quiz._id || quiz.id
                                const creatorName = quiz.createdBy?.name || quiz.creatorName || 'Giảng viên'
                                const isOwner = user && (String(quiz.createdBy?.id || quiz.createdBy) === String(user.id))
                                const canEdit = isAdmin || isOwner
                                const isMaster = quiz.title.includes('Toàn Diện') || quiz.title.includes('Cuối Kỳ') || quiz.title.includes('Giữa Kỳ')

                                return (
                                  <div
                                    key={qId}
                                    tabIndex={0}
                                    role="button"
                                    aria-label={`Xem chi tiết đề thi ${quiz.title}`}
                                    onClick={() => setInspectQuiz(quiz)}
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault()
                                        setInspectQuiz(quiz)
                                      }
                                    }}
                                    className={`card p-3.5 flex flex-col justify-between group focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 cursor-pointer transition-all ${
                                      inspectQuiz && (inspectQuiz._id === qId || inspectQuiz.id === qId)
                                        ? 'ring-2 ring-emerald-500/80 bg-emerald-50/40 dark:bg-emerald-500/[0.08] shadow-md shadow-emerald-500/10'
                                        : isMaster
                                        ? 'border-emerald-500/40 bg-white/95 dark:bg-white/[0.04] shadow-sm hover:shadow-md hover:border-emerald-500/60'
                                        : 'hover:border-slate-300 dark:hover:border-white/20 bg-white/80 dark:bg-white/[0.02]'
                                    }`}
                                  >
                                    <div>
                                      <div className="flex items-start justify-between gap-2 mb-1.5">
                                        <h4 className="font-display font-bold text-slate-900 dark:text-white text-xs sm:text-sm leading-snug line-clamp-1 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                                          {quiz.title}
                                        </h4>
                                        <DifficultyBadge level={quiz.difficulty} />
                                      </div>

                                      {quiz.description && (
                                        <p className="text-slate-600 dark:text-white/60 text-[11px] mb-2.5 line-clamp-2 leading-relaxed">
                                          {quiz.description}
                                        </p>
                                      )}

                                      <div className="flex items-center gap-2.5 text-[11px] text-slate-500 dark:text-white/50 mb-2.5 pt-2 border-t border-slate-100 dark:border-white/5">
                                        <span className="flex items-center gap-1 font-semibold text-slate-700 dark:text-white/70">
                                          <BookOpen size={11} className="text-emerald-500" /> {quiz.questions?.length || quiz.questionCount || 0} câu
                                        </span>
                                        <span className="flex items-center gap-1">
                                          <Users size={11} className="text-slate-400" /> {quiz.totalAttempts || 0} lượt thi
                                        </span>
                                      </div>
                                    </div>

                                    <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-white/50 pt-2 border-t border-slate-100 dark:border-white/5 mt-auto">
                                      <span className="truncate max-w-[90px] text-[10px]">Bởi: {creatorName}</span>

                                      <div className="flex items-center gap-1" onClick={e => e.stopPropagation()}>
                                        {canEdit && (
                                          <div className="flex items-center gap-0.5 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-200 bg-slate-100/90 dark:bg-white/10 px-1 py-0.5 rounded-lg mr-1 border border-slate-200 dark:border-white/10">
                                            <Link
                                              to={`/quiz/edit/${qId}`}
                                              className="p-1 rounded text-slate-500 hover:text-brand-600 dark:hover:text-white hover:bg-white dark:hover:bg-white/20 transition-colors"
                                              title="[Hover Tool] Chỉnh sửa đề thi"
                                            >
                                              <Edit2 size={12} />
                                            </Link>
                                            <button
                                              onClick={() => handleDuplicateQuiz(quiz)}
                                              className="p-1 rounded text-slate-500 hover:text-brand-600 dark:hover:text-white hover:bg-white dark:hover:bg-white/20 transition-colors"
                                              title="[Hover Tool / Macro] Nhân bản đề thi 1-Click"
                                            >
                                              <Copy size={12} />
                                            </button>
                                            <button
                                              onClick={() => setSubmissionsQuiz(quiz)}
                                              className="p-1 rounded text-slate-500 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-white dark:hover:bg-white/20 transition-colors"
                                              title="[Hover Tool] Xem bảng điểm & vi phạm"
                                            >
                                              <Award size={12} />
                                            </button>
                                            <button
                                              onClick={() => deleteQuiz(qId, quiz.title)}
                                              disabled={deletingId === qId}
                                              className="p-1 rounded text-slate-500 hover:text-red-600 dark:hover:text-red-400 hover:bg-white dark:hover:bg-white/20 transition-colors"
                                              title="[Hover Tool] Xóa đề thi"
                                            >
                                              {deletingId === qId ? <Loader2 size={12} className="animate-spin" /> : <Trash2 size={12} />}
                                            </button>
                                          </div>
                                        )}
                                        {quiz.quizType === 'practice' ? (
                                          <Link
                                            to={`/quiz/play/${qId}?mode=practice`}
                                            className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 font-bold text-[10px] flex items-center gap-0.5"
                                            title="Góc Ôn tập: Hiện đáp án và giải thích ngay"
                                          >
                                            Ôn tập
                                          </Link>
                                        ) : (
                                          <Link
                                            to={`/quiz/play/${qId}`}
                                            className="px-2.5 py-1 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-bold text-[10px] flex items-center gap-0.5 shadow-sm"
                                            title="Phòng thi trực tuyến: tính giờ và giám sát vi phạm"
                                          >
                                            <Play size={9} fill="currentColor" /> Vào Thi
                                          </Link>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                )
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* OTHER QUIZZES (NẾU CÓ CÁC ĐỀ KHÁC NGOÀI CNPM) */}
                    {otherQuizzes.length > 0 && (
                      <div>
                        {cnpmQuizzes.length > 0 && (
                          <div className="flex items-center gap-2 mb-3 mt-2">
                            <BookOpen size={14} className="text-slate-400" />
                            <h3 className="font-display font-semibold text-slate-800 dark:text-white/80 text-sm">
                              Các Đề Thi Khác ({otherQuizzes.length})
                            </h3>
                          </div>
                        )}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {otherQuizzes.map(quiz => {
                            const qId = quiz._id || quiz.id
                            const creatorName = quiz.createdBy?.name || quiz.creatorName || 'Giảng viên'
                            const isOwner = user && (String(quiz.createdBy?.id || quiz.createdBy) === String(user.id))
                            const canEdit = isAdmin || isOwner

                            return (
                              <div
                                key={qId}
                                tabIndex={0}
                                role="button"
                                aria-label={`Xem chi tiết đề thi ${quiz.title}`}
                                onClick={() => setInspectQuiz(quiz)}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault()
                                    setInspectQuiz(quiz)
                                  }
                                }}
                                className={`interactive-card flex flex-col justify-between group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                                  inspectQuiz && (inspectQuiz._id === qId || inspectQuiz.id === qId)
                                    ? 'ring-2 ring-brand-500/80 bg-brand-50/30 dark:bg-brand-500/[0.07] shadow-md shadow-brand-500/10'
                                    : 'shadow-xs hover:shadow-md'
                                }`}
                              >
                                <div>
                                  <div className="flex items-start justify-between gap-2 mb-2">
                                    <h3 className="font-display font-bold text-slate-900 dark:text-white text-base leading-snug line-clamp-1 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                                      {quiz.title}
                                    </h3>
                                    <div className="flex items-center gap-1.5 flex-shrink-0">
                                      {quiz.isAdaptive && (
                                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20 flex items-center gap-1">
                                          <Sparkles size={10} /> CAT
                                        </span>
                                      )}
                                      <DifficultyBadge level={quiz.difficulty} />
                                    </div>
                                  </div>

                                  {quiz.description && (
                                    <p className="text-slate-600 dark:text-white/60 text-xs mb-3 line-clamp-2 leading-relaxed">{quiz.description}</p>
                                  )}

                                  <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-white/50 mb-3 pt-2.5 border-t border-slate-100 dark:border-white/5 flex-wrap">
                                    <span className="flex items-center gap-1 font-medium">
                                      <BookOpen size={12} className="text-slate-400" /> {quiz.questions?.length || quiz.questionCount || 0} câu
                                    </span>
                                    <span className="flex items-center gap-1 font-medium">
                                      <Users size={12} className="text-slate-400" /> {quiz.totalAttempts || 0} lượt thi
                                    </span>
                                    {quiz.category && (
                                      <span className="bg-slate-100 dark:bg-white/5 px-2 py-0.5 rounded-md text-[11px] text-slate-600 dark:text-white/60 font-medium">
                                        {quiz.category}
                                      </span>
                                    )}
                                  </div>
                                </div>

                                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-white/50 pt-2.5 border-t border-slate-100 dark:border-white/5 mt-auto">
                                  <span className="truncate max-w-[120px] text-[11px] font-medium">Bởi: {creatorName}</span>

                                  <div className="flex items-center gap-1" onClick={e => e.stopPropagation()}>
                                    {canEdit && (
                                      <div className="flex items-center gap-0.5 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-200 bg-slate-100/90 dark:bg-white/10 px-1 py-0.5 rounded-lg mr-1 border border-slate-200 dark:border-white/10">
                                        <Link
                                          to={`/quiz/edit/${qId}`}
                                          className="p-1 rounded text-slate-500 hover:text-brand-600 dark:hover:text-white hover:bg-white dark:hover:bg-white/20 transition-colors"
                                          title="[Hover Tool] Chỉnh sửa đề thi"
                                        >
                                          <Edit2 size={12} />
                                        </Link>
                                        <button
                                          onClick={() => handleDuplicateQuiz(quiz)}
                                          className="p-1 rounded text-slate-500 hover:text-brand-600 dark:hover:text-white hover:bg-white dark:hover:bg-white/20 transition-colors"
                                          title="[Hover Tool / Macro] Nhân bản đề thi 1-Click"
                                        >
                                          <Copy size={12} />
                                        </button>
                                        <button
                                          onClick={() => setSubmissionsQuiz(quiz)}
                                          className="p-1 rounded text-slate-500 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-white dark:hover:bg-white/20 transition-colors"
                                          title="[Hover Tool] Xem bảng điểm & vi phạm"
                                        >
                                          <Award size={12} />
                                        </button>
                                        <button
                                          onClick={() => deleteQuiz(qId, quiz.title)}
                                          disabled={deletingId === qId}
                                          className="p-1 rounded text-slate-500 hover:text-red-600 dark:hover:text-red-400 hover:bg-white dark:hover:bg-white/20 transition-colors"
                                          title="[Hover Tool] Xóa đề thi"
                                        >
                                          {deletingId === qId ? <Loader2 size={12} className="animate-spin" /> : <Trash2 size={12} />}
                                        </button>
                                      </div>
                                    )}
                                    {quiz.quizType === 'practice' ? (
                                      <Link
                                        to={`/quiz/play/${qId}?mode=practice`}
                                        className="px-2.5 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 font-bold text-xs flex items-center gap-1 transition-colors"
                                        title="Góc Ôn tập: Hiện đáp án đúng/sai & lời giải thích ngay khi chọn"
                                      >
                                        Ôn tập
                                      </Link>
                                    ) : (
                                      <Link
                                        to={`/quiz/play/${qId}`}
                                        className="btn-primary text-xs py-1.5 px-3.5 ml-1 flex items-center gap-1 shadow-none font-bold"
                                        title="Phòng thi trực tuyến: tính giờ & giám sát vi phạm"
                                      >
                                        <Play size={10} fill="currentColor" /> Vào Thi
                                      </Link>
                                    )}
                                  </div>
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* VIEW MODE 2: TABLE LIST VIEW (Alternative Views) */}
                {viewMode === 'table' && (
                  <div className="card p-0 overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-slate-50 dark:bg-white/5 border-b border-slate-200 dark:border-white/10 text-slate-600 dark:text-white/50 uppercase tracking-wider font-semibold">
                          <tr>
                            <th className="py-3 px-4">Tiêu đề đề thi / Môn học</th>
                            <th className="py-3 px-4">Độ khó</th>
                            <th className="py-3 px-4">Số câu</th>
                            <th className="py-3 px-4">Lượt thi</th>
                            <th className="py-3 px-4">Người tạo</th>
                            <th className="py-3 px-4 text-right">Thao tác</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-white/5">
                          {/* Master Subject Row for Lập Trình .NET */}
                          {dotnetQuizzes.length > 0 && (
                            <tr className="bg-purple-500/[0.08] dark:bg-purple-500/[0.06] border-y-2 border-purple-500/25">
                              <td className="py-3.5 px-4" colSpan={2}>
                                <div className="flex items-center gap-2.5">
                                  <div className="w-8 h-8 rounded-lg bg-purple-500/20 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0">
                                    <Code2 size={16} />
                                  </div>
                                  <div>
                                    <div className="flex items-center gap-2">
                                      <p className="font-bold text-slate-900 dark:text-white text-xs">
                                        Môn Học: Lập Trình .NET & C# (Trọn Bộ 2 Đề Ôn Tập DUT)
                                      </p>
                                      <span className="badge bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 text-[10px] font-bold">
                                        Ôn tập
                                      </span>
                                    </div>
                                    <p className="text-slate-500 dark:text-white/50 text-[11px]">
                                      C# Fundamental • OOP • Exception • Generic • Interface • ADO.NET • Entity Framework
                                    </p>
                                  </div>
                                </div>
                              </td>
                              <td className="py-3.5 px-4 font-mono font-bold text-purple-600 dark:text-purple-400">
                                {dotnetTotalQuestions || 75} câu
                              </td>
                              <td className="py-3.5 px-4 font-mono">
                                {dotnetQuizzes.reduce((acc, q) => acc + (q.totalAttempts || 0), 0)}
                              </td>
                              <td className="py-3.5 px-4 text-slate-500 font-medium">
                                {dotnetQuizzes.length} bộ đề
                              </td>
                              <td className="py-3.5 px-4 text-right">
                                <div className="flex items-center justify-end gap-1.5">
                                  {dotnetQuiz1 && (
                                    <Link
                                      to={`/quiz/play/${dotnetQuiz1._id || dotnetQuiz1.id}?mode=practice`}
                                      className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs"
                                    >
                                      Ôn Đề 1
                                    </Link>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() => setIsDotnetExpanded(!isDotnetExpanded)}
                                    className="px-2.5 py-1 rounded-lg border border-slate-300 dark:border-white/20 bg-white dark:bg-white/10 text-slate-700 dark:text-white/80 font-semibold text-xs flex items-center gap-1 transition-colors"
                                  >
                                    <span>{isDotnetExpanded ? 'Thu gọn' : `Xem ${dotnetQuizzes.length} đề`}</span>
                                    {isDotnetExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}

                          {/* Sub-rows for .NET when expanded */}
                          {(isDotnetExpanded || searchTerm.trim().length > 0) && dotnetQuizzes.map(quiz => {
                            const qId = quiz._id || quiz.id
                            const creatorName = quiz.createdBy?.name || quiz.creatorName || 'Giảng viên'
                            const isOwner = user && (String(quiz.createdBy?.id || quiz.createdBy) === String(user.id))
                            const canEdit = isAdmin || isOwner

                            return (
                              <tr
                                key={qId}
                                tabIndex={0}
                                role="button"
                                aria-label={`Xem chi tiết đề thi: ${quiz.title}`}
                                onClick={() => setInspectQuiz(quiz)}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault()
                                    setInspectQuiz(quiz)
                                  }
                                }}
                                className="cursor-pointer transition-colors focus:outline-none hover:bg-purple-50/30 dark:hover:bg-purple-950/20"
                              >
                                <td className="py-3 px-4 pl-8">
                                  <div className="flex items-center gap-2">
                                    <span className="text-purple-500 font-bold">↳</span>
                                    <div>
                                      <p className="font-semibold text-slate-900 dark:text-white text-xs">{quiz.title}</p>
                                      <p className="text-slate-500 dark:text-white/40 text-[10px] truncate max-w-xs">{quiz.description}</p>
                                    </div>
                                  </div>
                                </td>
                                <td className="py-3 px-4">
                                  <DifficultyBadge level={quiz.difficulty} />
                                </td>
                                <td className="py-3 px-4 text-slate-700 dark:text-white/70 font-mono font-medium">
                                  {quiz.questions?.length || quiz.questionCount || 0}
                                </td>
                                <td className="py-3 px-4 text-slate-700 dark:text-white/70 font-mono font-medium">
                                  {quiz.totalAttempts || 0}
                                </td>
                                <td className="py-3 px-4 text-slate-700 dark:text-white/60 font-medium">
                                  {creatorName}
                                </td>
                                <td className="py-3 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                                  <div className="flex items-center justify-end gap-1.5">
                                    {canEdit && (
                                      <Link
                                        to={`/quiz/edit/${qId}`}
                                        className="p-1 rounded text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10"
                                        title="Chỉnh sửa"
                                      >
                                        <Edit2 size={12} />
                                      </Link>
                                    )}
                                    <Link
                                      to={`/quiz/play/${qId}?mode=practice`}
                                      className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-xs"
                                      title="Góc Ôn tập: xem đáp án và giải thích ngay"
                                    >
                                      Ôn tập
                                    </Link>
                                  </div>
                                </td>
                              </tr>
                            )
                          })}

                          {/* Master Subject Row for QLDA CNTT */}
                          {qldaQuizzes.length > 0 && (
                            <tr className="bg-sky-500/[0.08] dark:bg-sky-500/[0.06] border-y-2 border-sky-500/25">
                              <td className="py-3.5 px-4" colSpan={2}>
                                <div className="flex items-center gap-2.5">
                                  <div className="w-8 h-8 rounded-lg bg-sky-500/20 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                                    <BookOpen size={16} />
                                  </div>
                                  <div>
                                    <div className="flex items-center gap-2">
                                      <p className="font-bold text-slate-900 dark:text-white text-xs">
                                        Môn Học: Quản Lý Dự Án CNTT (Trọn Bộ 27 Đề Ôn Thi Giữa Kỳ)
                                      </p>
                                      <span className="badge bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/20 text-[10px] font-bold">
                                        {qldaMidtermMaster?.questions?.length || 385} câu GK • 27 đề
                                      </span>
                                    </div>
                                    <p className="text-slate-500 dark:text-white/50 text-[11px]">
                                      3 Slide chính khóa • 3 Đề Trọng Tâm • Đề ĐH 123DOC • IS208 Review • 15 Bộ PMBOK
                                    </p>
                                  </div>
                                </div>
                              </td>
                              <td className="py-3.5 px-4 font-mono font-bold text-sky-600 dark:text-sky-400">
                                {qldaMidtermMaster?.questions?.length || 385} câu
                              </td>
                              <td className="py-3.5 px-4 font-mono">
                                {qldaQuizzes.reduce((acc, q) => acc + (q.totalAttempts || 0), 0)}
                              </td>
                              <td className="py-3.5 px-4 text-slate-500 font-medium">
                                {qldaQuizzes.length} bộ đề
                              </td>
                              <td className="py-3.5 px-4 text-right">
                                <div className="flex items-center justify-end gap-1.5">
                                  {qldaMidtermMaster && (
                                    <Link
                                      to={`/quiz/play/${qldaMidtermMaster._id || qldaMidtermMaster.id}?mode=practice`}
                                      className="px-2.5 py-1 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs"
                                    >
                                      Ôn giữa kỳ
                                    </Link>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() => setIsQldaExpanded(!isQldaExpanded)}
                                    className="px-2.5 py-1 rounded-lg border border-slate-300 dark:border-white/20 bg-white dark:bg-white/10 text-slate-700 dark:text-white/80 font-semibold text-xs flex items-center gap-1 transition-colors"
                                  >
                                    <span>{isQldaExpanded ? 'Thu gọn' : `Xem ${qldaQuizzes.length} đề`}</span>
                                    {isQldaExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}

                          {/* Sub-rows for QLDA when expanded */}
                          {(isQldaExpanded || searchTerm.trim().length > 0) && qldaQuizzes.map(quiz => {
                            const qId = quiz._id || quiz.id
                            const isMaster = quiz.title.includes('Toàn Diện') || quiz.title.includes('Giữa Kỳ')

                            return (
                              <tr
                                key={qId}
                                tabIndex={0}
                                role="button"
                                aria-label={`Xem chi tiết đề thi: ${quiz.title}`}
                                onClick={() => setInspectQuiz(quiz)}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault()
                                    setInspectQuiz(quiz)
                                  }
                                }}
                                className={`cursor-pointer transition-colors focus:outline-none ${
                                  isMaster ? 'bg-sky-50/20 dark:bg-sky-950/10' : 'hover:bg-slate-50/80 dark:hover:bg-white/[0.04]'
                                }`}
                              >
                                <td className="py-3 px-4 pl-8">
                                  <div className="flex items-center gap-2">
                                    <span className="text-sky-500 font-bold">↳</span>
                                    <div>
                                      <p className="font-semibold text-slate-900 dark:text-white text-xs">{quiz.title}</p>
                                      <p className="text-slate-500 dark:text-white/40 text-[10px] truncate max-w-xs">{quiz.description}</p>
                                    </div>
                                  </div>
                                </td>
                                <td className="py-3 px-4">
                                  <DifficultyBadge level={quiz.difficulty} />
                                </td>
                                <td className="py-3 px-4 text-slate-700 dark:text-white/70 font-mono font-medium">
                                  {quiz.questions?.length || quiz.questionCount || 0}
                                </td>
                                <td className="py-3 px-4 text-slate-700 dark:text-white/70 font-mono font-medium">
                                  {quiz.totalAttempts || 0}
                                </td>
                                <td className="py-3 px-4 text-slate-700 dark:text-white/60 font-medium">
                                  {quiz.category || 'Quản lý dự án CNTT'}
                                </td>
                                <td className="py-3 px-4 text-right">
                                  <div className="flex items-center justify-end gap-1.5" onClick={(e) => e.stopPropagation()}>
                                    {quiz.quizType === 'practice' ? (
                                      <Link
                                        to={`/quiz/play/${qId}?mode=practice`}
                                        className="px-2.5 py-1 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-700 dark:text-emerald-300 font-bold text-xs"
                                        title="Góc Ôn tập: xem đáp án và giải thích"
                                      >
                                        Ôn tập
                                      </Link>
                                    ) : (
                                      <Link
                                        to={`/quiz/play/${qId}`}
                                        className="px-2.5 py-1 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow-xs"
                                        title="Phòng thi trực tuyến"
                                      >
                                        Vào Thi
                                      </Link>
                                    )}
                                  </div>
                                </td>
                              </tr>
                            )
                          })}

                          {/* Master Subject Row for CNPM */}
                          {cnpmQuizzes.length > 0 && (
                            <tr className="bg-emerald-500/[0.08] dark:bg-emerald-500/[0.06] border-y-2 border-emerald-500/25">
                              <td className="py-3.5 px-4" colSpan={2}>
                                <div className="flex items-center gap-2.5">
                                  <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                                    <GraduationCap size={16} />
                                  </div>
                                  <div>
                                    <div className="flex items-center gap-2">
                                      <p className="font-bold text-slate-900 dark:text-white text-xs">
                                        Môn Học: Công Nghệ Phần Mềm (Trọn Bộ 9 Đề Ôn Thi Cuối Kỳ)
                                      </p>
                                      <span className="badge bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 text-[10px] font-bold">
                                        133 câu
                                      </span>
                                    </div>
                                    <p className="text-slate-500 dark:text-white/50 text-[11px]">
                                      5 chuyên đề SE1-SE5 • Đề Toàn Diện Cuối Kỳ • Đề Trọng Tâm Giữa Kỳ
                                    </p>
                                  </div>
                                </div>
                              </td>
                              <td className="py-3.5 px-4 font-mono font-bold text-emerald-600 dark:text-emerald-400">
                                133 câu
                              </td>
                              <td className="py-3.5 px-4 font-mono">
                                {cnpmQuizzes.reduce((acc, q) => acc + (q.totalAttempts || 0), 0)}
                              </td>
                              <td className="py-3.5 px-4 text-slate-500 font-medium">
                                9 bộ đề
                              </td>
                              <td className="py-3.5 px-4 text-right">
                                <div className="flex items-center justify-end gap-1.5">
                                  {finalExamQuiz && (
                                    <Link
                                      to={`/quiz/play/${finalExamQuiz._id || finalExamQuiz.id}?mode=practice`}
                                      className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs"
                                    >
                                      Ôn cuối kỳ
                                    </Link>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() => setIsCnpmExpanded(!isCnpmExpanded)}
                                    className="px-2.5 py-1 rounded-lg border border-slate-300 dark:border-white/20 bg-white dark:bg-white/10 text-slate-700 dark:text-white/80 font-semibold text-xs flex items-center gap-1 transition-colors"
                                  >
                                    <span>{isCnpmExpanded ? 'Thu gọn' : 'Xem 9 đề'}</span>
                                    {isCnpmExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}

                          {/* Sub-rows for CNPM when expanded */}
                          {(isCnpmExpanded || searchTerm.trim().length > 0) && cnpmQuizzes.map(quiz => {
                            const qId = quiz._id || quiz.id
                            const creatorName = quiz.createdBy?.name || quiz.creatorName || 'Giảng viên'
                            const isOwner = user && (String(quiz.createdBy?.id || quiz.createdBy) === String(user.id))
                            const canEdit = isAdmin || isOwner
                            const isMaster = quiz.title.includes('Toàn Diện') || quiz.title.includes('Cuối Kỳ') || quiz.title.includes('Giữa Kỳ')

                            return (
                              <tr
                                key={qId}
                                tabIndex={0}
                                role="button"
                                aria-label={`Xem chi tiết đề thi: ${quiz.title}`}
                                onClick={() => setInspectQuiz(quiz)}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault()
                                    setInspectQuiz(quiz)
                                  }
                                }}
                                className={`cursor-pointer transition-colors focus:outline-none ${
                                  isMaster ? 'bg-emerald-50/20 dark:bg-emerald-950/10' : 'hover:bg-slate-50/80 dark:hover:bg-white/[0.04]'
                                }`}
                              >
                                <td className="py-3 px-4 pl-8">
                                  <div className="flex items-center gap-2">
                                    <span className="text-emerald-500 font-bold">↳</span>
                                    <div>
                                      <p className="font-semibold text-slate-900 dark:text-white text-xs">{quiz.title}</p>
                                      <p className="text-slate-500 dark:text-white/40 text-[10px] truncate max-w-xs">{quiz.description}</p>
                                    </div>
                                  </div>
                                </td>
                                <td className="py-3 px-4">
                                  <DifficultyBadge level={quiz.difficulty} />
                                </td>
                                <td className="py-3 px-4 text-slate-700 dark:text-white/70 font-mono font-medium">
                                  {quiz.questions?.length || quiz.questionCount || 0}
                                </td>
                                <td className="py-3 px-4 text-slate-700 dark:text-white/70 font-mono font-medium">
                                  {quiz.totalAttempts || 0}
                                </td>
                                <td className="py-3 px-4 text-slate-700 dark:text-white/60 font-medium">
                                  {creatorName}
                                </td>
                                <td className="py-3 px-4 text-right" onClick={e => e.stopPropagation()}>
                                  <div className="flex items-center justify-end gap-1.5">
                                    {canEdit && (
                                      <Link
                                        to={`/quiz/edit/${qId}`}
                                        className="p-1 rounded text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10"
                                        title="Chỉnh sửa"
                                      >
                                        <Edit2 size={12} />
                                      </Link>
                                    )}
                                    {canEdit && (
                                      <button
                                        onClick={() => setSubmissionsQuiz(quiz)}
                                        className="p-1 rounded text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-500/10"
                                        title="Bảng điểm"
                                      >
                                        <Award size={12} />
                                      </button>
                                    )}
                                    {canEdit && (
                                      <button
                                        onClick={() => deleteQuiz(qId, quiz.title)}
                                        disabled={deletingId === qId}
                                        className="p-1 rounded text-slate-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10"
                                        title="Xóa"
                                      >
                                        {deletingId === qId ? <Loader2 size={12} className="animate-spin" /> : <Trash2 size={12} />}
                                      </button>
                                    )}
                                    {quiz.quizType === 'practice' ? (
                                      <Link
                                        to={`/quiz/play/${qId}?mode=practice`}
                                        className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 font-bold text-[11px]"
                                        title="Góc Ôn tập: xem đáp án và giải thích"
                                      >
                                        Ôn tập
                                      </Link>
                                    ) : (
                                      <Link
                                        to={`/quiz/play/${qId}`}
                                        className="btn-primary text-[11px] py-1 px-3 ml-1 font-bold shadow-xs"
                                        title="Phòng thi trực tuyến"
                                      >
                                        Vào Thi
                                      </Link>
                                    )}
                                  </div>
                                </td>
                              </tr>
                            )
                          })}

                          {/* Rows for other quizzes */}
                          {otherQuizzes.map(quiz => {
                            const qId = quiz._id || quiz.id
                            const creatorName = quiz.createdBy?.name || quiz.creatorName || 'Giảng viên'
                            const isOwner = user && (String(quiz.createdBy?.id || quiz.createdBy) === String(user.id))
                            const canEdit = isAdmin || isOwner

                            return (
                              <tr
                                key={qId}
                                tabIndex={0}
                                role="button"
                                aria-label={`Xem chi tiết đề thi: ${quiz.title}`}
                                onClick={() => setInspectQuiz(quiz)}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault()
                                    setInspectQuiz(quiz)
                                  }
                                }}
                                className="hover:bg-slate-50/80 dark:hover:bg-white/[0.04] cursor-pointer transition-colors focus:outline-none focus-visible:bg-brand-50/70 dark:focus-visible:bg-brand-500/20"
                              >
                                <td className="py-3.5 px-4">
                                  <div className="flex items-center gap-1.5 flex-wrap">
                                    <p className="font-semibold text-slate-900 dark:text-white text-xs">{quiz.title}</p>
                                    {quiz.isAdaptive && (
                                      <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30">
                                        CAT
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-slate-600 dark:text-white/50 text-[11px] truncate max-w-xs">{quiz.description}</p>
                                </td>
                                <td className="py-3.5 px-4">
                                  <DifficultyBadge level={quiz.difficulty} />
                                </td>
                                <td className="py-3.5 px-4 text-slate-700 dark:text-white/70 font-mono font-medium">
                                  {quiz.questions?.length || quiz.questionCount || 0}
                                </td>
                                <td className="py-3.5 px-4 text-slate-700 dark:text-white/70 font-mono font-medium">
                                  {quiz.totalAttempts || 0}
                                </td>
                                <td className="py-3.5 px-4 text-slate-700 dark:text-white/60 font-medium">
                                  {creatorName}
                                </td>
                                <td className="py-3.5 px-4 text-right" onClick={e => e.stopPropagation()}>
                                  <div className="flex items-center justify-end gap-1.5">
                                    {canEdit && (
                                      <Link
                                        to={`/quiz/edit/${qId}`}
                                        className="p-1.5 rounded-lg text-slate-600 dark:text-white/50 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10"
                                        title="Chỉnh sửa"
                                      >
                                        <Edit2 size={13} />
                                      </Link>
                                    )}
                                    {canEdit && (
                                      <button
                                        onClick={() => setSubmissionsQuiz(quiz)}
                                        className="p-1.5 rounded-lg text-slate-600 dark:text-white/50 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 transition-colors"
                                        title="Xem bảng điểm & kết quả nộp bài"
                                      >
                                        <Award size={13} />
                                      </button>
                                    )}
                                    {canEdit && (
                                      <button
                                        onClick={() => deleteQuiz(qId, quiz.title)}
                                        disabled={deletingId === qId}
                                        className="p-1.5 rounded-lg text-slate-600 dark:text-white/50 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10"
                                        title="Xóa"
                                      >
                                        {deletingId === qId ? <Loader2 size={13} className="animate-spin" /> : <Trash2 size={13} />}
                                      </button>
                                    )}
                                    {quiz.quizType === 'practice' ? (
                                      <Link
                                        to={`/quiz/play/${qId}?mode=practice`}
                                        className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 font-bold text-xs flex items-center gap-1 transition-colors"
                                        title="Góc Ôn tập: Hiện đáp án đúng/sai & lời giải thích"
                                      >
                                        Ôn tập
                                      </Link>
                                    ) : (
                                      <Link
                                        to={`/quiz/play/${qId}`}
                                        className="btn-primary text-xs py-1 px-3 ml-1 font-bold shadow-xs"
                                        title="Phòng thi trực tuyến"
                                      >
                                        Vào Thi
                                      </Link>
                                    )}
                                  </div>
                                </td>
                              </tr>
                            )
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>

              {/* TWO-PANEL QUICK INSPECTOR DRAWER (One-Window Drilldown & Property Sheet - Docked Mode) */}
              {inspectQuiz && !isFloatingInspector && (
                <div className="lg:col-span-4 sticky top-20 space-y-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-lg dark:border-white/10 dark:bg-[var(--card-bg)]">
                  <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-200 dark:border-white/10">
                    <div>
                      <span className="badge bg-brand-100 dark:bg-brand-500/20 text-brand-700 dark:text-brand-300 text-[11px] mb-1 font-semibold">Chi tiết đề thi</span>
                      <h3 className="font-display font-bold text-slate-900 dark:text-white text-base leading-snug">
                        {inspectQuiz.title}
                      </h3>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setIsFloatingInspector(true)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 dark:text-white/40 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                        title="Tách thành khung nổi có thể kéo thả"
                      >
                        <Move size={15} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setInspectQuiz(null)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 dark:text-white/40 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                        title="Đóng bảng chi tiết"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  </div>

                  {inspectQuiz.description && (
                    <p className="text-slate-600 dark:text-white/60 text-xs leading-relaxed">{inspectQuiz.description}</p>
                  )}

                  {/* Property Sheet */}
                  <div className="grid grid-cols-2 gap-2 text-xs py-2 border-y border-slate-200 dark:border-white/5">
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5">
                      <p className="text-slate-600 dark:text-white/60 text-[10px] uppercase tracking-wider font-semibold">Độ khó</p>
                      <p className="text-slate-900 dark:text-white font-semibold mt-0.5 capitalize">{inspectQuiz.difficulty || 'Trung bình'}</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5">
                      <p className="text-slate-600 dark:text-white/60 text-[10px] uppercase tracking-wider font-semibold">Số câu hỏi</p>
                      <p className="text-brand-600 dark:text-brand-400 font-semibold font-mono mt-0.5">
                        {inspectQuiz.questions?.length || inspectQuiz.questionCount || 0} câu
                      </p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5">
                      <p className="text-slate-600 dark:text-white/60 text-[10px] uppercase tracking-wider font-semibold">Lượt thi</p>
                      <p className="text-slate-900 dark:text-white font-semibold font-mono mt-0.5">{inspectQuiz.totalAttempts || 0}</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5">
                      <p className="text-slate-600 dark:text-white/60 text-[10px] uppercase tracking-wider font-semibold">Điểm trung bình</p>
                      <p className="text-emerald-600 dark:text-emerald-400 font-semibold font-mono mt-0.5">{inspectQuiz.averageScore || 0}%</p>
                    </div>
                  </div>

                  <div className="text-xs text-slate-600 dark:text-white/60 font-medium">
                    <span>Người tạo: </span>
                    <span className="text-slate-900 dark:text-white font-semibold">
                      {inspectQuiz.createdBy?.name || inspectQuiz.creatorName || 'Giảng viên'}
                    </span>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-3 border-t border-slate-200 dark:border-white/10 flex flex-wrap gap-2">
                    {inspectQuiz.quizType === 'practice' ? (
                      <Link
                        to={`/quiz/play/${inspectQuiz._id || inspectQuiz.id}?mode=practice`}
                        className="btn-primary flex-1 text-xs py-2.5 flex items-center justify-center gap-1.5 min-w-[130px] bg-emerald-600 hover:bg-emerald-500 font-bold"
                        title="Vào Ôn Tập: Xem đáp án và lời giải chi tiết tức thì"
                      >
                        <Lightbulb size={14} /> Vào Ôn Tập Ngay
                      </Link>
                    ) : (
                      <Link
                        to={`/quiz/play/${inspectQuiz._id || inspectQuiz.id}`}
                        className="btn-primary flex-1 text-xs py-2.5 flex items-center justify-center gap-1.5 min-w-[130px] font-bold"
                        title="Vào Phòng Thi: Tính giờ & giám sát chống gian lận"
                      >
                        <Play size={13} fill="currentColor" /> Vào Phòng Thi Ngay
                      </Link>
                    )}

                    {/* Chia sẻ đề thi (Tâm lý Personal Recommendations) */}
                    <button
                      type="button"
                      onClick={() => {
                        const practiceParam = inspectQuiz.quizType === 'practice' ? '?mode=practice' : ''
                        const url = `${window.location.origin}/quiz/play/${inspectQuiz._id || inspectQuiz.id}${practiceParam}`
                        navigator.clipboard?.writeText(url)
                        setShareSuccess(true)
                        setTimeout(() => setShareSuccess(false), 2500)
                      }}
                      className="btn-secondary text-xs py-2.5 px-3 flex items-center justify-center gap-1.5"
                      title="Sao chép liên kết chia sẻ cho bạn bè (Tâm lý Personal Recommendations)"
                    >
                      {shareSuccess ? <Check size={13} className="text-emerald-500" /> : <Share2 size={13} />}
                      <span className="hidden sm:inline">{shareSuccess ? 'Đã sao chép' : 'Chia sẻ'}</span>
                    </button>

                    {(isAdmin || (user && String(inspectQuiz.createdBy?.id || inspectQuiz.createdBy) === String(user.id))) && (
                      <>
                        {/* Nhân bản đề thi (Tâm lý Streamlined Repetition) */}
                        <button
                          type="button"
                          onClick={() => handleDuplicateQuiz(inspectQuiz)}
                          className="btn-secondary text-xs py-2.5 px-3 flex items-center justify-center gap-1.5"
                          title="Nhân bản đề thi 1-Click (Tâm lý Streamlined Repetition)"
                        >
                          <Copy size={13} />
                          <span className="hidden sm:inline">Nhân bản</span>
                        </button>

                        <button
                          onClick={() => setSubmissionsQuiz(inspectQuiz)}
                          className="btn-secondary text-xs py-2.5 px-3 flex items-center justify-center gap-1.5"
                          title="Xem bảng điểm & kết quả nộp bài"
                        >
                          <Award size={13} />
                          <span>Bảng điểm</span>
                        </button>
                        <Link
                          to={`/quiz/edit/${inspectQuiz._id || inspectQuiz.id}`}
                          className="btn-secondary text-xs py-2.5 px-3 flex items-center justify-center"
                          title="Chỉnh sửa"
                        >
                          <Edit2 size={13} />
                        </Link>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* PHÂN NHÓM & BỐ CỤC: MOVABLE PANELS - CỬA SỔ NỔI TỰ DO (Jenifer Tidwell Chapter 4) */}
            {inspectQuiz && isFloatingInspector && (
              <div
                style={{
                  position: 'fixed',
                  left: `${inspectorPos.x}px`,
                  top: `${inspectorPos.y}px`,
                  width: 'min(380px, calc(100vw - 32px))',
                  zIndex: 45
                }}
                className="select-none space-y-3 overflow-hidden rounded-2xl border-2 border-brand-300 bg-white shadow-2xl dark:border-brand-500/60 dark:bg-[var(--card-bg)]"
              >
                {/* Header as Drag Handle */}
                <div
                  onMouseDown={handleInspectorDragStart}
                  className="flex cursor-grab items-center justify-between border-b border-brand-200 bg-brand-50 px-4 py-2.5 text-xs text-brand-900 active:cursor-grabbing dark:border-brand-500/30 dark:bg-brand-500/10 dark:text-brand-200"
                  title="Nhấn giữ và kéo để di chuyển khung chi tiết"
                >
                  <div className="flex items-center gap-1.5 font-bold">
                    <GripVertical size={16} className="text-brand-600 dark:text-brand-300" />
                    <span>Chi tiết đề thi</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setIsFloatingInspector(false)}
                      className="rounded-lg bg-brand-100 px-2 py-0.5 text-[11px] font-medium text-brand-700 transition-colors hover:bg-brand-200 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
                      title="Ghim lại vào trang"
                    >
                      Ghim lại
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setInspectQuiz(null)
                        setIsFloatingInspector(false)
                      }}
                      className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-white/10 transition-colors"
                      title="Đóng bảng chi tiết"
                    >
                      <X size={14} />
                    </button>
                  </div>
                </div>

                {/* Body Content of Inspector */}
                <div className="p-4 space-y-3 max-h-[70vh] overflow-y-auto">
                  <div>
                    <span className="badge bg-brand-100 dark:bg-brand-500/20 text-brand-700 dark:text-brand-300 text-[10px] mb-1 font-semibold">
                      {inspectQuiz.category || 'Công nghệ phần mềm'}
                    </span>
                    <h3 className="font-display font-bold text-slate-900 dark:text-white text-base leading-snug">
                      {inspectQuiz.title}
                    </h3>
                  </div>

                  {inspectQuiz.description && (
                    <p className="text-slate-600 dark:text-white/60 text-xs leading-relaxed">{inspectQuiz.description}</p>
                  )}

                  <div className="grid grid-cols-2 gap-2 text-xs py-2 border-y border-slate-200 dark:border-white/5">
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5">
                      <p className="text-slate-600 dark:text-white/60 text-[10px] uppercase tracking-wider font-semibold">Độ khó</p>
                      <p className="text-slate-900 dark:text-white font-semibold mt-0.5 capitalize">{inspectQuiz.difficulty || 'Trung bình'}</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5">
                      <p className="text-slate-600 dark:text-white/60 text-[10px] uppercase tracking-wider font-semibold">Số câu hỏi</p>
                      <p className="text-brand-600 dark:text-brand-400 font-semibold font-mono mt-0.5">
                        {inspectQuiz.questions?.length || inspectQuiz.questionCount || 0} câu
                      </p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5">
                      <p className="text-slate-600 dark:text-white/60 text-[10px] uppercase tracking-wider font-semibold">Lượt thi</p>
                      <p className="text-slate-900 dark:text-white font-semibold font-mono mt-0.5">{inspectQuiz.totalAttempts || 0}</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5">
                      <p className="text-slate-600 dark:text-white/60 text-[10px] uppercase tracking-wider font-semibold">Điểm TB</p>
                      <p className="text-emerald-600 dark:text-emerald-400 font-semibold font-mono mt-0.5">{inspectQuiz.averageScore || 0}%</p>
                    </div>
                  </div>

                  <div className="text-xs text-slate-600 dark:text-white/60 font-medium">
                    <span>Người tạo: </span>
                    <span className="text-slate-900 dark:text-white font-semibold">
                      {inspectQuiz.createdBy?.name || inspectQuiz.creatorName || 'Giảng viên'}
                    </span>
                  </div>

                  <div className="pt-2 flex flex-wrap gap-2">
                    {inspectQuiz.quizType === 'practice' ? (
                      <Link
                        to={`/quiz/play/${inspectQuiz._id || inspectQuiz.id}?mode=practice`}
                        className="btn-primary flex-1 text-xs py-2 flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 font-bold"
                        title="Vào Ôn Tập: Hiện đáp án đúng/sai & lời giải thích"
                      >
                        <Lightbulb size={13} /> Vào Ôn Tập Ngay
                      </Link>
                    ) : (
                      <Link
                        to={`/quiz/play/${inspectQuiz._id || inspectQuiz.id}`}
                        className="btn-primary flex-1 text-xs py-2 flex items-center justify-center gap-1.5 font-bold"
                        title="Vào Phòng Thi: Tính giờ & giám sát chống gian lận"
                      >
                        <Play size={13} fill="currentColor" /> Vào Phòng Thi Ngay
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        const practiceParam = inspectQuiz.quizType === 'practice' ? '?mode=practice' : ''
                        const url = `${window.location.origin}/quiz/play/${inspectQuiz._id || inspectQuiz.id}${practiceParam}`
                        navigator.clipboard?.writeText(url)
                        setShareSuccess(true)
                        setTimeout(() => setShareSuccess(false), 2500)
                      }}
                      className="btn-secondary text-xs py-2 px-3 flex items-center justify-center gap-1.5"
                    >
                      {shareSuccess ? <Check size={13} className="text-emerald-500" /> : <Share2 size={13} />}
                      <span>Chia sẻ</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </>
      )}
            </>
          )}

        </main>
      </div>

      {/* KIẾN TRÚC THÔNG TIN: INTRIGUING BRANCH READER MODAL (Jenifer Tidwell Chapter 2) */}
      {selectedBranch && !isAdmin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div
            className="modal-card relative w-full max-w-2xl p-6 shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-200 dark:border-white/10">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-300">
                  <Compass size={24} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="badge border border-brand-500/20 bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-300">
                      {selectedBranch.badge}
                    </span>
                    <span className="text-[11px] text-slate-400 dark:text-white/40">{selectedBranch.time}</span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white mt-0.5">
                    {selectedBranch.title}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBranch(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                title="Đóng nhánh tri thức"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-4 space-y-4 max-h-[60vh] overflow-y-auto pr-1 text-slate-700 dark:text-white/80 text-xs sm:text-sm leading-relaxed">
              <div className="p-3.5 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/25 border border-indigo-200/80 dark:border-indigo-500/25">
                <p className="font-semibold text-indigo-950 dark:text-indigo-200 mb-1">Tóm lược nhánh rẽ:</p>
                <p className="text-slate-700 dark:text-white/70">{selectedBranch.summary}</p>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 dark:text-white mb-1.5 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                  Bản chất lý thuyết & Cơ sở toán học / kỹ thuật
                </h4>
                <p className="text-slate-600 dark:text-white/70 leading-relaxed">{selectedBranch.concept}</p>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 dark:text-white mb-1.5 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                  Ứng dụng thực tiễn trong ngành công nghiệp
                </h4>
                <p className="text-slate-600 dark:text-white/70 leading-relaxed">{selectedBranch.application}</p>
              </div>

              <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/70 dark:border-amber-500/20 text-amber-900 dark:text-amber-200 text-xs">
                <strong>Gợi ý:</strong> {selectedBranch.tip}
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 mt-4 border-t border-slate-200 dark:border-white/10">
              <span className="text-[11px] text-slate-500 dark:text-white/40">
                Nhấn <kbd className="kbd text-[10px]">Esc</kbd> để đóng
              </span>
              <button
                type="button"
                onClick={() => setSelectedBranch(null)}
                className="btn-primary px-5 py-2 text-xs"
              >
                Đã hiểu & Quay lại Dashboard
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Bảng Điểm Thí Sinh (FR-12 Single Quiz Drilldown) */}
      {submissionsQuiz && (
        <QuizSubmissionsModal
          quiz={submissionsQuiz}
          onClose={() => setSubmissionsQuiz(null)}
        />
      )}
    </div>
  )
}

