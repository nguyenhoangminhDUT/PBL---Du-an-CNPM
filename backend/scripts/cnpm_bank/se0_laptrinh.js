// Chuyên đề SE0: Lập trình và Ngôn ngữ lập trình (Bám sát 100% Slide SE5-Laptrinh.pdf - TS. Lê Thị Mỹ Hạnh)
module.exports = [
  // ==================== HARD ====================
  {
    difficulty: 'hard',
    difficultyRating: 1620,
    questionText: 'Trong các ngôn ngữ lập trình định kiểu có hỗ trợ tính đa hình, khi viết hàm áp dụng cho các mảng có số phần tử khác nhau, việc kiểm tra kiểu mảng và số phần tử của mảng được thực hiện vào thời điểm nào?',
    options: [
      'Cả kiểu mảng và số phần tử của mảng đều được kiểm tra khi biên dịch.',
      'Kiểu mảng được kiểm tra khi biên dịch, số phần tử của mảng được kiểm tra khi thực thi.',
      'Kiểu mảng được kiểm tra khi thực thi, số phần tử của mảng được kiểm tra khi biên dịch.',
      'Cả kiểu mảng và số phần tử của mảng đều chỉ được kiểm tra khi thực thi.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Đa hình - SE5 Lập trình, trang 7-8):
Một trong các tình huống đa hình điển hình là viết một hàm dùng chung cho các mảng có kích thước (số phần tử) khác nhau.
✅ Giải thích đáp án đúng: Kiểu dữ liệu phần tử của mảng là cố định nên trình biên dịch kiểm tra tĩnh ngay khi biên dịch (compile-time), còn kích thước/số phần tử thực tế truyền vào chỉ xác định và kiểm tra khi thực thi chương trình (run-time).
⚠️ Phân biệt các phương án nhiễu: Nếu kiểm tra số phần tử cứng ngay lúc biên dịch thì hàm sẽ mất tính đa hình (chỉ nhận được mảng có đúng một kích thước cố định).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1600,
    questionText: 'Theo bài giảng Lập trình và ngôn ngữ lập trình, phát biểu nào sau đây là SAI khi nói về nguyên tắc mô-đun hóa chương trình?',
    options: [
      'Mỗi mô-đun gồm hai phần tách biệt là phần giao diện và phần thân.',
      'Phần thân chứa nội dung cài đặt cục bộ và được che giấu đối với các mô-đun khác.',
      'Các mô-đun nên ưu tiên sử dụng biến toàn cục để trao đổi dữ liệu nhanh hơn qua phần giao diện.',
      'Khi thay đổi phần thân của một mô-đun thì ít ảnh hưởng hoặc không ảnh hưởng đến các mô-đun khác.'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức giáo trình (Slide Mô-đun hóa - SE5 Lập trình, trang 10-11):
Một mô-đun gồm 2 phần: Phần giao diện (giao tiếp với bên ngoài hoặc mô-đun khác) và Phần thân (cục bộ đối với mô-đun, che giấu đối với mô-đun khác).
✅ Giải thích đáp án đúng (phát biểu SAI): Slide trang 11 khẳng định rõ quy tắc cốt lõi: "Các mô-đun chỉ trao đổi dữ liệu qua phần giao diện, KHÔNG sử dụng biến toàn cục". Dùng biến toàn cục gây ghép nối chung làm hỏng tính độc lập của mô-đun.
⚠️ Phân biệt các phương án nhiễu: Cả 3 nhận định còn lại đều là nguyên văn đặc trưng đúng của thiết kế hướng mô-đun.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1580,
    questionText: 'Khái niệm "hợp giải" (resolution) nhằm tìm kiếm giá trị của các biến sao cho biểu thức có giá trị đúng là cơ chế cốt lõi của phương pháp lập trình nào?',
    options: [
      'Lập trình thủ tục (Procedural programming).',
      'Lập trình hướng đối tượng (Object-oriented programming).',
      'Lập trình hàm (Functional programming).',
      'Lập trình lô-gíc (Logic programming).'
    ],
    correctAnswerIndex: 3,
    explanation: `💡 Kiến thức giáo trình (Slide Lập trình lô-gíc - SE5 Lập trình, trang 16):
4 phương pháp lập trình cơ bản có cơ chế tính toán khác hẳn nhau:
- Thủ tục: chuỗi câu lệnh điều khiển có cấu trúc (Fortran, Ada, Pascal, C).
- Hướng đối tượng: đối tượng, lớp, đóng gói, thừa kế, đa hình (Smalltalk, C++, Java, Delphi).
- Hàm: tính toán giá trị biểu thức dựa trên tham số, thao tác trên danh sách (LISP, Scheme).
- Lô-gíc: thực hiện các biểu thức lô-gíc dựa trên khái niệm hợp giải (resolution) (Prolog).
✅ Giải thích đáp án đúng: Hợp giải (resolution) là cơ chế suy diễn đặc trưng của lập trình lô-gíc (ứng dụng trong hệ chuyên gia và xử lý ngôn ngữ tự nhiên).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1560,
    questionText: 'Khi xây dựng một hàm có thể áp dụng cho nhiều kiểu dữ liệu khác nhau trong ngôn ngữ định kiểu, cách tiếp cận nào sau đây KHÔNG thuộc các cơ chế đa hình nêu trong giáo trình?',
    options: [
      'Xây dựng nhiều phiên bản của hàm tương ứng với từng kiểu dữ liệu khác nhau.',
      'Xây dựng một phiên bản hàm duy nhất sử dụng cơ chế template (C++) hoặc generic (Java).',
      'Sử dụng quan hệ kiểu con và lớp con trong ngôn ngữ lập trình hướng đối tượng.',
      'Khai báo mọi dữ liệu dưới dạng biến toàn cục không kiểu để bỏ qua bước biên dịch.'
    ],
    correctAnswerIndex: 3,
    explanation: `💡 Kiến thức giáo trình (Slide Đa hình - SE5 Lập trình, trang 8):
Để áp dụng hàm cho các kiểu dữ liệu khác nhau mà vẫn giữ tính chặt chẽ của hệ thống kiểu, giáo trình nêu đúng 3 hướng:
1. Xây dựng nhiều phiên bản của hàm tương ứng với các kiểu khác nhau (nạp chồng hàm - overloading).
2. Chỉ xây dựng một phiên bản của hàm, xử lý khác nhau khi thực thi thông qua template (C++) hoặc generic (Java).
3. Sử dụng kiểu con / lớp con (đa hình trong ngôn ngữ lập trình hướng đối tượng).
✅ Giải thích đáp án đúng: Dùng biến toàn cục không kiểu vừa vi phạm hệ thống kiểu vừa vi phạm nguyên tắc mô-đun hóa.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1540,
    questionText: 'Phát biểu nào sau đây là ĐÚNG theo giáo trình về việc thiết lập và áp dụng phong cách lập trình (programming style) trong dự án phần mềm?',
    options: [
      'Phong cách lập trình do từng lập trình viên tự đặt ra tùy theo sở thích cá nhân.',
      'Phong cách lập trình do tổ chức, doanh nghiệp hoặc dự án đặt ra thành các luật và quy ước chung.',
      'Phong cách lập trình khuyến khích dùng nhiều lệnh goto, break, continue để rút ngắn mã nguồn.',
      'Phong cách lập trình chỉ ảnh hưởng đến tốc độ thực thi của mã máy, không ảnh hưởng đến bảo trì.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Phong cách lập trình - SE5 Lập trình, trang 20-21):
Giáo trình nhấn mạnh nguyên văn: "Phong cách lập trình không do lập trình viên tự đặt ra mà do tổ chức/doanh nghiệp/dự án đặt ra" dưới dạng các luật lập trình và các quy ước lập trình.
✅ Giải thích đáp án đúng: Quy ước thống nhất giúp mã nguồn dễ hiểu, dễ kiểm thử, dễ bảo trì và ít lỗi khi làm việc nhóm.
⚠️ Phân biệt các phương án nhiễu: Giáo trình yêu cầu hạn chế sử dụng các cấu trúc làm rối luồng điều khiển như break, continue, goto.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1520,
    questionText: 'Trong trường hợp khách hàng yêu cầu tự đảm nhận việc bảo trì sản phẩm phần mềm sau khi bàn giao, yếu tố nào cần được đặc biệt lưu ý khi chọn ngôn ngữ lập trình?',
    options: [
      'Chọn ngôn ngữ bậc thấp như Assembly để tối ưu tối đa tốc độ xử lý của vi xử lý.',
      'Chọn ngôn ngữ theo yêu cầu và khả năng nắm bắt công nghệ bảo trì của phía khách hàng.',
      'Luôn chọn ngôn ngữ lập trình lô-gíc Prolog vì hỗ trợ suy diễn tự động.',
      'Chọn ngôn ngữ mới nhất trên thị trường bất kể chất lượng trình biên dịch hiện tại.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Chọn NNLT - SE5 Lập trình, trang 18-19):
Khi lựa chọn ngôn ngữ lập trình cần xét 6 yếu tố: (1) Yêu cầu của khách hàng (đặc biệt khi khách hàng tự bảo trì sản phẩm), (2) Chất lượng chương trình dịch, (3) Công cụ hỗ trợ lập trình và bảo trì, (4) Kinh nghiệm của lập trình viên, (5) Yêu cầu tính khả chuyển (portability), (6) Lĩnh vực ứng dụng.
✅ Giải thích đáp án đúng: Khi khách hàng tự bảo trì sản phẩm sau chuyển giao, ngôn ngữ lập trình phải phù hợp với yêu cầu và năng lực đội ngũ kỹ thuật của khách hàng.`
  },

  // ==================== MEDIUM ====================
  {
    difficulty: 'medium',
    difficultyRating: 1360,
    questionText: 'Ưu điểm cốt lõi của các ngôn ngữ định kiểu (typed languages) như C, C++, Java trong công nghệ phần mềm là gì?',
    options: [
      'Cho phép kiểm tra tĩnh tính tương thích kiểu và phát hiện sớm lỗi kiểu trước khi thực thi.',
      'Cho phép phát hiện tự động toàn bộ lỗi thuật toán và sai lệch nghiệp vụ ngay khi biên dịch.',
      'Giúp mã nguồn thực thi trực tiếp trên phần cứng đích mà không cần trình biên dịch trung gian.',
      'Cho phép bỏ qua giai đoạn đặc tả giao diện mô-đun và kiểm thử đơn vị trong dự án phần mềm.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Kiểu - SE5 Lập trình, trang 4-5):
Kiểm tra kiểu đảm bảo một toán tử hoặc hàm chỉ áp dụng cho những toán hạng/tham số có kiểu cho phép. Ngôn ngữ định kiểu (C, Java, C++...) có hệ thống kiểu cho phép kiểm tra tĩnh (static checking) mà không cần thực thi chương trình.
✅ Giải thích đáp án đúng: Phát hiện sớm các lỗi liên quan đến kiểu ngay ở khâu biên dịch trước khi chạy chương trình.
⚠️ Phân biệt các phương án nhiễu: Kiểm tra kiểu tĩnh không thể phát hiện các lỗi logic thuật toán hay sai lệch đặc tả nghiệp vụ.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1340,
    questionText: 'Trong lịch sử công nghệ phần mềm, khái niệm mô-đun hóa xuất hiện vào thập niên nào và khái niệm "mô-đun" tương ứng với thành phần nào trong lập trình cấu trúc và lập trình hướng đối tượng?',
    options: [
      'Những năm 1950; trong lập trình cấu trúc là tệp văn bản, trong hướng đối tượng là gói thư viện.',
      'Những năm 1970; trong lập trình cấu trúc là hàm, trong hướng đối tượng là lớp hoặc phương thức.',
      'Những năm 1990; trong lập trình cấu trúc là biến toàn cục, trong hướng đối tượng là hàm tự do.',
      'Những năm 1960; trong cả hai phương pháp lập trình thì mô-đun chỉ tương ứng với câu lệnh điều kiện.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Mô-đun hóa - SE5 Lập trình, trang 9 & 11):
- Mô-đun hóa xuất hiện vào những năm 1970 và đóng vai trò quan trọng để tạo ra phần mềm chất lượng.
- Trong ngôn ngữ lập trình cấu trúc: mô-đun = hàm (hoặc thủ tục).
- Trong ngôn ngữ lập trình hướng đối tượng: mô-đun = lớp / phương thức.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1320,
    questionText: 'Phương pháp lập trình nào phù hợp trực tiếp nhất khi cài đặt một bản thiết kế được xây dựng theo phương pháp thiết kế hướng chức năng?',
    options: [
      'Lập trình thủ tục có cấu trúc (Fortran, Ada, Pascal, C).',
      'Lập trình lô-gíc dựa trên hợp giải vị từ (Prolog).',
      'Lập trình hàm thao tác trên danh sách (LISP, Scheme).',
      'Lập trình hướng đối tượng thuần túy (Smalltalk, Java).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Lập trình thủ tục - SE5 Lập trình, trang 13):
Lập trình thủ tục (lập trình có cấu trúc) phân rã chương trình thành các thủ tục/hàm thực hiện từng chức năng xử lý, do đó tương ứng trực tiếp và tự nhiên nhất với Thiết kế hướng chức năng (các ngôn ngữ đại diện: Fortran, Ada, Pascal, C).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1300,
    questionText: 'Cặp ngôn ngữ lập trình nào sau đây là đại diện điển hình của phương pháp lập trình hàm (Functional programming)?',
    options: [
      'Fortran và Pascal.',
      'Smalltalk và Delphi.',
      'LISP và Scheme.',
      'Ada và Prolog.'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức giáo trình (Slide Lập trình hàm - SE5 Lập trình, trang 15):
Lập trình hàm tính toán các biểu thức dựa trên giá trị của tham số, mạnh về thao tác trên danh sách (list), ứng dụng trong lĩnh vực tính toán và trí tuệ nhân tạo. Hai ngôn ngữ đại diện nêu trong bài giảng là LISP và Scheme.
⚠️ Phân biệt các phương án nhiễu: Fortran, Pascal, Ada thuộc lập trình thủ tục; Smalltalk, Delphi thuộc lập trình hướng đối tượng; Prolog thuộc lập trình lô-gíc.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1280,
    questionText: 'Theo bài giảng, cách ghép nối nào giữa "Lĩnh vực ứng dụng" và "Ngôn ngữ lập trình tiêu biểu" là ĐÚNG?',
    options: [
      'Hệ thống nhúng: Prolog; Hệ chuyên gia: Assembly; Website: Fortran.',
      'Hệ thống nhúng: C, Assembly; Hệ chuyên gia: Prolog; Ứng dụng mạng: Java, .NET.',
      'Hệ thống nhúng: PHP, ASP; Hệ thống quản lý: Prolog; Hệ chuyên gia: VB.',
      'Hệ thống quản lý: Assembly; Ứng dụng mạng: Fortran; Website: Ada.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Chọn NNLT - SE5 Lập trình, trang 19):
Giáo trình liệt kê sự phù hợp theo lĩnh vực ứng dụng:
- Hệ thống nhúng: C, Assembly...
- Hệ thống quản lý: .NET, VB, C++...
- Hệ chuyên gia: Prolog
- Mạng: Java, .NET...
- Website: PHP, ASP...
Và kết luận quan trọng: "Không tồn tại ngôn ngữ đa năng cho mọi ứng dụng".`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1260,
    questionText: 'Trong các ngôn ngữ lập trình định kiểu chặt chẽ, tại sao hệ thống kiểu vẫn cần hỗ trợ tính đa hình (polymorphism)?',
    options: [
      'Để trình biên dịch tự động chuyển kiểm tra kiểu tĩnh sang kiểm tra động hoàn toàn khi chạy.',
      'Để hệ thống kiểu vừa giữ được tính chặt chẽ dễ kiểm tra, vừa có tính mềm dẻo khi sử dụng.',
      'Để bắt buộc người lập trình viết riêng từng hàm độc lập cho mỗi kiểu dữ liệu nguyên thủy.',
      'Để cho phép các mô-đun chia sẻ dữ liệu trực tiếp qua biến toàn cục không cần khai báo kiểu.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Đa hình - SE5 Lập trình, trang 6):
Hệ thống kiểu chặt chẽ giúp dễ kiểm tra và phát hiện lỗi sớm, nhưng nếu quá cứng nhắc sẽ gây bất tiện khi viết các hàm tổng quát. Do đó hệ thống kiểu cần có tính mềm dẻo trong sử dụng thông qua tính đa hình.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1240,
    questionText: 'Năm khái niệm cơ bản làm nền tảng cho phương pháp lập trình hướng đối tượng được nêu trong bài giảng là gì?',
    options: [
      'Thủ tục, hàm, biến toàn cục, con trỏ và nhãn nhảy.',
      'Đối tượng, lớp, đóng gói, thừa kế và đa hình.',
      'Biểu thức, danh sách, đệ quy, hàm bậc cao và hợp giải.',
      'Tiến trình, luồng dữ liệu, kho dữ liệu, tác nhân và sự kiện.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Lập trình hướng đối tượng - SE5 Lập trình, trang 14):
5 khái niệm cơ bản của lập trình hướng đối tượng (xu hướng phát triển của các NNLT hiện đại như Smalltalk, C++, Java, Delphi) gồm: Đối tượng, Lớp, Đóng gói, Thừa kế và Đa hình.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1220,
    questionText: 'Nhóm ngôn ngữ nào sau đây đều thuộc nhóm ngôn ngữ lập trình hướng đối tượng theo phân loại trong giáo trình?',
    options: [
      'Fortran, Ada, Pascal, C.',
      'Smalltalk, C++, Java, Delphi.',
      'LISP, Scheme, Prolog, C.',
      'Assembly, Fortran, Prolog, HTML.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Lập trình hướng đối tượng - SE5 Lập trình, trang 14):
Giáo trình nêu rõ 4 ngôn ngữ đại diện của lập trình hướng đối tượng là Smalltalk, C++, Java và Delphi (trong khi Fortran, Ada, Pascal, C là các ngôn ngữ lập trình thủ tục).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1200,
    questionText: 'Khi cân nhắc yếu tố "tính khả chuyển" (portability) để lựa chọn ngôn ngữ lập trình cho dự án, tiêu chí nào đang được xem xét?',
    options: [
      'Khả năng chương trình thực hiện được trên nhiều hệ máy tính và nền tảng (platform) khác nhau.',
      'Khả năng tự động dịch tài liệu hướng dẫn sử dụng sang nhiều ngôn ngữ tự nhiên khác nhau.',
      'Khả năng cho phép nhiều lập trình viên sửa đổi cùng một dòng mã nguồn tại cùng một thời điểm.',
      'Khả năng chuyển đổi tự động từ cơ sở dữ liệu quan hệ sang hệ chuyên gia suy diễn.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Chọn NNLT - SE5 Lập trình, trang 19):
Yêu cầu tính khả chuyển (portability) khi chọn ngôn ngữ lập trình là khả năng phần mềm có thể biên dịch và thực hiện trên nhiều máy tính / nền tảng hệ điều hành (platform) khác nhau.`
  },

  // ==================== EASY ====================
  {
    difficulty: 'easy',
    difficultyRating: 1050,
    questionText: 'Theo bài giảng, một lập trình viên tốt cần viết ra chương trình đạt được ba phẩm chất cốt lõi nào?',
    options: [
      'Ngắn gọn nhất, dùng nhiều kỹ xảo phức tạp và không cần chú thích.',
      'Đúng đắn, dễ hiểu và dễ bảo trì.',
      'Chạy nhanh nhất, dùng ít biến nhất và viết trên một tệp duy nhất.',
      'Có giao diện bắt mắt, nhiều chức năng phụ và bảo mật phần cứng.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Lập trình - SE5 Lập trình, trang 2):
Một lập trình viên tốt cần nắm vững nguyên tắc lập trình và kinh nghiệm để viết chương trình đạt 3 tiêu chuẩn cốt lõi: Đúng đắn, Dễ hiểu và Dễ bảo trì.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1020,
    questionText: 'Mặc dù có nhiều phương pháp và ngôn ngữ lập trình khác nhau, điểm chung của các ngôn ngữ lập trình là hướng tới ba đặc tính nào?',
    options: [
      'Dễ diễn đạt, dễ hiểu và dễ thực thi trên máy tính.',
      'Miễn phí bản quyền, chạy không cần biên dịch và tự động sửa lỗi.',
      'Chỉ dùng ký hiệu toán học, không phụ thuộc phần cứng và đa luồng.',
      'Không cần khai báo kiểu, không cần chú thích và hỗ trợ đồ họa.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Ngôn ngữ lập trình - SE5 Lập trình, trang 3):
Điểm chung của các ngôn ngữ lập trình (NNLT) là hướng tới 3 tiêu chí: dễ diễn đạt (cho người viết), dễ hiểu (cho người đọc/bảo trì) và dễ thực thi trên máy tính (qua trình dịch).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 990,
    questionText: 'Trong quá trình phát triển phần mềm, giai đoạn lập trình (coding) có ý nghĩa chính là gì?',
    options: [
      'Xây dựng không gian giải pháp kiến trúc cho vấn đề thực tế.',
      'Xây dựng một hệ thống thực hiện được dựa vào tài liệu thiết kế.',
      'Nhận biết vấn đề thực tế và thu thập các yêu cầu của người dùng.',
      'Thẩm định sự hài lòng của khách hàng sau khi bàn giao sản phẩm.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT & Slide SE2 trang 11):
- Đặc tả / Phân tích yêu cầu: nhận biết vấn đề, xác định bài toán thực tế (WHAT).
- Thiết kế: xây dựng không gian giải pháp cho vấn đề (HOW ở mức cấu trúc logic).
- Lập trình (Mã hóa): cài đặt các thiết kế bằng ngôn ngữ lập trình để tạo ra hệ thống chương trình thực hiện được.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 960,
    questionText: 'Nguyên tắc nào sau đây thuộc quy ước trình bày phong cách lập trình tốt trong giáo trình?',
    options: [
      'Đặt tên biến rút gọn tối đa bằng một ký tự để giảm dung lượng tệp mã nguồn lưu trữ.',
      'Đặt tên gợi nhớ, trình bày rõ ràng, chú thích đầy đủ và hạn chế lệnh goto, break.',
      'Gộp nhiều câu lệnh xử lý trên cùng một dòng để rút ngắn chiều dài thân chương trình.',
      'Dùng lệnh nhảy goto thay cho cấu trúc lặp để kiểm soát trực tiếp luồng thực thi hàm.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Phong cách lập trình - SE5 Lập trình, trang 21):
4 nguyên tắc thực hành phong cách lập trình tốt gồm: (1) Đặt tên có ý nghĩa, gợi nhớ; (2) Trình bày rõ ràng, dễ hiểu; (3) Chú thích đầy đủ, dễ đọc; (4) Hạn chế sử dụng cấu trúc khó hiểu như break, continue, goto.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 940,
    questionText: 'Trong quy trình TDD (Test-Driven Development), bước "Refactor" có ý nghĩa gì?',
    options: [
      'Viết đoạn mã cài đặt tối thiểu vừa đủ để vượt qua ca kiểm thử đơn vị mới tạo.',
      'Tái cấu trúc mã nguồn cho sạch và tối ưu hơn mà không làm thay đổi hành vi bên ngoài.',
      'Loại bỏ các ca kiểm thử đơn vị cũ bị thất bại sau khi bổ sung chức năng nghiệp vụ mới.',
      'Thiết kế bổ sung bộ ca kiểm thử hộp đen mới trước khi bắt đầu viết mã nguồn chức năng.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Ngân hàng đề kiểm tra CNPM DUT - 6-3-2026.docx):
Chu trình TDD gồm 3 bước lặp ngắn Red -> Green -> Refactor: viết test trước (Red), viết code vừa đủ vượt qua test (Green), sau đó tái cấu trúc (Refactor) để làm sạch mã nguồn, tối ưu thiết kế bên trong mà vẫn giữ nguyên hành vi đúng đắn của phần mềm.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1180,
    questionText: 'Theo bài giảng Lập trình và ngôn ngữ lập trình, sáu yếu tố chính cần xem xét khi lựa chọn ngôn ngữ lập trình cho một dự án phần mềm gồm những gì?',
    options: [
      'Yêu cầu khách hàng, chất lượng trình dịch, công cụ hỗ trợ, kinh nghiệm lập trình viên, tính khả chuyển và lĩnh vực ứng dụng.',
      'Giá thành máy tính cá nhân, dung lượng ổ cứng, tốc độ mạng nội bộ, số lượng phòng ban, tuổi lập trình viên và tên dự án.',
      'Số lượng biến toàn cục, số lượng nhãn nhảy goto, độ dài tên hàm, màu sắc trình soạn thảo, phông chữ và kích cỡ màn hình.',
      'Chỉ xét duy nhất mức độ phổ biến trên bảng xếp hạng trực tuyến mà không phụ thuộc vào lĩnh vực ứng dụng hay khách hàng.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Chọn NNLT - SE5 Lập trình, trang 18-19):
Khi quyết định chọn ngôn ngữ lập trình cho dự án cần cân nhắc tổng thể 6 yếu tố: (1) Yêu cầu của khách hàng, (2) Chất lượng chương trình dịch, (3) Các công cụ hỗ trợ lập trình và bảo trì, (4) Kinh nghiệm của đội ngũ lập trình viên, (5) Yêu cầu tính khả chuyển (portability), và (6) Lĩnh vực ứng dụng thực tế.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1080,
    questionText: 'Mục đích cơ bản của cơ chế "Kiểm tra kiểu" (Type checking) trong các ngôn ngữ lập trình là gì?',
    options: [
      'Đảm bảo một toán tử hoặc hàm chỉ được áp dụng cho những toán hạng và tham số có kiểu dữ liệu cho phép.',
      'Tự động sắp xếp toàn bộ các biến dữ liệu trong chương trình theo thứ tự bảng chữ cái lúc biên dịch.',
      'Đo lường tốc độ truyền dữ liệu trên đường truyền mạng giữa máy khách và máy chủ cơ sở dữ liệu.',
      'Thay thế hoàn toàn việc viết tài liệu đặc tả yêu cầu phần mềm của nhóm phân tích viên nghiệp vụ.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Kiểu - SE5 Lập trình, trang 4):
Kiểu dữ liệu xác định tập giá trị và tập phép toán áp dụng trên đó. Kiểm tra kiểu (Type checking) bảo đảm mỗi toán tử hoặc hàm chỉ thao tác trên đúng các toán hạng/tham số có kiểu hợp lệ, ngăn ngừa lỗi dữ liệu vô nghĩa.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1065,
    questionText: 'Theo nguyên tắc mô-đun hóa trong bài giảng, cấu trúc của mỗi mô-đun phần mềm được chia thành hai phần cơ bản nào?',
    options: [
      'Phần biến toàn cục chia sẻ chung và phần hằng số cấu hình toàn hệ thống.',
      'Phần giao diện (giao tiếp bên ngoài) và phần thân (cài đặt cục bộ che giấu).',
      'Phần đặc tả yêu cầu người dùng và phần kịch bản kiểm thử chấp nhận hệ thống.',
      'Phần trình biên dịch mã nguồn tĩnh và phần thư viện liên kết động lúc chạy.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Mô-đun hóa - SE5 Lập trình, trang 10):
Mỗi mô-đun luôn gồm 2 phần rõ rệt:
- Phần giao diện (Interface): đặc tả những gì mô-đun cung cấp/yêu cầu để giao tiếp với bên ngoài hoặc các mô-đun khác.
- Phần thân (Body): chứa chi tiết cài đặt cục bộ bên trong và được che giấu đối với các mô-đun khác.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1040,
    questionText: 'Việc phân chia chương trình lớn thành các mô-đun độc lập (mô-đun hóa) mang lại lợi ích trực tiếp nào sau đây?',
    options: [
      'Giúp nhiều người phát triển song song, dễ hiểu, dễ kiểm thử riêng và cô lập thay đổi khi bảo trì.',
      'Buộc toàn bộ lập trình viên làm việc tuần tự từng người một trên cùng một tệp mã nguồn duy nhất.',
      'Tăng cường sự chia sẻ trực tiếp qua biến toàn cục giữa tất cả các hàm xử lý trong chương trình.',
      'Cho phép thực thi trực tiếp mã nguồn bậc cao trên phần cứng mà không cần qua bước biên dịch mã.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Mô-đun hóa - SE5 Lập trình, trang 9-11):
Mô-đun hóa chia bài toán lớn thành các phần nhỏ độc lập giao tiếp qua giao diện rõ ràng, giúp chia việc cho nhóm cùng làm, dễ đọc hiểu, kiểm thử từng mô-đun, tái sử dụng và khi sửa phần thân một mô-đun ít ảnh hưởng tới mô-đun khác.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1010,
    questionText: 'Nhóm ngôn ngữ lập trình nào sau đây đều là đại diện tiêu biểu của phương pháp Lập trình thủ tục (Procedural programming)?',
    options: [
      'Fortran, Ada, Pascal và C.',
      'Smalltalk, Java, Delphi và Prolog.',
      'LISP, Scheme, Prolog và HTML.',
      'Prolog, SQL, CSS và Smalltalk.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Lập trình thủ tục - SE5 Lập trình, trang 13):
Lập trình thủ tục (lập trình có cấu trúc) tổ chức chương trình thành chuỗi các câu lệnh điều khiển có cấu trúc và các thủ tục/hàm; 4 ngôn ngữ đại diện tiêu biểu nêu trực tiếp trên slide là Fortran, Ada, Pascal và C.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 980,
    questionText: 'Ngôn ngữ lập trình Prolog là đại diện điển hình của phương pháp lập trình nào và thường ứng dụng mạnh trong lĩnh vực nào?',
    options: [
      'Lập trình thủ tục; chuyên viết trình điều khiển phần cứng bậc thấp.',
      'Lập trình lô-gíc; ứng dụng trong hệ chuyên gia và xử lý ngôn ngữ tự nhiên.',
      'Lập trình hướng đối tượng; chuyên thiết kế bảng tính văn phòng cá nhân.',
      'Lập trình hợp ngữ; chuyên quản lý cấp phát thanh ghi vi xử lý nhúng.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Lập trình lô-gíc - SE5 Lập trình, trang 16):
Prolog là ngôn ngữ tiêu biểu nhất của Lập trình lô-gíc (dựa trên biểu thức logic và cơ chế hợp giải - resolution), rất phù hợp cho các bài toán suy diễn tri thức như Hệ chuyên gia (Expert systems) và Xử lý ngôn ngữ tự nhiên.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 955,
    questionText: 'Phương pháp lập trình nào xem việc tính toán là sự định giá các biểu thức toán học dựa trên tham số và thao tác mạnh trên cấu trúc danh sách (list)?',
    options: [
      'Lập trình hàm (Functional programming).',
      'Lập trình hợp ngữ máy tính (Assembly).',
      'Lập trình thủ tục tuần tự (Procedural).',
      'Lập trình điều khiển thiết bị ngoại vi.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Lập trình hàm - SE5 Lập trình, trang 15):
Lập trình hàm (Functional programming — đại diện LISP, Scheme) xây dựng chương trình dựa trên định nghĩa và tính giá trị các biểu thức hàm theo tham số đầu vào, thao tác mạnh trên danh sách (list) và hạn chế phép gán làm thay đổi trạng thái biến.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 930,
    questionText: 'Nhận định tổng kết nào sau đây là ĐÚNG theo bài giảng khi nói về việc lựa chọn ngôn ngữ lập trình cho các dự án phần mềm?',
    options: [
      'Luôn tồn tại một ngôn ngữ lập trình đa năng duy nhất tối ưu cho mọi loại ứng dụng phần mềm.',
      'Không tồn tại một ngôn ngữ lập trình đa năng nào phù hợp tối ưu cho tất cả mọi lĩnh vực ứng dụng.',
      'Mọi dự án phần mềm hiện nay đều bắt buộc viết hoàn toàn bằng hợp ngữ Assembly để chạy nhanh nhất.',
      'Ngôn ngữ lập trình được chọn hoàn toàn ngẫu nhiên không liên quan đến công cụ hay khả năng bảo trì.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Chọn NNLT - SE5 Lập trình, trang 19):
Mỗi lĩnh vực ứng dụng có đặc thù riêng (nhúng dùng C/Assembly, hệ chuyên gia dùng Prolog, mạng/quản lý dùng Java/.NET, web dùng PHP/ASP...). Slide 19 kết luận rõ: "Không tồn tại ngôn ngữ đa năng cho mọi ứng dụng".`
  },
  {
    difficulty: 'easy',
    difficultyRating: 915,
    questionText: 'Trong quy ước về phong cách lập trình tốt, vì sao giáo trình khuyến cáo hạn chế sử dụng các lệnh nhảy như goto, break, continue tùy tiện?',
    options: [
      'Vì các lệnh này làm rối luồng điều khiển, khiến mã nguồn khó hiểu, khó kiểm thử và dễ sinh lỗi.',
      'Vì các trình biên dịch ngôn ngữ định kiểu hiện đại không còn hỗ trợ biên dịch từ khóa break, goto.',
      'Vì việc sử dụng lệnh nhảy luôn làm kích thước vùng nhớ dữ liệu tĩnh tăng gấp đôi khi chạy hàm.',
      'Vì các cấu trúc điều khiển này làm mất khả năng biên dịch chương trình sang hệ điều hành khác.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Phong cách lập trình - SE5 Lập trình, trang 21):
Lập trình có cấu trúc khuyến khích mỗi khối lệnh có một điểm vào và một điểm ra rõ ràng; lạm dụng goto, break, continue làm đứt gãy luồng điều khiển tự nhiên, gây khó khăn khi đọc hiểu, chứng minh tính đúng đắn và bảo trì mã nguồn.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 900,
    questionText: 'Theo bài giảng, bốn phương pháp lập trình cơ bản làm nền tảng cho các ngôn ngữ lập trình bao gồm những phương pháp nào?',
    options: [
      'Lập trình thủ tục, Lập trình hướng đối tượng, Lập trình hàm và Lập trình lô-gíc.',
      'Lập trình thác nước, Lập trình xoắn ốc, Lập trình chữ V và Lập trình nguyên mẫu.',
      'Lập trình hộp đen, Lập trình hộp trắng, Lập trình hồi quy và Lập trình đột biến.',
      'Lập trình tuần tự, Lập trình phân lớp, Lập trình kho lưu trữ và Lập trình khách – chủ.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Các phương pháp lập trình - SE5 Lập trình, trang 12-16):
Bài giảng phân loại rõ 4 phương pháp lập trình chính: (1) Lập trình thủ tục, (2) Lập trình hướng đối tượng, (3) Lập trình hàm, và (4) Lập trình lô-gíc.`
  }
];
