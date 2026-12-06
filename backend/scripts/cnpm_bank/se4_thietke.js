// Chuyên đề SE4: Thiết kế phần mềm, Kiến trúc & Giao diện người dùng (Bám sát 100% Slide SE4-Thiet_ke_phan_mem-New.pdf - TS. Lê Thị Mỹ Hạnh)
module.exports = [
  // ==================== HARD ====================
  {
    difficulty: 'hard',
    difficultyRating: 1680,
    questionText: 'Theo bài giảng Thiết kế phần mềm (Chương 4), thứ tự đúng của 7 mức độ Gắn kết (Cohesion) sắp xếp từ mức TỐT NHẤT (cao nhất) xuống mức XẤU NHẤT (thấp nhất) là gì?',
    options: [
      'Chức năng → Truyền thông → Tuần tự → Thủ tục → Thời điểm → Lô-gíc → Ngẫu nhiên.',
      'Chức năng → Tuần tự → Truyền thông → Thủ tục → Thời điểm → Lô-gíc → Ngẫu nhiên.',
      'Chức năng → Tuần tự → Thủ tục → Truyền thông → Lô-gíc → Thời điểm → Ngẫu nhiên.',
      'Tuần tự → Chức năng → Truyền thông → Thời điểm → Thủ tục → Lô-gíc → Ngẫu nhiên.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Gắn kết - Cohesion (1, 2, 3) - SE4, trang 21-23):
Thang đo 7 mức gắn kết nội bộ mô-đun từ cao nhất (high & best) xuống thấp nhất (lowest & worst) trên slide 21:
1. Functional (Gắn kết chức năng - tốt nhất)
2. Sequential (Gắn kết tuần tự - output phần này là input phần kế tiếp)
3. Communicational (Gắn kết truyền thông - cùng thao tác trên một tập dữ liệu)
4. Procedural (Gắn kết thủ tục - thực hiện theo một trình tự xác định)
5. Temporal (Gắn kết thời điểm - chạy cùng một thời điểm như hàm khởi tạo)
6. Logical (Gắn kết lô-gíc - gom các việc có logic tương tự như hàm xử lý lỗi chung)
7. Coincidental (Gắn kết ngẫu nhiên - các thành phần không liên quan nhau, xấu nhất).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1665,
    questionText: 'Hãy phân loại ĐÚNG mức độ gắn kết (Cohesion) cho ba mô-đun ví dụ được nêu trực tiếp trong bài giảng Chương 4:\n(1) Hàm khởi tạo hệ thống cùng lúc thực hiện đọc tệp cấu hình và cấp phát bộ nhớ.\n(2) Mô-đun thống kê cùng truy cập một mảng dữ liệu để tính giá trị lớn nhất, nhỏ nhất, trung bình và phương sai.\n(3) Mô-đun xử lý ảnh chuyển ảnh màu sang ảnh đen trắng rồi lấy kết quả đó nén thành ảnh dung lượng nhỏ.',
    options: [
      '(1) Gắn kết lô-gíc; (2) Gắn kết tuần tự; (3) Gắn kết truyền thông.',
      '(1) Gắn kết thời điểm; (2) Gắn kết truyền thông; (3) Gắn kết tuần tự.',
      '(1) Gắn kết thủ tục; (2) Gắn kết chức năng; (3) Gắn kết thời điểm.',
      '(1) Gắn kết ngẫu nhiên; (2) Gắn kết truyền thông; (3) Gắn kết thủ tục.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Gắn kết - Cohesion (2, 3) - SE4, trang 22-23):
Đây là đúng 3 ví dụ chuẩn trên slide của TS. Lê Thị Mỹ Hạnh:
- (1) Hàm khởi tạo (đọc dữ liệu, cấp phát bộ nhớ): các việc không truyền dữ liệu cho nhau nhưng cần chạy CÙNG THỜI ĐIỂM khởi động -> Gắn kết thời điểm (Temporal cohesion).
- (2) Thống kê (tính max, min, mean, variation): các phép tính độc lập nhưng CÙNG TRUY CẬP MỘT DỮ LIỆU đầu vào -> Gắn kết truyền thông (Communicational cohesion).
- (3) Ảnh màu -> đen trắng -> ảnh nén: OUTPUT của bước trước là INPUT trực tiếp của bước sau -> Gắn kết tuần tự (Sequential cohesion).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1650,
    questionText: 'Theo bài giảng Chương 4 về tính Ghép nối (Coupling) giữa các mô-đun, thứ tự nào sắp xếp đúng từ mức ghép nối LỎNG LẺO / TỐT NHẤT đến mức ghép nối CHẶT / XẤU NHẤT?',
    options: [
      'Ghép nối nhãn → Ghép nối dữ liệu → Ghép nối điều khiển → Ghép nối chung → Ghép nối nội dung.',
      'Ghép nối dữ liệu → Ghép nối nhãn → Ghép nối điều khiển → Ghép nối chung → Ghép nối nội dung.',
      'Ghép nối dữ liệu → Ghép nối điều khiển → Ghép nối nhãn → Ghép nối nội dung → Ghép nối chung.',
      'Ghép nối chung → Ghép nối dữ liệu → Ghép nối nhãn → Ghép nối điều khiển → Ghép nối nội dung.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Tính ghép nối - Coupling (1..6) - SE4, trang 25-30):
Ngoài trường hợp không liên kết / ghép nối thông thường (normal/loose), 5 mức ghép nối chính từ tốt (lỏng) đến xấu nhất (chặt) trên slide 25 là:
1. Data coupling (Ghép nối dữ liệu - tốt nhất: chỉ truyền các tham số dữ liệu thực sự dùng hết),
2. Stamp coupling (Ghép nối nhãn: truyền cả bản ghi/cấu trúc dữ liệu nhưng chỉ dùng một vài trường),
3. Control coupling (Ghép nối điều khiển: truyền cờ/biến điều khiển làm đổi luồng thực thi mô-đun được gọi),
4. Common coupling (Ghép nối chung: nhiều mô-đun cùng đọc/ghi biến toàn cục hoặc bản ghi dùng chung),
5. Content coupling (Ghép nối nội dung - xấu nhất: mô-đun p can thiệp trực tiếp vào câu lệnh, nhãn nhảy hoặc dữ liệu cục bộ bên trong mô-đun q).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1635,
    questionText: 'Mô-đun quản lý nhân sự truyền nguyên một bản ghi PersonnelRecord (gồm họ tên, địa chỉ, bậc lương, ngày sinh...) làm tham số cho hàm Calc_age, trong khi hàm Calc_age chỉ đọc duy nhất trường ngày sinh để tính tuổi. Đây là ví dụ của loại ghép nối nào?',
    options: [
      'Ghép nối dữ liệu (Data coupling).',
      'Ghép nối nhãn (Stamp coupling).',
      'Ghép nối điều khiển (Control coupling).',
      'Ghép nối chung (Common coupling).'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Tính ghép nối - Coupling (5, 6) - SE4, trang 29-30):
Slide 29 minh họa chính xác ví dụ Calc_age nhận cả cấu trúc Personnel record:
- Nếu truyền cấu trúc dữ liệu mà mô-đun nhận sử dụng TẤT CẢ các thành phần của nó (vd truyền Date cho Calc_day_of_week trang 30) -> Ghép nối dữ liệu (Data coupling).
- Nếu truyền cả cấu trúc dữ liệu chung nhưng mô-đun nhận chỉ dùng MỘT PHẦN nhỏ của nó -> Ghép nối nhãn (Stamp coupling): làm trao đổi thừa thông tin, lộ dữ liệu không cần thiết và giảm tính thích nghi khi cấu trúc bản ghi thay đổi.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1620,
    questionText: 'Theo bài giảng Thiết kế phần mềm về mối quan hệ giữa kiến trúc và đặc trưng phi chức năng của hệ thống, cặp giải pháp kiến trúc nào sau đây là ĐÚNG khi cần ưu tiên "Hiệu suất" so với khi cần ưu tiên "Khả năng bảo trì"?',
    options: [
      'Ưu tiên Hiệu suất: chia nhỏ thành nhiều thành phần mịn phân tán; ưu tiên Bảo trì: gom chung vào một thành phần lớn.',
      'Ưu tiên Hiệu suất: cục bộ hóa xử lý chính vào ít thành phần lớn giảm truyền thông; ưu tiên Bảo trì: dùng thành phần mịn, dễ thay thế.',
      'Ưu tiên Hiệu suất: bố trí nhiều lớp kiểm tra trung gian nối tiếp; ưu tiên Bảo trì: dùng biến toàn cục chia sẻ giữa các hệ con.',
      'Ưu tiên Hiệu suất: nhân bản dữ liệu dự phòng trên nhiều nút mạng; ưu tiên Bảo trì: ghép nối trực tiếp vào cấu trúc nội bộ lớp khác.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Kiến trúc và đặc trưng của hệ thống - SE4, trang 57):
Slide 57 tóm tắt 5 quy tắc đánh đổi kiến trúc cực kỳ quan trọng:
- Hiệu suất (Performance): cục bộ hóa hoạt động quan trọng, dùng các thành phần lớn (coarse-grained) để giảm thiểu chi phí truyền thông liên thành phần.
- Bảo trì (Maintainability): ngược lại, dùng các thành phần nhỏ/mịn (fine-grained), độc lập, dễ thay thế.
- Bảo mật (Security): dùng kiến trúc phân lớp, đặt tài sản quan trọng nhất ở các lớp sâu bên trong.
- An toàn (Safety): cô lập/cục bộ hóa các tính năng an toàn ở một số ít hệ thống con.
- Khả dụng / Sẵn sàng (Availability): bố trí các thành phần dự phòng (redundancy) để chịu lỗi.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1605,
    questionText: 'Trong mô hình "4 + 1 khung nhìn kiến trúc phần mềm" (Kruchten), bốn khung nhìn chính và phần "+1" lần lượt biểu diễn những khía cạnh nào?',
    options: [
      'Khung nhìn dữ liệu, khung nhìn giao diện, khung nhìn bảo mật, khung nhìn hiệu năng và (+1) đặc tả hợp đồng.',
      'Khung nhìn logic, khung nhìn quy trình, khung nhìn phát triển, khung nhìn vật lý và (+1) các kịch bản / ca sử dụng.',
      'Khung nhìn ngữ cảnh, khung nhìn luồng dữ liệu, khung nhìn thực thể quan hệ, khung nhìn trạng thái và (+1) từ điển dữ liệu.',
      'Khung nhìn người dùng, khung nhìn phân tích viên, khung nhìn lập trình viên, khung nhìn kiểm thử và (+1) quản lý dự án.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide 4 + 1 view model of software architecture - SE4, trang 59):
Mỗi sơ đồ đơn lẻ chỉ phản ánh được một góc nhìn nên tài liệu kiến trúc cần mô hình 4 + 1 khung nhìn:
1. Khung nhìn logic (Logical view): các lớp/đối tượng trừu tượng chính của hệ thống.
2. Khung nhìn quy trình (Process view): các tiến trình/luồng tương tác đồng thời tại thời điểm chạy (run-time).
3. Khung nhìn phát triển (Development view): cách phần mềm được chia thành các gói/mô-đun cho nhóm lập trình.
4. Khung nhìn vật lý (Physical view): hạ tầng phần cứng và cách phân bổ phần mềm lên các nút xử lý mạng.
(+1) Scenarios / Use cases: các kịch bản/ca sử dụng kết nối xuyên suốt 4 khung nhìn trên.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1590,
    questionText: 'Khi áp dụng Mẫu kiến trúc Kho lưu trữ (Repository pattern - ví dụ các công cụ trong bộ IDE cùng chia sẻ chung một Project Repository), nhược điểm lớn nhất của mẫu kiến trúc này theo bài giảng Chương 4 là gì?',
    options: [
      'Các công cụ thành phần phải phụ thuộc trực tiếp vào cấu trúc nội bộ của nhau để trao đổi thông điệp điểm-nối-điểm.',
      'Kho lưu trữ trung tâm là điểm thất bại duy nhất ảnh hưởng toàn hệ thống và khó phân tán kho trên nhiều máy tính.',
      'Dữ liệu bị phân mảnh rải rác ở từng thành phần con khiến việc sao lưu và kiểm soát đồng bộ trở nên bất khả thi.',
      'Mỗi khi bổ sung một công cụ mới đọc dữ liệu từ kho thì bắt buộc phải sửa đổi lại toàn bộ các công cụ hiện có.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Mẫu Kiến trúc kho lưu trữ - SE4, trang 68-71):
- Ưu điểm của Repository pattern: các thành phần con độc lập nhau (chỉ tương tác qua kho chung), quản lý và sao lưu dữ liệu nhất quán tại một nơi, phù hợp bài toán khối lượng dữ liệu lớn lưu trữ lâu dài.
- Nhược điểm nêu rõ ở trang 70: Kho lưu trữ là "điểm thất bại duy nhất" (nếu kho gặp sự cố thì toàn bộ hệ thống tê liệt), giao tiếp mọi thứ qua kho có thể kém hiệu quả và khó phân phối kho trên nhiều máy tính.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1575,
    questionText: 'Theo bài giảng Thiết kế phần mềm, Mẫu kiến trúc Đường ống và Bộ lọc (Pipe and filter pattern) KHÔNG phù hợp với loại hệ thống nào và có nhược điểm kỹ thuật gì?',
    options: [
      'Không hợp với hệ thống xử lý theo lô; nhược điểm là các bộ lọc không thể tái sử dụng hay sắp xếp lại luồng xử lý.',
      'Không hợp với hệ thống tương tác người dùng; nhược điểm là phải thống nhất định dạng truyền và tốn chi phí phân tích cú pháp ở mỗi bộ lọc.',
      'Không hợp với trình biên dịch ngôn ngữ; nhược điểm là các bộ lọc buộc phải chia sẻ chung một kho lưu trữ cơ sở dữ liệu tập trung.',
      'Không hợp với xử lý luồng dữ liệu tuần tự; nhược điểm là không cho phép thực thi tuần tự hay thực thi đồng thời các bộ lọc.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Kiến trúc Pipe and filter - SE4, trang 75-78 & 94):
- Pipe and filter rất mạnh cho các hệ thống xử lý dữ liệu theo lô/giao dịch từng chặng (như xử lý hóa đơn trang 78, trình biên dịch Lexical -> Syntactic -> Semantic -> Code Generation trang 94).
- Trang 75 khẳng định rõ: "Không thực sự phù hợp cho các hệ thống tương tác (interactive systems)".
- Trang 77 nêu rõ nhược điểm: các bộ lọc phải thống nhất định dạng dữ liệu truyền qua ống dẫn, gây phát sinh chi phí phân tích cú pháp (parsing/unparsing) ở mỗi bước và khó ghép các bộ lọc có cấu trúc dữ liệu không tương thích.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1560,
    questionText: 'Theo biểu đồ quan hệ giữa số lượng mô-đun và giá thành phần mềm trong thiết kế hướng mô-đun, khi chia hệ thống thành quá nhiều mô-đun siêu nhỏ vượt quá điểm tối ưu thì tổng giá thành tăng lên lại do nguyên nhân nào?',
    options: [
      'Chi phí thiết kế và lập trình bên trong từng mô-đun đơn lẻ tăng vọt theo hàm mũ.',
      'Chi phí tích hợp và giao tiếp liên mô-đun tăng mạnh vượt quá mức giảm chi phí phát triển từng mô-đun.',
      'Độ gắn kết nội bộ của từng mô-đun tự động suy giảm từ gắn kết chức năng xuống gắn kết ngẫu nhiên.',
      'Các trình biên dịch ngôn ngữ định kiểu không hỗ trợ liên kết tĩnh khi số lượng mô-đun vượt ngưỡng.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Thiết kế hướng mô-đun (3, 5) - SE4, trang 12 & 14):
Theo nguyên lý chia để trị C(p1+p2) > C(p1)+C(p2), khi tăng số lượng mô-đun thì chi phí phát triển từng mô-đun nhỏ giảm xuống, NHƯNG chi phí tích hợp (integration cost) giữa chúng lại tăng lên. Đồ thị tổng giá thành có dạng chữ U: nếu chia vụn quá mức cần thiết, chi phí tích hợp tăng cao làm tổng chi phí phần mềm đắt đỏ trở lại.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1545,
    questionText: 'Theo 7 quy tắc vàng thiết kế giao diện đồ họa người dùng (GUI) của Shneiderman và Plaisant, quy tắc "Cho phép đảo ngược hành động dễ dàng" (Undo) mang lại tác dụng chính nào?',
    options: [
      'Giúp giảm dung lượng lưu trữ trạng thái phiên làm việc trên bộ nhớ chính của máy chủ.',
      'Giảm sự lo lắng khi thao tác nhầm và khuyến khích người dùng tự tin khám phá các lựa chọn mới.',
      'Thay thế hoàn toàn cơ chế kiểm tra tính hợp lệ dữ liệu đầu vào và thông báo lỗi của hệ thống.',
      'Tối ưu hóa tốc độ nhập lệnh hàng loạt qua bàn phím dành riêng cho nhóm người dùng chuyên gia.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Quy tắc thiết kế Giao diện người dùng - SE4, trang 114):
7 quy tắc vàng của Shneiderman & Plaisant trên slide 114:
1. Nhất quán (Consistency)
2. Sử dụng các lối tắt (Shortcuts — cho người dùng chuyên gia)
3. Phản hồi thông tin (Informative feedback)
4. Thiết kế hộp thoại khép kín để tăng năng suất (Dialogues to yield closure)
5. Xử lý lỗi đơn giản (Simple error handling)
6. Cho phép đảo ngược hành động dễ dàng (Permit easy reversal of actions): giảm sự lo lắng cho người dùng và khuyến khích khám phá các lựa chọn lạ.
7. Giảm tải bộ nhớ ngắn hạn của con người (Reduce short-term memory load).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1525,
    questionText: 'Khi so sánh hai chiến lược tiếp cận thiết kế "Từ trên xuống" (Top-down) và "Từ dưới lên" (Bottom-up) trong bài giảng Thiết kế phần mềm, nhận định nào sau đây là ĐÚNG?',
    options: [
      'Từ trên xuống phù hợp khi thiết kế mới từ đầu; từ dưới lên phù hợp khi tận dụng thành phần sẵn có; thực tế nên kết hợp cả hai.',
      'Từ dưới lên xuất phát từ mô hình hệ thống tổng quát rồi làm mịn dần xuống mô-đun chi tiết; thực tế chỉ nên chọn một hướng.',
      'Từ trên xuống giúp tái sử dụng tối đa thư viện cũ ngay từ đầu; từ dưới lên giúp định hình sớm kiến trúc tổng thể toàn hệ thống.',
      'Từ trên xuống chỉ áp dụng cho thiết kế hướng chức năng thủ tục; từ dưới lên chỉ áp dụng cho thiết kế hướng đối tượng UML.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Cách tiếp cận thiết kế phần mềm - SE4, trang 43-44):
- Thiết kế từ trên xuống (Top-down): đi từ thực thể hệ thống tổng quát phân tách dần thành hệ con và mô-đun chi tiết -> hợp khi thiết kế mới từ đầu.
- Thiết kế từ dưới lên (Bottom-up): bắt đầu từ các thành phần cơ bản/nguyên thủy cụ thể rồi lắp ghép lên thành phần cấp cao trừu tượng hơn -> hợp khi tận dụng thành phần sẵn có.
- Kết luận trang 44: "Cả hai cách tiếp cận đều không thực tế nếu dùng riêng lẻ => sử dụng kết hợp cả hai".`
  },

  // ==================== MEDIUM ====================
  {
    difficulty: 'medium',
    difficultyRating: 1385,
    questionText: 'Ba mức thiết kế phần mềm chính đi từ tổng quát đến cụ thể được trình bày trong bài giảng Thiết kế phần mềm bao gồm những mức nào?',
    options: [
      'Thiết kế kiến trúc (Architectural Design), Thiết kế mức cao (High-level Design) và Thiết kế chi tiết (Detailed Design).',
      'Thiết kế dữ liệu quan niệm (Conceptual Design), Thiết kế giao diện màn hình (UI Design) và Thiết kế kiểm thử (Test Design).',
      'Thiết kế hạ tầng mạng (Network Design), Thiết kế cơ sở dữ liệu vật lý (Physical DB Design) và Thiết kế mã máy (Code Design).',
      'Thiết kế khả thi sơ bộ (Preliminary Design), Thiết kế nguyên mẫu (Prototype Design) và Thiết kế bảo trì (Maintenance Design).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Thiết kế phần mềm - các mức - SE4, trang 4):
3 mức thiết kế chính gồm:
1. Thiết kế kiến trúc: xác định các thành phần chính của giải pháp, vai trò và giao diện tương tác giữa chúng.
2. Thiết kế mức cao: phân rã các thành phần thành các hệ con, các mô-đun và mô tả tương tác giữa các mô-đun.
3. Thiết kế chi tiết: thiết kế cấu trúc logic nội bộ của từng mô-đun, cấu trúc dữ liệu và thuật toán.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1370,
    questionText: 'Trong tiến trình 6 giai đoạn thiết kế phần mềm của bài giảng Chương 4, giai đoạn "Thiết kế giao diện" (Interface design) có đặc điểm trừu tượng quan trọng nào?',
    options: [
      'Xác định đầy đủ cấu trúc dữ liệu cục bộ, biến trạng thái và giải thuật xử lý chi tiết bên trong từng thành phần phần mềm.',
      'Coi hệ thống/thành phần như hộp đen, bỏ qua bên trong để đặc tả rõ giao thức, thông điệp và dữ liệu vào/ra với các tác tử.',
      'Tập trung xây dựng bộ quy chuẩn thẩm mỹ màu sắc, phông chữ, biểu tượng đồ họa và bố cục khung nhìn cho người dùng cuối.',
      'Phân bổ vật lý các tiến trình phần mềm lên từng nút máy chủ phần cứng và cấu hình băng thông đường truyền mạng nội bộ.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Thiết kế phần mềm - các giai đoạn: Interface Design - SE4, trang 5-8):
6 hoạt động thiết kế gồm: Architectural design -> Abstract specification -> Interface design -> Component design -> Data structure design -> Algorithm design. Ở bước Interface design (trang 8), phần bên trong của hệ thống/thành phần hoàn toàn được bỏ qua (coi là hộp đen) để đặc tả rõ giao thức trao đổi sự kiện, thông điệp và định dạng dữ liệu với người dùng, thiết bị và hệ thống khác (gọi chung là các tác tử).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1355,
    questionText: 'Một thiết kế phần mềm hướng cấu trúc và hướng mô-đun có chất lượng tốt cần hướng tới mục tiêu nào về Gắn kết (Cohesion) và Ghép nối (Coupling)?',
    options: [
      'Gắn kết cao (High cohesion) và ghép nối thấp / lỏng lẻo (Low coupling).',
      'Gắn kết thấp (Low cohesion) và ghép nối cao / chặt chẽ (High coupling).',
      'Cả độ gắn kết lẫn độ ghép nối đều càng cao càng tốt.',
      'Cả độ gắn kết lẫn độ ghép nối đều càng thấp càng tốt.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Thiết kế có cấu trúc (2) - SE4, trang 20-21, 25, 37):
Quy tắc vàng của thiết kế mô-đun hóa: Gắn kết cao (High cohesion — mỗi mô-đun tập trung làm trọn vẹn một chức năng duy nhất) đi đôi với Ghép nối thấp (Low/Loose coupling — giảm tối đa sự phụ thuộc giữa các mô-đun để sửa đổi một mô-đun không gây hiệu ứng dây chuyền sang mô-đun khác).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1340,
    questionText: 'Khi mô-đun PrintRec truyền biến cờ giới tính sex vào thủ tục DisplayName(name, sex) để điều khiển luồng rẽ nhánh if-else bên trong DisplayName, hai mô-đun này đang có loại ghép nối nào?',
    options: [
      'Ghép nối nội dung (Content coupling).',
      'Ghép nối chung (Common coupling).',
      'Ghép nối điều khiển (Control coupling).',
      'Ghép nối dữ liệu thuần túy (Data coupling).'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức giáo trình (Slide Tính ghép nối - Coupling (4) - SE4, trang 28):
Đây chính là đoạn mã minh họa trên slide 28: hai mô-đun có Ghép nối điều khiển (Control coupling) khi mô-đun gọi truyền thông tin điều khiển (cờ, mã lệnh, biến chọn nhánh) quyết định cách thức hoạt động hoặc thay đổi luồng thực thi bên trong của mô-đun được gọi.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1325,
    questionText: 'Khi nhiều mô-đun (ví dụ mô-đun A, B, C) cùng có quyền truy cập đọc và ghi trực tiếp vào một vùng biến toàn cục hoặc cùng một bản ghi dữ liệu dùng chung, đó là loại ghép nối nào?',
    options: [
      'Ghép nối dữ liệu (Data coupling).',
      'Ghép nối nhãn (Stamp coupling).',
      'Ghép nối chung (Common coupling).',
      'Không có ghép nối (No coupling).'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức giáo trình (Slide Tính ghép nối - Coupling (3) - SE4, trang 27):
Ghép nối chung (Common coupling) xảy ra khi nhiều mô-đun cùng đọc/ghi vào dữ liệu toàn cục dùng chung. Rủi ro rất lớn: mô-đun A ghi dữ liệu lỗi vào vùng chung làm mô-đun B gặp sự cố dù bản thân mã của B không sai, đồng thời rất khó tái sử dụng độc lập từng mô-đun.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1310,
    questionText: 'Sự khác biệt giữa "Kiến trúc nhỏ" (Architecture in the small) và "Kiến trúc lớn" (Architecture in the large) trong bài giảng Thiết kế kiến trúc là gì?',
    options: [
      'Kiến trúc nhỏ phân tách một chương trình riêng lẻ thành các thành phần; kiến trúc lớn thiết kế hệ thống doanh nghiệp phân tán.',
      'Kiến trúc nhỏ thiết kế giải thuật xử lý bên trong một hàm đơn lẻ; kiến trúc lớn thiết kế sơ đồ lớp cho một chương trình độc lập.',
      'Kiến trúc nhỏ áp dụng cho phần mềm thiết bị di động hoặc nhúng; kiến trúc lớn áp dụng cho phần mềm máy trạm để bàn cấu hình cao.',
      'Kiến trúc nhỏ biểu diễn khung nhìn vật lý triển khai phần cứng; kiến trúc lớn biểu diễn khung nhìn logic nội bộ của từng mô-đun.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Trừu tượng hóa kiến trúc - SE4, trang 49):
- Kiến trúc nhỏ (Architecture in the small): liên quan đến kiến trúc của từng chương trình riêng lẻ (cách phân tách chương trình thành các thành phần).
- Kiến trúc lớn (Architecture in the large): liên quan đến kiến trúc hệ thống doanh nghiệp lớn bao gồm nhiều hệ thống, chương trình phân tán trên các máy tính khác nhau, thậm chí thuộc quyền quản lý của nhiều công ty khác nhau.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1295,
    questionText: 'Sơ đồ khối "Box and line" thường dùng để mô tả kiến trúc hệ thống có ưu điểm và hạn chế gì theo bài giảng Chương 4?',
    options: [
      'Chặt chẽ tuyệt đối về ngữ nghĩa toán học hình thức, nhưng ký pháp quá phức tạp khiến khách hàng và nhà quản lý khó nắm bắt.',
      'Trực quan, thuận lợi cho giao tiếp và lập kế hoạch dự án, nhưng thiếu ngữ nghĩa rõ ràng về bản chất liên kết và thành phần.',
      'Cho phép công cụ CASE tự động sinh trọn vẹn mã nguồn thực thi, nhưng không biểu diễn được sự phân rã thành các hệ thống con.',
      'Mô tả chính xác giao diện lập trình chi tiết của từng lớp đối tượng, nhưng không thể hiện được bức tranh tổng quan hệ thống.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Biểu diễn kiến trúc & Sơ đồ khối Box and line - SE4, trang 51-52):
Các sơ đồ khối đơn giản (Box and line) rất phổ biến và hữu ích để trao đổi tổng quan với các bên liên quan, lập kế hoạch dự án mà không bị rối bởi chi tiết; tuy nhiên hạn chế là thiếu ngữ nghĩa chuẩn (không chỉ rõ bản chất loại liên kết giao tiếp hay các thuộc tính giao diện của hệ con).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1280,
    questionText: 'Trong Mẫu kiến trúc MVC (Model – View – Controller), trách nhiệm của ba thành phần Model, View và Controller được phân định như thế nào?',
    options: [
      'Model trình bày giao diện người dùng; View quản lý dữ liệu và nghiệp vụ cốt lõi; Controller lưu trữ trạng thái vào cơ sở dữ liệu.',
      'Model quản lý dữ liệu và nghiệp vụ; View trình bày dữ liệu ra giao diện; Controller nhận tương tác người dùng điều phối sang Model và View.',
      'Model tiếp nhận sự kiện bàn phím và chuột; View kiểm tra phân quyền truy cập; Controller trực tiếp vẽ các thành phần đồ họa màn hình.',
      'Model đóng vai trò ống dẫn truyền dữ liệu; View đóng vai trò bộ lọc biến đổi tuần tự; Controller đóng vai trò kho lưu trữ tập trung.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Mẫu kiến trúc MVC - SE4, trang 61-63):
Mẫu MVC tách biệt dữ liệu khỏi cách trình bày và tương tác:
- Model: quản lý dữ liệu/trạng thái ứng dụng và logic nghiệp vụ liên quan, thông báo khi trạng thái đổi.
- View: xác định và hiển thị dữ liệu cho người dùng (hỗ trợ nhiều cách nhìn khác nhau trên cùng một dữ liệu).
- Controller: nhận sự kiện tương tác người dùng (nhấp chuột, nhấn phím, HTTP request) và ánh xạ thành cập nhật Model hoặc chọn View. (Nhược điểm: có thể làm tăng độ phức tạp mã nếu dữ liệu và tương tác quá đơn giản).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1265,
    questionText: 'Ưu điểm nổi bật và nhược điểm thực tế của Mẫu kiến trúc phân lớp (Layered architecture pattern) là gì?',
    options: [
      'Cho phép thay thế cả một lớp khi giữ nguyên giao diện và hỗ trợ bảo mật đa cấp; nhưng khó tách biệt hoàn toàn và dễ giảm hiệu suất qua nhiều tầng.',
      'Tối ưu hóa tốc độ xử lý nhờ các lớp trên gọi thẳng xuống phần cứng; nhưng không hỗ trợ phát triển độc lập từng lớp bởi các nhóm khác nhau.',
      'Loại bỏ hoàn toàn chi phí thông dịch dữ liệu giữa các tầng xử lý; nhưng khi thay đổi nội bộ một lớp sẽ bắt buộc viết lại mọi lớp còn lại.',
      'Tập trung toàn bộ dữ liệu dùng chung tại một kho duy nhất dễ sao lưu; nhưng không phù hợp cho các hệ thống thông tin doanh nghiệp phân quyền.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Mẫu kiến trúc phân lớp - SE4, trang 64-67):
Trong kiến trúc phân lớp, mỗi lớp cung cấp dịch vụ cho lớp ngay trên nó. Khi giao diện lớp không đổi, có thể thay thế toàn bộ cài đặt lớp đó (chỉ lớp liền kề bị ảnh hưởng nếu đổi giao diện). Tuy nhiên trên thực tế đôi khi lớp cao vẫn buộc phải gọi tắt xuống lớp thấp, và việc thông dịch yêu cầu qua nhiều lớp liên tiếp có thể gây chi phí giảm hiệu suất.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1250,
    questionText: 'Theo bài giảng Thiết kế phần mềm, hạn chế kỹ thuật cần lưu ý khi áp dụng Mẫu kiến trúc Khách – Chủ (Client-server pattern) là gì?',
    options: [
      'Các máy chủ dịch vụ không thể phân phối trên mạng mà phải triển khai tập trung trên cùng một máy vật lý.',
      'Mỗi máy chủ dễ thành điểm thất bại đơn lẻ (lỗi hoặc bị tấn công DoS) và hiệu năng phụ thuộc băng thông mạng.',
      'Mọi dữ liệu dùng chung phải sao chép trùng lặp về từng máy khách khiến việc nâng cấp máy chủ làm ngưng toàn mạng.',
      'Kiến trúc này chỉ hỗ trợ xử lý dữ liệu tuần tự theo lô chứ không hỗ trợ tương tác trực tuyến nhiều người dùng.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Mẫu kiến trúc Client-server - SE4, trang 72-74):
- Ưu điểm: dễ phân phối các máy chủ trên mạng, chia sẻ chức năng/dữ liệu chung cho nhiều client từ xa, dễ nhân bản mở rộng máy chủ khi tải đổi.
- Nhược điểm (trang 73): mỗi dịch vụ máy chủ dễ thành điểm thất bại đơn lẻ (lỗi server hoặc bị tấn công DoS), hiệu năng phụ thuộc vào độ trễ mạng, và khó quản lý nếu các máy chủ thuộc các tổ chức khác nhau.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1235,
    questionText: 'Trong các loại kiến trúc ứng dụng điển hình của bài giảng Chương 4, cấu trúc chuẩn của một "Hệ thống xử lý giao dịch" (Transaction processing application - như ATM, thương mại điện tử) gồm chuỗi 4 thành phần nào?',
    options: [
      'Lexical Analysis (Từ vựng) → Syntactic Analysis (Cú pháp) → Semantic Analysis (Ngữ nghĩa) → Code Generation (Sinh mã).',
      'I/O Processing (Xử lý vào/ra) → Application Logic (Logic ứng dụng) → Transaction Manager (Quản lý giao dịch) → Database.',
      'Data Capture (Thu nhận) → Rule Base (Cơ sở luật suy diễn) → Working Memory (Bộ nhớ làm việc) → Report Generator (Báo cáo).',
      'Event Listener (Bắt sự kiện) → View Renderer (Hiển thị khung nhìn) → File System (Tệp cục bộ) → Device Driver (Trình thiết bị).'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Cấu trúc của ứng dụng xử lý giao dịch - SE4, trang 84-86):
Sơ đồ trang 85 chỉ rõ luồng kiến trúc của ứng dụng xử lý giao dịch: Người dùng gửi yêu cầu qua thành phần Xử lý I/O -> xử lý bởi Logic ứng dụng (Application Logic) -> chuyển tới Trình quản lý giao dịch (Transaction Manager) -> cập nhật an toàn vào Cơ sở dữ liệu (Database). (Phương án A là kiến trúc trình biên dịch thuộc Hệ thống xử lý ngôn ngữ!).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1220,
    questionText: 'Đối với hệ thống thông tin trên nền Web triển khai theo kiến trúc Client-Server nhiều tầng, vai trò của ba tầng máy chủ Web server, Application server và Database server là gì?',
    options: [
      'Web server quản lý giao dịch dữ liệu; Application server hiển thị trang trên trình duyệt; Database server định tuyến gói tin HTTP.',
      'Web server giao tiếp HTTP với trình duyệt; Application server xử lý logic nghiệp vụ ứng dụng; Database server lưu trữ dữ liệu và quản lý giao dịch.',
      'Web server biên dịch mã nguồn ứng dụng; Application server sao lưu tệp vật lý định kỳ; Database server kiểm tra giao diện biểu mẫu phía khách.',
      'Web server thực thi quy tắc nghiệp vụ lõi; Application server quản lý kết nối mạng nội bộ; Database server sinh giao diện HTML trả thẳng về máy khách.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Hệ thống thông tin trên web - Cài đặt máy chủ - SE4, trang 91):
Slide 91 phân định rành mạch 3 tầng máy chủ:
1. Máy chủ web (Web server): chịu trách nhiệm giao tiếp với trình duyệt người dùng.
2. Máy chủ ứng dụng (Application server): triển khai logic cụ thể của ứng dụng và yêu cầu truy xuất thông tin.
3. Máy chủ cơ sở dữ liệu (Database server): chuyển thông tin đến/đi từ CSDL và quản lý giao dịch.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1205,
    questionText: 'Khi so sánh Giao diện dòng lệnh (CLI) và Giao diện đồ họa người dùng (GUI) theo bài giảng Thiết kế giao diện, nhận định nào sau đây là ĐÚNG?',
    options: [
      'CLI tiêu tốn nhiều bộ nhớ và tài nguyên xử lý hệ thống hơn GUI, nhưng giúp người dùng mới ít kinh nghiệm làm quen nhanh hơn.',
      'CLI tốn ít tài nguyên và mạnh về tổ hợp lệnh, kịch bản tự động nhưng khó nhớ với người mới; GUI trực quan nhưng tốn tài nguyên hơn.',
      'GUI hỗ trợ viết kịch bản xử lý lô tự động qua dòng lệnh mạnh hơn CLI, đồng thời tốn ít công sức thiết kế và cài đặt hơn CLI.',
      'CLI không cho phép kết hợp nhiều bộ lọc xử lý nối tiếp nhau, trong khi GUI chỉ cho phép tương tác tuần tự qua bàn phím văn bản.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Giao diện dòng lệnh CLI & Giao diện đồ họa GUI - SE4, trang 106-109):
- CLI: tốn ít tài nguyên, dễ cài đặt, kết hợp các bộ lọc/lệnh phức tạp và tự động hóa qua shell script/macro cực mạnh cho chuyên gia, nhưng khó học, khó nhớ cú pháp, dễ gõ nhầm với người ít kinh nghiệm.
- GUI: trực quan, dễ học, thân thiện với người ít kinh nghiệm, nhưng tiêu tốn nhiều tài nguyên phần cứng và công sức thiết kế hơn CLI.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1190,
    questionText: 'Theo chu trình 5 hoạt động thiết kế giao diện đồ họa người dùng (GUI) trong bài giảng Chương 4, các hoạt động diễn ra theo vòng khép kín nào?',
    options: [
      'Đặc tả yêu cầu GUI → Phân tích người dùng → Phân tích nhiệm vụ (tác vụ) → Thiết kế & triển khai GUI → Kiểm tra GUI.',
      'Phân tích cơ sở dữ liệu → Thiết kế kiến trúc lớp → Mã hóa thuật toán xử lý → Kiểm thử hộp trắng → Đóng gói giao diện.',
      'Thiết kế đồ họa màn hình → Phân tích người dùng → Đặc tả yêu cầu hệ thống → Kiểm thử tích hợp → Phân tích nhiệm vụ.',
      'Khảo sát phần cứng máy trạm → Lựa chọn hệ quản trị CSDL → Xây dựng dịch vụ mạng → Kiểm thử chịu tải → Bàn giao GUI.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Các hoạt động thiết kế giao diện (1, 2, 3) - SE4, trang 111-113):
Vòng tròn 5 bước thiết kế GUI trên slide: GUI Requirement Specification (Thu thập/đặc tả yêu cầu GUI) -> GUI User Analysis (Phân tích người dùng) -> GUI Task Analysis (Phân tích nhiệm vụ phân cấp) -> GUI Design & Implementation (Thiết kế bản mẫu & triển khai) -> GUI Testing (Kiểm tra tính khả dụng, tương thích, chấp nhận người dùng).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1175,
    questionText: 'Thiết kế phần mềm cần luôn dự báo và hướng đến sự thay đổi (Design for change), lý do cốt lõi nhất là gì?',
    options: [
      'Vì giai đoạn kiểm thử tích hợp không đối chiếu với tài liệu thiết kế kiến trúc ban đầu.',
      'Vì sự thay đổi về yêu cầu, thuật toán, dữ liệu và môi trường là tính chất đặc trưng tất yếu của phần mềm.',
      'Vì hệ thống kiểu của ngôn ngữ lập trình luôn tự động thay đổi quy tắc kiểm tra sau mỗi lần biên dịch.',
      'Vì thiết kế dự báo sự thay đổi cho phép lược bỏ hoàn toàn bước đặc tả và thẩm định yêu cầu phần mềm.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT & Slide SE4 trang 17-18):
Slide 17-18 khẳng định: "Sự thay đổi = tính chất đặc trưng của phần mềm" (thuật toán, CTDL, biểu diễn dữ liệu ngoài, thiết bị ngoại vi, môi trường xã hội, yêu cầu khách hàng đều có thể đổi), nên dự báo thay đổi trong thiết kế là chìa khóa giảm chi phí bảo trì.`
  },

  // ==================== EASY ====================
  {
    difficulty: 'easy',
    difficultyRating: 1050,
    questionText: 'Trong quá trình phát triển phần mềm, bản chất của hoạt động Thiết kế phần mềm là gì?',
    options: [
      'Dịch trực tiếp mã nguồn ngôn ngữ lập trình bậc cao sang mã máy nhị phân chạy trên vi xử lý đích.',
      'Chuyển từ miền vấn đề sang miền giải pháp, biến các yêu cầu trong SRS thành cấu trúc giải pháp để cài đặt.',
      'Đánh giá hiệu quả kinh tế, kỹ thuật và vận hành nhằm quyết định đầu tư phát triển hệ thống phần mềm.',
      'Thực thi chương trình trên các bộ dữ liệu kiểm thử nhằm phát hiện sự sai lệch so với yêu cầu khách hàng.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT & Slide SE4 trang 3):
Thiết kế phần mềm là bước chuyển từ "miền vấn đề" (Problem domain - SRS) sang "miền giải pháp" (Solution domain), xác định cấu trúc kiến trúc, giao diện, thành phần, dữ liệu và thuật toán làm cơ sở trực tiếp cho mã hóa.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1025,
    questionText: 'Ba ưu điểm lớn nhất của việc thiết kế và tài liệu hóa rõ ràng Kiến trúc phần mềm theo Sommerville trong bài giảng Chương 4 là gì?',
    options: [
      'Giao tiếp giữa các bên liên quan, Phân tích khả năng đáp ứng yêu cầu phi chức năng và Tái sử dụng quy mô lớn.',
      'Tự động kiểm tra kiểu dữ liệu tĩnh, Giảm kích thước tệp mã nguồn và Thay thế tài liệu đặc tả yêu cầu SRS.',
      'Loại bỏ nhu cầu kiểm thử tích hợp, Tự động sinh bộ dữ liệu kiểm thử hộp trắng và Giảm số lượng ca sử dụng.',
      'Cố định cứng nền tảng phần cứng triển khai, Hợp nhất mọi mô-đun vào một lớp duy nhất và Bỏ qua quản lý cấu hình.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Ưu điểm của thiết kế kiến trúc rõ ràng - SE4, trang 50):
Ba lợi ích trụ cột của kiến trúc rõ ràng theo Sommerville (trang 50):
1. Giao tiếp giữa các bên liên quan (Stakeholder communication),
2. Phân tích hệ thống (System analysis — xét khả năng đạt hiệu suất, tin cậy, bảo trì),
3. Tái sử dụng quy mô lớn (Large-scale reuse — phát triển dòng sản phẩm chung).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1000,
    questionText: 'Trong thiết kế hướng đối tượng, cơ chế gom các thuộc tính dữ liệu và các phương thức thao tác lại với nhau đồng thời hạn chế quyền truy cập trực tiếp từ bên ngoài được gọi là gì?',
    options: [
      'Kế thừa phân cấp giữa các lớp đối tượng (Class Inheritance).',
      'Đa hình liên kết động lúc thực thi (Dynamic Polymorphism).',
      'Đóng gói và ẩn thông tin (Encapsulation & Information hiding).',
      'Ghép nối trực tiếp qua vùng dữ liệu chung (Common Coupling).'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức giáo trình (Slide Thiết kế hướng đối tượng (2) - SE4, trang 41):
Đóng gói (encapsulation) kết hợp biến dữ liệu (thuộc tính) và thao tác trên dữ liệu (phương thức) vào trong lớp/đối tượng, đồng thời che giấu chi tiết nội bộ đối với bên ngoài (ẩn thông tin - information hiding).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 975,
    questionText: 'Theo bài giảng Thiết kế phần mềm, sáu nguyên lý cơ bản cần tuân thủ khi thiết kế Giao diện người dùng bao gồm những nguyên lý nào?',
    options: [
      'Thân thiện người dùng, Nhất quán, Ít bất ngờ, Phục hồi lỗi, Hướng dẫn người dùng và Đa dạng về người dùng.',
      'Đóng gói trạng thái, Kế thừa lớp cơ sở, Đa hình giao diện, Chia để trị, Che giấu thông tin và Ghép nối lỏng.',
      'Tối ưu hóa tốc độ biên dịch, Độc lập hệ quản trị CSDL, Bảo mật đa tầng, Dự phòng phần cứng và Xử lý theo lô.',
      'Chặt chẽ hình thức, Phân rã chức năng, Mô hình hóa thực thể, Cân bằng luồng dữ liệu và Kiểm chứng tiên đề.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Nguyên tắc thiết kế giao diện người dùng - SE4, trang 101):
6 nguyên lý cốt lõi của thiết kế giao diện người dùng: (1) Tính thân thiện người dùng (User familiarity), (2) Tính nhất quán (Consistency), (3) Tính ít bất ngờ (Minimal surprise), (4) Tính phục lỗi (Recoverability), (5) Hướng dẫn người dùng (User guidance), và (6) Tính đa dạng về người dùng (User diversity).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 950,
    questionText: 'Điều nào sau đây phản ánh ĐÚNG vai trò và đặc trưng của một bản thiết kế phần mềm tốt?',
    options: [
      'Tăng cường tối đa sự phụ thuộc dữ liệu toàn cục và ghép nối nội dung trực tiếp giữa mọi mô-đun hệ thống.',
      'Cung cấp bức tranh tổng thể và mô hình cài đặt rõ ràng, dễ hiểu, dễ sửa đổi giúp giảm công sức mã hóa, bảo trì.',
      'Thay thế hoàn toàn vai trò của tài liệu đặc tả yêu cầu phần mềm SRS cũng như giai đoạn kiểm thử tích hợp.',
      'Hợp nhất tất cả các chức năng xử lý vào một mô-đun nguyên khối lớn để triệt tiêu hoàn toàn chi phí tích hợp.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT & Slide SE4 trang 19, 32):
Thiết kế tốt cung cấp bức tranh hoàn chỉnh từ tổng thể kiến trúc đến chi tiết mô-đun (mô-đun hóa tốt, che giấu thông tin, gắn kết cao, ghép nối lỏng), làm phương tiện trao đổi thông tin đảm bảo chất lượng; nếu thiếu thiết kế hoặc thiết kế tồi sẽ làm tăng mạnh công sức mã hóa và bảo trì.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1165,
    questionText: 'Bốn loại kiến trúc ứng dụng phổ biến được phân loại trong bài giảng Thiết kế kiến trúc (Chương 4) bao gồm những nhóm nào?',
    options: [
      'Ứng dụng xử lý dữ liệu theo lô, Ứng dụng xử lý giao dịch, Hệ thống xử lý sự kiện và Hệ thống xử lý ngôn ngữ.',
      'Ứng dụng soạn thảo văn bản, Ứng dụng nghe nhạc cá nhân, Trình điều khiển chuột và Bộ phông chữ hệ thống.',
      'Hệ thống phỏng vấn yêu cầu, Hệ thống lập bảng lương, Hệ thống đấu thầu thiết bị và Hệ thống thanh lý hợp đồng.',
      'Kiến trúc kiểm thử hộp đen, Kiến trúc kiểm thử hộp trắng, Kiến trúc gỡ rối ngược và Kiến trúc đột biến mã.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Kiến trúc ứng dụng - SE4, trang 82-95):
Chương 4 phân loại các ứng dụng nghiệp vụ/kỹ thuật thành 4 họ kiến trúc chuẩn để tái sử dụng mô hình: (1) Data processing applications (xử lý dữ liệu theo lô), (2) Transaction processing applications (xử lý giao dịch trực tuyến), (3) Event processing systems (xử lý sự kiện thời gian thực/biên tập), và (4) Language processing systems (trình biên dịch, thông dịch).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1085,
    questionText: 'Sự khác biệt định nghĩa giữa "Độ gắn kết" (Cohesion) và "Độ ghép nối" (Coupling) trong thiết kế hướng mô-đun là gì?',
    options: [
      'Gắn kết đo mức độ liên hệ nội tại bên trong một mô-đun; Ghép nối đo mức độ phụ thuộc lẫn nhau giữa các mô-đun khác nhau.',
      'Gắn kết đo tốc độ đường truyền mạng bên ngoài; Ghép nối đo dung lượng bộ nhớ đĩa cứng lưu trữ cơ sở dữ liệu.',
      'Gắn kết là số lượng lập trình viên trong nhóm; Ghép nối là số lượng trang tài liệu đặc tả yêu cầu của khách hàng.',
      'Gắn kết chỉ áp dụng cho giao diện dòng lệnh; Ghép nối chỉ áp dụng cho tài liệu hướng dẫn sử dụng người dùng cuối.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Thiết kế có cấu trúc: Cohesion & Coupling - SE4, trang 20-25):
- Độ gắn kết (Cohesion): thước đo mức độ tập trung và gắn bó chặt chẽ giữa các phần tử bên trong CÙNG MỘT mô-đun để thực hiện nhiệm vụ của nó (càng cao càng tốt).
- Độ ghép nối (Coupling): thước đo mức độ liên kết, phụ thuộc giữa các mô-đun KHÁC NHAU (càng thấp/lỏng càng tốt).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1070,
    questionText: 'Trong thiết kế phần mềm, nguyên tắc "Ghép nối lỏng" (Loose Coupling) mang lại lợi ích trực tiếp nào cho việc bảo trì hệ thống?',
    options: [
      'Cho phép sử dụng biến toàn cục dùng chung để các mô-đun ghi đè dữ liệu trực tiếp nhanh hơn.',
      'Giảm phụ thuộc giữa các mô-đun, giúp dễ sửa đổi hoặc thay thế độc lập từng mô-đun khi bảo trì.',
      'Hợp nhất toàn bộ các lớp đối tượng của hệ thống vào chung một mô-đun nguyên khối duy nhất.',
      'Tăng cường sự truy cập trực tiếp từ mô-đun này vào các câu lệnh cục bộ bên trong mô-đun khác.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT - Ảnh Đợt 1 & Slide SE4 trang 25, 31):
Loose coupling (ghép nối lỏng) hạn chế sự ràng buộc chéo giữa các mô-đun, nhờ đó giảm thiểu "hiệu ứng gợn sóng" (ripple effect) khi sửa lỗi hoặc nâng cấp một mô-đun, làm giảm chi phí bảo trì và tăng khả năng tái sử dụng.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1055,
    questionText: 'Mức độ gắn kết TỐT NHẤT của một mô-đun là "Gắn kết chức năng" (Functional cohesion) được hiểu như thế nào?',
    options: [
      'Mọi phần tử bên trong mô-đun đều cần thiết và cùng phối hợp thực hiện một nhiệm vụ chức năng duy nhất, xác định rõ.',
      'Các câu lệnh hoàn toàn rời rạc không liên quan gì với nhau được gom ngẫu nhiên vào chung một hàm cho tiện gọi.',
      'Nhiều công việc độc lập chỉ tình cờ được gọi chạy vào cùng một thời điểm khởi động của hệ thống.',
      'Nhiều chức năng khác nhau cùng đọc và sửa đổi trực tiếp một vùng biến toàn cục dùng chung của chương trình.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Gắn kết - Cohesion (2) - SE4, trang 21-22):
Một mô-đun đạt Gắn kết chức năng (Functional cohesion - mức cao nhất) khi toàn bộ các thành phần xử lý bên trong nó gắn bó chặt chẽ để giải quyết trọn vẹn đúng một chức năng đơn nhất (single well-defined task).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1035,
    questionText: 'Loại ghép nối XẤU NHẤT cần tuyệt đối tránh trong thiết kế mô-đun là "Ghép nối nội dung" (Content coupling) xảy ra khi nào?',
    options: [
      'Khi hai mô-đun chỉ truyền các tham số dữ liệu đơn thuần qua danh sách tham số giao diện chuẩn của hàm.',
      'Khi một mô-đun truy cập hoặc sửa đổi trực tiếp dữ liệu cục bộ, câu lệnh nằm bên trong thân mô-đun khác.',
      'Khi nhiều mô-đun độc lập cùng đọc thông tin cấu hình chung từ một tệp hằng số chỉ đọc của toàn hệ thống.',
      'Khi mô-đun cấp trên truyền một biến cờ trạng thái nhằm lựa chọn nhánh xử lý bên trong mô-đun cấp dưới.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Tính ghép nối - Coupling (2) - SE4, trang 26):
Ghép nối nội dung (Content coupling) là mức ghép nối chặt và tồi tệ nhất: mô-đun A chọc thẳng vào nội dung cài đặt bên trong mô-đun B (sửa biến cục bộ của B hoặc nhảy nhánh lệnh vào giữa thân B), phá vỡ hoàn toàn tính đóng gói mô-đun.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1015,
    questionText: 'Nguyên lý "Che giấu thông tin" (Information Hiding - Parnas) trong thiết kế mô-đun khuyên người thiết kế thực hiện điều gì?',
    options: [
      'Ẩn quyết định thiết kế, cấu trúc dữ liệu nội bộ dễ đổi bên trong mô-đun và chỉ bộc lộ giao diện cần thiết.',
      'Giữ bí mật tài liệu đặc tả yêu cầu của khách hàng không cho phép nhóm kiểm thử độc lập tiếp cận đối chiếu.',
      'Công khai toàn bộ biến trạng thái bên trong từng lớp thành biến toàn cục để mọi mô-đun đều truy xuất thẳng.',
      'Lược bỏ toàn bộ phần chú thích giải thích ý nghĩa giao diện hàm trước khi đưa mã nguồn vào kho cấu hình.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Thiết kế hướng mô-đun: Che giấu thông tin - SE4, trang 15-16):
Theo Parnas, mỗi mô-đun cần giữ kín "bí mật thiết kế" (cấu trúc lưu trữ, chi tiết thuật toán dễ thay đổi) bên trong phần thân và giao tiếp qua giao diện ổn định, giúp cô lập phạm vi ảnh hưởng khi thay đổi cài đặt.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 990,
    questionText: 'Tài liệu kỹ thuật nào sau đây là sản phẩm đầu ra trực tiếp được tạo thành trong pha Thiết kế hệ thống phần mềm?',
    options: [
      'Tài liệu thiết kế kiến trúc và thiết kế chi tiết hệ thống.',
      'Đề cương nghiên cứu tiền khả thi và hợp đồng đấu thầu.',
      'Biên bản thanh lý nghiệm thu tài chính cuối dự án.',
      'Phiếu khảo sát nhu cầu ban đầu của người sử dụng.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT - Ảnh Đợt 1 & Slide SE2 trang 9, SE4 trang 4):
Pha Thiết kế nhận đầu vào là tài liệu SRS và tạo ra sản phẩm chính thức là Tài liệu thiết kế phần mềm (bao gồm thiết kế kiến trúc, thiết kế giao diện, thiết kế mô-đun/thành phần, cấu trúc dữ liệu và thiết kế chi tiết thuật toán).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 965,
    questionText: 'Khái niệm "Kiến trúc phần mềm" (Software Architecture) của một hệ thống mô tả nội dung cốt lõi nào?',
    options: [
      'Cấu trúc tổng thể gồm các thành phần phần mềm chính, đặc tính bên ngoài và mối quan hệ tương tác giữa chúng.',
      'Chi tiết thứ tự câu lệnh điều khiển vòng lặp và các biến đếm cục bộ bên trong một thủ tục sắp xếp đơn lẻ.',
      'Danh mục dự toán chi phí trang thiết bị văn phòng và phân công chấm công hành chính của các nhóm dự án.',
      'Tập hợp các bộ dữ liệu kiểm thử giá trị biên áp dụng riêng cho một trường nhập liệu ngày tháng trên màn hình.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Thiết kế kiến trúc - SE4, trang 46-48):
Kiến trúc phần mềm là bước thiết kế ở mức trừu tượng cao nhất, xác định cách tổ chức hệ thống thành các hệ con/thành phần lớn, vai trò của từng thành phần và cơ chế giao tiếp phối hợp giữa chúng.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 940,
    questionText: 'Trong thiết kế hướng đối tượng, cơ chế "Kế thừa" (Inheritance) cho phép thực hiện điều gì và cần lưu ý rủi ro nào?',
    options: [
      'Cho phép lớp con dùng lại thuộc tính, phương thức của lớp cha; nhưng lạm dụng làm tăng phụ thuộc giữa các lớp.',
      'Cho phép loại bỏ hoàn toàn cơ chế đóng gói đối tượng để chuyển chương trình về dạng thủ tục tuyến tính đơn khối.',
      'Đảm bảo mọi lớp con trong hệ thống hoàn toàn độc lập không chịu bất kỳ ảnh hưởng nào khi lớp cơ sở thay đổi.',
      'Chỉ hỗ trợ trong các ngôn ngữ lập trình lô-gíc và hàm chứ không áp dụng trong các ngôn ngữ như C++, Java, C#.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Thiết kế hướng đối tượng - SE4, trang 41-42):
Kế thừa giúp tránh trùng lặp mã nguồn nhờ chia sẻ định nghĩa từ lớp cha sang lớp con; tuy nhiên bài giảng lưu ý kế thừa cũng tạo ra sự liên kết chặt giữa lớp cha và lớp con nên cần sử dụng hợp lý đúng quan hệ phân loại.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 920,
    questionText: 'Một trình biên dịch ngôn ngữ lập trình (Compiler) gồm các chặng Phân tích từ vựng, Phân tích cú pháp, Phân tích ngữ nghĩa và Sinh mã thuộc họ kiến trúc ứng dụng nào?',
    options: [
      'Hệ thống xử lý ngôn ngữ (Language processing system).',
      'Hệ thống thương mại điện tử bán lẻ trực tuyến.',
      'Hệ thống quản lý nhân sự chấm công hành chính.',
      'Hệ thống điều khiển phanh chống bó cứng cơ khí.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Hệ thống xử lý ngôn ngữ - SE4, trang 93-95):
Trình biên dịch (Compiler) và trình thông dịch là đại diện tiêu biểu của Hệ thống xử lý ngôn ngữ (Language processing systems), nhận đầu vào là ngôn ngữ tự nhiên hoặc ngôn ngữ nhân tạo (mã nguồn) để dịch sang biểu diễn khác (mã máy/bytecode).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 905,
    questionText: 'Tại sao thiết kế Giao diện người dùng (User Interface - UI) đóng vai trò rất quan trọng đối với sự thành công của sản phẩm phần mềm?',
    options: [
      'Giao diện là nơi người dùng tiếp xúc trực tiếp; giao diện khó hiểu dễ gây lỗi thao tác và làm người dùng từ bỏ hệ thống.',
      'Giao diện người dùng quyết định trực tiếp độ phức tạp thuật toán nội bộ và tốc độ xung nhịp vật lý của máy chủ trung tâm.',
      'Thiết kế giao diện đồ họa hoàn chỉnh giúp dự án bỏ qua hoàn toàn tầng quản trị cơ sở dữ liệu và xử lý giao dịch bên dưới.',
      'Giao diện người dùng chỉ phục vụ riêng cho trình biên dịch kiểm tra kiểu tĩnh chứ không tác động đến năng suất người dùng.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Thiết kế giao diện người dùng - SE4, trang 99-100):
Đối với đa số người dùng cuối, giao diện chính là đại diện của toàn bộ phần mềm: một giao diện tồi, phức tạp, thiếu nhất quán làm tăng lỗi người dùng, giảm năng suất làm việc và có thể khiến cả hệ thống mạnh bên dưới thất bại khi triển khai.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 890,
    questionText: 'Trong 7 quy tắc vàng thiết kế GUI của Shneiderman, quy tắc "Giảm tải bộ nhớ ngắn hạn của con người" hướng dẫn cách thiết kế nào?',
    options: [
      'Giữ màn hình đơn giản trực quan, hiển thị gợi ý chọn sẵn thay vì bắt người dùng tự nhớ nhiều thông tin qua các bước.',
      'Yêu cầu người dùng học thuộc lòng hàng trăm cú pháp lệnh viết tắt không kèm bất kỳ trình đơn hay nhãn gợi nhớ nào.',
      'Tắt bỏ hoàn toàn các thông báo phản hồi trạng thái hệ thống để người dùng tự suy đoán kết quả sau mỗi thao tác.',
      'Chia tách một biểu mẫu ngắn thành hàng chục cửa sổ rời rạc buộc người dùng tự ghi nhớ mã số trung gian để nhập lại.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Quy tắc thiết kế Giao diện người dùng - SE4, trang 114):
Trí nhớ ngắn hạn của con người có giới hạn (quy tắc ~7±2 mẩu thông tin), do đó giao diện tốt cần giảm gánh nặng ghi nhớ cho người dùng bằng bố cục gọn gàng, nhận diện trực quan (recognition rather than recall) thay vì bắt nhớ lại dữ liệu từ màn hình trước.`
  }
];
