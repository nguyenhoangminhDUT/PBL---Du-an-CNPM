# 🐘 Thiết Kế Cơ Sở Dữ Liệu PostgreSQL (Relational Model & ERD)

Cơ sở dữ liệu của dự án được chuẩn hóa ở dạng chuẩn **3NF (Third Normal Form)**, đảm bảo tính toàn vẹn dữ liệu, các ràng buộc khóa ngoại (Foreign Keys), chỉ mục (Indexes) và bộ kích hoạt tự động cập nhật thời gian (`triggers`).

---

## 1. Sơ Đồ Thực Thể - Quan Hệ (ERD Diagram)

```mermaid
erDiagram
    ROLES ||--o{ USERS : "has"
    USERS ||--o{ QUIZZES : "creates"
    USERS ||--o{ QUIZ_RESULTS : "takes"
    USERS ||--o{ AI_GENERATION_LOGS : "requests"
    SUBJECTS ||--o{ TOPICS : "contains"
    SUBJECTS ||--o{ QUIZZES : "categorizes"
    TOPICS ||--o{ QUESTIONS : "groups"
    QUIZZES ||--o{ QUESTIONS : "contains"
    QUESTIONS ||--|{ QUESTION_OPTIONS : "has"
    QUIZZES ||--o{ QUIZ_RESULTS : "has"
    QUIZ_RESULTS ||--|{ STUDENT_ANSWERS : "records"
    QUESTIONS ||--o{ STUDENT_ANSWERS : "referenced_in"

    ROLES {
        varchar id PK
        varchar name
        text description
    }

    USERS {
        uuid id PK
        varchar name
        varchar email UK
        varchar password_hash
        varchar role FK
        varchar avatar
        varchar status
        timestamp created_at
        timestamp updated_at
    }

    SUBJECTS {
        uuid id PK
        varchar code UK
        varchar name
        text description
        timestamp created_at
    }

    TOPICS {
        uuid id PK
        uuid subject_id FK
        varchar name
        text description
    }

    QUIZZES {
        uuid id PK
        varchar title
        text description
        varchar category
        varchar difficulty
        uuid subject_id FK
        uuid topic_id FK
        uuid created_by FK
        boolean is_published
        int total_attempts
        numeric average_score
        int time_limit_minutes
        timestamp created_at
    }

    QUESTIONS {
        uuid id PK
        uuid quiz_id FK
        uuid topic_id FK
        text question_text
        int correct_answer_index
        text explanation
        int time_limit_seconds
        varchar difficulty
        varchar status
        int question_order
    }

    QUESTION_OPTIONS {
        uuid id PK
        uuid question_id FK
        int option_index
        text option_text
        boolean is_correct
    }

    QUIZ_RESULTS {
        uuid id PK
        uuid quiz_id FK
        uuid student_id FK
        int score
        int total_questions
        int percentage
        int time_taken_seconds
        timestamp completed_at
    }

    STUDENT_ANSWERS {
        uuid id PK
        uuid result_id FK
        uuid question_id FK
        int question_index
        int selected_answer_index
        boolean is_correct
        int time_taken_seconds
    }

    AI_GENERATION_LOGS {
        uuid id PK
        uuid teacher_id FK
        varchar topic
        int count
        varchar difficulty
        text prompt
        jsonb response_json
        varchar status
    }
```

---

## 2. Bảng Danh Mục & Vai Trò (Data Dictionary)

| Tên Bảng | Mục Đích Lưu Trữ | Khóa Chính | Khóa Ngoại |
|---|---|---|---|
| `roles` | Danh sách vai trò (`admin`, `teacher`, `student`) | `id` | Không |
| `users` | Tài khoản người dùng, email, mật khẩu đã mã hóa bcrypt | `id` (UUID) | `role` -> `roles(id)` |
| `subjects` | Danh mục môn học (Mã môn, tên môn) | `id` (UUID) | Không |
| `topics` | Các chương / chủ đề thuộc môn học | `id` (UUID) | `subject_id` -> `subjects(id)` |
| `quizzes` | Đề thi, cấu hình thời gian, mức độ, người tạo | `id` (UUID) | `created_by` -> `users(id)`, `subject_id` -> `subjects(id)` |
| `questions` | Ngân hàng câu hỏi trắc nghiệm, lời giải, trạng thái | `id` (UUID) | `quiz_id` -> `quizzes(id)`, `topic_id` -> `topics(id)` |
| `question_options` | 4 phương án trắc nghiệm (A, B, C, D) cho từng câu hỏi | `id` (UUID) | `question_id` -> `questions(id)` |
| `quiz_results` | Lượt làm bài của sinh viên, điểm số, tỷ lệ % | `id` (UUID) | `quiz_id` -> `quizzes(id)`, `student_id` -> `users(id)` |
| `student_answers` | Chi tiết lựa chọn của sinh viên cho từng câu | `id` (UUID) | `result_id` -> `quiz_results(id)`, `question_id` -> `questions(id)` |
| `ai_generation_logs`| Lịch sử các lần gọi AI sinh câu hỏi, prompt và JSON trả về | `id` (UUID) | `teacher_id` -> `users(id)` |

---

## 3. Các Chỉ Mục Tối Ưu Truy Vấn (Indexes)

1. `idx_users_email`: Tìm kiếm người dùng khi đăng nhập bằng email (O(log N)).
2. `idx_quizzes_created_by`: Truy vấn nhanh danh sách đề thi của một giảng viên.
3. `idx_quizzes_category`, `idx_quizzes_difficulty`: Hỗ trợ bộ lọc tìm kiếm đề thi cho sinh viên.
4. `idx_questions_quiz_id`: Tải toàn bộ câu hỏi của đề thi khi bắt đầu làm bài.
5. `idx_question_options_question_id`: Tải các đáp án theo câu hỏi.
6. `idx_quiz_results_student_id`: Tải lịch sử làm bài của sinh viên.
7. `idx_quiz_results_quiz_id`: Tính toán bảng xếp hạng (Leaderboard) và thống kê điểm bài thi.
