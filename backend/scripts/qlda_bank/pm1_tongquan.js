// Chuyên đề PM1: Tổng quan Quản lý dự án CNTT (Bám sát 100% Slide 1.TongQuanQLDA.pdf - Khoa CNTT ĐHBK ĐN & PMBOK / Handbook of PM)
module.exports = [
  // ==================== HARD (12 câu) ====================
  {
    difficulty: 'hard',
    difficultyRating: 1650,
    questionText: 'Một nhóm phát triển nhận hợp đồng xây dựng Website thương mại điện tử với thời hạn 3 tháng và ngân sách trọn gói 50 triệu VNĐ. Hết tháng thứ nhất, khách hàng yêu cầu bổ sung thêm tính năng AI gợi ý sản phẩm và Livestream bán hàng nhưng không chấp nhận tăng kinh phí hay lùi ngày bàn giao. Theo nguyên lý Tam giác sắt (Triple Constraint), cách xử lý nào đúng chuẩn quản lý dự án nhất?',
    options: [
      'Chấp nhận làm thêm cả hai tính năng bằng cách cắt bỏ toàn bộ giai đoạn kiểm thử hệ thống để kịp ngày giao.',
      'Phân tích tác động và đàm phán điều chỉnh tăng thời gian, tăng ngân sách hoặc lược bớt các tính năng ưu tiên thấp.',
      'Yêu cầu lập trình viên tăng ca không lương liên tục trong 2 tháng cuối để giữ nguyên phạm vi mở rộng và chi phí.',
      'Tự ý cài đặt các bản mẫu giao diện giả lập AI và Livestream không hoạt động thật để bàn giao đúng hạn hợp đồng.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 - Tình huống Tam giác sắt):
Tam giác sắt gồm 3 ràng buộc chặt chẽ: Phạm vi (Scope) – Thời gian (Time) – Chi phí (Cost) bao quanh Chất lượng (Quality).
✅ Giải thích đáp án đúng: Khi khách hàng mở rộng Phạm vi (thêm AI + Livestream), diện tích tam giác thay đổi; để bảo toàn Chất lượng, PM bắt buộc phải phân tích tác động và thương lượng nới Thời gian, bổ sung Chi phí, hoặc đánh đổi cắt giảm hạng mục khác có độ ưu tiên thấp hơn.
⚠️ Lưu ý bẫy thi: Tuyệt đối không hy sinh kiểm thử (làm sụp đổ chất lượng) hay ép tăng ca mù quáng dẫn đến kiệt sức và vỡ trận ở cuối dự án.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1635,
    questionText: 'Theo số liệu thống kê các nguyên nhân gây thất bại dự án CNTT trong bài giảng Chương 1, hai nguyên nhân đứng đầu chiếm tổng cộng bao nhiêu phần trăm và lần lượt là những nguyên nhân nào?',
    options: [
      'Chiếm 53%, gồm Quản lý dự án kém (32%) và Thiếu thông tin (21%).',
      'Chiếm 50%, gồm Quản lý dự án kém (32%) và Không rõ mục tiêu (18%).',
      'Chiếm 49%, gồm Quản lý dự án kém (32%) và Phạm vi quá phức tạp (17%).',
      'Chiếm 39%, gồm Thiếu thông tin (21%) và Không rõ mục tiêu (18%).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 - Lý do thất bại dự án CNTT):
Thống kê tỷ trọng 5 nhóm nguyên nhân thất bại dự án CNTT trong giáo trình:
- Quản lý dự án kém: 32% (lớn nhất)
- Thiếu thông tin: 21% (đứng thứ hai)
- Không rõ mục tiêu: 18%
- Không lường được phạm vi rộng lớn và phức tạp: 17%
- Các lý do khác: 12%
✅ Giải thích đáp án đúng: Hai nguyên nhân dẫn đầu là Quản lý dự án kém (32%) và Thiếu thông tin (21%), cộng lại chiếm đúng 53%.
⚠️ Lưu ý bẫy thi: Đề thi rất hay hỏi riêng nguyên nhân lớn nhất (32%) hoặc tổng của 2 nhóm đầu, chú ý không nhầm sang con số 18% của Không rõ mục tiêu.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1620,
    questionText: 'Theo báo cáo khảo sát PMI (2018) được trích dẫn trong bài giảng Tổng quan QLDA, tỷ lệ dự án gặp hiện tượng phình to phạm vi (scope creep) ở mức cao và tỷ lệ dự án thất bại do thay đổi ưu tiên trong tổ chức lần lượt là bao nhiêu?',
    options: [
      '32% gặp phình to phạm vi và 68% thất bại do thay đổi ưu tiên tổ chức.',
      '52% gặp phình to phạm vi và 39% thất bại do thay đổi ưu tiên tổ chức.',
      '39% gặp phình to phạm vi và 52% thất bại do thay đổi ưu tiên tổ chức.',
      '68% gặp phình to phạm vi và 9,9% thất bại do thay đổi ưu tiên tổ chức.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 - Thống kê PMI Pulse of the Profession 2018):
5 con số thống kê PMI quan trọng trên slide:
- 9,9% mỗi đô-la đầu tư bị lãng phí do hiệu suất dự án kém;
- 32% ngân sách bị mất khi dự án không đạt mục tiêu;
- 39% dự án thất bại do sự thay đổi ưu tiên trong tổ chức;
- 52% dự án trải qua tình trạng phình to phạm vi (scope creep) cao;
- 68% tổ chức có sử dụng nguồn lực thuê ngoài (outsource/contract).
✅ Giải thích đáp án đúng: Scope creep chiếm 52% và thất bại do thay đổi ưu tiên tổ chức chiếm 39%.
⚠️ Lưu ý bẫy thi: Cẩn thận tránh đảo ngược hai con số 52% và 39% cho nhau.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1605,
    questionText: 'Trong sơ đồ khung 9 lĩnh vực kiến thức quản lý dự án (PMBOK truyền thống trong bài giảng), nhóm 4 chức năng cốt lõi (Core Functions) và nhóm 4 chức năng bổ trợ (Facilitating Functions) được phân chia như thế nào trước khi hội tụ vào Quản lý tích hợp?',
    options: [
      'Cốt lõi gồm Phạm vi, Thời gian, Chi phí, Rủi ro; Bổ trợ gồm Chất lượng, Nhân sự, Truyền thông, Mua sắm.',
      'Cốt lõi gồm Phạm vi, Thời gian, Chi phí, Chất lượng; Bổ trợ gồm Nhân sự, Truyền thông, Rủi ro, Mua sắm.',
      'Cốt lõi gồm Tích hợp, Phạm vi, Thời gian, Chi phí; Bổ trợ gồm Chất lượng, Nhân sự, Rủi ro, Mua sắm.',
      'Cốt lõi gồm Phạm vi, Chi phí, Nhân sự, Chất lượng; Bổ trợ gồm Thời gian, Truyền thông, Rủi ro, Mua sắm.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 - Khung 9 lĩnh vực kiến thức QLDA):
Mô hình 9 Knowledge Areas chia rõ:
- 4 Core Functions (Chức năng cốt lõi dẫn tới mục tiêu cụ thể của dự án): Scope (Phạm vi), Time (Thời gian), Cost (Chi phí), Quality (Chất lượng).
- 4 Facilitating Functions (Chức năng hỗ trợ là phương tiện đạt mục tiêu): Human Resource (Nhân sự), Communications (Truyền thông), Risk (Rủi ro), Procurement (Mua sắm).
- Lĩnh vực thứ 9 kết nối tất cả: Project Integration Management (Quản lý tích hợp).
✅ Giải thích đáp án đúng: Chất lượng nằm ở nhóm Core (cùng Tam giác sắt), còn Nhân sự, Truyền thông, Rủi ro, Mua sắm thuộc nhóm Facilitating.
⚠️ Lưu ý bẫy thi: Rủi ro (Risk) rất dễ bị nhầm sang Core Functions, nhưng trong khung Schwalbe/PMBOK trên slide, Risk thuộc Facilitating Functions.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1590,
    questionText: 'Một dự án chuyển đổi số có ngân sách phê duyệt 2 tỷ VNĐ đã giải ngân hết 1,5 tỷ VNĐ. Khi rà soát giữa kỳ, ban lãnh đạo nhận thấy luật mới ban hành khiến sản phẩm dù hoàn thành đúng hạn cũng không còn giá trị khai thác thực tế. Quyết định nào thể hiện đúng bản chất lợi ích của Quản lý dự án chuyên nghiệp?',
    options: [
      'Tiếp tục chi nốt 500 triệu VNĐ còn lại để hoàn tất nghiệm thu nhằm tránh mang tiếng bỏ dở dự án.',
      'Chủ động đề xuất chấm dứt dự án sớm theo thủ tục đóng dự án để bảo toàn phần nguồn lực còn lại.',
      'Tạm dừng vô thời hạn không báo cáo nhà tài trợ để chờ xem chính sách pháp lý có thay đổi lại hay không.',
      'Cắt giảm toàn bộ nhân sự kiểm thử để rút ngắn thời gian bàn giao sản phẩm trước khi luật mới có hiệu lực.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 - Lợi ích QLDA & 3 trường hợp kết thúc dự án):
Bài giảng nhấn mạnh một lợi ích rất quan trọng của QLDA tốt là giúp nhận diện sớm và chủ động chấm dứt những dự án không còn mang lại giá trị kinh doanh hoặc không còn ý nghĩa khi tiếp tục. Chi phí 1,5 tỷ đã chi là chi phí chìm (Sunk Cost).
✅ Giải thích đáp án đúng: Đề xuất dừng dự án chính thức và thực hiện thủ tục đóng (thu hồi bài học kinh nghiệm, giải phóng nhân sự, tiết kiệm 500 triệu còn lại) là quyết định quản trị chuẩn mực.
⚠️ Lưu ý bẫy thi: Cố đấm ăn xôi vì tiếc chi phí chìm (Sunk Cost Fallacy) là sai lầm kinh điển trong các câu hỏi tình huống PMBOK.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1575,
    questionText: 'Khi triển khai quy trình quản lý dự án chặt chẽ trong đội phát triển phần mềm, các lập trình viên thường nảy sinh 4 rào cản tâm lý chống đối nào mà người Quản lý dự án phải khéo léo hóa giải?',
    options: [
      'Thiếu công cụ lập trình, lương thưởng thấp, khoảng cách địa lý xa và bất đồng ngôn ngữ giao tiếp.',
      'Cảm giác bị đụng chạm chuyên môn, bị theo dõi giám sát, bị gò bó sáng tạo bởi quy trình và phiền phức hành chính.',
      'Sợ phải học ngôn ngữ mới, ngại họp với khách hàng, thiếu tài liệu thiết kế và sợ chịu trách nhiệm bảo trì.',
      'Xung đột quyền lực với phòng nhân sự, thiếu ngân sách phần cứng, áp lực bàn giao sớm và thiếu kiểm thử viên.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 - Trách nhiệm PM vs Trở ngại từ nhân viên):
Slide bài giảng chỉ rõ 4 trở ngại tâm lý điển hình của dân kỹ thuật đối với công tác QLDA:
1. Cảm giác bị đụng chạm vào tự ái/lĩnh vực chuyên môn;
2. Cảm giác luôn bị theo dõi, kiểm soát;
3. Cảm giác bị cấm đoán/kìm hãm sự sáng tạo vì phải tuân theo quy trình chuẩn;
4. Cảm thấy phiền phức vì thủ tục báo cáo, giấy tờ hành chính.
✅ Giải thích đáp án đúng: Phương án nêu chính xác trọn bộ 4 rào cản tâm lý trong bài giảng.
⚠️ Lưu ý bẫy thi: Đây là rào cản về mặt tâm lý – hành vi đối với sự quản lý, không phải rào cản hạ tầng kỹ thuật.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1560,
    questionText: 'Trong một tập đoàn công nghệ, bộ phận CNTT đang đồng thời triển khai: (1) nâng cấp ứng dụng Mobile Banking, (2) xây dựng hệ thống Core Banking cùng cổng thanh toán QR liên thông với Mobile Banking để đồng bộ trải nghiệm giao dịch, và (3) cân đối vốn đầu tư giữa mảng Ngân hàng số với mảng Trí tuệ nhân tạo nội bộ nhằm tối đa hóa mục tiêu chiến lược 5 năm. Theo chuẩn PMBOK và The Handbook of Project Management, (1), (2), (3) lần lượt tương ứng với cấp độ nào?',
    options: [
      '(1) Dự án (Project), (2) Danh mục đầu tư (Portfolio), (3) Chương trình (Program).',
      '(1) Dự án (Project), (2) Chương trình (Program), (3) Danh mục đầu tư (Portfolio).',
      '(1) Gói công việc (Work Package), (2) Dự án (Project), (3) Chương trình (Program).',
      '(1) Vận hành (Operation), (2) Dự án (Project), (3) Danh mục đầu tư (Portfolio).'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (PMBOK® Guide 7th Ed. & The Handbook of Project Management 6th Ed.):
Phân biệt 3 cấp độ quản trị:
- Project (Dự án): nỗ lực tạm thời tạo ra một sản phẩm/dịch vụ độc nhất ((1) nâng cấp app Mobile Banking).
- Program (Chương trình): nhóm các dự án có liên quan mật thiết, được điều phối chung để đạt lợi ích cộng hưởng mà quản lý rời rạc không có được ((2) Core Banking + QR + Mobile Banking liên thông).
- Portfolio (Danh mục đầu tư): tập hợp các dự án, chương trình và hoạt động vận hành (có thể không phụ thuộc kỹ thuật vào nhau) được phân bổ nguồn lực để đạt mục tiêu chiến lược doanh nghiệp ((3)).
✅ Giải thích đáp án đúng: Thứ tự chính xác là Project -> Program -> Portfolio.
⚠️ Lưu ý bẫy thi: Program gắn kết bởi sự phụ thuộc lẫn nhau giữa các dự án; Portfolio gắn kết bởi mục tiêu chiến lược và ưu tiên vốn đầu tư.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1545,
    questionText: 'Trong 7 đặc điểm của một người Quản lý dự án giỏi được nhấn mạnh trong bài giảng, phẩm chất "có thái độ khoan dung đối với sự mơ hồ" (tolerance for ambiguity) mang ý nghĩa thực tiễn nào đối với dự án CNTT?',
    options: [
      'Chấp nhận bàn giao phần mềm còn nhiều lỗi nghiêm trọng mà không cần kiểm thử hay nghiệm thu rõ ràng.',
      'Giữ bình tĩnh dẫn dắt nhóm ra quyết định từng bước hợp lý ngay cả khi yêu cầu ban đầu chưa thể rõ ràng 100%.',
      'Cho phép các thành viên tự do viết mã không cần tài liệu đặc tả hay kế hoạch tiến độ xuyên suốt dự án.',
      'Bỏ qua việc ký kết hợp đồng pháp lý và điều khoản phạm vi với khách hàng để tiết kiệm thời gian khởi tạo.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 - 7 đặc điểm của người Quản lý dự án giỏi):
Dự án CNTT có đặc thù kết quả ít hữu hình, công nghệ biến đổi nhanh và khách hàng thường khó diễn đạt hết yêu cầu chi tiết ngay ngày đầu.
✅ Giải thích đáp án đúng: "Khoan dung với sự mơ hồ" nghĩa là PM không hoảng loạn hay tê liệt khi thông tin đầu kỳ chưa đầy đủ, mà biết cách quản trị sự bất định và làm rõ dần (progressive elaboration) qua từng bước lập kế hoạch.
⚠️ Lưu ý bẫy thi: Khoan dung với sự mơ hồ ở giai đoạn đầu hoàn toàn khác với làm việc cẩu thả hay bỏ mặc đặc tả yêu cầu.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1530,
    questionText: 'Theo định luật đánh đổi "FAST – CHEAP – GOOD" của Tam giác sắt trong quản lý dự án, nếu khách hàng kiên quyết đòi hỏi sản phẩm vừa hoàn thành cực nhanh (FAST) vừa có chi phí cực rẻ (CHEAP), hệ quả tất yếu nào sẽ xảy ra?',
    options: [
      'Dự án vẫn đạt chất lượng cao (GOOD) nếu người quản lý áp dụng mô hình thác nước tuần tự.',
      'Chất lượng hoặc phạm vi tính năng thực chất của sản phẩm (GOOD) buộc phải bị suy giảm tương ứng.',
      'Rủi ro kỹ thuật của dự án tự động giảm về bằng không nhờ thời gian triển khai được rút ngắn.',
      'Số lượng kênh giao tiếp trong nhóm giảm xuống giúp hiệu suất lập trình tăng gấp đôi bù đắp chi phí.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 - Tam giác sắt FAST - CHEAP - GOOD):
Quy tắc kinh điển của Tam giác ràng buộc: "Fast, Cheap, Good — Pick any two" (Nhanh, Rẻ, Tốt — chỉ được chọn tối đa 2):
- Fast + Good => Không thể Cheap (chi phí cao).
- Cheap + Good => Không thể Fast (thời gian dài).
- Fast + Cheap => Không thể Good (chất lượng thấp hoặc phạm vi bị cắt xén mạnh).
✅ Giải thích đáp án đúng: Muốn vừa nhanh vừa rẻ thì không thể đòi hỏi chất lượng cao và phạm vi đầy đủ cùng lúc.
⚠️ Lưu ý bẫy thi: Không một quy trình nào có thể phá vỡ quy luật bảo toàn nguồn lực của Tam giác sắt nếu giữ cố định cả 3 đỉnh.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1515,
    questionText: 'Nhận định "Người Kỹ sư mang nhiều đặc tính của công nghệ; Người Quản lý mang nhiều đặc tính của nghệ thuật" trong bài giảng Chương 1 phản ánh sự chuyển dịch tư duy cốt lõi nào khi một kỹ sư giỏi được bổ nhiệm làm Quản lý dự án?',
    options: [
      'Phải từ bỏ hoàn toàn kiến thức kỹ thuật để chỉ tập trung làm công tác kế toán và hành chính văn phòng.',
      'Chuyển từ tư duy giải quyết bài toán máy móc tất định sang nghệ thuật dung hòa con người, giao tiếp và quyền lợi các bên.',
      'Phải trực tiếp viết toàn bộ các đoạn mã khó nhất thay cho nhóm để chứng minh uy quyền chuyên môn tuyệt đối.',
      'Chỉ dựa vào trực giác cảm tính cá nhân để ước lượng ngân sách thay vì sử dụng các công cụ lập kế hoạch định lượng.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 - Kỹ sư vs Nhà quản lý):
Kỹ thuật công nghệ làm việc với máy tính, thuật toán có quy tắc logic xác định (đúng/sai rõ ràng). Ngược lại, quản lý dự án làm việc với con người, kỳ vọng khách hàng, xung đột lợi ích và rủi ro bất định — đòi hỏi sự mềm dẻo, thuyết phục và lãnh đạo ("nghệ thuật" bên cạnh khoa học quản trị).
✅ Giải thích đáp án đúng: Kỹ sư lên làm PM phải vượt qua thói quen chỉ chăm chú vào code để phát triển năng lực giao tiếp, đàm phán, trao quyền và dẫn dắt tập thể.
⚠️ Lưu ý bẫy thi: Lỗi phổ biến nhất của kỹ sư mới lên làm PM là ôm việc kỹ thuật làm thay nhân viên và bỏ bê công tác điều phối.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1500,
    questionText: 'Tại sao đặc thù "sản phẩm ít hữu hình" (intangibility) của dự án phần mềm lại khiến việc kiểm soát tiến độ và phạm vi khó khăn hơn nhiều so với dự án xây dựng cầu đường truyền thống?',
    options: [
      'Vì phần mềm không tiêu tốn bất kỳ chi phí nhân công hay thiết bị phần cứng nào trong suốt giai đoạn thực thi.',
      'Vì khó quan sát trực tiếp mức độ hoàn thành thực chất bằng mắt thường và khách hàng dễ xem nhẹ chi phí sửa đổi yêu cầu.',
      'Vì dự án phần mềm không thể phân rã thành các gói công việc hay thiết lập các cột mốc kiểm soát trung gian.',
      'Vì mọi hệ thống phần mềm đều vận hành độc lập mà không chịu ảnh hưởng bởi hạ tầng mạng hay quy trình nghiệp vụ.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 - 7 thuộc tính đặc thù của dự án CNTT):
Khác với tòa nhà xây đến tầng mấy nhìn thấy ngay và đập đi xây lại rất tốn kém hiển nhiên, phần mềm là sản phẩm logic vô hình.
✅ Giải thích đáp án đúng: Tính vô hình làm tiến độ thực rất khó đo bằng cảm quan (dễ sinh hội chứng "xong 90%") và khiến khách hàng lầm tưởng việc "sửa vài dòng yêu cầu" rất nhẹ nhàng, dẫn tới áp lực thay đổi phạm vi liên tục.
⚠️ Lưu ý bẫy thi: Phần mềm vẫn lập được WBS và Milestone bình thường; chính nhờ WBS và sản phẩm bàn giao trung gian mà PM "hữu hình hóa" tiến độ phần mềm.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1485,
    questionText: 'So sánh mức độ tiêu hao nguồn lực và nỗ lực (effort) giữa 5 nhóm quy trình quản lý dự án theo đường cong vòng đời chuẩn PMBOK, nhận định nào sau đây chính xác nhất?',
    options: [
      'Nhóm quy trình Khởi tạo tiêu tốn nhiều nhân lực và ngân sách nhất, sau đó giảm đều cho đến khi Kết thúc.',
      'Mức tiêu hao nguồn lực thấp ở Khởi tạo, tăng dần qua Lập kế hoạch, đạt đỉnh cao nhất ở Thực thi và giảm mạnh ở Kết thúc.',
      'Năm nhóm quy trình diễn ra nối tiếp tuyệt đối không chồng lấn và tiêu tốn lượng ngân sách ngang bằng nhau.',
      'Nhóm quy trình Giám sát và Kiểm soát chỉ bắt đầu hoạt động sau khi nhóm quy trình Thực thi đã hoàn tất 100%.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 & PMBOK Process Groups Interaction):
Trong 5 nhóm quy trình QLDA:
- Khởi tạo (Initiating): chi phí và nhân sự thấp.
- Lập kế hoạch (Planning): nỗ lực tăng lên đáng kể.
- Thực thi (Executing): tiêu tốn phần lớn ngân sách và nhân lực (đạt đỉnh cao nhất).
- Giám sát & Kiểm soát (Monitoring & Controlling): chạy song hành xuyên suốt từ đầu đến cuối dự án, cao nhất trong giai đoạn thực thi.
- Kết thúc (Closing): nỗ lực giảm nhanh về 0.
✅ Giải thích đáp án đúng: Đỉnh tiêu hao nguồn lực nằm ở nhóm quy trình Thực thi (Executing), và các nhóm quy trình có sự giao thoa chồng lấn chứ không tách rời cứng nhắc.
⚠️ Lưu ý bẫy thi: Giám sát & Kiểm soát không phải là một pha tuần tự đứng sau Thực thi mà bao trùm song song với toàn bộ dự án.`
  },

  // ==================== MEDIUM (20 câu) ====================
  {
    difficulty: 'medium',
    difficultyRating: 1390,
    questionText: 'Điểm khác biệt căn bản nhất giữa một "Dự án" (Project) và "Hoạt động vận hành thường ngày" (Operations) của doanh nghiệp là gì?',
    options: [
      'Dự án có tính tạm thời và tạo ra kết quả độc nhất, còn vận hành có tính lặp lại liên tục để duy trì hoạt động kinh doanh.',
      'Dự án không bị giới hạn bởi ngân sách tài chính, còn vận hành luôn bị khống chế chặt chẽ về định mức chi phí hàng tháng.',
      'Dự án chỉ do một cá nhân thực hiện độc lập, còn vận hành bắt buộc phải có sự phối hợp của nhiều phòng ban chức năng.',
      'Dự án không bao giờ chứa đựng rủi ro thất bại, còn vận hành luôn đối mặt với sự biến động không chắc chắn của thị trường.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 & PMBOK - Project vs Operations):
Dự án có điểm bắt đầu và kết thúc xác định (tạm thời) nhằm tạo ra sản phẩm/dịch vụ độc đáo, kết thúc khi đạt mục tiêu. Ngược lại, vận hành (như trực tổng đài CSKH, chạy lương hàng tháng) mang tính lặp đi lặp lại và duy trì liên tục.
✅ Giải thích đáp án đúng: Tính tạm thời (Temporary) và tính độc nhất (Unique) là hai ranh giới cốt lõi phân biệt Project với Operations.
⚠️ Lưu ý bẫy thi: Cả dự án lẫn vận hành đều dùng nguồn lực hữu hạn và đều được lập kế hoạch, kiểm soát.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1375,
    questionText: 'Hoạt động nào dưới đây là ví dụ điển hình của một "Dự án CNTT" thay vì công tác vận hành thường xuyên?',
    options: [
      'Sao lưu dữ liệu tự động hàng đêm trên máy chủ cơ sở dữ liệu theo kịch bản có sẵn.',
      'Xây dựng và triển khai mới hệ thống quản lý bệnh viện thông minh cho một cơ sở y tế trong 9 tháng.',
      'Cấp lại mật khẩu email hàng ngày cho các nhân viên quên thông tin đăng nhập trong công ty.',
      'In và phát hành bảng sao kê giao dịch định kỳ cuối mỗi tháng cho khách hàng của ngân hàng.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 - Khái niệm Dự án CNTT):
Một dự án CNTT phải có mục tiêu tạo ra hệ thống/giải pháp mới cụ thể (phần cứng, phần mềm, mạng) trong khung thời gian xác định.
✅ Giải thích đáp án đúng: Xây dựng và triển khai mới hệ thống quản lý bệnh viện trong 9 tháng có thời hạn rõ ràng và tạo ra sản phẩm độc nhất.
⚠️ Lưu ý bẫy thi: Ba phương án còn lại đều là tác vụ IT Helpdesk / IT Operations lặp lại theo chu kỳ hàng ngày hoặc hàng tháng.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1365,
    questionText: 'Theo bài giảng Chương 1, một dự án bị đánh giá là thất bại về mặt ngân sách khi mức chi phí thực tế vượt quá ngân sách cho phép từ ngưỡng nào trở lên (đi kèm không đạt mục tiêu hoặc trễ hạn)?',
    options: [
      'Vượt quá ngân sách cho phép từ 1% đến 3%.',
      'Vượt quá ngân sách cho phép từ 20% đến 30%.',
      'Vượt quá ngân sách cho phép đúng 5%.',
      'Vượt quá ngân sách cho phép từ 200% đến 300%.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 - 3 dấu hiệu dự án thất bại):
Bài giảng liệt kê 3 tiêu chí nhận diện một dự án thất bại:
1. Không đáp ứng được mục tiêu ban đầu đề ra;
2. Không đáp ứng được thời hạn bàn giao;
3. Vượt quá ngân sách cho phép (20–30%).
✅ Giải thích đáp án đúng: Ngưỡng vượt ngân sách nêu trực tiếp trong slide bài giảng là 20–30%.
⚠️ Lưu ý bẫy thi: Ghi nhớ con số 20–30% của slide Chương 1 để chọn chính xác trong các câu hỏi bám sát giáo trình.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1355,
    questionText: 'Trong bài giảng Tổng quan QLDA, ba trường hợp dẫn đến sự kết thúc của một dự án bao gồm những trường hợp nào?',
    options: [
      'Hoàn thành nghiệm thu tốt đẹp; cạn kiệt kinh phí trước thời hạn; hoặc đến hạn cuối mà việc tiếp tục không còn ý nghĩa.',
      'Thay đổi người quản lý dự án; bổ sung thêm lập trình viên mới; hoặc chuyển văn phòng làm việc của đội dự án.',
      'Hoàn tất bản vẽ thiết kế giao diện; ký hợp đồng với nhà thầu phụ; hoặc kết thúc cuộc họp khởi động dự án.',
      'Phát hiện lỗi trong quá trình kiểm thử; khách hàng gửi yêu cầu thay đổi; hoặc nhà cung cấp giao thiết bị chậm một ngày.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 - Khi nào dự án kết thúc?):
Slide Chương 1 chỉ rõ dự án kết thúc trong 3 tình huống:
1. Hoàn thành các mục tiêu đề ra và được khách hàng nghiệm thu (kết thúc tốt đẹp);
2. Hết kinh phí trước thời hạn hoàn thành (kết thúc thất bại);
3. Đến ngày cuối cùng theo kế hoạch mà nhận thấy việc tiếp tục dự án không còn ý nghĩa nữa.
✅ Giải thích đáp án đúng: Tổ hợp đầy đủ cả hình thức kết thúc tự nhiên (thành công) và kết thúc cưỡng bức/chấm dứt sớm.
⚠️ Lưu ý bẫy thi: Thay PM hay phát sinh Change Request không làm kết thúc dự án mà thuộc quá trình điều hành, kiểm soát.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1345,
    questionText: 'Hậu quả trực tiếp của phong cách quản lý dự án "Thụ động" (đối phó sự cố, mất phương hướng, nước đến chân mới nhảy) được bài giảng đúc kết bằng mệnh đề nào?',
    options: [
      'Người quản lý dự án bị chính dự án quản lý ngược lại.',
      'Dự án tự động vận hành tối ưu nhờ cơ chế tự tổ chức của nhóm.',
      'Chi phí gián tiếp của doanh nghiệp giảm mạnh nhờ bỏ qua khâu lập kế hoạch.',
      'Nhà tài trợ dự án hoàn toàn yên tâm vì không phải nhận các báo cáo rủi ro sớm.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 - Phong cách QLDA Chủ động vs Thụ động):
Slide đối chiếu hai thái cực:
- Quản lý chủ động (tích cực): dự báo trước rủi ro, lập kế hoạch, kiểm soát thay đổi -> PM làm chủ dự án.
- Quản lý thụ động: bị động chạy theo chữa cháy sự cố, mất phương hướng, "nước đến chân mới nhảy" -> dẫn tới hệ quả "Người quản lý dự án bị dự án quản lý".
✅ Giải thích đáp án đúng: Câu đúc kết nguyên văn nổi tiếng trong slide Chương 1 là "Người quản lý dự án bị dự án quản lý".
⚠️ Lưu ý bẫy thi: Bỏ qua lập kế hoạch không bao giờ giúp tiết kiệm chi phí thực tế mà làm chi phí chữa cháy cuối kỳ tăng vọt.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1335,
    questionText: 'Khi người Quản lý dự án phân công công việc và lựa chọn nhân sự cho một hạng mục trong dự án CNTT, bài giảng Chương 1 khuyến nghị cần cân nhắc đồng thời 3 yếu tố cốt lõi nào?',
    options: [
      'Thâm niên công tác tại công ty, mức lương hiện hưởng và khoảng cách đi lại của nhân viên.',
      'Năng lực chuyên môn, thái độ làm việc và khối lượng công việc hiện tại của nhân sự đó.',
      'Bằng cấp học thuật, mối quan hệ cá nhân với trưởng nhóm và sở thích giải trí ngoài giờ.',
      'Chức danh hành chính trong phòng ban, độ tuổi lao động và số lượng chứng chỉ ngoại ngữ.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 - Lựa chọn và phân công nhân sự):
Một nhân sự dù giỏi chuyên môn nhưng thái độ thiếu hợp tác hoặc đang bị quá tải (khối lượng công việc > 100%) vẫn sẽ làm trễ tiến độ gói công việc.
✅ Giải thích đáp án đúng: Ba tiêu chí vàng khi chọn và giao việc cho nhân sự trên slide gồm: Chuyên môn, Thái độ, và Khối lượng công việc.
⚠️ Lưu ý bẫy thi: Giao dồn việc cho một ngôi sao kỹ thuật duy nhất mà bỏ qua "Khối lượng công việc" sẽ gây nghẽn cổ chai (bottleneck) và quá tải nguồn lực.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1325,
    questionText: 'Trong lịch sử phát triển các công cụ quản lý dự án hiện đại, kỹ thuật Sơ đồ PERT được ra đời vào cuối thập niên 1950 gắn liền với chương trình nổi tiếng nào?',
    options: [
      'Dự án chế tạo tên lửa tàu ngầm Polaris của Hải quân Hoa Kỳ năm 1958.',
      'Dự án xây dựng hệ thống đường sắt xuyên lục địa tại Anh thế kỷ XIX.',
      'Dự án lắp ráp dây chuyền ô tô Ford Model T của Henry Ford năm 1913.',
      'Dự án phát triển hệ điều hành mã nguồn mở Linux đầu tiên năm 1991.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 - Lịch sử Quản lý dự án):
Các mốc lịch sử QLDA quan trọng:
- 1917: Henry Gantt phát triển Biểu đồ Gantt.
- 1957: DuPont phát triển phương pháp Đường găng CPM.
- 1958: Hải quân Mỹ (US Navy) phát triển sơ đồ mạng PERT cho dự án tên lửa hạt nhân phóng từ tàu ngầm Polaris (phối hợp hàng nghìn nhà thầu với độ bất định cao).
✅ Giải thích đáp án đúng: PERT gắn liền với dự án tên lửa Polaris của Hải quân Hoa Kỳ năm 1958.
⚠️ Lưu ý bẫy thi: Phân biệt rõ Gantt (1917 - biểu đồ thanh ngang), CPM (DuPont - thời lượng tất định) và PERT (Polaris 1958 - ước lượng xác suất 3 điểm).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1315,
    questionText: 'Lĩnh vực kiến thức "Quản lý tích hợp dự án" (Project Integration Management) đóng vai trò gì khác biệt so với các lĩnh vực kiến thức chuyên biệt còn lại?',
    options: [
      'Chỉ tập trung viết mã tích hợp API giữa tầng cơ sở dữ liệu với giao diện người dùng cuối.',
      'Điều phối, thống nhất và cân bằng sự đánh đổi giữa các lĩnh vực kiến thức suốt dự án.',
      'Chuyên trách tuyển dụng nhân sự thời vụ và thanh toán bảng lương hàng tháng toàn công ty.',
      'Thay thế hoàn toàn vai trò phê duyệt vốn đầu tư của Nhà tài trợ và Ban chỉ đạo dự án.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 & PMBOK - Project Integration Management):
Các lĩnh vực Phạm vi, Tiến độ, Chi phí, Chất lượng, Rủi ro, Nhân sự, Truyền thông, Mua sắm không tồn tại độc lập mà tác động qua lại liên tục.
✅ Giải thích đáp án đúng: Quản lý tích hợp là sợi dây kết nối trung tâm của riêng PM (xây dựng Project Charter, Project Management Plan, điều hành thực thi, kiểm soát thay đổi tích hợp và đóng dự án) để giữ toàn bộ các mảnh ghép ăn khớp với nhau.
⚠️ Lưu ý bẫy thi: Không nhầm "Quản lý tích hợp dự án" với công việc kỹ thuật "Tích hợp hệ thống phần mềm" (System Integration).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1305,
    questionText: 'Nội dung nào dưới đây KHÔNG thuộc 12 quy tắc vàng giúp quản lý dự án thành công được tổng kết ở cuối Chương 1?',
    options: [
      'Đạt được sự đồng thuận rõ ràng về mục tiêu dự án giữa các bên liên quan ngay từ đầu.',
      'Giữ kín mọi thông tin bất lợi và không bao giờ báo cáo rủi ro cho nhà tài trợ biết.',
      'Đo lường tiến độ thường xuyên dựa trên các kết quả cụ thể thay vì cảm tính chủ quan.',
      'Xây dựng kế hoạch chi tiết khả thi và kiểm soát chặt chẽ những thay đổi về phạm vi.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 - 12 quy tắc vàng để dự án thành công):
12 quy tắc vàng nhấn mạnh sự đồng thuận mục tiêu, được lãnh đạo/sponsor hậu thuẫn, lập kế hoạch khả thi, truyền thông cởi mở trung thực, kiểm soát phạm vi, đo lường tiến độ thực chất và quản trị rủi ro chủ động.
✅ Giải thích đáp án đúng: Giấu giếm thông tin xấu và che đậy rủi ro với Sponsor là điều cấm kỵ hoàn toàn trái ngược với quy tắc vàng của QLDA.
⚠️ Lưu ý bẫy thi: Báo cáo sớm rủi ro giúp Sponsor kịp thời tháo gỡ rào cản nguồn lực trước khi sự cố trở nên không thể cứu vãn.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1295,
    questionText: 'Tại sao yếu tố "Chất lượng" (Quality) thường được đặt ở tâm của Tam giác sắt (Phạm vi – Thời gian – Chi phí) trong mô hình quản lý dự án hiện đại?',
    options: [
      'Vì chất lượng hoàn toàn không phụ thuộc vào ngân sách, thời hạn hay khối lượng công việc.',
      'Vì mọi thay đổi mất cân đối ở Phạm vi, Thời gian hay Chi phí đều tác động đến Chất lượng.',
      'Vì chất lượng chỉ được kiểm tra duy nhất một lần sau khi dự án đã đóng và thanh lý hợp đồng.',
      'Vì người quản lý dự án được phép tùy ý cắt bỏ chất lượng mà không cần thông qua khách hàng.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 - Mối quan hệ Tam giác sắt & Chất lượng):
Ba cạnh Phạm vi, Thời gian, Chi phí bao quanh trung tâm là Chất lượng.
✅ Giải thích đáp án đúng: Nếu ép tăng Phạm vi hoặc rút ngắn Thời gian, cắt giảm Chi phí mà không điều chỉnh các cạnh còn lại tương ứng, Chất lượng sản phẩm ở trung tâm chắc chắn bị bóp méo, suy giảm.
⚠️ Lưu ý bẫy thi: Chất lượng phải được lên kế hoạch và bảo vệ xuyên suốt chứ không phải phần dư còn lại sau cùng.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1285,
    questionText: 'Theo bài giảng Chương 1, đặc trưng nào sau đây thể hiện đúng bản chất của một Dự án Công nghệ thông tin?',
    options: [
      'Chỉ bao gồm việc viết mã nguồn phần mềm, hoàn toàn không liên quan đến thiết bị phần cứng hay mạng máy tính.',
      'Liên quan đến phần cứng, phần mềm và mạng để giải quyết bài toán nghiệp vụ khi công nghệ đổi nhanh.',
      'Luôn sử dụng một công nghệ cố định bất biến trong suốt nhiều thập kỷ nên không có rủi ro lỗi thời kỹ thuật.',
      'Có yêu cầu nghiệp vụ luôn ổn định tuyệt đối 100% từ lúc khảo sát đến khi bảo trì hệ thống sau bàn giao.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 - Dự án CNTT là gì & 7 thuộc tính dự án CNTT):
Slide định nghĩa rõ: Dự án CNTT là các dự án liên quan đến phần cứng (hardware), phần mềm (software) và mạng (network) để tạo ra sản phẩm/dịch vụ CNTT, đồng thời chịu áp lực tốc độ lỗi thời công nghệ rất nhanh.
✅ Giải thích đáp án đúng: Bao quát đầy đủ cả 3 thành tố Phần cứng – Phần mềm – Mạng cùng đặc tính biến đổi công nghệ nhanh.
⚠️ Lưu ý bẫy thi: Đừng đồng nhất dự án CNTT chỉ có lập trình phần mềm (nâng cấp trung tâm dữ liệu, triển khai hạ tầng mạng Cloud/ERP đều là dự án CNTT).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1275,
    questionText: 'Trong 5 nhóm quy trình quản lý dự án, nhóm quy trình nào đóng vai trò theo dõi tiến độ thực tế, phát hiện độ lệch so với kế hoạch và kích hoạt các hành động điều chỉnh kịp thời?',
    options: [
      'Nhóm quy trình Khởi tạo dự án ban đầu (Initiating Process Group).',
      'Nhóm quy trình Giám sát và Kiểm soát (Monitoring and Controlling).',
      'Nhóm quy trình Kết thúc và đóng dự án (Closing Process Group).',
      'Nhóm quy trình Nghiên cứu tiền khả thi (Pre-initiating Group).'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 & Slide 5 - 5 nhóm quy trình QLDA):
5 nhóm quy trình chuẩn:
1. Khởi tạo (Initiating): xác lập và trao quyền bắt đầu dự án.
2. Lập kế hoạch (Planning): xác định mục tiêu, phạm vi, baseline và lộ trình.
3. Triển khai/Thực thi (Executing): phối hợp con người và tài nguyên làm ra sản phẩm.
4. Giám sát & Kiểm soát (Monitoring & Controlling): đo lường tiến độ, so sánh với baseline, kiểm soát thay đổi và sửa lệch.
5. Kết thúc (Closing): nghiệm thu và đóng dự án.
✅ Giải thích đáp án đúng: Đo lường độ lệch và điều chỉnh thuộc nhóm Giám sát và Kiểm soát.
⚠️ Lưu ý bẫy thi: Executing là trực tiếp tạo ra deliverables, còn Monitoring & Controlling là đo lường và nắn chỉnh hướng đi.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1265,
    questionText: 'Khi so sánh yêu cầu năng lực của một Quản lý dự án CNTT hiệu quả, tổ hợp kỹ năng nào là cần thiết nhất theo chuẩn PMI Talent Triangle và bài giảng?',
    options: [
      'Chỉ cần thông thạo lập trình hệ thống cấp thấp mà không cần hiểu biết về kinh doanh hay giao tiếp.',
      'Kết hợp hài hòa kỹ năng quản lý chuyên môn, năng lực lãnh đạo con người và tư duy kinh doanh.',
      'Chỉ cần giỏi nghiệp vụ kế toán kiểm toán để cắt giảm tối đa lương thưởng của đội ngũ kỹ sư.',
      'Chỉ cần kỹ năng thiết kế đồ họa giao diện để tự tay trình bày toàn bộ tài liệu tiếp thị sản phẩm.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 & PMI Talent Triangle):
Người PM giỏi không chỉ nắm kỹ thuật lập kế hoạch QLDA (Ways of Working), mà còn phải có kỹ năng lãnh đạo – giao tiếp – đàm phán (Power Skills) và tư duy nhạy bén về giá trị kinh doanh của khách hàng/tổ chức (Business Acumen).
✅ Giải thích đáp án đúng: Sự kết hợp 3 mảng Kỹ thuật QLDA + Lãnh đạo con người + Hiểu biết nghiệp vụ/kinh doanh tạo nên PM toàn diện.
⚠️ Lưu ý bẫy thi: Giỏi thuần kỹ thuật lập trình không tự động đảm bảo thành công ở vai trò PM.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1255,
    questionText: 'Phát biểu nào sau đây giải thích đúng lý do vì sao việc áp dụng phương pháp Quản lý dự án bài bản lại mang lại lợi thế cạnh tranh cho doanh nghiệp?',
    options: [
      'Giúp loại bỏ hoàn toàn 100% mọi biến động của thị trường bên ngoài và sự thay đổi công nghệ.',
      'Giúp kiểm soát tài nguyên, rút ngắn thời gian ra mắt, nâng cao chất lượng và hài lòng khách hàng.',
      'Giúp doanh nghiệp không cần phải ký kết hợp đồng hay nghiệm thu sản phẩm với đối tác bên ngoài.',
      'Giúp thay thế hoàn toàn nhu cầu sử dụng đội ngũ lập trình viên và chuyên viên kiểm thử phần mềm.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 - Lợi ích của Quản lý dự án):
Bài giảng liệt kê các ưu điểm cốt lõi của QLDA tốt: kiểm soát tốt nguồn lực tài chính – vật lực – nhân lực, cải thiện quan hệ khách hàng, rút ngắn thời gian phát triển, giảm chi phí, tăng chất lượng/độ tin cậy, tăng biên lợi nhuận và tinh thần làm việc nhóm.
✅ Giải thích đáp án đúng: Phản ánh đầy đủ các lợi ích thiết thực về tài nguyên, thời gian, chất lượng và khách hàng.
⚠️ Lưu ý bẫy thi: QLDA tốt giúp nhận diện và ứng phó hiệu quả với rủi ro, chứ không thể xóa bỏ sự tồn tại của biến động thị trường bên ngoài.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1245,
    questionText: 'Trong các trách nhiệm chính của người Quản lý dự án (Project Manager), hoạt động nào thuộc trọng tâm điều hành xuyên suốt dự án?',
    options: [
      'Trực tiếp bỏ tiền cá nhân ra tài trợ toàn bộ ngân sách đầu tư cho dự án khi công ty thiếu vốn.',
      'Lập kế hoạch, tổ chức đội ngũ, điều phối giao tiếp và kiểm soát tiến độ, chi phí, chất lượng.',
      'Ban hành các quy định pháp luật nhà nước về thuế thu nhập doanh nghiệp cho ngành phần mềm.',
      'Độc quyền sử dụng thương mại sản phẩm phần mềm sau khi đã bàn giao cho khách hàng bên ngoài.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 - 9 trách nhiệm của người Quản lý dự án):
PM chịu trách nhiệm lập kế hoạch, tổ chức, lãnh đạo đội dự án, quản lý ngân sách/lịch trình được giao, giao tiếp với Sponsor và các bên liên quan, quản trị rủi ro và đảm bảo bàn giao đúng mục tiêu.
✅ Giải thích đáp án đúng: Phản ánh trọn vẹn vai trò lập kế hoạch, tổ chức, điều phối giao tiếp và kiểm soát Tam giác sắt của PM.
⚠️ Lưu ý bẫy thi: Người cấp vốn ngân sách cho dự án là Nhà tài trợ (Project Sponsor), không phải tiền cá nhân của PM.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1235,
    questionText: 'Đâu là sự khác biệt đúng giữa "Phạm vi sản phẩm" (Product Scope) và "Phạm vi dự án" (Project Scope) theo chuẩn PMBOK?',
    options: [
      'Phạm vi sản phẩm là các đặc tính chức năng của sản phẩm; phạm vi dự án là các công việc cần làm để tạo ra nó.',
      'Phạm vi sản phẩm chỉ bao gồm chi phí mua phần cứng; phạm vi dự án chỉ bao gồm tiền lương trả cho kiểm thử viên.',
      'Phạm vi sản phẩm do kiểm thử viên tự quyết định; phạm vi dự án do nhà cung cấp thiết bị mạng bên ngoài ấn định.',
      'Phạm vi sản phẩm kết thúc ngay sau giai đoạn khởi tạo; phạm vi dự án chỉ bắt đầu sau khi đã đóng hợp đồng.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (PMBOK® Guide & Project Scope Management):
- Product Scope (Phạm vi sản phẩm): các đặc tính, chức năng cần có của phần mềm/hệ thống đầu ra (đo theo tài liệu yêu cầu kỹ thuật SRS).
- Project Scope (Phạm vi dự án): toàn bộ các công việc phải thực hiện (bao gồm cả lập kế hoạch, quản lý, đào tạo, kiểm thử, chuyển đổi dữ liệu...) để bàn giao sản phẩm có đầy đủ các tính năng đó (đo theo Project Management Plan / WBS).
✅ Giải thích đáp án đúng: Phân biệt chuẩn xác giữa "đặc tính của sản phẩm" và "công việc thực hiện để tạo ra sản phẩm".
⚠️ Lưu ý bẫy thi: Project Scope rộng hơn và bao hàm các hoạt động để hiện thực hóa Product Scope.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1225,
    questionText: 'Trong 7 đặc điểm của người Quản lý dự án giỏi theo bài giảng Chương 1, định hướng ưu tiên cao nhất của PM cần hướng tới đối tượng nào để dự án thực sự thành công?',
    options: [
      'Định hướng thỏa mãn nhu cầu và giá trị thực tế của khách hàng là trên hết.',
      'Định hướng thử nghiệm các công nghệ phức tạp nhất dù khách hàng không có nhu cầu.',
      'Định hướng tối đa hóa số lượng tài liệu giấy tờ hành chính trong nội bộ nhóm.',
      'Định hướng bảo vệ quy trình cứng nhắc bất chấp mục tiêu kinh doanh đã thay đổi.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 - 7 đặc điểm của người QLDA giỏi):
Một trong 7 đặc điểm cốt lõi được nhấn mạnh trên slide là "Định hướng khách hàng là trên hết" (Customer-oriented), bên cạnh năng lực chuyên môn/quản trị, giao tiếp, khoan dung với sự mơ hồ, lãnh đạo và chính trực.
✅ Giải thích đáp án đúng: Sản phẩm bàn giao đúng quy trình kỹ thuật nhưng không giải quyết đúng bài toán và sự hài lòng của khách hàng thì dự án vẫn thất bại.
⚠️ Lưu ý bẫy thi: Chạy theo công nghệ hào nhoáng không phục vụ nhu cầu khách hàng dễ dẫn tới lãng phí và Gold Plating.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1215,
    questionText: 'Khi dự án bước sang giai đoạn bổ sung thêm lĩnh vực kiến thức thứ 10 trong các phiên bản PMBOK từ ấn bản thứ 5 trở đi (so với 9 lĩnh vực truyền thống trên slide), lĩnh vực được tách riêng để nhấn mạnh tầm quan trọng là gì?',
    options: [
      'Quản lý các bên liên quan dự án (Project Stakeholder Management).',
      'Quản lý bảo trì phần cứng máy trạm (Hardware Maintenance Management).',
      'Quản lý tiếp thị truyền thông mạng xã hội (Social Marketing Management).',
      'Quản lý thuế và kiểm toán nhà nước (Government Tax Audit Management).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 & PMBOK Evolution):
Trong khung PMBOK truyền thống (cho đến bản 4), có 9 lĩnh vực kiến thức (Stakeholders nằm chung trong Communications). Từ PMBOK 5 và 6, PMI tách riêng thành lĩnh vực thứ 10 là Project Stakeholder Management vì sự thành bại của dự án phụ thuộc trực tiếp vào sự tham gia và kỳ vọng của các bên liên quan.
✅ Giải thích đáp án đúng: Project Stakeholder Management là lĩnh vực kiến thức thứ 10 chuẩn PMBOK.
⚠️ Lưu ý bẫy thi: Nếu đề hỏi "theo khung 9 lĩnh vực truyền thống" thì là Integration + 4 Core + 4 Facilitating; nếu hỏi lĩnh vực thứ 10 bổ sung trong PMBOK mới thì chọn Stakeholder Management.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1205,
    questionText: 'Yếu tố nào sau đây giải thích đúng vai trò của "Tài sản quy trình tổ chức" (Organizational Process Assets - OPA) và "Yếu tố môi trường doanh nghiệp" (Enterprise Environmental Factors - EEF) trong PMBOK?',
    options: [
      'OPA là kho mẫu biểu, quy trình và bài học nội bộ; EEF là văn hóa, hạ tầng, thị trường và pháp lý bao quanh.',
      'OPA là các quy định pháp luật bắt buộc của chính phủ; EEF là danh sách mã nguồn riêng của từng lập trình viên thực tập.',
      'OPA chỉ tồn tại ở các dự án thất bại; EEF chỉ được phép tham khảo sau khi dự án đã hoàn thành nghiệm thu cuối cùng.',
      'OPA và EEF là hai tên gọi khác nhau của cùng một bảng tiến độ Gantt duy nhất trong một dự án phần mềm nhỏ.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (PMBOK® Guide - OPA vs EEF):
Hai đầu vào nền tảng của hầu hết quy trình QLDA:
- OPA (Organizational Process Assets): tài sản tri thức thuộc sở hữu nội bộ doanh nghiệp (templates, chuẩn quy trình, cơ sở dữ liệu lịch sử ước tính, kho bài học kinh nghiệm Lessons Learned).
- EEF (Enterprise Environmental Factors): các điều kiện môi trường bên trong hoặc bên ngoài nằm ngoài tầm kiểm soát trực tiếp của đội dự án (văn hóa công ty, biến động tỷ giá/thị trường, luật pháp nhà nước, hạ tầng sẵn có).
✅ Giải thích đáp án đúng: Phân biệt rạch ròi giữa kho tài sản quy trình/kinh nghiệm nội bộ (OPA) với điều kiện môi trường chế ước dự án (EEF).
⚠️ Lưu ý bẫy thi: Luật pháp nhà nước hay tỷ giá thị trường luôn là EEF, còn template WBS và hồ sơ Lessons Learned dự án cũ luôn là OPA.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1195,
    questionText: 'Hiện tượng "Phình to phạm vi" (Scope Creep) gây thất bại cho 52% dự án theo thống kê PMI được hiểu chính xác là gì?',
    options: [
      'Sự mở rộng liên tục tính năng ngoài phạm vi gốc mà không kiểm soát hay bù đắp thời gian, chi phí.',
      'Việc nhà tài trợ chủ động phê duyệt tăng thêm ngân sách dự phòng quản lý khi thị trường lạm phát tăng cao.',
      'Việc người quản lý dự án phân rã gói công việc tổng thể thành các hạng mục nhỏ hơn trong cấu trúc WBS.',
      'Sự rút ngắn tiến độ thực hiện dự án nhờ áp dụng công cụ kiểm thử tự động hóa ngay từ giai đoạn đầu.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 & Slide 3 - Scope Creep):
Scope Creep (trượt/phình to phạm vi) xảy ra khi các yêu cầu nhỏ lẻ liên tục được nhồi nhét thêm vào dự án sau khi đã chốt phạm vi mà không đi qua quy trình kiểm soát thay đổi chính thức (không được cộng thêm thời gian và chi phí).
✅ Giải thích đáp án đúng: Tăng phạm vi không kiểm soát và không bù đắp thời gian/chi phí làm vỡ Tam giác sắt.
⚠️ Lưu ý bẫy thi: Phân rã WBS là chia nhỏ phạm vi đã có để dễ quản lý chứ không làm phình to tổng phạm vi dự án.`
  },

  // ==================== EASY (22 câu) ====================
  {
    difficulty: 'easy',
    difficultyRating: 1090,
    questionText: 'Theo định nghĩa chuẩn của Viện Quản lý Dự án (PMI) và bài giảng Chương 1, Dự án (Project) là gì?',
    options: [
      'Một nỗ lực tạm thời được thực hiện để tạo ra một sản phẩm, dịch vụ hoặc kết quả duy nhất.',
      'Một chuỗi công việc hành chính lặp đi lặp lại vĩnh viễn không có thời điểm kết thúc cụ thể.',
      'Một phòng ban cố định chuyên thực hiện bảo dưỡng máy văn phòng định kỳ hàng năm.',
      'Một khoản quỹ phúc lợi thường niên dùng để chi trả lương hưu cho nhân viên doanh nghiệp.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 - Định nghĩa Dự án):
PMI (PMBOK Guide) định nghĩa: "A project is a temporary endeavor undertaken to create a unique product, service, or result" (Dự án là một nỗ lực tạm thời được tiến hành nhằm tạo ra một sản phẩm, dịch vụ hoặc kết quả độc đáo/duy nhất).
✅ Giải thích đáp án đúng: Nắm trọn 2 từ khóa vàng của định nghĩa dự án là "tạm thời" và "duy nhất/độc đáo".
⚠️ Lưu ý bẫy thi: "Tạm thời" nói về thời hạn thực hiện dự án có điểm kết thúc, không có nghĩa là sản phẩm tạo ra chỉ tồn tại ngắn ngủi.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1080,
    questionText: 'Năm đặc điểm cơ bản của một dự án được trình bày trong bài giảng Tổng quan Quản lý dự án bao gồm những yếu tố nào?',
    options: [
      'Tính tạm thời, tính độc đáo, mục tiêu cụ thể, sử dụng tài nguyên và có rủi ro không chắc chắn.',
      'Tính vĩnh cửu, tính lặp lại hàng ngày, không giới hạn ngân sách, không cần nhân sự và không có rủi ro.',
      'Tính tự phát, không có ngày kết thúc, mục tiêu mơ hồ, tài nguyên vô hạn và miễn trừ kiểm soát.',
      'Tính hành chính, cố định theo năm tài chính, chỉ dùng phần cứng, không giao tiếp và bảo mật tuyệt đối.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 - 5 đặc điểm của Dự án):
Slide liệt kê đúng 5 đặc tính nhận diện dự án:
1. Tạm thời (có đầu, có cuối);
2. Độc đáo / Duy nhất (Unique deliverables);
3. Mục tiêu cụ thể rõ ràng;
4. Đòi hỏi và tiêu thụ tài nguyên (nhân lực, tài chính, thiết bị...);
5. Luôn tiềm ẩn rủi ro và sự không chắc chắn.
✅ Giải thích đáp án đúng: Liệt kê chính xác đầy đủ 5 đặc điểm nền tảng trên slide.
⚠️ Lưu ý bẫy thi: Bất kỳ phương án nào chứa "lặp lại vĩnh viễn", "tài nguyên vô hạn" hoặc "không có rủi ro" đều sai ngay.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1075,
    questionText: 'Ba yếu tố ràng buộc truyền thống tạo nên ba cạnh của "Tam giác sắt" (Triple Constraint) trong quản lý dự án là gì?',
    options: [
      'Phạm vi (Scope), Thời gian (Time) và Chi phí (Cost).',
      'Nhân sự (HR), Mua sắm (Procurement) và Truyền thông (Communications).',
      'Phần cứng (Hardware), Phần mềm (Software) và Mạng (Network).',
      'Khởi tạo (Initiating), Thực thi (Executing) và Kết thúc (Closing).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 - Tam giác sắt / Bộ ba ràng buộc):
Tam giác sắt (Iron Triangle / Triple Constraint) gồm 3 cạnh: Phạm vi (Scope), Thời gian/Tiến độ (Time/Schedule) và Chi phí/Ngân sách (Cost/Budget), xoay quanh Chất lượng (Quality).
✅ Giải thích đáp án đúng: Phạm vi, Thời gian và Chi phí là bộ ba ràng buộc kinh điển nhất mọi đề thi QLDA đều hỏi.
⚠️ Lưu ý bẫy thi: Phần cứng – Phần mềm – Mạng là thành phần kỹ thuật của dự án CNTT, không phải Tam giác sắt.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1070,
    questionText: 'Theo thống kê trong bài giảng Chương 1, nguyên nhân chiếm tỷ lệ cao nhất (32%) dẫn đến thất bại của các dự án CNTT là gì?',
    options: [
      'Quản lý dự án kém.',
      'Sự cố mất điện lưới quốc gia.',
      'Thiếu bàn ghế văn phòng làm việc.',
      'Lỗi trình biên dịch của hãng sản xuất.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 - Thống kê lý do dự án CNTT thất bại):
Trong biểu đồ nguyên nhân thất bại dự án CNTT: Quản lý dự án kém chiếm tỷ trọng cao nhất với 32% (gần 1/3 tổng số ca thất bại), vượt xa yếu tố thuần công nghệ.
✅ Giải thích đáp án đúng: Quản lý dự án kém (32%) là thủ phạm số một gây thất bại dự án CNTT.
⚠️ Lưu ý bẫy thi: Phần lớn dự án CNTT thất bại vì yếu tố quản trị, thông tin và mục tiêu chứ hiếm khi vì thiếu công cụ lập trình.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1065,
    questionText: 'Theo khảo sát PMI (2018) nêu trong bài giảng, trung bình cứ mỗi đô-la đầu tư vào dự án thì có bao nhiêu phần trăm bị lãng phí do hiệu suất quản lý dự án kém?',
    options: [
      '9,9% (tương đương gần 99 triệu USD trên mỗi 1 tỷ USD đầu tư).',
      '0,1% (tương đương 1 triệu USD trên mỗi 1 tỷ USD đầu tư).',
      '68,0% (tương đương 680 triệu USD trên mỗi 1 tỷ USD đầu tư).',
      '85,5% (tương đương 855 triệu USD trên mỗi 1 tỷ USD đầu tư).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 - Thống kê PMI 2018):
Slide trang 9 ghi rõ số liệu PMI 2018: khoảng 9,9% mỗi đô-la đầu tư bị lãng phí do hiệu suất dự án yếu kém (tức cứ 1 tỷ USD chi ra thì mất trắng 99 triệu USD).
✅ Giải thích đáp án đúng: Con số chính xác trên slide là 9,9%.
⚠️ Lưu ý bẫy thi: Con số 68% trên cùng slide là tỷ lệ tổ chức sử dụng nhân sự thuê ngoài/hợp đồng (outsource), không phải tỷ lệ tiền lãng phí.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1060,
    questionText: 'Quản lý dự án (Project Management) được định nghĩa chuẩn xác là việc áp dụng bốn thành tố nào vào các hoạt động của dự án để đáp ứng yêu cầu đề ra?',
    options: [
      'Kiến thức, kỹ năng, công cụ và kỹ thuật.',
      'Mệnh lệnh hành chính, tiền phạt, tăng ca và cắt giảm nhân sự.',
      'Phần cứng máy chủ, cáp quang, hệ điều hành và trình duyệt web.',
      'Vay vốn ngân hàng, quảng cáo truyền hình, khuyến mãi và bán hàng.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 & PMBOK Definition):
PMBOK định nghĩa: Quản lý dự án là việc áp dụng Kiến thức (Knowledge), Kỹ năng (Skills), Công cụ (Tools) và Kỹ thuật (Techniques) vào các hoạt động của dự án nhằm đáp ứng các yêu cầu của dự án.
✅ Giải thích đáp án đúng: Tổ hợp 4 từ khóa chuẩn mực: Kiến thức, kỹ năng, công cụ và kỹ thuật.
⚠️ Lưu ý bẫy thi: Đây là câu hỏi điền khuyết cơ bản xuất hiện rất thường xuyên trong các đề thi trắc nghiệm QLDA CNTT.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1055,
    questionText: 'Trình tự chuẩn của 5 nhóm quy trình (giai đoạn quản lý) trong vòng đời quản lý dự án theo PMBOK và bài giảng Chương 1 là gì?',
    options: [
      'Khởi tạo → Lập kế hoạch → Triển khai (Thực thi) → Giám sát & Kiểm soát → Kết thúc.',
      'Lập kế hoạch → Khởi tạo → Kết thúc → Triển khai (Thực thi) → Giám sát & Kiểm soát.',
      'Khởi tạo → Triển khai (Thực thi) → Lập kế hoạch → Kết thúc → Giám sát & Kiểm soát.',
      'Giám sát & Kiểm soát → Kết thúc → Khởi tạo → Lập kế hoạch → Triển khai (Thực thi).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 - 5 nhóm quy trình QLDA):
5 nhóm quy trình chuẩn của PMI:
1. Initiating (Khởi tạo)
2. Planning (Lập kế hoạch)
3. Executing (Triển khai / Thực thi)
4. Monitoring & Controlling (Giám sát & Kiểm soát - tương tác song hành)
5. Closing (Kết thúc)
✅ Giải thích đáp án đúng: Đúng thứ tự logic từ Khởi tạo -> Lập kế hoạch -> Triển khai -> Giám sát & Kiểm soát -> Kết thúc.
⚠️ Lưu ý bẫy thi: Tuyệt đối không nhảy từ Khởi tạo sang Thực thi mà bỏ qua Lập kế hoạch.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1050,
    questionText: 'Ai là cha đẻ của công cụ biểu đồ thanh ngang biểu diễn lịch trình công việc theo trục thời gian ra đời năm 1917 và vẫn được dùng rộng rãi trong quản lý dự án ngày nay?',
    options: [
      'Henry Gantt.',
      'Frederick Brooks.',
      'Douglas McGregor.',
      'Elton Mayo.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 - Lịch sử Quản lý dự án):
Năm 1917, kỹ sư và nhà tư vấn quản lý người Mỹ Henry Laurence Gantt đã phát triển Biểu đồ Gantt (Gantt Chart) để theo dõi trực quan tiến độ sản xuất và xây dựng tàu trong Thế chiến I.
✅ Giải thích đáp án đúng: Henry Gantt là tác giả của Biểu đồ Gantt.
⚠️ Lưu ý bẫy thi: Frederick Brooks nổi tiếng với Định luật Brooks (The Mythical Man-Month); McGregor nổi tiếng với Thuyết X - Thuyết Y; Elton Mayo nổi tiếng với thực nghiệm Hawthorne.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1045,
    questionText: 'Trong các cá nhân tham gia dự án, chức danh nào chịu trách nhiệm trực tiếp điều hành hàng ngày để dự án hoàn thành đúng các mục tiêu phạm vi, tiến độ và chi phí được giao?',
    options: [
      'Người quản lý dự án (Project Manager - PM).',
      'Nhân viên lễ tân trực sảnh tòa nhà.',
      'Nhà cung cấp dịch vụ viễn thông công cộng.',
      'Kiểm toán viên thuế độc lập của cơ quan nhà nước.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 - Vai trò Người quản lý dự án):
Project Manager (PM) là người được tổ chức bổ nhiệm để dẫn dắt đội ngũ thực hiện các hoạt động dự án hàng ngày và chịu trách nhiệm đạt được các mục tiêu dự án.
✅ Giải thích đáp án đúng: Người quản lý dự án (Project Manager) là đầu mối chịu trách nhiệm điều hành toàn diện dự án.
⚠️ Lưu ý bẫy thi: Sponsor là người cấp vốn và phê duyệt cấp cao, còn PM là người trực tiếp lập kế hoạch và điều hành thực hiện.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1040,
    questionText: 'Từ viết tắt PMI của tổ chức quốc tế ban hành cuốn tiêu chuẩn PMBOK Guide trong lĩnh vực quản lý dự án có nghĩa đầy đủ là gì?',
    options: [
      'Project Management Institute (Viện Quản lý Dự án).',
      'Program Maintenance International (Tổ chức Bảo trì Chương trình Quốc tế).',
      'Product Marketing Integration (Hiệp hội Tích hợp Tiếp thị Sản phẩm).',
      'Personal Monitoring Index (Chỉ số Giám sát Cá nhân).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 & PMBOK® Guide):
PMI là viết tắt của Project Management Institute (Viện Quản lý Dự án quốc tế, thành lập năm 1969 tại Hoa Kỳ), đơn vị phát hành chuẩn PMBOK® Guide và chứng chỉ PMP danh giá.
✅ Giải thích đáp án đúng: Project Management Institute.
⚠️ Lưu ý bẫy thi: Phân biệt PMI (tổ chức ban hành) với PMBOK (Project Management Body of Knowledge - tài liệu khung kiến thức) và PMP (Project Management Professional - chứng chỉ hành nghề).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1035,
    questionText: 'Từ viết tắt PMBOK trong tên giáo trình tham khảo chuẩn quốc tế "A Guide to the PMBOK" là viết tắt của cụm từ tiếng Anh nào?',
    options: [
      'Project Management Body of Knowledge.',
      'Project Monitoring Board of Organization.',
      'Program Method Book of Engineering.',
      'Process Model Base of Operations.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Giáo trình PMBOK® Guide - PMI):
PMBOK là viết tắt của "Project Management Body of Knowledge" (Hệ thống tri thức về Quản lý dự án).
✅ Giải thích đáp án đúng: Project Management Body of Knowledge.
⚠️ Lưu ý bẫy thi: Chữ B trong PMBOK là "Body" (hệ thống/kho tàng tri thức), rất nhiều thí sinh đi thi hay bị bẫy nhầm thành chữ "Book" hoặc "Board".`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1030,
    questionText: 'Trong khung 9 lĩnh vực kiến thức quản lý dự án truyền thống, lĩnh vực nào chuyên trách việc xác định và kiểm soát toàn bộ những công việc cần làm (và không làm) của dự án?',
    options: [
      'Quản lý phạm vi dự án (Project Scope Management).',
      'Quản lý mua sắm dự án (Project Procurement Management).',
      'Quản lý truyền thông dự án (Project Communications Management).',
      'Quản lý nguồn nhân lực dự án (Project Human Resource Management).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 & Slide 3 - Project Scope Management):
Quản lý phạm vi dự án (Project Scope Management) bao gồm các quy trình đảm bảo dự án bao hàm đầy đủ tất cả các công việc cần thiết, và CHỈ những công việc cần thiết đó, để hoàn thành dự án thành công.
✅ Giải thích đáp án đúng: Quản lý phạm vi dự án (Project Scope Management).
⚠️ Lưu ý bẫy thi: Quản lý mua sắm lo hợp đồng nhà thầu ngoài; quản lý phạm vi lo ranh giới In-Scope / Out-of-Scope và WBS.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1025,
    questionText: 'Lĩnh vực kiến thức nào trong quản lý dự án chịu trách nhiệm lập dự toán, phân bổ ngân sách và kiểm soát chi tiêu để dự án hoàn thành trong hạn mức tài chính được duyệt?',
    options: [
      'Quản lý chi phí dự án (Project Cost Management).',
      'Quản lý chất lượng dự án (Project Quality Management).',
      'Quản lý truyền thông dự án (Project Communications Management).',
      'Quản lý thời gian dự án (Project Time Management).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 & Slide 3 - Project Cost Management):
Quản lý chi phí dự án bao gồm lập kế hoạch chi phí, ước tính chi phí, xác định ngân sách (Cost Baseline) và kiểm soát chi phí (EVM) nhằm hoàn tất dự án trong ngân sách phê duyệt.
✅ Giải thích đáp án đúng: Quản lý chi phí dự án (Project Cost Management).
⚠️ Lưu ý bẫy thi: Thời gian lo tiến độ lịch trình, còn hạn mức tài chính/ngân sách thuộc Quản lý chi phí.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1020,
    questionText: 'Lĩnh vực kiến thức nào trong quản lý dự án tập trung vào việc mua hoặc thuê sản phẩm, dịch vụ, kết quả từ các nhà cung cấp và nhà thầu bên ngoài tổ chức?',
    options: [
      'Quản lý mua sắm dự án (Project Procurement Management).',
      'Quản lý phạm vi dự án (Project Scope Management).',
      'Quản lý thời gian dự án (Project Time Management).',
      'Quản lý tích hợp dự án (Project Integration Management).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 & Slide 3 - Project Procurement Management):
Quản lý mua sắm dự án (Procurement Management) bao gồm phân tích tự làm hay đi mua (Make-or-Buy), mời thầu (RFP/RFQ), chọn nhà thầu, ký kết, quản lý và đóng hợp đồng với đối tác bên ngoài.
✅ Giải thích đáp án đúng: Quản lý mua sắm dự án (Project Procurement Management).
⚠️ Lưu ý bẫy thi: Ghi nhớ thuật ngữ tiếng Anh "Procurement" = Mua sắm / Đấu thầu và quản lý hợp đồng nhà cung cấp.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1015,
    questionText: 'Công trình cổ đại nào sau đây thường được bài giảng nhắc tới như minh chứng lịch sử cho thấy hoạt động tổ chức và quản lý dự án quy mô lớn đã xuất hiện từ hàng nghìn năm trước?',
    options: [
      'Kim tự tháp Ai Cập và Vạn lý trường thành.',
      'Trạm vũ trụ quốc tế ISS và mạng Internet toàn cầu.',
      'Máy tính điện tử ENIAC và hệ điều hành UNIX.',
      'Tàu con thoi Apollo 11 và vệ tinh GPS hiện đại.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 - Lịch sử Quản lý dự án):
Mở đầu phần lịch sử QLDA, bài giảng nêu ví dụ về Kim tự tháp Ai Cập và Vạn lý trường thành — những siêu dự án cổ đại huy động hàng chục vạn nhân công, vật tư và điều phối hậu cần phức tạp suốt nhiều năm.
✅ Giải thích đáp án đúng: Kim tự tháp Ai Cập và Vạn lý trường thành là hai biểu tượng lịch sử QLDA cổ đại trong slide.
⚠️ Lưu ý bẫy thi: Dù thực hành dự án có từ thời cổ đại, QLDA hiện đại với tư cách ngành khoa học công cụ (Gantt, PERT, CPM) mới định hình rõ từ thế kỷ XX.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1010,
    questionText: 'Theo khảo sát PMI (2018) trong bài giảng Chương 1, có bao nhiêu phần trăm tổ chức sử dụng nguồn nhân lực hợp đồng hoặc thuê ngoài (outsource) trong các dự án của mình?',
    options: [
      '68%.',
      '12%.',
      '18%.',
      '21%.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 - Thống kê PMI 2018):
Trong 5 chỉ số PMI 2018 trên slide trang 9, có tới 68% tổ chức cho biết họ sử dụng nguồn lực thuê ngoài / nhân sự hợp đồng (outsourced or contract project managers/resources), cho thấy tầm quan trọng của quản lý mua sắm và hợp đồng trong CNTT.
✅ Giải thích đáp án đúng: 68% là con số chính xác trong thống kê PMI trên slide.
⚠️ Lưu ý bẫy thi: Phân biệt 68% (tỷ lệ tổ chức dùng outsource) với 12%, 18%, 21% (các tỷ lệ trong biểu đồ lý do thất bại dự án ở trang 6).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1005,
    questionText: 'Thuộc tính "Tính tạm thời" (Temporary) của một dự án được hiểu đúng nhất theo nghĩa nào sau đây?',
    options: [
      'Dự án luôn có thời điểm bắt đầu và thời điểm kết thúc xác định rõ ràng.',
      'Sản phẩm do dự án tạo ra bắt buộc phải ngừng sử dụng ngay sau một tuần bàn giao.',
      'Mọi dự án đều chỉ được phép kéo dài tối đa không quá 30 ngày làm việc.',
      'Nhân sự tham gia dự án đều là lao động thử việc không ký hợp đồng lao động.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 & PMBOK - Temporary endeavor):
"Tính tạm thời" chỉ áp dụng cho bản thân quá trình thực hiện dự án (có ngày khởi đầu và ngày đóng dự án cụ thể, không kéo dài vô tận).
✅ Giải thích đáp án đúng: Dự án có điểm bắt đầu và kết thúc xác định.
⚠️ Lưu ý bẫy thi: Một dự án có thể kéo dài nhiều năm, và kết quả/sản phẩm của dự án (như hệ thống ERP, cầu đường, cổng thông tin) được vận hành lâu dài nhiều năm sau khi dự án đã đóng.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1000,
    questionText: 'Khi dự án gặp sự cố trễ tiến độ, người Quản lý dự án theo phong cách "Chủ động" (Proactive) sẽ hành động như thế nào?',
    options: [
      'Phân tích sớm nguyên nhân trên đường găng, đề xuất điều chỉnh và trao đổi minh bạch với các bên.',
      'Chờ đến đúng ngày bàn giao cuối cùng mới thông báo cho khách hàng biết dự án chưa hoàn thành.',
      'Đổ lỗi hoàn toàn cho bộ phận kiểm thử để né tránh trách nhiệm cá nhân trước ban giám đốc.',
      'Tự ý xóa bớt các yêu cầu khó trong tài liệu đặc tả mà không thông báo cho khách hàng hay nhà tài trợ.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 - Quản lý dự án Chủ động vs Thụ động):
Phong cách quản lý chủ động (tích cực) thể hiện qua việc theo dõi sát các dấu hiệu cảnh báo sớm, phân tích nguyên nhân, chuẩn bị phương án dự phòng và truyền thông minh bạch để làm chủ tình hình.
✅ Giải thích đáp án đúng: Chủ động phân tích nguyên nhân, lập phương án khắc phục và truyền thông sớm.
⚠️ Lưu ý bẫy thi: Giấu tin xấu đến phút chót, đổ lỗi hay tự ý cắt tính năng ngầm đều là biểu hiện quản lý yếu kém và vi phạm đạo đức nghề nghiệp PMI.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 995,
    questionText: 'Nhóm quy trình nào trong 5 nhóm quy trình quản lý dự án có nhiệm vụ chính thức công nhận sự tồn tại của một dự án mới và bổ nhiệm người Quản lý dự án?',
    options: [
      'Nhóm quy trình Khởi tạo (Initiating).',
      'Nhóm quy trình Thực thi (Executing).',
      'Nhóm quy trình Giám sát và Kiểm soát (Monitoring & Controlling).',
      'Nhóm quy trình Kết thúc (Closing).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 & Slide 2 - Initiating Process Group):
Nhóm quy trình Khởi tạo (Initiating) định nghĩa một dự án mới (hoặc một giai đoạn mới), phê duyệt Điều lệ dự án (Project Charter), nhận diện các bên liên quan ban đầu và trao thẩm quyền chính thức cho PM.
✅ Giải thích đáp án đúng: Nhóm quy trình Khởi tạo (Initiating).
⚠️ Lưu ý bẫy thi: Bổ nhiệm PM phải diễn ra ngay ở giai đoạn Khởi tạo (càng sớm càng tốt, lý tưởng nhất là khi lập Project Charter) chứ không đợi đến lúc Thực thi.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 990,
    questionText: 'Trong các lĩnh vực kiến thức quản lý dự án, lĩnh vực nào chịu trách nhiệm nhận diện, phân tích xác suất – mức độ ảnh hưởng và lập phương án ứng phó với các biến cố bất định của dự án?',
    options: [
      'Quản lý rủi ro dự án (Project Risk Management).',
      'Quản lý thời gian dự án (Project Time Management).',
      'Quản lý mua sắm dự án (Project Procurement Management).',
      'Quản lý truyền thông dự án (Project Communications Management).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 & Slide 3 - Project Risk Management):
Quản lý rủi ro dự án bao gồm lập kế hoạch quản lý rủi ro, nhận diện rủi ro, phân tích định tính/định lượng, lập kế hoạch ứng phó và theo dõi rủi ro nhằm giảm thiểu nguy cơ tiêu cực và tận dụng cơ hội tích cực.
✅ Giải thích đáp án đúng: Quản lý rủi ro dự án (Project Risk Management).
⚠️ Lưu ý bẫy thi: Từ khóa "biến cố bất định", "xác suất và mức độ tác động" luôn gắn liền với Risk Management.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 985,
    questionText: 'Chứng chỉ hành nghề quốc tế uy tín bậc nhất thế giới dành cho các nhà Quản lý dự án chuyên nghiệp do tổ chức PMI cấp có tên viết tắt là gì?',
    options: [
      'PMP (Project Management Professional).',
      'CCNA (Cisco Certified Network Associate).',
      'ISTQB (International Software Testing Qualifications Board).',
      'AWS SAA (AWS Certified Solutions Architect Associate).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 & Chuẩn nghề nghiệp PMI):
PMP (Project Management Professional) là chứng chỉ quản lý dự án chuyên nghiệp toàn cầu do Viện Quản lý Dự án PMI cấp, dựa trên bộ chuẩn PMBOK® Guide và Quy tắc đạo đức nghề nghiệp PMI.
✅ Giải thích đáp án đúng: PMP (Project Management Professional).
⚠️ Lưu ý bẫy thi: CCNA là chứng chỉ mạng, ISTQB là chứng chỉ kiểm thử phần mềm, AWS SAA là chứng chỉ kiến trúc điện toán đám mây.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 980,
    questionText: 'Nhóm quy trình nào là chặng cuối cùng trong vòng đời quản lý dự án nhằm bàn giao sản phẩm hoàn chỉnh, nghiệm thu chính thức, giải phóng nguồn lực và lưu trữ bài học kinh nghiệm?',
    options: [
      'Nhóm quy trình Kết thúc (Closing).',
      'Nhóm quy trình Khởi tạo (Initiating).',
      'Nhóm quy trình Lập kế hoạch (Planning).',
      'Nhóm quy trình Triển khai (Executing).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức cốt lõi (Slide 1 & Slide 5 - Closing Process Group):
Nhóm quy trình Kết thúc (Closing) hoàn tất chính thức mọi hoạt động của dự án hoặc giai đoạn: lấy chữ ký nghiệm thu từ khách hàng, đóng hợp đồng, giải phóng đội ngũ và đúc kết hồ sơ Lessons Learned.
✅ Giải thích đáp án đúng: Nhóm quy trình Kết thúc (Closing).
⚠️ Lưu ý bẫy thi: Một dự án chỉ thực sự hoàn tất về mặt quản trị khi hoàn thành đầy đủ thủ tục Closing, kể cả trường hợp dự án bị dừng sớm.`
  }
];
