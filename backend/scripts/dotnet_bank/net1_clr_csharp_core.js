// Câu hỏi và lựa chọn bằng tiếng Anh; đáp án và giải thích bằng tiếng Việt.
// source.kind phân biệt nguyên văn PDF, câu đã sửa lỗi nguồn và câu bổ sung.
module.exports = [
  {
    "difficulty": "hard",
    "difficultyRating": 1685,
    "questionText": "What will be the output of the following C# code?\n\n```csharp\nclass method1\n{\n   public int fun(int m)\n   {\n     return (m++ % 10);\n   }\n}\nclass Program\n{\n   static void Main(string[] args)\n   {\n      int a = 23, b = 0, c;\n    method1 z = new method1();\n    c = z.fun(++b * --a % 2);\n      int d = (z.fun(c-- + --a));\n     System.Console.Write(c);\n     System.Console.Write(a++);\n     System.Console.Write(d);\n   }\n}\n```",
    "options": [
      "-1211",
      "0220",
      "Another Answer",
      "-1220",
      "0221"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 8, câu 18.\n\n💡 Quy tắc cốt lõi: Toán tử tiền tố (`++x`, `--x`) cập nhật biến trước rồi lấy giá trị mới đưa vào biểu thức; toán tử hậu tố (`x++`, `x--`) trả về giá trị cũ cho biểu thức trước rồi mới tăng/giảm biến.\n✅ Giải thích từng bước chạy code:\n- Khởi tạo `a = 23, b = 0`. Xét dòng `c = z.Fun(++b * --a % 2)`: `++b` tăng `b` thành `1`; `--a` giảm `a` thành `22`. Biểu thức `1 * 22 % 2 = 0`. Hàm `Fun(0)` tính `0 % 10 = 0` (hậu tố `m++` chỉ tăng biến cục bộ `m` sau khi lấy `0`), nên `c = 0` (lúc này `a = 22`).\n- Xét dòng `int d = z.Fun(c-- + --a)`: `c--` dùng giá trị cũ `0` rồi giảm `c` xuống `-1`; `--a` giảm `a` xuống `21` rồi trả về `21`. Hàm `Fun(0 + 21)` tính `21 % 10 = 1`, nên `d = 1`.\n- Ba lệnh `Console.Write`: in `c` là `-1`, in `a++` lấy giá trị hiện tại `21` (sau đó `a` mới lên `22`), in `d` là `1`. Ghép lại được `-1211`.\n⚠️ Bẫy thường gặp: Sinh viên rất dễ quên hậu tố `m++` trong `return (m++ % 10)` lấy `m` cũ (`21 % 10 = 1`, không phải `22 % 10 = 2`) hoặc in nhầm `a` sau khi cộng thành `22`.",
    "bankId": "NET1-S001",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 8,
      "questionNumber": "18"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1675,
    "questionText": "What will be the output of the following C# code?\n\n```csharp\nusing System;\nusing System.Threading;\n\nnamespace Exam\n{\n   class Program\n   {\n      static void Func(int var_a, ref int var_b, out int var_c)\n       {\n       var_c = 2;\n         for (int i = var_a; i <= var_b * var_b; i++)\n          {\n         var_c *= i;\n          }\n       var_b = var_a + var_c;\n       }\n\n      static void Main(string[] args)\n       {\n          int var_a = 4, var_b = 2, var_c = 1;\n       Func(var_a, ref var_b, out var_c);\n       Console.WriteLine(\"{0} {1} {2}\", var_a, var_b, var_c);\n       }\n   }\n}\n```",
    "options": [
      "Another Answer",
      "5 13 8",
      "4 12 8",
      "4 11 7",
      "5 11 7"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 12, câu 29.\n\n💡 Quy tắc cốt lõi: Tham số truyền thường (`var_a`) chỉ truyền bản sao giá trị nên biến gốc ngoài `Main` không đổi; còn `ref` (`var_b`) và `out` (`var_c`) thao tác trực tiếp trên vùng nhớ của biến gốc tại nơi gọi (`out` bắt buộc phải được gán giá trị mới bên trong hàm).\n✅ Giải thích từng bước chạy code:\n- Khi vào `Func(4, ref 2, out var_c)`: gán `var_c = 2` (giá trị cũ `1` của `var_c` ngoài `Main` bị ghi đè hoàn toàn).\n- Vòng lặp `for (int i = 4; i <= 2 * 2; i++)` tức `i = 4` đến `4` chạy đúng 1 vòng: `var_c = 2 * 4 = 8`.\n- Tiếp theo `var_b = var_a + var_c = 4 + 8 = 12` (cập nhật thẳng ra `var_b` ngoài `Main`). Biến `var_a` ngoài `Main` giữ nguyên là `4`. Kết quả in ra: `4 12 8`.\n⚠️ Bẫy thường gặp: Nhầm `var_c` giữ giá trị khởi tạo `1` ở `Main` rồi nhân `4` thành `4`, hoặc tưởng vòng lặp `i++` làm tăng `var_a` lên `5`.",
    "bankId": "NET1-S002",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 12,
      "questionNumber": "29"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1665,
    "questionText": "You are reviewing a C# program for possible inaccuracy in results. You evaluate\nthe following assignments:\n\n```csharp\ndouble p = 4.5;\nobject o1 = p;\nobject o2 = p;\n```\n\n\n\nWhich on the following expressions returns a value of false?",
    "options": [
      "o1.Equals(o2)",
      "o1 == o2",
      "(double)o1 == (double)o2",
      "(int)(double)o1 == (int)(double)o2"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 25, câu 6.\n\n💡 Quy tắc cốt lõi: Mỗi lần ép ngầm một biến Value Type (`double p`) sang `object`, CLR thực hiện **Boxing** bằng cách cấp phát một đối tượng hoàn toàn mới ở địa chỉ riêng biệt trên **Managed Heap** để bọc bản sao giá trị `4.5`.\n✅ Giải thích đáp án đúng:\n- Toán tử `==` khi áp dụng giữa hai biến kiểu tĩnh `object` (`o1 == o2`) thực hiện **so sánh địa chỉ tham chiếu** (Reference Equality). Vì `o1` và `o2` trỏ tới hai hộp (box) nằm ở hai địa chỉ khác nhau trên Heap nên `o1 == o2` trả về `False`.\n- Ngược lại, `o1.Equals(o2)` là phương thức ảo (`virtual`) được kiểu `System.Double` ghi đè để **so sánh giá trị bên trong hộp** (`4.5 == 4.5`), nên trả về `True`. Ghép với chuỗi `\" \"` in ra `False True`.\n⚠️ Bẫy thường gặp: Rất nhiều sinh viên nhầm với kiểu `string` (vốn nạp chồng `==` để so sánh nội dung và có String Interning) nên chọn nhầm `True True`.",
    "bankId": "NET1-S003",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 25,
      "questionNumber": "6"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1655,
    "questionText": "What will be the output of the following C# code?\n\n```csharp\nusing System;\nnamespace Exam\n{\n   class ClassExam\n   {\n     public double Func(int var_n, params int[] arr)\n       {\n          int var_s = 1;\n         for (int i = 0; i < var_n; i++)\n         var_s *= arr[i];\n        return var_s / var_n;\n       }\n   }\n   class Program\n   {\n      static void Main(string[] args)\n       {\n      ClassExam obj = new ClassExam();\n       Console.WriteLine(obj.Func(4, 1, 3, 2, 3));\n       Console.ReadKey();\n       }\n   }\n}\n```",
    "options": [
      "3.5",
      "4.5",
      "5",
      "Another Answer",
      "4"
    ],
    "correctAnswerIndex": 4,
    "explanation": "Đáp án đúng: E.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 42, câu 18.\n\nTrong mã gốc, var_s khởi tạo bằng 1 rồi nhân 1 × 3 × 2 × 3 = 18. Hai toán hạng của phép chia 18 / 4 đều là int nên kết quả là 4; sau đó mới chuyển sang double. Kiểu trả về double không biến phép chia nguyên thành phép chia thực. Phương án E là 4; không chọn Another Answer vì giá trị đúng đã có sẵn.",
    "bankId": "NET1-S004",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 42,
      "questionNumber": "18"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1645,
    "questionText": "What will be the output of the following code snippet?\n\n```csharp\nusing System;\n\nclass program\n\n{\n\n   static void Main(string[] args)\n\n    {\n\n       int x = 8;\n\n       int b = 16;\n\n       int c = 64;\n\n       x /= c /= b;\n\n       Console.WriteLine(x + \" \" + b+ \" \" +c);\n\n       Console.ReadLine();\n\n    }\n\n}\n```",
    "options": [
      "2 16  4",
      "4  8 16",
      "2  4  8",
      "8 16 64"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nNguồn nguyên văn: C# Programming Exam Questions (2).pdf, trang 29, câu 15.\n\n💡 Quy tắc cốt lõi: Trong C#, hầu hết các toán tử hai ngôi số học (`+`, `-`, `*`, `/`) đều kết hợp **từ trái sang phải** (left-associative), NGOẠI TRỪ nhóm **toán tử gán** (`=`, `+=`, `-=`, `*=`, `/=`) và `??` kết hợp **từ phải sang trái** (right-associative).\n✅ Giải thích từng bước chạy code:\n- Biểu thức `x /= c /= b` được trình biên dịch nhóm từ phải sang trái thành `x /= (c /= b)`.\n- Bước 1: Tính `c /= b` tức `c = 64 / 16 = 4`. Biến `c` nhận giá trị mới là `4` và biểu thức ngoặc trả về `4`.\n- Bước 2: Tính `x /= 4` tức `x = 8 / 4 = 2`. Biến `b` giữ nguyên là `16`. Do đó kết quả in ra là `2 16 4`.\n⚠️ Bẫy thường gặp: Nếu tính nhầm từ trái sang phải `(8 / 64) / 16 = 0` sẽ ra đáp án sai `0 16 64`.",
    "bankId": "NET1-S005",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "C# Programming Exam Questions (2).pdf",
      "page": 29,
      "questionNumber": "15"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1635,
    "questionText": "What will be the output of the following C# code?\n\n```csharp\nstatic void Main(string[] args)\n{\n    int i = 30;\n    int j = 25 % 25;\n    if (Convert.ToBoolean(Convert.ToInt32(i = j)))\n    {\n        System.Console.WriteLine(\"In if\");\n    }\n    else\n    {\n        System.Console.WriteLine(\"In else\");\n    }\n    System.Console.WriteLine(\"In main\");\n}\n```",
    "options": [
      "In if",
      "In else\nIn main",
      "In else",
      "In if\nIn main"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nNguồn nguyên văn: Đề thi cuối kỳ DUT 2025.pdf, trang 1, câu 1.\n\n💡 Quy tắc cốt lõi: Trong C#, điều kiện của `if (...)` bắt buộc phải có kiểu `bool` (không cho phép truyền trực tiếp `int` như C/C++). Tuy nhiên ở đây biểu thức gán `i = j` (trả về `int`) đã được bọc qua `Convert.ToBoolean(...)` nên hoàn toàn hợp lệ về kiểu!\n✅ Giải thích từng bước chạy code:\n- `j = 25 % 25 = 0` (chia hết nên số dư bằng `0`).\n- Trong `i = j`, biến `i` bị gán giá trị `0` và toàn bộ biểu thức gán trả về `0`.\n- `Convert.ToInt32(0)` trả về `0`; tiếp theo `Convert.ToBoolean(0)` chuyển số `0` thành `false` (mọi số khác `0` mới thành `true`).\n- Vì điều kiện `if (false)`, nhánh `else` được chạy in ra `In else`, sau đó thoát khỏi `if-else` chạy tiếp lệnh cuối in ra `In main`.\n⚠️ Bẫy thường gặp: Nhầm `i = j` là so sánh `i == j`, hoặc tưởng `i = j` trong C# luôn lỗi biên dịch mà không để ý hàm `Convert.ToBoolean` bọc bên ngoài.",
    "bankId": "NET1-S006",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 1,
      "questionNumber": "1"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1625,
    "questionText": "What will be the output of the following C# code?\n\n```csharp\nusing System;\nnamespace Exam\n{\n   class Program\n   {\n      static void Func1(int var_n)\n       {\n       var_n += 20;\n       Console.Write(var_n);\n       }\n\n      static void Func2(ref int var_n)\n       {\n       var_n += 20;\n       Console.Write(var_n);\n       }\n\n      static void Main(string[] args)\n       {\n          int var_n = 1;\n       Func1(var_n);\n       Console.Write(var_n);\n       Func2(ref var_n);\n       Console.Write(var_n);\n       }\n   }\n}\n```",
    "options": [
      "2112121",
      "1121211",
      "2112121",
      "1111"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A, C.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 26, câu 5.\n\nFunc1 nhận bản sao var_n = 1, cộng 20 rồi in 21; var_n ở Main vẫn là 1 nên lệnh kế tiếp in 1. Func2 nhận ref, cộng 20 trực tiếp vào biến gốc và in 21; lệnh cuối ở Main cũng in 21. Ghép lại là 2112121. Đề gốc in trùng phương án A và C; cả hai cùng đúng nên câu này được chấm dạng nhiều lựa chọn, giữ nguyên các phương án của nguồn.",
    "bankId": "NET1-S007",
    "questionType": "multiple_choice",
    "correctAnswers": [
      0,
      2
    ],
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 26,
      "questionNumber": "5"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1615,
    "questionText": "What will be the output of the following C# code?\n\n```csharp\nusing System;\nnamespace Exam\n{\n    class Program\n    {\n        static int Func(int var_a, int var_b, ref int var_c)\n        {\n            var_b = var_a + var_a * var_a;\n            var_c = var_a * var_a + var_b;\n            return 0;\n        }\n        static void Main(string[] args)\n        {\n            int var_a = 5;\n            int var_b = 0, var_c = 0;\n            Func(var_a, ref var_b, ref var_c);\n            Console.Write(\"{0}, {1}\", var_b, var_c);\n        }\n    }\n}\n```",
    "options": [
      "30, 55",
      "55, 30",
      "Compile Error",
      "0, 0"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nNguồn nguyên văn: Đề thi cuối kỳ DUT 2025.pdf, trang 3, câu 9.\n\n💡 Quy tắc cốt lõi: Trong C#, từ khóa `ref` (cũng như `out`) là một phần bắt buộc của chữ ký hàm tại **cả hai phía**: nơi khai báo hàm (method declaration) VÀ lời gọi hàm (call site) phải khớp nhau 100%.\n✅ Giải thích đáp án đúng: Ở khai báo `static int Func(int var_a, int var_b, ref int var_c)`, tham số thứ hai `int var_b` là truyền tham trị bình thường (KHÔNG có `ref`). Thế nhưng trong `Main`, lời gọi lại viết `Func(var_a, ref var_b, ref var_c)` có chữ `ref` trước `var_b`. Trình biên dịch C# lập tức báo lỗi `CS1620: Argument 2 must be passed with the 'ref' keyword` / không khớp chữ ký (`Compile Error`).\n⚠️ Bẫy thường gặp: Thí sinh hấp tấp nhẩm ngay `var_b = 5 + 25 = 30`, `var_c = 25 + 30 = 55` để chọn `30, 55` mà không kiểm tra dòng khai báo `int var_b` thiếu `ref`!",
    "bankId": "NET1-S008",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 3,
      "questionNumber": "9"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1605,
    "questionText": "What will be the output of the following C# code?\n\n```csharp\nstatic void Main(string[] args)\n{\n    int i = 100;\n    for (a = 0; a < 5; a++)\n    {\n        int i = 200;\n        System.Console.WriteLine(a * i);\n    }\n}\n```",
    "options": [
      "Runtime Error",
      "0, 5, 10, 20",
      "Another Answer",
      "Compile Error",
      "5, 10, 15, 20"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nNguồn nguyên văn: Đề thi cuối kỳ DUT 2025.pdf, trang 20, câu 50.\n\nMã gốc không biên dịch được: biến a trong for chưa được khai báo, đồng thời int i = 200 nằm trong khối con trùng tên biến i = 100 của Main. C# không cho phép khai báo biến cục bộ trùng tên trong các phạm vi lồng nhau này. Vì vậy không thể tính dãy output như một chương trình hợp lệ.",
    "bankId": "NET1-S009",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 20,
      "questionNumber": "50"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1595,
    "questionText": "What will be the output of the following C# code snippet?\n\n```csharp\nclass maths\n{\n   public int fact(int n)\n   {\n      int result;\n         if (n == 2)\n        return 1;\n      result = fact(n - 1) * n;\n     return result;\n   }\n}\n\nclass Program\n{\n   static void Main(string[] args)\n   {\n    maths obj = new maths();\n     System.Console.WriteLine(obj.fact(4));\n    System.Console.ReadKey();\n   }\n}\n```",
    "options": [
      "0",
      "12",
      "24",
      "1"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 13, câu 22.\n\n💡 Quy tắc cốt lõi: Khi đọc hàm đệ quy trong đề thi, tuyệt đối không đoán theo tên hàm (`Fact` = giai thừa) mà bắt buộc phải lần theo **điều kiện cơ sở (base case)** thực tế được viết trong `if`!\n✅ Giải thích từng bước chạy code:\n- `Fact(4)`: vì `4 != 2` nên trả về `Fact(3) * 4`.\n- `Fact(3)`: vì `3 != 2` nên trả về `Fact(2) * 3`.\n- `Fact(2)`: gặp đúng điều kiện dừng `if (n == 2)` nhưng đề bài trả về **`1`** (chứ không phải `2`!).\n- Thay ngược lên: `Fact(3) = 1 * 3 = 3`, suy ra `Fact(4) = 3 * 4 = 12`.\n⚠️ Bẫy thường gặp: 80% thí sinh thấy chữ `Fact(4)` là khoanh ngay `4! = 24` mà không nhìn dòng `if (n == 2) return 1;` làm mất thừa số `2`!",
    "bankId": "NET1-S010",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 13,
      "questionNumber": "22"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1585,
    "questionText": "What will be the output of the following C# code?\n\n```csharp\nclass box\n{\n   public int volume;\n   int width;\n   int height;\n   int length;\n\n   public box(int w, int h, int l)\n   {\n     width = w;\n     height = h;\n     length = l;\n   }\n\n   public ~box()                     \n   {\n    volume = width * length * height;\n   }\n}\n\nclass Program\n{\n   static void Main(string[] args)\n   {\n    box b = new box(4, 5, 9);\n     System.Console.WriteLine(b.volume);\n    System.Console.ReadKey();\n   }\n}\n```",
    "options": [
      "0",
      "Compile Error",
      "None of the mentioned",
      "180"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 29, câu 1.\n\n💡 Quy tắc cốt lõi: Trong C#, Finalizer (`~ClassName()`) được trình biên dịch tự động chuyển đổi thành phương thức `protected override void Finalize()` để chỉ riêng bộ thu gom rác **Garbage Collector (GC)** gọi ngầm định.\n✅ Giải thích đáp án đúng: Theo đặc tả ngôn ngữ C#, một Finalizer **không được phép có access modifier** (`public`, `private`, `protected`...) và **không được phép có tham số** cũng như không thể gọi trực tiếp từ code. Việc viết `public ~Box()` gây lỗi biên dịch `CS0106: The modifier 'public' is not valid for this item` ngay lập tức.\n⚠️ Bẫy thường gặp: Nhầm với C++ (nơi destructor `~Box()` thường đặt dưới nhãn `public:`). Khi cần giải phóng tài nguyên chủ động có kiểm soát thời điểm trong C#, ta phải cài đặt giao diện `IDisposable.Dispose()` kết hợp khối `using`.",
    "bankId": "NET1-S011",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 29,
      "questionNumber": "1"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1575,
    "questionText": "What will be the output of the following C# code?\n\n```csharp\nclass Program\n{\n   static void Main(string[] args)\n   {\n      p();\n     void p()\n       {\n       System.Console.Write(\"hi\");\n       }\n    System.Console.ReadKey();\n   }\n}\n```",
    "options": [
      "hi infinite times",
      "None of the mentioned",
      "hi",
      "Compile Error"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 28, câu 2.\n\n💡 Quy tắc cốt lõi: Từ phiên bản **C# 7.0**, Microsoft chính thức bổ sung tính năng **Local Functions** (Hàm cục bộ), cho phép định nghĩa một phương thức trợ giúp ngay bên trong thân của một phương thức, constructor, property accessor hoặc lambda khác.\n✅ Giải thích đáp án đúng: `void PrintGreeting()` là một Local Function hoàn toàn hợp lệ nằm trong phạm vi `Main` (chỉ có thể được gọi bên trong `Main` và có thể bắt các biến cục bộ của `Main`, trừ khi gắn thêm `static` từ C# 8.0). Lời gọi `PrintGreeting();` thực thi bình thường và in ra `hi`.\n⚠️ Đính chính tài liệu sinh viên: Một số tài liệu ôn thi cũ (soạn từ thời C# 2.0–6.0) hoặc đáp án truyền tay ghi nhầm câu này là `Compile Error`. Trên mọi trình biên dịch .NET chuẩn hiện nay (C# 7.0+), mã này chạy ra `hi` 100%.",
    "bankId": "NET1-S012",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 28,
      "questionNumber": "2"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1565,
    "questionText": "What will be the output of the following C# code?\n\n```csharp\nusing System;\nnamespace Exam\n{\n   class Program\n   {\n      static void Main(string[] args)\n       {\n          int var_x = 0;\n       while (var_x++ < 5)\n          Console.Write(var_x);\n\n       var_x = 0;\n       while (++var_x < 5)\n          Console.Write(var_x);\n       }\n   }\n}\n```",
    "options": [
      "1234512345",
      "1231234",
      "123451234",
      "123412345"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 19, câu 17.\n\n💡 Quy tắc cốt lõi: Dù dùng `var_x++ < 5` hay `++var_x < 5`, phép tăng `1` đơn vị đều đã hoàn tất **trước khi** bước vào dòng lệnh `Console.Write(var_x)` trong thân vòng lặp; điểm khác nhau nằm ở giá trị đem đi so sánh với `< 5`!\n✅ Giải thích từng bước chạy code:\n- Vòng lặp 1 (`var_x++ < 5`): so sánh giá trị CŨ với `5` rồi mới cộng `1` trước khi in. Các lần kiểm tra: `0 < 5` (tăng lên `1`, in `1`), `1 < 5` (in `2`), `2 < 5` (in `3`), `3 < 5` (in `4`), `4 < 5` (tăng lên `5`, in `5`), `5 < 5` sai -> thoát. Vòng 1 in ra `12345`.\n- Vòng lặp 2 (`++var_x < 5`): cộng `1` trước rồi lấy giá trị MỚI so sánh với `5`. Các lần kiểm tra: tăng lên `1 < 5` (in `1`), `2 < 5` (in `2`), `3 < 5` (in `3`), `4 < 5` (in `4`), tăng lên `5 < 5` sai -> thoát ngay không in `5`. Vòng 2 in ra `1234`.\n- Ghép hai vòng lại được `123451234`.\n⚠️ Bẫy thường gặp: Tưởng `var_x++` in giá trị cũ `0` ở lần đầu nên chọn nhầm `012341234`.",
    "bankId": "NET1-S013",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 19,
      "questionNumber": "17"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1555,
    "questionText": "What will be the output of the following C# code?\n\n```csharp\nusing System;\nnamespace Exam\n{\n   class Program\n   {\n      static void Main(string[] args)\n       {\n         for (int i = 0; i < 4; i++)\n          {\n           for (int j = 0; j < 3; j++)\n             {\n                       if (i > 1)\n               continue;\n             Console.Write(\"1\");\n             }\n          }\n       }\n   }\n}\n```",
    "options": [
      "1111",
      "Another Answer",
      "111",
      "111111",
      "Prints 1 infinite times"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 39, câu 21.\n\n💡 Quy tắc cốt lõi: Lệnh `continue` chỉ bỏ qua phần còn lại của lần lặp hiện tại ở vòng lặp trong cùng chứa nó (hoặc bỏ qua lệnh `Console.Write(\"1\")`), hoàn toàn không làm thay đổi điều kiện `i > 1`.\n✅ Giải thích từng bước chạy code:\n- Khi `i = 0`: điều kiện `i > 1` sai, vòng trong chạy `j = 0, 1, 2` in ra **3** chữ số `1` (`111`).\n- Khi `i = 1`: điều kiện `1 > 1` vẫn sai (`1` không lớn hơn `1`!), vòng trong tiếp tục chạy `j = 0, 1, 2` in thêm **3** chữ số `1` nữa (`111`).\n- Khi `i = 2` và `i = 3`: điều kiện `i > 1` đúng ở mọi bước `j`, lệnh `continue` bỏ qua `Console.Write(\"1\")` nên không in thêm ký tự nào. Tổng cộng có `3 + 3 = 6` chữ số `1` (`111111`).\n⚠️ Đính chính tài liệu cũ: Trong file JSON cũ chưa rà soát, câu này từng bị lỗi OCR mất phương án `111111`. Đếm chuẩn xác với `i = 0` và `i = 1` mỗi vòng 3 lần cho kết quả đúng là `111111`.",
    "bankId": "NET1-S014",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 39,
      "questionNumber": "21"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1545,
    "questionText": "Which statement correctly describes garbage collection and resource management in .NET?",
    "options": [
      "The GC reclaims managed memory; IDisposable and using support deterministic resource cleanup.",
      "The GC immediately releases stack variables and unmanaged resources when a variable leaves scope.",
      "The managed heap has five generations and requires delete after every allocation.",
      "The GC collects only value types; reference types must be freed manually."
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Bộ thu gom rác **Garbage Collector (GC)** của CLR quản lý vùng nhớ **Managed Heap** theo thuật toán phân thế hệ gồm đúng **3 thế hệ (Generation 0, Generation 1, Generation 2)** — trong đó Gen 0 chứa đối tượng mới tạo ngắn hạn được quét thường xuyên nhất, Gen 2 chứa đối tượng sống lâu dài.\n✅ Giải thích đáp án đúng: Thời điểm GC chạy là **không tất định** (non-deterministic — chỉ kích hoạt khi áp lực bộ nhớ Heap tăng) và GC không trực tiếp hiểu các handle hệ điều hành (Unmanaged resources như file handle, kết nối SQL, socket). Vì vậy .NET quy ước mẫu `IDisposable.Dispose()` đi kèm câu lệnh `using (...)` (tự sinh khối `try/finally` gọi `Dispose()`) để giải phóng tài nguyên Unmanaged ngay tức khắc.\n⚠️ Bẫy thường gặp: Biến cục bộ trên Stack tự giải phóng khi thu hồi Stack Frame của hàm chứ không do GC quét; và C# hoàn toàn KHÔNG có toán tử `delete` hay `free()` (nếu đề hỏi toán tử giải phóng bộ nhớ trong C#, đáp án là `None of the mentioned`).",
    "bankId": "NET1-S015",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1440,
    "questionText": "What will be the output of the following C# code?\n\n```csharp\nstatic void Main(string[] args)\n{\n   int i = 123;\n   object o = i;\n     i = 456;\n  System.Console.WriteLine(\"The value-type value = {0}\", i);\n  System.Console.WriteLine(\"The object-type value = {0}\", o);\n  System.Console.ReadKey();\n}\n```",
    "options": [
      "123, 123",
      "456, 123",
      "456, 456",
      "123, 456"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 2, câu 4.\n\nBoxing sao chép giá trị hiện tại 123 vào đối tượng được o tham chiếu. Gán i = 456 chỉ thay đổi biến i, không sửa giá trị đã đóng hộp. Mã gốc in dòng The value-type value = 456 rồi dòng The object-type value = 123; phương án B tóm tắt hai giá trị là 456, 123.",
    "bankId": "NET1-S016",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 2,
      "questionNumber": "4"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1430,
    "questionText": "What will be the output of the following C# code?\n\n```csharp\nusing System;\nnamespace Exam\n{\n   class Program\n   {\n      static void Func(ref int[] arr)\n       {\n         for (int i = 0; i < arr.Length; i++)\n          {\n             arr[i] = arr[i] + 5;\n           Console.Write(arr[i]);\n          }\n       }\n      static void Main(string[] args)\n       {\n          int[] arr = new int[] { 1, 2, 3, 4, 5 };\n       Func(ref arr);\n       }\n   }\n}\n```",
    "options": [
      "151782920",
      "15178820",
      "Syntax error while passing reference of array variable",
      "678910"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 21, câu 12.\n\n💡 Kiến thức cốt lõi: Mảng (`int[]`) trong C# vốn đã là **Reference Type** (kiểu tham chiếu), và việc truyền kèm `ref int[] arr` càng cho phép hàm sửa trực tiếp các phần tử (thậm chí gán mảng mới `arr = new int[...]` cũng cập nhật ra ngoài).\n✅ Giải thích từng bước chạy code: Các phần tử `{ 1, 2, 3, 4, 5 }` lần lượt được cộng `5` thành `{ 6, 7, 8, 9, 10 }`. Vòng `foreach` dùng `Console.Write(x)` không có dấu cách hay xuống dòng nên ghép liền các số thành `678910`.\n⚠️ Bẫy thường gặp: Không để ý `Console.Write(x)` khác với `Console.Write(x + \" \")` nên chọn nhầm đáp án có khoảng trắng.",
    "bankId": "NET1-S017",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 21,
      "questionNumber": "12"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1420,
    "questionText": "What will be the output of the following C# code?\n\n```csharp\nstring a1 = \"I love You\";\nstring a2 = a1;\nstring b1 = \"olleH\";\nstring b2 = \"olleh\";\nConsole.WriteLine($\"{a1 == a2} {a1.Equals(a2)} | {b1 == b2} {b1.Equals(b2)}\");\n```",
    "options": [
      "True True | True True",
      "True True | False False",
      "False True | False False",
      "True False | False True"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Khác biệt quan trọng giữa C# và Java): Trong C#, lớp `System.String` đã **nạp chồng toán tử `==`** để thực hiện **so sánh nội dung chuỗi phân biệt chữ hoa - chữ thường** (ordinal case-sensitive content equality), hoạt động giống hệt `Equals()`!\n✅ Giải thích đáp án đúng:\n- Cặp `a1` và `a2` cùng tham chiếu chuỗi `\"I love You\"` nên cả `a1 == a2` và `a1.Equals(a2)` đều là `True`.\n- Cặp `b1` (`\"olleH\"` có chữ `H` hoa) và `b2` (`\"olleh\"` có chữ `h` thường) khác mã Unicode ở ký tự cuối nên cả `b1 == b2` và `b1.Equals(b2)` đều là `False` (tương ứng `Unequal` / `Unequal` trong đề cuối kỳ).\n⚠️ Đính chính tài liệu mạng: C# hoàn toàn KHÔNG có hàm `strcmp(s1, s2)` của ngôn ngữ C; để so sánh không phân biệt hoa thường trong C#, ta dùng `string.Equals(b1, b2, StringComparison.OrdinalIgnoreCase)`.",
    "bankId": "NET1-S018",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1410,
    "questionText": "You are C# developer who is developing a Windows application. You write the\nfollowing code:\n\nobject o;\n\nLater in the code, you need to assign the value in the variable o to an object\nof Rectangle type. You expect that at runtime the value in the variable o is compatible\nwith the Rectangle class. However, you need to make sure that no exceptions are raised\nwhen the value is assigned. Which of the following code should you use?",
    "options": [
      "Rectangle r = o is Rectangle;",
      "Rectangle r = (Rectangle) o;",
      "Rectangle r = o as Rectangle;",
      "Rectangle r = o;"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 10, câu 23.\n\n💡 Kiến thức cốt lõi: C# cung cấp hai toán tử kiểm tra/ép kiểu thời gian chạy là `is` và `as`:\n- `o is Rectangle`: trả về giá trị logic **`bool`** (`true` hoặc `false`), hoặc kết hợp Pattern Matching `if (o is Rectangle r)`.\n- `o as Rectangle`: thử ép tham chiếu sang `Rectangle`; nếu thành công trả về tham chiếu kiểu `Rectangle`, nếu thất bại trả về **`null`** mà **không ném ngoại lệ**.\n✅ Giải thích đáp án đúng: `Rectangle r = o as Rectangle;` là cú pháp chuẩn mực để ép kiểu tham chiếu/nullable an toàn không phát sinh chi phí bắt ngoại lệ, sau đó chỉ cần kiểm tra `if (r != null)`.\n⚠️ Bẫy thường gặp: Ép trực tiếp `(Rectangle)o` sẽ ném `InvalidCastException` ngay tại runtime nếu `o` không phải `Rectangle`; còn toán tử `as` chỉ dùng được với kiểu tham chiếu (Reference Type) hoặc kiểu Nullable (`int?`), không dùng được cho Value Type thuần (`int`).",
    "bankId": "NET1-S019",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 10,
      "questionNumber": "23"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1400,
    "questionText": "The expression used in the switch statement can not be one of the following\ntypes?",
    "options": [
      "byte",
      "class",
      "long",
      "short"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 11, câu 28.\n\nBối cảnh của câu gốc là switch cổ điển trước C# 7.0, với giả định lớp không có phép chuyển đổi ngầm do người dùng định nghĩa sang kiểu hợp lệ. byte, long và short dùng được; class không phải kiểu điều khiển hợp lệ trong bối cảnh đó. Từ C# 7.0, switch có đối sánh mẫu cho phép dùng biểu thức kiểu đối tượng/lớp. Không áp dụng kết luận của đề cũ cho mọi phiên bản C#.",
    "bankId": "NET1-S020",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 11,
      "questionNumber": "28"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1390,
    "questionText": "What is the difference between var and dynamic in C#?",
    "options": [
      "var can change its type after initialization; dynamic has a fixed inferred type.",
      "var is only for fields and parameters; dynamic is only for local variables.",
      "var uses compile-time type inference; dynamic defers member binding until runtime.",
      "var boxes every numeric value; dynamic always stores objects on the stack."
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu đã chỉnh sửa từ DotNET_GK.pdf, trang 18, câu 24. Phương án gốc dùng mô tả sai lệch về dynamic; giữ câu so sánh được viết lại chính xác.\n\n💡 Kiến thức cốt lõi:\n- **`var` (Implicitly Typed Local Variable)**: vẫn là **kiểu tĩnh mạnh (statically & strongly typed) 100%**. Khi viết `var x = 10;`, trình biên dịch khóa chặt `x` là `int` ngay lúc biên dịch; nếu dòng sau gán `x = \"abc\";` sẽ báo lỗi biên dịch ngay. `var` chỉ dùng cho biến cục bộ có khởi tạo giá trị ngay.\n- **`dynamic` (Dynamic Language Runtime - DLR)**: trì hoãn toàn bộ việc kiểm tra thành viên và kiểu dữ liệu sang **thời điểm chạy (runtime)**; biến `dynamic` có thể đổi kiểu giá trị trong quá trình chạy và dùng được cho cả tham số, kiểu trả về lẫn thuộc tính lớp.\n✅ Giải thích đáp án đúng: Phương án đầu tiên phân biệt chính xác thời điểm kiểm tra kiểu (compile-time của `var` so với runtime qua DLR của `dynamic`).\n⚠️ Bẫy thường gặp: Đừng nhầm `var` của C# với `var` của JavaScript — `var` trong C# an toàn kiểu tuyệt đối lúc biên dịch!",
    "bankId": "NET1-S021",
    "source": {
      "kind": "adapted",
      "document": "DotNET_GK.pdf",
      "page": 18,
      "questionNumber": "24",
      "note": "Phương án gốc dùng mô tả sai lệch về dynamic; giữ câu so sánh được viết lại chính xác."
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1380,
    "questionText": "Which statement about const and readonly fields is correct?",
    "options": [
      "A const field can be reassigned in a constructor; readonly requires a compile-time constant.",
      "const supports every class type; readonly supports only int and double.",
      "A const field must explicitly include the static modifier.",
      "A const field requires a compile-time constant; a readonly field can be assigned in its constructor."
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi:\n- **`const`**: là hằng số thời gian biên dịch (**compile-time constant**), bắt buộc gán giá trị hằng ngay tại dòng khai báo, chỉ áp dụng cho các kiểu nguyên thủy/`string` (hoặc tham chiếu `null`), và **luôn ngầm định là `static`** (nếu viết `static const` sẽ bị lỗi biên dịch!).\n- **`readonly`**: là trường chỉ đọc thời gian chạy (**runtime read-only**), có thể là biến instance hoặc `static`, hỗ trợ mọi kiểu đối tượng (`new List<int>()`) và cho phép gán giá trị tại dòng khai báo **HOẶC bên trong Constructor** của lớp đó.\n✅ Giải thích đáp án đúng: Trong kiến trúc thực tế (như Dependency Injection trong ASP.NET MVC), các service/DbContext được inject qua Constructor luôn được lưu vào trường `private readonly` chứ không thể dùng `const`.\n⚠️ Bẫy thường gặp: Viết `public static const int Max = 10;` là lỗi biên dịch vì `const` đã mang sẵn bản chất `static`.",
    "bankId": "NET1-S022",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1370,
    "questionText": "Which syntax correctly accesses a rectangular array and a jagged array?",
    "options": [
      "rect[1, 3] for int[,] and jag[1][3] for int[][]",
      "rect[1][3] for int[,] and jag[1, 3] for int[][]",
      "Both use myArray[1][3].",
      "Rectangular arrays use rect(1, 3)."
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: C# phân biệt rất rõ hai loại mảng nhiều chiều:\n- **Rectangular Array (Mảng chữ nhật `int[,]`)**: mọi hàng có cùng số cột cố định, lưu trên một khối nhớ liên tục duy nhất và truy cập bằng dấu phẩy trong một cặp ngoặc vuông: `rect[1, 3]`.\n- **Jagged Array (Mảng răng cưa / mảng của các mảng `int[][]`)**: mỗi phần tử của mảng ngoài là một mảng con độc lập có thể có độ dài khác nhau, truy cập bằng hai cặp ngoặc vuông nối tiếp: `jag[1][3]`.\n✅ Giải thích đáp án đúng: `rect[1, 3]` dành cho mảng đa chiều chữ nhật và `jag[1][3]` dành cho mảng răng cưa.\n⚠️ Đính chính tài liệu mạng: Một số bộ trắc nghiệm dịch tự động từ C/Java đánh dấu nhầm `myArray[1][3]` cho mảng đa chiều chữ nhật của C#.",
    "bankId": "NET1-S023",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1360,
    "questionText": "You are developing a C# program. You write the following code:\n\n```csharp\nusing System;\nnamespace Exam\n{\n   class Program\n   {\n      static void Main(string[] args)\n       {\n          int var_x = 0;\n       while (var_x < 5)\n          {\n                  if (var_x == 3)\n            break;\n         var_x++;\n          }\n       Console.ReadKey();\n       }\n   }\n}\n```\n\n\n\nHow many times will the control enter the while loop?",
    "options": [
      "3",
      "2",
      "4",
      "5"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 32, câu 6.\n\n💡 Quy tắc cốt lõi: Số lần thân vòng lặp được thực thi (entered) tính cả lần lặp mà tại đó câu lệnh `if (var_x == 3) break;` được kiểm tra và kích hoạt thoát vòng lặp!\n✅ Giải thích từng bước chạy code:\n- Lần 1: `var_x = 0 < 5` -> vào thân, `0 == 3` sai -> tăng `var_x` lên `1`.\n- Lần 2: `var_x = 1 < 5` -> vào thân, `1 == 3` sai -> tăng `var_x` lên `2`.\n- Lần 3: `var_x = 2 < 5` -> vào thân, `2 == 3` sai -> tăng `var_x` lên `3`.\n- Lần 4: `var_x = 3 < 5` -> **vào thân lần thứ 4**, gặp `3 == 3` đúng -> thực thi `break;` thoát ngay trước lệnh `var_x++`, nên `var_x` giữ nguyên là `3`.\n⚠️ Bẫy thường gặp: Đếm số lần lệnh `var_x++` chạy (`3` lần) rồi trả lời nhầm số lần vào thân vòng lặp là `3`.",
    "bankId": "NET1-S024",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 32,
      "questionNumber": "6"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1350,
    "questionText": "By default, code written with the Debug class is stripped out of release builds.",
    "options": [
      "Yes",
      "No"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 2, câu 5.\n\n💡 Kiến thức cốt lõi: Trong `.NET`, các phương thức của lớp `System.Diagnostics.Debug` được gắn attribute `[Conditional(\"DEBUG\")]`, trong khi lớp `System.Diagnostics.Trace` được gắn `[Conditional(\"TRACE\")]`.\n✅ Giải thích đáp án đúng: Ở cấu hình **Debug**, hằng biên dịch `DEBUG` được định nghĩa sẵn nên các lệnh `Debug.*` hoạt động bình thường. Khi chuyển sang cấu hình **Release** mặc định, hằng `DEBUG` bị tắt nên trình biên dịch C# **tự động loại bỏ (strip out)** toàn bộ các lời gọi hàm `Debug.*` khỏi tệp thực thi `.exe`/`.dll`, không gây bất kỳ chi phí hiệu năng nào (trong khi `Trace.*` mặc định vẫn được giữ lại ở cả Debug và Release).\n⚠️ Bẫy thường gặp: Vì toàn bộ dòng gọi `Debug.Assert(FuncWithSideEffect())` bị xóa sạch ở bản Release, tuyệt đối không đặt biểu thức làm thay đổi dữ liệu nghiệp vụ bên trong lời gọi `Debug`!",
    "bankId": "NET1-S025",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 2,
      "questionNumber": "5"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1340,
    "questionText": "What is Code Access Security?",
    "options": [
      "None of the above.",
      "It prevents unauthorized access of source code.",
      "It prevents unauthorized access of resources and operations, and restricts the code\nto perform particular tasks.",
      "It prevents unauthorized access of dll and exe."
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 34, câu 8.\n\n💡 Kiến thức cốt lõi: Khác với Role-Based Security (kiểm tra quyền của **người dùng** đang đăng nhập), **Code Access Security (CAS)** kiểm tra độ tin cậy của **chính đoạn mã / assembly** (ví dụ mã tải từ mạng Internet/Intranet hay chạy từ ổ đĩa cục bộ).\n✅ Giải thích đáp án đúng: CAS giới hạn tập quyền (Permissions như `FileIOPermission`, `RegistryPermission`, `SqlClientPermission`) mà một đoạn mã được phép thực hiện đối với tài nguyên và thao tác hệ thống, ngay cả khi người dùng đang chạy ứng dụng đó có quyền Admin!\n⚠️ Đính chính tài liệu cũ: Trong bộ đề JSON cũ chưa hiệu đính, câu này từng bị gán sai đáp án sang \"ngăn truy cập dll và exe\". Định nghĩa chuẩn của Microsoft là kiểm soát quyền truy cập tài nguyên & thao tác của bản thân đoạn mã (code).",
    "bankId": "NET1-S026",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 34,
      "questionNumber": "8"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1330,
    "questionText": "How is a shared assembly installed in the Global Assembly Cache in .NET Framework?",
    "options": [
      "Copy an unsigned DLL to every application's bin folder.",
      "Give the assembly a strong name and install it in the GAC.",
      "Rename the DLL to a COM component and call regsvr32.",
      "Store the C# source files in the Windows system folder."
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu đã chỉnh sửa từ C# Programming Exam Questions (2).pdf, trang 13, câu 58. Câu bổ sung hỏi cài đặt GAC; câu nguồn hỏi định danh và phiên bản assembly, không phải cùng nguyên văn.\n\n💡 Kiến thức cốt lõi: \"DLL Hell\" là sự cố kinh điển thời COM/Win32 khi ứng dụng B cài đè bản `.dll` mới làm hỏng ứng dụng A vốn cần bản `.dll` cũ trùng tên.\n✅ Giải thích đáp án đúng: .NET khắc phục triệt để DLL Hell bằng cách phân biệt **Private Assembly** (nằm riêng trong thư mục `bin` của từng ứng dụng) và **Shared Assembly** (lưu tập trung trong **Global Assembly Cache - GAC**). Để đưa vào GAC bằng công cụ **`GacUtil.exe`**, assembly bắt buộc phải có **Strong Name** (được ký cặp khóa bất đối xứng `.snk`), cho phép GAC lưu song song (side-by-side execution) nhiều phiên bản `1.0.0.0` và `2.0.0.0` của cùng một tên DLL mà không xung đột!\n⚠️ Bẫy thường gặp: Một Private Assembly không có Strong Name tuyệt đối không thể đăng ký vào GAC.",
    "bankId": "NET1-S027",
    "source": {
      "kind": "adapted",
      "document": "C# Programming Exam Questions (2).pdf",
      "page": 13,
      "questionNumber": "58",
      "note": "Câu bổ sung hỏi cài đặt GAC; câu nguồn hỏi định danh và phiên bản assembly, không phải cùng nguyên văn."
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1320,
    "questionText": "How do CTS and CLS support language interoperability in .NET?",
    "options": [
      "CTS compiles Java bytecode; CLS manages Windows drivers.",
      "CTS stores source files; CLS encrypts assemblies.",
      "CTS defines common types; CLS specifies a subset of rules for language interoperability.",
      "Each .NET language must define an incompatible type system."
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi:\n- **CTS (Common Type System)**: đặc tả toàn bộ các kiểu dữ liệu (`System.Int32`, `System.UInt32`, Value Types, Reference Types...) và quy tắc kế thừa trên CLR để `int` của C# và `Integer` của VB.NET biên dịch về đúng cùng một kiểu `System.Int32`.\n- **CLS (Common Language Specification)**: là một **tập con (subset)** của CTS, quy định bộ chuẩn chung tối thiểu giữa các ngôn ngữ .NET. Ví dụ C# có kiểu không dấu `uint` (`UInt32` nằm trong CTS), nhưng một số ngôn ngữ .NET khác không hỗ trợ số không dấu nên `uint` **không tuân thủ CLS** (non-CLS-compliant) nếu phơi ra ở API `public`!\n✅ Giải thích đáp án đúng: CTS là nền tảng toàn bộ hệ thống kiểu của CLR, còn CLS là bản cam kết tương thích liên ngôn ngữ cho các thành phần `public`/`protected`.\n⚠️ Bẫy thường gặp: Nhớ kỹ mối quan hệ tập hợp **CLS ⊂ CTS** (CLS là tập con của CTS, không bao giờ ngược lại).",
    "bankId": "NET1-S028",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1310,
    "questionText": "Why is StringBuilder useful for repeated string modifications?",
    "options": [
      "It changes string into a value type.",
      "It disables garbage collection for strings.",
      "It stores every character exclusively in CPU registers.",
      "It can modify a mutable buffer instead of creating a new string for each concatenation."
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Trong .NET, `System.String` là kiểu tham chiếu **bất biến (Immutable)** — một khi chuỗi đã được tạo trên Heap, nội dung của nó không bao giờ thay đổi được.\n✅ Giải thích đáp án đúng: Nếu nối chuỗi bằng `s += \"a\";` `10.000` lần trong vòng lặp, CLR phải cấp phát `10.000` đối tượng chuỗi trung gian trên Heap rồi sao chép toàn bộ ký tự cũ sang mới (độ phức tạp `O(n^2)`), tạo lượng rác khổng lồ cho GC. Ngược lại, `StringBuilder` duy trì một bộ đệm mảng ký tự co giãn động (**Mutable**), nối thêm bằng `.Append()` đạt độ phức tạp trung bình `O(1)` mỗi lần.\n⚠️ Bẫy thường gặp: `StringBuilder` vẫn là một **`class` (Reference Type)** nằm trên Heap (không phải `struct` trên Stack!), và cả `string` lẫn `StringBuilder` đều dùng chuẩn Unicode UTF-16.",
    "bankId": "NET1-S029",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1300,
    "questionText": "Which method accepts an int, a single-precision floating-point number and a double, and returns a decimal?",
    "options": [
      "static decimal Fun(int i, float j, double k) { return (decimal)(i + j + k); }",
      "static decimal Fun(int i, single j, double k) { return (decimal)(i + j + k); }",
      "decimal static Fun(int i, float j, double k) { return decimal; }",
      "static Fun(int i, float j, double k) : decimal { return 0m; }"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu đã chỉnh sửa từ Đề thi cuối kỳ DUT 2025.pdf, trang 15, câu 34. Không có phương án C# hợp lệ: single không phải từ khóa C#, các thân hàm thiếu return hoặc sai chữ ký.\n\n💡 Kiến thức cốt lõi (Ánh xạ từ khóa C# và kiểu CTS):\n- Số nguyên 32-bit: từ khóa C# `int` ↔ kiểu CTS `System.Int32`.\n- Số thực chính xác đơn 32-bit: từ khóa C# **`float`** ↔ kiểu CTS **`System.Single`** (viết hoa chữ `S`!).\n- Số thực chính xác kép 64-bit: từ khóa C# `double` ↔ kiểu CTS `System.Double`.\n- Số thập phân chính xác cao 128-bit: từ khóa C# `decimal` ↔ kiểu CTS `System.Decimal` (hậu tố hằng là `m`/`M`).\n✅ Giải thích đáp án đúng: Thứ tự chuẩn của phương thức C# là `[access_modifier] [static] <return_type> <MethodName>(<parameters>)`, trong đó kiểu chính xác đơn phải viết là `float` hoặc `Single` (có `using System;`).\n⚠️ Bẫy thường gặp: C# phân biệt hoa thường nghiêm ngặt — không hề tồn tại từ khóa `single` viết thường! Đồng thời `static` phải đứng trước kiểu trả về `decimal` (`static decimal`, không được viết `decimal static`).",
    "bankId": "NET1-S030",
    "source": {
      "kind": "adapted",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 15,
      "questionNumber": "34",
      "note": "Không có phương án C# hợp lệ: single không phải từ khóa C#, các thân hàm thiếu return hoặc sai chữ ký."
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1290,
    "questionText": "Which legacy .NET technologies provide COM+ services and cross-process object communication, respectively?",
    "options": [
      "System.Drawing and .NET Threading",
      "System.EnterpriseServices and .NET Remoting",
      "System.Collections and System.Text",
      "System.IO.Compression and GacUtil.exe"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu đã chỉnh sửa từ DotNET_GK.pdf, trang 20, câu 15. Câu bổ sung kết hợp COM+ và Remoting; câu nguồn chỉ hỏi namespace xử lý giao dịch.\n\n💡 Kiến thức cốt lõi (Tổng hợp 2 câu hỏi kiến trúc phân tán trong đề ôn tập .NET DUT):\n- Để truy cập các dịch vụ **COM+ Services** (Distributed Transactions, JIT Activation, Object Pooling, Role-based Security) khi xây dựng ứng dụng phân tán trên .NET Framework, lớp C# kế thừa `ServicedComponent` trong namespace **`System.EnterpriseServices`** (cùng với `System.Transactions` cho giao dịch hiện đại).\n- Để các đối tượng .NET ở hai AppDomain, hai tiến trình hoặc hai máy tính khác nhau gọi phương thức của nhau qua mạng trong .NET 1.x/2.0, công nghệ gốc là **`.NET Remoting`** (từ .NET 3.0+ được hợp nhất lên **WCF - Windows Communication Foundation**).\n✅ Giải thích đáp án đúng: Ghép chuẩn xác `System.EnterpriseServices` với COM+ và `.NET Remoting` với giao tiếp đối tượng từ xa.\n⚠️ Đính chính đáp án sai trên mạng: Tài liệu truyền tay của sinh viên từng tô đậm nhầm `.NET Threading` cho câu giao tiếp liên máy và `DCOM` thay cho `COM+`. `.NET Threading` chỉ quản lý đa luồng trong cùng một tiến trình!",
    "bankId": "NET1-S031",
    "source": {
      "kind": "adapted",
      "document": "DotNET_GK.pdf",
      "page": 20,
      "questionNumber": "15",
      "note": "Câu bổ sung kết hợp COM+ và Remoting; câu nguồn chỉ hỏi namespace xử lý giao dịch."
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1280,
    "questionText": "Which statement correctly distinguishes ref and out parameters?",
    "options": [
      "out arguments must be initialized before the call; ref parameters must be reassigned in the method.",
      "ref supports only primitive types; out supports only class types.",
      "ref arguments must be definitely assigned before the call; out parameters must be assigned before normal return.",
      "ref makes a heap copy; out is read-only."
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Cả `ref`, `out` và `in` (C# 7.2+) đều truyền tham chiếu tới vùng nhớ của biến đối số:\n- **`ref` (hai chiều vào & ra)**: biến phải có giá trị khởi tạo sẵn trước khi truyền vào; bên trong hàm có quyền đọc hoặc sửa, không bắt buộc phải gán lại.\n- **`out` (chuyên đầu ra, ví dụ `int.TryParse(\"123\", out int result)`)**: biến truyền vào không cần khởi tạo trước, bên trong hàm không được đọc trước khi gán và **bắt buộc phải gán giá trị** trên mọi nhánh thoát bình thường của hàm.\n- **`in` (tham chiếu chỉ đọc)**: biến phải khởi tạo trước và bên trong hàm bị cấm sửa đổi (tối ưu tránh copy `struct` lớn).\n✅ Giải thích đáp án đúng: Tóm tắt chính xác quy tắc kiểm tra khởi tạo biến (definite assignment) của trình biên dịch C# đối với `ref` và `out`.\n⚠️ Bẫy thường gặp: Hai phương thức cùng tên chỉ khác nhau giữa `Foo(ref int x)` và `Foo(out int x)` KHÔNG THỂ nạp chồng (overload) cùng nhau vì ở cấp mã IL chúng có chữ ký con trỏ tham chiếu giống nhau!",
    "bankId": "NET1-S032",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1270,
    "questionText": "Which technologies were introduced in .NET Framework 3.0 and were available alongside LINQ in .NET Framework 3.5?",
    "options": [
      "JVM, Win32 API and VBScript",
      "Docker, Kubernetes and WebAssembly",
      "ActiveX, DCOM and Turbo Vision",
      "WPF, WCF and Windows Workflow Foundation"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu đã chỉnh sửa từ DotNET_GK.pdf, trang 9, câu 22. WPF/WCF/WF ra đời ở .NET 3.0, không phải lần đầu ở 3.5; sửa mốc phiên bản trong câu bổ sung.\n\nWPF, WCF và Windows Workflow Foundation được giới thiệu trong .NET Framework 3.0; .NET Framework 3.5 bổ sung LINQ và kế thừa các nền tảng đó. Câu nguồn hỏi chúng được giới thiệu ở 3.5 là sai mốc thời gian, nên câu bổ sung đã nêu lại mốc chính xác.",
    "bankId": "NET1-S033",
    "source": {
      "kind": "adapted",
      "document": "DotNET_GK.pdf",
      "page": 9,
      "questionNumber": "22",
      "note": "WPF/WCF/WF ra đời ở .NET 3.0, không phải lần đầu ở 3.5; sửa mốc phiên bản trong câu bổ sung."
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1260,
    "questionText": "Which of the following integral type can hold a value of any size?",
    "options": [
      "Int32",
      "Double",
      "BigInteger",
      "Long"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 6, câu 16.\n\n💡 Kiến thức cốt lõi: Được giới thiệu từ .NET Framework 4.0 trong namespace **`System.Numerics`**, cấu trúc bất biến **`BigInteger`** biểu diễn số nguyên có dấu với độ lớn tùy ý (arbitrarily large signed integer), về lý thuyết chỉ bị giới hạn bởi dung lượng RAM khả dụng của máy.\n✅ Giải thích đáp án đúng: `ulong` tối đa chỉ lưu tới khoảng `1.84 × 10^19` (64-bit), `decimal` tối đa ~28–29 chữ số có nghĩa, và `double` tuy lưu miền lớn nhưng mất độ chính xác từng chữ số nguyên. Chỉ có `BigInteger` lưu chính xác tuyệt đối số nguyên kích thước bất kỳ mà không bị tràn số (`OverflowException`).\n⚠️ Bẫy thường gặp: `BigInteger` là một **`struct` (Value Type)** bất biến chứ không phải `class`, dù bên trong nó tham chiếu mảng `uint[]` động để chứa các chữ số lớn.",
    "bankId": "NET1-S034",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 6,
      "questionNumber": "16"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1250,
    "questionText": "What information is contained in an assembly manifest?",
    "options": [
      "Assembly identity, files, exported types and referenced assemblies",
      "All original C# source comments",
      "The developer's Windows password",
      "A complete copy of SQL Server and its data"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Một **Assembly** là đơn vị cơ bản của triển khai, định danh phiên bản, tái sử dụng và bảo mật trong .NET. Nó mang tính **tự mô tả (self-describing)** nhờ chứa **Assembly Manifest** + **Type Metadata** + **Mã CIL/MSIL** + **Resources** (không cần đăng ký phức tạp vào Windows Registry như COM xưa).\n✅ Giải thích đáp án đúng: Assembly Manifest đóng vai trò \"chứng minh thư\" của Assembly, lưu tên, Version 4 phần, Culture, thông tin chữ ký Strong Name (nếu có), danh sách file trong assembly và danh sách chính xác phiên bản các assembly ngoài mà nó phụ thuộc.\n⚠️ Bẫy thường gặp: File `.dll`/`.exe` chứa mã trung gian CIL và Metadata chứ KHÔNG chứa file mã nguồn `.cs` gốc hay chú thích `//` (thông tin dòng mã gỡ lỗi nằm ở tệp `.pdb` riêng).",
    "bankId": "NET1-S035",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1240,
    "questionText": "What happens when customer is null in int len = customer?.Name?.Length ?? 0;?",
    "options": [
      "A NullReferenceException is thrown by Length.",
      "len becomes 0 without a NullReferenceException.",
      "A new Customer is created automatically.",
      "The expression causes a compilation error."
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (C# 6.0+ Null-safety operators):\n- **`?.` (Null-conditional / Elvis operator)**: kiểm tra vế trái; nếu là `null` thì ngắt mạch (short-circuit) toàn bộ chuỗi truy cập phía sau và trả về `null` (nếu thành viên cuối là Value Type như `int Length`, kiểu biểu thức tự nâng lên Nullable Value Type `int?`).\n- **`??` (Null-coalescing operator)**: trả về toán hạng bên trái nếu nó khác `null`; ngược lại trả về giá trị dự phòng bên phải (`0`), hạ kiểu từ `int?` về `int` an toàn.\n✅ Giải thích đáp án đúng: Khi `customer == null`, `customer?.Name?.Length` trả về `(int?)null`, sau đó `null ?? 0` trả về `0`, gán gọn gàng vào `int len` mà không bao giờ dính `NullReferenceException`.\n⚠️ Bẫy thường gặp: Từ C# 8.0 còn có toán tử gán kết hợp null `list ??= new List<int>();` (chỉ khởi tạo và gán nếu `list` đang là `null`).",
    "bankId": "NET1-S036",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1230,
    "questionText": "How does conventional JIT compilation work in the CLR?",
    "options": [
      "Every C# source line is interpreted again on every call.",
      "Visual Studio must be installed on the user's computer.",
      "Methods are compiled to native code as needed, and the generated code is reused.",
      "CIL is converted into Java bytecode."
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Quá trình biên dịch & thực thi .NET gồm **2 giai đoạn**:\n1. **Compile-time**: Trình biên dịch ngôn ngữ (`csc.exe` / Roslyn) dịch mã nguồn `.cs` thành **CIL / MSIL (Intermediate Language)** + **Metadata** đóng gói trong Assembly (`.exe`/`.dll`).\n2. **Runtime**: Khi chương trình chạy, **JIT Compiler** của CLR dịch mã CIL sang **Native Machine Code** tối ưu đúng cho kiến trúc CPU hiện tại (x64, ARM64...).\n✅ Giải thích đáp án đúng: Normal JIT chỉ biên dịch **những phương thức thực sự được gọi** ở lần gọi đầu tiên rồi trỏ stub hàm thẳng tới vùng nhớ Native Code đã biên dịch, nên từ lần gọi thứ hai trở đi hàm chạy với tốc độ mã máy thuần mà không cần dịch lại! (Ngoài ra .NET còn hỗ trợ AOT / `ngen.exe` / `ReadyToRun` để biên dịch trước khi cần khởi động tức thì).\n⚠️ Bẫy thường gặp: JIT là trình **biên dịch tại thời điểm chạy** có lưu cache mã máy, hoàn toàn không phải trình thông dịch (interpreter) dịch lại từng dòng ở mỗi vòng lặp!",
    "bankId": "NET1-S037",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1150,
    "questionText": "CLR is the .NET equivalent of _________.",
    "options": [
      "Java Virtual Machine",
      "Common Language Runtime",
      "Common Type System",
      "Common Language Specification"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nNguồn nguyên văn: C# Programming Exam Questions (2).pdf, trang 1, câu 1.\n\n💡 Kiến thức cốt lõi: **CLR (Common Language Runtime)** là môi trường máy ảo thực thi trung tâm của nền tảng .NET, chịu trách nhiệm nạp assembly, biên dịch JIT từ mã trung gian CIL ra mã máy, quản lý bộ nhớ tự động (GC), kiểm tra an toàn kiểu và xử lý ngoại lệ.\n✅ Giải thích đáp án đúng: Vai trò môi trường thực thi mã trung gian của CLR trong thế giới .NET tương đương trực tiếp với **Java Virtual Machine (JVM)** trong thế giới Java.\n⚠️ Lưu ý: Trong đề thi cũ (`Order 151`), câu hỏi kinh điển *\"CLR is the .NET equivalent of _____\"* từng bị lỗi bóc tách PDF nuốt vào phương án A; nay đã được chuẩn hóa nguyên vẹn.",
    "bankId": "NET1-S038",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "C# Programming Exam Questions (2).pdf",
      "page": 1,
      "questionNumber": "1"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1140,
    "questionText": "IL in .Net stands for _____?",
    "options": [
      "Intermediate Local",
      "International Language",
      "Intermediate Language",
      "Interoperate Language"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 53, câu 5.\n\n💡 Kiến thức cốt lõi: Mọi ngôn ngữ trên nền tảng .NET (C#, VB.NET, F#) sau khi qua trình biên dịch của ngôn ngữ mình đều sinh ra cùng một dạng mã lệnh trung gian bậc thấp độc lập CPU gọi là **IL (Intermediate Language)**, tên đầy đủ là **MSIL** hoặc chuẩn ECMA **CIL (Common Intermediate Language)**.\n✅ Giải thích đáp án đúng: `IL` là viết tắt của **Intermediate Language**.\n⚠️ Bẫy thường gặp: Mã IL chưa phải mã máy CPU thực thi trực tiếp; nó sẽ được JIT Compiler của CLR biên dịch thành Native Code khi chạy.",
    "bankId": "NET1-S039",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 53,
      "questionNumber": "5"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1130,
    "questionText": "Which statement correctly defines managed code?",
    "options": [
      "Native Win32 code that runs without the CLR.",
      "Any HTML and CSS file on a client computer.",
      "Code approved by a project manager in Git.",
      "Code that executes under the control of the CLR and uses its services."
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: .NET phân biệt rõ **Managed Code** (chạy dưới sự kiểm soát của CLR, hưởng dịch vụ dọn rác GC, kiểm tra biên mảng, kiểm tra kiểu an toàn) và **Unmanaged Code** (mã máy native như DLL C/C++ cổ điển tự quản lý con trỏ và cấp phát/thu hồi RAM trực tiếp trên OS).\n✅ Giải thích đáp án đúng: Managed code là mã nhắm tới và sử dụng các dịch vụ thực thi của **CLR (Common Language Runtime)**.\n⚠️ Bẫy thường gặp: C# mặc định sinh Managed Code (trừ các vùng con trỏ đánh dấu từ khóa `unsafe` khi cần can thiệp bộ nhớ cấp thấp).",
    "bankId": "NET1-S040",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1120,
    "questionText": "Which of the following tool is used to manage the GAC?",
    "options": [
      "RegSvr.exe",
      "GacSvr32.exe",
      "GacUtil.exe",
      "GacMgr.exe"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 4, câu 10.\n\n💡 Kiến thức cốt lõi: **`GacUtil.exe`** là tiện ích dòng lệnh chính thức đi kèm .NET SDK dùng để thao tác với GAC: `gacutil -i MyLib.dll` (cài đặt vào GAC), `gacutil -u MyLib` (gỡ khỏi GAC), `gacutil -l` (liệt kê các assembly trong GAC).\n✅ Giải thích đáp án đúng: `GacUtil.exe` quản lý Global Assembly Cache.\n⚠️ Lưu ý: Ngoài `GacUtil.exe`, bạn cũng nên nhớ `sn.exe` (Strong Name Tool) là công cụ tạo cặp khóa `.snk` để ký Strong Name trước khi đưa vào GAC.",
    "bankId": "NET1-S041",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 4,
      "questionNumber": "10"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1110,
    "questionText": "_____ is a special subfolder within the windows folder that stores the shared\n.NET component.",
    "options": [
      "Root",
      "GAC",
      "/bin"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 5, câu 14.\n\n💡 Kiến thức cốt lõi: **GAC** là kho lưu trữ thư viện cấp toàn máy (machine-wide code cache) của .NET Framework, nơi đặt các thư viện nền tảng dùng chung cho nhiều ứng dụng khác nhau trên cùng máy tính.\n✅ Giải thích đáp án đúng: GAC chuyên lưu trữ **Shared Assemblies** có gắn chữ ký **Strong Name**.\n⚠️ Bẫy thường gặp: Private Assembly chỉ đặt trong thư mục cục bộ của ứng dụng đó, không lưu trong GAC.",
    "bankId": "NET1-S042",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 5,
      "questionNumber": "14"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1100,
    "questionText": "Garbage collection includes _____ generations.",
    "options": [
      "two",
      "one",
      "five",
      "three"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 34, câu 25.\n\n💡 Kiến thức cốt lõi: Để tối ưu tốc độ quét bộ nhớ, GC của .NET chia các đối tượng trên Managed Heap thành đúng **`3` thế hệ (`0, 1, 2`)** dựa trên tuổi thọ:\n- **Gen 0**: Đối tượng vừa cấp phát mới (biến tạm trong hàm, request ngắn) — được thu gom thường xuyên và rất nhanh.\n- **Gen 1**: Bộ đệm trung gian chứa các đối tượng sống sót sau một đợt dọn Gen 0.\n- **Gen 2**: Các đối tượng sống lâu dài (như Singleton, cache cấu hình toàn cục) — ít khi phải quét lại.\n✅ Giải thích đáp án đúng: GC có đúng **3 generations** (`0`, `1`, `2`).\n⚠️ Bẫy thường gặp: Đừng đếm nhầm `Gen 0, 1, 2` thành 2 thế hệ (từ 0 đến 2 là 3 thế hệ!).",
    "bankId": "NET1-S043",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 34,
      "questionNumber": "25"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1095,
    "questionText": "Operator used to free the memory when memory is allocated?",
    "options": [
      "new",
      "delete",
      "None of the mentioned",
      "free"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nNguồn nguyên văn: Đề thi cuối kỳ DUT 2025.pdf, trang 3, câu 6.\n\n💡 Kiến thức cốt lõi: Đây là câu hỏi kinh điển trong đề thi cuối kỳ .NET DUT (*\"Operator used to free the memory when memory is allocated?\"*). Trong C#, toán tử `new` dùng để cấp phát đối tượng, nhưng **không tồn tại** toán tử `delete` hay hàm `free()` để giải phóng RAM thủ công.\n✅ Giải thích đáp án đúng: Việc thu hồi bộ nhớ của các đối tượng không còn tham chiếu trên Managed Heap thuộc toàn quyền tự động của **Garbage Collector (GC)**.\n⚠️ Bẫy thường gặp: Sinh viên quen code C/C++ rất hay khoanh nhầm `delete` hoặc `free`. Nhớ kỹ: C# không có toán tử giải phóng RAM thủ công!",
    "bankId": "NET1-S044",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 3,
      "questionNumber": "6"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1090,
    "questionText": "Which of the following components of the .NET framework provide an\nextensible set of classes that can be used by any .NET compliant programming\nlanguage?",
    "options": [
      ".NET class libraries",
      "Common Language Infrastructure",
      "Common Language Runtime",
      "Component Object Model",
      "Common Type System"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 16, câu 27.\n\n💡 Kiến thức cốt lõi: Bên cạnh máy ảo thực thi CLR, trụ cột thứ hai của nền tảng .NET là **`.NET Class Libraries`** (gồm **BCL - Base Class Library** chứa `System.*`, IO, Collections, Threading và **FCL - Framework Class Library** mở rộng cho WinForms, ADO.NET, EF, ASP.NET MVC).\n✅ Giải thích đáp án đúng: Vì tuân thủ chuẩn CLS, toàn bộ bộ thư viện `.NET Class Libraries` đều dùng chung được cho mọi ngôn ngữ lập trình trên .NET.\n⚠️ Lưu ý: Đây là câu hỏi lý thuyết nền tảng xuất hiện nguyên văn trong bộ đề ôn tập giữa kỳ DUT.",
    "bankId": "NET1-S045",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 16,
      "questionNumber": "27"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1085,
    "questionText": "Which information is correct about the reference types?",
    "options": [
      "Can be quickly removed from memory once they fall out of the defining scope",
      "Allocated on the managed heap",
      "Allocated on the managed data",
      "Allocated on the stack"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 8, câu 19.\n\n💡 Kiến thức cốt lõi: Khi khởi tạo một Reference Type (ví dụ `Student s = new Student();`), bản thân toàn bộ dữ liệu đối tượng `Student` được cấp phát trên **Managed Heap**, còn biến cục bộ `s` chỉ lưu địa chỉ tham chiếu (reference/pointer) trỏ tới vùng nhớ đó trên Heap.\n✅ Giải thích đáp án đúng: Reference types được cấp phát trên **Managed Heap**.\n⚠️ Bẫy thường gặp: Ngược lại, biến cục bộ kiểu giá trị (Value Type như `int`, `double`, `bool`, `struct`) lưu trực tiếp giá trị tại chỗ (trên Stack nếu là biến cục bộ thông thường, hoặc nằm inline bên trong đối tượng chứa nó nếu là field của một `class`).",
    "bankId": "NET1-S046",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 8,
      "questionNumber": "19"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1080,
    "questionText": "In C#, what keyword is used to create the object?",
    "options": [
      "create",
      "news",
      "new",
      "object"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 9, câu 20.\n\n💡 Kiến thức cốt lõi: Toán tử **`new`** yêu cầu CLR tính toán kích thước đối tượng, cấp phát vùng nhớ trên Managed Heap (hoặc khởi tạo giá trị mặc định cho `struct`), gọi Constructor tương ứng và trả về tham chiếu tới đối tượng vừa tạo.\n✅ Giải thích đáp án đúng: Từ khóa khởi tạo đối tượng trong C# là `new` (ví dụ `Customer c = new Customer();`).\n⚠️ Đính chính đáp án sai trên mạng: Trong file PDF ghi chép cũ của sinh viên, câu *\"Which keyword is used to instantiate an object?\"* từng bị đánh dấu nhầm sang `object` (`object` là tên kiểu dữ liệu gốc `System.Object`, không phải toán tử khởi tạo!).",
    "bankId": "NET1-S047",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 9,
      "questionNumber": "20"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1075,
    "questionText": "What is the conversion a value type into a corresponding reference type by storing the\nvariable in a System.Object called?",
    "options": [
      "Wrapper",
      "UnWrapper",
      "Boxing",
      "Unboxing"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nNguồn nguyên văn: Đề thi cuối kỳ DUT 2025.pdf, trang 4, câu 10.\n\n💡 Kiến thức cốt lõi:\n- **Boxing**: Chuyển Value Type → Reference Type (`object` hoặc `interface` mà `struct` đó cài đặt), cấp phát hộp mới trên Managed Heap (ngầm định: `object obj = 10;`).\n- **Unboxing**: Trích xuất ngược giá trị từ `object` trên Heap về lại biến Value Type, bắt buộc phải ép kiểu tường minh đúng kiểu gốc (`int x = (int)obj;`).\n✅ Giải thích đáp án đúng: Chuyển Value Type vào `System.Object` gọi là **Boxing**.\n⚠️ Bẫy thường gặp: Nếu Box một biến `int` vào `object obj = 10;` rồi Unbox trực tiếp sang kiểu khác như `double d = (double)obj;` sẽ ném ngoại lệ `InvalidCastException` tại runtime (phải unbox đúng về `(int)obj` trước!).",
    "bankId": "NET1-S048",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 4,
      "questionNumber": "10"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1070,
    "questionText": "The Default value of Boolean Data Type is?",
    "options": [
      "0",
      "1",
      "False",
      "True"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 23, câu 9.\n\n💡 Kiến thức cốt lõi: Trong C#, mọi kiểu giá trị (Value Type) đều có giá trị khởi tạo mặc định xác định (`default(T)`): kiểu số (`int`, `double`, `decimal`) có mặc định là `0`, kiểu ký tự `char` là `'\\0'`, và kiểu logic `bool` (`System.Boolean`) có mặc định là **`false`**.\n✅ Giải thích đáp án đúng: Giá trị mặc định của `Boolean` là **`False`** (`false`).\n⚠️ Bẫy thường gặp: `bool` thông thường không thể nhận `null` (trừ khi khai báo kiểu Nullable `bool?` thì mặc định mới là `null`), và `bool` trong C# không đánh đồng với số `0`/`1` như C.",
    "bankId": "NET1-S049",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 23,
      "questionNumber": "9"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1065,
    "questionText": "Which of the following is not a valid data type in .Net?",
    "options": [
      "Int16",
      "Double",
      "MIME",
      "Int32"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 52, câu 4.\n\n💡 Kiến thức cốt lõi: `MIME` (ví dụ `application/json`, `text/html`, `image/png`) là chuẩn định dạng loại tài liệu trên giao thức email và HTTP Web, hoàn toàn không phải là kiểu dữ liệu trong hệ thống CTS của .NET.\n✅ Giải thích đáp án đúng: `Boolean`, `Int32`, `Double` đều là các kiểu dữ liệu chuẩn trong namespace `System` của .NET; chỉ có **`MIME`** không phải kiểu dữ liệu .NET.\n⚠️ Lưu ý: Đây là câu hỏi nhận biết cơ bản xuất hiện trực tiếp trong đề ôn tập giữa kỳ .NET DUT.",
    "bankId": "NET1-S050",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 52,
      "questionNumber": "4"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1060,
    "questionText": "You are writing a method named PrintReport that doesn't return a value to the\ncalling code. Which keyword should you use in your method declaration to indicate this\nfact?",
    "options": [
      "string",
      "int",
      "private",
      "void"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 10, câu 24.\n\n💡 Kiến thức cốt lõi: Khi một phương thức không trả về dữ liệu (ví dụ `static void Main()` hoặc `public void Display()`), C# bắt buộc khai báo kiểu trả về là từ khóa **`void`** (bên trong có thể dùng lệnh `return;` đứng một mình để thoát sớm).\n✅ Giải thích đáp án đúng: `void` chỉ định phương thức không có giá trị trả về.\n⚠️ Bẫy thường gặp: Không nhầm với `null` (giá trị tham chiếu rỗng) hay `None` (từ khóa của Python).",
    "bankId": "NET1-S051",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 10,
      "questionNumber": "24"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1055,
    "questionText": "You are developing a console-based application by using the C# programming\nlanguage. You need to write code that reads the next character or function key pressed\nby the user. The code should be able to act on the characters as they are pressed. Which\nof the following methods should you use to accomplish this task?",
    "options": [
      "Console.OpenStandardInput();",
      "Console.Read();",
      "Console.ReadKey();",
      "Console.ReadLine();"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 31, câu 3.\n\n💡 Kiến thức cốt lõi:\n- **`Console.ReadKey()`**: bắt ngay phím tiếp theo người dùng nhấn và trả về cấu trúc `ConsoleKeyInfo` (chứa `Key`, `KeyChar`, `Modifiers` như Ctrl/Alt/Shift) mà không đợi phím Enter.\n- **`Console.ReadLine()`**: đọc toàn bộ một dòng chuỗi ký tự cho tới khi người dùng nhấn Enter (trả về `string`).\n- **`Console.Read()`**: đọc mã ký tự kế tiếp từ bộ đệm đầu vào chuẩn (trả về mã nguyên `int`), thường vẫn bị đệm theo dòng cho tới khi nhấn Enter.\n✅ Giải thích đáp án đúng: Đọc tức thời một phím đơn lẻ hoặc phím chức năng dùng **`Console.ReadKey()`**.\n⚠️ Mẹo thực hành: Truyền `Console.ReadKey(true)` (`intercept: true`) sẽ bắt phím mà không in ký tự phím đó ra màn hình Console (rất hữu ích khi nhập mật khẩu hoặc phím điều khiển menu).",
    "bankId": "NET1-S052",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 31,
      "questionNumber": "3"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1050,
    "questionText": "You need to provide complex multi-way branching in your C# program. You need\nto make sure that your code is easy to read and understand. Which of the following C#\nstatements should you use?",
    "options": [
      "case",
      "if-else",
      "switch",
      "break"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 3, câu 7.\n\n💡 Kiến thức cốt lõi: Cấu trúc **`switch`** được thiết kế chuyên biệt cho bài toán phân nhánh đa chiều (multi-way branching) dựa trên một biểu thức đơn, vừa giúp mã nguồn rõ ràng dễ bảo trì, vừa giúp trình biên dịch C# tối ưu bảng nhảy (jump table / hash lookup).\n✅ Giải thích đáp án đúng: Cấu trúc `switch` là lựa chọn chuẩn mực thay thế chuỗi `if-else` phức tạp trên cùng một biến.\n⚠️ Lưu ý quy tắc C#: Khác với C/C++, C# **cấm tự động rơi xuyên qua nhánh kế tiếp (no implicit fall-through)** đối với nhánh `case` có chứa câu lệnh — mỗi nhánh `case` không rỗng bắt buộc phải kết thúc bằng `break;`, `return;`, `throw` hoặc `goto case`!",
    "bankId": "NET1-S053",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 3,
      "questionNumber": "7"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1045,
    "questionText": "The ______ parentheses that follow _____ indicate that no information is\npassed to Main ().",
    "options": [
      "Empty, class",
      "Empty, submain",
      "Empty, Main",
      "Empty, Namespace"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nNguồn nguyên văn: C# Programming Exam Questions (2).pdf, trang 11, câu 50.\n\n💡 Kiến thức cốt lõi: Trong C#, phương thức điểm vào `Main` có thể khai báo nhận mảng đối số dòng lệnh `static void Main(string[] args)` hoặc không nhận tham số nào `static void Main()`.\n✅ Giải thích đáp án đúng: Cặp ngoặc tròn rỗng (**Empty** parentheses) đi ngay sau tên phương thức **`Main`** biểu thị phương thức không nhận tham số thông tin đầu vào (câu hỏi điền khuyết chuẩn: *\"The **Empty** parentheses that follow **Main** indicate that no information is passed to Main\"*).\n⚠️ Lưu ý chữ hoa/thường: Điểm vào chương trình trong C# bắt buộc viết hoa chữ `M` là **`Main`** (viết thường `main` sẽ chỉ được xem là hàm thường, không phải entry point!).",
    "bankId": "NET1-S054",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "C# Programming Exam Questions (2).pdf",
      "page": 11,
      "questionNumber": "50"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1040,
    "questionText": "Which of the following is the correct result for the given statement in the\nC#.NET statement given below?\n\np = q\n\n\nstruct employee\n{\n   private int employee_id;\n   private string city;\n}\n\n```csharp\nclass Program\n{\n   static void Main(string[] args)\n   {\n    employee q = new employee();\n    employee p;\n    p = q;\n    System.Console.ReadKey();\n   }\n}\n```",
    "options": [
      "Once assignment is over, q will go out of scope and hence get exited forever",
      "Address of first element of q will get copied into p",
      "Elements of q will be copied into corresponding elements of p",
      "Address stored in q will get copied into p"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 37, câu 30.\n\n💡 Kiến thức cốt lõi: Trong C#, mọi **`struct`** đều là **Value Type** (kiểu giá trị, kế thừa ngầm từ `System.ValueType`).\n✅ Giải thích đáp án đúng: Phép gán `p1 = p2` giữa hai biến `struct` thực hiện **sao chép từng trường dữ liệu (field-by-field value copy)** sang biến đích. Sau phép gán, `p1` và `p2` hoàn toàn độc lập — thay đổi `p1.X = 99` không hề làm thay đổi `p2.X`!\n⚠️ Bẫy thường gặp: Ngược lại, nếu `Point` được khai báo là **`class Point`** (Reference Type), thì `p1 = p2` chỉ sao chép địa chỉ tham chiếu khiến cả hai cùng trỏ chung một đối tượng trên Heap.",
    "bankId": "NET1-S055",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 37,
      "questionNumber": "30"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1035,
    "questionText": "You are writing a C# program that iterates through a collection such as arrays\nand lists. You need to make sure that you process each item in the collection once. You\nalso need to ensure that your code is easy to read and debug. Which of the following C#\nstatements provide the best solution for this requirement?",
    "options": [
      "While",
      "For",
      "do-while",
      "foreach"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 16, câu 26.\n\n💡 Kiến thức cốt lõi: Vòng lặp **`foreach (Type item in collection)`** sử dụng bộ lặp `GetEnumerator()` (`MoveNext()` và `Current`) để duyệt an toàn qua toàn bộ các phần tử của mảng hoặc danh sách mà không sợ lỗi vượt chỉ số biên (`IndexOutOfRangeException`).\n✅ Giải thích đáp án đúng: Cú pháp đúng trong C# là `foreach (USER u in userResults) { if (u.Role == \"admin\") { ... } }`.\n⚠️ Hai bẫy cú pháp đề thi rất hay gài: (1) C# không có cú pháp `for (USER u in ...)` hay `while (USER u in ...)`; (2) Chuỗi ký tự nhiều chữ cái như `\"admin\"` trong C# bắt buộc đặt trong **dấu nháy kép `\"...\"`**, tuyệt đối không dùng nháy đơn `'admin'` (nháy đơn trong C# chỉ dành cho duy nhất 1 ký tự `char`).",
    "bankId": "NET1-S056",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 16,
      "questionNumber": "26"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1030,
    "questionText": "Which declaration creates a nullable int?",
    "options": [
      "int? age = null;",
      "!int age = null;",
      "void int age = null;",
      "int age# = null;"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Mặc định các Value Type (`int`, `double`, `DateTime`, `bool`, `Guid`) không thể nhận giá trị `null`. C# cung cấp cấu trúc `System.Nullable<T>` với cú pháp viết tắt là **`T?`** (ví dụ `int?`, `DateTime?`, `bool?`) để cho phép biến kiểu giá trị mang giá trị `null`.\n✅ Giải thích đáp án đúng: `int? age = null;` là cú pháp chuẩn, đi kèm các thuộc tính hữu ích `age.HasValue`, `age.Value` và phương thức `age.GetValueOrDefault()`.\n⚠️ Ứng dụng thực tế: Trong Entity Framework Code First, khai báo `public int? DepartmentId { get; set; }` chính là cách quy ước khóa ngoại tùy chọn (cho phép `NULL` dưới SQL Server)!",
    "bankId": "NET1-S057",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1025,
    "questionText": "Which method converts a string to int without throwing FormatException for invalid input?",
    "options": [
      "int.Parse(input)",
      "int.TryParse(input, out int result)",
      "Convert.ToInt32(input)",
      "(int)(object)input"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi:\n- `int.Parse(\"12a\")` và `Convert.ToInt32(\"12a\")` đều **ném ngoại lệ `FormatException`** khi chuỗi không phải số nguyên hợp lệ (riêng với tham số `null`, `int.Parse(null)` ném `ArgumentNullException` còn `Convert.ToInt32((string)null)` trả về `0`).\n- **`int.TryParse(input, out int result)`** kiểm tra và chuyển đổi an toàn: nếu hợp lệ trả về `true` và gán số vào `result`; nếu sai trả về `false` và gán `result = 0` mà **không tốn chi phí ném ngoại lệ**.\n✅ Giải thích đáp án đúng: `int.TryParse` là chuẩn thực hành tốt nhất khi xử lý dữ liệu nhập từ TextBox WinForms hoặc tham số Web.\n⚠️ Bẫy thường gặp: Ép `(int)(object)\"12\"` chắc chắn ném `InvalidCastException` tại runtime!",
    "bankId": "NET1-S058",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1020,
    "questionText": "How does a using directive differ from a using statement?",
    "options": [
      "A directive clears RAM; a statement renames local variables.",
      "Both download DLL files from the Internet.",
      "A directive imports namespace names; a statement ensures disposal when control leaves its scope.",
      "Directives work only in console applications; statements work only in Windows Forms."
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Từ khóa `using` trong C# đảm nhận hai vai trò hoàn toàn khác nhau tùy ngữ cảnh:\n1. **`using` Directive (`using System.Text;`)**: khai báo sử dụng không gian tên để viết `StringBuilder` ngắn gọn thay vì `System.Text.StringBuilder` (không nạp thêm DLL mới nếu project chưa reference assembly đó).\n2. **`using` Statement (`using (var conn = new SqlConnection(...))`)**: chỉ áp dụng cho đối tượng cài đặt `IDisposable`; trình biên dịch tự động biên dịch thành khối `try { ... } finally { conn?.Dispose(); }` giúp đóng file/kết nối DB an toàn ngay cả khi xảy ra ngoại lệ.\n✅ Giải thích đáp án đúng: Phân biệt trọn vẹn và rõ ràng hai vai trò của từ khóa `using`.\n⚠️ Mẹo C# 8.0+: Bạn có thể viết gọn `using var conn = new SqlConnection(...);` không cần cặp ngoặc nhọn — `Dispose()` sẽ tự động được gọi ngay khi kết thúc phạm vi hàm hiện tại.",
    "bankId": "NET1-S059",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1015,
    "questionText": "Which rule applies to a params parameter?",
    "options": [
      "Any number can appear anywhere in the parameter list.",
      "It must also be declared ref and out.",
      "An existing array cannot be passed to params int[].",
      "There can be only one, and it must be the last parameter."
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Từ khóa **`params`** cho phép người gọi truyền vào **0, 1 hoặc nhiều đối số rời rạc** cách nhau bởi dấu phẩy (`Sum()`, `Sum(1, 2, 3)`), hoặc truyền thẳng một mảng một chiều có sẵn (`Sum(myArr)`).\n✅ Giải thích đáp án đúng: Để trình biên dịch xác định ranh giới đối số không nhập nhằng, một phương thức **chỉ được có tối đa 1 tham số `params`**, tham số đó **phải đặt ở cuối cùng** trong danh sách tham số và không được kết hợp với `ref`/`out`.\n⚠️ Bẫy thường gặp: Gọi `Sum()` không truyền đối số nào vẫn hoàn toàn hợp lệ — trình biên dịch tự động truyền vào một mảng rỗng `new int[0]` (độ dài `0`, không phải `null`!).",
    "bankId": "NET1-S060",
    "source": {
      "kind": "supplemental"
    }
  }
];
