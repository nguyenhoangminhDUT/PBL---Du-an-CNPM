// Chuyên đề SE5: Kiểm thử phần mềm (Slide SE7-Software_Testing.pdf - TS. Lê Thị Mỹ Hạnh)
module.exports = [
  // ==================== HARD ====================
  {
    difficulty: 'hard',
    difficultyRating: 1710,
    questionText: 'Cho đoạn mã hàm ngôn ngữ C dưới đây:\n```c\nint compute(int a, int b, int n) {\n    int sum = 0;\n    while (n > 0) {\n        if (a > 0 && b > 0) {\n            sum += a + b;\n        } else if (a < 0) {\n            sum -= a;\n        }\n        n--;\n    }\n    return sum;\n}\n```\nTheo phương pháp Kiểm thử đường dẫn cơ sở (Basis Path Testing) của Thomas McCabe (tính mỗi điều kiện đơn trong biểu thức kết hợp `&&` là một nút vị từ riêng), Độ phức tạp chu trình `V(G)` (Cyclomatic Complexity) và số đường dẫn độc lập tuyến tính tối thiểu cần kiểm thử của hàm `compute` là bao nhiêu?',
    options: [
      'V(G) = 3 đường độc lập.',
      'V(G) = 5 đường độc lập (vì có 4 điều kiện vị từ đơn `P = 4`: `n > 0`, `a > 0`, `b > 0`, `a < 0` nên `V(G) = P + 1 = 5`).',
      'V(G) = 8 đường độc lập.',
      'V(G) = 2 đường độc lập.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Công thức vàng tính nhanh Độ phức tạp Cyclomatic \`V(G)\` của McCabe (Slide Hộp trắng - SE7):
Có 3 cách tính cho cùng một đáp số chính xác:
1. Theo nút vị từ đơn \`P\`: \`V(G) = P + 1\` (lưu ý: điều kiện ghép \`A && B\` hoặc \`A || B\` tách thành 2 nút quyết định đơn!).
   Đếm trong code: (1) \`n > 0\`, (2) \`a > 0\`, (3) \`b > 0\`, (4) \`a < 0\` -> \`P = 4\` => \`V(G) = 4 + 1 = 5\`!
2. Theo cạnh \`E\` và đỉnh \`N\` trên Đồ thị luồng điều khiển (CFG): \`V(G) = E - N + 2\`.
3. Theo miền phẳng: \`V(G) = Số vùng kín + 1 vùng bao ngoài\`.
✅ Ý nghĩa kiểm thử: \`V(G) = 5\` chính là **cận trên của số ca kiểm thử (5 đường độc lập cơ sở)** cần thiết để đảm bảo 100% mọi câu lệnh và mọi nhánh điều kiện đều được thực thi ít nhất 1 lần!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1695,
    questionText: 'Xét đoạn mã có lỗi chia cho 0 tiềm ẩn (ví dụ kinh điển trong bài giảng Kiểm thử hộp trắng của TS. Lê Thị Mỹ Hạnh):\n```c\nif (x > 0) {\n    x = x + 1;\n}\ny = 100 / x;\n```\nNếu người kiểm thử chỉ chạy duy nhất 1 ca kiểm thử `TC1: x = 1`, nhận định nào sau đây về mức độ bao phủ hộp trắng đạt được và khả năng phát hiện lỗi là CHÍNH XÁC NHẤT?',
    options: [
      '`TC1 (x = 1)` chỉ đạt 50% Bao phủ câu lệnh (Statement Coverage) và phát hiện được lỗi chia cho 0.',
      '`TC1 (x = 1)` đã đạt ĐỦ 100% Bao phủ câu lệnh / phủ đỉnh (Statement Coverage) vì mọi dòng lệnh đều đã chạy qua, NHƯNG chỉ đạt 50% Bao phủ nhánh / phủ cung (Branch/Edge Coverage) do bỏ sót cung rỗng `False (x <= 0)` nên KHÔNG phát hiện được lỗi chia cho 0 khi `x = 0`!',
      '`TC1 (x = 1)` đã đạt 100% Bao phủ nhánh (Branch Coverage) và chứng minh đoạn mã không có lỗi.',
      'Bao phủ câu lệnh luôn mạnh hơn Bao phủ nhánh trong mọi trường hợp.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 BẪY KINH ĐIỂN SỐ 1 TRONG ĐỀ THI KIỂM THỬ HỘP TRẮNG:
Với cấu trúc \`if\` KHUYẾT \`else\`:
- Khi cho \`x = 1\`: điều kiện \`x > 0\` đúng -> chạy \`x = x + 1\` (x thành 2) -> chạy \`y = 100 / 2 = 50\`. Cả 3 dòng lệnh trong chương trình ĐỀU ĐÃ ĐƯỢC CHẠY QUA -> Đạt **100% Phủ câu lệnh (Statement/Node Coverage)**!
- Thế nhưng nhánh \`False\` (cạnh nối tắt từ \`x > 0\` xuống thẳng \`y = 100 / x\` khi \`x <= 0\`) chưa hề được đi qua -> Mới đạt **50% Phủ nhánh/cung (Branch/Edge Coverage)** và bỏ lọt lỗi nghiêm trọng \`x = 0\` gây \`ZeroDivisionError\`!
👉 Kết luận bắt buộc nhớ: **Phủ nhánh (C1) MẠNH HƠN Phủ câu lệnh (C0)** (100% C1 chắc chắn kéo theo 100% C0, chiều ngược lại SAI).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1680,
    questionText: 'Xét đoạn chương trình gồm hai câu lệnh rẽ nhánh độc lập nối tiếp nhau:\n```c\nif (a > 0)\n    x = x + 1;\nelse\n    x = x - 1;\n\nif (b > 0)\n    y = 10 / x;\nelse\n    y = 0;\n```\nCần tối thiểu bao nhiêu ca kiểm thử để đạt **100% Bao phủ nhánh (Branch Coverage)** và tối thiểu bao nhiêu ca kiểm thử để đạt **100% Bao phủ lộ trình (Path Coverage)** trên đồ thị luồng điều khiển?',
    options: [
      'Cần 4 ca kiểm thử cho Bao phủ nhánh và 2 ca kiểm thử cho Bao phủ lộ trình.',
      'Chỉ cần tối thiểu **2 ca kiểm thử** để đạt 100% Bao phủ nhánh (ví dụ `TC1: a>0, b>0` và `TC2: a<=0, b<=0`), nhưng cần tối thiểu **4 ca kiểm thử** (`2 × 2 = 4` tổ hợp đường đi: `TT, TF, FT, FF`) để đạt 100% Bao phủ lộ trình (nhờ đó mới bắt được đường chéo `a<=0` kết hợp `b>0` khi `x` ban đầu bằng `1` làm `x = 0` gây chia cho 0!).',
      'Chỉ cần 1 ca kiểm thử là đạt 100% cả Bao phủ nhánh lẫn Bao phủ lộ trình.',
      'Số lộ trình của đoạn mã trên là vô hạn nên không thể đạt 100% Bao phủ lộ trình.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 BẪY KINH ĐIỂN SỐ 2 (Phủ nhánh vs Phủ lộ trình - Slide SE7):
- Với 2 khối \`if-else\` nối tiếp:
  • **100% Phủ nhánh (Branch Coverage)**: Chỉ cần **2 test case** đi 2 nhánh song song \`(True, True)\` và \`(False, False)\` là cả 4 cạnh rẽ nhánh đều đã được duyệt! Tuy nhiên nếu ban đầu \`x = 1\`, tổ hợp nguy hiểm \`(a <= 0 [False] → x = 1 - 1 = 0)\` đi kèm \`(b > 0 [True] → y = 10 / 0!)\` nằm trên đường chéo \`(False, True)\` bị bỏ lọt!
  • **100% Phủ lộ trình (Path Coverage)**: Phải duyệt hết mọi tổ hợp đường đi từ đầu đến cuối = \`2 × 2 = 4\` test cases (\`TT, TF, FT, FF\`), bắt gọn lỗi trên đường chéo \`FT\`!
👉 Thứ tự độ mạnh tăng dần: **Phủ đỉnh (Câu lệnh) < Phủ cung (Nhánh) < Phủ lộ trình (Path)**.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1665,
    questionText: 'Xét biểu thức quyết định kết hợp `if (A && B)` trong ngôn ngữ có đánh giá ngắn mạch hoặc không ngắn mạch. Nếu bộ kiểm thử chỉ gồm 2 ca: `TC1: (A = True, B = True)` và `TC2: (A = False, B = True)`, bộ kiểm thử này đã thỏa mãn tiêu chí nào và VI PHẠM tiêu chí nào?',
    options: [
      'Vi phạm Bao phủ nhánh nhưng thỏa mãn Bao phủ điều kiện con.',
      'Đã đạt 100% Bao phủ quyết định / nhánh (vì toàn bộ `A && B` đã nhận cả `True` ở `TC1` lẫn `False` ở `TC2`), NHƯNG VI PHẠM Bao phủ điều kiện con (Condition Coverage) vì điều kiện đơn `B` luôn bằng `True` và chưa bao giờ được kiểm tra với giá trị `False`!',
      'Đã đạt 100% Bao phủ đa điều kiện (Multiple Condition Coverage).',
      'Chưa đạt cả Bao phủ câu lệnh lẫn Bao phủ nhánh.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Phân biệt rạch ròi Decision (Branch) Coverage vs Condition Coverage (Slide Hộp trắng - SE7):
• Bao phủ quyết định / nhánh (Decision Coverage): Chỉ quan tâm kết quả CHUNG CUỘC của cả biểu thức \`(A && B)\` có đủ \`True\` và \`False\` chưa. Ở đây \`TC1 -> True\`, \`TC2 -> False\` => ĐẠT 100%!
• Bao phủ điều kiện con (Condition Coverage): Đòi hỏi TỪNG điều kiện nguyên tử (\`A\` và \`B\`) đều phải nhận ít nhất 1 lần \`True\` và 1 lần \`False\`. Ở đây \`B\` chỉ nhận \`True\` ở cả 2 TC => KHÔNG ĐẠT!
• Bao phủ đa điều kiện (Multiple Condition): Đòi hỏi đủ \`2^2 = 4\` tổ hợp \`(TT, TF, FT, FF)\`.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1650,
    questionText: 'Một màn hình nhập liệu có 2 biến đầu vào độc lập: `tuoi` thuộc đoạn số nguyên `[18, 60]` và `luong` thuộc đoạn `[5, 50]` (triệu đồng). Theo kỹ thuật Kiểm thử hộp đen **Phân tích giá trị biên tiêu chuẩn (Standard Boundary Value Analysis - BVA)** (giữ một biến ở giá trị trung tâm `nominal` và cho biến kia lần lượt nhận `min, min+, nom, max-, max`), số lượng ca kiểm thử tối thiểu cần thiết là bao nhiêu (và nếu mở rộng sang **Kiểm thử biên mạnh / Robustness BVA** thêm `min-, max+` thì là bao nhiêu)?',
    options: [
      'Tiêu chuẩn là `2 × 5 = 10` ca; Biên mạnh là `2 × 7 = 14` ca.',
      'Tiêu chuẩn là `4n + 1 = 4(2) + 1 = 9` ca kiểm thử; Biên mạnh (Robustness BVA) là `6n + 1 = 6(2) + 1 = 13` ca kiểm thử.',
      'Tiêu chuẩn là `5^2 = 25` ca; Biên mạnh là `7^2 = 49` ca.',
      'Tiêu chuẩn là `2n = 4` ca; Biên mạnh là `6` ca.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Công thức tính nhanh số Test Case Giá trị biên BVA cho \`n\` biến độc lập (giả định lỗi đơn - Single fault assumption, Slide Hộp đen SE7):
1. **BVA chuẩn (Standard BVA)**: Mỗi biến thử 5 mốc \`{min, min+, nom, max-, max}\` khi các biến khác giữ ở \`nom\`. Vì điểm tâm \`(nom, nom, ...)\` trùng nhau nên không đếm lặp:
   👉 **Số TC = \`4n + 1\`** -> Với \`n = 2\`: \`4 × 2 + 1 = 9\` ca! (Cụ thể: \`(39, 5), (39, 6), (39, 27), (39, 49), (39, 50), (18, 27), (19, 27), (59, 27), (60, 27)\`).
2. **Robustness BVA (thêm biên không hợp lệ sát mép \`min-\` và \`max+\`)**: Mỗi biến thêm 2 mốc ngoài biên ->
   👉 **Số TC = \`6n + 1\`** -> Với \`n = 2\`: \`6 × 2 + 1 = 13\` ca!
(Lưu ý: \`5^n = 25\` và \`7^n = 49\` là Worst-case BVA khi bỏ giả định lỗi đơn).`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1635,
    questionText: 'Theo bài giảng Kiểm thử phần mềm SE7 về biểu diễn Đồ thị luồng điều khiển (CFG) bằng **Biểu thức chính quy của các cung đường đi**, nếu khối lệnh tuần tự nối tiếp là `ab` và khối rẽ nhánh `if-then-else` là `b(a + d)c`, thì biểu thức chính quy nào biểu diễn tập hợp mọi lộ trình qua cấu trúc vòng lặp `while (điều_kiện) do { thân_lặp }` (với `a` là cung vào nút điều kiện, `b` là cung vào thân lặp khi Đúng, `c` là cung quay lại điều kiện sau thân lặp, và `d` là cung thoát vòng lặp khi Sai)?',
    options: [
      '`abcd` (chỉ chạy đúng 1 lần duy nhất).',
      '`a(bc)*d` hoặc `ab(cb)*d` tùy cách đánh nhãn cung: trong đó dấu sao Kleene `(...) *` biểu diễn việc lặp lại chu trình thân vòng lặp **từ 0 lần (thoát ngay khi điều kiện sai lần đầu) đến N lần** trước khi đi ra cung thoát `d`!',
      '`a + b + c + d` (chọn ngẫu nhiên 1 trong 4 cung).',
      '`a(bc)+` (không có cung thoát khỏi vòng lặp).'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi trực tiếp từ Slide CFG & Biểu thức đường đi của TS. Lê Thị Mỹ Hạnh (SE7):
- Nối tiếp (Sequence): \`a · b\` (\`ab\`)
- Rẽ nhánh (Selection \`if-else\`): nhánh cộng \`a + d\` (đi qua \`a\` HOẶC \`d\`), ghép đầu/cuối thành \`b(a + d)c\`.
- Vòng lặp (Iteration \`while\`): Toán tử bao đóng Kleene \`*\` biểu diễn lặp \`0, 1, 2, ...\` lần! Đặc biệt với \`while\`, trường hợp lặp **0 lần** (vào \`a\` rồi thoát thẳng ra \`d\` khi điều kiện sai ngay từ đầu -> đường \`ad\`) cực kỳ quan trọng khi thiết kế Loop Testing!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1620,
    questionText: 'Theo chuẩn thuật ngữ IEEE trong bài giảng Kiểm thử phần mềm SE7, hãy phân biệt chính xác mối quan hệ nhân – quả giữa 3 khái niệm: **Sai sót (`Error / Mistake`)**, **Khiếm khuyết / Lỗi mã (`Fault / Defect / Bug`)** và **Hỏng hóc / Sự cố (`Failure`)**, đồng thời cho biết một `Fault` nằm trong mã nguồn có LUÔN LUÔN gây ra `Failure` không?',
    options: [
      '`Failure` của lập trình viên tạo ra `Fault`, rồi `Fault` biến thành `Error`; mọi `Fault` luôn làm sập hệ thống ngay khi biên dịch.',
      'Con người mắc **Sai sót nhận thức (`Error / Mistake`)** khi phân tích/lập trình → dẫn tới cài một **Khiếm khuyết tĩnh (`Fault / Defect`)** nằm trong mã nguồn/tài liệu → khi chạy chương trình gặp đúng dữ liệu kích hoạt `Fault` đó làm kết quả thực tế sai khác đặc tả thì biểu hiện ra ngoài thành **Hỏng hóc (`Failure`)**. Một `Fault` nằm ở nhánh lệnh chưa từng được thực thi sẽ CHƯA gây ra `Failure`!',
      'Ba thuật ngữ `Error`, `Fault`, `Failure` hoàn toàn giống hệt nhau không có sự phân biệt.',
      '`Error` chỉ xảy ra ở phần cứng, còn `Failure` là lỗi chính tả trong tài liệu.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Chuỗi nhân quả 3 mắt xích chuẩn IEEE 610.12 cực hay hỏi trong đề trắc nghiệm SE7:
👤 **Con người nhầm lẫn (\`Error / Mistake\`)**
   ⬇️ *(ghi vào sản phẩm)*
📄 **Lỗi/Khiếm khuyết tĩnh trong code/SRS (\`Fault / Defect / Bug\`)**
   ⬇️ *(chạy chương trình chạm đúng trạng thái kích hoạt)*
💥 **Sự cố/Hỏng hóc hành vi quan sát được (\`Failure\`)**!
⚠️ Hai lưu ý bẫy đề thi:
1. Có \`Fault\` chưa chắc đã nổ thành \`Failure\` (nếu nhánh chứa \`Fault\` chưa bao giờ chạy tới, hoặc tình cờ phép toán sau triệt tiêu sai lệch).
2. Mọi \`Failure\` phần mềm đều bắt nguồn từ ít nhất một \`Fault\`!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1605,
    questionText: 'So sánh quan điểm định nghĩa Kiểm thử phần mềm kinh điển của **Glenford J. Myers (1979)** với tâm lý thông thường của người lập trình: theo Myers, khi nào một ca kiểm thử (Test case) được đánh giá là "một ca kiểm thử TỐT" và "một lần chạy kiểm thử THÀNH CÔNG"?',
    options: [
      'Ca kiểm thử tốt là ca dễ nhất giúp chương trình chạy êm xuôi không báo bất kỳ lỗi nào để chứng minh phần mềm sạch lỗi 100%.',
      'Theo Myers: "Kiểm thử là quá trình thực thi chương trình với mục đích TÌM RA LỖI"; một ca kiểm thử tốt là ca có **xác suất cao phát hiện ra lỗi chưa từng biết**, và một ca kiểm thử **THÀNH CÔNG** là ca **làm bộc lộ được lỗi mới** (chứ không phải ca chạy qua không thấy lỗi)!',
      'Ca kiểm thử thành công là ca tự động sửa luôn mã nguồn bị hỏng.',
      'Kiểm thử có thể chứng minh tuyệt đối phần mềm hoàn toàn không còn bất kỳ lỗi tiềm ẩn nào.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Định nghĩa đảo ngược tư duy nổi tiếng của Glenford Myers (Slide Mở đầu SE7) & Tiên đề Dijkstra:
- **IEEE**: Kiểm thử nhằm đánh giá/xác nhận hệ thống có thỏa mãn yêu cầu đặc tả hay không.
- **Myers (1979)**: Kiểm thử là tiến trình chạy chương trình với ý định **TÌM LỖI**!
  • Test case TỐT = có khả năng cao tìm ra lỗi chưa phát hiện.
  • Test case THÀNH CÔNG = TÌM RA ĐƯỢC LỖI! (Nếu chạy test không thấy lỗi mà mừng gọi là "thành công" thì vô thức ta sẽ chọn toàn dữ liệu dễ!).
- **Tiên đề Dijkstra**: Kiểm thử chỉ có thể chứng minh **sự hiện diện của lỗi**, KHÔNG BAO GIỜ chứng minh được **sự vắng mặt hoàn toàn của lỗi**!`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1585,
    questionText: 'Kỹ thuật **Kiểm thử đột biến (`Mutation Testing`)** trong kiểm thử hộp trắng hoạt động theo cơ chế nào và nhằm mục đích đánh giá đối tượng nào?',
    options: [
      'Cố tình thay đổi ngẫu nhiên yêu cầu của khách hàng hàng tuần để kiểm tra sức chịu đựng của quản lý dự án.',
      'Cố tình tạo ra nhiều phiên bản chương trình bị cài lỗi nhỏ (gọi là các `Mutants`, ví dụ đổi toán tử `>` thành `>=`, `+` thành `-`) rồi cho bộ Test Case hiện tại chạy trên các `Mutants` đó: nếu bộ Test Case làm `Mutant` cho kết quả khác bản gốc (giết được Mutant - `Killed`) thì bộ Test Case mạnh; ngược lại nếu `Mutant` sống sót (`Survived`) thì chứng tỏ **bộ Test Case hiện tại còn yếu và thiếu ca kiểm thử**!',
      'Dùng giải thuật di truyền để tự động thiết kế giao diện người dùng.',
      'Kiểm tra xem phần mềm có bị nhiễm virus tự biến đổi mã hay không.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Kiểm thử đột biến - Mutation Testing, SE7):
Câu hỏi bẫy hay gặp nhất: *"Mutation Testing dùng để kiểm tra cái gì?"*
👉 Đáp án: Dùng để **ĐÁNH GIÁ CHẤT LƯỢNG / ĐỘ ĐẦY ĐỦ CỦA BỘ CA KIỂM THỬ (Test Suite)** ("Test the tests")!
- Nếu một \`Mutant\` không tương đương mà vẫn vượt qua toàn bộ Test Suite hiện có (\`Survived\`), nghĩa là Test Suite đang bị lọt lưới và cần bổ sung thêm Test Case mới để giết \`Mutant\` đó.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1565,
    questionText: 'Trong nhóm các kỹ thuật **Kiểm thử tĩnh (`Static Testing` / Phân tích tĩnh)** được giới thiệu ở bài giảng SE7, kỹ thuật **Thực thi ký hiệu (`Symbolic Execution`)** kiểm tra chương trình bằng cách nào?',
    options: [
      'Biên dịch chương trình sang mã máy rồi chạy thử với hàng triệu số ngẫu nhiên.',
      'Không chạy chương trình với các con số cụ thể mà gán các **ký hiệu đại số** (như `X, Y, Z`) cho biến đầu vào, lần theo các nhánh lệnh để biểu diễn giá trị các biến dưới dạng biểu thức đại số và điều kiện đường đi (`Path condition`), từ đó kiểm chứng tính đúng đắn hoặc phát hiện nhánh không bao giờ tới được (`Dead code`).',
      'Đếm số dòng chú thích trong tệp mã nguồn.',
      'Cho khách hàng dùng thử giao diện nguyên mẫu.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Kiểm thử tĩnh - SE7):
Kiểm thử tĩnh phân tích mã nguồn/tài liệu MÀ KHÔNG THỰC THI mã máy trên dữ liệu thật, gồm 3 đại diện chính trong slide:
1. Thanh tra / Duyệt mã nguồn (\`Code Inspection / Walkthrough\`): nhóm đọc rà soát theo checklist lỗi thường gặp.
2. Thực thi ký hiệu (\`Symbolic Execution\`): thế đầu vào bằng ký hiệu đại số \`X, Y\` để tính biểu thức kết quả tượng trưng và kiểm tra điều kiện logic đường đi.
3. Đo độ phức tạp tĩnh: Độ đo chu trình \`McCabe\` và độ đo số đường không chu trình \`Nejmeh (NPATH)\`.`
  },
  {
    difficulty: 'hard',
    difficultyRating: 1545,
    questionText: 'Theo định nghĩa kinh điển của Barry Boehm về `V&V` (Verification & Validation), hãy phân biệt chính xác bản chất của **Xác minh (`Verification`)** và **Thẩm định / Hợp thức hóa (`Validation`)**:',
    options: [
      'Verification do khách hàng làm cuối dự án; Validation là kiểm tra lỗi chính tả cú pháp của trình biên dịch.',
      '**Verification** trả lời câu hỏi *"Are we building the product right?"* (Chúng ta có đang xây dựng sản phẩm ĐÚNG CÁCH / tuân thủ đúng đặc tả của pha trước không?); còn **Validation** trả lời câu hỏi *"Are we building the right product?"* (Chúng ta có đang xây dựng ĐÚNG SẢN PHẨM mà người dùng/khách hàng thực sự mong đợi và cần dùng không?).',
      'Verification chỉ dùng kiểm thử hộp đen; Validation chỉ dùng kiểm thử hộp trắng.',
      'V&V và Kiểm thử động là hai hoạt động hoàn toàn tách rời không có phần giao nhau.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Cặp câu hỏi tiếng Anh kinh điển của Boehm bắt buộc thuộc lòng (Slide SE7):
• **Verification (Xác minh)**: *"Are we building the product RIGHT?"* — đối chiếu xuất phẩm pha hiện tại với đặc tả đầu vào của nó (gồm cả Review tĩnh, Inspection lẫn Unit/Integration test theo thiết kế).
• **Validation (Thẩm định / Hợp thức hóa)**: *"Are we building the RIGHT product?"* — đối chiếu phần mềm với nhu cầu thực sự của khách hàng/người dùng cuối (Acceptance test, System validation).
⚠️ Lưu ý: Kiểm thử (Testing) là một thành phần con quan trọng nằm BÊN TRONG quy trình tổng thể V&V!`
  },

  // ==================== MEDIUM ====================
  {
    difficulty: 'medium',
    difficultyRating: 1380,
    questionText: 'Trong Kiểm thử tích hợp (Integration Testing), hãy phân biệt chính xác vai trò của hai thành phần giả lập ("giàn giáo" `Scaffolding`): **Trình điều khiển (`Driver`)** và **Nút trám / Mô-đun giả cấp dưới (`Stub`)**, cùng mối liên hệ của chúng với chiến lược `Top-down` và `Bottom-up`:',
    options: [
      '`Stub` là chương trình chính gọi mô-đun đang test (dùng cho `Bottom-up`); `Driver` là hàm con giả bị gọi (dùng cho `Top-down`).',
      '`Driver` đóng vai trò mô-đun CẤP TRÊN giả lập để gọi và truyền dữ liệu kiểm thử xuống mô-đun đang test (cần viết nhiều khi tích hợp `Bottom-up`); còn `Stub` đóng vai trò mô-đun CẤP DƯỚI giả lập bị gọi bởi mô-đun đang test và trả kết quả mô phỏng về (cần viết nhiều khi tích hợp `Top-down`).',
      '`Stub` và `Driver` là các trình điều khiển chuột và bàn phím của hệ điều hành.',
      'Chiến lược tích hợp từ trên xuống (`Top-down`) hoàn toàn không cần viết `Stub`.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Mẹo nhớ KHÔNG BAO GIỜ NHẦM giữa \`Driver\` và \`Stub\` (Slide Kiểm thử tích hợp - SE7):
Hãy hình dung cây phân cấp mô-đun: \`[Cấp trên: Driver]  --->  [Mô-đun đang Test M]  --->  [Cấp dưới: Stub]\`
1. **Driver (Trình điều khiển)**: Đứng Ở TRÊN đóng giả hàm \`main\`/cấp cha gọi \`M\`. Khi tích hợp **Từ dưới lên (\`Bottom-up\`)**, các mô-đun đáy đã có thật nên **KHÔNG cần Stub**, nhưng chưa có cấp trên nên **phải viết Driver** (nhược điểm Bottom-up: kiểm chứng khung kiến trúc điều khiển mức cao muộn!).
2. **Stub (Nút trám / Cuống giả)**: Đứng Ở DƯỚI đóng giả hàm con chưa viết xong để \`M\` gọi. Khi tích hợp **Từ trên xuống (\`Top-down\`)**, kiểm chứng luồng điều khiển chính rất sớm, nhưng **phải viết rất nhiều Stub** mô phỏng cấp dưới!`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1360,
    questionText: 'Một ô nhập mật khẩu yêu cầu độ dài hợp lệ từ `6` đến `12` ký tự (chỉ xét điều kiện độ dài số nguyên). Khi áp dụng kỹ thuật **Phân lớp tương đương (`Equivalence Partitioning - ECP`)**, ta chia miền đầu vào thành bao nhiêu lớp tương đương (gồm hợp lệ và không hợp lệ)?',
    options: [
      'Chỉ có 1 lớp tương đương duy nhất `[6..12]`.',
      'Gồm **3 lớp tương đương**: 1 lớp hợp lệ (`6 ≤ len ≤ 12`, ví dụ chọn đại diện `len = 9`) và 2 lớp không hợp lệ (`len < 6`, ví dụ `len = 3`; và `len > 12`, ví dụ `len = 15`).',
      'Gồm 7 lớp tương đương ứng với từng con số từ 6 đến 12.',
      'Gồm 2 lớp tương đương là số chẵn và số lẻ.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Quy tắc chia Lớp tương đương (ECP - Slide Hộp đen SE7):
Với một điều kiện miền giá trị liên tục \`[Min, Max]\`:
- Luôn tạo **1 lớp tương đương HỢP LỆ**: \`Min ≤ x ≤ Max\`.
- Và **2 lớp tương đương KHÔNG HỢP LỆ** ở hai đầu: \`x < Min\` và \`x > Max\`.
👉 Tổng cộng **3 lớp tương đương**, mỗi lớp chỉ cần lấy 1 giá trị đại diện bất kỳ nằm giữa vùng để test (sau đó kết hợp thêm BVA để bắt lỗi sát mép \`5, 6, 12, 13\`!).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1340,
    questionText: 'Khái niệm **"Bộ tiên tri kiểm thử" (`Test Oracle`)** trong bài giảng Kiểm thử phần mềm SE7 dùng để chỉ điều gì?',
    options: [
      'Hệ quản trị cơ sở dữ liệu thương mại của tập đoàn Oracle.',
      'Nguồn chuẩn hoặc cơ chế (có thể là tài liệu đặc tả SRS, công thức toán học độc lập, phiên bản hệ thống cũ đáng tin cậy hoặc chuyên gia nghiệp vụ) giúp xác định **kết quả đầu ra mong đợi (`Expected Output`)** để đối chiếu xem kết quả chạy thực tế (`Actual Output`) của chương trình là Đúng hay Sai.',
      'Công cụ tự động sinh giao diện web từ cơ sở dữ liệu.',
      'Bộ đếm thời gian chạy của CPU.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Slide Test Case & Test Oracle - SE7):
Một **Test Case** hoàn chỉnh bắt buộc gồm 2 phần: \`(Bộ dữ liệu đầu vào Input + Kết quả đầu ra mong đợi Expected Output)\`.
Cơ chế cho ta biết với đầu vào \`I\` thì kết quả đúng phải là bao nhiêu để so sánh với kết quả chạy chương trình chính là **Test Oracle**!`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1320,
    questionText: 'Sự khác biệt cốt lõi giữa **Kiểm thử Alpha (`Alpha Testing`)** và **Kiểm thử Beta (`Beta Testing`)** trong giai đoạn Kiểm thử chấp nhận / Thẩm định hệ thống là gì?',
    options: [
      'Alpha dùng kiểm thử hộp trắng bởi lập trình viên; Beta dùng kiểm thử hộp đen bởi Tester nội bộ.',
      '**Alpha Testing** được người dùng thực hiện ngay TẠI MÔI TRƯỜNG CỦA NHÀ PHÁT TRIỂN dưới sự quan sát/ghi nhận của đội phát triển; còn **Beta Testing** được phân phối cho người dùng cuối sử dụng thực tế TẠI MÔI TRƯỜNG CỦA KHÁCH HÀNG (không có nhà phát triển đứng cạnh giám sát) rồi gửi báo cáo lỗi về.',
      'Beta Testing luôn thực hiện trước Alpha Testing.',
      'Cả Alpha và Beta đều không có sự tham gia của người dùng.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Mẹo nhớ 1 giây phân biệt Alpha vs Beta Test (Slide Kiểm thử thẩm định - SE7):
Cả hai đều thuộc Kiểm thử chấp nhận (Acceptance Testing — chỉ dùng Hộp đen bởi người dùng/khách hàng):
• **Alpha**: Người dùng test tại **sân nhà Developer** (có kiểm soát, có người ghi nhận trực tiếp).
• **Beta**: Phát hành bản dùng thử ra **môi trường thực tế của User** (không có Developer giám sát trực tiếp).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1300,
    questionText: 'Trong các kỹ thuật thiết kế ca kiểm thử dưới đây, kỹ thuật nào **KHÔNG** thuộc nhóm Kiểm thử hộp đen (`Black-box Testing`)?',
    options: [
      'Phân vùng tương đương (Equivalence Partitioning).',
      'Phân tích giá trị biên (Boundary Value Analysis).',
      'Đồ thị nhân – quả (Cause-Effect Graphing) và Bảng quyết định.',
      'Kiểm thử điều kiện và đường dẫn cơ sở luồng điều khiển (Condition & Basis Path Testing).'
    ],
    correctAnswerIndex: 3,
    explanation: `💡 Phân loại rạch ròi các kỹ thuật Hộp đen vs Hộp trắng hay ra câu hỏi loại trừ:
• **Hộp đen (Black-box / Behavioral)**: Dựa trên đặc tả I/O không nhìn code — gồm Phân lớp tương đương (ECP), Phân tích giá trị biên (BVA), Đồ thị nhân-quả / Bảng quyết định, Chuyển trạng thái, Kiểm tra cú pháp, Đoán lỗi (Error guessing).
• **Hộp trắng (White-box / Glass-box / Structural)**: Dựa trên cấu trúc code bên trong — gồm CFG, Phủ câu lệnh/nhánh/điều kiện/lộ trình, Đường cơ sở McCabe (Basis Path), Kiểm thử luồng dữ liệu (Def-Use), Kiểm thử vòng lặp (Loop testing), Kiểm thử đột biến (Mutation).`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1280,
    questionText: 'Theo Nguyên lý Pareto (Quy tắc `80/20`) áp dụng trong quản lý chất lượng và kiểm thử phần mềm, sự phân bố các lỗi trong hệ thống tuân theo quy luật thực nghiệm nào?',
    options: [
      '80% lỗi chỉ xuất hiện ở giao diện và 20% xuất hiện ở cơ sở dữ liệu.',
      'Khoảng **80% tổng số lỗi** được phát hiện trong hệ thống thường tập trung co cụm tại khoảng **20% số lượng các mô-đun** phức tạp hoặc hay thay đổi nhất (Defect clustering) — giúp đội kiểm thử ưu tiên dồn nguồn lực vào các mô-đun trọng điểm rủi ro cao.',
      'Chỉ cần kiểm thử 20% yêu cầu là đạt 80% sự hài lòng của khách hàng.',
      '80% lập trình viên không bao giờ gây ra lỗi.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi (Nguyên lý Hội tụ lỗi / Pareto 80-20 trong Kiểm thử):
Lỗi không rải đều trên mọi tệp mã nguồn! Nếu một mô-đun đã phát hiện nhiều lỗi trong Unit Test, xác suất rất cao nó vẫn còn ẩn chứa nhiều lỗi khác -> cần kiểm thử sâu và tái cấu trúc mô-đun đó.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1260,
    questionText: 'Mục đích chính của **Kiểm thử hồi quy (`Regression Testing`)** và **Kiểm thử áp lực (`Stress Testing`)** lần lượt là gì?',
    options: [
      'Regression Testing kiểm tra giao diện màu sắc; Stress Testing kiểm tra lỗi chính tả.',
      '**Regression Testing** chạy lại tập ca kiểm thử sau mỗi lần sửa lỗi/nâng cấp mã nguồn nhằm đảm bảo thay đổi mới **không làm phát sinh lỗi phá hỏng các chức năng cũ đang chạy tốt**; còn **Stress Testing** cố tình đẩy tải vượt quá ngưỡng giới hạn thiết kế cực đại để kiểm tra cách hệ thống chịu đựng, báo lỗi và phục hồi khi quá tải.',
      'Cả hai chỉ thực hiện một lần duy nhất trước khi viết mã nguồn.',
      'Regression Testing chỉ kiểm tra lại đúng 1 dòng lệnh vừa sửa mà không kiểm tra các mô-đun liên quan.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Phân biệt nhanh 4 khái niệm kiểm thử thực tế hay hỏi thi:
• **Re-testing (Kiểm thử xác nhận lại)**: Chạy lại đúng ca kiểm thử từng bị lỗi để xác nhận bug đó đã được fix xong.
• **Regression Testing (Kiểm thử hồi quy)**: Chạy lại bộ test rộng hơn để chắc chắn việc fix bug/thêm tính năng KHÔNG gây tác dụng phụ làm hỏng tính năng cũ!
• **Smoke Testing (Kiểm thử khói)**: Kiểm tra lướt nhanh các luồng sống còn của bản build mới trong CI trước khi nhận test sâu.
• **Stress Testing (Kiểm thử áp lực)**: Đẩy tải vượt ngưỡng cực đại để xem hệ thống suy giảm êm dịu (Graceful degradation) hay sập mất dữ liệu.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1240,
    questionText: 'Lý do quan trọng nhất để các dự án phần mềm lớn tổ chức **Nhóm kiểm thử độc lập (`ITG - Independent Test Group`)** tách biệt với đội lập trình viên trực tiếp viết mã là gì, và thuộc tính thiết kế nào giúp việc Kiểm thử đơn vị (`Unit Testing`) dễ dàng nhất?',
    options: [
      'Vì lập trình viên không biết sử dụng máy tính; và High Coupling giúp Unit Test dễ nhất.',
      'ITG giúp loại bỏ định kiến tâm lý "con hát mẹ khen hay" và xung đột lợi ích giữa người tạo ra mã nguồn và người tìm lỗi để kiểm thử khách quan hơn (lập trình viên vẫn tự làm Unit Test & Debug!); đồng thời thiết kế có **Độ ghép nối thấp (`Low Coupling`)** giúp cô lập từng mô-đun để chạy Unit Test dễ dàng nhất.',
      'Có ITG nghĩa là lập trình viên không cần kiểm thử đơn vị và không cần sửa lỗi nữa.',
      'ITG là nhóm viết toàn bộ tài liệu thiết kế chi tiết.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi:
1. Người viết code thường vô thức kiểm thử theo hướng chứng minh code mình chạy đúng -> ITG độc lập mang tư duy phản biện khách quan để săn lỗi ở mức Tích hợp & Hệ thống (nhưng Developer vẫn phải tự làm Unit Test và chịu trách nhiệm Debug sửa lỗi!).
2. Nếu mô-đun bị **High Coupling** (phụ thuộc chằng chịt biến toàn cục và mô-đun khác), việc tách riêng nó ra để chạy Unit Test cực kỳ vất vả; ngược lại **Low Coupling + High Cohesion** giúp Unit Test độc lập rất nhẹ nhàng.`
  },
  {
    difficulty: 'medium',
    difficultyRating: 1220,
    questionText: 'Trong kiểm thử hộp trắng, **Kiểm thử luồng dữ liệu (`Data Flow Testing`)** và **Kiểm thử vòng lặp (`Loop Testing`)** thiết kế ca kiểm thử tập trung vào yếu tố nào?',
    options: [
      'Chỉ tập trung vào phông chữ và độ phân giải màn hình.',
      '**Data Flow Testing** chọn các đường đi dựa trên cặp vị trí biến được gán giá trị định nghĩa (`Definition - Def`) tới vị trí biến được đem ra sử dụng (`Use`); còn **Loop Testing** tập trung kiểm tra tính hợp lệ của cấu trúc lặp tại các mốc biên số lần lặp (`0 lần, 1 lần, 2 lần, m lần điển hình, n-1, n, n+1 lần` với `n` là số lần lặp tối đa).',
      'Cả hai đều không cần đọc mã nguồn của hàm.',
      'Loop Testing chỉ chạy vòng lặp đúng 1 lần duy nhất.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Kiến thức cốt lõi:
- Data Flow Testing bắt cực tốt các lỗi: dùng biến chưa khởi tạo, gán giá trị cho biến rồi ghi đè mà chưa từng sử dụng!
- Loop Testing bắt gọn lỗi lệch 1 đơn vị (\`Off-by-one error\`: \`<\` nhầm thành \`<=\`), lặp vô tận hoặc lỗi khi bỏ qua vòng lặp 0 lần.`
  },

  // ==================== EASY ====================
  {
    difficulty: 'easy',
    difficultyRating: 1010,
    questionText: 'Sự khác biệt bản chất giữa hai hoạt động **Kiểm thử (`Testing`)** và **Gỡ lỗi (`Debugging`)** là gì?',
    options: [
      'Testing và Debugging hoàn toàn là một hoạt động duy nhất.',
      '**Testing (Kiểm thử)** là quá trình thực thi/đánh giá nhằm **phát hiện sự tồn tại của lỗi (triệu chứng hỏng hóc)**; còn **Debugging (Gỡ lỗi)** là quá trình kỹ thuật tiếp theo của lập trình viên nhằm **dò vết tìm nguyên nhân gốc rễ (`Fault`) trong mã nguồn và sửa chữa nó** (ví dụ dùng kỹ thuật dò ngược `Backtracking` hoặc loại trừ nguyên nhân).',
      'Testing là sửa mã nguồn, còn Debugging là viết tài liệu SRS.',
      'Debugging do khách hàng thực hiện, còn Testing chỉ do quản lý dự án thực hiện.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Nhớ gọn trong 1 dòng (Slide SE7):
👉 **Testing = TÌM RA LỖI (chỉ ra có triệu chứng sai)** ≠ **Debugging = CHẨN ĐOÁN VỊ TRÍ & SỬA LỖI TRONG CODE**!`
  },
  {
    difficulty: 'easy',
    difficultyRating: 970,
    questionText: 'Trong quy trình Phát triển hướng kiểm thử (`TDD - Test-Driven Development`: `Red → Green → Refactor`), bước **`Refactor` (Tái cấu trúc)** có ý nghĩa chính xác là gì?',
    options: [
      'Xóa bỏ toàn bộ các bài kiểm thử tự động đã viết.',
      'Làm sạch và tối ưu hóa cấu trúc thiết kế nội bộ của mã nguồn (khử trùng lặp, đặt tên rõ, tách hàm) MÀ KHÔNG LÀM THAY ĐỔI hành vi bên ngoài của phần mềm (đảm bảo mọi bài Unit Test vẫn xanh `Green`).',
      'Bổ sung thêm 10 tính năng mới chưa có bài kiểm thử.',
      'Đổi sang sử dụng hệ quản trị cơ sở dữ liệu khác.'
    ],
    correctAnswerIndex: 1,
    explanation: `💡 Chu trình 3 bước của TDD:
1. **Red**: Viết Unit Test tự động cho tính năng nhỏ sắp làm (chạy báo Đỏ vì chưa có code).
2. **Green**: Viết mã tối thiểu vừa đủ để vượt qua bài test (báo Xanh).
3. **Refactor**: Cải thiện cấu trúc mã nguồn bên trong cho sạch đẹp, dễ bảo trì mà không làm đổi hành vi bên ngoài (bộ test bảo vệ đảm bảo vẫn Xanh!).`
  }
];
