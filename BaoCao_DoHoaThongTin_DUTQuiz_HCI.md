# BÁO CÁO KIỂM TOÁN KIẾN TRÚC FRONTEND & TƯƠNG TÁC NGƯỜI – MÁY (HCI)
## CHUYÊN ĐỀ: ĐỒ HỌA THÔNG TIN (INFORMATION GRAPHICS) TRÊN HỆ THỐNG DUTQUIZ
*Căn cứ theo giáo trình Designing Interfaces (2nd Edition, 2010) – Jenifer Tidwell (Chương 7 & Chương 5) và Slide bài giảng DoHoaThongTin.pdf*

---

## LỜI MỞ ĐẦU & PHẠM VI KIỂM TOÁN
Báo cáo kiểm toán này được thực hiện dựa trên việc rà soát trực tiếp và đối chiếu 100% mã nguồn thực tế trong thư mục `frontend/src/` của nền tảng thi và ôn tập trực tuyến **DUTQuiz** (mã nguồn thực tế đang triển khai tại `https://pbl-du-an-cnpm.vercel.app/`).

Mục tiêu là đánh giá tính khoa học, chuẩn mực công thái học nhận thức (Cognitive Ergonomics) và mức độ tuân thủ các nguyên lý thiết kế **Đồ họa thông tin (Information Graphics)** được quy định bởi:
1. Giáo trình *Designing Interfaces: Patterns for Effective Interaction Design (2nd Edition, 2010)* – Tác giả **Jenifer Tidwell**:
   *   **Chương 5: *Lists of Things*** (trang 191 – 238): Bố cục danh sách, bảng dữ liệu và kỹ thuật duyệt mục.
   *   **Chương 7: *Showing Complex Data*** (trang 281 – 340): Biểu đồ, trực quan hóa dữ liệu và đồ họa tương tác.
   *   **Chương 11: *Visual Style and Aesthetics*** (trang 495 – 534): Đường nét (Hairlines) và phân phối độ tương phản.
2. Bài giảng *Đồ họa thông tin (DoHoaThongTin.pdf)* – Khoa Công nghệ Thông tin, Trường Đại học Bách khoa – Đại học Đà Nẵng (DUT).

---

# PHẦN 1: ĐỐI CHIẾU 5 VẤN ĐỀ CỐT LÕI CỦA ĐỒ HỌA THÔNG TIN TRÊN DUTQUIZ

Theo slide bài giảng `DoHoaThongTin.pdf` (Slide 4 – 14) và *Designing Interfaces* (Ch. 7, tr. 281 – 294), một hệ thống đồ họa thông tin tương tác hoàn chỉnh phải giải quyết triệt để 5 bài toán kiến trúc nền tảng. Dưới đây là cách DUTQuiz hiện thực hóa từng vấn đề trong mã nguồn:

```
+---------------------------------------------------------------------------------------------------+
|                            5 VẤN ĐỀ CỐT LÕI CỦA ĐỒ HỌA THÔNG TIN (HCI)                           |
+---------------------------------+---------------------------------+-------------------------------+
| 1. CHỌN MÔ HÌNH THỂ HIỆN        | 2. BIẾN TRỰC QUAN TIỀN CHÚ Ý    | 3. PHƯƠNG THỨC TÌM KIẾM DỮ LIỆU
| - Linear (Tiến trình bài thi)   | - Color hue (Xanh/Đỏ/Vàng/Tím)  | - Overview Plus Detail        |
| - Tabular (Gradebook, Proctor)  | - Brightness & Saturation       | - Scroll & Định vị mượt       |
| - Hierarchical (Lớp -> SV -> Đề)| - Size, Shape, Position         | - Mở/Đóng (Expand/Collapse)   |
+---------------------------------+---------------------------------+-------------------------------+
| 4. SẮP XẾP LẠI DỮ LIỆU          | 5. LỌC DỮ LIỆU TƯƠNG TÁC        |                               |
| - By date/time, Numerically     | - Dynamic Queries (Thời gian thực)                              |
| - Alphabetically, Category/Tag  | - Lọc đa chiều: từ khóa, môn học, độ khó, vi phạm gian lận      |
+---------------------------------+-----------------------------------------------------------------+
```

---

### 1. Chọn mô hình thể hiện dữ liệu (Slide 4–5)
Trong 6 nhóm mô hình dữ liệu cơ bản (*Linear, Tabular, Hierarchical, Network/Organic, Geographic/Spatial, Other*), DUTQuiz lựa chọn chính xác 3 mô hình phù hợp nhất với bản chất dữ liệu khảo thí học vụ:

*   **Linear (Tuyến tính):**
    *   Thanh tiến trình `ProgressBar` (`frontend/src/pages/PlayQuiz.jsx`, dòng 42–60) thể hiện bước làm bài lũy tiến theo tỷ lệ phần trăm `((current + 1) / total) * 100`.
    *   Biểu đồ cột lượt làm bài 7 ngày gần nhất `dashboard-activity-chart` (`frontend/src/pages/Dashboard.jsx`, dòng 290–300) thể hiện biến thiên thời gian tuyến tính $T_0 \rightarrow T_6$.
*   **Tabular (Dạng bảng):**
    *   **Sổ điểm quá trình (Gradebook)** (`frontend/src/pages/Classrooms.jsx`, dòng 1061–1123): Ma trận 2 chiều chuẩn mực với hàng ngang là Sinh viên (`row.student_code`, `row.name`), cột dọc là các Đề thi thành phần (`gradebookData.quizzes`) và cột tổng kết ĐTB Quá Trình.
    *   **Bảng giám sát phòng thi** (`frontend/src/pages/ProctoringMonitor.jsx`, dòng 443–520): Bảng dữ liệu đa thuộc tính hiển thị Thí sinh, Đề thi, Điểm số, Tình trạng vi phạm và Thời gian hoàn thành.
*   **Hierarchical (Phân cấp):**
    *   Cây quản trị học vụ 3 tầng: `Lớp học phần (Classroom)` $\rightarrow$ `Sinh viên ghi danh (Students) / Đề thi của lớp (Quizzes)` $\rightarrow$ `Chi tiết bài nộp & Điểm số (Submissions)` (`frontend/src/pages/Classrooms.jsx`, dòng 690–1130).
*   *(3 mô hình **Network/Organic**, **Geographic/Spatial**, **Other** không áp dụng do dữ liệu khảo thí và điểm học tập thuần túy mang tính định lượng cá nhân và quan hệ lớp học phần, không mang thuộc tính tọa độ bản đồ địa lý hay cấu trúc mạng đồ thị phức tạp).*

---

### 2. Các biến trực quan tiền chú ý — Preattentive Visual Variables (Slide 6–9)
DUTQuiz sử dụng có chọn lọc các biến trực quan từ hệ thống 8 biến (*Color hue, Color brightness, Color saturation, Position and alignment, Size, Shape, Orientation, Texture*):

*   **Color hue (Sắc độ màu):**
    *   *Xanh lục (`emerald-500` / `emerald-600`):* Chỉ thị Đúng, Đã trả lời, Trạng thái đạt ($\ge 80\%$), Hoạt động an toàn.
    *   *Đỏ (`rose-500` / `red-600`):* Chỉ thị Sai, Điểm dưới trung bình ($< 50\%$), Cảnh báo vi phạm rời tab / gian lận.
    *   *Hổ phách (`amber-400` / `amber-500`):* Câu hỏi được gắn cờ xem lại (`isFlagged`), Điểm trung bình khá, Cảnh báo sắp hết giờ làm bài.
    *   *Tím (`purple-600` / `indigo-500`):* Khảo thí thích ứng CAT (Computerized Adaptive Testing dựa trên mô hình Elo/IRT).
*   **Color brightness & saturation (Độ sáng & Độ bão hòa):**
    *   Mục chưa tương tác hoặc câu hỏi chưa làm mang sắc nhạt, độ bão hòa thấp (`bg-slate-100`, `opacity-80`).
    *   Mục đang chọn hoặc rê chuột tăng độ bão hòa và độ sáng để thu hút điểm nhìn (`opacity-100`, `bg-brand-600`, viền `ring-2`).
*   **Size (Kích thước):**
    *   Chiều cao cột biểu đồ 7 ngày biểu thị số lượng bài nộp qua thẻ `<i style={{ height: `${day.count ? Math.max(8, day.count / maxActivity * 100) : 3}%` }} />` (`frontend/src/pages/Dashboard.jsx`, dòng 295).
    *   Vạch Minimap trên `AnnotatedScrollbar.jsx` có kích thước cơ sở `w-5 h-1.5`, khi active được phóng to kích thước thành `w-7 h-2.5 scale-110` (`frontend/src/components/AnnotatedScrollbar.jsx`, dòng 141).
