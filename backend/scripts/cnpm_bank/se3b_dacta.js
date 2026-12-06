// Chuyên đề SE3B: Kỹ thuật đặc tả yêu cầu (Bám sát 100% Slide SE3b-Dac_ta_yeu_cau.pdf - TS. Lê Thị Mỹ Hạnh)
module.exports = [
  // ==================== HARD ====================
  {
    difficulty: 'hard',
    difficultyRating: 1660,
    questionText: 'Theo các nguyên tắc biểu diễn Mô hình luồng dữ liệu (DFD) trong bài giảng Kỹ thuật đặc tả, kết nối trực tiếp nào sau đây là HỢP LỆ?',
    options: [
      'Luồng dữ liệu kết nối trực tiếp từ Thực thể ngoài vào thẳng Kho dữ liệu nội bộ.',
      'Luồng dữ liệu kết nối trực tiếp giữa hai Kho dữ liệu lưu trữ khác nhau.',
      'Luồng dữ liệu kết nối trực tiếp từ một Quá trình xử lý vào Kho dữ liệu.',
      'Luồng dữ liệu kết nối trực tiếp giữa hai Thực thể ngoài không qua hệ thống.'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức giáo trình (Slide Nguyên tắc vẽ DFD - SE3b, trang 23):
4 nguyên tắc bắt buộc khi xây dựng biểu đồ luồng dữ liệu (DFD):
1. Mỗi tiến trình/quá trình xử lý phải có ít nhất một luồng dữ liệu vào và một luồng dữ liệu ra.
2. CẤM kết nối trực tiếp giữa: Tác nhân (Thực thể ngoài) – Tác nhân; Tác nhân – Kho dữ liệu; Kho dữ liệu – Kho dữ liệu (mọi trao đổi dữ liệu bắt buộc phải đi qua một Quá trình xử lý!).
3. Một luồng dữ liệu từ quá trình đi ra không được quay trở lại đúng nơi vừa xuất phát.
4. Khi phân rã (làm mịn) mức dưới phải bảo toàn đầy đủ các luồng dữ liệu vào/ra ở mức trước.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1645,
    questionText: 'Trong kỹ thuật đặc tả hình thức bằng Kiểu trừu tượng (Abstract Data Type - ADT) theo bài giảng SE3b, phát biểu nào sau đây là ĐÚNG về quy ước cú pháp?',
    options: [
      'Từ khóa axioms dùng để khai báo danh sách các kiểu dữ liệu cơ sở được kế thừa từ thư viện ngoài.',
      'Hằng số được khai báo như phép toán không tham số và dấu "_" chỉ ra vị trí đặt tham số.',
      'Từ khóa sort dùng để khai báo phép toán sắp xếp các phần tử dữ liệu theo thứ tự tăng dần.',
      'Mục precondition dùng để định nghĩa hệ phương trình đại số ràng buộc ngữ nghĩa giữa các phép toán.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Kiểu trừu tượng - SE3b, trang 56-65):
Cấu trúc đặc tả một Kiểu trừu tượng (ví dụ Boolean, Vector, Circle trong slide) gồm các từ khóa chuẩn:
- sort: đặt tên kiểu dữ liệu trừu tượng đang định nghĩa;
- import / imports: khai báo các kiểu dữ liệu đã có được sử dụng (như Real, Integer, Boolean);
- operations: khai báo chữ ký các phép toán; trong đó hằng số là thao tác không có tham số (ví dụ true : -> Boolean), và dấu gạch dưới "_" đánh dấu vị trí đặt tham số cho toán tử tiền tố/trung tố (ví dụ "_ + _ : Vector, Vector -> Vector");
- precondition (is-defined-ifonlyif): điều kiện xác định của phép toán bộ phận;
- axioms (with ...): hệ các tiên đề/phương trình đại số định nghĩa ngữ nghĩa.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1630,
    questionText: 'Trong mô hình Mạng Petri (Petri Net), điều kiện cần và đủ để một chuyển tiếp (transition) ở trạng thái "vượt qua được" (enabled / có thể kích hoạt) và quy tắc cập nhật thẻ sau khi vượt qua là gì?',
    options: [
      'Ít nhất một nút vào chứa thẻ; khi vượt qua sẽ giữ nguyên số thẻ ở nút vào và đặt thêm 1 thẻ vào mỗi nút ra.',
      'Mọi nút vào đều có ít nhất một thẻ; khi vượt qua sẽ bớt 1 thẻ ở mỗi nút vào và thêm 1 thẻ vào mỗi nút ra.',
      'Mọi nút vào có thẻ đồng thời mọi nút ra đang rỗng; khi vượt qua sẽ dồn toàn bộ thẻ từ các nút vào sang nút ra.',
      'Tổng số thẻ ở các nút vào lớn hơn số nút ra; khi vượt qua sẽ bảo toàn tổng số thẻ không đổi trên toàn mạng.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Mạng Petri - SE3b, trang 66-74):
Mạng Petri (Carl Adam Petri, 1962) gồm 4 thành phần: nút/vị trí (O), chuyển tiếp (□), cung có hướng (→) và thẻ/token (●).
- Quy tắc kích hoạt: Một chuyển tiếp t vượt qua được khi và chỉ khi MỌI nút vào của t đều chứa ít nhất 1 thẻ (với cung trọng số 1).
- Khi t vượt qua (nổ): lấy bớt 1 thẻ ở TẤT CẢ các nút vào của t và đặt thêm 1 thẻ vào TẤT CẢ các nút ra của t (lưu ý: tổng số thẻ của mạng không nhất thiết bảo toàn nếu số nút vào khác số nút ra!).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1615,
    questionText: 'Tại sao Máy trạng thái hữu hạn (FSM) gặp hạn chế lớn khi đặc tả các hệ thống không đồng bộ, phân tán hoặc có nhiều tiến trình hoạt động song song, và kỹ thuật nào trong bài giảng khắc phục tốt hạn chế này?',
    options: [
      'FSM không biểu diễn được sự kiện kích hoạt chuyển trạng thái hệ thống; khắc phục bằng Sơ đồ phân rã chức năng FDD.',
      'FSM chỉ biểu diễn trạng thái toàn cục tuần tự nên khó mô tả đồng bộ, cạnh tranh; khắc phục bằng Mạng Petri.',
      'FSM thiếu định nghĩa toán học chặt chẽ cho hàm chuyển tiếp trạng thái; khắc phục bằng Từ điển dữ liệu ký pháp BNF.',
      'FSM không hỗ trợ phân tích hành vi điều khiển theo sự kiện thời gian thực; khắc phục bằng Mô hình thực thể ERD.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Máy trạng thái hữu hạn & Mạng Petri - SE3b, trang 43-47 & 66):
Slide 47 chỉ rõ nhược điểm của Máy trạng thái hữu hạn (S, I, T: S x I -> S): không thích hợp cho các hệ thống không đồng bộ, song song hoặc có sự cạnh tranh tài nguyên. Slide 66 giới thiệu Mạng Petri chính là mô hình toán học hình thức chuyên trị các hệ thống không đồng bộ, hoạt động đồng thời và phân tán.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1600,
    questionText: 'Trong Từ điển dữ liệu (Data Dictionary), dòng định nghĩa ký pháp: KhachHang = HoTen + (SoDienThoai) + {DonHang} + [CaNhan | DoanhNghiep] có ý nghĩa chính xác là gì?',
    options: [
      'Gồm HoTen, lặp lại SoDienThoai nhiều lần, tùy chọn DonHang và đồng thời mang cả hai giá trị CaNhan, DoanhNghiep.',
      'Gồm HoTen kết hợp tùy chọn SoDienThoai, lặp từ 0 lần trở lên DonHang và chọn một trong hai CaNhan hoặc DoanhNghiep.',
      'Gồm HoTen kết hợp bắt buộc SoDienThoai, tối đa một phần tử DonHang và tùy chọn thêm nhãn CaNhan hoặc DoanhNghiep.',
      'Gồm HoTen, phần chú thích SoDienThoai, tập hợp rỗng DonHang và danh sách mảng hai chiều CaNhan, DoanhNghiep.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Từ điển dữ liệu - Các ký pháp - SE3b, trang 31-33):
Bảng ký hiệu chuẩn trong Từ điển dữ liệu (BNF mở rộng):
- "=" : được định nghĩa là / bao gồm
- "+" : nối kết (và)
- "( ... )" : tùy chọn (optional — có thể có hoặc không)
- "{ ... }" : lặp lại (iteration — lặp 0, 1 hoặc nhiều lần)
- "[ A | B ]" : lựa chọn một trong các phương án (selection — chọn A hoặc B)
- "* ... *" : lời chú thích.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1585,
    questionText: 'Khi phân rã (làm mịn) một quá trình xử lý từ DFD mức 0 xuống DFD mức 1, nguyên tắc "bảo toàn" (balancing) yêu cầu điều gì?',
    options: [
      'Tổng số quá trình con ở mức 1 phải bằng đúng tổng số luồng dữ liệu đi vào quá trình cha ở mức 0.',
      'Mọi luồng dữ liệu vào và ra của quá trình cha ở mức 0 phải được bảo toàn khớp với tổng thể biểu đồ mức 1.',
      'Tất cả các kho dữ liệu nội bộ xuất hiện ở mức 1 bắt buộc phải được đưa ngược lên sơ đồ ngữ cảnh mức 0.',
      'Mỗi quá trình con sau khi phân rã ở mức 1 chỉ được phép nối với duy nhất một thực thể ngoài từ mức 0.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Nguyên tắc DFD - SE3b, trang 22-23):
Nguyên tắc làm mịn (phân rã theo mức) trong DFD yêu cầu "bảo toàn các yếu tố ở mức trước": tổng hợp các luồng dữ liệu vào và ra của biểu đồ chi tiết mức dưới phải khớp hoàn toàn (cân bằng) với các luồng dữ liệu vào/ra của quá trình cha ở mức trên.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1570,
    questionText: 'Theo bài giảng SE3b, hoạt động đặc tả xuất hiện ở ba giai đoạn khác nhau nhằm làm cầu nối giao tiếp giữa những cặp đối tượng tương ứng nào?',
    options: [
      'Đặc tả yêu cầu (người dùng & người thiết kế); Đặc tả kiến trúc (người thiết kế & người cài đặt); Đặc tả mô-đun (người cài đặt & người dùng mô-đun).',
      'Đặc tả yêu cầu (khách hàng & người quản lý); Đặc tả kiến trúc (người dùng & người kiểm thử); Đặc tả mô-đun (người thiết kế & nhân viên vận hành).',
      'Đặc tả yêu cầu (phân tích viên & kiểm thử viên); Đặc tả kiến trúc (khách hàng & lập trình viên); Đặc tả mô-đun (hai nhóm kiểm thử độc lập).',
      'Đặc tả yêu cầu (nhà tài trợ & ban giám đốc); Đặc tả kiến trúc (kiến trúc sư & khách hàng); Đặc tả mô-đun (lập trình viên & người dùng cuối).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Đặc tả ở các pha - SE3b, trang 4-6):
Giáo trình phân định rất rõ 3 cấp độ đặc tả trong vòng đời phần mềm:
1. Đặc tả yêu cầu: giao tiếp giữa người sử dụng tương lai (khách hàng) và người thiết kế.
2. Đặc tả kiến trúc hệ thống: giao tiếp giữa người thiết kế kiến trúc và người cài đặt.
3. Đặc tả mô-đun: giao tiếp giữa người cài đặt thân mô-đun và người sử dụng mô-đun đó (qua giao diện mô-đun).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1555,
    questionText: 'Khi sử dụng kỹ thuật "Làm bản mẫu trong phân tích" (Prototyping in Analysis), phát biểu nào sau đây là hạn chế ĐÚNG được cảnh báo trong bài giảng Kỹ thuật đặc tả?',
    options: [
      'Bản mẫu làm giảm khả năng phát hiện sớm rủi ro hiểu sai nghiệp vụ giữa phân tích viên và người dùng cuối.',
      'Yêu cầu phi chức năng khó thể hiện đầy đủ, tăng chi phí đầu và nếu yêu cầu đổi quá nhanh bản mẫu dễ vô nghĩa.',
      'Người sử dụng cuối không thể trực tiếp đánh giá bản mẫu mà phải thông qua đội ngũ kiểm thử hộp trắng.',
      'Bản mẫu luôn áp đặt cấu trúc mô-đun quá chặt chẽ khiến hệ thống khó điều chỉnh giao diện ở bước sau.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Làm bản mẫu trong phân tích - SE3b, trang 35-38):
- Ưu điểm: là kỹ thuật tránh rủi ro hiệu quả, giúp người dùng trực tiếp đánh giá (bước 5 là bước rất quan trọng).
- 4 nhược điểm nêu rõ trên slide 38: (1) Yêu cầu phi chức năng không thể hiện đầy đủ; (2) Tăng chi phí ban đầu; (3) Nếu yêu cầu thay đổi quá nhanh làm bản mẫu trở nên vô nghĩa; (4) Tính cấu trúc không cao nên khó bảo trì nếu giữ lại làm sản phẩm thật.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1535,
    questionText: 'Xét đặc tả hàm tìm vị trí phần tử bằng Điều kiện trước / Điều kiện sau (Pre/Post-condition) trên mảng A[1..n] để tìm chỉ số k sao cho A[k] = x. Nếu điều kiện trước cho phép mảng A bất kỳ chưa chắc chứa x, điều kiện sau (Post-condition) đầy đủ phải biểu diễn như thế nào?',
    options: [
      'Chỉ cần nêu mệnh đề tìm thấy vị trí hợp lệ duy nhất: tồn tại chỉ số k thuộc 1..n sao cho phần tử A[k] = x.',
      'Hoặc tìm được k thuộc 1..n thỏa A[k] = x, hoặc mọi i thuộc 1..n đều có A[i] <> x và trả về giá trị báo vắng mặt.',
      'Bổ sung thêm ràng buộc yêu cầu mảng đầu vào A[1..n] bắt buộc phải được sắp xếp tăng dần trước khi trả về chỉ số k.',
      'Trình bày cụ thể cấu trúc vòng lặp duyệt tuần tự biến đếm i chạy từ 1 đến n để đối chiếu từng phần tử A[i] với x.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Điều kiện trước/sau - SE3b, trang 48-55):
Đặc tả bằng Pre/Post-condition là đặc tả mô tả (descriptive - nêu mối quan hệ logic giữa đầu vào và đầu ra bằng lượng từ với mọi ∀, tồn tại ∃ chứ KHÔNG viết vòng lặp thuật toán). Nếu Pre-condition chỉ là n >= 1 (chưa đảm bảo x có trong A), Post-condition bắt buộc phải bao quát cả 2 trường hợp loại trừ nhau: ((1 <= k <= n) ∧ (A[k] = x)) ∨ ((∀i ∈ [1..n], A[i] ≠ x) ∧ (k = 0)).`
  },

  // ==================== MEDIUM ====================
  {
    difficulty: 'medium',
    difficultyRating: 1380,
    questionText: 'Các công cụ mô hình hóa như Sơ đồ luồng dữ liệu (DFD), Mô hình thực thể - quan hệ (ERD) hay Sơ đồ Use Case thuộc nhóm kỹ thuật đặc tả nào?',
    options: [
      'Đặc tả hình thức (Formal specification).',
      'Đặc tả phi hình thức (Informal specification).',
      'Đặc tả nửa hình thức (Semi-formal specification).',
      'Đặc tả hướng mô hình đại số (Algebraic specification).'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 13-3-2026.docx & Slide SE3b trang 10-12, 77):
- Phi hình thức (Informal): ngôn ngữ tự nhiên thuần túy (dễ hiểu với khách hàng nhưng dễ nhập nhằng).
- Nửa hình thức / Bán hình thức (Semi-formal): ERD, DFD, FDD, UML (có ký pháp đồ họa và quy tắc cú pháp rõ ràng, trực quan, vừa đủ chặt chẽ).
- Hình thức (Formal): FSM, Mạng Petri, Pre/Post-condition, Kiểu trừu tượng ADT, ngôn ngữ Z (cú pháp & ngữ nghĩa toán học chặt chẽ tuyệt đối).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1365,
    questionText: 'Kỹ thuật đặc tả hình thức (Formal Specification) sử dụng ký pháp toán học chặt chẽ phù hợp nhất với loại dự án phần mềm nào?',
    options: [
      'Website giới thiệu thông tin sự kiện truyền thông vận hành ngắn hạn với nội dung tĩnh.',
      'Phần mềm quản lý bán lẻ quy mô cửa hàng nhỏ với các thao tác nhập xuất đơn giản.',
      'Hệ thống đòi hỏi độ an toàn và tin cậy cực cao như y tế, hàng không hoặc hạt nhân.',
      'Ứng dụng thử nghiệm ý tưởng giao diện người dùng cần thay đổi mẫu hàng ngày.'
    ],
    correctAnswerIndex: 2,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 13-3-2026.docx & Slide SE3b trang 75-77):
Đặc tả hình thức loại bỏ triệt để sự nhập nhằng và cho phép chứng minh/kiểm chứng toán học tính đúng đắn, rất cần thiết cho các hệ thống an toàn sinh mạng hoặc tài sản lớn (y tế, hàng không, quân sự).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1350,
    questionText: 'Theo bài giảng SE3b, bốn mục đích chính giải thích "Tại sao phải đặc tả?" trong Công nghệ phần mềm bao gồm những yếu tố nào?',
    options: [
      'Làm hợp đồng, làm cơ sở hợp thức hóa, làm phương tiện trao đổi và phục vụ tái sử dụng.',
      'Làm hồ sơ đấu thầu, tính định mức lương, tự động sinh mã máy và tối ưu hóa phần cứng.',
      'Đóng gói dữ liệu nội bộ, kế thừa cấu trúc lớp, đa hình giao diện và trừu tượng hóa thủ tục.',
      'Loại bỏ bước kiểm thử hệ thống, thay thế tài liệu thiết kế và rút ngắn thời gian biên dịch.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Tại sao phải đặc tả? - SE3b, trang 7-9):
Slide 7-9 nêu rõ 4 vai trò cốt lõi của đặc tả: (1) Hợp đồng (giữa khách hàng và người phát triển, hoặc giữa người dùng mô-đun và người viết mô-đun), (2) Hợp thức hóa (đối chiếu kiểm tra sản phẩm), (3) Trao đổi (phương tiện giao tiếp giữa các thành viên), và (4) Tái sử dụng (hiểu mô-đun để dùng lại mà không cần đọc mã nguồn bên trong).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1335,
    questionText: 'Vai trò chính của Sơ đồ phân rã chức năng (FDD - Functional Decomposition Diagram) trong phân tích hệ thống là gì?',
    options: [
      'Mô tả trình tự thời gian các thông điệp trao đổi giữa các đối tượng và luồng dữ liệu qua các kho lưu trữ.',
      'Xác định phạm vi hệ thống, phân hoạch chức năng thành cây phân cấp và làm nền tảng cho thiết kế kiến trúc.',
      'Biểu diễn các tập thực thể dữ liệu, thuộc tính khóa định danh cùng bản số liên kết giữa các bảng quan hệ.',
      'Đặc tả hành vi chuyển đổi trạng thái của hệ thống thời gian thực dưới tác động của các sự kiện bên ngoài.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Sơ đồ phân rã chức năng FDD - SE3b, trang 14-16):
FDD chia nhỏ chức năng tổng thể của hệ thống theo hình cây phân cấp từ trên xuống, giúp xác định rõ phạm vi bài toán, phân hoạch chức năng dễ hiểu cho cả khách hàng và làm nền tảng ban đầu cho thiết kế kiến trúc (lưu ý: FDD chưa thể hiện luồng dữ liệu luân chuyển giữa các chức năng — việc đó do DFD đảm nhận).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1320,
    questionText: 'Ba phương pháp ký pháp kinh điển thường dùng để biểu diễn Sơ đồ luồng dữ liệu (DFD) được giới thiệu trong bài giảng SE3b là gì?',
    options: [
      'Gane-Sarson, DeMarco-Yourdon và Merise.',
      'Booch, Rumbaugh (OMT) và Jacobson (OOSE).',
      'Chen, Crow-Foot (Martin) và chuẩn IDEF1X.',
      'Kruchten (4+1), Shneiderman và Boehm.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Mô hình luồng dữ liệu DFD - SE3b, trang 18-19):
3 hệ ký pháp vẽ DFD kinh điển trong bài giảng gồm: Gane-Sarson, DeMarco-Yourdon và Merise (cùng biểu diễn 4 thành tố: Quá trình, Thực thể ngoài, Kho dữ liệu và Dòng dữ liệu nhưng khác hình dạng ký hiệu hình học).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1305,
    questionText: 'Trong Mô hình thực thể - quan hệ (ERD), quy tắc ánh xạ ngôn ngữ tự nhiên cơ bản nào thường dùng để nhận diện Thực thể và Mối quan hệ?',
    options: [
      'Thực thể tương ứng với động từ chỉ hành động xử lý; mối quan hệ tương ứng với tính từ mô tả ràng buộc.',
      'Thực thể tương ứng với danh từ có thuộc tính định danh; mối quan hệ tương ứng với động từ liên kết thực thể.',
      'Thực thể tương ứng với luồng thông tin di chuyển; mối quan hệ tương ứng với kho lưu trữ dữ liệu tĩnh.',
      'Thực thể tương ứng với sự kiện kích hoạt bên ngoài; mối quan hệ tương ứng với trạng thái dừng của hệ thống.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Mô hình thực thể quan hệ ERD - SE3b, trang 25-29):
ERD mô hình hóa dữ liệu ở mức quan niệm gồm: Thực thể (danh từ quản lý thông tin có khóa định danh, vd: SinhVien, MonHoc), Quan hệ (động từ nối các thực thể kèm bản số 1-1, 1-n, n-n, vd: Đăng ký), Thuộc tính và quan hệ Kế thừa.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1290,
    questionText: 'Theo bài giảng Kỹ thuật đặc tả, một mục mô tả đầy đủ trong Từ điển dữ liệu (Data Dictionary) thường bao gồm sáu khoản mục thông tin nào?',
    options: [
      'Tên dữ liệu, Bí danh (Alias), Vị trí xuất hiện, Cách thức sử dụng, Ký pháp cấu trúc và Định dạng (Format).',
      'Tên thủ tục, Kiểu trả về, Danh sách tham số hình thức, Biến cục bộ, Tiền điều kiện và Hậu điều kiện.',
      'Tên thực thể, Khóa ngoại tham chiếu, Chỉ mục vật lý, Không gian bảng, Quyền truy cập và Chuẩn hóa 3NF.',
      'Mã yêu cầu, Mức độ ưu tiên, Người đề xuất, Trạng thái thẩm định, Ca kiểm thử liên kết và Phiên bản phát hành.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Từ điển dữ liệu - SE3b, trang 30):
Từ điển dữ liệu giải thích chi tiết mọi phần tử dữ liệu xuất hiện trên DFD/ERD thông qua 6 khoản mục: (1) Tên dữ liệu, (2) Bí danh (tên gọi khác), (3) Vị trí (xuất hiện ở quá trình/luồng nào), (4) Cách thức sử dụng, (5) Ký pháp mô tả cấu trúc, và (6) Format (kiểu, độ dài, miền giá trị).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1275,
    questionText: 'Sáu bước thực hiện "Làm bản mẫu trong phân tích" theo bài giảng SE3b diễn ra theo trình tự nào và bước nào đóng vai trò then chốt để xác nhận yêu cầu?',
    options: [
      'Xác định yêu cầu sơ bộ → Phát triển bản mẫu đầu → Xem xét → Sửa đổi → Người dùng đánh giá (rất quan trọng) → Tinh chỉnh.',
      'Đặc tả yêu cầu đầy đủ → Thiết kế kiến trúc chuẩn → Mã hóa bản mẫu → Kiểm thử hộp trắng (rất quan trọng) → Bàn giao.',
      'Phân tích thành phần sẵn có → Điều chỉnh yêu cầu (rất quan trọng) → Thiết kế tái sử dụng → Tích hợp mẫu → Vận hành.',
      'Xác định mục tiêu vòng lặp → Chứng minh hình thức (rất quan trọng) → Cài đặt mẫu thử → Đóng băng mã nguồn → Bảo trì.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Làm bản mẫu trong phân tích - SE3b, trang 36-37):
Quy trình làm bản mẫu phân tích nhấn mạnh bước "Người dùng đánh giá" (bước 5 trên sơ đồ slide) là khâu cốt lõi nhất để phát hiện hiểu lầm giữa người phân tích và người sử dụng thực tế.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1260,
    questionText: 'Một Máy trạng thái hữu hạn (FSM) dùng trong đặc tả hành vi hệ thống được định nghĩa toán học bởi bộ các thành phần cơ bản nào?',
    options: [
      'Tập hữu hạn trạng thái S, tập sự kiện đầu vào I và hàm chuyển tiếp T: S × I → S (kèm trạng thái đầu, cuối).',
      'Tập nút vị trí P, tập chuyển tiếp T, hàm cung có hướng F và phân bố thẻ đánh dấu trạng thái ban đầu M0.',
      'Tập tên kiểu dữ liệu sort, tập chữ ký phép toán operations, điều kiện xác định và hệ phương trình tiên đề axioms.',
      'Tập quá trình biến đổi P, tập kho dữ liệu tĩnh D, tập thực thể ngoài E và các luồng dữ liệu di chuyển F.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Máy trạng thái hữu hạn - SE3b, trang 40-44):
FSM mô hình hóa hành vi hệ thống điều khiển qua bộ (S, I, T) trong đó S là tập hữu hạn trạng thái, I là tập sự kiện tác động đầu vào, và T: S × I → S xác định trạng thái kế tiếp khi nhận sự kiện tại trạng thái hiện hành.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1245,
    questionText: 'Trong đặc tả bằng Điều kiện trước và Điều kiện sau (Pre/Post-condition) cho một mô-đun hoặc hàm, ý nghĩa hợp đồng giữa người gọi và người cài đặt hàm được hiểu như thế nào?',
    options: [
      'Nếu người gọi thỏa mãn Điều kiện trước lúc gọi hàm, thì người cài đặt cam kết Điều kiện sau thỏa mãn khi hàm kết thúc.',
      'Người cài đặt hàm có nghĩa vụ đảm bảo Điều kiện trước luôn đúng với mọi đầu vào bất kỳ do người gọi truyền vào.',
      'Điều kiện trước mô tả trạng thái dữ liệu trả về của hàm, còn Điều kiện sau mô tả ràng buộc miền tham số đầu vào.',
      'Người gọi chịu trách nhiệm kiểm chứng Điều kiện sau trước khi gọi hàm, còn người cài đặt viết thuật toán trong Điều kiện trước.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Điều kiện trước/sau - SE3b, trang 48-52):
Đặc tả Pre/Post-condition đóng vai trò như một bản hợp đồng toán học:
- Pre-condition (Điều kiện trước): ràng buộc mà dữ liệu đầu vào phải thỏa mãn trước khi gọi hàm (nghĩa vụ của người gọi).
- Post-condition (Điều kiện sau): tính chất kết quả đầu ra được bảo đảm sau khi hàm kết thúc, với giả thiết Pre-condition đã thỏa (nghĩa vụ của người cài đặt).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1230,
    questionText: 'Khi so sánh ba nhóm kỹ thuật đặc tả (Phi hình thức, Nửa hình thức, Hình thức) ở phần tổng kết bài giảng Kỹ thuật đặc tả, nhận định nào sau đây là ĐÚNG?',
    options: [
      'Đặc tả hình thức gần gũi dễ đọc hiểu nhất đối với khách hàng phổ thông và tốn ít thời gian, kinh phí đào tạo nhất.',
      'Đặc tả phi hình thức dễ hiểu với khách hàng nhưng dễ nhập nhằng; đặc tả hình thức chính xác toán học nhưng chi phí cao.',
      'Đặc tả nửa hình thức loại bỏ triệt để mọi sự nhập nhằng ngữ nghĩa và cho phép chứng minh định lý hoàn toàn tự động.',
      'Đặc tả phi hình thức chỉ áp dụng cho thiết kế mô-đun nội bộ, còn đặc tả hình thức bắt buộc dùng cho mọi dự án nhỏ.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Slide Tổng kết so sánh các kỹ thuật đặc tả - SE3b, trang 77):
- Phi hình thức (NNTN): dễ hiểu với người dùng, chi phí thấp, nhưng nhập nhằng, khó kiểm chứng tự động.
- Nửa hình thức (DFD, ERD, UML): cân bằng tốt giữa tính trực quan giao tiếp và tính có cấu trúc.
- Hình thức (FSM, Petri, Pre/Post, ADT, Z): loại bỏ hoàn toàn nhập nhằng, chứng minh được tính nhất quán/đầy đủ, nhưng tốn kém và khách hàng khó thẩm định trực tiếp.`
  },

  // ==================== EASY ====================
  {
    difficulty: 'easy',
    difficultyRating: 1050,
    questionText: 'Bốn thành phần cơ bản cấu tạo nên một Sơ đồ luồng dữ liệu (DFD) là gì?',
    options: [
      'Quá trình xử lý (Process), Thực thể ngoài (External Entity), Kho dữ liệu (Data Store) và Dòng dữ liệu (Data Flow).',
      'Thực thể dữ liệu (Entity), Thuộc tính mô tả (Attribute), Mối quan hệ (Relationship) và Bản số liên kết (Cardinality).',
      'Nút vị trí (Place), Chuyển tiếp sự kiện (Transition), Cung định hướng (Directed Arc) và Thẻ đánh dấu (Token).',
      'Tác nhân tương tác (Actor), Ca sử dụng chức năng (Use Case), Ranh giới hệ thống (Boundary) và Quan hệ mở rộng.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Các thành tố của DFD - SE3b, trang 18-21):
Mọi sơ đồ DFD đều được tạo nên từ đúng 4 thành tố: Quá trình (biến đổi dữ liệu), Thực thể ngoài (nguồn/đích thông tin bên ngoài hệ thống), Kho dữ liệu (lưu trữ dữ liệu tĩnh) và Dòng dữ liệu (mũi tên mang thông tin di chuyển).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1020,
    questionText: 'Trong Sơ đồ ngữ cảnh (DFD mức 0 / Context Diagram), toàn bộ hệ thống phần mềm cần xây dựng được biểu diễn bằng mấy quá trình xử lý?',
    options: [
      'Một quá trình xử lý tổng quát duy nhất ở trung tâm trao đổi dữ liệu với các thực thể ngoài.',
      'Từ ba đến bảy quá trình xử lý chính nối với nhau thông qua các kho dữ liệu nội bộ của hệ thống.',
      'Chỉ bao gồm các thực thể ngoài trao đổi luồng thông tin trực tiếp mà chưa vẽ quá trình xử lý nào.',
      'Mỗi phân hệ chức năng con tương ứng với một quá trình riêng biệt kèm đầy đủ từ điển dữ liệu.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Phân mức DFD - SE3b, trang 21-22):
Biểu đồ ngữ cảnh (Context Diagram) là mức trừu tượng cao nhất của DFD, biểu diễn toàn bộ hệ thống như 1 quá trình duy nhất nhằm xác định ranh giới hệ thống và các luồng thông tin trao đổi với các tác nhân bên ngoài (chưa hiển thị các kho dữ liệu nội bộ).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 990,
    questionText: 'Phương pháp đặc tả nào sau đây KHÔNG phù hợp để mô tả yêu cầu trong giai đoạn Phân tích hệ thống?',
    options: [
      'Đặc tả các chức năng dịch vụ của hệ thống.',
      'Đặc tả thông tin bằng mô hình mức quan niệm.',
      'Đặc tả luồng thông tin bằng biểu đồ DFD.',
      'Đặc tả chi tiết thuật toán cài đặt của hàm.'
    ],
    correctAnswerIndex: 3,
    explanation: `💡 Kiến thức giáo trình (Đề kiểm tra CNPM DUT - 6-3-2026.docx):
Giai đoạn Phân tích chỉ mô tả hệ thống cần làm gì (WHAT). Đặc tả chi tiết thuật toán mô tả cách giải quyết từng bước ở mức mã lệnh (HOW), thuộc về giai đoạn Thiết kế chi tiết.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 960,
    questionText: 'Bốn thành phần đồ họa cơ bản của một Mạng Petri tiêu chuẩn gồm những gì?',
    options: [
      'Nút vị trí (hình tròn), Chuyển tiếp (hình vuông/chữ nhật), Cung có hướng (mũi tên) và Thẻ (chấm đen).',
      'Thực thể (hình chữ nhật), Quan hệ (hình thoi), Thuộc tính (hình bầu dục) và Khóa định danh (gạch chân).',
      'Quá trình xử lý (hình tròn), Thực thể ngoài (hình chữ nhật), Kho dữ liệu (hai vạch song song) và Luồng dữ liệu.',
      'Trạng thái (hình tròn), Sự kiện đầu vào (nhãn cung), Trạng thái khởi đầu (mũi tên vào) và Trạng thái kết thúc.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Mạng Petri - SE3b, trang 67-68):
Ký hiệu đồ họa chuẩn của Mạng Petri gồm: các nút / vị trí (Places - ký hiệu hình tròn O), các chuyển tiếp (Transitions - ký hiệu hình vuông/chữ nhật □), các cung có hướng nối giữa nút với chuyển tiếp (→), và các thẻ đánh dấu trạng thái (Tokens - chấm tròn đặc ● đặt trong nút).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1180,
    questionText: 'Hạn chế cơ bản của Sơ đồ phân rã chức năng (FDD) khiến phân tích viên cần kết hợp thêm Sơ đồ luồng dữ liệu (DFD) là gì?',
    options: [
      'FDD chỉ thể hiện cây phân cấp chức năng tĩnh mà chưa mô tả được dữ liệu trao đổi giữa các chức năng.',
      'FDD chỉ mô hình hóa các kho dữ liệu vật lý mà không biểu diễn được danh mục các chức năng nghiệp vụ.',
      'FDD đòi hỏi viết hệ phương trình tiên đề đại số phức tạp khiến khách hàng khó đọc hiểu và thẩm định.',
      'FDD chỉ dùng để kiểm thử hộp trắng luồng điều khiển chứ không áp dụng ở giai đoạn phân tích yêu cầu.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Sơ đồ phân rã chức năng FDD & DFD - SE3b, trang 16-18):
FDD cho cái nhìn phân cấp từ trên xuống rất rõ về danh mục chức năng của hệ thống, nhưng hoàn toàn chưa chỉ ra thông tin đầu vào/đầu ra và sự trao đổi dữ liệu giữa các chức năng — khía cạnh này được bổ sung trực tiếp bởi sơ đồ DFD.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1080,
    questionText: 'Khái niệm "Đặc tả" (Specification) trong Công nghệ phần mềm được định nghĩa cơ bản là gì?',
    options: [
      'Là sự mô tả chính xác, rõ ràng các dịch vụ, tính chất hoặc ràng buộc của đối tượng cần xây dựng (nhấn mạnh làm gì).',
      'Là quá trình biên dịch mã nguồn ngôn ngữ bậc cao thành tệp thực thi nhị phân chạy trực tiếp trên phần cứng.',
      'Là hoạt động theo dõi và sửa chữa các lỗi phát sinh sau khi phần mềm đã bàn giao cho khách hàng vận hành.',
      'Là bảng chấm công theo dõi số giờ làm việc thực tế hàng tuần của từng lập trình viên trong nhóm dự án.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Khái niệm đặc tả - SE3b, trang 2-3):
Đặc tả là bản mô tả chính xác, súc tích về chức năng, hành vi hoặc thuộc tính mà hệ thống/thành phần cần đạt được ("làm cái gì" - WHAT), tách biệt khỏi chi tiết cài đặt bên trong ("làm thế nào" - HOW).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1060,
    questionText: 'Cách diễn đạt yêu cầu bằng văn bản ngôn ngữ tự nhiên thông thường (như tiếng Việt, tiếng Anh) không theo ký pháp toán học thuộc loại đặc tả nào?',
    options: [
      'Đặc tả phi hình thức (Informal specification).',
      'Đặc tả hình thức đại số (Formal algebraic specification).',
      'Đặc tả mạng Petri đồng bộ (Petri net specification).',
      'Đặc tả máy trạng thái hữu hạn (FSM specification).'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Phân loại kỹ thuật đặc tả - SE3b, trang 10):
Đặc tả phi hình thức (Informal specification) sử dụng ngôn ngữ tự nhiên tự do: ưu điểm là tự nhiên, gần gũi với khách hàng và người dùng cuối, nhưng hạn chế là dễ đa nghĩa, nhập nhằng và khó kiểm tra tự động.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1040,
    questionText: 'Nhóm các công cụ nào sau đây đều thuộc nhóm Kỹ thuật đặc tả hình thức (Formal specification) dựa trên cơ sở toán học?',
    options: [
      'Máy trạng thái hữu hạn (FSM), Mạng Petri, Điều kiện trước/sau và Kiểu trừu tượng (ADT).',
      'Văn bản mô tả tự do, Phỏng vấn mở, Bảng câu hỏi khảo sát và Quan sát hiện trường.',
      'Biểu đồ thanh ngang Gantt, Sơ đồ phân rã công việc WBS và Hồ sơ biên bản họp dự án.',
      'Giao diện dòng lệnh CLI, Giao diện đồ họa GUI và Bảng hướng dẫn sử dụng cuối dự án.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Các kỹ thuật đặc tả hình thức - SE3b, trang 12 & 40-74):
Các phương pháp đặc tả hình thức trong bài giảng SE3b gồm: Máy trạng thái hữu hạn (FSM), Mạng Petri, Logic vị từ (Điều kiện trước / Điều kiện sau), Kiểu dữ liệu trừu tượng (ADT) và ngôn ngữ Z.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 1015,
    questionText: 'Trong Sơ đồ luồng dữ liệu (DFD), thành phần "Thực thể ngoài / Tác nhân" và "Kho dữ liệu" đóng vai trò gì?',
    options: [
      'Thực thể ngoài là nguồn phát hoặc đích nhận thông tin ngoài hệ thống; Kho dữ liệu là nơi lưu giữ dữ liệu tĩnh trong hệ thống.',
      'Thực thể ngoài là hàm biến đổi dữ liệu nội bộ; Kho dữ liệu là mũi tên truyền thông điệp trực tiếp giữa hai người dùng.',
      'Thực thể ngoài là biến cục bộ trong bộ nhớ đệm; Kho dữ liệu là bộ vi xử lý thực hiện các phép tính số học.',
      'Thực thể ngoài và Kho dữ liệu đều biểu diễn các điều kiện rẽ nhánh đúng/sai của thuật toán bên trong một hàm.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Các thành tố của DFD - SE3b, trang 20):
- Thực thể ngoài / Tác nhân (External entity): đối tượng nằm ngoài phạm vi phần mềm (khách hàng, phòng ban, hệ thống ngoài) gửi dữ liệu vào hoặc nhận kết quả ra.
- Kho dữ liệu (Data store): nơi lưu trữ thông tin lâu dài hoặc tạm thời để các quá trình xử lý đọc/ghi.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 995,
    questionText: 'Trong Mô hình thực thể - quan hệ (ERD), ba loại bản số liên kết (cardinality) cơ bản giữa hai thực thể bao gồm những loại nào?',
    options: [
      'Quan hệ một – một (1:1), một – nhiều (1:n) và nhiều – nhiều (n:n).',
      'Quan hệ tuần tự, quan hệ rẽ nhánh điều kiện và quan hệ lặp vô hạn.',
      'Quan hệ biên dịch tĩnh, quan hệ liên kết động và quan hệ thông dịch.',
      'Quan hệ mức ngữ cảnh, quan hệ mức đỉnh và quan hệ mức lộ trình.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Mô hình thực thể quan hệ ERD - SE3b, trang 27):
Bản số (tỷ số liên kết) trong ERD phản ánh số lượng cá thể thực thể này có thể tham gia liên kết với thực thể kia, gồm 3 dạng cơ bản: một – một (1:1), một – nhiều (1:n) và nhiều – nhiều (n:n).`
  },
  {
    difficulty: 'easy',
    difficultyRating: 975,
    questionText: 'Trong Mô hình thực thể - quan hệ (ERD), "Thuộc tính khóa" (thuộc tính định danh, thường được gạch chân) có vai trò gì?',
    options: [
      'Dùng để phân biệt duy nhất từng cá thể thực thể trong cùng một tập thực thể mà không trùng lặp.',
      'Dùng để biểu diễn thứ tự thời gian kích hoạt các chuyển tiếp sự kiện bên trong mô hình mạng Petri.',
      'Dùng để quy định định dạng phông chữ và màu sắc hiển thị của biểu mẫu trên giao diện người dùng.',
      'Dùng để ước lượng độ phức tạp đường dẫn cơ sở của các hàm xử lý truy vấn trong giai đoạn kiểm thử.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Mô hình thực thể quan hệ ERD - SE3b, trang 26):
Mỗi tập thực thể trong ERD cần có thuộc tính định danh (khóa - key attribute, ví dụ MaSV của SinhVien) mang giá trị duy nhất cho từng thực thể để nhận diện chính xác không nhầm lẫn.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 945,
    questionText: 'Mục đích chính của việc xây dựng "Từ điển dữ liệu" (Data Dictionary) đi kèm với các sơ đồ DFD và ERD là gì?',
    options: [
      'Định nghĩa tập trung, thống nhất ý nghĩa, cấu trúc và định dạng của mọi phần tử dữ liệu để tránh hiểu nhầm.',
      'Thay thế hoàn toàn cho trình biên dịch ngôn ngữ lập trình khi chuyển đổi mã nguồn sang mã máy thực thi.',
      'Tự động kiểm tra băng thông đường truyền mạng và phân tải kết nối giữa các máy chủ cơ sở dữ liệu.',
      'Ghi nhận nhật ký chấm công và phân bổ kinh phí dự phòng cho các thành viên trong nhóm phát triển.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Từ điển dữ liệu - SE3b, trang 30):
Trên sơ đồ DFD/ERD chỉ ghi tên ngắn gọn của luồng dữ liệu, kho dữ liệu hoặc thực thể; Từ điển dữ liệu là danh mục chuẩn hóa giải thích chi tiết cấu trúc, kiểu, miền giá trị và nơi sử dụng của từng tên dữ liệu đó.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 925,
    questionText: 'Trong bảng ký pháp chuẩn của Từ điển dữ liệu (BNF mở rộng), dấu cộng "+" và cặp dấu sao "* ... *" lần lượt mang ý nghĩa gì?',
    options: [
      'Dấu "+" biểu thị phép nối kết (và / bao gồm nối tiếp); cặp dấu "* ... *" dùng để ghi lời chú thích giải thích.',
      'Dấu "+" biểu thị phép lặp vô hạn lần; cặp dấu "* ... *" biểu thị lựa chọn một trong hai phương án loại trừ.',
      'Dấu "+" biểu thị thành phần tùy chọn không bắt buộc; cặp dấu "* ... *" biểu thị khóa chính của bảng dữ liệu.',
      'Cả dấu "+" và cặp dấu "* ... *" đều chỉ biểu thị phép nhân và phép cộng số học giữa hai biến kiểu số thực.'
    ],
    correctAnswerIndex: 0,
    explanation: `💡 Kiến thức giáo trình (Slide Các ký pháp Từ điển dữ liệu - SE3b, trang 31):
- "=" : được định nghĩa là;
- "+" : nối kết hai thành phần dữ liệu đi liền nhau (ví dụ HoTen = Ho + TenDem + Ten);
- "( )" : tùy chọn; "{ }" : lặp lại; "[ | ]" : lựa chọn một;
- "* ... *" : lời chú thích giải nghĩa cho phần tử dữ liệu.`
  },
  {
    difficulty: 'easy',
    difficultyRating: 905,
    questionText: 'Trong tài liệu Đặc tả yêu cầu phần mềm (SRS), loại hình đặc tả nội dung nào đóng vai trò trung tâm và được sử dụng phổ biến nhất?',
    options: [
      'Đặc tả mã nhị phân của bộ vi xử lý.',
      'Đặc tả chức năng của hệ thống.',
      'Đặc tả sơ đồ mạch điện phần cứng.',
      'Đặc tả lịch trình nghỉ lễ của dự án.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức giáo trình (Đề thi chuẩn DUT - Ảnh Đợt 2 & Slide SE3/SE3b):
Phần trọng tâm phổ biến nhất của mọi tài liệu SRS là **Đặc tả chức năng** — mô tả rõ ràng toàn bộ các chức năng, dịch vụ mà hệ thống phải thực hiện cho người dùng (bên cạnh các sơ đồ bổ trợ và ràng buộc phi chức năng).`
  }
];
