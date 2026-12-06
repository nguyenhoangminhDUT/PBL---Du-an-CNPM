// Chuyên đề SE6: Quản lý dự án phần mềm & Quản lý cấu hình SCM (Bám sát 100% Slide SE7-ProjectManagement.pdf - TS. Lê Thị Mỹ Hạnh)
module.exports = [
  // ==================== HARD ====================
  {
    difficulty: 'hard',
    difficultyRating: 1680,
    questionText: 'Theo bài giảng Quản lý dự án (SE7), rủi ro phần mềm được chia thành 3 nhóm là Rủi ro dự án, Rủi ro sản phẩm và Rủi ro nghiệp vụ. Hãy phân loại ĐÚNG ba rủi ro cụ thể trong bảng rủi ro của giáo trình:\n(1) Đội ngũ suy giảm (nhân viên có kinh nghiệm rời dự án) hoặc phần cứng bàn giao trễ lịch.\n(2) Khả năng công cụ CASE yếu kém không thực hiện được công việc như dự kiến.\n(3) Công nghệ sử dụng bị lạc hậu hoặc sản phẩm cạnh tranh khác ra thị trường trước.',
    options: [
      '(1) Rủi ro sản phẩm; (2) Rủi ro nghiệp vụ; (3) Rủi ro dự án.',
      '(1) Rủi ro dự án; (2) Rủi ro sản phẩm; (3) Rủi ro nghiệp vụ.',
      '(1) Rủi ro nghiệp vụ; (2) Rủi ro dự án; (3) Rủi ro sản phẩm.',
      '(1) Rủi ro dự án; (2) Rủi ro nghiệp vụ; (3) Rủi ro sản phẩm.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Quản lý rủi ro - SE7 Quản lý dự án, trang 52-55):
Định nghĩa & bảng phân loại nguyên văn từ slide 52–55 của TS. Lê Thị Mỹ Hạnh:
- Rủi ro dự án (tác động lên lịch trình, nguồn lực): Đội ngũ suy giảm, Thay đổi quản lý, Phần cứng không sẵn sàng.
- Rủi ro sản phẩm (tác động lên chất lượng và hiệu năng của sản phẩm): Khả năng CASE yếu kém.
- Rủi ro nghiệp vụ (tác động lên tổ chức phát triển hay khách hàng): Thay đổi công nghệ (công nghệ lạc hậu), Tính cạnh tranh sản phẩm kém (đối thủ ra thị trường trước).
*(Lưu ý thêm trên slide 54-55: các rủi ro "Thay đổi yêu cầu", "Đặc tả chậm trễ", "Ước lượng sai" tác động kép lên cả Dự án và Sản phẩm!).*`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1665,
    questionText: 'Trong bảng phân loại rủi ro của bài giảng Quản lý dự án phần mềm, những rủi ro nào được xếp vào nhóm tác động kép lên cả "Dự án và Sản phẩm"?',
    options: [
      'Đội ngũ suy giảm, Thay đổi quản lý và Phần cứng không sẵn sàng.',
      'Thay đổi yêu cầu, Đặc tả chậm trễ và Ước lượng sai kích cỡ sản phẩm.',
      'Thay đổi công nghệ lạc hậu và Tính cạnh tranh của sản phẩm kém.',
      'Khả năng công cụ CASE yếu kém và Đối thủ ra mắt sản phẩm trước.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Bảng Quản lý rủi ro - SE7 Quản lý dự án, trang 54-55):
Câu hỏi bẫy rất hay trong slide 54–55:
- Chỉ thuộc "Dự án": Đội ngũ suy giảm, Thay đổi quản lý, Phần cứng không sẵn sàng.
- Chỉ thuộc "Sản phẩm": Khả năng CASE yếu kém.
- Chỉ thuộc "Nghiệp vụ": Thay đổi công nghệ, Tính cạnh tranh sản phẩm kém.
- Thuộc CẢ "Dự án & Sản phẩm": Thay đổi yêu cầu, Đặc tả chậm trễ, Ước lượng sai (vừa làm trễ lịch/đội chi phí dự án, vừa làm suy giảm chất lượng kiến trúc sản phẩm!).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1650,
    questionText: 'Trong Quản lý cấu hình phần mềm (SCM), ba khái niệm quản lý phiên bản gồm Version, Variant và Release được định nghĩa tương ứng trong giáo trình như thế nào?',
    options: [
      'Version là những thay đổi bộ phận tùy biến; Variant là xuất phẩm phát hành; Release là phiên bản hoàn thành nội bộ.',
      'Version là phiên bản hoàn thành; Variant là những thay đổi bộ phận/biến thể; Release là xuất phẩm phát hành cho khách hàng.',
      'Version là xuất phẩm đóng gói bàn giao; Variant là phiên bản tiến hóa theo thời gian; Release là nhánh sửa lỗi tạm thời.',
      'Version là bản đặc tả cơ sở đóng băng; Variant là bộ công cụ biên dịch lưu trữ; Release là hồ sơ kiểm toán cấu hình.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Quản lý cấu hình (4) - Quản lý phiên bản - SE7, trang 67):
Slide 67 định nghĩa nguyên văn 3 khái niệm phiên bản phần mềm cần đặt tiêu chí định danh rõ ràng:
- Version: Phiên bản hoàn thành (tiến hóa theo trục thời gian phát triển).
- Variant: Những thay đổi bộ phận / biến thể (cùng chức năng cốt lõi nhưng tùy biến bộ phận cho môi trường/cấu hình khác nhau).
- Release: Xuất phẩm (phiên bản đóng gói chính thức chuyển giao ra ngoài cho khách hàng sử dụng).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1635,
    questionText: 'Theo bài giảng Quản lý dự án phần mềm, công cụ "Kiểm soát chi phí theo giá trị kiếm được" (Earned Value) đánh giá tình hình chi phí và tiến độ dựa trên ba nhân tố cơ sở nào?',
    options: [
      'Đơn giá nhân công lập trình, chi phí khấu hao hạ tầng thiết bị và quỹ dự phòng rủi ro của dự án.',
      'Chi phí ngân sách của công việc theo lịch, chi phí ngân sách của công việc đã làm và chi phí thực của công việc đã làm.',
      'Tổng mức đầu tư được duyệt ban đầu, doanh thu thương mại kỳ vọng và tổng chi phí bảo trì sau bàn giao.',
      'Kích cỡ phần mềm ước lượng theo điểm chức năng, tổng số giờ làm thêm thực tế và tỷ lệ lỗi phát hiện khi kiểm thử.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Kiểm soát chi phí - SE7 Quản lý dự án, trang 49):
Slide 49 nêu chính xác 3 nhân tố cơ sở của công cụ kiểm soát chi phí giá trị kiếm được (Earned Value Management):
1. Chi phí theo ngân sách của công việc theo lịch (PV / BCWS),
2. Chi phí theo ngân sách của công việc đã làm (EV / BCWP — giá trị kiếm được),
3. Chi phí thực của công việc đã làm (AC / ACWP).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1620,
    questionText: 'Khi so sánh các cách tổ chức nhóm phát triển trong bài giảng Quản lý dự án, sự khác biệt cốt lõi giữa "Nhóm ngang quyền" (Democratic team) và "Nhóm quyền lực tập trung" (Chief programmer team) là gì?',
    options: [
      'Nhóm ngang quyền giao toàn quyền thiết kế kiến trúc cho một trưởng nhóm; nhóm quyền lực tập trung biểu quyết tập thể mọi chi tiết.',
      'Nhóm ngang quyền gồm các thành viên giàu kinh nghiệm cùng bàn bạc thống nhất giải pháp; nhóm quyền lực tập trung do trưởng nhóm giỏi thiết kế chính.',
      'Nhóm ngang quyền phù hợp cho nhân sự mới ít kinh nghiệm làm việc theo chỉ đạo; nhóm quyền lực tập trung bắt buộc mọi thành viên lập trình theo cặp.',
      'Nhóm ngang quyền tách biệt cứng người thiết kế và người lập trình theo cấp bậc hành chính; nhóm quyền lực tập trung không phân định trưởng nhóm.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Một số cách tổ chức nhóm - SE7 Quản lý dự án, trang 35):
Slide 35 phân biệt 3 mô hình tổ chức nhóm:
1. Nhóm ngang quyền (Democratic team): công việc được thảo luận và thống nhất giải pháp chung, đòi hỏi các thành viên đều có kinh nghiệm và năng lực tốt.
2. Nhóm XP: một dạng của ngang quyền, lập trình đội/theo cặp và chịu trách nhiệm chung.
3. Nhóm quyền lực tập trung (Chief programmer team): nhóm trưởng có năng lực vượt trội đóng vai trò người thiết kế chính, các thành viên khác thực hiện công việc chi tiết theo phân công.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1600,
    questionText: 'Theo biểu đồ "Giá trả cho tìm và sửa lỗi" trong phần Đảm bảo chất lượng phần mềm (SQA), nếu chi phí tìm và sửa lỗi ở pha Yêu cầu là 0.75 và pha Thiết kế là 1.00, thì khi lỗi lọt sang pha Kiểm thử hệ thống và pha Vận hành thực tế (Field use), hệ số chi phí tăng lên tương ứng khoảng bao nhiêu?',
    options: [
      'Kiểm thử hệ thống khoảng 1.50 và Vận hành thực tế khoảng 3.00 – 5.00.',
      'Kiểm thử hệ thống khoảng 10.00 và Vận hành thực tế lên tới 60.00 – 100.00.',
      'Kiểm thử hệ thống khoảng 3.00 và Vận hành thực tế khoảng 10.00 – 15.00.',
      'Kiểm thử hệ thống khoảng 0.75 và Vận hành thực tế giữ ở mức 1.00 – 1.50.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Giám sát và điều chỉnh: Giá trả cho tìm và sửa lỗi - SE7, trang 41):
Biểu đồ thang logarit nguyên bản trên slide 41 chỉ rõ hệ số nhân chi phí sửa lỗi qua 6 mốc:
Req (0.75) -> Design (1.00) -> Code (1.50) -> Test (3.00) -> System test (10.00) -> Field use / Vận hành thực tế (60.00 – 100.00)!
Đây là lý do cốt tử phải thực hiện SQA và họp xét duyệt tài liệu (review) ngay tại mỗi pha công việc.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1580,
    questionText: 'Tại sao trong Quản lý cấu hình phần mềm (SCM), kho cấu hình cần lưu trữ cả "Các công cụ phát triển" (như trình biên dịch) bên cạnh tài liệu, mã nguồn và các bộ dữ liệu kiểm thử?',
    options: [
      'Để kiểm tra tự động bản quyền phần mềm của từng máy trạm lập trình viên trong suốt dự án.',
      'Để đảm bảo có thể biên dịch lại chính xác các mã nguồn phiên bản cũ phục vụ công tác bảo trì.',
      'Để thay thế hoàn toàn hệ thống quản lý phiên bản mã nguồn và cơ sở dữ liệu kiểm thử hồi quy.',
      'Để đóng gói kèm toàn bộ trình biên dịch vào bên trong xuất phẩm bàn giao cho người dùng cuối.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Quản lý cấu hình (6) - Nội dung lưu trữ - SE7, trang 69):
4 nhóm nội dung bắt buộc lưu trữ trong SCM trên slide 69 gồm:
1. Tài liệu (phân tích, thiết kế, tài liệu người dùng...),
2. Mã nguồn,
3. Công cụ phát triển (slide giải thích rõ: "cần để biên dịch lại các mã nguồn cũ, cần cho việc bảo trì"),
4. Các bộ dữ liệu test.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1560,
    questionText: 'Theo bài giảng Quản lý dự án phần mềm, đối với rủi ro "Khách hàng thay đổi yêu cầu liên tục" trong quá trình thực hiện dự án, bộ biện pháp phòng ngừa và ứng phó phù hợp nhất là gì?',
    options: [
      'Bổ sung nhân sự lập trình vào giai đoạn cuối dự án và chuyển sang áp dụng mô hình thác nước tuần tự.',
      'Áp dụng thiết kế hướng đối tượng (che giấu thông tin), phát triển theo mô hình xoắn ốc và ký hợp đồng chặt chẽ.',
      'Đóng băng hoàn toàn kho quản lý cấu hình và lược bỏ bước thẩm định yêu cầu để rút ngắn thời gian mã hóa.',
      'Chuyển toàn bộ đặc tả sang ký pháp toán học hình thức và chỉ bàn giao sản phẩm một lần duy nhất cuối dự án.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Một số rủi ro và biện pháp - SE7 Quản lý dự án, trang 59-61):
Bảng ghép nối "Rủi ro ↔ Biện pháp" cực sát thực tế ở trang 59–61:
- Thiếu nhân sự -> Sử dụng người tốt nhất, làm việc nhóm, đào tạo người mới.
- Ước lượng không sát thực tế -> Ước lượng nhiều lần, phân loại và lọc bỏ các yêu cầu thứ yếu.
- Phát triển sai chức năng -> Phân tích mô hình nghiệp vụ khách hàng, làm bản mẫu.
- Phát triển sai giao diện -> Phân tích thao tác, tạo kịch bản sử dụng, làm bản mẫu giao diện.
- Khách hàng thay đổi yêu cầu liên tục -> Áp dụng thiết kế hướng đối tượng (giấu thông tin để cô lập thay đổi), phát triển theo mô hình xoắn ốc (tiến hóa) và ký hợp đồng chặt chẽ.`
  },

  // ==================== MEDIUM ====================
  {
    difficulty: 'medium',
    difficultyRating: 1385,
    questionText: 'Theo bài giảng Quản lý dự án phần mềm, bên cạnh kế hoạch chính về lịch trình và ngân sách, năm loại kế hoạch dự án bổ trợ cần được xây dựng bao gồm những kế hoạch nào?',
    options: [
      'Kế hoạch chất lượng, Kế hoạch thẩm định, Kế hoạch quản lý cấu hình, Kế hoạch bảo trì và Kế hoạch phát triển đội ngũ.',
      'Kế hoạch đấu thầu, Kế hoạch tiếp thị thương mại, Kế hoạch mua sắm phần cứng, Kế hoạch tài chính và Kế hoạch thanh lý.',
      'Kế hoạch đặc tả hình thức, Kế hoạch thiết kế giao diện, Kế hoạch tối ưu thuật toán, Kế hoạch biên dịch và Kế hoạch cài đặt.',
      'Kế hoạch khảo sát thị trường, Kế hoạch phân phối đại lý, Kế hoạch quảng bá sản phẩm, Kế hoạch pháp chế và Kế hoạch hậu mãi.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Lập kế hoạch - Các loại kế hoạch dự án khác - SE7, trang 16):
Bảng trang 16 liệt kê đúng 5 kế hoạch bổ trợ cho kế hoạch dự án chính:
1. Kế hoạch chất lượng (thủ tục & chuẩn chất lượng áp dụng),
2. Kế hoạch thẩm định (cách thức, nguồn lực & lịch trình thẩm định),
3. Kế hoạch quản lý cấu hình (thủ tục & cấu trúc quản lý cấu hình),
4. Kế hoạch bảo trì (yêu cầu, chi phí & nguồn lực bảo trì),
5. Kế hoạch phát triển đội ngũ (kỹ năng & kinh nghiệm nhân sự cần đào tạo).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1370,
    questionText: 'Theo bài giảng Quản lý dự án phần mềm, năm bước xây dựng "Bảng cấu trúc phân đoạn công việc" (WBS) diễn ra theo trình tự nào?',
    options: [
      'Đánh mã công việc → Lập biểu đồ lịch trình Gantt → Phân bổ nhân sự thực hiện → Viết đề án → Xét duyệt ngân sách.',
      'Viết sản phẩm chung nhất → Tạo danh sách sản phẩm con → Mô tả công việc dưới sản phẩm mức thấp nhất → Đánh mã ô → Xét duyệt lại.',
      'Liệt kê danh sách thành viên nhóm → Chia đều quỹ thời gian → Ước lượng chi phí từng tuần → Đánh mã công việc → Kiểm thử.',
      'Phân tích rủi ro dự án → Xác định đường găng tiến độ → Viết mô tả chi tiết công việc → Tạo danh sách sản phẩm → Nghiệm thu.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Nội dung lập kế hoạch: Phân đoạn công việc WBS - SE7, trang 20):
5 bước xây dựng WBS chuẩn trong giáo trình:
- Bước 1: Viết ra sản phẩm chung nhất (tổng thể dự án)
- Bước 2: Tạo danh sách các sản phẩm thành phần
- Bước 3: Tạo lập danh sách công việc và mô tả công việc ở dưới mỗi sản phẩm mức thấp nhất
- Bước 4: Đánh mã phân cấp cho mỗi ô của bảng công việc
- Bước 5: Xét duyệt lại bảng công việc.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1355,
    questionText: 'Khi thực hiện Lập lịch dự án, mỗi nhiệm vụ công việc được giao xuống cho thành viên cần thỏa mãn bốn tính chất nào để quản lý và kiểm soát được?',
    options: [
      'Linh hoạt không ấn định hạn chót, giao chung cho cả tập thể cùng chịu trách nhiệm, tối giản báo cáo và tự đánh giá nội bộ.',
      'Có kết quả bàn giao cụ thể, quy trách nhiệm rõ cho một cá nhân, có hạn định thời gian và đo lường được tiến độ, chất lượng.',
      'Phụ thuộc nối tiếp chặt chẽ vào mọi công việc trước đó, không thực hiện song song và chỉ nghiệm thu vào cuối dự án.',
      'Chia nhỏ đến mức từng dòng lệnh lập trình, cố định cứng công cụ thực hiện và do trưởng dự án trực tiếp kiểm thử hộp trắng.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Lập kế hoạch - Lập lịch (3) - SE7, trang 26):
Slide 26 quy định rõ 4 tiêu chuẩn của một nhiệm vụ được giao: (1) Có kết quả bàn giao (deliverable), (2) Quy trách nhiệm rõ cho một cá nhân, (3) Có hạn định thời gian bắt đầu/kết thúc, và (4) Có thể đo lường được tiến độ và chất lượng. Đồng thời khi lập lịch cần giảm tối đa sự phụ thuộc chéo và tổ chức thực hiện song song khi có thể.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1340,
    questionText: 'Theo khuyến nghị tổ chức dự án trong bài giảng Quản lý dự án, quy mô hợp lý cho một nhóm phát triển phần mềm là bao nhiêu người và vì sao không nên tổ chức một nhóm quá lớn?',
    options: [
      'Từ 20 đến 40 người; vì nhóm càng đông thì năng suất lập trình luôn tăng tuyến tính theo số người thêm vào.',
      'Từ 3 đến 8 người; vì nhóm quá lớn làm thời gian giao tiếp tăng cao và khó tăng tốc độ bằng cách thêm người.',
      'Từ 12 đến 25 người; vì nhóm dưới 10 người không đủ nhân lực tách riêng vai trò lãnh đạo nhóm và lãnh đạo kỹ thuật.',
      'Chỉ từ 1 đến 2 người; vì mọi dự án phần mềm lớn đều không nên phân rã thành các nhóm phát triển song song.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Tổ chức dự án: Nhóm và đặc trưng - SE7, trang 33-34):
- Slide 33: Quy mô nhóm tối ưu là 3 ~ 8 người (có lãnh đạo nhóm team leader và lãnh đạo kỹ thuật technical leader).
- Slide 34: Khuyến cáo không nên tổ chức nhóm quá lớn vì thời gian cho giao tiếp sẽ tăng vọt và khó tăng tốc độ bằng cách thêm người; với dự án lớn cần phân rã thành các dự án/nhóm nhỏ.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1325,
    questionText: 'Tiến trình Quản lý rủi ro là một quá trình lặp xuyên suốt dự án bao gồm 4 hoạt động nối tiếp nhau theo thứ tự nào?',
    options: [
      'Xác định rủi ro → Phân tích rủi ro → Lập kế hoạch rủi ro → Kiểm soát / Giám sát rủi ro.',
      'Phân tích rủi ro → Lập kế hoạch rủi ro → Xác định rủi ro → Kiểm toán cấu hình rủi ro.',
      'Lập kế hoạch rủi ro → Xác định rủi ro → Kiểm soát rủi ro → Đóng băng danh mục rủi ro.',
      'Xác định rủi ro → Kiểm soát rủi ro → Phân tích chi phí thực → Xóa bỏ hoàn toàn rủi ro.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Tiến trình quản lý rủi ro - SE7, trang 56-57):
Sơ đồ 4 bước lặp trên slide 57 cùng xuất phẩm tương ứng:
1. Xác định rủi ro -> Danh sách rủi ro tiềm tàng;
2. Phân tích rủi ro (đánh giá khả năng xảy ra & thiệt hại) -> Danh sách rủi ro xếp thứ tự ưu tiên;
3. Lập kế hoạch rủi ro -> Kế hoạch tránh hoặc hạn chế tác động;
4. Kiểm soát / Giám sát rủi ro -> Đánh giá rủi ro & áp dụng biện pháp xử lý trong suốt dự án.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1310,
    questionText: 'Theo chuẩn IEEE Std 610.12-1990 được trích dẫn trong bài giảng Quản lý dự án, Quản lý cấu hình phần mềm (SCM) bao gồm bốn hoạt động chính nào?',
    options: [
      'Lập đề án khả thi ban đầu, ước lượng tổng kinh phí đầu tư, phân bổ nguồn lực nhân sự và theo dõi giá trị kiếm được định kỳ.',
      'Nhận diện và làm tư liệu khoản mục cấu hình, kiểm soát thay đổi, ghi nhận báo cáo tình trạng thay đổi và kiểm chứng tuân thủ.',
      'Xác định danh mục rủi ro tiềm tàng, phân tích mức độ thiệt hại, lập kế hoạch ứng phó và giám sát rủi ro xuyên suốt vòng đời.',
      'Phân rã cấu trúc công việc WBS, thiết lập các cột mốc bàn giao, tổ chức họp xét duyệt kỹ thuật và thực hiện kiểm thử chấp nhận.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Quản lý cấu hình - Định nghĩa IEEE 610.12.1990 - SE7, trang 64 & 68):
SCM là xác định, kiểm soát, kiểm toán và báo cáo những thay đổi thường xuyên xuất hiện khi phát triển và sau khi bàn giao. Phương thức hoạt động của SCM (trang 68): lưu trữ tập trung, tạo điểm truy cập logic duy nhất, quản lý sửa đổi chặt chẽ (không cho sửa đổi đè đồng thời tự do, lưu phiên bản cũ và ghi rõ lý do, người thực hiện, thời điểm sửa đổi).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1295,
    questionText: 'Trong tiến trình Giám sát và Kiểm soát dự án phần mềm, năm đối tượng cốt lõi mà người quản lý dự án phải thường xuyên kiểm soát là gì?',
    options: [
      'Kiểm soát tiến độ, Kiểm soát nguồn lực, Kiểm soát chi tiêu, Kiểm soát chất lượng và Kiểm soát rủi ro.',
      'Kiểm soát cú pháp mã nguồn, Kiểm soát kiểu dữ liệu, Kiểm soát độ phức tạp hàm, Kiểm soát bộ nhớ và Kiểm soát giao diện.',
      'Kiểm soát thị trường tiêu thụ, Kiểm soát đối thủ cạnh tranh, Kiểm soát chiến dịch quảng bá, Kiểm soát giá bán và Kiểm soát thuế.',
      'Kiểm soát sơ đồ ngữ cảnh, Kiểm soát từ điển dữ liệu, Kiểm soát tiên đề đại số, Kiểm soát mạng Petri và Kiểm soát đột biến.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Tóm lại: Kiểm soát - SE7 Quản lý dự án, trang 45):
Kiểm soát dự án là các quyết định và hành động tiến hành dựa trên tình trạng thực tế của dự án trên 5 đối tượng: Tiến độ, Nguồn lực, Chi tiêu (chi phí), Chất lượng và Rủi ro.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1280,
    questionText: 'Khi lập dự kiến kinh phí phác thảo trong Đề án xác định dự án ban đầu, ngoài kinh phí làm phần mềm, làm dữ liệu, thiết bị, đào tạo và quản lý, bài giảng khuyến nghị bố trí khoản "Kinh phí dự phòng" thường ở mức cỡ bao nhiêu?',
    options: [
      'Cỡ khoảng 10%.',
      'Cỡ khoảng 35%.',
      'Cỡ khoảng 50%.',
      'Cỡ khoảng 75%.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Xác định dự án - Viết đề án - SE7, trang 13):
Trong ví dụ Đề cương dự án mẫu tại Trường ĐHBK trên slide 13, mục Dự kiến kinh phí bao gồm: cơ sở dự toán, kinh phí làm phần mềm, kinh phí làm dữ liệu, kinh phí thiết bị/mạng, kinh phí đào tạo, kinh phí quản lý (tư vấn, giám sát, nghiệm thu) và Kinh phí dự phòng (cỡ 10%).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1265,
    questionText: 'Để xây dựng mô hình và kế hoạch dự án sát thực tế, hai khái niệm "Ràng buộc" (Constraints) và "Rủi ro" (Risks) được phân biệt như thế nào?',
    options: [
      'Ràng buộc là sự kiện ngẫu nhiên có xác suất chưa chắc xảy ra; Rủi ro là điều kiện giới hạn cố định chắc chắn phải tuân thủ.',
      'Ràng buộc là giới hạn cố định đã biết chắc chắn phải tuân thủ; Rủi ro là biến cố không chắc chắn nếu xảy ra sẽ gây bất lợi.',
      'Ràng buộc chỉ tác động lên chất lượng kiến trúc kỹ thuật của sản phẩm; Rủi ro chỉ tác động lên ngân sách tài chính của khách hàng.',
      'Ràng buộc xuất hiện đột xuất ở giai đoạn vận hành bảo trì; Rủi ro được cố định bất biến ngay trong điều khoản hợp đồng đầu dự án.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT & Slide Quản lý dự án):
- Ràng buộc (Constraints): giới hạn thực tế đã xác định trước phải tuân theo (ngân sách cấp tối đa, thời hạn bàn giao cố định, nhân lực/thiết bị hiện có).
- Rủi ro (Risks): hoàn cảnh bất lợi tiềm tàng CÓ THỂ xảy ra (mang tính xác suất < 100%) tác động xấu lên dự án, sản phẩm hoặc nghiệp vụ.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1245,
    questionText: 'Theo bài giảng Quản lý dự án phần mềm, bốn yếu tố đầu vào cốt lõi cần được xác định trong bước "Ước lượng công việc" để làm cơ sở cho việc lập lịch dự án là gì?',
    options: [
      'Kích cỡ phần mềm, Thời gian thực hiện, Số người tham gia và Chi phí.',
      'Ngôn ngữ lập trình, Mẫu kiến trúc hệ thống, Hệ quản trị CSDL và Chuẩn giao diện.',
      'Độ phức tạp McCabe, Số lớp tương đương, Số ca kiểm thử biên và Tỷ lệ đột biến.',
      'Phiên bản Version, Biến thể Variant, Xuất phẩm Release và Hồ sơ cấu hình.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Nội dung lập kế hoạch (3) - Ước lượng công việc - SE7, trang 23):
Ước lượng công việc xác định 4 đại lượng liên hệ mật thiết làm đầu vào trực tiếp cho lập lịch: Kích cỡ phần mềm (Software size), Thời gian (Duration), Số người (Effort/Staff) và Chi phí (Cost).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1225,
    questionText: 'Trong Quản lý dự án phần mềm, công tác phân loại, bổ sung và bảo quản "Hồ sơ dự án" do vai trò nào đảm nhận và mang lại tác dụng quan trọng gì?',
    options: [
      'Do đại diện khách hàng lưu giữ độc lập; giúp bên đặt hàng trực tiếp điều phối phân công nhiệm vụ hàng ngày cho lập trình viên.',
      'Do Thư ký dự án đảm nhận; giúp theo dõi dự án, lập báo cáo, chia sẻ thông tin và làm chỗ dựa bảo vệ Người quản lý dự án.',
      'Do từng lập trình viên tự bảo quản riêng trên máy cá nhân; giúp giữ bí mật các biên bản họp nội bộ đối với trưởng dự án.',
      'Do nhóm kiểm thử độc lập nắm giữ; chỉ lưu lại kết quả chạy thử nghiệm cuối kỳ và hủy bỏ các thư từ, ước lượng ban đầu.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Hồ sơ dự án (1, 2) - SE7 Quản lý dự án, trang 70-71):
Hồ sơ dự án gồm toàn bộ thư từ trao đổi, ước lượng, biểu mẫu, biên bản họp, báo cáo, quy định trách nhiệm và cập nhật lịch biểu, do Thư ký dự án phân loại và bảo quản. Slide 71 nhấn mạnh 6 tác dụng thực tế, trong đó có: "Mất thời gian một lần, tiết kiệm nhiều lần" và "Là chỗ dựa để Người quản lý dự án tự bảo vệ mình" khi có tranh chấp!`
  },

  // ==================== EASY ====================
  {
    difficulty: 'easy',
    difficultyRating: 1050,
    questionText: 'Theo phần mở đầu bài giảng Quản lý dự án phần mềm, ba vấn đề thất bại thường gặp nhất của dự án phần mềm mà công tác quản lý dự án hướng tới khắc phục là gì?',
    options: [
      'Không hoàn thành đúng thời hạn, vượt quá dự toán chi phí và chất lượng sản phẩm không đảm bảo.',
      'Tài liệu đặc tả yêu cầu quá chi tiết, quy trình kiểm soát cấu hình quá chặt và họp xét duyệt định kỳ.',
      'Sử dụng lại các thành phần phần mềm có sẵn, tách biệt nhóm kiểm thử độc lập và lập kế hoạch dự phòng.',
      'Phân rã công việc theo cấu trúc WBS, thiết lập các cột mốc nghiệm thu rõ ràng và lưu trữ hồ sơ dự án.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Vai trò, mục tiêu quản lý dự án - SE7, trang 3-4):
Dự án là tập hợp các công việc thực hiện bởi một tập thể nhằm đạt kết quả dự kiến trong thời gian dự kiến với kinh phí dự kiến. Ba vấn đề kinh điển mà quản lý dự án phải khắc phục là: trễ hạn, vượt dự toán kinh phí và không đảm bảo chất lượng/chức năng yêu cầu.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1025,
    questionText: 'Năm nhóm trách nhiệm chính của Người quản lý dự án (Project Manager) trong bài giảng Quản lý dự án phần mềm là gì?',
    options: [
      'Quản lý thời gian, Quản lý tài nguyên, Quản lý sản phẩm, Quản lý rủi ro và Tổ chức cách làm việc.',
      'Trực tiếp viết mã nguồn chính, Thiết kế cơ sở dữ liệu vật lý, Viết ca kiểm thử hộp trắng và Gỡ rối mã máy.',
      'Đàm phán thương mại vĩ mô, Phân phối bán lẻ sản phẩm, Quản trị hạ tầng mạng viễn thông và Bảo hành phần cứng.',
      'Đặc tả tiên đề toán học hình thức, Tối ưu hóa trình biên dịch, Thiết kế đồ họa nhận diện và Kiểm toán tài chính.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Trách nhiệm người quản lý - SE7, trang 6):
5 trách nhiệm cốt lõi của Người quản lý dự án trên slide 6: Quản lý thời gian, Quản lý tài nguyên, Quản lý sản phẩm, Quản lý rủi ro và Tổ chức cách làm việc cho tập thể.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1000,
    questionText: 'Khái niệm "Cột mốc" (Milestone) của dự án phần mềm được định nghĩa trong bài giảng Quản lý dự án là gì?',
    options: [
      'Thời điểm bất kỳ khi nhóm phát triển tự ước chừng đã hoàn thành khoảng một nửa khối lượng dòng lệnh mã nguồn dự kiến.',
      'Điểm xác định tại đó các báo cáo hoặc xuất phẩm chính thức về tiến trình dự án được trình báo để xét duyệt quản lý.',
      'Khoảng thời gian dự phòng cộng thêm vào cuối mỗi giai đoạn nhằm bù đắp cho những hạng mục công việc bị trễ lịch trình.',
      'Phiên bản phần mềm thử nghiệm nội bộ chưa kèm báo cáo dùng để từng lập trình viên tự thực hiện gỡ rối trên máy cá nhân.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Tổng kết: Quản lý dự án - SE7, trang 73):
"Cột mốc (milestone) của dự án là điểm tại đó một số các báo cáo chính thức về tiến trình dự án được trình báo để quản lý" — gắn liền với kết quả/xuất phẩm kiểm tra được chứ không đánh giá mơ hồ.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 975,
    questionText: 'Tính chất đặc thù nào của bản thân phần mềm là nguyên nhân căn bản khiến việc theo dõi tiến độ và quản lý dự án phần mềm khó khăn hơn các dự án xây dựng vật lý?',
    options: [
      'Bản chất vô hình (intangible) khó quan sát trực quan tiến độ của phần mềm.',
      'Sự hao mòn cơ học nhanh chóng của mã nguồn theo thời gian vận hành thực tế.',
      'Quy trình lắp ráp phần mềm hoàn toàn rập khuôn từ danh mục linh kiện tiêu chuẩn.',
      'Tính cố định bất biến của các yêu cầu nghiệp vụ xuyên suốt vòng đời phát triển.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Tổng kết: Quản lý dự án - SE7, trang 72):
Trong xây dựng cầu đường, nhìn vào công trường thấy ngay cầu đã xây tới nhịp nào; ngược lại phần mềm mang "bản chất vô hình (intangible)" nên nếu không chuẩn hóa thành tài liệu, cột mốc xuất phẩm và độ đo quản lý thì rất khó nhìn thấy tiến độ thực chất.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 950,
    questionText: 'Xét trên phạm vi diện hẹp trong hoạt động phát triển hàng ngày, Quản lý cấu hình phần mềm (SCM) thường được gọi là gì?',
    options: [
      'Quản lý mã nguồn (Source code management).',
      'Quản lý nhân sự dự án (Staffing management).',
      'Quản lý ngân sách dự toán (Cost management).',
      'Quản lý giao diện người dùng (UI management).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Quản lý cấu hình (2) - SE7, trang 65):
Nhiệm vụ của quản lý cấu hình là quản lý phiên bản phần mềm, lưu trữ tài liệu/mã nguồn/dữ liệu và tạo điểm truy cập thống nhất duy nhất; slide 65 ghi rõ: "Trên diện hẹp, còn gọi là quản lý mã nguồn".`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1200,
    questionText: 'Trong lập lịch dự án bằng sơ đồ mạng công việc (PERT/CPM), "Đường găng" (Critical Path) mang ý nghĩa quản lý quan trọng nào?',
    options: [
      'Là chuỗi công việc ngắn nhất có thời gian dự trữ dồi dào nhất nên người quản lý có thể lùi lịch mà không ảnh hưởng dự án.',
      'Là chuỗi công việc quyết định tổng thời gian tối thiểu của dự án; mọi sự chậm trễ trên đường găng đều làm trễ toàn dự án.',
      'Là danh mục các yêu cầu chức năng phụ trợ có độ ưu tiên thấp nhất được phép cắt giảm khi ngân sách dự án bị thu hẹp.',
      'Là kênh truyền thông báo cáo trực tiếp giữa thư ký lưu trữ hồ sơ dự án và đại diện nghiệm thu phía khách hàng đặt hàng.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Lập lịch - Mạng công việc & Đường găng - SE7 Quản lý dự án, trang 27-31):
Sơ đồ mạng biểu diễn quan hệ phụ thuộc trước – sau giữa các công việc; Đường găng (Critical Path) là đường dài nhất xuyên mạng (thời gian dự trữ bằng 0), xác định thời hạn sớm nhất dự án có thể xong và là nơi người quản lý phải giám sát sát sao nhất.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1085,
    questionText: 'Theo định nghĩa cơ bản mở đầu bài giảng Quản lý dự án, một "Dự án" (Project) được hiểu là gì?',
    options: [
      'Tập hợp các công việc thực hiện bởi một tập thể nhằm đạt được kết quả dự kiến, trong thời gian dự kiến và với kinh phí dự kiến.',
      'Hoạt động hành chính lặp đi lặp lại vô thời hạn hàng năm không có mục tiêu sản phẩm hay thời điểm kết thúc cụ thể.',
      'Đoạn chương trình nhỏ do một cá nhân tự viết ngẫu hứng trong một buổi tối không có kế hoạch hay ngân sách.',
      'Hệ thống phần cứng máy chủ vật lý được lắp đặt cố định tại phòng máy trung tâm của doanh nghiệp.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Khái niệm dự án - SE7 Quản lý dự án, trang 3):
Slide 3 định nghĩa chuẩn: Dự án là một tập hợp các công việc được thực hiện bởi một tập thể (nhiều người phối hợp) nhằm đạt một kết quả/sản phẩm dự kiến trong khung thời gian dự kiến và kinh phí dự kiến.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1070,
    questionText: 'Chu trình Quản lý dự án phần mềm từ lúc bắt đầu đến khi hoàn tất thường trải qua bốn giai đoạn lớn theo trình tự nào?',
    options: [
      'Xác định / Khởi đầu dự án → Lập kế hoạch dự án → Thực hiện, giám sát & kiểm soát → Kết thúc dự án.',
      'Lập kế hoạch bảo trì → Thực hiện mã hóa mô-đun → Khảo sát tính khả thi ban đầu → Kết thúc dự án.',
      'Thực hiện kiểm thử hệ thống → Xác định đề án dự án → Lập kế hoạch phân rã WBS → Nghiệm thu dự án.',
      'Kết thúc đấu thầu hợp đồng → Giám sát rủi ro vận hành → Khởi đầu dự án → Lập kế hoạch chất lượng.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Các hoạt động quản lý dự án - SE7, trang 8):
Vòng đời quản lý một dự án đi qua 4 pha chính: (1) Xác định dự án (viết đề án, phân tích khả thi), (2) Lập kế hoạch (WBS, ước lượng, lập lịch, rủi ro), (3) Thực hiện – Giám sát – Kiểm soát (tiến độ, chi phí, chất lượng), và (4) Kết thúc / Nghiệm thu đóng dự án.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1055,
    questionText: 'Trong công tác lập lịch trình dự án, công cụ "Biểu đồ Gantt" (Gantt Chart) dùng để biểu diễn trực quan thông tin gì?',
    options: [
      'Thời gian bắt đầu, kết thúc, độ dài thực hiện và mức độ diễn ra song song của các công việc theo trục thời gian.',
      'Cấu trúc phân cấp kế thừa giữa các lớp đối tượng và danh sách các phương thức giao diện bên trong mã nguồn.',
      'Luồng thông tin biến đổi qua các quá trình xử lý, thực thể ngoài và các kho lưu trữ dữ liệu của hệ thống.',
      'Mức độ bao phủ các đỉnh câu lệnh và các cung điều kiện rẽ nhánh trên đồ thị luồng điều khiển của mô-đun.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Công cụ lập lịch: Biểu đồ Gantt - SE7, trang 27-29):
Biểu đồ thanh ngang Gantt biểu diễn danh sách các nhiệm vụ công việc trên trục tung và thang thời gian lịch trên trục hoành, giúp theo dõi trực quan lịch bắt đầu/kết thúc, tiến độ hoàn thành và sự chồng lấn song song của các tác vụ.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1035,
    questionText: 'Theo bài giảng Quản lý dự án về cơ cấu tổ chức nhóm, hai vai trò lãnh đạo quan trọng cần phân định rõ trong nhóm phát triển là gì?',
    options: [
      'Lãnh đạo nhóm (Team leader) điều phối quản lý chung và Lãnh đạo kỹ thuật (Technical leader) định hướng chuyên môn.',
      'Đại diện thương mại phụ trách quảng bá thị trường và Kế toán viên trưởng phụ trách quyết toán thuế doanh nghiệp.',
      'Kiểm toán viên độc lập bên ngoài tổ chức và Chuyên viên quản trị hạ tầng viễn thông của nhà cung cấp dịch vụ mạng.',
      'Hai người trưởng dự án đồng cấp cùng đưa ra các quyết định trái chiều nhau trên cùng một hạng mục công việc.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Tổ chức dự án: Nhóm - SE7 Quản lý dự án, trang 33):
Một nhóm phát triển phần mềm (3 ~ 8 người) cần đảm bảo hai vai trò điều hành bổ trợ nhau: Lãnh đạo nhóm (quản lý con người, lịch trình, giao tiếp đối ngoại) và Lãnh đạo kỹ thuật (chịu trách nhiệm kiến trúc, giải pháp công nghệ).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1015,
    questionText: 'Mô hình tổ chức "Nhóm lập trình cực hạn" (Nhóm XP - Extreme Programming team) trong bài giảng có đặc trưng làm việc nào?',
    options: [
      'Là một dạng nhóm ngang quyền thực hành lập trình theo cặp (pair programming), sở hữu mã chung và cùng chịu trách nhiệm tập thể.',
      'Chỉ có duy nhất một kiến trúc sư trưởng được phép chạm vào mã nguồn, các thành viên khác chỉ làm công việc in ấn giấy tờ.',
      'Mỗi thành viên làm việc cô lập hoàn toàn tại nhà riêng và cấm trao đổi trực tiếp với nhau trong suốt dự án.',
      'Bắt buộc hoàn tất hàng trăm trang đặc tả hình thức đóng băng trước khi được phép viết dòng mã đầu tiên.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Một số cách tổ chức nhóm - SE7 Quản lý dự án, trang 35):
Nhóm XP (Extreme Programming) được xếp là một biến thể hiện đại của nhóm ngang quyền: đề cao làm việc đội gắn kết, lập trình đôi trên cùng máy tính, tích hợp liên tục và chia sẻ trách nhiệm chung đối với toàn bộ mã nguồn.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 990,
    questionText: 'Hoạt động "Đảm bảo chất lượng phần mềm" (SQA - Software Quality Assurance) mang bản chất là gì?',
    options: [
      'Hệ thống hoạt động có kế hoạch áp dụng xuyên suốt mọi pha nhằm đảm bảo quy trình và sản phẩm đạt chuẩn chất lượng.',
      'Hoạt động kiểm tra đột xuất chỉ diễn ra một lần duy nhất vào ngày cuối cùng trước khi bàn giao xuất phẩm cho khách.',
      'Công tác bảo dưỡng định kỳ thiết bị phần cứng máy trạm và nâng cấp băng thông mạng nội bộ cho các phòng ban công ty.',
      'Thủ tục lược bỏ các bước xét duyệt tài liệu đặc tả và thiết kế nhằm rút ngắn tối đa lịch trình phát triển dự án.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Đảm bảo chất lượng phần mềm SQA - SE7, trang 37-40):
Chất lượng không thể "đợi làm xong mới kiểm tra", mà SQA là hoạt động bao trùm xuyên suốt toàn bộ tiến trình phát triển (thiết lập chuẩn, xét duyệt kỹ thuật từng pha, kiểm thử, đo lường) để ngăn ngừa lỗi từ sớm.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 965,
    questionText: 'Mục đích chính của việc tổ chức các buổi "Họp xét duyệt kỹ thuật" (Technical Review / Inspection) ở cuối mỗi giai đoạn phát triển là gì?',
    options: [
      'Phát hiện và khắc phục sớm các khiếm khuyết ngay tại giai đoạn vừa tạo ra trước khi lỗi lan sang các pha sau gây tốn kém.',
      'Đánh giá xếp loại thi đua hành chính để trừ lương các lập trình viên đặt câu hỏi chuyên môn trong dự án.',
      'Thay thế hoàn toàn không cần thực hiện kiểm thử đơn vị, kiểm thử tích hợp hay kiểm thử hệ thống.',
      'Kéo dài thời gian họp hành hình thức để trì hoãn việc bắt đầu giai đoạn thiết kế và lập trình.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Xét duyệt & Giá trả cho tìm sửa lỗi - SE7, trang 40-42):
Do chi phí sửa lỗi tăng gấp hàng chục lần nếu để lọt sang pha kiểm thử hệ thống hoặc vận hành thực tế, các buổi xét duyệt (Review) tài liệu yêu cầu, thiết kế và mã nguồn giúp chặn bắt lỗi sớm với chi phí thấp nhất.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 940,
    questionText: 'Theo phạm vi đối tượng chịu ảnh hưởng trong bài giảng Quản lý dự án, rủi ro phần mềm được phân thành ba nhóm cơ bản nào?',
    options: [
      'Rủi ro dự án (Project risks), Rủi ro sản phẩm (Product risks) và Rủi ro nghiệp vụ (Business risks).',
      'Rủi ro từ vựng (Lexical risks), Rủi ro cú pháp (Syntax risks) và Rủi ro ngữ nghĩa (Semantic risks).',
      'Rủi ro tuần tự (Sequential risks), Rủi ro rẽ nhánh (Branch risks) và Rủi ro vòng lặp (Loop risks).',
      'Rủi ro phần cứng chuột, Rủi ro bàn phím cơ và Rủi ro màn hình hiển thị.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Quản lý rủi ro - Phân loại - SE7, trang 52):
Giáo trình chia rủi ro thành 3 phạm trù rõ rệt:
- Rủi ro dự án: ảnh hưởng đến tiến độ lịch trình hoặc nguồn lực dự án;
- Rủi ro sản phẩm: ảnh hưởng đến chất lượng hoặc hiệu năng của phần mềm tạo ra;
- Rủi ro nghiệp vụ: ảnh hưởng đến tổ chức phát triển hoặc khả năng thương mại/khai thác sản phẩm.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 915,
    questionText: 'Phương thức quản lý sửa đổi chuẩn mực trong hệ thống Quản lý cấu hình phần mềm (SCM) yêu cầu thực hiện nguyên tắc nào?',
    options: [
      'Lưu trữ tập trung, kiểm soát tránh sửa đè đồng thời tự do, giữ lại phiên bản cũ và ghi rõ người sửa, thời điểm, lý do.',
      'Cho phép mọi thành viên sao chép mã về máy cá nhân rồi tự ý ghi đè trực tiếp lên kho gốc không cần nhật ký thay đổi.',
      'Tự động xóa bỏ toàn bộ các phiên bản trước đó mỗi khi phát hành bản mới nhằm giải phóng dung lượng đĩa lưu trữ.',
      'Chỉ lưu giữ tệp nhị phân thực thi cuối cùng và loại bỏ toàn bộ tài liệu thiết kế, trình biên dịch cùng bộ dữ liệu thử.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Phương thức hoạt động của SCM - SE7, trang 68):
SCM đảm bảo tính toàn vẹn cấu hình bằng cách tạo kho lưu trữ chuẩn duy nhất, kiểm soát check-in/check-out tránh xung đột sửa đổi đồng thời, bảo lưu lịch sử các phiên bản trước để khôi phục khi cần và ghi nhận đầy đủ nhật ký thay đổi (ai sửa, lúc nào, tại sao).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 895,
    questionText: 'Tác vụ nào sau đây thuộc phạm vi Quản lý dự án thay vì thuộc nội dung kỹ thuật trực tiếp của Phân tích yêu cầu phần mềm?',
    options: [
      'Định giá thương mại, dự toán ngân sách tổng thể và phân bổ nguồn lực tài chính dự án.',
      'Mô hình hóa luồng dữ liệu nghiệp vụ và xác định các ca sử dụng của người dùng.',
      'Đặc tả các yêu cầu chức năng và ràng buộc phi chức năng trong tài liệu SRS.',
      'Xem xét thẩm định tính đầy đủ và nhất quán của các yêu cầu người sử dụng.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT - Ảnh Đợt 1):
Đặc tả, mô hình hóa bài toán và thẩm định SRS là các hoạt động kỹ thuật của Phân tích yêu cầu; trong khi việc định giá kinh phí, dự toán tổng hợp và điều phối ngân sách thuộc phạm vi trách nhiệm của Quản lý dự án.`
  }
];
