# PBL---Du-an-CNPM

# 🧠 AI-Powered Quiz & Exam Platform (PBL3 - Công Nghệ Phần Mềm)

> **Hệ thống Quản lý Ngân hàng Câu hỏi và Tự động Sinh Đề thi Sử dụng Trí tuệ Nhân tạo (AI Exam / Quiz Platform)**  
> Đồ án PBL3 - Đại Học Bách Khoa, Đại Học Đà Nẵng  
> Kiến trúc: **Clean Architecture** (Uncle Bob) | Database: **PostgreSQL 16** | Frontend: **React + Vite + TailwindCSS**

---

## ⚡ 1. Khởi Động Nhanh (Quick Start)

### Yêu Cầu Cài Đặt
- **Node.js**: v18+ (khuyến nghị v20+)
- **pnpm**: v9+ (khuyên dùng, cài qua `npm install -g pnpm` hoặc `brew install pnpm`)
- **Docker & Docker Compose** (để chạy PostgreSQL 16 và Adminer UI)

### Bước 1: Khởi động Cơ sở dữ liệu PostgreSQL
Tại thư mục gốc dự án:
```bash
# Khởi động PostgreSQL 16 và Adminer web database manager
pnpm run db:up
# hoặc: docker compose up -d postgres adminer
```
*Cơ sở dữ liệu sẽ tự động nạp bảng (`database/init.sql`) và dữ liệu mẫu (`database/seed.sql`) ngay khi container khởi động!*
- **Database URL**: `postgresql://postgres:postgres_password@localhost:5432/pbl_quiz_db`
- **Web Quản lý CSDL (Adminer)**: Truy cập [http://localhost:8080](http://localhost:8080) (Hệ thống: `PostgreSQL`, Máy chủ: `postgres`, Người dùng: `postgres`, Mật khẩu: `postgres_password`, CSDL: `pbl_quiz_db`).

### Bước 2: Cài Đặt Dependencies
```bash
# Cài đặt đồng thời cho toàn bộ Workspace (Root, Backend và Frontend) qua pnpm siêu tốc
pnpm install
```

### Bước 3: Cấu Hình Biến Môi Trường (Optional)
File cấu hình mặc định đã được tạo sẵn tại `backend/.env`:
- Thêm `GEMINI_API_KEY` từ [Google AI Studio](https://aistudio.google.com/app/apikey) nếu muốn sử dụng tính năng sinh câu hỏi trực tiếp từ Gemini 1.5 Flash.
- *Lưu ý: Nếu không điền key, hệ thống tích hợp sẵn cơ chế Mock Generator thông minh để đảm bảo demo luôn hoạt động ổn định khi báo cáo.*

### Bước 4: Chạy Ứng Dụng
```bash
# Khởi động đồng thời cả Backend (port 5000) và Frontend (port 5173)
pnpm run dev
```

Mở trình duyệt và truy cập: **[http://localhost:5173](http://localhost:5173)** 🎉

---

## 👤 2. Tài Khoản Thử Nghiệm Có Sẵn (Demo Accounts)

Hệ thống đã nạp sẵn các tài khoản thử nghiệm theo phân quyền RBAC:

| Vai Trò | Email | Mật Khẩu | Quyền Hạn |
|---|---|---|---|
| **Giảng viên (Teacher)** | `teacher@pbl.edu.vn` | `123456` | Quản lý đề thi, tạo câu hỏi, gọi AI sinh câu hỏi, xem bảng xếp hạng và điểm của sinh viên |
| **Sinh viên (Student)** | `student@pbl.edu.vn` | `123456` | Xem danh sách đề thi đã phát hành, làm bài kiểm tra tính giờ, xem lời giải và lịch sử điểm số |
| **Quản trị viên (Admin)** | `admin@pbl.edu.vn` | `123456` | Quản trị môn học, phân quyền hệ thống |

---

## 🏗️ 3. Kiến Trúc Clean Architecture

Dự án tuân thủ nghiêm ngặt nguyên lý **Dependency Rule** của Uncle Bob: Tầng bên trong không phụ thuộc vào tầng bên ngoài.

```
PBL - Công nghệ phần mềm/
├── backend/                              # Backend Node.js / Express Clean Architecture
│   ├── src/
│   │   ├── domain/                       # [TẦNG 1: DOMAIN CORE] Nghiệp vụ bất biến
│   │   │   ├── entities/                 # User, Quiz, Question, QuestionOption, QuizResult, Subject, Topic
│   │   │   ├── errors/                   # DomainError, NotFoundError, ValidationError, UnauthorizedError...
│   │   │   ├── repositories/             # Interface Ports: IUserRepository, IQuizRepository, IResultRepository...
│   │   │   └── services/                 # Interface Ports: IPasswordHasher, ITokenService, IAIService
│   │   │
│   │   ├── application/                  # [TẦNG 2: USE CASES] Kịch bản ứng dụng
│   │   │   ├── use_cases/
│   │   │   │   ├── auth/                 # RegisterUserUseCase, LoginUserUseCase, GetCurrentUserUseCase
│   │   │   │   ├── quiz/                 # CreateQuizUseCase, GetQuizzesUseCase, GetQuizByIdUseCase...
│   │   │   │   ├── result/               # SubmitQuizUseCase, GetStudentResultsUseCase, GetQuizResultsUseCase
│   │   │   │   ├── ai/                   # GenerateQuestionsUseCase (Validate schema, gọi AI)
│   │   │   │   └── subject/              # GetSubjectsUseCase, CreateSubjectUseCase
│   │   │   └── dtos/                     # DTOs chuẩn hóa dữ liệu
│   │   │
│   │   ├── infrastructure/               # [TẦNG 3: ADAPTERS] Hiện thực hóa với công nghệ bên ngoài
│   │   │   ├── database/                 # PostgreSQL Pool (pg), migrate script, seed script
│   │   │   ├── repositories/             # PostgresUserRepository, PostgresQuizRepository, PostgresResultRepository...
│   │   │   ├── services/                 # GeminiAIService, BcryptPasswordHasher, JwtTokenService
│   │   │   └── config/                   # env.js quản lý biến môi trường
│   │   │
│   │   ├── presentation/                 # [TẦNG 4: DRIVERS] Web Framework & REST API
│   │   │   ├── controllers/              # AuthController, QuizController, ResultController, AIController...
│   │   │   ├── middlewares/              # authMiddleware (JWT & RBAC Guard), errorHandler
│   │   │   └── routes/                   # authRoutes, quizRoutes, resultRoutes, aiRoutes, subjectRoutes
│   │   │
│   │   ├── container.js                  # IoC Container (Dependency Injection & Factory Pattern)
│   │   ├── app.js                        # Cấu hình Express App
│   │   └── server.js                     # Điểm khởi động Server
│   │
│   └── package.json
│
├── frontend/                             # Frontend React 18 + Vite + TailwindCSS
│   ├── src/
│   │   ├── pages/                        # Landing, Login, Register, Dashboard, CreateQuiz, EditQuiz, PlayQuiz, Results...
│   │   ├── components/                   # Navbar, QuestionEditor...
│   │   ├── context/                      # AuthContext
│   │   └── api/                          # Axios API Client
│   └── package.json
│
├── database/                             # Cơ sở dữ liệu PostgreSQL
│   ├── init.sql                          # Toàn bộ mã nguồn tạo bảng 3NF, Trigger, Foreign Keys
│   └── seed.sql                          # Dữ liệu mẫu (môn học, câu hỏi, đề thi, điểm)
│
├── docs/                                 # Tài liệu kỹ thuật phục vụ báo cáo PBL
│   ├── CLEAN_ARCHITECTURE.md             # Phân tích chi tiết các tầng và luồng xử lý
│   ├── DESIGN_PATTERNS.md                # Các mẫu thiết kế (Repository, DI, Factory, Adapter...)
│   └── ERD_DATABASE.md                   # Sơ đồ quan hệ thực thể (ERD Mermaid) và Data Dictionary
│
├── docker-compose.yml                    # Thiết lập Docker PostgreSQL 16 & Adminer
├── package.json                          # Điều khiển chạy đồng thời (Root orchestration)
└── README.md
```

---

## 🧩 4. Các Design Patterns Nổi Bật Được Ứng Dụng

1. **Repository Pattern**: Tách biệt logic nghiệp vụ khỏi câu lệnh SQL PostgreSQL. Toàn bộ Use Case chỉ gọi qua interface `IQuizRepository`, `IUserRepository`...
2. **Dependency Injection & IoC Container** (`container.js`): Mọi phụ thuộc được tiêm qua constructor, tuân thủ nguyên lý Dependency Inversion Principle (DIP).
3. **Adapter Pattern**: `GeminiAIService` chuyển đổi API Google Generative AI thành `IAIService`; `BcryptPasswordHasher` bọc thư viện mã hóa; `JwtTokenService` bọc thư viện ký token.
4. **Factory Pattern**: Các hàm tạo module `createContainer()`, `createApp()`, `createAuthMiddleware()`.
5. **DTO Pattern**: Phân tách Domain Entity với đối tượng JSON phản hồi cho client, tự động ẩn trường mật khẩu và đáp án đúng tùy theo quyền hạn người dùng.
6. **Singleton Pattern**: Quản lý một thể hiện duy nhất của PostgreSQL Connection Pool.

---

## 🧪 5. Kiểm Thử Đơn Vị (Unit Testing)

Điểm mạnh vượt trội của Clean Architecture là khả năng kiểm thử toàn bộ nghiệp vụ mà không cần kết nối mạng hay cơ sở dữ liệu thật:
```bash
cd backend
pnpm test
```

---

## 📚 6. Tài Liệu Kỹ Thuật & Hướng Dẫn Phát Triển

- 📘 **[Cẩm Nang Kỹ Thuật & Hướng Dẫn Phát Triển Toàn Diện (Developer Guide)](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/docs/DEVELOPER_GUIDE.md)** *(Chi tiết kiến trúc, CSDL 3NF, REST API, luồng dữ liệu, quy trình code tính năng mới & cẩm nang sửa lỗi)*
- 🎓 **[Cẩm Nang Bảo Vệ Đồ Án (Defense Guide)](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/docs/DEFENSE_GUIDE.md)**
- 🏗️ **[Tài liệu Kiến trúc Clean Architecture](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/docs/CLEAN_ARCHITECTURE.md)**
- 🧩 **[Tài liệu Design Patterns](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/docs/DESIGN_PATTERNS.md)**
- 🗄️ **[Sơ đồ CSDL PostgreSQL & ERD](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/docs/ERD_DATABASE.md)**
