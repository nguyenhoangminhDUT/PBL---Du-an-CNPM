-- ====================================================================
-- PBL3: AI-POWERED EXAM & QUIZ PLATFORM (DUTQuiz)
-- DATABASE SCHEMA: PostgreSQL 14+ / PostgreSQL 16 (Neon Serverless)
-- Clean Architecture Relational Model (3NF - 20 Tables)
-- ====================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Drop existing tables in reverse order of dependencies (for clean local bootstrap)
DROP TABLE IF EXISTS system_settings CASCADE;
DROP TABLE IF EXISTS audit_logs CASCADE;
DROP TABLE IF EXISTS classroom_quizzes CASCADE;
DROP TABLE IF EXISTS classroom_students CASCADE;
DROP TABLE IF EXISTS classrooms CASCADE;
DROP TABLE IF EXISTS ai_generation_logs CASCADE;
DROP TABLE IF EXISTS document_chunks CASCADE;
DROP TABLE IF EXISTS adaptive_sessions CASCADE;
DROP TABLE IF EXISTS exam_drafts CASCADE;
DROP TABLE IF EXISTS student_answers CASCADE;
DROP TABLE IF EXISTS quiz_results CASCADE;
DROP TABLE IF EXISTS question_options CASCADE;
DROP TABLE IF EXISTS questions CASCADE;
DROP TABLE IF EXISTS quizzes CASCADE;
DROP TABLE IF EXISTS topics CASCADE;
DROP TABLE IF EXISTS subjects CASCADE;
DROP TABLE IF EXISTS activation_otps CASCADE;
DROP TABLE IF EXISTS students CASCADE;
DROP TABLE IF EXISTS users CASCADE;
DROP TABLE IF EXISTS roles CASCADE;

-- 1. Roles Table (Vai trò hệ thống RBAC)
CREATE TABLE roles (
    id VARCHAR(20) PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO roles (id, name, description) VALUES
('admin', 'Administrator', 'Quản trị viên hệ thống có toàn quyền'),
('teacher', 'Teacher', 'Giảng viên quản lý lớp học phần, ngân hàng câu hỏi, tạo đề thi và giám sát phòng thi'),
('student', 'Student', 'Sinh viên tham gia lớp học phần, làm bài kiểm tra, ôn tập và xem lịch sử kết quả');

-- 2. Users Table (Tài khoản định danh người dùng & trạng thái kích hoạt lần đầu)
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100),
    email VARCHAR(150) UNIQUE,
    username VARCHAR(100) UNIQUE,
    student_id VARCHAR(50) UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'student' REFERENCES roles(id) ON UPDATE CASCADE,
    avatar VARCHAR(255) DEFAULT '',
    status VARCHAR(20) NOT NULL DEFAULT 'active',
    must_change_password BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_student_id ON users(student_id);
CREATE INDEX idx_users_username ON users(username);

