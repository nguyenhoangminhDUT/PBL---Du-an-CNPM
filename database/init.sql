-- ====================================================================
-- PBL3: AI-POWERED EXAM & QUIZ PLATFORM
-- DATABASE SCHEMA: PostgreSQL 14+
-- Clean Architecture Relational Model (3NF)
-- ====================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Drop existing tables in reverse order of dependencies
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
DROP TABLE IF EXISTS ai_generation_logs CASCADE;
DROP TABLE IF EXISTS users CASCADE;
DROP TABLE IF EXISTS roles CASCADE;

-- 1. Roles Table
CREATE TABLE roles (
    id VARCHAR(20) PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Insert standard roles for PBL
INSERT INTO roles (id, name, description) VALUES
('admin', 'Administrator', 'Quản trị viên hệ thống có toàn quyền'),
('teacher', 'Teacher', 'Giảng viên quản lý môn học, ngân hàng câu hỏi, tạo đề thi và xem thống kê'),
('student', 'Student', 'Sinh viên tham gia làm bài kiểm tra và xem lịch sử kết quả');

-- 2. Users Table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'student' REFERENCES roles(id) ON UPDATE CASCADE,
    avatar VARCHAR(255) DEFAULT '',
    status VARCHAR(20) NOT NULL DEFAULT 'active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);

-- 3. Subjects Table (Quản lý Môn học)
CREATE TABLE subjects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(150) NOT NULL,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. Topics Table (Chương / Chủ đề thuộc môn học)
CREATE TABLE topics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    subject_id UUID NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
    name VARCHAR(150) NOT NULL,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_topics_subject_id ON topics(subject_id);

-- 5. Quizzes / Exams Table (Bộ đề thi & bài trắc nghiệm)
CREATE TABLE quizzes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(200) NOT NULL,
    description TEXT DEFAULT '',
    category VARCHAR(100) DEFAULT 'General',
    difficulty VARCHAR(20) NOT NULL DEFAULT 'medium' CHECK (difficulty IN ('easy', 'medium', 'hard')),
    subject_id UUID REFERENCES subjects(id) ON DELETE SET NULL,
    topic_id UUID REFERENCES topics(id) ON DELETE SET NULL,
    created_by UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    is_published BOOLEAN NOT NULL DEFAULT true,
    total_attempts INT NOT NULL DEFAULT 0,
    average_score NUMERIC(5,2) NOT NULL DEFAULT 0.00,
    time_limit_minutes INT DEFAULT 0, -- 0 means untimed overall
    access_code VARCHAR(50) DEFAULT NULL, -- Mã PIN phòng thi
    start_time TIMESTAMP WITH TIME ZONE DEFAULT NULL, -- Khung giờ mở đề
    end_time TIMESTAMP WITH TIME ZONE DEFAULT NULL, -- Khung giờ đóng đề
    shuffle_questions BOOLEAN DEFAULT false, -- Xáo trộn thứ tự câu hỏi
    shuffle_options BOOLEAN DEFAULT false, -- Xáo trộn thứ tự các đáp án
    is_adaptive BOOLEAN NOT NULL DEFAULT false, -- Chế độ trắc nghiệm thích ứng (CAT)
    min_questions INT DEFAULT 8, -- Số câu tối thiểu trước khi xét hội tụ
    max_questions INT DEFAULT 15, -- Số câu tối đa của bài thi thích ứng
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_quizzes_created_by ON quizzes(created_by);
CREATE INDEX idx_quizzes_category ON quizzes(category);
CREATE INDEX idx_quizzes_difficulty ON quizzes(difficulty);
CREATE INDEX idx_quizzes_is_published ON quizzes(is_published);
CREATE INDEX idx_quizzes_is_adaptive ON quizzes(is_adaptive);

-- 6. Questions Table (Ngân hàng câu hỏi đa dạng - Polymorphic Question Engine)
CREATE TABLE questions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    quiz_id UUID REFERENCES quizzes(id) ON DELETE CASCADE,
    topic_id UUID REFERENCES topics(id) ON DELETE SET NULL,
    question_text TEXT NOT NULL,
    question_type VARCHAR(30) NOT NULL DEFAULT 'single_choice' CHECK (question_type IN ('single_choice', 'multiple_choice', 'true_false', 'fill_blank', 'short_answer')),
    correct_answer_index INT NOT NULL DEFAULT 0, -- Tương thích ngược với trắc nghiệm 1 đáp án
    correct_answers JSONB DEFAULT NULL, -- Linh hoạt: [0, 2] cho multiple_choice, ["từ_khóa"] cho điền khuyết, rubric cho tự luận
    explanation TEXT DEFAULT '',
    time_limit_seconds INT NOT NULL DEFAULT 30,
    difficulty VARCHAR(20) DEFAULT 'medium' CHECK (difficulty IN ('easy', 'medium', 'hard')),
    difficulty_rating NUMERIC DEFAULT 1200, -- Điểm độ khó Elo / IRT chuẩn (700 - 2400)
    times_served INT DEFAULT 0, -- Số lần câu hỏi được phát ra cho thí sinh
    times_correct INT DEFAULT 0, -- Số lần thí sinh trả lời đúng
    status VARCHAR(30) DEFAULT 'APPROVED' CHECK (status IN ('DRAFT', 'PENDING_REVIEW', 'APPROVED', 'REJECTED')),
    image_url VARCHAR(500) DEFAULT NULL,
    question_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_questions_quiz_id ON questions(quiz_id);
CREATE INDEX idx_questions_topic_id ON questions(topic_id);
CREATE INDEX idx_questions_type ON questions(question_type);

-- 7. Question Options Table (Các lựa chọn A, B, C, D của câu hỏi)
CREATE TABLE question_options (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    question_id UUID NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
    option_index INT NOT NULL, -- 0, 1, 2, 3...
    option_text TEXT NOT NULL,
    is_correct BOOLEAN NOT NULL DEFAULT false,
    CONSTRAINT uq_question_option UNIQUE (question_id, option_index)
);

CREATE INDEX idx_question_options_question_id ON question_options(question_id);

-- 8. Quiz Results / Exam Attempts Table (Kết quả nộp bài thi)
CREATE TABLE quiz_results (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    quiz_id UUID NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE,
    student_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    score INT NOT NULL DEFAULT 0,
    total_questions INT NOT NULL DEFAULT 0,
    percentage INT NOT NULL DEFAULT 0,
    time_taken_seconds INT NOT NULL DEFAULT 0,
    tab_switch_count INT NOT NULL DEFAULT 0, -- Số lần rời màn hình thi (Chống gian lận)
    is_disqualified BOOLEAN NOT NULL DEFAULT false, -- Đã bị hủy bài do gian lận
    disqualification_reason TEXT DEFAULT NULL,
    original_score INT DEFAULT NULL, -- Điểm gốc trước khi sửa
    score_adjustment_reason TEXT DEFAULT NULL, -- Lý do sửa điểm
    score_adjusted_by UUID REFERENCES users(id) ON DELETE SET NULL,
    completed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_quiz_results_quiz_id ON quiz_results(quiz_id);
CREATE INDEX idx_quiz_results_student_id ON quiz_results(student_id);

-- 9. Student Answers Table (Chi tiết lựa chọn của sinh viên từng câu kèm chấm tự luận)
CREATE TABLE student_answers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    result_id UUID NOT NULL REFERENCES quiz_results(id) ON DELETE CASCADE,
    question_id UUID REFERENCES questions(id) ON DELETE SET NULL,
    question_index INT NOT NULL,
    selected_answer_index INT NOT NULL DEFAULT -1, -- -1 nếu bỏ qua hoặc câu tự luận
    selected_answers JSONB DEFAULT NULL, -- Lưu mảng đáp án chọn, chuỗi điền khuyết, hoặc bài làm tự luận
    is_correct BOOLEAN NOT NULL DEFAULT false,
    feedback TEXT DEFAULT '', -- Đánh giá / Phản hồi chi tiết từ Giảng viên hoặc AI LLM-as-a-Judge
    rubric_scores JSONB DEFAULT NULL, -- Điểm chi tiết từng tiêu chí (khái niệm, lập luận, ví dụ)
    time_taken_seconds INT DEFAULT 0
);

CREATE INDEX idx_student_answers_result_id ON student_answers(result_id);

-- 10. Exam Drafts Table (Cơ chế chống mất bài thi - Heartbeat & Draft Persistence)
CREATE TABLE exam_drafts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    quiz_id UUID NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE,
    student_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    answers JSONB NOT NULL DEFAULT '[]',
    flags JSONB NOT NULL DEFAULT '[]',
    current_idx INT NOT NULL DEFAULT 0,
    elapsed_seconds INT NOT NULL DEFAULT 0,
    tab_switch_count INT NOT NULL DEFAULT 0,
    last_heartbeat TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_quiz_student_draft UNIQUE (quiz_id, student_id)
);

