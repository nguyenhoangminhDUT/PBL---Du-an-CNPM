# 📘 CẨM NANG PHÁT TRIỂN & TÀI LIỆU KỸ THUẬT TOÀN DIỆN (DEVELOPER GUIDE)
# AI EXAM & QUIZ PLATFORM (PBL3 - CÔNG NGHỆ PHẦN MỀM)

> **Dành cho:** Các lập trình viên, thành viên nhóm phát triển và người bảo trì hệ thống.  
> **Mục tiêu:** Cung cấp tài liệu tra cứu kỹ thuật chi tiết nhất từ A-Z về kiến trúc, cơ sở dữ liệu, mã nguồn, API, logic nghiệp vụ, quy trình mở rộng tính năng và cẩm nang sửa lỗi.

---

## 📑 MỤC LỤC
1. [Tổng Quan Dự Án & Công Nghệ](#1-tổng-quan-dự-án--công-nghệ)
2. [Kiến Trúc Hệ Thống (Clean Architecture & Data Flow)](#2-kiến-trúc-hệ-thống-clean-architecture--data-flow)
3. [Cơ Sở Dữ Liệu & Từ Điển Dữ Liệu (PostgreSQL 3NF)](#3-cơ-sở-dữ-liệu--từ-điển-dữ-liệu-postgresql-3nf)
4. [Bản Đồ Thư Mục & Vai Trò Từng File](#4-bản-đồ-thư-mục--vai-trò-từng-file)
5. [Đặc Tả Chi Tiết Hệ Thống RESTful API](#5-đặc-tả-chi-tiết-hệ-thống-restful-api)
6. [Các Cơ Chế Nghiệp Vụ Cốt Lõi (Core Business Logic)](#6-các-cơ-chế-nghiệp-vụ-cốt-lõi-core-business-logic)
7. [Quy Trình Mở Rộng Tính Năng Mới (Feature Development Walkthrough)](#7-quy-trình-mở-rộng-tính-năng-mới-feature-development-walkthrough)
8. [Cẩm Nang Sửa Lỗi Thường Gặp (Troubleshooting & Debugging)](#8-cẩm-nang-sửa-lỗi-thường-gặp-troubleshooting--debugging)
9. [Bảng Tra Cứu Lệnh Nhanh (Cheat Sheet)](#9-bảng-tra-cứu-lệnh-nhanh-cheat-sheet)

---

## 1. TỔNG QUAN DỰ ÁN & CÔNG NGHỆ

### 1.1. Mục Tiêu Hệ Thống
Hệ thống **AI Exam / Quiz Platform** là ứng dụng web thi trắc nghiệm trực tuyến thế hệ mới, phục vụ nhu cầu kiểm tra đánh giá trong giáo dục đại học:
- **Tự động hóa biên soạn:** Giảng viên có thể ra đề thi thủ công hoặc yêu cầu trí tuệ nhân tạo (Google Gemini 1.5 Flash) tự động sinh đề theo chủ đề, số câu, độ khó.
- **Giám sát chống gian lận (Anti-Cheat Proctoring):** Phát hiện thí sinh chuyển đổi tab hoặc rời khỏi màn hình làm bài thi, đếm số lần vi phạm và hiển thị trên bảng điểm thời gian thực.
- **Kiến trúc bền vững:** Áp dụng **Clean Architecture (Uncle Bob)**, bảo đảm logic nghiệp vụ độc lập 100% với cơ sở dữ liệu và framework giao diện.

### 1.2. Tech Stack Chi Tiết

| **Thành phần** | Công nghệ | Phiên bản | Vai trò & Lý do lựa chọn |
|---|---|---|---|
| **Package Manager** | `pnpm` Workspace | v12+ | Quản lý monorepo, tối ưu lưu trữ (hardlink), cài đặt dependencies siêu tốc (vài ms). |
| **Backend Runtime** | Node.js | v18+ / v20+ | Xử lý bất đồng bộ I/O Non-blocking, chạy server Express. |
| **Backend Framework** | Express.js | v4.19+ | Xây dựng RESTful API và Routing. |
| **Database** | PostgreSQL | 16 | CSDL quan hệ chuẩn 3NF, toàn vẹn dữ liệu, ACID, hỗ trợ JSONB và UUID native. |
| **Database Driver** | `pg` (node-postgres) | v8.11+ | Thư viện kết nối Connection Pool hiệu năng cao, hỗ trợ SQL Transactions nghiêm ngặt. |
| **Real-time Engine** | Socket.io | v4.8+ | Giám sát thi thời gian thực hai chiều (Live Proctoring Dashboard). |
| **Trí Tuệ Nhân Tạo** | Google Gemini API | `@google/generative-ai` | Mô hình `gemini-1.5-flash` tạo câu hỏi trắc nghiệm tự động kèm giải thích. |
| **RAG Document Parser** | `pdf-parse` | v2.4+ | Trích xuất toàn văn bản từ file Slide/PDF bài giảng để nạp ngữ cảnh cho Gemini. |
| **Báo Cáo Bảng Điểm** | `exceljs` | v4.4+ | Xuất file Excel (.xlsx) chuẩn hóa định dạng cột, màu sắc vi phạm phòng thi. |
| **Bảo Mật & Xác Thực** | JWT & HttpOnly Cookie | `jsonwebtoken`, `cookie-parser` | Chống XSS qua HttpOnly Cookie, bảo vệ tính riêng tư của phiên đăng nhập. |
| **Phòng Thủ DoS/Brute**| `express-rate-limit` | v7.5+ | Giới hạn tần suất gọi API Đăng nhập và AI Generator để chống cạn kiệt tài nguyên. |
| **Mật Khẩu** | Bcryptjs | v2.4+ | Băm mật khẩu an toàn với muối 12 rounds. |
| **Kiểm Thử** | Jest | v29+ | Chạy Unit Test kiểm tra Use Cases và Access Policy độc lập với DB. |
| **Frontend Framework** | React | 18.3 | Thư viện giao diện người dùng Single Page Application (SPA). |
| **Frontend Tooling** | Vite | v5.4+ | Bundler thế hệ mới với Hot Module Replacement (HMR) cực nhanh. |
| **Styling** | TailwindCSS | v3.4+ | Thiết kế giao diện hiện đại, hỗ trợ chuẩn Dark / Light Mode. |
| **Icons** | Lucide React | v0.383+ | Bộ biểu tượng SVG phong phú, tải nhẹ. |
| **HTTP Client** | Axios | v1.7+ | Gọi API với `withCredentials: true`, tự động xử lý cookie và token. |
| **Containerization** | Docker & Compose | - | Đóng gói môi trường PostgreSQL và Adminer web database manager. |

---

## 2. KIẾN TRÚC HỆ THỐNG (CLEAN ARCHITECTURE & DATA FLOW)

### 2.1. Sơ Đồ Phân Tầng Clean Architecture
Dự án áp dụng chặt chẽ **Quy tắc phụ thuộc (The Dependency Rule)**: Các tầng bên ngoài phụ thuộc vào tầng bên trong, tầng bên trong **KHÔNG BAO GIỜ** phụ thuộc hay biết về tầng bên ngoài.

```
+-------------------------------------------------------------------+
|  PRESENTATION LAYER (Web Drivers, Express, Controllers, Routes)   |
|  +-------------------------------------------------------------+  |
|  |  INFRASTRUCTURE LAYER (Postgres, Gemini AI, Bcrypt, JWT)   |  |
|  |  +-------------------------------------------------------+  |  |
|  |  |  APPLICATION LAYER (Use Cases: SubmitQuiz, Auth...)   |  |  |
|  |  |  +-------------------------------------------------+  |  |  |
|  |  |  |  DOMAIN LAYER (Entities, Ports/Interfaces)      |  |  |  |
|  |  |  +-------------------------------------------------+  |  |  |
|  |  +-------------------------------------------------------+  |  |
|  +-------------------------------------------------------------+  |
+-------------------------------------------------------------------+
```

#### Chi tiết 4 tầng:
1. **Tầng 1 - Domain Layer (`backend/src/domain/`)**:
   - Chứa các **Thực thể (Entities)**: `User`, `Quiz`, `Question`, `QuestionOption`, `QuizResult`, `Subject`, `Topic`.
   - Chứa các **Interface Hợp đồng (Ports)**: `IUserRepository`, `IQuizRepository`, `IResultRepository`, `ISubjectRepository`, `IAIService`, `IPasswordHasher`, `ITokenService`.
   - Chứa quy tắc phân quyền cốt lõi: `AccessPolicy.js` (RBAC + ABAC).
   - Chứa các lớp lỗi tên miền: `DomainError`, `NotFoundError`, `ValidationError`, `ForbiddenError`, `ConflictError`, `UnauthorizedError`.
   - *Không import bất kỳ thư viện ngoài nào (kể cả Express hay PG).*
2. **Tầng 2 - Application Layer (`backend/src/application/`)**:
   - Chứa các **Use Cases**: Mỗi hành động của người dùng là một Use Case riêng biệt (ví dụ: `RegisterUserUseCase`, `CreateQuizUseCase`, `SubmitQuizUseCase`, `GenerateQuestionsUseCase`).
   - Điều phối luồng dữ liệu, kiểm tra quyền hạn (`AccessPolicy.authorize`), gọi các Repository Interface mà không quan tâm bên dưới dùng PostgreSQL hay MongoDB.
3. **Tầng 3 - Infrastructure Layer (`backend/src/infrastructure/`)**:
   - Cung cấp hiện thực hóa (Adapters) cho các Port ở Domain:
     - `PostgresUserRepository`, `PostgresQuizRepository`, `PostgresResultRepository` (chạy SQL thuần trên PostgreSQL).
     - `GeminiAIService` (kết nối API Gemini của Google).
     - `BcryptPasswordHasher`, `JwtTokenService`.
4. **Tầng 4 - Presentation Layer (`backend/src/presentation/`)**:
   - Nhận HTTP Request từ Client, validate cơ bản, gọi Use Case và trả về HTTP Response.
   - Chứa Controllers (`AuthController`, `QuizController`, `ResultController`...), Routes và Middleware (`authMiddleware`, `errorHandler`).

### 2.2. Sơ Đồ Luồng Hoạt Động (Data Flow Sequence)
Dưới đây là luồng xử lý chuẩn khi một Thí sinh nộp bài thi (`POST /api/results/submit`):

```mermaid
sequenceDiagram
    autonumber
    actor Student as Thí Sinh (Frontend)
    participant Route as resultRoutes
    participant AuthGuard as authMiddleware
    participant Controller as ResultController
    participant UseCase as SubmitQuizUseCase
    participant Policy as AccessPolicy
    participant QuizRepo as PostgresQuizRepository
    participant ResultRepo as PostgresResultRepository
    participant DB as PostgreSQL 16

    Student->>Route: POST /api/results/submit (Token + Answers + TabSwitches)
    Route->>AuthGuard: Kiểm tra JWT Token
    AuthGuard-->>Route: req.user (Student UUID)
    Route->>Controller: submit(req, res, next)
    Controller->>UseCase: execute({ quizId, currentUser, answers, tabSwitchCount })
    UseCase->>Policy: authorize(currentUser, QUIZ_SUBMIT)
    Policy-->>UseCase: Cho phép (Pass)
    UseCase->>QuizRepo: findById(quizId)
    QuizRepo->>DB: SELECT * FROM quizzes JOIN questions...
    DB-->>QuizRepo: Chi tiết đề thi & đáp án gốc
    QuizRepo-->>UseCase: quizEntity
    Note over UseCase: Tự động so khớp từng câu hỏi,<br/>tính điểm số, % đúng & vi phạm
    UseCase->>ResultRepo: save(quizResultEntity)
    ResultRepo->>DB: INSERT INTO quiz_results & student_answers
    DB-->>ResultRepo: ID kết quả vừa lưu
    UseCase->>QuizRepo: updateStats(quizId, { totalAttempts, averageScore })
    QuizRepo->>DB: UPDATE quizzes SET total_attempts++, average_score...
    UseCase-->>Controller: DTO kết quả bài thi
    Controller-->>Student: 201 Created (Score, %, TabSwitchCount, Review)
```

---

## 3. CƠ SỞ DỮ LIỆU & TỪ ĐIỂN DỮ LIỆU (POSTGRESQL 3NF)

Cơ sở dữ liệu được khởi tạo qua file [`database/init.sql`](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/database/init.sql) bao gồm **10 bảng** chuẩn hóa 3NF:

```mermaid
erDiagram
    roles ||--o{ users : "assigns"
    users ||--o{ quizzes : "creates"
    users ||--o{ quiz_results : "takes"
    users ||--o{ ai_generation_logs : "requests"
    subjects ||--o{ topics : "contains"
    subjects ||--o{ quizzes : "categorizes"
    topics ||--o{ quizzes : "classifies"
    topics ||--o{ questions : "associates"
    quizzes ||--o{ questions : "consists of"
    quizzes ||--o{ quiz_results : "evaluates"
    questions ||--o{ question_options : "has choices"
    questions ||--o{ student_answers : "recorded in"
    quiz_results ||--o{ student_answers : "details"

    users {
        uuid id PK
        string email UK
        string name
        string password_hash
        string role FK
        string status
    }
    quizzes {
        uuid id PK
        string title
        string difficulty
        uuid created_by FK
        int total_attempts
        numeric average_score
        int time_limit_minutes
    }
    questions {
        uuid id PK
        uuid quiz_id FK
        text question_text
        int correct_answer_index
        text explanation
    }
    question_options {
        uuid id PK
        uuid question_id FK
        int option_index
        text option_text
        boolean is_correct
    }
    quiz_results {
        uuid id PK
        uuid quiz_id FK
        uuid student_id FK
        int score
        int total_questions
        int percentage
        int tab_switch_count
    }
```

### Chi Tiết Từng Bảng

#### 1. `roles` (Bảng vai trò)
- `id` (VARCHAR(20) PK): Khóa chính (`admin`, `teacher`, `student`).
- `name` (VARCHAR(50)): Tên hiển thị.
- `description` (TEXT): Mô tả quyền hạn.

#### 2. `users` (Tài khoản người dùng)
- `id` (UUID PK): Mã định danh duy nhất (sinh bằng `gen_random_uuid()`).
- `name` (VARCHAR(100)): Họ và tên.
- `email` (VARCHAR(150) UNIQUE): Địa chỉ email dùng để đăng nhập.
- `password_hash` (VARCHAR(255)): Mật khẩu đã băm bằng Bcrypt (12 rounds).
- `role` (VARCHAR(20) FK -> `roles.id`): Vai trò người dùng.
- `status` (VARCHAR(20)): Trạng thái tài khoản (`active`, `suspended`).
- `created_at`, `updated_at` (TIMESTAMP WITH TIME ZONE).

#### 3. `subjects` (Môn học)
- `id` (UUID PK).
- `code` (VARCHAR(50) UNIQUE): Mã môn học (vd: `PBL3`, `CNPM`, `CSDL`).
- `name` (VARCHAR(150)): Tên đầy đủ của môn học.
- `description` (TEXT): Mô tả môn học.

#### 4. `topics` (Chủ đề / Chương bài học)
- `id` (UUID PK).
- `subject_id` (UUID FK -> `subjects.id` ON DELETE CASCADE).
- `name` (VARCHAR(150)): Tên chủ đề (vd: "Clean Architecture", "RESTful API").

#### 5. `quizzes` (Đề thi / Bài trắc nghiệm)
- `id` (UUID PK).
- `title` (VARCHAR(200)): Tiêu đề bài thi.
- `description` (TEXT): Mô tả mục tiêu bài thi.
- `category` (VARCHAR(100)): Nhóm danh mục (Web Dev, Software Eng...).
- `difficulty` (VARCHAR(20)): Độ khó (`easy`, `medium`, `hard`).
- `created_by` (UUID FK -> `users.id` ON DELETE CASCADE): Giảng viên tạo đề.
- `is_published` (BOOLEAN): Trạng thái mở đề cho sinh viên làm.
- `total_attempts` (INT): Tổng số lượt sinh viên đã nộp bài (tự động cập nhật).
- `average_score` (NUMERIC(5,2)): Điểm số trung bình toàn hệ thống (%).
- `time_limit_minutes` (INT): Thời gian làm bài tính bằng phút (0 = không giới hạn).

#### 6. `questions` (Ngân hàng câu hỏi)
- `id` (UUID PK).
- `quiz_id` (UUID FK -> `quizzes.id` ON DELETE CASCADE).
- `question_text` (TEXT): Nội dung câu hỏi.
- `correct_answer_index` (INT): Chỉ số phương án đúng (0, 1, 2, 3).
- `explanation` (TEXT): Lời giải chi tiết sau khi nộp bài.
- `question_order` (INT): Thứ tự câu hỏi trong đề.

#### 7. `question_options` (Phương án lựa chọn A, B, C, D)
- `id` (UUID PK).
- `question_id` (UUID FK -> `questions.id` ON DELETE CASCADE).
- `option_index` (INT): Vị trí lựa chọn (0 = A, 1 = B, 2 = C, 3 = D).
- `option_text` (TEXT): Nội dung văn bản phương án.
- `is_correct` (BOOLEAN): Đánh dấu đáp án đúng.
- *Ràng buộc UNIQUE (`question_id`, `option_index`)*.

#### 8. `quiz_results` (Kết quả làm bài thi)
- `id` (UUID PK).
- `quiz_id` (UUID FK -> `quizzes.id` ON DELETE CASCADE).
- `student_id` (UUID FK -> `users.id` ON DELETE CASCADE).
- `score` (INT): Số câu trả lời đúng.
- `total_questions` (INT): Tổng số câu hỏi của bài thi.
- `percentage` (INT): Tỷ lệ phần trăm điểm (0 - 100%).
- `time_taken_seconds` (INT): Thời gian hoàn thành tính theo giây.
- `tab_switch_count` (INT): **Số lần phát hiện thí sinh rời khỏi màn hình/tab thi**.
- `completed_at` (TIMESTAMP WITH TIME ZONE): Thời điểm nộp bài.

#### 9. `student_answers` (Chi tiết bài làm từng câu)
- `id` (UUID PK).
- `result_id` (UUID FK -> `quiz_results.id` ON DELETE CASCADE).
- `question_id` (UUID FK -> `questions.id` ON DELETE SET NULL).
- `question_index` (INT): Vị trí câu hỏi.
- `selected_answer_index` (INT): Đáp án thí sinh đã chọn (-1 nếu bỏ trống).
- `is_correct` (BOOLEAN): Trả lời đúng hay sai.

#### 10. `ai_generation_logs` (Nhật ký sinh đề AI)
- `id` (UUID PK).
- `teacher_id` (UUID FK -> `users.id`).
- `topic`, `count`, `difficulty`, `prompt`, `response_json` (JSONB).

---

## 4. BẢN ĐỒ THƯ MỤC & VAI TRÒ TỪNG FILE

```
PBL - Công nghệ phần mềm/
├── pnpm-workspace.yaml            # Định nghĩa workspace monorepo cho backend và frontend
├── pnpm-lock.yaml                 # File khóa phiên bản dependencies toàn dự án
├── package.json                   # Script tổng hợp: dev, db:up, db:migrate, db:seed
├── docker-compose.yml             # Cấu hình container PostgreSQL 16 & Adminer
├── database/
│   ├── init.sql                   # DDL: Tạo toàn bộ bảng, khóa ngoại, chỉ mục và Trigger
│   └── seed.sql                   # DML: Dữ liệu mẫu (môn học, đề thi mẫu, câu hỏi trắc nghiệm)
│
├── backend/
│   ├── package.json               # Dependencies backend
│   ├── .env                       # Biến môi trường: PORT, DB_*, JWT_SECRET, GEMINI_API_KEY
│   └── src/
│       ├── server.js              # Entrypoint khởi động HTTP Server trên cổng 5000
│       ├── app.js                 # Cấu hình Express, CORS, JSON Parser, gắn router
│       ├── container.js           # IoC Container: Khởi tạo & Tiêm phụ thuộc (Dependency Injection)
│       │
│       ├── domain/                # [TẦNG 1: DOMAIN]
│       │   ├── entities/          # Thực thể: User.js, Quiz.js, Question.js, QuizResult.js...
│       │   ├── repositories/      # Interface Ports: IUserRepository.js, IQuizRepository.js...
│       │   ├── services/          # Interface Ports: IAIService.js, IPasswordHasher.js...
│       │   ├── services/AccessPolicy.js # Ma trận phân quyền RBAC & ABAC
│       │   └── errors/DomainError.js    # Định nghĩa các mã lỗi nghiệp vụ
│       │
│       ├── application/           # [TẦNG 2: USE CASES]
│       │   ├── use_cases/auth/    # RegisterUser, LoginUser, GetCurrentUser, ChangePassword
│       │   ├── use_cases/user/    # GetUsers, UpdateUserStatus, UpdateUserRole (Admin)
│       │   ├── use_cases/quiz/    # CreateQuiz, GetQuizzes, GetQuizById, UpdateQuiz, DeleteQuiz
│       │   ├── use_cases/result/  # SubmitQuiz, GetStudentResults, GetTeacherSubmissions...
│       │   ├── use_cases/ai/      # GenerateQuestionsUseCase (Giao tiếp với AI)
│       │   └── use_cases/subject/ # GetSubjects, CreateSubject
│       │
│       ├── infrastructure/        # [TẦNG 3: ADAPTERS]
│       │   ├── database/postgres.js     # PostgreSQL Pool kết nối trực tiếp
│       │   ├── database/migrate.js      # Script chạy init.sql tự động
│       │   ├── database/seed.js         # Script nạp dữ liệu mẫu seed.sql
│       │   ├── repositories/            # PostgresUserRepository, PostgresQuizRepository...
│       │   ├── services/                # GeminiAIService, BcryptPasswordHasher, JwtTokenService
│       │   └── config/env.js            # Validate và cung cấp biến môi trường
│       │
│       ├── presentation/          # [TẦNG 4: DRIVERS]
│       │   ├── controllers/       # AuthController, QuizController, ResultController, AIController...
│       │   ├── middlewares/       # authMiddleware.js (JWT Guard), errorHandler.js
│       │   └── routes/            # authRoutes, quizRoutes, resultRoutes, aiRoutes, userRoutes...
│       │
│       └── __tests__/unit/        # Unit Tests độc lập với DB: use_cases.test.js, access_policy.test.js
│
└── frontend/
    ├── package.json               # Dependencies frontend
    ├── vite.config.js             # Cấu hình Vite & Proxy API
    ├── tailwind.config.js         # Cấu hình màu sắc, theme Dark/Light
    └── src/
        ├── main.jsx               # Entrypoint React
        ├── App.jsx                # Router: PrivateRoute, định tuyến tất cả trang
        ├── index.css              # CSS nền tảng, Tokens, Scrollbar, Badges
        ├── api/index.js           # Axios Client tự động gắn Bearer Token và Interceptor
        │
        ├── context/
        │   ├── AuthContext.jsx    # Lưu trữ thông tin đăng nhập, vai trò người dùng (user)
        │   └── ThemeContext.jsx   # Quản lý giao diện Sáng / Tối (Dark / Light Mode)
        │
        ├── components/
        │   ├── Navbar.jsx               # Thanh điều hướng trên cùng, đổi theme, profile
        │   ├── QuizSubmissionsModal.jsx # Modal xem bảng điểm của 1 đề thi cụ thể
        │   ├── ChangePasswordModal.jsx  # Modal đổi mật khẩu an toàn
        │   ├── KeyboardHelpModal.jsx    # Phím tắt thao tác nhanh
        │   └── ThemeToggle.jsx          # Nút chuyển giao diện Sáng / Tối
        │
        └── pages/
            ├── Landing.jsx        # Trang giới thiệu ứng dụng
            ├── Login.jsx          # Trang đăng nhập
            ├── Register.jsx       # Trang đăng ký tài khoản
            ├── Dashboard.jsx      # TRANG CHỦ: Bảng điểm Live, Giám sát rời tab, Quản lý đề
            ├── CreateQuiz.jsx     # Trang tạo đề thi thủ công + Tích hợp AI Gemini sinh đề
            ├── EditQuiz.jsx       # Trang chỉnh sửa câu hỏi & thông số đề thi
            ├── PlayQuiz.jsx       # MÀN HÌNH THI: Đếm giờ, Chống gian lận rời tab, Autosave
            ├── Results.jsx        # Xem lại bài thi chi tiết (Review từng câu đúng/sai/lời giải)
            ├── MyResults.jsx      # Lịch sử các bài thi của sinh viên
            └── AdminUsers.jsx     # Bảng quản trị người dùng (Khóa/mở tài khoản, cấp quyền)
```

---

## 5. ĐẶC TẢ CHI TIẾT HỆ THỐNG RESTFUL API

Tất cả các route ngoại trừ Public đều yêu cầu Header:  
`Authorization: Bearer <JWT_TOKEN>`

### 5.1. Authentication Routes (`/api/auth`)
| Phương thức | Đường dẫn | Quyền hạn | Mô tả | Request Body mẫu |
|---|---|---|---|---|
| `POST` | `/api/auth/register` | Public | Đăng ký tài khoản | `{"name": "...", "email": "...", "password": "...", "role": "student"}` |
| `POST` | `/api/auth/login` | Public | Đăng nhập lấy Token | `{"email": "...", "password": "..."}` |
| `GET` | `/api/auth/me` | Authenticated | Lấy thông tin tài khoản hiện tại | None |
| `PUT` | `/api/auth/change-password` | Authenticated | Đổi mật khẩu | `{"currentPassword": "...", "newPassword": "..."}` |

### 5.2. Admin User Management (`/api/users`)
| Phương thức | Đường dẫn | Quyền hạn | Mô tả | Request Body mẫu |
|---|---|---|---|---|
| `GET` | `/api/users` | Admin | Lấy danh sách toàn bộ người dùng | Query: `?page=1&limit=20` |
| `PUT` | `/api/users/:id/status` | Admin | Khóa / Kích hoạt tài khoản | `{"status": "suspended"}` hoặc `"active"` |
| `PUT` | `/api/users/:id/role` | Admin | Thay đổi quyền người dùng | `{"role": "teacher"}` hoặc `"admin"` |

### 5.3. Quiz Management (`/api/quizzes`)
| Phương thức | Đường dẫn | Quyền hạn | Mô tả | Request Body mẫu |
|---|---|---|---|---|
| `GET` | `/api/quizzes` | Authenticated | Lấy danh sách đề thi đã công bố (Catalog) | Query: `?category=...&difficulty=...` |
| `GET` | `/api/quizzes/my` | Teacher, Admin | Lấy danh sách đề thi do mình tạo | None |
| `GET` | `/api/quizzes/:id` | Authenticated | Chi tiết đề thi (kèm câu hỏi) | Sinh viên thi: Ẩn đáp án đúng |
| `POST` | `/api/quizzes` | Teacher, Admin | Tạo đề thi mới kèm ngân hàng câu hỏi | `{"title": "...", "questions": [...]}` |
| `PUT` | `/api/quizzes/:id` | Teacher (Owner), Admin | Chỉnh sửa đề thi và câu hỏi | `{"title": "...", "questions": [...]}` |
| `DELETE` | `/api/quizzes/:id` | Teacher (Owner), Admin | Xóa đề thi khỏi hệ thống | None |

### 5.4. Exam Submissions & Proctoring (`/api/results`)
| Phương thức | Đường dẫn | Quyền hạn | Mô tả | Request Body mẫu |
|---|---|---|---|---|
| `POST` | `/api/results/submit` | Student, Admin | Nộp bài thi trong **SQL Transaction**, ghi nhận số lần rời tab | `{"quizId": "...", "answers": [...], "timeTaken": 120, "tabSwitchCount": 2}` |
| `GET` | `/api/results/my` | Student, Admin | Xem lịch sử kết quả thi của chính mình | None |
| `GET` | `/api/results/quiz/:quizId` | Teacher (Owner), Admin | Bảng điểm của 1 đề thi cụ thể | None |
| `GET` | `/api/results/teacher/submissions` | Teacher, Admin | **Bảng điểm trực tiếp & Nhật ký vi phạm của toàn bộ sinh viên** | Query: `?limit=100` |
| `GET` | `/api/results/teacher/export-excel` | Teacher, Admin | **Xuất file Excel (.xlsx) chuẩn format và màu sắc cột điểm** | Stream binary file `.xlsx` |
| `GET` | `/api/results/:id` | Thí sinh sở hữu, Giảng viên tạo đề, Admin | Xem chi tiết bài làm từng câu (Review) | None |

### 5.5. AI Question Generator (`/api/ai`)
| Phương thức | Đường dẫn | Quyền hạn | Mô tả | Request Body mẫu |
|---|---|---|---|---|
| `POST` | `/api/ai/generate` | Teacher, Admin | Gọi Gemini AI sinh câu hỏi từ chủ đề (Rate limit 10/min) | `{"topic": "Clean Architecture", "count": 5, "difficulty": "medium"}` |
| `POST` | `/api/ai/generate-from-document` | Teacher, Admin | **AI RAG: Tải file PDF bài giảng/slide sinh đề thi bám sát tài liệu** | `multipart/form-data`: `file`, `topic`, `count`, `difficulty` |

---

## 6. CÁC CƠ CHẾ NGHIỆP VỤ CỐT LÕI (CORE BUSINESS LOGIC)

### 6.1. Giám Sát Chống Gian Lận Thời Gian Thực (Real-Time Proctoring với Socket.io)
1. **Lắng nghe sự kiện tức thì:**
   - Khi thí sinh chuyển tab hoặc mất tiêu điểm, Frontend phát sự kiện WebSocket `student_tab_switch` tới Server.
   - Server phân phối sự kiện ngay tới room `proctoring_dashboard` của Giảng viên.
2. **Cảnh báo tức thời trên Dashboard Giảng viên:**
   - Banner cảnh báo màu đỏ xuất hiện kèm hiệu ứng xung nhịp âm thanh tự động (Web Audio API Synthesizer).
   - Danh sách vi phạm thời gian thực được hiển thị sống động giúp Giảng viên nắm bắt thí sinh gian lận theo từng giây.

### 6.2. Chống Gian Lận Nâng Cao (Advanced Client Anti-Cheat)
Tại [`frontend/src/pages/PlayQuiz.jsx`](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/PlayQuiz.jsx):
- **Chặn chuột phải:** Vô hiệu hóa `contextmenu`, ngăn mở menu ngữ cảnh sao chép.
- **Chặn bôi đen & Copy/Paste:** Vô hiệu hóa thao tác `copy`, `paste`, `cut` và đặt lớp `select-none`.
- **Chặn Developer Tools:** Vô hiệu hóa phím `F12`, `Ctrl+Shift+I/J/C`, `Ctrl+U`, `Ctrl+P`, `Ctrl+S`.
- **Toàn Màn Hình Khóa (Secure Fullscreen):** Hỗ trợ chuyển sang chế độ toàn màn hình và phát hiện vi phạm nếu thí sinh thoát toàn màn hình trước khi nộp bài.

### 6.3. AI Sinh Đề Từ Tài Liệu Bài Giảng (RAG với `pdf-parse` & Gemini)
Tại [`backend/src/infrastructure/services/GeminiAIService.js`](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/backend/src/infrastructure/services/GeminiAIService.js):
- Giảng viên tải lên file PDF bài giảng hoặc slide môn học.
- Backend dùng `pdf-parse` bóc tách văn bản, trích xuất nội dung cốt lõi và nhúng vào prompt của Google Gemini Flash.
- Bộ câu hỏi sinh ra bám sát 100% nội dung tài liệu học tập của trường.

### 6.4. Toàn Vẹn Dữ Liệu Bằng SQL Transactions (`BEGIN`, `COMMIT`, `ROLLBACK`)
Tại [`backend/src/infrastructure/repositories/PostgresResultRepository.js`](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/backend/src/infrastructure/repositories/PostgresResultRepository.js):
- Khi nộp bài thi, 3 thao tác ghi CSDL (`quiz_results`, `student_answers`, `quizzes`) được bọc trong một Transaction duy nhất.
- Nếu có bất kỳ sự cố nào xảy ra, lệnh `ROLLBACK` sẽ được thực thi ngay lập tức, ngăn ngừa hoàn toàn dữ liệu mồ côi hoặc không nhất quán.

### 6.5. Bảo Mật JWT Với HttpOnly Cookie & Rate Limiting
- **Chống XSS:** JWT token được thiết lập vào `HttpOnly Cookie` với cờ `SameSite=lax`. Mã JavaScript độc hại trên trình duyệt không thể truy cập hoặc đánh cắp token.
- **Chống Brute-force & DoS:** Tích hợp `express-rate-limit` giới hạn 15 lượt đăng nhập/15 phút và 10 lượt gọi AI/phút.

---

## 7. QUY TRÌNH MỞ RỘNG TÍNH NĂNG MỚI (FEATURE DEVELOPMENT WALKTHROUGH)

Khi bạn muốn thêm một tính năng mới (Ví dụ: **Tính năng "Gắn nhãn môn học"** hoặc **"Đánh giá sao đề thi - Rating"**), hãy làm theo **quy trình 7 bước chuẩn Clean Architecture** sau:

### Bước 1: Cập Nhật Database Schema
- Mở file [`database/init.sql`](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/database/init.sql) thêm cột hoặc bảng mới.
- Chạy cập nhật database:
  ```bash
  pnpm run db:migrate
  ```

### Bước 2: Khai Báo Domain Entity & Repository Interface
- Vào `backend/src/domain/entities/`: Thêm thuộc tính mới vào Entity tương ứng.
- Vào `backend/src/domain/repositories/`: Thêm chữ ký hàm mới vào Interface (ví dụ: `async rateQuiz(quizId, rating)`).

### Bước 3: Tạo Use Case Tại Application Layer
- Tạo file mới tại `backend/src/application/use_cases/quiz/RateQuizUseCase.js`:
  ```javascript
  class RateQuizUseCase {
    constructor({ quizRepository }) {
      this.quizRepository = quizRepository;
    }
    async execute({ quizId, rating, currentUser }) {
      // 1. Kiểm tra quyền qua AccessPolicy
      // 2. Validate dữ liệu đầu vào (rating từ 1 đến 5)
      // 3. Gọi repository thực thi
      return await this.quizRepository.rateQuiz(quizId, rating);
    }
  }
  module.exports = RateQuizUseCase;
  ```

### Bước 4: Triển Khai Logic SQL Trong Infrastructure Repository
- Mở `backend/src/infrastructure/repositories/PostgresQuizRepository.js`.
- Viết câu lệnh SQL truy vấn thực thi phương thức vừa khai báo trong Interface.

### Bước 5: Tạo Controller & Route Trong Presentation Layer
- Thêm method xử lý trong `backend/src/presentation/controllers/QuizController.js`.
- Đăng ký URL Endpoint trong `backend/src/presentation/routes/quizRoutes.js`.

### Bước 6: Khai Báo Trong IoC Container
- Mở [`backend/src/container.js`](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/backend/src/container.js):
  - Import Use Case mới.
  - Khởi tạo instance và tiêm Repository vào Use Case.
  - Tiêm Use Case vào Controller.

### Bước 7: Viết Unit Test & Xây Dựng Giao Diện Frontend
- Viết Unit Test kiểm tra Use Case trong `backend/src/__tests__/unit/use_cases.test.js`:
  ```bash
  pnpm test
  ```
- Mở Frontend gọi API thông qua `api.post(...)` và vẽ UI Component với TailwindCSS.

---

## 8. CẨM NANG SỬA LỖI THƯỜNG GẶP (TROUBLESHOOTING & DEBUGGING)

### 🔴 Lỗi 1: `ECONNREFUSED 127.0.0.1:5432` (Không kết nối được Database)
- **Nguyên nhân:** Container Docker chứa PostgreSQL chưa được bật.
- **Cách khắc phục:**
  ```bash
  pnpm run db:up
  # Kiểm tra trạng thái container:
  docker ps
  ```
  Nếu container bị lỗi exited, xem log:
  ```bash
  docker compose logs postgres
  ```

### 🔴 Lỗi 2: `ERR_PNPM_IGNORED_BUILDS` hoặc `esbuild postinstall ignored`
- **Nguyên nhân:** Tính năng bảo mật của pnpm chặn script postinstall tự động của `esbuild`.
- **Cách khắc phục:** Chạy lệnh cấp phép build script:
  ```bash
  pnpm approve-builds --all
  pnpm install
  ```

### 🔴 Lỗi 3: `401 Unauthorized` hoặc `Token expired`
- **Nguyên nhân:** JWT Token lưu trong `localStorage` đã hết hạn (thời hạn 7 ngày).
- **Cách khắc phục:** Bấm Đăng xuất trên giao diện hoặc mở Console trình duyệt gõ:
  ```javascript
  localStorage.removeItem('token');
  location.href = '/login';
  ```

### 🔴 Lỗi 4: AI Gemini không sinh được câu hỏi
- **Nguyên nhân:** Chưa cấu hình `GEMINI_API_KEY` trong file `backend/.env` hoặc API key bị hết hạn ngạch (Quota 429).
- **Cách khắc phục:**
  1. Lấy API key miễn phí tại [Google AI Studio](https://aistudio.google.com/app/apikey).
  2. Dán vào file `backend/.env`: `GEMINI_API_KEY=AIzaSy...`
  3. Khởi động lại server backend. *(Nếu không có key, hệ thống tự động chạy Mock Generator để demo an toàn).*

### 🔴 Lỗi 5: Lỗi font tiếng Việt khi mở file CSV Bảng điểm bằng Excel
- **Nguyên nhân:** File CSV xuất ra thiếu mã UTF-8 Byte Order Mark (BOM).
- **Cách khắc phục:** Đã được xử lý triệt để trong code bằng tiền tố `\uFEFF`. Khi viết hàm xuất CSV mới, luôn nhớ thêm `\uFEFF` vào đầu chuỗi:
  ```javascript
  const csvContent = '\uFEFF' + headers.join(',') + '\n' + rows.join('\n');
  ```

### 🔴 Lỗi 6: Frontend hiển thị màn hình trắng / Lỗi Import
- **Nguyên nhân:** Cache Vite cũ chưa được làm mới hoặc lỗi syntax trong JSX.
- **Cách khắc phục:**
  ```bash
  cd frontend
  pnpm build # Kiểm tra xem có lỗi cú pháp không
  # Xóa cache vite:
  rm -rf node_modules/.vite
  pnpm dev
  ```

---

## 9. BẢNG TRA CỨU LỆNH NHANH (CHEAT SHEET)

```bash
# -------------------------------------------------------------
# 1. CÀI ĐẶT & KHỞI ĐỘNG HỆ THỐNG
# -------------------------------------------------------------
# Cài đặt tất cả thư viện (Root, Backend, Frontend)
pnpm install

# Khởi động CSDL PostgreSQL 16 & Adminer UI
pnpm run db:up

# Chạy đồng thời cả Backend (5000) & Frontend (5173)
pnpm run dev

# -------------------------------------------------------------
# 2. THAO TÁC CƠ SỞ DỮ LIỆU
# -------------------------------------------------------------
# Chạy lại cấu trúc bảng (init.sql)
pnpm run db:migrate

# Nạp lại dữ liệu mẫu (seed.sql)
pnpm run db:seed

# Xóa trắng CSDL và tạo lại từ đầu (Reset toàn bộ)
pnpm run db:reset

# Dừng container CSDL
pnpm run db:down

# -------------------------------------------------------------
# 3. KIỂM THỬ & ĐÓNG GÓI
# -------------------------------------------------------------
# Chạy toàn bộ 50 Unit Tests của Clean Architecture
cd backend && pnpm test

# Kiểm tra đóng gói Frontend (Production Build)
cd frontend && pnpm build

# Kiểm tra format & cú pháp toàn dự án
cd frontend && pnpm lint
```

---

## 10. KIẾN TRÚC NÂNG CẤP THẾ HỆ MỚI (PHASE 2 ARCHITECTURAL UPGRADES)

Nhằm giải quyết triệt để các hạn chế khi đưa hệ thống vào các kỳ thi thực tế quy mô lớn, hệ thống đã được nâng cấp toàn diện các trụ cột kỹ thuật sau:

### 10.1. Polymorphic Question Engine (Đa Dạng Hóa Cấu Trúc Câu Hỏi)
- **Vấn đề cũ:** Cột `correct_answer_index INT` và 4 lựa chọn A/B/C/D cố định giới hạn đề thi chỉ có 1 đáp án duy nhất.
- **Giải pháp nâng cấp:**
  - Bổ sung trường `question_type` gồm 5 định dạng:
    1. `single_choice`: Trắc nghiệm 1 đáp án chuẩn.
    2. `multiple_choice`: Trắc nghiệm chọn nhiều đáp án đúng (đối sánh tập hợp mảng số nguyên).
    3. `true_false`: Nhị phân Đúng / Sai với 2 trạng thái rõ ràng.
    4. `fill_blank`: Điền khuyết từ ngữ, đối sánh chuỗi linh hoạt không phân biệt hoa thường.
    5. `short_answer`: Tự luận ngắn, tích hợp chấm điểm AI thông qua tiêu chí Rubric.
  - Trường `correct_answers JSONB` trong CSDL lưu trữ linh hoạt: mảng số nguyên `[0, 2]`, danh sách từ khóa hợp lệ `["encapsulation", "đóng gói"]`, hoặc bộ quy tắc Rubric.

### 10.2. Semantic RAG với Chunking & Vector Search (`SemanticRAGService`)
- **Vấn đề cũ:** Đọc toàn bộ file PDF rồi nhồi thẳng vào prompt Gemini (Prompt Stuffing) dẫn đến tràn context window, loãng ngữ cảnh và chi phí token cao.
- **Giải pháp nâng cấp:**
  1. **Sliding Window Chunking:** Cắt tài liệu thành các đoạn 500 từ với độ gối đầu (overlap) 80 từ nhằm bảo toàn ngữ nghĩa liền mạch qua ranh giới đoạn.
  2. **768-Dimensional Embedding:** Vector hóa ngữ nghĩa theo không gian 768 chiều chuẩn Google embedding, chuẩn hóa độ dài L2 Norm.
  3. **Cosine Similarity Retrieval:** Khi người dùng yêu cầu sinh câu hỏi theo chủ đề (ví dụ: "Clean Architecture"), hệ thống truy xuất Top-K đoạn văn bản có độ tương đồng Cosine cao nhất để nạp vào prompt sinh câu hỏi, đảm bảo câu hỏi bám sát tuyệt đối nội dung giáo trình.
  4. **PostgreSQL Vector Persistence:** Bảng `document_chunks` lưu trữ nội dung và vector tương thích extension `pgvector` (`hnsw` / `vector_cosine_ops`).

### 10.3. Server-Side Seeded Shuffling (Hoán Vị Đề Thi Theo Hạt Giống)
- **Vấn đề cũ:** Xáo trộn đề thi ngẫu nhiên trên Client không đồng nhất hoặc thí sinh ngồi cạnh nhau nhìn bài nhau.
- **Giải pháp nâng cấp:**
  - Triển khai thuật toán PRNG **Mulberry32** tạo số ngẫu nhiên giả lập dựa trên hàm băm hạt giống cố định: `hash(quiz_id : student_id)`.
  - Hai sinh viên ngồi cạnh nhau sẽ có thứ tự câu hỏi và thứ tự các đáp án A/B/C/D hoàn toàn khác nhau.
  - Tuy nhiên, khi cùng một thí sinh tải lại trang (reload) hoặc mất điện bật lại máy, đề thi vẫn giữ nguyên 100% thứ tự hoán vị ban đầu mà máy chủ không cần tốn thêm dung lượng CSDL lưu bảng hoán vị.

### 10.4. Cơ Chế Chống Mất Bài Thi (Heartbeat & Server Draft Persistence)
- **Vấn đề cũ:** Chỉ gửi bài khi bấm nút nộp cuối cùng; nếu trình duyệt gặp sự cố tắt đột ngột, toàn bộ bài làm biến mất.
- **Giải pháp nâng cấp:**
  - Client tự động gửi nhịp tim trạng thái làm bài (Heartbeat Draft) định kỳ 15 giây lên endpoint `POST /api/results/draft`.
  - Server lưu trạng thái tạm thời vào bảng `exam_drafts` (hoặc Redis Key-Value `draft:quizId:studentId`).
  - Khi thí sinh mở lại bài thi, client gọi `GET /api/results/draft/:quizId` để khôi phục toàn bộ tiến độ làm bài, danh sách câu gắn cờ và thời gian thi còn lại.
  - Khi bài thi được nộp thành công, hệ thống tự động dọn dẹp (cleanup) bản nháp trong CSDL.

### 10.5. Tự Động Chấm Thi Tự Luận & Giải Thích Lỗi (LLM-as-a-Judge)
- **Vấn đề cũ:** Hệ thống chỉ tự động chấm được câu hỏi trắc nghiệm cố định; câu tự luận phải đợi giảng viên chấm thủ công.
- **Giải pháp nâng cấp:**
  - Tích hợp dịch vụ `LLMJudgeService` áp dụng cơ chế **LLM-as-a-Judge** với mô hình Google Gemini.
  - Chấm điểm bài làm tự luận ngắn dựa trên thang đánh giá học thuật 3 tiêu chí (Rubric):
    * **Độ chính xác khái niệm (40%)**: Sinh viên có nắm đúng bản chất định nghĩa hay không.
    * **Ví dụ minh họa & Khả năng vận dụng (30%)**: Có dẫn chứng thực tế hoặc minh họa cụ thể.
    * **Cấu trúc lập luận & logic (30%)**: Lời văn mạch lạc, lập luận chặt chẽ.
  - Hệ thống trả về điểm số phân số kèm lời nhận xét phân tích rõ ràng: thí sinh hiểu đúng chỗ nào, còn thiếu sót ý nào và hướng cải thiện.
  - Tích hợp cơ chế chấm Offline Heuristic Fallback khi mất mạng hoặc không có API key.

### 10.6. Hàng Đợi Xử Lý Nền Bất Đồng Bộ (Background Job Queue)
- **Vấn đề cũ:** Gọi AI sinh 20–50 câu hỏi từ file PDF nặng trong luồng HTTP đồng bộ dễ bị ngắt kết nối (504 Gateway Timeout).
- **Giải pháp nâng cấp:**
  - Endpoint `POST /api/ai/jobs/generate-async` đẩy tác vụ vào hàng đợi `BackgroundJobQueue` và lập tức trả về `202 Accepted` kèm `jobId`.
  - Worker nền chạy độc lập, xử lý bóc tách tài liệu và gọi Gemini trong background.
  - Client có thể thăm dò (poll) tiến độ qua `GET /api/ai/jobs/:jobId` hoặc nhận thông báo thời gian thực qua kênh WebSocket khi tác vụ hoàn tất.

---

*Tài liệu được biên soạn và cập nhật tự động theo mã nguồn hiện tại của dự án PBL3 - Công nghệ phần mềm.*