-- 3. Students Table (Hồ sơ học vụ Sinh viên tách chuẩn 3NF liên kết 1-1 với Users)
CREATE TABLE students (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    student_id VARCHAR(50) NOT NULL UNIQUE,
    full_name VARCHAR(150),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_students_student_id ON students(student_id);

-- 4. Activation OTPs Table (Mã xác thực OTP kích hoạt tài khoản & chống chiếm đoạt MSSV)
CREATE TABLE activation_otps (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    student_id VARCHAR(50) NOT NULL,
    email VARCHAR(150) NOT NULL,
    otp_code VARCHAR(20) NOT NULL,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_activation_otps_user ON activation_otps(user_id, student_id);

-- 5. Subjects Table (Quản lý Học phần / Môn học)
CREATE TABLE subjects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(150) NOT NULL,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 6. Topics Table (Chuyên đề / Chương thuộc Môn học)
CREATE TABLE topics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    subject_id UUID NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
    name VARCHAR(150) NOT NULL,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_topics_subject_id ON topics(subject_id);

-- 7. Quizzes / Exams Table (Bộ đề thi chính thức 'exam' & Đề ôn tập tự luyện 'practice')
CREATE TABLE quizzes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(200) NOT NULL,
    description TEXT DEFAULT '',
    category VARCHAR(100) DEFAULT 'General',
    difficulty VARCHAR(20) NOT NULL DEFAULT 'medium' CHECK (difficulty IN ('easy', 'medium', 'hard')),
    quiz_type VARCHAR(20) DEFAULT 'exam' CHECK (quiz_type IN ('exam', 'practice')),
    subject_id UUID REFERENCES subjects(id) ON DELETE SET NULL,
    topic_id UUID REFERENCES topics(id) ON DELETE SET NULL,
    created_by UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    is_published BOOLEAN NOT NULL DEFAULT true,
    total_attempts INT NOT NULL DEFAULT 0,
    average_score NUMERIC(5,2) NOT NULL DEFAULT 0.00,
    time_limit_minutes INT DEFAULT 0, -- Tổng thời gian làm bài toàn đề (phút); 0 = không giới hạn tổng hoặc tính theo câu
    access_code VARCHAR(50) DEFAULT NULL, -- Mã PIN mở khóa phòng thi
    start_time TIMESTAMP WITH TIME ZONE DEFAULT NULL, -- Khung giờ mở đề
    end_time TIMESTAMP WITH TIME ZONE DEFAULT NULL, -- Khung giờ đóng đề
    shuffle_questions BOOLEAN DEFAULT false, -- Hoán vị thứ tự câu hỏi theo hạt giống Mulberry32
    shuffle_options BOOLEAN DEFAULT false, -- Hoán vị thứ tự phương án theo hạt giống Mulberry32
    is_adaptive BOOLEAN NOT NULL DEFAULT false, -- Chế độ khảo thí thích ứng (CAT Elo/IRT)
    min_questions INT DEFAULT 8,
    max_questions INT DEFAULT 15,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_quizzes_created_by ON quizzes(created_by);
CREATE INDEX idx_quizzes_category ON quizzes(category);
CREATE INDEX idx_quizzes_difficulty ON quizzes(difficulty);
CREATE INDEX idx_quizzes_is_published ON quizzes(is_published);
CREATE INDEX idx_quizzes_is_adaptive ON quizzes(is_adaptive);

-- 8. Questions Table (Ngân hàng câu hỏi đa hình - Polymorphic Question Engine)
CREATE TABLE questions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    quiz_id UUID REFERENCES quizzes(id) ON DELETE CASCADE,
    topic_id UUID REFERENCES topics(id) ON DELETE SET NULL,
    question_text TEXT NOT NULL,
    question_type VARCHAR(30) NOT NULL DEFAULT 'single_choice' CHECK (question_type IN ('single_choice', 'multiple_choice', 'true_false', 'fill_blank', 'short_answer')),
    correct_answer_index INT NOT NULL DEFAULT 0,
    correct_answers JSONB DEFAULT NULL, -- [0, 2] cho multiple_choice, ["từ_khóa"] cho fill_blank, {"rubric": "..."} cho short_answer
    explanation TEXT DEFAULT '',
    time_limit_seconds INT NOT NULL DEFAULT 30,
    difficulty VARCHAR(20) DEFAULT 'medium' CHECK (difficulty IN ('easy', 'medium', 'hard')),
    difficulty_rating NUMERIC DEFAULT 1200, -- Độ khó Elo / Rasch 1PL (700 - 2400)
    times_served INT DEFAULT 0,
    times_correct INT DEFAULT 0,
    status VARCHAR(30) DEFAULT 'APPROVED' CHECK (status IN ('DRAFT', 'PENDING_REVIEW', 'APPROVED', 'REJECTED')),
    image_url VARCHAR(500) DEFAULT NULL,
    question_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_questions_quiz_id ON questions(quiz_id);
CREATE INDEX idx_questions_topic_id ON questions(topic_id);
CREATE INDEX idx_questions_type ON questions(question_type);

-- 9. Question Options Table (Các phương án lựa chọn A, B, C, D tách chuẩn 1NF)
CREATE TABLE question_options (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    question_id UUID NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
    option_index INT NOT NULL,
    option_text TEXT NOT NULL,
    is_correct BOOLEAN NOT NULL DEFAULT false,
    CONSTRAINT uq_question_option UNIQUE (question_id, option_index)
);

CREATE INDEX idx_question_options_question_id ON question_options(question_id);

-- 10. Quiz Results / Exam Attempts Table (Biên bản kết quả nộp bài & xử lý kỷ luật phòng thi)
CREATE TABLE quiz_results (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    quiz_id UUID NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE,
    student_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    score INT NOT NULL DEFAULT 0,
    total_questions INT NOT NULL DEFAULT 0,
    percentage INT NOT NULL DEFAULT 0,
    time_taken_seconds INT NOT NULL DEFAULT 0,
    tab_switch_count INT NOT NULL DEFAULT 0,
    is_disqualified BOOLEAN NOT NULL DEFAULT false,
    disqualification_reason TEXT DEFAULT NULL,
    original_score INT DEFAULT NULL,
    score_adjustment_reason TEXT DEFAULT NULL,
    score_adjusted_by UUID REFERENCES users(id) ON DELETE SET NULL,
    completed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_quiz_results_quiz_id ON quiz_results(quiz_id);
CREATE INDEX idx_quiz_results_student_id ON quiz_results(student_id);

-- 11. Student Answers Table (Chi tiết bài làm từng câu & nhận xét chấm tự luận LLM-as-a-Judge)
CREATE TABLE student_answers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    result_id UUID NOT NULL REFERENCES quiz_results(id) ON DELETE CASCADE,
    question_id UUID REFERENCES questions(id) ON DELETE SET NULL,
    question_index INT NOT NULL,
    selected_answer_index INT NOT NULL DEFAULT -1,
    selected_answers JSONB DEFAULT NULL,
    is_correct BOOLEAN NOT NULL DEFAULT false,
    feedback TEXT DEFAULT '',
    rubric_scores JSONB DEFAULT NULL,
    time_taken_seconds INT DEFAULT 0
);

CREATE INDEX idx_student_answers_result_id ON student_answers(result_id);

-- 12. Exam Drafts Table (Heartbeat Autosave, đồng hồ thực tế & lưu vết vi phạm trực tiếp)
CREATE TABLE exam_drafts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    quiz_id UUID NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE,
    student_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    answers JSONB NOT NULL DEFAULT '[]'::jsonb,
    flags JSONB NOT NULL DEFAULT '[]'::jsonb,
    current_idx INT NOT NULL DEFAULT 0,
    elapsed_seconds INT NOT NULL DEFAULT 0,
    tab_switch_count INT NOT NULL DEFAULT 0,
    last_heartbeat TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_quiz_student_draft UNIQUE (quiz_id, student_id)
);

CREATE INDEX idx_exam_drafts_student_quiz ON exam_drafts(student_id, quiz_id);

-- 13. Adaptive Sessions Table (Phiên khảo thí thích ứng Computerized Adaptive Testing - CAT)
CREATE TABLE adaptive_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    quiz_id UUID NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE,
    student_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    current_theta NUMERIC NOT NULL DEFAULT 1200,
    current_step INT NOT NULL DEFAULT 1,
    min_questions INT DEFAULT 8,
    max_questions INT DEFAULT 15,
    status VARCHAR(20) DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'completed', 'abandoned')),
    session_history JSONB DEFAULT '[]'::jsonb,
    started_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP WITH TIME ZONE DEFAULT NULL
);

