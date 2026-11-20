import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  GraduationCap,
  BookOpen,
  Sparkles,
  Award,
  Users,
  ShieldCheck,
  Keyboard,
  ExternalLink,
  Activity,
  Layers,
  ShieldAlert,
  UserCheck
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import KeyboardHelpModal from './KeyboardHelpModal'
import SystemStatusModal from './SystemStatusModal'
import QuizBankModal from './QuizBankModal'
import AdaptiveQuizModal from './AdaptiveQuizModal'
import QuickReviewModal from './QuickReviewModal'

/**
 * Sitemap Footer Component (Tidwell - Designing Interfaces 2nd Edition, tr. 85, 110)
 * Chân trang dạng sơ đồ website đa cột (Sitemap Footer) phân loại rõ ràng các phân hệ
 * giúp người dùng ở cuối trang có thể tiếp tục tìm đường (wayfinding) mà không phải cuộn ngược lên đầu.
 * Đã áp dụng phân quyền vai trò (Role-based links) để bảo đảm sinh viên không bấm nhầm vào trang quản trị.
 * Toàn bộ các liên kết và chức năng (Phím tắt, Sức khỏe Hệ thống, Lớp học phần, Bảng điểm) đều phản hồi tức thì khi click.
 */
export default function Footer() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { user } = useAuth()
  const isAuthPage = ['/login', '/activate-account'].includes(pathname)
  const isExamPage = pathname.startsWith('/quiz/play')

  // Trạng thái hiển thị modal chức năng từ chân trang
  const [showKeyboardHelp, setShowKeyboardHelp] = useState(false)
  const [showSystemStatus, setShowSystemStatus] = useState(false)
  const [showQuizBank, setShowQuizBank] = useState(false)
  const [showAdaptiveModal, setShowAdaptiveModal] = useState(false)
  const [showQuickReview, setShowQuickReview] = useState(false)

  // Tình huống biên 1: Không hiển thị footer trong màn hình phòng thi đang làm bài (PlayQuiz)
  // để tránh việc thí sinh bấm nhầm rời phòng thi kích hoạt gian lận/hủy bài làm
  if (isExamPage) return null

  const role = user?.role
  const isTeacherOrAdmin = role === 'teacher' || role === 'admin'
  const isAdmin = role === 'admin'

  // Xử lý cuộn mượt và kích hoạt khu vực khi đang ở cùng trang Dashboard
  const handleDashboardHashClick = (e, hashId) => {
    if (pathname === '/dashboard') {
      e.preventDefault()
      const el = document.getElementById(hashId)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        el.classList.add('ring-4', 'ring-brand-500', 'transition-all', 'duration-700')
        setTimeout(() => el.classList.remove('ring-4', 'ring-brand-500'), 1500)
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }
  }

  return (
    <>
      <footer className={`site-footer mt-16 border-t border-slate-200 dark:border-white/10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md text-slate-600 dark:text-white/70 ${isAuthPage ? 'auth-footer' : ''}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10">
            
            {/* CỘT 1 & 2: BRAND & GIỚI THIỆU HỆ THỐNG */}
            <div className="lg:col-span-2 space-y-4">
              <Link to="/" className="inline-flex items-center gap-2.5 font-extrabold text-lg text-slate-900 dark:text-white group">
                <img
                  src="/images/dutquiz-logo.png"
                  alt="DUTQuiz Logo"
                  className="h-8 w-8 rounded-xl object-cover shadow-sm group-hover:scale-105 transition-transform"
                />
                <span className="tracking-tight text-brand-600 dark:text-brand-400">DUTQuiz</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-brand-100 dark:bg-brand-500/20 text-brand-700 dark:text-brand-300 font-semibold border border-brand-200 dark:border-brand-500/30">
                  v2.4
                </span>
              </Link>

              <p className="text-xs leading-relaxed text-slate-500 dark:text-white/60 max-w-sm">
                Nền tảng Quản lý Ngân hàng câu hỏi, Khảo thí thích ứng <strong>(Computerized Adaptive Testing - CAT)</strong> và Trợ lý Sư phạm AI <strong>(Gemini 3.5 Socratic Tutor)</strong>.
              </p>

              <div className="pt-1 text-xs space-y-1.5 text-slate-500 dark:text-white/50">
                <div className="flex items-center gap-2">
                  <GraduationCap size={14} className="text-brand-500 shrink-0" />
                  <span>Trường Đại học Bách Khoa — Đại học Đà Nẵng (DUT)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Layers size={14} className="text-emerald-500 shrink-0" />
                  <span>Khoa Công nghệ Thông tin (PBL3 - Clean Architecture)</span>
                </div>
              </div>
            </div>

            {/* CỘT 3: KHẢO THÍ & ĐỀ THI (Phân quyền: AI Gen chỉ cho Giảng viên/Admin) */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-1.5">
                <BookOpen size={14} className="text-brand-600 dark:text-brand-400" />
                <span>Khảo thí & Đề thi</span>
              </h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <button
                    type="button"
                    onClick={() => setShowQuizBank(true)}
                    className="hover:text-brand-600 dark:hover:text-white transition-colors text-left"
                  >
                    Kho đề thi trắc nghiệm
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setShowAdaptiveModal(true)}
                    className="hover:text-brand-600 dark:hover:text-white transition-colors flex items-center gap-1 text-left"
                  >
                    <span>Khảo thí thích ứng (CAT)</span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300 font-bold">Elo</span>
                  </button>
                </li>
                {isTeacherOrAdmin && (
                  <li>
                    <Link to="/quiz/create" className="hover:text-brand-600 dark:hover:text-white transition-colors flex items-center gap-1 font-medium text-amber-600 dark:text-amber-400">
                      <span>Soạn đề bằng AI</span>
                      <Sparkles size={11} className="text-amber-500" />
                    </Link>
                  </li>
                )}
                <li>
                  <button
                    type="button"
                    onClick={() => setShowQuickReview(true)}
                    className="hover:text-brand-600 dark:hover:text-white transition-colors text-left"
                  >
                    Ôn tập nhanh thông minh
                  </button>
                </li>
                <li>
                  <Link to="/my-results" className="hover:text-brand-600 dark:hover:text-white transition-colors">
                    Lịch sử thi & Kết quả
                  </Link>
                </li>
              </ul>
            </div>

            {/* CỘT 4: QUẢN LÝ LỚP HỌC PHẦN (Hiển thị phù hợp theo vai trò Giảng viên/Sinh viên) */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-1.5">
                <Users size={14} className="text-emerald-600 dark:text-emerald-400" />
                <span>Lớp học phần (DUT)</span>
              </h4>
              <ul className="space-y-2 text-xs">
                {isTeacherOrAdmin ? (
                  <>
                    <li>
                      <Link to="/classrooms" className="hover:text-brand-600 dark:hover:text-white transition-colors font-medium text-brand-600 dark:text-brand-400">
                        Quản lý Lớp học phần
                      </Link>
                    </li>
                    <li>
                      <Link to="/classrooms?tab=students" className="hover:text-brand-600 dark:hover:text-white transition-colors">
                        Danh sách sinh viên (DSSV)
                      </Link>
                    </li>
                    <li>
                      <Link to="/classrooms?tab=gradebook" className="hover:text-brand-600 dark:hover:text-white transition-colors">
                        Sổ điểm quá trình (Gradebook)
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/dashboard#recent-submissions"
                        onClick={(e) => handleDashboardHashClick(e, 'recent-submissions')}
                        className="hover:text-brand-600 dark:hover:text-white transition-colors"
                      >
                        Giám sát bài nộp trực tuyến
                      </Link>
                    </li>
                  </>
                ) : (
                  <>
                    <li>
                      <Link to="/classrooms" className="hover:text-brand-600 dark:hover:text-white transition-colors font-medium text-brand-600 dark:text-brand-400">
                        Lớp học phần của tôi
                      </Link>
                    </li>
                    <li>
                      <Link to="/classrooms?tab=quizzes" className="hover:text-brand-600 dark:hover:text-white transition-colors">
                        Đề thi lớp được phân công
                      </Link>
                    </li>
                    <li>
                      <Link to="/my-results" className="hover:text-brand-600 dark:hover:text-white transition-colors">
                        Điểm quá trình & Tiến độ
                      </Link>
                    </li>
                  </>
                )}
              </ul>
            </div>

            {/* CỘT 5: HỖ TRỢ & HỆ THỐNG (Phân quyền: Trang Admin chỉ mở cho Quản trị viên) */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-amber-600 dark:text-amber-400" />
                <span>Hỗ trợ & Hệ thống</span>
              </h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <button
                    type="button"
                    onClick={() => setShowKeyboardHelp(true)}
                    className="hover:text-brand-600 dark:hover:text-white transition-colors flex items-center gap-1.5 text-left cursor-pointer group"
                  >
                    <Keyboard size={13} className="text-slate-400 group-hover:text-brand-500 transition-colors" />
                    <span>Phím tắt bàn phím (Bấm ?)</span>
                  </button>
                </li>

                {isAdmin && (
                  <li>
                    <Link to="/admin/users" className="hover:text-brand-600 dark:hover:text-white transition-colors font-medium text-purple-600 dark:text-purple-400 flex items-center gap-1">
                      <UserCheck size={13} />
                      <span>Trung tâm quản trị Admin</span>
                    </Link>
                  </li>
                )}

                <li className="pt-2">
                  <button
                    type="button"
                    onClick={() => setShowSystemStatus(true)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100/80 dark:bg-emerald-500/10 dark:hover:bg-emerald-500/20 border border-emerald-200 dark:border-emerald-500/30 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 transition-all cursor-pointer shadow-sm hover:shadow active:scale-95 text-left"
                    title="Nhấn để xem trạng thái kỹ thuật và sức khỏe hệ thống"
                  >
                    <Activity size={12} className="animate-pulse text-emerald-500 shrink-0" />
                    <span>Hệ thống: Sẵn sàng (PostgreSQL 16)</span>
                  </button>
                </li>
              </ul>
            </div>

          </div>

          {/* BOTTOM BAR BẢN QUYỀN */}
          <div className="mt-10 pt-6 border-t border-slate-200/80 dark:border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-white/40">
            <p>© 2026 DUTQuiz — Đồ án PBL3: Công nghệ phần mềm & Tương tác Người - Máy (HCI).</p>
            <div className="flex items-center gap-4">
              <span>Thiết kế theo chuẩn <strong>Livro Designing Interfaces 2nd Ed (Tidwell tr. 85, 110)</strong></span>
            </div>
          </div>
        </div>
      </footer>

      {/* Modal Bảng phím tắt trợ giúp */}
      <KeyboardHelpModal
        isOpen={showKeyboardHelp}
        onClose={() => setShowKeyboardHelp(false)}
      />

      {/* Modal Trạng thái & Sức khỏe Hệ thống (PostgreSQL 16, Clean Arch) */}
      <SystemStatusModal
        isOpen={showSystemStatus}
        onClose={() => setShowSystemStatus(false)}
      />

      {/* Modal Kho Ngân Hàng Đề Thi Trắc Nghiệm */}
      <QuizBankModal
        isOpen={showQuizBank}
        onClose={() => setShowQuizBank(false)}
      />

      {/* Modal Khảo Thí Thích Ứng (CAT - Elo/IRT) */}
      <AdaptiveQuizModal
        isOpen={showAdaptiveModal}
        onClose={() => setShowAdaptiveModal(false)}
      />

      {/* Modal Ôn Tập Nhanh Thông Minh (5 Phút Micro-learning) */}
      <QuickReviewModal
        isOpen={showQuickReview}
        onClose={() => setShowQuickReview(false)}
      />
    </>
  )
}
