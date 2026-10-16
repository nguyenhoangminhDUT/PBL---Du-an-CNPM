-- ====================================================================
-- MIGRATION: 002_adaptive_testing.sql
-- Thêm các trường hỗ trợ Trắc nghiệm thích ứng (CAT) & Bảng adaptive_sessions
-- ====================================================================

DO $$
BEGIN
    -- 1. Cập nhật bảng quizzes
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'quizzes' AND column_name = 'is_adaptive') THEN
        ALTER TABLE quizzes ADD COLUMN is_adaptive BOOLEAN NOT NULL DEFAULT false;
    END IF;

    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'quizzes' AND column_name = 'min_questions') THEN
        ALTER TABLE quizzes ADD COLUMN min_questions INT DEFAULT 8;
    END IF;

    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'quizzes' AND column_name = 'max_questions') THEN
        ALTER TABLE quizzes ADD COLUMN max_questions INT DEFAULT 15;
    END IF;

    -- 2. Cập nhật bảng questions
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'questions' AND column_name = 'difficulty_rating') THEN
        ALTER TABLE questions ADD COLUMN difficulty_rating NUMERIC DEFAULT 1200;
    END IF;

    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'questions' AND column_name = 'times_served') THEN
        ALTER TABLE questions ADD COLUMN times_served INT DEFAULT 0;
    END IF;

    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'questions' AND column_name = 'times_correct') THEN
        ALTER TABLE questions ADD COLUMN times_correct INT DEFAULT 0;
    END IF;
END $$;

-- 3. Tạo bảng adaptive_sessions
CREATE TABLE IF NOT EXISTS adaptive_sessions (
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

CREATE INDEX IF NOT EXISTS idx_adaptive_sessions_student_quiz ON adaptive_sessions(student_id, quiz_id);
CREATE INDEX IF NOT EXISTS idx_adaptive_sessions_status ON adaptive_sessions(status);