CREATE INDEX idx_adaptive_sessions_student_quiz ON adaptive_sessions(student_id, quiz_id);
CREATE INDEX idx_adaptive_sessions_status ON adaptive_sessions(status);

-- 14. Document Chunks Table (Phân đoạn giáo trình & Vector Embeddings cho Semantic RAG)
CREATE TABLE document_chunks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    document_name VARCHAR(255) NOT NULL,
    chunk_index INT NOT NULL,
    content TEXT NOT NULL,
    token_count INT DEFAULT 0,
    metadata JSONB DEFAULT '{}'::jsonb,
    embedding JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_doc_chunks_doc_name ON document_chunks(document_name);

-- 15. AI Generation Logs Table (Nhật ký biên soạn câu hỏi bằng Trí tuệ nhân tạo)
CREATE TABLE ai_generation_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    teacher_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    topic VARCHAR(255) NOT NULL,
    count INT NOT NULL DEFAULT 5,
    difficulty VARCHAR(20) NOT NULL DEFAULT 'medium',
    prompt TEXT,
    response_json JSONB,
    status VARCHAR(50) DEFAULT 'SUCCESS',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_ai_logs_teacher_id ON ai_generation_logs(teacher_id);

-- 16. Classrooms Table (Quản lý Lớp học phần, Phòng học & Kiểm tra xung đột lịch)
CREATE TABLE classrooms (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(150) NOT NULL,
    code VARCHAR(50) UNIQUE NOT NULL,
    description TEXT DEFAULT '',
    semester VARCHAR(50) DEFAULT 'HK1 (2026-2027)',
    academic_year VARCHAR(30) DEFAULT '2026-2027',
    subject_id UUID REFERENCES subjects(id) ON DELETE SET NULL,
    room VARCHAR(50) DEFAULT 'F302',
    schedule VARCHAR(150) DEFAULT 'Thứ 3 (Tiết 1-3)',
    teacher_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_classrooms_teacher_id ON classrooms(teacher_id);
CREATE INDEX idx_classrooms_code ON classrooms(code);

-- 17. Classroom Students Table (Danh sách sinh viên đăng ký trong từng Lớp học phần)
CREATE TABLE classroom_students (
    classroom_id UUID NOT NULL REFERENCES classrooms(id) ON DELETE CASCADE,
    student_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    student_code VARCHAR(50) DEFAULT '',
    student_class VARCHAR(50) DEFAULT '',
    status VARCHAR(30) DEFAULT 'enrolled',
    joined_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (classroom_id, student_id)
);

CREATE INDEX idx_class_students_student_id ON classroom_students(student_id);
CREATE UNIQUE INDEX idx_classroom_students_unique_code ON classroom_students(classroom_id, student_code);

-- 18. Classroom Quizzes Table (Phân phối Đề thi chính thức / Bài tập theo Lớp học phần)
CREATE TABLE classroom_quizzes (
    classroom_id UUID NOT NULL REFERENCES classrooms(id) ON DELETE CASCADE,
    quiz_id UUID NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE,
    assigned_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    due_date TIMESTAMP WITH TIME ZONE DEFAULT NULL,
    PRIMARY KEY (classroom_id, quiz_id)
);

CREATE INDEX idx_classroom_quizzes_quiz_id ON classroom_quizzes(quiz_id);

-- 19. Audit Logs Table (Nhật ký kiểm toán bất biến cho mọi tác vụ nhạy cảm)
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    user_name VARCHAR(150),
    user_role VARCHAR(20),
    action VARCHAR(100) NOT NULL,
    target_type VARCHAR(50) NOT NULL,
    target_id VARCHAR(100),
    details JSONB DEFAULT '{}'::jsonb,
    ip_address VARCHAR(50) DEFAULT '127.0.0.1',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_audit_logs_user_id ON audit_logs(user_id);
CREATE INDEX idx_audit_logs_action ON audit_logs(action);
CREATE INDEX idx_audit_logs_created_at ON audit_logs(created_at DESC);

-- 20. System Settings Table (Tham số cấu hình quy chế thi toàn hệ thống)
CREATE TABLE system_settings (
    key VARCHAR(50) PRIMARY KEY,
    value JSONB NOT NULL,
    description TEXT,
    updated_by UUID REFERENCES users(id) ON DELETE SET NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO system_settings (key, value, description)
VALUES
    ('max_cheat_threshold', '{"threshold": 3}'::jsonb, 'Số lần rời tab tối đa trước khi khóa đề và đình chỉ thi'),
    ('allow_teacher_score_edit', '{"allowed": true}'::jsonb, 'Cho phép giảng viên chỉnh sửa điểm phúc khảo có ghi lý do')
ON CONFLICT (key) DO NOTHING;

-- Trigger function to automatically update `updated_at` timestamps
CREATE OR REPLACE FUNCTION update_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_timestamp();
CREATE TRIGGER trg_students_updated_at BEFORE UPDATE ON students FOR EACH ROW EXECUTE FUNCTION update_timestamp();
CREATE TRIGGER trg_subjects_updated_at BEFORE UPDATE ON subjects FOR EACH ROW EXECUTE FUNCTION update_timestamp();
CREATE TRIGGER trg_topics_updated_at BEFORE UPDATE ON topics FOR EACH ROW EXECUTE FUNCTION update_timestamp();
CREATE TRIGGER trg_quizzes_updated_at BEFORE UPDATE ON quizzes FOR EACH ROW EXECUTE FUNCTION update_timestamp();
CREATE TRIGGER trg_questions_updated_at BEFORE UPDATE ON questions FOR EACH ROW EXECUTE FUNCTION update_timestamp();
CREATE TRIGGER trg_classrooms_updated_at BEFORE UPDATE ON classrooms FOR EACH ROW EXECUTE FUNCTION update_timestamp();
