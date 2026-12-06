// Chuyên đề SE1: Tổng quan về Công nghệ phần mềm (Bám sát 100% Slide SE1-Tong_quan.pdf - TS. Lê Thị Mỹ Hạnh & Đề thi chuẩn DUT)
module.exports = [
  // ==================== HARD ====================
  {
    difficulty: 'hard',
    difficultyRating: 1650,
    questionText: 'Theo số liệu điều tra của General Accounting Office (GAO, 1982) trên các dự án phần mềm được trích dẫn trong bài giảng Tổng quan CNPM, nhóm dự án "không được sử dụng" và "không giao được sản phẩm" chiếm tỷ lệ lần lượt là bao nhiêu?',
    options: [
      'Không được sử dụng chiếm 29%, không giao sản phẩm chiếm 47%.',
      'Không được sử dụng chiếm 47%, không giao sản phẩm chiếm 29%.',
      'Không được sử dụng chiếm 19%, không giao sản phẩm chiếm 47%.',
      'Không được sử dụng chiếm 47%, không giao sản phẩm chiếm 3%.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Khủng hoảng phần mềm - SE1, trang 7):
Khảo sát kinh điển của General Accounting Office (1982) trên tổng vốn đầu tư 68 triệu USD cho thấy mức độ nghiêm trọng của khủng hoảng phần mềm:
- Không được sử dụng: 47% (chiếm tỷ lệ lớn nhất — làm xong nhưng sai yêu cầu thực tế!)
- Không giao sản phẩm: 29%
- Bỏ cuộc: 19%
- Được sử dụng sau khi chỉnh sửa: 3%
- Tốt (dùng được ngay): chỉ vỏn vẹn 2%!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1630,
    questionText: 'Trong hai sự cố phần mềm lịch sử được nêu ở bài giảng Chương 1, nguyên nhân kỹ thuật trực tiếp gây hỏng vệ tinh thăm dò sao Kim (1978) và tên lửa Ariane 5 (1996) lần lượt là gì?',
    options: [
      'Lỗi tràn bộ nhớ trong C và lỗi chia cho 0 trong Pascal.',
      'Lỗi câu lệnh FOR trong ngôn ngữ Fortran và lỗi phép toán số thực trong ngôn ngữ Ada.',
      'Lỗi phép toán số thực trong ngôn ngữ Ada và lỗi con trỏ trong ngôn ngữ C++.',
      'Lỗi đồng bộ luồng trong Java và lỗi câu lệnh điều kiện trong hợp ngữ Assembly.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Ví dụ: tổn thất do lỗi phần mềm - SE1, trang 11):
Hai thảm họa phần mềm kinh điển được nêu trực tiếp trên slide:
1. Vệ tinh phóng lên sao Kim bị hỏng do lỗi của câu lệnh FOR viết bằng ngôn ngữ Fortran.
2. Vệ tinh/tên lửa Ariane 5 (1996) bị nổ do lỗi phép toán chuyển đổi số thực trong ngôn ngữ Ada, gây thiệt hại 500 triệu USD.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1610,
    questionText: 'Theo bài giảng Chương 1 về chất lượng phần mềm, hai cặp tiêu chí chất lượng nào thường xảy ra sự xung đột và đòi hỏi kỹ sư phải thỏa hiệp (đánh đổi) khi thiết kế?',
    options: [
      'Tính đúng đắn với tính tin cậy; tính dễ hiểu với tính dễ bảo trì.',
      'Tính thân thiện với tính bền vững; tính khả chuyển với tính hiệu quả.',
      'Tính tái sử dụng với tính dễ hiểu; tính hợp tác với khả năng giao đúng hạn.',
      'Tính dễ kiểm tra với tính đúng đắn; năng suất sản xuất với tính thân thiện.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Sự thỏa hiệp giữa các tiêu chí chất lượng - SE1, trang 25):
Không phải mọi tiêu chí chất lượng đều đồng thuận với nhau. Slide 25 chỉ rõ 2 cặp tiêu chí thường phải thỏa hiệp (trade-off):
1. Tính thân thiện (user friendliness) / Tính bền vững (robustness).
2. Tính khả chuyển (portability) / Tính hiệu quả (efficiency) — ví dụ dùng lớp trung gian đa nền tảng tăng tính khả chuyển nhưng tốn thêm tài nguyên CPU/RAM hơn mã tối ưu sát phần cứng.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1590,
    questionText: 'Tại sao bài giảng Chương 1 khẳng định "bảo trì phần mềm phức tạp hơn hẳn so với bảo trì phần cứng"?',
    options: [
      'Vì phần mềm chịu sự hao mòn vật lý theo thời gian nhanh hơn các linh kiện bán dẫn phần cứng.',
      'Vì phần mềm thoái hóa khi nâng cấp theo môi trường mới và không lắp ráp từ linh kiện chuẩn sẵn có.',
      'Vì phần mềm bàn giao chỉ gồm mã nhị phân thực thi mà không lưu giữ cấu trúc dữ liệu hay đặc tả.',
      'Vì mọi lỗi phần mềm đều phát sinh ngẫu nhiên từ phần cứng nên không thể khoanh vùng theo mô-đun.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Đặc trưng của phần mềm - SE1, trang 26-27):
Phần mềm khác biệt căn bản với phần cứng ở chỗ:
1. Phần mềm không bị mòn vật lý nhưng "thoái hóa theo thời gian" do môi trường sử dụng, nhu cầu thay đổi và lỗi mới sinh ra tăng lên sau mỗi lần nâng cấp sửa đổi.
2. Phần mềm không được lắp ráp theo mẫu hay danh mục chi tiết tiêu chuẩn cho trước như linh kiện phần cứng, mà được đặt hàng sáng tạo riêng lẻ.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1570,
    questionText: 'Khi áp dụng nguyên tắc "Tổng quát hóa" (Generality) trong 7 nguyên tắc cơ bản của Công nghệ phần mềm, hệ quả đánh đổi nào cần được lưu ý?',
    options: [
      'Giúp tái sử dụng dễ dàng và tận dụng công cụ sẵn có, nhưng chi phí ban đầu có thể tăng cao.',
      'Giúp cắt giảm ngay chi phí phát triển ban đầu, nhưng làm giảm khả năng mở rộng về sau.',
      'Giúp cố định hoàn toàn yêu cầu người dùng ban đầu, nhưng làm tăng độ ghép nối giữa các lớp.',
      'Giúp bỏ qua bước thiết kế kiến trúc tổng thể, nhưng đòi hỏi kiểm thử hộp trắng phức tạp hơn.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Nguyên tắc Tổng quát hóa - SE1, trang 38):
Nguyên tắc Tổng quát hóa (generality) xem xét bài toán trong ngữ cảnh tổng quát để giải quyết vấn đề lớn hơn.
- Mục đích / Ưu điểm: tái sử dụng dễ dàng, có thể sử dụng các công cụ có sẵn (như design patterns).
- Lưu ý hạn chế nêu rõ trên slide: "Chi phí có thể tăng cao" (trong ngắn hạn ban đầu).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1555,
    questionText: 'Trong ba đặc trưng cơ bản của Công nghệ phần mềm (Thủ tục, Phương pháp, Công cụ), một "Phương pháp hướng cấu trúc" (structured method) thường bao gồm 5 yếu tố cấu thành nào?',
    options: [
      'Mã nguồn chương trình, mã máy thực thi, trình biên dịch, trình gỡ rối và môi trường vận hành.',
      'Mô hình hệ thống, các ký pháp, các quy tắc, các đề xuất thiết kế và hướng dẫn về tiến trình.',
      'Kế hoạch ngân sách, cấu trúc phân rã công việc, mốc thời gian, hồ sơ rủi ro và biên bản nghiệm thu.',
      'Yêu cầu người dùng, yêu cầu hệ thống, yêu cầu miền ứng dụng, kịch bản kiểm thử và sổ tay bảo trì.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Các phương pháp - SE1, trang 43):
Slide 43 chỉ rõ một phương pháp hướng cấu trúc bao gồm đúng 5 thành phần:
1. Mô hình về hệ thống (thường mô tả bằng đồ thị),
2. Các ký pháp (giúp mô tả các mô hình),
3. Các quy tắc (các ràng buộc đặt lên mô hình),
4. Các đề xuất (các lời khuyên cho thiết kế tốt),
5. Hướng dẫn về tiến trình (các hoạt động cần thực hiện).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1540,
    questionText: 'Trong giai đoạn Nghiên cứu khả thi (Feasibility Study), khía cạnh nào sau đây KHÔNG được tách riêng thành một loại hình phân tích độc lập?',
    options: [
      'Khả thi về kinh tế.',
      'Khả thi về thực hiện / vận hành.',
      'Khả thi về kỹ thuật.',
      'Khả thi về chất lượng.'
    ],
    correctAnswerIndex: 3,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT & Slide SE3 trang 58):
Nghiên cứu khả thi trả lời câu hỏi "Có nên phát triển hệ thống hay không?" dựa trên 3 trụ cột độc lập: Khả thi về kinh tế (kinh phí/lợi ích), Khả thi về kỹ thuật (công nghệ), và Khả thi về vận hành/thực hiện (tổ chức, quy trình, thời gian). Chất lượng là mục tiêu xuyên suốt quy trình chứ không phải một nhánh nghiên cứu khả thi riêng.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1525,
    questionText: 'Hãy ghép nối ĐÚNG định nghĩa lịch sử về Công nghệ phần mềm với tác giả tương ứng trong bài giảng Chương 1:',
    options: [
      'Parnas [1987]: xây dựng phần mềm nhiều phiên bản bởi nhiều người; Bauer [1969]: áp dụng nguyên lý công nghệ để tạo phần mềm kinh tế, tin cậy trên máy thực.',
      'Bauer [1969]: xây dựng phần mềm nhiều phiên bản bởi nhiều người; Sommerville [1995]: thiết lập nguyên lý công nghệ để phần mềm chạy hiệu quả trên máy thực.',
      'Sommerville [1995]: xây dựng phần mềm nhiều phiên bản bởi nhiều người; Parnas [1987]: nghiên cứu tất cả các mặt lý thuyết, phương pháp và công cụ sản xuất.',
      'Bauer [1969]: nghiên cứu các mặt lý thuyết, phương pháp và công cụ sản xuất; Parnas [1987]: tối ưu thuật toán và cấu trúc dữ liệu cho máy tính cá nhân.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Công nghệ phần mềm - Các khái niệm - SE1, trang 30):
Ba định nghĩa kinh điển cần phân biệt rõ từ khóa:
- Bauer [1969]: thiết lập và sử dụng các nguyên lý công nghệ đúng đắn để thu được phần mềm kinh tế, tin cậy, làm việc hiệu quả trên các máy thực.
- Parnas [1987]: xây dựng phần mềm nhiều phiên bản bởi nhiều người.
- Sommerville [1995]: nguyên lý kỹ nghệ liên quan đến tất cả các mặt (lý thuyết, phương pháp và công cụ) của sản xuất phần mềm.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1510,
    questionText: 'Theo phân loại phần mềm dựa trên mục đích sử dụng trong Chương 1, loại phần mềm nào được định nghĩa là "sự kết hợp giữa phần mềm hệ thống và phần mềm thời gian thực, chỉ đọc ra khi thiết bị khởi động để thực hiện chức năng điều khiển hạn chế"?',
    options: [
      'Phần mềm khoa học kỹ thuật.',
      'Phần mềm nhúng (Embedded software).',
      'Phần mềm nghiệp vụ (Business software).',
      'Phần mềm trí tuệ nhân tạo.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Phân loại phần mềm - SE1, trang 18):
Phần mềm nhúng (embedded software) có 3 đặc điểm nhận diện nguyên văn trong slide:
- Chỉ đọc ra khi thiết bị khởi động (lưu trong ROM/Flash),
- Thực hiện chức năng hạn chế (điều khiển sản phẩm như máy giặt, lò vi sóng, ABS ô tô),
- Là sự kết hợp giữa phần mềm hệ thống và phần mềm thời gian thực.`
  },

  // ==================== MEDIUM ====================
  {
    difficulty: 'medium',
    difficultyRating: 1380,
    questionText: 'Khi tiến hành Nghiên cứu khả thi (Feasibility Study) cho một dự án phần mềm, những nhóm yếu tố cốt lõi nào cần được xem xét để quyết định dự án có thể thực hiện được hay không?',
    options: [
      'Nghiệp vụ và tiếp thị thương mại.',
      'Phạm vi, ràng buộc và thị hiếu thị trường.',
      'Công nghệ, kinh phí và vận hành.',
      'Kỹ năng lập trình cá nhân của từng thành viên.'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT & Slide SE3 trang 58, 67):
Nghiên cứu khả thi tập trung vào 3 trụ cột cốt lõi: Khả thi về kỹ thuật (Công nghệ), Khả thi về kinh tế (Kinh phí) và Khả thi về vận hành (tổ chức sử dụng thực tế).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1365,
    questionText: 'Theo định nghĩa đầy đủ trong bài giảng Chương 1, "Phần mềm" (Software) bao gồm ba thành phần cấu thành nào?',
    options: [
      'Phần cứng máy tính, hệ điều hành mạng cơ sở và giao diện đồ họa tương tác người dùng.',
      'Chương trình máy tính, các cấu trúc dữ liệu và hệ thống tài liệu kỹ thuật, hướng dẫn sử dụng.',
      'Mã nguồn chương trình, trình biên dịch ngôn ngữ bậc cao và bộ kịch bản kiểm thử tự động.',
      'Hệ quản trị cơ sở dữ liệu, hạ tầng máy chủ triển khai và quy trình vận hành bảo trì hệ thống.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Định nghĩa về phần mềm - SE1, trang 16):
Một sản phẩm phần mềm hoàn chỉnh KHÔNG chỉ là code, mà bắt buộc gồm 3 phần:
1. Chương trình máy tính (phần vận hành được là mã máy + không vận hành là mã nguồn),
2. Các cấu trúc dữ liệu (cấu trúc làm việc ở bộ nhớ trong + cấu trúc lưu trữ),
3. Tài liệu (hướng dẫn sử dụng, tham khảo kỹ thuật, tài liệu đặc tả, phân tích, thiết kế, kiểm thử).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1350,
    questionText: 'Sự khác biệt giữa tiêu chí "Tính đúng đắn" (Correctness) và "Tính bền vững" (Robustness) trong các tiêu chí chất lượng phần mềm là gì?',
    options: [
      'Tính đúng đắn là thỏa mãn đúng đặc tả chức năng; tính bền vững là hoạt động ổn định cả trong điều kiện bất thường.',
      'Tính đúng đắn đo mức tiêu thụ tài nguyên phần cứng; tính bền vững đo khả năng chuyển đổi sang nền tảng hệ điều hành mới.',
      'Tính đúng đắn đánh giá mức độ dễ đọc của mã nguồn; tính bền vững đánh giá khả năng kết nối với các hệ thống bên ngoài.',
      'Tính đúng đắn kiểm tra tiến độ bàn giao đúng hạn; tính bền vững kiểm tra khả năng tái sử dụng thành phần ở dự án khác.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Chất lượng phần mềm - SE1, trang 21):
- Tính đúng đắn (correctness): thực hiện đúng các đặc tả về chức năng (functional specification), thuật toán đúng (với đầu vào hợp lệ).
- Tính bền vững (robustness): hoạt động tốt trong những điều kiện sử dụng khác nhau (kể cả khi gặp dữ liệu ngoại lệ, tải cao hoặc thao tác bất thường ngoài đặc tả chuẩn).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1335,
    questionText: 'Trong các tiêu chí chất lượng phần mềm, sự khác nhau giữa "Tính khả chuyển" (Portability) và "Tính hợp tác" (Interoperability) là gì?',
    options: [
      'Tính khả chuyển là dễ vận hành trong môi trường mới; tính hợp tác là dễ phối hợp với phần mềm khác.',
      'Tính khả chuyển là dễ sửa đổi cấu trúc mã nguồn; tính hợp tác là dễ mở rộng thêm chức năng nghiệp vụ.',
      'Tính khả chuyển là tiết kiệm tài nguyên xử lý; tính hợp tác là dễ hiểu đối với đội ngũ kỹ sư bảo trì.',
      'Tính khả chuyển là dễ tái sử dụng mô-đun thư viện; tính hợp tác là đảm bảo bàn giao đúng mốc lịch trình.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Chất lượng phần mềm - SE1, trang 23-24):
- Tính khả chuyển (portability): dễ đưa bản thân phần mềm đó sang sử dụng trong môi trường/nền tảng mới.
- Tính hợp tác (interoperability): dễ hợp tác, kết nối và trao đổi thông tin với các hệ thống phần mềm khác.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1320,
    questionText: 'Mục đích của Công nghệ phần mềm nhằm sản xuất và bảo trì các phần mềm bảo đảm 4 yêu cầu viết tắt là FQCD. Bốn chữ cái này đại diện cho những yếu tố nào?',
    options: [
      'Đáp ứng chức năng (Functionality), đạt chất lượng (Quality), trong giới hạn chi phí (Cost) và đúng tiến độ (Delivery).',
      'Tốc độ thực thi nhanh (Fast), đạt chất lượng (Quality), mã nguồn sạch (Clean) và kiến trúc chuẩn (Design).',
      'Thích nghi linh hoạt (Flexible), đo lường định lượng (Quantifiable), đặc tả đầy đủ (Complete) và phân tán (Distributed).',
      'Đặc tả hình thức (Formal), kiểm chứng sớm (Quick), hướng thành phần (Component) và hướng dữ liệu (Data).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Công nghệ phần mềm - Mục đích - SE1, trang 31):
4 yêu cầu mục tiêu (FQCD) của CNPM gồm:
- F (Functionality): phần mềm tạo ra đáp ứng được yêu cầu người sử dụng,
- Q (Quality): đạt được các tiêu chuẩn về chất lượng,
- C (Cost): giá thành nằm trong giới hạn đặt ra,
- D (Delivery / Timeliness): tiến độ xây dựng và bàn giao phần mềm được đảm bảo.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1305,
    questionText: 'Bảy nguyên tắc cơ bản của Công nghệ phần mềm được trình bày trong bài giảng Chương 1 bao gồm những nguyên tắc nào?',
    options: [
      'Chặt chẽ, Chia nhỏ, Mô-đun hóa, Trừu tượng, Phòng ngừa sự thay đổi, Tổng quát hóa, Giải quyết từng bước.',
      'Đóng gói, Kế thừa, Đa hình, Trừu tượng, Tuyến tính, Thử nghiệm nhanh, Kiểm thử vét cạn.',
      'Phân tích, Thiết kế, Mã hóa, Kiểm thử, Triển khai, Bảo trì, Quản lý cấu hình.',
      'Đúng đắn, Tin cậy, Bền vững, Hiệu quả, Thân thiện, Khả chuyển, Tái sử dụng.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Các nguyên tắc cơ bản - SE1, trang 32):
7 nguyên tắc nền tảng của CNPM gồm: (1) Chặt chẽ (rigor and formality), (2) Chia nhỏ (separation of concerns), (3) Mô-đun hóa (modularity), (4) Trừu tượng (abstraction), (5) Phòng ngừa sự thay đổi (anticipation of change), (6) Tổng quát hóa (generality), và (7) Giải quyết từng bước (incrementality).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1290,
    questionText: 'Việc thay thế cách diễn đạt bằng lời "chọn z là giá trị lớn nhất của x và y" bằng biểu thức toán học "z = max(x, y)" minh họa trực tiếp cho nguyên tắc nào của Công nghệ phần mềm?',
    options: [
      'Nguyên tắc Giải quyết từng bước (Incrementality).',
      'Nguyên tắc Chặt chẽ và hình thức (Rigor and formality).',
      'Nguyên tắc Phòng ngừa sự thay đổi (Anticipation of change).',
      'Nguyên tắc Chia nhỏ mối quan tâm (Separation of concerns).'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Nguyên tắc Chặt chẽ - SE1, trang 33):
Đây chính là ví dụ nguyên văn trên slide 33 cho nguyên tắc Chặt chẽ (rigor and formality): sử dụng mô hình lý thuyết và ký pháp toán học để loại bỏ sự mơ hồ ở các bước và sản phẩm phần mềm.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1275,
    questionText: 'Trong ba đặc trưng cơ bản của Công nghệ phần mềm (Thủ tục, Phương pháp, Công cụ), yếu tố "Các thủ tục" (Procedures) đóng vai trò gì?',
    options: [
      'Cung cấp công cụ tự động hoặc bán tự động hỗ trợ biên dịch, gỡ rối và sinh mã chương trình.',
      'Xác định trình tự thực hiện công việc, các tài liệu sản phẩm bàn giao và các mốc kiểm soát thời gian.',
      'Cung cấp hệ thống ký pháp đồ họa và quy tắc xây dựng mô hình phân tích, thiết kế kỹ thuật.',
      'Quy định cấu trúc lưu trữ dữ liệu trong bộ nhớ và giao thức truyền thông giữa các phân hệ.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Các đặc trưng cơ bản - SE1, trang 40-44):
CNPM là quá trình kỹ nghệ gồm 3 mặt:
- Thủ tục (procedures): quy trình quản lý xác định trình tự thực hiện công việc, tài liệu/sản phẩm bàn giao và các mốc thời gian (milestones).
- Phương pháp (methods): cách làm kỹ thuật cụ thể ở từng công đoạn (phân tích, thiết kế, lập trình, kiểm thử).
- Công cụ (tools): trợ giúp tự động/bán tự động cho từng phương pháp (CASE, compiler, debugger...).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1260,
    questionText: 'Phần mềm quản lý đào tạo sinh viên (http://sv.dut.udn.vn/) của Trường Đại học Bách khoa thuộc loại phần mềm nào theo mục đích sử dụng?',
    options: [
      'Phần mềm hệ thống (System software).',
      'Phần mềm nghiệp vụ (Business software).',
      'Phần mềm thời gian thực (Real-time software).',
      'Phần mềm trí tuệ nhân tạo (Artificial Intelligence software).'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT & Slide SE1 trang 18):
Phần mềm nghiệp vụ (Business software) xử lý các thông tin nghiệp vụ quản lý, thường gắn chặt với cơ sở dữ liệu (CSDL) và giao tác (như quản lý sinh viên, đăng ký tín chỉ, điểm số, bán hàng).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1245,
    questionText: 'Phần mềm thu thập số liệu cảm biến nhiệt độ, độ ẩm từ thế giới thực và xử lý điều khiển với ràng buộc chặt chẽ về thời gian đáp ứng thuộc loại phần mềm nào?',
    options: [
      'Phần mềm thời gian thực (Real-time software).',
      'Phần mềm máy tính cá nhân (PC software).',
      'Phần mềm công cụ CASE.',
      'Phần mềm văn phòng.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT & Slide SE1 trang 17):
Phần mềm thời gian thực (Real-time software) thu thập, phân tích và xử lý các dữ kiện thế giới thực đồng thời phải đáp ứng yêu cầu chặt chẽ về thời gian (deadline).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1230,
    questionText: 'Đặc trưng riêng biệt của "Phần mềm trí tuệ nhân tạo" so với "Phần mềm khoa học kỹ thuật" theo bài giảng Chương 1 là gì?',
    options: [
      'Sử dụng thuật toán phi số (logic, suy luận, tìm kiếm) cho hệ chuyên gia, nhận dạng và trò chơi.',
      'Sử dụng thuật toán giải tích số học độ chính xác cao để mô phỏng các quá trình vật lý phức tạp.',
      'Tương tác trực tiếp ở mức thanh ghi phần cứng nhằm quản lý tiến trình và cấp phát tài nguyên máy.',
      'Tập trung xử lý giao tác cơ sở dữ liệu quan hệ quy mô lớn cho hoạt động kế toán doanh nghiệp.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Phân loại phần mềm - SE1, trang 18-19):
- Phần mềm khoa học kỹ thuật: đặc trưng bởi thuật toán tính toán số học/vật lý, mô phỏng đòi hỏi năng lực tính toán cao.
- Phần mềm trí tuệ nhân tạo: dùng các thuật toán phi số (non-numerical / logic) để suy luận, tìm kiếm (hệ chuyên gia, nhận dạng, trò chơi...).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1215,
    questionText: 'Trên quan điểm của người phát triển, phần mềm được phân thành hai loại nào và sự khác biệt chính giữa chúng là gì?',
    options: [
      'Phần mềm mã nguồn mở miễn phí cộng đồng và phần mềm thương mại đóng gói bản quyền.',
      'Sản phẩm đặt hàng theo yêu cầu riêng của một khách hàng và sản phẩm chung cho thị trường rộng rãi.',
      'Phần mềm hệ thống chạy nền trên máy chủ và phần mềm ứng dụng tương tác trực tiếp người dùng.',
      'Phần mềm phát triển mới hoàn toàn từ đầu và phần mềm lắp ghép từ các thành phần thương mại sẵn có.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Phân loại phần mềm trên quan điểm người phát triển - SE1, trang 20):
Trên góc nhìn nhà phát triển (và ai nắm quyền kiểm soát đặc tả yêu cầu):
1. Sản phẩm đặt hàng (Customized/Bespoke): sản xuất theo đơn đặt hàng riêng (như HTTT quản lý), yêu cầu đặc thù do khách hàng đặt ra.
2. Sản phẩm chung (Generic): bán rộng rãi trên thị trường, nhà phát triển định hình tính năng thỏa mãn nhu cầu chung của số đông người dùng.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1200,
    questionText: 'Khái niệm "Nợ kỹ thuật" (Technical Debt) trong phát triển phần mềm phản ánh điều gì?',
    options: [
      'Khoản chi phí mua bản quyền công cụ CASE và hạ tầng máy chủ vượt quá dự toán ban đầu của dự án.',
      'Công sức sửa đổi tăng thêm trong tương lai do chọn giải pháp thiết kế, lập trình làm nhanh tạm thời.',
      'Khoản phạt hợp đồng phát sinh khi bàn giao sản phẩm trễ hơn cột mốc nghiệm thu đã cam kết.',
      'Chi phí đào tạo người dùng cuối khi chuyển đổi từ hệ thống thủ công sang hệ thống phần mềm mới.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT):
Technical Debt (Nợ kỹ thuật) là cái giá phải trả về công sức sửa đổi, bảo trì cao hơn trong tương lai do trước đó đội phát triển chọn giải pháp làm nhanh, tạm bợ (thiếu cấu trúc tốt) để kịp tiến độ ngắn hạn.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1185,
    questionText: 'Trong quy trình phân tích hướng đối tượng (OOA), sơ đồ nào mô tả các chức năng của hệ thống dưới góc nhìn tương tác từ bên ngoài của người dùng?',
    options: [
      'Sơ đồ lớp (Class Diagram).',
      'Sơ đồ trình tự (Sequence Diagram).',
      'Sơ đồ trường hợp sử dụng (Use Case Diagram).',
      'Sơ đồ thành phần (Component Diagram).'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT):
Use Case Diagram mô tả ranh giới hệ thống và sự tương tác giữa các tác nhân bên ngoài (Actors/người dùng) với các chức năng/dịch vụ (Use Cases) mà hệ thống cung cấp.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1170,
    questionText: 'Câu hỏi nào dưới đây phản ánh đúng trọng tâm công việc của giai đoạn Phân tích hệ thống?',
    options: [
      'Thời gian hoàn thành dự án có đủ theo ngân sách không?',
      'Làm thế nào chuyển thiết kế dữ liệu logic sang thiết kế dữ liệu vật lý?',
      'Các xử lý nào được tiến hành và các thông tin chi tiết liên quan là gì?',
      'Nên lựa chọn cấu trúc chỉ mục cây nhị phân hay bảng băm cho bộ nhớ đệm?'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT):
Phân tích hệ thống tập trung trả lời câu hỏi hệ thống "làm cái gì" (WHAT): xác định các quy trình xử lý nghiệp vụ và các dòng thông tin liên quan. Phương án A thuộc quản lý dự án; phương án B và D thuộc giai đoạn thiết kế (HOW).`
  },

  // ==================== EASY ====================
  {
    difficulty: 'easy',
    difficultyRating: 1050,
    questionText: 'Trong quá trình phát triển phần mềm, yếu tố nào được coi là quan trọng nhất và có tính quyết định thành công cao nhất?',
    options: [
      'Con người.',
      'Quy trình.',
      'Sản phẩm.',
      'Thời gian.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT & Slide SE1/SE7):
Phần mềm là sản phẩm sáng tạo trí tuệ mang tính thủ công cao, nên Con người luôn là yếu tố quyết định hàng đầu (con người xây dựng quy trình và sử dụng công cụ để làm ra sản phẩm).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1030,
    questionText: 'Hội thảo khoa học đầu tiên chính thức đưa ra thuật ngữ "Công nghệ phần mềm" (Software Engineering) nhằm giải quyết cuộc khủng hoảng phần mềm diễn ra vào năm nào?',
    options: [
      'Năm 1946.',
      'Năm 1950.',
      'Năm 1968.',
      'Năm 1982.'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức giáo trình (Slide Lịch sử phát triển phần mềm - SE1, trang 3-4):
- 1946: Máy tính điện tử ra đời.
- 1950: Máy tính được thương mại hóa, phần mềm bắt đầu phát triển.
- Những năm 1960: Khủng hoảng phần mềm nổ ra.
- Năm 1968: Hội thảo NATO đầu tiên về "Công nghệ phần mềm" được tổ chức.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1010,
    questionText: 'Thuật ngữ CASE trong Công nghệ phần mềm là chữ viết tắt của cụm từ tiếng Anh nào?',
    options: [
      'Cost Aided Software Engineering.',
      'Computer Aided Software Engineering.',
      'Control Aided Software Engineering.',
      'Computer Analyzing Software Engineering.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT & Slide SE1 trang 44):
CASE là viết tắt của Computer Aided Software Engineering — các công cụ phần mềm được chuẩn hóa để trợ giúp tự động hoặc bán tự động các công đoạn trong quá trình phát triển phần mềm (ví dụ: Rational Rose, PowerDesigner, Oracle Designer...).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 990,
    questionText: 'Theo thống kê trong Công nghệ phần mềm, giai đoạn nào trong vòng đời phát triển thường là nguồn gốc phát sinh nhiều lỗi nhất và gây hậu quả tốn kém nhất nếu bỏ sót?',
    options: [
      'Kiểm thử và bảo trì.',
      'Phân tích và đặc tả yêu cầu.',
      'Thiết kế chi tiết thuật toán.',
      'Mã hóa chương trình.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT & Slide SE3 trang 81):
Sai lầm ở khâu Phân tích và đặc tả yêu cầu kéo theo sai lệch dây chuyền ở toàn bộ thiết kế và lập trình phía sau; chi phí sửa một lỗi yêu cầu sau khi giao sản phẩm có thể lớn gấp 60–100 lần lỗi cài đặt.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 970,
    questionText: 'So với việc viết một chương trình nhỏ cá nhân, một dự án phần mềm lớn chuyên nghiệp có đặc điểm nào sau đây?',
    options: [
      'Một cá nhân tự đảm nhiệm mọi khâu, người dùng đồng thời là người viết và chỉ tạo ra mã nguồn.',
      'Nhiều người làm chuyên nghiệp, tách biệt khách hàng với nhà cung cấp, nhiều xuất phẩm và tiến trình phức tạp.',
      'Tiến trình thực hiện linh hoạt tự phát, không tách pha thiết kế và không cần quản lý cấu hình phiên bản.',
      'Người phát triển trực tiếp quyết định mọi yêu cầu nghiệp vụ mà không cần thẩm định với bên đặt hàng.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Từ thủ công đến công nghệ - SE1, trang 4):
Slide 4 đối chiếu rõ Chương trình nhỏ (1 người làm, người dùng = người phát triển, 1 sản phẩm = mã nguồn, tiến trình đơn giản) với Dự án lớn (chuyên nghiệp, nhiều người làm, tách khách hàng & nhà cung cấp, nhiều sản phẩm bàn giao, tiến trình phức tạp).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 950,
    questionText: 'Trong quá trình phát triển phần mềm, cặp hoạt động kỹ thuật nền tảng nào có vai trò quan trọng nhất quyết định chất lượng kiến trúc và tính đúng đắn của sản phẩm?',
    options: [
      'Hoạt động kiểm thử và bảo hành.',
      'Hoạt động đặc tả và thiết kế.',
      'Hoạt động cài đặt môi trường và đóng gói.',
      'Hoạt động lập trình giao diện.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT):
Hoạt động Đặc tả (xác định đúng bài toán cần giải quyết) và Thiết kế (xây dựng cấu trúc giải pháp vững chắc) là hai hoạt động nền tảng quyết định sự thành bại và chất lượng lâu dài của phần mềm.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1160,
    questionText: 'Khi thực hiện mô hình hóa dữ liệu (Data Modeling) ở giai đoạn Phân tích hệ thống, đặc tính nào là cần thiết nhất để giúp nhà thiết kế nắm bắt bản chất dữ liệu?',
    options: [
      'Có định hướng lịch trình thời gian cụ thể.',
      'Có giá trị ràng buộc pháp lý thương mại.',
      'Tính mô tả trừu tượng độc lập cài đặt vật lý.',
      'Chỉ biểu diễn bằng địa chỉ ô nhớ phần cứng.'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 6-3-2026.docx):
Ở bước phân tích, mô hình hóa dữ liệu cần có "tính mô tả trừu tượng" để tập trung làm rõ bản chất thông tin, cấu trúc thực thể và mối quan hệ nghiệp vụ mà chưa bị chi phối bởi chi tiết lưu trữ vật lý trên đĩa.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1085,
    questionText: 'Thuật ngữ "Khủng hoảng phần mềm" (Software Crisis) xuất hiện từ cuối thập niên 1960 dùng để phản ánh thực trạng nào sau đây?',
    options: [
      'Các dự án phần mềm thường xuyên trễ hạn, vượt ngân sách, nhiều lỗi, không đáp ứng đúng yêu cầu và rất khó bảo trì.',
      'Các nhà sản xuất phần cứng ngừng chế tạo máy tính điện tử làm thiếu thiết bị chạy chương trình ứng dụng.',
      'Số lượng lập trình viên trên thế giới quá đông dẫn tới dư thừa phần mềm chất lượng cao không có người mua.',
      'Tất cả các ngôn ngữ lập trình bậc cao đều bị cấm sử dụng để quay về viết mã nhị phân trực tiếp.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Khủng hoảng phần mềm - SE1, trang 5-7):
Khủng hoảng phần mềm nổ ra từ những năm 1960 khi độ phức tạp phần mềm vượt quá cách làm thủ công cá nhân, dẫn đến hàng loạt dự án chậm tiến độ, đội chi phí gấp nhiều lần, độ tin cậy thấp, sai nhu cầu thực tế và gần như không thể bảo trì.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1070,
    questionText: 'Nguyên nhân sâu xa nào dẫn đến cuộc khủng hoảng phần mềm được phân tích trong bài giảng Chương 1?',
    options: [
      'Phần cứng phát triển nhanh làm quy mô, độ phức tạp phần mềm vượt quá lối sản xuất thủ công cá nhân.',
      'Năng lực xử lý của máy tính suy giảm khiến các giải thuật tính toán cơ bản không thể vận hành kịp.',
      'Các tổ chức doanh nghiệp ngừng đầu tư tự động hóa quy trình quản lý nghiệp vụ trên hệ thống máy tính.',
      'Việc áp dụng quá chặt chẽ các phương pháp đặc tả hình thức làm tê liệt hoàn toàn hoạt động lập trình.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Nguyên nhân khủng hoảng phần mềm - SE1, trang 8-9):
Sự phát triển bùng nổ của phần cứng làm xuất hiện nhu cầu xây dựng những hệ thống phần mềm đồ sộ, phức tạp hơn rất nhiều, trong khi kỹ thuật sản xuất phần mềm vẫn giữ lối lập trình tự phát cá nhân thiếu quy trình, phương pháp và công cụ công nghệ.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1055,
    questionText: 'Xét về bản chất chế tạo và vận hành, điểm khác biệt cơ bản giữa Phần mềm và Phần cứng là gì?',
    options: [
      'Phần mềm được phát triển sáng tạo trí tuệ thay vì chế tạo dây chuyền và không hao mòn cơ học.',
      'Phần mềm chịu sự mài mòn vật lý nhanh hơn linh kiện điện tử nhưng dễ thay thế phụ tùng chuẩn hơn.',
      'Phần mềm và phần cứng đều được lắp ráp hàng loạt từ cùng một danh mục chi tiết tiêu chuẩn hóa sẵn.',
      'Phần mềm sau khi đóng gói xuất phẩm thì giữ nguyên chất lượng vĩnh viễn không cần bảo trì nâng cấp.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Đặc trưng của phần mềm - SE1, trang 15 & 26):
Phần mềm là sản phẩm logic được kỹ nghệ/phát triển (engineered/developed) bằng lao động trí óc chứ không sản xuất dây chuyền công nghiệp truyền thống; phần mềm không bị "mòn" vật lý (wear out) như phần cứng nhưng bị thoái hóa dần qua các lần sửa đổi nâng cấp.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1040,
    questionText: 'Hệ điều hành, trình biên dịch ngôn ngữ và các trình điều khiển thiết bị (device drivers) được xếp vào nhóm phần mềm nào?',
    options: [
      'Phần mềm hệ thống (System software).',
      'Phần mềm nghiệp vụ quản lý (Business software).',
      'Phần mềm trí tuệ nhân tạo (AI software).',
      'Phần mềm giải trí cá nhân (Entertainment software).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Phân loại phần mềm - SE1, trang 17):
Phần mềm hệ thống là tập hợp các chương trình được viết nhằm phục vụ trực tiếp cho các chương trình khác và quản lý tài nguyên phần cứng máy tính (tiêu biểu: hệ điều hành, trình biên dịch, trình điều khiển thiết bị).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1020,
    questionText: 'Các ứng dụng soạn thảo văn bản, bảng tính điện tử, đồ họa cá nhân và quản lý tài chính gia đình thuộc phân loại phần mềm nào?',
    options: [
      'Phần mềm máy tính cá nhân (Personal computer software).',
      'Phần mềm nhúng điều khiển vi mạch (Embedded software).',
      'Phần mềm điều khiển thời gian thực cứng (Hard real-time).',
      'Phần mềm hệ thống nhân hệ điều hành (Kernel software).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Phân loại phần mềm - SE1, trang 19):
Các chương trình phục vụ trực tiếp nhu cầu làm việc và tiện ích đơn lẻ hàng ngày của người dùng cá nhân như xử lý văn bản, bảng tính, đồ họa, giải trí thuộc nhóm Phần mềm máy tính cá nhân (PC software).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1000,
    questionText: 'Trong các tiêu chí chất lượng phần mềm của bài giảng Chương 1, "Tính hiệu quả" (Efficiency) phản ánh đặc điểm nào của hệ thống?',
    options: [
      'Mức độ sử dụng hợp lý, tiết kiệm các tài nguyên máy tính như thời gian xử lý CPU, bộ nhớ và băng thông.',
      'Mức độ dễ dàng chuyển đổi giao diện phần mềm sang nhiều ngôn ngữ quốc gia khác nhau trên thế giới.',
      'Khả năng cho phép lập trình viên tái sử dụng nguyên vẹn các lớp đối tượng trong nhiều dự án tiếp theo.',
      'Tỷ lệ phần trăm các yêu cầu của khách hàng được viết bằng ký pháp toán học hình thức trong tài liệu SRS.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Chất lượng phần mềm - SE1, trang 22):
Tính hiệu quả (Efficiency) đánh giá khả năng phần mềm thực hiện công việc với mức tiêu hao tài nguyên phần cứng tối ưu (thời gian đáp ứng/xử lý CPU, dung lượng bộ nhớ trong, dung lượng lưu trữ đĩa và đường truyền).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 985,
    questionText: 'Tiêu chí chất lượng "Tính tin cậy" (Reliability) của phần mềm được hiểu cơ bản là gì?',
    options: [
      'Khả năng phần mềm vận hành ổn định không xảy ra hỏng hóc trong điều kiện và khoảng thời gian xác định.',
      'Khả năng chuyển đổi mã nguồn sang vận hành trên nền tảng phần cứng mới mà không cần chỉnh sửa cài đặt.',
      'Khả năng phối hợp và trao đổi dữ liệu trực tiếp với các hệ thống phần mềm độc lập của nhà cung cấp khác.',
      'Mức độ tiết kiệm tối đa dung lượng bộ nhớ trong và thời gian xử lý của vi xử lý khi thực thi tác vụ.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Chất lượng phần mềm - SE1, trang 21):
Tính tin cậy (Reliability) phản ánh mức độ đáng tin của hệ thống khi vận hành thực tế — thường được biểu thị qua xác suất hoạt động không gặp sự cố (failure-free) trong môi trường và khoảng thời gian xác định.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 965,
    questionText: 'Trong các tiêu chí chất lượng phần mềm, "Tính tái sử dụng" (Reusability) mang ý nghĩa gì?',
    options: [
      'Khả năng đem toàn bộ hoặc các thành phần của phần mềm đã xây dựng ứng dụng lại vào các hệ thống, dự án mới.',
      'Khả năng cho phép nhiều người dùng cuối đăng nhập cùng một tài khoản quản trị tại cùng một thời điểm.',
      'Khả năng tự động khôi phục dữ liệu từ bản sao lưu sau khi ổ cứng máy chủ gặp sự cố mất điện đột ngột.',
      'Khả năng cho phép khách hàng sử dụng lại phần cứng máy tính cũ mà không cần nâng cấp dung lượng bộ nhớ.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Chất lượng phần mềm - SE1, trang 23 & Đề thi chuẩn DUT):
Tính tái sử dụng (Reusability) là khả năng các mô-đun/thành phần phần mềm được thiết kế chuẩn hóa để có thể dùng lại trong nhiều ứng dụng khác nhau, giúp tiết kiệm công sức, giảm giá thành và nâng cao độ tin cậy.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 945,
    questionText: 'Theo bài giảng Chương 1, sự phân biệt giữa "Chất lượng bên ngoài" và "Chất lượng bên trong" của phần mềm là gì?',
    options: [
      'Chất lượng bên ngoài là đặc tính người dùng trực tiếp cảm nhận được; chất lượng bên trong là cấu trúc mã và thiết kế kỹ sư nhìn thấy.',
      'Chất lượng bên ngoài đo bằng số dòng lệnh mã nguồn; chất lượng bên trong đo bằng giá bán thương mại của sản phẩm trên thị trường.',
      'Chất lượng bên ngoài chỉ áp dụng cho tài liệu hướng dẫn; chất lượng bên trong chỉ áp dụng cho thiết bị phần cứng máy chủ.',
      'Chất lượng bên ngoài do lập trình viên tự đánh giá; chất lượng bên trong do bộ phận tiếp thị khách hàng kiểm tra.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Chất lượng phần mềm - SE1, trang 21-24):
- Chất lượng bên ngoài (External quality): người sử dụng quan sát/trải nghiệm trực tiếp (tính đúng đắn, tin cậy, thân thiện, tốc độ phản hồi...).
- Chất lượng bên trong (Internal quality): đội ngũ kỹ sư phát triển quan tâm (tính mô-đun, dễ đọc, cấu trúc sạch, dễ hiểu...) và chính chất lượng bên trong tốt là nền tảng đảm bảo chất lượng bên ngoài bền vững.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 930,
    questionText: 'Nguyên tắc "Chia nhỏ mối quan tâm" (Separation of concerns) trong 7 nguyên tắc cơ bản của Công nghệ phần mềm có nội dung là gì?',
    options: [
      'Tách một vấn đề lớn phức tạp thành các khía cạnh hoặc phần nhỏ hơn độc lập tương đối để dễ nắm bắt và giải quyết.',
      'Gộp tất cả các yêu cầu chức năng, hiệu năng và bảo mật vào chung một mô-đun duy nhất để kiểm soát tập trung.',
      'Bắt buộc mỗi thành viên trong dự án làm việc hoàn toàn cô lập và không trao đổi tài liệu thiết kế với nhau.',
      'Chỉ tập trung giải quyết giao diện đồ họa đẹp mắt mà bỏ qua các yêu cầu về độ tin cậy và an toàn dữ liệu.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Nguyên tắc Chia nhỏ - SE1, trang 34):
Chia nhỏ (Separation of concerns) giúp làm chủ độ phức tạp bằng cách tách rời các khía cạnh khác nhau của bài toán (theo thời gian thành các pha, theo chất lượng riêng biệt, theo góc nhìn dữ liệu/chức năng, hoặc theo thành phần hệ thống) để xử lý từng mặt rõ ràng.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 920,
    questionText: 'Nguyên tắc "Trừu tượng hóa" (Abstraction) trong Công nghệ phần mềm giúp kỹ sư xử lý bài toán phức tạp bằng cách nào?',
    options: [
      'Tập trung vào đặc điểm bản chất cốt lõi của đối tượng và tạm bỏ qua các chi tiết cài đặt thứ yếu.',
      'Mô tả đầy đủ mọi dòng lệnh cài đặt chi tiết ngay từ buổi khảo sát yêu cầu đầu tiên với khách hàng.',
      'Biến đổi trực tiếp toàn bộ sơ đồ kiến trúc mức cao thành mã nhị phân lưu trữ trong bộ nhớ máy đích.',
      'Cắt bỏ các yêu cầu nghiệp vụ phức tạp ra khỏi phạm vi dự án để giảm chi phí kiểm thử hệ thống.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Nguyên tắc Trừu tượng - SE1, trang 36):
Trừu tượng hóa (Abstraction) là công cụ tư duy cốt lõi giúp con người chế ngự độ phức tạp bằng cách khái quát hóa các thuộc tính chung, quan trọng nhất phù hợp với góc nhìn hiện hành và ẩn đi các chi tiết cụ thể chưa cần xét đến.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 910,
    questionText: 'Ba yếu tố đặc trưng hợp thành nền tảng của Công nghệ phần mềm (ba lớp trụ cột kỹ nghệ) được trình bày ở cuối Chương 1 là gì?',
    options: [
      'Các thủ tục (Procedures), Các phương pháp (Methods) và Các công cụ (Tools).',
      'Phần cứng máy chủ (Hardware), Mạng viễn thông (Network) và Nguồn điện (Power).',
      'Khách hàng đặt hàng (Customer), Nhà đầu tư vốn (Sponsor) và Đại lý phân phối (Dealer).',
      'Biến cục bộ (Variables), Hàm toán học (Functions) và Con trỏ bộ nhớ (Pointers).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Các đặc trưng cơ bản của CNPM - SE1, trang 40-44):
Công nghệ phần mềm kết hợp chặt chẽ 3 yếu tố nền tảng: Thủ tục (chất keo quản lý gắn kết các pha và mốc bàn giao), Phương pháp (cách thức kỹ thuật "làm thế nào" để phân tích, thiết kế, mã hóa, kiểm thử) và Công cụ (CASE hỗ trợ tự động/bán tự động cho phương pháp và thủ tục).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 900,
    questionText: 'Tính khả thi của một dự án phát triển phần mềm được đánh giá tổng hợp dựa trên nhóm yếu tố cốt lõi nào sau đây?',
    options: [
      'Kỹ năng lập trình cá nhân và sở thích công nghệ riêng của trưởng nhóm.',
      'Công nghệ kỹ thuật, tài chính kinh tế, thời gian và nguồn lực vận hành.',
      'Chiến dịch quảng bá thương hiệu và mẫu mã bao bì đóng gói sản phẩm.',
      'Số lượng dòng chú thích trong mã nguồn và kích thước phông chữ giao diện.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT - Ảnh Đợt 1 & Slide SE3 trang 58):
Xác định tính khả thi (Feasibility Study) luôn xét trên các khía cạnh: Công nghệ/Kỹ thuật (có làm được không?), Tài chính/Kinh tế (chi phí có hợp lý so với lợi ích không?), cùng Thời gian và Tài nguyên vận hành thực tế của tổ chức.`
  }
];
