// Chuyên đề PM6: Giám sát, Kiểm soát, Kết thúc dự án & Chuẩn PMBOK 7th (2021) - PIR, 6 Case Studies, Fast Track/Crash, 90% Done, 12 Principles, 8 Domains
module.exports = [
  // ==================== HARD (13 câu) ====================
  {
    difficulty: 'hard',
    difficultyRating: 1665,
    questionText: 'Một dự án tích hợp hệ thống đang bị trễ hạn 3 tuần so với ngày ra mắt cố định. Trên đường găng hiện có hai công việc nối tiếp A → B (phụ thuộc tùy ý có thể gối đầu được) và công việc C. PM cân nhắc hai kỹ thuật nén tiến độ: Phương án 1 là cho B bắt đầu làm song song khi A mới xong 50% mà không thuê thêm người; Phương án 2 là giữ nguyên trình tự tuần tự nhưng chi thêm ngân sách thuê chuyên gia tăng cường vào công việc C có chi phí biên rút ngắn mỗi ngày thấp nhất. Theo Case Study số 2 trong bài giảng Chương 5 và chuẩn PMBOK, hai phương án này lần lượt là gì và rủi ro/hệ quả đặc trưng của mỗi phương án ra sao?',
    options: [
      'Phương án 1 là Làm song song (Fast Tracking) làm tăng rủi ro phải sửa đi làm lại (rework); Phương án 2 là Nén bằng nguồn lực (Crashing) làm tăng trực tiếp chi phí dự án.',
      'Phương án 1 là Nén bằng nguồn lực (Crashing) làm tăng trực tiếp chi phí; Phương án 2 là Làm song song (Fast Tracking) không tốn thêm đồng ngân sách nào.',
      'Cả hai phương án đều là Cân bằng tải nguồn lực (Resource Leveling) giúp kéo dài thêm ngày kết thúc dự án và giảm rủi ro về không.',
      'Phương án 1 là Cắt giảm phạm vi (Scope Reduction); Phương án 2 là Mạ vàng sản phẩm (Gold Plating) trên các nhánh không găng.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 5 - Case Study 2: Không đủ thời gian & PMBOK Schedule Compression):
Hai kỹ thuật nén tiến độ kinh điển chỉ tác dụng khi áp dụng lên các hoạt động TRÊN ĐƯỜNG GĂNG mà không cắt giảm phạm vi:
1. Fast Tracking (Làm song song / Gối đầu): chuyển các việc vốn dự kiến làm tuần tự sang làm song song một phần -> KHÔNG nhất thiết tăng chi phí trực tiếp ngay, nhưng làm TĂNG RỦI RO và nguy cơ phải đập đi làm lại (Rework) nếu phần đầu thay đổi!
2. Crashing (Nén tiến độ bằng nguồn lực): bổ sung thêm nhân lực/thiết bị/tăng ca vào các việc trên đường găng có tỷ số (Chi phí tăng thêm / Số ngày rút ngắn) thấp nhất -> luôn làm TĂNG CHI PHÍ trực tiếp!
✅ Giải thích đáp án đúng: Phương án 1 = Fast Tracking (tăng rủi ro rework); Phương án 2 = Crashing (tăng chi phí trực tiếp).
⚠️ Lưu ý bẫy thi: Bổ sung người vào công việc KHÔNG nằm trên đường găng (đã có Float > 0) hoàn toàn không rút ngắn được một ngày nào của dự án mà chỉ tốn tiền vô ích!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1650,
    questionText: 'Trong Case Study số 6 của bài giảng Chương 5 về Hội chứng "Đã xong 90%" (90% Done Syndrome), các lập trình viên báo cáo hoàn thành từ 0% lên 90% chỉ đúng theo kế hoạch 9 ngày đầu, nhưng 10% khối lượng cuối cùng (xử lý ngoại lệ, tích hợp, sửa lỗi kiểm thử) lại kéo dài lê thê thêm tới 9–18 ngày nữa. Biện pháp quản trị nào dưới đây trị tận gốc hội chứng này trong dự án phần mềm?',
    options: [
      'Chia nhỏ gói công việc WBS xuống vài ngày, quy định rõ Tiêu chí hoàn thành (DoD) và đo giá trị thu được theo quy tắc nhị phân 0/100.',
      'Cho phép lập trình viên tự ước lượng phần trăm hoàn thành bằng cảm tính cá nhân nhưng cộng thêm hệ số thưởng nếu ai báo cáo đạt 90% sớm nhất.',
      'Gộp toàn bộ các công việc trong 3 tháng lại thành một gói công việc lớn duy nhất để không phải hỏi tiến độ hoàn thành hàng tuần.',
      'Cắt bỏ hoàn toàn 10% công việc tích hợp và sửa lỗi cuối cùng rồi đem bản phần mềm mới xong 90% bàn giao thẳng cho khách hàng vận hành.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 5 - Case Study 6: Hội chứng "Đã xong 90%" / 90% Done Syndrome):
Vì sản phẩm phần mềm vô hình, khi dev viết xong luồng chính (happy path) chưa test tích hợp/edge cases, họ hay chủ quan báo "em xong 90% rồi", trong khi 10% cuối cùng thường ngốn thêm 90%–200% thời gian!
✅ Giải thích đáp án đúng: Khắc phục triệt để bằng cách:
1. Chia nhỏ Work Package (ví dụ 1–5 ngày);
2. Thiết lập Definition of Done (DoD) chặt chẽ (gồm cả code + unit test + code review + pass QA);
3. Áp dụng quy tắc đo EVM khách quan như **0/100 Rule** (hoặc 20/80, 50/50 theo cột mốc kiểm chứng được) thay vì hỏi cảm tính "xong bao nhiêu % rồi?".
⚠️ Lưu ý bẫy thi: Báo cáo phần trăm hoàn thành theo cảm tính miệng của người làm là cái bẫy lớn nhất làm mù hệ thống giám sát tiến độ của PM.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1635,
    questionText: 'Theo bài giảng Chương 5 về Đánh giá sau triển khai (Post-Implementation Review - PIR), đâu là "thời điểm vàng" hợp lý nhất để tổ chức buổi đánh giá PIR nhằm thu được kết quả khách quan và đầy đủ nhất?',
    options: [
      'Tổ chức sau khi hệ thống vận hành thực tế và ăn mừng hoàn tất, nhưng trước khi các thành viên giải tán và quên các chi tiết.',
      'Tổ chức ngay ở tuần đầu tiên của giai đoạn Khởi tạo trước khi Nhà tài trợ ký phê duyệt Điều lệ dự án Project Charter.',
      'Tổ chức sau khi dự án đã đóng được ít nhất 10 năm để đảm bảo toàn bộ đội ngũ phát triển cũ đã nghỉ hưu hoặc chuyển công ty.',
      'Chỉ tổ chức duy nhất cho những dự án bị hủy bỏ giữa chừng, còn những dự án hoàn thành đúng hạn thì tuyệt đối không cần họp PIR.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 5 - Post-Implementation Review / PIR):
Slide Chương 5 chỉ dẫn rất cụ thể và thực tế về thời điểm tiến hành PIR:
- Không làm quá sớm trước khi hệ thống chạy thực tế (chưa kiểm chứng được hệ thống vận hành có đạt mục tiêu Business Case hay không);
- Nhưng cũng tuyệt đối không trì hoãn quá muộn: phải làm *"sau khi ăn mừng thành công, nhưng trước khi mọi người rời đi và quên hết các chi tiết thực tế"* để đúc kết trung thực bài học kinh nghiệm (Lessons Learned).
✅ Giải thích đáp án đúng: Sau khi hệ thống đi vào vận hành/ăn mừng hoàn tất nhưng trước khi đội ngũ tản mát và quên chi tiết.
⚠️ Lưu ý bẫy thi: Cả dự án thành công lẫn dự án gặp sự cố đều cần làm PIR để rút ra bài học quý giá bổ sung vào kho OPA của tổ chức.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1620,
    questionText: 'Theo cuốn giáo trình tham khảo PMBOK® Guide – Ấn bản thứ 7 (PMI, 2021), sự chuyển dịch kiến trúc nền tảng lớn nhất của chuẩn quản lý dự án hiện đại so với các ấn bản trước (như PMBOK 6th) là gì?',
    options: [
      'Chuyển từ cấu trúc dựa trên quy trình hướng sản phẩm đầu ra sang dựa trên 12 Nguyên tắc và 8 Miền hiệu suất hướng tới Giá trị và Kết quả.',
      'Bãi bỏ hoàn toàn mọi phương pháp phát triển linh hoạt Agile/Hybrid để bắt buộc 100% dự án phần mềm trên thế giới quay về mô hình Thác nước tuần tự duy nhất.',
      'Thay thế vai trò của người Quản lý dự án và Nhà tài trợ bằng một thuật toán chấm điểm tự động không cần sự tham gia của các bên liên quan con người.',
      'Xóa bỏ hoàn toàn khái niệm Quản lý rủi ro, Quản lý chất lượng và Lập kế hoạch khỏi hệ thống tri thức quản lý dự án quốc tế.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Giáo trình tham khảo PMBOK® Guide 7th Edition - PMI 2021):
Bước ngoặt lịch sử của PMBOK 7th Edition (2021):
1. Chuyển từ **Process-based** (dựa trên quy trình ITTO: 5 Process Groups × 10 Knowledge Areas) sang **Principle-based** (dựa trên **12 Nguyên tắc QLDA** và **8 Miền hiệu suất - Project Performance Domains**), áp dụng linh hoạt cho mọi cách tiếp cận (Predictive, Hybrid, Adaptive/Agile).
2. Mở rộng tầm nhìn từ chỉ bàn giao **Deliverables / Outputs** (sản phẩm kỹ thuật) sang **System for Value Delivery** tập trung tạo ra **Outcomes & Value** (kết quả chuyển đổi và giá trị kinh doanh thực sự cho tổ chức/khách hàng).
✅ Giải thích đáp án đúng: Từ Process-based / Outputs sang Principle-based (12 Principles + 8 Performance Domains) / Value & Outcomes.
⚠️ Lưu ý bẫy thi: PMBOK 7 không phủ nhận các công cụ PMBOK 6 (WBS, EVM, CPM vẫn nằm trong phần Models, Methods, and Artifacts) mà đặt chúng dưới ô định hướng Giá trị và May đo (Tailoring).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1605,
    questionText: 'Một dự án ứng dụng gọi xe giao đồ ăn hoàn thành đúng tiến độ, đúng ngân sách 2 tỷ VNĐ và bàn giao ứng dụng không có lỗi kỹ thuật (1), nhưng sau 3 tháng ra mắt chỉ có 50 người tải dùng và doanh thu không đủ bù phí máy chủ khiến công ty phải đóng dịch vụ (2). Dưới lăng kính "Hệ thống chuyển giao giá trị" (System for Value Delivery) của PMBOK® Guide 7th Edition (2021), tình huống này được phân tích chuẩn xác như thế nào?',
    options: [
      'Dự án đã bàn giao đúng Sản phẩm đầu ra kỹ thuật (Output) ở (1), nhưng thất bại về Kết quả (Outcome) và Giá trị kinh doanh (Value) ở (2).',
      'Dự án đạt Giá trị kinh doanh tối đa (Value) vì theo PMBOK 7 chỉ cần không vượt ngân sách Cost Baseline thì mặc nhiên tạo ra lợi ích chiến lược cho doanh nghiệp.',
      'Ứng dụng di động ở (1) được gọi là Kết quả kinh doanh vĩ mô (Outcome), còn số lượng người dùng và doanh thu ở (2) chỉ là Gói công việc nội bộ (Work Package).',
      'PMBOK 7 quy định nhóm dự án hoàn toàn không cần quan tâm đến giá trị sử dụng hay trải nghiệm người dùng mà chỉ cần đóng dự án đúng ngày trên lịch.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (PMBOK® Guide 7th Ed. 2021 - Outputs vs Outcomes vs Value):
PMBOK 7 phân biệt cực kỳ sắc nét 3 tầng khái niệm:
- Output / Deliverable (Đầu ra): sản phẩm hoặc hiện vật hữu hình/vô hình được tạo ra (bản app gọi xe đã code xong).
- Outcome (Kết quả/Hệ quả chuyển đổi): sự thay đổi hành vi, năng lực hoặc kết quả thực tế xảy ra nhờ sử dụng Output đó (thu hút hàng vạn khách đặt đơn nhanh chóng).
- Value (Giá trị): lợi ích ròng đáng giá về tài chính, chiến lược hoặc xã hội mà tổ chức và stakeholders nhận được.
✅ Giải thích đáp án đúng: Hoàn thành tốt Output kỹ thuật nhưng thất bại về Outcome và Value (tương tự khảo sát GAO 47% phần mềm giao xong nhưng không ai dùng!).
⚠️ Lưu ý bẫy thi: Nguyên tắc thứ 4 của PMBOK 7 ("Focus on Value") khẳng định Giá trị là thước đo thành công tối hậu của dự án, không chỉ là tuân thủ Tam giác sắt cơ học.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1590,
    questionText: 'Trong một dự án phát triển phần mềm truyền thống đang ở giai đoạn Thực thi và Kiểm soát, đại diện phòng Kinh doanh của khách hàng trực tiếp gặp riêng một lập trình viên nhờ "sửa giúp công thức tính chiết khấu khuyến mãi trong cơ sở dữ liệu ngay chiều nay cho kịp chiến dịch tuần tới". Theo Case Study số 3 (Thay đổi liên tục) trong bài giảng Chương 5 và quy trình Kiểm soát thay đổi tích hợp (Perform Integrated Change Control), bước ĐẦU TIÊN đúng chuẩn mà PM phải thực hiện là gì?',
    options: [
      'Ngăn sửa mã ngầm, yêu cầu lập Phiếu yêu cầu thay đổi bằng văn bản rồi phân tích tác động lên phạm vi, tiến độ, chi phí trước khi trình duyệt.',
      'Ra lệnh cho lập trình viên sửa thẳng công thức ngay trên môi trường cơ sở dữ liệu thật trong 15 phút để làm hài lòng khách hàng rồi cuối tháng mới báo lại cho đội kiểm thử.',
      'Từ chối thẳng thừng mọi yêu cầu thay đổi của khách hàng mà không cần lắng nghe lý do kinh doanh hay phân tích bất kỳ tác động nào.',
      'Tự ý cộng thêm 200 triệu VNĐ vào hóa đơn thanh toán cuối kỳ và sửa lại Đường cơ sở chi phí (Cost Baseline) mà không cần thông qua Hội đồng kiểm soát thay đổi (CCB) hay Nhà tài trợ.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 5 - Case Study 3: Thay đổi liên tục & PMBOK Integrated Change Control):
Quy trình vàng 5 bước xử lý mọi yêu cầu thay đổi (Change Request):
1. Yêu cầu phải được lập thành văn bản chính thức (Formal Written Change Request) và ghi vào Change Log — nghiêm cấm dev tự sửa ngầm theo lời nhờ miệng;
2. **Bước đầu tiên của PM sau khi nhận yêu cầu**: Phân tích toàn diện tác động (Impact Analysis) của thay đổi đối với Phạm vi, Tiến độ, Chi phí, Chất lượng, Rủi ro;
3. Tìm các phương án thay thế và trình Hội đồng kiểm soát thay đổi (CCB) / Sponsor xem xét phê duyệt hoặc từ chối;
4. Nếu được duyệt -> cập nhật lại các Baselines và kế hoạch liên quan;
5. Truyền thông cho các bên liên quan và thực thi theo Baseline mới.
✅ Giải thích đáp án đúng: Ngăn sửa ngầm -> Ghi nhận văn bản -> Phân tích tác động (Impact Analysis) -> Trình CCB/Sponsor duyệt.
⚠️ Lưu ý bẫy thi: Trong mọi câu hỏi tình huống PMP/QLDA "Khi có Change Request được đề xuất, PM nên làm gì ĐẦU TIÊN?", đáp án luôn là Ghi nhận văn bản & Phân tích tác động (Evaluate/Analyze Impact) TRƯỚC khi trình CCB!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1575,
    questionText: 'Xem xét Case Study số 1 trong bài giảng Chương 5: Do thủ tục phê duyệt hợp đồng bên phía chủ đầu tư kéo dài, ngày bắt đầu thực tế của dự án bị lùi trễ mất 1 tháng so với dự kiến, nhưng ngày kết thúc bắt buộc (khai trương năm học mới) vẫn bị giữ cố định không đổi. Cách ứng xử nào của Người quản lý dự án là chuyên nghiệp và thực tế nhất?',
    options: [
      'Đánh giá lại đường găng, báo cáo minh bạch với Nhà tài trợ/Khách hàng để đàm phán phân kỳ phạm vi MVP đúng ngày khai trương kết hợp nén tiến độ.',
      'Giữ im lặng nhận nguyên toàn bộ phạm vi gốc với thời gian bị cắt mất 1 tháng mà không điều chỉnh kế hoạch hay ngân sách, chờ đến sát ngày khai trương mới báo không kịp.',
      'Giữ nguyên số ngày lập trình như cũ và cắt bỏ hoàn toàn 100% thời gian kiểm thử tích hợp cùng đào tạo người dùng để khớp ngày khai trương trên giấy tờ.',
      'Đơn phương tuyên bố hủy bỏ hợp đồng ngay trong ngày khởi động dự án mà không thèm thảo luận bất kỳ phương án điều chỉnh nào với Nhà tài trợ.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 5 - Case Study 1: Ngày bắt đầu bị lùi nhưng ngày kết thúc cố định):
Khi quỹ thời gian thực tế bị ép ngắn mất 1 tháng do khởi đầu muộn mà deadline cuối cứng (Fixed Constraint), giữ nguyên cả Phạm vi lẫn Chi phí là vi phạm quy luật Tam giác sắt.
✅ Giải thích đáp án đúng: Slide Chương 5 hướng dẫn PM phải làm rõ ngay tác động với Sponsor/Customer để thương lượng giải pháp khả thi: thu hẹp/phân kỳ phạm vi theo độ ưu tiên (MoSCoW / MVP cho kịp ngày khai trương), xin bổ sung nguồn lực/kinh phí để Crashing, hoặc Fast Tracking có quản trị rủi ro.
⚠️ Lưu ý bẫy thi: Nhận bừa cam kết bất khả thi rồi cắt bỏ Testing là con đường ngắn nhất dẫn tới thảm họa sập hệ thống đúng ngày khai trương.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1560,
    questionText: 'Một tổ chức tài chính phát triển Hệ thống Ngân hàng số gồm hai phần: Phân hệ Lõi kế toán và báo cáo tuân thủ Ngân hàng Nhà nước có quy định pháp lý cố định, rõ ràng 100% ngay từ đầu; còn Phân hệ Trải nghiệm ứng dụng di động dành cho giới trẻ cần thử nghiệm giao diện và ra mắt tính năng mới mỗi 2 tuần theo phản hồi thị trường. Theo nguyên tắc "May đo" (Tailoring) và Miền hiệu suất Phương pháp phát triển của PMBOK® Guide 7th Edition (2021), mô hình vòng đời nào phù hợp nhất?',
    options: [
      'Phương pháp Lai ghép (Hybrid): dùng mô hình Tiên đoán (Predictive) cho lõi kế toán tuân thủ và Thích ứng (Agile) 2 tuần cho ứng dụng di động.',
      'Bắt buộc áp dụng thuần túy mô hình Thác nước (Predictive) đóng băng 12 tháng không thay đổi giao diện cho cả ứng dụng di động trẻ.',
      'Áp dụng mô hình thử sai ngẫu nhiên không tài liệu đặc tả cho phân hệ lõi kế toán ngân hàng để thay đổi công thức lãi suất pháp lý mỗi ngày.',
      'Tách thành hai công ty đối thủ cạnh tranh nhau và cấm hai phân hệ kết nối giao tiếp API trong suốt quá trình phát triển.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (PMBOK® Guide 7th Ed. 2021 - Tailoring & Development Approach Domain):
Nguyên tắc số 7 của PMBOK 7 (**Tailoring - May đo theo ngữ cảnh**) khẳng định không có một quy trình đồng phục duy nhất cho mọi dự án hay mọi phân hệ:
- Yêu cầu chắc chắn, rủi ro tuân thủ pháp lý nghiêm ngặt -> hợp với **Predictive** (Tiên đoán / Kế hoạch dẫn dắt).
- Yêu cầu tiến hóa theo phản hồi người dùng, cần chuyển giao giá trị liên tục -> hợp với **Adaptive / Agile**.
- Kết hợp thông minh cả hai trong cùng một dự án/chương trình gọi là **Hybrid Development Approach** (Phương pháp Lai ghép — xu hướng chủ đạo của dự án CNTT doanh nghiệp hiện nay).
✅ Giải thích đáp án đúng: Hybrid Approach (Predictive cho Core tuân thủ + Adaptive/Agile cho Mobile UX).
⚠️ Lưu ý bẫy thi: Từ khóa "Tailoring" (May đo có chủ đích quy trình, công cụ, vòng đời cho khớp đặc thù dự án) là một trong 12 nguyên tắc trọng tâm nhất của PMBOK 7.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1545,
    questionText: 'Phân biệt ba loại báo cáo theo dõi dự án chuẩn (Báo cáo trạng thái – Status Report, Báo cáo tiến triển – Progress Report, và Báo cáo dự báo – Forecast Report) cùng hai cơ chế rà soát (Họp rà soát dự án – Project Review Meeting vs Kiểm toán dự án – Project Audit) trong Chương 5, nhận định nào sau đây CHÍNH XÁC nhất?',
    options: [
      'Status Report nêu vị trí tại một mốc thời gian; Progress Report nêu việc đã xong trong kỳ; Forecast Report dự báo tương lai; còn Project Audit là kiểm toán độc lập bên ngoài đội dự án.',
      'Status Report chỉ dùng để dự đoán tương lai 5 năm tới; Forecast Report chỉ liệt kê các công việc đã làm xong năm ngoái; còn Project Audit là buổi họp đứng 15 phút hàng sáng của riêng các lập trình viên trong nhóm.',
      'Progress Report và Project Audit đều do một thực tập sinh trong đội tự viết để tự chấm điểm tuân thủ tài chính của chính mình mà không cần bằng chứng.',
      'Ba loại báo cáo này hoàn toàn không liên quan đến Phạm vi, Thời gian, Chi phí, và Project Review Meeting chỉ được phép tổ chức một lần sau khi công ty giải thể.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 5 & Schwalbe / Đề thi IS208 - Báo cáo & Rà soát vs Kiểm toán):
1. Ba loại báo cáo hiệu suất:
   - **Status Report** (Đang đứng ở đâu ngay lúc này?): bức ảnh chụp tĩnh tại một thời điểm cụ thể về Phạm vi, Tiến độ, Chi phí (ví dụ tính đến 30/06: CPI = 0,95, SPI = 1,02).
   - **Progress Report** (Đã hoàn thành được những gì trong kỳ qua?): tổng kết các thành quả/deliverables nhóm đạt được tuần/tháng vừa rồi.
   - **Forecast Report** (Sắp tới dự án sẽ đi tới đâu?): dự báo ngày hoàn thành và tổng chi phí cuối kỳ (EAC, ETC).
2. Review vs Audit:
   - **Project Review Meeting**: họp rà soát tiến độ/kỹ thuật định kỳ theo lịch hoặc cột mốc của dự án.
   - **Project Audit**: cuộc thanh tra/kiểm toán ĐỘC LẬP, toàn diện, khách quan (do bộ phận QA độc lập, PMO hoặc kiểm toán ngoài thực hiện) về tính tuân thủ quy trình, tài chính, rủi ro.
✅ Giải thích đáp án đúng: Định nghĩa chuẩn xác cả 3 loại báo cáo và tính độc lập của Project Audit.
⚠️ Lưu ý bẫy thi: Câu điền khuyết "Báo cáo ___ mô tả tình trạng dự án tại một thời điểm cụ thể về phạm vi, thời gian, chi phí" => luôn chọn **Status Report**!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1530,
    questionText: 'Đối chiếu cách giải quyết hai tình huống nhân sự thực chiến trong bài giảng Chương 5: ở Dự án X, kiến trúc sư duy nhất nắm toàn bộ mã nguồn lõi bất ngờ xin nghỉ việc vì lý do gia đình khiến cả đội tê liệt (Case Study 4); ở Dự án Y, nhóm toàn các kỹ sư trẻ mới ra trường cực kỳ nhiệt huyết, sẵn sàng làm việc hết mình nhưng liên tục thiết kế sai kiến trúc do thiếu kinh nghiệm thực tế (Case Study 5). Cặp giải pháp phòng ngừa và khắc phục đúng chuẩn cho Dự án X và Dự án Y lần lượt là gì?',
    options: [
      'Dự án X: đào tạo chéo (Cross-training), review mã và tài liệu hóa kỹ thuật; Dự án Y: đánh giá kỹ năng sớm, đào tạo tập trung và cử chuyên gia kèm cặp (Mentoring).',
      'Dự án X: cấm các thành viên viết tài liệu kỹ thuật để giữ bí mật cá nhân; Dự án Y: phạt trừ lương các kỹ sư trẻ mỗi khi họ đặt câu hỏi chuyên môn để buộc họ tự mò mẫm một mình.',
      'Dự án X: khởi kiện nhân viên nghỉ việc và đóng băng dự án vô thời hạn không bàn giao mã nguồn; Dự án Y: chỉ cần tổ chức thêm tiệc liên hoan khích lệ tinh thần mà không cần bổ sung hướng dẫn kỹ thuật.',
      'Cả Dự án X và Dự án Y đều giải quyết bằng cách tuyển thêm 20 sinh viên thực tập mới vào tuần cuối cùng của dự án theo Định luật Brooks.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 5 - Case Study 4 & Case Study 5):
- Case Study 4 (Nhân sự chủ chốt nghỉ/vắng mặt - "Bus Factor = 1"): hóa giải bằng **Cross-training** (đào tạo chéo để luôn có người backup), Code Review / Pair Programming chia sẻ tri thức và tài liệu hóa kiến trúc đầy đủ xuyên suốt.
- Case Study 5 (Nhóm thừa nhiệt huyết nhưng thiếu năng lực kỹ thuật): tinh thần cao không bù đắp được lỗ hổng kiến trúc! PM phải đánh giá kỹ năng ngay từ đầu, tổ chức khóa đào tạo ngắn hạn đúng trọng tâm và ghép cặp **Mentoring / Coaching** với Senior/Tech Lead giàu kinh nghiệm.
✅ Giải thích đáp án đúng: Dự án X = Cross-training + Tài liệu hóa; Dự án Y = Đánh giá kỹ năng + Đào tạo + Mentoring.
⚠️ Lưu ý bẫy thi: Phân biệt đúng bệnh để bốc đúng thuốc: thiếu động lực mới dùng khích lệ/thưởng; còn đã thừa nhiệt huyết mà thiếu năng lực (Case 5) thì bắt buộc phải dùng Training & Mentoring!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1515,
    questionText: 'Trong khung Agile/Scrum được tích hợp vào giáo trình Quản lý dự án CNTT hiện đại và PMBOK 7th Edition, sự khác biệt cốt lõi nhất về mục đích và thành phần tham dự giữa hai sự kiện cuối mỗi Sprint là "Sprint Review" và "Sprint Retrospective" là gì?',
    options: [
      'Sprint Review kiểm tra sản phẩm (Increment) cùng Khách hàng/Stakeholders để cập nhật Backlog; còn Sprint Retrospective dành cho nội bộ nhóm tự cải tiến quy trình làm việc.',
      'Sprint Review là buổi họp nội bộ để phê bình kỷ luật từng lập trình viên; còn Sprint Retrospective là buổi lễ ký biên bản thanh lý hợp đồng thương mại với nhà cung cấp phần cứng.',
      'Sprint Review chỉ diễn ra mỗi ngày 15 phút vào đầu giờ sáng; còn Sprint Retrospective chỉ diễn ra duy nhất một lần sau khi toàn bộ dự án đã đóng được 6 tháng.',
      'Sprint Review và Sprint Retrospective là hai tên gọi hoàn toàn đồng nghĩa của cùng một cuộc họp lập kế hoạch đầu Sprint.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (PMBOK 7 / Agile Practice Guide - Sprint Review vs Sprint Retrospective):
Đặt cạnh nhau để không bao giờ nhầm:
- **Sprint Review** (Hướng vào SẢN PHẨM - Product): Scrum Team + Stakeholders/Khách hàng cùng trải nghiệm bản phần mềm chạy được (Increment) để lấy góp ý cập nhật Product Backlog.
- **Sprint Retrospective** (Hướng vào QUY TRÌNH & CON NGƯỜI - Process & Team): diễn ra SAU Sprint Review và TRƯỚC Sprint Planning kế tiếp, chỉ gồm nội bộ Scrum Team tự kiểm điểm xem điều gì làm tốt, điều gì chưa tốt và cam kết cải tiến cách làm việc ngay trong Sprint sau.
✅ Giải thích đáp án đúng: Sprint Review = kiểm tra Sản phẩm với Stakeholders; Sprint Retrospective = cải tiến Quy trình làm việc của nội bộ nhóm.
⚠️ Lưu ý bẫy thi: Mẹo nhớ cực nhanh: **Review = Product** (có khách hàng); **Retrospective = Process/Team** (cải tiến cách làm việc nội bộ)!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1500,
    questionText: 'Nhóm phát triển phần mềm quyết định viết mã "tạm bợ, đi đường tắt bỏ qua chuẩn thiết kế sạch và kiểm thử tự động" để kịp buổi trình diễn gấp trong tháng này, khiến ở các tháng tiếp theo mỗi lần thêm một tính năng nhỏ đều mất gấp ba lần thời gian do phải gỡ rối mã cũ chồng chéo. Thuật ngữ quản lý dự án phần mềm nào mô tả chính xác hệ quả tích tụ này và cách quản trị đúng là gì?',
    options: [
      'Nợ kỹ thuật (Technical Debt) — làm tốc độ phát triển chậm dần về sau, đòi hỏi chủ động dành thời gian tái cấu trúc mã (Refactoring) định kỳ để trả nợ.',
      'Phình to phạm vi (Scope Creep) — do khách hàng tự ý thêm quá nhiều yêu cầu mới ngoài hợp đồng nên chỉ cần từ chối khách hàng là mã nguồn tự động sạch lại.',
      'Giá trị thu được tích lũy (Earned Value) — chứng tỏ hiệu suất lập trình của đội dự án đang tăng trưởng bền vững vượt chuẩn Six Sigma.',
      'Dự phòng quản lý cấp cao (Management Reserve) — khoản tài sản tích lũy giúp doanh nghiệp tiết kiệm hoàn toàn chi phí bảo trì hệ thống về sau.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Handbook of PM & Agile IT PM - Technical Debt / Nợ kỹ thuật):
Technical Debt (do Ward Cunningham đặt tên) là cái giá ngầm phải trả trong tương lai khi nhóm chọn giải pháp thiết kế/code chắp vá nhanh trước mắt thay vì kiến trúc chuẩn mực. Nếu không dành ngân sách thời gian trong các Sprint tiếp theo để trả gốc (Refactoring, bổ sung automated tests), phần "lãi mẹ đẻ lãi con" sẽ làm vận tốc (Velocity) của đội tụt dốc thê thảm và lỗi hồi quy bùng nổ.
✅ Giải thích đáp án đúng: Nợ kỹ thuật (Technical Debt) và chiến lược phân bổ dung lượng Refactoring chủ động để trả nợ.
⚠️ Lưu ý bẫy thi: Vay nợ kỹ thuật có ý thức trong ngắn hạn (để kịp kiểm chứng MVP) có thể chấp nhận nếu có kế hoạch trả nợ ngay sau đó; nguy hiểm nhất là nợ kỹ thuật vô ý thức tích tụ không kiểm soát.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1485,
    questionText: 'Một dự án phần mềm bị Nhà tài trợ quyết định chấm dứt sớm ở cuối tháng thứ 4 (khi mới đi được 50% chặng đường) vì đối tác liên doanh chiến lược rút vốn khỏi thị trường. Theo quy trình Đóng dự án (Close-out) trong bài giảng Chương 5 và chuẩn PMBOK, Người quản lý dự án phải thực hiện thủ tục gì?',
    options: [
      'Vẫn phải làm đủ thủ tục Đóng dự án chính thức: ghi lý do dừng, lưu trữ phần kết quả đã làm, quyết toán hợp đồng nhà thầu, đúc kết Lessons Learned và giải phóng nhân sự.',
      'Chỉ cần tắt toàn bộ máy chủ, xóa kho mã nguồn đã làm trong 4 tháng và cho đội dự án tự động nghỉ việc ngay trong chiều hôm đó mà không cần lập bất kỳ báo cáo hay biên bản nào.',
      'Phớt lờ quyết định của Nhà tài trợ và âm thầm chỉ đạo đội lập trình viên tiếp tục viết mã thêm 4 tháng nữa bằng nguồn quỹ lương của các dự án khác.',
      'Chuyển thẳng toàn bộ hồ sơ sang phòng tiếp thị mà không cần quyết toán công nợ với các nhà thầu phụ bên ngoài vì dự án chưa hoàn thành 100%.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 5 & PMBOK Closing - Đóng dự án kết thúc sớm):
Quy tắc vàng của PMBOK về nhóm quy trình Closing: Dù dự án hoàn thành mỹ mãn 100% hay bị hủy bỏ/chấm dứt sớm giữa chừng (terminated early), PM VẪN BẮT BUỘC phải thực hiện quy trình Close Project formally!
✅ Giải thích đáp án đúng: Phải lập văn bản ghi rõ lý do dừng, nghiệm thu/lưu trữ phần tài sản tri thức & deliverables đã làm được (để tái sử dụng về sau), thanh lý hợp đồng công nợ với vendors, tổng kết Lessons Learned và giải phóng nhân sự đúng thủ tục.
⚠️ Lưu ý bẫy thi: Bỏ đi không làm thủ tục Close-out khi dự án dừng sớm sẽ để lại rủi ro kiện tụng hợp đồng nhà thầu và làm thất thoát toàn bộ tài sản công việc 4 tháng đã chi tiền.`
  },

  // ==================== MEDIUM (20 câu) ====================
  {
    difficulty: 'medium',
    difficultyRating: 1390,
    questionText: 'Theo bài giảng Chương 5 (Monitoring & Controlling), sáu yếu tố trọng tâm mà Người quản lý dự án bắt buộc phải theo dõi và giám sát thường xuyên trong suốt quá trình thực hiện dự án bao gồm những yếu tố nào?',
    options: [
      'Phạm vi, Tiến độ, Chi phí/Ngân sách, Chất lượng, Rủi ro, cùng với Thái độ làm việc và sự gắn kết của đội ngũ nhóm dự án.',
      'Chỉ duy nhất số dòng mã nguồn gõ được mỗi ngày và số lượng hóa đơn tiền điện chiếu sáng của tòa nhà văn phòng.',
      'Giá cổ phiếu của các tập đoàn đối thủ nước ngoài, thời tiết hàng tuần và lịch nghỉ mát của các phòng ban không liên quan.',
      'Chỉ giám sát duy nhất một yếu tố là ngày bàn giao cuối cùng mà bỏ qua hoàn toàn chi phí, rủi ro và tinh thần nhóm.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 5 - 6 yếu tố cần giám sát trong dự án):
Ngoài 5 thông số kỹ thuật – quản trị quen thuộc (Phạm vi, Tiến độ, Chi phí, Chất lượng, Rủi ro), Slide Chương 5 đặc biệt lưu ý yếu tố thứ 6 mang tính con người mà nhiều PM hay bỏ sót: **Thái độ của nhóm và sự gắn kết nhóm (Team attitude & cohesiveness)** — vì tinh thần nhóm đi xuống là chỉ báo sớm (leading indicator) dẫn tới sụt giảm chất lượng và trễ tiến độ ngay sau đó!
✅ Giải thích đáp án đúng: Phạm vi, Tiến độ, Chi phí, Chất lượng, Rủi ro + Thái độ & sự gắn kết nhóm.
⚠️ Lưu ý bẫy thi: Đừng quên yếu tố con người ("Thái độ & sự gắn kết nhóm") trong danh mục 6 yếu tố giám sát của Slide 5.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1380,
    questionText: 'Khuyến nghị hành động "Get involved!" (Hãy trực tiếp sâu sát nhập cuộc!) trong phần Kiểm soát dự án của bài giảng Chương 5 nhắc nhở Người quản lý dự án điều gì?',
    options: [
      'Chủ động sâu sát thực tế công việc và lắng nghe trực tiếp đội ngũ để phát hiện sớm sai lệch, tháo gỡ vướng mắc kịp thời.',
      'Phải tự tay giành viết lại toàn bộ 100% mã nguồn giao diện và cơ sở dữ liệu thay cho tất cả các lập trình viên trong đội.',
      'Phải can thiệp quản lý vi mô từng cú nhấp chuột mỗi năm phút của mọi nhân viên để chứng tỏ quyền lực kiểm soát.',
      'Phải tự ý ký thay chữ ký nghiệm thu của Khách hàng và Nhà tài trợ để rút ngắn thủ tục hành chính cuối dự án.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 5 - Hoạt động Kiểm soát dự án: "Get involved"):
Nếu PM chỉ ngồi chờ báo cáo tuần trên giấy ("quản lý từ xa qua bảng tính"), các vấn đề thực chất thường bị làm đẹp hoặc báo quá muộn (như hội chứng xong 90%). "Get involved" trong kiểm soát dự án nghĩa là PM hiện diện thực chất cùng đội ngũ, kiểm chứng sản phẩm chạy thật và xắn tay tháo gỡ ngay các rào cản (blockers) khi chớm phát sinh độ lệch.
✅ Giải thích đáp án đúng: Trực tiếp sâu sát thực tế công việc và sản phẩm để nhận diện sớm độ lệch và gỡ vướng kịp thời (khác hoàn toàn với làm thay code hay micromanage!).
⚠️ Lưu ý bẫy thi: Phân biệt rõ: Sâu sát thực tế hỗ trợ gỡ vướng ("Get involved" / MBWA) là tốt; Cầm tay chỉ việc soi mói tước quyền tự chủ ("Micromanage") là xấu.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1370,
    questionText: 'Bốn mục đích cốt lõi của công tác Giám sát dự án (Project Monitoring) được trình bày ở đầu bài giảng Chương 5 là gì?',
    options: [
      'Nắm tiến trình thực tế so với kế hoạch, phát hiện sớm độ lệch/rủi ro mới, báo cáo minh bạch và làm căn cứ điều chỉnh kịp thời.',
      'Tìm kiếm sai sót cá nhân của từng nhân viên để lập biên bản cắt giảm quỹ lương thưởng của đội dự án vào dịp cuối năm.',
      'Thay thế hoàn toàn giai đoạn Lập kế hoạch ban đầu để dự án không cần xây dựng Cấu trúc phân rã công việc hay Đường cơ sở chi phí.',
      'Kéo dài thời gian họp hành hàng ngày lên tối thiểu 4 tiếng đồng hồ nhằm chứng minh khối lượng công việc bận rộn với Ban giám đốc.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 5 - 4 mục đích của Giám sát dự án):
Giám sát (Monitoring) là thu thập, đo lường và phân tích thông tin hiệu suất nhằm:
1. Biết rõ dự án đang đứng ở đâu so với các Baselines;
2. Nhận diện sớm độ lệch (variances) và các vấn đề/rủi ro mới trước khi chúng vượt tầm kiểm soát;
3. Báo cáo trạng thái trung thực cho Sponsor/Customer/Stakeholders;
4. Cung cấp dữ liệu đầu vào khách quan cho hành động Kiểm soát (Controlling - sửa lệch & phòng ngừa).
✅ Giải thích đáp án đúng: Đo tiến trình thực tế, phát hiện sớm độ lệch/rủi ro, truyền thông minh bạch và làm cơ sở điều chỉnh kiểm soát.
⚠️ Lưu ý bẫy thi: Giám sát không đi kèm hành động Kiểm soát sửa lệch thì chỉ là "đứng nhìn dự án trễ hạn"; ngược lại Kiểm soát không dựa trên số liệu Giám sát thì là điều hành mù quáng.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1360,
    questionText: 'Theo bài giảng Chương 5, bảy thủ tục tiêu chuẩn cần hoàn tất trong giai đoạn Đóng dự án (Project Close-out) bao gồm những hoạt động trọng tâm nào?',
    options: [
      'Nghiệm thu chính thức, bàn giao sản phẩm & tài liệu, đóng hợp đồng mua sắm, tổng kết PIR/Lessons Learned, lập Final Report, lưu trữ hồ sơ và giải phóng nguồn lực.',
      'Khởi tạo Điều lệ dự án mới, lập luận chứng kinh doanh Business Case, xây dựng sơ đồ mạng AON, chạy mô phỏng Monte Carlo, tuyển dụng lập trình viên, đấu thầu RFP và tổ chức họp Kick-off.',
      'Chỉ cần bàn giao tệp cài đặt phần mềm qua thư điện tử cho khách hàng rồi khóa tài khoản liên lạc ngay lập tức mà không cần biên bản nghiệm thu hay hồ sơ lưu trữ.',
      'Giữ chân toàn bộ nhân sự dự án ngồi chờ không giao việc trong 6 tháng sau khi bàn giao phòng trường hợp khách hàng muốn làm thêm tính năng mới miễn phí.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 5 - 7 thủ tục đóng dự án / Project Close-out):
Danh mục kiểm tra 7 bước Close-out chuẩn mực trên Slide 5:
1. Lấy xác nhận nghiệm thu chính thức từ Khách hàng / Sponsor (Formal Sign-off);
2. Chuyển giao hoàn chỉnh sản phẩm, mã nguồn, tài liệu và đào tạo cho đội vận hành;
3. Quyết toán và đóng toàn bộ hợp đồng với nhà thầu/nhà cung cấp;
4. Tổ chức đánh giá tổng kết bài học kinh nghiệm (PIR / Lessons Learned);
5. Biên soạn và trình Báo cáo tổng kết dự án (Final Project Report);
6. Đóng gói lưu trữ toàn bộ hồ sơ dự án vào kho tài sản tổ chức (Archive OPA);
7. Ghi nhận đóng góp, ăn mừng thành công và chính thức giải phóng nguồn lực nhân sự/thiết bị.
✅ Giải thích đáp án đúng: Bao quát đầy đủ trọn vẹn 7 thủ tục Close-out của Chương 5.
⚠️ Lưu ý bẫy thi: Giữ nhân sự ngồi không sau khi xong việc làm đội chi phí dự án; phải giải phóng nguồn lực chính thức (Release resources) về lại phòng ban hoặc dự án mới.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1350,
    questionText: 'Ai là người chịu trách nhiệm chính trong việc chủ trì chuẩn bị Báo cáo tổng kết cuối cùng (Final Project Report) và điều phối thu thập tài liệu Bài học kinh nghiệm khi đóng dự án?',
    options: [
      'Người quản lý dự án (Project Manager), với sự đóng góp của đội dự án và các bên liên quan.',
      'Nhân viên kế toán thuế của nhà thầu cung cấp bàn ghế văn phòng làm việc bên ngoài công ty.',
      'Người dùng cuối vãng lai tải ứng dụng miễn phí trên kho chợ ứng dụng di động công cộng.',
      'Bộ phận bảo vệ an ninh tòa nhà nơi đặt phòng máy chủ trung tâm dữ liệu của doanh nghiệp.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 5 & Đề thi thực tế QLDA - Trách nhiệm lập Final Report & PIR):
Project Manager (PM) là người nắm bức tranh toàn cảnh xuyên suốt từ Khởi tạo đến Kết thúc nên chịu trách nhiệm chính biên soạn Báo cáo tổng kết dự án (Final Project Report) và tổ chức phiên đúc kết Bài học kinh nghiệm (với sự tham gia của toàn đội; riêng với cuộc đánh giá độc lập hiệu quả kinh doanh sau vận hành vài tháng của tổ chức thì PMO/Sponsor hoặc người đánh giá độc lập có thể chủ trì cùng PM).
✅ Giải thích đáp án đúng: Người quản lý dự án (Project Manager) cùng sự đóng góp của đội dự án và stakeholders.
⚠️ Lưu ý bẫy thi: Đúc kết Lessons Learned không phải việc PM ngồi tự viết một mình trong phòng kín mà phải thu thập góc nhìn đa chiều của cả đội ngũ.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1340,
    questionText: 'Trong 9 nội dung tiêu chuẩn của Báo cáo tổng kết dự án (Final Project Report) ở bài giảng Chương 5, nhóm thông tin nào dưới đây đóng vai trò cốt lõi để Ban lãnh đạo đánh giá mức độ thành công và rút kinh nghiệm cho các dự án tương lai?',
    options: [
      'Đối chiếu mục tiêu gốc với kết quả thực tế (Phạm vi, Tiến độ, Chi phí, Chất lượng), biên bản nghiệm thu và bài học kinh nghiệm.',
      'Toàn bộ hàng trăm nghìn dòng mã nguồn thô chưa biên dịch của từng màn hình giao diện in ra giấy khổ A4 để đóng quyển.',
      'Danh sách chi tiết thực đơn ăn trưa từng ngày của tất cả thành viên đội dự án trong suốt 8 tháng triển khai.',
      'Bản sao hợp đồng thuê mặt bằng văn phòng 20 năm của toàn tập đoàn không liên quan đến phạm vi dự án.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 5 - 9 nội dung của Final Project Report):
Final Project Report tổng hợp bức tranh điều hành cấp cao của dự án: (1) Tóm tắt tổng quan dự án, (2) Đối chiếu phạm vi/mục tiêu gốc vs thực tế đạt được, (3) Hiệu suất lịch trình (cột mốc kế hoạch vs thực tế), (4) Hiệu suất chi phí/ngân sách quyết toán, (5) Đánh giá chất lượng sản phẩm, (6) Tổng kết rủi ro & các thay đổi lớn đã xử lý, (7) Bằng chứng nghiệm thu chính thức của khách hàng, (8) Bài học kinh nghiệm (Lessons Learned: điều làm tốt & chưa tốt), (9) Khuyến nghị chuyển giao vận hành/bảo trì tiếp theo.
✅ Giải thích đáp án đúng: Đối chiếu Baseline gốc vs Thực tế, bằng chứng nghiệm thu, tổng kết rủi ro/thay đổi, Lessons Learned và khuyến nghị.
⚠️ Lưu ý bẫy thi: Final Report là báo cáo quản trị tổng kết cấp dự án, tuyệt đối không in đổ đống mã nguồn thô vào trong báo cáo này.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1330,
    questionText: 'Trong Quản lý cấu hình phần mềm (Software Configuration Management - SCM) gắn liền với kiểm soát thay đổi dự án CNTT, mục đích cốt lõi của việc thiết lập các "Baseline cấu hình" và kiểm soát phiên bản là gì?',
    options: [
      'Bảo đảm tính toàn vẹn, truy vết phiên bản của tài liệu, thiết kế, mã nguồn qua các mốc đã duyệt và hỗ trợ khôi phục an toàn.',
      'Ngăn cấm vĩnh viễn mọi lập trình viên sửa lỗi phần mềm sau khi đã viết xong phiên bản đầu tiên của chương trình.',
      'Tự động tăng gấp đôi ngân sách dự án mỗi khi nhóm kỹ thuật tạo thêm một nhánh mã nguồn mới trên kho lưu trữ Git.',
      'Thay thế hoàn toàn vai trò của Hội đồng kiểm soát thay đổi (CCB) trong việc phê duyệt tăng giá trị hợp đồng thương mại với khách hàng.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (PMBOK & Đề thi chuẩn QLDA CNTT - Configuration Management & Baseline):
Hệ thống Quản lý cấu hình (Configuration Management) nhận diện các hạng mục cấu hình (Configuration Items: SRS, thiết kế, source code, test scripts, cấu hình môi trường), đóng dấu mốc chuẩn đã duyệt (Configuration Baseline), kiểm soát phiên bản (Versioning) và kiểm toán cấu hình để đảm bảo không ai ghi đè làm hỏng bản chuẩn và mọi bản phát hành đều khớp đúng đặc tả đã duyệt.
✅ Giải thích đáp án đúng: Đảm bảo tính toàn vẹn, truy vết phiên bản và khả năng khôi phục an toàn cho các tài sản kỹ thuật dự án.
⚠️ Lưu ý bẫy thi: Change Control quản lý việc phê duyệt các thay đổi dự án/baseline; Configuration Management quản lý kỹ thuật phiên bản và tính toàn vẹn của các hiện vật sản phẩm (artifacts).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1320,
    questionText: 'Theo cuốn PMBOK® Guide – Ấn bản thứ 7 (PMI, 2021), tám "Miền hiệu suất dự án" (8 Project Performance Domains) tương tác hữu cơ với nhau để chuyển giao giá trị dự án bao gồm đầy đủ những miền nào?',
    options: [
      'Các bên liên quan, Đội ngũ, Phương pháp phát triển & Vòng đời, Lập kế hoạch, Công việc dự án, Chuyển giao, Đo lường và Sự không chắc chắn.',
      'Phần cứng máy chủ, Hệ điều hành mạng, Cơ sở dữ liệu quan hệ, Trình biên dịch mã, Giao diện đồ họa, Cổng thanh toán thẻ, Tổng đài điện thoại và Máy in văn phòng.',
      'Tuyển dụng nhân sự, Chấm công hành chính, Kê khai thuế tháng, Khấu hao tài sản, Quảng cáo báo chí, Khuyến mãi bán lẻ, Vận tải kho bãi và Bảo vệ tòa nhà.',
      'Chỉ bao gồm ba miền duy nhất là Viết mã nguồn nhanh, Họp đứng mỗi sáng và Thanh lý hợp đồng trọn gói.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Giáo trình PMBOK® Guide 7th Edition 2021 - 8 Project Performance Domains):
Trong PMBOK 7 (2021), 10 Knowledge Areas cũ được tái cấu trúc thành **8 Project Performance Domains** (nhóm các hoạt động liên quan mật thiết quyết định sự chuyển giao hiệu quả kết quả dự án):
1. Stakeholders (Các bên liên quan)
2. Team (Đội ngũ)
3. Development Approach and Life Cycle (Phương pháp phát triển & Vòng đời)
4. Planning (Lập kế hoạch)
5. Project Work (Công việc dự án)
6. Delivery (Chuyển giao giá trị & chất lượng)
7. Measurement (Đo lường hiệu suất)
8. Uncertainty (Sự không chắc chắn & Rủi ro)
✅ Giải thích đáp án đúng: Liệt kê chính xác trọn bộ 8 Miền hiệu suất của PMBOK 7th Edition (2021).
⚠️ Lưu ý bẫy thi: Ghi nhớ cặp con số nhận diện PMBOK 7 (2021): **12 Nguyên tắc (12 Principles)** và **8 Miền hiệu suất (8 Performance Domains)**!`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1310,
    questionText: 'Trong 12 Nguyên tắc Quản lý dự án của PMBOK® Guide 7th Edition (2021), nguyên tắc đầu tiên "Hãy là người quản trị cần mẫn, tôn trọng và chu đáo" (Be a diligent, respectful, and caring steward – Stewardship) đặt ra yêu cầu cốt lõi gì cho người Quản lý dự án?',
    options: [
      'Hành động chính trực, có trách nhiệm ủy thác đối với tài chính, con người cũng như tác động xã hội, môi trường và pháp luật.',
      'Chỉ tập trung tối đa hóa lợi nhuận ngắn hạn của riêng dự án bằng mọi giá kể cả khi sản phẩm làm rò rỉ dữ liệu cá nhân trái phép của người dùng.',
      'Tuân phục mù quáng mọi mệnh lệnh phi đạo đức mà không bao giờ nêu cảnh báo về rủi ro an toàn thông tin hay vi phạm bản quyền phần mềm.',
      'Chỉ quản lý các tệp tài liệu lưu trên máy tính cá nhân của mình và từ chối chia sẻ thông tin với các bộ phận khác trong doanh nghiệp.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (PMBOK® Guide 7th Ed. 2021 - Principle 1: Stewardship):
Stewardship (Quản trị có trách nhiệm / Tinh thần người được ủy thác) mở đầu 12 nguyên tắc PMBOK 7: PM được tổ chức và xã hội ủy thác nguồn vốn, con người và niềm tin, nên phải hành xử với sự chính trực (Integrity), quan tâm (Care), đáng tin cậy (Trustworthiness) và tuân thủ (Compliance) cả trong lẫn ngoài ranh giới dự án.
✅ Giải thích đáp án đúng: Chính trực, trách nhiệm với tài nguyên được ủy thác, tuân thủ pháp lý và quan tâm tới tác động con người – xã hội – môi trường.
⚠️ Lưu ý bẫy thi: Stewardship trong PMBOK 7 gắn kết chặt chẽ với Bộ quy tắc Đạo đức và Ứng xử chuyên nghiệp của PMI (Responsibility, Respect, Fairness, Honesty).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1300,
    questionText: 'Nguyên tắc "Nhận diện, đánh giá và phản ứng với các tương tác hệ thống" (Systems Thinking – Tư duy hệ thống) trong PMBOK® Guide 7th Edition (2021) giúp người Quản lý dự án CNTT tránh được sai lầm phổ biến nào?',
    options: [
      'Tránh tối ưu hóa cục bộ một phân hệ đơn lẻ nhưng lại vô tình làm hỏng hiệu năng, vận hành hoặc bảo mật của toàn hệ thống.',
      'Tránh việc phải vẽ sơ đồ kiến trúc tích hợp giữa phần mềm mới với các hệ thống cơ sở dữ liệu hiện hữu của khách hàng.',
      'Tránh việc phải trao đổi với bộ phận vận hành hạ tầng và bộ phận chăm sóc khách hàng trước khi đưa sản phẩm lên môi trường thật.',
      'Tránh việc sử dụng các công cụ kiểm thử tích hợp tự động giữa giao diện người dùng và dịch vụ máy chủ phía sau.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (PMBOK® Guide 7th Ed. 2021 - Principle 5: Systems Thinking):
Một dự án là một hệ thống các thành phần tương tác động lực với nhau và bản thân dự án lại nằm trong hệ thống lớn hơn của doanh nghiệp và thị trường. Tư duy hệ thống (Holistic / Systems Thinking) đòi hỏi PM nhìn tổng thể mối liên hệ nhân quả liên phân hệ, tránh căn bệnh "tối ưu cục bộ gây hại toàn cục" (sub-optimization).
✅ Giải thích đáp án đúng: Nhìn nhận dự án như một chỉnh thể liên kết động để tránh tối ưu cục bộ làm hỏng toàn hệ thống.
⚠️ Lưu ý bẫy thi: "Systems Thinking" trong PMBOK 7 không chỉ nói về hệ thống máy tính kỹ thuật mà bao hàm cả hệ thống tổ chức – quy trình – con người – kinh doanh.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1290,
    questionText: 'Khi nào phương pháp phát triển phần mềm Linh hoạt (Agile / Adaptive) phát huy hiệu quả vượt trội nhất so với phương pháp Tiên đoán truyền thống (Predictive / Waterfall)?',
    options: [
      'Khi môi trường biến động nhanh, yêu cầu chưa thể chốt cứng từ đầu và cần chuyển giao sớm từng phần giá trị để lấy phản hồi liên tục.',
      'Khi dự án thi công lắp đặt cáp mạng vật lý theo bản vẽ tiêu chuẩn cố định 100% và khách hàng yêu cầu chỉ nghiệm thu bàn giao duy nhất một lần ở cuối kỳ.',
      'Khi khách hàng từ chối tham gia trao đổi phản hồi trong suốt quá trình phát triển và cấm mọi sự điều chỉnh thứ tự ưu tiên tính năng.',
      'Khi toàn bộ quy định kỹ thuật đã đóng băng tuyệt đối bởi luật định và chi phí cho mỗi lần phát hành bản thử nghiệm cực kỳ đắt đỏ không thể chia nhỏ.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (PMBOK 7 & Đề thi chuẩn QLDA CNTT - Predictive vs Adaptive/Agile):
- Predictive (Waterfall): tối ưu khi yêu cầu đã rõ ràng ổn định, công nghệ quen thuộc, rủi ro thay đổi thấp và chỉ cần bàn giao một lần cuối kỳ.
- Adaptive (Agile): tối ưu trong môi trường độ bất định cao (VUCA), yêu cầu cần khám phá và tinh chỉnh qua phản hồi thực tế nhờ các vòng lặp ngắn (Sprints/Iterations) chuyển giao giá trị sớm và liên tục.
✅ Giải thích đáp án đúng: Môi trường thay đổi nhanh, yêu cầu tiến hóa dần và cần chuyển giao giá trị sớm kèm phản hồi khách hàng liên tục.
⚠️ Lưu ý bẫy thi: Ba phương án còn lại đều là điều kiện phù hợp với mô hình Predictive thay vì Agile.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1280,
    questionText: 'Trong mô hình Scrum phổ biến cho các dự án phần mềm Agile, trách nhiệm cốt lõi nhất của hai vai trò "Product Owner" và "Scrum Master" được phân định như thế nào?',
    options: [
      'Product Owner tối đa hóa giá trị sản phẩm và quản lý Product Backlog; còn Scrum Master lãnh đạo phục vụ và tháo gỡ rào cản cho nhóm.',
      'Product Owner trực tiếp phân công từng giờ viết mã cho mỗi lập trình viên; còn Scrum Master nắm quyền ký kết hợp đồng thương mại và quyết định ngân sách toàn công ty.',
      'Product Owner chỉ làm nhiệm vụ kiểm thử hộp trắng cuối mỗi Sprint; còn Scrum Master là sếp hành chính trực tiếp chấm điểm thưởng phạt lương cuối năm của nhóm.',
      'Product Owner và Scrum Master bắt buộc phải luôn do cùng một người kiêm nhiệm để tập trung quyền lực tuyệt đối trong nhóm Scrum.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (PMBOK 7 / Scrum Guide - Product Owner vs Scrum Master):
Ba vai trò chuẩn trong Scrum Team:
1. **Product Owner (PO)**: đại diện tiếng nói khách hàng/kinh doanh, chịu trách nhiệm tối đa hóa GIÁ TRỊ sản phẩm và là người duy nhất quyết định thứ tự ưu tiên của Product Backlog (trả lời làm CÁI GÌ trước).
2. **Scrum Master (SM)**: huấn luyện viên quy trình theo phong cách Lãnh đạo phục vụ (Servant Leader), giúp nhóm hiểu/vận hành Scrum hiệu quả và dọn sạch các trở ngại (Impediments).
3. **Developers**: tự tổ chức quyết định cách thức kỹ thuật để biến Backlog thành Increment đạt chuẩn DoD.
✅ Giải thích đáp án đúng: PO = tối đa hóa giá trị sản phẩm & quản lý Product Backlog; SM = lãnh đạo phục vụ, bảo vệ quy trình & gỡ trở ngại.
⚠️ Lưu ý bẫy thi: Scrum khuyến nghị KHÔNG để một người kiêm nhiệm cả PO lẫn SM vì dễ gây xung đột giữa áp lực đẩy thêm tính năng và việc bảo vệ nhịp độ bền vững của nhóm.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1270,
    questionText: 'Ý nghĩa sử dụng của chỉ số "Vận tốc nhóm" (Velocity) và công cụ "Biểu đồ Burndown" (Burndown Chart) trong quản lý tiến độ dự án Agile/Scrum là gì?',
    options: [
      'Velocity đo Story Points hoàn thành trung bình mỗi Sprint để dự báo kế hoạch; còn Burndown Chart hiển thị khối lượng công việc còn lại giảm dần theo ngày.',
      'Velocity dùng để xếp hạng thi đua xem đội Scrum nào trong công ty có điểm số cao hơn để thưởng tiền; còn Burndown Chart dùng để thống kê tổng tiền điện máy chủ đã đốt hết.',
      'Velocity đo tốc độ gõ bàn phím tính bằng ký tự trên phút của từng cá nhân; còn Burndown Chart chỉ được vẽ duy nhất một lần sau khi dự án đã đóng xong.',
      'Velocity luôn phải được ép tăng gấp đôi sau mỗi Sprint bằng cách nhân đôi ước lượng điểm cho cùng một công việc như cũ.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Agile IT PM & Đề thi chuẩn QLDA - Velocity & Burndown Chart):
- **Velocity (Vận tốc)**: tổng Story Points của các User Stories đã hoàn thành 100% theo DoD trong một Sprint -> giúp PO và nhóm dự báo thực tế "với tốc độ trung bình 30 điểm/Sprint thì Backlog 150 điểm sẽ cần khoảng 5 Sprints" mà không ép cam kết quá tải.
- **Burndown Chart**: đồ thị đường biểu diễn khối lượng công việc CÒN LẠI (Remaining work trên trục tung) theo thời gian (trục hoành), đi dốc xuống về 0 ở ngày cuối Sprint.
✅ Giải thích đáp án đúng: Velocity giúp dự báo năng lực lập kế hoạch thực tế; Burndown Chart theo dõi khối lượng công việc còn lại theo thời gian.
⚠️ Lưu ý bẫy thi: Tuyệt đối KHÔNG dùng Velocity để so sánh thi đua giữa hai đội Scrum khác nhau vì thang quy chiếu Story Point của mỗi đội là tương đối nội bộ (nếu ép so sánh, các đội sẽ tự thổi phồng điểm ước lượng!).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1260,
    questionText: 'Tại sao cuộc họp đứng hàng ngày (Daily Stand-up / Daily Scrum) trong dự án Agile lại được giới hạn khung thời gian nghiêm ngặt tối đa trong 15 phút (Timeboxed to 15 minutes)?',
    options: [
      'Để tập trung đồng bộ nhanh tiến độ hướng tới Sprint Goal và nêu sớm vướng mắc 24 giờ tới, còn thảo luận kỹ thuật sâu tách riêng sau họp.',
      'Vì trong một dự án Agile các lập trình viên chỉ được phép giao tiếp trao đổi với nhau tổng cộng tối đa 15 phút mỗi ngày làm việc.',
      'Để Người quản lý dự án hoặc Giám đốc công ty chất vấn và kiểm điểm chi tiết từng dòng mã lỗi của từng thành viên trước mặt toàn bộ khách hàng.',
      'Vì hệ thống phần mềm quản lý cuộc họp trực tuyến luôn tự động ngắt kết nối mạng sau đúng 15 phút hoạt động.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Agile / Scrum Guide - Daily Scrum 15-minute Timebox):
Daily Scrum là cuộc họp đồng bộ kế hoạch hành động 24 giờ tới của chính các Developers (không phải buổi báo cáo lên sếp!). Khung giới hạn cứng 15 phút (Timebox) giúp buổi họp ngắn gọn, súc tích, nêu ngay rào cản (impediments) mà không biến thành cuộc sa đà bàn cãi thiết kế dài 2 tiếng làm mất thời gian lập trình của những thành viên không liên quan.
✅ Giải thích đáp án đúng: Đồng bộ nhanh hướng tới Sprint Goal, nhận diện sớm blockers và bảo vệ thời gian làm việc tập trung của nhóm.
⚠️ Lưu ý bẫy thi: Nếu phát sinh vấn đề kỹ thuật cần mổ xẻ sâu, nhóm ghi nhận lại và họp nhóm nhỏ ngay sau khi kết thúc 15 phút Daily Scrum ("Parking Lot / After-party").`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1250,
    questionText: 'Khi kiểm tra chất lượng một User Story trước khi đưa vào Sprint theo bộ tiêu chuẩn INVEST (Independent, Negotiable, Valuable, Estimable, Small, Testable), đặc điểm nào đảm bảo mỗi User Story luôn gắn trực tiếp với lợi ích thực chất cho người dùng hoặc khách hàng?',
    options: [
      'Valuable (Có giá trị) — mỗi User Story phải mang lại giá trị sử dụng hoặc kinh doanh thực sự cho người dùng và khách hàng.',
      'Negotiable (Có thể thương lượng) — cho phép đội phát triển tự ý bỏ qua toàn bộ tiêu chí kiểm thử chấp nhận đã thống nhất.',
      'Small (Nhỏ gọn) — bắt buộc mọi User Story chỉ được viết tối đa không quá ba từ tiếng Anh trên thẻ công việc.',
      'Independent (Độc lập) — cấm các tính năng trong cùng một ứng dụng phần mềm dùng chung cơ sở dữ liệu của dự án.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Agile Requirements - Bộ tiêu chuẩn INVEST của Bill Wake):
6 tiêu chí của một User Story tốt theo INVEST:
- **I**ndependent (Độc lập tối đa có thể để dễ sắp xếp ưu tiên);
- **N**egotiable (Không phải hợp đồng đóng cứng chi tiết từ đầu mà mở cho đối thoại làm rõ cách làm);
- **V**aluable (Mang lại GIÁ TRỊ thực cho người dùng/khách hàng — tiêu chí cốt lõi nhất hướng tới Value Delivery!);
- **E**stimable (Đủ rõ để nhóm ước lượng kích thước tương đối được);
- **S**mall (Đủ nhỏ để hoàn thành trọn vẹn trong 1 Sprint);
- **T**estable (Có Acceptance Criteria rõ để kiểm thử Pass/Fail được).
✅ Giải thích đáp án đúng: Valuable (Có giá trị đối với người dùng/khách hàng).
⚠️ Lưu ý bẫy thi: Viết User Story theo lát cắt dọc (Vertical slice từ UI -> API -> DB tạo ra tính năng dùng được) sẽ đảm bảo chữ V (Valuable), thay vì cắt ngang chỉ có mỗi "tạo bảng DB" mà người dùng chưa dùng được gì.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1240,
    questionText: 'Trong kỹ thuật phân loại mức độ ưu tiên yêu cầu MoSCoW thường dùng khi quản trị phạm vi có khung thời gian cố định (Timeboxed), bốn nhóm M – S – C – W được hiểu chính xác như thế nào?',
    options: [
      'Must have (Bắt buộc có), Should have (Nên có quan trọng), Could have (Có thể làm nếu dư nguồn lực), và Won\'t have this time (Chưa làm đợt này).',
      'Morning (Làm buổi sáng), Sunday (Làm ngày Chủ nhật), Coding (Chỉ tập trung viết mã), và Waiting (Chờ khách hàng phê duyệt vô thời hạn).',
      'Maximum (Chi phí tối đa), Simple (Tính năng đơn giản), Complex (Thuật toán phức tạp), và Wrong (Yêu cầu sai phải xóa bỏ vĩnh viễn).',
      'Manager (Việc của quản lý), Sponsor (Việc của nhà tài trợ), Customer (Việc của khách hàng), và Worker (Việc riêng của lập trình viên).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Agile / DSDM & Quản lý phạm vi - Kỹ thuật ưu tiên MoSCoW):
MoSCoW là công cụ đắc lực nhất khi xử lý Case Study 1 & 2 (deadline cố định nhưng thời gian hạn hẹp):
- **M – Must have**: yêu cầu tối thiết tạo nên MVP; thiếu dù chỉ 1 mục Must have thì bản phát hành coi như thất bại/không vận hành được.
- **S – Should have**: yêu cầu quan trọng nhưng chưa tới mức làm tê liệt hệ thống ngày đầu (có workaround tạm thời).
- **C – Could have**: tính năng "nice-to-have" tiện ích thêm, là vùng đệm đầu tiên sẽ cắt giảm nếu tiến độ đường găng bị ép.
- **W – Won't have (this time)**: thống nhất rõ chưa đưa vào phạm vi đợt này (chống Scope Creep, có thể xét ở Phase 2).
✅ Giải thích đáp án đúng: Must have, Should have, Could have, Won't have (this time).
⚠️ Lưu ý bẫy thi: Chữ W trong MoSCoW là "Won't have this time" (chưa làm đợt này), KHÔNG phải "Wish to have"!`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1230,
    questionText: 'Theo Miền hiệu suất Đo lường (Measurement Performance Domain) trong PMBOK® Guide 7th Edition (2021), đâu là dấu hiệu của một bộ chỉ số đo lường hiệu quả thay vì rơi vào bẫy "Chỉ số phù phiếm" (Vanity Metrics)?',
    options: [
      'Chỉ số gắn trực tiếp với mục tiêu giá trị, dễ hiểu và thúc đẩy hành động điều chỉnh kịp thời thay vì đếm số liệu bề nổi.',
      'Đếm tổng số dòng mã nguồn lập trình viên gõ ra mỗi ngày (càng viết dài dòng trùng lặp nhiều dòng càng được khen thưởng năng suất cao).',
      'Thu thập hàng trăm biểu đồ phức tạp tốn 40% thời gian của cả nhóm để làm báo cáo nhưng không một ai sử dụng khi ra quyết định.',
      'Chỉnh sửa công thức đo lường mỗi tuần sao cho mọi đèn báo trạng thái dự án trên bảng điều khiển luôn luôn hiển thị màu xanh lá cây.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (PMBOK® Guide 7th Ed. 2021 - Measurement Performance Domain & Vanity Metrics Trap):
PMBOK 7 cảnh báo các cạm bẫy đo lường điển hình trong dự án CNTT:
- **Vanity Metrics (Chỉ số phù phiếm)**: số liệu trông hoành tráng (như tổng số dòng code LOC, tổng số lượt mở trang không chuyển đổi, số giờ ngồi tại bàn) nhưng không cho biết dự án có tạo ra giá trị thật hay có sắp trễ hạn không, nên không giúp ra quyết định hành động được.
- **Hawthorne / Gaming the metrics (Hiệu ứng đối phó chỉ số)**: đo bằng số dòng code thì dev sẽ copy-paste code dài lê thê; đo bằng số bug tìm ra thì QA tách 1 lỗi thành 10 phiếu nhỏ!
✅ Giải thích đáp án đúng: Chỉ số tốt phải gắn với mục tiêu/giá trị và dẫn dắt hành động kịp thời (SMART / Actionable metrics).
⚠️ Lưu ý bẫy thi: Luôn kết hợp cả chỉ số trễ (Lagging indicators như EV/AC đã xảy ra) và chỉ số dẫn dắt dự báo sớm (Leading indicators như xu hướng tồn đọng blocker, tinh thần nhóm).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1220,
    questionText: 'Khái niệm "Khả năng thích ứng và Phục hồi" (Adaptability and Resiliency — Nguyên tắc thứ 11 trong 12 nguyên tắc của PMBOK® Guide 7th Edition 2021) được thể hiện cụ thể như thế nào trong thiết kế và quản lý dự án CNTT?',
    options: [
      'Xây dựng năng lực phản ứng linh hoạt trước biến động kết hợp sức bền hấp thụ cú sốc và khôi phục nhanh sau sự cố bất ngờ.',
      'Cố định cứng nhắc một kế hoạch duy nhất từ ngày đầu tiên và từ chối mọi thông tin phản hồi từ thị trường trong suốt ba năm phát triển.',
      'Loại bỏ hoàn toàn mọi bản sao lưu dự phòng và quỹ dự phòng rủi ro vì tin rằng dự án không bao giờ gặp sự cố kỹ thuật.',
      'Thay đổi toàn bộ mục tiêu kinh doanh cốt lõi của dự án mỗi buổi sáng theo tin đồn chưa kiểm chứng trên mạng xã hội.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (PMBOK® Guide 7th Ed. 2021 - Principle 11: Embrace Adaptability and Resiliency):
- **Adaptability (Khả năng thích ứng)**: năng lực xoay trục và điều chỉnh hướng đi/giải pháp hiệu quả trước các yêu cầu và điều kiện môi trường thay đổi.
- **Resiliency (Khả năng phục hồi / Sức bật)**: năng lực chịu đựng cú sốc thất bại/sự cố bất ngờ và bật dậy khôi phục hoạt động nhanh chóng (nhờ vòng lặp học hỏi ngắn, prototype sớm, cross-functional team, kiến trúc lỏng ghép nối và phương án dự phòng).
✅ Giải thích đáp án đúng: Kết hợp sự linh hoạt thích ứng thay đổi và sức bền khôi phục nhanh sau cú sốc.
⚠️ Lưu ý bẫy thi: Thích ứng có định hướng dựa trên mục tiêu Giá trị (Outcomes) hoàn toàn khác với dao động mất phương hướng mỗi sáng.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1210,
    questionText: 'So sánh ba mô hình vòng đời phát triển trung gian trong PMBOK® Guide 7th Edition (2021): "Lặp" (Iterative) và "Tăng trưởng" (Incremental) khác nhau ở trọng tâm tối ưu nào trước khi kết hợp lại thành "Agile" (Adaptive)?',
    options: [
      'Iterative lặp tinh chỉnh làm đúng dần giải pháp qua phản hồi; còn Incremental bàn giao nối tiếp từng phần chức năng hoàn chỉnh dùng được ngay.',
      'Iterative chỉ bàn giao sản phẩm duy nhất một lần sau 5 năm không có bản mẫu nào; còn Incremental cấm khách hàng sử dụng bất kỳ tính năng nào cho đến khi toàn bộ dự án đóng xong.',
      'Iterative chỉ dùng cho dự án xây dựng cầu bê tông; còn Incremental chỉ dùng cho hoạt động thanh lý thiết bị phần cứng cũ.',
      'Iterative và Incremental đều nghiêm cấm việc thu thập phản hồi người dùng hoặc bổ sung tính năng mới qua các đợt phát hành.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (PMBOK® Guide 7th Ed. 2021 & Agile Practice Guide - Iterative vs Incremental vs Agile):
- **Iterative (Lặp)**: tối ưu cho **Độ đúng đắn của giải pháp** khi yêu cầu chưa rõ (vẽ phác thảo mờ -> chỉnh chi tiết dần -> tô màu hoàn chỉnh qua phản hồi, bàn giao bản hoàn chỉnh ở cuối).
- **Incremental (Tăng trưởng)**: tối ưu cho **Tốc độ chuyển giao giá trị sớm** (làm xong trọn vẹn mô-đun Đăng nhập + Thanh toán cơ bản đưa khách dùng ngay đợt 1 -> đợt 2 ghép thêm mô-đun Tích điểm -> đợt 3 ghép thêm Gợi ý AI).
- **Adaptive / Agile**: kết hợp sức mạnh của CẢ Iterative LẪN Incremental (vừa lặp phản hồi ngắn, vừa bàn giao phần tăng trưởng chạy được sau mỗi Sprint)!
✅ Giải thích đáp án đúng: Iterative = lặp tinh chỉnh giải pháp qua phản hồi; Incremental = bồi đắp từng phần chức năng hoàn chỉnh dùng được ngay.
⚠️ Lưu ý bẫy thi: Hiểu rõ cặp từ khóa này giúp trả lời cực chuẩn các câu hỏi về Development Approach & Life Cycle Domain của PMBOK 7.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1200,
    questionText: 'Tại sao việc lưu trữ và cập nhật Hồ sơ bài học kinh nghiệm (Lessons Learned Register → chuyển vào Kho Lessons Learned Repository của tổ chức) nên được thực hiện XUYÊN SUỐT cuối mỗi giai đoạn/Sprint thay vì chờ đến đúng ngày cuối cùng đóng dự án mới ngồi nhớ lại?',
    options: [
      'Vì ghi nhận ngay giúp lưu chính xác bối cảnh để cải tiến ngay các giai đoạn kế tiếp của dự án, tránh quên lãng hoặc thất lạc.',
      'Vì chuẩn PMBOK cấm thực hiện bất kỳ hoạt động đúc kết bài học kinh nghiệm nào trong giai đoạn Đóng dự án cuối cùng.',
      'Vì hồ sơ bài học kinh nghiệm chỉ có tác dụng duy nhất là tính tiền phạt lỗi cho các thành viên đã rời khỏi dự án.',
      'Vì sau khi dự án đi qua tháng đầu tiên thì không bao giờ còn phát sinh thêm bất kỳ kinh nghiệm kỹ thuật hay quản trị mới nào nữa.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 5 & PMBOK Manage Project Knowledge):
Nếu một dự án kéo dài 12 tháng mà chờ tới tháng 12 mới ngồi họp viết Lessons Learned thì mọi người đã quên gần hết chuyện xảy ra ở tháng 2–3, và bản thân dự án đó cũng không tận dụng được bài học của quý 1 để làm tốt hơn ở quý 2!
✅ Giải thích đáp án đúng: Cập nhật liên tục xuyên suốt vòng đời (qua các mốc Phase Gate / Sprint Retrospective) rồi tổng hợp chuyển giao vào kho OPA chung của doanh nghiệp khi Close-out.
⚠️ Lưu ý bẫy thi: Nhớ quy tắc PMBOK: Lessons Learned được bắt đầu ghi nhận sớm và cập nhật XUYÊN SUỐT dự án, sau đó được chuyển giao lưu trữ chính thức vào OPA ở bước Đóng dự án.`
  },

  // ==================== EASY (21 câu) ====================
  {
    difficulty: 'easy',
    difficultyRating: 1095,
    questionText: 'Quy trình "Đo lường tiến độ thực tế hướng tới mục tiêu dự án, theo dõi các độ lệch so với kế hoạch Baseline và thực hiện các hành động điều chỉnh sửa sai cho phù hợp" thuộc nhóm quy trình nào?',
    options: [
      'Giám sát và Kiểm soát dự án (Monitoring & Controlling).',
      'Khởi tạo và định nghĩa dự án ban đầu (Project Initiating).',
      'Nghiên cứu thẩm định tiền khả thi (Pre-Initiating Study).',
      'Tuyển dụng hội nhập nhân sự mới (Staff Onboarding Flow).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 5 - Định nghĩa Giám sát & Kiểm soát):
Nhóm quy trình Giám sát và Kiểm soát (Monitoring and Controlling) theo dõi, rà soát, đo lường hiệu suất dự án so với kế hoạch, xác định những khu vực cần thay đổi và kích hoạt các hành động khắc phục (Corrective actions) hoặc phòng ngừa (Preventive actions).
✅ Giải thích đáp án đúng: Giám sát và Kiểm soát dự án (Monitoring and Controlling).
⚠️ Lưu ý bẫy thi: Đây là câu hỏi định nghĩa cơ bản mở đầu Chương 5 và xuất hiện nguyên văn trong nhiều đề ôn tập QLDA CNTT.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1090,
    questionText: 'Từ viết tắt PIR của hoạt động đánh giá tổng kết hiệu quả hệ thống và quy trình quản trị sau khi dự án đã triển khai xong trong bài giảng Chương 5 là viết tắt của cụm từ tiếng Anh nào?',
    options: [
      'Post-Implementation Review (Đánh giá sau triển khai).',
      'Project Initiation Record (Biên bản khởi tạo dự án).',
      'Personal Income Report (Báo cáo thu nhập cá nhân).',
      'Program Interface Router (Bộ định tuyến giao diện chương trình).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 5 - PIR):
PIR là viết tắt của Post-Implementation Review (Đánh giá sau triển khai), hoạt động rà soát xem dự án có thực sự đạt các mục tiêu kinh doanh/kỹ thuật đề ra trong Business Case không và rút ra bài học kinh nghiệm cho tổ chức.
✅ Giải thích đáp án đúng: Post-Implementation Review (Đánh giá sau triển khai).
⚠️ Lưu ý bẫy thi: Tiếp đầu ngữ "Post-" nghĩa là "Sau khi" (Post-Implementation = Sau triển khai).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1085,
    questionText: 'Loại báo cáo hiệu suất nào mô tả bức tranh trạng thái hiện tại của dự án tại một thời điểm cụ thể (ví dụ tính đến ngày thứ Sáu tuần này) về Phạm vi, Thời gian và Chi phí?',
    options: [
      'Báo cáo trạng thái (Status Report).',
      'Điều lệ khai sinh dự án (Project Charter).',
      'Hồ sơ mời thầu giải pháp (Request for Proposal).',
      'Cấu trúc phân rã tổ chức (Organizational Breakdown Structure).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 5 & Schwalbe - Status Report):
Status Report (Báo cáo trạng thái) trả lời câu hỏi "Ngay tại thời điểm mốc này, dự án đang đứng ở đâu so với kế hoạch về Phạm vi, Thời gian và Chi phí?".
✅ Giải thích đáp án đúng: Báo cáo trạng thái (Status Report).
⚠️ Lưu ý bẫy thi: Nhớ từ khóa nhận diện 1 giây: "mô tả tình trạng của dự án tại MỘT THỜI ĐIỂM CỤ THỂ" => Status Report!`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1080,
    questionText: 'Kỹ thuật nén tiến độ nào rút ngắn thời gian đường găng bằng cách bổ sung thêm nguồn lực (thêm nhân sự, làm thêm giờ, thiết bị) vào các công việc găng và chấp nhận làm tăng chi phí trực tiếp?',
    options: [
      'Nén tiến độ bằng nguồn lực (Crashing).',
      'Làm song song gối đầu (Fast Tracking).',
      'Cân bằng tải trì hoãn việc (Resource Leveling).',
      'Trì hoãn chờ bắt buộc (Lagging).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 5 - Case Study 2: Crashing):
Crashing đánh đổi Chi phí lấy Thời gian: bỏ thêm tiền tăng cường tài nguyên cho hoạt động trên đường găng nhằm đạt mức rút ngắn tiến độ tối đa với chi phí tăng thêm ít nhất.
✅ Giải thích đáp án đúng: Nén tiến độ bằng nguồn lực (Crashing).
⚠️ Lưu ý bẫy thi: Nhớ cặp đối chiếu: Bơm thêm nguồn lực/tăng tiền = **Crashing**; Đổi tuần tự sang làm song song/tăng rủi ro rework = **Fast Tracking**.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1075,
    questionText: 'Kỹ thuật nén tiến độ nào rút ngắn lịch trình dự án bằng cách chuyển các giai đoạn hoặc công việc trên đường găng vốn được hoạch định làm tuần tự sang thực hiện song song/gối đầu một phần với nhau?',
    options: [
      'Làm song song / Gối đầu tiến độ (Fast Tracking).',
      'Nén bằng cách mua thêm máy chủ (Crashing).',
      'Mở rộng thêm phạm vi tính năng (Scope Creep).',
      'Đóng hợp đồng mua sắm sớm (Contract Closure).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 5 - Case Study 2: Fast Tracking):
Fast Tracking thực hiện các hoạt động song song (ví dụ bắt đầu lập trình một số mô-đun trước khi toàn bộ bản thiết kế tổng thể chốt xong 100%) để rút ngắn đường găng, đổi lại làm tăng rủi ro phải sửa lại (rework).
✅ Giải thích đáp án đúng: Làm song song / Gối đầu tiến độ (Fast Tracking).
⚠️ Lưu ý bẫy thi: Fast Tracking chỉ khả thi đối với các phụ thuộc tùy ý/mềm (Discretionary dependencies), không áp dụng được nếu hai việc bị khóa bởi giới hạn vật lý cứng.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1070,
    questionText: 'Trong quy trình kiểm soát thay đổi dự án chính thức, hội đồng có thẩm quyền xem xét, đánh giá và ra quyết định phê duyệt, hoãn hoặc từ chối các Yêu cầu thay đổi ảnh hưởng đến Đường cơ sở (Baselines) có tên viết tắt là gì?',
    options: [
      'CCB (Change Control Board - Hội đồng kiểm soát thay đổi).',
      'CPU (Central Processing Unit - Bộ vi xử lý trung tâm).',
      'CRM (Customer Relationship Management - Quản trị quan hệ khách hàng).',
      'CSS (Cascading Style Sheets - Ngôn ngữ định kiểu giao diện).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (PMBOK® Guide - Change Control Board / CCB):
CCB (Change Control Board - Hội đồng kiểm soát thay đổi, thường gồm Sponsor, đại diện Khách hàng, PM và các trưởng bộ phận liên quan theo quy định trong Charter/Plan) là cơ chế chính thức chịu trách nhiệm xét duyệt hoặc bác bỏ các Change Requests tác động tới Scope/Schedule/Cost Baselines.
✅ Giải thích đáp án đúng: CCB (Change Control Board).
⚠️ Lưu ý bẫy thi: Trừ tình huống khẩn cấp cứu nguy đã được ủy quyền trước, PM không được tự ý sửa đổi các Baselines mà không qua CCB/Sponsor phê duyệt.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1065,
    questionText: 'Trong bài giảng Chương 5, ký hiệu truyền thống BCWS, BCWP và ACWP được dùng trong phương pháp nào để đo lường độ lệch tiến độ (SV) và độ lệch chi phí (CV)?',
    options: [
      'Quản lý giá trị thu được (Earned Value Management).',
      'Phân tích điểm mạnh điểm yếu (SWOT Strategic Grid).',
      'Mô hình phát triển nhóm 5 bước (Tuckman Team Model).',
      'Phương pháp giao tiếp quyết đoán 4 bước (DESC Script).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 5 - Kiểm soát chi phí & tiến độ bằng EVM):
Ba thông số cốt lõi của EVM trên Slide 5:
- BCWS (Budgeted Cost of Work Scheduled) = PV;
- BCWP (Budgeted Cost of Work Performed) = EV;
- ACWP (Actual Cost of Work Performed) = AC;
với SV = BCWP - BCWS và CV = BCWP - ACWP.
✅ Giải thích đáp án đúng: Quản lý giá trị thu được (EVM - Earned Value Management).
⚠️ Lưu ý bẫy thi: Dù đề thi dùng bộ chữ PV/EV/AC hay bộ chữ BCWS/BCWP/ACWP thì bản chất công thức EVM vẫn hoàn toàn là một!`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1060,
    questionText: 'Cuộc kiểm tra có hệ thống và ĐỘC LẬP đối với một dự án nhằm đánh giá khách quan xem các hoạt động dự án có tuân thủ đúng quy trình, chính sách tổ chức, ngân sách và tiêu chuẩn đề ra hay không được gọi là gì?',
    options: [
      'Kiểm toán dự án (Project Audit).',
      'Họp đứng hàng sáng (Daily Stand-up).',
      'Tiệc mừng công cuối kỳ (Celebration Party).',
      'Động não ý tưởng tự do (Brainstorming).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 5 - Project Review Meeting vs Project Audit):
Project Audit (Kiểm toán dự án) là cuộc đánh giá chính thức và độc lập (bởi đơn vị ngoài đội dự án như PMO, QA độc lập hoặc kiểm toán viên) về mức độ tuân thủ quy trình, tính chính xác tài chính và hiệu quả quản trị rủi ro.
✅ Giải thích đáp án đúng: Kiểm toán dự án (Project Audit).
⚠️ Lưu ý bẫy thi: Từ khóa vàng để chọn Project Audit là "kiểm tra có hệ thống và ĐỘC LẬP" (structured and independent review).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1055,
    questionText: 'Hiện tượng tâm lý phổ biến trong dự án phần mềm khi lập trình viên báo cáo công việc đạt 90% rất nhanh nhưng 10% khối lượng còn lại cứ kéo dài mãi không xong được bài giảng Chương 5 gọi là gì?',
    options: [
      'Hội chứng "Đã xong 90%" (90% Done Syndrome).',
      'Hiệu ứng nhà máy Hawthorne (Hawthorne Effect).',
      'Nguyên lý chất lượng Six Sigma.',
      'Quy tắc cân bằng nguồn lực 100%.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 5 - Case Study 6: Hội chứng "Đã xong 90%"):
"90% Done Syndrome" (hay quy luật chín-mươi-chín-mươi hài hước trong kỹ thuật phần mềm: "90% đầu tiên của mã nguồn chiếm 90% thời gian phát triển; 10% mã nguồn còn lại cũng chiếm thêm 90% thời gian nữa!") cảnh báo rủi ro ước lượng sai phần việc tích hợp, kiểm thử và sửa lỗi cuối chặng.
✅ Giải thích đáp án đúng: Hội chứng "Đã xong 90%" (90% Done Syndrome).
⚠️ Lưu ý bẫy thi: Đây là Case Study số 6 rất nổi tiếng nằm ở trang cuối bài giảng Chương 5.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1050,
    questionText: 'Biện pháp nhân sự nào giúp đội dự án phòng ngừa rủi ro tê liệt công việc khi một thành viên kỹ thuật chủ chốt bất ngờ bị ốm hoặc xin nghỉ việc giữa chừng (Case Study 4 – Chương 5)?',
    options: [
      'Đào tạo chéo kỹ năng giữa các thành viên (Cross-training) kết hợp tài liệu hóa chuẩn mực.',
      'Giao độc quyền 100% kiến thức hệ thống cho một cá nhân duy nhất giữ bí mật không chia sẻ.',
      'Xóa toàn bộ hệ thống quản lý mã nguồn chung để mỗi người tự lưu tệp trên ổ cứng riêng.',
      'Cấm các lập trình viên đọc hiểu hoặc rà soát chéo mã nguồn (Code Review) của đồng nghiệp.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 5 - Case Study 4: Nhân sự chủ chốt vắng mặt/nghỉ việc):
Cross-training (Đào tạo chéo), xoay vòng review code và viết tài liệu kiến trúc/vận hành rõ ràng giúp nâng hệ số an toàn tri thức của nhóm (tránh phụ thuộc sống còn vào một cá nhân duy nhất).
✅ Giải thích đáp án đúng: Đào tạo chéo kỹ năng (Cross-training) kết hợp tài liệu hóa.
⚠️ Lưu ý bẫy thi: Ba phương án còn lại làm trầm trọng thêm rủi ro phụ thuộc cá nhân (Single Point of Failure về nhân sự).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1045,
    questionText: 'Sau khi khách hàng đã ký biên bản nghiệm thu chính thức toàn bộ sản phẩm dự án, tài liệu và hồ sơ lịch sử của dự án CNTT cần được xử lý như thế nào ở bước Đóng dự án?',
    options: [
      'Phân loại và lưu trữ chính thức vào kho Tài sản quy trình tổ chức (OPA) để làm tư liệu tham khảo cho dự án sau.',
      'Đem tiêu hủy và xóa sạch khỏi mọi máy chủ lưu trữ ngay trong ngày bàn giao để tiết kiệm dung lượng ổ cứng.',
      'Đăng công khai toàn bộ mã nguồn và hợp đồng tài chính nội bộ lên mạng xã hội cho đối thủ cạnh tranh tải về.',
      'Giao cho từng lập trình viên tự mang về nhà cất giữ riêng mà công ty không giữ lại bất kỳ bản sao nào.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 5 & Đề thi thực tế QLDA - Lưu trữ tài liệu dự án sau khi kết thúc):
Hồ sơ dự án sau khi kết thúc (kế hoạch, số liệu ước tính vs thực tế, Risk Register, Change Log, biên bản nghiệm thu, Final Report, Lessons Learned) là tài sản tri thức vô giá của doanh nghiệp, bắt buộc phải được đóng gói lưu trữ (Archive) vào kho OPA để phục vụ bảo trì, kiểm toán pháp lý và làm dữ liệu lịch sử (Analogous/Parametric) cho các dự án sau.
✅ Giải thích đáp án đúng: Lưu trữ chính thức có hệ thống vào kho tài sản tri thức của tổ chức (OPA).
⚠️ Lưu ý bẫy thi: Xóa hồ sơ hoặc để thất lạc về máy cá nhân là vi phạm nghiêm trọng thủ tục đóng dự án.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1040,
    questionText: 'Cuốn hướng dẫn chuẩn quốc tế PMBOK® Guide – Ấn bản thứ 7 (PMI xuất bản năm 2021) được xây dựng xoay quanh bao nhiêu Nguyên tắc Quản lý dự án (Principles) và bao nhiêu Miền hiệu suất dự án (Performance Domains)?',
    options: [
      '12 Nguyên tắc Quản lý dự án và 8 Miền hiệu suất dự án.',
      '5 Nguyên tắc Quản lý dự án và 49 Miền hiệu suất dự án.',
      '3 Nguyên tắc Quản lý dự án và 2 Miền hiệu suất dự án.',
      '100 Nguyên tắc Quản lý dự án và 50 Miền hiệu suất dự án.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Giáo trình tham khảo PMBOK® Guide 7th Edition - PMI 2021):
Cấu trúc cốt lõi của cuốn PMBOK® Guide 7th Edition (2021):
- Phần Tiêu chuẩn QLDA (The Standard for Project Management): gồm **12 Nguyên tắc QLDA (12 Project Management Principles)** hướng tới Hệ thống chuyển giao giá trị.
- Phần Khung kiến thức PMBOK: gồm **8 Miền hiệu suất dự án (8 Project Performance Domains)**, mục Tailoring và Models/Methods/Artifacts.
✅ Giải thích đáp án đúng: 12 Nguyên tắc và 8 Miền hiệu suất.
⚠️ Lưu ý bẫy thi: Con số "5 nhóm quy trình & 49 quy trình (10 lĩnh vực kiến thức)" là cấu trúc của bản cũ PMBOK 6th (2017); còn PMBOK 7th (2021) là **12 Principles & 8 Performance Domains**!`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1035,
    questionText: 'Nguyên tắc nào trong 12 Nguyên tắc của PMBOK® Guide 7th Edition (2021) hướng dẫn người Quản lý dự án tùy chỉnh có chủ đích phương pháp phát triển, quy trình, công cụ và mức độ quản trị sao cho vừa vặn nhất với bối cảnh độc thù của từng dự án?',
    options: [
      'May đo phù hợp ngữ cảnh (Tailoring).',
      'Mạ vàng sản phẩm thừa (Gold Plating).',
      'Kê khống ngân sách ngầm (Budget Padding).',
      'Phình to phạm vi tự phát (Scope Creep).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (PMBOK® Guide 7th Ed. 2021 - Principle 7: Tailor Based on Context):
Tailoring (May đo) là việc điều chỉnh có cân nhắc phương pháp luận, vòng đời, quy trình và biểu mẫu để phù hợp với quy mô, độ phức tạp, văn hóa tổ chức và yêu cầu giá trị của dự án cụ thể ("just enough process" — không rập khuôn máy móc một bộ quy trình nặng nề cho dự án nhỏ, cũng không buông lỏng kiểm soát ở dự án trọng yếu).
✅ Giải thích đáp án đúng: May đo theo ngữ cảnh (Tailoring).
⚠️ Lưu ý bẫy thi: Ba phương án nhiễu đều là các hành vi sai phạm cần tránh trong QLDA, chỉ có Tailoring là nguyên tắc chuẩn mực của PMBOK 7.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1030,
    questionText: 'Trong mô hình Scrum dành cho các dự án phần mềm Agile, sự kiện nào được tổ chức ở cuối mỗi Sprint để riêng nội bộ nhóm tự nhìn nhận lại cách làm việc và đề ra hành động cải tiến quy trình phối hợp cho Sprint kế tiếp?',
    options: [
      'Họp cải tiến quy trình Sprint (Sprint Retrospective).',
      'Họp khởi động dự án ban đầu (Project Kick-off).',
      'Đấu thầu lựa chọn nhà cung cấp (Vendor Bidding).',
      'Thanh lý đóng toàn bộ dự án (Project Close-out).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Scrum Guide & Đề thi chuẩn QLDA CNTT - Sprint Retrospective):
Sprint Retrospective là sự kiện khép lại một Sprint, được thiết kế chuyên biệt để Scrum Team thanh tra lại chính mình (con người, mối quan hệ, quy trình, công cụ, Definition of Done) và lập kế hoạch cải tiến chất lượng, hiệu quả làm việc ngay ở Sprint tiếp theo.
✅ Giải thích đáp án đúng: Họp cải tiến quy trình Sprint (Sprint Retrospective).
⚠️ Lưu ý bẫy thi: Hễ câu hỏi có cụm từ "nhóm tự nhìn nhận và cải tiến QUY TRÌNH làm việc cho Sprint tiếp theo" -> chọn ngay Sprint Retrospective!`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1025,
    questionText: 'Trong dự án phần mềm theo khung Scrum, vai trò nào nắm giữ thẩm quyền duy nhất trong việc quản lý, làm rõ và quyết định thứ tự ưu tiên các hạng mục trong Danh mục sản phẩm (Product Backlog) nhằm tối đa hóa giá trị sản phẩm?',
    options: [
      'Chủ sở hữu sản phẩm (Product Owner).',
      'Kiểm toán viên độc lập (External Auditor).',
      'Quản trị viên mạng tòa nhà (Network Admin).',
      'Nhà thầu phụ cung cấp máy in (Hardware Vendor).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Scrum Guide - Vai trò Product Owner):
Product Owner chịu trách nhiệm tối đa hóa giá trị của sản phẩm do Scrum Team tạo ra thông qua việc quản lý hiệu quả Product Backlog (xác định Product Goal, viết/làm rõ Backlog items và sắp xếp thứ tự ưu tiên mang lại giá trị cao nhất).
✅ Giải thích đáp án đúng: Chủ sở hữu sản phẩm (Product Owner).
⚠️ Lưu ý bẫy thi: Product Owner luôn là MỘT CÁ NHÂN (không phải một hội đồng nhiều người), dù người đó có thể đại diện cho nhu cầu của nhiều stakeholders.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1020,
    questionText: 'Phong cách lãnh đạo đặc trưng được PMBOK® Guide 7th Edition (2021) và Agile khuyến nghị cho Scrum Master cũng như Project Manager hiện đại — đặt trọng tâm vào việc lắng nghe, trao quyền, hỗ trợ đội ngũ phát triển và dọn bỏ các rào cản giúp nhóm tỏa sáng — được gọi là gì?',
    options: [
      'Lãnh đạo phục vụ (Servant Leadership).',
      'Lãnh đạo độc đoán cưỡng chế (Autocratic Coercion).',
      'Quản lý vi mô kè kè (Micromanagement).',
      'Lãnh đạo bỏ mặc tự trôi (Laissez-faire Neglect).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (PMBOK® Guide 7th Ed. 2021 - Servant Leadership):
Servant Leadership (Lãnh đạo phục vụ) đảo ngược tháp quyền lực truyền thống: thay vì ra lệnh bắt đội ngũ phục vụ cái tôi của sếp, người lãnh đạo tập trung tháo gỡ trở ngại (impediments), che chắn nhiễu loạn bên ngoài, cung cấp công cụ/đào tạo và trao quyền để đội ngũ chuyên gia phát huy hiệu suất cao nhất.
✅ Giải thích đáp án đúng: Lãnh đạo phục vụ (Servant Leadership).
⚠️ Lưu ý bẫy thi: Đây là thuật ngữ trọng tâm gắn liền với vai trò Scrum Master và Miền hiệu suất Team / Nguyên tắc Leadership trong PMBOK 7.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1015,
    questionText: 'Hành động được thực hiện có chủ đích trong nhóm quy trình Giám sát & Kiểm soát nhằm đưa hiệu suất thực hiện tương lai của dự án quay trở lại khớp đúng với Kế hoạch quản lý dự án (Baseline) sau khi phát hiện độ lệch được gọi là gì?',
    options: [
      'Hành động khắc phục / sửa sai (Corrective Action).',
      'Hành động phình to phạm vi (Scope Creep).',
      'Hành động giải thể doanh nghiệp (Corporate Liquidation).',
      'Hành động mạ vàng tính năng (Gold Plating).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (PMBOK® Guide - Corrective vs Preventive Action vs Defect Repair):
Ba loại hành động trong Change Request của kiểm soát dự án:
- **Corrective Action (Hành động khắc phục)**: nắn chỉnh hiệu suất công việc ĐÃ bị lệch quay trở về khớp với Baseline kế hoạch.
- **Preventive Action (Hành động phòng ngừa)**: hành động chủ động để đảm bảo hiệu suất tương lai KHÔNG bị trượt khỏi kế hoạch khi thấy xu hướng rủi ro.
- **Defect Repair (Sửa chữa khuyết tật)**: sửa hoặc thay thế một thành phần sản phẩm cụ thể bị lỗi không đạt đặc tả chất lượng.
✅ Giải thích đáp án đúng: Hành động khắc phục / sửa sai (Corrective Action).
⚠️ Lưu ý bẫy thi: Nhớ 3 từ khóa phân biệt: Đã lệch tiến độ/chi phí kéo về chuẩn = Corrective; Chưa lệch nhưng chặn trước nguy cơ lệch = Preventive; Sản phẩm hỏng đem sửa lại = Defect Repair.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1010,
    questionText: 'Khi tất cả các sản phẩm bàn giao đã được khách hàng ký nghiệm thu và toàn bộ hợp đồng đã đóng, thủ tục nhân sự cuối cùng cần thực hiện trong quy trình Đóng dự án là gì?',
    options: [
      'Chính thức giải phóng nguồn lực đội dự án kèm ghi nhận thành tích để chuyển sang nhiệm vụ mới.',
      'Tiếp tục tính chi phí lương toàn thời gian của cả nhóm vào ngân sách dự án đã đóng thêm một năm nữa.',
      'Thu giữ bằng đại học cá nhân của tất cả lập trình viên để lưu vào kho tài sản quy trình tổ chức.',
      'Ra quyết định kỷ luật cảnh cáo các thành viên vì đã hoàn thành dự án sớm hơn dự kiến hai ngày.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 5 - Thủ tục Đóng dự án: Giải phóng nguồn lực):
Bước khép lại vòng đời dự án là ghi nhận đóng góp, ăn mừng thành công và chính thức giải phóng nguồn lực (nhân sự, thiết bị, cơ sở vật chất) để tổ chức tái phân bổ hiệu quả cho các mục tiêu khác và khóa sổ chi phí dự án.
✅ Giải thích đáp án đúng: Chính thức giải phóng nguồn lực đội dự án kèm ghi nhận thành tích.
⚠️ Lưu ý bẫy thi: Nếu quên bước Release resources, chi phí nhân công tiếp tục bị hạch toán treo vào mã dự án gây sai lệch quyết toán tài chính.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1005,
    questionText: 'Theo thống kê và bài học tổng kết xuyên suốt học phần Quản lý dự án CNTT, yếu tố nào đóng vai trò quyết định then chốt hàng đầu để một dự án CNTT về đích thành công?',
    options: [
      'Sự kết hợp giữa mục tiêu rõ ràng, hậu thuẫn của Nhà tài trợ, sự tham gia của khách hàng và năng lực QLDA bài bản.',
      'Chỉ cần mua dàn máy chủ đắt tiền nhất thế giới mà không cần khảo sát yêu cầu người dùng hay lập kế hoạch tiến độ.',
      'Chỉ cần giữ bí mật tuyệt đối mọi thông tin tiến độ không cho khách hàng biết cho tới ngày bàn giao cuối cùng.',
      'Chỉ cần tuyển thật nhiều lập trình viên mới vào tuần cuối cùng trước hạn chót mà không cần người quản lý dự án.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 1..5 & CHAOS Report / PMI Critical Success Factors):
Các nghiên cứu kinh điển của Standish Group (CHAOS Report) và PMI đều thống nhất các nhân tố quyết định thành công hàng đầu của dự án CNTT không nằm ở phần cứng hào nhoáng, mà nằm ở: (1) Sự tham gia tích cực của người dùng/khách hàng, (2) Sự ủng hộ của lãnh đạo cấp cao / Project Sponsor, (3) Mục tiêu & yêu cầu rõ ràng thực tế, và (4) Quản lý dự án chuyên nghiệp, chủ động.
✅ Giải thích đáp án đúng: Mục tiêu rõ ràng + Hậu thuẫn Sponsor + Tham gia của Khách hàng + Năng lực QLDA bài bản.
⚠️ Lưu ý bẫy thi: Đây là đúc kết toàn bộ triết lý của 5 tập bài giảng môn Quản lý dự án CNTT.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1000,
    questionText: 'Tài liệu danh mục ghi chép và theo dõi trạng thái xử lý của tất cả các Yêu cầu thay đổi (Change Requests: đang chờ xét duyệt, đã phê duyệt, hay bị từ chối) trong suốt vòng đời dự án được gọi là gì?',
    options: [
      'Nhật ký thay đổi (Change Log).',
      'Biểu đồ xương cá (Fishbone Diagram).',
      'Tháp nhu cầu nhân sự (Maslow Pyramid).',
      'Sơ đồ luồng dữ liệu (Data Flow Diagram).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (PMBOK® Guide - Change Log):
Change Log (Nhật ký thay đổi) là tài liệu dự án ghi lại toàn bộ các Change Requests đã được gửi lên trong suốt dự án kèm tác động phân tích, quyết định của CCB/Sponsor và trạng thái thực thi để đảm bảo khả năng truy vết minh bạch 100%.
✅ Giải thích đáp án đúng: Nhật ký thay đổi (Change Log).
⚠️ Lưu ý bẫy thi: Phân biệt bộ 3 sổ theo dõi trong kiểm soát dự án: **Risk Register** (theo dõi các biến cố bất định chưa xảy ra), **Issue Log** (theo dõi các vướng mắc/sự cố hiện hữu đang xảy ra cần giải quyết), và **Change Log** (theo dõi các yêu cầu thay đổi Baseline/kế hoạch).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 995,
    questionText: 'Trong bốn giá trị cốt lõi của Tuyên ngôn Phát triển Phần mềm Linh hoạt (Agile Manifesto), sự ưu tiên nào sau đây được khẳng định đúng tinh thần Agile?',
    options: [
      'Ưu tiên phản hồi và thích ứng với sự thay đổi hơn là bám theo một kế hoạch cứng nhắc.',
      'Ưu tiên viết tài liệu giấy tờ đồ sộ hơn là tạo ra phần mềm chạy tốt trong thực tế.',
      'Ưu tiên đàm phán điều khoản hợp đồng chặt chẽ hơn là hợp tác chặt chẽ với khách hàng.',
      'Ưu tiên quy trình và công cụ máy móc hơn là các cá nhân và sự tương tác giữa con người.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Agile Manifesto & PMBOK 7):
4 tuyên ngôn giá trị gốc của Agile (2001):
1. Cá nhân và sự tương tác HƠN LÀ quy trình và công cụ;
2. Phần mềm chạy tốt HƠN LÀ tài liệu đầy đủ đồ sộ;
3. Hợp tác với khách hàng HƠN LÀ đàm phán hợp đồng;
4. Phản hồi với sự thay đổi HƠN LÀ bám theo một kế hoạch cố định (dù vế bên phải vẫn có giá trị, Agile coi trọng vế bên trái hơn).
✅ Giải thích đáp án đúng: Phản hồi với sự thay đổi hơn là bám theo một kế hoạch cứng nhắc.
⚠️ Lưu ý bẫy thi: Ba phương án nhiễu còn lại đều cố tình đảo ngược vế phải lên trước vế trái của Agile Manifesto!`
  }
];
