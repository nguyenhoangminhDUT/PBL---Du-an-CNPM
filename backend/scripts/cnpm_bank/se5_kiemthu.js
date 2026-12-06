// Chuyên đề SE5: Kiểm thử phần mềm (Bám sát 100% Slide SE7-Software_Testing.pdf - TS. Lê Thị Mỹ Hạnh & Đề thi chuẩn DUT 17-4-2026.docx)
module.exports = [
  // ==================== HARD ====================
  {
    difficulty: 'hard',
    difficultyRating: 1680,
    questionText: 'Xét đoạn lệnh ví dụ trong bài giảng Kiểm thử hộp trắng: if (x <> 0) then x := 1; y := 1 / x; Nếu chỉ thực hiện một ca kiểm thử duy nhất với đầu vào x = 2, nhận định nào sau đây về mức độ bao phủ và khả năng phát hiện lỗi là ĐÚNG?',
    options: [
      'Chưa đạt tiêu chuẩn phủ tất cả các đỉnh câu lệnh, nhưng đã phát hiện được lỗi chia cho 0.',
      'Đạt tiêu chuẩn phủ tất cả các đỉnh câu lệnh, nhưng chưa phủ hết các cung nên sót lỗi chia cho 0.',
      'Đạt đồng thời tiêu chuẩn phủ tất cả các cung rẽ nhánh và phủ tất cả các lộ trình thực thi.',
      'Chưa đạt phủ các đỉnh nhưng đã đạt phủ tất cả các cung vì biểu thức điều kiện nhận giá trị đúng.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Đồ thị luồng điều khiển - Các tiêu chuẩn bao phủ - SE7 Kiểm thử):
Đây chính là ví dụ kinh điển trên slide của TS. Lê Thị Mỹ Hạnh minh họa điểm yếu của tiêu chuẩn "Phủ tất cả các đỉnh / lệnh":
- Với x = 2 (x <> 0 đúng): chương trình thực hiện lệnh x := 1 rồi thực hiện y := 1/x = 1. MỌI câu lệnh (đỉnh) trong đoạn mã đều đã chạy qua ít nhất 1 lần -> Đạt 100% Phủ tất cả các đỉnh!
- Tuy nhiên cung rỗng (nhánh sai khi x = 0 đi thẳng xuống y := 1/x) chưa được duyệt -> Chưa đạt Phủ tất cả các cung, dẫn đến bỏ lọt lỗi chia cho 0!
⚠️ Nhớ kỹ: Phủ tất cả các cung kéo theo phủ tất cả các đỉnh (chiều ngược lại không đúng).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1665,
    questionText: 'Theo bài giảng Kiểm thử phần mềm về 4 tiêu chuẩn bao phủ trên Đồ thị luồng điều khiển (ĐTLĐK), hạn chế riêng cần lưu ý của tiêu chuẩn "Phủ tất cả các quyết định" là gì?',
    options: [
      'Không đảm bảo tất cả các câu lệnh trong chương trình được thực thi ít nhất một lần.',
      'Không kiểm tra hết các giá trị chân lý đúng/sai của các biểu thức điều kiện con thành phần.',
      'Không phát hiện được một số lỗi phát sinh trong trường hợp không thực thi thân vòng lặp (lặp 0 lần).',
      'Chỉ áp dụng được cho giai đoạn kiểm thử hợp thức hóa hệ thống mà không dùng được cho kiểm thử đơn vị.'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức giáo trình (Slide Các tiêu chuẩn bao phủ trên ĐTLĐK - SE7 Kiểm thử):
So sánh 4 mức bao phủ trong slide bài giảng:
1. Phủ tất cả các đỉnh/lệnh: yếu nhất, bỏ sót lỗi rẽ nhánh khuyết nhánh else.
2. Phủ tất cả các cung: mạnh hơn phủ đỉnh, nhưng chưa xét hết các biểu thức con trong điều kiện ghép (and/or).
3. Phủ tất cả các quyết định: phủ mọi cung đồng thời mọi biểu thức điều kiện con đều nhận đủ True/False; TUY NHIÊN slide chỉ rõ hạn chế: có thể không phát hiện lỗi khi KHÔNG thực thi vòng lặp (0 lần lặp).
4. Phủ tất cả các lộ trình: mạnh nhất nhưng gặp khó khăn khi vòng lặp có số lần lặp lớn/vô hạn (thực tế thường thử trường hợp không lặp và lặp n = 1 lần).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1650,
    questionText: 'Theo bài giảng Kiểm thử phần mềm, ba công thức tương đương dùng để tính Độ phức tạp Cyclomat (C) của McCabe trên Đồ thị luồng điều khiển là gì?',
    options: [
      'Số lượng vòng cơ sở; hoặc (Số cạnh + Số đỉnh - 2); hoặc (Số đỉnh điều kiện × 2).',
      'Số lượng vòng (miền); hoặc (Số cạnh - Số đỉnh + 2); hoặc (Số đỉnh điều kiện + 1).',
      'Số dòng mã nguồn chia 10; hoặc (Số đỉnh - Số cạnh + 2); hoặc (Số biến đầu vào + 1).',
      'Số hàm con được gọi; hoặc (Số cạnh × Số đỉnh); hoặc (Số đỉnh điều kiện - 1).'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Kiểm thử đường dẫn cơ sở - Độ phức tạp Cyclomat - SE7 Kiểm thử):
Giáo trình trình bày đúng 3 cách tính Độ phức tạp Cyclomat C của McCabe cho đồ thị luồng điều khiển G(V, E):
1. C = Số lượng vòng / vùng khép kín trên đồ thị phẳng,
2. C = Số cạnh (E) - Số đỉnh (N) + 2,
3. C = Số đỉnh điều kiện (P) + 1.
Giá trị C xác định số lượng đường dẫn độc lập cơ sở tối đa cần thiết kế ca kiểm thử.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1635,
    questionText: 'Khi biểu diễn Đồ thị luồng điều khiển bằng biểu thức chính quy của các cung đường đi trong bài giảng Kiểm thử, ba cấu trúc cơ bản "Tuần tự", "Rẽ nhánh if-then-else" và "Lặp while" có dạng biểu thức đặc trưng lần lượt là gì?',
    options: [
      'Tuần tự: a + b; Rẽ nhánh: ab; Lặp: a* + b*.',
      'Tuần tự: ab; Rẽ nhánh: b(a + d)c; Lặp: ab(cb)*d.',
      'Tuần tự: (ab)*; Rẽ nhánh: a - b; Lặp: a / b.',
      'Tuần tự: a + b + c; Rẽ nhánh: abc; Lặp: a + d.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Đồ thị luồng điều khiển - Biểu thức chính quy - SE7 Kiểm thử):
Ký pháp biểu thức đường đi nguyên văn trong bài giảng:
- Cấu trúc nối tiếp / tuần tự: ghép tích các cung liên tiếp -> ab.
- Cấu trúc rẽ nhánh (if-then-else): vào cung b, rẽ một trong hai nhánh (a hoặc d ký hiệu dấu +), rồi hội tụ ra cung c -> b(a + d)c.
- Cấu trúc lặp: vào a, kiểm tra b, lặp chu trình thân-quay-lại (cb)* không hoặc nhiều lần rồi thoát ra cung d -> ab(cb)*d.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1620,
    questionText: 'Hãy chỉ ra phát biểu SAI theo bài giảng Kiểm thử phần mềm khi so sánh các chiến lược kiểm thử (Đơn vị, Tích hợp, Hợp thức hóa / Hệ thống, Hồi quy):',
    options: [
      'Kiểm thử đơn vị xây dựng dữ liệu thử dựa trên tài liệu thiết kế mô-đun và có thể kết hợp cả hộp đen, hộp trắng lẫn kiểm thử tĩnh.',
      'Kiểm thử tích hợp xây dựng dữ liệu thử dựa trên thiết kế tổng thể nhằm phát hiện lỗi giao tiếp giữa các thành phần.',
      'Kiểm thử hợp thức hóa (kiểm thử hệ thống) dựa trên yêu cầu người sử dụng và ưu tiên dùng kỹ thuật kiểm thử hộp trắng để duyệt mã nguồn.',
      'Kiểm thử hồi quy tái sử dụng các bộ dữ liệu thử ở các giai đoạn trước để phát hiện lỗi mới phát sinh sau khi chỉnh sửa phần mềm.'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức giáo trình (Slide Các hoạt động / Chiến lược kiểm thử - SE7 Kiểm thử):
Slide "Kiểm thử hợp thức hóa (kiểm thử hệ thống)" của TS. Lê Thị Mỹ Hạnh ghi chú nguyên văn rất rõ:
- Tiến hành sau kiểm thử tích hợp;
- Dữ liệu thử dựa vào YÊU CẦU NGƯỜI SỬ DỤNG;
- CHỈ SỬ DỤNG KỸ THUẬT KIỂM THỬ HỘP ĐEN (tuyệt đối không dùng hộp trắng ở mức này!), và nên thực hiện trong môi trường thực tế. Do đó phương án C nói ưu tiên dùng hộp trắng là SAI.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1605,
    questionText: 'Theo định nghĩa của Boehm về quy trình V&V, sự khác biệt bản chất nhất giữa Xác minh (Verification) và Hợp thức hóa / Thẩm định (Validation) là gì?',
    options: [
      'Xác minh đánh giá hiệu năng tải cực đại của hệ thống; Hợp thức hóa đánh giá tính nhất quán của sơ đồ kiến trúc.',
      'Xác minh kiểm tra sản phẩm tuân thủ đúng đặc tả giai đoạn trước; Hợp thức hóa kiểm tra sản phẩm đáp ứng đúng nhu cầu thực của người dùng.',
      'Xác minh chỉ thực hiện một lần ở giai đoạn kiểm thử chấp nhận; Hợp thức hóa chỉ thực hiện tĩnh trên mã nguồn từng mô-đun.',
      'Xác minh kiểm tra xem có xây dựng đúng sản phẩm khách hàng cần không; Hợp thức hóa kiểm tra cú pháp lệnh có đúng chuẩn ngôn ngữ không.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 17-4-2026.docx & Slide SE7 Kiểm thử):
- Xác minh (Verification): sản phẩm có tuân thủ đúng đặc tả yêu cầu/thiết kế kỹ thuật đã đặt ra không ("Are we building the product right?").
- Hợp thức hóa / Xác nhận (Validation): sản phẩm xây dựng xong có thực sự đúng là thứ người dùng cần trong thực tế không ("Are we building the right product?").`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1590,
    questionText: 'Hãy chỉ ra phát biểu SAI về bản chất, mục tiêu và phạm vi của quy trình V&V (Verification and Validation) và Quá trình kiểm thử phần mềm:',
    options: [
      'Kiểm thử phần mềm là một hoạt động thành phần nằm bên trong quy trình tổng thể V&V.',
      'Quá trình kiểm thử cần có tính chọn lọc, tập trung vào các thành phần có mật độ rủi ro cao.',
      'Mục đích của kiểm thử là chứng minh bằng thực nghiệm rằng phần mềm hoàn toàn không còn bất kỳ lỗi nào.',
      'Không tồn tại thuật toán tổng quát nào có thể chứng minh sự đúng đắn hoàn toàn cho mọi chương trình bất kỳ.'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 17-4-2026.docx & Slide Khó khăn kỹ thuật SE7):
Không thể kiểm thử "vét cạn" mọi tổ hợp đầu vào và cũng không tồn tại thuật toán vạn năng chứng minh mọi chương trình hoàn toàn sạch lỗi. Mục tiêu của kiểm thử là PHÁT HIỆN LỖI (chứng minh sự có mặt của lỗi), chứ không thể chứng minh phần mềm hoàn toàn không có lỗi!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1575,
    questionText: 'Trong kỹ thuật kiểm thử phần mềm, Nguyên lý Pareto (Quy tắc 80/20) được phát biểu như thế nào để giúp tối ưu hóa nguồn lực tìm lỗi?',
    options: [
      'Khoảng 80% tổng số lỗi tìm thấy trong hệ thống thường tập trung ở khoảng 20% số lượng mô-đun chương trình.',
      'Khoảng 80% tổng chi phí dự án dành cho kiểm thử đơn vị và 20% còn lại dành cho kiểm thử tích hợp hệ thống.',
      'Khoảng 20% số ca kiểm thử hộp trắng ngẫu nhiên luôn đảm bảo phát hiện chính xác 80% lỗi yêu cầu nghiệp vụ.',
      'Khoảng 80% lỗi phần mềm phát sinh ở giai đoạn mã hóa và chỉ 20% phát sinh ở giai đoạn phân tích thiết kế.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 17-4-2026.docx):
Nguyên lý Pareto (80/20) trong kiểm thử chỉ ra rằng lỗi không phân bố đều mà thường tụ tập thành cụm: khoảng 80% lỗi phát sinh chỉ nằm trong khoảng 20% các mô-đun phức tạp/nhạy cảm nhất, giúp đội QA tập trung kiểm thử sâu vào các điểm nóng rủi ro cao.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1560,
    questionText: 'Lý do quan trọng nhất của việc tổ chức Nhóm kiểm thử phần mềm độc lập (Independent Test Group - ITG) thay vì để lập trình viên tự thực hiện toàn bộ kiểm thử là gì?',
    options: [
      'Để miễn trừ hoàn toàn trách nhiệm kiểm thử đơn vị và gỡ rối mã nguồn cho đội ngũ lập trình viên.',
      'Để nhóm kiểm thử thiết kế kịch bản thử nghiệm độc lập mà không cần tham chiếu tài liệu đặc tả SRS.',
      'Để tránh mâu thuẫn lợi ích và tâm lý chủ quan bảo vệ mã nguồn của người viết, giúp tìm lỗi khách quan hơn.',
      'Để chuyển giao hoàn toàn quyền nghiệm thu chấp nhận sản phẩm từ phía khách hàng sang bộ phận kỹ thuật.'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 17-4-2026.docx):
Người lập trình xây dựng nên chương trình thường có xu hướng tâm lý vô thức muốn chứng minh code mình chạy đúng hơn là "phá" để tìm lỗi. Nhóm kiểm thử độc lập (ITG) tách bạch lợi ích giữa việc xây dựng và việc đánh giá tìm lỗi (lưu ý: lập trình viên vẫn tự làm Unit Test và Debug, còn ITG đảm nhận kiểm thử tích hợp/hệ thống độc lập).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1545,
    questionText: 'Trong kỹ thuật Kiểm thử lớp tương đương (Equivalence Class Testing) ở bài giảng Kiểm thử hộp đen, sau khi đã xác định các lớp tương đương và chọn giá trị đại diện cho từng biến đầu vào, bước thứ ba kết hợp các giá trị đại diện thành ca kiểm thử sử dụng phép toán nào?',
    options: [
      'Phép hợp giải vị từ lô-gíc (Logical Resolution) trên tập tiên đề.',
      'Phép tích Đề-các (Cartesian Product) giữa các tập giá trị đại diện.',
      'Phép bao đóng bắc cầu (Transitive Closure) trên đồ thị luồng điều khiển.',
      'Phép chiếu quan hệ (Relational Projection) trên từ điển dữ liệu đầu vào.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Kiểm thử lớp tương đương - SE7 Kiểm thử):
3 bước thiết kế dữ liệu thử bằng phân lớp tương đương theo đúng bài giảng:
- Bước 1: Xác định các lớp tương đương hợp lệ và không hợp lệ cho từng điều kiện đầu vào (khoảng: 1 lớp lớn hơn, 1 lớp nhỏ hơn, n lớp hợp lệ; tập hợp: 1 lớp rỗng, 1 lớp quá nhiều, n lớp hợp lệ; ràng buộc: 1 lớp thỏa mãn, 1 lớp không thỏa mãn).
- Bước 2: Chọn các phần tử đại diện cho mỗi lớp tương đương.
- Bước 3: Kết hợp các giá trị đại diện bằng phép TÍCH ĐỀ-CÁC để tạo thành bộ dữ liệu kiểm thử đầy đủ.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1530,
    questionText: 'Trong nhóm các kỹ thuật Kiểm thử tĩnh (Static Testing - không thực thi chương trình), kỹ thuật "Thực thi hình thức" (Symbolic Execution) hoạt động theo nguyên lý nào?',
    options: [
      'Thực thi tệp nhị phân với hàng vạn bộ dữ liệu số thực sinh tự động theo phân phối xác suất ngẫu nhiên.',
      'Thay giá trị cụ thể của đầu vào bằng ký hiệu biểu tượng để tính biểu thức đại số và kiểm chứng logic nhánh.',
      'Theo dõi trực tiếp mức tiêu thụ bộ nhớ và thời gian phản hồi thực tế của tiến trình khi tăng tải đột biến.',
      'Đưa phiên bản thử nghiệm cho người dùng cuối vận hành thực tế để ghi nhận các hỏng hóc phát sinh.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Kiểm thử tĩnh - SE7 Kiểm thử):
4 kỹ thuật Kiểm thử tĩnh (không chạy mã nhị phân với dữ liệu thật) được nêu trong slide bài giảng gồm:
1. Thanh tra mã nguồn (Code inspection / review),
2. Chứng minh hình thức (Formal proof),
3. Thực thi hình thức (Symbolic execution): gán ký hiệu tượng trưng cho biến đầu vào để suy diễn biểu thức đại số dọc theo đường đi,
4. Đánh giá độ phức tạp tĩnh (McCabe, Nejmeh).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1515,
    questionText: 'Kỹ thuật Kiểm thử đột biến (Mutation Testing) cố tình cấy các thay đổi nhỏ vào chương trình để tạo ra các bản đột biến (mutants) nhằm mục đích chính là gì?',
    options: [
      'Tái cấu trúc lại các biểu thức điều kiện phức tạp nhằm giảm độ phức tạp Cyclomat của từng mô-đun chương trình.',
      'Đánh giá chất lượng và độ mạnh của chính bộ dữ liệu thử hiện có thông qua khả năng phát hiện các bản đột biến.',
      'Tạo ra các biến thể cấu hình sản phẩm khác nhau để triển khai thử nghiệm song song cho nhiều nhóm khách hàng.',
      'Kiểm tra khả năng tự động phục hồi dữ liệu giao dịch của hệ thống khi phần cứng máy chủ gặp sự cố ngắt đột ngột.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Kiểm thử đột biến - SE7 Kiểm thử):
Kiểm thử đột biến là kỹ thuật hộp trắng dùng để "kiểm thử lại chính bộ ca kiểm thử": nếu sửa nhẹ một toán tử trong code (tạo mutant) mà bộ dữ liệu thử hiện tại vẫn cho kết quả giống hệt bản gốc (không phát hiện sự khác biệt), chứng tỏ bộ dữ liệu thử hiện tại chưa đủ mạnh và cần bổ sung thêm ca kiểm thử mới.`
  },

  // ==================== MEDIUM ====================
  {
    difficulty: 'medium',
    difficultyRating: 1385,
    questionText: 'Theo chuẩn thuật ngữ trong bài giảng Kiểm thử phần mềm, mối quan hệ nhân – quả giữa Sai sót (Error), Lỗi (Fault / Defect) và Hỏng hóc (Failure) diễn ra theo trình tự nào?',
    options: [
      'Hỏng hóc khi vận hành dẫn tới Sai sót của người dùng, từ đó ghi nhận thành Lỗi trong tài liệu thiết kế.',
      'Sai sót của con người tạo ra Lỗi tiềm ẩn trong phần mềm; khi thực thi chạm điều kiện kích hoạt Lỗi sẽ gây Hỏng hóc.',
      'Lỗi tiềm ẩn trong mã nguồn luôn gây ra Hỏng hóc tức thời ngay cả khi nhánh lệnh chứa lỗi chưa từng thực thi.',
      'Sai sót là sự cố lúc chạy chương trình, Lỗi là nhầm lẫn tư duy của con người và Hỏng hóc là khiếm khuyết tĩnh trong mã.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Các khái niệm cơ bản - SE7 Kiểm thử):
Chuỗi nhân quả chuẩn cần thuộc lòng:
Con người nhầm lẫn / hiểu sai -> gọi là Sai sót (Error) -> để lại khiếm khuyết tĩnh bên trong mã nguồn/tài liệu -> gọi là Lỗi (Fault, Defect) -> khi chương trình thực thi chạm vào lỗi làm kết quả sai lệch với mong đợi -> biểu hiện ra ngoài thành Hỏng hóc (Failure).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1370,
    questionText: 'Trong hoạt động kiểm thử phần mềm, khái niệm "Phán xét kiểm thử" (Test Oracle) dùng để chỉ thành phần hoặc cơ chế nào?',
    options: [
      'Bộ công cụ tự động sinh dữ liệu đầu vào ngẫu nhiên theo miền giá trị biên và lớp tương đương của từng tham số hàm.',
      'Cơ chế (tự động hoặc thủ công bởi con người) đánh giá kết quả thực thi kiểm thử là đúng hay sai so với mong đợi.',
      'Trình phân tích mã tĩnh đo độ phức tạp cấu trúc chương trình và đếm số đường dẫn độc lập cơ sở trên đồ thị luồng.',
      'Thành phần giả lập mô-đun cấp dưới chưa hoàn thiện để trả về giá trị mô phỏng cố định trong kiểm thử tích hợp.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Các khái niệm: Phán xét kiểm thử - SE7 Kiểm thử):
Slide định nghĩa rõ thuật ngữ chuẩn của giáo trình: "Phán xét kiểm thử (test oracle)" là nguồn/cơ chế đánh giá kết quả thu được sau khi chạy dữ liệu thử xem đạt hay thất bại (có thể tự động hóa bằng chương trình kiểm tra hoặc đánh giá thủ công bởi con người dựa trên đặc tả).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1355,
    questionText: 'Khi so sánh Kiểm thử hộp đen (Black-box) và Kiểm thử hộp trắng (White-box) theo bài giảng Kiểm thử phần mềm, nhận định nào sau đây là ĐÚNG?',
    options: [
      'Hộp đen dựa vào mã nguồn nên tạo dữ liệu thử sau mã hóa; hộp trắng dựa vào đặc tả nên tạo dữ liệu thử trước mã hóa.',
      'Hộp đen dựa vào đặc tả nên tạo được dữ liệu thử trước mã hóa; hộp trắng dựa vào cấu trúc mã nên tạo sau mã hóa.',
      'Hộp trắng có chi phí thấp, dễ thực hiện hơn hộp đen và là kỹ thuật duy nhất dùng trong kiểm thử hợp thức hóa.',
      'Hộp đen chuyên kiểm tra độ phủ các nhánh lệnh nội bộ; hộp trắng chuyên kiểm tra thiếu sót chức năng người dùng.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Kiểm thử động: Hộp đen vs Hộp trắng - SE7 Kiểm thử):
Bảng đối chiếu trực tiếp từ bài giảng:
- Kiểm thử hộp đen (= kiểm thử chức năng): dựa vào đặc tả, tạo dữ liệu thử TRƯỚC khi mã hóa, dễ thực hiện, chi phí thấp hơn, phát hiện lỗi thiếu/sai chức năng đặc tả và giao diện.
- Kiểm thử hộp trắng (= kiểm thử cấu trúc): dựa vào cấu trúc mã nguồn bên trong, tạo dữ liệu thử SAU khi mã hóa, khó thực hiện và chi phí cao hơn, phát hiện sâu lỗi logic lập trình.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1340,
    questionText: 'Trong Kiểm thử tích hợp, vai trò của hai thành phần giả lập "Nút trám" (Stub) và "Trình điều khiển" (Driver) khác nhau như thế nào?',
    options: [
      'Nút trám giả lập mô-đun cấp trên gọi hàm đang thử; Trình điều khiển giả lập mô-đun cấp dưới chưa cài đặt xong.',
      'Trình điều khiển giả lập mô-đun cấp trên gọi thành phần đang thử; Nút trám mô phỏng thành phần cấp dưới bị gọi tới.',
      'Trình điều khiển dùng nhiều trong tích hợp từ trên xuống; Nút trám dùng nhiều trong tích hợp từ dưới lên.',
      'Cả Nút trám lẫn Trình điều khiển đều là sản phẩm bàn giao chính thức trong gói xuất phẩm phát hành cho khách hàng.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 17-4-2026.docx & Slide Kiểm thử tích hợp SE7):
- Trình điều khiển (Driver): đóng giả mô-đun gọi cấp trên (chương trình điều khiển tạo dữ liệu vào để kích hoạt mô-đun đang test) -> dùng nhiều trong tích hợp Từ dưới lên (Bottom-up).
- Nút trám (Stub): đóng giả mô-đun bị gọi cấp dưới chưa làm xong để trả về kết quả mô phỏng -> dùng nhiều trong tích hợp Từ trên xuống (Top-down).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1325,
    questionText: 'Thuận lợi lớn nhất và nhược điểm chính của chiến lược Kiểm thử tích hợp từ trên xuống (Top-down Integration) so với Từ dưới lên (Bottom-up) là gì?',
    options: [
      'Thuận lợi: phát hiện sớm lỗi kiến trúc và điều khiển mức cao; nhược điểm: tốn công viết nhiều nút trám (stubs).',
      'Thuận lợi: không cần viết nút trám giả lập mô-đun dưới; nhược điểm: phát hiện lỗi kiến trúc tổng thể rất muộn.',
      'Thuận lợi: kiểm thử ngay các mô-đun lá mức thấp với dữ liệu thật; nhược điểm: phải viết nhiều trình điều khiển (drivers).',
      'Thuận lợi: không phụ thuộc vào thiết kế kiến trúc hệ thống; nhược điểm: không áp dụng được kiểm thử hồi quy.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 17-4-2026.docx & Slide Chiến lược tích hợp SE7):
- Tích hợp từ trên xuống (Top-down): phát hiện SỚM lỗi kiến trúc và luồng điều khiển chính, nhưng tốn công viết nhiều Nút trám (Stubs).
- Tích hợp từ dưới lên (Bottom-up): ít/không tốn Nút trám (vì mô-đun lá đã có thật, chỉ viết Driver), nhưng xác định lỗi kiến trúc tổng thể TRỄ hơn.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1310,
    questionText: 'Trong kỹ thuật Kiểm thử giá trị biên (Boundary Value Analysis) của bài giảng Kiểm thử hộp đen, đối với một biến đầu vào nhận giá trị trong một đoạn liên tục và đối với một danh sách có thứ tự, cần ưu tiên chọn những giá trị nào?',
    options: [
      'Với đoạn: chỉ lấy duy nhất giá trị trung bình cộng nằm chính giữa đoạn; với danh sách: chỉ lấy phần tử nằm chính giữa.',
      'Với đoạn: lấy nhỏ nhất, kề trên nhỏ nhất, bình thường, kề dưới lớn nhất, lớn nhất; với danh sách: lấy đầu, thứ hai, kế cuối, cuối.',
      'Với đoạn: chỉ lấy hai giá trị không hợp lệ nằm hẳn bên ngoài biên trên và biên dưới; với danh sách: chỉ xét danh sách rỗng.',
      'Với đoạn và danh sách: sinh ngẫu nhiên các phần tử bất kỳ bên trong miền hợp lệ mà không cần kiểm tra các điểm ranh giới.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Kiểm thử giá trị biên - SE7 Kiểm thử):
Lỗi lập trình thường tập trung ở ranh giới miền đầu vào (nhầm < với <=, lệch chỉ số 1 đơn vị). Do đó slide hướng dẫn:
- Trên miền giá trị: chọn 5 mốc chuẩn (min, min+, bình thường, max-, max) hoặc mở rộng biên ± sai số nhỏ nhất.
- Trên cấu trúc danh sách/mảng: tập trung kiểm thử phần tử thứ nhất, thứ hai, kế cuối và phần tử cuối.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1295,
    questionText: 'Trong các kỹ thuật thiết kế ca kiểm thử sau đây, kỹ thuật nào KHÔNG thuộc nhóm Kiểm thử hộp đen (Black-box Testing)?',
    options: [
      'Kiểm thử điều kiện (Condition Testing).',
      'Phân tích giá trị biên (Boundary Value Analysis).',
      'Phân lớp tương đương (Equivalence Partitioning).',
      'Đồ thị nhân – quả (Cause-Effect Graphing).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 17-4-2026.docx & Slide SE7):
5 kỹ thuật hộp đen trong bài giảng gồm: Giá trị biên, Lớp tương đương, Kiểm thử ngẫu nhiên, Đồ thị nhân-quả và Kiểm thử cú pháp (cùng Chuyển đổi trạng thái, Đoán lỗi). Kiểm thử điều kiện (Condition Testing) đòi hỏi nhìn vào các biểu thức logic bên trong mã nguồn nên thuộc nhóm Kiểm thử hộp trắng!`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1280,
    questionText: 'Kiểm thử luồng dữ liệu (Data Flow Testing) trong kiểm thử hộp trắng lựa chọn các đường dẫn kiểm thử dựa trên tiêu chí nào?',
    options: [
      'Dựa trên tần suất tương tác thực tế của từng nhóm người dùng cuối trên các biểu mẫu nhập liệu giao diện hệ thống.',
      'Dựa trên vị trí biến được định nghĩa/gán giá trị (Definition) và vị trí biến được sử dụng (Use) dọc chương trình.',
      'Dựa trên sự phân hoạch miền dữ liệu đầu vào thành các lớp tương đương hợp lệ và không hợp lệ theo tài liệu đặc tả.',
      'Dựa trên số lượng vùng khép kín của đồ thị phẳng mà không xét tới trạng thái khởi tạo hay đọc ghi biến dữ liệu.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 17-4-2026.docx & Slide Đồ thị luồng dữ liệu SE7):
Kiểm thử luồng dữ liệu theo dõi cặp định nghĩa – sử dụng (Def-Use pairs) của biến trên đồ thị chương trình nhằm phát hiện các bất thường dữ liệu như biến dùng khi chưa khởi tạo, hoặc gán giá trị xong bị ghi đè mà không bao giờ dùng.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1265,
    questionText: 'Khi thực hiện Kiểm thử vòng lặp (Loop Testing), người kiểm thử cần tập trung thiết kế các kịch bản kiểm tra tại những trường hợp nào?',
    options: [
      'Chỉ kiểm tra một giá trị lần lặp trung bình cố định duy nhất để xác nhận thân vòng lặp không rơi vào lặp vô hạn.',
      'Kiểm tra các mốc biên số lần lặp: bỏ qua vòng lặp (0 lần), 1 lần, 2 lần, m lần trung gian và quanh biên tối đa (n-1, n, n+1).',
      'Chỉ kiểm tra giá trị trả về cuối cùng của hàm chứa vòng lặp bằng kỹ thuật đoán lỗi hộp đen mà không quan tâm số vòng lặp.',
      'Biến đổi toàn bộ cấu trúc vòng lặp sang hàm đệ quy tương đương trước khi chạy thử nhằm loại bỏ điều kiện dừng biên trên.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 17-4-2026.docx & Slide SE7):
Lỗi vòng lặp thường xảy ra ở điều kiện khởi đầu (0 lần lặp, 1 lần lặp) và điều kiện dừng biên trên (off-by-one tại n-1, n, n+1 lần lặp), do đó Loop Testing tập trung kiểm tra các mốc biên này.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1250,
    questionText: 'Hoạt động kiểm thử nào cố tình đẩy hệ thống vượt quá giới hạn tải thiết kế cực đại (về lưu lượng, bộ nhớ, giao dịch đồng thời) để đánh giá hành vi chịu đựng và khả năng phục hồi sau sự cố?',
    options: [
      'Kiểm thử hồi quy (Regression Testing).',
      'Kiểm thử khả dụng (Usability Testing).',
      'Kiểm thử áp lực / quá tải (Stress Testing).',
      'Kiểm thử khói (Smoke Testing).'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 17-4-2026.docx):
Stress Testing đẩy hệ thống vượt ngưỡng thiết kế bình thường để xem hệ thống suy giảm có kiểm soát (graceful degradation) hay sập đột ngột làm hỏng dữ liệu, cũng như kiểm tra khả năng tự khôi phục.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1235,
    questionText: 'Sự khác biệt chính giữa Kiểm thử Alpha (Alpha Testing) và Kiểm thử Beta (Beta Testing) trong giai đoạn kiểm thử chấp nhận là gì?',
    options: [
      'Alpha sử dụng kiểm thử hộp trắng thực hiện bởi lập trình viên; Beta sử dụng kiểm thử hộp đen bởi nhóm kiểm thử độc lập.',
      'Alpha thực hiện tại môi trường nhà phát triển có theo dõi; Beta thực hiện tại môi trường thực của khách hàng không giám sát.',
      'Alpha tiến hành trước khi thực hiện kiểm thử tích hợp mô-đun; Beta tiến hành song song ngay trong pha thiết kế kiến trúc.',
      'Alpha kiểm chứng tính đúng đắn hình thức bằng tiên đề toán học; Beta chỉ rà soát tài liệu hướng dẫn sử dụng trước bàn giao.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 17-4-2026.docx & Slide SE7 Quản lý dự án trang 43):
Cả Alpha và Beta đều dành cho người dùng/khách hàng đánh giá sản phẩm với dữ liệu thực, nhưng:
- Kiểm thử Alpha: thực hiện "trong xưởng" / môi trường có kiểm soát tại phía nhà phát triển.
- Kiểm thử Beta: phát hành cho người dùng cuối tự vận hành trên môi trường thực tế đa dạng bên ngoài để thu thập lỗi phát sinh trước khi phát hành chính thức.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1220,
    questionText: 'Kiểm thử khói (Smoke Testing) đóng vai trò gì trong quy trình tích hợp phần mềm liên tục?',
    options: [
      'Duyệt vét cạn toàn bộ tổ hợp các nhánh biểu thức điều kiện con bên trong từng hàm tính toán chi tiết của chương trình.',
      'Kiểm tra nhanh các chức năng cốt lõi ngay sau mỗi bản dựng mới để phát hiện sớm lỗi nghiêm trọng gây tê liệt hệ thống.',
      'Đánh giá khả năng chịu tải cực đại của máy chủ cơ sở dữ liệu khi số lượng kết nối vượt gấp nhiều lần giới hạn thiết kế.',
      'Đối chiếu toàn diện sản phẩm hoàn chỉnh với hợp đồng kinh tế để đại diện khách hàng ký biên bản nghiệm thu bàn giao.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 17-4-2026.docx):
Smoke Testing là lớp kiểm tra "sức khỏe bản build" nhanh và rộng trên các luồng chính yếu nhất: nếu bản build mới vướng lỗi nghiêm trọng (showstopper) không khởi chạy nổi chức năng cơ bản thì trả lại sửa ngay, tránh lãng phí thời gian chạy toàn bộ bộ test chi tiết.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1205,
    questionText: 'Thuộc tính thiết kế nào gây cản trở tiêu cực nhất đối với việc cô lập một mô-đun để thực hiện Kiểm thử đơn vị (Unit Testing) độc lập?',
    options: [
      'Tính gắn kết chức năng cao (High Cohesion).',
      'Tính đa hình hướng đối tượng (Polymorphism).',
      'Tính ghép nối chặt / liên kết cao (High Coupling).',
      'Tính che giấu thông tin nội bộ (Information Hiding).'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 17-4-2026.docx):
Khi một mô-đun có độ ghép nối cao (High Coupling), nó phụ thuộc chằng chịt vào nhiều mô-đun và biến toàn cục bên ngoài, khiến người kiểm thử phải tốn rất nhiều công sức xây dựng các Stub/Mock phức tạp mới chạy thử riêng lẻ mô-đun đó được.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1190,
    questionText: 'Trong quá trình Gỡ rối (Debugging), kỹ thuật xuất phát từ đúng vị trí phát hiện triệu chứng hỏng hóc rồi dò ngược lại luồng lệnh và trạng thái biến trước đó để tìm nguyên nhân gốc được gọi là gì?',
    options: [
      'Vét cạn bộ nhớ (Brute force).',
      'Dò vết ngược (Backtracking).',
      'Phân tích giá trị biên (Boundary analysis).',
      'Kiểm thử hồi quy (Regression testing).'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 17-4-2026.docx):
3 chiến lược gỡ rối kinh điển gồm: Brute force (in log/dump bộ nhớ hàng loạt), Backtracking (dò vết ngược từ điểm xuất hiện lỗi ngược lên các câu lệnh trước đó — rất hiệu quả cho chương trình vừa và nhỏ), và Cause elimination (đặt giả thuyết và phân hoạch nhị phân để loại trừ dần nguyên nhân).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1175,
    questionText: 'Khi kết thúc viết mã cho một mô-đun, hoạt động Duyệt / Thanh tra mã nguồn tĩnh (Code Walkthrough / Inspection) mang lại lợi ích trực tiếp nào?',
    options: [
      'Tự động tạo bộ ca kiểm thử chấp nhận hệ thống dựa trên hành vi chạy thực tế của chương trình.',
      'Phát hiện trực tiếp nhiều lỗi logic và vi phạm chuẩn lập trình ngay trên mã nguồn trước khi chạy kiểm thử động.',
      'Chứng minh bằng thực nghiệm rằng chương trình đạt độ phủ tất cả các lộ trình trên đồ thị luồng điều khiển.',
      'Thay thế hoàn toàn nhu cầu thực hiện kiểm thử tích hợp giữa các phân hệ và kiểm thử hợp thức hóa.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 17-4-2026.docx & Slide Kiểm thử tĩnh SE7):
Thanh tra mã nguồn (Code Inspection / Review) thuộc nhóm kiểm thử tĩnh, cho phép phát hiện trực tiếp chính vị trí lỗi (Fault) trong code (thay vì chỉ thấy triệu chứng Failure rồi phải mất công Debug như kiểm thử động), tiết kiệm đáng kể chi phí sửa lỗi.`
  },

  // ==================== EASY ====================
  {
    difficulty: 'easy',
    difficultyRating: 1050,
    questionText: 'Sự khác biệt cơ bản giữa Kiểm thử (Testing) và Gỡ rối / Gỡ lỗi (Debugging) là gì?',
    options: [
      'Kiểm thử xác định vị trí dòng lệnh sai và sửa mã nguồn; Gỡ rối thiết kế bộ dữ liệu thử từ tài liệu SRS.',
      'Kiểm thử nhằm phát hiện sự tồn tại của lỗi; Gỡ rối xác định nguyên nhân, định vị lỗi trong mã nguồn và sửa lỗi.',
      'Kiểm thử chỉ tiến hành tĩnh không chạy chương trình; Gỡ rối chỉ do đại diện khách hàng thực hiện lúc nghiệm thu.',
      'Kiểm thử chứng minh phần mềm sạch lỗi tuyệt đối; Gỡ rối đánh giá mức độ hài lòng của người dùng về giao diện.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 17-4-2026.docx & Slide SE7 trang đầu):
Slide bài giảng nhấn mạnh "Kiểm thử ≠ Gỡ rối (debug)":
- Kiểm thử (Testing): thực hiện để PHÁT HIỆN lỗi (cho thấy chương trình có hỏng hóc).
- Gỡ rối (Debugging): tiến hành sau khi kiểm thử báo lỗi nhằm xác định bản chất nguyên nhân, định vị dòng mã gây lỗi và sửa chữa nó.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1025,
    questionText: 'Theo định nghĩa chuẩn trong bài giảng, một "Ca kiểm thử" (Test Case) hoàn chỉnh bắt buộc bao gồm những thành phần cốt lõi nào?',
    options: [
      'Tập dữ liệu thử đầu vào, điều kiện thực thi và kết quả đầu ra mong đợi tương ứng.',
      'Mã nguồn của hàm cần kiểm tra, trình biên dịch sử dụng và thời gian sửa lỗi dự kiến.',
      'Sơ đồ luồng điều khiển, độ phức tạp Cyclomat và danh sách biến cục bộ của mô-đun.',
      'Dữ liệu đầu vào sinh ngẫu nhiên và nhật ký lỗi hệ điều hành không cần kết quả kỳ vọng.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Các khái niệm cơ bản - SE7 Kiểm thử):
Một Ca kiểm thử (Test case) = Tập dữ liệu thử (test data) + Điều kiện/môi trường thực thi + Kết quả mong đợi (expected result — để đối chiếu với kết quả thực tế qua phán xét kiểm thử).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1000,
    questionText: 'Mục đích cốt lõi của hoạt động Kiểm thử hồi quy (Regression Testing) là gì?',
    options: [
      'Thẩm định xem các màn hình giao diện mới thiết kế có thân thiện với người dùng cuối hay không.',
      'Đảm bảo các chỉnh sửa, nâng cấp mới không làm phát sinh lỗi ở những chức năng cũ vốn đang chạy đúng.',
      'Đo lường ngưỡng chịu tải tối đa của hạ tầng mạng trước khi triển khai hệ thống lên môi trường thật.',
      'Xác định nguyên nhân gốc rễ và sửa trực tiếp dòng lệnh gây hỏng hóc vừa phát hiện ở kiểm thử đơn vị.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 17-4-2026.docx & Slide Kiểm thử hồi quy SE7):
Khi phần mềm được sửa đổi hoặc thêm tính năng mới, hiệu ứng phụ rất dễ làm hỏng các phần đang chạy ổn định trước đó. Kiểm thử hồi quy chạy lại các bộ dữ liệu thử đã lưu để bảo đảm không có sự "thụt lùi" chất lượng.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 975,
    questionText: 'Hoạt động Kiểm thử chấp nhận (Acceptance Testing) ở cuối quá trình phát triển trước khi nghiệm thu bàn giao được thực hiện chủ yếu bởi đối tượng nào?',
    options: [
      'Đội ngũ lập trình viên trực tiếp cài đặt các mô-đun.',
      'Người dùng cuối hoặc đại diện phía khách hàng đặt hàng.',
      'Nhóm thiết kế kiến trúc và cơ sở dữ liệu nội bộ.',
      'Bộ phận quản lý cấu hình và thư ký lưu trữ hồ sơ.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 17-4-2026.docx):
Kiểm thử chấp nhận (User Acceptance Testing - UAT) do chính khách hàng hoặc người dùng cuối chủ trì thực hiện nhằm xác nhận hệ thống đáp ứng yêu cầu nghiệp vụ và sẵn sàng đưa vào vận hành chính thức.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 950,
    questionText: 'Trong giai đoạn Kiểm thử đơn vị (Unit Testing), cách sử dụng kỹ thuật thiết kế ca kiểm thử nào mang lại hiệu quả kiểm tra cao nhất?',
    options: [
      'Chỉ áp dụng duy nhất kỹ thuật hộp đen dựa trên tài liệu yêu cầu tổng thể của người sử dụng cuối.',
      'Kết hợp kiểm thử hộp đen theo đặc tả mô-đun với kiểm thử hộp trắng và tĩnh trên cấu trúc nội bộ mô-đun.',
      'Bỏ qua kiểm thử riêng từng mô-đun để ghép toàn bộ hệ thống lại rồi kiểm tra một lần duy nhất.',
      'Chỉ sử dụng công cụ đo hiệu năng chịu tải mạng mà không cần đối chiếu với thiết kế chi tiết mô-đun.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 17-4-2026.docx & Slide Kiểm thử đơn vị SE7):
Slide Kiểm thử đơn vị nêu rõ: kiểm thử từng mô-đun dựa trên tài liệu thiết kế, kết hợp kiểm thử hộp đen (đảm bảo đúng chức năng giao diện mô-đun) cùng kiểm thử hộp trắng và kiểm thử tĩnh (đảm bảo bao phủ các nhánh lệnh bên trong mô-đun).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1165,
    questionText: 'Kỹ thuật Kiểm thử điều kiện (Condition Testing) trong nhóm kiểm thử hộp trắng thiết kế các kịch bản kiểm thử nhằm mục đích chính là gì?',
    options: [
      'Chỉ đo thời gian tải trang giao diện người dùng dưới điều kiện mạng tốc độ chậm.',
      'Tập trung kiểm tra tính đúng đắn của các biểu thức điều kiện logic (đơn và kết hợp) bên trong mô-đun.',
      'Kiểm tra sự tương thích của bộ cài đặt phần mềm trên nhiều độ phân giải màn hình khác nhau.',
      'Xác nhận sự hài lòng của khách hàng đối với quy trình đào tạo chuyển giao cuối dự án.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 17-4-2026.docx & Slide SE7):
Condition Testing là kỹ thuật kiểm thử cấu trúc điều khiển hộp trắng tập trung kiểm tra các điều kiện đơn và biểu thức logic kết hợp (AND, OR, NOT, toán tử quan hệ) trong mô-đun để phát hiện lỗi sai toán tử hoặc sai nhánh chân lý.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1085,
    questionText: 'Theo quan điểm kinh điển của Glenford Myers trong bài giảng Kiểm thử phần mềm, mục đích đúng đắn của việc thực thi kiểm thử là gì?',
    options: [
      'Thực hiện chương trình với mục đích tìm ra lỗi (một ca kiểm thử tốt là ca kiểm thử phát hiện được lỗi chưa biết).',
      'Thực hiện chương trình với dữ liệu dễ nhất nhằm chứng minh trước khách hàng rằng phần mềm không có lỗi nào.',
      'Chỉnh sửa lại tài liệu đặc tả yêu cầu sao cho khớp với những hành vi chạy sai hiện tại của mã nguồn.',
      'Thay thế hoàn toàn giai đoạn phân tích yêu cầu và thiết kế kiến trúc trong vòng đời phát triển phần mềm.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Khái niệm kiểm thử - Myers 1979 - SE7 Kiểm thử):
Định nghĩa nổi tiếng của Myers được nhấn mạnh đầu bài giảng: Kiểm thử là quá trình thực hiện chương trình với ý định **tìm ra lỗi**; một ca kiểm thử thành công là ca kiểm thử làm bộc lộ được lỗi tiềm ẩn chứ không phải ca chạy êm xuôi không tìm thấy gì.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1070,
    questionText: 'Hai hình thức kiểm thử lớn là "Kiểm thử tĩnh" (Static testing) và "Kiểm thử động" (Dynamic testing) khác nhau cơ bản ở điểm nào?',
    options: [
      'Kiểm thử tĩnh rà soát mã nguồn, tài liệu không chạy chương trình; Kiểm thử động thực thi chương trình với dữ liệu thử.',
      'Kiểm thử tĩnh chỉ áp dụng cho trang thông tin tĩnh; Kiểm thử động chỉ áp dụng cho hệ thống điều khiển thời gian thực.',
      'Kiểm thử tĩnh do người dùng cuối thực hiện sau bàn giao; Kiểm thử động chỉ thực hiện trước khi bắt đầu giai đoạn mã hóa.',
      'Kiểm thử tĩnh bắt buộc biên dịch và chạy tệp nhị phân trên máy chủ; Kiểm thử động chỉ đọc đặc tả yêu cầu trên văn bản.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Phân loại kiểm thử: Tĩnh vs Động - SE7 Kiểm thử):
Tiêu chí phân biệt cốt lõi là **có thực thi chương trình hay không**:
- Kiểm thử tĩnh: không chạy mã thực thi (thanh tra mã nguồn, xem xét tài liệu, chứng minh hình thức, thực thi hình thức).
- Kiểm thử động: cho chương trình chạy thực tế với bộ dữ liệu thử đầu vào (gồm hộp đen và hộp trắng).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1055,
    questionText: 'Kiểm thử hộp trắng (White-box / Glass-box Testing) đòi hỏi người kiểm thử tập trung vào khía cạnh nào của phần mềm?',
    options: [
      'Bố cục màu sắc và tính thẩm mỹ của màn hình giới thiệu sản phẩm.',
      'Cấu trúc mã nguồn, các nhánh điều kiện logic và luồng điều khiển bên trong chương trình.',
      'Chiến lược định giá thương mại và kênh phân phối sản phẩm ra thị trường.',
      'Chỉ xét hành vi đầu vào – đầu ra bên ngoài mà hoàn toàn không nhìn vào mã nguồn.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 17-4-2026.docx & Slide SE7):
Kiểm thử hộp trắng (kiểm thử cấu trúc / hộp thủy tinh) dựa trực tiếp vào cấu trúc thiết kế chi tiết và mã nguồn nội bộ của mô-đun để thiết kế các ca kiểm thử bao phủ các câu lệnh, nhánh điều kiện và đường dẫn logic.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1040,
    questionText: 'Phương pháp Kiểm thử hộp đen (Black-box Testing) tập trung phát hiện những nhóm lỗi nào của hệ thống phần mềm?',
    options: [
      'Các biến cục bộ khai báo dư thừa hoặc nhánh mã chết không bao giờ chạy tới bên trong thân hàm.',
      'Chức năng bị thiếu hoặc sai đặc tả, lỗi giao diện, lỗi cấu trúc dữ liệu ngoài hoặc hiệu năng.',
      'Số đường dẫn độc lập cơ sở trên đồ thị luồng điều khiển vượt quá giới hạn khuyến nghị của McCabe.',
      'Sự vi phạm quy chuẩn đặt tên biến cục bộ và quy tắc trình bày chú thích bên trong tệp mã nguồn.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 17-4-2026.docx & Slide SE7):
Kiểm thử hộp đen (kiểm thử chức năng) coi chương trình như hộp kín không nhìn mã nguồn, đối chiếu đầu vào – đầu ra với tài liệu đặc tả để tìm các lỗi chức năng thiếu/sai, lỗi giao diện tương tác, lỗi dữ liệu vào/ra và hiệu năng.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1015,
    questionText: 'Phương pháp thiết kế ca kiểm thử hộp đen "Phân vùng tương đương" (Equivalence Partitioning) dựa trên nguyên lý cơ bản nào?',
    options: [
      'Thử nghiệm vét cạn lần lượt từng giá trị đơn lẻ trong toàn bộ miền xác định của tất cả các tham số đầu vào.',
      'Chia miền đầu vào thành các lớp tương đương về xử lý logic để chọn đại diện mỗi lớp giúp giảm số ca kiểm thử.',
      'Xây dựng đồ thị luồng điều khiển từ mã nguồn chi tiết rồi đếm số đỉnh điều kiện rẽ nhánh bên trong thủ tục.',
      'Tạo ra các bản chương trình đột biến bằng cách sửa toán tử số học nhằm đánh giá độ mạnh của bộ kiểm thử.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 17-4-2026.docx & Slide Lớp tương đương SE7):
Phân vùng tương đương chia không gian dữ liệu đầu vào thành các miền con (lớp hợp lệ và lớp không hợp lệ) mà mọi phần tử trong cùng một lớp được kỳ vọng xử lý giống nhau, nhờ đó giảm mạnh số lượng test case cần chạy mà vẫn bao phủ tốt.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 990,
    questionText: 'Trong Kiểm thử đơn vị (Unit Testing), bộ mã phụ trợ gọi là "Giàn giáo" (Scaffolding) dùng để chạy thử một mô-đun cô lập bao gồm hai thành phần nào?',
    options: [
      'Sơ đồ trường hợp sử dụng (Use Case) và Sơ đồ luồng dữ liệu (DFD).',
      'Trình điều khiển (Drivers) và Mô-đun giả lập / Nút trám (Stubs).',
      'Giao diện người dùng (Frontend) và Hệ quản trị cơ sở dữ liệu (DBMS).',
      'Trình soạn thảo văn bản (Editor) và Công cụ quản lý phiên bản (Git).'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 17-4-2026.docx & Slide SE7):
Một mô-đun đơn lẻ thường không tự chạy độc lập được nên cần bộ Giàn giáo (Scaffolding) gồm: Driver (đóng vai chương trình gọi truyền tham số vào mô-đun đang test) và Stub (đóng vai mô-đun con cấp dưới trả về kết quả giả lập).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 965,
    questionText: 'Trong Kiểm thử hộp đen, kỹ thuật "Đồ thị nhân – quả" (Cause-Effect Graphing) hỗ trợ người kiểm thử giải quyết vấn đề gì?',
    options: [
      'Đếm số lượng câu lệnh gán và cấu trúc vòng lặp bên trong mã nguồn để ước lượng độ phức tạp tĩnh của mô-đun.',
      'Biểu diễn quan hệ logic giữa tổ hợp các điều kiện đầu vào (nhân) và hành động đầu ra (quả) qua bảng quyết định.',
      'Đo lường dung lượng bộ nhớ vật lý tối đa mà hệ quản trị cơ sở dữ liệu chiếm dụng khi chịu tải giao dịch cao.',
      'Tự động phát hiện và sửa chữa các lỗi cú pháp trong chương trình nguồn trước khi đưa qua trình biên dịch mã.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Đồ thị nhân – quả - SE7 Kiểm thử):
Khi đặc tả có nhiều điều kiện đầu vào ràng buộc/kết hợp với nhau cùng quyết định kết quả đầu ra (mà phân lớp tương đương hay giá trị biên xét riêng từng biến dễ bỏ sót tổ hợp), kỹ thuật Đồ thị nhân – quả mô hình hóa quan hệ logic giữa Nguyên nhân (input conditions) và Kết quả (output actions) rồi chuyển thành Bảng quyết định để sinh ca kiểm thử chặt chẽ.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 940,
    questionText: 'Trình tự chuẩn của bốn cấp độ kiểm thử phần mềm đi từ phạm vi thành phần nhỏ nhất đến phạm vi nghiệm thu toàn cục là gì?',
    options: [
      'Kiểm thử đơn vị → Kiểm thử tích hợp → Kiểm thử hệ thống (hợp thức hóa) → Kiểm thử chấp nhận.',
      'Kiểm thử chấp nhận → Kiểm thử hệ thống → Kiểm thử tích hợp → Kiểm thử đơn vị.',
      'Kiểm thử tích hợp → Kiểm thử chấp nhận → Kiểm thử đơn vị → Kiểm thử hệ thống.',
      'Kiểm thử hệ thống → Kiểm thử đơn vị → Kiểm thử chấp nhận → Kiểm thử tích hợp.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Các hoạt động / Chiến lược kiểm thử - SE7 Kiểm thử):
Quy trình kiểm thử tiến triển từ trong ra ngoài: (1) Kiểm thử đơn vị từng mô-đun -> (2) Kiểm thử tích hợp ghép nối các mô-đun -> (3) Kiểm thử hệ thống / hợp thức hóa toàn bộ phần mềm -> (4) Kiểm thử chấp nhận cùng khách hàng trước bàn giao.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 920,
    questionText: 'Tại sao việc xây dựng các kịch bản kiểm thử phần mềm cần dựa chặt chẽ trên các tài liệu thiết kế hệ thống?',
    options: [
      'Thiết kế cung cấp cấu trúc thành phần, giao diện, điểm kiểm soát và luồng dữ liệu làm cơ sở lập kịch bản bao phủ cao.',
      'Kiểm thử phần mềm chỉ đánh giá hình thức trình bày của sơ đồ thiết kế chứ không thực thi chương trình với dữ liệu thật.',
      'Tài liệu thiết kế tự động loại bỏ hoàn toàn mọi lỗi cú pháp và lỗi kiểu dữ liệu bên trong trình biên dịch ngôn ngữ.',
      'Khi dự án đã hoàn thành tài liệu thiết kế kiến trúc thì không cần đối chiếu kết quả kiểm thử với tài liệu yêu cầu SRS.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT - Ảnh Đợt 2 & Slide Mô hình chữ V / SE7):
Tài liệu thiết kế kiến trúc và thiết kế chi tiết cung cấp cấu trúc giao tiếp liên mô-đun, điều kiện biên dữ liệu và các nhánh xử lý cốt lõi, giúp người kiểm thử thiết kế ca kiểm thử tích hợp và đơn vị có tính bao phủ và khả năng bắt lỗi cao.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 905,
    questionText: 'Kỹ thuật thiết kế ca kiểm thử hộp đen "Đoán lỗi" (Error Guessing) chủ yếu dựa trên cơ sở nào?',
    options: [
      'Dựa trên kinh nghiệm và trực giác của người kiểm thử về những trường hợp đặc biệt mà lập trình viên hay mắc lỗi nhất.',
      'Dựa trên việc chứng minh hệ tiên đề đại số hình thức cho toàn bộ các lớp đối tượng trong hệ thống.',
      'Dựa trên việc tính toán số cạnh trừ số đỉnh cộng hai trên đồ thị luồng điều khiển của hàm.',
      'Dựa trên công cụ sinh số ngẫu nhiên thuần túy không cần bất kỳ hiểu biết nào về nghiệp vụ hay lập trình.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 17-4-2026.docx):
Error Guessing là kỹ thuật bổ trợ hộp đen vận dụng kinh nghiệm thực chiến của Tester để liệt kê các tình huống "nhạy cảm" hay gây sập chương trình (như chuỗi rỗng, giá trị 0, số âm, ký tự đặc biệt, nhấp đúp liên tiếp...) rồi viết ca kiểm thử tấn công trực tiếp vào đó.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 890,
    questionText: 'Trong thực tế dự án phần mềm, tiêu chí nào sau đây thường được sử dụng hợp lý để quyết định thời điểm dừng kiểm thử?',
    options: [
      'Chỉ dừng khi đã chứng minh thực nghiệm tuyệt đối 100% phần mềm không còn bất kỳ lỗi ẩn nào với mọi tổ hợp đầu vào.',
      'Khi đạt mục tiêu độ bao phủ đề ra, tỷ lệ phát hiện lỗi mới giảm dưới ngưỡng chấp nhận hoặc chạm giới hạn lịch trình.',
      'Dừng ngay lập tức sau khi thực thi thành công duy nhất ca kiểm thử đầu tiên trên màn hình chính mà không gặp sự cố.',
      'Duy trì kiểm thử vô thời hạn cho tới khi viết lại toàn bộ mã nguồn sang ngôn ngữ lập trình thế hệ mới hơn.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Khó khăn & Quản lý kiểm thử - SE7):
Vì không thể kiểm thử vét cạn để bảo đảm sạch lỗi 100%, dự án xác định điều kiện dừng thực tế dựa trên độ bao phủ ca kiểm thử/yêu cầu đạt chuẩn, các lỗi nghiêm trọng đã được khắc phục, tốc độ tìm lỗi mới hội tụ thấp dưới ngưỡng cho phép và cân đối ngân sách/thời hạn.`
  }
];
