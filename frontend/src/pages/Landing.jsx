import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Activity,
  ArrowRight,
  Check,
  GraduationCap,
  Brain,
  ShieldCheck,
  Sparkles,
  Trophy,
  UserRound
} from 'lucide-react'

const features = [
  {
    icon: Brain,
    title: 'Sinh câu hỏi bằng AI',
    description: 'Nhập chủ đề bất kỳ để tạo câu hỏi trắc nghiệm kèm phương án và giải thích đáp án.'
  },
  {
    icon: Activity,
    title: 'Trắc nghiệm thích ứng (CAT)',
    description: 'Tự động điều chỉnh độ khó theo câu trả lời, giúp đánh giá chính xác năng lực.'
  },
  {
    icon: Trophy,
    title: 'Chấm điểm và xếp hạng',
    description: 'Xem kết quả ngay sau khi nộp bài, phân tích điểm mạnh và theo dõi tiến trình.'
  }
]

const audiences = {
  teacher: {
    icon: UserRound,
    title: 'Giảng viên',
    description: 'Soạn đề nhanh, theo dõi lớp theo thời gian thực.',
    benefits: [
      'Tạo và quản lý ngân hàng đề thi trắc nghiệm',
      'AI sinh câu hỏi theo chủ đề và độ khó',
      'Theo dõi bài nộp và phổ điểm của lớp',
      'Cấu hình kỳ thi theo nhu cầu giảng dạy'
    ]
  },
  student: {
    icon: GraduationCap,
    title: 'Sinh viên',
    description: 'Ôn luyện đúng trọng tâm, biết ngay mình cần cải thiện ở đâu.',
    benefits: [
      'Khám phá đề thi và bài luyện tập',
      'Làm bài trực tuyến trong giao diện tập trung',
      'Xem lời giải sau khi hoàn thành bài thi',
      'Theo dõi kết quả và tiến trình cá nhân'
    ]
  }
}

function Logo() {
  return (
    <Link to="/" className="landing-logo" aria-label="DUTQuiz - Trang chủ">
      <img src="/images/dutquiz-logo.png" alt="" />
      <span>DUTQuiz</span>
    </Link>
  )
}

export default function Landing() {
  const [audience, setAudience] = useState('teacher')
  const activeAudience = audiences[audience]
  const AudienceIcon = activeAudience.icon

  return (
    <main className="landing-page">
      <header className="landing-header">
        <div className="landing-container landing-nav">
          <Logo />
          <nav aria-label="Điều hướng trang chủ">
            <a href="#features">Tính năng</a>
            <a href="#audiences">Giảng viên và sinh viên</a>
          </nav>
          <div className="landing-nav-actions">
            <Link to="/login" className="landing-button landing-button-outline">Đăng nhập</Link>
            <Link to="/register" className="landing-button landing-button-primary">Đăng ký ngay</Link>
          </div>
        </div>
      </header>

      <section className="landing-hero">
        <div className="landing-container landing-hero-grid">
          <div className="landing-hero-copy">
            <span className="landing-pill"><Sparkles size={16} /> Trắc nghiệm AI và khảo thí thích ứng CAT</span>
            <h1>Ra đề trong vài giây. <em>Đánh giá năng lực chuẩn xác.</em></h1>
            <p className="landing-lead">
              Nhập chủ đề, AI soạn sẵn câu hỏi và lời giải. Sinh viên làm bài trực tuyến,
              hệ thống tự điều chỉnh độ khó theo năng lực từng người.
            </p>
            <div className="landing-hero-actions">
              <Link to="/register" className="landing-button landing-button-primary landing-button-large">
                Bắt đầu miễn phí <ArrowRight size={19} />
              </Link>
              <a href="#features" className="landing-button landing-button-outline landing-button-large">Xem tính năng</a>
            </div>
            <div className="landing-trust">
              <div><strong>CAT, IRT</strong><span>Thích ứng theo năng lực</span></div>
              <div><strong>Gemini AI</strong><span>Sinh đề và đáp án</span></div>
              <div><strong>0,05 giây</strong><span>Chấm điểm tức thì</span></div>
            </div>
          </div>

          <div className="landing-preview" aria-label="Minh họa tạo đề bằng AI">
            <div className="landing-chip landing-chip-success"><Check size={17} /> Đã chấm xong</div>
            <div className="landing-preview-title"><Sparkles size={19} /> Tạo đề bằng AI</div>
            <div className="landing-prompt">3 câu về PERT và đường găng, mức vừa, có giải thích</div>
            <div className="landing-question">
              <strong>Câu 1. Thời gian kỳ vọng của PERT 3 điểm là gì?</strong>
              <div className="landing-answer landing-answer-correct"><span>A</span>(O + 4M + P) / 6</div>
              <div className="landing-answer"><span>B</span>(O + M + P) / 3</div>
              <div className="landing-answer"><span>C</span>(O + P) / 2</div>
            </div>
            <div className="landing-adaptive">
              <div className="landing-bars" aria-hidden="true">
                {[30, 45, 40, 65, 85].map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}
              </div>
              <small>Độ khó tăng dần theo câu trả lời của bạn</small>
            </div>
            <div className="landing-chip landing-chip-warning"><ShieldCheck size={17} /> Giám sát rời tab</div>
          </div>
        </div>
      </section>

      <section id="features" className="landing-section">
        <div className="landing-container">
          <div className="landing-section-heading">
            <h2>Mọi thứ cần cho một kỳ thi trực tuyến</h2>
            <p>Thiết kế cho cả giảng viên soạn đề và sinh viên ôn luyện.</p>
          </div>
          <div className="landing-feature-grid">
            {features.map(({ icon: Icon, title, description }) => (
              <article className="landing-feature-card" key={title}>
                <span className="landing-feature-icon"><Icon size={24} /></span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="audiences" className="landing-section landing-audiences">
        <div className="landing-container">
          <div className="landing-section-heading">
            <h2>Dành cho cả hai phía</h2>
            <p>Chọn vai trò để xem bạn sẽ làm được gì.</p>
          </div>
          <div className="landing-role-panel">
            <div className="landing-role-tabs" role="tablist" aria-label="Chọn vai trò">
              {Object.entries(audiences).map(([key, role]) => {
                const Icon = role.icon
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={audience === key}
                    onClick={() => setAudience(key)}
                  >
                    <Icon size={19} />{role.title}
                  </button>
                )
              })}
            </div>
            <div className="landing-role-content" role="tabpanel">
              <h3><AudienceIcon size={22} />{activeAudience.title}</h3>
              <p>{activeAudience.description}</p>
              <ul>
                {activeAudience.benefits.map(benefit => (
                  <li key={benefit}><Check size={19} /><span>{benefit}</span></li>
                ))}
              </ul>
            </div>
          </div>
          <div className="landing-cta">
            <div>
              <h2>Sẵn sàng ra đề đầu tiên?</h2>
              <p>Đăng nhập để bắt đầu ôn luyện hoặc xây dựng bài thi.</p>
            </div>
            <Link to="/register" className="landing-button landing-button-light landing-button-large">
              Bắt đầu miễn phí <ArrowRight size={19} />
            </Link>
          </div>
          <footer className="landing-footer">
            <span>DUTQuiz, nền tảng ôn thi và ra đề bằng AI</span>
            <span>Đồ án PBL3</span>
          </footer>
        </div>
      </section>
    </main>
  )
}
