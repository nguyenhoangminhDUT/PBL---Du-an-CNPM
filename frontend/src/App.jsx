import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import CreateQuiz from './pages/CreateQuiz'
import EditQuiz from './pages/EditQuiz'
import PlayQuiz from './pages/PlayQuiz'
import Results from './pages/Results'
import MyResults from './pages/MyResults'
import AdminUsers from './pages/AdminUsers'
import Classrooms from './pages/Classrooms'

function PrivateRoute({ children, allowedRoles, role }) {
  const { user, loading } = useAuth()
  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" />
    </div>
  )
  if (!user) return <Navigate to="/login" replace />

  // Admin có toàn quyền truy cập mọi tính năng
  if (user.role === 'admin') return children

  const roles = allowedRoles || (role ? [role] : null)
  if (roles && !roles.includes(user.role)) return <Navigate to="/dashboard" replace />
  return children
}

export default function App() {
  const { user } = useAuth()
  const { pathname } = useLocation()
  const hasCustomLayout = pathname === '/' || pathname === '/login' || pathname.startsWith('/quiz/play')
  return (
    <div className={hasCustomLayout ? 'min-h-screen' : 'min-h-screen grid-bg'}>
      {!hasCustomLayout && <Navbar />}
      <Routes>
        <Route path="/" element={user ? <Navigate to="/dashboard" /> : <Landing />} />
        <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <Login />} />
        <Route path="/register" element={user ? <Navigate to="/dashboard" /> : <Register />} />
        <Route path="/classrooms" element={<PrivateRoute><Classrooms /></PrivateRoute>} />
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/admin/users" element={<PrivateRoute allowedRoles={['admin']}><AdminUsers /></PrivateRoute>} />
        <Route path="/quiz/create" element={<PrivateRoute allowedRoles={['teacher', 'admin']}><CreateQuiz /></PrivateRoute>} />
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
