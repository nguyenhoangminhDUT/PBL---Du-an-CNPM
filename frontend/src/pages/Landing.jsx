import { Link } from 'react-router-dom'
import { Zap, BookOpen, Trophy, Brain, ArrowRight, CheckCircle, Sparkles, Activity, Layers } from 'lucide-react'

export default function Landing() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Ambient Lighting Aura */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[450px] bg-brand-500/10 dark:bg-brand-600/10 blur-[140px] rounded-full pointer-events-none -z-10" />

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-4 pt-24 pb-16 text-center animate-fade-in">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-50 dark:bg-brand-500/10 border border-brand-200 dark:border-brand-500/20 text-brand-700 dark:text-brand-300 text-xs sm:text-sm font-semibold mb-8 shadow-sm backdrop-blur-md">
          <Sparkles size={14} className="text-brand-600 dark:text-brand-400 animate-pulse" />
          <span>Nền tảng thi trắc nghiệm AI & Khảo thí Thích ứng CAT thế hệ mới</span>
        </div>

        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-extrabold text-slate-900 dark:text-white mb-6 leading-[1.08] tracking-tight">
          Quản lý đề thi.<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 via-indigo-600 to-purple-600 dark:from-brand-400 dark:via-indigo-400 dark:to-purple-400">
            Đánh giá năng lực chuẩn xác.
          </span>
        </h1>

        <p className="text-slate-600 dark:text-white/60 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
          Tạo ngân hàng câu hỏi tự động bằng AI, tổ chức thi trực tuyến với thuật toán trắc nghiệm thích ứng thích nghi theo năng lực người học theo thời gian thực.
        </p>

        <div className="flex flex-col sm:flex-row gap-3.5 justify-center">
          <Link to="/register" className="btn-primary text-base py-3 px-8 flex items-center justify-center gap-2 shadow-lg shadow-brand-500/25">
            Bắt đầu miễn phí <ArrowRight size={17} />
          </Link>
          <Link to="/login" className="btn-secondary text-base py-3 px-8 backdrop-blur-md">
            Đăng nhập hệ thống
          </Link>
        </div>

        {/* Quick Highlights / Stats */}
        <div className="mt-14 pt-8 border-t border-slate-200/80 dark:border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-mono">100%</p>
            <p className="text-xs text-slate-500 dark:text-white/50 mt-1 font-medium">PostgreSQL & Clean Arch</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-brand-600 dark:text-brand-400 font-mono">CAT IRT</p>
            <p className="text-xs text-slate-500 dark:text-white/50 mt-1 font-medium">Trắc nghiệm Thích ứng</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-purple-600 dark:text-purple-400 font-mono">Gemini AI</p>
            <p className="text-xs text-slate-500 dark:text-white/50 mt-1 font-medium">Sinh đề & Đáp án tự động</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">0.05s</p>
            <p className="text-xs text-slate-500 dark:text-white/50 mt-1 font-medium">Chấm điểm & Phân tích tức thì</p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-4 pb-20">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Tính Năng Nổi Bật Hệ Thống
          </h2>
          <p className="text-slate-500 dark:text-white/50 text-sm mt-1.5">
            Được thiết kế tối ưu cho cả Giảng viên biên soạn và Sinh viên ôn luyện
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              icon: Brain,
              color: 'text-brand-600 dark:text-brand-400',
              bg: 'bg-brand-50 dark:bg-brand-500/10 border-brand-200 dark:border-brand-500/20',
              title: 'Sinh câu hỏi bằng AI',
              desc: 'Nhập chủ đề bất kỳ. Gemini AI lập tức tạo bộ câu hỏi trắc nghiệm kèm 4 phương án và giải thích đáp án chi tiết.'
            },
            {
              icon: Activity,
              color: 'text-purple-600 dark:text-purple-400',
              bg: 'bg-purple-50 dark:bg-purple-500/10 border-purple-200 dark:border-purple-500/20',
              title: 'Trắc nghiệm Thích ứng (CAT)',
              desc: 'Tự động tăng hoặc giảm độ khó dựa trên câu trả lời trước đó, giúp đo lường chính xác năng lực thực tế của người thi.'
            },
            {
              icon: Trophy,
              color: 'text-amber-600 dark:text-amber-400',
              bg: 'bg-amber-50 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/20',
              title: 'Chấm điểm & Xếp hạng',
              desc: 'Kết quả hiển thị ngay sau khi nộp, đối chiếu đáp án đúng - sai, phân tích điểm mạnh yếu và vinh danh bảng vàng.'
            }
          ].map(({ icon: Icon, color, bg, title, desc }) => (
            <div key={title} className="interactive-card p-6">
              <div className={`w-11 h-11 rounded-xl border ${bg} flex items-center justify-center mb-4`}>
                <Icon size={22} className={color} />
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
                'Tạo và quản lý ngân hàng đề thi trắc nghiệm',
                'Hỗ trợ Gemini AI sinh tự động câu hỏi theo độ khó',
                'Theo dõi danh sách sinh viên nộp bài & phổ điểm',
                'Tùy chỉnh ma trận câu hỏi và cấu hình thi thích ứng'
              ],
              roleParam: 'teacher'
            },
            {
              role: 'Sinh viên',
              color: 'purple',
              perks: [
                'Khám phá danh sách đề thi tiêu chuẩn và bài thi thích ứng CAT',
                'Làm bài trực tuyến với giao diện hiện đại tập trung cao độ',
                'Xem giải thích cặn kẽ từng câu sau khi hoàn thành bài thi',
                'Lưu trữ hồ sơ năng lực và theo dõi tiến trình cá nhân'
              ],
              roleParam: 'student'
            }
          ].map(({ role, perks }) => (
            <div key={role} className="card p-7 flex flex-col justify-between">
              <div>
                <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-brand-500" />
                  Dành cho {role}
                </h3>
                <ul className="space-y-3">
                  {perks.map(p => (
                    <li key={p} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-white/60">
                      <CheckCircle size={16} className="text-brand-600 dark:text-brand-400 shrink-0 mt-0.5" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link to="/register" className="mt-8 btn-primary w-full flex items-center justify-center gap-2 text-sm py-2.5">
                Tham gia với vai trò {role} <ArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
