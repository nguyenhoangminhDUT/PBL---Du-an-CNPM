# 🏛️ Kiến Trúc Clean Architecture trong Dự Án PBL

Dự án **Hệ thống Quản lý Ngân hàng Câu hỏi & Tự động Sinh Đề thi bằng Trí tuệ Nhân tạo (AI Exam / Quiz Platform)** được tổ chức theo kiến trúc **Clean Architecture** (Robert C. Martin - Uncle Bob).

---

## 1. Nguyên Lý Cốt Lõi (The Dependency Rule)

> **Mọi sự phụ thuộc về mã nguồn (Source Code Dependencies) CHỈ ĐƯỢC PHÉP HƯỚNG VÀO TRONG (Point Inwards).**
> - Tầng bên trong không được phụ thuộc, không được import hay biết bất kỳ điều gì về tầng bên ngoài.
> - Nghiệp vụ cốt lõi (Domain & Use Cases) hoàn toàn độc lập với Database (PostgreSQL), Web Framework (Express), Giao diện (React) hoặc nhà cung cấp AI bên thứ ba (Gemini).

```
   ┌──────────────────────────────────────────────────────────────┐
   │ 4. Frameworks & Drivers (PostgreSQL, Express, HTTP, Docker)  │
   │    ┌────────────────────────────────────────────────────┐    │
   │    │ 3. Interface Adapters (Controllers, Repositories,   │    │
   │    │    Middlewares, External Service Adapters)         │    │
   │    │    ┌──────────────────────────────────────────┐    │    │
   │    │    │ 2. Application Layer (Use Cases, DTOs)   │    │    │
   │    │    │    ┌────────────────────────────────┐    │    │    │
   │    │    │    │ 1. Domain Layer (Entities,      │    │    │    │
   │    │    │    │    Business Rules, Ports)      │    │    │    │
   │    │    │    └────────────────────────────────┘    │    │    │
   │    │    └──────────────────────────────────────────┘    │    │
   │    └────────────────────────────────────────────────────┘    │
   └──────────────────────────────────────────────────────────────┘
```

---

## 2. Chi Tiết Các Tầng (Layers)

### Tầng 1: Domain Layer (`backend/src/domain/`)
- **Vị trí**: Trung tâm của hệ thống (Innermost Core).
- **Trách nhiệm**: Chứa các quy tắc nghiệp vụ bất biến của bài toán (Enterprise Business Rules).
- **Thành phần**:
  - `entities/`: Các thực thể cốt lõi (`User.js`, `Quiz.js`, `Question.js`, `QuestionOption.js`, `QuizResult.js`, `Subject.js`, `Topic.js`). Mỗi entity tự bảo vệ tính toàn vẹn của dữ liệu thông qua validation logic.
  - `errors/`: Các ngoại lệ mang tính nghiệp vụ (`DomainError`, `ValidationError`, `NotFoundError`, `UnauthorizedError`, `ForbiddenError`, `ConflictError`).
  - `repositories/`: Các interfaces (Ports) định nghĩa giao ước lưu trữ dữ liệu (`IUserRepository`, `IQuizRepository`, `IResultRepository`, `ISubjectRepository`).
  - `services/`: Các interfaces cho dịch vụ ngoại vi (`IPasswordHasher`, `ITokenService`, `IAIService`).

### Tầng 2: Application Layer (`backend/src/application/`)
- **Trách nhiệm**: Chứa các kịch bản sử dụng (Application Business Rules / Use Cases). Mỗi Use Case đại diện cho một hành vi cụ thể của người dùng hoặc hệ thống.
- **Thành phần**:
  - `use_cases/auth/`: `RegisterUserUseCase`, `LoginUserUseCase`, `GetCurrentUserUseCase`.
  - `use_cases/quiz/`: `CreateQuizUseCase`, `GetQuizzesUseCase`, `GetQuizByIdUseCase`, `GetTeacherQuizzesUseCase`, `UpdateQuizUseCase`, `DeleteQuizUseCase`.
  - `use_cases/result/`: `SubmitQuizUseCase` (chấm điểm tự động, tính tỷ lệ, cập nhật thống kê đề thi), `GetStudentResultsUseCase`, `GetQuizResultsUseCase`.
  - `use_cases/ai/`: `GenerateQuestionsUseCase` (chuẩn hóa schema, gọi AI port, kiểm duyệt câu hỏi).
  - `use_cases/subject/`: `GetSubjectsUseCase`, `CreateSubjectUseCase` (quản lý danh mục môn học, chủ đề).

