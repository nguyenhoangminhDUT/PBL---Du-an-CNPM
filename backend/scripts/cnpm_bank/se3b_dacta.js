// Chuyên đề SE3B: Các kỹ thuật đặc tả phần mềm (Slide SE3b-Dac_ta_yeu_cau.pdf - TS. Lê Thị Mỹ Hạnh)
module.exports = [
  // ==================== HARD ====================
  {
    difficulty: 'hard',
    difficultyRating: 1690,
    questionText: 'Cho một Mạng Petri (Petri Net) có chuyển tiếp `T1` nối nhận từ 2 nút đầu vào `P1` (đang có 2 thẻ/token), `P2` (đang có 1 thẻ) và phát cung đầu ra tới 3 nút `P3` (đang có 0 thẻ), `P4` (đang có 1 thẻ), `P5` (đang có 0 thẻ). Mọi cung đều có trọng số mặc định bằng 1. Hỏi `T1` có được phép kích hoạt/vượt qua (Firing) không, và sau khi `T1` nổ 1 lần thì phân bố số thẻ `(P1, P2, P3, P4, P5)` bằng bao nhiêu?',
    options: [
      'Không nổ được vì tổng số nút vào (2) khác tổng số nút ra (3).',
      'Nổ được; sau khi `T1` nổ, trạng thái thẻ là `(P1=1, P2=0, P3=1, P4=2, P5=1)` (tổng số thẻ toàn mạng tăng từ 4 lên 5 thẻ).',
      'Nổ được; sau khi `T1` nổ, toàn bộ thẻ ở `P1, P2` dồn sang `P3` nên trạng thái là `(0, 0, 3, 1, 0)`.',
      'Nổ được; nhưng sau khi nổ lần 1 thì `T1` vẫn tiếp tục nổ ngay được lần 2 mà không cần thêm thẻ vào `P2`.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi & Công thức giải bài tập Mạng Petri (Slide SE3b - Carl Adam Petri 1962):
1. Quy tắc kích hoạt (Enabling rule): Chuyển tiếp \`T\` được kích hoạt khi và chỉ khi TẤT CẢ các nút đầu vào (Input Places) của \`T\` đều có ít nhất 1 thẻ (với cung đơn). Ở đây \`P1=2 ≥ 1\` và \`P2=1 ≥ 1\` -> \`T1\` ĐƯỢC KÍCH HOẠT!
2. Quy tắc vượt qua / nổ (Firing rule): Khi \`T\` nổ:
   - TRỪ đi 1 thẻ ở MỖI nút đầu vào: \`P1: 2 - 1 = 1\`, \`P2: 1 - 1 = 0\`.
   - CỘNG thêm 1 thẻ vào MỖI nút đầu ra: \`P3: 0 + 1 = 1\`, \`P4: 1 + 1 = 2\`, \`P5: 0 + 1 = 1\`.
👉 Kết quả mới: \`(1, 0, 1, 2, 1)\`! (Lúc này \`P2=0\` nên \`T1\` không thể nổ tiếp lần 2).
⚠️ BẪY KINH ĐIỂN TRONG ĐỀ THI: Tổng số thẻ trong Mạng Petri KHÔNG bảo toàn (ở đây từ 4 tăng lên 5 thẻ) vì một chuyển tiếp sinh song song (Fork) tạo thẻ đồng thời cho mọi nhánh ra!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1670,
    questionText: 'Xét đoạn đặc tả đại số Kiểu dữ liệu trừu tượng `ADT Stack` theo đúng cú pháp bài giảng SE3b của TS. Lê Thị Mỹ Hạnh:\n```text\nsort Stack\nimports Integer, Boolean\noperations\n  New : -> Stack\n  Push : Stack x Integer -> Stack\n  Pop : Stack -> Stack\n  Top : Stack -> Integer\n  IsEmpty : Stack -> Boolean\nprecondition\n  Pop(s) is-defined-ifonlyif not(IsEmpty(s))\n  Top(s) is-defined-ifonlyif not(IsEmpty(s))\naxioms\n  IsEmpty(New()) = true\n  IsEmpty(Push(s, x)) = false\n  Pop(Push(s, x)) = s\n  Top(Push(s, x)) = x\nwith s : Stack; x : Integer\n```\nDựa hoàn toàn vào các tiên đề (`axioms`) và điều kiện xác định (`precondition`) trên, kết quả rút gọn của biểu thức `Top(Pop(Push(Push(New(), 10), 25)))` và `Pop(Pop(Push(New(), 7)))` lần lượt là gì?',
    options: [
      'Kết quả lần lượt là `25` và `New()`.',
      'Kết quả lần lượt là `10` và Không xác định (Vi phạm `precondition` vì `Pop(New())` có `IsEmpty(New()) = true`).',
      'Kết quả lần lượt là `10` và `0`.',
      'Cả hai biểu thức đều không xác định.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Cách giải từng bước bằng phép thế Tiên đề ADT (Slide SE3b - Kiểu dữ liệu trừu tượng):
1. Biểu thức 1: \`Top(Pop(Push(Push(New(), 10), 25)))\`
   - Đặt \`s1 = Push(New(), 10)\`. Biểu thức trong là \`Pop(Push(s1, 25))\`.
   - Áp dụng tiên đề 3 \`Pop(Push(s, x)) = s\` -> rút gọn thành \`s1 = Push(New(), 10)\`.
   - Thay vào ngoài: \`Top(Push(New(), 10))\`.
   - Áp dụng tiên đề 4 \`Top(Push(s, x)) = x\` -> kết quả bằng \`10\`!
2. Biểu thức 2: \`Pop(Pop(Push(New(), 7)))\`
   - Trong ngoặc: \`Pop(Push(New(), 7)) = New()\` (theo tiên đề 3).
   - Thay ra ngoài còn: \`Pop(New())\`.
   - Kiểm tra \`precondition\`: \`Pop(s)\` chỉ xác định khi \`not(IsEmpty(s))\`, nhưng tiên đề 1 cho \`IsEmpty(New()) = true\` -> \`not(true) = false\` -> VI PHẠM ĐIỀU KIỆN TIÊN QUYẾT (Không xác định)!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1650,
    questionText: 'Trong Biểu đồ luồng dữ liệu (DFD - Data Flow Diagram), theo quy tắc cú pháp nghiêm ngặt của bài giảng SE3b, nhóm các luồng kết nối trực tiếp nào sau đây ĐỀU BỊ CẤM (Bất hợp lệ) trên mọi mức DFD?',
    options: [
      'Tác nhân ngoài → Chức năng xử lý (Process) và Chức năng xử lý → Kho dữ liệu (Data Store).',
      '(1) Tác nhân ngoài nối trực tiếp tới Tác nhân ngoài, (2) Tác nhân ngoài nối trực tiếp đọc/ghi Kho dữ liệu mà không qua Chức năng xử lý, và (3) Kho dữ liệu tự chảy dữ liệu trực tiếp sang Kho dữ liệu khác mà không có Chức năng xử lý ở giữa.',
      'Chức năng xử lý A truyền luồng dữ liệu trực tiếp sang Chức năng xử lý B.',
      'Kho dữ liệu truyền dữ liệu vào Chức năng xử lý để tính toán báo cáo.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Quy tắc VÀNG bắt lỗi sơ đồ DFD trong đề thi (Slide SE3b - Luật vẽ DFD):
Chỉ có Chức năng / Tiến trình xử lý (Process — hình tròn hoặc chữ nhật bo góc) mới là thực thể chủ động biến đổi và vận chuyển dữ liệu bên trong hệ thống! Do đó 3 kết nối trực tiếp TUYỆT ĐỐI BỊ CẤM:
❌ Tác nhân ngoài (External Entity)  ↔  Tác nhân ngoài (hệ thống không kiểm soát giao tiếp ngoài biên)
❌ Tác nhân ngoài (External Entity)  ↔  Kho dữ liệu (Data Store) (tác nhân ngoài không được thọc thẳng vào DB không qua xử lý!)
❌ Kho dữ liệu (Data Store)          ↔  Kho dữ liệu (Data Store) (2 kho thụ động không thể tự chép dữ liệu cho nhau!)
✅ Mọi luồng dữ liệu hợp lệ BẮT BUỘC phải có ít nhất một đầu là Process!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1630,
    questionText: 'Khi phân rã Biểu đồ luồng dữ liệu (DFD) từ Mức 0 (Sơ đồ ngữ cảnh) xuống Mức 1 và từ một tiến trình `P2` ở Mức 1 xuống Mức 2, nguyên tắc "Bảo toàn / Cân bằng luồng dữ liệu" (DFD Balancing) và hai lỗi "Hố đen (Black Hole) / Phép màu (Miracle)" được hiểu như thế nào?',
    options: [
      'Càng xuống mức thấp hơn thì càng được tự do thêm mới các tác nhân ngoài và xóa bớt luồng dữ liệu vào/ra của tiến trình cha.',
      'Bảo toàn luồng nghĩa là tổng các luồng dữ liệu đi vào và đi ra khỏi bản phân rã chi tiết Mức con PHẢI KHỚP CHÍNH XÁC với các luồng vào/ra của tiến trình cha ở mức ngay trên nó; tiến trình chỉ có luồng vào mà không có luồng ra là lỗi Hố đen (Black Hole), còn không có luồng vào mà tự sinh luồng ra là lỗi Phép màu (Miracle).',
      'Mỗi tiến trình trong DFD bắt buộc phải có đúng 1 luồng vào và 1 luồng ra.',
      'DFD Mức 0 phải vẽ đầy đủ tất cả các Kho dữ liệu nội bộ của hệ thống.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Phân rã DFD & Kiểm tra cân bằng - SE3b):
1. DFD Mức 0 (Context Diagram): Coi toàn bộ hệ thống là 1 Process duy nhất giao tiếp với các Tác nhân ngoài (KHÔNG vẽ Kho dữ liệu nội bộ ở Mức 0!).
2. Luật bảo toàn (Balancing): Khi nổ Process \`P\` thành các Process con \`P.1, P.2, ...\`, mọi luồng dữ liệu vào/ra \`P\` phải xuất hiện bảo toàn ở biên của sơ đồ con!
3. Ba lỗi logic kinh điển trên DFD:
   - Black Hole (Hố đen): Process có dữ liệu vào nhưng KHÔNG có dữ liệu ra.
   - Miracle / Spontaneous Generation (Phép màu): Process KHÔNG có đầu vào mà tự xuất đầu ra.
   - Gray Hole (Lỗ xám): Dữ liệu đầu vào không đủ thông tin để tạo ra dữ liệu đầu ra.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1610,
    questionText: 'Trong Từ điển dữ liệu (Data Dictionary) đi kèm DFD, một mục dữ liệu `KhachHang` được đặc tả bằng ký pháp BNF mở rộng như sau:\n```text\nKhachHang = MaKH + HoTen + (SoDienThoai) + [ CaNhan | DoanhNghiep ] + { DiaChiGiaoHang }1..3\n```\nÝ nghĩa chính xác của các ký hiệu `+`, `( )`, `[ | ]` và `{ }1..3` trong biểu thức đặc tả trên là gì?',
    options: [
      '`+` là phép cộng số học, `( )` là ưu tiên nhân chia, `[ | ]` là mảng một chiều, `{ }` là chú thích.',
      '`KhachHang` bao gồm (`=`) nối tiếp (`+`): `MaKH` VÀ `HoTen`, kèm `SoDienThoai` là thành phần TÙY CHỌN (có hoặc không `( )`), chọn ĐÚNG MỘT trong hai loại `CaNhan` HOẶC `DoanhNghiep` (`[ | ]`), và lặp lại từ 1 đến 3 `DiaChiGiaoHang` (`{ }1..3`).',
      '`SoDienThoai` là bắt buộc, còn `MaKH` và `HoTen` là tùy chọn.',
      '`KhachHang` đồng thời vừa là `CaNhan` vừa là `DoanhNghiep` và có đúng 1 địa chỉ.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Bảng ký pháp BNF trong Từ điển dữ liệu bắt buộc nhớ khi thi SE3b:
• \`=\` : Được định nghĩa là / Bao gồm (is composed of)
• \`+\` : Và / Nối kết tuần tự (AND / concatenation)
• \`( X )\` : Tùy chọn — xuất hiện 0 hoặc 1 lần (Optional)
• \`[ A | B ]\` : Lựa chọn — chọn đúng 1 trong các phương án phân cách bởi dấu \`|\` (Either/Or)
• \`{ X }m..n\` : Lặp lại phần tử \`X\` tối thiểu \`m\` lần và tối đa \`n\` lần (Iteration)
• \`* ... *\` : Lời giải thích / Chú thích (Comment).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1590,
    questionText: 'Một lập trình viên viết đặc tả hình thức Tiền điều kiện / Hậu điều kiện (`Pre-condition / Post-condition`) bằng logic vị từ cho thủ tục sắp xếp mảng tăng dần `Sort(A, n)` (với `n >= 1`) như sau:\n```text\nPre:  n >= 1\nPost: ∀i ∈ [1..n-1] : A[i] <= A[i+1]\n```\nTại sao đặc tả Hậu điều kiện (`Post`) trên vẫn CHƯA ĐẦY ĐỦ (bị hổng nghiêm trọng) dù đảm bảo mảng đầu ra tăng dần?',
    options: [
      'Vì ký hiệu `<=` không được phép dùng trong logic vị từ.',
      'Vì nếu một hàm xóa sạch dữ liệu gốc rồi gán tất cả phần tử `A[1] = A[2] = ... = A[n] = 0` thì vẫn thỏa mãn `A[i] <= A[i+1]`! Hậu điều kiện bắt buộc phải bổ sung thêm mệnh đề: mảng `A` sau khi chạy phải là một HOÁN VỊ (`Permutation`) bảo toàn đúng các phần tử của mảng gốc `A_old` ban đầu.',
      'Vì Tiền điều kiện phải yêu cầu mảng `A` đã được sắp xếp sẵn trước khi gọi `Sort`.',
      'Vì đặc tả hình thức bắt buộc phải viết mã vòng lặp `for` lồng nhau.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Bài học kinh điển trong Slide SE3b (Đặc tả Pre/Post-condition bằng logic vị từ):
Nếu chỉ ghi \`Post: ∀i ∈ [1..n-1], A[i] <= A[i+1]\`, một chương trình gian lận gán toàn số \`0\` vào mảng cũng vượt qua đặc tả một cách hợp lệ!
✅ Đặc tả ĐẦY ĐỦ cho bài toán Sort phải gồm 2 vế đồng thời (AND):
1. Thứ tự tăng dần: \`∀i ∈ [1..n-1], A'[i] <= A'[i+1]\`
2. Bảo toàn phần tử: \`Permutation(A', A)\` (mảng kết quả \`A'\` là một hoán vị của mảng đầu vào \`A\`).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1570,
    questionText: 'Khi so sánh Máy trạng thái hữu hạn (FSM - Finite State Machine) và Mạng Petri (Petri Net) trong đặc tả hành vi hệ thống (bài giảng SE3b), hạn chế lớn nhất của FSM mà Mạng Petri khắc phục xuất sắc là gì?',
    options: [
      'FSM không biểu diễn được trạng thái ban đầu của một đối tượng đơn lẻ.',
      'FSM chỉ biểu diễn tại mỗi thời điểm một trạng thái toàn cục duy nhất nên gặp hiện tượng bùng nổ trạng thái và rất khó đặc tả các hệ thống KHÔNG ĐỒNG BỘ, XỬ LÝ SONG SONG / ĐỒNG THỜI (Asynchronous & Concurrent systems); trong khi Mạng Petri dùng các thẻ (Tokens) phân tán trên nhiều nút (Places) để đặc tả tự nhiên sự đồng bộ hóa, tương tranh và loại trừ tương hỗ.',
      'Mạng Petri chỉ dùng cho hệ tuần tự một luồng, còn FSM dùng cho hệ phân tán.',
      'Mạng Petri cho phép nối cung trực tiếp từ Nút (Place) sang Nút (Place) để giảm số phần tử.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide FSM vs Mạng Petri - SE3b):
• FSM \`(S, I, T)\`: Rất tốt cho hệ điều khiển tuần tự hướng sự kiện đơn luồng (đồng hồ điện tử, bộ phân tích từ vựng), nhưng với hệ song song nhiều tiến trình độc lập sẽ bị bùng nổ tổ hợp trạng thái và không diễn tả tốt hoạt động bất đồng bộ.
• Mạng Petri: Đồ thị có hướng lưỡng phân (Bipartite graph) gồm Place ○ và Transition □ (TUYỆT ĐỐI KHÔNG nối cung giữa 2 Place hoặc giữa 2 Transition!). Đặc tả cực mạnh các hệ thống đồng thời, phân tán, giao thức mạng, bài toán đèn giao thông an toàn và Producer-Consumer.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1540,
    questionText: 'Theo biểu đồ so sánh phân bổ chi phí qua các pha phát triển giữa "Quy trình thông thường" và "Quy trình áp dụng Đặc tả hình thức (Formal Specification)" trong bài giảng SE3b, cơ cấu chi phí thay đổi như thế nào?',
    options: [
      'Đặc tả hình thức làm chi phí ở mọi pha (từ Đặc tả, Thiết kế, Cài đặt đến Kiểm thử) đều tăng gấp ba lần.',
      'Khi dùng Đặc tả hình thức, chi phí và thời gian dành cho pha Đặc tả & Thiết kế đầu dự án TĂNG CAO HƠN rõ rệt, nhưng đổi lại chi phí Cài đặt và đặc biệt là chi phí Kiểm thử / Thẩm định & Sửa lỗi ở nửa sau dự án GIẢM MẠNH nhờ đã triệt tiêu sự nhập nhằng và lỗi tiềm ẩn ngay từ đặc tả.',
      'Đặc tả hình thức tốn 0 đồng ở pha Đặc tả nhưng tốn gấp 10 lần ở pha Kiểm thử.',
      'Hai quy trình có phân bổ chi phí giống hệt nhau ở từng giai đoạn.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Biểu đồ chi phí Đặc tả hình thức - SE3b):
Đầu tư công sức toán học chặt chẽ ngay ở đầu nguồn (Specification) làm phình phần đầu của thanh chi phí ("front-loading"), nhưng phát hiện hết mâu thuẫn/thiếu sót từ sớm nên giai đoạn Cài đặt trơn tru và giai đoạn Kiểm thử/Tích hợp rút ngắn đáng kể.`
  },

  // ==================== MEDIUM ====================
  {
    difficulty: 'medium',
    difficultyRating: 1370,
    questionText: 'Hãy phân biệt chính xác 3 mức độ hình thức hóa của Kỹ thuật đặc tả phần mềm kèm ví dụ công cụ điển hình của từng mức:',
    options: [
      'Phi hình thức (UML, ERD) | Bán hình thức (Văn xuôi tiếng Việt) | Hình thức (Lưu đồ khối)',
      'Phi hình thức (Informal: Ngôn ngữ tự nhiên viết tự do) | Bán hình thức (Semi-formal: Sơ đồ có cú pháp chuẩn như FDD, DFD, ERD, UML Use Case/Statechart, Bảng quyết định) | Hình thức (Formal: Ngôn ngữ dựa trên nền tảng toán học/logic chặt chẽ như Logic vị từ Pre/Post, Đại số ADT, Z, VDM, Mạng Petri).',
      'Cả DFD, ERD và văn xuôi đều là Đặc tả hình thức thuần toán học.',
      'Chỉ mã nguồn hợp ngữ mới được coi là Đặc tả bán hình thức.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 mức độ đặc tả - SE3b):
1. Phi hình thức (Informal): Ngôn ngữ tự nhiên -> dễ đọc với khách hàng nhưng dễ mơ hồ, mâu thuẫn.
2. Bán hình thức (Semi-formal): Kết hợp đồ họa/bảng có quy tắc ký pháp chuẩn (FDD, DFD, ERD, UML) -> cân bằng tốt giữa tính trực quan và tính chặt chẽ, dùng phổ biến nhất trong công nghiệp!
3. Hình thức (Formal): Cú pháp & ngữ nghĩa định nghĩa hoàn toàn bằng toán học (Tập hợp, Logic vị từ, ADT, Z, Mạng Petri) -> không nhập nhằng, kiểm chứng tự động được, dùng cho hệ thống an toàn cao.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1350,
    questionText: 'Ba bộ ký pháp cổ điển nổi tiếng nhất được giới thiệu trong bài giảng SE3b để vẽ Biểu đồ luồng dữ liệu (DFD) là gì, và chúng khác nhau ở điểm nào?',
    options: [
      'UML, SQL và HTML — khác nhau ở ngôn ngữ lập trình.',
      'Ký pháp Gane & Sarson, Ký pháp DeMarco & Yourdon, và Ký pháp Merise — về bản chất ngữ nghĩa các thành phần là tương đương (Process, Data Store, External Entity, Data Flow), chỉ khác hình vẽ ký hiệu (ví dụ Process vẽ hình chữ nhật bo góc hay hình tròn).',
      'Ký pháp Booch, Kruchten và Myers — dùng để vẽ cây thư mục ổ cứng.',
      'Ký pháp PERT, CPM và Gantt — dùng để vẽ tiến độ thời gian.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 chuẩn ký pháp DFD - SE3b):
Bài giảng SE3b đối chiếu trực tiếp bảng ký hiệu của 3 trường phái:
• DeMarco & Yourdon: Process là Hình tròn (Bubble), Data Store là 2 vạch ngang song song, Entity là Hình chữ nhật.
• Gane & Sarson: Process là Hình chữ nhật bo tròn góc có vạch tiêu đề, Data Store là Hình chữ nhật hở bên phải.
• Merise (Pháp): dùng rộng rãi trong phân tích hệ thống thông tin quản lý.
👉 Lưu ý vàng khi vẽ thi: Chọn 1 chuẩn ký pháp duy nhất, KHÔNG trộn lẫn ký hiệu của 2 chuẩn trên cùng 1 sơ đồ!`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1330,
    questionText: 'Sự khác biệt cốt lõi về mục đích biểu diễn giữa Biểu đồ phân rã chức năng (FDD - Functional Decomposition Diagram) và Biểu đồ luồng dữ liệu (DFD - Data Flow Diagram) là gì?',
    options: [
      'FDD biểu diễn chi tiết các kho dữ liệu và tác nhân ngoài, còn DFD chỉ biểu diễn cây phân cấp.',
      'FDD là sơ đồ hình cây chỉ thể hiện cấu trúc phân cấp "cha – con" từ chức năng tổng quát xuống các chức năng con (KHÔNG thể hiện dữ liệu truyền qua lại hay tác nhân ngoài); còn DFD thể hiện rõ các luồng dữ liệu di chuyển, biến đổi giữa các chức năng, kho dữ liệu và tác nhân ngoài.',
      'FDD biểu diễn thứ tự thời gian rẽ nhánh `if-else`, còn DFD biểu diễn kế thừa lớp.',
      'FDD và DFD là hai tên gọi của cùng một sơ đồ.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide FDD vs DFD - SE3b):
- FDD (Sơ đồ phân rã chức năng): Cây phân cấp Top-down trả lời "Hệ thống gồm những nhóm chức năng lớn/nhỏ nào?".
- DFD (Sơ đồ luồng dữ liệu): Biến các nút chức năng trên FDD thành các Process và bổ sung Luồng dữ liệu + Kho dữ liệu + Tác nhân ngoài để trả lời "Dữ liệu đi từ đâu, qua xử lý nào, lưu ở đâu?".
⚠️ Lưu ý: Cả FDD và DFD đều KHÔNG phải Lưu đồ thuật toán (Flowchart — luồng điều khiển)!`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1310,
    questionText: 'Khi xây dựng Mô hình Thực thể – Kết hợp (ERD - Entity Relationship Diagram) từ bản mô tả bài toán bằng ngôn ngữ tự nhiên, quy tắc ánh xạ ngữ pháp cơ bản nào được sử dụng?',
    options: [
      'Động từ làm Thực thể (Entity), Danh từ làm Mối quan hệ (Relationship).',
      'Danh từ (chỉ đối tượng cần lưu trữ quản lý như Sinh viên, Môn học) thường ánh xạ thành Thực thể/Thuộc tính, còn Động từ nối giữa các đối tượng (như Đăng ký, Giảng dạy) ánh xạ thành Mối quan hệ (Relationship) kèm bản số (`1-1`, `1-n`, `n-m`).',
      'Mọi tính từ đều ánh xạ thành Tác nhân ngoài.',
      'ERD dùng để mô tả chi tiết thứ tự các bước bấm nút trên màn hình.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Mô hình thực thể quan hệ ERD - SE3b):
- Thực thể (Entity - hình chữ nhật): Tập đối tượng dữ liệu có thuộc tính chung -> nhận diện qua DANH TỪ.
- Quan hệ (Relationship - hình thoi): Sự liên kết nghiệp vụ giữa các thực thể -> nhận diện qua ĐỘNG TỪ, đi kèm Bản số (Cardinality: 1-1, 1-n, n-m).
- Thuộc tính (Attribute - hình bầu dục): Đặc trưng của thực thể hoặc quan hệ (gạch chân thuộc tính khóa định danh).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1290,
    questionText: 'Theo bài giảng SE3b, Từ điển dữ liệu (Data Dictionary) trong phân tích hệ thống có vai trò gì và thường lưu trữ 6 thông tin cơ bản nào của mỗi phần tử dữ liệu?',
    options: [
      'Là tài liệu hướng dẫn người dùng cuối cách gõ văn bản tiếng Việt.',
      'Là danh mục trung tâm định nghĩa chính xác mọi phần tử dữ liệu/luồng dữ liệu/kho dữ liệu xuất hiện trên DFD & ERD; 6 mục thông tin chuẩn gồm: Tên dữ liệu, Tên gọi khác (Alias), Nơi/Cách sử dụng, Mô tả nội dung (ký pháp cấu trúc), Thông tin bổ sung (miền giá trị, giá trị mặc định, độ dài...) và Ghi chú.',
      'Là bảng chứa toàn bộ mật khẩu của lập trình viên.',
      'Là trình biên dịch kiểm tra lỗi cú pháp mã nguồn C.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Từ điển dữ liệu - SE3b):
Sơ đồ DFD/ERD chỉ ghi nhãn tên ngắn gọn trên hình vẽ; muốn biết chính xác "Hóa đơn gồm những trường gì, kiểu gì, tiến trình nào đọc/ghi?" thì phải tra Từ điển dữ liệu! Đặc biệt mục Alias (Bí danh) giúp ngăn chặn lỗi 2 phòng ban gọi cùng 1 dữ liệu bằng 2 tên khác nhau.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1260,
    questionText: 'Trong cấu trúc đặc tả Đại số của một Kiểu dữ liệu trừu tượng (ADT) theo bài giảng SE3b, các từ khóa `sort`, `imports`, `operations`, `precondition` và `axioms` lần lượt dùng để khai báo điều gì?',
    options: [
      'Khai báo biến toàn cục, thư viện đồ họa, vòng lặp, câu lệnh rẽ nhánh và hàm xuất màn hình.',
      '`sort` (tên kiểu dữ liệu đang định nghĩa), `imports` (các kiểu cơ sở kế thừa/sử dụng như Boolean, Integer), `operations` (chữ ký tên miền vào → miền ra của các phép toán), `precondition` (điều kiện để phép toán xác định hợp lệ), và `axioms` (các phương trình tiên đề định nghĩa ngữ nghĩa của các phép toán).',
      '`sort` là hàm sắp xếp mảng tăng dần trong thư viện chuẩn.',
      '`axioms` là danh sách các ca kiểm thử hộp đen.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Mẹo tránh bẫy từ vựng cực hay trong đề thi SE3b:
Trong đặc tả đại số ADT, từ khóa \`sort\` KHÔNG PHẢI là "sắp xếp", mà \`sort\` có nghĩa toán học là **Tên kiểu dữ liệu trừu tượng** (ví dụ \`sort Vector\`, \`sort Circle\`, \`sort Boolean\`)!
- Phần Cú pháp (Signature): \`sort\`, \`imports\`, \`operations\`.
- Phần Ngữ nghĩa (Semantics): \`precondition\` (\`is-defined-ifonlyif\`) + \`axioms\` + \`with\` (khai báo biến dùng trong tiên đề).`
  },

  // ==================== EASY ====================
  {
    difficulty: 'easy',
    difficultyRating: 1010,
    questionText: 'Bốn thành phần cấu tạo cơ bản của một Mạng Petri (Petri Net) tiêu chuẩn là gì?',
    options: [
      'Lớp (Class), Thuộc tính (Attribute), Phương thức (Method) và Kế thừa.',
      'Nút / Vị trí (Places — hình tròn ○), Chuyển tiếp (Transitions — hình chữ nhật/thanh □), Cung có hướng (Arcs — mũi tên →) và Thẻ dấu (Tokens — chấm đen ●).',
      'Thực thể (Entity), Quan hệ (Relationship), Khóa chính và Khóa ngoại.',
      'Tác nhân ngoài, Kho dữ liệu, Luồng dữ liệu và Từ điển dữ liệu.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Mạng Petri - SE3b):
4 phần tử chuẩn của Mạng Petri \`C = (P, T, I, O)\` kèm đánh dấu \`M\`:
1. Places (P - Nút/Chỗ ○): biểu diễn điều kiện hoặc trạng thái cục bộ / tài nguyên.
2. Transitions (T - Chuyển tiếp □): biểu diễn sự kiện / hành động chuyển đổi.
3. Directed Arcs (Cung có hướng →): chỉ nối giữa Place → Transition hoặc Transition → Place (không bao giờ nối cùng loại!).
4. Tokens (Thẻ ● nằm trong Place): biểu diễn trạng thái động hiện thời của hệ thống.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 970,
    questionText: 'Một Máy trạng thái hữu hạn (FSM - Finite State Machine) mô hình hóa hành vi của hệ thống thông qua ba khái niệm cơ bản nào?',
    options: [
      'Tập hữu hạn các Trạng thái (States), Tập các Sự kiện/Tín hiệu đầu vào (Inputs/Events) và Hàm/Quy tắc chuyển tiếp trạng thái (Transitions — kèm hành động đầu ra nếu có).',
      'Bảng dữ liệu, Câu truy vấn SQL và Chỉ mục B-Tree.',
      'Chi phí kế hoạch, Chi phí thực tế và Giá trị thu được.',
      'Mã nguồn, Trình biên dịch và Trình gỡ lỗi.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide Máy trạng thái hữu hạn FSM - SE3b):
FSM đặc tả hệ thống phản ứng theo sự kiện bằng bộ \`(S, I, T)\`: Hệ thống đang ở trạng thái \`s ∈ S\`, khi nhận sự kiện đầu vào \`i ∈ I\` sẽ chuyển sang trạng thái kế tiếp \`s' = T(s, i)\`.`
  }
];