CREATE INDEX idx_exam_drafts_student_quiz ON exam_drafts(student_id, quiz_id);

-- 11. Adaptive Sessions Table (Phiên thi trắc nghiệm thích ứng - Computerized Adaptive Testing)
CREATE TABLE adaptive_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    quiz_id UUID NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE,
    student_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    current_theta NUMERIC NOT NULL DEFAULT 1200, -- Năng lực hiện tại (Elo / IRT)
    current_step INT NOT NULL DEFAULT 1,
    min_questions INT DEFAULT 8,
    max_questions INT DEFAULT 15,
    status VARCHAR(20) DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'completed', 'abandoned')),
    session_history JSONB DEFAULT '[]'::jsonb, -- Lịch sử các bước làm: [{ step, questionId, chosenAnswer, isCorrect, thetaBefore, thetaAfter, difficultyRating }]
    started_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP WITH TIME ZONE DEFAULT NULL
);

CREATE INDEX idx_adaptive_sessions_student_quiz ON adaptive_sessions(student_id, quiz_id);
CREATE INDEX idx_adaptive_sessions_status ON adaptive_sessions(status);

-- 12. Document Chunks Table (RAG Semantic Search & Vector Embeddings)
CREATE TABLE document_chunks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    document_name VARCHAR(255) NOT NULL,
    chunk_index INT NOT NULL,
    content TEXT NOT NULL,
    token_count INT DEFAULT 0,
    metadata JSONB DEFAULT '{}',
    embedding JSONB DEFAULT '[]', -- Vector embedding 768 chiều (hoặc pgvector khi kích hoạt)
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_doc_chunks_doc_name ON document_chunks(document_name);

