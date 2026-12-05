// Chuyên đề SE1: Tổng quan về Công nghệ phần mềm (Slide SE1-Tong_quan.pdf - TS. Lê Thị Mỹ Hạnh)
module.exports = [
  // ==================== HARD ====================
  {
    difficulty: 'hard',
    difficultyRating: 1660,
    questionText: 'Theo báo cáo điều tra nổi tiếng của Cơ quan Kiểm toán Chính phủ Mỹ (GAO - 1982) trên các dự án phần mềm trị giá 68 triệu USD được trích dẫn trong bài giảng Tổng quan CNPM, tỷ lệ phần mềm "được trả tiền nhưng KHÔNG bao giờ được đưa vào sử dụng" và tỷ lệ "dùng tốt ngay như bàn giao" lần lượt là bao nhiêu?',
    options: [
      '29% không được sử dụng và 19% dùng tốt ngay.',
      '47% được giao nhưng không bao giờ được sử dụng và chỉ có 2% dùng tốt nguyên bản (thêm 3% dùng được sau khi sửa đổi).',
      '19% không được sử dụng và 47% dùng tốt ngay sau nghiệm thu.',
      '80% không được sử dụng và 20% dùng tốt ngay.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Khủng hoảng phần mềm - Số liệu GAO 1982, 68 triệu USD):
Đây là bộ con số kinh điển rất hay hỏi trong đề trắc nghiệm CNPM của Khoa CNTT - ĐHBK Đà Nẵng:
• 47%: Đã bàn giao & thanh toán nhưng KHÔNG BAO GIỜ được sử dụng!
• 29%: Đã trả tiền nhưng KHÔNG bàn giao được sản phẩm!
• 19%: Bị hủy bỏ hoặc phải làm lại hoàn toàn!
• 3%: Chỉ dùng được sau khi phải sửa đổi thêm!
• 2%: Dùng tốt đúng như khi bàn giao!
✅ Đáp án đúng: 47% không được sử dụng và chỉ 2% dùng tốt nguyên bản.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1640,
    questionText: 'Sự kiện thảm họa tên lửa đẩy Ariane 5 của Châu Âu phát nổ chỉ sau 37 giây phóng vào năm 1996 (gây thiệt hại khoảng 500 triệu USD) bắt nguồn từ lỗi phần mềm nào dưới đây?',
    options: [
      'Viết nhầm dấu phẩy thay cho dấu chấm trong câu lệnh vòng lặp `DO/FOR` của ngôn ngữ Fortran.',
      'Lỗi tràn số (Overflow exception) khi chuyển đổi kiểu dữ liệu số thực dấu phẩy động 64-bit sang số nguyên có dấu 16-bit trong mô-đun tái sử dụng viết bằng ngôn ngữ Ada.',
      'Hệ thống điều khiển bị tấn công từ chối dịch vụ (DDoS) qua mạng Internet.',
      'Thiếu bộ nhớ ổ cứng để lưu nhật ký hành trình bay.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Các thảm họa lỗi phần mềm lịch sử):
Cần phân biệt chính xác 3 ví dụ lịch sử trong slide bài giảng SE1:
1. Dự án HĐH IBM OS/360 (1963–1966): >1 triệu dòng lệnh, 5.000 người-năm, 200 triệu USD, trễ hạn và hàng ngàn lỗi.
2. Tàu thăm dò sao Kim (Mariner 1): thất bại do lỗi cú pháp vòng lặp \`FOR/DO\` trong ngôn ngữ Fortran (dấu chấm/phẩy).
3. Tên lửa Ariane 5 (1996, thiệt hại 500 triệu USD): lỗi ép kiểu số thực 64-bit sang số nguyên 16-bit gây tràn số trong mã nguồn Ada tái sử dụng từ Ariane 4!
✅ Đáp án đúng: Lỗi chuyển đổi số thực 64-bit sang số nguyên 16-bit trong ngôn ngữ Ada.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1610,
    questionText: 'Khi so sánh đường cong tỷ lệ hỏng hóc theo thời gian giữa Phần cứng (đường cong hình bồn tắm - Bathtub curve) và Phần mềm, tại sao phần mềm KHÔNG bị "hao mòn vật lý" (Wear out) nhưng lại bị "thoái hóa" (Deteriorate) theo thời gian?',
    options: [
      'Vì các tệp mã nguồn lưu trên đĩa từ tự động bị oxy hóa sau vài năm sử dụng.',
      'Vì trong quá trình vận hành, mỗi lần sửa đổi/nâng cấp để đáp ứng yêu cầu mới hoặc môi trường mới lại vô tình cài thêm các lỗi tiềm ẩn mới (Side-effects), làm tỷ lệ lỗi tăng vọt hình răng cưa.',
      'Vì trình biên dịch sẽ ngừng hỗ trợ các biến cục bộ sau 5 năm.',
      'Vì phần mềm chỉ chạy đúng trong giai đoạn kiểm thử, còn khi giao cho khách hàng luôn tự động hỏng.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Đặc trưng của phần mềm vs phần cứng):
- Phần cứng: hỏng đầu đời -> ổn định -> HAO MÒN VẬT LÝ (bụi, nhiệt, lão hóa linh kiện) và thay thế dễ dàng bằng phụ tùng chuẩn hóa.
- Phần mềm: là phần tử logic vô hình nên KHÔNG hao mòn vật lý. Tuy nhiên phần mềm bị THOÁI HÓA (Deteriorate) vì liên tục chịu các đợt bảo trì/thay đổi/nâng cấp; mỗi lần sửa mã nguồn lại có nguy cơ sinh lỗi hồi quy làm đường cong tỷ lệ lỗi nhảy vọt dạng răng cưa tăng dần!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1590,
    questionText: 'Trong 12 tiêu chí đánh giá chất lượng phần mềm, kỹ sư phần mềm thường phải đối mặt với sự thỏa hiệp / xung đột (Trade-off) giữa các cặp tiêu chí nào sau đây?',
    options: [
      'Tính đúng đắn (Correctness) luôn xung đột hoàn toàn với Tính dễ hiểu (Understandability).',
      'Tính thân thiện người dùng (User-friendliness) có thể xung đột với Tính bền vững/an toàn (Robustness/Security), và Tính khả chuyển đa nền tảng (Portability) thường phải đánh đổi với Hiệu suất tối ưu phần cứng (Efficiency).',
      'Tính dễ bảo trì (Maintainability) luôn làm giảm Tính tái sử dụng (Reusability).',
      'Mọi tiêu chí chất lượng luôn tỷ lệ thuận tuyệt đối với nhau mà không bao giờ cần đánh đổi.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Tiêu chí chất lượng phần mềm & Sự thỏa hiệp):
Không thể tối đa hóa đồng thời mọi tiêu chí chất lượng mà không đánh đổi:
• Khả chuyển (Portability - dùng lớp trung gian/máy ảo chạy mọi HĐH) ↔ Hiệu quả/Hiệu năng (Efficiency - tối ưu sát phần cứng cụ thể).
• Thân thiện, tiện lợi tối đa (ít bước xác thực) ↔ Bền vững / An toàn bảo mật chặt chẽ.
✅ Đáp án đúng: Thân thiện vs Bền vững/An toàn, và Khả chuyển vs Hiệu quả.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1570,
    questionText: 'Theo bài giảng Tổng quan CNPM, "3 mặt đặc trưng cốt lõi của Công nghệ phần mềm" là Thủ tục (Procedures), Phương pháp (Methods) và Công cụ (Tools). Trong đó, một Phương pháp phát triển hướng cấu trúc hoàn chỉnh bao gồm 5 thành phần nào?',
    options: [
      'Phần cứng, Mạng máy tính, Hệ điều hành, Cơ sở dữ liệu và Giao diện.',
      'Mô hình hệ thống, Ký pháp biểu diễn, Các quy tắc kiểm tra, Các đề xuất/gợi ý thiết kế và Hướng dẫn tiến trình thực hiện.',
      'Khảo sát, Lập trình, Chạy thử, Bán hàng và Thu tiền.',
      'Biến toàn cục, Hàm đệ quy, Con trỏ, Mảng và Tệp tin.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 mặt đặc trưng của CNPM):
1. Thủ tục (Procedures): chất kết dính quy định trình tự, mốc kiểm soát, xuất phẩm bàn giao.
2. Phương pháp (Methods): chỉ ra kỹ thuật "làm như thế nào", gồm 5 thành phần chuẩn:
   (1) Mô tả mô hình hệ thống, (2) Ký pháp (Notation - vd UML, DFD), (3) Quy tắc (Rules - vd luật cân bằng DFD), (4) Đề xuất/Khuyến nghị (Design heuristics - vd low coupling), (5) Hướng dẫn tiến trình.
3. Công cụ (Tools): hỗ trợ tự động/bán tự động (CASE - Computer Aided Software Engineering).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1550,
    questionText: 'Sự khác biệt bản chất nhất về "quyền kiểm soát đặc tả yêu cầu" giữa hai loại sản phẩm phần mềm: Sản phẩm chung (Generic Products) và Sản phẩm đặt hàng (Customized/Bespoke Products) là gì?',
    options: [
      'Ở Sản phẩm chung, khách hàng đơn lẻ kiểm soát đặc tả; còn ở Sản phẩm đặt hàng, nhà phát triển tự quyết định mọi tính năng.',
      'Ở Sản phẩm chung (như MS Office, Photoshop), tổ chức phát triển phần mềm làm chủ và kiểm soát đặc tả theo nhu cầu thị trường; còn ở Sản phẩm đặt hàng (như hệ thống điều hành bay, quản lý đào tạo riêng), tổ chức khách hàng đặt mua nắm quyền kiểm soát đặc tả.',
      'Cả hai loại đều không cần tài liệu đặc tả yêu cầu (SRS).',
      'Sản phẩm đặt hàng luôn có giá bán mỗi bản rẻ hơn sản phẩm đóng gói đại trà.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Phân loại phần mềm theo quan điểm phát triển - Sommerville):
• Sản phẩm chung (Generic software): phát triển cho thị trường mở -> CÔNG TY PHẦN MỀM kiểm soát đặc tả (quyết định thêm/bớt tính năng gì).
• Sản phẩm đặt hàng (Customized / Bespoke software): phát triển theo hợp đồng riêng cho 1 khách hàng -> KHÁCH HÀNG kiểm soát đặc tả yêu cầu!
⚠️ Lưu ý: Ngày nay ranh giới thu hẹp nhờ hệ thống ERP cấu hình hóa từ khung có sẵn.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1530,
    questionText: 'Hãy phân biệt chính xác hai tiêu chí chất lượng dễ gây nhầm lẫn: Tính đúng đắn (Correctness) và Tính bền vững / Vững chắc (Robustness) của phần mềm!',
    options: [
      'Correctness là tốc độ chạy nhanh; Robustness là giao diện nhiều màu sắc.',
      'Correctness là phần mềm cư xử đúng theo đặc tả với các đầu vào hợp lệ đã quy định; còn Robustness là khả năng phần mềm vẫn xử lý an toàn, không bị sập ngay cả trong những điều kiện bất thường ngoài đặc tả (như dữ liệu rác, mất mạng đột ngột, tràn bộ nhớ).',
      'Correctness do khách hàng kiểm tra; Robustness chỉ áp dụng cho phần cứng.',
      'Hai khái niệm hoàn toàn đồng nghĩa trong mọi tiêu chuẩn IEEE.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide 12 Tiêu chí chất lượng phần mềm - Ghezzi/Sommerville):
• Đúng đắn (Correctness): Thỏa mãn chính xác đặc tả yêu cầu đã cam kết.
• Tin cậy (Reliability): Xác suất hoạt động không hỏng hóc trong khoảng thời gian xác định (đánh giá thống kê).
• Bền vững / Vững chắc (Robustness): Cư xử hợp lý ngay cả trong các tình huống bất thường KHÔNG được dự liệu trong đặc tả (nhập sai định dạng, lỗi phần cứng/mạng tạm thời) thay vì crash mất dữ liệu!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1510,
    questionText: 'Trong 7 nguyên tắc nền tảng của Công nghệ phần mềm, nguyên tắc nào đòi hỏi kỹ sư khi giải quyết một bài toán cụ thể nên tìm kiếm bài toán tổng quát hơn ẩn đằng sau để giải pháp có thể tái sử dụng cho nhiều trường hợp tương lai?',
    options: [
      'Tính chặt chẽ và hình thức (Rigor and Formality).',
      'Chia nhỏ mối quan tâm (Separation of Concerns).',
      'Tổng quát hóa (Generality).',
      'Giải quyết từng bước / Tăng trưởng (Incrementality).'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức cốt lõi (Slide 7 Nguyên tắc cơ bản của CNPM - Ghezzi et al.):
1. Chặt chẽ & Hình thức (Rigor & Formality): tránh mơ hồ, dựa trên quy tắc/toán học.
2. Chia nhỏ mối quan tâm (Separation of Concerns): tách theo thời gian, chất lượng, khung nhìn.
3. Mô-đun hóa (Modularity): chia hệ thống thành mô-đun gắn kết cao (high cohesion), ghép nối lỏng (low coupling).
4. Trừu tượng hóa (Abstraction): giữ bản chất cốt lõi, lược bỏ chi tiết phụ.
5. Phòng ngừa sự thay đổi (Anticipation of Change): thiết kế sẵn cho nâng cấp/bảo trì.
6. Tổng quát hóa (Generality): giải quyết bài toán tổng quát hơn để tăng tái sử dụng (ví dụ viết thư viện dùng chung).
7. Giải quyết từng bước (Incrementality): tiến hóa qua từng phần nhỏ có kiểm chứng.`
  },

  // ==================== MEDIUM ====================
  {
    difficulty: 'medium',
    difficultyRating: 1380,
    questionText: 'Định nghĩa đầy đủ và chuẩn xác nhất về "Phần mềm" (Software) trong Công nghệ phần mềm bao gồm những thành phần nào?',
    options: [
      'Chỉ bao gồm các tệp thực thi nhị phân (`.exe`, `.dll`) chạy trực tiếp trên CPU.',
      'Bao gồm 3 thành phần: (1) Các chương trình máy tính (mã nguồn & mã máy), (2) Các cấu trúc dữ liệu (trong bộ nhớ và lưu trữ ngoài), và (3) Các tài liệu liên quan (đặc tả, thiết kế, kiểm thử, hướng dẫn sử dụng).',
      'Bao gồm máy chủ vật lý, thiết bị mạng và hệ điều hành.',
      'Là việc chuyển đổi bản thiết kế thành mã nguồn chạy được.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Định nghĩa Phần mềm - SE1):
Công thức bắt buộc phải thuộc lòng:
👉 Phần mềm = Chương trình máy tính + Cấu trúc dữ liệu + Tài liệu (kỹ thuật & hướng dẫn sử dụng)!
⚠️ Bẫy cần tránh:
- Thiếu "Cấu trúc dữ liệu" hoặc thiếu "Tài liệu" là định nghĩa chưa đầy đủ (chỉ là "Chương trình").
- "Chuyển đổi thiết kế thành hệ thống chạy được" là định nghĩa của giai đoạn Lập trình (Coding), không phải định nghĩa Phần mềm!`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1360,
    questionText: 'Thuật ngữ "Công nghệ phần mềm" (Software Engineering) chính thức ra đời tại sự kiện lịch sử nào nhằm tìm lời giải cho cuộc Khủng hoảng phần mềm?',
    options: [
      'Khi máy tính điện tử ENIAC ra đời năm 1946.',
      'Hội thảo khoa học của khối NATO tổ chức tại Garmisch (Đức) năm 1968 (do F.L. Bauer chủ trì).',
      'Khi ngôn ngữ lập trình Java ra mắt năm 1995.',
      'Khi Tuyên ngôn Agile (Agile Manifesto) được ký năm 2001.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Lịch sử phát triển phần mềm):
• 1946: Máy tính điện tử đầu tiên ra đời (chủ yếu tính toán quân sự/khoa học).
• Thập niên 1950: Thương mại hóa máy tính, ngôn ngữ bậc cao đầu tiên (Fortran).
• Thập niên 1960: Hệ thống lớn phức tạp bùng nổ -> xảy ra "Khủng hoảng phần mềm" (Software Crisis: trễ tiến độ, đội vốn, chất lượng kém, không bảo trì được).
• Năm 1968: Hội thảo NATO đầu tiên chính thức khai sinh ngành "Software Engineering" (Công nghệ phần mềm).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1340,
    questionText: 'Theo định nghĩa kinh điển của David Parnas (1987), bản chất phân biệt giữa "Lập trình thông thường" (Programming) và "Công nghệ phần mềm" (Software Engineering) là gì?',
    options: [
      'Công nghệ phần mềm là việc một lập trình viên giỏi tự viết chương trình ngắn trong vài giờ.',
      'Công nghệ phần mềm là việc xây dựng phần mềm có nhiều phiên bản bởi nhiều người cùng tham gia ("Multi-person construction of multi-version software").',
      'Công nghệ phần mềm là ngành chế tạo vi mạch bán dẫn cho máy tính cá nhân.',
      'Công nghệ phần mềm chỉ tập trung vào kiểm thử giao diện đồ họa.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide 3 định nghĩa kinh điển của CNPM):
1. Fritz Bauer (1969): Thiết lập và sử dụng các nguyên lý công nghệ đúng đắn để thu được phần mềm kinh tế, tin cậy và chạy hiệu quả trên máy thực.
2. David Parnas (1987): "Xây dựng phần mềm đa phiên bản bởi nhiều người" (nhấn mạnh làm việc nhóm & tiến hóa bảo trì!).
3. Ian Sommerville (1995): Ngành kỹ thuật liên quan đến TẤT CẢ các khía cạnh sản xuất phần mềm từ đặc tả ban đầu đến bảo trì sau khi đưa vào sử dụng.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1320,
    questionText: 'Mục tiêu cốt lõi "FQCD" mà mọi dự án Công nghệ phần mềm hướng tới đại diện cho 4 yếu tố nào?',
    options: [
      'Fast (Nhanh), Quiet (Êm), Cheap (Rẻ), Dynamic (Động).',
      'Functionality (Chức năng đầy đủ), Quality (Chất lượng cao), Cost (Chi phí hợp lý), Delivery (Bàn giao đúng hạn).',
      'File (Tệp tin), Query (Truy vấn), Code (Mã lệnh), Debug (Gỡ lỗi).',
      'Framework (Khung), Queue (Hàng đợi), Cache (Bộ đệm), Database (CSDL).'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Mục đích của CNPM - FQCD):
• F — Functionality: Đáp ứng đúng và đủ chức năng người dùng cần.
• Q — Quality: Đạt các thuộc tính chất lượng (tin cậy, hiệu quả, dễ bảo trì...).
• C — Cost: Nằm trong ngân sách kinh phí dự kiến.
• D — Delivery: Bàn giao đúng tiến độ cam kết.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1300,
    questionText: 'Phần mềm quản lý đào tạo tín chỉ `http://sv.dut.udn.vn/` của Trường Đại học Bách khoa – Đại học Đà Nẵng được xếp vào nhóm nào trong 8 loại phần mềm theo mục đích ứng dụng?',
    options: [
      'Phần mềm hệ thống (System Software).',
      'Phần mềm thời gian thực (Real-time Software).',
      'Phần mềm nghiệp vụ / quản lý (Business / Management Information Software).',
      'Phần mềm nhúng (Embedded Software).'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức cốt lõi (Slide 8 loại phần mềm theo mục đích ứng dụng):
1. PM Hệ thống (HĐH, driver, trình biên dịch),
2. PM Thời gian thực (giám sát/điều khiển phản hồi tức thì theo sự kiện thực: radar, dự báo/quan trắc tức thời, điều khiển bay),
3. PM Nghiệp vụ / Kinh doanh (MIS, kế toán, ngân hàng, quản lý sinh viên \`sv.dut.udn.vn\` — xử lý cơ sở dữ liệu lớn & quy trình nghiệp vụ),
4. PM Khoa học & Kỹ thuật (CAD, mô phỏng số),
5. PM Nhúng (nằm trong ROM thiết bị như lò vi sóng, ABS ô tô),
6. PM Máy tính cá nhân (Word, Excel),
7. PM Trí tuệ nhân tạo (hệ chuyên gia, nhận dạng),
8. PM Công cụ phát triển (CASE, IDE).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1280,
    questionText: 'Phần mềm thu thập liên tục tín hiệu cảm biến môi trường/radar, phân tích và phát lệnh phản ứng nghiêm ngặt trong giới hạn mili-giây định trước thuộc loại phần mềm nào?',
    options: [
      'Phần mềm thời gian thực (Real-time Software).',
      'Phần mềm văn phòng cá nhân (Personal Computer Software).',
      'Phần mềm kế toán theo lô (Batch Business Software).',
      'Công cụ soạn thảo văn bản.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide Phân loại phần mềm):
Phần mềm thời gian thực (Real-time software) có đặc trưng sống còn là thu thập dữ liệu thế giới thực, phân tích và phản hồi trong ràng buộc thời gian cực kỳ nghiêm ngặt (nếu trả kết quả đúng logic nhưng trễ hạn thời gian thì vẫn tính là thất bại hệ thống!).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1260,
    questionText: 'Trong vòng đời phần mềm thực tế, giai đoạn nào thường chiếm tỷ trọng chi phí lớn nhất (thường từ 60% đến 70% tổng chi phí toàn vòng đời)?',
    options: [
      'Giai đoạn khảo sát sơ bộ ban đầu.',
      'Giai đoạn viết mã nguồn (Coding).',
      'Giai đoạn bảo trì và tiến hóa phần mềm sau khi bàn giao (Maintenance & Evolution).',
      'Giai đoạn cài đặt phần mềm lên máy khách.'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức cốt lõi (Slide Chi phí phần mềm - SE1):
Trái với suy nghĩ phổ biến rằng viết code tốn nhiều tiền nhất (thực tế Coding chỉ chiếm ~10–15%), giai đoạn Bảo trì & Tiến hóa (sửa lỗi tồn đọng, thích nghi môi trường mới, nâng cấp chức năng mới — chiếm tới 60%–70% tổng chi phí vòng đời) mới là khoản chi lớn nhất! Vì vậy thiết kế dễ bảo trì là sống còn.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1240,
    questionText: 'Khái niệm "Nợ kỹ thuật" (Technical Debt) trong phát triển phần mềm dùng để mô tả hiện tượng nào?',
    options: [
      'Khoản vay ngân hàng của công ty phần mềm để mua máy chủ.',
      'Hệ quả tích lũy khi đội ngũ chọn giải pháp thiết kế/lập trình tạm bợ, làm tắt cho kịp tiến độ ngắn hạn, khiến việc sửa đổi và mở rộng về sau tốn kém gấp nhiều lần (như phải trả "lãi").',
      'Chi phí bản quyền hệ điều hành chưa thanh toán.',
      'Tổng tiền lương làm thêm giờ của nhóm kiểm thử.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi:
Nợ kỹ thuật (Ward Cunningham) là phép ẩn dụ chỉ việc đánh đổi chất lượng thiết kế/mã nguồn nội bộ để giao hàng nhanh trước mắt. Nếu không tái cấu trúc (Refactor) để "trả nợ", chi phí bảo trì về sau sẽ tăng theo cấp số nhân.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1220,
    questionText: 'Khi so sánh "Chương trình nhỏ cá nhân" và "Hệ thống phần mềm công nghiệp quy mô lớn", điểm khác biệt căn bản nào khiến ta bắt buộc phải áp dụng các nguyên lý Công nghệ phần mềm?',
    options: [
      'Chương trình nhỏ luôn chạy chậm hơn hệ thống lớn.',
      'Hệ thống công nghiệp có độ phức tạp cao, tuổi thọ dài nhiều năm, nhiều người cùng phát triển/bảo trì qua nhiều phiên bản nên không một cá nhân nào nắm hết chi tiết trong đầu mà cần quy trình, đặc tả, kiến trúc và quản lý cấu hình chặt chẽ.',
      'Chương trình nhỏ không dùng biến và vòng lặp.',
      'Hệ thống lớn không cần kiểm thử trước khi bàn giao.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Chương trình nhỏ vs Dự án phần mềm lớn):
Chương trình nhỏ do 1 người viết, dùng ngắn hạn, tác giả tự hiểu hết code nên ít cần tài liệu. Ngược lại, dự án công nghiệp có hàng trăm ngàn dòng lệnh, đội ngũ thay đổi nhân sự liên tục, nhiều bên liên quan -> bắt buộc phải có quy trình, tài liệu SRS/Thiết kế và công cụ quản lý cấu hình.`
  },

  // ==================== EASY ====================
  {
    difficulty: 'easy',
    difficultyRating: 1020,
    questionText: 'Trong các yếu tố cấu thành quy trình sản xuất phần mềm (Con người, Quy trình, Sản phẩm, Công cụ), yếu tố nào giữ vai trò quyết định nhất đến sự thành bại của dự án?',
    options: [
      'Cấu hình máy tính của văn phòng.',
      'Con người (People — kỹ sư phân tích, thiết kế, lập trình, quản lý và khách hàng).',
      'Phần mềm soạn thảo văn bản.',
      'Dung lượng đường truyền mạng.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide SE1):
Phần mềm là sản phẩm trí tuệ thuần túy được sáng tạo thủ công bởi trí óc con người (chứ không phải dây chuyền dập khuôn tự động như phần cứng). Do đó Con người luôn là nhân tố quyết định số 1.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 990,
    questionText: 'Chữ viết tắt "CASE" trong Công nghệ phần mềm là ký hiệu của thuật ngữ tiếng Anh nào?',
    options: [
      'Computer Aided Software Engineering (Công nghệ phần mềm có sự trợ giúp của máy tính).',
      'Cost Analysis for System Execution.',
      'Central Architecture for Software Environment.',
      'Code Automation and Testing Engine.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide Công cụ - CASE):
CASE = Computer Aided Software Engineering: hệ thống các công cụ phần mềm hỗ trợ tự động/bán tự động các hoạt động trong quy trình CNPM (như vẽ UML/DFD, quản lý yêu cầu, sinh khung mã nguồn, kiểm thử tự động, quản lý cấu hình Git).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 960,
    questionText: 'Tiêu chí chất lượng nào phản ánh mức độ dễ dàng chuyển đổi một hệ thống phần mềm từ môi trường phần cứng / hệ điều hành này sang chạy trên một môi trường khác?',
    options: [
      'Tính khả chuyển (Portability).',
      'Tính thẩm định được (Verifiability).',
      'Tính đúng giờ (Timeliness).',
      'Tính toàn vẹn dữ liệu (Integrity).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 12 Tiêu chí chất lượng):
• Portability (Tính khả chuyển): dễ mang sang chạy trên nền tảng phần cứng/HĐH khác.
• Interoperability (Tính tương tác): dễ kết nối, trao đổi dữ liệu với hệ thống khác.
• Reusability (Tính tái sử dụng): các thành phần có thể dùng lại ở dự án khác.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 930,
    questionText: 'Theo thống kê thực nghiệm trong Công nghệ phần mềm, phần lớn các lỗi nghiêm trọng và tốn kém nhất của dự án bắt nguồn từ giai đoạn nào?',
    options: [
      'Giai đoạn Phân tích và Đặc tả yêu cầu (Requirements Analysis & Specification).',
      'Giai đoạn biên dịch mã nguồn sang mã máy.',
      'Giai đoạn đóng gói bộ cài đặt.',
      'Giai đoạn đặt tên biến cục bộ.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide Khủng hoảng PM & Yêu cầu):
Khoảng hơn 50% lỗi gốc rễ của dự án xuất phát từ việc hiểu sai, bỏ sót hoặc đặc tả mâu thuẫn yêu cầu ngay từ đầu. Nếu để lọt sang giai đoạn vận hành mới sửa, chi phí khắc phục cao gấp 60–100 lần!`
  }
];
