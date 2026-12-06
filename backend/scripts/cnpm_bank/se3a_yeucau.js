// Chuyên đề SE3A: Phân tích và Đặc tả yêu cầu (Bám sát 100% Slide SE3-Phan_tich_va_dac_ta.pdf - TS. Lê Thị Mỹ Hạnh & Đề thi chuẩn DUT)
module.exports = [
  // ==================== HARD ====================
  {
    difficulty: 'hard',
    difficultyRating: 1660,
    questionText: 'Theo sơ đồ phân loại Yêu cầu phi chức năng trong bài giảng Chương 3, ba nhánh phân loại lớn ở cấp cao nhất bao gồm những nhóm nào?',
    options: [
      'Yêu cầu chức năng, yêu cầu hệ thống và yêu cầu miền ứng dụng.',
      'Yêu cầu sản phẩm, yêu cầu về tổ chức và yêu cầu từ bên ngoài.',
      'Yêu cầu phần cứng, yêu cầu phần mềm và yêu cầu cơ sở dữ liệu.',
      'Yêu cầu giao diện, yêu cầu thuật toán và yêu cầu bảo trì.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Các loại yêu cầu phi chức năng - SE3, trang 19-20):
Sơ đồ phân cấp của Sommerville ở trang 20 chia Yêu cầu phi chức năng thành đúng 3 nhánh chính:
1. Yêu cầu sản phẩm (Product requirements): khả dụng, hiệu quả (hiệu năng + không gian), tin cậy, khả chuyển.
2. Yêu cầu về tổ chức (Organizational requirements): chuyển giao, triển khai, về chuẩn/tiến trình.
3. Yêu cầu từ bên ngoài (External requirements): tương tác hệ thống khác, đạo lý, pháp lý (riêng tư cá nhân + an toàn).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1645,
    questionText: 'Trong sơ đồ phân loại yêu cầu phi chức năng của bài giảng Chương 3, hãy phân loại ĐÚNG ba yêu cầu sau của hệ thống bệnh viện MHC-PMS:\n(1) Hệ thống phải sẵn sàng phục vụ các phòng khám từ 8h30 đến 17h30 và thời gian ngừng hoạt động trong ngày không quá 5 giây.\n(2) Người dùng hệ thống phải xác thực bằng thẻ định danh của cơ quan y tế.\n(3) Hệ thống phải tuân thủ quy định bảo vệ quyền riêng tư bệnh nhân HStan-03-2006-priv.',
    options: [
      '(1) Yêu cầu từ bên ngoài; (2) Yêu cầu sản phẩm; (3) Yêu cầu về tổ chức.',
      '(1) Yêu cầu sản phẩm; (2) Yêu cầu về tổ chức; (3) Yêu cầu từ bên ngoài.',
      '(1) Yêu cầu về tổ chức; (2) Yêu cầu sản phẩm; (3) Yêu cầu từ bên ngoài.',
      '(1) Yêu cầu sản phẩm; (2) Yêu cầu từ bên ngoài; (3) Yêu cầu về tổ chức.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Ví dụ Yêu cầu phi chức năng trong MHC-PMS - SE3, trang 23):
Đây là đúng 3 ví dụ gốc trên slide 23:
- (1) Thời gian sẵn sàng và downtime <= 5s mô tả hành vi vận hành/độ tin cậy của phần mềm -> Yêu cầu sản phẩm (Product requirement).
- (2) Xác thực theo quy trình thẻ định danh nội bộ của cơ quan y tế -> Yêu cầu về tổ chức (Organizational requirement).
- (3) Tuân thủ đạo luật/chuẩn pháp lý bảo mật hồ sơ bệnh nhân của nhà nước -> Yêu cầu từ bên ngoài (External requirement).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1630,
    questionText: 'Theo bài giảng Chương 3, hai khó khăn đặc trưng nhất khi thu thập và xử lý "Yêu cầu miền" (Domain requirements) là gì?',
    options: [
      'Thiếu công cụ mô hình hóa đồ họa chuẩn và khó chuyển đổi trực tiếp sang bảng cơ sở dữ liệu vật lý.',
      'Tính khó hiểu do dùng thuật ngữ chuyên ngành và tính ngầm định do chuyên gia miền coi là hiển nhiên.',
      'Yêu cầu miền luôn mâu thuẫn trực tiếp với các quy định pháp lý bên ngoài và chuẩn bảo mật hệ thống.',
      'Chuyên gia miền thường áp đặt chi tiết cấu trúc mã nguồn khiến kiến trúc hệ thống mất tính khả chuyển.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Các vấn đề với yêu cầu miền - SE3, trang 28-29):
Slide 29 nêu rõ 2 vấn đề cốt lõi của yêu cầu miền (như công thức tính gia tốc phanh tàu hỏa trang 28):
1. Vấn đề Hiểu được (Understandability): yêu cầu diễn đạt bằng thuật ngữ/công thức riêng của miền ứng dụng khiến kỹ sư phần mềm khó hiểu.
2. Vấn đề Ngầm định / Nhân chứng (Implicitness): các chuyên gia miền hiểu quá quen lĩnh vực của họ đến mức coi các quy tắc đó là hiển nhiên và quên không giải thích tường minh cho đội phát triển.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1615,
    questionText: 'Khi sử dụng ngôn ngữ tự nhiên để viết tài liệu yêu cầu, bài giảng Chương 3 chỉ ra ba vấn đề hạn chế điển hình nào dễ gây lỗi đặc tả?',
    options: [
      'Thiếu rõ ràng dễ gây nhập nhằng, nhầm lẫn giữa chức năng với phi chức năng và gộp chung nhiều yêu cầu.',
      'Quá cứng nhắc về mặt cú pháp hình thức, tốn chi phí đào tạo cao và khách hàng phổ thông khó thẩm định.',
      'Chỉ biểu diễn được luồng dữ liệu tĩnh mà không diễn đạt được các ràng buộc tổ chức và quy trình vận hành.',
      'Buộc người viết phải định nghĩa trước kiến trúc vật lý và giải thuật chi tiết trước khi khảo sát nghiệp vụ.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Các vấn đề với ngôn ngữ tự nhiên - SE3, trang 33-34):
Slide 34 tóm tắt đúng 3 căn bệnh điển hình khi viết yêu cầu bằng ngôn ngữ tự nhiên:
1. Thiếu rõ ràng (Lack of clarity): khó viết vừa chính xác vừa dễ đọc, dễ nhập nhằng.
2. Yêu cầu nhầm lẫn (Requirements confusion): lẫn lộn giữa yêu cầu chức năng và phi chức năng.
3. Yêu cầu hợp nhất (Requirements amalgamation): nhiều yêu cầu độc lập bị viết gộp chung vào một đoạn văn khiến việc truy vết và kiểm thử rất khó khăn.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1600,
    questionText: 'Trong bài giảng Chương 3 về phân hoạch các loại yêu cầu dễ biến động theo đặc trưng, loại yêu cầu nào xuất hiện như là kết quả trực tiếp của việc đưa hệ thống máy tính vào vận hành làm thay đổi quy trình làm việc cũ?',
    options: [
      'Yêu cầu tương hỗ (Enduring / Environmental requirements).',
      'Yêu cầu nảy sinh (Volatile / Emergent requirements).',
      'Yêu cầu hệ quả (Consequential requirements).',
      'Yêu cầu tương thích (Compatibility requirements).'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức giáo trình (Slide Phân hoạch yêu cầu - SE3, trang 78):
Slide 78 phân loại các yêu cầu thay đổi/đặc trưng thành 4 nhóm rõ ràng:
- Yêu cầu tương hỗ: chịu ảnh hưởng từ môi trường hoạt động.
- Yêu cầu nảy sinh: được nhận ra dần trong quá trình phát triển khi khách hàng hiểu rõ bài toán hơn.
- Yêu cầu hệ quả: là kết quả phát sinh từ chính việc áp dụng hệ thống dựa trên máy tính vào tổ chức.
- Yêu cầu tương thích: phụ thuộc vào các hệ thống khác hoặc tiến trình nghiệp vụ của tổ chức.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1585,
    questionText: 'Theo bảng các độ đo kiểm chứng được cho Yêu cầu phi chức năng ở bài giảng Chương 3, thuộc tính "Tính bền vững" (Robustness) được đo lường khách quan qua các chỉ số nào?',
    options: [
      'Số giao dịch xử lý mỗi giây, thời gian phản hồi sự kiện và thời gian làm tươi màn hình hiển thị.',
      'Thời gian trung bình giữa các lần hỏng (MTTF), xác suất không sẵn sàng và tần suất xảy ra lỗi.',
      'Thời gian khởi động lại sau sự cố, tỷ lệ phần trăm sự kiện gây lỗi và xác suất hỏng dữ liệu khi lỗi.',
      'Thời gian đào tạo người dùng thành thạo và tỷ lệ câu lệnh phụ thuộc trực tiếp vào hệ thống máy đích.'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức giáo trình (Slide Các độ đo cho yêu cầu phi chức năng - SE3, trang 26):
Bảng độ đo định lượng chuẩn trên slide 26:
- Speed (Tốc độ): giao dịch/giây, thời gian phản hồi, thời gian làm tươi màn hình.
- Size (Kích cỡ): Mbytes, số chip ROM.
- Ease of use (Dễ dùng): thời gian đào tạo (training time), số màn hình trợ giúp.
- Reliability (Độ tin cậy): MTTF, xác suất không sẵn sàng, tần suất xảy ra lỗi, tính sẵn sàng (availability).
- Robustness (Tính bền vững): thời gian khởi động lại sau sự cố (time to restart after failure), % sự kiện gây lỗi, xác suất hỏng dữ liệu khi lỗi.
- Portability (Tính khả chuyển): % câu lệnh phụ thuộc máy đích, số hệ thống đích.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1570,
    questionText: 'Đâu là nguyên lý cốt lõi trong tư duy biên soạn Tài liệu đặc tả yêu cầu phần mềm (SRS)?',
    options: [
      'Đặc tả chi tiết cấu trúc dữ liệu nội bộ, lưu đồ giải thuật và cách thức hệ thống cài đặt bên trong.',
      'Tập trung mô tả hệ thống cần làm gì cùng các ràng buộc, không đi sâu mô tả cách thức cài đặt chi tiết.',
      'Trình bày đầy đủ mã giả cho từng phương thức xử lý và kịch bản kiểm thử hộp trắng tương ứng.',
      'Chỉ ghi nhận các mục tiêu định tính tổng quát của khách hàng để giữ sự linh hoạt tối đa khi lập trình.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 13-3-2026.docx & Slide SE3 trang 37-38, 77):
Nguyên lý 5 của phân tích yêu cầu (trang 77) và đặc trưng tài liệu yêu cầu (trang 37-38) khẳng định: SRS không phải là tài liệu thiết kế; nó mô tả hành vi bên ngoài của hệ thống và các ràng buộc (hệ thống làm gì - WHAT) thay vì phương thức cài đặt (làm như thế nào - HOW).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1555,
    questionText: 'Mục tiêu cốt lõi của kỹ thuật FAST (Facilitated Application Specification Technique) khi đưa nhà phát triển và khách hàng làm việc cùng nhau là gì?',
    options: [
      'Xây dựng bản mẫu giao diện vận hành hoàn chỉnh nhằm thay thế hẳn cho tài liệu đặc tả yêu cầu SRS.',
      'Đưa đại diện khách hàng trực tiếp tham gia viết mã nguồn và kiểm thử đơn vị cùng đội lập trình viên.',
      'Thống nhất tập yêu cầu ban đầu gồm danh sách đối tượng, các dịch vụ chức năng và ràng buộc hệ thống.',
      'Tổ chức đào tạo phương pháp chứng minh hình thức và kiểm thử hộp trắng cho đại diện phía khách hàng.'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 6-3-2026.docx):
FAST là kỹ thuật hội thảo đặc tả có điều phối, đưa khách hàng và kỹ sư phần mềm làm việc chung theo quy tắc cộng tác để nhanh chóng đạt đồng thuận về phạm vi bài toán, danh sách đối tượng, dịch vụ/chức năng và các ràng buộc ban đầu.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1540,
    questionText: 'Trong phần Mô tả tổng thể của tài liệu SRS, mục "Đặc điểm người dùng" (User Characteristics) đóng vai trò kỹ thuật quan trọng nào?',
    options: [
      'Cung cấp danh mục phân quyền tài khoản chi tiết để quản trị viên cấu hình cơ sở dữ liệu lúc vận hành.',
      'Xác định cấu hình phần cứng máy trạm và băng thông mạng tối thiểu mà phía khách hàng cần trang bị.',
      'Phân tích trình độ chuyên môn, kỹ năng thao tác của từng nhóm người dùng làm cơ sở đặt yêu cầu khả dụng.',
      'Quy định quy trình nghiệm thu và danh sách các ca kiểm thử chấp nhận dành cho đại diện khách hàng.'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 13-3-2026.docx & Slide SE3 trang 52):
Hiểu rõ trình độ tin học, kinh nghiệm chuyên môn và đặc thù thao tác của từng lớp người dùng (User Classes and Characteristics) là cơ sở trực tiếp để xác lập các yêu cầu phi chức năng về độ dễ dùng (Usability), trợ giúp và thiết kế giao diện phù hợp.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1525,
    questionText: 'Bốn kỹ thuật chính dùng để Thẩm định yêu cầu (Requirements Validation) được nêu trong bài giảng Chương 3 bao gồm những kỹ thuật nào?',
    options: [
      'Phỏng vấn đóng – mở, Quan sát nghiệp vụ hiện trường, Bảng câu hỏi khảo sát và Hội thảo chuyên đề.',
      'Xem xét lại yêu cầu, Làm bản mẫu, Tạo các trường hợp kiểm thử và Phân tích nhất quán bằng công cụ CASE.',
      'Kiểm thử đơn vị mô-đun, Kiểm thử tích hợp liên thành phần, Kiểm thử hồi quy và Kiểm thử đột biến.',
      'Mô hình hóa luồng dữ liệu DFD, Mô hình thực thể liên kết ERD, Từ điển dữ liệu và Đặc tả tiền/hậu điều kiện.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Thẩm định yêu cầu - Các kỹ thuật thẩm định - SE3, trang 84):
Slide 84 liệt kê chính xác 4 kỹ thuật thẩm định yêu cầu:
1. Xem xét lại yêu cầu (phân tích có hệ thống bởi cả nhà phát triển và khách hàng),
2. Làm bản mẫu (dùng mô hình thực thi được để người dùng kiểm chứng yêu cầu),
3. Tạo các trường hợp kiểm thử (để kiểm tra tính "có thể kiểm tra được" của yêu cầu ngay trên giấy),
4. Phân tích tính nhất quán tự động sử dụng công cụ CASE.
⚠️ Phân biệt các phương án nhiễu: Phương án A là các kỹ thuật THU THẬP yêu cầu (Elicitation), không phải kỹ thuật thẩm định!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1510,
    questionText: 'Mặc dù về nguyên tắc yêu cầu nêu "hệ thống làm gì" còn thiết kế nêu "làm thế nào", tại sao bài giảng Chương 3 nhận định trong thực tế yêu cầu và thiết kế thường đan xen không thể tách rời hoàn toàn?',
    options: [
      'Vì đội ngũ phân tích viên luôn phải hoàn thành mã hóa các mô-đun lõi trước khi thẩm định tài liệu SRS với khách hàng.',
      'Vì cần kiến trúc ban đầu để cấu trúc hóa tài liệu yêu cầu, tích hợp hệ thống sẵn có và đáp ứng ràng buộc an toàn, bảo mật.',
      'Vì chuẩn IEEE bắt buộc gộp chung tài liệu đặc tả yêu cầu phần mềm và tài liệu thiết kế chi tiết thành một văn bản duy nhất.',
      'Vì các yêu cầu người dùng luôn được khách hàng diễn đạt trực tiếp dưới dạng sơ đồ lớp chi tiết và giao thức truyền thông.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Các yêu cầu và thiết kế - SE3, trang 50):
Slide 50 giải thích rất sâu sắc vì sao yêu cầu và thiết kế đan xen nhau trong thực tế:
- Một kiến trúc hệ thống ban đầu thường được phác thảo để phân chia và cấu trúc hóa các yêu cầu lớn;
- Hệ thống mới phải tương tác với các hệ thống sẵn có làm nảy sinh ràng buộc thiết kế ngay trong yêu cầu;
- Để đạt các yêu cầu phi chức năng khắt khe (an toàn, bảo mật) hoặc quy định pháp lý miền, đôi khi bắt buộc chỉ định một kiến trúc cụ thể ngay từ đầu.`
  },

  // ==================== MEDIUM ====================
  {
    difficulty: 'medium',
    difficultyRating: 1385,
    questionText: 'Trong kỹ nghệ yêu cầu, để đảm bảo tính đầy đủ dưới góc nhìn kỹ thuật, các yêu cầu phần mềm thường được phân chia thành ba loại chính nào?',
    options: [
      'Yêu cầu chức năng, yêu cầu phi chức năng và yêu cầu hệ thống.',
      'Yêu cầu người dùng, yêu cầu hệ thống và yêu cầu thiết kế.',
      'Yêu cầu chức năng, yêu cầu phi chức năng và yêu cầu miền ứng dụng.',
      'Yêu cầu giao diện, yêu cầu phần cứng và yêu cầu bảo mật.'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 6-3-2026.docx & Slide SE3 trang 12):
Slide 12 phân chia các loại yêu cầu thành 3 trụ cột chính: (1) Các yêu cầu chức năng, (2) Các yêu cầu phi chức năng, và (3) Các yêu cầu miền/lĩnh vực (Domain requirements).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1370,
    questionText: 'Khi tài liệu hóa các mong muốn của các bên liên quan cho từng đối tượng đọc khác nhau, yêu cầu thường được trình bày dưới hai mức độ tài liệu nào?',
    options: [
      'Yêu cầu người dùng (User requirements) và Yêu cầu hệ thống (System requirements).',
      'Yêu cầu chức năng cơ sở (Base requirements) và Yêu cầu dẫn xuất (Derived requirements).',
      'Yêu cầu bền vững ổn định (Enduring requirements) và Yêu cầu biến động (Volatile requirements).',
      'Yêu cầu giao diện ngoài (External interfaces) và Yêu cầu cấu trúc trong (Internal structures).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT & Slide SE3 trang 9-11, 32, 36-37):
Tài liệu yêu cầu nên bao gồm cả hai mức trừu tượng:
- Yêu cầu người dùng (User requirements): viết bằng ngôn ngữ tự nhiên kèm sơ đồ/bảng biểu đơn giản để khách hàng và người dùng cuối không chuyên kỹ thuật hiểu được.
- Yêu cầu hệ thống (System requirements): đặc tả chi tiết, chính xác các dịch vụ và ràng buộc kỹ thuật, có thể dùng làm hợp đồng và làm cơ sở trực tiếp cho thiết kế.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1355,
    questionText: 'Quy trình Kỹ thuật yêu cầu tiêu chuẩn IEEE được trình bày trong bài giảng gồm bốn giai đoạn chính theo trình tự nào?',
    options: [
      'Khảo sát / Thu thập → Phân tích → Đặc tả → Thẩm định / Hợp thức hóa.',
      'Phân tích → Khảo sát / Thu thập → Đặc tả → Thẩm định / Hợp thức hóa.',
      'Khảo sát / Thu thập → Đặc tả → Phân tích → Thẩm định / Hợp thức hóa.',
      'Đặc tả → Khảo sát / Thu thập → Phân tích → Thẩm định / Hợp thức hóa.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 6-3-2026.docx & Slide SE2 trang 6, SE3 trang 53):
4 bước cốt lõi của Kỹ nghệ yêu cầu diễn ra theo luồng: Khảo sát, thu thập yêu cầu -> Phân tích yêu cầu -> Đặc tả yêu cầu -> Thẩm định / Hợp thức hóa yêu cầu (kết hợp phản hồi lặp giữa các bước).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1340,
    questionText: 'Phát biểu nào sau đây phân biệt ĐÚNG giữa "Mục tiêu / Mong muốn" (Goal) và "Yêu cầu kiểm chứng được" (Testable requirement) theo bài giảng Chương 3?',
    options: [
      '"Hệ thống phải dễ sử dụng" là yêu cầu định lượng kiểm chứng được; "Thành thạo sau 4 giờ tập huấn" là mục tiêu định tính chung.',
      '"Hệ thống nên dễ sử dụng" là mục tiêu chung; "Nhân viên dùng thành thạo sau 4 giờ đào tạo, tối đa 2 lỗi/giờ" là yêu cầu kiểm chứng được.',
      '"Hệ thống nên dễ sử dụng" là yêu cầu chức năng nghiệp vụ; "Tối đa 2 lỗi nhập liệu trong mỗi giờ làm việc" là yêu cầu miền ứng dụng đặc thù.',
      'Mục tiêu định tính chỉ dành riêng cho nhóm thiết kế kiến trúc, còn yêu cầu định lượng chỉ dùng cho bộ phận thương thảo hợp đồng kinh tế.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Yêu cầu phi chức năng: Goal vs Testable NFR - SE3, trang 24-25 & 72):
- Mục tiêu, mong muốn (Goal): diễn đạt ý định chung hướng tới (ví dụ: "giao diện thân thiện", "dễ sử dụng") — hữu ích để truyền đạt ý định nhưng mơ hồ, không kiểm tra khách quan được.
- Yêu cầu kiểm chứng được (Quantifiable / Testable requirement): cụ thể hóa bằng con số đo lường khách quan (ví dụ: sau 4 giờ tập huấn, trung bình không quá 2 lỗi thao tác/giờ).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1325,
    questionText: 'Năm nguyên lý phân tích yêu cầu được trình bày trong bài giảng Chương 3 bao gồm những nguyên lý nào?',
    options: [
      'Mô hình hóa miền thông tin, Mô hình hóa chức năng, Mô hình hóa hành vi, Phân hoạch các mô hình và Tìm hiểu vấn đề bản chất.',
      'Đóng gói cấu trúc dữ liệu, Kế thừa phân cấp lớp, Đa hình giao diện, Che giấu thông tin nội bộ và Giảm thiểu độ ghép nối mô-đun.',
      'Phân tích giá trị biên, Phân hoạch lớp tương đương, Đồ thị nhân quả, Bao phủ tất cả câu lệnh và Bao phủ các nhánh quyết định.',
      'Xác định phạm vi đề án, Phân rã cấu trúc công việc WBS, Ước lượng nguồn lực chi phí, Lập lịch trình và Quản lý cấu hình phiên bản.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Nguyên lý phân tích yêu cầu - SE3, trang 73-77):
5 nguyên lý vàng của Phân tích yêu cầu:
- Nguyên lý 1: Mô hình hóa miền thông tin (từ điển dữ liệu, ERD)
- Nguyên lý 2: Mô hình hóa chức năng (FDD, DFD)
- Nguyên lý 3: Mô hình hóa hành vi (biểu đồ trạng thái FSM)
- Nguyên lý 4: Phân hoạch các mô hình (làm mịn theo từng mức 1, 2, 3...)
- Nguyên lý 5: Tìm hiểu vấn đề bản chất (nhìn nhận làm gì, không bận tâm làm thế nào).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1310,
    questionText: 'Khi tiến hành kỹ thuật Phỏng vấn khách hàng để thu thập yêu cầu, bài giảng Chương 3 hướng dẫn cách thức thực hiện nào sau đây?',
    options: [
      'Chỉ đặt các câu hỏi đóng Có/Không theo phiếu cố định và cử một phân tích viên duy nhất làm việc độc lập.',
      'Kết hợp câu hỏi đóng – mở ngắn gọn đúng trọng tâm, đi nhóm tối thiểu hai người để phân công hỏi và ghi chép.',
      'Tránh chuẩn bị câu hỏi trước hoặc đọc tài liệu miền trước buổi gặp nhằm giữ góc nhìn hoàn toàn tự nhiên.',
      'Trình bày sâu các thuật ngữ thiết kế cơ sở dữ liệu để định hướng khách hàng mô tả yêu cầu theo cấu trúc bảng.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Phỏng vấn khách hàng - SE3, trang 62-64):
Hướng dẫn thực hành phỏng vấn trong bài giảng: chuẩn bị trước danh sách đối tượng và câu hỏi, tìm hiểu trước lĩnh vực của khách hàng, kết hợp câu hỏi đóng – mở ngắn gọn đúng trọng tâm, và tiến hành theo nhóm ít nhất 2 người (phân công hỏi và ghi chép).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1295,
    questionText: 'Kỹ thuật thu thập yêu cầu nào lấy ý kiến từ một nhóm chuyên gia làm việc độc lập và ẩn danh qua nhiều vòng nhằm loại bỏ áp lực đám đông và đạt sự đồng thuận?',
    options: [
      'Phỏng vấn trực tiếp (Interview).',
      'Quan sát hiện trường (Observation).',
      'Hội thảo JAD (Joint Application Design).',
      'Phương pháp chuyên gia Delphi.'
    ],
    correctAnswerIndex: 3,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 6-3-2026.docx):
Phương pháp Delphi thu thập ý kiến và ước lượng từ các chuyên gia một cách độc lập, ẩn danh qua nhiều vòng tổng hợp phản hồi cho tới khi hội tụ về sự đồng thuận khách quan.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1280,
    questionText: 'Tiêu chuẩn quốc tế hiện đại nào đã thay thế chuẩn IEEE 830-1993 để định hình quy trình và cấu trúc tài liệu đặc tả yêu cầu phần mềm (SRS)?',
    options: [
      'ISO/IEC/IEEE 29148.',
      'ISO 9001.',
      'IEEE 1016.',
      'ISO/IEC 27001.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 13-3-2026.docx):
- ISO/IEC/IEEE 29148 là chuẩn quốc tế về Kỹ nghệ yêu cầu thay thế IEEE 830.
- Phân biệt các phương án nhiễu: IEEE 1016 là chuẩn tài liệu Thiết kế phần mềm (SDD); ISO 9001 là hệ thống quản lý chất lượng chung; ISO/IEC 27001 là quản lý an toàn thông tin.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1265,
    questionText: 'Theo cấu trúc chuẩn SRS (IEEE 830 / IEEE 29148), mục "Yêu cầu giao diện bên ngoài" (External Interface Requirements) đặc tả bốn loại giao diện nào?',
    options: [
      'Giao diện người dùng, giao diện phần cứng, giao diện phần mềm và giao diện truyền thông.',
      'Giao diện màn hình chính, giao diện biểu mẫu nhập liệu, giao diện báo cáo và giao diện quản trị.',
      'Giao diện cơ sở dữ liệu nội bộ, giao diện lớp nghiệp vụ, giao diện điều khiển và giao diện lưu trữ.',
      'Giao diện dòng lệnh văn bản, giao diện đồ họa cửa sổ, giao diện cảm ứng và giao diện giọng nói.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 13-3-2026.docx & Slide SE3 trang 52):
Mục 3 External Interface Requirements trên slide 52 gồm đúng 4 tiểu mục:
- 3.1 User Interfaces (Giao diện người dùng)
- 3.2 Hardware Interfaces (Giao diện phần cứng)
- 3.3 Software Interfaces (Giao diện phần mềm)
- 3.4 Communications Interfaces (Giao diện truyền thông/mạng).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1250,
    questionText: 'Yêu cầu "Hệ thống bắt buộc phát triển trên nền tảng Node.js và sử dụng hệ quản trị cơ sở dữ liệu PostgreSQL" thuộc phân mục nào trong tài liệu SRS?',
    options: [
      'Yêu cầu chức năng xử lý dữ liệu nghiệp vụ (Functional Requirements).',
      'Yêu cầu phi chức năng về tính khả dụng (Usability Requirements).',
      'Ràng buộc thiết kế và cài đặt hệ thống (Design and Implementation Constraints).',
      'Giả định vận hành và sự phụ thuộc bên ngoài (Assumptions and Dependencies).'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 13-3-2026.docx & Slide SE3 trang 18-19, 52):
Việc ấn định bắt buộc ngôn ngữ lập trình, nền tảng công nghệ hoặc hệ quản trị CSDL giới hạn không gian lựa chọn của người thiết kế, thuộc mục Ràng buộc thiết kế và cài đặt (Design Constraints / Yêu cầu tiến trình - tổ chức).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1235,
    questionText: 'Chọn phát biểu mô tả ĐÚNG một yêu cầu phi chức năng trong các lựa chọn sau:',
    options: [
      'Hệ thống phải cho phép người sử dụng nhập thông tin chi tiết của khách hàng mới.',
      'Hệ thống phải đọc và nhập được danh sách sản phẩm từ tập tin bảng tính Excel.',
      'Hệ thống phải xuất báo cáo tổng hợp các chiến dịch quảng cáo theo từng khách hàng.',
      'Hệ thống phải đảm bảo dung lượng lưu trữ ban đầu 500MB và mở rộng thêm 100MB mỗi năm.'
    ],
    correctAnswerIndex: 3,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT & Slide SE3 trang 14, 20):
Ba phương án A, B, C đều mô tả các dịch vụ/chức năng xử lý thông tin nghiệp vụ (nhập liệu, đọc file Excel, xuất báo cáo -> Yêu cầu chức năng). Phương án D mô tả ràng buộc về không gian lưu trữ và khả năng mở rộng (Yêu cầu phi chức năng - nhánh Hiệu quả không gian).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1220,
    questionText: 'Trong sơ đồ Use Case của hệ thống quản lý thư viện, "Thủ thư" luôn bắt buộc phải thực hiện thành công "Đăng nhập" mỗi khi thực hiện "Mượn sách". Mối quan hệ giữa "Mượn sách" và "Đăng nhập" được biểu diễn bằng quan hệ nào?',
    options: [
      'Mối quan hệ Include (Bao gồm).',
      'Mối quan hệ Extend (Mở rộng).',
      'Mối quan hệ Association (Kết hợp).',
      'Mối quan hệ Generalization (Tổng quát hóa).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT):
- Quan hệ <<include>> dùng khi ca sử dụng cơ sở ("Mượn sách") LUÔN LUÔN gọi và bao gồm hành vi của ca sử dụng dùng chung ("Đăng nhập").
- Quan hệ <<extend>> chỉ dùng cho hành vi mở rộng TÙY CHỌN xảy ra khi thỏa điều kiện nhất định.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1210,
    imageUrl: '/images/use_case_campaign_diagram.svg',
    questionText: 'Quan sát lược đồ Use Case của Hệ thống Quản lý Chiến dịch trong hình đính kèm, phát biểu nào sau đây là SAI?',
    options: [
      '"Kiểm tra ngân quỹ chiến dịch" là use case mở rộng từ use case "In tóm tắt chiến dịch".',
      '"Tìm kiếm chiến dịch theo tháng" là use case mở rộng từ use case "Tìm kiếm chiến dịch".',
      '"Thống kê doanh thu chiến dịch theo quý" là use case cơ bản gắn trực tiếp với tác nhân.',
      '"Quản lý chiến dịch" là use case cơ bản của hệ thống.'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT - Lược đồ Use Case Quản lý Chiến dịch):
Trên lược đồ Use Case:
- Các Use Case cơ bản nối trực tiếp với Actor gồm: "Quản lý chiến dịch", "Tìm kiếm chiến dịch", "In tóm tắt chiến dịch" và "Thống kê doanh thu".
- "Thống kê doanh thu chiến dịch theo quý" nối bằng mũi tên <<extend>> vào "Thống kê doanh thu", tức là Use Case MỞ RỘNG chứ không phải Use Case cơ bản -> Phát biểu C là SAI.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1200,
    questionText: 'Trên nguyên tắc lý thuyết, tập hợp các yêu cầu chức năng trong tài liệu đặc tả cần thỏa mãn đồng thời hai tính chất cốt lõi nào?',
    options: [
      'Tính đầy đủ (mô tả hết dịch vụ người dùng cần) và Tính nhất quán (các yêu cầu không mâu thuẫn nhau).',
      'Tính cô đọng (tối giản số lượng trang tài liệu) và Tính đóng gói (che giấu cấu trúc dữ liệu nội bộ).',
      'Tính khả chuyển (độc lập hoàn toàn nền tảng máy đích) và Tính tái sử dụng (dùng chung cho nhiều dự án).',
      'Tính tuyến tính (xử lý tuần tự từng yêu cầu một) và Tính bất biến (không thay đổi sau khi phê duyệt).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Yêu cầu chức năng - SE3, trang 16 & 86):
Về nguyên tắc, đặc tả yêu cầu phải đạt:
1. Tính đầy đủ (Completeness): mọi chức năng và dịch vụ người dùng cần đều phải được mô tả.
2. Tính gắn bó / nhất quán (Consistency): các yêu cầu đặt ra không được mâu thuẫn, xung đột lẫn nhau.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1190,
    questionText: 'Khi thẩm định yêu cầu (Requirements Validation), các tính chất trọng tâm cần đặt câu hỏi kiểm tra trên toàn bộ tài liệu yêu cầu là gì?',
    options: [
      'Hợp lệ, Nhất quán, Đầy đủ, Thực tế và Có thể kiểm tra được.',
      'Đóng gói, Kế thừa, Đa hình, Trừu tượng hóa và Mô-đun hóa.',
      'Đúng đắn, Bền vững, Thân thiện, Hiệu quả và Dễ ghép nối.',
      'Tuần tự, Rẽ nhánh, Lặp hữu hạn, Đệ quy và Đồng bộ luồng.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Thẩm định yêu cầu - Kiểm tra các tính chất - SE3, trang 80 & 83):
Thẩm định yêu cầu kiểm tra 5 câu hỏi/tính chất cốt lõi: (1) Hợp lệ - Validity (có đúng chức năng khách hàng thật sự cần không?), (2) Chắc chắn / Nhất quán - Consistency (có mâu thuẫn nhau không?), (3) Đầy đủ - Completeness, (4) Thực tế - Realism (công nghệ & ngân sách hiện tại làm được không?), và (5) Kiểm tra được - Verifiability.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1180,
    questionText: 'Theo hướng dẫn viết yêu cầu bằng ngôn ngữ tự nhiên trong bài giảng Chương 3, quy ước dùng từ khóa nào được khuyến nghị để phân biệt mức độ bắt buộc của yêu cầu?',
    options: [
      'Dùng từ "phải" (shall) cho các yêu cầu bắt buộc và từ "nên" (should) cho các yêu cầu mong muốn.',
      'Dùng từ "nên" (should) cho các yêu cầu bắt buộc và từ "có thể" (may) cho các yêu cầu cốt lõi.',
      'Dùng các thuật ngữ cài đặt chuyên sâu của ngôn ngữ lập trình để tăng độ chính xác cho câu văn.',
      'Lược bỏ phần giải thích lý do nghiệp vụ đi kèm để giữ cho từng câu yêu cầu ngắn nhất có thể.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Hướng dẫn viết yêu cầu - SE3, trang 49):
5 quy tắc viết yêu cầu rõ ràng: dùng một định dạng tiêu chuẩn thống nhất; dùng ngôn ngữ nhất quán ("phải" cho yêu cầu bắt buộc, "nên" cho yêu cầu mong muốn); tô sáng phần chính; tránh dùng thuật ngữ máy tính khó hiểu; kèm lời giải thích lý do tại sao yêu cầu đó cần thiết.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1170,
    questionText: 'Trong giai đoạn Phân tích yêu cầu, thuật ngữ "Độ lớn" (Volume) thường được dùng để mô tả thông số nào của hệ thống?',
    options: [
      'Tổng số máy trạm khách kết nối đồng thời vào hệ thống mạng nội bộ của đơn vị sử dụng.',
      'Tổng dung lượng bộ nhớ đĩa cứng cần cấp phát cho tệp chương trình và các thư viện liên kết.',
      'Tần suất và số lượng giao dịch, dữ liệu nghiệp vụ hệ thống phải xử lý trong một chu kỳ thời gian.',
      'Tổng số điểm chức năng hoặc số dòng lệnh ước lượng để tính công sức lập trình toàn dự án.'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 6-3-2026.docx):
Trong phân tích yêu cầu hệ thống, Độ lớn (Volume) biểu thị quy mô và tần suất xử lý nghiệp vụ trong một chu kỳ xác định (ví dụ số đơn hàng/ngày, số giao dịch/giây), làm căn cứ định cỡ kiến trúc và hiệu năng.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1160,
    questionText: 'Ai là người chịu trách nhiệm chính trong việc thu thập, phân tích và biên soạn hoàn thiện Tài liệu đặc tả yêu cầu phần mềm (SRS)?',
    options: [
      'Người quản lý dự án phần mềm (Software Project Manager).',
      'Phân tích viên hệ thống / nghiệp vụ (System / Business Analyst).',
      'Kiến trúc sư quản trị cơ sở dữ liệu (Database Architect).',
      'Trưởng nhóm kiểm thử chất lượng độc lập (QA Test Lead).'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT - 6-3-2026.docx):
Phân tích viên (System Analyst / Business Analyst) đóng vai trò cầu nối giữa miền nghiệp vụ của khách hàng và đội kỹ thuật, chịu trách nhiệm chính biên soạn tài liệu SRS.`
  },

  // ==================== EASY ====================
  {
    difficulty: 'easy',
    difficultyRating: 1050,
    questionText: 'Trong ngành Công nghệ phần mềm, chữ viết tắt SRS là ký hiệu chuẩn của tài liệu nào?',
    options: [
      'Software Requirements Specification (Đặc tả yêu cầu phần mềm).',
      'System Resource Scheduling (Lập lịch tài nguyên hệ thống).',
      'Software Release Standard (Tiêu chuẩn phát hành phần mềm).',
      'Structured Routine Source (Mã nguồn thủ tục có cấu trúc).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT & Slide SE3):
SRS là viết tắt của Software Requirements Specification — Tài liệu đặc tả yêu cầu phần mềm, sản phẩm bàn giao quan trọng nhất của giai đoạn phân tích và đặc tả yêu cầu.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1030,
    questionText: 'Khả năng theo dõi xuyên suốt vòng đời của một yêu cầu từ nguồn gốc nhu cầu người dùng đến mô-đun thiết kế, mã nguồn và ca kiểm thử được gọi là gì?',
    options: [
      'Tính nhất quán (Consistency).',
      'Tính truy vết (Traceability).',
      'Tính khả chuyển (Portability).',
      'Tính đa hình (Polymorphism).'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 13-3-2026.docx):
Tính truy vết (Traceability) cho phép liên kết hai chiều giữa yêu cầu gốc với thiết kế, mã nguồn và kịch bản kiểm thử để kiểm soát tác động khi thay đổi và đảm bảo không bỏ sót yêu cầu.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1010,
    questionText: 'Hoạt động Thu thập yêu cầu (Requirements Elicitation) được hiểu cụ thể là quá trình nào sau đây?',
    options: [
      'Giao tiếp và làm việc với khách hàng, người dùng để khám phá và xác định yêu cầu của họ.',
      'Ánh xạ mô hình dữ liệu thực thể liên kết sang cấu trúc bảng vật lý của hệ quản trị CSDL.',
      'Thiết kế bộ dữ liệu kiểm thử hộp đen để đánh giá thời gian phản hồi thực tế của hệ thống.',
      'Thiết lập quy trình kiểm soát phiên bản cấu hình cho các xuất phẩm bàn giao cuối dự án.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT - 6-3-2026.docx):
Thu thập/khơi gợi yêu cầu (Requirements Elicitation) là quá trình giao tiếp, khảo sát khách hàng và các bên liên quan để tìm hiểu miền ứng dụng, dịch vụ cần cung cấp và các ràng buộc vận hành.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 990,
    questionText: 'Đâu là ví dụ chính xác nhất về một Yêu cầu chức năng (Functional Requirement)?',
    options: [
      'Hệ thống phải phản hồi mọi thao tác tra cứu trong vòng không quá 2 giây.',
      'Hệ thống cho phép người dùng thêm, xem, sửa, xóa thông tin danh mục học phần.',
      'Mật khẩu người dùng lưu trong cơ sở dữ liệu phải được băm bằng thuật toán Bcrypt.',
      'Hệ thống phải hoạt động ổn định trên cả hai trình duyệt Chrome và Safari.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT & Slide SE3 trang 13-15):
Thao tác thêm, xem, sửa, xóa dữ liệu nghiệp vụ mô tả trực tiếp dịch vụ/chức năng mà hệ thống cung cấp cho người dùng (Yêu cầu chức năng). Các phương án A (hiệu năng), C (bảo mật), D (tương thích/khả chuyển) đều là yêu cầu phi chức năng.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 970,
    questionText: 'Mục nào sau đây KHÔNG nằm trong nội dung của tài liệu Đặc tả yêu cầu phần mềm (SRS)?',
    options: [
      'Sổ tay hướng dẫn thao tác từng bước cho người dùng cuối.',
      'Mô tả tổng thể, ngữ cảnh và phạm vi của hệ thống phần mềm.',
      'Đặc tả chi tiết các yêu cầu chức năng dịch vụ của hệ thống.',
      'Các yêu cầu phi chức năng và ràng buộc giao diện bên ngoài.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT & Slide SE3 trang 51-52):
SRS mô tả phạm vi, mô tả tổng thể, giao diện ngoài, yêu cầu chức năng và phi chức năng. Tài liệu hướng dẫn thao tác chi tiết cho người dùng cuối được tách riêng thành Sổ tay người dùng (User Manual).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 950,
    questionText: 'Phát biểu nào sau đây là SAI khi nói về bản chất của quá trình thu thập yêu cầu phần mềm?',
    options: [
      'Yêu cầu của khách hàng ở giai đoạn đầu thường chưa rõ ràng và khó phát hiện đầy đủ ngay.',
      'Yêu cầu phần mềm dễ phát sinh thay đổi trong quá trình phát triển do nghiệp vụ biến động.',
      'Tập hợp các yêu cầu sau khi phân tích cần đảm bảo tính nhất quán, không mâu thuẫn nhau.',
      'Khách hàng luôn xác định và diễn đạt chính xác mọi yêu cầu ngay từ buổi làm việc đầu tiên.'
    ],
    correctAnswerIndex: 3,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT & Slide SE3 trang 7, 39, 70):
Khách hàng thường chỉ có ý tưởng mơ hồ, dùng thuật ngữ riêng của ngành mình và dễ nhầm lẫn giữa mong muốn với yêu cầu thực tế; do đó khẳng định "yêu cầu luôn được biết chính xác ngay từ đầu" là hoàn toàn SAI.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1155,
    questionText: 'Để tránh sử dụng các từ ngữ định tính mơ hồ như "phần lớn", "nhanh chóng" gây cản trở việc nghiệm thu kiểm thử, người viết SRS cần tuân thủ tiêu chuẩn chất lượng nào?',
    options: [
      'Tính nhất quán nội tại giữa các mô-đun (Consistent).',
      'Tính truy vết liên kết hai chiều (Bidirectional Traceability).',
      'Tính độc lập với kiến trúc cài đặt (Design Independence).',
      'Tính định lượng / kiểm chứng được (Quantifiable / Verifiable).'
    ],
    correctAnswerIndex: 3,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 13-3-2026.docx & Slide SE3 trang 24-26):
Tính định lượng / kiểm chứng được đòi hỏi các yêu cầu (đặc biệt là yêu cầu phi chức năng) phải biểu diễn bằng con số đo lường cụ thể (ví dụ phản hồi <= 2 giây, chịu tải 500 người dùng) thay vì các tính từ cảm tính mơ hồ.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1150,
    questionText: 'Kỹ thuật thu thập yêu cầu nào được tổ chức thành các buổi làm việc tập trung giữa khách hàng và đội phát triển dưới sự dẫn dắt của một người điều phối trung lập (facilitator)?',
    options: [
      'Làm bản mẫu giao diện cá nhân (Prototyping).',
      'Hội thảo có điều phối (Facilitated Workshops / JAD).',
      'Quan sát thụ động tại hiện trường (Observation).',
      'Phát phiếu khảo sát diện rộng (Questionnaires).'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 6-3-2026.docx):
Facilitated Workshops (như JAD - Joint Application Development) quy tụ các bên liên quan làm việc tập trung cùng người điều phối trung lập để thảo luận trực tiếp, giải quyết mâu thuẫn tại chỗ và thống nhất yêu cầu nhanh chóng.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1145,
    questionText: 'Khi xây dựng mô hình hệ thống trong giai đoạn phân tích và đặc tả, kỹ sư phần mềm cần xác định rõ những nhân tố hạn chế nào sau đây?',
    options: [
      'Tên biến cục bộ và kiểu trả về của từng hàm tiện ích.',
      'Những giả định (Assumptions) và những ràng buộc (Constraints).',
      'Màu sắc biểu trưng thương hiệu và khẩu hiệu quảng cáo.',
      'Lịch nghỉ phép cá nhân của từng thành viên kiểm thử.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT - Ảnh Đợt 1 & Slide SE3 trang 52):
Khi mô hình hóa hệ thống và viết phần Mô tả tổng thể của SRS, kỹ sư bắt buộc xác định rõ các Giả định (Assumptions) và các Ràng buộc hạn chế (Constraints về công nghệ, phần cứng, pháp lý, nghiệp vụ) đặt lên hệ thống.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1140,
    questionText: 'Cách thức thực tế và có hệ thống nhất thường dùng khi tiến hành Xem xét và Thẩm định tài liệu yêu cầu (Requirements Review / Validation) là gì?',
    options: [
      'Sử dụng danh sách các câu hỏi kiểm tra (Checklist) để rà soát có hệ thống từng yêu cầu.',
      'Chuyển thẳng tài liệu nháp sang nhóm lập trình mã hóa rồi chờ phát sinh lỗi mới sửa lại.',
      'Chỉ giao cho đại diện khách hàng tự đọc một mình mà không có sự tham gia của phân tích viên.',
      'Đợi đến khi bàn giao xong toàn bộ sản phẩm cuối dự án mới đối chiếu lại yêu cầu ban đầu.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT - Ảnh Đợt 1 & Slide SE3 trang 85):
Trong kỹ thuật Xem xét lại yêu cầu (Requirements reviews), việc lập và áp dụng Danh sách câu hỏi kiểm tra (Checklist) giúp hội đồng thẩm định rà soát khách quan, đầy đủ các tiêu chí (tính rõ ràng, nhất quán, khả thi, kiểm tra được) cho từng yêu cầu.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1085,
    questionText: 'Trong Kỹ thuật yêu cầu, "Yêu cầu miền ứng dụng" (Domain requirements) có đặc điểm nhận diện cơ bản là gì?',
    options: [
      'Quy định chi tiết bảng màu sắc, bố cục khung nhìn và phông chữ trên màn hình đăng nhập người dùng.',
      'Ấn định tốc độ xung nhịp tối thiểu của vi xử lý máy chủ và băng thông đường truyền mạng nội bộ.',
      'Bắt nguồn từ đặc thù chuyên môn của lĩnh vực mà phần mềm phục vụ (như y tế, ngân hàng, đào tạo).',
      'Liệt kê danh sách các ca kiểm thử đường dẫn cơ sở do lập trình viên thiết kế cho từng mô-đun.'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 6-3-2026.docx & Slide SE3 trang 27):
Yêu cầu miền (Domain requirements) xuất phát từ chính bản chất lĩnh vực chuyên ngành mà hệ thống hoạt động (quy tắc tính lãi ngân hàng, chuẩn hồ sơ y tế, quy chế tín chỉ đại học...), có thể là yêu cầu chức năng mới hoặc ràng buộc lên yêu cầu hiện có.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1075,
    questionText: 'Tại sao hoạt động "Khơi gợi / Thu thập yêu cầu" (Requirements Elicitation) từ phía khách hàng thường gặp nhiều khó khăn?',
    options: [
      'Vì khách hàng luôn viết sẵn đặc tả toán học quá chi tiết khiến kỹ sư không cần phân tích thêm.',
      'Vì sự khác biệt ngôn ngữ chuyên môn giữa hai bên và khách hàng thường khó diễn đạt hết nhu cầu thực tế.',
      'Vì giai đoạn thu thập yêu cầu chỉ diễn ra sau khi toàn bộ mã nguồn chương trình đã hoàn thành.',
      'Vì các công cụ soạn thảo văn bản hiện nay không cho phép lưu trữ tài liệu yêu cầu quá mười trang.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 6-3-2026.docx & Slide SE3 trang 55):
Rào cản lớn nhất khi thu thập yêu cầu là khoảng cách giao tiếp (khách hàng dùng thuật ngữ nghiệp vụ ngành, kỹ sư quen tư duy kỹ thuật), khách hàng chưa hình dung rõ phần mềm làm được gì và tồn tại góc nhìn khác nhau giữa nhiều bên liên quan.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1065,
    questionText: 'Quy trình thực hiện Phân tích yêu cầu phần mềm bao gồm 3 hoạt động cốt lõi diễn ra theo trình tự đúng nào sau đây?',
    options: [
      'Làm tài liệu yêu cầu → Thu thập, làm rõ yêu cầu → Xem xét yêu cầu.',
      'Thu thập, làm rõ yêu cầu → Xem xét yêu cầu → Làm tài liệu yêu cầu.',
      'Xem xét yêu cầu → Làm tài liệu yêu cầu → Thu thập, làm rõ yêu cầu.',
      'Thu thập, làm rõ yêu cầu → Làm tài liệu yêu cầu → Xem xét yêu cầu.'
    ],
    correctAnswerIndex: 3,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 6-3-2026.docx & Ảnh Đợt 1):
Trình tự 3 bước chuẩn của phân tích yêu cầu: (1) Thu thập / làm rõ yêu cầu từ các bên liên quan -> (2) Làm tài liệu yêu cầu (biên soạn SRS, mô hình) -> (3) Xem xét / thẩm định lại yêu cầu để đảm bảo đúng đắn, thống nhất.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1055,
    questionText: 'Sản phẩm bàn giao (deliverable) chính thức và quan trọng nhất kết thúc giai đoạn xác định, thu thập và phân tích yêu cầu là gì?',
    options: [
      'Bảng dự toán chi phí lương nhân sự của dự án.',
      'Tài liệu đặc tả yêu cầu phần mềm (SRS).',
      'Bộ mã nguồn cài đặt các lớp nghiệp vụ cốt lõi.',
      'Báo cáo tổng kết kiểm thử chấp nhận hệ thống.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 6-3-2026.docx & Ảnh Đợt 1):
Kết quả đầu ra tổng hợp và chính thức nhất của toàn bộ giai đoạn Kỹ nghệ yêu cầu là Tài liệu đặc tả yêu cầu phần mềm (SRS - Software Requirements Specification), dùng làm cơ sở pháp lý và kỹ thuật cho thiết kế, lập trình, kiểm thử.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1040,
    questionText: 'Khi thực hiện Phân tích yêu cầu, đặc tính nào sau đây KHÔNG phải là đặc tính kỹ thuật trực tiếp dùng để định nghĩa bản thân phần tử dữ liệu?',
    options: [
      'Cấu trúc dữ liệu.',
      'Tính đầy đủ của dữ liệu.',
      'Bảo mật hệ thống.',
      'Độ lớn / kích thước dữ liệu.'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 6-3-2026.docx):
Cấu trúc dữ liệu, tính đầy đủ và độ lớn (kích cỡ) là các thuộc tính định nghĩa nội tại của dữ liệu. Ngược lại, Bảo mật (Security) là yêu cầu phi chức năng cấp hệ thống kiểm soát quyền truy cập an toàn thông tin.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1020,
    questionText: 'Tài liệu đặc tả yêu cầu phần mềm (SRS) đóng vai trò là cầu nối giao tiếp chính thức giữa những nhóm đối tượng nào trong dự án?',
    options: [
      'Chỉ lưu hành nội bộ giữa các lập trình viên viết mã nguồn cùng nhóm.',
      'Chỉ dùng giữa bộ phận kế toán tài chính và nhà cung cấp thiết bị mạng.',
      'Giữa Khách hàng, Nhóm phát triển (thiết kế, lập trình) và Nhóm kiểm thử (Tester).',
      'Chỉ dùng giữa quản trị viên hệ điều hành và nhân viên bảo trì phần cứng.'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 13-3-2026.docx & Slide SE3 trang 39):
SRS là văn bản tham chiếu chung cho cả 3 phía: Khách hàng dùng để xác nhận đúng nhu cầu; Nhóm phát triển dùng để thiết kế và mã hóa; Nhóm kiểm thử (Tester) dùng làm chuẩn đối chiếu xây dựng kịch bản kiểm thử hệ thống.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1000,
    questionText: 'Trong cấu trúc chuẩn của tài liệu SRS (IEEE 830 / IEEE 29148), mục "Phạm vi" (Scope) ở Phần 1 Giới thiệu có mục đích chính là gì?',
    options: [
      'Liệt kê chi tiết toàn bộ câu lệnh truy vấn cơ sở dữ liệu của từng màn hình chức năng nghiệp vụ.',
      'Trình bày bảng chú giải định nghĩa mọi thuật ngữ kỹ thuật và chữ viết tắt sử dụng trong tài liệu.',
      'Định danh sản phẩm, giải thích tổng quát phần mềm làm gì, phạm vi ứng dụng và lợi ích mang lại.',
      'Mô tả sơ đồ phân bổ vật lý các máy chủ ứng dụng và thiết bị cân bằng tải trên hạ tầng triển khai.'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 13-3-2026.docx & Slide SE3 trang 51):
Mục Scope (Phạm vi sản phẩm) mở đầu SRS giúp định danh tên sản phẩm cần xây dựng, khoanh vùng ranh giới những gì phần mềm làm (và không làm), mục tiêu ứng dụng và lợi ích đem lại cho tổ chức.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 980,
    questionText: 'Yêu cầu "Hệ thống phải chịu tải tối thiểu 500 người dùng thực hiện giao dịch đồng thời với thời gian phản hồi dưới 2 giây" thuộc loại yêu cầu nào?',
    options: [
      'Yêu cầu chức năng nghiệp vụ cốt lõi.',
      'Yêu cầu phi chức năng về Hiệu năng (Performance).',
      'Yêu cầu miền văn hóa xã hội bên ngoài.',
      'Yêu cầu hướng dẫn thao tác người dùng cuối.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 13-3-2026.docx & Slide SE3 trang 20, 26):
Các chỉ số ràng buộc về tốc độ phản hồi, thông lượng giao dịch/giây và khả năng chịu tải đồng thời (Concurrent Users) đều thuộc nhóm Yêu cầu phi chức năng về Hiệu năng (Performance requirements).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 960,
    questionText: 'Yêu cầu "Toàn bộ kết nối web phải mã hóa qua HTTPS, mật khẩu băm bằng Bcrypt và dữ liệu của người dùng A không được lộ sang người dùng B" thuộc nhóm yêu cầu nào?',
    options: [
      'Yêu cầu phi chức năng về Bảo mật (Security).',
      'Yêu cầu phi chức năng về Tính khả chuyển (Portability).',
      'Yêu cầu chức năng xuất báo cáo thống kê định kỳ.',
      'Yêu cầu phân rã cấu trúc công việc quản lý dự án.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 13-3-2026.docx & Ảnh Đợt 1):
Mã hóa đường truyền (HTTPS), băm mật khẩu lưu trữ và phân quyền cách ly dữ liệu (Authorization) nhằm bảo vệ an toàn thông tin trước truy cập trái phép, thuộc nhóm Yêu cầu phi chức năng về Bảo mật (Security).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 940,
    questionText: 'Nếu giai đoạn "Phân tích yêu cầu" trong vòng đời phát triển phần mềm thất bại (hiểu sai hoặc bỏ sót nhu cầu), hệ quả tiêu cực trực tiếp và phổ biến nhất là gì?',
    options: [
      'Mã máy sau khi biên dịch chạy vượt quá tốc độ đồng hồ xung nhịp của phần cứng máy chủ triển khai.',
      'Sản phẩm hoàn thành không giải quyết đúng nhu cầu thực tế của người dùng và không được sử dụng.',
      'Nhóm phát triển không thể thiết lập được kho quản lý cấu hình phiên bản cho mã nguồn chương trình.',
      'Các công cụ kiểm thử đơn vị tự động từ chối thực thi trên các hàm tính toán nội bộ của hệ thống.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT - Ảnh Đợt 1 & Khảo sát GAO SE1):
Khi xác định sai bài toán cần giải quyết (WHAT) ngay ở khâu Phân tích yêu cầu, dù thiết kế và lập trình phía sau có đúng kỹ thuật đến đâu thì sản phẩm bàn giao vẫn lệch nhu cầu thực tế và bị người dùng bỏ xó.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 925,
    questionText: 'Xác định "Yêu cầu chức năng" (Functional Requirements) của hệ thống có nghĩa cụ thể là gì?',
    options: [
      'Mô tả các dịch vụ, chức năng xử lý và phản ứng hệ thống phải cung cấp ứng với các đầu vào.',
      'Xác định giới hạn ngân sách đầu tư trần và cột mốc nghiệm thu thanh lý của hợp đồng dự án.',
      'Quy định bắt buộc ngôn ngữ lập trình và quy ước đặt tên biến cục bộ cho đội ngũ phát triển.',
      'Đánh giá thời gian trung bình giữa hai lần hỏng hóc vật lý của hệ thống lưu trữ trung tâm.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT - Ảnh Đợt 1 & Slide SE3 trang 13):
Yêu cầu chức năng phát biểu rõ các dịch vụ hệ thống phải cung cấp, cách hệ thống phản ứng với những đầu vào cụ thể và cách hệ thống hành xử trong các tình huống nghiệp vụ xác định.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 910,
    questionText: 'Trong phân loại Yêu cầu phi chức năng, các yêu cầu ràng buộc trực tiếp lên hành vi phần mềm lúc chạy như tốc độ xử lý, dung lượng bộ nhớ, độ tin cậy và tính khả chuyển thuộc nhóm nào?',
    options: [
      'Các yêu cầu về sản phẩm (Product requirements).',
      'Các yêu cầu về quy trình tổ chức nội bộ (Organizational requirements).',
      'Các yêu cầu đạo đức và luật pháp bên ngoài (External requirements).',
      'Các yêu cầu thương thảo giá thầu dự án (Bidding requirements).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT - Ảnh Đợt 1 & Slide SE3 trang 19-20):
Trên cây phân loại NFR của Sommerville (trang 20), các thuộc tính chất lượng nội tại của phần mềm đang phát triển gồm Tính khả dụng, Tính hiệu quả (hiệu năng tốc độ + không gian bộ nhớ), Tính tin cậy và Tính khả chuyển thuộc nhánh **Yêu cầu sản phẩm (Product requirements)**.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 895,
    questionText: 'Hoạt động Xác nhận / Thẩm định yêu cầu (Requirements Validation) cần được thực hiện với sự tham gia của những đối tượng nào để đảm bảo toàn diện?',
    options: [
      'Chỉ riêng một mình người lập trình cơ sở dữ liệu tự đọc và tự ký duyệt.',
      'Phân tích viên cùng đầy đủ các bên liên quan (khách hàng, người sử dụng và đại diện nhóm phát triển).',
      'Chỉ riêng bộ phận hành chính nhân sự không tham gia trực tiếp vào nghiệp vụ phần mềm.',
      'Chỉ thực hiện tự động bởi trình biên dịch ngôn ngữ lập trình mà không cần con người xem xét.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT - Ảnh Đợt 2 & Slide SE3 trang 84):
Thẩm định yêu cầu nhằm xác nhận tài liệu SRS phản ánh đúng hệ thống mà khách hàng thực sự cần và khả thi để xây dựng, do đó phải có sự phối hợp giữa Phân tích viên với các bên liên quan (Stakeholders: khách hàng, người dùng cuối, đội thiết kế/kiểm thử).`
  }
];
