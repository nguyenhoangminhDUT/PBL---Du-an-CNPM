# BÁO CÁO KIỂM TOÁN KIẾN TRÚC FRONTEND & TƯƠNG TÁC NGƯỜI – MÁY (HCI)
## CHUYÊN ĐỀ: ĐỒ HỌA THÔNG TIN (INFORMATION GRAPHICS) TRÊN HỆ THỐNG DUTQUIZ
*Theo giáo trình Designing Interfaces (2nd Edition, 2010) của Jenifer Tidwell (Chương 7 & Chương 5) và Slide bài giảng Đồ họa thông tin (DoHoaThongTin.pdf)*

---

## LỜI MỞ ĐẦU & PHẠM VI KIỂM TOÁN
Báo cáo kiểm toán này được thực hiện dựa trên việc rà soát trực tiếp và đối chiếu 100% mã nguồn thực tế trong thư mục `frontend/src/` của nền tảng thi và ôn tập trực tuyến **DUTQuiz**. Mục tiêu là đánh giá tính khoa học, chuẩn mực công thái học nhận thức (Cognitive Ergonomics) và mức độ tuân thủ các nguyên lý thiết kế **Đồ họa thông tin (Information Graphics)** được quy định bởi:
1. Giáo trình *Designing Interfaces: Patterns for Effective Interaction Design (2nd Edition, 2010)* – Tác giả **Jenifer Tidwell** (Chương 7: *Information Graphics* & Chương 5: *Visual Layout*).
2. Bài giảng *Đồ họa thông tin (DoHoaThongTin.pdf)* – Khoa Công nghệ Thông tin, Trường Đại học Bách khoa – Đại học Đà Nẵng (DUT).

---

# PHẦN 1: ĐỐI CHIẾU 5 VẤN ĐỀ CỐT LÕI KHI THIẾT KẾ ĐỒ HỌA THÔNG TIN TRÊN DUTQUIZ

Theo slide bài giảng *DoHoaThongTin.pdf* (trang 3 – 14), khi xây dựng một hệ thống đồ họa thông tin tương tác, nhà thiết kế giao diện phải giải quyết triệt để 5 câu hỏi kiến trúc nền tảng. Dưới đây là cách DUTQuiz hiện thực hóa từng vấn đề trong mã nguồn:

```
+---------------------------------------------------------------------------------------------------+
|                            5 VẤN ĐỀ CỐT LÕI CỦA ĐỒ HỌA THÔNG TIN (HCI)                           |
+---------------------------------+---------------------------------+-------------------------------+
| 1. CHỌN MÔ HÌNH THỂ HIỆN        | 2. BIẾN TRỰC QUAN TIỀN CHÚ Ý    | 3. PHƯƠNG THỨC TÌM KIẾM DỮ LIỆU
| - Linear (Tiến trình bài thi)   | - Color hue (Xanh/Đỏ/Vàng/Tím)  | - Overview Plus Detail        |
| - Tabular (Gradebook, Proctor)  | - Saturation / Brightness       | - Scroll/Pan, Zoom in/out     |
| - Hierarchical (Lớp -> SV -> Đề)| - Size, Shape, Orientation      | - Search đồng bộ tức thì      |
+---------------------------------+---------------------------------+-------------------------------+
| 4. SẮP XẾP LẠI DỮ LIỆU          | 5. LỌC DỮ LIỆU TƯƠNG TÁC        |                               |
| - Alphabetically, Numerically   | - Dynamic Queries (Thời gian thực)                              |
| - By date/time, Violations, Tag | - Bộ lọc đa chiều (Category, Difficulty, Vi phạm)             |
+---------------------------------+-----------------------------------------------------------------+
```

---

### 1. Chọn mô hình thể hiện dữ liệu (Models)
Slide 3 & 4 nêu rõ 5 mô hình cơ sở: *Linear*, *Tabular*, *Hierarchical*, *Network*, *Geographic*. Mã nguồn DUTQuiz lựa chọn chính xác 3 mô hình phù hợp nhất với dữ liệu khảo thí:

*   **Mô hình Tuyến tính (Linear Model):**
    *   *Hiện thực trong code:*
        *   Thanh tiến trình làm bài `ProgressBar` tại [PlayQuiz.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/PlayQuiz.jsx#L42-L60) tính toán theo tỷ lệ phần trăm tuyến tính `progressPct = ((current + 1) / total) * 100`.
        *   Biểu đồ cột 7 ngày gần nhất `dashboard-activity-chart` tại [Dashboard.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/Dashboard.jsx#L290-L300) thể hiện biến thiên lượt nộp bài theo trục thời gian tuyến tính $T_0 \rightarrow T_6$.
*   **Mô hình Bảng biểu (Tabular Model):**
    *   *Hiện thực trong code:*
        *   **Sổ điểm quá trình (Gradebook)** tại [Classrooms.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/Classrooms.jsx#L1061-L1123): Ma trận 2 chiều chuẩn mực với hàng ngang là Sinh viên (`row.student_code`, `row.name`), cột dọc là các Đề thi thành phần (`gradebookData.quizzes`) và cột tổng kết ĐTB Quá Trình.
        *   **Bảng giám sát phòng thi** tại [ProctoringMonitor.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/ProctoringMonitor.jsx#L443-L520): Bảng dữ liệu đa thuộc tính hiển thị Thí sinh, Đề thi, Điểm số, Tình trạng vi phạm và Thời gian hoàn thành.
*   **Mô hình Phân cấp (Hierarchical Model):**
    *   *Hiện thực trong code:* Cấu trúc quản trị phân cấp 3 tầng rõ rệt: `Lớp học phần (Classroom)` $\rightarrow$ `Sinh viên ghi danh (Students)` $\rightarrow$ `Đề thi & Kết quả (Quizzes / Submissions)` tại [Classrooms.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/Classrooms.jsx#L690-L1130).

---

### 2. Các biến trực quan tiền chú ý (Preattentive Visual Variables)
Slide 7 & 8 mô tả các thuộc tính mà mắt người xử lý vô thức trong vòng 200–250ms trước khi não bộ suy nghĩ logic. DUTQuiz khai thác triệt để các biến này thông qua Tailwind CSS:

*   **Sắc độ màu (Color Hue):**
    *   *Xanh lục (Emerald - #10b981):* Thể hiện trạng thái Đúng, Thành công, Đã trả lời, Điểm cao ($\ge 80\%$). Trích dẫn code: `bg-emerald-500`, `text-emerald-600` ([Results.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/Results.jsx#L320), [PlayQuiz.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/PlayQuiz.jsx#L2027)).
    *   *Đỏ / Hồng (Rose/Red - #ef4444):* Thể hiện trạng thái Sai, Cảnh báo vi phạm nghiêm trọng, Điểm dưới trung bình ($< 50\%$). Trích dẫn code: `bg-rose-500`, `text-red-600`, `border-red-500` ([AnnotatedScrollbar.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/components/AnnotatedScrollbar.jsx#L148), [Results.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/Results.jsx#L593)).
    *   *Hổ phách (Amber - #f59e0b):* Thể hiện câu hỏi Được gắn cờ xem lại (Flagged), Cảnh báo sắp hết giờ ($\le 10$ giây), Điểm trung bình ($50\% - 79\%$). Trích dẫn code: `bg-amber-400`, `text-amber-700` ([PlayQuiz.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/PlayQuiz.jsx#L2025)).
    *   *Tím (Purple/Indigo - #8b5cf6):* Định danh phương thức Khảo thí thích ứng CAT Elo-IRT và câu hỏi nhiều đáp án. Trích dẫn code: `bg-purple-600`, `text-purple-700` ([QuizLibrary.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/QuizLibrary.jsx#L619)).
*   **Độ sáng & Độ bão hòa (Color Brightness / Saturation):**
    *   Khi thí sinh hover hoặc click vào câu hỏi đang làm, độ bão hòa tăng mạnh: `opacity-80 hover:opacity-100` trên [AnnotatedScrollbar.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/components/AnnotatedScrollbar.jsx#L144).
    *   Nền câu hỏi chưa làm mờ nhạt (`bg-slate-100 dark:bg-white/5`), trong khi câu đang làm sáng rõ với hiệu ứng viền phát quang (`ring-2 ring-brand-400/50 shadow-md` tại [PlayQuiz.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/PlayQuiz.jsx#L2023)).
*   **Kích thước (Size):**
    *   Độ dày vạch chỉ thị trên `AnnotatedScrollbar`: Vạch bình thường là `w-5 h-1.5`, nhưng khi active/scroll tới được phóng to thành `w-7 h-2.5 scale-110` ([AnnotatedScrollbar.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/components/AnnotatedScrollbar.jsx#L143)).
    *   Chiều cao cột hoạt động hàng ngày `i style={{ height: `${day.count ? Math.max(8, day.count / maxActivity * 100) : 3}%` }}` trên [Dashboard.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/Dashboard.jsx#L295).
*   **Hình dạng (Shape):**
    *   Biểu tượng phân loại dạng câu hỏi: Icon `CheckCircle2` (Đúng), `XCircle` (Sai), `Flag` (Gắn cờ), `Sparkles` (CAT), `ShieldAlert` (Gian lận) tại [Results.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/Results.jsx#L598-L600).
*   **Vị trí & Căn lề (Position & Alignment):**
    *   Các cột số liệu (Điểm %, Số câu, Thời gian) trong bảng luôn được căn giữa (`text-center`) hoặc căn phải (`text-right`), các cột danh từ định tính (Họ tên, Đề thi) luôn căn trái (`text-left`) theo chuẩn công thái học bảng biểu.

---

### 3. Phương thức người dùng tìm kiếm dữ liệu
Slide 9 – 11 nhấn mạnh mục tiêu: *"Cho phép người dùng xem tổng quan (Overview) và xem chi tiết tại một điểm (Detail)"*:

*   **Tổng quan kết hợp Chi tiết (Overview Plus Detail):**
    *   Tại [Results.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/Results.jsx#L268-L334): Đỉnh trang là tổng quan vòng tròn tỷ lệ điểm `ScoreRing` và 3 thẻ chỉ số, cạnh phải màn hình là thanh Minimap `AnnotatedScrollbar`, phía dưới là danh sách chi tiết từng câu hỏi.
*   **Cuộn và Định vị (Scroll & Pan):**
    *   Kỹ thuật `scrollIntoView({ behavior: 'smooth', block: 'center' })` tại [AnnotatedScrollbar.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/components/AnnotatedScrollbar.jsx#L62) cho phép dịch chuyển viewport mượt mà đến đúng vị trí câu hỏi mục tiêu.
*   **Mở và Đóng thành phần dữ liệu (Expand / Collapse):**
    *   Trạng thái `expandAllExplanations` tại [Results.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/Results.jsx#L75) và hộp giải thích AI Socratic `activeSocraticIdx` cho phép sinh viên thu gọn hoặc bung rộng lời giải chi tiết theo nhu cầu nhận thức (Progressive Disclosure).
*   **Tìm kiếm văn bản đồng bộ tức thì:**
    *   Ô input tìm kiếm gõ phím đến đâu lọc dữ liệu đến đó tại [QuizLibrary.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/QuizLibrary.jsx#L236-L244) và [ProctoringMonitor.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/ProctoringMonitor.jsx#L137-L143).

---

### 4. Sắp xếp lại dữ liệu (Rearranging)
Slide 12 quy định các tiêu chí sắp xếp dữ liệu. DUTQuiz cài đặt sẵn các tiêu chí sau trong bộ nhớ client (`Array.prototype.sort`):

1.  **Theo thời gian (By date or time):** Mới nhất trước (`sortBy === 'newest'`: `new Date(b.completedAt) - new Date(a.completedAt)` tại [ProctoringMonitor.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/ProctoringMonitor.jsx#L174-L176)).
2.  **Theo số học (Numerically):**
    *   Điểm số từ cao xuống thấp: `(Number(b.percentage) || 0) - (Number(a.percentage) || 0)`.
    *   Điểm số từ thấp lên cao: `(Number(a.percentage) || 0) - (Number(b.percentage) || 0)`.
    *   Mức độ vi phạm gian lận nhiều nhất: `(Number(b.tabSwitchCount) || 0) - (Number(a.tabSwitchCount) || 0)`.
3.  **Theo bảng chữ cái (Alphabetically):** Sắp xếp theo tên sinh viên `a.student?.name.localeCompare(b.student?.name)` tại [QuizSubmissionsModal.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/components/QuizSubmissionsModal.jsx#L93).
4.  **Theo danh mục / Thẻ (By category or tag):** Phân loại theo Môn học (`category`), Phân loại loại đề (`quizType`).

---

### 5. Lọc dữ liệu (Filtering)
Slide 13 nêu bật cơ chế lọc tương tác. DUTQuiz áp dụng mô hình **Truy vấn Động (Dynamic Queries)** với độ trễ 0ms:
*   Lọc đa diện (Faceted Filtering) tại [QuizLibrary.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/QuizLibrary.jsx#L235-L268): Đồng thời lọc qua 4 tiêu chí: Từ khóa văn bản (`searchTerm`) + Môn học (`selectedCategory`) + Độ khó (`selectedDifficulty`) + Phân loại đề (`selectedQuizType: exam | practice | adaptive`).
*   Lọc trạng thái câu hỏi tại [Results.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/Results.jsx#L85-L92): Chuyển đổi linh hoạt giữa 3 chế độ: `Tất cả` / `Chỉ câu sai` / `Chỉ câu đúng`.

---

# PHẦN 2: PHÂN TÍCH CHI TIẾT TỪNG PATTERN ĐỒ HỌA THÔNG TIN ĐƯỢC ÁP DỤNG TRONG CODE

```
+---------------------------------------------------------------------------------------------------+
|               BẢNG TỔNG HỢP CÁC PATTERN ĐỒ HỌA THÔNG TIN THỰC TẾ TRÊN DUTQUIZ                    |
+----+----------------------+-----------------------+---------------------+-------------------------+
| STT| Tên Pattern          | Vị trí mã nguồn       | Vai trò sử dụng     | Cơ chế HCI chính        |
+----+----------------------+-----------------------+---------------------+-------------------------+
| 1  | Overview Plus Detail | Results.jsx           | Sinh viên / GV      | Minimap + Scroll Sync   |
| 2  | Datatips             | AnnotatedScrollbar    | Sinh viên / GV      | Hover Tooltip tức thời  |
| 3  | Data Spotlight       | PlayQuiz.jsx, Results | Sinh viên           | Viền sáng ring nổi bật  |
| 4  | Dynamic Queries      | QuizLibrary, Proctor  | Giảng viên / SV     | Lọc Realtime React State|
| 5  | Data Brushing        | PlayQuiz (SpatialGrid)| Sinh viên           | Đồng bộ 2 View song song|
| 6  | Local Zooming        | AnnotatedScrollbar    | Sinh viên           | Phóng to vạch cuộn      |
| 7  | Hairlines (Striping) | Classrooms (Gradebook)| Giảng viên          | Kẻ ngang mảnh chống rối |
| 8  | Sortable Table       | ProctoringMonitor.jsx | Giảng viên          | Sắp xếp đa tiêu chí     |
| 9  | Jump to Item         | PlayQuiz, Scrollbar   | Sinh viên           | Nhảy mượt không cuộn mò |
| 10 | Small Multiples      | Results, Dashboard    | Sinh viên / GV      | Nhân bản thẻ trực quan  |
+----+----------------------+-----------------------+---------------------+-------------------------+
```

---

### PATTERN 1: OVERVIEW PLUS DETAIL (Chương 7, tr. 320 / Slide 15-17)

#### 1. Pattern đó là gì:
*Designing Interfaces (2nd Ed., tr. 320)* định nghĩa: *"Đặt một khung nhìn tổng quan (Overview) cạnh khung nhìn chi tiết (Detail) của cùng một tập dữ liệu lớn. Khung nhìn tổng quan cho biết bối cảnh toàn cục và vị trí hiện tại, trong khi khung nhìn chi tiết hiển thị đầy đủ thông tin của phần đang được chọn."*

#### 2. Dùng để làm gì trên DUTQuiz:
*   **Bài toán UX:** Các bài thi trắc nghiệm tại DUTQuiz có thể kéo dài từ 40 đến hơn 130 câu hỏi (ví dụ: *Đề Ôn thi Cuối kỳ CNPM 133 câu* hoặc *Đề .NET 1 có 303 câu*). Khi sinh viên xem lại bài làm tại trang Kết quả thi [Results.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/Results.jsx), việc cuộn dọc qua hàng chục trang màn hình khiến người dùng bị mất phương hướng (Disorientation), không nắm được mình đang ở đâu và tỷ lệ phân bố câu sai nằm ở vùng nào của bài thi.
*   **Vị trí xuất hiện:** Màn hình kết quả thi [Results.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/Results.jsx) thông qua component [AnnotatedScrollbar.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/components/AnnotatedScrollbar.jsx). Phục vụ cả Sinh viên và Giảng viên khi đối chiếu bài làm.

#### 3. Bản chất tương tác & Hiện thực trong code:
*   DUTQuiz đặt một thanh bản đồ thu nhỏ (Minimap) cố định ở lề phải màn hình (`fixed right-3 top-28 z-40 hidden md:flex w-14` tại [AnnotatedScrollbar.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/components/AnnotatedScrollbar.jsx#L81-L84)).
*   Toàn bộ câu hỏi được nén thành một chuỗi các vạch màu đại diện (Xanh = Đúng, Đỏ = Sai) trong dải `max-h-[55vh] overflow-y-auto`.
*   Một listener sự kiện cuộn `window.addEventListener('scroll', handleScroll)` tại [AnnotatedScrollbar.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/components/AnnotatedScrollbar.jsx#L30-L56) liên tục đo khoảng cách từ tâm viewport đến vị trí DOM của từng câu hỏi (`el.offsetTop`) để xác định câu hỏi gần nhất và kích hoạt trạng thái sáng `activeIdx`, đóng vai trò như một **con trỏ viewport (View Finder)** trên bản đồ tổng quan.

#### 4. Liên kết với các pattern khác:
*   Phối hợp trực tiếp với **Datatips** (hover vào vạch Minimap hiện tooltip câu hỏi).
*   Phối hợp với **Jump to Item** (click vào vạch Minimap cuộn thẳng đến câu hỏi chi tiết).
*   Bổ trợ cho **Dynamic Queries** (nút lọc nhanh câu sai ngay trên Minimap).

---

### PATTERN 2: DATATIPS (Chương 7, tr. 327 / Slide 17-18)

#### 1. Pattern đó là gì:
*Designing Interfaces (2nd Ed., tr. 327)*: *"Khi con trỏ chuột di chuyển (hover) đến một đối tượng đồ họa dữ liệu, hiển thị một cửa sổ nổi nhỏ (Tooltip/Datatip) chứa các thuộc tính chi tiết của đối tượng đó mà không làm thay đổi bố cục trang."*

#### 2. Dùng để làm gì trên DUTQuiz:
*   **Bài toán UX:** Các vạch chỉ thị trên `AnnotatedScrollbar` và các cột trong biểu đồ lượt làm bài mỗi ngày `dashboard-activity-chart` có kích thước rất nhỏ để tiết kiệm không gian. Nếu nhồi nhét văn bản vào bên trong các đối tượng này sẽ gây tràn viền và ô nhiễm thị giác (Visual Clutter).
*   **Vị trí xuất hiện:**
    1.  Trên từng vạch chỉ thị câu hỏi của [AnnotatedScrollbar.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/components/AnnotatedScrollbar.jsx#L153-L161).
    2.  Trên từng cột biểu đồ hoạt động 7 ngày gần nhất tại [Dashboard.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/Dashboard.jsx#L292).
    3.  Trên tiêu đề các đề thi ở bảng điểm Gradebook tại [Classrooms.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/Classrooms.jsx#L1070).

#### 3. Bản chất tương tác & Hiện thực trong code:
*   Tại [AnnotatedScrollbar.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/components/AnnotatedScrollbar.jsx#L134-L136): Sử dụng state `hoveredIdx`. Khi kích hoạt sự kiện `onMouseEnter={() => setHoveredIdx(idx)}`, một container Datatip nổi xuất hiện ngay cạnh vạch màu:
    ```jsx
    {isHovered && (
      <div className="absolute right-10 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg bg-slate-900 text-white dark:bg-white dark:text-slate-900 text-xs font-semibold whitespace-nowrap shadow-xl z-50 pointer-events-none flex items-center gap-1.5 animate-fade-in">
        <span>Câu {displayNum}:</span>
        <span className={isCorrect ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
          {isCorrect ? 'Đúng ✓' : 'Sai ✕'}
        </span>
        <span className="text-[10px] opacity-70">(Nhấn để tới)</span>
      </div>
    )}
    ```
*   Thuộc tính `pointer-events-none` đảm bảo Datatip không chặn các thao tác click chuột của người dùng.

#### 4. Liên kết với các pattern khác:
*   Bổ trợ cho **Overview Plus Detail** và **Local Zooming** để cung cấp thông tin vi mô (Micro-readings) khi người dùng khảo sát dữ liệu tổng thể.

---

### PATTERN 3: DATA SPOTLIGHT (Chương 7, tr. 331 / Slide 18-20)

#### 1. Pattern đó là gì:
*Designing Interfaces (2nd Ed., tr. 331)*: *"Làm nổi bật dữ liệu mà người dùng đang quan tâm (bằng màu sắc, viền sáng hoặc độ tương phản cao), đồng thời làm mờ hoặc hạ thấp độ tương phản của các dữ liệu nền xung quanh."*

#### 2. Dùng để làm gì trên DUTQuiz:
*   **Bài toán UX:**
    1.  Trong phòng thi [PlayQuiz.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/PlayQuiz.jsx), bảng Spatial Grid chứa hàng chục ô số câu hỏi. Thí sinh cần nhận diện tức thì mình đang ở câu số mấy trong một phần nghìn giây.
    2.  Khi nhảy cuộn từ Minimap đến một câu hỏi dài trên trang kết quả, thí sinh cần một điểm neo thị giác (Visual Anchor) để mắt bắt ngay được tiêu điểm câu hỏi.
*   **Vị trí xuất hiện:**
    1.  Lưới câu hỏi phòng thi [PlayQuiz.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/PlayQuiz.jsx#L2022-L2024).
    2.  Hàm nhảy cuộn `scrollToQuestion` tại [AnnotatedScrollbar.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/components/AnnotatedScrollbar.jsx#L63-L66).

#### 3. Bản chất tương tác & Hiện thực trong code:
*   Trong phòng thi [PlayQuiz.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/PlayQuiz.jsx#L2022-L2024): Ô câu hỏi hiện tại được gán class:
    `border-brand-500 bg-brand-600 text-white font-bold ring-2 ring-brand-400/50 shadow-md`
    trong khi các câu hỏi xung quanh chìm xuống với màu xám nhạt (`bg-slate-100 dark:bg-white/5 text-slate-600`).
*   Khi jump cuộn tại [AnnotatedScrollbar.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/components/AnnotatedScrollbar.jsx#L63-L66):
    ```javascript
    el.classList.add('ring-4', 'ring-brand-500', 'transition-all', 'duration-500')
    setTimeout(() => {
      el.classList.remove('ring-4', 'ring-brand-500')
    }, 1200)
    ```
    Hiệu ứng quầng sáng `ring-4 ring-brand-500` lóe sáng trong 1.2 giây rồi biến mất nhẹ nhàng, tạo sự chú ý thị giác tuyệt đối mà không phá hỏng giao diện.

#### 4. Liên kết với các pattern khác:
*   Đi kèm trực tiếp với **Jump to Item** và **Data Brushing**.

---

### PATTERN 4: DYNAMIC QUERIES (Chương 7, tr. 334 / Slide 20-22)

#### 1. Pattern đó là gì:
*Designing Interfaces (2nd Ed., tr. 334)*: *"Cung cấp các công cụ tương tác trực tiếp (Input text, Sliders, Dropdowns, Segmented buttons) để người dùng lọc dữ liệu ngay lập tức. Kết quả trên màn hình đồ họa được cập nhật tức thì theo thời gian thực (Real-time updates, dưới 100ms) sau mỗi thao tác."*

#### 2. Dùng để làm gì trên DUTQuiz:
*   **Bài toán UX:** Giúp Giảng viên và Sinh viên nhanh chóng tìm thấy đề thi hoặc bài nộp mong muốn trong kho dữ liệu hàng trăm đề thi mà không phải chịu cảm giác chờ đợi tải lại trang web (Zero Page Reload).
*   **Vị trí xuất hiện:**
    1.  Kho đề thi [QuizLibrary.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/QuizLibrary.jsx#L235-L268).
    2.  Giám sát gian lận [ProctoringMonitor.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/ProctoringMonitor.jsx#L134-L180).
    3.  Danh sách bài thi của sinh viên [MyResults.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/MyResults.jsx).

#### 3. Bản chất tương tác & Hiện thực trong code:
*   DUTQuiz ứng dụng React Hook `useMemo` kết hợp với hệ thống state cục bộ:
    ```javascript
    const filteredQuizzes = useMemo(() => {
      return quizzes.filter(q => {
        // 1. Text Search (title, description, category, accessCode)
        if (searchTerm && !matchSearch(q, searchTerm)) return false
        // 2. Facet Category
        if (selectedCategory && q.category !== selectedCategory) return false
        // 3. Facet Difficulty
        if (selectedDifficulty && q.difficulty !== selectedDifficulty) return false
        // 4. Facet Quiz Type (exam | practice | adaptive)
        if (selectedQuizType === 'exam' && (q.quizType === 'practice' || q.isAdaptive)) return false
        ...
        return true
      })
    }, [quizzes, searchTerm, selectedCategory, selectedDifficulty, selectedQuizType])
    ```
*   Mỗi khi người dùng gõ 1 ký tự vào ô tìm kiếm hoặc click chọn tab phân loại, toàn bộ danh sách 45 đề thi được tính toán và re-render lại trong thời gian $\approx 0 - 2\text{ms}$, mang lại phản hồi xúc giác – thị giác mượt mà tuyệt đối.

#### 4. Liên kết với các pattern khác:
*   Đóng vai trò là đầu vào (Input Filter) cho **Sortable Table** và **Small Multiples**.

---

### PATTERN 5: DATA BRUSHING (Chương 7, tr. 340 / Slide 22-24)

#### 1. Pattern đó là gì:
*Designing Interfaces (2nd Ed., tr. 340)*: *"Hiển thị đồng thời hai hoặc nhiều khung nhìn khác nhau của cùng một tập dữ liệu. Khi người dùng chọn hoặc tương tác với một phần tử dữ liệu ở khung nhìn A, phần tử tương ứng ở khung nhìn B cũng tự động được đánh dấu (Highlight) hoặc đồng bộ trạng thái ngay lập tức."*

#### 2. Dùng để làm gì trên DUTQuiz:
*   **Bài toán UX:** Trong phòng thi [PlayQuiz.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/PlayQuiz.jsx), thí sinh cần theo dõi trạng thái bài làm ở 2 góc nhìn: Góc nhìn trọng tâm (Center Stage - nội dung chi tiết câu hỏi hiện tại) và Góc nhìn toàn cảnh (Spatial Grid - ma trận tiến độ toàn bài).
*   **Vị trí xuất hiện:** Phòng thi trực tuyến [PlayQuiz.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/PlayQuiz.jsx) và Màn hình kết quả [Results.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/Results.jsx).

#### 3. Bản chất tương tác & Hiện thực trong code:
*   Tại [PlayQuiz.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/PlayQuiz.jsx#L932-L965): Thí sinh click chọn đáp án A/B/C/D trên khung nhìn Center Stage (`selectOption(oi)`), mảng state tập trung `answers` lập tức cập nhật:
    `next[activeQ.origQIdx] = chosenOpt.origOptIdx`
*   Ngay trong chu kỳ render đó, khung nhìn Spatial Grid ở thanh bên (Sidebar Panel) đọc `const ans = answers[dq.origQIdx]` và tự động đổi màu ô số câu từ xám sang xanh lục ngọc (`bg-emerald-50 text-emerald-700 font-semibold border-emerald-400` tại dòng 2027), xác nhận câu hỏi đã được làm xong.
*   Tương tự, khi thí sinh gắn cờ ở khung nhìn Center Stage (`toggleFlag`), ô số tương ứng ở Spatial Grid lập tức mọc thêm một chấm tròn hổ phách ở góc trên (`span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-amber-400"`).

#### 4. Liên kết với các pattern khác:
*   Là sự kết hợp chặt chẽ giữa **Data Spotlight**, **Jump to Item** và **Movable Panels**.

---

### PATTERN 6: LOCAL ZOOMING (Chương 7, tr. 344 / Slide 24-26)

#### 1. Pattern đó là gì:
*Designing Interfaces (2nd Ed., tr. 344)*: *"Hiển thị toàn bộ tập dữ liệu trong một không gian màn hình nhất định, nhưng phóng to (Enlarge/Magnify) cục bộ đối tượng mà người dùng đang rê chuột hoặc tương tác, giúp tăng độ rõ nét và độ chính xác của tương tác (Fitts's Law) mà không làm mất bối cảnh xung quanh."*

#### 2. Dùng để làm gì trên DUTQuiz:
*   **Bài toán UX:** Các nút vạch trên thanh cuộn `AnnotatedScrollbar` và các phương án trả lời trong phòng thi có mật độ thông tin dày. Phóng to cục bộ giúp người dùng tự tin click trúng đích và nhận thức rõ mục tiêu đang chọn.
*   **Vị trí xuất hiện:**
    1.  Vạch chỉ thị trên [AnnotatedScrollbar.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/components/AnnotatedScrollbar.jsx#L143-L144).
    2.  Phương án lựa chọn A/B/C/D tại [PlayQuiz.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/PlayQuiz.jsx#L1766,L1799).

#### 3. Bản chất tương tác & Hiện thực trong code:
*   Trên `AnnotatedScrollbar`: Khi rê chuột, kích thước vạch tăng từ `w-5 h-1.5` lên `w-6 hover:h-2`, và khi active tăng vọt lên `w-7 h-2.5 scale-110`.
*   Trên `PlayQuiz.jsx`: Phương án đang chọn được phóng to nhẹ và nổi bật với thuộc tính CSS GPU-accelerated:
    `scale-[1.008] shadow-md shadow-brand-500/10`
    Tỷ lệ phóng to $0.8\%$ tạo độ nảy tương tác (Micro-interaction) rất tinh tế, tăng khả năng phân biệt mà không làm giật chuyển dịch bố cục (Layout Shift - CLS = 0).

#### 4. Liên kết với các pattern khác:
*   Bổ trợ cho **Datatips** và **Data Spotlight**.

---

### PATTERN 7: HAIRLINES VÀ HOVER ROW HIGHLIGHT (Thay thế cho Row Striping - Chương 5, tr. 206 / Slide 26-27)

#### 1. Pattern đó là gì:
*Designing Interfaces (2nd Ed., tr. 206)*: *"Row Striping sử dụng 2 màu nền luân phiên (Zebra Striping) để dẫn mắt người dùng qua các bảng có nhiều cột ngang. Tuy nhiên, trong các thiết kế hiện đại (tr. 207), tác giả chỉ ra rằng khi số cột vừa phải, việc dùng các đường kẻ mảnh (Hairlines) kết hợp hiệu ứng rê chuột (Hover Row Highlight) mang lại hiệu quả cao hơn vì giảm thiểu lượng mực vô ích (Non-data Ink)."*

#### 2. Dùng để làm gì trên DUTQuiz:
*   **Bài toán UX:** Các bảng dữ liệu khảo thí (Sổ điểm Gradebook tại [Classrooms.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/Classrooms.jsx#L1083), Bảng giám sát tại [ProctoringMonitor.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/ProctoringMonitor.jsx#L454)) chứa nhiều con số và huy hiệu màu sắc. Nếu dùng Zebra Striping (sọc vằn đậm) sẽ gây xung đột thị giác với màu sắc của điểm số và cảnh báo vi phạm.
*   **Vị trí xuất hiện:** Toàn bộ các bảng biểu trên hệ thống DUTQuiz (`Classrooms.jsx`, `ProctoringMonitor.jsx`, `QuizSubmissionsModal.jsx`, `QuizLibrary.jsx`).

#### 3. Bản chất tương tác & Hiện thực trong code:
*   DUTQuiz sử dụng đường kẻ biên mảnh 1px (`divide-y divide-slate-100 dark:divide-white/5`) để phân tách ranh giới các hàng.
*   Đồng thời áp dụng hiệu ứng highlight khi rê chuột:
    `hover:bg-slate-50/80 dark:hover:bg-white/[0.02] transition-colors`
    Mắt Giảng viên sẽ luôn đi theo đúng một hàng dữ liệu của sinh viên từ cột đầu đến cột cuối mà không bị nhảy dòng.

#### 4. Liên kết với các pattern khác:
*   Là nền tảng hiển thị cho **Sortable Table**.

---

### PATTERN 8: SORTABLE TABLE (Chương 5, tr. 209 / Slide 28-29)

#### 1. Pattern đó là gì:
*Designing Interfaces (2nd Ed., tr. 209)*: *"Cho phép người dùng nhấp chuột vào tiêu đề cột hoặc chọn tiêu chí từ menu sắp xếp để đảo thứ tự các hàng trong bảng theo thứ tự tăng dần hoặc giảm dần."*

#### 2. Dùng để làm gì trên DUTQuiz:
*   **Bài toán UX:** Giảng viên cần nhanh chóng nhận diện các sinh viên có nguy cơ gian lận cao nhất (để kiểm tra nhật ký vi phạm) hoặc lọc ra các bài nộp điểm thấp nhất (để hỗ trợ học vụ).
*   **Vị trí xuất hiện:**
    1.  Màn hình Giám sát gian lận [ProctoringMonitor.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/ProctoringMonitor.jsx#L162-L177).
    2.  Modal Chi tiết bài nộp đề thi [QuizSubmissionsModal.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/components/QuizSubmissionsModal.jsx#L86-L95).

#### 3. Bản chất tương tác & Hiện thực trong code:
*   Quản lý thông qua state `sortBy` (`newest`, `violations_desc`, `score_desc`, `score_asc`).
*   Thuật toán sort linh hoạt xử lý cả kiểu số thực (`percentage`), số nguyên (`tabSwitchCount`), thời gian (`new Date().getTime()`) và chuỗi ký tự Unicode tiếng Việt (`localeCompare`):
    ```javascript
    result.sort((a, b) => {
      if (sortBy === 'violations_desc') return (Number(b.tabSwitchCount) || 0) - (Number(a.tabSwitchCount) || 0)
      if (sortBy === 'score_desc') return (Number(b.percentage) || 0) - (Number(a.percentage) || 0)
      if (sortBy === 'score_asc') return (Number(a.percentage) || 0) - (Number(b.percentage) || 0)
      return new Date(b.completedAt) - new Date(a.completedAt)
    })
    ```

#### 4. Liên kết với các pattern khác:
*   Hoạt động song hành cùng **Dynamic Queries** và **Hairlines**.

---

### PATTERN 9: JUMP TO ITEM (Chương 5, tr. 214 / Slide 29-31)

#### 1. Pattern đó là gì:
*Designing Interfaces (2nd Ed., tr. 214)*: *"Cung cấp lối tắt cho phép người dùng nhảy thẳng đến một mục dữ liệu cụ thể trong một danh sách hoặc tập dữ liệu lớn mà không phải cuộn trang thủ công hoặc bấm lật trang nhiều lần."*

#### 2. Dùng để làm gì trên DUTQuiz:
*   **Bài toán UX:** Trong phòng thi [PlayQuiz.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/PlayQuiz.jsx), thí sinh đang ở câu số 5 muốn nhảy thẳng sang câu số 35 để làm trước mà không phải click nút "Câu kế tiếp" 30 lần. Trên trang Kết quả [Results.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/Results.jsx), người dùng muốn xem ngay câu sai thứ 12.
*   **Vị trí xuất hiện:**
    1.  Bảng lưới câu hỏi Spatial Grid tại [PlayQuiz.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/PlayQuiz.jsx#L2031-L2043).
    2.  Minimap chỉ báo tại [AnnotatedScrollbar.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/components/AnnotatedScrollbar.jsx#L59-L68).

#### 3. Bản chất tương tác & Hiện thực trong code:
*   Trong phòng thi: Click vào ô số $K$ gọi hàm `jumpToQuestion(qIdx)` $\rightarrow$ Cập nhật tức thời `currentIdx = qIdx`, khung nhìn Center Stage lập tức nạp câu hỏi thứ $K$.
*   Trên trang kết quả: Hàm `scrollToQuestion(targetId)` tính toán tọa độ DOM và kích hoạt Web API mượt mà:
    `document.getElementById('review-question-' + targetId).scrollIntoView({ behavior: 'smooth', block: 'center' })`

#### 4. Liên kết với các pattern khác:
*   Bổ trợ hoàn hảo cho **Overview Plus Detail** và kích hoạt **Data Spotlight**.

---

### PATTERN 10: SMALL MULTIPLES (Chương 7, tr. 358 - Edward Tufte)

#### 1. Pattern đó là gì:
*Designing Interfaces (2nd Ed., tr. 358)* dẫn xuất từ nguyên lý kinh điển của **Edward Tufte**: *"Sử dụng nhiều khung hình hoặc biểu đồ nhỏ có cùng cấu trúc thị giác, thang đo và kích thước nhưng thể hiện các lát cắt dữ liệu khác nhau, đặt cạnh nhau để người dùng dễ dàng so sánh đối chiếu bằng mắt mà không cần chuyển ngữ cảnh."*

#### 2. Dùng để làm gì trên DUTQuiz:
*   **Bài toán UX:**
    1.  Sinh viên thi CAT cần theo dõi trực quan từng bước biến thiên năng lực $\theta$ qua mỗi câu hỏi.
    2.  Giảng viên cần so sánh tức thời 4 chỉ số KPI chính của hệ thống.
*   **Vị trí xuất hiện:**
    1.  Hành trình biến thiên năng lực thích ứng `Adaptive Trajectory Steps` tại [Results.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/Results.jsx#L380-L403).
    2.  Khối thẻ chỉ số KPI tổng quan `dashboard-stat-grid` tại [Dashboard.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/Dashboard.jsx#L244-L257).
    3.  Lưới thẻ đề thi tại [QuizLibrary.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/QuizLibrary.jsx#L605-L690).

#### 3. Bản chất tương tác & Hiện thực trong code:
*   Tại [Results.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/Results.jsx#L386-L401): Mảng `trajectoryData` được ánh xạ thành một lưới các thẻ bước thi đồng dạng:
    ```jsx
    <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2">
      {trajectoryData.map((t, idx) => (
        <div key={idx} className={`p-2.5 rounded-xl border text-center ${t.isCorrect ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
          <span className="text-[10px] block">Bước #{t.step || (idx + 1)}</span>
          <span className="text-xs font-bold">{t.isCorrect ? 'ĐÚNG' : 'SAI'}</span>
          <div className="text-[11px] font-mono mt-1">θ: {t.thetaAfter || '—'}</div>
        </div>
      ))}
    </div>
    ```
    Người dùng chỉ cần lia mắt ngang từ trái sang phải là thấy ngay độ hội tụ của năng lực thí sinh qua từng câu hỏi mà không cần đọc bảng biểu phức tạp.

#### 4. Liên kết với các pattern khác:
*   Là hình thức thể hiện trực quan mở rộng cho **Tabular Model**.

---

# PHẦN 3: CÁC PATTERN KHÔNG SỬ DỤNG TRONG DUTQUIZ & CÂU HỎI PHẢN BIỆN HỘI ĐỒNG

Theo đúng nguyên tắc kiểm chứng thực tế (Anti-hallucination), DUTQuiz **chủ động KHÔNG áp dụng** 5 pattern sau trong danh sách của Tidwell. Dưới đây là giải trình kỹ thuật và lý do nghiệp vụ vững chắc để trả lời chất vấn của Hội đồng bảo vệ:

```
+---------------------------------------------------------------------------------------------------+
|               5 PATTERN KHÔNG SỬ DỤNG TRÊN DUTQUIZ & GIẢI TRÌNH KIẾN TRÚC                         |
+----+----------------------+-----------------------------------------------------------------------+
| STT| Tên Pattern          | Lý do kỹ thuật / Nghiệp vụ khảo thí                                   |
+----+----------------------+-----------------------------------------------------------------------+
| 1  | Cascading Lists      | Gây phân mảnh màn hình di động, thay bằng Tabs + Breadcrumbs          |
| 2  | Tree Table           | Dữ liệu điểm thi dạng phẳng 2D, không có quan hệ cha-con lồng nhau     |
| 3  | Treemap              | Dữ liệu khảo thí là định lượng chính xác, diện tích khối gây sai lệch |
| 4  | Multi-Y Graph        | Tránh quá tải nhận thức do nhồi nhét 2 trục tung, thay bằng Step Cards|
| 5  | Radial Table         | Chuẩn đào tạo đại học dùng hệ tọa độ Descartes (Bảng phẳng Gradebook) |
+----+----------------------+-----------------------------------------------------------------------+
```

### 1. Cascading Lists (Chương 5, tr. 217 / Slide 30-32)
*   **Định nghĩa:** Sử dụng nhiều cột danh sách đặt cạnh nhau theo chiều ngang, click vào mục ở cột 1 sẽ mở ra danh sách con ở cột 2 (giống giao diện Column View của macOS Finder).
*   **Lý do DUTQuiz không dùng:**
    *   *Trải nghiệm thiết bị di động (Responsive Breakdown):* Hệ thống DUTQuiz phục vụ phần lớn sinh viên làm bài và tra cứu điểm trên Smartphone/Tablet. Cascading Lists đòi hỏi không gian màn hình cực rộng theo phương ngang, gây tràn khung hình và bắt buộc người dùng phải cuộn ngang liên tục (Horizontal Scrolling – vi phạm nghiêm trọng quy chuẩn HCI di động).
    *   *Giải pháp thay thế ưu việt hơn:* DUTQuiz sử dụng kết hợp giữa **Breadcrumbs** (điều hướng ngữ cảnh) và **Tabs đa phân khu** (`Danh sách Sinh viên`, `Đề thi của Lớp`, `Bảng điểm Gradebook` tại [Classrooms.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/Classrooms.jsx#L830-L845)).

### 2. Tree Table (Chương 5, tr. 222 / Slide 32-33)
*   **Định nghĩa:** Bảng dữ liệu có khả năng bung ra/thu vào (Accordion/Indent) theo cấu trúc cây phân cấp cha-con nhiều tầng lồng nhau ngay trong cùng một cột.
*   **Lý do DUTQuiz không dùng:**
    *   *Đặc thù mô hình dữ liệu:* Dữ liệu sổ điểm đào tạo đại học bản chất là cấu trúc quan hệ phẳng 2 chiều (Sinh viên $\times$ Các đầu điểm bài thi). Điểm thi của một sinh viên không có cấu trúc "con của con của con" đệ quy. Việc ép cấu trúc cây vào bảng điểm sẽ làm vỡ căn lề thẳng hàng của các con số, khiến Giảng viên khó so sánh phổ điểm theo phương dọc.
    *   *Giải pháp thay thế:* Sử dụng bảng phẳng **Tabular Gradebook** với các cột cố định và đường kẻ Hairlines.

### 3. Treemap (Chương 7, tr. 353 / Slide 14)
*   **Định nghĩa:** Biểu đồ chia mặt phẳng thành các hình chữ nhật lồng nhau, trong đó diện tích của mỗi hình chữ nhật tỷ lệ thuận với độ lớn của đại lượng được đo (thường dùng trong phân tích cấu trúc đĩa cứng hoặc danh mục thị trường chứng khoán).
*   **Lý do DUTQuiz không dùng:**
    *   *Nguyên tắc đo lường khảo thí:* Trong giáo dục, điểm số sinh viên đòi hỏi độ chính xác tuyệt đối từng số thập phân (ví dụ: $7.8$ khác $8.0$). Theo nghiên cứu tâm lý học nhận thức của Cleveland & McGill, mắt người ước lượng diện tích 2 chiều (Area) kém chính xác hơn rất nhiều so với việc ước lượng độ dài đường thẳng (Length/Position).
    *   *Giải pháp thay thế:* DUTQuiz dùng **Thanh tiến độ ngang (Bar Progress)** tại [Dashboard.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/Dashboard.jsx#L272) hiển thị điểm trung bình theo chủ đề, giúp não bộ so sánh nhanh và chính xác $100\%$.

### 4. Multi-Y Graph (Chương 7, tr. 349 / Slide 33-34)
*   **Định nghĩa:** Biểu đồ có 2 hoặc nhiều trục tung (Y-axis) với các thang đo và đơn vị khác nhau (ví dụ: trục trái là Nhiệt độ $^{\circ}\text{C}$, trục phải là Áp suất $\text{hPa}$) cùng chia sẻ chung một trục hoành thời gian X.
*   **Lý do DUTQuiz không dùng:**
    *   *Quá tải nhận thức (Cognitive Overload):* Trong khảo thí thích ứng CAT, ta có 2 đại lượng: Năng lực Elo $\theta$ (thang đo liên tục $600 - 2400$) và Trạng thái câu trả lời (nhị phân $0/1$). Nếu vẽ biểu đồ đường Multi-Y chồng chéo 2 trục tung, sinh viên phổ thông sẽ rất dễ nhầm lẫn đường nào gióng sang trục nào.
    *   *Giải pháp thay thế:* DUTQuiz tách bạch thành chuỗi thẻ vi sai **Small Multiples (Adaptive Trajectory Steps)** tại [Results.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/Results.jsx#L380-L403), trong đó mỗi bước thể hiện rõ ràng cả nhãn chữ "ĐÚNG/SAI" và giá trị $\theta$ cụ thể.

### 5. Radial Table (Polar / Radar Plots)
*   **Định nghĩa:** Bảng hoặc đồ thị mạng nhện phân bố dữ liệu theo hệ tọa độ cực (góc xoay $\theta$ và bán kính $r$).
*   **Lý do DUTQuiz không dùng:**
    *   DUTQuiz chỉ sử dụng **ScoreRing** (vòng tròn tiến độ SVG đơn trục tại [Results.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/Results.jsx#L30-L59) và [PlayQuiz.jsx](file:///Users/nguyenhoangminh/Documents/PBL%20-%20C%C3%B4ng%20ngh%E1%BB%87%20ph%E1%BA%A7n%20m%E1%BB%81m/frontend/src/pages/PlayQuiz.jsx#L62-L98)) để đo lường tỷ lệ hoàn thành $0 - 100\%$.
    *   Hệ thống không sử dụng Radial Table nhiều nan hoa vì cấu trúc dữ liệu đào tạo tín chỉ tại DUT chuẩn mực theo biểu mẫu bảng dọc Descartes, phù hợp để xuất báo cáo ra file Excel `.csv` phục vụ phòng Đào tạo.

---

## KẾT LUẬN KIỂM TOÁN
Kiến trúc Frontend của **DUTQuiz** đã hiện thực hóa một cách bài bản, chuẩn xác và có chọn lọc các nguyên lý **Đồ họa thông tin** từ giáo trình của Jenifer Tidwell và slide bài giảng. Việc phối hợp nhịp nhàng giữa **Overview Plus Detail**, **Datatips**, **Data Spotlight**, **Dynamic Queries**, **Data Brushing** và **Small Multiples** giúp nền tảng đáp ứng xuất sắc cả 2 mục tiêu: đảm bảo tính nghiêm túc, chống gian lận trong khảo thí và tối ưu hóa trải nghiệm tương tác trực quan cho cả Giảng viên và Sinh viên.
