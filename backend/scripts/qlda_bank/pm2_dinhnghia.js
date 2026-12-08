// Chuyên đề PM2: Định nghĩa & Khởi tạo dự án - Stakeholders, Business Case, GradPortal, SMART, SOW (Bám sát 100% Slide 2.ProjectDifinition.pdf & PMBOK)
module.exports = [
  // ==================== HARD (12 câu) ====================
  {
    difficulty: 'hard',
    difficultyRating: 1650,
    questionText: 'Trong nghiên cứu tình huống dự án GradPortal (Cổng thông tin Quản lý Đào tạo Sau đại học) ở bài giảng Chương 2, tổng vốn đầu tư ban đầu (Capex) là 850 triệu VNĐ, chi phí bảo trì vận hành từ năm thứ 2 trở đi (Opex) là 50 triệu VNĐ/năm và hệ thống giúp nhà trường tiết kiệm đều đặn 450 triệu VNĐ mỗi năm kể từ khi vận hành. Thời gian hoàn vốn giản đơn (Payback Period) tính từ lúc hệ thống đi vào khai thác là khoảng bao lâu?',
    options: [
      'Khoảng 1,5 năm vận hành vì chi phí bảo trì năm thứ hai được cộng vào dòng tiền lợi ích ròng.',
      'Khoảng 2,0 năm vận hành vì năm đầu thu hồi 450 triệu và năm hai thu ròng thêm 400 triệu.',
      'Khoảng 3,5 năm vận hành vì phải trừ toàn bộ 850 triệu vào doanh thu của từng năm liên tiếp.',
      'Khoảng 0,5 năm vận hành vì tổng lợi ích tiết kiệm lớn gấp đôi chi phí hạ tầng máy chủ ban đầu.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 - Case study GradPortal & Cost-Benefit Analysis):
Dữ liệu tài chính dự án GradPortal trên slide:
- Chi phí đầu tư ban đầu (Capex): 850 triệu VNĐ (650tr phát triển + 120tr hạ tầng + 80tr đào tạo & dự phòng).
- Lợi ích định lượng tiết kiệm hàng năm: 450 triệu VNĐ/năm (+ 600 giờ công).
- Chi phí bảo trì từ năm thứ 2 (Opex): 50 triệu VNĐ/năm.
✅ Giải thích đáp án đúng: Năm vận hành 1 thu hồi 450 triệu (còn thiếu 850 - 450 = 400 triệu); Năm vận hành 2 dòng lợi ích ròng đạt 450 - 50 = 400 triệu -> hoàn vốn đủ 850 triệu vừa tròn sau ~2 năm!
⚠️ Lưu ý bẫy thi: Khi tính dòng tiền ròng từ năm thứ 2 trở đi, phải nhớ trừ chi phí vận hành/bảo trì định kỳ (Opex = 50 triệu/năm).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1635,
    questionText: 'Trong hồ sơ phân tích các bên liên quan của dự án GradPortal ở bài giảng Chương 2: Hiệu phó Tuấn phê duyệt ngân sách 850 triệu, Hội đồng Chuyển đổi số phê duyệt phạm vi tổng thể, Thầy Nam (Trưởng phòng Sau đại học) tiếp nhận vận hành quy trình nghiệp vụ sau bàn giao, và ThS. Vũ Minh cử lập trình viên từ Trung tâm CNTT sang dự án. Ánh xạ vai trò nào sau đây đúng 100% theo mô hình Stakeholder?',
    options: [
      'Hiệu phó Tuấn là Functional Manager; Hội đồng CĐS là Working Committee; Thầy Nam là Sponsor; Vũ Minh là Customer.',
      'Hiệu phó Tuấn là Project Sponsor; Hội đồng CĐS là Steering Committee; Thầy Nam là Working Committee; Vũ Minh là Functional Manager.',
      'Hiệu phó Tuấn là Steering Committee; Hội đồng CĐS là Project Manager; Thầy Nam là Functional Manager; Vũ Minh là Sponsor.',
      'Hiệu phó Tuấn là Working Committee; Hội đồng CĐS là Sponsor; Thầy Nam là Project Manager; Vũ Minh là Steering Committee.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 - Case study GradPortal Stakeholder Mapping):
Ánh xạ trực tiếp trong bài giảng Chương 2:
- Hiệu phó Tuấn (người cấp vốn 850tr & bảo trợ cấp cao) -> Project Sponsor (Nhà tài trợ).
- Hội đồng Chuyển đổi số (nhóm lãnh đạo duyệt phạm vi/tiến độ/thay đổi lớn) -> Steering Committee (Ban chỉ đạo).
- Thầy Nam - Trưởng phòng Sau đại học (line manager trực tiếp tiếp nhận và duy trì vận hành nghiệp vụ sau dự án) -> Working Committee (Ban điều hành triển khai).
- ThS. Vũ Minh & Mai Lan (quản lý bộ phận chuyên môn cung cấp nhân sự kỹ thuật) -> Functional Managers.
- TS. Lê Hoàng -> Project Manager.
✅ Giải thích đáp án đúng: Khớp hoàn toàn 4 vai trò cốt lõi của case study GradPortal.
⚠️ Lưu ý bẫy thi: Rất dễ nhầm Working Committee (các line managers vận hành nghiệp vụ thụ hưởng) với Functional Managers (trưởng phòng chuyên môn cấp nhân sự kỹ thuật).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1620,
    questionText: 'Tại sao trong Luận chứng kinh doanh (Business Case) của dự án GradPortal, nhóm lập dự án lại quyết định bác bỏ Phương án 1 (thuê phần mềm SaaS đóng gói sẵn với phí 200 triệu VNĐ/năm) để chọn Phương án 2 (tự xây dựng Custom Build)?',
    options: [
      'Vì giải pháp SaaS hoàn toàn miễn phí nhưng đòi hỏi nhà trường phải tự viết lại toàn bộ hệ điều hành máy chủ.',
      'Vì SaaS không tương thích hệ thống SSO hiện có, khó tùy biến quy chế đặc thù và tốn phí thuê bao dài hạn.',
      'Vì chuẩn PMBOK nghiêm cấm mọi trường hợp mua hoặc thuê phần mềm thương mại từ nhà cung cấp bên ngoài.',
      'Vì phương án tự xây dựng Custom Build không cần bất kỳ chi phí đầu tư ban đầu hay thời gian kiểm thử nào.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 - So sánh 3 phương án trong Business Case GradPortal):
Business Case luôn đối chiếu tối thiểu 3 phương án:
- Phương án 0 (Do nothing): giữ quy trình thủ công -> tiếp tục lãng phí 450tr & 600 giờ/năm, sai sót dữ liệu.
- Phương án 1 (Buy / SaaS 200tr/năm): triển khai nhanh nhưng KHÔNG tương thích SSO hiện có của trường, không khớp quy chế đào tạo sau đại học đặc thù, phụ thuộc nhà cung cấp và chi phí lũy kế 5 năm lên tới 1 tỷ VNĐ.
- Phương án 2 (Custom Build - 850tr, bảo trì 50tr/năm): tích hợp mượt SSO/CSDL trường, làm chủ mã nguồn, hoàn vốn sau 2 năm.
✅ Giải thích đáp án đúng: Bất tương thích SSO, thiếu linh hoạt theo quy chế đặc thù và tổng chi phí sở hữu (TCO) dài hạn cao là lý do loại SaaS.
⚠️ Lưu ý bẫy thi: Trong Business Case chuẩn, không bao giờ được trình duy nhất 1 phương án mà phải có phương án cơ sở "Do nothing" và phương án thay thế.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1605,
    questionText: 'Một doanh nghiệp xem xét hai dự án loại trừ nhau có cùng vốn đầu tư ban đầu 1 tỷ VNĐ và cùng thời gian hoàn vốn 2 năm. Dự án A có Giá trị hiện tại ròng NPV = +320 triệu VNĐ (tính theo tỷ suất chiết khấu 10%/năm), còn Dự án B có NPV = -45 triệu VNĐ. Theo phân tích chi phí – lợi ích (CBA), quyết định đầu tư nào là đúng đắn nhất?',
    options: [
      'Chọn Dự án B vì NPV âm chứng tỏ dự án tiêu tốn ít chi phí vận hành hơn lãi suất chiết khấu ngân hàng.',
      'Chọn Dự án A vì NPV dương khẳng định dòng tiền chiết khấu mang lại giá trị gia tăng thực cho công ty.',
      'Chọn đồng thời cả hai dự án vì cả hai đều có thời gian hoàn vốn giản đơn bằng nhau là đúng hai năm.',
      'Từ chối cả hai dự án vì chuẩn tài chính chỉ phê duyệt những dự án có chỉ số NPV bằng đúng không đồng.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 & Handbook of PM - NPV trong Cost-Benefit Analysis):
NPV (Net Present Value) quy đổi toàn bộ dòng tiền thu/chi tương lai về giá trị hiện tại theo tỷ suất chiết khấu r:
- NPV > 0: dự án sinh lời vượt mức chi phí sử dụng vốn -> đáng đầu tư (giữa các dự án loại trừ nhau, chọn dự án có NPV dương lớn nhất).
- NPV < 0: dự án làm suy giảm giá trị tài chính khi tính đến giá trị thời gian của tiền -> loại bỏ.
✅ Giải thích đáp án đúng: Chọn Dự án A (NPV = +320 triệu > 0) và loại Dự án B (NPV < 0).
⚠️ Lưu ý bẫy thi: Payback Period giản đơn bỏ qua giá trị thời gian của tiền và dòng tiền sau thời điểm hoàn vốn, nên khi mâu thuẫn thì NPV luôn là thước đo chuẩn xác hơn.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1590,
    questionText: 'Khi rà soát hồ sơ khởi tạo một dự án ứng dụng di động ngân hàng, đâu là cách phân loại ĐÚNG giữa "Ràng buộc" (Constraint), "Giả định" (Assumption) và "Rủi ro" (Risk)?',
    options: [
      'Ngân sách trần 3 tỷ VNĐ là Rủi ro; dự kiến API đối tác ổn định là Ràng buộc; có 30% khả năng trễ duyệt App Store là Giả định.',
      'Ngân sách trần 3 tỷ VNĐ là Ràng buộc; coi tài liệu API đối tác sẵn sàng là Giả định; 30% trễ duyệt App Store là Rủi ro.',
      'Ngân sách trần 3 tỷ VNĐ là Giả định; có 30% khả năng trễ duyệt App Store là Ràng buộc; hạn chót ra mắt ngày 01/09 là Rủi ro.',
      'Cả ngân sách trần 3 tỷ VNĐ, hạn chót 01/09 và khả năng trễ duyệt App Store đều là Ràng buộc cố định chắc chắn 100%.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 - Phân biệt Constraints, Assumptions & Risks):
- Constraint (Ràng buộc): giới hạn cố định, đã biết chắc chắn 100% mà đội dự án buộc phải tuân thủ (ngân sách trần 3 tỷ, deadline pháp lý cố định).
- Assumption (Giả định): yếu tố tạm coi là đúng để lập kế hoạch khi chưa đủ bằng chứng tuyệt đối (nếu sau này sai sẽ biến thành rủi ro).
- Risk (Rủi ro): sự kiện bất định trong tương lai có xác suất xảy ra (0% < P < 100%) gây ảnh hưởng tích cực hoặc tiêu cực.
✅ Giải thích đáp án đúng: Ngân sách trần = Constraint; tạm coi tài liệu API đối tác sẵn sàng = Assumption; 30% khả năng trễ xét duyệt App Store = Risk.
⚠️ Lưu ý bẫy thi: Mẹo phân biệt nhanh nhất trên bài thi là xem mức độ chắc chắn: 100% cố định sẵn = Constraint; có xác suất % xảy ra = Risk.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1575,
    questionText: 'Đối chiếu với bộ tiêu chí SMART trong bài giảng Chương 2 (Specific, Measurable, Agreed upon, Realistic, Time-related), phát biểu mục tiêu dự án nào dưới đây đạt chuẩn SMART hoàn chỉnh nhất?',
    options: [
      'Nâng cấp hệ thống cổng thông tin sinh viên chạy thật nhanh, giao diện hiện đại và làm hài lòng toàn trường sớm nhất có thể.',
      'Theo thống nhất với Phòng Đào tạo, giảm thời gian đăng ký tín chỉ từ 12s xuống dưới 2s ở tải 10.000 phiên trước 15/08/2026.',
      'Đội dự án tự đặt mục tiêu chuyển đổi toàn bộ 50 phân hệ phần mềm của đại học sang trí tuệ nhân tạo lượng tử trong vòng 24 giờ tới với kinh phí 0 đồng.',
      'Cải thiện đáng kể độ bảo mật cơ sở dữ liệu điểm thi và tăng trải nghiệm tích cực của giảng viên trong học kỳ tới.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 - Thiết lập mục tiêu SMART):
Trong slide Chương 2, chữ SMART gồm 5 tiêu chí:
- S (Specific): cụ thể (chức năng đăng ký tín chỉ);
- M (Measurable): đo lường được (từ 12s xuống < 2s ở mức tải 10.000 phiên đồng thời);
- A (Agreed upon): đã được các bên liên quan thống nhất đồng thuận;
- R (Realistic): thực tế, khả thi với nguồn lực kỹ thuật hiện có;
- T (Time-related): có mốc thời hạn cụ thể (trước 15/08/2026).
✅ Giải thích đáp án đúng: Đáp ứng trọn vẹn cả 5 yếu tố S-M-A-R-T.
⚠️ Lưu ý bẫy thi: Các cụm từ "thật nhanh", "sớm nhất có thể", "cải thiện đáng kể" vi phạm Measurable & Time-related; còn "trong 24 giờ với 0 đồng" vi phạm Realistic.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1560,
    questionText: 'Giám đốc Tài chính (CFO) của tập đoàn ít quan tâm đến chi tiết kỹ thuật hàng ngày của dự án ERP nhưng nắm quyền cắt hoặc giải ngân nguồn vốn của dự án. Ngược lại, nhóm chuyên viên nhập liệu kho rất quan tâm đến giao diện phần mềm mới nhưng không có quyền quyết định ngân sách hay phạm vi. Theo Ma trận Quyền lực – Mức độ quan tâm (Power/Interest Grid), chiến lược ứng xử đúng với CFO và nhóm chuyên viên kho lần lượt là gì?',
    options: [
      'Với CFO: Giữ cho họ hài lòng (Keep Satisfied); với chuyên viên kho: Cung cấp đầy đủ thông tin (Keep Informed).',
      'Với CFO: Chỉ theo dõi tối thiểu (Monitor); với chuyên viên kho: Quản lý sát sao nhất (Manage Closely).',
      'Với CFO: Cung cấp đầy đủ thông tin chi tiết mỗi giờ (Keep Informed); với chuyên viên kho: Giữ hài lòng cấp cao (Keep Satisfied).',
      'Với cả CFO và nhóm chuyên viên kho đều áp dụng chiến lược bỏ qua không gửi báo cáo để bảo mật dự án.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (PMBOK & Stakeholder Analysis - Power/Interest Grid):
4 góc phần tư của Ma trận Power/Interest:
1. Quyền lực CAO + Quan tâm CAO -> Manage Closely (Quản lý sát sao, hợp tác chặt chẽ).
2. Quyền lực CAO + Quan tâm THẤP (như CFO trên) -> Keep Satisfied (Giữ hài lòng ở các mốc lớn, không làm phiền bằng tin vụn vặt kỹ thuật).
3. Quyền lực THẤP + Quan tâm CAO (như chuyên viên kho) -> Keep Informed (Thông tin đầy đủ, lắng nghe góp ý trải nghiệm sử dụng).
4. Quyền lực THẤP + Quan tâm THẤP -> Monitor (Theo dõi định kỳ với nỗ lực tối thiểu).
✅ Giải thích đáp án đúng: CFO = Keep Satisfied; chuyên viên kho = Keep Informed.
⚠️ Lưu ý bẫy thi: Nếu bỏ bê nhóm "Power cao - Interest thấp", khi không hài lòng họ có thể dùng quyền lực chặn đứng dự án ngay lập tức.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1545,
    questionText: 'Trong một tập đoàn viễn thông, Văn phòng Quản lý dự án (PMO) trực tiếp cử các Project Manager từ PMO xuống điều hành các dự án trọng điểm và toàn bộ PM phải báo cáo trực tiếp về cho Giám đốc PMO. Theo phân loại của PMBOK, PMO này hoạt động theo mô hình nào?',
    options: [
      'PMO Hỗ trợ (Supportive PMO) với mức độ kiểm soát thấp.',
      'PMO Chỉ đạo / Điều hành trực tiếp (Directive PMO) với mức độ kiểm soát cao.',
      'PMO Kiểm soát tuân thủ (Controlling PMO) với mức độ kiểm soát trung bình.',
      'PMO Phi chính thức (Informal PMO) không có thẩm quyền nhân sự.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (PMBOK® Guide - 3 loại hình PMO):
PMBOK phân biệt 3 cấp độ PMO:
1. Supportive PMO (Hỗ trợ): đóng vai trò tư vấn, cung cấp mẫu biểu (templates), đào tạo và kho bài học kinh nghiệm -> mức kiểm soát THẤP.
2. Controlling PMO (Kiểm soát): yêu cầu dự án tuân thủ khung quy trình, công cụ chuẩn và kiểm tra định kỳ -> mức kiểm soát TRUNG BÌNH.
3. Directive PMO (Chỉ đạo): trực tiếp nắm quyền điều hành dự án thông qua việc bổ nhiệm và quản lý trực tiếp các PM -> mức kiểm soát CAO.
✅ Giải thích đáp án đúng: Cử PM trực tiếp điều hành dự án và nhận báo cáo trực tiếp là đặc trưng của Directive PMO.
⚠️ Lưu ý bẫy thi: Nhớ từ khóa phân biệt nhanh: Supportive = cho template; Controlling = bắt tuân thủ quy trình; Directive = trực tiếp cử PM nắm dự án.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1530,
    questionText: 'Khi xây dựng phương án dự phòng rủi ro theo nguyên tắc "Contingency with trigger" trong bài giảng Chương 2 cho sự kiện chuyển đổi dữ liệu đêm Chủ nhật có nguy cơ lỗi tương thích schema, cách thiết lập nào dưới đây đúng chuẩn nhất?',
    options: [
      'Ghi chung chung trong tài liệu rằng nếu có sự cố xảy ra thì nhóm kỹ thuật sẽ họp bàn tìm cách xử lý sau.',
      'Quy định rõ: nếu đến 02:00 sáng tỷ lệ bản ghi lỗi vượt 1% thì kích hoạt ngay Rollback trước 04:00 sáng.',
      'Kích hoạt chạy đồng thời cả kịch bản Rollback lẫn kịch bản nâng cấp mới ngay từ đầu giờ tối dù chưa có lỗi nào phát sinh.',
      'Xóa toàn bộ bản sao lưu cơ sở dữ liệu cũ trước khi chuyển đổi để buộc nhóm dự án không còn đường lùi.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 - Quản lý rủi ro: Contingency Plan with Trigger):
Một kế hoạch dự phòng (Contingency Plan - Plan B) chỉ thực sự hữu hiệu khi đi kèm một dấu hiệu cảnh báo / điều kiện kích hoạt định lượng rõ ràng (Trigger) và người chịu trách nhiệm thực thi.
✅ Giải thích đáp án đúng: Ngưỡng định lượng "02:00 sáng tỷ lệ lỗi > 1%" chính là Trigger rõ ràng để kích hoạt ngay phương án dự phòng Rollback kịp trước giờ giao dịch sáng thứ Hai.
⚠️ Lưu ý bẫy thi: Kế hoạch dự phòng không có Trigger cụ thể sẽ khiến đội dự án chần chừ tranh cãi trong khủng hoảng cho đến khi quá muộn.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1515,
    questionText: 'Trong quá trình Nghiên cứu khả thi (Feasibility Study) cho một dự án ví điện tử xuyên biên giới, nhóm phân tích kết luận thuật toán mã hóa hoàn toàn làm được, tỷ suất lợi nhuận ROI dự kiến đạt 45%, nhưng quy định pháp luật hiện hành về ngoại hối nghiêm cấm mô hình thanh toán này. Kết luận chuẩn xác nhất của bước Nghiên cứu khả thi là gì?',
    options: [
      'Vẫn tiến hành lập trình và phát hành ứng dụng ra thị trường vì chỉ số ROI kinh tế 45% đủ bù tiền phạt.',
      'Đánh giá dự án không đạt tính khả thi về pháp lý và khuyến nghị dừng hoặc thay đổi mô hình nghiệp vụ trước khi đầu tư.',
      'Chuyển ngay sang giai đoạn thực thi viết mã nguồn rồi giao cho đội kiểm thử sửa lỗi pháp lý ở giai đoạn đóng dự án.',
      'Lược bỏ mục nghiên cứu khả thi pháp lý khỏi báo cáo trình Ban chỉ đạo để dự án sớm được duyệt ngân sách.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 - Nghiên cứu khả thi / Feasibility Study):
Nghiên cứu khả thi thẩm định đồng thời các khía cạnh: Kỹ thuật (Technical), Kinh tế (Economic), Pháp lý (Legal), Vận hành (Operational) và Thời gian/Lịch trình (Schedule). Slide nhấn mạnh nguyên tắc: nếu bất kỳ trụ cột trọng yếu nào (đặc biệt là Pháp lý) bất khả thi và không thể điều chỉnh hợp pháp, phải dừng ngay để tránh đổ tiền vào dự án chết.
✅ Giải thích đáp án đúng: Vi phạm điều cấm pháp luật đồng nghĩa thất bại về Khả thi pháp lý (Legal Feasibility) -> phải dừng hoặc tái cấu trúc mô hình hợp pháp trước khi chi vốn phát triển.
⚠️ Lưu ý bẫy thi: ROI cao đến mấy cũng vô nghĩa nếu dự án bất hợp pháp không được phép vận hành.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1500,
    questionText: 'So sánh mục đích và phạm vi sử dụng giữa "Điều lệ dự án" (Project Charter) và "Bản mô tả công việc" (Statement of Work - SOW) trong giai đoạn khởi tạo dự án, nhận định nào sau đây chính xác nhất?',
    options: [
      'SOW đặc tả phạm vi sản phẩm và công việc cần bàn giao, còn Project Charter là văn bản của Sponsor khai sinh dự án và trao quyền cho PM.',
      'Project Charter chỉ dùng để chấm công hàng ngày cho lập trình viên, còn SOW là biên bản thanh lý hợp đồng sau khi hoàn tất bảo hành.',
      'SOW do kiểm thử viên viết sau khi hoàn tất mã nguồn, còn Project Charter do nhà thầu phụ bên ngoài ký để cấp vốn cho phía chủ đầu tư.',
      'Project Charter và SOW đều là sơ đồ mạng kỹ thuật chỉ liệt kê thứ tự trước sau của toàn bộ các ca kiểm thử hộp trắng trong hệ thống.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 & PMBOK Initiating):
- SOW (Statement of Work): bản mô tả tường thuật về mục đích, phạm vi công việc, sản phẩm bàn giao (deliverables), ước tính sơ bộ, chuỗi chỉ huy và giả định/ràng buộc (dùng cả cho dự án nội bộ lẫn làm căn cứ đấu thầu/hợp đồng bên ngoài).
- Project Charter (Điều lệ dự án): văn bản do Project Sponsor ban hành (dựa trên Business Case và SOW) để chính thức công nhận sự tồn tại của dự án và trao quyền cho PM huy động nguồn lực tổ chức.
✅ Giải thích đáp án đúng: Nêu chuẩn xác mối quan hệ đầu vào – đầu ra và thẩm quyền pháp lý nội bộ của SOW và Project Charter.
⚠️ Lưu ý bẫy thi: PM có thể hỗ trợ soạn thảo Project Charter, nhưng người ký ban hành chính thức bắt buộc phải là Project Sponsor (hoặc cấp lãnh đạo có thẩm quyền cấp vốn).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1485,
    questionText: 'Một dự án triển khai hệ thống CRM cho ngân hàng ghi nhận các kết quả kỳ vọng sau: (1) giảm 35% chi phí in ấn hồ sơ giấy tương đương 600 triệu VNĐ/năm; (2) rút ngắn thời gian tra cứu lịch sử khách hàng từ 10 phút xuống 30 giây; (3) nâng cao uy tín thương hiệu số của ngân hàng; (4) cải thiện tinh thần gắn kết của nhân viên giao dịch. Trong Luận chứng kinh doanh (Business Case), đâu là cách phân nhóm Lợi ích hữu hình (Tangible) và Lợi ích vô hình (Intangible) chính xác?',
    options: [
      'Hữu hình gồm (1) và (2); Vô hình gồm (3) và (4).',
      'Hữu hình gồm (3) và (4); Vô hình gồm (1) và (2).',
      'Hữu hình chỉ gồm (3); Vô hình gồm (1), (2) và (4).',
      'Tất cả (1), (2), (3) và (4) đều là lợi ích vô hình không thể đo đếm.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 - Expected Benefits trong Business Case):
Business Case chia lợi ích kỳ vọng thành 2 nhóm:
- Tangible Benefits (Lợi ích hữu hình / định lượng được): đo đếm trực tiếp bằng tiền bạc, giờ công, phần trăm năng suất, thời gian xử lý ((1) 600 triệu/năm và (2) từ 10 phút xuống 30 giây).
- Intangible Benefits (Lợi ích vô hình / định tính): có giá trị chiến lược thật sự nhưng khó quy đổi trực tiếp ra con số tiền tệ chính xác ((3) uy tín thương hiệu và (4) tinh thần nhân viên).
✅ Giải thích đáp án đúng: (1), (2) là Tangible; (3), (4) là Intangible.
⚠️ Lưu ý bẫy thi: Tiết kiệm số giờ lao động hay giảm thời gian xử lý giao dịch có đơn vị đo lường cụ thể nên thuộc nhóm Lợi ích hữu hình (Tangible).`
  },

  // ==================== MEDIUM (20 câu) ====================
  {
    difficulty: 'medium',
    difficultyRating: 1390,
    questionText: 'Tài liệu Luận chứng kinh doanh (Business Case) trong giai đoạn định nghĩa dự án được lập ra nhằm trả lời câu hỏi cốt lõi nào cho ban lãnh đạo?',
    options: [
      'Dự án này có xứng đáng để tổ chức bỏ vốn đầu tư về mặt kinh tế và chiến lược hay không?',
      'Từng hàm xử lý trong mã nguồn nên được đặt tên biến theo quy chuẩn cú pháp nào?',
      'Lịch nghỉ phép chi tiết từng ngày trong tuần của mỗi kiểm thử viên được sắp xếp ra sao?',
      'Cấu trúc bảng cơ sở dữ liệu quan hệ cần đánh chỉ mục trên những cột khóa ngoại nào?'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 - Business Case là gì?):
Slide Chương 2 nhấn mạnh câu hỏi trung tâm mà Business Case phải giải đáp trước khi rót tiền: "Dự án này có đáng để đầu tư không?" thông qua việc chứng minh nhu cầu kinh doanh, so sánh các phương án, phân tích chi phí – lợi ích (ROI, NPV, Payback) và rủi ro cấp cao.
✅ Giải thích đáp án đúng: Đánh giá tính đáng giá đầu tư về kinh tế và chiến lược.
⚠️ Lưu ý bẫy thi: Business Case là tài liệu biện minh kinh doanh cấp cao ở đầu dự án, không phải tài liệu thiết kế kỹ thuật chi tiết.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1375,
    questionText: 'Trong cơ cấu các bên liên quan được trình bày ở bài giảng Chương 2, vai trò đặc trưng của "Ban điều hành triển khai" (Working Committee) khác với "Ban chỉ đạo" (Steering Committee) ở điểm nào?',
    options: [
      'Working Committee gồm các quản lý vận hành tiếp nhận duy trì kết quả sau bàn giao, còn Steering Committee phê duyệt phạm vi và ngân sách cấp cao.',
      'Working Committee là nhóm cổ đông bên ngoài chỉ góp vốn tài chính, còn Steering Committee là nhóm thực tập sinh trực tiếp viết mã nguồn giao diện.',
      'Working Committee có thẩm quyền hủy bỏ chiến lược toàn công ty, còn Steering Committee chỉ làm nhiệm vụ cài đặt máy trạm cho nhân viên văn phòng.',
      'Working Committee chỉ họp duy nhất một lần sau 5 năm đóng dự án, còn Steering Committee trực tiếp ngồi kiểm thử hộp trắng mã nguồn mỗi ngày.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 - Steering Committee vs Working Committee):
Bài giảng Chương 2 phân biệt rất rõ hai hội đồng này:
- Steering Committee (Ban chỉ đạo): các lãnh đạo cấp cao phê duyệt Phạm vi, Tiến độ, Ngân sách, Kế hoạch tổng thể và các thay đổi trọng yếu.
- Working Committee (Ban điều hành triển khai): gồm các line managers (Vận hành, Kinh doanh, Hỗ trợ...) — những người trực tiếp tiếp nhận chuyển giao công nghệ và duy trì vận hành kết quả kinh doanh sau khi dự án đóng.
✅ Giải thích đáp án đúng: Nêu chính xác thành phần và chức năng của Working Committee so với Steering Committee.
⚠️ Lưu ý bẫy thi: Thiếu sự tham gia của Working Committee dễ dẫn tới tình trạng phần mềm code xong nhưng các phòng nghiệp vụ từ chối sử dụng.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1365,
    questionText: 'Ai là người nắm giữ vai trò cấp nguồn vốn tài chính, bảo trợ chính trị ở cấp cao và giúp người Quản lý dự án tháo gỡ các rào cản cơ cấu tổ chức vượt thẩm quyền của PM?',
    options: [
      'Nhà tài trợ dự án (Project Sponsor).',
      'Trưởng nhóm kiểm thử (QA Lead).',
      'Chuyên viên phân tích nghiệp vụ (Business Analyst).',
      'Nhà thầu cung cấp thiết bị phụ trợ (Subcontractor).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 - Vai trò Project Sponsor):
Project Sponsor (Nhà tài trợ dự án) là lãnh đạo cấp cao chia sẻ trách nhiệm về sự thành công của dự án, phê duyệt ngân sách/vốn, ký ban hành Project Charter và là điểm tựa gỡ bỏ các rào cản chính trị liên phòng ban mà PM không đủ thẩm quyền giải quyết.
✅ Giải thích đáp án đúng: Nhà tài trợ dự án (Project Sponsor).
⚠️ Lưu ý bẫy thi: PM điều hành dự án hàng ngày, nhưng khi đụng tới vượt trần ngân sách (Management Reserve) hoặc xung đột chính trị cấp cao thì phải báo cáo lên Sponsor.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1355,
    questionText: 'Sáu thành phần cốt lõi bắt buộc phải có trong một tài liệu Luận chứng kinh doanh (Business Case) hoàn chỉnh theo bài giảng Chương 2 là gì?',
    options: [
      'Nhu cầu kinh doanh, các phương án xem xét, lợi ích kỳ vọng, phân tích CBA, rủi ro cấp cao, ước tính chi phí và lộ trình sơ bộ.',
      'Mã nguồn giao diện, sơ đồ lớp UML, kịch bản kiểm thử đơn vị, danh mục lỗi phần mềm, hướng dẫn cài đặt và biên bản bàn giao.',
      'Hợp đồng lao động từng lập trình viên, bảng chấm công tháng, hóa đơn tiền điện văn phòng, nội quy phòng cháy và thực đơn căng tin.',
      'Biểu đồ kiểm soát Six Sigma, sơ đồ xương cá Ishikawa, ma trận truy vết RTM chi tiết từng dòng mã và biên bản đóng dự án.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 - 6 thành phần cốt lõi của Business Case):
Slide Chương 2 chuẩn hóa cấu trúc 6 phần của Business Case:
1. Business Need / Drivers (Nhu cầu / Động lực kinh doanh);
2. Options considered (Các phương án được cân nhắc: tối thiểu Do nothing, Buy, Build);
3. Expected Benefits (Lợi ích kỳ vọng: Tangible & Intangible);
4. Cost-Benefit Analysis - CBA (ROI, Payback Period, NPV);
5. High-level Risks (Các rủi ro cấp cao);
6. High-level Costs (Capex & Opex) & Timeline (Chi phí và khung thời gian tổng quát).
✅ Giải thích đáp án đúng: Liệt kê chuẩn xác 6 thành phần cốt lõi của Business Case.
⚠️ Lưu ý bẫy thi: Ở giai đoạn Business Case chỉ mới có ước tính chi phí/rủi ro/lộ trình ở mức cấp cao (High-level), chưa có WBS hay RTM chi tiết.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1345,
    questionText: 'Trong mục "Các phương án được xem xét" (Options considered) của một Business Case chuẩn mực, phương án cơ sở số 0 ("Do nothing" – Không làm gì / Giữ nguyên hiện trạng) có vai trò gì?',
    options: [
      'Làm mốc tham chiếu cơ sở chứng minh thiệt hại nếu giữ hiện trạng và làm rõ giá trị phương án mới.',
      'Là phương án luôn luôn được ban giám đốc bắt buộc lựa chọn ưu tiên trong mọi dự án chuyển đổi số.',
      'Dùng để lấp đầy số trang báo cáo chứ không được phép đưa vào bảng so sánh chi phí và rủi ro dự án.',
      'Cho phép đội dự án giải ngân toàn bộ vốn đầu tư mà không cần bàn giao bất kỳ sản phẩm phần mềm nào.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 - Options considered trong Business Case):
Business Case luôn yêu cầu so sánh tối thiểu 3 phương án: Phương án 0 (Do nothing / Business as usual), Phương án 1 (Mua/Thuê giải pháp sẵn), Phương án 2 (Tự phát triển).
✅ Giải thích đáp án đúng: Phương án "Do nothing" không tốn vốn đầu tư mới nhưng vẫn mang chi phí cơ hội và tổn thất vận hành hiện hữu (ví dụ mất 450 triệu/năm ở GradPortal), đóng vai trò đường chuẩn (baseline) để đo lợi ích ròng của các phương án khác.
⚠️ Lưu ý bẫy thi: "Do nothing" không có nghĩa là chi phí bằng 0 — giữ hệ thống cũ lỗi thời thường làm phát sinh chi phí vận hành và rủi ro ngày càng tăng.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1335,
    questionText: 'Sự khác biệt chính xác giữa chi phí Capex (Capital Expenditure) và chi phí Opex (Operational Expenditure) trong dự án CNTT là gì?',
    options: [
      'Capex là chi phí đầu tư vốn ban đầu tạo lập tài sản, còn Opex là chi phí vận hành bảo trì định kỳ.',
      'Capex là tiền lương bảo vệ tòa nhà hàng tháng, còn Opex là chi phí mua sắm cụm máy chủ trung tâm dữ liệu ban đầu.',
      'Capex chỉ phát sinh sau khi dự án đã đóng 3 năm, còn Opex chỉ chi trả duy nhất một lần ở ngày khởi động dự án.',
      'Capex là khoản tiền phạt vi phạm hợp đồng, còn Opex là khoản tiền thưởng cổ tức chia cho cổ đông cuối năm.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 - Capex & Opex trong Business Case):
- Capex (Capital Expenditure): chi phí vốn đầu tư ban đầu để xây dựng phần mềm, mua bản quyền vĩnh viễn, sắm hạ tầng máy chủ (ví dụ 850 triệu của GradPortal).
- Opex (Operational Expenditure): chi phí hoạt động thường xuyên để duy trì vận hành, thuê Cloud/SaaS hàng tháng, bảo trì định kỳ hàng năm (ví dụ 50 triệu/năm bảo trì GradPortal hoặc 200 triệu/năm thuê SaaS).
✅ Giải thích đáp án đúng: Capex = đầu tư xây dựng/mua sắm tài sản ban đầu; Opex = chi phí vận hành/bảo trì định kỳ.
⚠️ Lưu ý bẫy thi: Mô hình chuyển từ On-premise sang thuê bao Cloud/SaaS chính là sự dịch chuyển từ Capex lớn ban đầu sang Opex định kỳ.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1325,
    questionText: 'Trong bài giảng Chương 2 về thiết lập mục tiêu dự án SMART, chữ "A" được định nghĩa là "Agreed upon" nhằm nhấn mạnh yêu cầu quản trị nào?',
    options: [
      'Mục tiêu dự án phải đạt sự đồng thuận và cam kết chung giữa khách hàng, nhà tài trợ và đội dự án.',
      'Mục tiêu dự án phải được viết hoàn toàn bằng mã hợp ngữ tự động hóa để máy tính tự chấm điểm.',
      'Mục tiêu dự án phải được giữ bí mật tuyệt đối, chỉ một mình người quản lý dự án được phép đọc.',
      'Mục tiêu dự án phải tự động thay đổi mỗi tuần một lần theo ý thích cá nhân của từng lập trình viên.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 - Tiêu chí SMART):
Trong slide bài giảng Chương 2:
S = Specific | M = Measurable | A = Agreed upon | R = Realistic | T = Time-related.
✅ Giải thích đáp án đúng: "Agreed upon" đòi hỏi mục tiêu không được áp đặt đơn phương mà phải có sự thống nhất đồng thuận giữa các bên liên quan chủ chốt (Sponsor, Customer, PM, Team), gắn với Quy tắc vàng số 1 ở Chương 1.
⚠️ Lưu ý bẫy thi: Một số tài liệu viết A là Achievable/Attainable, nhưng trong slide bài giảng môn này giảng viên dạy rõ A = Agreed upon (được các bên đồng thuận).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1315,
    questionText: 'Trong 10 thành phần của Bản mô tả công việc (Statement of Work - SOW) theo bài giảng Chương 2, mục "Chain of command" (Chuỗi mệnh lệnh / Tuyến báo cáo) quy định nội dung gì?',
    options: [
      'Cơ cấu phân cấp thẩm quyền quyết định, tuyến báo cáo và quyền phê duyệt trong dự án.',
      'Danh sách các câu lệnh dòng lệnh Linux dùng để khởi động lại máy chủ cơ sở dữ liệu khi treo.',
      'Thứ tự ưu tiên chạy các kịch bản kiểm thử hồi quy tự động trên môi trường tích hợp liên tục.',
      'Chuỗi khối mã hóa giao dịch thanh toán điện tử giữa cổng ngân hàng và ví người dùng.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 - 10 thành phần của SOW):
10 mục của SOW trên slide gồm: Purpose, Scope, Deliverables, Goals & objectives, Cost & schedule estimates, Stakeholders, Chain of command, Benefits & risks, Assumptions & constraints, Communication plan.
✅ Giải thích đáp án đúng: "Chain of command" xác lập rõ hệ thống phân cấp thẩm quyền và tuyến báo cáo quản trị trong dự án để tránh chồng chéo mệnh lệnh.
⚠️ Lưu ý bẫy thi: Không dịch nhầm "Chain of command" sang chuỗi câu lệnh lập trình kỹ thuật (Command-line / Chain of Responsibility pattern).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1305,
    questionText: 'Vai trò của các Quản lý chức năng (Functional Managers) như Trưởng phòng Phát triển phần mềm hay Trưởng phòng Hạ tầng mạng đối với dự án là gì?',
    options: [
      'Quản lý trực tiếp bộ phận chuyên môn và phân bổ, cung cấp nguồn nhân lực có kỹ năng phù hợp cho đội dự án.',
      'Đóng vai trò khách hàng bên ngoài ký biên bản nghiệm thu thương mại và thanh toán hóa đơn hợp đồng.',
      'Chịu trách nhiệm duy nhất về việc phê duyệt quỹ dự phòng quản lý (Management Reserve) của toàn tập đoàn.',
      'Thay thế Ban chỉ đạo để quyết định chiến lược sáp nhập và mua lại doanh nghiệp đối thủ.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 - Vai trò Functional Managers):
Functional Managers đứng đầu các phòng ban chuyên môn cố định (Dev, QA, Network, DBA...). Trong mô hình tổ chức Ma trận phổ biến của doanh nghiệp CNTT, họ nắm giữ biên chế nhân sự chuyên môn và phối hợp với PM để điều phối người sang thực hiện dự án.
✅ Giải thích đáp án đúng: Quản lý phòng ban chuyên môn và cung cấp nhân sự kỹ thuật cho dự án.
⚠️ Lưu ý bẫy thi: PM cần đàm phán khéo léo với Functional Managers để có được nhân sự đúng kỹ năng và đúng thời điểm.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1295,
    questionText: 'Một dự án có tổng chi phí đầu tư và vận hành trọn đời quy đổi là 1,2 tỷ VNĐ, tổng lợi ích thu về quy đổi là 1,8 tỷ VNĐ. Chỉ số Tỷ suất hoàn vốn đầu tư giản đơn ROI = (Lợi ích ròng / Chi phí) × 100% và Tỷ số Lợi ích – Chi phí (BCR = Lợi ích / Chi phí) lần lượt bằng bao nhiêu?',
    options: [
      'ROI = 50% và BCR = 1,5.',
      'ROI = 150% và BCR = 0,67.',
      'ROI = 33,3% và BCR = 0,5.',
      'ROI = 60% và BCR = 3,0.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 & Handbook of PM - ROI & BCR trong CBA):
- Lợi ích ròng (Net Benefit) = Tổng lợi ích - Tổng chi phí = 1,8 - 1,2 = 0,6 tỷ VNĐ.
- ROI = (0,6 / 1,2) × 100% = 50%.
- BCR (Benefit-Cost Ratio) = Tổng lợi ích / Tổng chi phí = 1,8 / 1,2 = 1,5 (> 1 chứng tỏ lợi ích lớn hơn chi phí).
✅ Giải thích đáp án đúng: ROI = 50% và BCR = 1,5.
⚠️ Lưu ý bẫy thi: Đừng quên trừ Chi phí trên tử số khi tính ROI; lấy trực tiếp 1,8 / 1,2 = 150% là tổng tỷ lệ thu hồi chứ chưa trừ vốn gốc!`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1285,
    questionText: 'Tài liệu "Sổ đăng ký các bên liên quan" (Stakeholder Register) được tạo ra trong giai đoạn khởi tạo dự án chứa những nhóm thông tin chính nào?',
    options: [
      'Thông tin định danh, đánh giá quyền lực – mối quan tâm – kỳ vọng và phân loại thái độ các bên.',
      'Danh sách toàn bộ các rủi ro kỹ thuật kèm giá trị tiền tệ kỳ vọng EMV của từng mô-đun phần mềm.',
      'Chi tiết lương thưởng cá nhân, số tài khoản ngân hàng và mật khẩu đăng nhập hệ thống của toàn bộ nhân viên.',
      'Lịch trình kiểm thử hộp trắng, số lượng ca kiểm thử tự động và biên bản đóng hợp đồng nhà cung cấp.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (PMBOK® Guide - Identify Stakeholders Output):
Đầu ra chính của quy trình Nhận diện các bên liên quan (Identify Stakeholders) là Stakeholder Register, gồm 3 nhóm thông tin:
1. Identification information (Tên, chức vụ, đơn vị, vai trò dự án, liên hệ);
2. Assessment information (Yêu cầu chính, kỳ vọng chính, mức độ quyền lực/ảnh hưởng);
3. Stakeholder classification (Nội bộ/bên ngoài, Ủng hộ/Trung lập/Phản đối...).
✅ Giải thích đáp án đúng: Nêu trọn vẹn 3 nhóm nội dung chuẩn của Stakeholder Register.
⚠️ Lưu ý bẫy thi: Đánh giá thái độ ủng hộ/phản đối rất nhạy cảm nên PM cần quản lý quyền truy cập tài liệu này cẩn trọng.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1275,
    questionText: 'Tại sao việc nhận diện các bên liên quan (Identify Stakeholders) phải được thực hiện ngay ở giai đoạn Khởi tạo và lặp lại định kỳ xuyên suốt dự án thay vì chỉ làm một lần cuối kỳ?',
    options: [
      'Vì bỏ sót bên liên quan sớm sẽ gây thiếu yêu cầu cốt lõi, kháng cự ngầm và sửa đổi đắt đỏ cuối kỳ.',
      'Vì các bên liên quan chỉ xuất hiện sau khi đội dự án đã viết xong toàn bộ tài liệu hướng dẫn sử dụng cuối cùng.',
      'Vì số lượng thành viên trong tổ chức không bao giờ thay đổi trong suốt thời gian thực hiện một dự án nhiều năm.',
      'Vì mục đích duy nhất của nhận diện bên liên quan là thu phí tham dự cuộc họp tổng kết đóng dự án.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 & PMBOK Stakeholder Domain):
Nếu bỏ sót một bên liên quan quan trọng (như bộ phận An toàn thông tin, Pháp chế, hay Working Committee) ở đầu dự án, đến lúc gần golive họ mới vào cuộc và bác bỏ thiết kế thì chi phí sửa đổi sẽ đắt gấp hàng chục lần. Ngoài ra, nhân sự/tổ chức có thể biến động qua từng giai đoạn.
✅ Giải thích đáp án đúng: Nhận diện sớm và cập nhật liên tục giúp thu thập đủ yêu cầu, quản trị kỳ vọng và ngăn chặn xung đột muộn.
⚠️ Lưu ý bẫy thi: Chi phí xử lý yêu cầu mới của stakeholder tăng theo cấp số nhân khi dự án tiến về giai đoạn cuối.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1265,
    questionText: 'Phát biểu nào sau đây mô tả ĐÚNG khái niệm "Khách hàng" (Customer) của một dự án CNTT theo bài giảng Chương 2?',
    options: [
      'Khách hàng có thể là tổ chức bên ngoài hoặc phòng ban nội bộ trực tiếp nêu yêu cầu và dùng sản phẩm.',
      'Khách hàng bắt buộc phải luôn là một pháp nhân nước ngoài hoàn toàn tách biệt với công ty thực hiện dự án.',
      'Khách hàng là người trực tiếp viết mã nguồn backend và chịu trách nhiệm cấu hình tường lửa mạng nội bộ.',
      'Khách hàng chỉ tham gia vào đúng ngày ký biên bản nghiệm thu cuối cùng và không được nêu yêu cầu ở giai đoạn đầu.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 - Nhận diện Stakeholders: Customer):
Slide Chương 2 lưu ý rõ: Customer (Khách hàng) không chỉ là đối tác mua phần mềm bên ngoài, mà còn có thể là khách hàng nội bộ (ví dụ Phòng Đào tạo Sau đại học là khách hàng nội bộ của Trung tâm CNTT trong dự án GradPortal).
✅ Giải thích đáp án đúng: Khách hàng có thể ở nội bộ hoặc bên ngoài tổ chức, đóng vai trò cung cấp yêu cầu nghiệp vụ và sử dụng sản phẩm.
⚠️ Lưu ý bẫy thi: Nhiều sinh viên mặc định khách hàng luôn ở bên ngoài công ty nên chọn sai khi gặp bài toán dự án chuyển đổi số nội bộ.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1255,
    questionText: 'Khi thực hiện Nghiên cứu khả thi (Feasibility Study), câu hỏi "Đội ngũ hiện tại của chúng ta có làm chủ được nền tảng công nghệ Cloud Microservices và tích hợp được với phần cứng sẵn có hay không?" thuộc nhánh khả thi nào?',
    options: [
      'Khả thi về kỹ thuật (Technical Feasibility).',
      'Khả thi về pháp lý (Legal Feasibility).',
      'Khả thi về kinh tế (Economic Feasibility).',
      'Khả thi về truyền thông đại chúng (Media Feasibility).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 - Các khía cạnh Nghiên cứu khả thi):
- Khả thi kỹ thuật (Technical): công nghệ, hạ tầng, kiến trúc, năng lực kỹ thuật để xây dựng giải pháp có đáp ứng được hay không.
- Khả thi kinh tế (Economic): chi phí bỏ ra có nhỏ hơn lợi ích thu về (ROI, NPV, Payback) không.
- Khả thi pháp lý (Legal): có tuân thủ luật bảo vệ dữ liệu, bản quyền, quy định ngành không.
- Khả thi vận hành (Operational): quy trình tổ chức và người dùng cuối có sẵn sàng vận hành hệ thống mới không.
✅ Giải thích đáp án đúng: Đánh giá nền tảng công nghệ, tích hợp hạ tầng và năng lực làm chủ kỹ thuật thuộc Technical Feasibility.
⚠️ Lưu ý bẫy thi: Nếu câu hỏi xoay quanh "nhân viên phòng nghiệp vụ có chịu dùng phần mềm mới thay sổ giấy không" thì đó là Khả thi vận hành (Operational).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1245,
    questionText: 'Trong Ma trận đánh giá mức độ cam kết của các bên liên quan (Stakeholder Engagement Assessment Matrix) của PMBOK, năm mức trạng thái thái độ từ thấp đến cao gồm những mức nào?',
    options: [
      'Không biết (Unaware), Phản đối (Resistant), Trung lập (Neutral), Ủng hộ (Supportive) và Dẫn dắt (Leading).',
      'Khởi tạo (Initiating), Lập kế hoạch (Planning), Thực thi (Executing), Kiểm soát (Controlling) và Đóng (Closing).',
      'Tránh né (Avoiding), Nhường nhịn (Accommodating), Thỏa hiệp (Compromising), Cạnh tranh (Competing) và Hợp tác (Collaborating).',
      'Hình thành (Forming), Xung đột (Storming), Ổn định (Norming), Hiệu quả (Performing) và Giải tán (Adjourning).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (PMBOK® Guide - Stakeholder Engagement Assessment Matrix):
PMBOK đo khoảng cách giữa mức cam kết hiện tại (C - Current) và mức cam kết mong muốn (D - Desired) của từng stakeholder trên 5 cột:
1. Unaware (Không biết về dự án và tác động của nó);
2. Resistant (Biết nhưng kháng cự, phản đối thay đổi);
3. Neutral (Biết nhưng trung lập, không ủng hộ cũng không phản đối);
4. Supportive (Ủng hộ sự thay đổi);
5. Leading (Tích cực dẫn dắt, vận động đảm bảo dự án thành công).
✅ Giải thích đáp án đúng: Unaware – Resistant – Neutral – Supportive – Leading.
⚠️ Lưu ý bẫy thi: Các phương án nhiễu lần lượt là 5 nhóm quy trình, 5 phong cách xử lý xung đột và 5 giai đoạn nhóm Tuckman.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1235,
    questionText: 'Khi lựa chọn dự án bằng phương pháp "Mô hình chấm điểm có trọng số" (Weighted Scoring Model) trong Handbook of Project Management, bước nào đảm bảo tính khách quan cao nhất?',
    options: [
      'Xác định trước bộ tiêu chí đánh giá và gán trọng số ưu tiên (tổng bằng 100%) trước khi chấm điểm từng dự án ứng viên.',
      'Chọn sẵn một dự án yêu thích của trưởng phòng rồi chỉnh sửa ngược lại trọng số sao cho dự án đó đứng nhất.',
      'Chỉ sử dụng duy nhất một tiêu chí cảm tính là tên gọi dự án nghe ấn tượng nhất để cấp toàn bộ vốn đầu tư.',
      'Gán trọng số bằng 0% cho tất cả các tiêu chí chiến lược, tài chính và rủi ro kỹ thuật của doanh nghiệp.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (The Handbook of Project Management & Schwalbe - Weighted Scoring Model):
Mô hình chấm điểm có trọng số kết hợp cả tiêu chí tài chính lẫn phi tài chính (độ phù hợp chiến lược, ROI, rủi ro kỹ thuật, sự hài lòng khách hàng):
1. Thống nhất bộ tiêu chí lựa chọn;
2. Gán trọng số quan trọng cho từng tiêu chí (tổng trọng số = 100%);
3. Chấm điểm từng dự án trên mỗi tiêu chí;
4. Tính tổng điểm có trọng số = Σ(Trọng số × Điểm) và chọn dự án có tổng điểm cao nhất.
✅ Giải thích đáp án đúng: Thiết lập tiêu chí và trọng số khách quan trước khi chấm điểm giúp loại bỏ thiên kiến cá nhân.
⚠️ Lưu ý bẫy thi: Chỉnh trọng số ngược theo kết quả mong muốn là hành vi thao túng đánh giá, làm mất giá trị của mô hình.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1225,
    questionText: 'Nội dung nào dưới đây thường KHÔNG nằm trong Điều lệ dự án (Project Charter) ở giai đoạn Khởi tạo?',
    options: [
      'Mã nguồn hoàn chỉnh của từng lớp đối tượng và kịch bản kiểm thử đơn vị chi tiết cho mọi hàm.',
      'Mục đích dự án, các mục tiêu đo lường được và yêu cầu cấp cao của hệ thống.',
      'Ngân sách tóm tắt sơ bộ, các cột mốc lịch trình chính và rủi ro tổng quát ban đầu.',
      'Quyết định bổ nhiệm tên Người quản lý dự án (PM) cùng mức độ thẩm quyền được giao.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (PMBOK® Guide - Project Charter Contents):
Project Charter là văn bản cấp cao ngắn gọn ở pha Initiating gồm: mục đích/lý do dự án, mục tiêu đo lường được, yêu cầu cấp cao, mô tả phạm vi & rủi ro cấp cao, lịch trình cột mốc tóm tắt, ngân sách sơ bộ được duyệt, danh sách stakeholder chính, tiêu chí nghiệm thu, tên & quyền hạn PM, chữ ký Sponsor.
✅ Giải thích đáp án đúng: Mã nguồn chi tiết và Unit Test chỉ được tạo ra ở giai đoạn Thực thi (Executing), tuyệt đối không có trong Project Charter.
⚠️ Lưu ý bẫy thi: Mọi thông tin trong Project Charter đều ở mức tổng quát (high-level / summary), chưa phải kế hoạch chi tiết.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1215,
    questionText: 'Trong dự án GradPortal ở bài giảng Chương 2, hai khoản mục tiết kiệm "450 triệu VNĐ chi phí hành chính mỗi năm" và "600 giờ làm việc thủ công của chuyên viên mỗi năm" đóng vai trò gì trong hồ sơ dự án?',
    options: [
      'Là các lợi ích định lượng (Tangible Benefits) dùng làm cơ sở tính toán hiệu quả đầu tư trong Business Case.',
      'Là các chi phí chìm (Sunk Costs) buộc nhà trường phải nộp phạt cho nhà cung cấp phần cứng.',
      'Là quỹ dự phòng quản lý (Management Reserve) giao cho lập trình viên tự do chi tiêu hàng tháng.',
      'Là các ràng buộc pháp lý (Legal Constraints) ngăn cản dự án kết nối với hệ thống cơ sở dữ liệu cũ.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 - Case study GradPortal Benefits):
Trong Business Case của GradPortal, việc cắt giảm 450 triệu VNĐ/năm và giải phóng 600 giờ công/năm là các lợi ích hữu hình định lượng rõ ràng để thuyết phục Hiệu phó Tuấn (Sponsor) và Hội đồng CĐS phê duyệt ngân sách 850 triệu VNĐ.
✅ Giải thích đáp án đúng: Đây là các lợi ích hữu hình (Tangible Benefits) trọng tâm của phân tích CBA.
⚠️ Lưu ý bẫy thi: Luôn lượng hóa lợi ích thành tiền hoặc giờ công cụ thể khi viết Business Case để tính được ROI và Payback Period.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1205,
    questionText: 'Tại sao việc ghi rõ danh mục "Giả định" (Assumptions) trong Bản mô tả công việc (SOW) lại quan trọng đối với người Quản lý dự án và Nhà thầu?',
    options: [
      'Để có cơ sở điều chỉnh kế hoạch, chi phí và tiến độ minh bạch nếu giả định ban đầu sai khác thực tế.',
      'Để miễn trừ hoàn toàn mọi nghĩa vụ bàn giao sản phẩm phần mềm cho khách hàng dù dự án đã nhận đủ 100% thanh toán.',
      'Để thay thế hoàn toàn nhu cầu kiểm thử bảo mật và kiểm thử hiệu năng của hệ thống trước ngày vận hành chính thức.',
      'Để cấm khách hàng và nhà tài trợ tham dự các buổi họp báo cáo tiến độ định kỳ trong suốt vòng đời dự án.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 - Assumptions trong SOW):
Mọi ước tính thời gian và chi phí trong SOW đều dựa trên những giả định nhất định (ví dụ: giả định khách hàng cung cấp môi trường server test trong tuần 2 và phản hồi tài liệu trong 3 ngày làm việc).
✅ Giải thích đáp án đúng: Khi ghi rõ Assumptions trong SOW, nếu thực tế khách hàng mất 3 tuần mới cấp server (giả định bị phá vỡ -> trở thành rủi ro thực tế), PM có căn cứ chính thức để kích hoạt điều chỉnh tiến độ/chi phí hợp lý.
⚠️ Lưu ý bẫy thi: Giả định không được ghi thành văn bản trong SOW sẽ dẫn tới tranh chấp gay gắt khi sự cố chậm trễ xảy ra.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1195,
    questionText: 'Cuộc họp Khởi động dự án (Project Kick-off Meeting) được tổ chức đúng nhất vào thời điểm nào và nhằm mục đích chính là gì?',
    options: [
      'Tổ chức khi chuyển sang triển khai nhằm thống nhất mục tiêu, vai trò và tạo cam kết chung giữa các bên.',
      'Tổ chức sau khi dự án đã bàn giao xong được 1 năm nhằm thanh lý các thiết bị máy chủ cũ trong kho.',
      'Tổ chức bí mật chỉ gồm hai lập trình viên thực tập nhằm tự ý sửa lại ngân sách đã được nhà tài trợ ký duyệt.',
      'Tổ chức trước khi doanh nghiệp biết mình định làm dự án gì và chưa có bất kỳ nhà tài trợ hay mục tiêu kinh doanh nào.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (PMBOK® Guide - Project Kick-off Meeting):
Kick-off Meeting là sự kiện truyền thông cột mốc quy tụ đội dự án, Sponsor, Customer và các stakeholders chính khi kết thúc lập kế hoạch ban đầu (trước khi bắt tay vào Executing; với dự án nhỏ có thể ngay cuối Initiating) để truyền đạt mục tiêu chung, phạm vi, vai trò trách nhiệm và xây dựng tinh thần cam kết.
✅ Giải thích đáp án đúng: Nêu đúng thời điểm chuyển giao sang triển khai và mục tiêu gắn kết cam kết các bên.
⚠️ Lưu ý bẫy thi: Họp đánh giá sau khi vận hành hệ thống là họp PIR (Post-Implementation Review), không phải Kick-off Meeting.`
  },

  // ==================== EASY (22 câu) ====================
  {
    difficulty: 'easy',
    difficultyRating: 1090,
    questionText: 'Theo bài giảng Chương 2 (Project Definition), bốn nội dung trọng tâm cần làm rõ trong giai đoạn Định nghĩa dự án là gì?',
    options: [
      'Nhận diện các bên liên quan, Luận chứng kinh doanh, Quản lý rủi ro và Xác định các ràng buộc.',
      'Viết mã nguồn (Coding), Kiểm thử đơn vị (Unit Test), Triển khai máy chủ (Deployment) và Bảo trì (Maintenance).',
      'Thanh lý hợp đồng nhà thầu, Giải phóng nhân sự, Lưu trữ hồ sơ đóng dự án và Tổ chức tiệc mừng công.',
      'Thiết kế bảng cơ sở dữ liệu mức vật lý, Tối ưu truy vấn SQL, Cấu hình tường lửa và Sao lưu băng từ.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 - Tổng quan Định nghĩa dự án):
Slide mở đầu Chương 2 nêu rõ 4 trụ cột của giai đoạn Định nghĩa dự án (Project Definition):
1. Stakeholders (Nhận diện các bên liên quan);
2. Business Case (Luận chứng kinh doanh);
3. Risk (Nhận diện rủi ro ban đầu);
4. Constraints (Xác định các ràng buộc).
✅ Giải thích đáp án đúng: Đúng trọn bộ 4 nội dung trọng tâm của Slide 2.
⚠️ Lưu ý bẫy thi: Coding/Unit Test thuộc Thực thi (Executing), còn Thanh lý hợp đồng/Giải phóng nhân sự thuộc Đóng dự án (Close-out).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1080,
    questionText: 'Trong quản lý dự án, thuật ngữ "Các bên liên quan" (Project Stakeholders) dùng để chỉ những đối tượng nào?',
    options: [
      'Mọi cá nhân, nhóm hoặc tổ chức tham gia hay chịu ảnh hưởng tích cực hoặc tiêu cực từ dự án.',
      'Chỉ duy nhất những lập trình viên trực tiếp ngồi viết mã nguồn toàn thời gian trong phòng kỹ thuật.',
      'Chỉ duy nhất các cổ đông sáng lập nắm giữ trên 50% cổ phần có quyền biểu quyết của công ty.',
      'Chỉ những đối thủ cạnh tranh trên thị trường hoàn toàn không có bất kỳ mối liên hệ nào với dự án.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 & PMBOK - Stakeholder Definition):
Stakeholder là bất kỳ cá nhân, nhóm hoặc tổ chức nào có thể tác động đến, bị tác động bởi, hoặc tự cảm nhận mình bị tác động bởi một quyết định, hoạt động hay kết quả của dự án (gồm Sponsor, Customer, Users, PM, Team, Steering/Working Committee, Functional Managers, Vendors, cơ quan quản lý...).
✅ Giải thích đáp án đúng: Bao quát toàn bộ cá nhân/tổ chức tham gia hoặc chịu ảnh hưởng tích cực lẫn tiêu cực từ dự án.
⚠️ Lưu ý bẫy thi: Stakeholder bao gồm cả những người phản đối hoặc chịu tác động tiêu cực từ dự án chứ không chỉ người ủng hộ.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1075,
    questionText: 'Văn bản nào do Nhà tài trợ (Project Sponsor) ký ban hành nhằm chính thức xác nhận sự tồn tại của dự án và trao thẩm quyền cho Người quản lý dự án huy động nguồn lực?',
    options: [
      'Điều lệ dự án (Project Charter).',
      'Biên bản kiểm thử chấp nhận (UAT Sign-off).',
      'Báo cáo tổng kết đóng dự án (Final Project Report).',
      'Nhật ký lỗi phần mềm (Bug Tracking Log).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (PMBOK® Guide - Develop Project Charter):
Project Charter (Điều lệ dự án / Hiến chương dự án) là tài liệu khai sinh chính thức của dự án, gắn dự án với mục tiêu chiến lược tổ chức và trao quyền chính thức cho PM sử dụng nguồn lực.
✅ Giải thích đáp án đúng: Điều lệ dự án (Project Charter).
⚠️ Lưu ý bẫy thi: Không có Project Charter được duyệt, dự án chưa có tư cách chính thức để tiêu ngân sách và điều động nhân sự.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1070,
    questionText: 'Từ viết tắt SOW trong hồ sơ khởi tạo và mua sắm dự án CNTT là viết tắt của thuật ngữ tiếng Anh nào?',
    options: [
      'Statement of Work (Bản mô tả công việc).',
      'System of Web (Hệ thống mạng toàn cầu).',
      'Schedule of Week (Thời khóa biểu hàng tuần).',
      'Software on Windows (Phần mềm trên hệ điều hành Windows).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 - Statement of Work):
SOW là viết tắt của Statement of Work (Bản mô tả công việc / Tuyên bố công việc), mô tả chi tiết phạm vi sản phẩm, kết quả bàn giao, mục tiêu, ước tính sơ bộ, chuỗi chỉ huy và các giả định/ràng buộc của dự án.
✅ Giải thích đáp án đúng: Statement of Work (Bản mô tả công việc).
⚠️ Lưu ý bẫy thi: Phân biệt SOW (Statement of Work - Bản mô tả công việc) với SWOT (Strengths, Weaknesses, Opportunities, Threats - Ma trận phân tích điểm mạnh/yếu/cơ hội/thách thức).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1065,
    questionText: 'Trong bộ quy tắc thiết lập mục tiêu SMART của bài giảng Chương 2, năm chữ cái S – M – A – R – T lần lượt đại diện cho các từ tiếng Anh nào?',
    options: [
      'Specific, Measurable, Agreed upon, Realistic, Time-related.',
      'Standard, Manual, Automated, Regulated, Transferred-yearly.',
      'Systemic, Modular, Architectural, Reusable, Traceable-code.',
      'Strategic, Monetary, Authoritative, Resourceful, Technical.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 - Mục tiêu SMART):
Theo đúng slide bài giảng Chương 2:
- S: Specific (Cụ thể, rõ ràng)
- M: Measurable (Đo lường được)
- A: Agreed upon (Được các bên đồng thuận)
- R: Realistic (Thực tế, khả thi)
- T: Time-related (Gắn với mốc thời gian cụ thể)
✅ Giải thích đáp án đúng: Specific, Measurable, Agreed upon, Realistic, Time-related.
⚠️ Lưu ý bẫy thi: Thuộc lòng đúng 5 từ tiếng Anh nguyên bản trên slide để chọn nhanh trong 5 giây khi đi thi.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1060,
    questionText: 'Từ viết tắt CBA thường xuất hiện trong tài liệu Luận chứng kinh doanh (Business Case) dùng để chỉ phương pháp phân tích nào?',
    options: [
      'Cost-Benefit Analysis (Phân tích chi phí – lợi ích).',
      'Code-Bug Assessment (Đánh giá lỗi mã nguồn).',
      'Cloud-Backup Architecture (Kiến trúc sao lưu đám mây).',
      'Client-Browser Application (Ứng dụng trình duyệt phía khách).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 - Cost-Benefit Analysis):
CBA là viết tắt của Cost-Benefit Analysis (Phân tích chi phí – lợi ích), đặt tổng chi phí đầu tư/vận hành lên bàn cân so sánh với tổng giá trị lợi ích thu được qua các chỉ số ROI, Payback Period, NPV.
✅ Giải thích đáp án đúng: Cost-Benefit Analysis (Phân tích chi phí – lợi ích).
⚠️ Lưu ý bẫy thi: CBA nằm ngay trong thành phần thứ 4 của Business Case.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1055,
    questionText: 'Chỉ số tài chính nào trong phân tích dự án cho biết khoảng thời gian cần thiết để dòng tiền lợi ích thu về bù đắp vừa đủ chi phí vốn đầu tư ban đầu?',
    options: [
      'Thời gian hoàn vốn (Payback Period).',
      'Độ lệch tiến độ (Schedule Variance).',
      'Số lượng kênh giao tiếp (Communication Channels).',
      'Độ lệch chuẩn thời lượng (Standard Deviation).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 - Payback Period):
Payback Period (Thời gian hoàn vốn) đo độ dài thời gian (số tháng hoặc số năm) để tổng dòng tiền thu hồi tích lũy cân bằng với chi phí đầu tư ban đầu. Thời gian hoàn vốn càng ngắn thì rủi ro thu hồi vốn càng thấp.
✅ Giải thích đáp án đúng: Thời gian hoàn vốn (Payback Period).
⚠️ Lưu ý bẫy thi: Giữa các dự án có điều kiện tương đương, doanh nghiệp ưu tiên dự án có Payback Period ngắn hơn.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1050,
    questionText: 'Từ viết tắt ROI trong đánh giá hiệu quả tài chính của dự án CNTT là viết tắt của thuật ngữ tiếng Anh nào?',
    options: [
      'Return on Investment (Tỷ suất hoàn vốn đầu tư).',
      'Risk of Implementation (Rủi ro trong quá trình cài đặt).',
      'Rate of Inflation (Tỷ lệ lạm phát giá cả thị trường).',
      'Record of Incident (Biên bản ghi nhận sự cố hệ thống).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 - Return on Investment):
ROI là viết tắt của Return on Investment (Tỷ suất hoàn vốn / Tỷ suất sinh lời trên vốn đầu tư), đo lường tỷ lệ phần trăm lợi nhuận ròng thu được so với tổng chi phí đầu tư bỏ ra.
✅ Giải thích đáp án đúng: Return on Investment (Tỷ suất hoàn vốn đầu tư).
⚠️ Lưu ý bẫy thi: Dự án có ROI càng lớn (dương cao) càng hấp dẫn về hiệu quả sử dụng vốn.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1045,
    questionText: 'Từ viết tắt NPV trong phân tích kinh tế dự án có nghĩa tiếng Anh và tiếng Việt là gì?',
    options: [
      'Net Present Value (Giá trị hiện tại ròng).',
      'New Product Version (Phiên bản sản phẩm mới).',
      'Network Protocol Verification (Kiểm chứng giao thức mạng).',
      'Normal Planning Variance (Phương sai lập kế hoạch chuẩn).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 - Net Present Value):
NPV là viết tắt của Net Present Value (Giá trị hiện tại ròng / Hiện giá thuần), tính hiệu số giữa giá trị hiện tại của dòng tiền thu vào và giá trị hiện tại của dòng tiền chi ra theo một lãi suất chiết khấu nhất định.
✅ Giải thích đáp án đúng: Net Present Value (Giá trị hiện tại ròng).
⚠️ Lưu ý bẫy thi: Điều kiện cần để chấp nhận dự án theo tiêu chuẩn tài chính là NPV >= 0 (ưu tiên NPV > 0 càng cao càng tốt).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1040,
    questionText: 'Trong các hội đồng quản trị dự án, nhóm lãnh đạo cấp cao chịu trách nhiệm định hướng chiến lược và phê duyệt Phạm vi, Tiến độ, Ngân sách cùng các thay đổi lớn được gọi là gì?',
    options: [
      'Ban chỉ đạo dự án (Steering Committee).',
      'Nhóm lập trình giao diện (Frontend Squad).',
      'Đội trực tổng đài hỗ trợ cấp 1 (Helpdesk Tier 1).',
      'Tổ bảo trì thiết bị văn phòng (Facility Team).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 - Steering Committee):
Steering Committee (Ban chỉ đạo dự án) là hội đồng gồm các lãnh đạo cấp cao đại diện cho các bên có quyền lợi chiến lược, nắm thẩm quyền phê duyệt phạm vi, lịch trình, ngân sách tổng thể và quyết định các thay đổi lớn.
✅ Giải thích đáp án đúng: Ban chỉ đạo dự án (Steering Committee).
⚠️ Lưu ý bẫy thi: Từ khóa tiếng Anh "Steer" nghĩa là cầm lái / định hướng cấp cao.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1035,
    questionText: 'Một giới hạn cố định đã biết chắc chắn 100% áp đặt lên dự án (chẳng hạn ngân sách tối đa không quá 500 triệu VNĐ hoặc ngày khai giảng cố định 05/09) được gọi là gì?',
    options: [
      'Ràng buộc (Constraint).',
      'Cơ hội ngẫu nhiên (Opportunity).',
      'Sai sót lập trình (Coding Defect).',
      'Ngoại động lực (Extrinsic Incentive).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 - Constraints vs Risks):
Constraint (Ràng buộc) là yếu tố giới hạn cố định về ngân sách, mốc thời gian, nguồn lực hoặc quy định pháp lý đã xác định chắc chắn 100%, buộc kế hoạch dự án phải gói gọn bên trong giới hạn đó.
✅ Giải thích đáp án đúng: Ràng buộc (Constraint).
⚠️ Lưu ý bẫy thi: Đã chắc chắn 100% là giới hạn cố định thì gọi là Constraint; còn chưa chắc xảy ra (có xác suất) mới gọi là Risk.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1030,
    questionText: 'Một biến cố chưa chắc chắn trong tương lai (có xác suất xảy ra nhỏ hơn 100%) mà nếu xảy ra sẽ tác động tích cực hoặc tiêu cực đến ít nhất một mục tiêu của dự án được gọi là gì?',
    options: [
      'Rủi ro dự án (Project Risk).',
      'Cột mốc hoàn thành (Project Milestone).',
      'Đường cơ sở chi phí (Cost Baseline).',
      'Gói công việc (Work Package).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 & PMBOK - Project Risk Definition):
PMBOK định nghĩa: Rủi ro (Risk) là một sự kiện hoặc điều kiện không chắc chắn mà nếu xảy ra sẽ gây ra tác động tích cực (Opportunity - Cơ hội) hoặc tiêu cực (Threat - Nguy cơ) lên một hoặc nhiều mục tiêu dự án (phạm vi, tiến độ, chi phí, chất lượng).
✅ Giải thích đáp án đúng: Rủi ro dự án (Project Risk).
⚠️ Lưu ý bẫy thi: Rủi ro trong PMBOK bao hàm cả hai chiều: rủi ro tiêu cực (Threats) lẫn rủi ro tích cực (Opportunities)!`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1025,
    questionText: 'Dấu hiệu cảnh báo sớm hoặc điều kiện ngưỡng cho biết một rủi ro sắp hoặc vừa xảy ra để kích hoạt kế hoạch dự phòng (Contingency Plan) được gọi là gì?',
    options: [
      'Tác nhân kích hoạt rủi ro (Risk Trigger).',
      'Cấu trúc phân rã công việc (WBS).',
      'Ma trận phân công trách nhiệm (RACI).',
      'Biên bản thanh lý hợp đồng (Contract Closure).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 & Slide 3 - Risk Trigger):
Trigger (dấu hiệu cảnh báo / điều kiện kích hoạt) là chỉ báo cho thấy rủi ro đang trở thành hiện thực để Risk Owner lập tức tung phương án dự phòng (Plan B) đã chuẩn bị sẵn.
✅ Giải thích đáp án đúng: Tác nhân kích hoạt rủi ro (Risk Trigger).
⚠️ Lưu ý bẫy thi: Cụm từ chuẩn trong slide Chương 2 là "Contingency with trigger".`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1020,
    questionText: 'Trong dự án GradPortal được phân tích xuyên suốt bài giảng Chương 2, tổng ngân sách đầu tư ban đầu và tổng thời gian thực hiện dự án là bao nhiêu?',
    options: [
      'Ngân sách 850 triệu VNĐ thực hiện trong 8 tháng.',
      'Ngân sách 50 triệu VNĐ thực hiện trong 3 tháng.',
      'Ngân sách 200 tỷ VNĐ thực hiện trong 10 năm.',
      'Ngân sách 5 triệu VNĐ thực hiện trong 1 tuần.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 - Thông số dự án mẫu GradPortal):
Case study GradPortal (Cổng thông tin Quản lý Đào tạo Sau đại học) có quy mô chuẩn trên slide là: thời gian 8 tháng, tổng vốn đầu tư 850 triệu VNĐ (650tr phát triển phần mềm + 120tr hạ tầng + 80tr đào tạo & dự phòng).
✅ Giải thích đáp án đúng: Ngân sách 850 triệu VNĐ trong 8 tháng.
⚠️ Lưu ý bẫy thi: Phân biệt 850 triệu / 8 tháng (dự án GradPortal ở Slide 2) với 50 triệu / 3 tháng (ví dụ Website TMĐT Tam giác sắt ở Slide 1).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1015,
    questionText: 'Bước đánh giá xem một ý tưởng dự án có thể thực hiện thành công xét trên các mặt Kỹ thuật, Kinh tế, Pháp lý, Vận hành và Thời gian hay không trước khi cam kết nguồn lực lớn được gọi là gì?',
    options: [
      'Nghiên cứu khả thi (Feasibility Study).',
      'Kiểm thử hồi quy (Regression Testing).',
      'Cân bằng nguồn lực (Resource Leveling).',
      'Đánh giá sau triển khai (Post-Implementation Review).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 - Feasibility Study):
Nghiên cứu khả thi (Feasibility Study) thẩm định tính thực tế của dự án trên các khía cạnh Kỹ thuật, Kinh tế, Pháp lý, Vận hành và Thời gian nhằm tránh đầu tư vào những dự án không thể thành công.
✅ Giải thích đáp án đúng: Nghiên cứu khả thi (Feasibility Study).
⚠️ Lưu ý bẫy thi: Nghiên cứu khả thi diễn ra ở đầu đời dự án (trước khi cam kết phát triển), còn PIR diễn ra sau khi dự án đã bàn giao vận hành.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1010,
    questionText: 'Lợi ích dự án có thể đo đếm trực tiếp thành con số tiền tệ, số giờ công tiết kiệm được hoặc tỷ lệ phần trăm tăng năng suất được phân loại là lợi ích gì?',
    options: [
      'Lợi ích hữu hình (Tangible Benefits).',
      'Lợi ích vô hình (Intangible Benefits).',
      'Chi phí gián tiếp (Indirect Costs).',
      'Rủi ro thứ cấp (Secondary Risks).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 - Tangible vs Intangible Benefits):
Tangible Benefits (Lợi ích hữu hình) là những lợi ích định lượng được một cách khách quan bằng tiền, thời gian hoặc sản lượng cụ thể.
✅ Giải thích đáp án đúng: Lợi ích hữu hình (Tangible Benefits).
⚠️ Lưu ý bẫy thi: Ngược lại, uy tín thương hiệu, hình ảnh tổ chức hay sự hài lòng tinh thần thuộc nhóm Lợi ích vô hình (Intangible Benefits).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1005,
    questionText: 'Đơn vị chuyên trách trong doanh nghiệp có chức năng chuẩn hóa quy trình, cung cấp biểu mẫu, hỗ trợ hoặc điều phối các dự án trên phạm vi toàn tổ chức có tên viết tắt là gì?',
    options: [
      'PMO (Project Management Office - Văn phòng Quản lý dự án).',
      'CPU (Central Processing Unit - Bộ xử lý trung tâm).',
      'SLA (Service Level Agreement - Thỏa thuận mức dịch vụ).',
      'IDE (Integrated Development Environment - Môi trường lập trình).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (PMBOK® Guide - PMO):
PMO (Project Management Office - Văn phòng Quản lý dự án) là cấu trúc tổ chức tiêu chuẩn hóa các quy trình quản trị dự án và tạo điều kiện chia sẻ tài nguyên, phương pháp luận, công cụ, kỹ thuật giữa các dự án.
✅ Giải thích đáp án đúng: PMO (Project Management Office).
⚠️ Lưu ý bẫy thi: Đừng nhầm PMO (một bộ phận/phòng ban) với PM (Project Manager - một cá nhân quản lý dự án).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1000,
    questionText: 'Theo bài giảng Chương 2, một Bản mô tả công việc (Statement of Work - SOW) đầy đủ bao gồm bao nhiêu thành phần tiêu chuẩn?',
    options: [
      '10 thành phần tiêu chuẩn.',
      '2 thành phần tiêu chuẩn.',
      '35 thành phần tiêu chuẩn.',
      '100 thành phần tiêu chuẩn.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 - Cấu trúc SOW):
Slide Chương 2 liệt kê đúng 10 thành phần của một SOW hoàn chỉnh: (1) Purpose, (2) Scope, (3) Deliverables, (4) Goals & objectives, (5) Cost & schedule estimates, (6) Stakeholders, (7) Chain of command, (8) Benefits & risks, (9) Assumptions & constraints, (10) Communication plan.
✅ Giải thích đáp án đúng: 10 thành phần tiêu chuẩn.
⚠️ Lưu ý bẫy thi: Ghi nhớ cặp số lượng đặc trưng trong Slide 2: Business Case có 6 thành phần cốt lõi, SOW có 10 thành phần tiêu chuẩn.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 995,
    questionText: 'Các sản phẩm, tài liệu hoặc kết quả cụ thể có thể kiểm chứng được mà đội dự án bắt buộc phải tạo ra và bàn giao để hoàn thành một giai đoạn hoặc toàn bộ dự án được gọi là gì?',
    options: [
      'Sản phẩm bàn giao (Deliverables).',
      'Giả định ban đầu (Assumptions).',
      'Chi phí chìm (Sunk Costs).',
      'Kênh truyền thông ngầm (Informal Rumors).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 & PMBOK - Deliverable):
Deliverable (Sản phẩm bàn giao / Kết quả chuyển giao) là bất kỳ sản phẩm, kết quả hoặc năng lực cung cấp dịch vụ duy nhất và có thể kiểm chứng được nào phải được tạo ra để hoàn tất một quy trình, giai đoạn hoặc dự án (ví dụ: tài liệu SRS, phần mềm cài đặt, tài liệu hướng dẫn sử dụng).
✅ Giải thích đáp án đúng: Sản phẩm bàn giao (Deliverables).
⚠️ Lưu ý bẫy thi: Deliverables bao gồm cả tài liệu quản lý/kỹ thuật trung gian lẫn hệ thống phần mềm cuối cùng.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 990,
    questionText: 'Trong Ma trận Quyền lực – Mức độ quan tâm (Power/Interest Grid), nhóm bên liên quan vừa có Quyền lực CAO vừa có Mức độ quan tâm CAO đối với dự án cần được áp dụng chiến lược nào?',
    options: [
      'Quản lý sát sao và hợp tác chặt chẽ nhất (Manage Closely).',
      'Theo dõi tối thiểu để đỡ tốn thời gian (Monitor).',
      'Không cần gửi bất kỳ báo cáo tiến độ nào (Ignore).',
      'Chỉ thông báo một lần sau khi dự án đã đóng (Post-close Only).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (PMBOK® Guide - Power/Interest Grid):
Nhóm có Quyền lực cao + Mức độ quan tâm cao (ví dụ Project Sponsor, Khách hàng chính) là những người quyết định trực tiếp sinh mệnh dự án.
✅ Giải thích đáp án đúng: Phải áp dụng chiến lược "Manage Closely" (Quản lý sát sao, tương tác và tham vấn thường xuyên).
⚠️ Lưu ý bẫy thi: "Monitor" chỉ dành cho góc ngược lại (Quyền lực thấp + Quan tâm thấp).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 985,
    questionText: 'Khi phân tích giá trị thời gian của tiền trong dự án kéo dài nhiều năm, nguyên lý tài chính cơ bản nào làm nền tảng cho phép tính chiết khấu dòng tiền NPV?',
    options: [
      'Một đồng tiền hôm nay có giá trị hơn một đồng trong tương lai do khả năng sinh lời và lạm phát.',
      'Một đồng tiền nhận được sau 10 năm luôn có sức mua cao gấp đôi một đồng tiền nhận được ngày hôm nay.',
      'Giá trị của tiền tệ hoàn toàn cố định vĩnh viễn không phụ thuộc vào lãi suất ngân hàng hay thời điểm thu tiền.',
      'Mọi khoản tiền chi ra ở năm đầu tiên đều không được tính vào tổng vốn đầu tư của dự án công nghệ thông tin.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 2 & Tài chính dự án - Time Value of Money):
Nguyên lý Giá trị thời gian của tiền (Time Value of Money) khẳng định 1 đồng hôm nay có giá trị hơn 1 đồng trong tương lai vì tiền hôm nay có thể đem đầu tư sinh lãi ngay và không bị bào mòn bởi lạm phát/rủi ro.
✅ Giải thích đáp án đúng: Tiền ở hiện tại có giá trị cao hơn cùng mệnh giá đó trong tương lai nên dòng tiền tương lai phải được chiết khấu về hiện tại (PV/NPV).
⚠️ Lưu ý bẫy thi: Tỷ suất chiết khấu r càng cao thì giá trị hiện tại của các khoản thu xa trong tương lai càng giảm.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 980,
    questionText: 'Mối quan hệ giữa hai nhóm công cụ phân tích SWOT (Điểm mạnh – Điểm yếu – Cơ hội – Thách thức) và nhận diện rủi ro ở giai đoạn khởi tạo dự án là gì?',
    options: [
      'Phân tích SWOT giúp nhận diện toàn diện cả rủi ro tiêu cực lẫn các rủi ro tích cực và cơ hội.',
      'Phân tích SWOT chỉ dùng để tính lương theo giờ cho lập trình viên chứ không liên quan đến rủi ro dự án.',
      'Phân tích SWOT dùng để thay thế hoàn toàn sơ đồ mạng đường găng CPM trong giai đoạn thực thi.',
      'Phân tích SWOT chỉ được phép thực hiện sau khi toàn bộ hợp đồng dự án đã thanh lý xong xuôi.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (PMBOK® Guide - SWOT Analysis in Risk Identification):
SWOT khảo sát nội tại tổ chức (Strengths, Weaknesses) và môi trường bên ngoài (Opportunities, Threats), từ đó giúp đội dự án phát hiện toàn diện cả các cơ hội xuất phát từ điểm mạnh nội lực lẫn các nguy cơ xuất phát từ điểm yếu tổ chức.
✅ Giải thích đáp án đúng: SWOT là kỹ thuật chuẩn để nhận diện rủi ro cả hai chiều (Opportunities & Threats) ngay từ đầu dự án.
⚠️ Lưu ý bẫy thi: S và W là yếu tố bên trong tổ chức; O và T là yếu tố môi trường bên ngoài.`
  }
];
