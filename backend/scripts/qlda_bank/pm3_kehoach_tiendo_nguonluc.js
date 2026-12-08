// Chuyên đề PM3: Lập kế hoạch Phạm vi, Tiến độ & Nguồn lực - WBS, AON, PERT, CPM, Gantt, Brooks (Bám sát 100% Slide 3.Project_planning.pdf & PMBOK)
module.exports = [
  // ==================== HARD (15 câu) ====================
  {
    difficulty: 'hard',
    difficultyRating: 1660,
    questionText: 'Cho sơ đồ mạng AON của một dự án phần mềm gồm 5 công việc: A (4 ngày, bắt đầu ngay); B (6 ngày, sau A); C (3 ngày, sau A); D (4 ngày, sau C); E (5 ngày, bắt đầu sau khi cả B và D đều hoàn thành). Đường găng của dự án, tổng thời gian hoàn thành sớm nhất và độ trễ toàn phần (Total Float) của công việc C lần lượt là bao nhiêu?',
    options: [
      'Đường găng A → C → D → E, thời gian dự án 16 ngày và Total Float của C bằng 0 ngày.',
      'Đường găng A → B → E, thời gian dự án 15 ngày và Total Float của C bằng 1 ngày.',
      'Đường găng A → C → D → E, thời gian dự án 16 ngày và Total Float của C bằng 3 ngày.',
      'Đường găng A → B → E, thời gian dự án 15 ngày và Total Float của C bằng 0 ngày.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Phương pháp Đường găng CPM):
Tính tổng thời lượng tất cả các nhánh từ đầu đến cuối mạng AON:
- Nhánh 1: A (4) → B (6) → E (5) = 4 + 6 + 5 = 15 ngày.
- Nhánh 2: A (4) → C (3) → D (4) → E (5) = 4 + 3 + 4 + 5 = 16 ngày.
✅ Giải thích đáp án đúng: Đường găng là đường dài nhất A → C → D → E với tổng thời lượng 16 ngày (quyết định thời gian hoàn thành sớm nhất của toàn dự án). Vì C nằm trực tiếp trên đường găng nên Total Float của C = 0 ngày (trong khi B có Float = 16 - 15 = 1 ngày).
⚠️ Lưu ý bẫy thi: B có thời lượng riêng lẻ lớn hơn C (6 > 3), nhưng tổng nhánh A-C-D-E (16 ngày) lại dài hơn A-B-E (15 ngày), nên A-C-D-E mới là đường găng!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1645,
    questionText: 'Một gói công việc tích hợp cổng thanh toán có ước lượng thời gian lạc quan O = 4 ngày, khả dĩ nhất M = 7 ngày và bi quan P = 16 ngày. Theo công thức ước lượng PERT 3 điểm (phân phối Beta), thời gian kỳ vọng (T_E) và độ lệch chuẩn (σ) của gói công việc này lần lượt là bao nhiêu?',
    options: [
      'Thời gian kỳ vọng T_E = 8 ngày và độ lệch chuẩn σ = 2 ngày.',
      'Thời gian kỳ vọng T_E = 9 ngày và độ lệch chuẩn σ = 3 ngày.',
      'Thời gian kỳ vọng T_E = 8 ngày và độ lệch chuẩn σ = 4 ngày.',
      'Thời gian kỳ vọng T_E = 7 ngày và độ lệch chuẩn σ = 2 ngày.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Ước lượng PERT 3 điểm theo phân phối Beta):
Áp dụng hai công thức chuẩn trên slide:
- Thời gian kỳ vọng: T_E = (O + 4M + P) / 6 = (4 + 4 × 7 + 16) / 6 = (4 + 28 + 16) / 6 = 48 / 6 = 8 ngày.
- Độ lệch chuẩn: σ = (P - O) / 6 = (16 - 4) / 6 = 12 / 6 = 2 ngày (phương sai σ² = 4).
✅ Giải thích đáp án đúng: T_E = 8 ngày và σ = 2 ngày.
⚠️ Lưu ý bẫy thi: Cẩn thận tránh nhầm với trung bình cộng tam giác (O + M + P) / 3 = (4 + 7 + 16) / 3 = 9 ngày! Trong PERT chuẩn luôn nhân hệ số 4 cho giá trị khả dĩ M và chia 6.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1630,
    questionText: 'Đường găng của một dự án triển khai hạ tầng Cloud gồm 3 công việc độc lập nối tiếp nhau có tổng thời gian kỳ vọng PERT là 30 tuần và phương sai (σ²) của từng công việc trên đường găng lần lượt là 1,2; 1,5 và 1,3. Theo quy tắc phân phối chuẩn (68,3% – 95,4% – 99,7%), khoảng thời gian dự án hoàn thành với độ tin cậy xấp xỉ 95,4% (±2σ) là khoảng nào?',
    options: [
      'Từ 26 tuần đến 34 tuần (vì độ lệch chuẩn toàn đường găng σ = 2 tuần).',
      'Từ 22 tuần đến 38 tuần (vì độ lệch chuẩn toàn đường găng σ = 4 tuần).',
      'Từ 28 tuần đến 32 tuần (vì độ lệch chuẩn toàn đường găng σ = 1 tuần).',
      'Từ 24 tuần đến 36 tuần (vì độ lệch chuẩn toàn đường găng σ = 3 tuần).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (PMBOK & Handbook of PM - Cộng phương sai PERT trên đường găng):
Quy tắc xác suất thống kê cực kỳ quan trọng của PERT: KHÔNG ĐƯỢC cộng trực tiếp các độ lệch chuẩn σ, mà phải cộng các PHƯƠNG SAI (σ²) của các công việc trên đường găng rồi mới lấy căn bậc hai:
- Tổng phương sai đường găng: Σσ² = 1,2 + 1,5 + 1,3 = 4,0.
- Độ lệch chuẩn đường găng: σ_path = √4,0 = 2 tuần.
- Khoảng tin cậy 95,4% tương ứng T_E ± 2σ = 30 ± 2 × 2 = từ 26 tuần đến 34 tuần.
✅ Giải thích đáp án đúng: Khoảng 26 đến 34 tuần (với σ = 2 tuần).
⚠️ Lưu ý bẫy thi: Bẫy phổ biến nhất là quên lấy căn bậc hai của tổng phương sai (dùng nhầm σ = 4 tuần ra khoảng 22–38 tuần).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1615,
    questionText: 'Một đội dự án phần mềm ban đầu có 6 thành viên đang bị trễ hạn bàn giao 2 tuần. Ban giám đốc quyết định điều động thêm 4 lập trình viên mới vào nhóm (nâng tổng quân số lên 10 người). Theo công thức kênh giao tiếp trong Định luật Brooks, số lượng kênh giao tiếp trong nhóm tăng thêm bao nhiêu kênh và hệ quả ngắn hạn nào dễ xảy ra nhất?',
    options: [
      'Tăng thêm 30 kênh (từ 15 lên 45 kênh), khiến dự án càng trễ hơn do tốn công kèm cặp người mới và bùng nổ trao đổi.',
      'Tăng thêm 6 kênh (từ 15 lên 21 kênh), giúp tốc độ viết mã của toàn dự án tăng gấp đôi ngay trong ngày đầu tiên.',
      'Tăng thêm 45 kênh (từ 6 lên 51 kênh), giúp loại bỏ hoàn toàn mọi lỗi tích hợp giữa các phân hệ phần mềm.',
      'Tăng thêm 4 kênh (từ 6 lên 10 kênh), không gây bất kỳ ảnh hưởng nào đến thời gian làm việc của thành viên cũ.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Định luật Brooks & Công thức kênh giao tiếp):
Công thức tổng số kênh giao tiếp của nhóm n người: C = n(n - 1) / 2.
- Khi n = 6 người: C₁ = 6 × 5 / 2 = 15 kênh.
- Khi n = 10 người: C₂ = 10 × 9 / 2 = 45 kênh.
- Số kênh tăng thêm: ΔC = 45 - 15 = 30 kênh (tăng gấp 3 lần số kênh cũ!).
✅ Giải thích đáp án đúng: Tăng thêm 30 kênh; theo Định luật Brooks ("Adding manpower to a late software project makes it later"), người mới cần thời gian học nghiệp vụ (Ramp-up time) khiến người cũ mất thời gian hướng dẫn, cộng với bùng nổ giao tiếp làm dự án càng trễ thêm.
⚠️ Lưu ý bẫy thi: Đọc kỹ đề hỏi "tổng số kênh mới" (45) hay "số kênh tăng thêm" (45 - 15 = 30) để không chọn nhầm.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1600,
    questionText: 'Trong sơ đồ mạng CPM, công việc M có Thời điểm bắt đầu sớm ES = ngày 10, Thời lượng thực hiện Duration = 6 ngày, và Thời điểm hoàn thành muộn LF = ngày 21. Công việc N đứng ngay sau M (quan hệ FS không độ trễ) có Thời điểm bắt đầu sớm ES_N = ngày 18. Hãy xác định Thời gian dự trữ toàn phần (Total Float) và Thời gian dự trữ tự do (Free Float) của công việc M?',
    options: [
      'Total Float = 5 ngày và Free Float = 2 ngày.',
      'Total Float = 2 ngày và Free Float = 5 ngày.',
      'Total Float = 5 ngày và Free Float = 5 ngày.',
      'Total Float = 11 ngày và Free Float = 8 ngày.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 & PMBOK - Total Float vs Free Float):
Từ dữ kiện công việc M (ES = 10, Duration = 6, LF = 21):
- Thời điểm hoàn thành sớm của M: EF = ES + Duration = 10 + 6 = ngày 16.
- Total Float (trễ tối đa không làm trễ ngày kết thúc toàn dự án): TF = LF - EF = 21 - 16 = 5 ngày (hoặc LS = 21 - 6 = 15 => LS - ES = 15 - 10 = 5 ngày).
- Free Float (trễ tối đa không làm trễ thời điểm bắt đầu sớm ES của công việc kế tiếp N): FF = ES_N - EF_M = 18 - 16 = 2 ngày.
✅ Giải thích đáp án đúng: Total Float = 5 ngày và Free Float = 2 ngày.
⚠️ Lưu ý bẫy thi: Free Float luôn nhỏ hơn hoặc bằng Total Float (0 <= Free Float <= Total Float).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1585,
    questionText: 'Khi rà soát Cấu trúc phân rã công việc (WBS) của dự án Hệ thống Quản lý Học tập có tổng phạm vi 100%, PM phát hiện Cấp 1 gồm 4 hạng mục (Khảo sát 15%, Phát triển 50%, Kiểm thử 20%, Triển khai 15%), nhưng bên trong nhánh "Phát triển" chỉ mới liệt kê Backend và Frontend mà bỏ quên hoàn toàn hạng mục "Xây dựng CSDL & Chuyển đổi dữ liệu", đồng thời một gói công việc "Lập trình API thanh toán" lại được giao đồng thời cho cả 2 trưởng nhóm cùng đứng tên Owner. Bản WBS này đã vi phạm hai quy tắc cốt lõi nào?',
    options: [
      'Vi phạm Quy tắc 100% ở nhánh Phát triển và quy tắc mỗi Work Package chỉ có một Owner duy nhất.',
      'Vi phạm quy tắc biểu diễn mũi tên thời gian trên WBS và vi phạm quy tắc cấm chia WBS quá 2 cấp phân rã.',
      'Vi phạm quy tắc mọi gói công việc phải có thời lượng bằng 0 ngày và quy tắc cấm gán chi phí cho Work Package.',
      'Vi phạm Định luật Brooks về số kênh giao tiếp và vi phạm quy tắc dự phòng quản lý 15% của Nhà tài trợ.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Quy tắc thiết kế WBS & Work Package):
Hai quy tắc sống còn của WBS trên slide:
1. Quy tắc 100% (100% Rule): tổng các phần tử con ở MỌI cấp phân rã phải bằng đúng 100% phạm vi của phần tử cha (bỏ sót CSDL & Migration trong nhánh Phát triển là vi phạm Quy tắc 100%).
2. Quy tắc Work Package: mỗi gói công việc ở cấp thấp nhất phải có Deliverable đo được và chỉ giao cho DUY NHẤT 1 cá nhân làm Owner chịu trách nhiệm giải trình để tránh đùn đẩy.
✅ Giải thích đáp án đúng: Nêu trúng cả 2 lỗi thiết kế WBS (vi phạm 100% Rule ở cấp con + vi phạm Single Owner của Work Package).
⚠️ Lưu ý bẫy thi: WBS tuyệt đối KHÔNG dùng để biểu diễn mũi tên thứ tự thời gian (đó là việc của Network Diagram).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1570,
    questionText: 'Một kỹ sư kiến trúc hệ thống cao cấp duy nhất của dự án bị phân công làm đồng thời hai gói công việc chạy song song trong cùng tuần thứ 4 (mỗi việc đòi hỏi 8 giờ/ngày, dẫn tới mức tải nguồn lực 200%). Công việc X nằm trên đường găng (Float = 0), còn công việc Y không nằm trên đường găng nhưng chỉ có Float = 2 ngày trong khi thời lượng của X là 5 ngày. Nếu PM áp dụng kỹ thuật "Cân bằng nguồn lực" (Resource Leveling) tách Y làm sau X để xóa bỏ quá tải >100%, hệ quả nào sẽ xảy ra?',
    options: [
      'Tình trạng quá tải của kỹ sư được giải quyết triệt để, nhưng ngày kết thúc của toàn dự án sẽ bị kéo dài thêm 3 ngày.',
      'Tình trạng quá tải vẫn giữ nguyên ở mức 200%, và ngày kết thúc của toàn dự án được rút ngắn sớm hơn 2 ngày.',
      'Ngày kết thúc dự án hoàn toàn không thay đổi vì Resource Leveling không bao giờ làm thay đổi đường găng dự án.',
      'Công việc X tự động biến thành cột mốc có thời lượng bằng 0 ngày để nhường toàn bộ tài nguyên cho công việc Y.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 & PMBOK - Over-allocation & Resource Leveling vs Smoothing):
- Kỹ sư bị Over-allocation (200% > 100%).
- Khi dời công việc Y (5 ngày sau X) lùi lại 5 ngày để làm tuần tự sau X, trong khi Y chỉ có Float dự trữ là 2 ngày -> độ lùi vượt quá Float (5 - 2 = 3 ngày), làm xuất hiện đường găng mới dài hơn 3 ngày!
✅ Giải thích đáp án đúng: Resource Leveling giải quyết triệt để Over-allocation (>100%) nhưng thường làm kéo dài ngày hoàn thành dự án (ở đây trễ thêm 5 - 2 = 3 ngày).
⚠️ Lưu ý bẫy thi: Phân biệt rõ Resource Leveling (xóa hoàn toàn quá tải, CÓ THỂ làm dài đường găng) với Resource Smoothing (chỉ dàn trải trong giới hạn Float sẵn có, KHÔNG làm dài đường găng nhưng có thể không xử lý hết 100% quá tải).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1555,
    questionText: 'Trong quá trình lập lịch trình dự án bằng phương pháp PDM (AON), nhóm kỹ thuật quyết định bắt đầu viết kịch bản kiểm thử hệ thống ngay khi tài liệu thiết kế chi tiết mới hoàn thành được một phần, cụ thể là khởi động sớm hơn 3 ngày trước khi công việc thiết kế kết thúc hoàn toàn. Cách biểu diễn mối quan hệ phụ thuộc nào trên sơ đồ mạng mô tả chính xác nhất tình huống này?',
    options: [
      'Quan hệ Kết thúc – Bắt đầu có thời gian gối đầu sớm: FS - 3 ngày (Lead = 3 ngày).',
      'Quan hệ Kết thúc – Bắt đầu có thời gian chờ cưỡng bức: FS + 3 ngày (Lag = 3 ngày).',
      'Quan hệ Bắt đầu – Kết thúc có thời gian chờ cưỡng bức: SF + 3 ngày (Lag = 3 ngày).',
      'Quan hệ Kết thúc – Kết thúc không có độ lệch thời gian: FF + 0 ngày.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Lead vs Lag trên sơ đồ mạng AON):
- Quan hệ chuẩn giữa Thiết kế -> Viết kịch bản kiểm thử là FS (Finish-to-Start).
- Lead (-): thời gian gối đầu cho phép công việc sau bắt đầu SỚM HƠN trước khi công việc trước kết thúc hoàn toàn -> ký hiệu dấu trừ: FS - 3 ngày.
- Lag (+): thời gian chờ bắt buộc sau khi công việc trước xong mới được bắt đầu việc sau -> ký hiệu dấu cộng: FS + 3 ngày (ví dụ chờ đổ bê tông khô hoặc chờ server đồng bộ DNS 24h).
✅ Giải thích đáp án đúng: FS - 3 ngày (Lead = 3 ngày).
⚠️ Lưu ý bẫy thi: Ghi nhớ quy ước dấu chuẩn PMBOK: Lead = gối đầu làm sớm (mang dấu âm '-'); Lag = chờ trễ cưỡng bức (mang dấu dương '+').`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1540,
    questionText: 'Trong dự án nâng cấp hệ thống thanh toán ngân hàng, phiên bản hệ thống thanh toán cũ (Công việc B) chỉ được phép ngừng hoạt động (kết thúc) sau khi hệ thống thanh toán mới (Công việc A) đã chính thức khởi chạy vận hành thành công (bắt đầu). Đây là ví dụ thực tế kinh điển của loại quan hệ phụ thuộc logic hiếm gặp nào trong sơ đồ mạng AON?',
    options: [
      'Bắt đầu – Kết thúc (Start-to-Finish - SF): A phải bắt đầu thì B mới được kết thúc.',
      'Kết thúc – Bắt đầu (Finish-to-Start - FS): A phải kết thúc thì B mới được bắt đầu.',
      'Bắt đầu – Bắt đầu (Start-to-Start - SS): A bắt đầu thì B mới được phép bắt đầu.',
      'Kết thúc – Kết thúc (Finish-to-Finish - FF): A kết thúc thì B mới được kết thúc.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - 4 loại quan hệ phụ thuộc AON: FS, SS, FF, SF):
SF (Start-to-Finish) là loại phụ thuộc hiếm gặp nhất trong thực tế, xảy ra khi việc chuyển giao liên tục không được gián đoạn dịch vụ (ca trực bảo vệ mới bắt đầu nhận ca thì ca cũ mới được kết thúc; hệ thống mới Start vận hành ổn định thì hệ thống cũ mới được Finish/tắt máy).
✅ Giải thích đáp án đúng: Start-to-Finish (SF) — A (hệ thống mới) phải Start thì B (hệ thống cũ) mới được Finish.
⚠️ Lưu ý bẫy thi: Đừng nhìn thấy chữ "sau khi" mà vội khoanh FS — hãy kiểm tra xem điểm mốc của việc A là "bắt đầu" (Start) và điểm mốc của việc B là "kết thúc/tắt" (Finish) => S-to-F!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1525,
    questionText: 'Một gói công việc lập trình mô-đun báo cáo được ước tính cần tổng công sức (Effort) là 80 giờ công (Person-Hours). Dự án bố trí 2 lập trình viên có năng lực tương đương cùng làm việc trên gói này, nhưng mỗi người chỉ dành 50% quỹ thời gian làm việc tiêu chuẩn (4 giờ/ngày trong ngày làm việc 8 giờ) cho dự án này. Giả sử việc chia việc lý tưởng không có hao hụt phối hợp, Thời lượng lịch trình (Duration) để hoàn thành gói công việc là bao nhiêu ngày làm việc?',
    options: [
      '10 ngày làm việc (vì tổng công suất thực tế mỗi ngày là 2 người × 4 giờ = 8 giờ công/ngày).',
      '5 ngày làm việc (vì 2 lập trình viên luôn hoàn thành 80 giờ công trong đúng một tuần lễ).',
      '20 ngày làm việc (vì thời lượng lịch trình luôn gấp đôi số giờ công của một lập trình viên).',
      '80 ngày làm việc (vì số ngày lịch trình luôn luôn bằng chính xác số giờ công ước tính).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Phân biệt Effort vs Duration):
- Effort (Công sức lao động): tổng số giờ công thực tế cần tiêu tốn để hoàn tất công việc = 80 Person-Hours.
- Công suất cung ứng mỗi ngày của nhóm trên task này = 2 người × (8 giờ/ngày × 50%) = 8 Person-Hours/ngày.
- Duration (Thời lượng trên lịch làm việc) = Effort / Công suất mỗi ngày = 80 / 8 = 10 ngày làm việc.
✅ Giải thích đáp án đúng: 10 ngày làm việc.
⚠️ Lưu ý bẫy thi: Rất nhiều thí sinh quên nhân tỷ lệ phân bổ 50% (lấy 80 / 16 = 5 ngày) — luôn kiểm tra nhân sự làm toàn thời gian (100%) hay bán thời gian (50%)!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1510,
    questionText: 'Khi kiểm tra chất lượng tài liệu đặc tả yêu cầu ở giai đoạn Lập kế hoạch, phát biểu yêu cầu phi chức năng nào dưới đây đã được "định lượng hóa" chuẩn xác để có thể đưa vào Ma trận truy vết yêu cầu (RTM) và kiểm thử nghiệm thu?',
    options: [
      'Hệ thống phải phản hồi tra cứu cực nhanh, chạy ổn định suốt năm và có giao diện vô cùng thân thiện với người dùng.',
      'API tìm kiếm trả kết quả dưới 500ms cho 95% truy vấn ở tải 2.000 người dùng đồng thời, uptime đạt 99,9%.',
      'Cơ sở dữ liệu phải chịu tải tốt hơn đáng kể so với phần mềm cũ và hiếm khi gặp sự cố treo máy vào giờ cao điểm.',
      'Ứng dụng di động phải khởi động mượt mà trên hầu hết điện thoại thông minh và tiêu tốn ít pin nhất có thể.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Định lượng hóa yêu cầu trong Project Planning):
Slide 3 nhấn mạnh nguyên tắc sống còn khi làm rõ và đóng băng yêu cầu: phải loại bỏ hoàn toàn các tính từ cảm tính mơ hồ ("nhanh", "mượt", "thân thiện", "ổn định") và chuyển hóa thành chỉ số định lượng đo kiểm được (con số ngưỡng, phần trăm, tải đồng thời).
✅ Giải thích đáp án đúng: "< 500ms cho 95% truy vấn ở tải 2.000 concurrent users, uptime 99,9%/tháng" hoàn toàn kiểm thử nghiệm thu (Pass/Fail) khách quan được.
⚠️ Lưu ý bẫy thi: Yêu cầu không định lượng được thì không thể thiết kế Test Case ID tương ứng trong bảng RTM và chắc chắn gây tranh cãi khi nghiệm thu.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1495,
    questionText: 'Trong một dự án phần mềm, khách hàng liên tục gửi email nhờ bổ sung thêm nhiều báo cáo nhỏ mà không qua phê duyệt thay đổi (Tình huống 1); trong khi đó một lập trình viên backend lại tự ý viết thêm bộ máy gợi ý bằng AI ngoài đặc tả vì muốn thử nghiệm công nghệ mới dù khách hàng không hề yêu cầu (Tình huống 2). Hai hiện tượng này trong Quản lý phạm vi lần lượt được gọi là gì?',
    options: [
      'Tình huống 1 là Phình to phạm vi (Scope Creep); Tình huống 2 là Mạ vàng sản phẩm (Gold Plating).',
      'Tình huống 1 là Mạ vàng sản phẩm (Gold Plating); Tình huống 2 là Phình to phạm vi (Scope Creep).',
      'Cả hai tình huống đều là Cân bằng tải nguồn lực (Resource Leveling) được PMBOK khuyến khích.',
      'Tình huống 1 là Nén tiến độ (Crashing); Tình huống 2 là Làm song song (Fast Tracking).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 & PMBOK - Scope Creep vs Gold Plating):
Cả hai đều vi phạm nguyên tắc Quản lý phạm vi ("chỉ làm những công việc cần thiết") nhưng khác nguồn phát sinh:
- Scope Creep (Phình to phạm vi): yêu cầu từ bên ngoài/khách hàng cứ lấn dần vào dự án mà không được kiểm soát thay đổi hay bổ sung ngân sách/thời gian.
- Gold Plating (Mạ vàng): nội bộ đội phát triển tự ý làm thêm tính năng "tặng kèm" không ai yêu cầu -> vừa tốn công sức/thời gian, vừa sinh thêm bug và rủi ro bảo trì mà khách hàng không trả thêm tiền.
✅ Giải thích đáp án đúng: Tình huống 1 = Scope Creep; Tình huống 2 = Gold Plating.
⚠️ Lưu ý bẫy thi: Trong chuẩn PMI/PMBOK, Gold Plating LUÔN bị xem là thực hành xấu cần ngăn chặn, không phải "chăm sóc khách hàng vượt mong đợi"!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1485,
    questionText: 'Khi kiểm thử hệ thống ở cuối dự án, đội QA phát hiện một mô-đun xử lý chiết khấu phức tạp trong mã nguồn không gắn với bất kỳ nhu cầu nghiệp vụ nào, và ngược lại một yêu cầu bảo mật hai lớp (2FA) đã ký với khách hàng lại chưa hề được thiết kế hay viết ca kiểm thử. Công cụ lập kế hoạch nào trong bài giảng Chương 3 được thiết kế chuyên biệt để ngăn chặn đồng thời cả hai sai sót này?',
    options: [
      'Ma trận truy vết yêu cầu (RTM) liên kết hai chiều từ Yêu cầu đến Thiết kế và Ca kiểm thử.',
      'Biểu đồ xương cá Ishikawa dùng để phân tích nguyên nhân gốc rễ của sự cố phần cứng mạng máy chủ.',
      'Biểu đồ tần suất nguồn lực (Resource Histogram) dùng để thống kê số giờ làm thêm của từng lập trình viên.',
      'Đường cong chữ S (S-Curve) dùng để theo dõi tốc độ giải ngân dòng tiền cộng dồn theo từng tháng tài chính.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Requirements Traceability Matrix / RTM):
Bảng RTM chuẩn trên slide gồm 6 nhóm cột: (1) Req ID, (2) Description & Source, (3) Priority (1/2/3), (4) Architecture/Design Ref, (5) Test Case ID, (6) Status.
✅ Giải thích đáp án đúng: RTM cho phép truy vết hai chiều:
- Truy vết xuôi (Forward traceability): đảm bảo MỌI yêu cầu khách hàng (như 2FA) đều có thiết kế, code và Test Case kiểm chứng -> chống bỏ sót yêu cầu.
- Truy vết ngược (Backward traceability): đảm bảo mọi đoạn thiết kế/code (như mô-đun chiết khấu lạ) đều bắt nguồn từ một Req ID hợp lệ -> chống Gold Plating!
⚠️ Lưu ý bẫy thi: Nhớ rõ vai trò "truy vết hai chiều" (Forward & Backward) và 6 cột của bảng RTM trong Slide 3.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1475,
    questionText: 'Một dự án có hai đường mạng chạy song song từ nút Bắt đầu đến nút Kết thúc và cả hai đường đều có tổng thời lượng dài bằng nhau là 24 tuần (không có đường nào dài hơn). Nhận định nào sau đây là ĐÚNG theo lý thuyết Đường găng (CPM)?',
    options: [
      'Dự án có đồng thời 2 đường găng song song nên rủi ro trễ hạn tăng cao nếu bất kỳ đường nào bị chậm.',
      'Dự án không tồn tại đường găng nào vì theo định nghĩa toán học mỗi sơ đồ mạng chỉ được phép có tối đa một đường dài nhất duy nhất.',
      'Tổng thời gian thực hiện dự án phải cộng dồn cả hai đường song song lại thành 48 tuần làm việc.',
      'Tất cả các công việc nằm trên cả hai đường 24 tuần này đều có thời gian dự trữ toàn phần Total Float bằng 24 tuần.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 & PMBOK - Multiple Critical Paths):
Một sơ đồ mạng dự án hoàn toàn CÓ THỂ có nhiều hơn 1 đường găng nếu có nhiều chuỗi công việc cùng đạt tổng thời lượng dài nhất (24 tuần).
✅ Giải thích đáp án đúng: Cả hai nhánh đều là đường găng (Float = 0 trên mọi tác vụ của cả hai nhánh). Khi số lượng đường găng tăng lên, mức độ rủi ro trễ tiến độ của dự án tăng lên đáng kể vì PM phải canh gác đồng thời nhiều mặt trận không có độ trễ dự phòng.
⚠️ Lưu ý bẫy thi: Mệnh đề "Một dự án luôn chỉ có duy nhất 1 đường găng" là mệnh đề SAI kinh điển trong đề thi QLDA CNTT.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1465,
    questionText: 'Phân loại bốn tình huống phụ thuộc công việc sau theo chuẩn PMBOK: (1) phải cài xong hệ điều hành trên máy chủ vật lý mới cài được hệ quản trị CSDL lên máy đó; (2) nhóm chọn viết tài liệu API trước khi tạo giao diện mẫu theo thói quen tốt nhất của công ty dù làm ngược lại vẫn được; (3) phải chờ Bộ Công Thương cấp giấy phép tên miền mới được mở cổng giao dịch. Ba phụ thuộc (1), (2), (3) lần lượt thuộc loại nào?',
    options: [
      '(1) Phụ thuộc bắt buộc (Mandatory), (2) Phụ thuộc tùy ý/ưu tiên (Discretionary), (3) Phụ thuộc bên ngoài (External).',
      '(1) Phụ thuộc tùy ý (Discretionary), (2) Phụ thuộc bên ngoài (External), (3) Phụ thuộc bắt buộc nội bộ (Mandatory).',
      '(1) Phụ thuộc bên ngoài (External), (2) Phụ thuộc bắt buộc (Mandatory), (3) Phụ thuộc tùy ý (Discretionary).',
      'Cả (1), (2) và (3) đều là Phụ thuộc tùy ý (Discretionary) có thể đảo ngược thứ tự bất cứ lúc nào.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (PMBOK® Guide - Sequence Activities Dependency Types):
- Mandatory Dependency (Hard logic - Phụ thuộc bắt buộc): giới hạn vật lý/kỹ thuật khách quan không thể làm ngược ((1) chưa có OS trên máy trần thì không cài DBMS lên OS đó được).
- Discretionary Dependency (Soft logic / Preferred logic - Phụ thuộc tùy ý): do đội dự án tự chọn theo best practices, khi cần nén tiến độ Fast Tracking có thể xem xét sửa đổi ((2)).
- External Dependency (Phụ thuộc bên ngoài): phụ thuộc vào đơn vị/cơ quan ngoài tầm kiểm soát dự án ((3) chờ Bộ cấp phép).
✅ Giải thích đáp án đúng: (1) Mandatory, (2) Discretionary, (3) External.
⚠️ Lưu ý bẫy thi: Khi muốn nén tiến độ bằng Fast Tracking, PM chỉ được tháo gỡ/gối đầu các phụ thuộc Discretionary (Soft logic), không thể phá vỡ Hard logic.`
  },

  // ==================== MEDIUM (22 câu) ====================
  {
    difficulty: 'medium',
    difficultyRating: 1390,
    questionText: 'Theo bài giảng Chương 3 (Project Planning), điều kiện tiên quyết bắt buộc phải hoàn tất ở cuối giai đoạn Lập kế hoạch trước khi dự án được phép chuyển sang giai đoạn Thực thi (Executing) là gì?',
    options: [
      'Xác lập xong 3 Đường cơ sở cùng các kế hoạch bổ trợ và đạt phê duyệt chính thức của Nhà tài trợ.',
      'Hoàn thành viết xong 100% mã nguồn sản phẩm và vượt qua toàn bộ bài kiểm thử chấp nhận người dùng cuối (UAT).',
      'Thanh lý xong toàn bộ hợp đồng với các nhà thầu phụ và giải phóng tất cả thành viên trở về phòng ban chức năng.',
      'Tổ chức xong buổi họp đánh giá sau triển khai (PIR) và xuất bản báo cáo tổng kết đóng dự án (Final Report).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Mục tiêu cốt lõi của Lập kế hoạch dự án):
Slide mở đầu Chương 3 nêu rõ 4 mục tiêu trọng tâm của giai đoạn Planning:
1. Làm rõ và đóng băng yêu cầu;
2. Xác lập 3 Đường cơ sở cốt lõi (Scope Baseline, Schedule Baseline, Cost Baseline);
3. Hoàn thiện các kế hoạch bổ trợ (Chất lượng, Rủi ro, Truyền thông, Mua sắm, Nhân sự);
4. Đạt được Sponsor Approval (sự phê duyệt của Nhà tài trợ) — điều kiện tiên quyết để bước sang Executing.
✅ Giải thích đáp án đúng: Chốt 3 Baselines + kế hoạch bổ trợ + đạt Sponsor Approval.
⚠️ Lưu ý bẫy thi: Chưa có Sponsor Approval trên Baseline mà đã tự ý lao vào code là lỗi vi phạm quy trình quản trị nghiêm trọng.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1380,
    questionText: 'Tại sao trong Tuyên bố phạm vi dự án (Project Scope Statement), người Quản lý dự án bắt buộc phải ghi thật rõ cả danh mục "Ngoài phạm vi" (Out-of-Scope) bên cạnh danh mục "Trong phạm vi" (In-Scope)?',
    options: [
      'Để thiết lập ranh giới kỳ vọng minh bạch từ đầu, tránh hiểu nhầm và ngăn chặn phình to phạm vi.',
      'Để đội lập trình viên tự động viết thêm toàn bộ các tính năng nằm trong mục Out-of-Scope nhằm gây bất ngờ cho khách hàng.',
      'Để thay thế hoàn toàn nhu cầu lập Cấu trúc phân rã công việc (WBS) và ước tính ngân sách chi tiết của dự án.',
      'Để làm căn cứ trừ lương các kiểm thử viên nếu họ không tìm ra lỗi trong những phân hệ không thuộc hợp đồng.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Scope Statement: In-Scope vs Out-of-Scope):
Tranh chấp dự án thường nổ ra ở vùng xám ("tôi tưởng phần mềm web đương nhiên phải bao gồm cả app iOS/Android gốc!").
✅ Giải thích đáp án đúng: Ghi rõ các hạng mục loại trừ (Out-of-Scope / Project Exclusions) giúp khoanh vùng biên giới dự án sắc nét, quản trị kỳ vọng khách hàng và là lá chắn pháp lý hữu hiệu nhất chống lại Scope Creep.
⚠️ Lưu ý bẫy thi: Một Scope Statement chuyên nghiệp luôn phải có cặp đôi song hành: In-Scope (những gì sẽ làm) và Out-of-Scope (những gì KHÔNG làm trong dự án này).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1370,
    questionText: 'Kỹ thuật thu thập yêu cầu JAD (Joint Application Design) trong dự án CNTT mang lại ưu thế nổi bật nào so với việc phỏng vấn riêng lẻ từng người một?',
    options: [
      'Quy tụ khách hàng, người dùng và đội phát triển trong hội thảo có điều phối để gỡ xung đột và chốt nhanh.',
      'Loại bỏ hoàn toàn sự tham gia của người dùng nghiệp vụ bằng cách để lập trình viên tự đoán yêu cầu qua bảng câu hỏi trắc nghiệm ẩn danh.',
      'Chỉ cho phép quan sát từ xa thao tác làm việc hàng ngày của nhân viên kho mà tuyệt đối không được đặt bất kỳ câu hỏi trao đổi nào.',
      'Kéo dài thời gian thu thập yêu cầu lên gấp năm lần do cấm các phòng ban liên quan trao đổi trực tiếp với nhau.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - 5 kỹ thuật thu thập yêu cầu: Interviews, Surveys, JAD, Prototyping, Observation):
JAD (Joint Application Design) tổ chức các buổi workshop làm việc chung cường độ cao có người điều phối (Facilitator) giữa đại diện các phòng nghiệp vụ, khách hàng và đội kỹ thuật (BA, Architect, Dev).
✅ Giải thích đáp án đúng: JAD giúp phát hiện và tháo gỡ ngay tại chỗ các yêu cầu mâu thuẫn giữa các phòng ban, rút ngắn đáng kể thời gian chốt đặc tả so với phỏng vấn đơn lẻ rời rạc.
⚠️ Lưu ý bẫy thi: Bảng hỏi diện rộng là Surveys/Questionnaires; đi xem thực tế thao tác là Observation; dựng bản mẫu giao diện là Prototyping.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1360,
    questionText: 'Sự khác biệt bản chất giữa Cấu trúc phân rã công việc (WBS) và Sơ đồ mạng dự án (Network Diagram - AON) được bài giảng Chương 3 đúc kết như thế nào?',
    options: [
      'WBS là cây phân cấp tĩnh hướng sản phẩm bàn giao, còn Sơ đồ mạng AON là mô hình động biểu diễn trình tự phụ thuộc thời gian.',
      'WBS là biểu đồ động chỉ hiển thị các công việc nằm trên đường găng, còn Sơ đồ mạng AON là danh sách tĩnh chỉ thống kê tiền lương nhân sự.',
      'WBS chỉ dành riêng cho nhà tài trợ xem chi phí dòng tiền, còn Sơ đồ mạng AON chỉ dành cho bộ phận kế toán thanh lý hợp đồng.',
      'WBS bắt buộc phải lập sau khi đã xây dựng xong toàn bộ Sơ đồ mạng AON và Biểu đồ lịch trình Gantt hoàn chỉnh.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - So sánh WBS tĩnh vs Network Diagram động):
- WBS: cây phân cấp TĨNH định hướng theo sản phẩm bàn giao (Deliverable-oriented), cho biết toàn bộ phạm vi dự án gồm những gói công việc gì (KHÔNG có mũi tên thứ tự trước sau).
- Network Diagram (AON): đồ thị có hướng ĐỘNG kết nối các hoạt động từ WBS bằng các mũi tên phụ thuộc logic (FS, SS, FF, SF) để tính toán luồng thời gian và đường găng.
✅ Giải thích đáp án đúng: WBS tĩnh (What to deliver) -> lập trước; Sơ đồ mạng AON động (Logical sequence & Time flow) -> lập sau dựa trên WBS.
⚠️ Lưu ý bẫy thi: Trình tự lập kế hoạch chuẩn luôn là Scope Statement -> WBS -> Define/Sequence Activities (AON) -> CPM/Gantt.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1350,
    questionText: 'Khi cần báo cáo tiến độ tổng thể của dự án trong buổi họp giao ban hàng tháng với Nhà tài trợ (Sponsor) và Ban giám đốc không chuyên sâu về kỹ thuật mạng CPM, công cụ trực quan nào phù hợp nhất và vì sao?',
    options: [
      'Biểu đồ Gantt, vì hiển thị trực quan thanh thời gian lịch, các cột mốc (Milestones) và tỷ lệ hoàn thành dễ đọc hơn nhiều so với sơ đồ mạng AON chằng chịt.',
      'Sơ đồ mạng AON chi tiết hàng trăm nút với đầy đủ 4 thông số ES, EF, LS, LF ở mỗi góc ô, vì lãnh đạo cấp cao chỉ quan tâm phép tính trừ Float.',
      'Tệp nhật ký biên dịch mã nguồn nhị phân của máy chủ tích hợp liên tục, vì phản ánh chính xác từng dòng lệnh đã viết.',
      'Từ điển WBS (WBS Dictionary) dài 300 trang chữ thuần túy, vì không chứa bất kỳ biểu đồ thời gian gây phân tâm nào.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Khi nào dùng Sơ đồ mạng vs Biểu đồ Gantt):
Slide Chương 3 chỉ rõ mục đích sử dụng của 2 công cụ lịch trình:
- Sơ đồ mạng (Network Diagram): công cụ phân tích kỹ thuật NỘI BỘ tối ưu cho PM để tìm phụ thuộc logic, tính đường găng và điều phối Float.
- Biểu đồ Gantt (Gantt Chart): công cụ GIAO TIẾP lý tưởng với Sponsor, Khách hàng và Ban giám đốc nhờ trục thời gian lịch trực quan, dễ đối chiếu kế hoạch – thực tế và cột mốc.
✅ Giải thích đáp án đúng: Dùng Biểu đồ Gantt để truyền thông trực quan tiến độ và cột mốc với Sponsor/BGĐ.
⚠️ Lưu ý bẫy thi: Nếu đề hỏi công cụ nào thể hiện rõ mối quan hệ phụ thuộc logic và tìm đường găng tốt hơn cho PM thì chọn Sơ đồ mạng (AON/PDM); nếu hỏi công cụ truyền thông lịch trình trực quan theo ngày tháng cho lãnh đạo/khách hàng thì chọn Gantt.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1340,
    questionText: 'Phát biểu nào dưới đây là SAI khi nói về đặc điểm và nguyên tắc xây dựng Cấu trúc phân rã công việc (WBS)?',
    options: [
      'Các nhánh trong cây WBS bắt buộc phải được sắp xếp nối tiếp theo mũi tên trình tự thời gian thực hiện từ trái sang phải.',
      'Cấp thấp nhất của WBS được gọi là Gói công việc (Work Package) cho phép ước tính thời gian và chi phí độc lập, tin cậy.',
      'WBS tuân thủ Quy tắc 100%, đảm bảo tổng phạm vi các phần tử con bằng đúng toàn bộ công việc của phần tử cha.',
      'WBS nên được thiết kế định hướng theo các sản phẩm/kết quả bàn giao (Deliverables) thay vì chỉ liệt kê động từ rời rạc.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Các nguyên tắc cốt lõi của WBS):
WBS là sơ đồ cây phân rã phạm vi theo cấu trúc thành phần – sản phẩm bàn giao (tương tự sơ đồ tổ chức cây), hoàn toàn KHÔNG biểu thị trình tự thời gian hay quan hệ phụ thuộc trước sau.
✅ Giải thích đáp án đúng: Khẳng định WBS bắt buộc sắp xếp theo mũi tên trình tự thời gian là phát biểu SAI cần tìm.
⚠️ Lưu ý bẫy thi: Ba phương án còn lại đều là định lý chuẩn xác 100% về Work Package, Quy tắc 100% và Deliverable-oriented WBS.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1330,
    questionText: 'Theo quy tắc thực hành "8/80" thường áp dụng khi kiểm tra kích thước hợp lý của một Gói công việc (Work Package) ở cấp thấp nhất của WBS, độ lớn nỗ lực thực hiện mỗi Work Package nên nằm trong khoảng nào?',
    options: [
      'Không nhỏ hơn 8 giờ công (1 ngày làm việc) và không lớn hơn 80 giờ công (khoảng 2 tuần làm việc toàn thời gian).',
      'Bắt buộc phải kéo dài tối thiểu 8 tháng và tối đa 80 tháng liên tục cho mỗi gói công việc.',
      'Phải giao cho tối thiểu 8 lập trình viên và tối đa 80 lập trình viên cùng đứng tên chịu trách nhiệm chính.',
      'Chi phí của mỗi gói công việc phải chiếm tối thiểu 8% và tối đa 80% tổng ngân sách của toàn dự án.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Handbook of PM & Slide 3 - Kích thước Work Package quy tắc 8/80):
Quy tắc kinh nghiệm 8/80 (8/80 Rule):
- Nếu Work Package < 8 giờ: chia quá vụn vặt, dẫn tới sa đà vào quản lý vi mô (micromanagement) và tốn công báo cáo.
- Nếu Work Package > 80 giờ (quá 2 tuần): gói việc quá lớn, khó ước tính chính xác và khi bị trượt tiến độ sẽ phát hiện quá muộn.
✅ Giải thích đáp án đúng: Từ 8 giờ đến 80 giờ công (1 ngày đến 2 tuần làm việc).
⚠️ Lưu ý bẫy thi: Con số 8 và 80 tính theo đơn vị GIỜ CÔNG (hours), không phải ngày hay phần trăm ngân sách.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1320,
    questionText: 'Tài liệu "Từ điển WBS" (WBS Dictionary) đi kèm với sơ đồ cây WBS trong Bộ đường cơ sở phạm vi (Scope Baseline) chứa những thông tin gì?',
    options: [
      'Mô tả chi tiết công việc, sản phẩm bàn giao, tiêu chí nghiệm thu, người phụ trách và tài nguyên từng nút WBS.',
      'Bảng giải thích nghĩa tiếng Việt của các thuật ngữ lập trình hướng đối tượng dùng để đào tạo sinh viên thực tập.',
      'Danh sách mật khẩu quản trị máy chủ và khóa bí mật chứng chỉ số SSL của môi trường vận hành thực tế.',
      'Biên bản kiểm điểm kỷ luật các thành viên đi họp trễ giờ quy định trong suốt giai đoạn đóng dự án.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (PMBOK® Guide - Scope Baseline Components):
Bộ Đường cơ sở phạm vi (Scope Baseline) gồm đúng 3 tài liệu đi liền nhau:
1. Project Scope Statement (Tuyên bố phạm vi dự án);
2. WBS (Cấu trúc phân rã công việc);
3. WBS Dictionary (Từ điển WBS) — giải thích chi tiết từng mã WBS (Code of Account, mô tả việc cần làm, Deliverable, Acceptance Criteria, người phụ trách, giả định/ràng buộc).
✅ Giải thích đáp án đúng: Vì ô hình chữ nhật trên sơ đồ cây WBS chỉ ghi tên ngắn gọn, WBS Dictionary cung cấp đầy đủ đặc tả chi tiết cho từng nút WBS.
⚠️ Lưu ý bẫy thi: Nhớ công thức vàng PMBOK: Scope Baseline = Project Scope Statement + WBS + WBS Dictionary!`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1310,
    questionText: 'Trong 4 loại quan hệ phụ thuộc giữa các hoạt động trên sơ đồ mạng AON (FS, SS, FF, SF), loại quan hệ nào phổ biến nhất (chiếm khoảng 80% trở lên các liên kết trong dự án thực tế)?',
    options: [
      'Kết thúc – Bắt đầu (Finish-to-Start - FS): công việc đứng trước phải hoàn thành thì công việc đứng sau mới bắt đầu.',
      'Bắt đầu – Kết thúc (Start-to-Finish - SF): công việc đứng trước phải bắt đầu thì công việc đứng sau mới kết thúc.',
      'Kết thúc – Kết thúc (Finish-to-Finish - FF): hai công việc bắt buộc phải đóng lại cùng một giây đồng hồ.',
      'Bắt đầu – Bắt đầu (Start-to-Start - SS): mọi công việc trong dự án đều phải khởi công đồng loạt ở ngày đầu tiên.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - 4 mối quan hệ phụ thuộc AON):
Slide Chương 3 nêu rõ:
- FS (Finish-to-Start): phổ biến nhất (~80–95% tác vụ), ví dụ: Thiết kế CSDL xong mới bắt đầu Cài đặt bảng CSDL; Code xong mới bắt đầu Unit Test mô-đun đó.
- SF (Start-to-Finish): hiếm gặp nhất.
✅ Giải thích đáp án đúng: Finish-to-Start (FS) là quan hệ mặc định và phổ biến nhất trong mọi công cụ lập lịch trình (như MS Project).
⚠️ Lưu ý bẫy thi: FS phổ biến nhất, còn SF hiếm gặp nhất.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1300,
    questionText: 'Tình huống "Hoạt động biên tập chỉnh sửa tài liệu hướng dẫn sử dụng không thể hoàn tất trọn vẹn cho đến khi hoạt động lập trình giao diện tính năng kết thúc hoàn tất" thể hiện mối quan hệ phụ thuộc logic nào?',
    options: [
      'Kết thúc – Kết thúc (Finish-to-Finish - FF).',
      'Bắt đầu – Kết thúc (Start-to-Finish - SF).',
      'Bắt đầu – Bắt đầu (Start-to-Start - SS).',
      'Độc lập hoàn toàn không có liên kết mạng.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Quan hệ Finish-to-Finish / FF):
Người viết tài liệu hướng dẫn có thể bắt đầu soạn bản nháp song song trong lúc dev đang code giao diện, nhưng không thể chốt hoàn tất bản tài liệu cuối cùng (Finish B) cho tới khi giao diện phần mềm đã chốt xong hoàn toàn (Finish A).
✅ Giải thích đáp án đúng: Finish-to-Finish (FF) — Công việc A phải kết thúc thì Công việc B mới có thể kết thúc.
⚠️ Lưu ý bẫy thi: Nếu đề nói "A bắt đầu thì B bắt đầu chạy song song theo sau" -> chọn SS; nếu nói "A kết thúc thì B mới kết thúc được" -> chọn FF.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1290,
    questionText: 'Tại sao Đường găng (Critical Path) trên sơ đồ mạng lại đồng thời mang hai tính chất tưởng như trái ngược nhau: vừa là "đường dài nhất" trong sơ đồ mạng, vừa cho biết "thời gian hoàn thành ngắn nhất" của toàn dự án?',
    options: [
      'Vì dự án chỉ xong khi mọi nhánh đều hoàn tất, nên nhánh dài nhất quy định thời gian tối thiểu để xong toàn dự án.',
      'Vì các công việc trên đường găng luôn có thời gian dự trữ Float lớn nhất nên có thể tùy ý kéo dài hoặc rút ngắn về 0 ngày.',
      'Vì tất cả các nhánh không găng trên sơ đồ mạng đều tự động bị hủy bỏ không cần thực hiện khi dự án đi vào giai đoạn triển khai.',
      'Vì đường găng chỉ tính tổng thời gian của các cột mốc Milestone có thời lượng bằng 0 ngày trên biểu đồ Gantt.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Bản chất Đường găng CPM):
Giả sử dự án có 3 nhánh song song mất 10 ngày, 12 ngày và 18 ngày. Để toàn dự án hoàn thành, cả 3 nhánh đều phải xong -> dự án sớm nhất cũng phải mất 18 ngày mới xong hết được!
✅ Giải thích đáp án đúng: Chuỗi dài nhất trên sơ đồ mạng (18 ngày) quy định thời gian ngắn nhất (sớm nhất) mà toàn dự án có thể hoàn tất.
⚠️ Lưu ý bẫy thi: Đây là câu bẫy khái niệm kinh điển nhất của đề thi QLDA: Đường găng = Chuỗi DÀI NHẤT trong mạng = Thời gian hoàn thành NGẮN NHẤT (sớm nhất) của dự án!`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1280,
    questionText: 'Ý nghĩa thực tiễn của đặc điểm "Cột mốc (Milestone) có thời lượng bằng 0 ngày" trong quản lý tiến độ dự án là gì?',
    options: [
      'Milestone không tốn giờ công mà là điểm đánh dấu hoàn tất một giai đoạn hoặc sản phẩm quan trọng để kiểm soát.',
      'Milestone là những công việc thừa đã bị khách hàng cắt bỏ khỏi hợp đồng nên không được phép hiển thị trên Biểu đồ Gantt.',
      'Milestone cho phép lập trình viên nghỉ làm việc toàn bộ các ngày trước đó mà vẫn được tính hoàn thành 100% khối lượng.',
      'Milestone là các gói công việc dự phòng ẩn dùng để giấu ngân sách kê khống của người quản lý dự án.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Khái niệm Milestone):
Milestone (Cột mốc) là một thời điểm hoặc sự kiện trọng đại trong lịch trình dự án (ví dụ: Ký duyệt SRS, Hoàn tất UAT, Go-live hệ thống). Bản thân Milestone không phải là một tác vụ làm việc nên có Duration = 0 ngày và Effort = 0 giờ, thường ký hiệu bằng hình thoi (♦) trên biểu đồ Gantt.
✅ Giải thích đáp án đúng: Là điểm mốc thời gian (Duration = 0) đánh dấu hoàn thành giai đoạn/deliverable quan trọng để kiểm tra và báo cáo cấp cao.
⚠️ Lưu ý bẫy thi: Trên biểu đồ Gantt chuẩn (như MS Project), hình thoi đen đặc là cột mốc kế hoạch/hoàn thành, còn biểu tượng cột mốc rỗng/dịch chuyển thể hiện sự trượt mốc (slipped milestone).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1270,
    questionText: 'Hai nguyên nhân gốc rễ nào được Frederick Brooks chỉ ra để giải thích tại sao việc bổ sung thêm lập trình viên vào một dự án phần mềm đang bị trễ hạn lại làm dự án trễ hơn nữa?',
    options: [
      'Thời gian kèm cặp người mới làm giảm năng suất người cũ, cộng với sự bùng nổ kênh giao tiếp n(n-1)/2.',
      'Lập trình viên mới luôn viết mã nhanh gấp ba lần người cũ làm hệ thống máy chủ kiểm thử bị quá tải bộ nhớ đệm.',
      'Việc tăng nhân sự làm giảm tổng chi phí lương trực tiếp của dự án khiến nhà tài trợ thu hồi lại ngân sách phần cứng.',
      'Số lượng kênh giao tiếp trong nhóm tự động giảm về bằng 1 mỗi khi bổ sung thêm một thành viên mới vào đội dự án.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Giải thích Định luật Brooks):
Slide Chương 3 giải thích Định luật Brooks bằng đúng 2 cơ chế:
1. Ramp-up time (Thời gian làm quen & đào tạo): công việc phần mềm có tính phụ thuộc tư duy cao, các kỹ sư kỳ cựu đang vội code phải dừng tay để giải thích kiến trúc và nghiệp vụ cho người mới.
2. Communication overhead: số kênh trao đổi tăng bùng nổ theo công thức n(n-1)/2 khiến thời gian họp hành, đồng bộ và xử lý xung đột tích hợp tăng vọt.
✅ Giải thích đáp án đúng: Ramp-up time + Bùng nổ kênh giao tiếp n(n-1)/2.
⚠️ Lưu ý bẫy thi: Định luật Brooks nhấn mạnh "Man-Month là một huyền thoại" vì người và tháng KHÔNG thể hoán đổi tuyến tính cho nhau trong công việc phần mềm phức tạp (9 phụ nữ không thể sinh 1 em bé trong 1 tháng!).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1260,
    questionText: 'Biểu đồ cột hiển thị khối lượng nguồn nhân lực cần phân bổ cho dự án theo từng tuần/tháng kèm vạch giới hạn công suất tối đa (100%) để giúp PM phát hiện sớm hiện tượng quá tải (Over-allocation) được gọi là gì?',
    options: [
      'Biểu đồ tần suất nguồn lực (Resource Histogram).',
      'Biểu đồ xương cá nguyên nhân – kết quả (Fishbone Diagram).',
      'Biểu đồ phân tán tương quan (Scatter Diagram).',
      'Cây quyết định giá trị tiền tệ (Decision Tree).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 & PMBOK - Resource Histogram):
Resource Histogram là biểu đồ cột thẳng đứng biểu diễn số giờ công hoặc số lượng nhân sự theo từng kỳ thời gian. Bất kỳ cột nào vượt lên trên vạch công suất tối đa sẵn có (Maximum Availability / 100%) đều cảnh báo trực quan tình trạng Over-allocation cần cân bằng tải (Resource Leveling).
✅ Giải thích đáp án đúng: Biểu đồ tần suất nguồn lực (Resource Histogram).
⚠️ Lưu ý bẫy thi: Fishbone và Scatter là công cụ Quản lý chất lượng; Decision Tree là công cụ Phân tích rủi ro định lượng.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1250,
    questionText: 'Khi nào kỹ thuật ước lượng thời gian PERT 3 điểm (O, M, P) phát huy giá trị vượt trội hơn hẳn so với phương pháp ước lượng 1 điểm tất định trong CPM truyền thống?',
    options: [
      'Khi dự án CNTT nghiên cứu áp dụng công nghệ mới có mức độ bất định, rủi ro kỹ thuật cao và thiếu dữ liệu lịch sử lặp lại chính xác.',
      'Khi công việc hoàn toàn lặp lại máy móc hàng nghìn lần với thời gian cố định tuyệt đối đến từng giây không bao giờ sai lệch.',
      'Khi dự án đã hoàn thành nghiệm thu và đóng toàn bộ hợp đồng nên mọi số liệu thời gian thực tế đã trở thành quá khứ.',
      'Khi người quản lý dự án muốn bỏ qua hoàn toàn việc xác định quan hệ phụ thuộc giữa các gói công việc.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Khi nào dùng PERT vs CPM):
CPM sử dụng 1 ước tính thời lượng xác định duy nhất cho mỗi việc (phù hợp công việc quen thuộc, ít biến động). Ngược lại, PERT đưa rủi ro và độ bất định trực tiếp vào mô hình thông qua 3 kịch bản Lạc quan (O) – Khả dĩ (M) – Bi quan (P) để tính kỳ vọng có trọng số và phương sai rủi ro.
✅ Giải thích đáp án đúng: Rất hữu hiệu cho dự án R&D và phần mềm mới có độ không chắc chắn cao.
⚠️ Lưu ý bẫy thi: Tác vụ càng có khoảng cách (P - O) rộng thì độ lệch chuẩn σ = (P - O)/6 càng lớn, tức rủi ro biến động tiến độ càng cao.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1240,
    questionText: 'Sự khác biệt đúng giữa "Effort" (Nỗ lực / Giờ công) và "Duration" (Thời lượng lịch trình) của một công việc dự án là gì?',
    options: [
      'Effort là tổng số giờ/ngày công lao động thực tế, còn Duration là khoảng thời gian lịch trôi qua từ đầu đến cuối việc.',
      'Effort luôn luôn lớn hơn Duration đúng hai lần trong mọi công việc bất kể số lượng nhân sự tham gia nhiều hay ít.',
      'Effort chỉ tính cả ngày nghỉ cuối tuần và lễ Tết, còn Duration chỉ đếm số dòng mã nguồn mà lập trình viên gõ được.',
      'Effort và Duration là hai thuật ngữ đồng nghĩa tuyệt đối, luôn có cùng giá trị số và cùng đơn vị đo trong mọi dự án.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Effort vs Duration):
Ví dụ minh họa trực quan:
- Nếu 1 việc cần 40 giờ công (Effort = 40 Person-Hours) giao cho 2 người cùng làm full-time (8h/ngày) -> mất 2,5 ngày làm việc (Duration = 2,5 ngày, Effort > Duration tính theo giờ lịch 20h).
- Ngược lại, 1 chuyên gia làm bán thời gian 2h/ngày để hoàn tất 10 giờ công (Effort = 10h) -> kéo dài suốt 5 ngày làm việc trên lịch (Duration = 5 ngày = 40h lịch).
✅ Giải thích đáp án đúng: Effort đo lượng công sức nhân công bỏ ra (dùng để tính CHI PHÍ lương); Duration đo độ dài thời gian lịch trôi qua (dùng để tính TIẾN ĐỘ đường găng).
⚠️ Lưu ý bẫy thi: Nhớ quy tắc vàng: Effort gắn với tính Chi phí (Cost), còn Duration gắn với tính Lịch trình đường găng (Schedule)!`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1230,
    questionText: 'Quy trình "Xác nhận phạm vi" (Validate Scope) trong chuẩn PMBOK khác với quy trình "Kiểm soát chất lượng" (Control Quality / QC) ở trọng tâm nào?',
    options: [
      'Validate Scope hướng tới nghiệm thu chính thức từ khách hàng, còn Control Quality kiểm tra tính đúng đắn kỹ thuật nội bộ.',
      'Validate Scope do lập trình viên tự chạy kiểm thử đơn vị lúc viết mã, còn Control Quality chỉ do kế toán trưởng ký khi giải ngân tạm ứng.',
      'Validate Scope luôn luôn phải thực hiện trước khi bắt đầu lập trình, còn Control Quality chỉ làm một lần sau khi thanh lý hợp đồng 2 năm.',
      'Validate Scope dùng để tìm lỗi cú pháp mã nguồn, còn Control Quality dùng để lập Điều lệ dự án Project Charter.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (PMBOK® Guide - Validate Scope vs Control Quality):
- Control Quality (QC): kiểm tra nội bộ xem sản phẩm bàn giao có đúng đặc tả kỹ thuật và không còn lỗi không (Correctness) -> đầu ra là Verified Deliverables.
- Validate Scope: cùng Khách hàng / Sponsor rà soát Verified Deliverables (thường qua UAT) để lấy chữ ký nghiệm thu chính thức (Formal Acceptance) -> đầu ra là Accepted Deliverables.
✅ Giải thích đáp án đúng: Control Quality kiểm tra tính đúng đắn kỹ thuật (thường làm trước), Validate Scope lấy nghiệm thu chính thức từ khách hàng (làm ngay sau hoặc song hành).
⚠️ Lưu ý bẫy thi: Cặp từ khóa vàng PMBOK: Control Quality -> Verified Deliverables (Correctness); Validate Scope -> Accepted Deliverables (Formal Acceptance).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1220,
    questionText: 'Khi thiết kế Cấu trúc phân rã công việc (WBS) cho một dự án phát triển hệ thống phần mềm theo mô hình tuyến tính qua các giai đoạn vòng đời, cách tổ chức các nhánh Cấp 1 (Level 1) nào thường được sử dụng phổ biến?',
    options: [
      'Tổ chức Cấp 1 theo các giai đoạn chính của vòng đời dự án rồi phân rã các sản phẩm bàn giao con bên dưới.',
      'Tổ chức Cấp 1 theo họ tên bảng chữ cái của từng nhân viên đang làm việc tại phòng hành chính nhân sự công ty.',
      'Tổ chức Cấp 1 chỉ gồm duy nhất một ô công việc gộp chung toàn bộ dự án mà không chia bất kỳ nhánh con nào.',
      'Tổ chức Cấp 1 theo danh sách các quán cà phê và địa điểm họp mặt ngoài giờ của các thành viên đội dự án.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 & PMBOK - Cách tiếp cận tổ chức WBS Cấp 1):
Trên thực tế và trong bài giảng Chương 3, Cấp 1 của WBS (ngay dưới Cấp 0 - Tên dự án) thường được tổ chức theo 1 trong 2 cách chuẩn:
1. Theo các giai đoạn vòng đời dự án (Phase-based WBS) — rất hợp dự án phát triển tuần tự qua các pha;
2. Theo các gói sản phẩm/phân hệ bàn giao chính (Major Deliverables-based WBS).
✅ Giải thích đáp án đúng: Phân chia Cấp 1 theo các giai đoạn chính (kèm nhánh Quản lý dự án) rồi tiếp tục phân rã các sản phẩm bàn giao cụ thể xuống Cấp 2 và Work Package.
⚠️ Lưu ý bẫy thi: Tuyệt đối không quên nhánh "Quản lý dự án" trong WBS vì bản thân công tác QLDA cũng tiêu tốn giờ công và tạo ra các tài liệu bàn giao quản trị.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1210,
    questionText: 'Kỹ thuật thu thập yêu cầu "Xây dựng bản mẫu" (Prototyping / Wireframing) đặc biệt hữu ích trong bối cảnh dự án CNTT nào dưới đây?',
    options: [
      'Khi người dùng cuối khó hình dung hệ thống tương lai qua văn bản chữ thuần túy và cần tương tác trực quan với màn hình mẫu để phản hồi sớm yêu cầu.',
      'Khi hệ thống chỉ xử lý thuật toán nén dữ liệu chạy ngầm trên nhân hệ điều hành mà hoàn toàn không có giao diện hay tương tác người dùng.',
      'Khi đội dự án muốn bỏ qua toàn bộ việc trao đổi với khách hàng để tự ấn định mọi quy tắc nghiệp vụ tài chính.',
      'Khi dự án đã bước sang bước thanh lý hợp đồng và lưu trữ hồ sơ vào kho lưu trữ của doanh nghiệp.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Kỹ thuật thu thập yêu cầu Prototyping):
Khách hàng thường rơi vào tâm lý "Tôi chưa biết rõ mình muốn gì cho tới khi nhìn thấy nó trên màn hình" (IKIWISI - I'll Know It When I See It).
✅ Giải thích đáp án đúng: Bản mẫu giao diện (Mockup, Wireframe, Interactive Prototype) biến ý tưởng trừu tượng thành trải nghiệm hữu hình để khách hàng góp ý chỉnh sửa ngay ở giai đoạn Lập kế hoạch với chi phí cực rẻ.
⚠️ Lưu ý bẫy thi: Khi trình chiếu Prototype, PM cần giải thích rõ cho khách hàng hiểu đây là bản mẫu giao diện chưa có logic backend đầy đủ, tránh khách hàng lầm tưởng phần mềm đã code xong 90%!`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1205,
    questionText: 'Công cụ phần mềm chuyên dụng nào dưới đây hỗ trợ mạnh mẽ và trực tiếp nhất cho người Quản lý dự án trong việc xây dựng WBS, thiết lập phụ thuộc mạng AON, tự động tính Đường găng CPM, vẽ Biểu đồ Gantt và cân bằng nguồn lực?',
    options: [
      'Microsoft Project (hoặc Primavera P6).',
      'Microsoft Paint (hoặc Notepad cơ bản).',
      'Trình nghe nhạc Windows Media Player.',
      'Công cụ dọn rác ổ cứng Disk Cleanup.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 & Đề thi thực tế QLDA CNTT - Công cụ phần mềm QLDA):
Microsoft Project (MS Project) và Oracle Primavera là bộ công cụ lập lịch trình chuyên nghiệp chuẩn công nghiệp tích hợp sẵn WBS, Gantt Chart, Network Diagram, Resource Sheet/Histogram, Resource Leveling và theo dõi Baseline/EVM. (Trong khi MS Excel mạnh về bảng tính dự toán tài chính, MS Word mạnh về soạn thảo báo cáo văn bản).
✅ Giải thích đáp án đúng: Microsoft Project (hoặc Primavera P6).
⚠️ Lưu ý bẫy thi: Trong các đề thi trắc nghiệm Việt Nam hỏi về bộ Office: Lập lịch biểu/Gantt/CPM -> MS Project; Bảng tính dự toán kinh phí -> MS Excel; Soạn báo cáo văn bản -> MS Word.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1200,
    questionText: 'Khi tính toán lượt đi xuôi (Forward Pass) và lượt đi ngược (Backward Pass) trên sơ đồ mạng CPM, mục đích chính của mỗi lượt tính là gì?',
    options: [
      'Lượt đi xuôi tìm Thời điểm bắt đầu sớm (ES) và hoàn thành sớm (EF); lượt đi ngược tìm Thời điểm hoàn thành muộn (LF) và bắt đầu muộn (LS).',
      'Lượt đi xuôi dùng để tính lương trực tiếp cho lập trình viên; lượt đi ngược dùng để khấu trừ thuế thu nhập cá nhân cuối năm.',
      'Lượt đi xuôi tìm các rủi ro bên ngoài tổ chức; lượt đi ngược dùng để xóa bỏ các gói công việc không nằm trên đường găng.',
      'Lượt đi xuôi tìm Thời điểm bắt đầu muộn (LS); lượt đi ngược chỉ dùng để đếm tổng số thành viên trong ban chỉ đạo.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 & Handbook of PM - Forward Pass & Backward Pass in CPM):
- Forward Pass (Lượt đi xuôi từ đầu đến cuối mạng): tính ES và EF = ES + Duration (tại nút hội tụ nhiều nhánh đi vào, lấy MAX các EF trước đó) -> xác định thời gian hoàn thành sớm nhất của dự án.
- Backward Pass (Lượt đi ngược từ cuối về đầu mạng): tính LF và LS = LF - Duration (tại nút rẽ nhiều nhánh đi ra, lấy MIN các LS sau đó) -> từ đó tính Float = LS - ES = LF - EF.
✅ Giải thích đáp án đúng: Đi xuôi tìm ES, EF (lấy Max khi hội tụ); đi ngược tìm LF, LS (lấy Min khi phân nhánh).
⚠️ Lưu ý bẫy thi: Nhớ mẹo giải bài tập mạng CPM cực nhanh: "Đi xuôi cộng thêm chọn MAX; đi ngược trừ lùi chọn MIN"!`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1195,
    questionText: 'Trong kỹ thuật Lập kế hoạch cuốn chiếu (Rolling Wave Planning) của PMBOK, người Quản lý dự án phân rã công việc theo nguyên tắc nào?',
    options: [
      'Lập kế hoạch chi tiết cho công việc sắp làm trong ngắn hạn, còn hạng mục xa giữ mức tổng quát và làm rõ dần khi đến gần.',
      'Từ chối lập bất kỳ kế hoạch hay ngân sách nào cho toàn bộ dự án và chỉ giao việc ngẫu nhiên vào đầu mỗi buổi sáng.',
      'Bắt buộc phải chốt cứng chi tiết từng giờ làm việc của năm thứ 5 ngay từ ngày đầu tiên khởi tạo dự án dù chưa có thông tin.',
      'Hủy bỏ toàn bộ cấu trúc WBS cũ mỗi cuối tuần để viết lại tên dự án và thay đổi nhà tài trợ mới hàng tháng.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (PMBOK® Guide - Rolling Wave Planning & Planning Package):
Rolling Wave Planning là hình thức làm rõ dần (Progressive Elaboration): công việc sắp triển khai trong vài tuần/Sprint tới được phân rã chi tiết tới cấp Work Package; còn phần việc của 6 tháng sau chưa đủ thông tin chi tiết thì giữ ở cấp cao hơn (gọi là Planning Package) và sẽ phân rã chi tiết khi tiến đến gần mốc đó.
✅ Giải thích đáp án đúng: Chi tiết hóa công việc gần, giữ mức tổng quát cho công việc xa và cuốn chiếu làm rõ dần.
⚠️ Lưu ý bẫy thi: Rolling Wave Planning là kỹ thuật lập kế hoạch chuẩn mực, hoàn toàn khác với làm việc tùy tiện không có kế hoạch tổng thể.`
  },

  // ==================== EASY (23 câu) ====================
  {
    difficulty: 'easy',
    difficultyRating: 1095,
    questionText: 'Ba Đường cơ sở (Triple Baselines) quan trọng nhất được thiết lập và phê duyệt ở cuối giai đoạn Lập kế hoạch dự án làm chuẩn tham chiếu đo lường hiệu suất gồm những đường cơ sở nào?',
    options: [
      'Đường cơ sở phạm vi (Scope Baseline), Đường cơ sở tiến độ (Schedule Baseline) và Đường cơ sở chi phí (Cost Baseline).',
      'Đường cơ sở nhân sự (HR Baseline), Đường cơ sở mua sắm (Procurement Baseline) và Đường cơ sở rủi ro (Risk Baseline).',
      'Đường cơ sở truyền thông (Comm Baseline), Đường cơ sở phần cứng (HW Baseline) và Đường cơ sở bảo trì (Ops Baseline).',
      'Đường cơ sở tiếp thị (Marketing Baseline), Đường cơ sở bán lẻ (Sales Baseline) và Đường cơ sở hậu mãi (CRM Baseline).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Xác lập 3 Baselines trong Planning):
Ba đường cơ sở hợp thành Performance Measurement Baseline (Đường cơ sở đo lường hiệu suất) của dự án gồm:
1. Scope Baseline (Phạm vi);
2. Schedule Baseline (Tiến độ);
3. Cost Baseline (Chi phí).
✅ Giải thích đáp án đúng: Scope Baseline, Schedule Baseline và Cost Baseline.
⚠️ Lưu ý bẫy thi: Một khi Baseline đã được Sponsor phê duyệt, mọi sự thay đổi lên Baseline đều phải đi qua quy trình Kiểm soát thay đổi chính thức (Change Control).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1090,
    questionText: 'Từ viết tắt WBS trong lập kế hoạch phạm vi dự án là viết tắt của cụm từ tiếng Anh nào?',
    options: [
      'Work Breakdown Structure (Cấu trúc phân rã công việc).',
      'Web Browser System (Hệ thống trình duyệt web).',
      'Weekly Budget Sheet (Bảng ngân sách hàng tuần).',
      'Worker Bonus Schedule (Lịch chi thưởng công nhân).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - WBS):
WBS là viết tắt của Work Breakdown Structure (Cấu trúc phân rã công việc / Cấu trúc phân chia công việc), phân tách phân cấp hướng sản phẩm bàn giao đối với toàn bộ công việc dự án.
✅ Giải thích đáp án đúng: Work Breakdown Structure (Cấu trúc phân rã công việc).
⚠️ Lưu ý bẫy thi: Phân biệt WBS (phân rã công việc), OBS (Organizational Breakdown Structure - phân rã cơ cấu tổ chức) và RBS (Risk/Resource Breakdown Structure).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1085,
    questionText: 'Đơn vị phần tử nằm ở cấp độ phân rã thấp nhất trong Cấu trúc phân rã công việc (WBS), nơi có thể ước tính thời gian, chi phí và phân công một người chịu trách nhiệm rõ ràng, được gọi là gì?',
    options: [
      'Gói công việc (Work Package).',
      'Danh mục đầu tư (Portfolio).',
      'Điều lệ dự án (Project Charter).',
      'Ban chỉ đạo (Steering Committee).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Cấp bậc của WBS):
Phân cấp WBS trên slide: Cấp 0 (Toàn dự án) → Cấp 1 (Giai đoạn / Sản phẩm chính) → Cấp 2 (Summary Tasks) → Cấp thấp nhất gọi là Work Package (Gói công việc).
✅ Giải thích đáp án đúng: Gói công việc (Work Package).
⚠️ Lưu ý bẫy thi: Mỗi Work Package phải gắn với một Deliverable kiểm chứng được và có đúng 1 Owner chịu trách nhiệm.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1080,
    questionText: 'Quy tắc nào của WBS yêu cầu tổng công việc ở các nhánh con phải bao phủ vừa khít toàn bộ phạm vi của nút cha (không bỏ sót việc cần làm và không chứa thêm việc thừa ngoài phạm vi)?',
    options: [
      'Quy tắc 100% (100% Rule).',
      'Quy tắc Pareto 80/20.',
      'Quy tắc 3-Sigma.',
      'Quy tắc 7 điểm kiểm soát.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Quy tắc 100% của WBS):
Quy tắc 100% (100% Rule) là nguyên lý thiết kế quan trọng số một của WBS: WBS phải bao gồm 100% công việc được xác định bởi phạm vi dự án, và tổng các nút con của bất kỳ nút cha nào cũng phải bằng đúng 100% công việc của nút cha đó.
✅ Giải thích đáp án đúng: Quy tắc 100% (100% Rule).
⚠️ Lưu ý bẫy thi: Pareto 80/20, 3-Sigma và quy tắc 7 điểm đều là các quy tắc thuộc Quản lý chất lượng, không phải WBS.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1075,
    questionText: 'Từ viết tắt RTM trong quản lý yêu cầu dự án phần mềm đại diện cho công cụ nào?',
    options: [
      'Requirements Traceability Matrix (Ma trận truy vết yêu cầu).',
      'Real-Time Messaging (Nhắn tin thời gian thực).',
      'Resource Time Multiplier (Hệ số nhân thời gian nguồn lực).',
      'Remote Terminal Monitor (Màn hình thiết bị đầu cuối từ xa).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - RTM):
RTM là viết tắt của Requirements Traceability Matrix (Ma trận truy vết yêu cầu), bảng ánh xạ kết nối mỗi yêu cầu từ nguồn gốc kinh doanh cho tới thiết kế kiến trúc, mã nguồn và ca kiểm thử nghiệm thu.
✅ Giải thích đáp án đúng: Requirements Traceability Matrix (Ma trận truy vết yêu cầu).
⚠️ Lưu ý bẫy thi: Phân biệt RTM (Requirements Traceability Matrix - truy vết yêu cầu) với RAM (Responsibility Assignment Matrix - ma trận phân công trách nhiệm nhân sự).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1070,
    questionText: 'Từ viết tắt AON trong kỹ thuật vẽ sơ đồ mạng tiến độ dự án có nghĩa tiếng Anh là gì?',
    options: [
      'Activity-on-Node (Biểu diễn công việc trên nút).',
      'Allocation-of-Network (Cấp phát băng thông mạng).',
      'Approval-on-Notice (Phê duyệt theo thông báo).',
      'Analysis-of-Numbers (Phân tích chuỗi số học).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Sơ đồ mạng AON / PDM):
AON là viết tắt của Activity-on-Node (còn gọi là Precedence Diagramming Method - PDM), trong đó mỗi nút (hình hộp chữ nhật) đại diện cho một công việc/hoạt động và các mũi tên nối giữa các nút thể hiện mối quan hệ phụ thuộc logic.
✅ Giải thích đáp án đúng: Activity-on-Node (Biểu diễn công việc trên nút).
⚠️ Lưu ý bẫy thi: Phương pháp cũ hơn là AOA (Activity-on-Arrow - biểu diễn công việc trên mũi tên, cần dùng biến giả dummy), còn chuẩn phổ biến hiện nay trong Slide 3 và MS Project là AON.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1065,
    questionText: 'Trong kỹ thuật ước lượng PERT 3 điểm theo phân phối Beta, công thức chuẩn để tính Thời gian kỳ vọng (T_E) từ thời gian Lạc quan (O), Khả dĩ nhất (M) và Bi quan (P) là công thức nào?',
    options: [
      'T_E = (O + 4M + P) / 6.',
      'T_E = (O + M + P) / 6.',
      'T_E = (4O + M + 4P) / 6.',
      'T_E = (P - O) / 6.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Công thức PERT 3 điểm):
Theo phân phối Beta trong PERT:
- Thời gian kỳ vọng có trọng số: T_E = (O + 4M + P) / 6 (giá trị khả dĩ nhất M có trọng số gấp 4 lần O và P).
- Độ lệch chuẩn: σ = (P - O) / 6.
✅ Giải thích đáp án đúng: T_E = (O + 4M + P) / 6.
⚠️ Lưu ý bẫy thi: Công thức (P - O) / 6 ở phương án nhiễu là công thức tính Độ lệch chuẩn (σ), không phải thời gian kỳ vọng T_E!`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1060,
    questionText: 'Một công việc có ước lượng thời gian lạc quan O = 4 ngày, thời gian khả dĩ nhất M = 5 ngày và thời gian bi quan P = 12 ngày. Áp dụng công thức PERT, thời gian kỳ vọng (T_E) của công việc này bằng bao nhiêu?',
    options: [
      '6 ngày.',
      '7 ngày.',
      '5 ngày.',
      '8 ngày.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 & Bài tập cơ bản PERT):
Thay số trực tiếp vào công thức PERT:
T_E = (O + 4M + P) / 6 = (4 + 4 × 5 + 12) / 6 = (4 + 20 + 12) / 6 = 36 / 6 = 6 ngày.
✅ Giải thích đáp án đúng: 6 ngày.
⚠️ Lưu ý bẫy thi: Nếu lấy trung bình cộng (4 + 5 + 12) / 3 sẽ ra nhầm đáp án nhiễu 7 ngày.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1055,
    questionText: 'Trong phương pháp Đường găng (CPM - Critical Path Method), mọi công việc nằm trên đường găng (khi không có ràng buộc áp đặt ngày cứng từ bên ngoài) đều có thời gian dự trữ toàn phần (Total Float / Slack) bằng bao nhiêu?',
    options: [
      'Bằng 0.',
      'Bằng 100.',
      'Lớn hơn thời lượng dự án.',
      'Luôn là số nguyên âm.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Đặc tính Đường găng CPM):
Trên đường găng chuẩn, thời điểm bắt đầu sớm bằng thời điểm bắt đầu muộn (ES = LS) và hoàn thành sớm bằng hoàn thành muộn (EF = LF), do đó độ trễ dự trữ Float (Slack) = LS - ES = LF - EF = 0.
✅ Giải thích đáp án đúng: Bằng 0 (bất kỳ sự chậm trễ nào trên công việc đường găng đều làm trễ ngay ngày kết thúc toàn dự án).
⚠️ Lưu ý bẫy thi: Ghi nhớ từ khóa phản xạ tức thì: Công việc trên Đường găng <=> Float (Slack) = 0.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1050,
    questionText: 'Công thức tính độ trễ dự trữ toàn phần (Total Float / Slack) của một hoạt động trên sơ đồ mạng CPM là gì?',
    options: [
      'Float = LS - ES (hoặc LF - EF).',
      'Float = ES + EF (hoặc LS + LF).',
      'Float = EF - ES (hoặc LF - LS).',
      'Float = (O + 4M + P) / 6.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Công thức tính Float trong CPM):
- ES (Early Start): Bắt đầu sớm; EF (Early Finish): Hoàn thành sớm.
- LS (Late Start): Bắt đầu muộn; LF (Late Finish): Hoàn thành muộn.
- Độ trễ cho phép (Total Float) = LS - ES = LF - EF.
✅ Giải thích đáp án đúng: Float = LS - ES (hoặc LF - EF).
⚠️ Lưu ý bẫy thi: Hiệu số (EF - ES) chỉ là Thời lượng thực hiện (Duration) của bản thân công việc đó chứ không phải Float!`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1045,
    questionText: 'Trong lập kế hoạch tiến độ, một điểm sự kiện quan trọng đánh dấu sự hoàn tất của một giai đoạn hoặc sản phẩm bàn giao chính và có thời lượng (Duration) bằng 0 được gọi là gì?',
    options: [
      'Cột mốc (Milestone).',
      'Gói công việc (Work Package).',
      'Đường găng (Critical Path).',
      'Độ trễ chờ (Lag Time).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Milestone):
Milestone (Cột mốc) là sự kiện kiểm soát quan trọng trên lịch trình dự án với Duration = 0 ngày.
✅ Giải thích đáp án đúng: Cột mốc (Milestone).
⚠️ Lưu ý bẫy thi: Cứ thấy dữ kiện "điểm đánh dấu sự kiện quan trọng, thời lượng = 0 ngày" là chọn ngay Milestone.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1040,
    questionText: 'Công thức toán học tính tổng số kênh giao tiếp (Communication Channels) tiềm năng trong một đội dự án gồm n người tham gia là gì?',
    options: [
      'C = n × (n - 1) / 2.',
      'C = n × (n + 2) / 4.',
      'C = 2 × n - 1.',
      'C = n² + n.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Công thức kênh giao tiếp Brooks / PMBOK):
Mỗi cặp 2 người trong tổng số n người tạo thành 1 kênh giao tiếp hai chiều (tổ hợp chập 2 của n phần tử): C = n(n - 1) / 2.
✅ Giải thích đáp án đúng: n × (n - 1) / 2.
⚠️ Lưu ý bẫy thi: Hãy kiểm tra nhanh bằng n = 2 người -> chỉ có 1 kênh giữa 2 người: 2 × (2 - 1) / 2 = 1 (đúng ngay, không bao giờ nhầm dấu cộng hay trừ!).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1035,
    questionText: 'Một nhóm dự án CNTT có tất cả 8 thành viên (bao gồm cả người Quản lý dự án). Tổng số kênh giao tiếp giữa các thành viên trong nhóm là bao nhiêu?',
    options: [
      '28 kênh giao tiếp.',
      '16 kênh giao tiếp.',
      '56 kênh giao tiếp.',
      '8 kênh giao tiếp.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Bài tập tính số kênh giao tiếp):
Áp dụng công thức với n = 8:
Số kênh giao tiếp = n(n - 1) / 2 = 8 × 7 / 2 = 56 / 2 = 28 kênh.
✅ Giải thích đáp án đúng: 28 kênh giao tiếp.
⚠️ Lưu ý bẫy thi: Nếu đề ghi "Đội dự án gồm 7 lập trình viên VÀ 1 người Quản lý dự án" thì nhớ cộng cả PM thành n = 8 người trước khi thay vào công thức!`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1030,
    questionText: 'Định luật nổi tiếng nào trong kỹ thuật phần mềm phát biểu rằng: "Việc bổ sung thêm nhân lực vào một dự án phần mềm đang bị trễ tiến độ chỉ làm cho dự án đó càng trễ hơn"?',
    options: [
      'Định luật Brooks (Brooks\'s Law).',
      'Định luật Moore (Moore\'s Law).',
      'Nguyên lý Pareto 80/20.',
      'Tháp nhu cầu Maslow.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Định luật Brooks):
Trong tác phẩm kinh điển "The Mythical Man-Month" (1975), Frederick P. Brooks Jr. đúc kết Định luật Brooks: "Adding manpower to a late software project makes it later".
✅ Giải thích đáp án đúng: Định luật Brooks (Brooks's Law).
⚠️ Lưu ý bẫy thi: Định luật Moore nói về mật độ bóng bán dẫn trên vi mạch tăng gấp đôi sau ~18–24 tháng, không phải nhân sự dự án.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1025,
    questionText: 'Hiện tượng một nhân sự chuyên môn bị giao nhiều đầu việc trùng thời điểm khiến tổng khối lượng giờ công yêu cầu vượt quá 100% quỹ thời gian làm việc sẵn có được gọi là gì?',
    options: [
      'Phân bổ quá tải nguồn lực (Resource Over-allocation).',
      'Đóng băng phạm vi dự án (Scope Freezing).',
      'Giải phóng quỹ dự phòng (Reserve Release).',
      'Nghiệm thu sản phẩm bàn giao (Scope Validation).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Over-allocation):
Over-allocation xảy ra khi một tài nguyên được gán cho nhiều tác vụ diễn ra cùng lúc với tổng mức sử dụng > 100% năng lực cung ứng (ví dụ 1 người phải làm 16 giờ trong ngày làm việc 8 giờ).
✅ Giải thích đáp án đúng: Phân bổ quá tải nguồn lực (Resource Over-allocation).
⚠️ Lưu ý bẫy thi: Công cụ hóa giải trực tiếp Over-allocation trên lịch trình chính là Resource Leveling (Cân bằng nguồn lực).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1020,
    questionText: 'Kỹ thuật điều chỉnh ngày bắt đầu và ngày kết thúc của các hoạt động (thường bằng cách trì hoãn các việc có Float hoặc tách việc song song thành tuần tự) nhằm giải quyết xung đột quá tải nguồn lực được gọi là gì?',
    options: [
      'Cân bằng nguồn lực (Resource Leveling).',
      'Phân tích chi phí – lợi ích (Cost-Benefit Analysis).',
      'Kiểm toán độc lập (Project Audit).',
      'Đấu thầu rộng rãi (Competitive Bidding).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Resource Leveling):
Resource Leveling (Cân bằng tải nguồn lực) giải quyết tình trạng một nhân sự/thiết bị bị Over-allocation bằng cách dịch chuyển lịch thực hiện các công việc (ưu tiên dời các công việc không găng có Float trước).
✅ Giải thích đáp án đúng: Cân bằng nguồn lực (Resource Leveling).
⚠️ Lưu ý bẫy thi: Khi đề hỏi "kỹ thuật giải quyết xung đột tài nguyên bằng cách trì hoãn công việc", đáp án chuẩn luôn là Resource Leveling.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1015,
    questionText: 'Trong sơ đồ mạng tiến độ, khoảng thời gian chờ bắt buộc phải trôi qua sau một công việc trước khi công việc kế tiếp được phép bắt đầu (ký hiệu dấu +) được gọi là gì?',
    options: [
      'Độ trễ chờ (Lag).',
      'Thời gian gối đầu sớm (Lead).',
      'Cột mốc không thời lượng (Milestone).',
      'Phạm vi loại trừ (Out-of-Scope).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Lag vs Lead):
Lag (+) là khoảng thời gian trì hoãn/chờ cưỡng bức giữa hai công việc phụ thuộc mà không tiêu tốn nhân lực làm việc (ví dụ chờ hệ thống chạy thử nghiệm ngâm tải 48 giờ trước khi ký chuyển giao).
✅ Giải thích đáp án đúng: Độ trễ chờ (Lag).
⚠️ Lưu ý bẫy thi: Ngược lại với Lag (+) là Lead (-) — cho phép công việc sau gối đầu bắt đầu sớm hơn trước khi việc trước kết thúc.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1010,
    questionText: 'Các đơn vị đo lường như Giờ-người (Person-Hour), Ngày-người (Person-Day) và Tháng-người (Man-Month / Person-Month) được dùng để đo đại lượng nào trong lập kế hoạch nguồn lực?',
    options: [
      'Công sức lao động (Effort) cần thiết để thực hiện công việc.',
      'Băng thông truyền dẫn tối đa của đường cáp quang mạng nội bộ.',
      'Lãi suất chiết khấu dòng tiền hàng năm của ngân hàng thương mại.',
      'Tỷ lệ lỗi phần mềm trên một triệu cơ hội của chuẩn Six Sigma.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Đơn vị tính nguồn lực nhân sự):
Person-Hour (Giờ công), Person-Day (Ngày công), Person-Month / Man-Month (Tháng công) là các đơn vị chuẩn đo lường lượng Công sức lao động (Work Effort) bỏ ra để hoàn thành gói công việc.
✅ Giải thích đáp án đúng: Công sức lao động (Effort).
⚠️ Lưu ý bẫy thi: 1 Man-Month xấp xỉ 1 tháng làm việc toàn thời gian của 1 nhân sự (thường quy ước khoảng 20–22 Person-Days hoặc 160–176 Person-Hours tùy lịch doanh nghiệp).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1005,
    questionText: 'Quy trình đầu tiên mở màn cho lĩnh vực Quản lý thời gian/lịch trình dự án (Project Schedule Management) trong chuẩn PMBOK hiện hành là quy trình nào?',
    options: [
      'Lập kế hoạch quản lý lịch trình (Plan Schedule Management).',
      'Thực hiện đóng hợp đồng mua sắm (Close All Procurements).',
      'Kiểm soát chất lượng sản phẩm đầu ra (Control Product Quality).',
      'Xác nhận nghiệm thu phạm vi bàn giao (Validate Project Scope).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (PMBOK® Guide - Project Schedule Management Processes):
6 quy trình Quản lý tiến độ dự án theo đúng thứ tự:
1. Plan Schedule Management (Lập kế hoạch quản lý lịch trình);
2. Define Activities (Xác định các hoạt động từ WBS);
3. Sequence Activities (Sắp xếp trình tự phụ thuộc AON);
4. Estimate Activity Durations (Ước tính thời lượng PERT/3-point...);
5. Develop Schedule (Phát triển lịch trình CPM/Gantt/Leveling -> tạo Schedule Baseline);
6. Control Schedule (Kiểm soát tiến độ).
✅ Giải thích đáp án đúng: Lập kế hoạch quản lý lịch trình (Plan Schedule Management) — lưu ý ở PMBOK cũ không có bước Plan Schedule thì bước đầu tiên là Define Activities.
⚠️ Lưu ý bẫy thi: Nếu trong 4 đáp án đề cũ không có "Plan Schedule Management" thì chọn ngay "Xác định các hoạt động" (Define Activities).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1000,
    questionText: 'Bạn không thể bắt đầu biên tập bản báo cáo kỹ thuật cuối cùng cho đến khi đồng nghiệp hoàn thành xong bản thảo đầu tiên. Tình huống này minh họa cho mối quan hệ phụ thuộc nào?',
    options: [
      'Kết thúc – Bắt đầu (Finish-to-Start - FS).',
      'Bắt đầu – Bắt đầu (Start-to-Start - SS).',
      'Kết thúc – Kết thúc (Finish-to-Finish - FF).',
      'Bắt đầu – Kết thúc (Start-to-Finish - SF).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Finish-to-Start Dependency):
Công việc trước (Viết bản thảo đầu tiên) phải Kết thúc (Finish) thì công việc sau (Biên tập bản thảo đó) mới có thể Bắt đầu (Start).
✅ Giải thích đáp án đúng: Kết thúc – Bắt đầu (Finish-to-Start - FS).
⚠️ Lưu ý bẫy thi: Đọc kỹ hai động từ mốc trong câu: đồng nghiệp "hoàn thành" (Finish) -> bạn mới "bắt đầu" (Start) => ghép đúng thứ tự trước–sau thành F-S.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 995,
    questionText: 'Loại biểu đồ lịch trình nào biểu diễn các công việc dự án dưới dạng các thanh ngang dọc theo trục lịch ngày tháng và cho phép đối chiếu trực quan tiến độ kế hoạch (Baseline) với tiến độ thực tế?',
    options: [
      'Biểu đồ Gantt (Gantt Chart).',
      'Biểu đồ Pareto (Pareto Chart).',
      'Sơ đồ tổ chức phòng ban (OBS).',
      'Ma trận xác suất – tác động (P-I Matrix).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 - Tracking Gantt Chart):
Biểu đồ Gantt (đặc biệt ở chế độ Tracking Gantt) vẽ song song thanh kế hoạch gốc (Baseline bar) và thanh thực tế (Actual bar) trên trục thời gian lịch, giúp nhìn thấy ngay công việc nào đang đúng hạn, vượt trước hay trượt mốc.
✅ Giải thích đáp án đúng: Biểu đồ Gantt (Gantt Chart).
⚠️ Lưu ý bẫy thi: Pareto là biểu đồ cột kết hợp đường cong tích lũy 80/20 để phân tích tần suất lỗi chất lượng.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 990,
    questionText: 'Từ viết tắt CPM của phương pháp phân tích sơ đồ mạng nhằm xác định chuỗi công việc dài nhất quyết định thời hạn dự án có nghĩa đầy đủ là gì?',
    options: [
      'Critical Path Method (Phương pháp Đường găng).',
      'Cost Planning Matrix (Ma trận Lập kế hoạch Chi phí).',
      'Code Programming Module (Mô-đun Lập trình Mã nguồn).',
      'Client Project Meeting (Cuộc họp Dự án Khách hàng).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 & Slide 3 - CPM):
CPM là viết tắt của Critical Path Method (Phương pháp Đường găng), kỹ thuật phân tích mạng tiến độ tính toán ES, EF, LS, LF và Float để tìm chuỗi hoạt động quyết định tổng thời lượng dự án.
✅ Giải thích đáp án đúng: Critical Path Method (Phương pháp Đường găng).
⚠️ Lưu ý bẫy thi: Cùng phân tích sơ đồ mạng, nhớ cặp đôi kinh điển: CPM = Critical Path Method và PERT = Program Evaluation and Review Technique.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 985,
    questionText: 'Từ viết tắt PERT của kỹ thuật đánh giá và rà soát tiến độ sử dụng ước lượng xác suất 3 điểm là viết tắt của cụm từ tiếng Anh nào?',
    options: [
      'Program Evaluation and Review Technique.',
      'Project Execution and Resource Tracking.',
      'Product Engineering and Release Testing.',
      'Personal Effort and Risk Table.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 & Slide 3 - PERT):
PERT là viết tắt của Program Evaluation and Review Technique (Kỹ thuật Đánh giá và Rà soát Chương trình/Dự án), sử dụng ước lượng 3 điểm (Optimistic, Most likely, Pessimistic) để tính thời gian kỳ vọng khi có độ không chắc chắn.
✅ Giải thích đáp án đúng: Program Evaluation and Review Technique.
⚠️ Lưu ý bẫy thi: Chữ P đầu tiên của PERT trong lịch sử Hải quân Mỹ Polaris là "Program" (Program Evaluation and Review Technique), rất hay bị bẫy thành chữ "Project"!`
  }
];