-- 12. AI Generation Logs Table (Nhật ký sinh câu hỏi AI)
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

-- 14. Classrooms Table (Quản lý Lớp học)
CREATE TABLE IF NOT EXISTS classrooms (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(150) NOT NULL,
    code VARCHAR(50) UNIQUE NOT NULL,
    description TEXT DEFAULT '',
    teacher_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_classrooms_teacher_id ON classrooms(teacher_id);
CREATE INDEX IF NOT EXISTS idx_classrooms_code ON classrooms(code);

-- 15. Classroom Students Table (Sinh viên trong lớp)
CREATE TABLE IF NOT EXISTS classroom_students (
    classroom_id UUID NOT NULL REFERENCES classrooms(id) ON DELETE CASCADE,
    student_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    joined_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (classroom_id, student_id)
);

CREATE INDEX IF NOT EXISTS idx_class_students_student_id ON classroom_students(student_id);

-- 16. Audit Logs Table (Nhật ký kiểm toán hệ thống bắt buộc)
CREATE TABLE IF NOT EXISTS audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    user_name VARCHAR(150),
    user_role VARCHAR(20),
    action VARCHAR(100) NOT NULL,
    target_type VARCHAR(50) NOT NULL,
    target_id VARCHAR(100),
    details JSONB DEFAULT '{}',
    ip_address VARCHAR(50) DEFAULT '127.0.0.1',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_audit_logs_user_id ON audit_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_action ON audit_logs(action);
CREATE INDEX IF NOT EXISTS idx_audit_logs_created_at ON audit_logs(created_at DESC);

-- 17. System Settings Table (Cấu hình hệ thống & Ngưỡng gian lận mặc định)
CREATE TABLE IF NOT EXISTS system_settings (
    key VARCHAR(50) PRIMARY KEY,
    value JSONB NOT NULL,
    description TEXT,
    updated_by UUID REFERENCES users(id) ON DELETE SET NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO system_settings (key, value, description)
VALUES 
    ('max_cheat_threshold', '{"threshold": 3}'::jsonb, 'Số lần rời tab tối đa trước khi khóa đề và đình chỉ thi'),
    ('allow_teacher_score_edit', '{"allowed": true}'::jsonb, 'Cho phép giáo viên sửa điểm có ghi lý do')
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
CREATE TRIGGER trg_subjects_updated_at BEFORE UPDATE ON subjects FOR EACH ROW EXECUTE FUNCTION update_timestamp();
CREATE TRIGGER trg_topics_updated_at BEFORE UPDATE ON topics FOR EACH ROW EXECUTE FUNCTION update_timestamp();
CREATE TRIGGER trg_quizzes_updated_at BEFORE UPDATE ON quizzes FOR EACH ROW EXECUTE FUNCTION update_timestamp();
CREATE TRIGGER trg_questions_updated_at BEFORE UPDATE ON questions FOR EACH ROW EXECUTE FUNCTION update_timestamp();
