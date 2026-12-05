// Chuyên đề SE2: Các mô hình tiến trình phát triển phần mềm (Slide SE2-Mo_hinh_phat_trien.pdf - TS. Lê Thị Mỹ Hạnh)
module.exports = [
  // ==================== HARD ====================
  {
    difficulty: 'hard',
    difficultyRating: 1650,
    questionText: 'Mô hình Xoắn ốc (Spiral Model) do Barry Boehm đề xuất khác biệt căn bản nhất với Mô hình Thác nước và Mô hình Chế thử ở điểm nào, và mỗi vòng xoắn ốc gồm đúng 4 pha (góc phần tư) nào?',
    options: [
      'Không cần khách hàng tham gia; mỗi vòng gồm: Viết mã -> Biên dịch -> Đóng gói -> Bán hàng.',
      'Đặt hoạt động Phân tích và Giải quyết Rủi ro (Risk Analysis) làm trọng tâm ở MỌI vòng lặp; 4 góc phần tư gồm: (1) Xác định mục tiêu/phương án/ràng buộc, (2) Đánh giá phương án & phân tích rủi ro, (3) Phát triển & thẩm định sản phẩm mức tiếp theo, (4) Lập kế hoạch cho vòng xoắn kế tiếp.',
      'Chỉ thực hiện kiểm thử một lần duy nhất ở vòng xoắn cuối cùng và cấm tạo bản mẫu.',
      'Bắt buộc chứng minh toán học toàn bộ mã nguồn mà không được chạy chương trình.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Mô hình Xoắn ốc - Boehm 1988):
- Điểm nhận diện số 1 của Spiral Model: Kết hợp tính lặp của Prototyping với tính hệ thống của Waterfall, đồng thời bổ sung PHÂN TÍCH RỦI RO (Risk Assessment) tường minh ở từng vòng!
- 4 góc phần tư theo chiều kim đồng hồ của mỗi vòng:
  1. Xác định mục tiêu, giải pháp thay thế & ràng buộc (Objective setting),
  2. Đánh giá phương án, nhận diện & giảm thiểu rủi ro (Risk assessment & reduction — thường làm Prototype ở đây),
  3. Phát triển & thẩm định (Development & Validation),
  4. Xem xét & lập kế hoạch vòng tiếp theo (Planning).
⚠️ Nhược điểm cần nhớ: Đòi hỏi chuyên gia phân tích rủi ro giàu kinh nghiệm; không hợp dự án nhỏ giá rẻ.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1630,
    questionText: 'Điểm cải tiến cốt lõi của Mô hình Xoắn ốc WINWIN (WINWIN Spiral Model) so với Mô hình Xoắn ốc gốc của Boehm là gì?',
    options: [
      'Loại bỏ hoàn toàn pha đánh giá rủi ro để rút ngắn một nửa thời gian phát triển.',
      'Bổ sung hoạt động Thương lượng (Negotiation) ở đầu mỗi vòng xoắn nhằm xác định các bên liên quan (Stakeholders), điều kiện thắng (Win conditions) của từng bên và hòa giải các xung đột thành thỏa thuận cùng thắng (Win-Win) trước khi lập đặc tả.',
      'Chỉ cho phép tối đa 2 lập trình viên làm việc chung trên một máy tính.',
      'Thay thế toàn bộ tài liệu thiết kế bằng bảng tính kế toán.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Mô hình Xoắn ốc WINWIN - Boehm):
Trong thực tế, khách hàng muốn "nhiều tính năng, rẻ, giao ngay" còn nhà phát triển muốn "ngân sách dư dả, tiến độ thoải mái". Nếu ép một bên thua (Win-Lose) sẽ dẫn tới thất bại (Lose-Lose).
👉 Mô hình WINWIN bổ sung 3 bước ở đầu vòng xoắn để xác định mục tiêu:
1. Xác định các bên liên quan (Stakeholders) của vòng tiếp theo,
2. Xác định điều kiện thắng (Win conditions) của mỗi bên,
3. Thương lượng (Negotiate) để đạt điều kiện cùng thắng (Win-Win) cho cả khách hàng và đội phát triển!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1610,
    questionText: 'Mô hình Phát triển phần mềm Hình thức / Phòng sạch (Formal Methods / Cleanroom Software Engineering) vận hành dựa trên triết lý đặc biệt nào và phù hợp nhất cho loại hệ thống nào?',
    options: [
      'Khuyến khích lập trình viên viết code thật nhanh rồi dựa vào người dùng cuối tìm lỗi giúp — phù hợp làm game giải trí.',
      'Tập trung NGĂN NGỪA LỖI (Defect prevention) thông qua đặc tả hình thức toán học, biến đổi tinh chế chặt chẽ và kiểm chứng tính đúng đắn tĩnh thay vì gỡ lỗi truyền thống, kết hợp kiểm thử thống kê chứng nhận độ tin cậy — phù hợp hệ thống an toàn sinh mạng (y tế, hàng không, hạt nhân).',
      'Ghép nối các thư viện thương mại đóng gói sẵn mà không cần kiểm tra chất lượng.',
      'Chỉ áp dụng cho các dự án thiết kế banner quảng cáo tĩnh.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Mô hình Hình thức & Cleanroom SE):
- Đặc tả yêu cầu bằng ngôn ngữ toán học hình thức không nhập nhằng.
- Cleanroom SE nhấn mạnh: Phòng ngừa không cho lỗi lọt vào phần mềm (nhờ chứng minh toán học tính đúng đắn & thanh tra tĩnh nghiêm ngặt, thậm chí lập trình viên không chạy thử mò mẫm để debug) + Kiểm thử sử dụng theo thống kê để đo độ tin cậy (MTTF).
- Ưu điểm: Độ an toàn/tin cậy cực cao. Nhược điểm: Tốn nhiều thời gian, chi phí đào tạo toán học cao -> chuyên dùng cho hàng không, tàu vũ trụ, thiết bị y tế, nhà máy điện hạt nhân.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1590,
    questionText: 'Trong Tiến trình Hợp nhất RUP (Rational Unified Process), kiến trúc quy trình hai chiều gồm góc nhìn quản lý theo thời gian (4 pha tuần tự) nào và mỗi pha kết thúc bằng cột mốc gì?',
    options: [
      'Khảo sát (Survey) -> Phân tích (Analysis) -> Mã hóa (Coding) -> Bảo trì (Maintenance).',
      'Khởi đầu (Inception — xác lập bài toán & phạm vi) -> Tinh chỉnh/Phác thảo (Elaboration — chốt kiến trúc nền tảng & giải quyết rủi ro lớn) -> Xây dựng (Construction — cài đặt hoàn chỉnh các tính năng) -> Chuyển giao (Transition — triển khai tới người dùng).',
      'Lập kế hoạch -> Đấu thầu -> Nghiệm thu -> Thanh lý hợp đồng.',
      'Đơn vị (Unit) -> Tích hợp (Integration) -> Hệ thống (System) -> Chấp nhận (Acceptance).'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Mô hình Hợp nhất RUP - Booch, Jacobson, Rumbaugh):
RUP có cấu trúc 2 chiều:
1. Chiều động (Quản lý theo thời gian) gồm ĐÚNG 4 PHA:
   • Inception (Khởi đầu): xác định nghiệp vụ, phạm vi, tính khả thi.
   • Elaboration (Tinh chỉnh/Chi tiết hóa): phân tích miền bài toán, thiết lập KIẾN TRÚC CƠ SỞ thực thi được và loại bỏ rủi ro cao nhất!
   • Construction (Xây dựng): phát triển lặp các thành phần còn lại và kiểm thử tích hợp.
   • Transition (Chuyển giao): Beta test, đào tạo, bàn giao vận hành thực tế.
2. Chiều tĩnh (Kỹ thuật): các luồng công việc cốt lõi (Business modeling, Requirements, Analysis & Design, Implementation, Test, Deployment) diễn ra lặp lại với cường độ khác nhau trong cả 4 pha!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1570,
    questionText: 'Theo số liệu trong bài giảng về Mô hình phát triển dựa trên thành phần (CBSE - Component-Based Software Engineering sử dụng các thành phần COTS có sẵn), việc tái sử dụng thành phần mang lại hiệu quả định lượng và rủi ro đánh đổi nào?',
    options: [
      'Làm tăng gấp đôi thời gian phát triển nhưng giảm chi phí phần cứng.',
      'Có thể giúp giảm tới khoảng 70% thời gian chu kỳ phát triển và giảm tới 80% chi phí dự án, nhưng người phát triển có thể phải thỏa hiệp yêu cầu để khớp với thành phần COTS và phụ thuộc vào nhà cung cấp bên thứ ba.',
      'Đảm bảo 100% không cần viết thêm bất kỳ dòng mã kết nối (Glue code) hay kiểm thử tích hợp nào.',
      'Chỉ dùng được cho các hệ thống viết bằng ngôn ngữ Assembly.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Mô hình dựa trên thành phần CBSE / COTS):
- Số liệu trong slide SE2: Tái sử dụng thành phần thương mại đóng gói sẵn (COTS) có thể rút ngắn ~70% thời gian phát triển, giảm tới ~80% tổng chi phí và nâng chỉ số năng suất!
- Quy trình đặc thù của CBSE: Tìm kiếm thành phần ứng viên -> Đánh giá mức độ phù hợp -> Sửa đổi yêu cầu (nếu cần thỏa hiệp) / Viết mã tiếp hợp (Adapter/Glue code) -> Tích hợp vào kiến trúc.
- Nhược điểm: Đôi khi phải điều chỉnh yêu cầu theo COTS, mất quyền kiểm soát mã nguồn bên trong và tiến trình nâng cấp của hãng thứ 3.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1550,
    questionText: 'Trong Mô hình Chữ V (V-Model), các giai đoạn phát triển ở nhánh bên trái được ánh xạ đối xứng 1–1 sang các giai đoạn kiểm thử ở nhánh bên phải như thế nào?',
    options: [
      'Phân tích yêu cầu ↔ Kiểm thử đơn vị | Thiết kế chi tiết ↔ Kiểm thử chấp nhận.',
      'Phân tích yêu cầu người dùng ↔ Kiểm thử chấp nhận (Acceptance Test) | Đặc tả hệ thống ↔ Kiểm thử hệ thống (System Test) | Thiết kế kiến trúc ↔ Kiểm thử tích hợp (Integration Test) | Thiết kế chi tiết mô-đun ↔ Kiểm thử đơn vị (Unit Test).',
      'Mọi giai đoạn bên trái đều chỉ nối duy nhất vào bước Gỡ lỗi (Debugging) ở đáy chữ V.',
      'Thiết kế kiến trúc ↔ Kiểm thử hộp trắng câu lệnh | Mã hóa ↔ Nghiên cứu khả thi.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Mô hình Chữ V - V-Model):
Đáy chữ V là Mã hóa (Coding). Hai nhánh đối xứng từ trên xuống dưới -> từ dưới lên trên:
• Yêu cầu nghiệp vụ / người dùng  ⟷  Kiểm thử chấp nhận (Acceptance Testing)
• Đặc tả yêu cầu hệ thống (SRS)    ⟷  Kiểm thử hệ thống (System Testing)
• Thiết kế kiến trúc / mức cao     ⟷  Kiểm thử tích hợp (Integration Testing)
• Thiết kế chi tiết mô-đun         ⟷  Kiểm thử đơn vị (Unit Testing)
👉 Ý nghĩa sống còn: Kế hoạch và kịch bản kiểm thử của mỗi mức được thiết kế NGAY KHI làm tài liệu ở nhánh trái tương ứng, giúp phát hiện khiếm khuyết đặc tả/thiết kế rất sớm!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1530,
    questionText: 'Sự khác nhau cốt lõi giữa hai biến thể của phương pháp làm bản mẫu: Nguyên mẫu tiến hóa (Evolutionary Prototyping) và Nguyên mẫu loại bỏ (Throwaway Prototyping) là gì?',
    options: [
      'Nguyên mẫu tiến hóa dùng xong thì vứt bỏ hoàn toàn, còn Nguyên mẫu loại bỏ được giữ lại làm sản phẩm thương mại.',
      'Nguyên mẫu loại bỏ chỉ dựng nhanh phần yêu cầu chưa rõ để làm sáng tỏ đặc tả rồi HỦY BỎ bản mẫu và viết lại hệ thống chuẩn từ đầu; còn Nguyên mẫu tiến hóa xây dựng từ phần yêu cầu đã hiểu rõ trên nền kiến trúc tốt rồi tinh chỉnh dần bản mẫu thành chính sản phẩm bàn giao cuối cùng.',
      'Cả hai đều cấm khách hàng dùng thử giao diện.',
      'Nguyên mẫu tiến hóa chỉ dùng giấy vẽ tay, không viết bất kỳ dòng code nào.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Mô hình Nguyên mẫu & Mô hình Tiến hóa):
• Throwaway Prototyping (Bản mẫu vứt bỏ): Dùng cho các yêu cầu MƠ HỒ NHẤT -> code nhanh/tạm bợ để khách hàng nhìn thấy & chốt SRS -> sau đó BỎ bản mẫu đi, thiết kế và code hệ thống thật bài bản (tránh giữ lại code rác kém chất lượng!).
• Evolutionary Development (Phát triển tiến hóa): Bắt đầu từ các yêu cầu ĐÃ HIỂU RÕ nhất để xây dựng khung hệ thống chất lượng tốt, cho người dùng dùng thử rồi lặp lại bổ sung/tiến hóa thành hệ thống hoàn chỉnh.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1510,
    questionText: 'Trong Mô hình Lặp lại và Tăng thêm (Iterative & Incremental Development), các phần tăng trưởng (Increments) được sắp xếp thứ tự xây dựng và kiểm thử theo nguyên tắc nào dẫn đến hệ quả chất lượng rất tích cực?',
    options: [
      'Các chức năng phụ ít quan trọng được làm ở Increment 1, chức năng cốt lõi để đến cuối dự án mới làm.',
      'Các dịch vụ/chức năng có độ ưu tiên cao nhất đối với khách hàng được bàn giao ở Increment đầu tiên; nhờ được tích hợp vào mọi lần phát hành kế tiếp nên phần lõi quan trọng nhất cũng được kiểm thử và vận hành thực tế nhiều lần nhất!',
      'Tất cả các Increment phải được viết xong cùng lúc rồi mới bàn giao một lần duy nhất ở cuối năm.',
      'Mỗi Increment bắt buộc phải viết bằng một ngôn ngữ lập trình khác nhau.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Mô hình Lặp lại & Tăng thêm):
3 lợi ích lớn nhất của Incremental Model trong slide SE2:
1. Khách hàng nhận được giá trị kinh doanh sớm ngay từ Increment 1 (chứa các chức năng ưu tiên cao nhất) mà không phải chờ xong 100% dự án.
2. Các Increment đầu đóng vai trò nguyên mẫu thực tế giúp gợi mở yêu cầu cho các Increment sau.
3. Rủi ro hỏng các chức năng tối quan trọng giảm tối đa vì Increment 1 được chạy kiểm thử hồi quy và chịu tải thực tế xuyên suốt toàn bộ các đợt phát hành tiếp theo!`
  },

  // ==================== MEDIUM ====================
  {
    difficulty: 'medium',
    difficultyRating: 1370,
    questionText: 'Mô hình Phát triển đồng thời (Concurrent Development Model) mô tả tiến trình kỹ thuật phần mềm dưới góc nhìn nào và thường được áp dụng cho loại hệ thống nào?',
    options: [
      'Một chuỗi tuyến tính cứng nhắc mà giai đoạn sau phải đợi giai đoạn trước kết thúc 100%.',
      'Một mạng lưới các hoạt động kỹ thuật (phân tích, thiết kế, kiểm thử...) tồn tại ĐỒNG THỜI ở các trạng thái khác nhau (như `Inactive`, `Under development`, `Awaiting changes`, `Done`) và chuyển trạng thái khi có sự kiện kích hoạt — rất phù hợp cho phát triển ứng dụng Client/Server và làm việc nhiều nhóm song song.',
      'Một quy trình chỉ dành riêng cho một lập trình viên làm việc độc lập không có mạng.',
      'Một mô hình cấm mọi sự thay đổi yêu cầu từ khách hàng.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Mô hình Phát triển đồng thời - Concurrent Engineering):
Thay vì nhìn các pha nối đuôi nhau tuyến tính, mô hình Đồng thời biểu diễn mọi hoạt động (Mô hình hóa, Thiết kế, Xây dựng, Kiểm thử) diễn ra song song và chuyển đổi trạng thái theo sự kiện (ví dụ: khách hàng yêu cầu đổi tính năng -> hoạt động Thiết kế chuyển từ trạng thái \`Under review\` sang \`Awaiting changes\`). Rất phù hợp với hệ thống Client/Server tách nhánh song song.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1350,
    questionText: 'Khi nào Mô hình Thác nước (Waterfall Model) truyền thống là sự lựa chọn HỢP LÝ và hiệu quả nhất?',
    options: [
      'Khi khách hàng chỉ mới có ý tưởng mơ hồ và muốn thay đổi giao diện hàng tuần.',
      'Khi các yêu cầu của bài toán đã được hiểu rất rõ ràng, đầy đủ, ổn định ngay từ đầu và công nghệ thực hiện đã quen thuộc (ví dụ nâng cấp hệ thống nghiệp vụ chuẩn hóa hoặc dự án thầu cố định đặc tả).',
      'Khi cần ra mắt phiên bản chạy thử ra thị trường trong vòng 2 tuần.',
      'Khi dự án nghiên cứu công nghệ AI hoàn toàn mới chưa từng có tiền lệ.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Mô hình Thác nước - Royce 1970):
- Đặc điểm: Tuần tự tuyến tính qua từng pha (Phân tích yêu cầu -> Thiết kế hệ thống & PM -> Cài đặt & kiểm thử đơn vị -> Tích hợp & kiểm thử hệ thống -> Vận hành & bảo trì), có tài liệu phê duyệt cuối mỗi pha.
- Ưu điểm: Dễ quản lý tiến độ, mốc bàn giao và tài liệu rõ ràng.
- Nhược điểm chí mạng: Rất cứng nhắc với thay đổi yêu cầu; khách hàng chỉ thấy phần mềm chạy được ở cuối dự án.
👉 Chỉ áp dụng tốt khi yêu cầu ĐÃ RÕ RÀNG, ÍT BIẾN ĐỘNG ngay từ đầu!`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1330,
    questionText: 'Cho 6 công việc trong một tiến trình phát triển hệ thống tuần tự:\n(a) Khảo sát, phân tích bài toán thực tế để xác định yêu cầu hệ thống đích.\n(b) Phân chia các chức năng hệ thống thành các chương trình/phân hệ (Thiết kế kiến trúc/ngoài).\n(c) Thiết kế thủ tục xử lý chi tiết, mã hóa và gỡ rối.\n(d) Tiến hành kiểm thử tích hợp và hệ thống.\n(e) Thiết kế cấu trúc bên trong của từng chương trình dựa trên thiết kế phân hệ.\n(f) Dựa vào yêu cầu khảo sát, đặc tả chính thức các chức năng cần thiết của hệ thống.\nTrình tự thực hiện ĐÚNG là:',
    options: [
      'a → f → b → e → c → d',
      'a → b → f → e → c → d',
      'f → a → e → b → c → d',
      'a → f → e → c → b → d'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Quy trình đi từ mức trừu tượng cao xuống chi tiết):
1. (a) Khảo sát & phân tích bài toán thực tế
2. (f) Đặc tả các chức năng hệ thống (SRS)
3. (b) Chia hệ thống thành các chương trình/mô-đun lớn (Thiết kế mức cao / Thiết kế ngoài)
4. (e) Thiết kế cấu trúc bên trong từng chương trình (Thiết kế trong)
5. (c) Thiết kế chi tiết giải thuật, viết code & hiệu chỉnh đơn vị
6. (d) Kiểm thử hệ thống.
✅ Trình tự chuẩn: a → f → b → e → c → d.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1310,
    questionText: 'Rủi ro quản lý thường gặp nhất khi áp dụng Mô hình Bản mẫu (Prototyping) thiếu kiểm soát với khách hàng là gì?',
    options: [
      'Khách hàng không bao giờ muốn nhìn giao diện bản mẫu.',
      'Khách hàng nhìn thấy giao diện bản mẫu chạy được liền lầm tưởng sản phẩm thật đã gần xong và đòi bàn giao ngay, hoặc đội ngũ vì áp lực tiến độ đã lấy luôn mã nguồn chắp vá của bản mẫu nháp làm hệ thống chính thức khiến bảo trì về sau thảm họa.',
      'Bản mẫu tốn nhiều dung lượng cơ sở dữ liệu hơn hệ thống thật.',
      'Không thể áp dụng bản mẫu cho phần mềm có giao diện đồ họa.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Nhược điểm của Mô hình Nguyên mẫu):
2 cạm bẫy kinh điển của Prototyping được nhấn mạnh trong bài giảng:
1. Về phía khách hàng: Thấy màn hình chạy demo đẹp mắt tưởng hệ thống đã hoàn thiện 90%, không hiểu bên dưới chưa có kiến trúc bảo mật, xử lý tải, ngoại lệ...
2. Về phía lập trình viên: Tận dụng luôn code tạm bợ/ngôn ngữ làm nhanh của bản mẫu làm sản phẩm thật -> chất lượng kiến trúc kém và rất khó bảo trì!`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1280,
    questionText: 'Trong phương pháp Agile / Scrum, vai trò nào đại diện cho quyền lợi khách hàng, chịu trách nhiệm quản lý danh mục yêu cầu (Product Backlog) và sắp xếp độ ưu tiên để tối đa hóa giá trị sản phẩm?',
    options: [
      'Scrum Master.',
      'Product Owner (Chủ sở hữu sản phẩm).',
      'Kiểm thử viên độc lập (QA Lead).',
      'Quản trị viên hệ thống mạng.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Phân biệt 3 vai trò trong Scrum):
• Product Owner (PO): Quản lý Product Backlog, quyết định LÀM CÁI GÌ trước để tối đa hóa giá trị nghiệp vụ.
• Scrum Master: Người phục vụ/điều phối quy trình, tháo gỡ rào cản (Impediments) để nhóm tuân thủ Scrum.
• Development Team: Đội liên chức năng tự tổ chức quyết định LÀM NHƯ THẾ NÀO trong mỗi Sprint.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1260,
    questionText: 'Trong khung làm việc Scrum, sự kiện nào diễn ra vào cuối mỗi Sprint để đội ngũ nhìn lại quy trình phối hợp nội bộ (con người, công cụ, cách làm việc) và đề xuất cải tiến cho Sprint kế tiếp?',
    options: [
      'Sprint Planning (Họp lập kế hoạch Sprint).',
      'Daily Scrum (Họp đứng 15 phút hàng ngày).',
      'Sprint Review (Buổi trình diễn và nghiệm thu phần tăng trưởng sản phẩm với khách hàng).',
      'Sprint Retrospective (Họp nhìn lại / cải tiến quy trình Sprint).'
    ],
    correctAnswerIndex: 3,
    explanation: `💡 Kiến thức cốt lõi (Tránh nhầm giữa Sprint Review và Sprint Retrospective!):
• Sprint Review: Xem xét SẢN PHẨM (Demo Increment vừa làm xong cho Stakeholders để lấy phản hồi cập nhật Backlog).
• Sprint Retrospective: Xem xét QUY TRÌNH & CON NGƯỜI (Điều gì làm tốt? Điều gì vướng mắc? Cải tiến cách làm việc ở Sprint tới như thế nào?).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1240,
    questionText: 'Đối với một hệ thống phần mềm quy mô rất lớn và phức tạp (như hệ thống điều hành đô thị thông minh gồm cả phần cứng nhúng, lõi giao dịch ngân hàng và ứng dụng di động cho người dân), chiến lược chọn mô hình tiến trình nào đúng đắn nhất theo bài giảng?',
    options: [
      'Bắt buộc ép tất cả các phân hệ phải dùng chung duy nhất mô hình Thác nước.',
      'Kết hợp linh hoạt nhiều mô hình (Hybrid Process) cho từng phân hệ: ví dụ dùng Hình thức/Chữ V cho lõi an toàn cao, dùng Nguyên mẫu/Tiến hóa/Agile cho phân hệ giao diện người dùng hay thay đổi, dưới khung quản lý lặp tổng thể (như Spiral hoặc RUP).',
      'Không cần mô hình tiến trình nào cả, chia nhóm tự viết code rồi ghép ngẫu nhiên.',
      'Chỉ dùng mô hình Cleanroom cho giao diện quảng cáo di động.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Kết hợp các mô hình phát triển - SE2 cuối chương):
Thực tế các hệ thống lớn không dùng thuần khiết 1 mô hình duy nhất mà lai ghép (Hybrid):
- Các hệ con đã rõ đặc tả hoặc an toàn cao -> Waterfall / V-Model / Formal.
- Các hệ con tương tác người dùng UI chưa rõ yêu cầu -> Prototyping / Evolutionary / Agile.`
  },

  // ==================== EASY ====================
  {
    difficulty: 'easy',
    difficultyRating: 1010,
    questionText: 'Sáu hoạt động kỹ thuật nền tảng có mặt trong hầu hết mọi tiến trình phát triển phần mềm (dù sắp xếp tuần tự hay lặp) bao gồm những hoạt động nào?',
    options: [
      'Nghiên cứu khả thi, Phân tích & đặc tả yêu cầu, Thiết kế, Mã hóa (Lập trình), Kiểm thử, Vận hành & Bảo trì.',
      'Mua máy tính, Tuyển nhân sự, Quảng cáo, Bán lẻ, Kế toán, Thuế.',
      'Chỉ gồm hai bước: Viết mã nguồn và Sửa lỗi khi khách hàng phàn nàn.',
      'Vẽ giao diện, Cài cơ sở dữ liệu, Đổi mật khẩu, Sao lưu.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide Các hoạt động phát triển phần mềm - SE2):
Mọi mô hình tiến trình (Thác nước, Chữ V, Xoắn ốc, Lặp...) đều xoay quanh 6 hoạt động cốt lõi:
1. Nghiên cứu khả thi -> Báo cáo khả thi,
2. Phân tích & Đặc tả yêu cầu -> Tài liệu SRS,
3. Thiết kế (Kiến trúc & Chi tiết) -> Tài liệu thiết kế SDD,
4. Lập trình / Mã hóa -> Mã nguồn các mô-đun,
5. Kiểm thử (Đơn vị, Tích hợp, Hệ thống) -> Báo cáo kiểm thử & PM đã kiểm chứng,
6. Triển khai, Vận hành & Bảo trì.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 980,
    questionText: 'Trong phương pháp phát triển linh hoạt Agile, một "User Story" (Câu chuyện người dùng) chuẩn thường được viết theo mẫu câu ba thành phần nào?',
    options: [
      'Khi [sự kiện X], nếu [điều kiện Y], thì gọi hàm [Z].',
      'Là một [Vai trò người dùng], tôi muốn [Hành động/Tính năng], để đạt được [Lợi ích/Giá trị].',
      'Bảng [A] nối khóa ngoại với bảng [B] theo quan hệ 1-nhiều.',
      'Đầu vào [Input], Giải thuật [Algorithm], Độ phức tạp [O(n)].'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi:
Cấu trúc User Story chuẩn: "As a [Role], I want [Feature/Action], so that [Business Value/Benefit]". Cách viết này giữ trọng tâm vào đối tượng sử dụng và giá trị thực tế mang lại thay vì sa đà sớm vào chi tiết cài đặt kỹ thuật.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 950,
    questionText: 'Khi khách hàng chưa thể diễn đạt chính xác các yêu cầu chức năng và giao diện mong muốn ngay từ đầu dự án, mô hình phát triển nào giúp làm rõ yêu cầu trực quan và hiệu quả nhất?',
    options: [
      'Mô hình Thác nước (Waterfall) đóng băng yêu cầu ngay ngày đầu.',
      'Mô hình Nguyên mẫu / Chế thử (Prototyping Model).',
      'Mô hình Hình thức thuần toán học (Formal Methods).',
      'Viết xong toàn bộ hệ thống sau 2 năm rồi mới hỏi ý kiến khách hàng.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Mô hình Nguyên mẫu):
Prototyping dựng sớm một phiên bản mẫu thực nghiệm (có giao diện/luồng chính) để khách hàng trực tiếp trải nghiệm và góp ý, xóa bỏ nhanh nhất khoảng cách hiểu lầm và sự mơ hồ trong yêu cầu ban đầu.`
  }
];
