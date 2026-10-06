# 🧩 Các Mẫu Thiết Kế (Design Patterns) Áp Dụng trong Dự Án PBL

Dự án áp dụng có hệ thống các mẫu thiết kế hướng đối tượng (GoF & Enterprise Architectural Patterns) nhằm tăng tính linh hoạt, khả năng mở rộng và tuân thủ các nguyên lý **SOLID**.

---

## 1. Repository Pattern

- **Mục đích**: Tách biệt logic nghiệp vụ khỏi tầng truy xuất cơ sở dữ liệu. Cung cấp một tập hợp các phương thức như một bộ nhớ trừu tượng (in-memory collection).
- **Vị trí áp dụng**:
  - Interface (Port): `backend/src/domain/repositories/` (`IUserRepository`, `IQuizRepository`, `IResultRepository`, `ISubjectRepository`).
  - Concrete Implementation: `backend/src/infrastructure/repositories/` (`PostgresUserRepository`, `PostgresQuizRepository`, `PostgresResultRepository`, `PostgresSubjectRepository`).
- **Ưu điểm**:
  - Giúp Use Cases không phụ thuộc vào câu lệnh SQL, tên bảng hay thư viện PostgreSQL driver (`pg`).
  - Cho phép thay thế hoặc mock dữ liệu trong Unit Test một cách dễ dàng.

---

## 2. Dependency Injection (DI) & Inversion of Control (IoC) Pattern

- **Mục đích**: Thay vì để các lớp tự khởi tạo (new) các phụ thuộc của mình, các phụ thuộc sẽ được truyền vào từ bên ngoài (thông qua constructor).
- **Vị trí áp dụng**:
  - Container trung tâm: `backend/src/container.js`.
  - Mọi Use Case, Controller và Middleware đều nhận các repository và service qua constructor:
    ```javascript
    class RegisterUserUseCase {
      constructor({ userRepository, passwordHasher, tokenService }) {
        this.userRepository = userRepository;
        this.passwordHasher = passwordHasher;
        this.tokenService = tokenService;
      }
    }
    ```
- **Ưu điểm**:
  - Thỏa mãn nguyên lý **DIP (Dependency Inversion Principle)**: Module cấp cao không phụ thuộc vào module cấp thấp, cả hai cùng phụ thuộc vào abstraction.
  - Kiểm soát toàn bộ vòng đời của các đối tượng tại một nơi duy nhất.

---

## 3. Adapter Pattern (Wrapper Pattern)

- **Mục đích**: Chuyển đổi giao diện (interface) của một thư viện bên thứ ba thành giao diện mà hệ thống nội bộ mong muốn.
- **Vị trí áp dụng**:
  - `GeminiAIService` chuyển đổi API của Google Generative AI (`@google/generative-ai`) thành interface `IAIService`.
  - `BcryptPasswordHasher` chuyển đổi thư viện `bcryptjs` thành interface `IPasswordHasher`.
  - `JwtTokenService` chuyển đổi thư viện `jsonwebtoken` thành interface `ITokenService`.
- **Ưu điểm**:
  - Khi cần đổi nhà cung cấp AI (ví dụ: chuyển từ Gemini sang OpenAI hoặc Claude), chỉ cần tạo adapter mới kế thừa `IAIService` mà không phải sửa một dòng mã nào trong các Use Case.

---

## 4. Factory Pattern

- **Mục đích**: Trừu tượng hóa quá trình khởi tạo các đối tượng phức tạp.
- **Vị trí áp dụng**:
  - `createContainer()` trong `backend/src/container.js`: Factory khởi tạo và liên kết toàn bộ dependency graph của ứng dụng.
  - `createApp(container)` trong `backend/src/app.js`: Factory cấu hình ứng dụng Express với container được tiêm vào.
  - `createAuthMiddleware({ userRepository, tokenService })`: Factory tạo các middleware xác thực và phân quyền RBAC.
  - `createApiRouter(container)`: Factory tạo router gắn các controllers.

---

## 5. Data Transfer Object (DTO) & Entity Separation Pattern

- **Mục đích**: Phân định ranh giới giữa dữ liệu lưu trữ nội bộ (Domain Entity) và dữ liệu truyền qua mạng (API DTO / JSON).
- **Vị trí áp dụng**:
  - `User.toSafeObject()` loại bỏ `passwordHash` nhạy cảm trước khi trả về client.
  - `Quiz.toJSON(includeCorrectAnswers)` tự động ẩn trường `correctAnswer` khi người truy cập là sinh viên làm bài thi, và chỉ hiển thị khi là giáo viên chủ sở hữu hoặc sau khi nộp bài.

---

## 6. Singleton Pattern

- **Mục đích**: Đảm bảo một lớp chỉ có duy nhất một thể hiện và cung cấp một điểm truy cập toàn cục tới nó.
- **Vị trí áp dụng**:
  - `backend/src/infrastructure/database/postgres.js`: PostgreSQL Connection Pool được khởi tạo một lần duy nhất khi ứng dụng khởi động và được tái sử dụng trong suốt vòng đời của server.

---

## 7. Strategy / Specification Pattern (Dự kiến mở rộng)

- **Mục đích**: Đóng gói các thuật toán chấm điểm và lựa chọn câu hỏi thành các chiến lược có thể hoán đổi độc lập.
- **Vị trí áp dụng**:
  - Chấm điểm bài kiểm tra trắc nghiệm khách quan (`SubmitQuizUseCase`).
  - Ma trận sinh đề tự động từ ngân hàng câu hỏi theo tỷ lệ Easy / Medium / Hard.