*   **Position & alignment (Vị trí & Căn lề):**
    *   Cột văn bản định danh (Họ tên, Mã SV, Tên đề) luôn căn trái (`text-left`) để mắt quét tự nhiên từ trái sang phải.
    *   Dữ liệu định lượng số (Điểm %, Số lần vi phạm, Thời gian thi, STT) luôn căn giữa hoặc căn phải (`text-center` / `text-right`) giúp so sánh hàng số dọc chính xác theo hàng chữ số thập phân.
*   **Shape (Hình dạng biểu tượng):**
    *   Phân loại trạng thái tức thì không phụ thuộc hoàn toàn vào màu sắc (hỗ trợ người mù màu theo chuẩn Tiếp cận Web WCAG): Icon `CheckCircle2` (Đúng), `XCircle` (Sai), `Flag` (Gắn cờ), `ShieldAlert` (Vi phạm rời tab) (`frontend/src/pages/Results.jsx`, dòng 598–600).
*   *(**Orientation (Góc xoay)** và **Texture (Vân bề mặt)** được chủ động không dùng để mã hóa số liệu nhằm tránh gây nhiễu thị giác trên giao diện bảng điểm và báo cáo nhiều con số).*

---

### 3. Phương thức người dùng tìm kiếm dữ liệu (Slide 9–12)
Hệ thống đáp ứng nguyên lý tương tác Shneiderman (*Overview first, zoom and filter, then details-on-demand*):

*   **Overview + Detail:** Đỉnh trang `Results.jsx` (dòng 268–334) hiển thị vòng điểm tổng quan `ScoreRing` kết hợp thanh Minimap `AnnotatedScrollbar.jsx` bên phải và danh sách câu hỏi chi tiết bên dưới.
*   **Scroll & Định vị mượt:** Dùng `scrollIntoView({ behavior: 'smooth', block: 'center' })` (`frontend/src/components/AnnotatedScrollbar.jsx`, dòng 62) giúp màn hình cuộn mượt đến đúng vị trí câu hỏi mà không làm mất phương hướng.
*   **Mở/đóng thành phần (Expand/Collapse):** State `expandAllExplanations` và `activeSocraticIdx` (`frontend/src/pages/Results.jsx`, dòng 75) cho phép người dùng mở rộng chi tiết giải thích hoặc trợ lý AI Socratic theo nhu cầu.
*   **Tìm kiếm văn bản đồng bộ:** Lọc tức thì theo từ khóa trên `QuizLibrary.jsx` (dòng 236–244) và `ProctoringMonitor.jsx` (dòng 137–143).

---

### 4. Sắp xếp lại dữ liệu — Rearranging (Slide 12–13)
Trong 8 tiêu chí sắp xếp của Slide 13, DUTQuiz triển khai 5 tiêu chí phục vụ trực tiếp việc học tập và giám sát thi cử:

*   **By date or time:** Mới nhất trước (`sortBy === 'newest'`, `frontend/src/pages/ProctoringMonitor.jsx`, dòng 174–176).
*   **Numerically:** Sắp xếp theo điểm cao $\rightarrow$ thấp (`score_desc`), điểm thấp $\rightarrow$ cao (`score_asc`), hoặc số lần vi phạm rời tab giảm dần (`violations_desc`).
*   **Alphabetically:** Sắp xếp danh sách sinh viên theo thứ tự họ tên tiếng Việt chuẩn Unicode (`localeCompare`, `QuizSubmissionsModal.jsx`, dòng 93).
*   **By category or tag:** Gom nhóm danh mục theo môn học (`category`) và loại đề (`quizType`).
*   **Popularity:** Phân loại và đề xuất các bài kiểm tra được quan tâm nhiều dựa trên lượt thi (`attemptCount`).

---

### 5. Lọc dữ liệu — Filtering (Slide 14)
*   **Lọc đa chiều không tải lại trang:** Triển khai trên `frontend/src/pages/QuizLibrary.jsx` (kết hợp đồng thời 4 tiêu chí: từ khóa tìm kiếm + danh mục môn học + độ khó + loại bài thi).
*   **Lọc trạng thái kết quả thi:** Trên `frontend/src/pages/Results.jsx` (lọc `Tất cả / Chỉ câu sai / Chỉ câu đúng`) đồng bộ trực tiếp với vạch hiển thị trên thanh Minimap `AnnotatedScrollbar`.

---

# PHẦN 2: PHÂN TÍCH CÁC PATTERN ĐỒ HỌA THÔNG TIN ÁP DỤNG TRONG MÃ NGUỒN

