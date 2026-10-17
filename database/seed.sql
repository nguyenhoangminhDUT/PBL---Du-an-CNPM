-- ====================================================================
-- PBL3: SEED DATA FOR DEMONSTRATION & TESTING
-- ====================================================================

-- 1. Insert Users (Password is '123456' hashed with bcrypt)
-- Hash: $2a$10$7v1aE9o65zZkJ5VlqG7V1.qD3X8Xp1jQ9s2p2M5G8s0Zk7h3q2N0W (or generated standard)
-- We insert with IDs so we can reference them directly in foreign keys:
INSERT INTO users (id, name, email, password_hash, role, avatar, status) VALUES
('11111111-1111-1111-1111-111111111111', 'Admin Quản Trị Viên', 'admin@pbl.edu.vn', '$2a$12$iOMSXDOqLyFMUl8C.U/mI.SSPYlER4Xre6FYnsquXupr6I28U2we6', 'admin', 'https://api.dicebear.com/7.x/bottts/svg?seed=admin', 'active'),
('22222222-2222-2222-2222-222222222222', 'TS. Nguyễn Văn Thầy', 'teacher@pbl.edu.vn', '$2a$12$iOMSXDOqLyFMUl8C.U/mI.SSPYlER4Xre6FYnsquXupr6I28U2we6', 'teacher', 'https://api.dicebear.com/7.x/bottts/svg?seed=teacher', 'active'),
('33333333-3333-3333-3333-333333333333', 'Sinh Viên Mẫu', 'student@pbl.edu.vn', '$2a$12$iOMSXDOqLyFMUl8C.U/mI.SSPYlER4Xre6FYnsquXupr6I28U2we6', 'student', 'https://api.dicebear.com/7.x/bottts/svg?seed=student', 'active'),
('44444444-4444-4444-4444-444444444444', 'Nguyễn Hoàng Minh', 'mn@gmail.com', '$2a$12$iOMSXDOqLyFMUl8C.U/mI.SSPYlER4Xre6FYnsquXupr6I28U2we6', 'teacher', 'https://api.dicebear.com/7.x/bottts/svg?seed=minh', 'active')
ON CONFLICT (email) DO NOTHING;

-- 2. Insert Subjects (Môn học)
INSERT INTO subjects (id, code, name, description) VALUES
('aaaa1111-aaaa-1111-aaaa-111111111111', 'CNPM01', 'Công Nghệ Phần Mềm', 'Môn học về quy trình phát triển, mô hình kiến trúc Clean Architecture, Design Patterns và quản lý dự án Agile/Scrum.'),
('bbbb2222-bbbb-2222-bbbb-222222222222', 'CSDL02', 'Hệ Quản Trị Cơ Sở Dữ Liệu', 'Thiết kế CSDL quan hệ, chuẩn hóa dữ liệu 1NF-3NF, tối ưu câu lệnh SQL trên PostgreSQL.')
ON CONFLICT (code) DO NOTHING;

-- 3. Insert Topics (Chương/Chủ đề)
INSERT INTO topics (id, subject_id, name, description) VALUES
('cccc1111-cccc-1111-cccc-111111111111', 'aaaa1111-aaaa-1111-aaaa-111111111111', 'Clean Architecture & Design Patterns', 'Kiến trúc phân lớp, Dependency Inversion, Repository Pattern, Factory Pattern.'),
('cccc2222-cccc-2222-cccc-222222222222', 'aaaa1111-aaaa-1111-aaaa-111111111111', 'Kiểm thử phần mềm & CI/CD', 'Unit Test, Integration Test, TDD và quy trình tự động hóa.'),
('dddd1111-dddd-1111-dddd-111111111111', 'bbbb2222-bbbb-2222-bbbb-222222222222', 'Tối ưu hóa câu truy vấn SQL', 'Index, B-Tree, Explain Analyze trên hệ quản trị PostgreSQL.')
ON CONFLICT DO NOTHING;

