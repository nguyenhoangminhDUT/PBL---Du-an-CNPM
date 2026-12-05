// Chuyên đề SE3A: Phân tích, Thu thập & Thẩm định Yêu cầu Phần mềm (Slide SE3-Phan_tich_va_dac_ta.pdf - TS. Lê Thị Mỹ Hạnh)
module.exports = [
  // ==================== HARD ====================
  {
    difficulty: 'hard',
    difficultyRating: 1660,
    questionText: 'Theo cây phân loại Yêu cầu phi chức năng (Non-Functional Requirements) của Ian Sommerville trong bài giảng SE3, ba nhánh gốc của yêu cầu phi chức năng là gì và yêu cầu "Hệ thống phải mã hóa dữ liệu bệnh án theo luật bảo vệ quyền riêng tư y tế hiện hành" thuộc nhánh nào?',
    options: [
      'Gồm: Yêu cầu giao diện, Yêu cầu cơ sở dữ liệu, Yêu cầu phần cứng — thuộc nhánh Yêu cầu giao diện.',
      'Gồm: Yêu cầu sản phẩm (Product), Yêu cầu tổ chức (Organizational), Yêu cầu bên ngoài (External) — thuộc nhánh Yêu cầu bên ngoài (External / Legislative - Pháp lý & Riêng tư).',
      'Gồm: Yêu cầu người dùng, Yêu cầu hệ thống, Yêu cầu miền — thuộc nhánh Yêu cầu sản phẩm.',
      'Gồm: Yêu cầu hiệu năng, Yêu cầu bộ nhớ, Yêu cầu khả chuyển — thuộc nhánh Yêu cầu tổ chức.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Cây phân loại Yêu cầu phi chức năng - Sommerville, SE3):
Yêu cầu phi chức năng chia thành ĐÚNG 3 NHÁNH LỚN:
1. Yêu cầu Sản phẩm (Product requirements): đặc trưng lúc chạy của phần mềm — Hiệu năng (tốc độ, bộ nhớ), Độ tin cậy, Tính khả dụng (Usability), Tính khả chuyển (Portability).
2. Yêu cầu Tổ chức (Organizational requirements): quy định từ nội bộ khách hàng/công ty phát triển — Chuẩn quy trình, Ngôn ngữ/Môi trường cài đặt bắt buộc (Implementation), Tiến độ chuyển giao.
3. Yêu cầu Bên ngoài (External requirements): tác nhân ngoài hệ thống & tổ chức — Khả năng tương tác hệ khác, Đạo đức (Ethical), Pháp lý/Luật định (Legislative: An toàn & Quyền riêng tư)!
✅ Đáp án đúng: 3 nhánh Product / Organizational / External, và tuân thủ luật bảo mật y tế thuộc nhánh Yêu cầu bên ngoài (External).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1640,
    questionText: 'Trong kỹ thuật viết Yêu cầu phi chức năng, vì sao phát biểu "Hệ thống phải thật dễ sử dụng và hạn chế tối đa lỗi của nhân viên nhập liệu" bị coi là một Mục tiêu mơ hồ (Goal) chưa đạt chuẩn SRS, và cách viết lại nào đạt chuẩn Yêu cầu kiểm chứng được (Testable NFR)?',
    options: [
      'Phát biểu đó đã hoàn hảo, không cần sửa đổi gì thêm.',
      'Vì "dễ sử dụng" là cảm tính không thể viết ca kiểm thử nghiệm thu; phải chuyển thành độ đo định lượng kiểm tra được: ví dụ "Nhân viên mới sau 2 giờ đào tạo có thể nhập trung bình 30 hóa đơn/giờ với tổng số lỗi nhập liệu không vượt quá 2 lỗi/ngày".',
      'Phải đổi thành mã giả thuật toán sắp xếp nhanh QuickSort.',
      'Chỉ cần đổi chữ "hệ thống" thành tên cơ sở dữ liệu PostgreSQL là đủ.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Goal vs Testable Non-Functional Requirement - SE3):
• Mục tiêu (Goal): Nêu ý định chung mang tính định tính của khách hàng ("nhanh", "dễ dùng", "an toàn cao") -> Rất dễ gây tranh cãi khi nghiệm thu vì không đo được!
• Yêu cầu phi chức năng kiểm tra được (Verifiable/Testable NFR): Gắn với ĐỘ ĐO ĐỊNH LƯỢNG cụ thể (Tốc độ: phản hồi < 2s; Kích thước: RAM < 512MB; Dễ dùng: thời gian đào tạo ≤ 2 giờ, tỉ lệ lỗi ≤ 2/ngày; Độ tin cậy: thời gian dừng máy < 1 giờ/năm).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1620,
    questionText: 'Theo bài giảng SE3, hai khó khăn đặc thù lớn nhất khi thu thập và phân tích Yêu cầu miền ứng dụng (Domain Requirements — như công thức tính giảm tốc phanh tàu hỏa hay nghiệp vụ kế toán ngân hàng) là gì?',
    options: [
      'Chi phí mua máy in cao và tốc độ mạng chậm.',
      'Tính khó hiểu (Understandability — được viết bằng thuật ngữ/công thức chuyên ngành sâu của miền đó khiến kỹ sư phần mềm dễ hiểu sai) và Tính ngầm định / Nhân chứng (Implicitness — chuyên gia miền coi kiến thức đó là hiển nhiên ai cũng biết nên không chủ động nói ra).',
      'Khách hàng luôn viết sẵn mã nguồn C++ cho yêu cầu miền.',
      'Yêu cầu miền không bao giờ ảnh hưởng đến yêu cầu chức năng.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Các vấn đề của Yêu cầu miền - Domain Requirements, SE3):
Yêu cầu miền xuất phát từ bản chất lĩnh vực ứng dụng (y tế, hàng không, ngân hàng, vật lý...) chứ không phải sở thích cá nhân người dùng. Hai rủi ro chí mạng:
1. Khó hiểu (Understandability): Dùng ký hiệu, phương trình, thuật ngữ chuyên ngành mà kỹ sư CNTT không am hiểu.
2. Ngầm định / Nhân chứng (Implicitness): Chuyên gia trong ngành thấy quá quen thuộc nên bỏ qua không nhắc tới trong phỏng vấn -> dẫn tới phần mềm thiếu quy tắc cốt lõi của ngành!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1600,
    questionText: 'Khi sử dụng Ngôn ngữ tự nhiên để viết tài liệu đặc tả yêu cầu, bài giảng SE3 chỉ rõ 3 vấn đề cố hữu thường gặp nhất là gì?',
    options: [
      'Tốn bộ nhớ lưu trữ, không gõ được tiếng Việt và không in ra giấy được.',
      '(1) Thiếu tính rõ ràng / Nhập nhằng (Lack of clarity), (2) Nhầm lẫn giữa các loại yêu cầu (Requirements confusion — trộn lẫn chức năng, phi chức năng và thiết kế), và (3) Gộp chung nhiều yêu cầu vào một câu phức (Requirements amalgamation).',
      'Quá chặt chẽ về mặt toán học khiến khách hàng không đọc nổi.',
      'Tự động phát hiện mâu thuẫn mà không cần con người xem xét.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Vấn đề của Ngôn ngữ tự nhiên trong đặc tả - SE3):
3 nhược điểm kinh điển của ngôn ngữ tự nhiên:
1. Thiếu rõ ràng (Lack of clarity): Từ ngữ đa nghĩa, phụ thuộc ngữ cảnh.
2. Nhầm lẫn yêu cầu (Requirements confusion): Không tách bạch yêu cầu chức năng, phi chức năng, mục tiêu và chi tiết kiến trúc.
3. Gộp yêu cầu (Requirements amalgamation): Viết nhiều yêu cầu độc lập dồn trong một đoạn văn dài gây khó truy vết (Traceability) và kiểm thử.
👉 Giải pháp khắc phục: Dùng mẫu biểu chuẩn hóa (Structured natural language forms), bảng quyết định, ngôn ngữ thiết kế hoặc sơ đồ đồ họa bổ trợ.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1580,
    questionText: 'Tại sao việc Thẩm định yêu cầu (Requirements Validation) lại cực kỳ quan trọng trước khi chuyển sang Thiết kế và Lập trình, xét theo chi phí sửa lỗi và 5 tiêu chí kiểm tra trong bài giảng SE3?',
    options: [
      'Vì sửa lỗi yêu cầu sau khi hệ thống đã bàn giao vận hành có thể tốn chi phí GẤP TỚI 100 LẦN so với sửa một lỗi cài đặt đơn giản; thẩm định phải kiểm tra đủ 5 tiêu chí: Tính hợp lệ (Validity), Tính nhất quán (Consistency), Tính đầy đủ (Completeness), Tính thực tế (Realism) và Tính kiểm tra được (Verifiability).',
      'Vì thẩm định yêu cầu giúp tự động biên dịch tài liệu Word sang tệp thực thi `.exe`.',
      'Vì chi phí sửa lỗi yêu cầu lúc vận hành rẻ hơn 10 lần so với sửa lúc phân tích.',
      'Vì sau khi thẩm định yêu cầu thì không cần kiểm thử phần mềm nữa.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide Thẩm định yêu cầu - SE3):
• Quy luật kinh tế: Sửa 1 lỗi yêu cầu bị lọt tới giai đoạn vận hành tốn gấp ~100 lần sửa lỗi code (vì phải làm lại từ đặc tả -> kiến trúc -> mã nguồn -> kiểm thử -> tài liệu -> đào tạo lại!).
• 5 tiêu chí bắt buộc kiểm tra khi thẩm định SRS:
  1. Hợp lệ (Validity): Có đúng thứ người dùng thực sự cần không?
  2. Nhất quán (Consistency): Có hai yêu cầu nào mâu thuẫn nhau không?
  3. Đầy đủ (Completeness): Đã đủ mọi chức năng và ràng buộc chưa?
  4. Thực tế (Realism): Có làm được với công nghệ, ngân sách, tiến độ hiện có không?
  5. Kiểm tra được (Verifiability): Có thể thiết kế bộ test case nghiệm thu khách quan không?`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1560,
    questionText: 'Trong phân loại các yêu cầu dễ biến đổi (Volatile Requirements) của giai đoạn Phân tích yêu cầu, hãy ghép nối đúng 4 loại yêu cầu biến động theo nguyên nhân phát sinh của chúng:',
    options: [
      'Yêu cầu tĩnh, Yêu cầu động, Yêu cầu tuần tự, Yêu cầu đệ quy.',
      'Yêu cầu thay đổi/khả biến (Mutable — do môi trường/chính sách thuế đổi), Yêu cầu nảy sinh (Emergent — chỉ lộ diện khi người dùng thấy hệ thống hình thành), Yêu cầu hệ quả (Consequential — phát sinh do tác động của máy tính hóa lên quy trình công việc), và Yêu cầu tương thích (Compatibility — phụ thuộc quy trình/thiết bị các phòng ban khác).',
      'Yêu cầu đầu vào, Yêu cầu xử lý, Yêu cầu đầu ra, Yêu cầu lưu trữ.',
      'Yêu cầu phần cứng, Yêu cầu mạng, Yêu cầu điện năng, Yêu cầu làm mát.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Yêu cầu bền vững vs Yêu cầu biến động - SE3):
- Yêu cầu bền vững (Enduring requirements): Gắn với hoạt động cốt lõi của tổ chức (vd bệnh viện luôn có bác sĩ, y tá, khám bệnh) -> ít đổi.
- Yêu cầu biến động (Volatile requirements) chia làm 4 loại rất hay hỏi thi:
  1. Khả biến (Mutable): Môi trường ngoài thay đổi (luật thuế mới, quy chế đào tạo mới).
  2. Nảy sinh (Emergent): Lúc đầu khách hàng chưa nghĩ ra, khi xem bản mẫu mới nảy sinh.
  3. Hệ quả (Consequential): Khi đưa phần mềm vào làm thay đổi cách làm việc cũ, kéo theo yêu cầu mới.
  4. Tương thích (Compatibility): Thay đổi để khớp với hệ thống/quy trình bộ phận khác trong doanh nghiệp.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1540,
    questionText: 'Hai tính chất lý tưởng mà tập các Yêu cầu chức năng trong SRS cần đạt tới là Tính đầy đủ (Completeness) và Tính nhất quán/gắn bó (Consistency). Chúng được định nghĩa chính xác như thế nào?',
    options: [
      'Đầy đủ là viết càng nhiều trang càng tốt; Nhất quán là dùng chung một phông chữ.',
      'Đầy đủ (Completeness) nghĩa là mọi dịch vụ và thông tin mà người dùng cần đều phải được định nghĩa đầy đủ; Nhất quán (Consistency) nghĩa là các yêu cầu không được chứa bất kỳ định nghĩa trái ngược hay mâu thuẫn logic nào với nhau.',
      'Đầy đủ là cài đặt sẵn mã nguồn; Nhất quán là chỉ cho phép một người dùng đăng nhập.',
      'Đầy đủ và Nhất quán luôn tự động đạt được 100% ngay ở bản nháp đầu tiên của hệ thống lớn.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Tính đầy đủ và Nhất quán của Yêu cầu - SE3):
• Đầy đủ (Completeness): Tất cả các dịch vụ người dùng yêu cầu đều đã được đặc tả không bỏ sót.
• Nhất quán (Consistency): Không có sự xung đột, mâu thuẫn giữa các yêu cầu (ví dụ chỗ này quy định chốt sổ lúc 17h, chỗ khác quy định chốt sổ lúc 24h cho cùng nghiệp vụ).
⚠️ Lưu ý thực tế trong slide: Với hệ thống lớn và phức tạp, gần như KHÔNG THỂ đạt hoàn hảo 100% cả Đầy đủ lẫn Nhất quán ngay từ đầu vì con người dễ mắc sót và các Stakeholders khác nhau có nhu cầu xung đột nhau!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1520,
    questionText: 'Khi tiến hành Nghiên cứu khả thi (Feasibility Study) ở đầu quy trình Kỹ nghệ yêu cầu, ba khía cạnh cốt lõi cần đánh giá để trả lời câu hỏi "Có nên tiếp tục đầu tư phát triển hệ thống này không?" là gì, và khía cạnh nào KHÔNG tách thành một loại khả thi độc lập?',
    options: [
      'Ba trụ cột là Khả thi Kinh tế, Khả thi Kỹ thuật/Công nghệ, Khả thi Vận hành/Tổ chức; còn "Khả thi về chất lượng" KHÔNG tách thành loại phân tích khả thi riêng.',
      'Ba trụ cột là Khả thi Giao diện, Khả thi Lập trình, Khả thi Gỡ lỗi; còn Khả thi Kinh tế không cần xét.',
      'Chỉ xét duy nhất Khả thi Kỹ thuật vì mọi dự án CNTT đều không giới hạn ngân sách.',
      'Ba trụ cột là Khả thi Quảng cáo, Khả thi Nhân sự, Khả thi Chất lượng.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide Nghiên cứu khả thi - SE3):
Nghiên cứu khả thi là một khảo sát ngắn, tập trung đầu dự án xoay quanh 3 câu hỏi sống còn:
1. Khả thi Kỹ thuật / Công nghệ: Công nghệ và phần cứng/phần mềm hiện tại có xây dựng được hệ thống không?
2. Khả thi Kinh tế / Tài chính: Lợi ích thu về có vượt chi phí đầu tư trong ngân sách & tiến độ cho phép không?
3. Khả thi Vận hành / Thực hiện: Hệ thống có phù hợp quy trình nghiệp vụ của tổ chức và được người dùng thực sự đưa vào sử dụng không?
⚠️ Bẫy hay ra thi: "Khả thi về chất lượng" KHÔNG phải tên một nhánh độc lập của Feasibility Study!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1500,
    questionText: 'Ba mức độ tài liệu hóa yêu cầu phần mềm từ khái quát đến chi tiết phục vụ cho các nhóm độc giả khác nhau theo bài giảng SE3 bao gồm những mức nào và ai là đối tượng đọc chính của từng mức?',
    options: [
      '(1) Yêu cầu người dùng (User requirements — viết bằng ngôn ngữ tự nhiên + biểu đồ đơn giản cho quản lý khách hàng & người dùng cuối), (2) Yêu cầu hệ thống (System requirements — đặc tả chi tiết dịch vụ/ràng buộc đóng vai trò hợp đồng giữa khách hàng & nhà thầu), (3) Đặc tả thiết kế phần mềm (Software design specification — mô tả trừu tượng kiến trúc/thiết kế làm cơ sở cho lập trình viên).',
      'Chỉ có duy nhất một bản mã nguồn dùng chung cho cả giám đốc khách hàng và lập trình viên.',
      '(1) Hướng dẫn sử dụng, (2) Hóa đơn tài chính, (3) Biên bản bàn giao máy tính.',
      '(1) Kịch bản kiểm thử đơn vị, (2) Sơ đồ mạch điện, (3) Tệp cấu hình mạng.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide Các mức độ mô tả yêu cầu & Đối tượng đọc - SE3):
1. Yêu cầu người dùng (User Requirements): Ngôn ngữ tự nhiên + sơ đồ tổng quan nêu hệ thống cung cấp dịch vụ gì & ràng buộc vận hành gì -> dành cho Quản lý khách hàng, Người dùng cuối, Kiến trúc sư khách hàng.
2. Yêu cầu hệ thống (System Requirements / Functional Spec): Tài liệu có cấu trúc chi tiết hóa chức năng, dịch vụ, ràng buộc vận hành chính xác -> đóng vai trò HỢP ĐỒNG giữa Khách hàng và Nhà thầu phát triển!
3. Đặc tả thiết kế phần mềm (Software Design Specification): Mô tả trừu tượng thiết kế phần mềm làm nền cho thiết kế chi tiết & cài đặt -> dành riêng cho Kỹ sư thiết kế & Lập trình viên.`
  },

  // ==================== MEDIUM ====================
  {
    difficulty: 'medium',
    difficultyRating: 1380,
    imageUrl: '/images/use_case_campaign_diagram.svg',
    questionText: 'Quan sát lược đồ Use Case của Hệ thống Quản lý Chiến dịch minh họa kèm theo, phát biểu nào sau đây là SAI?',
    options: [
      '"Kiểm tra ngân quỹ chiến dịch" là use case mở rộng (Extend) từ use case "In tóm tắt chiến dịch".',
      '"Tìm kiếm chiến dịch theo tháng" là use case mở rộng (Extend) từ use case "Tìm kiếm chiến dịch".',
      '"Thống kê doanh thu chiến dịch theo quý" là use case cơ bản (Base use case) nối trực tiếp với tác nhân.',
      '"Quản lý chiến dịch" là use case cơ bản của hệ thống.'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức cốt lõi (Đọc lược đồ Use Case UML):
• Quan hệ \`<<include>>\`: Use case cơ sở LUÔN LUÔN gọi use case được bao gồm (mũi tên nét đứt từ Base -> Included, ví dụ "Mượn sách" \`<<include>>\` "Đăng nhập/Kiểm tra thẻ").
• Quan hệ \`<<extend>>\`: Use case mở rộng chỉ thực hiện TÙY CHỌN khi thỏa điều kiện mở rộng (mũi tên nét đứt hướng từ Extending -> Base).
✅ Trên lược đồ Hệ thống Quản lý Chiến dịch: Các use case cơ bản nối trực tiếp với tác nhân là "Quản lý chiến dịch", "Tìm kiếm chiến dịch", "In tóm tắt chiến dịch", "Thống kê doanh thu"; còn "Thống kê doanh thu chiến dịch theo quý" là use case MỞ RỘNG (Extend) chứ KHÔNG phải use case cơ bản!`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1365,
    questionText: 'Trong sơ đồ Use Case của Hệ thống Quản lý Thư viện, "Thủ thư" thực hiện các chức năng "Mượn sách", "Trả sách" và bắt buộc luôn phải thực hiện "Xác thực đăng nhập" như một phần không thể thiếu khi thực hiện các chức năng đó. Quan hệ UML chuẩn giữa "Mượn sách" và "Xác thực đăng nhập" là gì?',
    options: [
      'Mối quan hệ Bao gồm (`<<include>>`), mũi tên nét đứt hướng từ "Mượn sách" sang "Xác thực đăng nhập".',
      'Mối quan hệ Mở rộng (`<<extend>>`), mũi tên hướng từ "Mượn sách" sang "Xác thực đăng nhập".',
      'Mối quan hệ Tổng quát hóa / Kế thừa (Generalization) giữa hai tác nhân.',
      'Không có bất kỳ mối quan hệ nào giữa hai Use Case.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Phân biệt \`<<include>>\` và \`<<extend>>\` trong UML):
• \`<<include>>\` (Bao gồm - BẮT BUỘC): Hành vi dùng chung luôn được thực thi mỗi khi chạy Use Case chính. Mũi tên nét đứt vẽ từ Use Case cơ sở -> Use Case bị bao gồm (\`Mượn sách --<<include>>--> Xác thực\`).
• \`<<extend>>\` (Mở rộng - TÙY ĐIỀU KIỆN): Hành vi phụ chỉ xảy ra trong một số trường hợp đặc biệt (vd: \`Trả sách <--<<extend>>-- Phạt quá hạn\` khi trả trễ). Mũi tên nét đứt vẽ ngược từ Use Case phụ -> Use Case cơ sở!`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1350,
    questionText: 'Nguyên lý tư duy sống còn nhất khi biên soạn Tài liệu Đặc tả Yêu cầu Phần mềm (SRS) để không lấn sân sang giai đoạn Thiết kế là gì?',
    options: [
      'Mô tả chi tiết thuật toán sắp xếp, cấu trúc bảng khóa ngoại vật lý và mã giả từng hàm (HOW).',
      'Tập trung mô tả rõ ràng hệ thống PHẢI LÀM GÌ (WHAT) và các ràng buộc chất lượng cần thỏa mãn, tuyệt đối không áp đặt sớm chi tiết cài đặt bên trong hệ thống làm như thế nào (HOW).',
      'Viết toàn bộ tài liệu bằng mã nguồn Java hoặc C#.',
      'Đưa đầy đủ cẩm nang hướng dẫn sử dụng từng nút bấm cho người dùng cuối vào SRS.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Nguyên tắc viết SRS - IEEE 830 / SE3):
- Phân tích & Đặc tả yêu cầu trả lời câu hỏi WHAT (Hệ thống giải quyết bài toán gì? Cung cấp dịch vụ gì? Ràng buộc gì?).
- Thiết kế & Cài đặt trả lời câu hỏi HOW (Cấu trúc mô-đun, giải thuật, cấu trúc dữ liệu nội bộ làm ra sao?).
⚠️ Lưu ý thêm: "Hướng dẫn sử dụng (User Manual)" là tài liệu riêng cho người dùng cuối, KHÔNG nằm trong SRS!`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1335,
    questionText: 'Theo quy ước chuẩn IEEE khi viết các câu đặc tả yêu cầu bằng ngôn ngữ có cấu trúc, sự khác nhau giữa từ khóa "PHẢI / SHALL" và "NÊN / SHOULD" là gì?',
    options: [
      '"SHALL" dùng cho yêu cầu tùy chọn có cũng được, "SHOULD" dùng cho yêu cầu bắt buộc.',
      '"PHẢI (SHALL)" biểu thị yêu cầu BẮT BUỘC có tính ràng buộc hợp đồng mà hệ thống phải thỏa mãn khi nghiệm thu; còn "NÊN (SHOULD)" biểu thị yêu cầu MONG MUỐN / khuyến nghị (nếu thực hiện được thì tốt nhưng không bắt buộc cứng).',
      'Cả hai từ đều hoàn toàn giống nhau và có thể thay thế tùy ý.',
      '"SHALL" chỉ dùng cho phần cứng, "SHOULD" chỉ dùng cho phần mềm.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Quy tắc viết yêu cầu - SE3):
Trong SRS chuẩn IEEE 830 / 29148:
• \`SHALL\` (Phải): Yêu cầu bắt buộc (Mandatory requirement) — tiêu chí cứng để kiểm thử chấp nhận.
• \`SHOULD\` (Nên): Yêu cầu mong muốn / ưu tiên thấp hơn (Desirable requirement).
• \`WILL\` (Sẽ): Tuyên bố sự kiện thực tế xảy ra từ môi trường bên ngoài chứ không phải nghĩa vụ thiết kế.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1320,
    questionText: 'Bốn kỹ thuật chính được sử dụng để Thẩm định yêu cầu (Requirements Validation) trong bài giảng SE3 bao gồm những kỹ thuật nào?',
    options: [
      'Kiểm thử đơn vị, Kiểm thử đột biến, Gỡ lỗi ngược và Tái cấu trúc mã.',
      '(1) Xem xét/Duyệt lại yêu cầu (Requirements reviews), (2) Làm bản mẫu (Prototyping), (3) Sinh ca kiểm thử từ yêu cầu (Test-case generation), và (4) Phân tích tính nhất quán tự động bằng công cụ CASE.',
      'Phỏng vấn tuyển dụng, Lập bảng lương, Đấu thầu phần cứng và Bảo trì định kỳ.',
      'Viết mã hợp ngữ, Biên dịch tĩnh, Nén dữ liệu và Sao lưu đám mây.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide 4 Kỹ thuật thẩm định yêu cầu - SE3):
1. Duyệt yêu cầu (Requirements Reviews): Nhóm đọc duyệt hệ thống SRS dùng danh sách câu hỏi kiểm tra (Checklist) — kỹ thuật phổ biến và hiệu quả nhất!
2. Bản mẫu (Prototyping): Cho người dùng trải nghiệm mô hình chạy thử để xác nhận đúng nhu cầu.
3. Tạo Test-case: Thử thiết kế test case cho từng yêu cầu ngay trên giấy — nếu một yêu cầu rất khó hoặc không thể viết test case thì chứng tỏ yêu cầu đó đang MƠ HỒ / thiếu thực tế!
4. Phân tích nhất quán tự động (Automated consistency analysis): Nếu yêu cầu biểu diễn trên công cụ CASE bán hình thức/hình thức.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1305,
    questionText: 'Năm nguyên lý cốt lõi của Phân tích yêu cầu (5 Analysis Principles) theo bài giảng SE3 bao gồm những nội dung nào?',
    options: [
      '(1) Biểu diễn và hiểu miền thông tin của bài toán, (2) Định nghĩa các chức năng phần mềm phải thực hiện, (3) Biểu diễn hành vi của phần mềm theo sự kiện ngoài, (4) Phân hoạch các mô hình thông tin/chức năng/hành vi theo phân cấp từ tổng quát đến chi tiết, (5) Quá trình phân tích đi từ thông tin bản chất (Essential) sang chi tiết thực hiện.',
      'Chỉ vẽ sơ đồ lớp UML mà bỏ qua miền thông tin và hành vi.',
      'Viết mã trước, hỏi khách hàng sau, bỏ qua tài liệu, không phân hoạch và cấm thay đổi.',
      'Chỉ tập trung ước lượng chi phí phần cứng và tuyển dụng lập trình viên.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 5 Nguyên lý phân tích yêu cầu - Pressman / SE3):
Nhớ gọn 5 từ khóa vàng của Phân tích yêu cầu:
1. Miền thông tin (Information domain: dữ liệu vào, ra, kho lưu trữ),
2. Chức năng (Functions),
3. Hành vi (Behavior - phản ứng với sự kiện ngoại cảnh),
4. Phân hoạch phân cấp (Partitioning - chia để trị giảm độ phức tạp),
5. Từ Bản chất đến Chi tiết (Essential view -> Implementation view).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1290,
    questionText: 'Trong cấu trúc tài liệu SRS theo tiêu chuẩn IEEE 830 / ISO/IEC/IEEE 29148, hãy phân loại ĐÚNG 3 phát biểu yêu cầu sau vào đúng mục chuyên môn:\n(1) "Hệ thống phải xử lý đồng thời tối thiểu 500 giao dịch thanh toán/giây."\n(2) "Hệ thống bắt buộc phát triển bằng Java Spring Boot và lưu trữ trên PostgreSQL."\n(3) "Mọi kết nối truyền qua HTTPS và mật khẩu băm bằng BCrypt."',
    options: [
      '(1) Ràng buộc thiết kế | (2) Hiệu năng | (3) Giao diện phần cứng',
      '(1) Yêu cầu Hiệu năng (Performance) | (2) Ràng buộc thiết kế / cài đặt (Design Constraints) | (3) Thuộc tính chất lượng phần mềm — Bảo mật (Security Attributes)',
      'Cả (1), (2) và (3) đều là Yêu cầu chức năng nghiệp vụ (Functional Requirements)',
      '(1) Phạm vi dự án | (2) Đặc điểm người dùng | (3) Từ điển thuật ngữ'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Cấu trúc Phần 3 của SRS chuẩn IEEE 830 / 29148):
- Mục 3.1: Giao diện bên ngoài (4 loại: Người dùng UI, Phần cứng, Phần mềm/API, Truyền thông mạng).
- Mục 3.2: Các yêu cầu chức năng (Functional Requirements).
- Mục 3.3 / 3.4: Yêu cầu Hiệu năng (Performance: số người dùng đồng thời, độ trễ, thông lượng). -> Khớp câu (1)!
- Mục 3.6: Ràng buộc thiết kế (Design Constraints: bắt buộc ngôn ngữ, chuẩn công nghiệp, hệ CSDL). -> Khớp câu (2)!
- Mục 3.8: Thuộc tính chất lượng hệ thống (Security, Reliability, Availability, Maintainability). -> Khớp câu (3)!`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1270,
    questionText: 'Kỹ thuật thu thập yêu cầu nào sau đây sử dụng các vòng khảo sát lấy ý kiến chuyên gia làm việc ĐỘC LẬP và ẨN DANH (có tổng hợp phản hồi qua từng vòng) để tránh hiệu ứng đám đông hoặc sự áp đặt của người có chức vụ cao?',
    options: [
      'Quan sát thực địa tại chỗ (Ethnography / Observation).',
      'Phương pháp chuyên gia Delphi.',
      'Phỏng vấn trực diện 1–1 không cấu trúc.',
      'Kiểm thử hộp đen.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Các kỹ thuật thu thập yêu cầu):
• Phỏng vấn (Đóng / Mở): trao đổi trực tiếp (bài giảng khuyên nhóm phỏng vấn nên có ≥ 2 người: 1 hỏi, 1 ghi chép quan sát).
• Hội thảo có điều phối (Facilitated Workshop / FAST / JAD): đưa khách hàng & đội phát triển họp tập trung có người điều phối để chốt nhanh yêu cầu cơ sở.
• Quan sát tại chỗ (Observation / Ethnography): phát hiện các thao tác thực tế ngầm định mà người dùng không kể hết khi phỏng vấn.
• Phương pháp Delphi: lấy ý kiến chuyên gia ẩn danh qua nhiều vòng cho tới khi hội tụ đồng thuận khách quan!`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1250,
    questionText: 'Mục "Đặc điểm người dùng" (User Characteristics) trong Phần 2 của tài liệu SRS có vai trò phân tích trực tiếp nhất là gì?',
    options: [
      'Lưu danh sách số điện thoại khách hàng để bộ phận kinh doanh gọi chào hàng.',
      'Làm rõ trình độ chuyên môn, kỹ năng tin học, tần suất sử dụng và điều kiện làm việc của từng nhóm người dùng để làm cơ sở thiết kế giao diện (Usability) và các yêu cầu phi chức năng phù hợp.',
      'Thay thế hoàn toàn cho sơ đồ cơ sở dữ liệu.',
      'Quy định mức lương cho lập trình viên dự án.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Cấu trúc Phần 2 - Overall Description của SRS):
Hiểu người dùng là chuyên gia CNTT dùng phím tắt hàng ngày hay người cao tuổi ít dùng máy tính sẽ quyết định trực tiếp các yêu cầu về độ dễ học, trợ giúp trực tuyến, phòng ngừa lỗi nhập liệu và giao diện UI/UX.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1230,
    questionText: 'Trong 4 phát biểu dưới đây của một hệ thống quản lý bán hàng và quảng cáo (có dữ liệu tăng trưởng 100 MB/năm), phát biểu nào là một Yêu cầu CHỨC NĂNG (Functional Requirement)?',
    options: [
      'Hệ thống phải phản hồi mọi thao tác tìm kiếm khách hàng trong vòng tối đa 2 giây.',
      'Hệ thống phải cho phép nhân viên kinh doanh nhập chi tiết chiến dịch quảng cáo và tự động tổng hợp báo cáo doanh thu hàng tháng theo từng phòng ban.',
      'Hệ thống phải có dung lượng lưu trữ khởi tạo 500 MB và mở rộng đáp ứng mức tăng 100 MB mỗi năm.',
      'Nhân viên sử dụng hệ thống mới phải giảm tối thiểu 50% tỷ lệ nhập sai so với quy trình giấy tờ cũ.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Mẹo phân biệt cực nhanh Yêu cầu Chức năng vs Phi chức năng khi thi:
• Yêu cầu CHỨC NĂNG: Trả lời "Hệ thống cung cấp dịch vụ/xử lý nghiệp vụ gì cho đầu vào cụ thể?" -> Nhập chi tiết chiến dịch, Thêm/Xem/Sửa/Xóa danh mục, Xuất báo cáo doanh thu!
• Yêu cầu PHI CHỨC NĂNG: Ràng buộc về tốc độ (≤ 2 giây), dung lượng/khả năng mở rộng (500MB + 100MB/năm), độ tin cậy/tỷ lệ lỗi người dùng (giảm 50% lỗi), bảo mật phân quyền.`
  },

  // ==================== EASY ====================
  {
    difficulty: 'easy',
    difficultyRating: 1020,
    questionText: 'Trong Công nghệ phần mềm, sản phẩm bàn giao chính thức quan trọng nhất kết thúc giai đoạn Phân tích yêu cầu là tài liệu nào và ai giữ vai trò chính biên soạn tài liệu đó?',
    options: [
      'Tài liệu Đặc tả Yêu cầu Phần mềm — SRS (Software Requirements Specification), do Phân tích viên hệ thống / nghiệp vụ (System Analyst / BA) chủ trì biên soạn.',
      'Tệp mã nguồn đã biên dịch, do Kiểm thử viên biên soạn.',
      'Hợp đồng thuê máy chủ vật lý, do Quản trị mạng biên soạn.',
      'Sách hướng dẫn cài đặt Windows, do Khách hàng biên soạn.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide SE3):
- SRS = Software Requirements Specification (Tài liệu đặc tả yêu cầu phần mềm).
- Người viết chính: Phân tích viên (System Analyst / Business Analyst) phối hợp chặt chẽ với khách hàng.
- Đối tượng sử dụng SRS: Khách hàng (xác nhận đúng nhu cầu), Đội thiết kế & lập trình (xây dựng hệ thống), Đội kiểm thử Tester (viết kịch bản kiểm thử hệ thống & nghiệm thu).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 990,
    questionText: 'Quy trình Kỹ nghệ yêu cầu (Requirements Engineering) tiêu chuẩn gồm 4 giai đoạn chính diễn ra theo trình tự logic nào?',
    options: [
      'Khảo sát / Thu thập yêu cầu → Phân tích & Thương lượng → Đặc tả yêu cầu (viết SRS) → Thẩm định / Kiểm chứng yêu cầu.',
      'Viết mã nguồn → Kiểm thử đơn vị → Đặc tả yêu cầu → Khảo sát khách hàng.',
      'Thẩm định yêu cầu → Đặc tả → Khảo sát → Bảo trì.',
      'Thiết kế cơ sở dữ liệu → Vẽ giao diện → Định giá → Thanh lý.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide Tiến trình phân tích yêu cầu - SE3):
Trình tự 4 bước chuẩn (trong thực tế lặp xoắn ốc đan xen nhau):
1. Khảo sát khả thi & Thu thập/Khơi gợi yêu cầu (Elicitation),
2. Phân tích, phân loại & thương lượng yêu cầu (Analysis & Negotiation),
3. Đặc tả tài liệu yêu cầu (Specification -> SRS),
4. Thẩm định/Xác nhận yêu cầu (Validation) cùng các bên liên quan.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 960,
    questionText: 'Khả năng theo dõi xuyên suốt mối liên kết hai chiều của một yêu cầu từ nguồn gốc đề xuất của khách hàng → mục đặc tả trong SRS → mô-đun thiết kế/mã nguồn → ca kiểm thử tương ứng được gọi là tính chất gì?',
    options: [
      'Tính khả chuyển (Portability).',
      'Tính truy vết yêu cầu (Requirements Traceability).',
      'Tính đa hình (Polymorphism).',
      'Tính đóng gói (Encapsulation).'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi:
Tính truy vết (Traceability — thường quản lý bằng Ma trận truy vết yêu cầu RTM) đảm bảo: (1) Không một yêu cầu nào trong SRS bị bỏ quên khi thiết kế/kiểm thử, và (2) Khi 1 yêu cầu thay đổi, biết ngay những mô-đun và test case nào bị ảnh hưởng!`
  },
  {
    difficulty: 'easy',
    difficultyRating: 930,
    questionText: 'Tác vụ nào sau đây KHÔNG thuộc phạm vi của hoạt động Phân tích và Đặc tả yêu cầu phần mềm?',
    options: [
      'Nhận diện vấn đề, làm rõ miền thông tin và mô hình hóa yêu cầu.',
      'Thẩm định và xem xét tính nhất quán của yêu cầu với các bên liên quan.',
      'Đặc tả chi tiết giải thuật xử lý nội bộ của từng hàm và định giá/tổng hợp mạch phần cứng.',
      'Phân loại yêu cầu chức năng, phi chức năng và yêu cầu miền ứng dụng.'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức cốt lõi:
Đặc tả giải thuật chi tiết thuộc về giai đoạn Thiết kế chi tiết (HOW), và định giá/tổng hợp không phải tác vụ kỹ thuật của phân tích yêu cầu phần mềm.`
  }
];
