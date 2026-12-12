// Chuyên đề NET1: Kiến trúc .NET (CLR, CTS, CLS, Assembly, GAC, GC) & Ngôn ngữ C# Cốt lõi (60 câu: 15 Hard, 22 Medium, 23 Easy)
module.exports = [
  // ==================== HARD (15 câu) ====================
  {
    difficulty: 'hard',
    difficultyRating: 1685,
    questionText: [
      'Cho chương trình C# kiểm tra toán tử tiền tố, hậu tố và phép chia lấy dư sau đây (trích đề thi .NET DUT):',
      '```csharp',
      'class Method1 {',
      '    public int Fun(int m) { return (m++ % 10); }',
      '}',
      'class Program {',
      '    static void Main(string[] args) {',
      '        int a = 23, b = 0, c;',
      '        Method1 z = new Method1();',
      '        c = z.Fun(++b * --a % 2);',
      '        int d = z.Fun(c-- + --a);',
      '        Console.Write(c);',
      '        Console.Write(a++);',
      '        Console.Write(d);',
      '    }',
      '}',
      '```',
      'Kết quả chính xác in ra màn hình khi thực thi chương trình trên là gì?'
    ].join('\n'),
    options: [
      'In ra chuỗi ký tự `-1211` liên tiếp trên cùng một dòng.',
      'In ra chuỗi ký tự `0220` liên tiếp trên cùng một dòng.',
      'In ra chuỗi ký tự `-1220` liên tiếp trên cùng một dòng.',
      'In ra chuỗi ký tự `0212` liên tiếp trên cùng một dòng.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi: Toán tử tiền tố (`++x`, `--x`) cập nhật biến trước rồi lấy giá trị mới đưa vào biểu thức; toán tử hậu tố (`x++`, `x--`) trả về giá trị cũ cho biểu thức trước rồi mới tăng/giảm biến.',
      '✅ Giải thích từng bước chạy code:',
      '- Khởi tạo `a = 23, b = 0`. Xét dòng `c = z.Fun(++b * --a % 2)`: `++b` tăng `b` thành `1`; `--a` giảm `a` thành `22`. Biểu thức `1 * 22 % 2 = 0`. Hàm `Fun(0)` tính `0 % 10 = 0` (hậu tố `m++` chỉ tăng biến cục bộ `m` sau khi lấy `0`), nên `c = 0` (lúc này `a = 22`).',
      '- Xét dòng `int d = z.Fun(c-- + --a)`: `c--` dùng giá trị cũ `0` rồi giảm `c` xuống `-1`; `--a` giảm `a` xuống `21` rồi trả về `21`. Hàm `Fun(0 + 21)` tính `21 % 10 = 1`, nên `d = 1`.',
      '- Ba lệnh `Console.Write`: in `c` là `-1`, in `a++` lấy giá trị hiện tại `21` (sau đó `a` mới lên `22`), in `d` là `1`. Ghép lại được `-1211`.',
      '⚠️ Bẫy thường gặp: Sinh viên rất dễ quên hậu tố `m++` trong `return (m++ % 10)` lấy `m` cũ (`21 % 10 = 1`, không phải `22 % 10 = 2`) hoặc in nhầm `a` sau khi cộng thành `22`.'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1675,
    questionText: [
      'Cho đoạn mã C# sử dụng đồng thời truyền tham trị, truyền tham chiếu `ref` và `out` (trích đề thi .NET DUT):',
      '```csharp',
      'static void Func(int var_a, ref int var_b, out int var_c) {',
      '    var_c = 2;',
      '    for (int i = var_a; i <= var_b * var_b; i++) {',
      '        var_c *= i;',
      '    }',
      '    var_b = var_a + var_c;',
      '}',
      'static void Main(string[] args) {',
      '    int var_a = 4, var_b = 2, var_c = 1;',
      '    Func(var_a, ref var_b, out var_c);',
      '    Console.WriteLine("{0} {1} {2}", var_a, var_b, var_c);',
      '}',
      '```',
      'Kết quả xuất ra màn hình của chương trình trên là gì?'
    ].join('\n'),
    options: [
      'In ra `4 12 8` trên màn hình Console.',
      'In ra `5 13 8` trên màn hình Console.',
      'In ra `4 11 7` trên màn hình Console.',
      'In ra `4 6 2` trên màn hình Console.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi: Tham số truyền thường (`var_a`) chỉ truyền bản sao giá trị nên biến gốc ngoài `Main` không đổi; còn `ref` (`var_b`) và `out` (`var_c`) thao tác trực tiếp trên vùng nhớ của biến gốc tại nơi gọi (`out` bắt buộc phải được gán giá trị mới bên trong hàm).',
      '✅ Giải thích từng bước chạy code:',
      '- Khi vào `Func(4, ref 2, out var_c)`: gán `var_c = 2` (giá trị cũ `1` của `var_c` ngoài `Main` bị ghi đè hoàn toàn).',
      '- Vòng lặp `for (int i = 4; i <= 2 * 2; i++)` tức `i = 4` đến `4` chạy đúng 1 vòng: `var_c = 2 * 4 = 8`.',
      '- Tiếp theo `var_b = var_a + var_c = 4 + 8 = 12` (cập nhật thẳng ra `var_b` ngoài `Main`). Biến `var_a` ngoài `Main` giữ nguyên là `4`. Kết quả in ra: `4 12 8`.',
      '⚠️ Bẫy thường gặp: Nhầm `var_c` giữ giá trị khởi tạo `1` ở `Main` rồi nhân `4` thành `4`, hoặc tưởng vòng lặp `i++` làm tăng `var_a` lên `5`.'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1665,
    questionText: [
      'Cho đoạn mã C# thực hiện hai lần Boxing độc lập trên cùng một biến kiểu giá trị (trích đề thi .NET DUT):',
      '```csharp',
      'double p = 4.5;',
      'object o1 = p;',
      'object o2 = p;',
      'Console.WriteLine((o1 == o2) + " " + o1.Equals(o2));',
      '```',
      'Kết quả chính xác in ra màn hình là gì?'
    ].join('\n'),
    options: [
      'In ra `False True` trên màn hình Console.',
      'In ra `True True` trên màn hình Console.',
      'In ra `False False` trên màn hình Console.',
      'In ra `True False` trên màn hình Console.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi: Mỗi lần ép ngầm một biến Value Type (`double p`) sang `object`, CLR thực hiện **Boxing** bằng cách cấp phát một đối tượng hoàn toàn mới ở địa chỉ riêng biệt trên **Managed Heap** để bọc bản sao giá trị `4.5`.',
      '✅ Giải thích đáp án đúng:',
      '- Toán tử `==` khi áp dụng giữa hai biến kiểu tĩnh `object` (`o1 == o2`) thực hiện **so sánh địa chỉ tham chiếu** (Reference Equality). Vì `o1` và `o2` trỏ tới hai hộp (box) nằm ở hai địa chỉ khác nhau trên Heap nên `o1 == o2` trả về `False`.',
      '- Ngược lại, `o1.Equals(o2)` là phương thức ảo (`virtual`) được kiểu `System.Double` ghi đè để **so sánh giá trị bên trong hộp** (`4.5 == 4.5`), nên trả về `True`. Ghép với chuỗi `" "` in ra `False True`.',
      '⚠️ Bẫy thường gặp: Rất nhiều sinh viên nhầm với kiểu `string` (vốn nạp chồng `==` để so sánh nội dung và có String Interning) nên chọn nhầm `True True`.'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1655,
    questionText: [
      'Cho đoạn mã C# sử dụng tham số mảng biến thiên `params` và phép chia số học (trích đề thi .NET DUT):',
      '```csharp',
      'static double CalcAverage(int count, params int[] arr) {',
      '    int sum = 0;',
      '    foreach (int x in arr) sum += x;',
      '    return sum / count;',
      '}',
      'static void Main() {',
      '    Console.WriteLine(CalcAverage(4, 3, 4, 5, 6));',
      '}',
      '```',
      'Giá trị thực tế được in ra màn hình khi chạy chương trình là bao nhiêu?'
    ].join('\n'),
    options: [
      'In ra `4` do phép chia hai số nguyên thực hiện trước khi ép sang `double`.',
      'In ra `4.5` do kiểu trả về của hàm `CalcAverage` được khai báo là `double`.',
      'Báo lỗi biên dịch vì truyền 5 đối số vào hàm chỉ khai báo 2 tham số.',
      'Ném ngoại lệ `InvalidCastException` tại thời điểm chạy khi trả về `int`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi: Từ khóa `params` cho phép gom các đối số rời rạc cuối cùng (`3, 4, 5, 6`) thành mảng `int[] arr`. Tuy nhiên trong C#, kiểu của phép chia `sum / count` được quyết định hoàn toàn bởi **kiểu của hai toán hạng** chứ không phải kiểu trả về của hàm!',
      '✅ Giải thích từng bước chạy code:',
      '- `count = 4`, mảng `arr = { 3, 4, 5, 6 }` có tổng `sum = 3 + 4 + 5 + 6 = 18`.',
      '- Ở biểu thức `sum / count`, cả `sum` (`18`) và `count` (`4`) đều có kiểu `int`, nên C# thực hiện **chia nguyên**: `18 / 4 = 4` (phần dư `.5` bị cắt bỏ ngay lập tức).',
      '- Sau đó giá trị nguyên `4` mới được ép ngầm định (implicit widening conversion) lên `double` là `4.0`, và `Console.WriteLine(4.0)` in ra `4`.',
      '⚠️ Bẫy thường gặp: Đề thi gài kiểu trả về `static double` để bẫy thí sinh chọn `4.5`. Muốn ra `4.5` bắt buộc phải ép kiểu ít nhất một toán hạng như `(double)sum / count`.'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1645,
    questionText: [
      'Cho đoạn mã C# kiểm tra tính kết hợp (associativity) của toán tử gán kết hợp:',
      '```csharp',
      'int x = 8, b = 16, c = 64;',
      'x /= c /= b;',
      'Console.WriteLine($"{x} {b} {c}");',
      '```',
      'Kết quả in ra màn hình của đoạn mã trên là gì?'
    ].join('\n'),
    options: [
      'In ra `2 16 4` vì toán tử gán kết hợp từ phải sang trái.',
      'In ra `0 16 64` vì phép chia thực hiện tuần tự từ trái sang phải.',
      'In ra `2 16 64` vì biến `c` chỉ truyền giá trị tạm mà không bị gán lại.',
      'Báo lỗi biên dịch vì C# không cho phép viết hai toán tử `/=` trên một dòng.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi: Trong C#, hầu hết các toán tử hai ngôi số học (`+`, `-`, `*`, `/`) đều kết hợp **từ trái sang phải** (left-associative), NGOẠI TRỪ nhóm **toán tử gán** (`=`, `+=`, `-=`, `*=`, `/=`) và `??` kết hợp **từ phải sang trái** (right-associative).',
      '✅ Giải thích từng bước chạy code:',
      '- Biểu thức `x /= c /= b` được trình biên dịch nhóm từ phải sang trái thành `x /= (c /= b)`.',
      '- Bước 1: Tính `c /= b` tức `c = 64 / 16 = 4`. Biến `c` nhận giá trị mới là `4` và biểu thức ngoặc trả về `4`.',
      '- Bước 2: Tính `x /= 4` tức `x = 8 / 4 = 2`. Biến `b` giữ nguyên là `16`. Do đó kết quả in ra là `2 16 4`.',
      '⚠️ Bẫy thường gặp: Nếu tính nhầm từ trái sang phải `(8 / 64) / 16 = 0` sẽ ra đáp án sai `0 16 64`.'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1635,
    questionText: [
      'Cho đoạn mã C# xuất hiện trong đề thi cuối kỳ .NET DUT:',
      '```csharp',
      'static void Main(string[] args) {',
      '    int i = 30;',
      '    int j = 25 % 25;',
      '    if (Convert.ToBoolean(Convert.ToInt32(i = j)))',
      '        Console.WriteLine("In if");',
      '    else',
      '        Console.WriteLine("In else");',
      '    Console.WriteLine("In main");',
      '}',
      '```',
      'Kết quả xuất ra màn hình khi chạy chương trình là gì?'
    ].join('\n'),
    options: [
      'In ra hai dòng: dòng đầu là `In else`, dòng thứ hai là `In main`.',
      'In ra hai dòng: dòng đầu là `In if`, dòng thứ hai là `In main`.',
      'Chỉ in ra duy nhất một dòng `In else` rồi kết thúc chương trình.',
      'Báo lỗi biên dịch vì trong điều kiện `if` sử dụng phép gán `i = j`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi: Trong C#, điều kiện của `if (...)` bắt buộc phải có kiểu `bool` (không cho phép truyền trực tiếp `int` như C/C++). Tuy nhiên ở đây biểu thức gán `i = j` (trả về `int`) đã được bọc qua `Convert.ToBoolean(...)` nên hoàn toàn hợp lệ về kiểu!',
      '✅ Giải thích từng bước chạy code:',
      '- `j = 25 % 25 = 0` (chia hết nên số dư bằng `0`).',
      '- Trong `i = j`, biến `i` bị gán giá trị `0` và toàn bộ biểu thức gán trả về `0`.',
      '- `Convert.ToInt32(0)` trả về `0`; tiếp theo `Convert.ToBoolean(0)` chuyển số `0` thành `false` (mọi số khác `0` mới thành `true`).',
      '- Vì điều kiện `if (false)`, nhánh `else` được chạy in ra `In else`, sau đó thoát khỏi `if-else` chạy tiếp lệnh cuối in ra `In main`.',
      '⚠️ Bẫy thường gặp: Nhầm `i = j` là so sánh `i == j`, hoặc tưởng `i = j` trong C# luôn lỗi biên dịch mà không để ý hàm `Convert.ToBoolean` bọc bên ngoài.'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1625,
    questionText: [
      'Cho chương trình C# so sánh sự khác biệt giữa truyền tham trị và truyền tham chiếu `ref` (trích đề thi .NET DUT):',
      '```csharp',
      'static void Func1(int n) { n++; Console.Write(n); }',
      'static void Func2(ref int n) { n++; Console.Write(n); }',
      'static void Main() {',
      '    int n = 1;',
      '    Func1(n); Console.Write(n);',
      '    Console.Write(n);',
      '    Func2(ref n); Console.Write(n);',
      '}',
      '```',
      'Chuỗi ký tự nào được in ra màn hình khi thực thi `Main()`?'
    ].join('\n'),
    options: [
      'In ra chuỗi `21122` trên màn hình Console.',
      'In ra chuỗi `22233` trên màn hình Console.',
      'In ra chuỗi `21121` trên màn hình Console.',
      'In ra chuỗi `11122` trên màn hình Console.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi: Truyền tham trị (`Func1(int n)`) tạo bản sao cục bộ trên Stack nên `n++` bên trong hàm không ảnh hưởng biến `n` của `Main`. Ngược lại, `Func2(ref int n)` truyền thẳng bí danh vùng nhớ của `n` ở `Main` nên mọi thay đổi đều giữ nguyên sau khi hàm kết thúc.',
      '✅ Giải thích từng bước chạy code:',
      '1. Ban đầu `n = 1`. Gọi `Func1(n)`: bản sao cục bộ tăng lên `2` và in `2`. Ra khỏi `Func1`, biến `n` ở `Main` vẫn là `1`.',
      '2. Hai lệnh `Console.Write(n)` tiếp theo lần lượt in `1` và `1` (chuỗi tạm thời: `211`).',
      '3. Gọi `Func2(ref n)`: biến `n` gốc tăng trực tiếp từ `1` lên `2` và in `2`. Ra khỏi `Func2`, lệnh `Console.Write(n)` cuối cùng in giá trị mới của `n` là `2`. Ghép toàn bộ được `21122`.',
      '⚠️ Bẫy thường gặp: Quên rằng sau `Func2(ref n)`, lệnh `Console.Write(n)` cuối cùng in giá trị đã bị thay đổi (`2`) chứ không còn là `1`.'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1615,
    questionText: [
      'Cho đoạn mã C# kiểm tra khớp chữ ký tham số `ref` khi gọi hàm (trích đề thi cuối kỳ .NET DUT):',
      '```csharp',
      'static int Func(int var_a, int var_b, ref int var_c) {',
      '    var_b = var_a + var_a * var_a;',
      '    var_c = var_a * var_a + var_b;',
      '    return 0;',
      '}',
      'static void Main(string[] args) {',
      '    int var_a = 5, var_b = 0, var_c = 0;',
      '    Func(var_a, ref var_b, ref var_c);',
      '    Console.Write("{0}, {1}", var_b, var_c);',
      '}',
      '```',
      'Điều gì xảy ra khi biên dịch và chạy chương trình trên?'
    ].join('\n'),
    options: [
      'Báo lỗi biên dịch (`Compile Error`) do thiếu `ref` ở tham số thứ hai.',
      'Chạy thành công và in ra kết quả `30, 55` trên màn hình Console.',
      'Chạy thành công và in ra kết quả `0, 55` trên màn hình Console.',
      'Chạy thành công và in ra kết quả `0, 0` trên màn hình Console.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi: Trong C#, từ khóa `ref` (cũng như `out`) là một phần bắt buộc của chữ ký hàm tại **cả hai phía**: nơi khai báo hàm (method declaration) VÀ lời gọi hàm (call site) phải khớp nhau 100%.',
      '✅ Giải thích đáp án đúng: Ở khai báo `static int Func(int var_a, int var_b, ref int var_c)`, tham số thứ hai `int var_b` là truyền tham trị bình thường (KHÔNG có `ref`). Thế nhưng trong `Main`, lời gọi lại viết `Func(var_a, ref var_b, ref var_c)` có chữ `ref` trước `var_b`. Trình biên dịch C# lập tức báo lỗi `CS1620: Argument 2 must be passed with the \'ref\' keyword` / không khớp chữ ký (`Compile Error`).',
      '⚠️ Bẫy thường gặp: Thí sinh hấp tấp nhẩm ngay `var_b = 5 + 25 = 30`, `var_c = 25 + 30 = 55` để chọn `30, 55` mà không kiểm tra dòng khai báo `int var_b` thiếu `ref`!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1605,
    questionText: [
      'Cho đoạn mã C# kiểm tra phạm vi tên biến cục bộ lồng nhau (trích đề thi cuối kỳ .NET DUT):',
      '```csharp',
      'static void Main(string[] args) {',
      '    int i = 100;',
      '    for (int a = 0; a < 5; a++) {',
      '        int i = 200;',
      '        Console.Write(a * i + " ");',
      '    }',
      '}',
      '```',
      'Kết quả khi biên dịch và thực thi đoạn mã trên là gì?'
    ].join('\n'),
    options: [
      'Báo lỗi biên dịch (`Compile Error`) vì biến cục bộ `i` trong khối `for` trùng tên biến `i` của `Main`.',
      'Chạy bình thường và in ra `0 200 400 600 800 ` do biến `i = 200` che khuất biến ngoài.',
      'Chạy bình thường và in ra `0 100 200 300 400 ` do ưu tiên biến `i = 100` khai báo trước.',
      'Biên dịch thành công nhưng ném ngoại lệ `StackOverflowException` tại thời điểm chạy.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi (Khác biệt lớn giữa C# và C/C++): C# **NGHIÊM CẤM** một khối lệnh con (`for`, `if`, `while`, `{...}`) khai báo một biến cục bộ trùng tên với biến cục bộ đã tồn tại ở khối hàm bao ngoài (lỗi biên dịch `CS0136`).',
      '✅ Giải thích đáp án đúng: Biến `int i = 100;` đã có hiệu lực trong toàn bộ thân hàm `Main`. Việc khai báo lại `int i = 200;` bên trong thân vòng lặp `for` nằm trong cùng phạm vi hàm `Main` khiến trình biên dịch C# từ chối biên dịch ngay lập tức để ngăn lỗi che khuất biến vô tình.',
      '⚠️ Bẫy thường gặp: Sinh viên từng học C hoặc C++ quen với cơ chế Variable Shadowing trong block `{ int i = 200; }` rất dễ chọn nhầm phương án in ra bội số của `200`. Trong C#, biến cục bộ chỉ được che khuất biến cấp trường của `class` (field), tuyệt đối không được che biến cục bộ khác của cùng phương thức!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1595,
    questionText: [
      'Cho hàm đệ quy C# sau đây có điều kiện dừng đặc biệt (trích đề thi giữa kỳ .NET DUT):',
      '```csharp',
      'public int Fact(int n) {',
      '    if (n == 2)',
      '        return 1;',
      '    else',
      '        return Fact(n - 1) * n;',
      '}',
      '```',
      'Khi gọi `Fact(4)`, giá trị trả về chính xác của hàm là bao nhiêu?'
    ].join('\n'),
    options: [
      'Trả về giá trị nguyên `12`.',
      'Trả về giá trị nguyên `24`.',
      'Trả về giá trị nguyên `6`.',
      'Gây lỗi đệ quy vô hạn tràn bộ nhớ Stack.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi: Khi đọc hàm đệ quy trong đề thi, tuyệt đối không đoán theo tên hàm (`Fact` = giai thừa) mà bắt buộc phải lần theo **điều kiện cơ sở (base case)** thực tế được viết trong `if`!',
      '✅ Giải thích từng bước chạy code:',
      '- `Fact(4)`: vì `4 != 2` nên trả về `Fact(3) * 4`.',
      '- `Fact(3)`: vì `3 != 2` nên trả về `Fact(2) * 3`.',
      '- `Fact(2)`: gặp đúng điều kiện dừng `if (n == 2)` nhưng đề bài trả về **`1`** (chứ không phải `2`!).',
      '- Thay ngược lên: `Fact(3) = 1 * 3 = 3`, suy ra `Fact(4) = 3 * 4 = 12`.',
      '⚠️ Bẫy thường gặp: 80% thí sinh thấy chữ `Fact(4)` là khoanh ngay `4! = 24` mà không nhìn dòng `if (n == 2) return 1;` làm mất thừa số `2`!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1585,
    questionText: [
      'Cho đoạn mã C# khai báo bộ hủy (Finalizer / Destructor) như sau (trích đề thi .NET DUT):',
      '```csharp',
      'class Box {',
      '    public int Width;',
      '    public ~Box() {',
      '        Console.WriteLine("Destroyed");',
      '    }',
      '}',
      '```',
      'Nhận định nào sau đây là ĐÚNG khi biên dịch lớp `Box`?'
    ].join('\n'),
    options: [
      'Báo lỗi biên dịch vì Finalizer `~Box()` trong C# không được phép có từ khóa phạm vi truy cập `public` hay tham số.',
      'Biên dịch thành công và in ra `Destroyed` ngay tức thì tại dòng kết thúc khối hàm `Main()`.',
      'Biên dịch thành công nhưng chỉ chạy khi lập trình viên gọi tường minh lệnh `delete box;` trong mã.',
      'Báo lỗi biên dịch vì trong C# bộ hủy bắt buộc phải khai báo kèm từ khóa `virtual` hoặc `override`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi: Trong C#, Finalizer (`~ClassName()`) được trình biên dịch tự động chuyển đổi thành phương thức `protected override void Finalize()` để chỉ riêng bộ thu gom rác **Garbage Collector (GC)** gọi ngầm định.',
      '✅ Giải thích đáp án đúng: Theo đặc tả ngôn ngữ C#, một Finalizer **không được phép có access modifier** (`public`, `private`, `protected`...) và **không được phép có tham số** cũng như không thể gọi trực tiếp từ code. Việc viết `public ~Box()` gây lỗi biên dịch `CS0106: The modifier \'public\' is not valid for this item` ngay lập tức.',
      '⚠️ Bẫy thường gặp: Nhầm với C++ (nơi destructor `~Box()` thường đặt dưới nhãn `public:`). Khi cần giải phóng tài nguyên chủ động có kiểm soát thời điểm trong C#, ta phải cài đặt giao diện `IDisposable.Dispose()` kết hợp khối `using`.'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1575,
    questionText: [
      'Cho đoạn mã C# khai báo một hàm ngay bên trong thân phương thức `Main` (trích đề thi .NET DUT):',
      '```csharp',
      'class Program {',
      '    static void Main(string[] args) {',
      '        void PrintGreeting() {',
      '            Console.Write("hi");',
      '        }',
      '        PrintGreeting();',
      '    }',
      '}',
      '```',
      'Kết quả khi biên dịch và chạy chương trình trên bằng trình biên dịch C# hiện đại (C# 7.0 trở lên) là gì?'
    ].join('\n'),
    options: [
      'Biên dịch và chạy hợp lệ, in ra `hi` nhờ tính năng Local Functions (hàm cục bộ) của C#.',
      'Báo lỗi biên dịch vì C# tuyệt đối không cho phép khai báo hàm lồng bên trong một phương thức khác.',
      'Báo lỗi biên dịch vì hàm `PrintGreeting()` thiếu từ khóa `static` khi nằm trong hàm `static Main`.',
      'Biên dịch thành công nhưng không in ra gì vì hàm cục bộ chỉ chạy thông qua đối tượng `Delegate`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi: Từ phiên bản **C# 7.0**, Microsoft chính thức bổ sung tính năng **Local Functions** (Hàm cục bộ), cho phép định nghĩa một phương thức trợ giúp ngay bên trong thân của một phương thức, constructor, property accessor hoặc lambda khác.',
      '✅ Giải thích đáp án đúng: `void PrintGreeting()` là một Local Function hoàn toàn hợp lệ nằm trong phạm vi `Main` (chỉ có thể được gọi bên trong `Main` và có thể bắt các biến cục bộ của `Main`, trừ khi gắn thêm `static` từ C# 8.0). Lời gọi `PrintGreeting();` thực thi bình thường và in ra `hi`.',
      '⚠️ Đính chính tài liệu sinh viên: Một số tài liệu ôn thi cũ (soạn từ thời C# 2.0–6.0) hoặc đáp án truyền tay ghi nhầm câu này là `Compile Error`. Trên mọi trình biên dịch .NET chuẩn hiện nay (C# 7.0+), mã này chạy ra `hi` 100%.'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1565,
    questionText: [
      'Cho hai vòng lặp `while` liên tiếp sử dụng hậu tố `var_x++` và tiền tố `++var_x` (trích đề thi .NET DUT):',
      '```csharp',
      'int var_x = 0;',
      'while (var_x++ < 5)',
      '    Console.Write(var_x);',
      'var_x = 0;',
      'while (++var_x < 5)',
      '    Console.Write(var_x);',
      '```',
      'Kết quả chính xác in ra màn hình là gì?'
    ].join('\n'),
    options: [
      'In ra chuỗi `123451234` trên màn hình Console.',
      'In ra chuỗi `012341234` trên màn hình Console.',
      'In ra chuỗi `123412345` trên màn hình Console.',
      'In ra chuỗi `123450123` trên màn hình Console.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi: Dù dùng `var_x++ < 5` hay `++var_x < 5`, phép tăng `1` đơn vị đều đã hoàn tất **trước khi** bước vào dòng lệnh `Console.Write(var_x)` trong thân vòng lặp; điểm khác nhau nằm ở giá trị đem đi so sánh với `< 5`!',
      '✅ Giải thích từng bước chạy code:',
      '- Vòng lặp 1 (`var_x++ < 5`): so sánh giá trị CŨ với `5` rồi mới cộng `1` trước khi in. Các lần kiểm tra: `0 < 5` (tăng lên `1`, in `1`), `1 < 5` (in `2`), `2 < 5` (in `3`), `3 < 5` (in `4`), `4 < 5` (tăng lên `5`, in `5`), `5 < 5` sai -> thoát. Vòng 1 in ra `12345`.',
      '- Vòng lặp 2 (`++var_x < 5`): cộng `1` trước rồi lấy giá trị MỚI so sánh với `5`. Các lần kiểm tra: tăng lên `1 < 5` (in `1`), `2 < 5` (in `2`), `3 < 5` (in `3`), `4 < 5` (in `4`), tăng lên `5 < 5` sai -> thoát ngay không in `5`. Vòng 2 in ra `1234`.',
      '- Ghép hai vòng lại được `123451234`.',
      '⚠️ Bẫy thường gặp: Tưởng `var_x++` in giá trị cũ `0` ở lần đầu nên chọn nhầm `012341234`.'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1555,
    questionText: [
      'Cho hai vòng lặp `for` lồng nhau có sử dụng câu lệnh `continue` (trích đề thi .NET DUT):',
      '```csharp',
      'for (int i = 0; i < 4; i++) {',
      '    for (int j = 0; j < 3; j++) {',
      '        if (i > 1)',
      '            continue;',
      '        Console.Write("1");',
      '    }',
      '}',
      '```',
      'Kết quả xuất ra màn hình khi thực thi đoạn mã trên là gì?'
    ].join('\n'),
    options: [
      'In ra chuỗi `111111` (gồm đúng 6 chữ số `1`).',
      'In ra chuỗi `111` (gồm đúng 3 chữ số `1`).',
      'In ra chuỗi `1111` (gồm đúng 4 chữ số `1`).',
      'In ra chuỗi `111111111` (gồm đúng 9 chữ số `1`).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi: Lệnh `continue` chỉ bỏ qua phần còn lại của lần lặp hiện tại ở vòng lặp trong cùng chứa nó (hoặc bỏ qua lệnh `Console.Write("1")`), hoàn toàn không làm thay đổi điều kiện `i > 1`.',
      '✅ Giải thích từng bước chạy code:',
      '- Khi `i = 0`: điều kiện `i > 1` sai, vòng trong chạy `j = 0, 1, 2` in ra **3** chữ số `1` (`111`).',
      '- Khi `i = 1`: điều kiện `1 > 1` vẫn sai (`1` không lớn hơn `1`!), vòng trong tiếp tục chạy `j = 0, 1, 2` in thêm **3** chữ số `1` nữa (`111`).',
      '- Khi `i = 2` và `i = 3`: điều kiện `i > 1` đúng ở mọi bước `j`, lệnh `continue` bỏ qua `Console.Write("1")` nên không in thêm ký tự nào. Tổng cộng có `3 + 3 = 6` chữ số `1` (`111111`).',
      '⚠️ Đính chính tài liệu cũ: Trong file JSON cũ chưa rà soát, câu này từng bị lỗi OCR mất phương án `111111`. Đếm chuẩn xác với `i = 0` và `i = 1` mỗi vòng 3 lần cho kết quả đúng là `111111`.'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1545,
    questionText: 'Khi so sánh cơ chế quản lý bộ nhớ của Garbage Collector (GC) trên CLR (.NET) với lập trình viên viết lớp quản lý kết nối File / Socket / Database, phát biểu nào sau đây phản ánh ĐÚNG bản chất kỹ thuật?',
    options: [
      'GC tự động thu hồi bộ nhớ đối tượng trên Managed Heap theo 3 thế hệ (Gen 0, 1, 2) nhưng không tự đóng tức thời tài nguyên Unmanaged, nên cần cài đặt `IDisposable` và dùng khối `using`.',
      'GC tự động giải phóng cả biến cục bộ trên Stack lẫn tài nguyên Unmanaged ngay tại thời điểm biến ra khỏi phạm vi hàm mà không cần `IDisposable`.',
      'GC chia Managed Heap thành 5 thế hệ (Gen 0 đến Gen 4) và bắt buộc lập trình viên phải gọi toán tử `delete` hoặc `GC.Collect()` sau mỗi câu lệnh `new`.',
      'GC chỉ thu hồi các biến Value Type như `int`, `double`, `struct`, còn các đối tượng Reference Type trên Managed Heap phải giải phóng thủ công bằng hàm `free()`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Bộ thu gom rác **Garbage Collector (GC)** của CLR quản lý vùng nhớ **Managed Heap** theo thuật toán phân thế hệ gồm đúng **3 thế hệ (Generation 0, Generation 1, Generation 2)** — trong đó Gen 0 chứa đối tượng mới tạo ngắn hạn được quét thường xuyên nhất, Gen 2 chứa đối tượng sống lâu dài.',
      '✅ Giải thích đáp án đúng: Thời điểm GC chạy là **không tất định** (non-deterministic — chỉ kích hoạt khi áp lực bộ nhớ Heap tăng) và GC không trực tiếp hiểu các handle hệ điều hành (Unmanaged resources như file handle, kết nối SQL, socket). Vì vậy .NET quy ước mẫu `IDisposable.Dispose()` đi kèm câu lệnh `using (...)` (tự sinh khối `try/finally` gọi `Dispose()`) để giải phóng tài nguyên Unmanaged ngay tức khắc.',
      '⚠️ Bẫy thường gặp: Biến cục bộ trên Stack tự giải phóng khi thu hồi Stack Frame của hàm chứ không do GC quét; và C# hoàn toàn KHÔNG có toán tử `delete` hay `free()` (nếu đề hỏi toán tử giải phóng bộ nhớ trong C#, đáp án là `None of the mentioned`).'
    ].join('\n')
  },

  // ==================== MEDIUM (22 câu) ====================
  {
    difficulty: 'medium',
    difficultyRating: 1440,
    questionText: [
      'Cho đoạn mã C# minh họa cơ chế Boxing giá trị nguyên (trích đề thi giữa kỳ .NET DUT):',
      '```csharp',
      'int i = 123;',
      'object o = i;',
      'i = 456;',
      'Console.WriteLine($"value = {i}, object = {o}");',
      '```',
      'Kết quả xuất ra màn hình khi thực thi đoạn mã trên là gì?'
    ].join('\n'),
    options: [
      'In ra `value = 456, object = 123`.',
      'In ra `value = 456, object = 456`.',
      'In ra `value = 123, object = 123`.',
      'In ra `value = 123, object = 456`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Khi gán `object o = i;`, CLR thực hiện **Boxing** bằng cách **sao chép giá trị `123`** từ biến `i` trên Stack sang một vùng nhớ đối tượng độc lập mới trên Managed Heap.',
      '✅ Giải thích đáp án đúng: Vì hộp `o` trên Heap chứa bản sao độc lập của `123`, nên khi dòng tiếp theo gán `i = 456;` trên Stack, vùng nhớ trên Heap của `o` hoàn toàn không bị ảnh hưởng. Kết quả in ra là `value = 456, object = 123`.',
      '⚠️ Bẫy thường gặp: Tưởng `object o = i` tạo con trỏ tham chiếu trực tiếp vào biến `i` trên Stack nên chọn nhầm `456, 456`.'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1430,
    questionText: [
      'Cho đoạn mã C# truyền mảng qua từ khóa `ref` (trích đề thi .NET DUT):',
      '```csharp',
      'static void AddFive(ref int[] arr) {',
      '    for (int i = 0; i < arr.Length; i++)',
      '        arr[i] = arr[i] + 5;',
      '}',
      'static void Main() {',
      '    int[] data = { 1, 2, 3, 4, 5 };',
      '    AddFive(ref data);',
      '    foreach (int x in data) Console.Write(x);',
      '}',
      '```',
      'Chuỗi kết quả nào được in ra màn hình?'
    ].join('\n'),
    options: [
      'In ra chuỗi `678910` liên tiếp không khoảng trắng.',
      'In ra chuỗi `12345` vì mảng trong C# là kiểu giá trị.',
      'In ra chuỗi `6 7 8 9 10` cách nhau bởi dấu cách.',
      'Báo lỗi biên dịch vì không được dùng `ref` với kiểu mảng `int[]`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Mảng (`int[]`) trong C# vốn đã là **Reference Type** (kiểu tham chiếu), và việc truyền kèm `ref int[] arr` càng cho phép hàm sửa trực tiếp các phần tử (thậm chí gán mảng mới `arr = new int[...]` cũng cập nhật ra ngoài).',
      '✅ Giải thích từng bước chạy code: Các phần tử `{ 1, 2, 3, 4, 5 }` lần lượt được cộng `5` thành `{ 6, 7, 8, 9, 10 }`. Vòng `foreach` dùng `Console.Write(x)` không có dấu cách hay xuống dòng nên ghép liền các số thành `678910`.',
      '⚠️ Bẫy thường gặp: Không để ý `Console.Write(x)` khác với `Console.Write(x + " ")` nên chọn nhầm đáp án có khoảng trắng.'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1420,
    questionText: [
      'Cho hai đoạn mã so sánh chuỗi `string` trong C# (tổng hợp từ đề thi giữa kỳ & cuối kỳ .NET DUT):',
      '```csharp',
      'string a1 = "I love You";',
      'string a2 = a1;',
      'string b1 = "olleH";',
      'string b2 = "olleh";',
      'Console.WriteLine($"{a1 == a2} {a1.Equals(a2)} | {b1 == b2} {b1.Equals(b2)}");',
      '```',
      'Kết quả xuất ra màn hình là gì?'
    ].join('\n'),
    options: [
      'In ra `True True | False False`.',
      'In ra `True True | True True`.',
      'In ra `False True | False False`.',
      'In ra `True False | False True`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Khác biệt quan trọng giữa C# và Java): Trong C#, lớp `System.String` đã **nạp chồng toán tử `==`** để thực hiện **so sánh nội dung chuỗi phân biệt chữ hoa - chữ thường** (ordinal case-sensitive content equality), hoạt động giống hệt `Equals()`!',
      '✅ Giải thích đáp án đúng:',
      '- Cặp `a1` và `a2` cùng tham chiếu chuỗi `"I love You"` nên cả `a1 == a2` và `a1.Equals(a2)` đều là `True`.',
      '- Cặp `b1` (`"olleH"` có chữ `H` hoa) và `b2` (`"olleh"` có chữ `h` thường) khác mã Unicode ở ký tự cuối nên cả `b1 == b2` và `b1.Equals(b2)` đều là `False` (tương ứng `Unequal` / `Unequal` trong đề cuối kỳ).',
      '⚠️ Đính chính tài liệu mạng: C# hoàn toàn KHÔNG có hàm `strcmp(s1, s2)` của ngôn ngữ C; để so sánh không phân biệt hoa thường trong C#, ta dùng `string.Equals(b1, b2, StringComparison.OrdinalIgnoreCase)`.'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1410,
    questionText: 'Bạn có biến `object o` có thể đang tham chiếu tới một đối tượng `Rectangle` hoặc một kiểu không tương thích khác. Cách viết nào thực hiện ép kiểu an toàn sang `Rectangle` mà KHÔNG ném ngoại lệ `InvalidCastException` nếu ép thất bại?',
    options: [
      'Sử dụng toán tử `as`: `Rectangle r = o as Rectangle;` (trả về `null` nếu không tương thích).',
      'Sử dụng ép kiểu tường minh kiểu C: `Rectangle r = (Rectangle)o;` (tự động trả về `null` nếu sai kiểu).',
      'Sử dụng toán tử `is` trực tiếp để gán: `Rectangle r = (o is Rectangle);` mà không cần ép kiểu.',
      'Sử dụng hàm `Convert.ToInt32(o)` rồi gán trực tiếp kết quả sang biến tham chiếu `Rectangle r`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: C# cung cấp hai toán tử kiểm tra/ép kiểu thời gian chạy là `is` và `as`:',
      '- `o is Rectangle`: trả về giá trị logic **`bool`** (`true` hoặc `false`), hoặc kết hợp Pattern Matching `if (o is Rectangle r)`.',
      '- `o as Rectangle`: thử ép tham chiếu sang `Rectangle`; nếu thành công trả về tham chiếu kiểu `Rectangle`, nếu thất bại trả về **`null`** mà **không ném ngoại lệ**.',
      '✅ Giải thích đáp án đúng: `Rectangle r = o as Rectangle;` là cú pháp chuẩn mực để ép kiểu tham chiếu/nullable an toàn không phát sinh chi phí bắt ngoại lệ, sau đó chỉ cần kiểm tra `if (r != null)`.',
      '⚠️ Bẫy thường gặp: Ép trực tiếp `(Rectangle)o` sẽ ném `InvalidCastException` ngay tại runtime nếu `o` không phải `Rectangle`; còn toán tử `as` chỉ dùng được với kiểu tham chiếu (Reference Type) hoặc kiểu Nullable (`int?`), không dùng được cho Value Type thuần (`int`).'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1400,
    questionText: 'Trong câu lệnh rẽ nhánh `switch (expression)` truyền thống của C# (trước khi dùng pattern matching nâng cao), biểu thức `expression` KHÔNG THỂ nhận kiểu dữ liệu nào trong các lựa chọn dưới đây?',
    options: [
      'Một đối tượng thuộc kiểu `class` tự định nghĩa tùy ý.',
      'Kiểu số nguyên dài 64-bit `long` (`System.Int64`).',
      'Kiểu số nguyên không dấu 8-bit `byte` (`System.Byte`).',
      'Kiểu số nguyên ngắn 16-bit `short` (`System.Int16`).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Trong C#, biểu thức điều khiển của `switch` cổ điển hỗ trợ đầy đủ các kiểu số nguyên (`sbyte`, `byte`, `short`, `ushort`, `int`, `uint`, `long`, `ulong`), `char`, `bool`, `enum` và đặc biệt là cả **`string`**.',
      '✅ Giải thích đáp án đúng: Một thực thể `class` tùy ý (không định nghĩa toán tử chuyển đổi ngầm định về các kiểu cơ sở trên và không dùng pattern matching của C# 7+) không thể đặt làm hằng nhãn so sánh truyền thống của `switch`.',
      '⚠️ Đính chính đáp án sai trong tài liệu truyền tay: Trong file ôn tập sinh viên truyền tay ("Khoa Lê"), câu này từng bị đánh dấu nhầm vào `long` do nhầm với ngôn ngữ **Java** (Java cấm `long` trong `switch`, nhưng **C# cho phép `long` và `string` trong `switch` ngay từ C# 1.0**!).'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1390,
    questionText: 'Sự khác biệt cốt lõi giữa hai từ khóa khai báo biến `var` (C# 3.0) và `dynamic` (C# 4.0) trong ngôn ngữ C# là gì?',
    options: [
      '`var` được trình biên dịch suy luận kiểu tĩnh cố định ngay lúc compile-time, còn `dynamic` bỏ qua kiểm tra kiểu lúc biên dịch và phân giải kiểu tại runtime nhờ DLR.',
      '`var` cho phép một biến đổi từ kiểu `int` sang kiểu `string` ở dòng lệnh kế tiếp, còn `dynamic` khóa chặt kiểu dữ liệu ngay từ lần gán đầu tiên.',
      '`var` chỉ dùng được cho biến toàn cục và tham số của phương thức, còn `dynamic` chỉ được phép khai báo cho biến cục bộ bên trong thân hàm.',
      '`var` cấp phát mọi biến kiểu số trên Managed Heap thông qua cơ chế Boxing, còn `dynamic` luôn lưu trữ mọi đối tượng trên bộ nhớ Stack.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi:',
      '- **`var` (Implicitly Typed Local Variable)**: vẫn là **kiểu tĩnh mạnh (statically & strongly typed) 100%**. Khi viết `var x = 10;`, trình biên dịch khóa chặt `x` là `int` ngay lúc biên dịch; nếu dòng sau gán `x = "abc";` sẽ báo lỗi biên dịch ngay. `var` chỉ dùng cho biến cục bộ có khởi tạo giá trị ngay.',
      '- **`dynamic` (Dynamic Language Runtime - DLR)**: trì hoãn toàn bộ việc kiểm tra thành viên và kiểu dữ liệu sang **thời điểm chạy (runtime)**; biến `dynamic` có thể đổi kiểu giá trị trong quá trình chạy và dùng được cho cả tham số, kiểu trả về lẫn thuộc tính lớp.',
      '✅ Giải thích đáp án đúng: Phương án đầu tiên phân biệt chính xác thời điểm kiểm tra kiểu (compile-time của `var` so với runtime qua DLR của `dynamic`).',
      '⚠️ Bẫy thường gặp: Đừng nhầm `var` của C# với `var` của JavaScript — `var` trong C# an toàn kiểu tuyệt đối lúc biên dịch!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1380,
    questionText: 'So sánh hai từ khóa hằng `const` và chỉ đọc `readonly` khi khai báo trường dữ liệu (field) trong một lớp C#, phát biểu nào sau đây là CHÍNH XÁC?',
    options: [
      '`const` phải gán giá trị hằng ngay lúc khai báo (compile-time) và ngầm định là `static`, còn `readonly` có thể gán giá trị lúc chạy bên trong Constructor.',
      '`const` có thể gán lại giá trị mới bên trong Constructor của lớp, còn `readonly` bắt buộc phải biết trước giá trị cố định ngay tại thời điểm biên dịch.',
      '`const` hỗ trợ khởi tạo bằng toán tử `new` cho mọi đối tượng lớp phức tạp, còn `readonly` chỉ áp dụng được cho kiểu số nguyên `int` và `double`.',
      '`const` bắt buộc phải viết kèm từ khóa `static` tường minh trước tên kiểu, nếu không trình biên dịch C# sẽ báo lỗi cú pháp ngay lập tức.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi:',
      '- **`const`**: là hằng số thời gian biên dịch (**compile-time constant**), bắt buộc gán giá trị hằng ngay tại dòng khai báo, chỉ áp dụng cho các kiểu nguyên thủy/`string` (hoặc tham chiếu `null`), và **luôn ngầm định là `static`** (nếu viết `static const` sẽ bị lỗi biên dịch!).',
      '- **`readonly`**: là trường chỉ đọc thời gian chạy (**runtime read-only**), có thể là biến instance hoặc `static`, hỗ trợ mọi kiểu đối tượng (`new List<int>()`) và cho phép gán giá trị tại dòng khai báo **HOẶC bên trong Constructor** của lớp đó.',
      '✅ Giải thích đáp án đúng: Trong kiến trúc thực tế (như Dependency Injection trong ASP.NET MVC), các service/DbContext được inject qua Constructor luôn được lưu vào trường `private readonly` chứ không thể dùng `const`.',
      '⚠️ Bẫy thường gặp: Viết `public static const int Max = 10;` là lỗi biên dịch vì `const` đã mang sẵn bản chất `static`.'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1370,
    questionText: 'Trong ngôn ngữ C#, cú pháp nào truy cập đúng phần tử ở hàng chỉ số `1`, cột chỉ số `3` của một mảng đa chiều hình chữ nhật (Rectangular Multidimensional Array) so với mảng răng cưa (Jagged Array)?',
    options: [
      'Mảng chữ nhật dùng dấu phẩy đơn `int[,] rect` với `rect[1, 3]`, còn mảng răng cưa dùng hai ngoặc vuông `int[][] jag` với `jag[1][3]`.',
      'Mảng chữ nhật dùng hai ngoặc vuông `int[][] rect` với `rect[1][3]`, còn mảng răng cưa dùng dấu phẩy đơn `int[,] jag` với `jag[1, 3]`.',
      'Cả mảng chữ nhật lẫn mảng răng cưa trong C# đều bắt buộc truy cập phần tử thông qua hai cặp ngoặc vuông nối tiếp `myArray[1][3]`.',
      'Mảng chữ nhật trong C# truy cập phần tử bằng cặp ngoặc tròn `rect(1, 3)` giống Visual Basic để phân biệt với mảng răng cưa một chiều.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: C# phân biệt rất rõ hai loại mảng nhiều chiều:',
      '- **Rectangular Array (Mảng chữ nhật `int[,]`)**: mọi hàng có cùng số cột cố định, lưu trên một khối nhớ liên tục duy nhất và truy cập bằng dấu phẩy trong một cặp ngoặc vuông: `rect[1, 3]`.',
      '- **Jagged Array (Mảng răng cưa / mảng của các mảng `int[][]`)**: mỗi phần tử của mảng ngoài là một mảng con độc lập có thể có độ dài khác nhau, truy cập bằng hai cặp ngoặc vuông nối tiếp: `jag[1][3]`.',
      '✅ Giải thích đáp án đúng: `rect[1, 3]` dành cho mảng đa chiều chữ nhật và `jag[1][3]` dành cho mảng răng cưa.',
      '⚠️ Đính chính tài liệu mạng: Một số bộ trắc nghiệm dịch tự động từ C/Java đánh dấu nhầm `myArray[1][3]` cho mảng đa chiều chữ nhật của C#.'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1360,
    questionText: [
      'Cho đoạn mã C# sử dụng vòng lặp `while` kết hợp câu lệnh `break` (trích đề thi .NET DUT):',
      '```csharp',
      'int var_x = 0;',
      'while (var_x < 5) {',
      '    if (var_x == 3)',
      '        break;',
      '    var_x++;',
      '}',
      '```',
      'Thân vòng lặp `while` đã được bước vào thực thi tổng cộng bao nhiêu lần trước khi thoát, và giá trị cuối cùng của `var_x` là bao nhiêu?'
    ].join('\n'),
    options: [
      'Bước vào thân vòng lặp `4` lần (ứng với `var_x = 0, 1, 2, 3`) và kết thúc với `var_x = 3`.',
      'Bước vào thân vòng lặp `3` lần (ứng với `var_x = 0, 1, 2`) và kết thúc với `var_x = 3`.',
      'Bước vào thân vòng lặp `5` lần (ứng với `var_x = 0, 1, 2, 3, 4`) và kết thúc với `var_x = 4`.',
      'Bước vào thân vòng lặp `4` lần (ứng với `var_x = 0, 1, 2, 3`) và kết thúc với `var_x = 4`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi: Số lần thân vòng lặp được thực thi (entered) tính cả lần lặp mà tại đó câu lệnh `if (var_x == 3) break;` được kiểm tra và kích hoạt thoát vòng lặp!',
      '✅ Giải thích từng bước chạy code:',
      '- Lần 1: `var_x = 0 < 5` -> vào thân, `0 == 3` sai -> tăng `var_x` lên `1`.',
      '- Lần 2: `var_x = 1 < 5` -> vào thân, `1 == 3` sai -> tăng `var_x` lên `2`.',
      '- Lần 3: `var_x = 2 < 5` -> vào thân, `2 == 3` sai -> tăng `var_x` lên `3`.',
      '- Lần 4: `var_x = 3 < 5` -> **vào thân lần thứ 4**, gặp `3 == 3` đúng -> thực thi `break;` thoát ngay trước lệnh `var_x++`, nên `var_x` giữ nguyên là `3`.',
      '⚠️ Bẫy thường gặp: Đếm số lần lệnh `var_x++` chạy (`3` lần) rồi trả lời nhầm số lần vào thân vòng lặp là `3`.'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1350,
    questionText: 'Khi biên dịch dự án C# sử dụng các lệnh ghi nhật ký gỡ lỗi của lớp `System.Diagnostics.Debug` (ví dụ `Debug.WriteLine` và `Debug.Assert`), điều gì xảy ra với các lời gọi này khi chuyển cấu hình biên dịch mặc định sang bản `Release`?',
    options: [
      'Có, các lời gọi phương thức của lớp `Debug` tự động bị trình biên dịch lược bỏ khỏi mã IL ở bản `Release` nhờ thuộc tính `[Conditional("DEBUG")]`.',
      'Không, toàn bộ các lời gọi `Debug.WriteLine` vẫn được biên dịch vào mã IL và tiếp tục chạy ngầm làm chậm hiệu năng của bản `Release`.',
      'Trình biên dịch C# sẽ báo lỗi biên dịch và yêu cầu lập trình viên phải xóa thủ công từng dòng `Debug` trước khi xuất bản `Release`.',
      'Các lời gọi `Debug` tự động được CLR chuyển hướng thành hộp thoại `MessageBox.Show` hiển thị thông báo lỗi cho người dùng cuối.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Trong `.NET`, các phương thức của lớp `System.Diagnostics.Debug` được gắn attribute `[Conditional("DEBUG")]`, trong khi lớp `System.Diagnostics.Trace` được gắn `[Conditional("TRACE")]`.',
      '✅ Giải thích đáp án đúng: Ở cấu hình **Debug**, hằng biên dịch `DEBUG` được định nghĩa sẵn nên các lệnh `Debug.*` hoạt động bình thường. Khi chuyển sang cấu hình **Release** mặc định, hằng `DEBUG` bị tắt nên trình biên dịch C# **tự động loại bỏ (strip out)** toàn bộ các lời gọi hàm `Debug.*` khỏi tệp thực thi `.exe`/`.dll`, không gây bất kỳ chi phí hiệu năng nào (trong khi `Trace.*` mặc định vẫn được giữ lại ở cả Debug và Release).',
      '⚠️ Bẫy thường gặp: Vì toàn bộ dòng gọi `Debug.Assert(FuncWithSideEffect())` bị xóa sạch ở bản Release, tuyệt đối không đặt biểu thức làm thay đổi dữ liệu nghiệp vụ bên trong lời gọi `Debug`!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1340,
    questionText: 'Trong nền tảng .NET Framework, cơ chế bảo mật Code Access Security (CAS) có vai trò chính xác là gì?',
    options: [
      'Kiểm soát quyền truy cập tài nguyên hệ thống và giới hạn thao tác mà đoạn mã được phép chạy dựa trên nguồn gốc/bằng chứng.',
      'Mã hóa toàn bộ mã nguồn C# thành tập tin nhị phân chống dịch ngược để lập trình viên khác không thể đọc được thuật toán bên trong.',
      'Đặt mật khẩu khóa cứng tập tin `.dll` và `.exe` trên ổ đĩa Windows để chỉ tài khoản Administrator mới nhấp đúp mở được chương trình.',
      'Tự động sửa các lỗi tràn bộ đệm và lỗi chia cho 0 trong mã nguồn C# trước khi trình biên dịch JIT chuyển sang mã máy.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Khác với Role-Based Security (kiểm tra quyền của **người dùng** đang đăng nhập), **Code Access Security (CAS)** kiểm tra độ tin cậy của **chính đoạn mã / assembly** (ví dụ mã tải từ mạng Internet/Intranet hay chạy từ ổ đĩa cục bộ).',
      '✅ Giải thích đáp án đúng: CAS giới hạn tập quyền (Permissions như `FileIOPermission`, `RegistryPermission`, `SqlClientPermission`) mà một đoạn mã được phép thực hiện đối với tài nguyên và thao tác hệ thống, ngay cả khi người dùng đang chạy ứng dụng đó có quyền Admin!',
      '⚠️ Đính chính tài liệu cũ: Trong bộ đề JSON cũ chưa hiệu đính, câu này từng bị gán sai đáp án sang "ngăn truy cập dll và exe". Định nghĩa chuẩn của Microsoft là kiểm soát quyền truy cập tài nguyên & thao tác của bản thân đoạn mã (code).'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1330,
    questionText: 'Để chia sẻ một Shared Assembly cho nhiều ứng dụng .NET khác nhau trên cùng một máy chủ nhằm giải quyết triệt để vấn đề "DLL Hell", quy trình chuẩn bắt buộc gồm những bước nào?',
    options: [
      'Ký Assembly bằng khóa mật mã tạo định danh Strong Name rồi cài đặt vào Global Assembly Cache (GAC) qua công cụ `GacUtil.exe`.',
      'Đổi phần mở rộng của tập tin thư viện từ `.dll` sang `.exe` rồi sao chép trực tiếp vào thư mục `C:\\Windows\\Temp` của hệ điều hành.',
      'Khai báo toàn bộ các lớp trong thư viện với từ khóa `internal` rồi nén thành tệp `.zip` đặt cùng thư mục với trình biên dịch `csc.exe`.',
      'Xóa bỏ hoàn toàn phần Manifest của Assembly để mọi phiên bản cũ và mới của thư viện dùng chung cùng một định danh duy nhất.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: "DLL Hell" là sự cố kinh điển thời COM/Win32 khi ứng dụng B cài đè bản `.dll` mới làm hỏng ứng dụng A vốn cần bản `.dll` cũ trùng tên.',
      '✅ Giải thích đáp án đúng: .NET khắc phục triệt để DLL Hell bằng cách phân biệt **Private Assembly** (nằm riêng trong thư mục `bin` của từng ứng dụng) và **Shared Assembly** (lưu tập trung trong **Global Assembly Cache - GAC**). Để đưa vào GAC bằng công cụ **`GacUtil.exe`**, assembly bắt buộc phải có **Strong Name** (được ký cặp khóa bất đối xứng `.snk`), cho phép GAC lưu song song (side-by-side execution) nhiều phiên bản `1.0.0.0` và `2.0.0.0` của cùng một tên DLL mà không xung đột!',
      '⚠️ Bẫy thường gặp: Một Private Assembly không có Strong Name tuyệt đối không thể đăng ký vào GAC.'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1320,
    questionText: 'Trong kiến trúc thực thi của .NET, sự phối hợp giữa Common Type System (CTS) và Common Language Specification (CLS) giúp giải quyết bài toán đa ngôn ngữ (Language Interoperability) như thế nào?',
    options: [
      'CTS định nghĩa toàn bộ hệ thống kiểu chuẩn của CLR, còn CLS là tập con quy tắc tối thiểu để các ngôn ngữ .NET tương tác liên thông.',
      'CLS là tập siêu lớn bao trùm toàn bộ các kiểu dữ liệu cấp thấp của phần cứng, còn CTS chỉ là một tập con nhỏ dành riêng cho ngôn ngữ Visual Basic .NET.',
      'CTS có nhiệm vụ biên dịch trực tiếp mã C# ra mã máy x64, còn CLS là bộ thu gom rác giải phóng vùng nhớ trên Managed Heap.',
      'CTS và CLS chỉ áp dụng cho ứng dụng Console chạy trên Windows, hoàn toàn không có hiệu lực đối với thư viện lớp `.dll` hay ứng dụng Web.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi:',
      '- **CTS (Common Type System)**: đặc tả toàn bộ các kiểu dữ liệu (`System.Int32`, `System.UInt32`, Value Types, Reference Types...) và quy tắc kế thừa trên CLR để `int` của C# và `Integer` của VB.NET biên dịch về đúng cùng một kiểu `System.Int32`.',
      '- **CLS (Common Language Specification)**: là một **tập con (subset)** của CTS, quy định bộ chuẩn chung tối thiểu giữa các ngôn ngữ .NET. Ví dụ C# có kiểu không dấu `uint` (`UInt32` nằm trong CTS), nhưng một số ngôn ngữ .NET khác không hỗ trợ số không dấu nên `uint` **không tuân thủ CLS** (non-CLS-compliant) nếu phơi ra ở API `public`!',
      '✅ Giải thích đáp án đúng: CTS là nền tảng toàn bộ hệ thống kiểu của CLR, còn CLS là bản cam kết tương thích liên ngôn ngữ cho các thành phần `public`/`protected`.',
      '⚠️ Bẫy thường gặp: Nhớ kỹ mối quan hệ tập hợp **CLS ⊂ CTS** (CLS là tập con của CTS, không bao giờ ngược lại).'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1310,
    questionText: 'Khi ứng dụng C# cần thực hiện nối ghép hoặc chỉnh sửa chuỗi văn bản lặp đi lặp lại hàng chục nghìn lần trong vòng lặp, tại sao nên dùng `System.Text.StringBuilder` thay vì toán tử `+` trên kiểu `string`?',
    options: [
      'Vì `string` là bất biến nên mỗi phép `+` đều tạo chuỗi mới trên Heap, còn `StringBuilder` sửa trực tiếp trên bộ đệm ký tự khả biến.',
      'Vì `StringBuilder` là kiểu giá trị (`struct`) được lưu hoàn toàn trên Stack nên không bao giờ dùng tới bộ nhớ Managed Heap.',
      'Vì kiểu `string` trong C# giới hạn độ dài tối đa chỉ 255 ký tự, trong khi `StringBuilder` mới lưu được văn bản dài hơn 255 ký tự.',
      'Vì toán tử `+` trên kiểu `string` chỉ ghép được các chữ số ASCII, không hỗ trợ bảng mã tiếng Việt Unicode UTF-16 như `StringBuilder`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Trong .NET, `System.String` là kiểu tham chiếu **bất biến (Immutable)** — một khi chuỗi đã được tạo trên Heap, nội dung của nó không bao giờ thay đổi được.',
      '✅ Giải thích đáp án đúng: Nếu nối chuỗi bằng `s += "a";` `10.000` lần trong vòng lặp, CLR phải cấp phát `10.000` đối tượng chuỗi trung gian trên Heap rồi sao chép toàn bộ ký tự cũ sang mới (độ phức tạp `O(n^2)`), tạo lượng rác khổng lồ cho GC. Ngược lại, `StringBuilder` duy trì một bộ đệm mảng ký tự co giãn động (**Mutable**), nối thêm bằng `.Append()` đạt độ phức tạp trung bình `O(1)` mỗi lần.',
      '⚠️ Bẫy thường gặp: `StringBuilder` vẫn là một **`class` (Reference Type)** nằm trên Heap (không phải `struct` trên Stack!), và cả `string` lẫn `StringBuilder` đều dùng chuẩn Unicode UTF-16.'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1300,
    questionText: 'Một phương thức C# cần nhận vào 3 tham số lần lượt là một số nguyên 32-bit, một số thực dấu phẩy động chính xác đơn 32-bit (`Single`) và một số thực chính xác kép 64-bit, đồng thời trả về kiểu số thập phân tài chính 128-bit (`decimal`). Khai báo nào sau đây là ĐÚNG cú pháp C# (chuẩn hóa từ đề thi cuối kỳ DUT)?',
    options: [
      '`static decimal Fun(int i, float j, double k) { return (decimal)(i + j + k); }` (hoặc dùng tên kiểu CLR `Single j` viết hoa chữ `S`).',
      '`static decimal Fun(int i, single j, double k) { return (decimal)(i + j + k); }` với từ khóa `single` viết thường.',
      '`decimal static Fun(int i, float j, double k) { return decimal; }` đặt kiểu trả về đứng trước từ khóa `static`.',
      '`static Fun(int i, float j, double k) : decimal { return 0m; }` khai báo kiểu trả về sau dấu hai chấm ở cuối.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Ánh xạ từ khóa C# và kiểu CTS):',
      '- Số nguyên 32-bit: từ khóa C# `int` ↔ kiểu CTS `System.Int32`.',
      '- Số thực chính xác đơn 32-bit: từ khóa C# **`float`** ↔ kiểu CTS **`System.Single`** (viết hoa chữ `S`!).',
      '- Số thực chính xác kép 64-bit: từ khóa C# `double` ↔ kiểu CTS `System.Double`.',
      '- Số thập phân chính xác cao 128-bit: từ khóa C# `decimal` ↔ kiểu CTS `System.Decimal` (hậu tố hằng là `m`/`M`).',
      '✅ Giải thích đáp án đúng: Thứ tự chuẩn của phương thức C# là `[access_modifier] [static] <return_type> <MethodName>(<parameters>)`, trong đó kiểu chính xác đơn phải viết là `float` hoặc `Single` (có `using System;`).',
      '⚠️ Bẫy thường gặp: C# phân biệt hoa thường nghiêm ngặt — không hề tồn tại từ khóa `single` viết thường! Đồng thời `static` phải đứng trước kiểu trả về `decimal` (`static decimal`, không được viết `decimal static`).'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1290,
    questionText: 'Trong nền tảng .NET Framework truyền thống, không gian tên (namespace) hoặc công nghệ nào được sử dụng để tích hợp dịch vụ COM+ (như giao dịch phân tán Distributed Transactions, Object Pooling) và giao tiếp đối tượng liên tiến trình / liên máy tính?',
    options: [
      '`System.EnterpriseServices` dùng để tích hợp dịch vụ COM+, còn `.NET Remoting` (nay được thay thế bởi WCF / gRPC) dùng cho giao tiếp đối tượng liên tiến trình/máy tính.',
      '`System.Drawing` dùng để tích hợp giao dịch phân tán COM+, còn `.NET Threading` dùng để gọi phương thức đối tượng xuyên qua mạng LAN/Internet.',
      '`System.Collections` dùng để quản lý Object Pooling của COM+, còn `System.Text` dùng để truyền thông điệp nhị phân giữa hai máy chủ từ xa.',
      '`System.IO.Compression` dùng để điều phối giao dịch hai pha COM+, còn `GacUtil.exe` dùng để mở kết nối TCP gọi hàm từ xa.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Tổng hợp 2 câu hỏi kiến trúc phân tán trong đề ôn tập .NET DUT):',
      '- Để truy cập các dịch vụ **COM+ Services** (Distributed Transactions, JIT Activation, Object Pooling, Role-based Security) khi xây dựng ứng dụng phân tán trên .NET Framework, lớp C# kế thừa `ServicedComponent` trong namespace **`System.EnterpriseServices`** (cùng với `System.Transactions` cho giao dịch hiện đại).',
      '- Để các đối tượng .NET ở hai AppDomain, hai tiến trình hoặc hai máy tính khác nhau gọi phương thức của nhau qua mạng trong .NET 1.x/2.0, công nghệ gốc là **`.NET Remoting`** (từ .NET 3.0+ được hợp nhất lên **WCF - Windows Communication Foundation**).',
      '✅ Giải thích đáp án đúng: Ghép chuẩn xác `System.EnterpriseServices` với COM+ và `.NET Remoting` với giao tiếp đối tượng từ xa.',
      '⚠️ Đính chính đáp án sai trên mạng: Tài liệu truyền tay của sinh viên từng tô đậm nhầm `.NET Threading` cho câu giao tiếp liên máy và `DCOM` thay cho `COM+`. `.NET Threading` chỉ quản lý đa luồng trong cùng một tiến trình!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1280,
    questionText: 'So sánh hai từ khóa truyền tham số `ref` và `out` trong ngôn ngữ C#, điểm khác biệt bắt buộc ở thời điểm biên dịch là gì?',
    options: [
      'Biến truyền với `ref` bắt buộc phải được khởi tạo giá trị trước khi gọi hàm, còn biến truyền với `out` không cần khởi tạo trước nhưng bắt buộc phải được gán giá trị bên trong hàm trước khi hàm trả về.',
      'Biến truyền với `out` bắt buộc phải được khởi tạo giá trị trước khi gọi hàm, còn biến truyền với `ref` không cần khởi tạo trước nhưng bắt buộc hàm phải gán lại giá trị mới.',
      '`ref` chỉ cho phép truyền các kiểu dữ liệu nguyên thủy như `int` và `double`, còn `out` chỉ cho phép truyền các đối tượng kiểu `class` và `string`.',
      '`ref` tạo ra một bản sao độc lập trên vùng nhớ Heap, còn `out` truyền tham số một chiều chỉ đọc không cho phép thay đổi giá trị bên trong thân hàm.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Cả `ref`, `out` và `in` (C# 7.2+) đều truyền tham chiếu tới vùng nhớ của biến đối số:',
      '- **`ref` (hai chiều vào & ra)**: biến phải có giá trị khởi tạo sẵn trước khi truyền vào; bên trong hàm có quyền đọc hoặc sửa, không bắt buộc phải gán lại.',
      '- **`out` (chuyên đầu ra, ví dụ `int.TryParse("123", out int result)`)**: biến truyền vào không cần khởi tạo trước, bên trong hàm không được đọc trước khi gán và **bắt buộc phải gán giá trị** trên mọi nhánh thoát bình thường của hàm.',
      '- **`in` (tham chiếu chỉ đọc)**: biến phải khởi tạo trước và bên trong hàm bị cấm sửa đổi (tối ưu tránh copy `struct` lớn).',
      '✅ Giải thích đáp án đúng: Tóm tắt chính xác quy tắc kiểm tra khởi tạo biến (definite assignment) của trình biên dịch C# đối với `ref` và `out`.',
      '⚠️ Bẫy thường gặp: Hai phương thức cùng tên chỉ khác nhau giữa `Foo(ref int x)` và `Foo(out int x)` KHÔNG THỂ nạp chồng (overload) cùng nhau vì ở cấp mã IL chúng có chữ ký con trỏ tham chiếu giống nhau!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1270,
    questionText: 'Ba nền tảng công nghệ trụ cột nào đã được Microsoft giới thiệu từ thế hệ .NET Framework 3.0 và hoàn thiện cùng LINQ trong .NET Framework 3.5?',
    options: [
      'WPF (Windows Presentation Foundation), WCF (Windows Communication Foundation) và WF / WWF (Windows Workflow Foundation).',
      'JVM (Java Virtual Machine), Win32 API cổ điển và trình thông dịch VBScript chạy trên trình duyệt Internet Explorer.',
      'Docker Container Engine, Kubernetes Orchestrator và trình biên dịch WebAssembly chạy trực tiếp không cần CLR.',
      'ActiveX Control, giao thức DCOM thuần mã máy không quản lý và thư viện đồ họa Turbo Vision trên hệ điều hành DOS.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Lịch sử các mốc phiên bản .NET thường gặp trong đề thi lý thuyết):',
      '- **.NET 2.0**: bổ sung **Generics**, Nullable types, Anonymous methods, Partial classes.',
      '- **.NET 3.0**: bổ sung bộ tứ công nghệ nền tảng **WPF** (giao diện đồ họa vector XAML), **WCF** (truyền thông hướng dịch vụ SOA hợp nhất Remoting/Web Services), **WF / WWF** (quy trình luồng công việc) và **CardSpace**.',
      '- **.NET 3.5**: bổ sung **LINQ**, Lambda expressions, Extension methods, `var`, Anonymous types và tích hợp nâng cấp WPF/WCF/WF.',
      '- **.NET 4.0 / 4.5**: bổ sung DLR (`dynamic`), Task Parallel Library (TPL) và bất đồng bộ `async` / `await`.',
      '✅ Giải thích đáp án đúng: Trong câu hỏi trắc nghiệm đề thi DUT ("Which features are introduced/integrated in .NET 3.0 / 3.5: WPF, WCF, WWF -> All of the above"), tổ hợp chuẩn là WPF + WCF + WF/WWF.',
      '⚠️ Bẫy thường gặp: Đừng nhầm Generics (ra đời từ .NET 2.0) hay `async/await` (ra đời từ C# 5.0 / .NET 4.5).'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1260,
    questionText: 'Khi cần biểu diễn và tính toán chính xác trên các số nguyên có độ lớn tùy ý không bị giới hạn bởi 64-bit (ví dụ số nguyên dài hàng trăm chữ số trong mật mã học), lập trình viên .NET sử dụng kiểu dữ liệu nào?',
    options: [
      'Kiểu `BigInteger` nằm trong không gian tên `System.Numerics`.',
      'Kiểu `decimal` 128-bit nằm trong không gian tên `System`.',
      'Kiểu `ulong` 64-bit không dấu nằm trong không gian tên `System`.',
      'Kiểu `double` dấu phẩy động 64-bit theo chuẩn IEEE 754.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Được giới thiệu từ .NET Framework 4.0 trong namespace **`System.Numerics`**, cấu trúc bất biến **`BigInteger`** biểu diễn số nguyên có dấu với độ lớn tùy ý (arbitrarily large signed integer), về lý thuyết chỉ bị giới hạn bởi dung lượng RAM khả dụng của máy.',
      '✅ Giải thích đáp án đúng: `ulong` tối đa chỉ lưu tới khoảng `1.84 × 10^19` (64-bit), `decimal` tối đa ~28–29 chữ số có nghĩa, và `double` tuy lưu miền lớn nhưng mất độ chính xác từng chữ số nguyên. Chỉ có `BigInteger` lưu chính xác tuyệt đối số nguyên kích thước bất kỳ mà không bị tràn số (`OverflowException`).',
      '⚠️ Bẫy thường gặp: `BigInteger` là một **`struct` (Value Type)** bất biến chứ không phải `class`, dù bên trong nó tham chiếu mảng `uint[]` động để chứa các chữ số lớn.'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1250,
    questionText: 'Một đơn vị triển khai Assembly (`.dll` hoặc `.exe`) trong .NET bao gồm thành phần siêu dữ liệu Assembly Manifest. Thông tin nào sau đây được lưu trữ bên trong Assembly Manifest?',
    options: [
      'Định danh Assembly (tên, phiên bản, culture), danh sách tệp cấu thành, bảng kiểu công khai và danh sách các Assembly phụ thuộc.',
      'Toàn bộ mã nguồn C# gốc dạng văn bản thuần kèm theo tất cả các dòng chú thích `//` của lập trình viên viết lúc phát triển.',
      'Mật khẩu tài khoản Windows cá nhân của lập trình viên đã nhấn nút Build trên Visual Studio cùng lịch sử duyệt web của máy đó.',
      'Bản sao đầy đủ của hệ quản trị cơ sở dữ liệu SQL Server và toàn bộ các bản ghi dữ liệu thực tế của khách hàng.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Một **Assembly** là đơn vị cơ bản của triển khai, định danh phiên bản, tái sử dụng và bảo mật trong .NET. Nó mang tính **tự mô tả (self-describing)** nhờ chứa **Assembly Manifest** + **Type Metadata** + **Mã CIL/MSIL** + **Resources** (không cần đăng ký phức tạp vào Windows Registry như COM xưa).',
      '✅ Giải thích đáp án đúng: Assembly Manifest đóng vai trò "chứng minh thư" của Assembly, lưu tên, Version 4 phần, Culture, thông tin chữ ký Strong Name (nếu có), danh sách file trong assembly và danh sách chính xác phiên bản các assembly ngoài mà nó phụ thuộc.',
      '⚠️ Bẫy thường gặp: File `.dll`/`.exe` chứa mã trung gian CIL và Metadata chứ KHÔNG chứa file mã nguồn `.cs` gốc hay chú thích `//` (thông tin dòng mã gỡ lỗi nằm ở tệp `.pdb` riêng).'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1240,
    questionText: 'Toán tử kết hợp null (`??` - Null-coalescing) và toán tử truy cập điều kiện null (`?.` - Null-conditional) trong đoạn biểu thức `int len = customer?.Name?.Length ?? 0;` hoạt động như thế nào khi `customer` có giá trị `null`?',
    options: [
      '`customer?.Name?.Length` dừng an toàn tại `customer` trả về `null`, rồi toán tử `?? 0` thay thế bằng `0` mà không ném ngoại lệ.',
      'Chương trình vẫn ném ngoại lệ `NullReferenceException` ngay khi truy cập `.Length` vì thuộc tính `Length` của chuỗi là kiểu giá trị `int` không thể nhận `null`.',
      'Toán tử `?.` tự động khởi tạo một đối tượng `new Customer()` rỗng có chuỗi `Name = ""` trên Managed Heap rồi trả về độ dài bằng `0`.',
      'Trình biên dịch C# báo lỗi cú pháp vì không cho phép kết hợp toán tử `?.` và toán tử `??` trong cùng một câu lệnh gán cho biến kiểu `int`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (C# 6.0+ Null-safety operators):',
      '- **`?.` (Null-conditional / Elvis operator)**: kiểm tra vế trái; nếu là `null` thì ngắt mạch (short-circuit) toàn bộ chuỗi truy cập phía sau và trả về `null` (nếu thành viên cuối là Value Type như `int Length`, kiểu biểu thức tự nâng lên Nullable Value Type `int?`).',
      '- **`??` (Null-coalescing operator)**: trả về toán hạng bên trái nếu nó khác `null`; ngược lại trả về giá trị dự phòng bên phải (`0`), hạ kiểu từ `int?` về `int` an toàn.',
      '✅ Giải thích đáp án đúng: Khi `customer == null`, `customer?.Name?.Length` trả về `(int?)null`, sau đó `null ?? 0` trả về `0`, gán gọn gàng vào `int len` mà không bao giờ dính `NullReferenceException`.',
      '⚠️ Bẫy thường gặp: Từ C# 8.0 còn có toán tử gán kết hợp null `list ??= new List<int>();` (chỉ khởi tạo và gán nếu `list` đang là `null`).'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1230,
    questionText: 'Trong trình biên dịch Just-In-Time (JIT Compiler) của CLR, quá trình chuyển đổi mã trung gian CIL (MSIL) sang mã máy bản địa (Native Machine Code) diễn ra theo nguyên tắc nào?',
    options: [
      'Biên dịch theo nhu cầu từng phương thức ngay lần đầu tiên phương thức đó được gọi tại runtime, sau đó lưu đệm mã máy trong RAM để các lần gọi sau chạy trực tiếp mã máy.',
      'Thông dịch lại từng dòng mã nguồn C# từ tệp `.cs` ở mỗi vòng lặp mà không lưu kết quả mã máy, làm phương thức được gọi 1000 lần phải dịch lại đúng 1000 lần.',
      'Yêu cầu máy tính người dùng cuối bắt buộc phải cài đặt phần mềm Visual Studio đầy đủ thì mới dịch được tệp `.exe` khi khởi động.',
      'Chuyển toàn bộ mã C# sang mã Bytecode của máy ảo Java (JVM) để chạy thông qua tệp `java.exe` trên hệ điều hành.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Quá trình biên dịch & thực thi .NET gồm **2 giai đoạn**:',
      '1. **Compile-time**: Trình biên dịch ngôn ngữ (`csc.exe` / Roslyn) dịch mã nguồn `.cs` thành **CIL / MSIL (Intermediate Language)** + **Metadata** đóng gói trong Assembly (`.exe`/`.dll`).',
      '2. **Runtime**: Khi chương trình chạy, **JIT Compiler** của CLR dịch mã CIL sang **Native Machine Code** tối ưu đúng cho kiến trúc CPU hiện tại (x64, ARM64...).',
      '✅ Giải thích đáp án đúng: Normal JIT chỉ biên dịch **những phương thức thực sự được gọi** ở lần gọi đầu tiên rồi trỏ stub hàm thẳng tới vùng nhớ Native Code đã biên dịch, nên từ lần gọi thứ hai trở đi hàm chạy với tốc độ mã máy thuần mà không cần dịch lại! (Ngoài ra .NET còn hỗ trợ AOT / `ngen.exe` / `ReadyToRun` để biên dịch trước khi cần khởi động tức thì).',
      '⚠️ Bẫy thường gặp: JIT là trình **biên dịch tại thời điểm chạy** có lưu cache mã máy, hoàn toàn không phải trình thông dịch (interpreter) dịch lại từng dòng ở mỗi vòng lặp!'
    ].join('\n')
  },

  // ==================== EASY (23 câu) ====================
  {
    difficulty: 'easy',
    difficultyRating: 1150,
    questionText: 'Trong kiến trúc nền tảng .NET, thành phần Common Language Runtime (CLR) đóng vai trò tương đương với thành phần nào của nền tảng Java?',
    options: [
      'Máy ảo Java — Java Virtual Machine (JVM).',
      'Trình soạn thảo mã nguồn Eclipse IDE.',
      'Hệ quản trị cơ sở dữ liệu Oracle RDBMS.',
      'Giao thức truyền tải siêu văn bản HTTP.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: **CLR (Common Language Runtime)** là môi trường máy ảo thực thi trung tâm của nền tảng .NET, chịu trách nhiệm nạp assembly, biên dịch JIT từ mã trung gian CIL ra mã máy, quản lý bộ nhớ tự động (GC), kiểm tra an toàn kiểu và xử lý ngoại lệ.',
      '✅ Giải thích đáp án đúng: Vai trò môi trường thực thi mã trung gian của CLR trong thế giới .NET tương đương trực tiếp với **Java Virtual Machine (JVM)** trong thế giới Java.',
      '⚠️ Lưu ý: Trong đề thi cũ (`Order 151`), câu hỏi kinh điển *"CLR is the .NET equivalent of _____"* từng bị lỗi bóc tách PDF nuốt vào phương án A; nay đã được chuẩn hóa nguyên vẹn.'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1140,
    questionText: 'Trong thuật ngữ nền tảng .NET, chữ viết tắt `IL` (hoặc `MSIL` / `CIL`) dùng để chỉ khái niệm nào?',
    options: [
      'Ngôn ngữ trung gian — Intermediate Language (Microsoft / Common Intermediate Language).',
      'Thư viện giao diện — Interface Library dùng riêng cho thiết kế đồ họa Web.',
      'Vòng lặp nội tuyến — Inline Loop dùng để tối ưu hóa mảng một chiều.',
      'Cấp phép nội bộ — Internal License kiểm tra bản quyền Visual Studio.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Mọi ngôn ngữ trên nền tảng .NET (C#, VB.NET, F#) sau khi qua trình biên dịch của ngôn ngữ mình đều sinh ra cùng một dạng mã lệnh trung gian bậc thấp độc lập CPU gọi là **IL (Intermediate Language)**, tên đầy đủ là **MSIL** hoặc chuẩn ECMA **CIL (Common Intermediate Language)**.',
      '✅ Giải thích đáp án đúng: `IL` là viết tắt của **Intermediate Language**.',
      '⚠️ Bẫy thường gặp: Mã IL chưa phải mã máy CPU thực thi trực tiếp; nó sẽ được JIT Compiler của CLR biên dịch thành Native Code khi chạy.'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1130,
    questionText: 'Khái niệm "Managed Code" (Mã được quản lý) trong .NET được định nghĩa chính xác là gì?',
    options: [
      'Mã nguồn biên dịch sang CIL để thực thi dưới sự quản lý và hưởng các dịch vụ tự động của môi trường CLR.',
      'Mã nhị phân Win32 hoặc C++ truyền thống chạy trực tiếp trên phần cứng và hệ điều hành mà không đi qua môi trường CLR.',
      'Bất kỳ tập tin văn bản HTML và CSS tĩnh nào được lưu trữ trên ổ cứng máy khách và mở bằng trình duyệt web.',
      'Mã nguồn đã được trưởng nhóm dự án phê duyệt trên hệ thống quản lý phiên bản Git và khóa quyền chỉnh sửa.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: .NET phân biệt rõ **Managed Code** (chạy dưới sự kiểm soát của CLR, hưởng dịch vụ dọn rác GC, kiểm tra biên mảng, kiểm tra kiểu an toàn) và **Unmanaged Code** (mã máy native như DLL C/C++ cổ điển tự quản lý con trỏ và cấp phát/thu hồi RAM trực tiếp trên OS).',
      '✅ Giải thích đáp án đúng: Managed code là mã nhắm tới và sử dụng các dịch vụ thực thi của **CLR (Common Language Runtime)**.',
      '⚠️ Bẫy thường gặp: C# mặc định sinh Managed Code (trừ các vùng con trỏ đánh dấu từ khóa `unsafe` khi cần can thiệp bộ nhớ cấp thấp).'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1120,
    questionText: 'Công cụ dòng lệnh (CLI) chuẩn nào trong bộ .NET Framework SDK được sử dụng để xem, cài đặt hoặc gỡ bỏ các Shared Assembly trong bộ đệm toàn cục Global Assembly Cache (GAC)?',
    options: [
      'Công cụ `GacUtil.exe` (Global Assembly Cache Tool).',
      'Công cụ `TaskMgr.exe` (Windows Task Manager).',
      'Công cụ `IpConfig.exe` (Windows IP Configuration).',
      'Công cụ `Notepad.exe` (Trình soạn thảo văn bản thuần).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: **`GacUtil.exe`** là tiện ích dòng lệnh chính thức đi kèm .NET SDK dùng để thao tác với GAC: `gacutil -i MyLib.dll` (cài đặt vào GAC), `gacutil -u MyLib` (gỡ khỏi GAC), `gacutil -l` (liệt kê các assembly trong GAC).',
      '✅ Giải thích đáp án đúng: `GacUtil.exe` quản lý Global Assembly Cache.',
      '⚠️ Lưu ý: Ngoài `GacUtil.exe`, bạn cũng nên nhớ `sn.exe` (Strong Name Tool) là công cụ tạo cặp khóa `.snk` để ký Strong Name trước khi đưa vào GAC.'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1110,
    questionText: 'Bộ đệm toàn cục Global Assembly Cache (GAC) trên hệ thống .NET được thiết kế chuyên biệt để lưu trữ loại thành phần nào?',
    options: [
      'Các Shared Assemblies (Assembly dùng chung cho nhiều ứng dụng và đã được ký định danh Strong Name).',
      'Các biến cục bộ tạm thời kiểu `int` và `bool` sinh ra khi chạy vòng lặp `for` trong hàm `Main`.',
      'Các tập tin cookie đăng nhập và lịch sử tải tệp của trình duyệt web phía người dùng cuối.',
      'Các Private Assemblies không có Strong Name chỉ phục vụ riêng cho một dự án thử nghiệm duy nhất.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: **GAC** là kho lưu trữ thư viện cấp toàn máy (machine-wide code cache) của .NET Framework, nơi đặt các thư viện nền tảng dùng chung cho nhiều ứng dụng khác nhau trên cùng máy tính.',
      '✅ Giải thích đáp án đúng: GAC chuyên lưu trữ **Shared Assemblies** có gắn chữ ký **Strong Name**.',
      '⚠️ Bẫy thường gặp: Private Assembly chỉ đặt trong thư mục cục bộ của ứng dụng đó, không lưu trong GAC.'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1100,
    questionText: 'Bộ thu gom rác tự động Garbage Collector (GC) trong CLR chia vùng nhớ đối tượng trên Managed Heap thành bao nhiêu thế hệ (Generations)?',
    options: [
      '`3` thế hệ: Generation 0, Generation 1 và Generation 2.',
      '`1` thế hệ duy nhất không phân chia tuổi đời đối tượng.',
      '`5` thế hệ đánh số tuần tự từ Generation 1 đến Generation 5.',
      '`8` thế hệ tương ứng với 8 bit trong một byte bộ nhớ.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Để tối ưu tốc độ quét bộ nhớ, GC của .NET chia các đối tượng trên Managed Heap thành đúng **`3` thế hệ (`0, 1, 2`)** dựa trên tuổi thọ:',
      '- **Gen 0**: Đối tượng vừa cấp phát mới (biến tạm trong hàm, request ngắn) — được thu gom thường xuyên và rất nhanh.',
      '- **Gen 1**: Bộ đệm trung gian chứa các đối tượng sống sót sau một đợt dọn Gen 0.',
      '- **Gen 2**: Các đối tượng sống lâu dài (như Singleton, cache cấu hình toàn cục) — ít khi phải quét lại.',
      '✅ Giải thích đáp án đúng: GC có đúng **3 generations** (`0`, `1`, `2`).',
      '⚠️ Bẫy thường gặp: Đừng đếm nhầm `Gen 0, 1, 2` thành 2 thế hệ (từ 0 đến 2 là 3 thế hệ!).'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1095,
    questionText: 'Trong ngôn ngữ C#, toán tử nào được lập trình viên sử dụng để giải phóng thủ công vùng nhớ đã cấp phát cho đối tượng trên Managed Heap?',
    options: [
      'Không có toán tử nào (`None of the mentioned`) vì Garbage Collector tự thu hồi.',
      'Sử dụng toán tử `delete` đặt trước tên biến đối tượng giống ngôn ngữ C++.',
      'Sử dụng hàm chuẩn `free()` truyền địa chỉ đối tượng giống ngôn ngữ C.',
      'Sử dụng toán tử `remove` để xóa trực tiếp vùng nhớ vật lý trên thanh RAM.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Đây là câu hỏi kinh điển trong đề thi cuối kỳ .NET DUT (*"Operator used to free the memory when memory is allocated?"*). Trong C#, toán tử `new` dùng để cấp phát đối tượng, nhưng **không tồn tại** toán tử `delete` hay hàm `free()` để giải phóng RAM thủ công.',
      '✅ Giải thích đáp án đúng: Việc thu hồi bộ nhớ của các đối tượng không còn tham chiếu trên Managed Heap thuộc toàn quyền tự động của **Garbage Collector (GC)**.',
      '⚠️ Bẫy thường gặp: Sinh viên quen code C/C++ rất hay khoanh nhầm `delete` hoặc `free`. Nhớ kỹ: C# không có toán tử giải phóng RAM thủ công!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1090,
    questionText: 'Tập hợp thư viện các lớp, giao diện và kiểu giá trị có thể mở rộng do Microsoft cung cấp sẵn để mọi ngôn ngữ .NET (C#, VB.NET, F#) cùng tái sử dụng gọi là gì?',
    options: [
      'Thư viện lớp chuẩn .NET — `.NET Class Libraries` (FCL / BCL).',
      'Bảng phân vùng ổ đĩa hệ thống — Master Boot Record (MBR) của Windows.',
      'Trình điều khiển card đồ họa — DirectX Hardware Driver cấp phần cứng.',
      'Tệp nhật ký sự kiện khởi động — BIOS Firmware Log của bo mạch chủ.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Bên cạnh máy ảo thực thi CLR, trụ cột thứ hai của nền tảng .NET là **`.NET Class Libraries`** (gồm **BCL - Base Class Library** chứa `System.*`, IO, Collections, Threading và **FCL - Framework Class Library** mở rộng cho WinForms, ADO.NET, EF, ASP.NET MVC).',
      '✅ Giải thích đáp án đúng: Vì tuân thủ chuẩn CLS, toàn bộ bộ thư viện `.NET Class Libraries` đều dùng chung được cho mọi ngôn ngữ lập trình trên .NET.',
      '⚠️ Lưu ý: Đây là câu hỏi lý thuyết nền tảng xuất hiện nguyên văn trong bộ đề ôn tập giữa kỳ DUT.'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1085,
    questionText: 'Các đối tượng thuộc nhóm Kiểu tham chiếu (Reference Types — như thực thể `class`, `string`, mảng `array`, `delegate`) trong C# được cấp phát dữ liệu thực tế ở vùng nhớ nào?',
    options: [
      'Được cấp phát động trên vùng nhớ **Managed Heap** (do Garbage Collector quản lý).',
      'Được lưu toàn bộ thân đối tượng trực tiếp trên thanh ghi CPU (Processor Registers).',
      'Chỉ được lưu trữ cố định trong bộ nhớ chỉ đọc ROM của bo mạch chủ máy tính.',
      'Luôn được cấp phát toàn bộ dữ liệu trên vùng nhớ **Stack** và tự hủy ngay khi hết dấu chấm phẩy.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Khi khởi tạo một Reference Type (ví dụ `Student s = new Student();`), bản thân toàn bộ dữ liệu đối tượng `Student` được cấp phát trên **Managed Heap**, còn biến cục bộ `s` chỉ lưu địa chỉ tham chiếu (reference/pointer) trỏ tới vùng nhớ đó trên Heap.',
      '✅ Giải thích đáp án đúng: Reference types được cấp phát trên **Managed Heap**.',
      '⚠️ Bẫy thường gặp: Ngược lại, biến cục bộ kiểu giá trị (Value Type như `int`, `double`, `bool`, `struct`) lưu trực tiếp giá trị tại chỗ (trên Stack nếu là biến cục bộ thông thường, hoặc nằm inline bên trong đối tượng chứa nó nếu là field của một `class`).'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1080,
    questionText: 'Từ khóa nào trong ngôn ngữ C# được sử dụng để cấp phát bộ nhớ và gọi hàm dựng (constructor) nhằm khởi tạo một thể hiện đối tượng (instance) mới?',
    options: [
      'Từ khóa `new`.',
      'Từ khóa `object`.',
      'Từ khóa `create`.',
      'Từ khóa `alloc`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Toán tử **`new`** yêu cầu CLR tính toán kích thước đối tượng, cấp phát vùng nhớ trên Managed Heap (hoặc khởi tạo giá trị mặc định cho `struct`), gọi Constructor tương ứng và trả về tham chiếu tới đối tượng vừa tạo.',
      '✅ Giải thích đáp án đúng: Từ khóa khởi tạo đối tượng trong C# là `new` (ví dụ `Customer c = new Customer();`).',
      '⚠️ Đính chính đáp án sai trên mạng: Trong file PDF ghi chép cũ của sinh viên, câu *"Which keyword is used to instantiate an object?"* từng bị đánh dấu nhầm sang `object` (`object` là tên kiểu dữ liệu gốc `System.Object`, không phải toán tử khởi tạo!).'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1075,
    questionText: 'Trong C#, quá trình chuyển đổi một biến kiểu giá trị (Value Type như `int`) thành kiểu tham chiếu tương ứng bằng cách bọc giá trị đó vào một đối tượng `System.Object` trên Heap được gọi là gì?',
    options: [
      'Quá trình **Boxing** (Đóng hộp).',
      'Quá trình **Unboxing** (Mở hộp).',
      'Quá trình **Serialization** (Tuần tự hóa tệp).',
      'Quá trình **Decompilation** (Dịch ngược mã máy).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi:',
      '- **Boxing**: Chuyển Value Type → Reference Type (`object` hoặc `interface` mà `struct` đó cài đặt), cấp phát hộp mới trên Managed Heap (ngầm định: `object obj = 10;`).',
      '- **Unboxing**: Trích xuất ngược giá trị từ `object` trên Heap về lại biến Value Type, bắt buộc phải ép kiểu tường minh đúng kiểu gốc (`int x = (int)obj;`).',
      '✅ Giải thích đáp án đúng: Chuyển Value Type vào `System.Object` gọi là **Boxing**.',
      '⚠️ Bẫy thường gặp: Nếu Box một biến `int` vào `object obj = 10;` rồi Unbox trực tiếp sang kiểu khác như `double d = (double)obj;` sẽ ném ngoại lệ `InvalidCastException` tại runtime (phải unbox đúng về `(int)obj` trước!).'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1070,
    questionText: 'Giá trị mặc định (default value) của một trường dữ liệu thuộc kiểu logic `bool` (`System.Boolean`) khi chưa được gán giá trị tường minh trong lớp C# là gì?',
    options: [
      'Giá trị `false` (hiển thị là `False` khi in ra màn hình).',
      'Giá trị `true` (hiển thị là `True` khi in ra màn hình).',
      'Giá trị số nguyên `0` giống ngôn ngữ lập trình C.',
      'Giá trị tham chiếu rỗng `null` giống kiểu `string`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Trong C#, mọi kiểu giá trị (Value Type) đều có giá trị khởi tạo mặc định xác định (`default(T)`): kiểu số (`int`, `double`, `decimal`) có mặc định là `0`, kiểu ký tự `char` là `\'\\0\'`, và kiểu logic `bool` (`System.Boolean`) có mặc định là **`false`**.',
      '✅ Giải thích đáp án đúng: Giá trị mặc định của `Boolean` là **`False`** (`false`).',
      '⚠️ Bẫy thường gặp: `bool` thông thường không thể nhận `null` (trừ khi khai báo kiểu Nullable `bool?` thì mặc định mới là `null`), và `bool` trong C# không đánh đồng với số `0`/`1` như C.'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1065,
    questionText: 'Trong các tên dưới đây, cái nào KHÔNG PHẢI là một kiểu dữ liệu thuộc hệ thống kiểu của nền tảng .NET / C#?',
    options: [
      '`MIME` (chuẩn định dạng kiểu nội dung truyền thông trên Internet/HTTP).',
      '`Boolean` (`System.Boolean` / từ khóa `bool` lưu giá trị đúng/sai).',
      '`Int32` (`System.Int32` / từ khóa `int` lưu số nguyên có dấu 32-bit).',
      '`Double` (`System.Double` / từ khóa `double` lưu số thực dấu phẩy động 64-bit).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: `MIME` (ví dụ `application/json`, `text/html`, `image/png`) là chuẩn định dạng loại tài liệu trên giao thức email và HTTP Web, hoàn toàn không phải là kiểu dữ liệu trong hệ thống CTS của .NET.',
      '✅ Giải thích đáp án đúng: `Boolean`, `Int32`, `Double` đều là các kiểu dữ liệu chuẩn trong namespace `System` của .NET; chỉ có **`MIME`** không phải kiểu dữ liệu .NET.',
      '⚠️ Lưu ý: Đây là câu hỏi nhận biết cơ bản xuất hiện trực tiếp trong đề ôn tập giữa kỳ .NET DUT.'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1060,
    questionText: 'Trong khai báo phương thức C#, từ khóa nào được đặt ở vị trí kiểu trả về để chỉ định rằng phương thức đó thực hiện tác vụ nhưng KHÔNG trả về bất kỳ giá trị nào?',
    options: [
      'Từ khóa `void`.',
      'Từ khóa `null`.',
      'Từ khóa `empty`.',
      'Từ khóa `none`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Khi một phương thức không trả về dữ liệu (ví dụ `static void Main()` hoặc `public void Display()`), C# bắt buộc khai báo kiểu trả về là từ khóa **`void`** (bên trong có thể dùng lệnh `return;` đứng một mình để thoát sớm).',
      '✅ Giải thích đáp án đúng: `void` chỉ định phương thức không có giá trị trả về.',
      '⚠️ Bẫy thường gặp: Không nhầm với `null` (giá trị tham chiếu rỗng) hay `None` (từ khóa của Python).'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1055,
    questionText: 'Khi viết chương trình Console bằng C#, phương thức nào của lớp `System.Console` dùng để đọc ngay lập tức một phím bấm đơn lẻ (bao gồm cả các phím chức năng F1–F12, phím mũi tên) mà không cần người dùng nhấn thêm phím Enter?',
    options: [
      'Phương thức `Console.ReadKey()`.',
      'Phương thức `Console.ReadLine()`.',
      'Phương thức `Console.WriteLine()`.',
      'Phương thức `Console.Clear()`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi:',
      '- **`Console.ReadKey()`**: bắt ngay phím tiếp theo người dùng nhấn và trả về cấu trúc `ConsoleKeyInfo` (chứa `Key`, `KeyChar`, `Modifiers` như Ctrl/Alt/Shift) mà không đợi phím Enter.',
      '- **`Console.ReadLine()`**: đọc toàn bộ một dòng chuỗi ký tự cho tới khi người dùng nhấn Enter (trả về `string`).',
      '- **`Console.Read()`**: đọc mã ký tự kế tiếp từ bộ đệm đầu vào chuẩn (trả về mã nguyên `int`), thường vẫn bị đệm theo dòng cho tới khi nhấn Enter.',
      '✅ Giải thích đáp án đúng: Đọc tức thời một phím đơn lẻ hoặc phím chức năng dùng **`Console.ReadKey()`**.',
      '⚠️ Mẹo thực hành: Truyền `Console.ReadKey(true)` (`intercept: true`) sẽ bắt phím mà không in ký tự phím đó ra màn hình Console (rất hữu ích khi nhập mật khẩu hoặc phím điều khiển menu).'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1050,
    questionText: 'Khi chương trình C# cần rẽ nhánh dựa trên giá trị của một biến so sánh với nhiều trường hợp hằng số rời rạc (ví dụ mã lệnh menu 1..10 hoặc mã trạng thái), cấu trúc điều khiển nào giúp mã nguồn sáng sủa, dễ đọc hơn chuỗi `if - else if` lồng nhau phức tạp?',
    options: [
      'Cấu trúc rẽ nhánh nhiều trường hợp `switch ... case`.',
      'Câu lệnh nhảy vô điều kiện `goto` rải khắp thân hàm.',
      'Vòng lặp vô tận `while (true)` không có điều kiện dừng.',
      'Khối khai báo không gian tên `namespace` ở đầu tập tin.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Cấu trúc **`switch`** được thiết kế chuyên biệt cho bài toán phân nhánh đa chiều (multi-way branching) dựa trên một biểu thức đơn, vừa giúp mã nguồn rõ ràng dễ bảo trì, vừa giúp trình biên dịch C# tối ưu bảng nhảy (jump table / hash lookup).',
      '✅ Giải thích đáp án đúng: Cấu trúc `switch` là lựa chọn chuẩn mực thay thế chuỗi `if-else` phức tạp trên cùng một biến.',
      '⚠️ Lưu ý quy tắc C#: Khác với C/C++, C# **cấm tự động rơi xuyên qua nhánh kế tiếp (no implicit fall-through)** đối với nhánh `case` có chứa câu lệnh — mỗi nhánh `case` không rỗng bắt buộc phải kết thúc bằng `break;`, `return;`, `throw` hoặc `goto case`!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1045,
    questionText: 'Trong khai báo điểm vào chương trình `static void Main()`, cặp dấu ngoặc tròn rỗng `()` ngay sau tên phương thức `Main` mang ý nghĩa cú pháp gì?',
    options: [
      'Cặp ngoặc tròn rỗng theo sau `Main` chỉ ra rằng không có tham số đầu vào nào được truyền cho phương thức `Main` này.',
      'Cặp ngoặc tròn rỗng theo sau `namespace` chỉ ra rằng không gian tên không chứa bất kỳ lớp nào bên trong.',
      'Cặp ngoặc tròn rỗng theo sau `class` chỉ ra rằng lớp `Program` bị cấm tạo đối tượng trên bộ nhớ Heap.',
      'Cặp ngoặc tròn rỗng theo sau `using` chỉ ra rằng chương trình không nạp bất kỳ thư viện chuẩn nào của .NET.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Trong C#, phương thức điểm vào `Main` có thể khai báo nhận mảng đối số dòng lệnh `static void Main(string[] args)` hoặc không nhận tham số nào `static void Main()`.',
      '✅ Giải thích đáp án đúng: Cặp ngoặc tròn rỗng (**Empty** parentheses) đi ngay sau tên phương thức **`Main`** biểu thị phương thức không nhận tham số thông tin đầu vào (câu hỏi điền khuyết chuẩn: *"The **Empty** parentheses that follow **Main** indicate that no information is passed to Main"*).',
      '⚠️ Lưu ý chữ hoa/thường: Điểm vào chương trình trong C# bắt buộc viết hoa chữ `M` là **`Main`** (viết thường `main` sẽ chỉ được xem là hàm thường, không phải entry point!).'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1040,
    questionText: 'Trong C#, khi gán hai biến có kiểu cấu trúc `struct Point { public int X, Y; }` bằng câu lệnh `Point p1 = p2;`, hành vi nào diễn ra trong bộ nhớ?',
    options: [
      'Toàn bộ giá trị các trường `X` và `Y` của `p2` được sao chép sang vùng nhớ độc lập của `p1` vì `struct` là kiểu giá trị (Value Type).',
      '`p1` và `p2` cùng trỏ chung vào một địa chỉ đối tượng duy nhất trên Managed Heap nên sửa `p1.X` sẽ làm `p2.X` đổi theo.',
      'Trình biên dịch C# báo lỗi vì không cho phép dùng toán tử gán `=` giữa hai biến thuộc kiểu `struct`.',
      'Biến `p2` tự động bị đặt về `null` và chuyển toàn bộ quyền sở hữu vùng nhớ sang cho biến `p1`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Trong C#, mọi **`struct`** đều là **Value Type** (kiểu giá trị, kế thừa ngầm từ `System.ValueType`).',
      '✅ Giải thích đáp án đúng: Phép gán `p1 = p2` giữa hai biến `struct` thực hiện **sao chép từng trường dữ liệu (field-by-field value copy)** sang biến đích. Sau phép gán, `p1` và `p2` hoàn toàn độc lập — thay đổi `p1.X = 99` không hề làm thay đổi `p2.X`!',
      '⚠️ Bẫy thường gặp: Ngược lại, nếu `Point` được khai báo là **`class Point`** (Reference Type), thì `p1 = p2` chỉ sao chép địa chỉ tham chiếu khiến cả hai cùng trỏ chung một đối tượng trên Heap.'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1035,
    questionText: 'Câu lệnh lặp nào trong C# được thiết kế chuyên dụng để duyệt tuần tự từng phần tử chỉ đọc qua một mảng hoặc tập hợp cài đặt `IEnumerable` mà không cần quản lý biến chỉ số `i`?',
    options: [
      'Vòng lặp `foreach (var item in collection)`.',
      'Câu lệnh rẽ nhánh `switch (collection)`.',
      'Chỉ thị tiền xử lý `#region collection`.',
      'Khối kiểm tra tràn số `checked { collection }`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Vòng lặp **`foreach (Type item in collection)`** sử dụng bộ lặp `GetEnumerator()` (`MoveNext()` và `Current`) để duyệt an toàn qua toàn bộ các phần tử của mảng hoặc danh sách mà không sợ lỗi vượt chỉ số biên (`IndexOutOfRangeException`).',
      '✅ Giải thích đáp án đúng: Cú pháp đúng trong C# là `foreach (USER u in userResults) { if (u.Role == "admin") { ... } }`.',
      '⚠️ Hai bẫy cú pháp đề thi rất hay gài: (1) C# không có cú pháp `for (USER u in ...)` hay `while (USER u in ...)`; (2) Chuỗi ký tự nhiều chữ cái như `"admin"` trong C# bắt buộc đặt trong **dấu nháy kép `"..."`**, tuyệt đối không dùng nháy đơn `\'admin\'` (nháy đơn trong C# chỉ dành cho duy nhất 1 ký tự `char`).'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1030,
    questionText: 'Để khai báo một biến kiểu số nguyên `int` có khả năng nhận thêm giá trị rỗng `null` (Nullable Value Type — rất phổ biến khi ánh xạ cột khóa ngoại tùy chọn từ cơ sở dữ liệu), cú pháp viết tắt chuẩn trong C# là gì?',
    options: [
      'Khai báo dấu hỏi chấm ngay sau tên kiểu: `int? age = null;`.',
      'Khai báo dấu chấm than ngay trước tên kiểu: `!int age = null;`.',
      'Khai báo từ khóa `void` ghép với `int`: `void int age = null;`.',
      'Khai báo dấu thăng ngay sau tên biến: `int age# = null;`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Mặc định các Value Type (`int`, `double`, `DateTime`, `bool`, `Guid`) không thể nhận giá trị `null`. C# cung cấp cấu trúc `System.Nullable<T>` với cú pháp viết tắt là **`T?`** (ví dụ `int?`, `DateTime?`, `bool?`) để cho phép biến kiểu giá trị mang giá trị `null`.',
      '✅ Giải thích đáp án đúng: `int? age = null;` là cú pháp chuẩn, đi kèm các thuộc tính hữu ích `age.HasValue`, `age.Value` và phương thức `age.GetValueOrDefault()`.',
      '⚠️ Ứng dụng thực tế: Trong Entity Framework Code First, khai báo `public int? DepartmentId { get; set; }` chính là cách quy ước khóa ngoại tùy chọn (cho phép `NULL` dưới SQL Server)!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1025,
    questionText: 'Khi cần chuyển đổi một chuỗi ký tự người dùng nhập vào (ví dụ `"12a"`) sang số nguyên `int` một cách an toàn mà KHÔNG ném ngoại lệ `FormatException` nếu chuỗi sai định dạng, phương thức nào nên được sử dụng?',
    options: [
      '`int.TryParse(input, out int result)` (trả về `bool` cho biết chuyển đổi thành công hay thất bại).',
      '`int.Parse(input)` (luôn tự động trả về số `-1` mà không bao giờ ném ngoại lệ khi chuỗi sai).',
      '`Convert.ToInt32(input)` (luôn bỏ qua mọi chữ cái trong chuỗi `"12a"` và tự trích ra số `12`).',
      '`(int)(object)input` (ép kiểu Unboxing trực tiếp từ đối tượng `string` sang số nguyên `int`).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi:',
      '- `int.Parse("12a")` và `Convert.ToInt32("12a")` đều **ném ngoại lệ `FormatException`** khi chuỗi không phải số nguyên hợp lệ (riêng với tham số `null`, `int.Parse(null)` ném `ArgumentNullException` còn `Convert.ToInt32((string)null)` trả về `0`).',
      '- **`int.TryParse(input, out int result)`** kiểm tra và chuyển đổi an toàn: nếu hợp lệ trả về `true` và gán số vào `result`; nếu sai trả về `false` và gán `result = 0` mà **không tốn chi phí ném ngoại lệ**.',
      '✅ Giải thích đáp án đúng: `int.TryParse` là chuẩn thực hành tốt nhất khi xử lý dữ liệu nhập từ TextBox WinForms hoặc tham số Web.',
      '⚠️ Bẫy thường gặp: Ép `(int)(object)"12"` chắc chắn ném `InvalidCastException` tại runtime!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1020,
    questionText: 'Trong tệp mã nguồn C#, chỉ thị `using System.Text;` đặt ở đầu tệp có tác dụng khác biệt như thế nào so với câu lệnh khối `using (var stream = new FileStream(...)) { ... }` đặt bên trong phương thức?',
    options: [
      'Chỉ thị `using` ở đầu tệp giúp gọi gọn các kiểu trong namespace, còn khối `using (...)` trong hàm đảm bảo tự gọi `Dispose()` dọn tài nguyên khi thoát khối.',
      'Chỉ thị `using Namespace;` ở đầu tệp tự động xóa toàn bộ đối tượng trong RAM mỗi giây, còn khối lệnh `using (...)` trong hàm chỉ dùng để đổi tên biến cục bộ.',
      'Cả hai cách viết `using` đều có tác dụng giống hệt nhau là nạp thêm tệp `.dll` từ mạng Internet về máy tính tại thời điểm người dùng nhấn nút chạy.',
      'Chỉ thị `using Namespace;` chỉ dùng được trong dự án Console, còn khối lệnh `using (...)` chỉ dùng được trong dự án giao diện đồ họa Windows Forms.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Từ khóa `using` trong C# đảm nhận hai vai trò hoàn toàn khác nhau tùy ngữ cảnh:',
      '1. **`using` Directive (`using System.Text;`)**: khai báo sử dụng không gian tên để viết `StringBuilder` ngắn gọn thay vì `System.Text.StringBuilder` (không nạp thêm DLL mới nếu project chưa reference assembly đó).',
      '2. **`using` Statement (`using (var conn = new SqlConnection(...))`)**: chỉ áp dụng cho đối tượng cài đặt `IDisposable`; trình biên dịch tự động biên dịch thành khối `try { ... } finally { conn?.Dispose(); }` giúp đóng file/kết nối DB an toàn ngay cả khi xảy ra ngoại lệ.',
      '✅ Giải thích đáp án đúng: Phân biệt trọn vẹn và rõ ràng hai vai trò của từ khóa `using`.',
      '⚠️ Mẹo C# 8.0+: Bạn có thể viết gọn `using var conn = new SqlConnection(...);` không cần cặp ngoặc nhọn — `Dispose()` sẽ tự động được gọi ngay khi kết thúc phạm vi hàm hiện tại.'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1015,
    questionText: 'Từ khóa `params` trong khai báo tham số phương thức C# (ví dụ `int Sum(params int[] numbers)`) tuân theo quy tắc cú pháp nào sau đây?',
    options: [
      'Mỗi phương thức chỉ được phép có tối đa một tham số `params` và tham số `params` đó bắt buộc phải nằm ở vị trí cuối cùng trong danh sách tham số.',
      'Một phương thức có thể khai báo không giới hạn số lượng tham số `params` đặt ở bất kỳ vị trí đầu hay giữa danh sách tham số.',
      'Tham số đi kèm từ khóa `params` bắt buộc phải khai báo kèm theo cả hai từ khóa `ref` và `out` cùng một lúc.',
      'Khi gọi phương thức có `params int[]`, người gọi bị cấm truyền một mảng `int[]` có sẵn mà bắt buộc chỉ được truyền đúng 2 số nguyên.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Từ khóa **`params`** cho phép người gọi truyền vào **0, 1 hoặc nhiều đối số rời rạc** cách nhau bởi dấu phẩy (`Sum()`, `Sum(1, 2, 3)`), hoặc truyền thẳng một mảng một chiều có sẵn (`Sum(myArr)`).',
      '✅ Giải thích đáp án đúng: Để trình biên dịch xác định ranh giới đối số không nhập nhằng, một phương thức **chỉ được có tối đa 1 tham số `params`**, tham số đó **phải đặt ở cuối cùng** trong danh sách tham số và không được kết hợp với `ref`/`out`.',
      '⚠️ Bẫy thường gặp: Gọi `Sum()` không truyền đối số nào vẫn hoàn toàn hợp lệ — trình biên dịch tự động truyền vào một mảng rỗng `new int[0]` (độ dài `0`, không phải `null`!).'
    ].join('\n')
  }
];