### Tầng 3: Interface Adapters / Infrastructure Layer (`backend/src/infrastructure/`)
- **Trách nhiệm**: Chuyển đổi dữ liệu giữa định dạng thuận tiện cho tầng Use Cases và định dạng của các công cụ bên ngoài (Database, AI API, Hash lib).
- **Thành phần**:
  - `database/`: Kết nối PostgreSQL bằng Connection Pool (`pg`), script migrate và seed dữ liệu.
  - `repositories/`: Hiện thực hóa (Implement) các Port của Domain bằng câu lệnh SQL chuẩn trên PostgreSQL (`PostgresUserRepository`, `PostgresQuizRepository`, `PostgresResultRepository`, `PostgresSubjectRepository`).
  - `services/`: Các adapter triển khai dịch vụ bên thứ ba:
    - `GeminiAIService`: Hiện thực hóa `IAIService` kết nối Google Generative AI (Gemini 1.5 Flash).
    - `BcryptPasswordHasher`: Hiện thực hóa `IPasswordHasher` bằng thuật toán bcrypt.
    - `JwtTokenService`: Hiện thực hóa `ITokenService` bằng JSON Web Token.

### Tầng 4: Presentation & Web Layer (`backend/src/presentation/`)
- **Trách nhiệm**: Giao tiếp với thế giới bên ngoài thông qua giao thức HTTP REST API.
- **Thành phần**:
  - `controllers/`: Nhận HTTP Request, trích xuất dữ liệu, gọi Use Case tương ứng và trả về HTTP Response (`AuthController`, `QuizController`, `ResultController`, `AIController`, `SubjectController`).
  - `middlewares/`: `authMiddleware` (xác thực token và phân quyền RBAC), `errorHandler` (bắt DomainError và ánh xạ sang HTTP Status Code: 400, 401, 403, 404, 409, 500).
  - `routes/`: Định tuyến các endpoint theo chuẩn RESTful API.

---

## 3. Luồng Xử Lý Một Request (Flow of Control)

Ví dụ khi Sinh viên nộp bài thi (`POST /api/results/submit`):

```
Client (React Frontend)
       │ HTTP POST /api/results/submit
       ▼
Presentation: Express Router & AuthMiddleware (kiểm tra JWT & Role: student)
       │
       ▼
Presentation: ResultController.submit(req, res, next)
       │ Dữ liệu đầu vào: { quizId, answers, timeTaken }
       ▼
Application: SubmitQuizUseCase.execute(...)
       │
       ├─► Domain: IQuizRepository.findById(quizId) ──► Infrastructure: PostgresQuizRepository (Query SQL)
       │
       ├─► Domain Entities: Duyệt danh sách Question, so sánh correctAnswerIndex, tính Score & Percentage
       │
       ├─► Domain: IResultRepository.create(resultEntity) ──► Infrastructure: PostgresResultRepository (Transaction SQL)
       │
       └─► Domain: IQuizRepository.updateStats(...) ──► Cập nhật số lượt thi và điểm trung bình vào bảng quizzes
       │
       ▼
Presentation: ResultController trả về HTTP 201 Created cùng kết quả điểm số và review chi tiết
       │
       ▼
Client (React Frontend hiển thị trang Kết quả & Đáp án)
```

---

## 4. Lợi Ích Đối Với Đồ Án PBL3

1. **Khả năng kiểm thử độc lập (Independent Testability)**: Có thể viết Unit Test cho toàn bộ logic nghiệp vụ chấm điểm, đăng ký tài khoản, sinh câu hỏi mà không cần bật cơ sở dữ liệu thật (dùng Mock Repositories).
2. **Độc lập với Cơ sở dữ liệu (Database Independence)**: Chuyển đổi từ MongoDB sang PostgreSQL hoàn toàn nằm trong tầng Infrastructure (`PostgresRepository`), toàn bộ Domain và Use Cases không hề bị ảnh hưởng.
3. **Dễ bảo trì và mở rộng (Maintainability & Extensibility)**: Muốn đổi nhà cung cấp AI từ Google Gemini sang OpenAI GPT hoặc DeepSeek chỉ cần tạo thêm adapter mới kế thừa `IAIService`.
