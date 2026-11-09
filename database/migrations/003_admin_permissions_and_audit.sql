-- ====================================================================
-- MIGRATION: 003_admin_permissions_and_audit.sql
-- Thêm các bảng và trường hỗ trợ Ma trận phân quyền Admin & Giáo viên:
-- 1. Classrooms & Classroom Students (Quản lý lớp học)
-- 2. Audit Logs (Nhật ký kiểm toán hệ thống bắt buộc cho Admin/GV)
-- 3. System Settings (Cấu hình ngưỡng gian lận mặc định, hệ thống)
-- 4. Bổ sung trường sửa điểm & hủy bài thi vào quiz_results
-- ====================================================================

-- 1. Bảng classrooms (Quản lý Lớp học)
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

-- 2. Bảng classroom_students (Sinh viên trong lớp)
CREATE TABLE IF NOT EXISTS classroom_students (
    classroom_id UUID NOT NULL REFERENCES classrooms(id) ON DELETE CASCADE,
    student_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    joined_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (classroom_id, student_id)
);

CREATE INDEX IF NOT EXISTS idx_class_students_student_id ON classroom_students(student_id);

-- 3. Bảng audit_logs (Nhật ký kiểm toán thao tác hệ thống)
CREATE TABLE IF NOT EXISTS audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    user_name VARCHAR(150),
    user_role VARCHAR(20),
    action VARCHAR(100) NOT NULL, -- e.g. 'UPDATE_SCORE', 'DELETE_QUIZ', 'INVALIDATE_RESULT', 'RESET_PASSWORD', 'CHANGE_ROLE', 'SET_THRESHOLD'
    target_type VARCHAR(50) NOT NULL, -- e.g. 'result', 'quiz', 'user', 'classroom', 'system'
    target_id VARCHAR(100),
    details JSONB DEFAULT '{}',
    ip_address VARCHAR(50) DEFAULT '127.0.0.1',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_audit_logs_user_id ON audit_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_action ON audit_logs(action);
CREATE INDEX IF NOT EXISTS idx_audit_logs_created_at ON audit_logs(created_at DESC);

-- 4. Bảng system_settings (Cấu hình hệ thống & Ngưỡng gian lận mặc định)
CREATE TABLE IF NOT EXISTS system_settings (
    key VARCHAR(50) PRIMARY KEY,
    value JSONB NOT NULL,
    description TEXT,
    updated_by UUID REFERENCES users(id) ON DELETE SET NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Khởi tạo cấu hình ngưỡng gian lận mặc định (3 lần)
INSERT INTO system_settings (key, value, description)
VALUES 
    ('max_cheat_threshold', '{"threshold": 3}'::jsonb, 'Số lần rời tab tối đa trước khi khóa đề và đình chỉ thi'),
    ('allow_teacher_score_edit', '{"allowed": true}'::jsonb, 'Cho phép giáo viên sửa điểm có ghi lý do')
ON CONFLICT (key) DO NOTHING;

-- 5. Cập nhật bảng quiz_results hỗ trợ sửa điểm & hủy bài thi do gian lận
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'quiz_results' AND column_name = 'is_disqualified') THEN
        ALTER TABLE quiz_results ADD COLUMN is_disqualified BOOLEAN NOT NULL DEFAULT false;
    END IF;

    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'quiz_results' AND column_name = 'disqualification_reason') THEN
        ALTER TABLE quiz_results ADD COLUMN disqualification_reason TEXT DEFAULT NULL;
    END IF;

    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'quiz_results' AND column_name = 'original_score') THEN
        ALTER TABLE quiz_results ADD COLUMN original_score INT DEFAULT NULL;
    END IF;

    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'quiz_results' AND column_name = 'score_adjustment_reason') THEN
        ALTER TABLE quiz_results ADD COLUMN score_adjustment_reason TEXT DEFAULT NULL;
    END IF;

    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'quiz_results' AND column_name = 'score_adjusted_by') THEN
        ALTER TABLE quiz_results ADD COLUMN score_adjusted_by UUID REFERENCES users(id) ON DELETE SET NULL;
    END IF;
END $$;
