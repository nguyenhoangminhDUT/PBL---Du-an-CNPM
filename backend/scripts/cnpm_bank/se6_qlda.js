// Chuyên đề SE6: Quản lý dự án phần mềm, Tổ chức nhóm, SQA, EVM, Rủi ro & Cấu hình SCM (Slide SE7-ProjectManagement.pdf - TS. Lê Thị Mỹ Hạnh)
module.exports = [
  // ==================== HARD ====================
  {
    difficulty: 'hard',
    difficultyRating: 1700,
    questionText: 'Trong Quản lý cấu hình phần mềm (`SCM - Software Configuration Management`, chuẩn IEEE 610.12-1990) ở bài giảng Quản lý dự án SE7, hãy phân biệt chính xác ba khái niệm cốt lõi rất dễ nhầm lẫn: **Phiên bản (`Version`)**, **Biến thể (`Variant`)** và **Bản phát hành (`Release`)**!',
    options: [
      '`Version` là bản cài trên Windows, `Variant` là bản sửa lỗi, `Release` là bản nháp nội bộ.',
      '**`Version` (Phiên bản)** là một thể hiện của hệ thống tiến hóa theo thời gian có **khác biệt về chức năng** hoặc sửa lỗi so với bản trước (`v1.0 → v2.0`); **`Variant` (Biến thể)** là các thể hiện **giống nhau về mặt chức năng nghiệp vụ nhưng khác nhau về đặc tính phi chức năng / nền tảng môi trường** dự định cùng tồn tại song song (ví dụ bản cho Windows vs macOS vs Linux, hoặc bản tiếng Việt vs tiếng Anh); còn **`Release` (Bản phát hành)** là một `Version` đã được kiểm định và **phân phối chính thức ra bên ngoài cho khách hàng sử dụng**.',
      'Ba thuật ngữ hoàn toàn đồng nghĩa và thay thế được cho nhau.',
      '`Variant` là phiên bản đã bị hủy bỏ không còn lưu trong kho cấu hình.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Cặp phân biệt ĐẮT GIÁ NHẤT trong đề thi chương Quản lý cấu hình (SCM - Slide SE7):
• **Version (Phiên bản)**: Tiến hóa theo trục THỜI GIAN — thêm/sửa chức năng hoặc nâng cấp hiệu năng so với bản cũ (\`v1.0 -> v1.1 -> v2.0\`).
• **Variant (Biến thể)**: Tồn tại SONG SONG cùng lúc — CÙNG CHỨC NĂNG nhưng tùy biến cho các nền tảng phần cứng / HĐH / ngôn ngữ / cấu hình khác nhau (vd: biến thể iOS & biến thể Android).
• **Release (Bản phát hành)**: Một \`Version\` chính thức được đóng gói kèm tài liệu/cấu hình chuyển giao tới tay khách hàng (không phải mọi Version nội bộ đều trở thành Release!).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1680,
    questionText: 'Một dự án phần mềm kiểm soát chi phí và tiến độ bằng phương pháp **Giá trị thu được (`EVM - Earned Value Management`)** dựa trên 3 nhân tố cơ sở tại thời điểm kiểm tra cuối tháng thứ 3:\n• Ngân sách kế hoạch cho khối lượng dự kiến (`PV / BCWS`) = **100 triệu đồng**\n• Chi phí thực tế đã chi tiêu (`AC / ACWP`) = **120 triệu đồng**\n• Giá trị thu được của phần công việc thực sự hoàn thành (`EV / BCWP`) = **80 triệu đồng**\nHãy tính độ lệch tiến độ `SV`, độ lệch chi phí `CV` và kết luận chính xác tình trạng dự án!',
    options: [
      '`SV = +20` triệu, `CV = +40` triệu → Dự án đang vượt tiến độ và tiết kiệm ngân sách.',
      '`SV = EV - PV = -20` triệu đồng (`SPI = 0.8 < 1`) và `CV = EV - AC = -40` triệu đồng (`CPI = 0.67 < 1`) → Dự án đang **VỪA CHẬM TIẾN ĐỘ, VỪA VƯỢT NGÂN SÁCH (Đội vốn)**!',
      '`SV = -20` triệu, `CV = +20` triệu → Dự án chậm tiến độ nhưng đang tiết kiệm chi phí.',
      '`SV = +20` triệu, `CV = -20` triệu → Dự án nhanh hơn tiến độ nhưng bị vượt chi phí.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Công thức EVM 3 nhân tố cơ sở cực dễ nhớ (Mọi công thức đều lấy **\`EV\` ĐỨNG ĐẦU**!):
1. Ba nhân tố cơ sở trong slide SE7:
   • \`PV\` (\`BCWS\` - Budgeted Cost of Work Scheduled): Kế hoạch định làm bao nhiêu? (= 100)
   • \`AC\` (\`ACWP\` - Actual Cost of Work Performed): Thực tế đã tiêu hết bao nhiêu tiền? (= 120)
   • \`EV\` (\`BCWP\` - Budgeted Cost of Work Performed / Earned Value): Giá trị phần việc ĐÃ LÀM XONG tính theo đơn giá ngân sách là bao nhiêu? (= 80)
2. Tính sai lệch (cứ âm \`< 0\` là XẤU, dương \`> 0\` là TỐT!):
   • **Tiến độ**: \`SV = EV - PV = 80 - 100 = -20 < 0\` (\`SPI = EV/PV = 0.8 < 1\`) => **Chậm tiến độ**!
   • **Chi phí**: \`CV = EV - AC = 80 - 120 = -40 < 0\` (\`CPI = EV/AC = 80/120 = 0.67 < 1\`) => **Vượt ngân sách (thâm hụt 40 triệu)**!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1660,
    questionText: 'Trong bài giảng Quản lý dự án SE7 về **3 mô hình tổ chức nhóm lập trình**: (1) Nhóm dân chủ phi tập trung (`Democratic Decentralized`), (2) Nhóm lập trình viên trưởng (`Chief Programmer Team`) và (3) Nhóm lập trình cực hạn (`XP Team`), hãy chọn ghép nối ĐÚNG bản chất và hoàn cảnh áp dụng của từng mô hình!',
    options: [
      'Nhóm `Chief Programmer` không có người lãnh đạo kỹ thuật; Nhóm `Democratic` chỉ có 1 người ra lệnh tuyệt đối.',
      '**`Democratic Decentralized`** (không có sếp cố định, các kỹ sư ngang hàng thảo luận tự do nhiều chiều — hợp bài toán khó chưa rõ giải pháp cần sáng tạo cao, quy mô nhỏ) | **`Chief Programmer Team`** (phân cấp chặt như kíp mổ phẫu thuật quanh 1 Kỹ sư trưởng xuất sắc + kỹ sư dự phòng + thư ký công cụ, giảm tối đa kênh giao tiếp — hợp bài toán đã rõ đặc tả hoặc có nhiều LTV mới) | **`XP Team`** (lập trình đôi `Pair programming`, sở hữu mã chung `Collective code ownership`, tích hợp liên tục).',
      'Nhóm `Democratic` phù hợp nhất cho dự án 200 người vì số kênh giao tiếp bằng 0.',
      'Nhóm `XP Team` cấm các lập trình viên trao đổi trực tiếp với nhau.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Bảng so sánh 3 Mô hình Tổ chức Nhóm Lập trình trong Slide SE7:
1. **Democratic Decentralized (Dân chủ phi tập trung)**: Mạng giao tiếp đầy đủ \`n(n-1)/2\` cạnh, tinh thần đồng đội & sáng tạo rất cao -> Rất hợp bài toán nghiên cứu khó, mới; nhược: nếu nhóm đông sẽ tốn quá nhiều thời gian họp hành tranh luận!
2. **Chief Programmer Team (Harlan Mills / Brooks - Mô hình kíp mổ)**: Cấu trúc hình sao tập trung vào 1 Lập trình viên trưởng (kiến trúc sư + code phần lõi), có 1 Trợ lý dự phòng (Backup engineer) và Quản trị viên thư viện/cấu hình -> Giảm mạnh số kênh giao tiếp, quyết định nhanh; nhược: rủi ro phụ thuộc quá lớn vào cá nhân Chief Programmer!
3. **Extreme Programming (XP) Team**: Linh hoạt, lập trình cặp 2 người 1 máy (review tức thì), mọi người cùng sở hữu mã nguồn, chu kỳ phát hành ngắn.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1640,
    questionText: 'Một nhóm phát triển phần mềm ban đầu có **4 thành viên** giao tiếp trực tiếp ngang hàng với nhau. Vì dự án bị chậm tiến độ ở tháng cuối, giám đốc quyết định bổ sung thêm **4 lập trình viên mới** nâng tổng quy mô lên **8 thành viên**. Hỏi số kênh giao tiếp hai chiều trực tiếp tăng lên gấp mấy lần, và theo **Luật Brooks (`Brooks\'s Law`)** kết quả ngắn hạn sẽ ra sao?',
    options: [
      'Số kênh giao tiếp tăng từ 4 lên 8 kênh (gấp 2 lần) và dự án chắc chắn xong sớm gấp đôi.',
      'Theo công thức `n(n - 1) / 2`, số kênh giao tiếp vọt từ `4×3/2 = 6` kênh lên `8×7/2 = 28` kênh (tăng **hơn 4,6 lần**!); cộng thêm thời gian người cũ phải dừng việc để đào tạo người mới và phân tách lại công việc nên theo **Luật Brooks**: *"Thêm nhân lực vào một dự án phần mềm đang trễ hạn chỉ làm cho nó CÀNG TRỄ HƠN"*!',
      'Số kênh giao tiếp giảm từ 12 xuống 6 kênh.',
      'Số kênh giao tiếp là `8^2 = 64` kênh.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Hai quy luật nhân sự & giao tiếp kinh điển trong Slide SE7 (Quản lý dự án):
1. **Công thức số kênh giao tiếp đôi một**: \`K = n × (n - 1) / 2\`
   - \`n = 4\` -> \`4 × 3 / 2 = 6\` kênh.
   - \`n = 5\` -> \`5 × 4 / 2 = 10\` kênh.
   - \`n = 8\` -> \`8 × 7 / 2 = 28\` kênh!
   👉 Chính vì độ phức tạp giao tiếp tăng bậc hai \`O(n^2)\` nên bài giảng quy định **quy mô một nhóm lập trình tối ưu chỉ từ \`3 ~ 8\` người**!
2. **Luật Brooks (Fred Brooks - The Mythical Man-Month)**: Đơn vị "người-tháng" (Man-month) KHÔNG thể hoán đổi tuyến tính giữa số người và số tháng; thêm người vào cuối dự án đang trễ sẽ làm dự án trễ nặng hơn!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1620,
    questionText: 'Theo phân loại Quản lý rủi ro của Ian Sommerville trong bài giảng Quản lý dự án SE7, rủi ro được chia thành 3 nhóm: **Rủi ro dự án (`Project risks`)**, **Rủi ro sản phẩm (`Product risks`)** và **Rủi ro nghiệp vụ / kinh doanh (`Business risks`)**. Hãy phân loại ĐÚNG 3 sự kiện rủi ro sau:\n(1) Kỹ sư trưởng kiến trúc bị ốm nghỉ việc dài hạn làm chậm lịch trình.\n(2) Thư viện công cụ CASE hoặc bộ máy CSDL mua về chạy chậm hơn thiết kế khiến phần mềm không đạt thông lượng cam kết.\n(3) Ngay trước ngày ra mắt, đối thủ cạnh tranh tung ra sản phẩm tương tự miễn phí làm sản phẩm mất thị trường.',
    options: [
      '(1) Rủi ro sản phẩm | (2) Rủi ro kinh doanh | (3) Rủi ro dự án',
      '(1) **Rủi ro dự án** (ảnh hưởng lịch biểu hoặc tài nguyên dự án) | (2) **Rủi ro sản phẩm** (ảnh hưởng chất lượng hoặc hiệu năng của phần mềm đang xây dựng) | (3) **Rủi ro nghiệp vụ / kinh doanh** (ảnh hưởng khả năng thương mại hoặc tổ chức phát triển/mua phần mềm).',
      'Cả 3 sự kiện trên đều chỉ thuộc Rủi ro sản phẩm.',
      '(1) Rủi ro kinh doanh | (2) Rủi ro dự án | (3) Rủi ro sản phẩm.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Mẹo phân loại 3 nhóm Rủi ro chuẩn Sommerville (Slide Quản lý rủi ro - SE7):
• **Rủi ro Dự án (Project risks)**: Đánh vào **Lịch trình & Tài nguyên** (thiếu người, người chủ chốt nghỉ, cắt ngân sách, chậm giao phần cứng).
• **Rủi ro Sản phẩm (Product risks)**: Đánh vào **Chất lượng & Hiệu năng kỹ thuật của phần mềm** (thành phần COTS lỗi, DB không đủ tốc độ, phát sinh yêu cầu thay đổi lớn làm hỏng thiết kế).
• **Rủi ro Nghiệp vụ / Kinh doanh (Business risks)**: Đánh vào **Giá trị tồn tại thương mại của sản phẩm / tổ chức** (xây xong sản phẩm rất tốt nhưng không ai mua, thay đổi chiến lược lãnh đạo cấp cao, đối thủ ra mắt trước).
*(Lưu ý: Một rủi ro thực tế có thể tác động kép lên cả Dự án và Sản phẩm).*`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1595,
    questionText: 'Khi sử dụng **Cây quyết định (`Decision Tree`)** để phân tích định lượng rủi ro chọn giải pháp kỹ thuật trong Quản lý dự án SE7:\n• Giải pháp 1 (Tái sử dụng mô-đun cũ): có xác suất `40%` phải viết lại tốn `100.000$`, và xác suất `60%` chỉ cần chỉnh sửa nhẹ tốn `25.000$`.\n• Giải pháp 2 (Xây dựng mới từ đầu): có xác suất `20%` gặp sự cố phức tạp tốn `90.000$`, và xác suất `80%` suôn sẻ tốn `50.000$`.\nDựa trên **Chi phí kỳ vọng (`Expected Cost / EMV`)**, người quản lý dự án nên chọn giải pháp nào?',
    options: [
      'Chọn Giải pháp 2 vì chi phí xấu nhất (`90.000$`) thấp hơn `100.000$`.',
      'Tính Chi phí kỳ vọng: `E(1) = 0.4 × 100.000 + 0.6 × 25.000 = 55.000$`, trong khi `E(2) = 0.2 × 90.000 + 0.8 × 50.000 = 58.000$` → Chọn **Giải pháp 1 (Tái sử dụng)** vì có chi phí kỳ vọng thấp hơn (`55.000$ < 58.000$`).',
      'Hai giải pháp có chi phí kỳ vọng bằng nhau là `62.500$`.',
      'Chọn Giải pháp 2 vì `E(2) = 40.000$`.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Công thức tính Giá trị / Chi phí kỳ vọng trên Cây quyết định (Slide Quản lý rủi ro - SE7):
👉 \`EMV = Σ (Xác suất nhánh i  ×  Giá trị/Chi phí nhánh i)\` (với tổng xác suất các nhánh tại 1 nút cơ hội bằng \`100% = 1.0\`):
• Giải pháp 1: \`0.4 × 100.000$ + 0.6 × 25.000$ = 40.000$ + 15.000$ = 55.000$\`.
• Giải pháp 2: \`0.2 × 90.000$ + 0.8 × 50.000$ = 18.000$ + 40.000$ = 58.000$\`.
Vì đang xét **Chi phí** nên chọn giải pháp có kỳ vọng chi phí **nhỏ hơn** -> Chọn Giải pháp 1 (\`55.000$\`).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1570,
    questionText: 'Tại sao hệ thống Quản lý cấu hình phần mềm (`SCM`) chuẩn công nghiệp bắt buộc phải lưu trữ không chỉ mã nguồn và tài liệu SRS/Thiết kế, mà còn phải lưu giữ cả **phiên bản trình biên dịch (`Compiler`), thư viện liên kết và bộ dữ liệu kiểm thử cũ** của từng bản phát hành (`Release`)?',
    options: [
      'Để làm tăng dung lượng ổ cứng lưu trữ nhằm tính thêm phí bảo trì với khách hàng.',
      'Vì một hệ thống lớn có vòng đời vận hành 5–15 năm; khi khách hàng đang chạy một bản `Release` cũ gặp sự cố khẩn cấp, trình biên dịch hoặc thư viện đời mới hiện tại có thể không còn tương thích hoặc biên dịch ra mã máy khác hành vi — lưu đủ môi trường công cụ & dữ liệu test giúp **tái tạo chính xác 100% bản phát hành lịch sử đó để sửa lỗi an toàn**!',
      'Vì trình biên dịch chỉ dùng được đúng một lần rồi tự xóa.',
      'SCM thực chất chỉ lưu tệp thực thi `.exe` chứ không lưu mã nguồn.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Chi tiết cực hay trong Slide Quản lý cấu hình (SE7-ProjectManagement):
Khi định nghĩa một **Bản phát hành (Release)** bàn giao cho khách hàng, gói cấu hình phải ghi nhận đầy đủ:
1. Mã nguồn các thành phần + tệp cấu hình/kịch bản cài đặt,
2. Tài liệu đặc tả, thiết kế và hướng dẫn sử dụng tương ứng,
3. Dữ liệu kiểm thử đã dùng để chứng nhận bản đó,
4. Chính xác phiên bản **Trình biên dịch (Compiler), Linker và Thư viện hệ thống** đã tạo ra bản thực thi đó!`
  },

  // ==================== MEDIUM ====================
  {
    difficulty: 'medium',
    difficultyRating: 1375,
    questionText: 'Theo biểu đồ leo thang **Chi phí tương đối để sửa một lỗi phần mềm** qua các giai đoạn vòng đời trong phần Đảm bảo chất lượng phần mềm (`SQA` - bài giảng SE7), nếu chuẩn hóa chi phí phát hiện và sửa 1 lỗi ở giai đoạn Phân tích yêu cầu / Thiết kế đầu dự án xấp xỉ `1` đơn vị, thì khi lỗi đó bị lọt sang giai đoạn Kiểm thử và giai đoạn Bảo trì/Vận hành thực tế, chi phí khắc phục tăng lên khoảng bao nhiêu lần?',
    options: [
      'Giữ nguyên bằng `1` đơn vị ở mọi giai đoạn.',
      'Giảm dần xuống `0.5` đơn vị khi sang giai đoạn vận hành.',
      'Tăng theo cấp số nhân: khoảng `1.5 – 3` lần ở Thiết kế/Mã hóa, vọt lên `10 – 20` lần ở Kiểm thử tích hợp/hệ thống, và lên tới **`60 – 100` lần** ở giai đoạn Vận hành / Bảo trì sau bàn giao!',
      'Chỉ tăng tối đa `2` lần ở giai đoạn vận hành.'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Biểu đồ Boehm / Pressman trong Slide SQA (SE7-ProjectManagement):
Chi phí tìm & sửa 1 lỗi tăng vọt theo hàm mũ:
\`Yêu cầu (0.75 ~ 1) → Thiết kế (1.5 ~ 3) → Mã hóa (3 ~ 6) → Kiểm thử (10 ~ 20) → Bảo trì sau phát hành (60 ~ 100 lần)!\`
👉 Đây chính là cơ sở kinh tế giải thích vì sao Đảm bảo chất lượng phần mềm (SQA) và Thanh tra kỹ thuật sớm (Reviews/Inspections) lại tiết kiệm tiền lớn nhất cho dự án!`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1355,
    questionText: 'Theo bài giảng Quản lý dự án SE7, khi lập **Đề án dự án / Kế hoạch dự án (`Project Plan`)**, ngoài thân kế hoạch chính (tiến độ, nhân sự, WBS, ngân sách kèm mức **dự phòng phí thông thường khoảng `~10%`**), kế hoạch dự án thường liên kết với 5 kế hoạch bổ trợ chuyên biệt nào?',
    options: [
      'Kế hoạch quảng cáo, Kế hoạch du lịch, Kế hoạch thuê văn phòng, Kế hoạch mua xe và Kế hoạch ăn trưa.',
      '(1) Kế hoạch Chất lượng (Quality plan), (2) Kế hoạch Thẩm định (Validation plan), (3) Kế hoạch Quản lý cấu hình (Configuration management plan), (4) Kế hoạch Bảo trì (Maintenance plan), và (5) Kế hoạch Phát triển nhân sự (Staff development plan).',
      'Chỉ có duy nhất lịch biểu Gantt Chart mà không có kế hoạch phụ nào.',
      '5 bản sao giống hệt nhau của tài liệu SRS.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi trực tiếp từ Slide Kế hoạch dự án & Đề án dự án (SE7):
- Khi ước lượng kinh phí trong Đề án dự án (Project Proposal), luôn cộng thêm khoản **dự phòng rủi ro/trượt chi phí khoảng ~10%**.
- 5 kế hoạch phụ trợ đi kèm Kế hoạch dự án tổng thể: Chất lượng (SQA), Thẩm định (V&V), Quản lý cấu hình (SCM), Bảo trì, và Đào tạo/Phát triển nhân sự.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1335,
    questionText: 'Quy trình xây dựng **Cấu trúc phân rã công việc (`WBS - Work Breakdown Structure`)** và phân bổ lịch trình trong bài giảng SE7 tuân theo các nguyên tắc thực hành nào để kiểm soát tiến độ hiệu quả?',
    options: [
      'Chia các gói công việc kéo dài 6 tháng không có sản phẩm đầu ra trung gian để đỡ phải kiểm tra.',
      'Phân rã hệ thống từ mục tiêu tổng thể xuống các gói công việc nhỏ (Work Packages — thường kéo dài khoảng 1 đến vài tuần), mỗi gói phải gắn với **một xuất phẩm bàn giao / cột mốc (`Milestone` — kết quả kiểm chứng được rõ ràng chứ không phải báo cáo "đã xong 80%" cảm tính)**, xác định quan hệ phụ thuộc tiền nhiệm để tìm **Đường găng (`Critical Path`)** và phân công rõ người chịu trách nhiệm.',
      'Giao tất cả các công việc nằm trên Đường găng cho nhân viên thực tập chưa có kinh nghiệm làm một mình không cần giám sát.',
      'Không cần xác định sự phụ thuộc giữa các công việc khi lập lịch.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide WBS, Lập lịch & Cột mốc Milestone - SE7):
• Bẫy "Hoàn thành 90% mãi không xong": Mốc dự án (Milestone) BẮT BUỘC phải gắn với một xuất phẩm cụ thể kiểm duyệt được (vd: "Bản SRS đã ký duyệt", "Báo cáo vượt qua Unit Test mô-đun Thanh toán"), không dùng % ước chừng chủ quan!
• Đường găng (Critical Path): Chuỗi công việc phụ thuộc dài nhất quyết định thời gian ngắn nhất hoàn thành dự án (độ dự trữ \`Float = 0\`) — trễ 1 ngày trên đường găng là trễ cả dự án 1 ngày!`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1310,
    questionText: 'Trong quy trình **Quản lý thay đổi (`Change Management`)** thuộc Quản lý cấu hình phần mềm (`SCM`), khi khách hàng hoặc người dùng gửi một **Yêu cầu thay đổi (`Change Request`)** đối với một thành phần đã chốt đường cơ sở (`Baseline`), bước xử lý chuẩn tắc tiếp theo là gì?',
    options: [
      'Lập trình viên nhận điện thoại tự ý mở mã nguồn trên máy chủ sản xuất ra sửa ngay lập tức mà không cần ghi chép.',
      'Từ chối thẳng thừng mọi yêu cầu thay đổi trong suốt vòng đời dự án.',
      'Ghi nhận chính thức Phiếu yêu cầu thay đổi → **Phân tích tác động kỹ thuật & ước lượng chi phí/tiến độ (`Impact & Cost Analysis`)** → Trình Ban kiểm soát thay đổi (`CCB - Change Control Board` / Quản lý dự án & Khách hàng) phê duyệt → Thực hiện sửa đổi trên nhánh kiểm soát phiên bản, kiểm thử hồi quy và phát hành phiên bản mới.',
      'Xóa toàn bộ phiên bản cũ trước khi xem xét yêu cầu thay đổi.'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Quy trình Kiểm soát thay đổi chuẩn trong Slide SCM (SE7):
\`Gửi Change Request -> Kiểm tra tính hợp lệ -> Phân tích tác động & Chi phí/Lịch biểu -> CCB xem xét Phê duyệt/Từ chối/Hoãn -> Thực hiện thay đổi + Kiểm thử chất lượng -> Cập nhật Baseline mới\`.
Bước **Phân tích tác động & chi phí** giúp khách hàng cân nhắc xem lợi ích của thay đổi có đáng với chi phí và thời gian phát sinh hay không.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1280,
    questionText: 'Năm chức năng quản trị cốt lõi của Quản lý dự án và 6 hoạt động chính của người Quản lý dự án phần mềm (Project Manager) theo bài giảng SE7 bao gồm những nội dung nào?',
    options: [
      'Chỉ ngồi viết mã nguồn tất cả các mô-đun thay cho cả nhóm.',
      '5 chức năng quản trị chung: **Lập kế hoạch (Planning), Tổ chức (Organizing), Định biên nhân sự (Staffing), Chỉ đạo/Điều hành (Directing), Kiểm soát (Controlling)**; gắn với các hoạt động đặc thù PM: Viết đề án (Proposal), Lập kế hoạch & lịch trình, Ước lượng chi phí, Giám sát & đánh giá tiến độ, Tuyển chọn & tổ chức nhân sự, Viết báo cáo & trình bày.',
      'Chỉ làm công tác kế toán thuế và mua sắm bàn ghế văn phòng.',
      'Chỉ kiểm tra giờ chấm công mà không quan tâm đến rủi ro kỹ thuật hay tiến độ.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Mở đầu Quản lý dự án SE7):
Quản lý dự án phần mềm khó hơn quản lý dự án xây dựng/cơ khí truyền thống vì 3 đặc thù của PM:
1. Sản phẩm **vô hình (Intangible)** — không nhìn thấy tiến độ bằng mắt thường như xây tòa nhà!
2. Không có quy trình chuẩn cứng cố định cho mọi loại dự án.
3. Các dự án phần mềm lớn thường mang tính **độc bản ("One-off" projects)** kèm công nghệ thay đổi cực nhanh.`
  },

  // ==================== EASY ====================
  {
    difficulty: 'easy',
    difficultyRating: 1010,
    questionText: 'Theo khuyến nghị thực tiễn trong bài giảng Quản lý dự án phần mềm SE7, quy mô tối ưu cho một nhóm lập trình làm việc trực tiếp cùng nhau là bao nhiêu thành viên để vừa đủ kỹ năng đa dạng vừa tránh quá tải chi phí giao tiếp?',
    options: [
      'Từ 3 đến 8 người.',
      'Từ 50 đến 100 người trong cùng một nhóm phẳng không chia tổ.',
      'Chỉ đúng 1 người duy nhất cho mọi dự án cấp quốc gia.',
      'Tối thiểu 30 người trở lên.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Con số vàng cần nhớ trong Slide Tổ chức nhóm (SE7):
Quy mô 1 nhóm lập trình trực tiếp hiệu quả nhất là **\`3 ~ 8\` thành viên**! Với dự án lớn cần hàng chục người, ta chia thành nhiều nhóm nhỏ độc lập (mỗi nhóm 3–8 người phụ trách 1 phân hệ có giao diện ghép nối lỏng), các trưởng nhóm mới họp điều phối với nhau.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 970,
    questionText: 'Trong Quản lý cấu hình phần mềm (`SCM`), thuật ngữ **"Đường cơ sở" (`Baseline`)** dùng để chỉ điều gì?',
    options: [
      'Dòng mã lệnh đầu tiên của hàm `main()`.',
      'Một phiên bản đặc tả hoặc sản phẩm phần mềm đã được **xem xét, thẩm định và phê duyệt chính thức**, đóng vai trò làm nền tảng chuẩn chung cho các bước phát triển tiếp theo và chỉ có thể được sửa đổi thông qua thủ tục kiểm soát thay đổi chính thức.',
      'Tốc độ truyền mạng tối thiểu của phòng máy chủ.',
      'Ngân sách chi tiêu trong ngày đầu tiên của dự án.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (SCM - IEEE 610.12):
Trước khi chốt \`Baseline\`, tác giả có thể chỉnh sửa bản nháp linh hoạt; nhưng một khi tài liệu SRS, Thiết kế hoặc Mã nguồn đã được đóng dấu thành **Baseline**, mọi thay đổi bắt buộc phải đi qua quy trình kiểm soát thay đổi chính thức (Change Control) để giữ sự đồng bộ toàn dự án.`
  }
];