*(Mỗi pattern đều được phân tích theo 4 mục bắt buộc: **Là gì – Dùng để làm gì – Bản chất – Liên kết với pattern khác**).*

```mermaid
graph TD
    subgraph CorePatterns["CÁC PATTERN ĐỒ HỌA THÔNG TIN CỐT LÕI (JENIFER TIDWELL)"]
        OPD["1. Overview Plus Detail\n(Ch. 7, tr. 296)"]
        DT["2. Datatips\n(Ch. 7, tr. 299)"]
        DQ["3. Dynamic Queries\n(Ch. 7, tr. 308)"]
        DB["4. Data Brushing\n(Ch. 7, tr. 312)"]
        ST["5. Sortable Table\n(Ch. 7, tr. 320)"]
        HL["6. Hairlines & Hover Row\n(Ch. 11, tr. 513)"]
        SM["7. Tư duy Small Multiples\n(Ch. 7, tr. 331)"]
    end
    OPD <--> DT
    DQ --> ST
    DB <--> OPD
    HL --> ST
    SM -.-> OPD
```

---

### 1. Overview Plus Detail *(Livro Ch. 7, tr. 296 / Slide 16–17)*

*   **Pattern đó là gì:** Đặt một khung nhìn tổng quan thu nhỏ (*Overview*) ngay cạnh khung nhìn chi tiết (*Detail*) của cùng một tập dữ liệu lớn để người dùng luôn thấy bối cảnh toàn cục khi đang tương tác với một phần tử cụ thể.
*   **Dùng để làm gì:** Giải quyết tình trạng mất phương hướng khi sinh viên hoặc giảng viên rà soát các bài thi dài (từ 40 đến 303 câu hỏi) trên trang kết quả `frontend/src/pages/Results.jsx`. Giúp người dùng nhận diện ngay vùng nào sai nhiều mà không phải cuộn trang dò tìm thủ công.
*   **Bản chất của nó là gì:** Đồng bộ hóa hai tỷ lệ hiển thị cùng lúc thông qua một chỉ báo vị trí (*viewport indicator*).
    *   *Hiện thực trong code:* Thành phần `frontend/src/components/AnnotatedScrollbar.jsx` được neo cố định bên phải màn hình (`fixed right-3 top-28`). Toàn bộ câu hỏi được nén thành dải vạch màu (Xanh = Đúng, Đỏ = Sai).
    *   Hàm `handleScroll` (dòng 30–56) lắng nghe sự kiện cuộn trang `window.addEventListener('scroll')`, liên tục tính toán vị trí đỉnh của từng câu hỏi `el.offsetTop` để cập nhật vạch `activeIdx` tương ứng với câu hỏi đang nằm giữa màn hình.
*   **Liên kết với pattern khác:** `AnnotatedScrollbar` (Chương 3, tr. 124) chính là một biến thể 1 chiều gọn nhẹ của `Overview Plus Detail` dành cho danh sách dọc; trên DUTQuiz nó phối hợp chặt với **Datatips** (rê chuột xem trạng thái câu) và **Dynamic Queries** (bộ lọc câu sai đồng bộ cả trang chính lẫn Minimap).

---

### 2. Datatips *(Livro Ch. 7, tr. 299 / Slide 18–19)*

*   **Pattern đó là gì:** Hộp thông tin nổi xuất hiện ngay cạnh con trỏ khi người dùng rê chuột (*hover*) lên một phần tử dữ liệu đồ họa để cung cấp số liệu chi tiết mà không làm chật giao diện tổng quan.
*   **Dùng để làm gì:** Cho phép đọc chính xác số thứ tự câu hỏi và trạng thái trên các vạch siêu mảnh của `AnnotatedScrollbar.jsx` (dòng 153–161), số lượt nộp bài từng ngày trên biểu đồ cột `Dashboard.jsx` (dòng 292), và tên đề thi đầy đủ trên tiêu đề cột hẹp của sổ điểm `Classrooms.jsx` (dòng 1070).
*   **Bản chất của nó là gì:** Hiện thực hóa nguyên lý *Details-on-demand* không làm gián đoạn bố cục giao diện.
    *   *Hiện thực trong code:* Tại `frontend/src/components/AnnotatedScrollbar.jsx` (dòng 134–161), sự kiện `onMouseEnter` cập nhật state `hoveredIdx`, kích hoạt khung nổi gắn thuộc tính `pointer-events-none` (để không cản trở cú click chuột vào vạch) hiển thị: `Câu X: Đúng/Sai (Nhấn để tới)`.
