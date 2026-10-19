# 🧠 AI-Powered Quiz & Exam Platform (PBL3 - Công Nghệ Phần Mềm)

> **Hệ thống Quản lý Ngân hàng Câu hỏi và Tự động Sinh Đề thi Sử dụng Trí tuệ Nhân tạo (AI Exam / Quiz Platform)**  
> Đồ án PBL3 - Đại Học Bách Khoa, Đại Học Đà Nẵng  
> Kiến trúc: **Clean Architecture** (Uncle Bob) | Database: **PostgreSQL 16** | Frontend: **React + Vite + TailwindCSS**

---

## 🎯 Ngân Hàng Câu Hỏi Trắc Nghiệm Môn Công Nghệ Phần Mềm (150 Câu Độc Bản)

Hệ thống tích hợp sẵn ngân hàng **133 câu hỏi trắc nghiệm thực tế độc bản**, được trích xuất nguyên vẹn từ đề thi và slide bài giảng chuẩn của giảng viên (Khoa CNTT - ĐHBK Đà Nẵng), phân loại chính xác theo 5 chuyên đề:

| Chuyên đề | Tên Chuyên Đề | Nội Dung Trọng Tâm | Số Lượng Câu | Phạm Vi Kỳ Thi |
|:---:|:---|:---|:---:|:---:|
| **SE1** | **Tổng quan Công nghệ phần mềm** | Khái niệm phần mềm, Khủng hoảng PM (1968), Đặc tính phần mềm, Chi phí bảo trì vòng đời, Tiêu chí chất lượng, Nghiên cứu khả thi | **21 câu** | ⭐ **ÔN GIỮA KỲ** |
| **SE2** | **Quản lý dự án & Các mô hình phát triển** | Thác nước (Waterfall), Bản mẫu (Prototype), Chữ V, Xoắn ốc (Spiral), Lặp tăng dần (Incremental), Agile/Scrum, WBS, Lập lịch, Quản lý rủi ro, SCM | **13 câu** | ⭐ **ÔN GIỮA KỲ** |
| **SE3** | **Phân tích & Đặc tả yêu cầu phần mềm** | Kỹ nghệ yêu cầu, Yêu cầu chức năng / phi chức năng / miền, Đặc tả SRS chuẩn IEEE 830/29148, Biểu đồ Use Case, Thẩm định yêu cầu | **65 câu** | ⭐ **ÔN GIỮA KỲ** |
| **SE4** | **Thiết kế phần mềm & Kiến trúc hệ thống** | Thiết kế mô-đun, Độ gắn kết Cohesion, Độ ghép nối Coupling, 4+1 View, Mẫu kiến trúc: MVC, Phân lớp (Layered), Repository, Client-Server, Pipe & Filter, Thiết kế UI/UX (8 Golden Rules) | **6 câu** | 🎓 **ÔN CUỐI KỲ** |
| **SE5** | **Lập trình & Kiểm thử phần mềm** | Verification & Validation (Boehm), Các mức kiểm thử (Unit, Integration [Stub/Driver], System, Regression), Kỹ thuật Hộp đen (Biên, Tương đương), Hộp trắng (ĐTLĐK, McCabe Cyclomatic) | **28 câu** | 🎓 **ÔN CUỐI KỲ** |

> 📌 **LƯU Ý QUAN TRỌNG:**  
> - **Bộ đề Ôn thi Giữa kỳ:** Bao gồm trọn vẹn **99 câu hỏi** thuộc **SE1, SE2, SE3** (kèm hình ảnh sơ đồ Use Case và đáp án chuẩn).  
> - **Bộ đề Ôn thi Toàn diện:** Bao gồm cả **133 câu hỏi độc bản** (SE1 đến SE5).  
> - Hệ thống hỗ trợ chế độ **Ôn tập tức thì (Instant Feedback)**: hiển thị ngay đáp án đúng/sai và phần giải thích chi tiết khi chọn phương án.

---

## ⚡ 1. Hướng Dẫn Chạy Hệ Thống Trên Máy Mới (Cho Người Pull Về)

Bất kỳ ai kéo code từ nhánh `main` về chỉ cần làm theo **4 bước nhanh** sau:

### Yêu Cầu Cài Đặt
- **Node.js**: v18+ (khuyến nghị v20+)
- **pnpm**: v9+ (khuyên dùng, cài qua `npm install -g pnpm` hoặc `brew install pnpm`)
- **PostgreSQL**: v14+ (cài trực tiếp trên máy hoặc chạy qua Docker)

---

### Bước 1: Kéo Code & Cài Đặt Thư Viện
```bash
git clone <URL_REPO_CUA_BAN>
cd "PBL - Công nghệ phần mềm"

# Cài đặt toàn bộ dependencies cho Root, Backend và Frontend
pnpm install
```

---

### Bước 2: Cấu Hình Biến Môi Trường Backend
Tạo file `backend/.env` từ file mẫu `backend/.env.example`:
```bash
cd backend
cp .env.example .env
```
Mở file `backend/.env`, kiểm tra và điều chỉnh thông tin kết nối PostgreSQL của máy bạn (nếu mật khẩu khác `postgres_password`):
```env
PORT=5001
CLIENT_URL=http://localhost:5173

# Cấu hình kết nối PostgreSQL trên máy bạn:
DB_HOST=localhost
DB_PORT=5432
DB_NAME=pbl_quiz_db
DB_USER=postgres
DB_PASSWORD=mật_khẩu_postgres_của_bạn
DATABASE_URL=postgresql://postgres:mật_khẩu_postgres_của_bạn@localhost:5432/pbl_quiz_db

JWT_SECRET=super_secret_jwt_key_for_pbl_development_2026
JWT_EXPIRE=7d
```

---

### Bước 3: Khởi Tạo Database & Nạp 150 Câu Hỏi (Chỉ 1 Lệnh Duy Nhất)
Đảm bảo đã tạo database `pbl_quiz_db` trên PostgreSQL (hoặc nếu dùng Docker thì chạy `pnpm db:up`):
```sql
CREATE DATABASE pbl_quiz_db;
```

Sau đó, tại thư mục gốc dự án, chạy lệnh **`db:setup`**:
```bash
pnpm db:setup
# (Hoặc nếu đứng ở thư mục backend: npm run db:setup)
```
*Lệnh này sẽ tự động chạy liên hoàn 3 bước:*
1. `db:migrate`: Tạo toàn bộ cấu trúc bảng 3NF, Trigger, Foreign Key.
2. `db:seed`: Tạo người dùng mẫu (`student`, `teacher`, `admin`) và môn học.
3. `db:seed:questions`: Nạp toàn bộ **133 câu hỏi độc bản SE1 - SE5** và tạo sẵn **8 bộ đề thi** (bao gồm Bộ đề Ôn thi Giữa kỳ 99 câu và các Chuyên đề SE1-SE5).

---

### Bước 4: Khởi Động Ứng Dụng
Tại thư mục gốc dự án:
```bash
pnpm dev
```
*(Lệnh sẽ khởi động đồng thời cả Backend cổng `5001` và Frontend cổng `5173`).*

Mở trình duyệt truy cập: **[http://localhost:5173](http://localhost:5173)** 🎉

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
