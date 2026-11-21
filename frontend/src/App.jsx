import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Landing from './pages/Landing'
import Login from './pages/Login'
import ActivateAccount from './pages/ActivateAccount'
import Dashboard from './pages/Dashboard'
import CreateQuiz from './pages/CreateQuiz'
import EditQuiz from './pages/EditQuiz'
import PlayQuiz from './pages/PlayQuiz'
import Results from './pages/Results'
import MyResults from './pages/MyResults'
import AdminUsers from './pages/AdminUsers'
import Classrooms from './pages/Classrooms'
import QuizLibrary from './pages/QuizLibrary'
import ProctoringMonitor from './pages/ProctoringMonitor'
import QuickPractice from './pages/QuickPractice'

function PrivateRoute({ children, allowedRoles, role }) {
  const { user, loading } = useAuth()
  const { pathname } = useLocation()

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" />
    </div>
  )
  if (!user) return <Navigate to="/login" replace />

  // Nếu tài khoản cần kích hoạt và đổi mật khẩu lần đầu (Anti-Takeover)
  const mustActivate = Boolean(user.requireActivation || user.mustChangePassword || user.must_change_password)
  if (mustActivate && pathname !== '/activate-account') {
    return <Navigate to="/activate-account" replace />
  }

  // Admin có toàn quyền truy cập mọi tính năng
  if (user.role === 'admin') return children

  const roles = allowedRoles || (role ? [role] : null)
  if (roles && !roles.includes(user.role)) return <Navigate to="/dashboard" replace />
  return children
}

export default function App() {
  const { user } = useAuth()
  const { pathname } = useLocation()
  const mustActivate = Boolean(user && (user.requireActivation || user.mustChangePassword || user.must_change_password))
  const hasCustomLayout = pathname === '/' || pathname === '/login' || pathname === '/activate-account' || pathname.startsWith('/quiz/play')

  return (
    <div className={hasCustomLayout ? 'min-h-screen' : 'min-h-screen grid-bg'}>
      {!hasCustomLayout && <Navbar />}
      <Routes>
        <Route path="/" element={user ? (mustActivate ? <Navigate to="/activate-account" /> : <Navigate to="/dashboard" />) : <Landing />} />
        <Route path="/login" element={user ? (mustActivate ? <Navigate to="/activate-account" /> : <Navigate to="/dashboard" />) : <Login />} />
        
        {/* Đăng ký tự do đã bị xóa -> Chuyển hướng về login */}
        <Route path="/register" element={<Navigate to="/login" replace />} />

        {/* Luồng kích hoạt bảo mật lần đầu */}
        <Route path="/activate-account" element={
          user ? (
            mustActivate ? <ActivateAccount /> : <Navigate to="/dashboard" replace />
          ) : (
            <Navigate to="/login" replace />
          )
        } />

        <Route path="/classrooms" element={<PrivateRoute><Classrooms /></PrivateRoute>} />
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/quizzes" element={<PrivateRoute><QuizLibrary /></PrivateRoute>} />
        <Route path="/proctoring" element={<PrivateRoute allowedRoles={['teacher', 'admin']}><ProctoringMonitor /></PrivateRoute>} />
        <Route path="/quick-practice" element={<PrivateRoute><QuickPractice /></PrivateRoute>} />
        <Route path="/admin/users" element={<PrivateRoute allowedRoles={['admin']}><AdminUsers /></PrivateRoute>} />
        <Route path="/quiz/create" element={<PrivateRoute allowedRoles={['teacher', 'admin']}><CreateQuiz /></PrivateRoute>} />
        <Route path="/create-quiz" element={<PrivateRoute allowedRoles={['teacher', 'admin']}><CreateQuiz /></PrivateRoute>} />
        <Route path="/quiz/edit/:id" element={<PrivateRoute allowedRoles={['teacher', 'admin']}><EditQuiz /></PrivateRoute>} />
        <Route path="/quiz/play/:id" element={<PrivateRoute><PlayQuiz /></PrivateRoute>} />
        <Route path="/quiz/results/:resultId" element={<PrivateRoute><Results /></PrivateRoute>} />
        <Route path="/my-results" element={<PrivateRoute><MyResults /></PrivateRoute>} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
      {!hasCustomLayout && <Footer />}
    </div>
  )
}