*   **Liên kết với pattern khác:** Bổ trợ trực tiếp cho **Overview Plus Detail** và **Dashboard** (Chương 2, tr. 46); phân biệt rõ với *Tooltip* trợ giúp của mẫu **Multi-Level Help** (Chương 2, tr. 72 — dùng để giải thích chức năng nút bấm công cụ).

---

### 3. Dynamic Queries *(Livro Ch. 7, tr. 308 / Slide 21–22)*

*   **Pattern đó là gì:** Cung cấp các bộ điều khiển lọc tương tác (ô tìm kiếm, hộp chọn) ngay cạnh vùng dữ liệu để cập nhật kết quả hiển thị tức thì theo từng thao tác gõ hoặc chọn của người dùng mà không cần bấm nút gửi biểu mẫu (không reload trang).
*   **Dùng để làm gì:** Giúp người dùng thu hẹp nhanh tập dữ liệu lớn (kho 45+ đề thi tại `QuizLibrary.jsx`, danh sách bài nộp và vi phạm tại `ProctoringMonitor.jsx`, lịch sử làm bài tại `MyResults.jsx`, danh sách câu sai tại `Results.jsx`) với độ trễ phản hồi gần bằng 0 ($< 16\text{ms}$).
*   **Bản chất của nó là gì:** Thao tác trực tiếp (*direct manipulation*) kết hợp phản hồi thị giác tức thời.
    *   *Hiện thực trong code:* Tại `frontend/src/pages/QuizLibrary.jsx` (dòng 235–268), hook `useMemo` tự động tính toán lại mảng `filteredQuizzes` ngay khi một trong các state `searchTerm`, `selectedCategory`, `selectedDifficulty`, `selectedQuizType` thay đổi:
        ```javascript
        const filteredQuizzes = useMemo(() => {
          return quizzes.filter(q => {
            if (searchTerm && !matchQuery(q, searchTerm)) return false
            if (selectedCategory && q.category !== selectedCategory) return false
            if (selectedDifficulty && q.difficulty !== selectedDifficulty) return false
            if (selectedQuizType === 'exam' && (q.quizType === 'practice' || q.isAdaptive)) return false
            return true
          })
        }, [quizzes, searchTerm, selectedCategory, selectedDifficulty, selectedQuizType])
        ```
*   **Liên kết với pattern khác:** Đóng vai trò lớp lọc đầu vào trực tiếp cho **Sortable Table**, **Overview Plus Detail** (thu hẹp số vạch câu hỏi hiển thị trên Minimap) và danh sách thẻ **Grid of Equals** (Chương 4, tr. 149).

---

### 4. Data Brushing *(Livro Ch. 7, tr. 312 / Slide 23–24)*

*   **Pattern đó là gì:** Hiển thị đồng thời từ hai khung nhìn trở lên cho cùng một tập dữ liệu; khi người dùng chọn hoặc cập nhật phần tử ở khung nhìn này thì phần tử tương ứng ở khung nhìn kia lập tức được tô sáng và đồng bộ trạng thái.
*   **Dùng để làm gì:** Trong phòng thi `frontend/src/pages/PlayQuiz.jsx`, thí sinh cần vừa tập trung đọc và trả lời câu hỏi ở vùng trung tâm (*Center Stage*) vừa kiểm soát được bức tranh tổng thể về tiến độ và các câu đã gắn cờ ở bảng lưới câu hỏi bên cạnh (*Spatial Grid*).
*   **Bản chất của nó là gì:** Hai khung nhìn cùng lắng nghe chung một nguồn dữ liệu trạng thái (`answers` và `flagged`, dòng 932–965).
    *   *Hiện thực trong code:* Ngay khi thí sinh chọn một đáp án (A/B/C/D) hoặc bấm phím tắt gắn cờ (phím `F`), ô số câu tương ứng ở bảng lưới bên phải tự động chuyển sang nền xanh lục (`bg-emerald-50 border-emerald-400`, dòng 2027) hoặc hiển thị chấm tròn hổ phách cảnh báo (`bg-amber-400`) trong cùng một chu kỳ render của React.
*   **Liên kết với pattern khác:** Kế thừa tư duy **Alternative Views** (Chương 2, tr. 64) dưới hình thức hiển thị song song; đồng thời phối hợp với **Sequence Map** (Chương 3, tr. 118) và **Movable Panels** (Chương 4, tr. 168 — cho phép kéo thả bảng lưới câu hỏi trong phòng thi).

