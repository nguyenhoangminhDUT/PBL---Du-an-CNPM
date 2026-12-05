// Phần bổ sung nâng cao số 2: Bài tập tính toán, đọc đặc tả & bẫy lý thuyết chuyên sâu toàn bộ 8 Slide (SE0 - SE6)
module.exports = {
  SE0: [
    {
      difficulty: 'hard',
      difficultyRating: 1550,
      questionText: 'Khi biên dịch và thực thi chương trình, cơ chế chạy qua **Mã trung gian / Máy ảo** (như Java Bytecode trên JVM hoặc C# IL trên CLR/.NET) thể hiện sự cân bằng nào giữa các tiêu chí ngôn ngữ lập trình?',
      options: [
        'Hy sinh hoàn toàn kiểm tra kiểu tĩnh lúc biên dịch.',
        'Đạt được **Tính khả chuyển cao (`Portability` — "Write Once, Run Anywhere")** và kiểm tra an toàn bộ nhớ lúc chạy, đổi lại có một phần chi phí thông dịch/biên dịch tức thời (`JIT`) so với mã máy thuần túy (`C/Assembly`) gắn chặt vào một kiến trúc CPU.',
        'Chạy nhanh gấp 10 lần hợp ngữ Assembly trên mọi vi điều khiển 8-bit.',
        'Chỉ dùng được cho các bài toán suy diễn hợp giải như Prolog.'
      ],
      correctAnswerIndex: 1,
      explanation: `💡 Kiến thức cốt lõi (Slide Ngôn ngữ lập trình & Tiêu chí lựa chọn):
Java và .NET dịch mã nguồn sang mã trung gian độc lập phần cứng (Bytecode / CIL) rồi Máy ảo trên từng HĐH mới thực thi -> Tối ưu hóa cực tốt **Tính khả chuyển (Portability)** và phát triển ứng dụng Mạng/Doanh nghiệp, trong khi C/Assembly biên dịch thẳng ra mã máy đích tối ưu sát phần cứng cho Hệ nhúng.`
    },
    {
      difficulty: 'medium',
      difficultyRating: 1265,
      questionText: 'Hãy phân loại ĐÚNG 4 ngôn ngữ lập trình kinh điển sau vào đúng 4 phương pháp lập trình trong bài giảng: `(1) Ada`, `(2) Smalltalk`, `(3) Scheme`, `(4) Prolog`!',
      options: [
        '(1) Lô-gíc | (2) Thủ tục | (3) Hướng đối tượng | (4) Hàm',
        '(1) Thủ tục / Cấu trúc (`Ada`) | (2) Hướng đối tượng (`Smalltalk`) | (3) Hàm (`Scheme`) | (4) Lô-gíc (`Prolog`).',
        '(1) Hàm | (2) Lô-gíc | (3) Thủ tục | (4) Hướng đối tượng.',
        'Cả 4 ngôn ngữ đều thuộc nhóm Lập trình thủ tục.'
      ],
      correctAnswerIndex: 1,
      explanation: `💡 Bảng nhớ nhanh các ngôn ngữ đại diện trong Slide SE5-Lập trình:
• Thủ tục / Cấu trúc: **Fortran, Ada, Pascal, C**
• Hướng đối tượng: **Smalltalk** (ngôn ngữ thuần OOP đầu tiên), **C++, Java, Delphi**
• Hàm: **LISP, Scheme**
• Lô-gíc: **Prolog**.`
    }
  ],

  SE1: [
    {
      difficulty: 'hard',
      difficultyRating: 1625,
      questionText: 'Trong các sự cố lịch sử kinh điển của ngành Công nghệ phần mềm được nhắc tới ở Chương 1, sự cố tàu vũ trụ thăm dò sao Kim **Mariner 1** (thất bại ngay sau khi rời bệ phóng) xuất phát từ lỗi lập trình nào?',
      options: [
        'Lỗi tràn bộ nhớ đệm do tấn công mạng từ bên ngoài.',
        'Một lỗi cú pháp rất nhỏ trong câu lệnh vòng lặp của ngôn ngữ **Fortran** (viết nhầm dấu chấm thay cho dấu phẩy trong câu lệnh `DO`, biến vòng lặp thành phép gán biến thường mà trình biên dịch Fortran thời đó không bắt lỗi!).',
        'Lỗi hết pin mặt trời khi bay qua sao Hỏa.',
        'Lỗi thiết kế giao diện đồ họa màu sắc khó nhìn.'
      ],
      correctAnswerIndex: 1,
      explanation: `💡 Cặp sự cố lịch sử rất hay hỏi đôi trong đề thi SE1:
• **Tàu thăm dò sao Kim (Mariner 1)**: Lỗi dấu câu trong lệnh vòng lặp \`FOR/DO\` của ngôn ngữ **Fortran** (\`DO 5 K = 1. 3\` thay vì \`DO 5 K = 1, 3\` bị hiểu thành gán biến \`DO5K = 1.3\`)!
• **Tên lửa Ariane 5 (1996)**: Lỗi tràn số ép kiểu số thực 64-bit sang số nguyên 16-bit trong ngôn ngữ **Ada** (thiệt hại 500 triệu USD).`
    },
    {
      difficulty: 'hard',
      difficultyRating: 1560,
      questionText: 'Trong 12 tiêu chí chất lượng phần mềm của Chương 1, hãy phân biệt chính xác hai tiêu chí rất dễ nhầm: **Tính khả chuyển (`Portability`)** và **Tính tương tác / Liên hoạt động (`Interoperability`)**!',
    options: [
      '`Portability` là tốc độ tính toán nhanh; `Interoperability` là dung lượng cài đặt nhỏ.',
      '**`Portability` (Tính khả chuyển)** là khả năng bản thân phần mềm đó có thể mang sang biên dịch/chạy trên nhiều môi trường phần cứng và hệ điều hành khác nhau; còn **`Interoperability` (Tính tương tác)** là khả năng phần mềm đó chung sống, kết nối và trao đổi thông tin trơn tru với **các hệ thống phần mềm/phần cứng khác** (qua giao thức chuẩn, API, định dạng mở).',
      'Hai tiêu chí này hoàn toàn là một.',
      '`Interoperability` chỉ đánh giá khả năng đọc mã nguồn của lập trình viên.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Mẹo phân biệt 1 giây:
• **Portability** = Di chuyển **chính phần mềm đó** sang nhà mới (Windows -> Linux -> macOS).
• **Interoperability** = Nói chuyện, bắt tay trao đổi dữ liệu được với **hàng xóm (hệ thống khác)** (vd hệ thống bệnh viện trao đổi hồ sơ chuẩn HL7 với hệ thống bảo hiểm)!`
    },
    {
      difficulty: 'medium',
      difficultyRating: 1330,
      questionText: 'Theo nguyên tắc **Trừu tượng hóa (`Abstraction`)** trong 7 nguyên tắc nền tảng của Công nghệ phần mềm, nhận định nào sau đây là ĐÚNG?',
      options: [
        'Mỗi thực thể trong thế giới thực chỉ được phép có duy nhất một mô hình trừu tượng cố định cho mọi mục đích.',
        'Trừu tượng hóa giữ lại các thuộc tính bản chất liên quan đến góc nhìn đang xét và lược bỏ các chi tiết phụ; do đó **cùng một hệ thống thực thể có thể có NHIỀU mô hình trừu tượng khác nhau** tùy theo mục đích và đối tượng quan sát (ví dụ góc nhìn dữ liệu ERD khác góc nhìn hành vi FSM).',
        'Trừu tượng hóa nghĩa là viết tài liệu càng mơ hồ, nhập nhằng càng tốt.',
        'Trừu tượng hóa chỉ xuất hiện ở giai đoạn viết mã nguồn hướng đối tượng, không dùng trong phân tích và thiết kế.'
      ],
      correctAnswerIndex: 1,
      explanation: `💡 Kiến thức cốt lõi (Slide 7 nguyên tắc CNPM - Abstraction):
Trừu tượng hóa được dùng XUYÊN SUỐT từ Phân tích yêu cầu -> Thiết kế kiến trúc -> Lập trình! Cùng một chiếc ô tô, dưới góc nhìn phần mềm đăng kiểm thì trừu tượng thành \`(Biển số, Chủ xe, Hạn kiểm định)\`, nhưng dưới góc nhìn phần mềm phanh ABS nhúng thì trừu tượng thành \`(Tốc độ góc bánh xe, Áp suất dầu phanh)\`.`
    },
    {
      difficulty: 'medium',
      difficultyRating: 1250,
      questionText: 'Phần mềm điều khiển hệ thống chống bó cứng phanh `ABS` cài cố định trong bộ nhớ vi điều khiển của ô tô và chương trình mô phỏng khí động học cánh máy bay thuộc hai nhóm nào trong 8 loại phần mềm theo mục đích?',
      options: [
        'Lần lượt thuộc **Phần mềm nhúng (`Embedded Software`)** và **Phần mềm khoa học – kỹ thuật (`Engineering / Scientific Software`)**.',
        'Cả hai đều là Phần mềm văn phòng máy tính cá nhân (`PC Software`).',
        'Lần lượt thuộc Phần mềm kế toán và Trình biên dịch.',
        'Cả hai đều là Công cụ quản lý cấu hình.'
      ],
      correctAnswerIndex: 0,
      explanation: `💡 Kiến thức cốt lõi (Slide 8 loại PM theo mục đích):
- **Phần mềm nhúng (Embedded)**: Cư trú trong bộ nhớ chỉ đọc (ROM/Flash) bên trong thiết bị phần cứng chuyên dụng để điều khiển thiết bị (lò vi sóng, máy giặt, phanh ABS, thiết bị y tế).
- **Phần mềm KH-KT (Engineering/Scientific)**: Xử lý thuật toán số học/ma trận/mô phỏng vật lý, thiên văn, CAD/CAM.`
    }
  ],

  SE2: [
    {
      difficulty: 'hard',
      difficultyRating: 1580,
      questionText: 'Ba đặc trưng kiến trúc cốt lõi định hình nên phương pháp luận của **Tiến trình Hợp nhất `RUP` (`Rational Unified Process`)** là gì, và trong pha nào của RUP kiến trúc nền tảng thực thi được (`Executable Architectural Baseline`) phải được thiết lập xong?',
      options: [
        'Hướng tài liệu giấy, Không lặp lại, Kiểm thử cuối cùng — chốt kiến trúc ở pha Chuyển giao (`Transition`).',
        'Ba trụ cột là: **Hướng ca sử dụng (`Use-case driven`)**, **Lấy kiến trúc làm trung tâm (`Architecture-centric`)**, **Lặp và Tăng trưởng (`Iterative and Incremental`)** — và kiến trúc cơ sở thực thi được phải được chốt ở cuối pha thứ hai là **Pha Tinh chỉnh / Phác thảo (`Elaboration`)**!',
        'Hướng hàm thủ tục, Không cần kiến trúc, Tuyến tính — chốt kiến trúc ở pha Xây dựng (`Construction`).',
        'Chỉ dùng cho dự án viết bằng ngôn ngữ C — chốt kiến trúc sau khi bảo trì.'
      ],
      correctAnswerIndex: 1,
      explanation: `💡 Câu hỏi phân loại điểm 9-10 của Chương 2 (Mô hình RUP):
1. Ba đặc trưng kim chỉ nam của RUP: **Use-case driven + Architecture-centric + Iterative & Incremental**.
2. Cột mốc kết thúc của 4 pha RUP:
   - \`Inception\` -> Mốc Mục tiêu vòng đời (Lifecycle Objective Milestone).
   - \`Elaboration\` -> **Mốc Kiến trúc vòng đời (Lifecycle Architecture Milestone)** — giải quyết xong các rủi ro kỹ thuật lớn nhất và có khung kiến trúc chạy được!
   - \`Construction\` -> Mốc Năng lực vận hành ban đầu (Initial Operational Capability).
   - \`Transition\` -> Mốc Phát hành sản phẩm (Product Release).`
    },
    {
      difficulty: 'medium',
      difficultyRating: 1340,
      questionText: 'Trong quy trình **Phát triển phần mềm dựa trên thành phần (`CBSE`)**, 4 bước kỹ thuật trung gian đặc thù để lắp ghép các thành phần phần mềm có sẵn (`COTS`) vào hệ thống mới diễn ra theo thứ tự nào?',
      options: [
        'Viết mới mã nguồn → Dịch mã máy → Kiểm thử hộp trắng → Đóng gói.',
        'Tìm kiếm & Đánh giá thẩm định thành phần ứng viên (`Component qualification`) → Thích nghi / Bọc giao diện thành phần (`Component adaptation / wrapping`) → Lắp ghép thành phần vào khung kiến trúc (`Component composition`) → Nâng cấp / Cập nhật thành phần (`Component update`).',
        'Xóa bỏ đặc tả yêu cầu → Mua phần cứng → Cài hệ điều hành → Bàn giao.',
        'Chỉ tải thư viện ngẫu nhiên về ghép mà không cần đánh giá hay viết mã bọc thích nghi.'
      ],
      correctAnswerIndex: 1,
      explanation: `💡 Kiến thức cốt lõi (Slide Quy trình CBSE - SE2):
Các thành phần COTS hiếm khi khớp giao diện 100% với nhau ngay lập tức -> kỹ sư phải thực hiện **Đánh giá (Qualification)** -> **Thích nghi/Bọc (Adaptation/Wrapping để che xung đột giao diện)** -> **Tích hợp lắp ghép (Composition qua hạ tầng Middleware)**. `
    }
  ],

  SE3A: [
    {
      difficulty: 'hard',
      difficultyRating: 1570,
      questionText: 'Tại sao kỹ thuật **Quan sát thực địa / Dân tộc học (`Ethnography / Observation`)** rất hiệu quả để phát hiện các yêu cầu công việc thực tế ngầm định, nhưng bài giảng SE3 lại lưu ý không nên dùng nó làm kỹ thuật duy nhất khi thu thập yêu cầu?',
    options: [
      'Vì quan sát thực địa bị cấm trong mọi doanh nghiệp.',
      'Vì Quan sát thực địa giúp thấy rõ cách người dùng thực sự phối hợp và xử lý ngoại lệ hàng ngày (những thói quen ngầm mà họ quên kể khi phỏng vấn), NHƯNG nó chỉ phản ánh quy trình HIỆN TẠI chứ **không thể tự đề xuất các tính năng đổi mới sáng tạo mới hay các yêu cầu chiến lược quản lý tương lai** — do đó phải kết hợp với Phỏng vấn / Hội thảo / Nguyên mẫu!',
      'Vì Quan sát thực địa tự động sinh ra toàn bộ sơ đồ lớp UML.',
      'Vì người dùng luôn làm việc giống hệt 100% như sách quy trình lý thuyết.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Kỹ thuật thu thập yêu cầu - Quan sát tại chỗ / Ethnography, SE3):
- Điểm mạnh: Bắt được các thao tác thực tế, sự tương tác xã hội ngầm định giữa các nhân viên mà phỏng vấn bỏ sót.
- Điểm yếu: Chỉ thấy cái đang làm cũ, không khơi gợi được yêu cầu chức năng mới chưa từng tồn tại!`
    },
    {
      difficulty: 'medium',
      difficultyRating: 1310,
      questionText: 'Khi cần đặc tả một quy tắc tính cước phí hoặc chiết khấu phức tạp phụ thuộc đồng thời vào tổ hợp nhiều điều kiện logic (ví dụ: Loại khách hàng × Mức doanh số × Phương thức thanh toán × Khuyến mãi mùa vụ), cách biểu diễn yêu cầu nào trong SRS giúp loại bỏ hoàn toàn sự nhập nhằng của văn xuôi tự nhiên?',
      options: [
        'Viết thành một đoạn văn xuôi dài 2 trang nối nhau bằng nhiều chữ "nếu... hoặc... trừ khi...".',
        'Sử dụng **Bảng quyết định (`Decision Table`)** hoặc Biểu thức/Mẫu biểu có cấu trúc để liệt kê tường minh mọi tổ hợp điều kiện và hành động xử lý tương ứng.',
        'Chỉ vẽ sơ đồ triển khai phần cứng vật lý.',
        'Bỏ trống phần quy tắc tính cước để lập trình viên tự đoán khi viết code.'
      ],
      correctAnswerIndex: 1,
      explanation: `💡 Kiến thức cốt lõi (Slide Các giải pháp thay thế ngôn ngữ tự nhiên - SE3):
Với bài toán nhiều nhánh điều kiện kết hợp (tính thuế, cước viễn thông, bảo hiểm, học bổng), **Bảng quyết định (Decision Table)** là công cụ đặc tả chuẩn mực nhất: vừa kiểm tra ngay xem có sót tổ hợp nào không (Completeness) vừa kiểm tra có 2 cột nào mâu thuẫn không (Consistency), lại chuyển thẳng sang Test Case hộp đen cực nhanh!`
    },
    {
      difficulty: 'medium',
      difficultyRating: 1240,
      questionText: 'Theo hướng dẫn thực hành kỹ thuật **Phỏng vấn (`Interviewing`)** thu thập yêu cầu trong bài giảng SE3, nguyên tắc nào sau đây giúp buổi phỏng vấn với khách hàng đạt hiệu quả cao nhất?',
      options: [
        'Chỉ đi 1 người không chuẩn bị câu hỏi trước và dùng thật nhiều thuật ngữ lập trình chuyên sâu để thuyết phục khách hàng.',
        'Nên kết hợp cả câu hỏi mở và câu hỏi đóng, đi theo nhóm tối thiểu 2 người (người dẫn chuyện đặt câu hỏi + người ghi chép/quan sát), lắng nghe cởi mở không áp đặt định kiến sẵn có, tránh dùng thuật ngữ kỹ thuật CNTT khó hiểu và dùng ví dụ/nguyên mẫu cụ thể để gợi mở yêu cầu.',
        'Chỉ gửi danh sách câu hỏi Có/Không mà không cho khách hàng giải thích thêm.',
        'Bác bỏ ngay mọi ý kiến của người dùng cuối nếu khác với ý thích của lập trình viên.'
      ],
      correctAnswerIndex: 1,
      explanation: `💡 Chi tiết sát thực tế trong Slide Kỹ thuật Phỏng vấn (SE3 - TS. Lê Thị Mỹ Hạnh):
Bài giảng lưu ý rõ: Phỏng vấn mở (Open) giúp khám phá bức tranh chung, phỏng vấn đóng (Closed) giúp chốt chi tiết; đoàn khảo sát nên có ≥ 2 người phân vai hỏi – ghi biên bản, dùng ngôn ngữ miền của khách hàng và xác nhận lại nội dung sau phỏng vấn.`
    }
  ],

  SE3B: [
    {
      difficulty: 'hard',
      difficultyRating: 1660,
      questionText: 'Xét đặc tả Đại số cho Hàng đợi vào trước ra trước `ADT Queue` (khác với `Stack` vào sau ra trước) có các phép toán `New : -> Queue`, `Enqueue : Queue x Item -> Queue` (thêm vào cuối), `Dequeue : Queue -> Queue` (lấy phần tử đầu ra), `Front : Queue -> Item` và `IsEmpty : Queue -> Boolean`. Phương trình tiên đề (`axiom`) đệ quy nào dưới đây định nghĩa CHÍNH XÁC phép toán `Dequeue(Enqueue(q, x))`?',
    options: [
      '`Dequeue(Enqueue(q, x)) = q` với mọi `q` (giống hệt `Stack`).',
      '`Dequeue(Enqueue(q, x)) = if IsEmpty(q) then New() else Enqueue(Dequeue(q), x)` — vì nếu hàng đợi `q` đang rỗng thì `x` là phần tử duy nhất nên lấy ra xong còn `New()`; còn nếu `q` không rỗng thì phần tử phải bị lấy ra nằm ở ĐẦU của `q` (tức `Dequeue(q)`), còn `x` vừa mới vào CUỐI vẫn nằm nguyên ở cuối!',
      '`Dequeue(Enqueue(q, x)) = New()` với mọi `q` bất kỳ.',
      '`Dequeue(Enqueue(q, x)) = Enqueue(q, x)`.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Câu hỏi phân loại đỉnh cao về Đặc tả Đại số ADT (Stack LIFO vs Queue FIFO - Slide SE3b):
- Với **Stack (LIFO)**: Phần tử \`x\` vừa \`Push\` vào đỉnh cũng chính là phần tử bị \`Pop\` ra ngay -> \`Pop(Push(s, x)) = s\` (quá đơn giản!).
- Với **Queue (FIFO)**: Phần tử \`x\` vừa \`Enqueue\` nằm ở ĐUÔI hàng đợi, còn \`Dequeue\` lại lấy ở ĐẦU hàng đợi!
  • TH1: Nếu \`q\` rỗng (\`q = New()\`), hàng đợi chỉ có \`[x]\` -> lấy đầu ra thì còn \`New()\`.
  • TH2: Nếu \`q\` khác rỗng (vd \`q = [a, b]\`, thêm \`x\` thành \`[a, b, x]\`), lấy đầu ra phải còn \`[b, x]\` = \`Enqueue([b], x)\` = **\`Enqueue(Dequeue(q), x)\`**!
  (Tương tự: \`Front(Enqueue(q, x)) = if IsEmpty(q) then x else Front(q)\`!).`
    },
    {
      difficulty: 'hard',
      difficultyRating: 1600,
      questionText: 'Cho hàm tìm giá trị lớn nhất `m` của mảng số nguyên `A[1..n]`. Đặc tả Hậu điều kiện (`Post-condition`) bằng logic vị từ nào dưới đây là ĐẦY ĐỦ và CHÍNH XÁC TUYỆT ĐỐI (với Tiền điều kiện `Pre: n >= 1`)?',
      options: [
        '`Post: ∀i ∈ [1..n] : m >= A[i]` (chỉ cần `m` lớn hơn hoặc bằng mọi phần tử trong mảng).',
        '`Post: ∃k ∈ [1..n] : m = A[k]` (chỉ cần `m` bằng một phần tử nào đó trong mảng).',
        '`Post: (∀i ∈ [1..n] : m >= A[i]) ∧ (∃k ∈ [1..n] : m = A[k])` — đồng thời đảm bảo `m` lớn hơn hoặc bằng TẤT CẢ phần tử trong mảng VÀ `m` thực sự là MỘT phần tử tồn tại trong mảng `A`!',
        '`Post: ∀i ∈ [1..n] : m = A[i]`.'
      ],
      correctAnswerIndex: 2,
      explanation: `💡 Bẫy kinh điển thứ hai của Đặc tả Logic vị từ Pre/Post-condition (Slide SE3b):
- Nếu chỉ viết mệnh đề đầu (\`∀i, m >= A[i]\`): mảng \`[2, 5, 3]\` mà hàm trả về \`m = 999999\` vẫn thỏa mãn \`999999 >= A[i]\` -> SAI vì \`999999\` không có trong mảng!
- Nếu chỉ viết mệnh đề sau (\`∃k, m = A[k]\`): hàm trả đại \`A[1] = 2\` cũng thỏa -> SAI vì không phải lớn nhất!
✅ Bắt buộc kết hợp phép hội \`∧\` (AND) của cả lượng từ với mọi \`∀\` (cận trên) và lượng từ tồn tại \`∃\` (thuộc mảng)!`
    },
    {
      difficulty: 'medium',
      difficultyRating: 1340,
      questionText: 'Khi vẽ **Biểu đồ luồng dữ liệu Mức 0 — Sơ đồ ngữ cảnh (`Context Diagram`)**, quy tắc chuẩn nào bắt buộc phải tuân thủ?',
      options: [
        'Phải vẽ ít nhất 5 tiến trình con và toàn bộ các kho dữ liệu bảng SQL nội bộ.',
        'Toàn bộ hệ thống phần mềm chỉ được biểu diễn bằng **ĐÚNG 1 Chức năng/Tiến trình duy nhất ở trung tâm** nối luồng dữ liệu vào/ra với các **Tác nhân ngoài (`External Entities`)** để xác định ranh giới hệ thống, và **KHÔNG vẽ các Kho dữ liệu nội bộ** trên Sơ đồ ngữ cảnh.',
        'Chỉ vẽ các Tác nhân ngoài nối trực tiếp với nhau không có tiến trình nào.',
        'Biểu diễn chi tiết câu lệnh lặp `while` và `for`.'
      ],
      correctAnswerIndex: 1,
      explanation: `💡 Quy tắc Sơ đồ ngữ cảnh (DFD Mức 0 - Slide SE3b):
Mục đích của DFD Mức 0 là định nghĩa **Biên của hệ thống (System Boundary)** với thế giới bên ngoài: có ĐÚNG 1 Process duy nhất mang tên Hệ thống, xung quanh là các External Entities và các luồng dữ liệu chính đi vào/đi ra hệ thống. Các Kho dữ liệu nội bộ chỉ bắt đầu xuất hiện từ DFD Mức 1 trở xuống!`
    },
    {
      difficulty: 'medium',
      difficultyRating: 1275,
      questionText: 'Cho Máy trạng thái hữu hạn `FSM` có tập trạng thái `{S0, S1, S2}` (trạng thái khởi đầu là `S0`), bảng chữ cái đầu vào `{0, 1}` và hàm chuyển trạng thái `δ`:\n• Từ `S0`: gặp `0 → S0`, gặp `1 → S1`\n• Từ `S1`: gặp `0 → S2`, gặp `1 → S0`\n• Từ `S2`: gặp `0 → S1`, gặp `1 → S2`\nSau khi đọc lần lượt chuỗi tín hiệu đầu vào `1010`, máy dừng ở trạng thái nào?',
      options: [
        'Dừng ở trạng thái `S0`.',
        'Dừng ở trạng thái `S1`.',
        'Dừng ở trạng thái `S2`.',
        'Máy bị treo ở ký tự thứ hai.'
      ],
      correctAnswerIndex: 1,
      explanation: `💡 Vết chạy từng bước trên FSM \`(S0 là trạng thái đầu)\` với chuỗi \`1 - 0 - 1 - 0\`:
1. Đang ở \`S0\`, nhận \`1\` → chuyển sang \`S1\`.
2. Đang ở \`S1\`, nhận \`0\` → chuyển sang \`S2\`.
3. Đang ở \`S2\`, nhận \`1\` → giữ nguyên ở \`S2\`.
4. Đang ở \`S2\`, nhận \`0\` → chuyển sang **\`S1\`**!
*(Mẹo vui: Đây chính là máy trạng thái tính số dư của số nhị phân khi chia cho 3: \`1010_2 = 10\`, \`10 mod 3 = 1 -> S1\`!).*`
    }
  ],

  SE4: [
    {
      difficulty: 'hard',
      difficultyRating: 1625,
      questionText: 'Xét hai đoạn mã giao tiếp giữa mô-đun `A` và mô-đun `B`:\n• Đoạn 1: `A` gọi `B(duLieu, int loaiXuLy)` — bên trong `B` dùng `if (loaiXuLy == 1) inBaoCao(); else xoaDuLieu();`\n• Đoạn 2: Cả `A` và `B` không truyền tham số cho nhau mà cùng đọc và ghi trực tiếp vào biến toàn cục `extern Customer currentCustomer;`.\nHai đoạn mã trên lần lượt thể hiện loại Ghép nối (`Coupling`) nào?',
      options: [
        'Đoạn 1 là Data Coupling; Đoạn 2 là Stamp Coupling.',
        'Đoạn 1 là **Control Coupling (Ghép nối điều khiển — truyền cờ điều khiển luồng rẽ nhánh bên trong `B`)**; Đoạn 2 là **Common Coupling (Ghép nối chung — dùng chung vùng biến toàn cục `global`)**.',
        'Đoạn 1 là Content Coupling; Đoạn 2 là Data Coupling.',
        'Cả hai đều là Functional Cohesion.'
      ],
      correctAnswerIndex: 1,
      explanation: `💡 Nhận diện nhanh Coupling từ đoạn code trong đề thi SE4:
- Truyền giá trị dữ liệu thuần để tính toán -> **Data Coupling** (tốt nhất).
- Truyền cả \`struct/object\` dư thừa -> **Stamp Coupling**.
- Truyền biến cờ \`flag / mode / opcode\` để điều khiển \`if/switch\` của hàm con -> **Control Coupling** (Đoạn 1)!
- Đọc/ghi chung biến \`global / extern / public static mutable\` -> **Common Coupling** (Đoạn 2)!
- Sửa trực tiếp biến cục bộ bên trong mô-đun khác hoặc nhảy \`goto\` xuyên mô-đun -> **Content Coupling** (tệ nhất).`
    },
    {
      difficulty: 'hard',
      difficultyRating: 1590,
      questionText: 'Theo bài giảng SE4, kiến trúc của một **Hệ thống xử lý ngôn ngữ / Trình biên dịch hiện đại (`Language Processing System`)** kết hợp hai mẫu kiến trúc nào với nhau để vừa xử lý tuần tự các pha dịch vừa cho phép các công cụ cùng truy cập Bảng ký hiệu (`Symbol Table`) và Cây cú pháp trừu tượng (`AST`)?',
      options: [
        'Chỉ dùng duy nhất mẫu Peer-to-Peer.',
        'Là sự kết hợp kinh điển giữa mẫu **`Pipe and Filter`** (chuỗi ống lọc: Phân tích từ vựng → Phân tích cú pháp → Phân tích ngữ nghĩa → Sinh mã) và mẫu **`Repository`** (Kho dữ liệu chung chứa Bảng ký hiệu `Symbol Table` và Cây cú pháp `AST` để mọi pha cùng truy xuất)!',
        'Chỉ dùng mẫu Giao diện dòng lệnh không có bộ lọc.',
        'Không sử dụng bất kỳ mẫu kiến trúc nào.'
      ],
      correctAnswerIndex: 1,
      explanation: `💡 Ví dụ tích hợp đa mẫu kiến trúc cực hay trong Slide SE4 (Sommerville - Language Processing Architecture):
Trong trình biên dịch thực tế, các bộ biến đổi \`Lexer -> Parser -> Semantic -> CodeGen\` nối nhau theo kiểu **Pipe & Filter**, đồng thời tất cả các bộ lọc đó cùng đọc/ghi chung vào **Symbol Table & Syntax Tree** đóng vai trò **Repository trung tâm**!`
    },
    {
      difficulty: 'medium',
      difficultyRating: 1320,
      questionText: 'Trong Mẫu kiến trúc **`MVC` (`Model – View – Controller`)**, trách nhiệm của 3 thành phần được phân tách như thế nào để cho phép hiển thị cùng một dữ liệu dưới nhiều dạng giao diện khác nhau (ví dụ vừa hiển thị dạng Bảng số liệu vừa hiển thị dạng Biểu đồ cột)?',
      options: [
        '`View` chứa toàn bộ truy vấn SQL và quy tắc nghiệp vụ; `Model` chỉ vẽ màu nút bấm.',
        '**`Model`** quản lý dữ liệu cốt lõi và quy tắc nghiệp vụ (hoàn toàn độc lập không phụ thuộc cụ thể vào giao diện nào) đồng thời thông báo khi dữ liệu đổi; **`View`** chịu trách nhiệm trình bày/hiển thị dữ liệu từ `Model`; còn **`Controller`** tiếp nhận sự kiện thao tác của người dùng (chuột, phím, HTTP request) để điều phối cập nhật `Model` hoặc chọn `View`.',
        'Mỗi khi thêm một biểu đồ `View` mới phải viết lại toàn bộ mã nguồn của `Model`.',
        '`Controller` là hệ quản trị cơ sở dữ liệu vật lý.'
      ],
      correctAnswerIndex: 1,
      explanation: `💡 Ưu điểm cốt lõi của mẫu MVC (Slide SE4):
Nhờ \`Model\` độc lập với \`View\`, nhiều \`View\` khác nhau (bảng, biểu đồ, mobile, web) có thể cùng gắn với 1 \`Model\` duy nhất; khi \`Model\` cập nhật, mọi \`View\` tự động đồng bộ mà không cần sửa logic nghiệp vụ!`
    },
    {
      difficulty: 'medium',
      difficultyRating: 1265,
      questionText: 'Khi sử dụng các sơ đồ khối và đường nối tự do (**`Box-and-Line Diagrams`**) phi chuẩn để vẽ kiến trúc hệ thống ở mức khái quát, bài giảng SE4 lưu ý hạn chế lớn nhất của loại sơ đồ này là gì?',
      options: [
        'Quá dễ hiểu với nhà quản lý và khách hàng khi thảo luận tổng quan.',
        'Thiếu ngữ nghĩa hình thức rõ ràng: nhìn vào các hộp và mũi tên, kỹ sư rất dễ hiểu nhầm không biết "hộp" là đối tượng, tiến trình hay máy chủ vật lý, và không biết "mũi tên" biểu diễn luồng dữ liệu đi qua, lời gọi hàm điều khiển hay quan hệ kế thừa!',
        'Không thể vẽ bằng phần mềm máy tính.',
        'Tốn quá nhiều thời gian chứng minh định lý toán học.'
      ],
      correctAnswerIndex: 1,
      explanation: `💡 Kiến thức cốt lõi (Slide Biểu diễn kiến trúc Box-and-line - SE4):
Sơ đồ Box-and-line rất hữu ích để giao tiếp bức tranh lớn với Stakeholders phi kỹ thuật, NHƯNG không đủ chính xác cho đội cài đặt vì trộn lẫn các mức trừu tượng và ý nghĩa mũi tên mơ hồ -> cần chi tiết hóa bằng mô hình \`4 + 1 khung nhìn\` chuẩn UML.`
    }
  ],

  SE5: [
    {
      difficulty: 'hard',
      difficultyRating: 1660,
      questionText: 'Thực hiện kỹ thuật kiểm thử tĩnh **Thực thi ký hiệu (`Symbolic Execution`)** (bài giảng Kiểm thử phần mềm SE7) cho đoạn lệnh sau với giá trị ký hiệu đầu vào ban đầu là `a = X` và `b = Y`:\n```c\na = a + b;\nb = a - b;\na = a - b;\n```\nSau khi đi qua tuần tự 3 câu lệnh trên, biểu thức ký hiệu cuối cùng của `(a, b)` là gì và đoạn mã trên thực hiện chức năng gì?',
      options: [
        '`(a = X, b = Y)` — đoạn mã giữ nguyên giá trị hai biến.',
        '`(a = Y, b = X)` — đoạn mã thực hiện **hoán vị (đổi chỗ) giá trị của hai biến `a` và `b`** mà không dùng biến trung gian!',
        '`(a = X + Y, b = X - Y)` — đoạn mã tính tổng và hiệu.',
        '`(a = 0, b = 0)` — đoạn mã xóa giá trị hai biến.'
      ],
      correctAnswerIndex: 1,
      explanation: `💡 Vết Thực thi ký hiệu (Symbolic Execution - ví dụ trực tiếp trong Slide SE7 của TS. Lê Thị Mỹ Hạnh!):
Khởi tạo bảng ký hiệu: \`a = X\`, \`b = Y\`.
• Sau lệnh 1 (\`a = a + b\`): \`a = X + Y\`, \`b = Y\`.
• Sau lệnh 2 (\`b = a - b\`): \`b = (X + Y) - Y = X\`, trong khi \`a\` vẫn là \`X + Y\`.
• Sau lệnh 3 (\`a = a - b\`): \`a = (X + Y) - X = Y\`, và \`b = X\`.
✅ Kết thúc: **\`a = Y, b = X\`**! Chỉ với 1 lần chạy ký hiệu đại số duy nhất, ta chứng minh được đoạn mã hoán vị đúng cho mọi cặp số tổng quát \`(X, Y)\` (trừ trường hợp tràn số nguyên)!`
    },
    {
      difficulty: 'hard',
      difficultyRating: 1625,
      questionText: 'So sánh hai độ đo phức tạp tĩnh trong bài giảng Kiểm thử phần mềm SE7: **Độ phức tạp chu trình McCabe `V(G)`** và **Độ phức tạp đường đi không chu trình `NPATH` của Nejmeh** đối với một hàm gồm **3 câu lệnh `if-else` độc lập nối tiếp nhau** (không lồng nhau, không có vòng lặp): giá trị của `V(G)` và `NPATH` lần lượt bằng bao nhiêu?',
      options: [
        '`V(G) = 8` và `NPATH = 4`.',
        '`V(G) = P + 1 = 3 + 1 = 4` (tăng tuyến tính theo số câu lệnh `if`), trong khi `NPATH = 2 × 2 × 2 = 2^3 = 8` đường đi thực thi khác nhau từ đầu đến cuối hàm (tăng theo hàm mũ `2^k` — phản ánh đúng số ca kiểm thử cần cho 100% Bao phủ lộ trình `Path Coverage`)!',
        '`V(G) = 3` và `NPATH = 3`.',
        'Cả hai độ đo luôn cho kết quả bằng nhau trên mọi chương trình.'
      ],
      correctAnswerIndex: 1,
      explanation: `💡 Điểm tinh tế phân biệt McCabe \`V(G)\` và Nejmeh \`NPATH\` trong Slide Kiểm thử tĩnh SE7:
- **McCabe \`V(G)\`**: Cộng tuyến tính \`P + 1\` -> với \`k\` khối \`if-else\` nối tiếp, \`V(G) = k + 1\` (đo số đường ĐỘC LẬP TUYẾN TÍNH cơ sở). Với \`k = 3\`, \`V(G) = 4\`.
- **Nejmeh \`NPATH\`**: Nhân tổ hợp các nhánh -> với \`k\` khối \`if-else\` nối tiếp, số lộ trình thực thi xuyên suốt hàm là \`2^k\`! Với \`k = 3\`, \`NPATH = 2^3 = 8\` (khắc phục hạn chế của McCabe khi phân biệt các lệnh \`if\` nối tiếp với \`switch-case\`).`
    },
    {
      difficulty: 'hard',
      difficultyRating: 1580,
      questionText: 'Trong kỹ thuật **Kiểm thử đột biến (`Mutation Testing`)**, tại sao đôi khi dù đã viết thêm mọi ca kiểm thử có thể trên đời vẫn tồn tại một số chương trình đột biến (`Mutants`) không bao giờ bị giết (`Killed`), và hiện tượng đó gọi là gì?',
      options: [
        'Gọi là lỗi biên dịch của ngôn ngữ lập trình.',
        'Đó là **Đột biến tương đương (`Equivalent Mutant`)** — phép biến đổi cú pháp nhỏ vô tình tạo ra một chương trình có **ngữ nghĩa và kết quả đầu ra GIỐNG HỆT 100% chương trình gốc trên MỌI đầu vào có thể** (ví dụ đổi `i == 10` thành `i >= 10` trong vòng lặp `i` tăng từ `0` từng bước `+1`), nên không một ca kiểm thử nào phân biệt được!',
        'Vì máy tính không đủ bộ nhớ để chạy chương trình đột biến.',
        'Vì Kiểm thử đột biến chỉ chạy được trên 1 ca kiểm thử duy nhất.'
      ],
      correctAnswerIndex: 1,
      explanation: `💡 Bẫy lý thuyết nâng cao của Mutation Testing (Slide SE7):
Công thức tính Điểm đột biến chuẩn:
👉 \`Mutation Score = Số Mutant bị giết (Killed) / (Tổng số Mutant - Số Mutant tương đương Equivalent)\`!
Phát hiện \`Equivalent Mutant\` là bài toán không quyết định được tổng quát (Undecidable) và là thách thức tốn công nhất của Mutation Testing.`
    },
    {
      difficulty: 'medium',
      difficultyRating: 1345,
      questionText: 'Khi các điều kiện đầu vào của bài toán không độc lập với nhau mà có sự ràng buộc tác động qua lại tạo thành các tổ hợp phức tạp dẫn đến các hành động đầu ra khác nhau, kỹ thuật Kiểm thử hộp đen nào khắc phục điểm yếu của Phân lớp tương đương đơn lẻ?',
      options: [
        'Đồ thị nhân – quả (`Cause-Effect Graphing`) chuyển đổi thành Bảng quyết định (`Decision Table Testing`).',
        'Đếm số dòng chú thích trong hàm.',
        'Kiểm thử khói (`Smoke Testing`).',
        'Thực thi ký hiệu (`Symbolic Execution`).'
      ],
      correctAnswerIndex: 0,
      explanation: `💡 Kiến thức cốt lõi (Slide Đồ thị nhân - quả, Kiểm thử hộp đen SE7):
Phân lớp tương đương (ECP) và Giá trị biên (BVA) thông thường xét từng biến độc lập nên bỏ sót các lỗi nằm ở **SỰ KẾT HỢP LOGIC giữa các điều kiện đầu vào**. **Đồ thị nhân–quả (Cause-Effect Graph)** biểu diễn các nguyên nhân (đầu vào) nối qua cổng logic \`AND, OR, NOT\` và các ràng buộc loại trừ/bao hàm tới kết quả (đầu ra), rồi rút gọn thành **Bảng quyết định** để sinh bộ Test Case chặt chẽ nhất!`
    }
  ],

  SE6: [
    {
      difficulty: 'hard',
      difficultyRating: 1630,
      questionText: 'Xét một dự án phần mềm áp dụng kiểm soát chi phí Giá trị thu được (`EVM`) có Tổng ngân sách hoàn thành dự kiến `BAC = 200 triệu`. Sau nửa chặng đường kiểm tra ghi nhận: `PV (BCWS) = 100 triệu`, `EV (BCWP) = 110 triệu`, `AC (ACWP) = 100 triệu`. Đánh giá nào sau đây là ĐÚNG?',
      options: [
        'Dự án đang chậm tiến độ và vượt chi phí.',
        'Ta có `SV = EV - PV = +10 triệu > 0` (`SPI = 1.1 > 1`) và `CV = EV - AC = +10 triệu > 0` (`CPI = 1.1 > 1`) → Dự án đang **VỪA NHANH HƠN TIẾN ĐỘ KẾ HOẠCH, VỪA TIẾT KIỆM CHI PHÍ** (hiệu quả sử dụng vốn tốt hơn dự toán)!',
        'Dự án đúng tiến độ nhưng bị lỗ 10 triệu.',
        'Dự án bị chậm tiến độ 10 triệu nhưng đúng ngân sách.'
      ],
      correctAnswerIndex: 1,
      explanation: `💡 Đối chiếu nhanh cả 2 chiều dấu của EVM (Slide Kiểm soát chi phí SE7):
• \`EV = 110 > PV = 100\` -> \`SV = +10 > 0\`, \`SPI = 1.10 > 1\` => Khối lượng làm thực tế nhiều hơn kế hoạch -> **Vượt (Nhanh hơn) tiến độ**!
• \`EV = 110 > AC = 100\` -> \`CV = +10 > 0\`, \`CPI = 1.10 > 1\` => Bỏ ra 100 triệu mà tạo được 110 triệu giá trị công việc -> **Tiết kiệm ngân sách (Under budget)**!`
    },
    {
      difficulty: 'medium',
      difficultyRating: 1345,
      questionText: 'Bốn hoạt động cốt lõi cấu thành hệ thống **Quản lý cấu hình phần mềm (`SCM` - IEEE 610.12)** chuẩn mực là gì?',
      options: [
        'Tuyển dụng, Đào tạo, Chấm công và Trả lương.',
        '(1) **Định danh cấu hình** (`Configuration Identification` — xác định các mục cấu hình CI cần quản lý), (2) **Kiểm soát thay đổi & phiên bản** (`Change & Version Control`), (3) **Báo cáo/Thống kê trạng thái cấu hình** (`Configuration Status Accounting`), và (4) **Kiểm toán cấu hình** (`Configuration Audit` — thẩm tra tính đầy đủ, nhất quán trước khi phát hành).',
        'Phân tích từ vựng, Phân tích cú pháp, Tối ưu mã và Sinh mã.',
        'Chỉ gồm một thao tác nén tệp `.zip` gửi qua email.'
      ],
      correctAnswerIndex: 1,
      explanation: `💡 Bộ tứ hoạt động chuẩn IEEE của Quản lý cấu hình phần mềm (SCM - Slide SE7):
1. Định danh mục cấu hình (Identification),
2. Kiểm soát thay đổi / Phiên bản (Change & Version Control),
3. Kế toán / Báo cáo trạng thái (Status Accounting: ai sửa gì, khi nào, ở trạng thái nào),
4. Kiểm toán cấu hình (Audit: kiểm tra thực tế sản phẩm đóng gói Release có khớp đúng đặc tả Baseline không).`
    },
    {
      difficulty: 'medium',
      difficultyRating: 1295,
      questionText: 'Ba chiến lược lập kế hoạch ứng phó rủi ro (`Risk Planning Strategies`) cơ bản trong Quản lý dự án phần mềm (Sommerville / SE7) bao gồm những chiến lược nào?',
      options: [
        'Che giấu rủi ro với khách hàng, Đổ lỗi cho phần cứng và Kéo dài thời gian họp.',
        '(1) **Chiến lược Né tránh (`Avoidance strategies`)** — thay đổi kế hoạch/công nghệ để giảm xác suất rủi ro phát sinh; (2) **Chiến lược Giảm thiểu (`Minimization strategies`)** — giảm mức độ thiệt hại nếu rủi ro xảy ra; và (3) **Kế hoạch Dự phòng (`Contingency plans`)** — chuẩn bị sẵn phương án hành động đối phó ngay khi rủi ro thực sự nổ ra!',
        'Xóa bỏ toàn bộ giai đoạn kiểm thử để bù thời gian rủi ro.',
        'Tăng gấp ba số lượng lập trình viên ở tuần cuối cùng.'
      ],
      correctAnswerIndex: 1,
      explanation: `💡 Phân biệt 3 chiến lược đối phó rủi ro trong Slide Quản lý rủi ro SE7:
• **Né tránh (Avoidance)**: Chủ động triệt tiêu khả năng xảy ra (vd: không dùng thư viện alpha chưa ổn định mà chọn thư viện chuẩn đã kiểm chứng).
• **Giảm thiểu (Minimization)**: Hạ thấp tác động trước khi rủi ro xảy ra (vd: luân chuyển cặp Pair programming / tài liệu hóa để nếu 1 người ốm thì người kia nắm sẵn việc).
• **Dự phòng (Contingency)**: "Nếu rủi ro ĐÃ XẢY RA thì kích hoạt ngay kế hoạch B nào?" (vd: kích hoạt máy chủ dự phòng hoặc quỹ dự phòng 10%).`
    }
  ]
};