-- 4. Insert Quizzes
INSERT INTO quizzes (id, title, description, category, difficulty, subject_id, topic_id, created_by, is_published, total_attempts, average_score, time_limit_minutes) VALUES
('55555555-5555-5555-5555-555555555555', 'Kiến trúc Clean Architecture & Design Patterns', 'Bài kiểm tra đánh giá mức độ hiểu biết về Clean Architecture, nguyên lý SOLID và các mẫu thiết kế hướng đối tượng.', 'Software Engineering', 'medium', 'aaaa1111-aaaa-1111-aaaa-111111111111', 'cccc1111-cccc-1111-cccc-111111111111', '22222222-2222-2222-2222-222222222222', true, 1, 100.00, 15),
('66666666-6666-6666-6666-666666666666', 'Lập trình Web & RESTful API Cơ Bản', 'Tổng quan về giao thức HTTP, mã trạng thái (status code), bảo mật JWT và xác thực phân quyền RBAC.', 'Web Development', 'easy', 'aaaa1111-aaaa-1111-aaaa-111111111111', 'cccc1111-cccc-1111-cccc-111111111111', '22222222-2222-2222-2222-222222222222', true, 0, 0.00, 10)
ON CONFLICT DO NOTHING;

-- 5. Insert Questions for Quiz 1
INSERT INTO questions (id, quiz_id, topic_id, question_text, correct_answer_index, explanation, time_limit_seconds, difficulty, status, question_order) VALUES
('77771111-7777-1111-7777-111111111111', '55555555-5555-5555-5555-555555555555', 'cccc1111-cccc-1111-cccc-111111111111', 'Trong kiến trúc Clean Architecture của Robert C. Martin (Uncle Bob), nguyên lý Dependency Rule quy định điều gì?', 1, 'Theo Dependency Rule, mã nguồn ở các tầng bên trong (Domain, Use Cases) không được phụ thuộc hay biết bất cứ điều gì về các tầng bên ngoài (DB, Frameworks, UI).', 30, 'medium', 'APPROVED', 1),
('77772222-7777-1111-7777-222222222222', '55555555-5555-5555-5555-555555555555', 'cccc1111-cccc-1111-cccc-111111111111', 'Design Pattern nào thường được sử dụng ở tầng Infrastructure để trừu tượng hóa việc truy xuất cơ sở dữ liệu khỏi Business Logic?', 2, 'Repository Pattern đóng vai trò là một tập hợp trong bộ nhớ trừu tượng, che giấu các câu lệnh truy vấn SQL cụ thể khỏi Use Cases.', 30, 'easy', 'APPROVED', 2),
('77773333-7777-1111-7777-333333333333', '55555555-5555-5555-5555-555555555555', 'cccc1111-cccc-1111-cccc-111111111111', 'Chữ cái "D" trong bộ nguyên lý thiết kế SOLID đại diện cho nguyên lý nào?', 0, 'D đại diện cho Dependency Inversion Principle (DIP): Các module cấp cao không nên phụ thuộc vào module cấp thấp, cả hai nên phụ thuộc vào abstractions.', 30, 'medium', 'APPROVED', 3)
ON CONFLICT DO NOTHING;

-- 6. Insert Question Options
-- Options for Q1
INSERT INTO question_options (question_id, option_index, option_text, is_correct) VALUES
('77771111-7777-1111-7777-111111111111', 0, 'Tầng Domain phụ thuộc trực tiếp vào ORM và Driver cơ sở dữ liệu.', false),
('77771111-7777-1111-7777-111111111111', 1, 'Sự phụ thuộc mã nguồn chỉ được hướng vào trong (hướng về các tầng Core Domain).', true),
('77771111-7777-1111-7777-111111111111', 2, 'Mọi tầng đều phải gọi trực tiếp qua Controller.', false),
('77771111-7777-1111-7777-111111111111', 3, 'Giao diện UI có thể truy xuất trực tiếp bảng cơ sở dữ liệu.', false)
ON CONFLICT (question_id, option_index) DO NOTHING;

-- Options for Q2
INSERT INTO question_options (question_id, option_index, option_text, is_correct) VALUES
('77772222-7777-1111-7777-222222222222', 0, 'Observer Pattern', false),
('77772222-7777-1111-7777-222222222222', 1, 'Decorator Pattern', false),
('77772222-7777-1111-7777-222222222222', 2, 'Repository Pattern', true),
('77772222-7777-1111-7777-222222222222', 3, 'Command Pattern', false)
ON CONFLICT (question_id, option_index) DO NOTHING;