---

### 5. Sortable Table *(Livro Ch. 7, tr. 320 / Slide 29)*

*   **Pattern đó là gì:** Bảng dữ liệu đa cột cho phép người dùng sắp xếp lại thứ tự các hàng theo nhiều tiêu chí (số liệu tăng/giảm, thời gian hoặc thứ tự chữ cái).
*   **Dùng để làm gì:** Hỗ trợ giảng viên nhanh chóng gom nhóm các bài thi có số lần rời tab gian lận cao nhất lên đầu để xử lý, hoặc xếp loại sinh viên theo điểm từ cao xuống thấp tại `frontend/src/pages/ProctoringMonitor.jsx` (dòng 162–177) và `QuizSubmissionsModal.jsx` (dòng 86–95).
*   **Bản chất của nó là gì:** Thực hiện thuật toán sắp xếp đa thuộc tính phía client qua state `sortBy` (`violations_desc`, `score_desc`, `score_asc`, `newest` và `localeCompare` theo tên sinh viên).
    *   *Lưu ý kiến trúc khi báo cáo:* Trên DUTQuiz, bộ điều khiển sắp xếp được bố trí dạng dropdown/menu điều khiển ở thanh công cụ ngay phía trên bảng thay vì bắt sự kiện click trực tiếp lên tiêu đề `<th>`. Điều này giúp tối ưu hóa không gian hiển thị trên các màn hình có chiều ngang hẹp (laptop, tablet), tránh việc tiêu đề cột bị co hẹp chữ khi chèn icon mũi tên sắp xếp.
*   **Liên kết với pattern khác:** Phối hợp trực tiếp với **Dynamic Queries** (lọc dữ liệu trước rồi sắp xếp) và **Hairlines** (thay thế cho *Row Striping*).

---

### 6. Hairlines & Hover Row Highlight — Giải pháp thay thế có chủ đích cho *Row Striping* *(Row Striping: Ch. 5, tr. 220 / Slide 27–28; Hairlines: Ch. 11, tr. 513)*

*   **Pattern đó là gì:** `Row Striping` tô màu nền xen kẽ (ví dụ trắng – xám nhạt) giữa các hàng liên tiếp để dẫn mắt dò ngang. Tuy nhiên, trong *Designing Interfaces (2nd Ed., tr. xiv & tr. 220)* và câu hỏi *"Tại sao không dùng?"* ở Slide 28, Tidwell chỉ ra rằng với các bảng có số cột vừa phải hoặc chứa nhiều huy hiệu màu (badge trạng thái), việc tô sọc nền sẽ gây ô nhiễm thị giác (*visual noise*); giải pháp ưu việt hơn là sử dụng đường kẻ ngang siêu mảnh **Hairlines** (Chương 11, tr. 513) kết hợp hiệu ứng tô sáng hàng khi rê chuột.
*   **Dùng để làm gì:** Áp dụng trên toàn bộ các bảng của DUTQuiz (`frontend/src/pages/Classrooms.jsx`, dòng 1083; `frontend/src/pages/ProctoringMonitor.jsx`, dòng 454; `QuizSubmissionsModal.jsx`) để giữ nền bảng sáng sủa, không xung đột thị giác với các badge màu xanh/đỏ/vàng của điểm số và cảnh báo gian lận.
*   **Bản chất của nó là gì:** Dùng đường viền phân tách 1px có độ tương phản thấp (`divide-y divide-slate-100 dark:divide-white/5`) kết hợp với hiệu ứng phản hồi con trỏ (`hover:bg-slate-50/80 transition-colors`) giúp mắt người dùng dễ dàng bám theo từng hàng dữ liệu mà không cần sọc màu nền cố định.
*   **Liên kết với pattern khác:** Tạo lớp nền trực quan tĩnh cho **Sortable Table** và vận dụng nguyên lý **Few Hues, Many Values** (Chương 11, tr. 503) nhằm tiết chế bảng màu giao diện.

---

### 7. Hai pattern áp dụng ở mức độ *vận dụng tư duy / biến thể* (Cần phân định ranh giới rõ ràng)

