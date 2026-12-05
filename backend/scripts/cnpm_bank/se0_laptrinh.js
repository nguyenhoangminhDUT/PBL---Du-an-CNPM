// Chuyên đề SE0: Lập trình, Hệ thống kiểu & Các phương pháp lập trình (Slide SE5-Laptrinh.pdf - TS. Lê Thị Mỹ Hạnh)
module.exports = [
  // ==================== HARD ====================
  {
    difficulty: 'hard',
    difficultyRating: 1620,
    questionText: 'Trong các ngôn ngữ lập trình có hỗ trợ tính đa hình (Polymorphism), khi viết một hàm xử lý mảng có kích thước khác nhau (ví dụ: hàm tính tổng mảng số nguyên có độ dài bất kỳ), thời điểm kiểm tra kiểu và kích thước mảng diễn ra như thế nào?',
    options: [
      'Cả kiểu phần tử của mảng và số lượng phần tử đều được kiểm tra tĩnh lúc biên dịch (Compile-time).',
      'Kiểu dữ liệu của mảng được kiểm tra lúc biên dịch (Compile-time), còn số lượng phần tử thực tế được kiểm tra lúc thực thi (Run-time).',
      'Kiểu dữ liệu của mảng được kiểm tra lúc thực thi (Run-time), còn số lượng phần tử cố định lúc biên dịch.',
      'Cả kiểu phần tử lẫn kích thước mảng đều bị bỏ qua không kiểm tra để tăng tốc độ chạy.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Lập trình - Đa hình mảng):
Trong ngôn ngữ định kiểu tĩnh (như C/C++, Java), một hàm đa hình nhận mảng có độ dài khác nhau vẫn đảm bảo an toàn kiểu cho phần tử mảng ngay khi dịch, nhưng độ dài mảng truyền vào chỉ biết khi chạy.
✅ Đáp án đúng: Kiểu mảng kiểm tra lúc biên dịch (Compile-time), còn số phần tử/kích thước thực tế kiểm tra lúc thực thi (Run-time).
⚠️ Lưu ý tránh bẫy: Đừng nhầm với kiểm tra tĩnh hoàn toàn (vì kích thước mảng động truyền vào hàm thay đổi theo từng lời gọi lúc chạy).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1600,
    questionText: 'Theo bài giảng Lập trình trong Công nghệ phần mềm, cơ chế suy diễn cốt lõi của ngôn ngữ lập trình Lô-gíc (tiêu biểu là Prolog) hoạt động dựa trên nguyên lý nào và phù hợp nhất cho miền ứng dụng nào?',
    options: [
      'Đánh giá hàm đệ quy trên danh sách (List evaluation) — dùng cho lập trình nhúng thời gian thực.',
      'Thừa kế đa cấp và đóng gói trạng thái đối tượng — dùng cho phần mềm quản lý tài chính.',
      'Phép hợp giải (Resolution) trên các biểu thức/mệnh đề lô-gíc — dùng cho Hệ chuyên gia (Expert Systems) và Xử lý ngôn ngữ tự nhiên (NLP).',
      'Biến đổi tuần tự trạng thái bộ nhớ thông qua biến toàn cục — dùng cho hệ điều hành.'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 phương pháp lập trình):
• Lập trình Thủ tục (Fortran, Pascal, C): chuỗi lệnh tuần tự, khớp thiết kế hướng chức năng.
• Lập trình Hướng đối tượng (Smalltalk, C++, Java, Delphi): lớp, đối tượng, đóng gói, kế thừa, đa hình.
• Lập trình Hàm (LISP, Scheme): tính toán biểu thức hàm và danh sách (List).
• Lập trình Lô-gíc (Prolog): biểu diễn tri thức bằng sự kiện & luật logic, suy diễn tự động bằng phép Hợp giải (Resolution).
✅ Đáp án đúng: Phép hợp giải (Resolution) — chuyên dùng cho Hệ chuyên gia và Xử lý ngôn ngữ tự nhiên (NLP).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1580,
    questionText: 'Khi thiết kế mô-đun hóa chương trình (xuất hiện từ thập niên 1970), nguyên tắc che giấu thông tin và giao tiếp chuẩn giữa các mô-đun quy định điều gì?',
    options: [
      'Các mô-đun giao tiếp nhanh nhất thông qua một tập biến toàn cục (Global variables) dùng chung và ẩn phần giao diện.',
      'Mỗi mô-đun gồm Phần giao diện (tiếp xúc bên ngoài) và Phần thân (cục bộ, ẩn thông tin); các mô-đun CHỈ giao tiếp qua giao diện và tuyệt đối không dùng biến toàn cục.',
      'Phần thân của mô-đun phải công khai toàn bộ cấu trúc dữ liệu nội bộ để các mô-đun khác dễ kiểm tra lỗi.',
      'Trong lập trình cấu trúc thì mô-đun là Lớp (Class), còn trong lập trình hướng đối tượng thì mô-đun chỉ là Hàm tự do.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Mô-đun hóa chương trình):
1. Cấu trúc 1 mô-đun gồm 2 phần tách biệt:
   - Phần giao diện (Interface): khai báo những gì cung cấp ra bên ngoài.
   - Phần thân (Body/Implementation): cài đặt chi tiết cục bộ bên trong (che giấu thông tin - Information Hiding).
2. Quy tắc vàng: Chỉ giao tiếp qua giao diện, KHÔNG giao tiếp ngầm qua biến toàn cục (vì gây ghép nối chung Common Coupling rất khó bảo trì).
⚠️ Phân biệt thêm: Trong lập trình cấu trúc, mô-đun là Hàm/Thủ tục; trong OOP, mô-đun là Lớp/Đối tượng/Phương thức.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1560,
    questionText: 'Giả sử bạn cần xây dựng một hàm hoán vị `swap(a, b)` có thể làm việc với nhiều kiểu dữ liệu khác nhau (`int`, `float`, `Student`). Cách tiếp cận nào sau đây KHÔNG phải là cơ chế đa hình trên kiểu dữ liệu được nêu trong bài giảng?',
    options: [
      'Nạp chồng hàm (Function Overloading): viết nhiều phiên bản hàm cùng tên nhưng khác kiểu tham số.',
      'Sử dụng Khuôn mẫu hàm / Kiểu tổng quát (`template` trong C++ hoặc `generic` trong Java).',
      'Sử dụng cơ chế kế thừa Lớp cha – Lớp con / Kiểu con (Subtyping) trong lập trình hướng đối tượng.',
      'Ép toàn bộ dữ liệu về biến chuỗi toàn cục và dùng lệnh `goto` nhảy qua lại giữa các đoạn mã xử lý.'
    ],
    correctAnswerIndex: 3,
    explanation: `💡 Kiến thức cốt lõi (Slide Đa hình hàm nhiều kiểu dữ liệu):
Bài giảng chỉ rõ 3 kỹ thuật hiện thực hóa hàm làm việc trên nhiều kiểu dữ liệu:
1. Nạp chồng (Overloading): nhiều phiên bản hàm cho từng kiểu cụ thể.
2. Khuôn mẫu / Tổng quát hóa: \`template\` (C++) hoặc \`generic\` (Java).
3. Đa hình hướng đối tượng: dựa trên quan hệ kế thừa lớp con / kiểu con (Subtype polymorphism).
✅ Đáp án đúng (phương án KHÔNG phải): Dùng biến toàn cục và \`goto\` — đây là phản mẫu vi phạm nghiêm trọng phong cách lập trình và tính mô-đun.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1540,
    questionText: 'Một khách hàng doanh nghiệp đặt hàng xây dựng hệ thống quản lý nội bộ với điều kiện sau khi nghiệm thu, đội ngũ IT của chính khách hàng sẽ tự vận hành và bảo trì mã nguồn lâu dài. Tiêu chí nào cần được ưu tiên hàng đầu khi lựa chọn ngôn ngữ lập trình?',
    options: [
      'Chọn ngôn ngữ mới ra mắt có cú pháp ngắn gọn nhất dù đội IT khách hàng chưa từng biết.',
      'Chọn hợp ngữ (Assembly) để đạt tốc độ xử lý phần cứng tối đa.',
      'Ưu tiên yêu cầu của khách hàng và năng lực/kinh nghiệm của đội ngũ bảo trì phía khách hàng, kết hợp công cụ và nền tảng phù hợp miền quản lý.',
      'Luôn chọn Prolog vì mọi hệ thống quản lý đều là hệ chuyên gia.'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức cốt lõi (Slide Lựa chọn ngôn ngữ lập trình):
Không có ngôn ngữ lập trình vạn năng. Khi chọn NNLT cần xét 6 yếu tố:
(1) Yêu cầu của khách hàng (đặc biệt khi khách hàng tự bảo trì sau bàn giao!),
(2) Sự sẵn có của trình biên dịch & công cụ hỗ trợ (IDE/CASE),
(3) Kinh nghiệm của đội lập trình,
(4) Tính khả chuyển (Portability),
(5) Đặc thù miền ứng dụng (Nhúng: C/Assembly; Quản lý: .NET/VB/C++/Java; Hệ chuyên gia: Prolog; Web: PHP/ASP/JS...).
✅ Đáp án đúng: Ưu tiên yêu cầu & khả năng tự bảo trì của đội ngũ khách hàng cùng sự phù hợp với miền ứng dụng quản lý.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1520,
    questionText: 'So sánh giữa ngôn ngữ định kiểu tĩnh mạnh (như Java, C++) và ngôn ngữ không định kiểu tĩnh khi phát triển hệ thống phần mềm lớn, ưu điểm cốt lõi nhất của Hệ thống kiểu (Type System) là gì?',
    options: [
      'Cho phép trình biên dịch thực hiện kiểm tra tĩnh (Static checking) để phát hiện sớm hàng loạt lỗi không tương thích kiểu mà KHÔNG cần phải chạy chương trình.',
      'Giúp chương trình không bao giờ còn lỗi logic nghiệp vụ hoặc lỗi chia cho 0 lúc chạy.',
      'Làm giảm kích thước tệp mã nguồn xuống bằng 0 nhờ tự động sinh toàn bộ thuật toán.',
      'Cho phép bỏ qua hoàn toàn giai đoạn kiểm thử đơn vị (Unit Testing).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide Hệ thống kiểu & Kiểm tra kiểu):
Ngôn ngữ định kiểu (Typed languages như C, C++, Java) gắn kiểu xác định cho biến, tham số và biểu thức. Nhờ đó trình biên dịch thực hiện Kiểm tra tĩnh (Static type checking) ngay lúc dịch mã mà không cần thực thi chương trình, phát hiện sớm lỗi truyền sai kiểu với chi phí sửa lỗi cực thấp.
⚠️ Bẫy cần tránh: Kiểm tra kiểu tĩnh KHÔNG bắt được lỗi logic nghiệp vụ hoặc lỗi chia cho 0 phụ thuộc dữ liệu nhập lúc chạy.`
  },

  // ==================== MEDIUM ====================
  {
    difficulty: 'medium',
    difficultyRating: 1360,
    questionText: 'Hãy ghép nối ĐÚNG cặp "Miền ứng dụng phần mềm — Ngôn ngữ lập trình đặc thù phù hợp" theo bài giảng Công nghệ phần mềm:',
    options: [
      'Hệ thống nhúng: Prolog | Hệ chuyên gia AI: Assembly | Ứng dụng Web: Fortran',
      'Hệ thống nhúng: C / Assembly | Hệ chuyên gia: Prolog | Phần mềm mạng & đa nền tảng: Java / .NET',
      'Hệ thống nhúng: PHP | Quản lý nghiệp vụ: LISP | Hệ chuyên gia: Pascal',
      'Phần mềm khoa học kỹ thuật: HTML | Hệ điều hành: Scheme | Hệ chuyên gia: COBOL'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Lựa chọn ngôn ngữ theo lĩnh vực):
• Hệ thống nhúng / điều khiển phần cứng: C, Assembly.
• Hệ chuyên gia / Suy diễn tri thức: Prolog (hoặc LISP/Scheme cho AI).
• Ứng dụng mạng / phân tán / đa nền tảng: Java, .NET.
• Ứng dụng quản lý nghiệp vụ: .NET, VB, C++, Java.
• Ứng dụng Web: PHP, ASP.NET, Java/JS.
✅ Đáp án đúng: Nhúng (C/Assembly) — Hệ chuyên gia (Prolog) — Mạng (Java/.NET).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1340,
    questionText: 'Trong lịch sử các phương pháp lập trình, nhóm ngôn ngữ nào sau đây đại diện điển hình cho Phương pháp lập trình Hàm (Functional Programming)?',
    options: [
      'Fortran, Pascal, C, Ada',
      'Smalltalk, C++, Java, Delphi',
      'LISP, Scheme',
      'Prolog, SQL'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 phương pháp lập trình - nhớ nhanh 4 nhóm đại diện hay hỏi thi):
1. Thủ tục / Cấu trúc: Fortran, Ada, Pascal, C.
2. Hướng đối tượng (OOP): Smalltalk, C++, Java, Delphi.
3. Hàm (Functional): LISP, Scheme (xử lý biểu thức hàm, cấu trúc danh sách List, ứng dụng nhiều trong AI).
4. Lô-gíc (Logic): Prolog.
✅ Đáp án đúng: LISP, Scheme.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1320,
    questionText: 'Phát biểu nào sau đây phản ánh ĐÚNG quy tắc về Phong cách lập trình (Programming Style) trong môi trường Công nghệ phần mềm chuyên nghiệp?',
    options: [
      'Mỗi lập trình viên trong nhóm nên tự sáng tạo một quy tắc đặt tên và thụt lề riêng để thể hiện dấu ấn cá nhân.',
      'Phong cách lập trình do tổ chức, doanh nghiệp hoặc dự án quy định thống nhất nhằm giúp mã nguồn dễ đọc, dễ hiểu và dễ bảo trì cho cả tập thể.',
      'Càng dùng nhiều lệnh nhảy không điều kiện `goto`, `break`, `continue` lồng nhau thì cấu trúc chương trình càng sáng sủa.',
      'Không nên viết chú thích (comment) trong mã nguồn vì chú thích làm trình biên dịch chạy chậm hơn.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Phong cách lập trình):
- Phong cách lập trình KHÔNG phải sở thích tùy hứng cá nhân mà phải tuân theo chuẩn chung của tổ chức/doanh nghiệp/dự án (Coding Convention).
- Gồm: Đặt tên gợi nhớ có nghĩa, trình bày/thụt lề rõ cấu trúc, chú thích đầy đủ đúng chỗ, và HẠN CHẾ dùng \`goto, break, continue\` làm rối luồng điều khiển (khó kiểm thử & bảo trì).
⚠️ Lưu ý: Chú thích bị trình biên dịch bỏ qua nên hoàn toàn không làm chậm chương trình khi chạy.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1300,
    questionText: 'Nếu giai đoạn Thiết kế phần mềm được thực hiện theo chiến lược Thiết kế hướng chức năng (Function-oriented Design), phương pháp lập trình nào tương thích tự nhiên và trực tiếp nhất để chuyển đổi thiết kế sang mã nguồn?',
    options: [
      'Lập trình thủ tục / hướng cấu trúc (như C, Pascal, Ada).',
      'Lập trình lô-gíc thuần túy (Prolog).',
      'Chỉ có thể cài đặt bằng ngôn ngữ thuần hướng đối tượng Smalltalk.',
      'Ngôn ngữ đánh dấu văn bản HTML.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide Phương pháp lập trình thủ tục):
Thiết kế hướng chức năng phân rã hệ thống thành các chức năng/thủ tục con và luồng dữ liệu giữa chúng, do đó ánh xạ tự nhiên nhất sang các hàm/thủ tục trong Lập trình thủ tục/cấu trúc (Fortran, Ada, Pascal, C). Ngược lại, Thiết kế hướng đối tượng ánh xạ tự nhiên sang các ngôn ngữ OOP (Smalltalk, C++, Java, Delphi).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1280,
    questionText: 'Sự khác biệt về đơn vị mô-đun hóa giữa Lập trình hướng cấu trúc (Structured Programming) và Lập trình hướng đối tượng (OOP) là gì?',
    options: [
      'Lập trình cấu trúc không có khái niệm mô-đun, chỉ OOP mới có mô-đun.',
      'Trong lập trình cấu trúc đơn vị mô-đun chủ yếu là Hàm/Thủ tục, còn trong OOP đơn vị mô-đun hóa gắn liền dữ liệu và hành vi là Lớp (Class) / Đối tượng.',
      'Trong lập trình cấu trúc đơn vị mô-đun là Biến toàn cục, còn trong OOP là Tệp văn bản.',
      'Cả hai đều cấm chia chương trình thành các hàm nhỏ.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Mô-đun hóa):
- Trong lập trình cấu trúc (C, Pascal): đơn vị mô-đun hóa cơ bản là Hàm / Thủ tục (tách riêng với cấu trúc dữ liệu).
- Trong lập trình hướng đối tượng (C++, Java): Lớp (Class) đóng gói cả thuộc tính dữ liệu lẫn phương thức thao tác vào chung một mô-đun hoàn chỉnh.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1250,
    questionText: 'Vì sao trong quy chuẩn lập trình công nghiệp, các câu lệnh nhảy như `goto` (và lạm dụng `break`, `continue` giữa nhiều tầng lặp) bị khuyến cáo hạn chế tối đa?',
    options: [
      'Vì các trình biên dịch hiện đại không còn hỗ trợ biên dịch từ khóa `break` và `continue`.',
      'Vì chúng phá vỡ cấu trúc luồng điều khiển một điểm vào – một điểm ra (Single-entry, Single-exit), tạo "mã mì ống" (Spaghetti code) rất khó đọc hiểu, kiểm thử hộp trắng và bảo trì.',
      'Vì mỗi lệnh `break` làm tốn gấp đôi dung lượng ổ cứng lưu trữ.',
      'Vì chúng bắt buộc chương trình phải kết nối mạng Internet mới chạy được.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Phong cách lập trình & Kiểm thử):
Lập trình có cấu trúc hướng tới các khối điều khiển chuẩn (tuần tự, rẽ nhánh, lặp) có 1 điểm vào và 1 điểm ra rõ ràng. Lạm dụng \`goto\`, \`break\`, \`continue\` làm đồ thị luồng điều khiển (CFG) rối rắm, tăng độ phức tạp khi kiểm thử và bảo trì.`
  },

  // ==================== EASY ====================
  {
    difficulty: 'easy',
    difficultyRating: 1020,
    questionText: 'Theo bài giảng Lập trình trong Công nghệ phần mềm, ba tiêu chí cốt lõi nhất để đánh giá một "chương trình tốt" là gì?',
    options: [
      'Ngắn nhất, dùng nhiều kỹ xảo phức tạp nhất và ít chú thích nhất.',
      'Đúng đắn (Correct), Dễ hiểu (Understandable) và Dễ bảo trì (Maintainable).',
      'Chỉ cần giao diện đẹp, không cần chạy đúng với các trường hợp biên.',
      'Viết xong nhanh nhất, dùng biến toàn cục nhiều nhất và không cần kiểm thử.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide mở đầu SE5-Lập trình):
Một chương trình tốt trong CNPM không phải là chương trình viết bằng mẹo đánh đố ngắn nhất, mà phải thỏa mãn 3 phẩm chất cốt lõi:
1. Đúng đắn (chạy đúng đặc tả yêu cầu),
2. Dễ hiểu (cho đồng đội đọc và review),
3. Dễ bảo trì (dễ sửa lỗi và nâng cấp về sau — chiếm chi phí lớn nhất vòng đời!).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 990,
    questionText: 'Ba đặc điểm chung quan trọng mà mọi ngôn ngữ lập trình bậc cao đều hướng tới để hỗ trợ con người và máy tính là gì?',
    options: [
      'Dễ diễn đạt thuật toán, dễ hiểu đối với con người và dễ dịch/thực thi trên máy tính.',
      'Chỉ chạy được trên một dòng vi xử lý duy nhất.',
      'Không có cú pháp cố định để lập trình viên viết như văn xuôi tự nhiên.',
      'Tự động sửa mọi lỗi thiết kế kiến trúc của hệ thống.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide Ngôn ngữ lập trình):
Điểm chung của các ngôn ngữ lập trình bậc cao là đóng vai trò cầu nối giữa tư duy con người và máy tính thông qua 3 tính chất: Dễ diễn đạt ý tưởng/thuật toán, Dễ đọc hiểu và Dễ biên dịch/thực thi hiệu quả.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 960,
    questionText: 'Bốn đặc trưng nền tảng của phương pháp Lập trình hướng đối tượng (Object-Oriented Programming) bao gồm lớp/đối tượng cùng các tính chất nào?',
    options: [
      'Tuyến tính, Tuần tự, Toàn cục và Hợp giải.',
      'Đóng gói (Encapsulation), Kế thừa (Inheritance) và Đa hình (Polymorphism) (cùng Trừu tượng hóa).',
      'Sao chép mã nguồn, Nhảy không điều kiện `goto` và Biến dùng chung.',
      'Phân rã luồng dữ liệu DFD và Bảng quyết định.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Lập trình hướng đối tượng):
OOP (đại diện: Smalltalk, C++, Java, Delphi, C#) xây dựng chương trình xoay quanh Đối tượng & Lớp với các trụ cột: Đóng gói & Che giấu thông tin (Encapsulation), Thừa kế (Inheritance), Đa hình (Polymorphism) và Trừu tượng hóa (Abstraction).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 940,
    questionText: 'Khái niệm "Mô-đun hóa chương trình" (Modular Programming) bắt đầu phát triển mạnh mẽ từ thập niên nào nhằm giải quyết độ phức tạp của phần mềm lớn?',
    options: [
      'Thập niên 1940 khi máy tính đèn chân không mới ra đời.',
      'Thập niên 1970 (ngay sau cuộc Khủng hoảng phần mềm cuối thập niên 1960).',
      'Năm 2015 khi điện toán đám mây phổ biến.',
      'Chưa bao giờ được áp dụng trong thực tế.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Mô-đun hóa):
Sau cuộc khủng hoảng phần mềm thập niên 1960 và hội thảo NATO 1968, bước sang thập niên 1970 các ngôn ngữ và phương pháp lập trình cấu trúc / mô-đun hóa (Modula, Pascal, C, nguyên lý Parnas 1972) ra đời để chia nhỏ hệ thống phức tạp thành các mô-đun độc lập có giao diện rõ ràng.`
  }
];