-- Options for Q3
INSERT INTO question_options (question_id, option_index, option_text, is_correct) VALUES
('77773333-7777-1111-7777-333333333333', 0, 'Dependency Inversion Principle', true),
('77773333-7777-1111-7777-333333333333', 1, 'Data Encapsulation Principle', false),
('77773333-7777-1111-7777-333333333333', 2, 'Domain Driven Design Principle', false),
('77773333-7777-1111-7777-333333333333', 3, 'Declarative Programming Principle', false)
ON CONFLICT (question_id, option_index) DO NOTHING;

-- 5b. Insert Questions for Quiz 2 (Web Development)
INSERT INTO questions (id, quiz_id, topic_id, question_text, correct_answer_index, explanation, time_limit_seconds, difficulty, status, question_order) VALUES
('66661111-6666-1111-6666-111111111111', '66666666-6666-6666-6666-666666666666', 'cccc1111-cccc-1111-cccc-111111111111', 'Mã trạng thái HTTP 201 (Created) thường được trả về khi nào?', 0, 'HTTP 201 Created được trả về khi một tài nguyên mới đã được tạo thành công trên máy chủ (thường sau phương thức POST).', 30, 'easy', 'APPROVED', 1),
('66662222-6666-1111-6666-222222222222', '66666666-6666-6666-6666-666666666666', 'cccc1111-cccc-1111-cccc-111111111111', 'Chuỗi mã thông báo JSON Web Token (JWT) bao gồm bao nhiêu phần chính được phân cách bằng dấu chấm (.)?', 1, 'JWT bao gồm 3 phần: Header (thuật toán), Payload (dữ liệu truyền tải) và Signature (chữ ký số xác thực).', 30, 'easy', 'APPROVED', 2)
ON CONFLICT DO NOTHING;

-- Options for Quiz 2 Q1
INSERT INTO question_options (question_id, option_index, option_text, is_correct) VALUES
('66661111-6666-1111-6666-111111111111', 0, 'Tài nguyên mới đã được tạo thành công trên máy chủ sau yêu cầu POST.', true),
('66661111-6666-1111-6666-111111111111', 1, 'Yêu cầu hợp lệ nhưng máy chủ không trả về nội dung (No Content).', false),
('66661111-6666-1111-6666-111111111111', 2, 'Yêu cầu bị từ chối do không có quyền truy cập (Forbidden).', false),
('66661111-6666-1111-6666-111111111111', 3, 'Tài nguyên được tìm thấy trong bộ nhớ đệm Cache.', false)
ON CONFLICT (question_id, option_index) DO NOTHING;

-- Options for Quiz 2 Q2
INSERT INTO question_options (question_id, option_index, option_text, is_correct) VALUES
('66662222-6666-1111-6666-222222222222', 0, '2 phần (Header và Payload)', false),
('66662222-6666-1111-6666-222222222222', 1, '3 phần (Header, Payload và Signature)', true),
('66662222-6666-1111-6666-222222222222', 2, '4 phần (Header, Body, Footer và Hash)', false),
('66662222-6666-1111-6666-222222222222', 3, '1 phần duy nhất đã được mã hóa Base64', false)
ON CONFLICT (question_id, option_index) DO NOTHING;

-- 7. Insert Sample Result / Attempt for Student
INSERT INTO quiz_results (id, quiz_id, student_id, score, total_questions, percentage, time_taken_seconds, completed_at) VALUES
('88881111-8888-1111-8888-111111111111', '55555555-5555-5555-5555-555555555555', '33333333-3333-3333-3333-333333333333', 3, 3, 100, 45, CURRENT_TIMESTAMP - INTERVAL '1 hour')
ON CONFLICT DO NOTHING;

INSERT INTO student_answers (result_id, question_id, question_index, selected_answer_index, is_correct, time_taken_seconds) VALUES
('88881111-8888-1111-8888-111111111111', '77771111-7777-1111-7777-111111111111', 0, 1, true, 15),
('88881111-8888-1111-8888-111111111111', '77772222-7777-1111-7777-222222222222', 1, 2, true, 14),
('88881111-8888-1111-8888-111111111111', '77773333-7777-1111-7777-333333333333', 2, 0, true, 16)
ON CONFLICT DO NOTHING;