*   **Vận dụng tư duy `Small Multiples` *(Ch. 7, tr. 331)*:**
    *   *Vị trí áp dụng:* Khối `Adaptive Trajectory Steps` (`frontend/src/pages/Results.jsx`, dòng 380–403).
    *   *Bản chất:* Chuỗi các bước làm bài trong phòng thi thích ứng CAT được biểu diễn thành một dãy thẻ nhỏ **đồng nhất cấu trúc và cùng thang đo** (`Bước #k`, `ĐÚNG/SAI`, giá trị năng lực $\theta$) giúp người học và giảng viên quan sát trực quan sự biến thiên và hội tụ năng lực qua từng bước thi.
    *   *Ranh giới phân định:* DUTQuiz **không** gán gượng `Small Multiples` cho lưới thẻ đề thi (đây là mẫu **Grid of Equals** – Chương 4, tr. 149 / **Thumbnail Grid** – Chương 5, tr. 210) hay 4 thẻ KPI trên Dashboard (do 4 thẻ này mang 4 đơn vị đo lường khác nhau, vi phạm nguyên tắc cùng thang đo của Small Multiples).
*   **Vận dụng một phần tinh thần `Data Spotlight` *(Ch. 7, tr. 303 / Slide 19–21)*:**
    *   *Vị trí áp dụng:* Thành phần `AnnotatedScrollbar.jsx` (dòng 63–66 và dòng 141–146).
    *   *Bản chất:* DUTQuiz hiện chưa có dạng biểu đồ đa đường dày đặc (*spaghetti chart*) cần làm mờ (*dim*) toàn bộ các đường xung quanh khi rê chuột; thay vào đó, hệ thống vận dụng tinh thần làm nổi bật tiêu điểm bằng cách: các vạch không được chọn có độ mờ nhẹ (`opacity-80`), khi rê chuột hoặc active thì tăng độ đậm (`opacity-100 scale-110`), đồng thời khi click nhảy tới câu hỏi thì phần tử đích được tạo hiệu ứng quầng sáng `ring-4 ring-brand-500` nhấp nháy trong 1.2 giây để thu hút ngay lập tức ánh nhìn của người dùng.

---

# PHẦN 3: CÁC PATTERN CHỦ ĐỘNG KHÔNG ÁP DỤNG & CƠ SỞ GIẢI TRÌNH HỘI ĐỒNG

Tổng cộng **7 pattern** trong danh sách các mẫu của Slide bài giảng và sách *Designing Interfaces* (Chương 5 & Chương 7) được DUTQuiz chủ động **không áp dụng** dựa trên các luận cứ khoa học về dữ liệu và công thái học nhận thức:

| Pattern không áp dụng | Vị trí sách (*Livro*) & Slide | Lý do kỹ thuật & Giải pháp thay thế khoa học trên DUTQuiz |
| :--- | :--- | :--- |
| **`Local Zooming`** | Ch. 7, tr. 316 / Slide 25–27 | DUTQuiz không nén hàng trăm điểm dữ liệu dày đặc lên cùng một biểu đồ nên không cần thấu kính phóng đại (*fisheye*). Thay vào đó, sự kết hợp giữa **Overview Plus Detail (`AnnotatedScrollbar`)** và **Datatips** cho phép xem chi tiết từng câu mà không làm biến dạng bố cục. *(Hiệu ứng `scale-[1.008]` trên nút đáp án chỉ là phản hồi vi tương tác - micro-interaction, không phải Local Zooming).* |
| **`Jump to Item`** | Ch. 5, tr. 228 / Slide 30–31 | Bản chất của *Jump to Item* là cơ chế **gõ ký tự từ bàn phím để con trỏ nhảy nhanh đến dòng khớp tên** (type-ahead) trên danh sách cố định. Trên nền tảng web thi cử, người dùng tìm kiếm đề thi theo nhiều tiêu chí (tên môn, mã PIN, mức độ khó) nên cơ chế **Dynamic Queries** (ô tìm kiếm + lọc đồng thời) mang lại hiệu quả vượt trội hơn. Thao tác click vào ô số câu hỏi trên bảng lưới thuộc về mẫu **Sequence Map / Annotated Scrollbar** (Chương 3), không phải Jump to Item. |
| **`Cascading Lists`** | Ch. 5, tr. 232 / Slide 31–32 | Danh sách nối tầng ngang đòi hỏi màn hình có chiều rộng lớn, dễ gây vỡ giao diện trên thiết bị di động của sinh viên. DUTQuiz thay thế bằng thanh điều hướng phân cấp **Breadcrumbs** (Chương 3, tr. 121) kết hợp với các tab chuyển phân hệ học vụ (**Module Tabs**) trong `Classrooms.jsx`. |
| **`Tree Table`** | Ch. 5, tr. 234 / Slide 33 | Dữ liệu sổ điểm đại học có cấu trúc quan hệ phẳng 2 chiều (`Sinh viên × Đề thi`), không chứa quan hệ cha-con đệ quy nhiều cấp. Việc ép thụt đầu dòng kiểu cây sẽ làm lệch căn gióng dọc của các cột điểm số; mô hình **Tabular Gradebook** phẳng đảm bảo tính chuẩn xác và thuận tiện khi xuất file bảng điểm (Excel/CSV). |
| **`Treemap`** | Ch. 7, tr. 336 / Slide 4, 15 | Mắt người ước lượng diện tích hình chữ nhật 2D kém chính xác hơn nhiều so với việc so sánh chiều dài đường thẳng 1D. Trong giáo dục, điểm số cần so sánh chính xác từng đơn vị phần trăm nên DUTQuiz sử dụng **thanh tiến độ ngang (Bar Progress)** tại `Dashboard.jsx` (dòng 272). |
| **`Multi-Y Graph`** | Ch. 7, tr. 328 / Slide 34 | Việc lồng ghép 2 trục tung khác thang đo (ví dụ: một trục là điểm số %, một trục là tham số năng lực $\theta$) trên cùng một hệ trục tọa độ rất dễ gây nhầm lẫn nhận thức cho người học. Hệ thống tách bạch thành chuỗi thẻ đồng dạng **Adaptive Trajectory Steps** (`Results.jsx`) hiển thị độc lập cả kết quả `ĐÚNG/SAI` và giá trị $\theta$. |
| **`Radial Table`** | Ch. 7, tr. 323 | Đồ thị/bảng theo tọa độ cực phù hợp cho việc thể hiện chu kỳ khép kín hoặc mạng quan hệ tròn, nhưng rất khó đọc và khó so sánh số liệu tuyệt đối so với hệ tọa độ Descartes. DUTQuiz chỉ sử dụng `ScoreRing` (vòng tròn tiến độ đơn trục 0–100%) để biểu thị tỷ lệ điểm tổng quan. |

---

# PHẦN 4: 3 LƯU Ý KHI DEMO TRỰC TIẾP TRÊN WEB `pbl-du-an-cnpm.vercel.app`

Khi trình bày và bảo vệ trước Hội đồng, việc thao tác trực tiếp trên trang web trực tuyến `https://pbl-du-an-cnpm.vercel.app/` cần chú ý 3 điểm sau để làm nổi bật các nguyên lý HCI:

1. **Khi demo `AnnotatedScrollbar` (`Overview Plus Detail` + `Datatips`):**
   *   Mở một bài làm có từ **10 câu trở lên** trên màn hình máy tính (`width >= 768px`, vì component có class responsive `hidden md:flex` để tối ưu cho thiết bị cầm tay).
   *   Rê chuột lên vạch màu đỏ/xanh để hiển thị hộp **Datatip** `Câu X: Sai ✕ (Nhấn để tới)`.
   *   Click vào vạch để chứng minh màn hình tự động cuộn mượt (`scrollIntoView`) kèm hiệu ứng quầng sáng `ring-4` nhấp nháy làm tiêu điểm.
   *   Bấm nút chuyển bộ lọc *Chỉ câu sai* để hội đồng quan sát thấy thanh Minimap tự động thu gọn số vạch đồng bộ với danh sách câu hỏi chính.
2. **Khi demo `Data Brushing` trên `PlayQuiz.jsx`:**
   *   Vào làm một bài thi bình thường (không phải bài CAT thích ứng).
   *   Chọn đáp án ở vùng câu hỏi trung tâm hoặc nhấn phím tắt **Gắn cờ (F)**: Hội đồng sẽ thấy ngay ô số tương ứng bên *Bảng Lưới Câu Hỏi* lập tức đổi màu nền sang xanh lục hoặc gắn chấm tròn hổ phách mà không có bất kỳ độ trễ nào.
3. **Khi demo `Sortable Table` trên `ProctoringMonitor.jsx`:**
   *   Chỉ rõ cho hội đồng menu chọn tiêu chí sắp xếp (`sortBy`: *Mới nhất, Vi phạm nhiều nhất, Điểm cao nhất, Điểm thấp nhất*) được đặt khoa học ở thanh công cụ phía trên bảng, kết hợp mượt mà với bộ lọc tìm kiếm tức thì `Dynamic Queries`.
