// Chuyên đề SE2: Mô hình phát triển phần mềm (Bám sát 100% Slide SE2-Mo_hinh_phat_trien.pdf - TS. Lê Thị Mỹ Hạnh & Đề thi chuẩn DUT)
module.exports = [
  // ==================== HARD ====================
  {
    difficulty: 'hard',
    difficultyRating: 1650,
    questionText: 'Trong Mô hình chữ V (V-Model), các giai đoạn bên nhánh phát triển kết hợp song hành với các mức kiểm thử bên nhánh kiểm thử theo cặp tương ứng nào?',
    options: [
      'Đặc tả yêu cầu ↔ Kiểm thử đơn vị; Thiết kế kiến trúc ↔ Kiểm thử tích hợp; Thiết kế chi tiết ↔ Kiểm thử hệ thống.',
      'Đặc tả yêu cầu ↔ Kiểm thử hệ thống; Thiết kế kiến trúc ↔ Kiểm thử tích hợp; Thiết kế chi tiết ↔ Kiểm thử đơn vị.',
      'Đặc tả yêu cầu ↔ Kiểm thử tích hợp; Thiết kế kiến trúc ↔ Kiểm thử hệ thống; Thiết kế chi tiết ↔ Kiểm thử đơn vị.',
      'Đặc tả yêu cầu ↔ Mã hóa; Thiết kế kiến trúc ↔ Kiểm thử đơn vị; Thiết kế chi tiết ↔ Kiểm thử tích hợp.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Mô hình chữ V - SE2, trang 24-25):
Sơ đồ Mô hình chữ V ở trang 24 thể hiện đối xứng hai nhánh qua đỉnh đáy là Mã hóa:
- Đặc tả yêu cầu ↔ Kiểm thử hệ thống (System testing / hợp thức hóa),
- Thiết kế kiến trúc ↔ Kiểm thử tích hợp (Integration testing),
- Thiết kế chi tiết ↔ Kiểm thử đơn vị (Unit testing).
Kế hoạch và dữ liệu kiểm thử được chuẩn bị song song ngay từ đầu cùng pha phát triển tương ứng.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1635,
    questionText: 'Theo bài giảng Chương 2, điểm khác biệt bản chất giữa "Mô hình tiến hóa" (Evolutionary model) và mô hình bản mẫu loại bỏ (Throw-away prototyping) là gì?',
    options: [
      'Mô hình tiến hóa cố định cứng mọi yêu cầu từ đầu và không tiếp nhận phản hồi người dùng qua các vòng lặp.',
      'Mô hình tiến hóa xây dựng chuỗi phiên bản liên tiếp nhằm tái sử dụng và hoàn thiện dần thành sản phẩm cuối.',
      'Mô hình tiến hóa hủy bỏ toàn bộ mã nguồn mẫu thử sau khi làm rõ yêu cầu để thiết kế kiến trúc mới từ đầu.',
      'Mô hình tiến hóa chỉ tạo bản mẫu giao diện tĩnh trên giấy chứ không xây dựng phiên bản chương trình chạy được.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Mô hình tiến hóa - SE2, trang 21 & 26-28):
Trong mô hình nguyên mẫu loại bỏ, mẫu thử chỉ có tác dụng làm sáng tỏ yêu cầu rồi bỏ đi để thiết kế lại. Ngược lại, Mô hình tiến hóa xây dựng nhiều phiên bản prototype liên tiếp nhau, trong đó các phiên bản trước được xây dựng với mục tiêu tái sử dụng và tinh chỉnh dần thành phiên bản cuối cùng (hạn chế chung: cấu trúc hệ thống dễ trở nên tồi nếu thay đổi liên tục).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1620,
    questionText: 'Trong Mô hình hợp nhất (Unified Process), tiến trình phát triển được nhìn dưới hai góc nhìn quản lý và kỹ thuật như thế nào?',
    options: [
      'Góc nhìn quản lý gồm 6 bước kỹ thuật tuần tự; góc nhìn kỹ thuật gồm 4 giai đoạn bàn giao độc lập cố định.',
      'Góc nhìn quản lý gồm 4 giai đoạn (Khởi đầu, Soạn thảo, Xây dựng, Chuyển giao); góc nhìn kỹ thuật gồm nhiều bước lặp.',
      'Góc nhìn quản lý gồm 4 góc phần tư đánh giá rủi ro; góc nhìn kỹ thuật gồm các mức kiểm thử đối xứng nhánh chữ V.',
      'Góc nhìn quản lý chia dự án thành các bản mẫu loại bỏ; góc nhìn kỹ thuật chứng minh tính đúng đắn bằng toán học.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Mô hình hợp nhất - SE2, trang 47-52):
Mô hình hợp nhất kết hợp hai góc nhìn:
1. Góc nhìn quản lý (quan tâm kinh tế, chiến thuật, con người): gồm 4 giai đoạn tuần tự là Khởi đầu (Inception), Soạn thảo (Elaboration), Xây dựng (Construction) và Chuyển giao (Transition).
2. Góc nhìn kỹ thuật (quan tâm công nghệ, chất lượng, phương pháp): gồm nhiều bước lặp nối tiếp (chuẩn bị -> kiến trúc -> phát triển -> chuyển giao), mỗi bước lặp đi qua Đặc tả, Phân tích, Thiết kế, Mã hóa, Kiểm thử, Cài đặt như một tiến trình thác đổ thu nhỏ.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1605,
    questionText: 'Trong mô hình Công nghệ phần mềm dựa trên thành phần (CBSE / COTS), bốn trạng thái chính của quy trình sau bước đặc tả yêu cầu diễn ra theo trình tự nào?',
    options: [
      'Thiết kế kiến trúc chi tiết → Mã hóa mới toàn bộ thành phần → Kiểm thử đơn vị → Đóng gói vào kho thư viện.',
      'Phân tích thành phần sẵn có → Điều chỉnh yêu cầu → Thiết kế hệ thống với kỹ thuật tái sử dụng → Xây dựng và tích hợp.',
      'Điều chỉnh yêu cầu người dùng → Xây dựng bản mẫu loại bỏ → Viết mới toàn bộ mô-đun → Kiểm thử chấp nhận hệ thống.',
      'Phân tích rủi ro thương mại → Đặc tả hình thức các thành phần → Mã hóa thủ công từng lớp → Kiểm thử hồi quy.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Công nghệ phần mềm dựa thành phần - SE2, trang 41-42):
Điểm rất đặc trưng của CBSE (sử dụng các thành phần thương mại COTS) là sau khi có đặc tả yêu cầu ban đầu, ta phải:
1. Phân tích thành phần sẵn có,
2. Điều chỉnh yêu cầu (cho khớp với khả năng của các thành phần sẵn có để tận dụng tái sử dụng!),
3. Thiết kế hệ thống với kỹ thuật tái sử dụng,
4. Phát triển/xây dựng và tích hợp hệ thống.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1590,
    questionText: 'Phát biểu nào sau đây là SAI khi nói về ưu điểm và hạn chế của Mô hình phát triển lặp lại, tăng thêm (Incremental model)?',
    options: [
      'Các yêu cầu có thứ tự ưu tiên càng cao thì càng được đưa vào những vòng phát triển sớm hơn.',
      'Những chức năng có thứ tự ưu tiên cao nhất được chuyển giao sớm nên được kiểm thử kỹ nhất.',
      'Tổng chi phí lập kế hoạch phát triển ban đầu cho toàn hệ thống luôn thấp hơn mô hình thác nước.',
      'Các vòng phát triển trước đóng vai trò như mẫu thử giúp làm rõ thêm yêu cầu cho các vòng tiếp theo.'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức giáo trình (Slide Mô hình phát triển lặp lại, tăng thêm - SE2, trang 29-32):
- Trang 29 & 31 nêu rõ ưu điểm: gán thứ tự ưu tiên cho yêu cầu, ưu tiên cao làm ở vòng sớm hơn, khách hàng thấy kết quả sớm, và chức năng ưu tiên cao được kiểm thử kỹ nhất qua nhiều vòng tích hợp.
- Trang 32 nêu rõ nhược điểm: "Tổng chi phí lập kế hoạch phát triển ban đầu cho toàn hệ thống có thể CAO HƠN, và yêu cầu về kế hoạch, điều phối quy trình phức tạp hơn". Do đó nói chi phí lập kế hoạch ban đầu luôn thấp hơn là SAI.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1575,
    questionText: 'Mỗi mệnh đề sau mô tả một công việc trong tiến trình phát triển hệ thống tuần tự:\n(a) Khảo sát, phân tích bài toán thực tế để xác định yêu cầu hệ thống đích.\n(b) Phân chia các chức năng được yêu cầu thành các chương trình/mô-đun.\n(c) Thiết kế các thủ tục xử lý chi tiết, mã hóa và hiệu chỉnh.\n(d) Tiến hành kiểm thử.\n(e) Thiết kế cấu trúc của mỗi chương trình dựa vào tài liệu thiết kế trong.\n(f) Dựa vào đặc tả, xác định các chức năng cần thiết cho hệ thống.\nTrình tự phát triển ĐÚNG là:',
    options: [
      'a - f - b - e - c - d.',
      'a - f - e - b - c - d.',
      'a - f - b - c - e - d.',
      'a - b - f - e - c - d.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT & Slide SE2 trang 8-9):
Trình tự đi từ mức trừu tượng cao xuống chi tiết cài đặt:
(a) Khảo sát, xác định yêu cầu đích -> (f) Xác định các chức năng cần thiết từ đặc tả -> (b) Phân chia chức năng thành các chương trình/mô-đun (Thiết kế kiến trúc) -> (e) Thiết kế cấu trúc từng chương trình -> (c) Thiết kế thủ tục chi tiết, mã hóa và hiệu chỉnh -> (d) Kiểm thử.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1560,
    questionText: 'Trong Mô hình xoắn ốc (Spiral Model), hạn chế lớn nào khiến mô hình này khó áp dụng đại trà cho các dự án nhỏ hoặc hợp đồng cố định giá?',
    options: [
      'Không hỗ trợ xây dựng bản mẫu thử nghiệm hay thu thập phản hồi sớm của người dùng qua từng vòng lặp.',
      'Khó thuyết phục khách hàng về khả năng kiểm soát tiến trình và phụ thuộc lớn vào chuyên gia phân tích rủi ro.',
      'Đòi hỏi toàn bộ yêu cầu hệ thống phải đóng băng hoàn toàn ngay từ vòng đầu và không cho phép điều chỉnh.',
      'Không phù hợp với các hệ thống phần mềm quy mô lớn hoặc các dự án cần phát triển qua nhiều phiên bản.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Mô hình xoắn ốc - SE2, trang 37):
Slide 37 chỉ rõ 3 nhược điểm của Mô hình xoắn ốc:
1. Yêu cầu chưa xác định rõ ràng ngay từ đầu,
2. Khó thuyết phục khách hàng về việc kiểm soát tiến trình (đặc biệt khi ký hợp đồng),
3. Dựa nhiều vào những chuyên gia có năng lực phân tích và quản lý rủi ro (nếu bỏ sót rủi ro lớn sẽ thất bại).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1545,
    questionText: 'Bạn đang xây dựng hệ thống thanh toán ngân hàng đòi hỏi độ tin cậy rất cao, yêu cầu đã rõ ràng và cần tài liệu kiểm chứng chặt chẽ tương ứng với từng pha phát triển. Mô hình nào phù hợp nhất?',
    options: [
      'Mô hình bản mẫu loại bỏ để liên tục thử nghiệm lại các yêu cầu nghiệp vụ còn mơ hồ.',
      'Mô hình chữ V để thiết kế kế hoạch kiểm thử đối ứng chặt chẽ với từng pha phát triển.',
      'Mô hình tiến hóa để vừa xây dựng vừa khám phá dần kiến trúc hệ thống qua các bản thử.',
      'Mô hình phát triển đồng thời không cần đóng băng tài liệu đặc tả yêu cầu ban đầu.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT & Slide SE2 trang 24-25):
Với hệ thống tài chính/ngân hàng có yêu cầu rõ ràng, đòi hỏi độ tin cậy cao và tài liệu kiểm chứng nghiêm ngặt ở mọi khâu, Mô hình chữ V là lựa chọn tối ưu vì mỗi giai đoạn phát triển (Đặc tả, Thiết kế kiến trúc, Thiết kế chi tiết) đều gắn chặt với giai đoạn kiểm thử nghiệm thu tương ứng.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1530,
    questionText: 'Đối với một hệ thống phần mềm quy mô lớn và phức tạp gồm nhiều hệ thống con khác nhau về tính chất, bài giảng Chương 2 khuyến nghị chiến lược lựa chọn mô hình nào?',
    options: [
      'Áp dụng thống nhất duy nhất mô hình thác nước tuyến tính cho toàn bộ dự án lẫn mọi phân hệ con bên trong.',
      'Dùng mô hình xoắn ốc hoặc hợp nhất cho toàn dự án; kết hợp nguyên mẫu cho hệ con phức tạp và thác nước cho hệ con rõ yêu cầu.',
      'Áp dụng mô hình hình thức phòng sạch cho toàn bộ phân hệ giao diện người dùng và mô hình thác nước cho phân hệ thử nghiệm.',
      'Tách riêng từng hệ thống con để phát triển độc lập không cần khung quy trình quản lý chung ở cấp độ toàn dự án.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Kết luận Chương 2 - SE2, trang 53):
Slide 53 nêu rõ hướng dẫn thực tế khi phát triển hệ thống phức tạp:
- Chia dự án lớn thành các hệ thống con;
- Dùng Mô hình xoắn ốc hay Mô hình hợp nhất cho khung tổng thể toàn bộ dự án;
- Mỗi hệ thống con áp dụng mô hình phù hợp nhất: Mô hình nguyên mẫu cho các hệ thống con phức tạp/chưa rõ yêu cầu (như GUI), và Mô hình thác nước cho các hệ thống con đã ổn định yêu cầu.`
  },

  // ==================== MEDIUM ====================
  {
    difficulty: 'medium',
    difficultyRating: 1380,
    questionText: 'Theo bài giảng Chương 2, sáu hoạt động cơ bản của quá trình phát triển phần mềm bao gồm những hoạt động nào?',
    options: [
      'Phân tích tính khả thi, Phân tích và đặc tả yêu cầu, Thiết kế, Mã hóa, Kiểm thử và Bảo trì.',
      'Xác định đề án, Đấu thầu hợp đồng, Trang bị phần cứng, Cài đặt mạng, Đào tạo và Nghiệm thu.',
      'Khởi đầu dự án, Soạn thảo kiến trúc, Xây dựng thành phần, Chuyển giao, Đóng gói và Thanh lý.',
      'Khảo sát dữ liệu, Mô hình hóa lớp, Viết thủ tục xử lý, Biên dịch mã máy, Gỡ rối và Sao lưu.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Các hoạt động phát triển phần mềm - SE2, trang 3-14):
6 hoạt động cốt lõi của tiến trình phát triển phần mềm gồm: (1) Phân tích tính khả thi, (2) Phân tích và đặc tả yêu cầu, (3) Thiết kế, (4) Mã hóa (và gỡ rối), (5) Kiểm thử, và (6) Bảo trì.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1365,
    questionText: 'Trong hoạt động Thiết kế phần mềm ở Chương 2, năm công việc thiết kế nối tiếp nhau từ tổng thể đến chi tiết diễn ra theo thứ tự nào?',
    options: [
      'Thiết kế thuật toán → Thiết kế cấu trúc dữ liệu → Thiết kế mô-đun → Thiết kế giao diện → Thiết kế kiến trúc.',
      'Thiết kế kiến trúc → Thiết kế giao diện → Thiết kế mô-đun → Thiết kế cấu trúc dữ liệu → Thiết kế thuật toán.',
      'Thiết kế giao diện → Thiết kế thuật toán → Thiết kế kiến trúc → Thiết kế mô-đun → Thiết kế cấu trúc dữ liệu.',
      'Thiết kế cơ sở dữ liệu → Thiết kế mã nguồn → Thiết kế ca kiểm thử → Thiết kế giao diện → Thiết kế kiến trúc.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Các hoạt động phát triển phần mềm: Thiết kế (2) - SE2, trang 9):
Sơ đồ trang 9 chỉ rõ chuỗi hoạt động và sản phẩm đặc tả tương ứng:
Thiết kế kiến trúc -> Thiết kế giao diện -> Thiết kế mô-đun -> Thiết kế cấu trúc dữ liệu -> Thiết kế thuật toán.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1350,
    questionText: 'Phát biểu nào là hợp lý nhất khi đánh giá điều kiện áp dụng của Mô hình thác nước (Waterfall Model)?',
    options: [
      'Là hướng tiếp cận tốt nhất khi cần bàn giao gấp một phiên bản thực thi cốt lõi trong vài tuần.',
      'Là hướng tiếp cận hợp lý khi các yêu cầu đã được hiểu rõ ràng ngay từ đầu và ít thay đổi.',
      'Là mô hình tối ưu cho các dự án có yêu cầu nghiệp vụ mơ hồ và giao diện phức tạp.',
      'Là mô hình hoàn toàn loại bỏ sự chậm trễ chờ đợi công việc giữa các thành viên trong nhóm.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT & Slide SE2 trang 17-19):
Mô hình thác nước có các pha tách biệt, tiến hành tuần tự, hướng tài liệu nên bảo trì thuận lợi, NHƯNG chỉ thích hợp khi yêu cầu đã rõ ràng và những thay đổi được giới hạn. Nhược điểm của nó là khách hàng phải chờ lâu mới thấy phiên bản chạy được và tồn tại "delay" chờ đợi giữa các nhóm chuyên trách.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1335,
    questionText: 'Trong mô hình thác nước (Waterfall), rủi ro lớn nhất khi khách hàng yêu cầu thay đổi tính năng ở giai đoạn cuối dự án là gì?',
    options: [
      'Khách hàng không cần viết bất kỳ tài liệu yêu cầu cập nhật nào cho đội phát triển.',
      'Chi phí sửa đổi tăng cao và kéo theo thay đổi dây chuyền lên thiết kế, mã nguồn đã làm.',
      'Nhóm phát triển bắt buộc hủy bỏ toàn bộ cơ sở dữ liệu và đổi sang ngôn ngữ lập trình mới.',
      'Các bộ dữ liệu kiểm thử hộp đen đã chuẩn bị từ giai đoạn đầu hoàn toàn không thể chỉnh sửa.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT & Slide SE2 trang 19):
Vì Waterfall tiến hành tuần tự một chiều (Đặc tả -> Thiết kế -> Cài đặt -> Kiểm thử), việc thay đổi yêu cầu ở cuối dự án buộc phải quay lại sửa từ đặc tả, kiến trúc, mã nguồn đến kiểm thử, làm chi phí rework tăng cấp số nhân và dễ phá vỡ kiến trúc đã đóng khung.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1320,
    questionText: 'Mô tả nào sau đây phản ánh phù hợp nhất bản chất và mục đích của Mô hình nguyên mẫu (Prototyping Model)?',
    options: [
      'Xây dựng sớm mẫu thử nghiệm để người dùng trực tiếp đánh giá, giúp làm rõ yêu cầu còn nhập nhằng.',
      'Chia tiến trình thành các pha tuyến tính nối tiếp và khóa chặt đặc tả trước khi thiết kế hệ thống.',
      'Sử dụng hệ tiên đề toán học hình thức để chứng minh tính đúng đắn của chương trình trước khi chạy.',
      'Phân tích các gói phần mềm thương mại sẵn có rồi điều chỉnh yêu cầu để tích hợp thành hệ thống đích.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT & Slide SE2 trang 20-22):
Mô hình bản mẫu/nguyên mẫu xây dựng nhanh một mẫu thử ban đầu đưa cho người dùng xem xét và tinh chỉnh qua phản hồi, đặc biệt hiệu quả để phát hiện yêu cầu, hợp thức hóa yêu cầu và thiết kế giao diện khi khách hàng chưa diễn đạt rõ nhu cầu ngay từ đầu.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1305,
    questionText: 'Một hạn chế tâm lý điển hình từ phía khách hàng khi áp dụng Mô hình nguyên mẫu (Prototyping) được nêu trong bài giảng là gì?',
    options: [
      'Khách hàng thường e ngại dùng thử bản mẫu vì giao diện chưa đầy đủ các báo cáo thống kê cuối kỳ.',
      'Khách hàng lầm tưởng bản mẫu đã gần hoàn chỉnh nên thúc giục nhà phát triển sớm bàn giao sản phẩm.',
      'Khách hàng yêu cầu đội phát triển phải chứng minh tính đúng đắn hình thức cho mọi thao tác trên bản mẫu.',
      'Khách hàng từ chối điều chỉnh lại các yêu cầu ban đầu sau khi đã quan sát bản mẫu hoạt động thực tế.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Hạn chế của Mô hình bản mẫu - SE2, trang 23):
Slide 23 chỉ rõ các hạn chế của Prototyping: cấu trúc hệ thống nghèo nàn (lựa chọn tạm cho prototype bị giữ lại trong hệ thống thật), thiếu tầm nhìn tổng thể, và "Khách hàng hối thúc nhà phát triển hoàn thành sản phẩm một khi thấy được các prototype đầu tiên" (vì không hiểu bên dưới giao diện chưa có xử lý dữ liệu/bảo mật/hiệu năng thật).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1290,
    questionText: 'Mô hình phát triển lặp lại, tăng thêm (Incremental Model) phát huy hiệu quả rõ rệt nhất trong tình huống nào?',
    options: [
      'Khi cần sớm bàn giao một sản phẩm cốt lõi chạy được cho người dùng rồi bổ sung dần các phần tăng thêm.',
      'Khi khách hàng yêu cầu đóng băng toàn bộ phạm vi và chỉ nghiệm thu bàn giao một lần duy nhất cuối dự án.',
      'Khi bài toán có quy mô rất nhỏ, logic đơn khối chặt chẽ không thể tách nhỏ thành các phần chức năng độc lập.',
      'Khi hệ thống điều khiển an toàn sinh mạng đòi hỏi chứng minh toán học toàn diện trước khi viết mã nguồn.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT & Slide SE2 trang 29-31):
Mô hình Incremental thiết lập kiến trúc ổn định ở các bước đầu và bàn giao từng phần chức năng hoạt động được theo mức độ ưu tiên giảm dần, giúp khách hàng sớm có sản phẩm lõi (core product) đi vào vận hành và giảm rủi ro sớm.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1275,
    questionText: 'Trong mỗi chu kỳ của Mô hình xoắn ốc (Spiral Model - Boehm), bốn giai đoạn con diễn ra theo trình tự nào?',
    options: [
      'Khởi đầu dự án → Soạn thảo kiến trúc nền tảng → Xây dựng các phần tăng trưởng → Chuyển giao cho người dùng cuối.',
      'Xác định mục tiêu, giải pháp, ràng buộc → Đánh giá giải pháp, phân tích rủi ro → Phát triển, kiểm định → Lập kế hoạch vòng tới.',
      'Phân tích thành phần thương mại sẵn có → Điều chỉnh đặc tả yêu cầu → Thiết kế tái sử dụng → Xây dựng và tích hợp hệ thống.',
      'Khảo sát yêu cầu sơ bộ → Thiết kế nhanh nguyên mẫu → Người dùng đánh giá bản mẫu → Loại bỏ bản mẫu để viết hệ thống thật.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Mô hình xoắn ốc - SE2, trang 33-35):
4 góc phần tư của mỗi vòng xoắn ốc gồm:
1. Xác định mục tiêu chất lượng, phương án (mua, tái sử dụng, tự xây dựng) và ràng buộc;
2. Đánh giá các giải pháp, xác định nguy cơ và giải quyết rủi ro (qua bản mẫu/mô phỏng);
3. Phát triển và kiểm định sản phẩm ở mức tiếp theo;
4. Kiểm duyệt kết quả và lập kế hoạch cho chu kỳ lặp tiếp theo.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1260,
    questionText: 'Điểm mở rộng đặc trưng của Mô hình xoắn ốc WINWIN so với Mô hình xoắn ốc truyền thống là gì?',
    options: [
      'Lược bỏ bước phân tích rủi ro kỹ thuật để tập trung tối ưu hóa tốc độ bàn giao bản mẫu giao diện.',
      'Bổ sung bước xác định cổ đông, điều kiện thắng của mỗi bên và thương lượng thỏa hiệp cùng thắng đầu vòng xoắn.',
      'Thay thế bốn góc phần tư của Boehm bằng bốn giai đoạn quản lý tuần tự Khởi đầu, Soạn thảo, Xây dựng, Chuyển giao.',
      'Bắt buộc sử dụng các thành phần thương mại đóng gói sẵn COTS thay vì tự phát triển mã nguồn ở pha kỹ thuật.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Mô hình xoắn ốc WINWIN - SE2, trang 38-39):
Mô hình xoắn ốc WINWIN nhằm đạt thỏa hiệp "cùng thắng" (win-win): khách hàng có phần mềm thỏa mãn yêu cầu chính, người phát triển có kinh phí thỏa đáng và thời gian hợp lý. Đầu mỗi vòng xoắn thực hiện 3 bước: Xác định cổ đông (stakeholders) -> Xác định điều kiện thắng của cổ đông -> Thỏa hiệp/hòa hợp điều kiện thắng.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1245,
    questionText: 'Mô hình phát triển đồng thời (Concurrent development model) tổ chức tiến trình dự án như thế nào và thường áp dụng cho loại ứng dụng nào?',
    options: [
      'Tổ chức mạng lưới các hoạt động đồng thời chuyển trạng thái theo sự kiện, thường dùng cho ứng dụng client/server.',
      'Tổ chức các giai đoạn tuyến tính nối tiếp nghiêm ngặt theo tài liệu đóng băng, thường dùng cho xử lý dữ liệu theo lô.',
      'Tổ chức chuỗi phiên bản mẫu thử giao diện liên tiếp rồi loại bỏ, thường dùng cho hệ thống thông tin văn phòng nhỏ.',
      'Tổ chức biến đổi tuần tự các đặc tả toán học thành chương trình sạch lỗi, thường dùng cho hệ thống nhúng thời gian thực.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Mô hình phát triển đồng thời - SE2, trang 40):
Mô hình phát triển đồng thời xác định một mạng lưới những hoạt động diễn ra đồng thời (network of concurrent activities), trong đó các sự kiện kích hoạt sự chuyển dịch trạng thái của từng hoạt động; cho bức tranh chính xác về hiện trạng dự án và rất hay dùng khi phát triển song song phần hệ thống & các thành phần trong ứng dụng client/server.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1230,
    questionText: 'Mô hình hình thức (Formal model / CNPM phòng sạch - Cleanroom SE) thường được lựa chọn cho loại dự án nào và có điểm yếu chính là gì?',
    options: [
      'Dùng cho hệ thống quản lý nghiệp vụ vừa và nhỏ; điểm yếu là thiếu tài liệu thiết kế kiến trúc tổng thể.',
      'Dùng cho phần mềm đòi hỏi độ an toàn rất cao; điểm yếu là tốn thời gian, phí đào tạo cao và khách hàng khó hiểu.',
      'Dùng cho ứng dụng thương mại cần ra mắt nhanh; điểm yếu là cấu trúc mã nguồn dễ thoái hóa qua các vòng lặp.',
      'Dùng cho hệ thống tích hợp thành phần COTS; điểm yếu là phụ thuộc vào nhà cung cấp thư viện bên thứ ba.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Mô hình hình thức - SE2, trang 45-46):
Mô hình hình thức (còn gọi là CNPM phòng sạch - Cleanroom SE) dùng công cụ đặc tả toán học từ định nghĩa, phát triển đến kiểm chứng để phát hiện các lỗi khó, phù hợp cho hệ thống an toàn cao (y tế, hàng không...). Điểm yếu: tốn nhiều thời gian/công sức, chi phí đào tạo cao và khó áp dụng rộng rãi do đòi hỏi nền tảng toán học của cả kỹ sư lẫn khách hàng.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1215,
    questionText: 'Một công ty phát triển ứng dụng di động thương mại cần thay đổi tính năng liên tục theo phản hồi nhanh từ thị trường sau mỗi 2 tuần. Mô hình nào phù hợp nhất?',
    options: [
      'Mô hình thác nước truyền thống với đặc tả đóng băng từ đầu.',
      'Mô hình hình thức phòng sạch (Cleanroom SE).',
      'Mô hình chữ V nghiêm ngặt hướng tài liệu.',
      'Mô hình linh hoạt Agile (như Scrum hoặc Kanban).'
    ],
    correctAnswerIndex: 3,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT):
Các phương pháp Agile (Scrum, Kanban, XP) chia quá trình phát triển thành các chu kỳ lặp ngắn (Sprint), bàn giao liên tục phần mềm chạy được và đón nhận thay đổi yêu cầu linh hoạt dựa trên phản hồi thực tế của người dùng.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1200,
    questionText: 'Trong mô hình Scrum, vai trò nào chịu trách nhiệm tối đa hóa giá trị sản phẩm và quản lý thứ tự ưu tiên của Product Backlog?',
    options: [
      'Scrum Master.',
      'Product Owner.',
      'Development Team.',
      'System Tester.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 6-3-2026.docx):
- Product Owner (PO): đại diện quyền lợi khách hàng/doanh nghiệp, quản lý và sắp xếp độ ưu tiên Product Backlog để tối đa hóa giá trị sản phẩm.
- Scrum Master: người điều phối bảo đảm nhóm hiểu và tuân thủ quy trình Scrum, gỡ bỏ các rào cản.
- Development Team: nhóm liên chức năng trực tiếp xây dựng phần tăng trưởng sản phẩm.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1185,
    questionText: 'Trong khung làm việc Scrum, buổi họp nào được tổ chức ở cuối mỗi Sprint để đội ngũ nhìn lại quy trình phối hợp và đề xuất cách cải tiến cho Sprint kế tiếp?',
    options: [
      'Sprint Planning.',
      'Daily Scrum.',
      'Sprint Review.',
      'Sprint Retrospective.'
    ],
    correctAnswerIndex: 3,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 6-3-2026.docx):
- Sprint Review: trình diễn sản phẩm tăng trưởng (Increment) để nhận phản hồi về mặt SẢN PHẨM từ các bên liên quan.
- Sprint Retrospective: họp cải tiến nội bộ để xem xét lại QUY TRÌNH làm việc, công cụ và sự phối hợp con người cho Sprint tiếp theo.`
  },

  // ==================== EASY ====================
  {
    difficulty: 'easy',
    difficultyRating: 1050,
    questionText: 'Theo bài giảng Chương 2, sản phẩm bàn giao chính thức của ba hoạt động "Phân tích tính khả thi", "Kiểm thử" và "Mã hóa" lần lượt là gì?',
    options: [
      'Tài liệu phát triển, báo cáo kiểm thử và chương trình.',
      'Tài liệu thiết kế, tài liệu đặc tả yêu cầu và hợp đồng.',
      'Chương trình, tài liệu phát triển và sơ đồ lớp.',
      'Báo cáo kiểm thử, hướng dẫn sử dụng và đề án đấu thầu.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Các hoạt động phát triển phần mềm - SE2, trang 4, 11, 12):
Sản phẩm đầu ra của từng hoạt động trong slide:
- Phân tích tính khả thi -> Tài liệu phát triển (báo cáo khả thi),
- Phân tích & đặc tả yêu cầu -> Tài liệu đặc tả yêu cầu,
- Thiết kế -> Tài liệu thiết kế,
- Mã hóa & gỡ rối -> Chương trình,
- Kiểm thử -> Báo cáo kiểm thử.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1020,
    questionText: 'Khái niệm "User Story" dùng để mô tả yêu cầu người dùng trong Agile thường được viết theo khuôn mẫu chuẩn nào?',
    options: [
      'Nếu điều kiện tiền đề A thỏa mãn thì hệ thống tự động kích hoạt chuỗi xử lý B.',
      'Là một [vai trò], tôi muốn [hành động], để đạt được [lợi ích/mục đích].',
      'Hệ thống cài đặt mô-đun nghiệp vụ X giao tiếp với kho dữ liệu Y qua giao diện Z.',
      'Danh mục các thực thể dữ liệu, thuộc tính khóa chính và ràng buộc toàn vẹn tham chiếu.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 6-3-2026.docx):
User Story viết ngắn gọn từ góc nhìn giá trị mang lại cho người dùng theo mẫu: "Là một [vai trò], tôi muốn [hành động], để [lợi ích]" (As a [role], I want [action], so that [benefit]).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 990,
    questionText: 'Kỹ thuật phát triển nào tập trung vào việc xây dựng hệ thống phần mềm bằng cách lắp ghép các thành phần phần mềm độc lập đã được thiết kế và chuẩn hóa sẵn?',
    options: [
      'Lập trình cực hạn theo cặp (Extreme programming).',
      'Làm bản mẫu tiến hóa lặp (Evolutionary prototyping).',
      'Kiến trúc dựa trên thành phần (Component-based architecture).',
      'Kiểm thử hộp trắng đường cơ sở (Basis path testing).'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 6-3-2026.docx & Slide SE2 trang 41-43):
Kiến trúc/mô hình dựa trên thành phần (Component-based architecture / CBSE) tái sử dụng có hệ thống các thành phần có sẵn từ thư viện hoặc COTS (giúp tiết kiệm đáng kể thời gian và chi phí phát triển).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 960,
    questionText: 'Theo bài giảng Chương 2, hoạt động "Mã hóa" (Coding) ngoài việc viết lệnh bằng ngôn ngữ lập trình còn bao gồm các công việc kỹ thuật nào sau đây?',
    options: [
      'Viết tài liệu mã nguồn, tuân thủ chuẩn lập trình, lập trình theo cặp và quản lý phiên bản.',
      'Phân tích tính khả thi kinh tế, thương lượng điều khoản hợp đồng và lập dự toán ngân sách.',
      'Xác định phạm vi nghiệp vụ, xây dựng sơ đồ ngữ cảnh mức 0 và thẩm định tài liệu yêu cầu.',
      'Xây dựng kiến trúc phân lớp tổng thể, lựa chọn mẫu kiến trúc hệ thống và kiểm thử chấp nhận.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Mã hóa và gỡ rối - SE2, trang 11):
Slide 11 lưu ý rõ: Mã hóa không đơn thuần chỉ là gõ lệnh lập trình, mà còn bao gồm viết tài liệu, chèn kiểm tra bất biến (insertions/invariants), tuân thủ chuẩn lập trình (coding standards), lập trình theo cặp (pair programming), sử dụng công cụ và quản lý phiên bản.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1170,
    questionText: 'Ba loại hình Bảo trì phần mềm (Software Maintenance) cơ bản sau khi bàn giao hệ thống bao gồm những loại nào?',
    options: [
      'Bảo trì hiệu chỉnh (sửa lỗi), Bảo trì thích nghi (môi trường mới) và Bảo trì hoàn thiện (nâng cấp).',
      'Bảo trì phần cứng máy chủ, Bảo trì hạ tầng mạng truyền thông và Bảo trì hệ thống lưu trữ dự phòng.',
      'Bảo trì đặc tả ngữ cảnh, Bảo trì kế hoạch đấu thầu ban đầu và Bảo trì hồ sơ nghiệm thu khả thi.',
      'Bảo trì kiểm thử đơn vị, Bảo trì tích hợp từ trên xuống và Bảo trì kiểm thử đột biến mã nguồn.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Bảo trì phần mềm - SE2, trang 13-14):
Hoạt động bảo trì sau chuyển giao gồm 3 loại chính:
1. Bảo trì hiệu chỉnh (Corrective maintenance): sửa các lỗi phát sinh trong quá trình sử dụng.
2. Bảo trì thích nghi (Adaptive maintenance): điều chỉnh phần mềm tương thích khi môi trường phần cứng, hệ điều hành, luật lệ thay đổi.
3. Bảo trì hoàn thiện / nâng cấp (Perfective maintenance): cải tiến hiệu năng hoặc bổ sung các yêu cầu chức năng mới của người dùng.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1085,
    questionText: 'Khái niệm "Mô hình tiến trình phần mềm" (Software Process Model) được định nghĩa như thế nào trong Công nghệ phần mềm?',
    options: [
      'Biểu diễn trừu tượng của quy trình phát triển xác định các hoạt động, sản phẩm bàn giao và vai trò con người.',
      'Sơ đồ kiến trúc vật lý phân bổ các tiến trình phần mềm lên hệ thống máy chủ và thiết bị mạng doanh nghiệp.',
      'Tập hợp các ca kiểm thử hộp đen dùng để đánh giá mức độ hài lòng của khách hàng khi nghiệm thu sản phẩm.',
      'Danh mục các tiêu chuẩn mã hóa và quy ước đặt tên biến áp dụng riêng cho giai đoạn lập trình mô-đun.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Mô hình phát triển phần mềm - SE2, trang 15-16):
Mô hình tiến trình phần mềm (Software Process Model) là một khung biểu diễn trừu tượng mô tả trình tự tổ chức các hoạt động kỹ thuật/quản lý, các sản phẩm trung gian/cuối cùng (deliverables) và vai trò của con người tham gia sản xuất phần mềm.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1070,
    questionText: 'Giải thích nào sau đây phản ánh ĐÚNG nhất đặc trưng cốt lõi của Mô hình thác nước (Waterfall Model)?',
    options: [
      'Thực hiện tuần tự qua từng pha tách biệt, kết quả pha trước làm đầu vào cho pha sau và hạn chế quay lui.',
      'Phân tách ứng dụng thành nhiều phần nhỏ độc lập để bàn giao liên tục cho người dùng sau mỗi chu kỳ ngắn.',
      'Xây dựng nhanh bản mẫu thực nghiệm ngay từ đầu để khách hàng dùng thử rồi điều chỉnh yêu cầu qua nhiều vòng.',
      'Đặt hoạt động đánh giá và giải quyết rủi ro làm trọng tâm điều phối xuyên suốt từng vòng lặp phát triển.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT - Ảnh Đợt 1 & Slide SE2 trang 17-19):
Mô hình Thác nước (Waterfall) tổ chức các pha nối tiếp tuyến tính (Yêu cầu -> Thiết kế -> Mã hóa -> Kiểm thử -> Vận hành & Bảo trì); pha trước hoàn tất và được phê duyệt tài liệu mới chuyển sang pha sau.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1055,
    questionText: 'Mô hình phát triển phần mềm dựa trên bản mẫu (Prototyping Model) phù hợp nhất để lựa chọn trong trường hợp nào sau đây?',
    options: [
      'Khi các yêu cầu đã hoàn toàn rõ ràng, ổn định tuyệt đối và thuật toán xử lý đã được chuẩn hóa từ lâu.',
      'Khi khách hàng chưa thể xác định rõ ràng chi tiết yêu cầu ngay từ đầu hoặc cần kiểm chứng sớm giao diện tương tác.',
      'Khi dự án chỉ viết một thư viện tính toán toán học ngầm không có bất kỳ giao diện người dùng nào.',
      'Khi hợp đồng cấm mọi sự trao đổi phản hồi giữa đội ngũ phát triển và người dùng trong suốt thời gian làm dự án.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT - Ảnh Đợt 1 & Slide SE2 trang 20-22):
Mô hình Bản mẫu (Prototyping) đặc biệt hữu ích khi khách hàng có ý tưởng chung nhưng chưa diễn đạt rõ yêu cầu chi tiết ngay từ đầu; mẫu thử trực quan giúp người dùng dùng thử, góp ý và làm sáng tỏ yêu cầu nhanh chóng.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1040,
    questionText: 'Trong kỹ thuật làm bản mẫu, bản mẫu chỉ được xây dựng nhanh nhằm làm rõ và hợp thức hóa yêu cầu với khách hàng rồi hủy bỏ để viết lại hệ thống thật từ đầu được gọi là gì?',
    options: [
      'Bản mẫu loại bỏ (Throw-away prototyping).',
      'Bản mẫu tiến hóa (Evolutionary prototyping).',
      'Mô hình phòng sạch hình thức (Cleanroom model).',
      'Kiến trúc hướng thành phần thương mại (COTS).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Mô hình bản mẫu - SE2, trang 21):
Giáo trình phân biệt rõ 2 hướng: Bản mẫu loại bỏ (Throw-away prototyping — dùng xong bỏ đi, thiết kế và lập trình lại hệ thống chuẩn có cấu trúc tốt) và Bản mẫu tiến hóa (Evolutionary prototyping — giữ lại phát triển dần thành sản phẩm cuối).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1015,
    questionText: 'Điểm đặc trưng nổi bật nhất giúp phân biệt Mô hình xoắn ốc (Spiral Model của Boehm) với Mô hình thác nước và Mô hình bản mẫu thuần túy là gì?',
    options: [
      'Đưa hoạt động phân tích, đánh giá và giải quyết rủi ro trở thành một pha trọng tâm chính thức trong mỗi vòng lặp.',
      'Cấm hoàn toàn việc xây dựng bản mẫu thử nghiệm ở tất cả các chu kỳ phát triển của dự án.',
      'Chỉ thực hiện duy nhất một vòng tuyến tính từ khảo sát đến bàn giao mà không có bước lập kế hoạch tiếp theo.',
      'Không cần sự tham gia xem xét hay đánh giá kết quả của phía khách hàng ở cuối mỗi vòng lặp.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Mô hình xoắn ốc - SE2, trang 33-36):
Giá trị cốt lõi làm nên tên tuổi của Mô hình xoắn ốc (Boehm, 1988) là kết hợp phát triển lặp/nguyên mẫu với tính hệ thống của thác nước, đồng thời đặt **Phân tích và quản trị rủi ro** làm trục dẫn đường ở mỗi chu kỳ xoắn.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1000,
    questionText: 'Trong quá trình phát triển phần mềm, hoạt động "Đặc tả phần mềm" (Software Specification) có ý nghĩa cốt lõi là gì?',
    options: [
      'Xây dựng hệ thống chương trình thực thi được bằng ngôn ngữ lập trình dựa trên bản thiết kế.',
      'Xây dựng không gian giải pháp kiến trúc và cấu trúc dữ liệu chi tiết cho bài toán.',
      'Nhận biết vấn đề, khảo sát bài toán thực tế và xác định rõ các yêu cầu, ràng buộc người dùng đặt ra.',
      'Dò vết mã nguồn để định vị và sửa chữa các lỗi cú pháp phát sinh khi biên dịch chương trình.'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT - Ảnh Đợt 1 & Slide SE2 trang 5-6):
- Đặc tả phần mềm: nhận biết vấn đề thực tế, xác định hệ thống cần làm gì và các ràng buộc đặt ra (Problem space - WHAT).
- Thiết kế phần mềm: xây dựng không gian giải pháp (Solution space - HOW).
- Lập trình: xây dựng hệ thống thực thi được dựa vào thiết kế.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 980,
    questionText: 'Trong vòng đời phần mềm lâu dài, giai đoạn nào thường chiếm tỷ trọng chi phí và công sức lớn nhất sau khi phần mềm được đưa vào khai thác?',
    options: [
      'Giai đoạn bảo trì và tiến hóa phần mềm (Maintenance).',
      'Giai đoạn tổ chức họp khởi động dự án ban đầu (Kick-off).',
      'Giai đoạn cài đặt trình biên dịch lên máy trạm lập trình.',
      'Giai đoạn đóng gói tệp cài đặt xuất phẩm lần đầu tiên.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Bảo trì - SE2, trang 13-14 & SE1 trang 27):
Do phần mềm có vòng đời khai thác kéo dài nhiều năm trong môi trường nghiệp vụ và công nghệ liên tục biến đổi, giai đoạn Bảo trì (sửa lỗi, thích nghi môi trường, nâng cấp tính năng) thường chiếm tỷ trọng kinh phí cao nhất toàn vòng đời (thường 60%–70%).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 950,
    questionText: 'Ưu điểm lớn về mặt tiến độ và kinh phí khi áp dụng Công nghệ phần mềm dựa trên thành phần (CBSE / COTS) là gì?',
    options: [
      'Giảm chi phí phát triển và rút ngắn thời gian bàn giao nhờ tái sử dụng các thành phần đã được kiểm chứng sẵn.',
      'Người phát triển luôn nắm toàn quyền sửa đổi mã nguồn nội bộ và lộ trình nâng cấp của mọi gói thương mại COTS.',
      'Không bao giờ cần điều chỉnh lại yêu cầu ban đầu vì mọi thành phần sẵn có luôn khớp tuyệt đối 100% nghiệp vụ riêng.',
      'Loại bỏ hoàn toàn nhu cầu thực hiện kiểm thử tích hợp khi ghép nối các thành phần từ nhiều nhà cung cấp khác nhau.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide CBSE - SE2, trang 43):
CBSE tận dụng các thành phần thương mại đóng gói sẵn (COTS) giúp giảm khối lượng mã phải tự viết từ đầu, từ đó giảm chi phí, đẩy nhanh tiến độ bàn giao (nhưng đánh đổi lại là phải thỏa hiệp yêu cầu và phụ thuộc nhà cung cấp thành phần).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 935,
    questionText: 'Trong khung làm việc Scrum, vai trò của Scrum Master là gì?',
    options: [
      'Người trực tiếp ra lệnh giao việc chi tiết hàng giờ và chấm công kỷ luật từng lập trình viên.',
      'Người điều phối đảm bảo nhóm hiểu và tuân thủ quy trình Scrum, đồng thời hỗ trợ gỡ bỏ các rào cản công việc.',
      'Đại diện duy nhất của khách hàng giữ quyền thêm bớt và sắp xếp độ ưu tiên cho danh mục Product Backlog.',
      'Nhân viên kiểm thử độc lập chỉ tham gia vào ngày cuối cùng của dự án để ký biên bản nghiệm thu.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Ngân hàng đề kiểm tra CNPM DUT - 6-3-2026.docx):
Trong 3 vai trò của Scrum Team: Product Owner quản lý Product Backlog và tối đa hóa giá trị sản phẩm; Development Team tự tổ chức xây dựng Increment; còn Scrum Master là người phục vụ – điều phối quy trình Scrum và tháo gỡ các trở ngại (impediments) cho nhóm.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 920,
    questionText: 'Trong Scrum, sự khác nhau về mục đích giữa buổi họp "Sprint Review" và buổi họp "Daily Scrum" là gì?',
    options: [
      'Daily Scrum họp ngắn hàng ngày đồng bộ công việc; Sprint Review họp cuối Sprint nghiệm thu phần tăng trưởng.',
      'Daily Scrum họp cuối tháng đánh giá quy trình nhóm; Sprint Review họp đầu mỗi sáng phân chia việc lập trình.',
      'Daily Scrum dùng để thương lượng hợp đồng dự án; Sprint Review dùng để kiểm tra tĩnh mã nguồn từng mô-đun.',
      'Daily Scrum do khách hàng chủ trì duyệt ngân sách; Sprint Review chỉ dành riêng cho lập trình viên gỡ rối.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Ngân hàng đề kiểm tra CNPM DUT - 6-3-2026.docx):
- Daily Scrum: họp đứng ngắn (~15 phút mỗi ngày) của nhóm phát triển để đồng bộ công việc 24 giờ tới và nêu vướng mắc.
- Sprint Review: họp cuối Sprint cùng các bên liên quan để kiểm tra phần sản phẩm tăng trưởng (Increment) đã hoàn thành và cập nhật Product Backlog.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 905,
    questionText: 'Theo Tuyên ngôn Phát triển Phần mềm Linh hoạt (Agile Manifesto), giá trị nào sau đây được đề cao hơn trong các cặp đối chiếu?',
    options: [
      'Quy trình và công cụ cứng nhắc được ưu tiên cao hơn cá nhân và sự tương tác trực tiếp.',
      'Phần mềm chạy được và phản hồi linh hoạt với thay đổi được đề cao hơn tài liệu đồ sộ và bám sát kế hoạch cứng.',
      'Đàm phán điều khoản hợp đồng pháp lý được coi trọng hơn sự cộng tác thường xuyên với khách hàng.',
      'Viết xong toàn bộ tài liệu thiết kế chi tiết hàng trăm trang trước rồi mới bắt đầu giao tiếp với người dùng.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Kiến thức nền tảng Agile trong CNPM DUT):
4 tuyên ngôn cốt lõi của Agile: (1) Cá nhân & sự tương tác hơn quy trình & công cụ; (2) Phần mềm chạy được hơn tài liệu đầy đủ đồ sộ; (3) Cộng tác với khách hàng hơn đàm phán hợp đồng; (4) Phản hồi với sự thay đổi hơn bám theo kế hoạch cố định.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 895,
    questionText: 'So với Mô hình xoắn ốc nhấn mạnh phân tích rủi ro từng chu kỳ, Mô hình phát triển lặp lại tăng thêm (Incremental Model) mang lại đặc điểm thuận lợi rõ nét nào cho người dùng?',
    options: [
      'Người dùng sớm nhận được hệ thống lõi chạy được, tiến độ dễ đo lường và linh hoạt với thay đổi.',
      'Người dùng chỉ tiếp nhận toàn bộ hệ thống hoàn chỉnh một lần duy nhất vào ngày kết thúc dự án.',
      'Đội phát triển không cần sắp xếp thứ tự ưu tiên giữa các chức năng cốt lõi và chức năng phụ trợ.',
      'Toàn bộ yêu cầu nghiệp vụ phải đóng băng tuyệt đối ngay từ đầu và không cho phép bổ sung vòng sau.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT - Ảnh Đợt 2 & Slide SE2 trang 29-31):
Trong Incremental Model, phần mềm được chia thành các phần tăng trưởng (increments) bàn giao sớm theo thứ tự ưu tiên, giúp tiến độ đo lường rõ ràng qua từng phần chạy được, khách hàng sớm thấy và khai thác hệ thống, đồng thời linh hoạt điều chỉnh yêu cầu cho các increment kế tiếp.`
  }
];
