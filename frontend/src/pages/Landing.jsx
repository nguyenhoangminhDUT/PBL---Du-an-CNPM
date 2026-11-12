import { Link } from 'react-router-dom'
import { Badge, Button, Card } from '../components/ui'
import { Activity, ArrowRight, BookOpen, Brain, CheckCircle, GraduationCap } from 'lucide-react'

const features = [
  {
    icon: Brain,
    title: 'Tạo đề bằng AI',
    description: 'Mô tả chủ đề và độ khó để tạo bộ câu hỏi trắc nghiệm có đáp án.',
  },
  {
    icon: BookOpen,
    title: 'Làm bài trực tuyến',
    description: 'Luyện tập trong phòng thi tập trung, theo dõi tiến độ và thời gian làm bài.',
  },
  {
    icon: Activity,
    title: 'Theo dõi kết quả',
    description: 'Xem điểm số, đáp án và quá trình học tập sau mỗi lần hoàn thành bài thi.',
  },
]

const roles = [
  {
    icon: BookOpen,
    title: 'Dành cho giảng viên',
    description: 'Soạn đề, tạo câu hỏi bằng AI và theo dõi kết quả làm bài.',
    benefits: ['Tạo và quản lý đề thi', 'Theo dõi bài nộp', 'Xem bảng điểm'],
  },
  {
    icon: GraduationCap,
    title: 'Dành cho sinh viên',
    description: 'Khám phá đề thi, luyện tập và theo dõi kết quả cá nhân.',
    benefits: ['Làm bài trực tuyến', 'Ôn nhanh 5 phút', 'Xem lại kết quả'],
  },
]

export default function Landing() {
  return (
    <main className="mx-auto max-w-[1160px] px-4 pb-16 sm:px-6">
      <section className="my-8 rounded-3xl bg-brand-50 px-5 py-12 text-center dark:bg-brand-500/10 sm:my-10 sm:px-10 sm:py-16">
        <Badge className="mb-5 bg-white text-brand-700 dark:bg-white/10 dark:text-brand-300">
          Nền tảng ôn thi và tạo đề trắc nghiệm bằng AI
        </Badge>
        <h1 className="mx-auto max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
          Ôn thi chủ động, tạo đề nhanh cùng DUTQuiz
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300">
          Công cụ dành cho sinh viên luyện tập và giảng viên xây dựng đề thi trắc nghiệm trong một nơi.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button as={Link} to="/register" className="inline-flex items-center justify-center gap-2">
            Tạo tài khoản <ArrowRight size={17} />
          </Button>
          <Button as={Link} to="/login" variant="secondary" className="inline-flex items-center justify-center">
            Đăng nhập
          </Button>
        </div>
      </section>

      <section id="features" className="py-8 sm:py-10">
        <div className="mb-6">
          <h2 className="text-2xl font-bold">Học và ra đề hiệu quả hơn</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Các công cụ cần thiết để chuẩn bị, thực hiện và xem lại bài thi.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <Card as="article" key={title} className="interactive-card">
              <span className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-300">
                <Icon size={22} />
              </span>
              <h3 className="text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="py-8 sm:py-10">
        <div className="mb-6">
          <h2 className="text-2xl font-bold">Bắt đầu theo cách của bạn</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Chọn vai trò phù hợp để tạo tài khoản.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {roles.map(({ icon: Icon, title, description, benefits }) => (
            <Card as="article" key={title} className="flex flex-col">
              <span className="mb-4 grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-300">
                <Icon size={20} />
              </span>
              <h3 className="text-xl font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>
              <ul className="mt-5 grid gap-3 text-sm text-slate-700 dark:text-slate-200 sm:grid-cols-3">
                {benefits.map(benefit => (
                  <li key={benefit} className="flex items-center gap-2">
                    <CheckCircle size={16} className="shrink-0 text-brand-600 dark:text-brand-300" />
                    {benefit}
                  </li>
                ))}
              </ul>
              <Button as={Link} to="/register" className="mt-6 inline-flex items-center justify-center gap-2">
                Đăng ký <ArrowRight size={16} />
              </Button>
            </Card>
          ))}
        </div>
      </section>
    </main>
  )
}
