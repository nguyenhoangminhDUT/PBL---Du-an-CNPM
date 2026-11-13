import { useAuth } from '../context/AuthContext'
import AdminDashboard from '../components/dashboard/AdminDashboard'
import TeacherDashboard from '../components/dashboard/TeacherDashboard'
import StudentDashboard from '../components/dashboard/StudentDashboard'

/**
 * Dashboard phân quyền 3 tầng theo ma trận RBAC/ABAC:
 * - Admin (Quản trị viên)   -> AdminDashboard: Quản lý người dùng, Đề thi toàn trường, Nhật ký kiểm toán, Quản lý lớp học, Cấu hình ngưỡng gian lận.
 * - Teacher (Giảng viên)     -> TeacherDashboard: Soạn đề AI, Kho đề thi của tôi, Bảng điểm & Giám sát phòng thi thời gian thực, Lớp học của tôi.
 * - Student (Sinh viên)      -> StudentDashboard: Phòng thi & Ôn luyện, Kết quả & Xem lại bài làm của tôi, Lớp học tham gia, Ôn nhanh 5 phút.
 */
export default function Dashboard() {
  const { user } = useAuth()

  if (user?.role === 'admin') {
    return <AdminDashboard user={user} />
  }

  if (user?.role === 'teacher') {
    return <TeacherDashboard user={user} />
  }

  return <StudentDashboard user={user} />
}
