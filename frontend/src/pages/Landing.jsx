import { Link } from 'react-router-dom'
import { Zap, BookOpen, Trophy, Brain, ArrowRight, CheckCircle } from 'lucide-react'

export default function Landing() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="max-w-5xl mx-auto px-4 pt-24 pb-20 text-center animate-fade-in">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 dark:bg-brand-600/15 border border-brand-200 dark:border-brand-500/20 text-brand-700 dark:text-brand-400 text-xs sm:text-sm font-semibold mb-8 shadow-sm">
          <Zap size={14} className="text-brand-600 dark:text-brand-400" fill="currentColor" />
          Nền tảng thi trắc nghiệm ứng dụng Trí Tuệ Nhân Tạo (AI)
        </div>

        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold text-slate-900 dark:text-white mb-6 leading-[1.1] tracking-tight">
          Quản lý đề thi.<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-purple-600 dark:from-brand-400 dark:to-purple-400">
            Đánh giá năng lực chuẩn xác.
          </span>
        </h1>

        <p className="text-slate-600 dark:text-white/60 text-lg sm:text-xl max-w-xl mx-auto mb-10 leading-relaxed font-normal">
          Tạo bộ câu hỏi trắc nghiệm tự động bằng AI trong vài giây. Sinh viên làm bài trực tuyến, chấm điểm tức thì và theo dõi tiến trình học tập tập trung.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/register" className="btn-primary text-base py-3 px-7 flex items-center justify-center gap-2">
            Bắt đầu miễn phí <ArrowRight size={16} />
          </Link>
          <Link to="/login" className="btn-secondary text-base py-3 px-7">
            Đăng nhập
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-4 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              icon: Brain,
              color: 'text-brand-600 dark:text-brand-400',
              bg: 'bg-brand-50 dark:bg-brand-500/10 border-brand-200 dark:border-brand-500/20',
              title: 'Sinh câu hỏi bằng AI',
              desc: 'Nhập chủ đề bất kỳ. Gemini AI lập tức tạo câu hỏi trắc nghiệm kèm 4 phương án và lời giải chi tiết.'
            },
            {
              icon: BookOpen,
              color: 'text-emerald-600 dark:text-emerald-400',
              bg: 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/20',
              title: 'Thi trực tuyến tính giờ',
              desc: 'Sinh viên làm bài từng câu với bộ đếm thời gian thực, tiến trình trực quan và tự động lưu câu trả lời.'
            },
            {
              icon: Trophy,
              color: 'text-amber-600 dark:text-amber-400',
              bg: 'bg-amber-50 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/20',
              title: 'Chấm điểm & Giải thích',
              desc: 'Kết quả chi tiết hiển thị ngay sau khi nộp, đối chiếu đáp án đúng - sai và phân tích lý do cụ thể.'
            }
          ].map(({ icon: Icon, color, bg, title, desc }) => (
            <div key={title} className="card hover:bg-slate-50 dark:hover:bg-white/5 transition-all">
              <div className={`w-10 h-10 rounded-xl border ${bg} flex items-center justify-center mb-4`}>
                <Icon size={20} className={color} />
              </div>
              <h3 className="font-display font-semibold text-slate-900 dark:text-white text-lg mb-2">{title}</h3>
              <p className="text-slate-600 dark:text-white/60 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Roles */}
      <section className="max-w-5xl mx-auto px-4 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              role: 'Giảng viên',
              color: 'brand',
              perks: [
                'Tạo và quản lý đề thi trắc nghiệm không giới hạn',
                'Hỗ trợ AI sinh tự động câu hỏi theo độ khó',
                'Theo dõi danh sách sinh viên nộp bài & bảng xếp hạng',
                'Dễ dàng chỉnh sửa hoặc cập nhật ma trận đề thi'
              ],
              roleParam: 'teacher'
            },
            {
              role: 'Sinh viên',
              color: 'purple',
              perks: [
                'Khám phá danh sách các đề thi được phát hành',
                'Làm bài thi trực tuyến với đồng hồ bấm giờ',
                'Xem đáp án đúng và lời giải chi tiết sau khi nộp bài',
                'Lưu trữ và theo dõi toàn bộ lịch sử điểm số'
              ],
              roleParam: 'student'
            }
          ].map(({ role, perks }) => (
            <div key={role} className="card">
              <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-4">{role}</h3>
              <ul className="space-y-2.5">
                {perks.map(p => (
                  <li key={p} className="flex items-center gap-2.5 text-sm text-slate-600 dark:text-white/60">
                    <CheckCircle size={15} className="text-brand-600 dark:text-brand-400 flex-shrink-0" />
                    {p}
                  </li>
                ))}
              </ul>
              <Link to="/register" className="mt-6 btn-primary w-full flex items-center justify-center gap-2 text-sm">
                Tham gia với vai trò {role} <ArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
