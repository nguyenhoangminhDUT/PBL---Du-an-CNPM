// Câu hỏi và lựa chọn bằng tiếng Anh; đáp án và giải thích bằng tiếng Việt.
// source.kind phân biệt nguyên văn PDF, câu đã sửa lỗi nguồn và câu bổ sung.
module.exports = [
  {
    "difficulty": "hard",
    "difficultyRating": 1680,
    "questionText": "What will be the output of the following C# code?\n\n```csharp\nclass Animal {\n    public virtual string Speak() => \"Animal\";\n    public virtual string Move() => \"Walk\";\n}\nclass Bird : Animal {\n    public override string Speak() => \"Chirp\";\n    public new string Move() => \"Fly\";\n}\nclass Program {\n    static void Main() {\n        Animal pet = new Bird();\n        Console.WriteLine($\"{pet.Speak()} - {pet.Move()}\");\n    }\n}\n```",
    "options": [
      "Chirp - Walk",
      "Chirp - Fly",
      "Animal - Walk",
      "Animal - Fly"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc cốt lõi (Đa hình động vs Liên kết tĩnh trong OOP C#):\n- **`override`** ghi đè bảng phương thức ảo (vtable), nên CLR quyết định gọi hàm dựa theo **kiểu đối tượng thực tế lúc runtime** (`new Bird()`).\n- **`new` (Method Hiding)** ngắt chuỗi đa hình và tạo một phương thức mới độc lập chỉ che tên lớp cha, nên trình biên dịch quyết định gọi hàm dựa theo **kiểu khai báo của biến tham chiếu lúc compile-time** (`Animal pet`).\n✅ Giải thích từng bước chạy code:\n- Biến `pet` có kiểu khai báo là `Animal` nhưng trỏ tới đối tượng thực tế là `Bird`.\n- Gọi `pet.Speak()`: vì `Bird.Speak` dùng `override`, đa hình runtime kích hoạt trả về `\"Chirp\"`.\n- Gọi `pet.Move()`: vì `Bird.Move` dùng `new` (che khuất), trình biên dịch gọi theo kiểu khai báo `Animal` nên trả về `\"Walk\"`. Ghép lại in ra `Chirp - Walk`.\n⚠️ Bẫy thường gặp: Chỉ khi khai báo biến kiểu `Bird b = new Bird();` thì `b.Move()` mới gọi hàm che khuất để in ra `\"Fly\"`.",
    "bankId": "NET2-S001",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1670,
    "questionText": "What will be the output of the following C# code?\n\n```csharp\nusing System;\nnamespace Exam\n{\n   class Base\n   {\n     public Base(int var_x = 1)\n       {\n       Console.Write(var_x);\n       }\n     public void FuncBase()\n       {\n        Console.Write(\"2\");\n       }\n   }\n   class Derived : Base\n   {\n     public Derived(int var_x)\n            : base(var_x)\n       {\n       var_x = 3;\n       }\n     public void FuncDerived()\n       {\n       base.FuncBase();\n       }\n   }\n   class Program\n   {\n      static void Main(string[] args)\n       {\n       Derived obj = new Derived(1);\n       obj.FuncDerived();\n       Console.ReadKey();\n       }\n   }\n}\n```",
    "options": [
      "12",
      "Another Answer",
      "31",
      "21",
      "32"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 7, câu 17.\n\n💡 Quy tắc cốt lõi: Khi khởi tạo đối tượng lớp con `new Derived(1)`, biểu thức `: base(var_x)` chuyển đối số lên chạy **Constructor của lớp cha `Base` TRƯỚC**, sau đó mới quay về chạy phần thân `{ var_x = 3; }` của Constructor lớp con.\n✅ Giải thích từng bước chạy code:\n1. `new Derived(1)` truyền `var_x = 1` lên `Base(1)` -> thân `Base` chạy `Console.Write(1)` in ra ký tự `1`.\n2. Quay về thân `Derived(int var_x)`, lệnh `var_x = 3;` chỉ sửa tham số cục bộ và không có lệnh in nào.\n3. Dòng `obj.FuncDerived()` gọi `base.FuncBase()`, thực thi `Console.Write(\"2\")` in tiếp ký tự `2`. Kết quả ghép lại là `12`.\n⚠️ Bẫy thường gặp: Tưởng thân `Derived` gán `var_x = 3` chạy trước khi gọi `base(var_x)` nên chọn nhầm `32`.",
    "bankId": "NET2-S002",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 7,
      "questionNumber": "17"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1660,
    "questionText": "What will be the output of the following C# code?\n\n```csharp\nabstract class A\n{\n   public int i;\n   public abstract void display();\n}\nclass B : A\n{\n   public int j;\n   public int sum;\n   public override void display()\n   {\n    sum = i + j;\n     System.Console.WriteLine(\"{0}, {1}\", +i, +j);\n     System.Console.WriteLine(sum);\n   }\n}\n\nclass Program\n{\n   static void Main(string[] args)\n   {\n   A obj = new B();\n      obj.i = 2;\n   B obj1 = new B();\n      obj1.j = 10;\n      obj.display();\n     System.Console.ReadLine();\n   }\n}\n```",
    "options": [
      "2, 10\n        12",
      "0, 0\n        0",
      "0, 10\n       10",
      "2, 0\n        2"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 30, câu 2.\n\nMã nguồn tạo hai đối tượng B riêng biệt. obj.i = 2 chỉ thay đổi đối tượng thứ nhất; obj1.j = 10 chỉ thay đổi đối tượng thứ hai. Khi gọi obj.display(), j của đối tượng thứ nhất vẫn bằng 0. Hai dòng được in là 2, 0 rồi 2. Vì vậy chọn D; không ghép trường của hai đối tượng thành 12.",
    "bankId": "NET2-S003",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 30,
      "questionNumber": "2"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1650,
    "questionText": "What will be the output of the following C# code?\n\n```csharp\ndelegate int CalcOp(int x);\nclass Program {\n    static int DoubleIt(int x) { Console.Write(\"D\"); return x * 2; }\n    static int TripleIt(int x) { Console.Write(\"T\"); return x * 3; }\n    static void Main() {\n        CalcOp op = DoubleIt;\n        op += TripleIt;\n        int result = op(4);\n        Console.Write($\"={result}\");\n    }\n}\n```",
    "options": [
      "DT=20",
      "DT=12",
      "T=12",
      "D=8"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc cốt lõi: Mọi Delegate trong C# đều kế thừa từ `System.MulticastDelegate`, lưu trữ một danh sách gọi hàm (**Invocation List**). Toán tử `+=` nối thêm hàm vào cuối danh sách chứ không ghi đè.\n✅ Giải thích từng bước chạy code:\n- Khi gọi `op(4)`, CLR duyệt Invocation List theo đúng thứ tự đăng ký: gọi `DoubleIt(4)` trước (in `\"D\"`, trả về `8` nhưng giá trị `8` này bị bỏ qua), sau đó gọi tiếp `TripleIt(4)` (in `\"T\"`, trả về `12`).\n- Giá trị trả về cuối cùng gán cho `result` **chỉ là giá trị trả về của phương thức cuối cùng** trong chuỗi (`12`). Ghép lại in ra `DT=12`.\n⚠️ Bẫy thường gặp: Muốn thu thập tất cả các giá trị trả về của từng hàm trong Multicast Delegate, ta phải duyệt thủ công mảng `op.GetInvocationList()`.",
    "bankId": "NET2-S004",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1640,
    "questionText": "How can ReportExporter provide separate implementations of void Export() for IFileExport and ICloudExport?",
    "options": [
      "Declare two public override void Export() methods with identical signatures.",
      "Mark the interfaces partial and implement half their members.",
      "Use explicit interface implementations.",
      "Change one return type to int without changing the interface."
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc cốt lõi: Khi hai interface có phương thức trùng hệt tên và danh sách tham số, cài đặt ngầm định (Implicit Implementation: `public void Export()`) chỉ tạo được một thân hàm dùng chung cho cả hai.\n✅ Giải thích đáp án đúng: **Explicit Interface Implementation** (Cài đặt giao diện tường minh) cho phép gắn tiền tố tên interface trực tiếp trước tên phương thức: `void IFileExport.Export()` và `void ICloudExport.Export()`. Theo chuẩn C#, thành viên cài đặt tường minh **không được viết access modifier (`public`/`private`)** và chỉ có thể được gọi khi truy cập qua biến tham chiếu ép kiểu về đúng interface đó (`((IFileExport)exporter).Export()`).\n⚠️ Bẫy thường gặp: Viết `public void IFileExport.Export()` sẽ bị trình biên dịch báo lỗi `CS0106` ngay lập tức!",
    "bankId": "NET2-S005",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1630,
    "questionText": "What is the difference between throw; and throw ex; inside a catch block?",
    "options": [
      "throw ex; preserves the stack trace; throw; clears the message.",
      "throw; always causes a compilation error.",
      "throw; prevents finally from running.",
      "throw; preserves the original stack trace; throw ex; resets the rethrow location."
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc cốt lõi (Câu hỏi phỏng vấn & đề thi phân loại kinh điển của .NET):\n- **`throw;`** (mã IL là `rethrow`): yêu cầu CLR chuyển tiếp nguyên trạng đối tượng ngoại lệ hiện hành lên tầng gọi trên mà **giữ nguyên 100% `StackTrace` ban đầu** (chỉ rõ đúng số dòng ở tầng DAL/Service nơi lỗi thực sự nổ ra).\n- **`throw ex;`** (mã IL là `throw`): bị CLR xem như ném một ngoại lệ mới tại dòng `catch`, khiến thuộc tính `ex.StackTrace` bị **ghi đè (reset)** về dòng `throw ex;`, làm lập trình viên mất sạch dấu vết dòng gây lỗi gốc khi gỡ lỗi!\n✅ Giải thích đáp án đúng: Luôn dùng `throw;` (hoặc bọc vào ngoại lệ mới kèm `innerException`: `throw new AppException(\"...\", ex);`), tuyệt đối tránh `throw ex;`.\n⚠️ Lưu ý: Trong cả hai trường hợp `throw;` và `throw ex;`, khối `finally` của tầng hiện tại vẫn luôn được đảm bảo thực thi trước khi ngoại lệ bay lên tầng trên.",
    "bankId": "NET2-S006",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1620,
    "questionText": "Student has int[] scores = new int[5] { 23, 42, 54, 11, 65 };. Which read/write indexer checks bounds, reports invalid index and returns a value on every normal getter path?",
    "options": [
      "public int this[int i] { get { if (i >= 0 && i < 5) return scores[i]; Console.WriteLine(\"invalid index\"); return 0; } set { if (i >= 0 && i < 5) scores[i] = value; else Console.WriteLine(\"invalid index\"); } }",
      "public int this[int i] { get { if (i >= 0 && i < 5) return scores[i]; } set { if (i >= 0 && i < 5) scores[i] = value; else Console.WriteLine(\"invalid index\"); } }",
      "public int this[int i] { get { return scores[i]; } set { if (i >= 0 && i < 5) return scores[i]; else { Console.WriteLine(\"invalid index\"); return 0; } } }",
      "public static int this[int i] { get { if (i >= 0 && i < 5) return scores[i]; return 0; } set { if (i >= 0 && i < 5) scores[i] = value; else Console.WriteLine(\"invalid index\"); } }"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu đã chỉnh sửa từ Đề thi cuối kỳ DUT 2025.pdf, trang 7, câu 17. Phương án C chỉ kiểm tra index < 5, bỏ sót index âm; câu bổ sung kiểm tra đủ cả hai biên.\n\n💡 Quy tắc cốt lõi về **Indexer** trong C# (`public <Type> this[<ParamList>]`):\n1. Indexer **luôn luôn là thành viên thể hiện (instance member)** vì gắn với từ khóa `this` — khai báo `static` trên Indexer chắc chắn lỗi biên dịch!\n2. Bộ đọc `get` tương ứng một phương thức có kiểu trả về `int`, nên **mọi nhánh đường đi (`if` và `else`) đều bắt buộc phải trả về một giá trị `int`** (hoặc `throw` ngoại lệ); bỏ trống nhánh `else` gây lỗi `CS0161: not all code paths return a value`.\n3. Bộ ghi `set` có kiểu trả về ngầm định là `void` và nhận giá trị gán qua từ khóa ngữ cảnh **`value`**, tuyệt đối không được `return 0;` trong `set`.\n✅ Giải thích đáp án đúng: Chỉ có phương án đầu thỏa mãn đầy đủ cú pháp `this[int index]`, trả về đủ mọi nhánh ở `get` và gán qua `value` ở `set`.\n⚠️ Liên hệ đề cuối kỳ DUT (`CK#2` & `CK#17`): Nhớ thêm quy tắc *\"Property có thể là `static`, nhưng Indexer luôn luôn là instance member; và cấm khai báo biến cục bộ bên trong Indexer trùng tên với tham số của Indexer\"*.",
    "bankId": "NET2-S007",
    "source": {
      "kind": "adapted",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 7,
      "questionNumber": "17",
      "note": "Phương án C chỉ kiểm tra index < 5, bỏ sót index âm; câu bổ sung kiểm tra đủ cả hai biên."
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1610,
    "questionText": "How do protected internal and private protected differ in C# 7.2 or later?",
    "options": [
      "protected internal requires both conditions; private protected permits all external access.",
      "protected internal permits same-assembly or derived-type access; private protected restricts derived-type access to the same assembly.",
      "Both are identical to private.",
      "private protected is invalid syntax."
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc cốt lõi (6 mức Access Modifiers chuẩn trong C#):\n- `public`: không giới hạn.\n- `internal`: chỉ trong cùng một Assembly (`.dll`/`.exe` hiện tại).\n- `protected`: trong lớp hiện tại và mọi lớp dẫn xuất (`Derived`), dù lớp dẫn xuất nằm ở Assembly khác.\n- **`protected internal` = `protected` OR `internal`**: truy cập được nếu nằm cùng Assembly **HOẶC** là lớp kế thừa ở Assembly ngoài!\n- **`private protected` (C# 7.2+) = `protected` AND `internal`**: truy cập được **CHỈ KHI vừa là lớp kế thừa VỪA nằm trong cùng Assembly**!\n- `private`: chỉ trong nội bộ thân kiểu khai báo.\n✅ Giải thích đáp án đúng: Nhớ công thức vàng: `protected internal` là phép **HỢP (`OR`)**, còn `private protected` là phép **GIAO (`AND`)**.\n⚠️ Bẫy thường gặp: 90% người mới học dịch chữ `protected internal` theo tiếng Việt là \"bảo vệ nội bộ\" rồi tưởng nhầm là phép `AND` — thực tế nó mở rộng hơn cả `internal` và `protected`!",
    "bankId": "NET2-S008",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1600,
    "questionText": "Given reference types Dog : Animal, which generic variance conversions are valid?",
    "options": [
      "List<Animal> to List<Dog>, and uninitialized out arguments",
      "Variance annotations on class MyBox<out T> and value types",
      "IEnumerable<Dog> to IEnumerable<Animal>, and Action<Animal> to Action<Dog>",
      "out T only as an input parameter, and in T only as a return type"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc cốt lõi (Variance trong Generic Interfaces & Delegates — chỉ áp dụng cho **Reference Types** trên **Interface** và **Delegate**, không áp dụng cho `class` hay Value Types):\n- **Covariance (`out T` — đầu ra)**: `T` chỉ nằm ở vị trí **return type**. Một nguồn phát ra `Dog` đương nhiên phát ra `Animal`, nên `IEnumerable<Dog>` gán an toàn vào `IEnumerable<Animal>` (cùng chiều kế thừa `Dog -> Animal`).\n- **Contravariance (`in T` — đầu vào)**: `T` chỉ nằm ở vị trí **input parameter**. Một hàm xử lý được mọi `Animal` (`Action<Animal>`) đương nhiên nhận và xử lý an toàn một `Dog`, nên `Action<Animal>` gán được vào `Action<Dog>` (ngược chiều kế thừa `Animal -> Dog`).\n✅ Giải thích đáp án đúng: Gắn chuẩn xác `out` = Return/Output = cùng chiều kế thừa, và `in` = Input parameter = ngược chiều kế thừa.\n⚠️ Bẫy thường gặp: `List<T>` (`IList<T>`) vừa đọc vừa ghi `T` nên là **Invariant** (bất biến): `List<Dog>` KHÔNG THỂ gán cho `List<Animal>`!",
    "bankId": "NET2-S009",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1590,
    "questionText": "What is printed by Console.WriteLine(TestFlow());?\n\n```csharp\nstatic string TestFlow() {\n    string log = \"A\";\n    try {\n        log += \"B\";\n        return log;\n    }\n    finally {\n        log += \"C\";\n    }\n}\n```",
    "options": [
      "Nothing; finally is skipped.",
      "ABC",
      "Compile Error",
      "AB"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc cốt lõi: Trong CLR, khối `finally` **luôn luôn chạy** trước khi luồng điều khiển rời khỏi `try` (dù rời bằng kết thúc tự nhiên, `return`, `break`, `continue` hay ném ngoại lệ), ngoại trừ khi tiến trình bị buộc dừng khẩn cấp (`Environment.FailFast`).\n✅ Giải thích từng bước chạy code:\n1. Khởi tạo `log = \"A\"`, vào `try` nối thành `\"AB\"`.\n2. Tại `return log;`, CLR sao chép tham chiếu hiện tại của chuỗi bất biến `\"AB\"` vào biến tạm lưu kết quả trả về (return slot) trước khi nhảy sang `finally`.\n3. Khối `finally` chạy `log += \"C\";`: vì `string` là **bất biến (immutable)**, phép `+=` tạo chuỗi mới `\"ABC\"` gán cho biến cục bộ `log`, không làm thay đổi tham chiếu `\"AB\"` đã lưu ở return slot! Hàm kết thúc trả về `\"AB\"`.\n⚠️ Mở rộng tinh tế: Nếu giá trị trả về là một đối tượng khả biến (`StringBuilder sb`) và trong `finally` ta gọi `sb.Append(\"C\")`, thì cùng đối tượng đó bị sửa nên nơi gọi sẽ nhận `\"ABC\"`; đồng thời C# **cấm tuyệt đối** việc viết lệnh `return` trực tiếp bên trong thân `finally`!",
    "bankId": "NET2-S010",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1580,
    "questionText": "What will be the output of the following C# code?\n\n```csharp\nclass sum\n{\n    public int x;\n    public int y;\n    public int add(int a, int b)\n    {\n        x = a + b;\n        y = x + b;\n        return 0;\n    }\n}\nclass Program\n{\n    static void Main(string[] args)\n    {\n        sum obj1 = new sum();\n        sum obj2 = new sum();\n        int a = 2;\n        obj1.add(a, a + 1);\n        obj2.add(5, a);\n        System.Console.WriteLine(\"{0}, {1}\", obj1.x, obj2.y);\n        System.Console.ReadKey();\n    }\n}\n```",
    "options": [
      "6, 9",
      "9, 10",
      "3, 2",
      "5, 9"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nNguồn nguyên văn: Đề thi cuối kỳ DUT 2025.pdf, trang 13, câu 30.\n\nMã gốc in obj1.x và obj2.y, không phải cả hai trường của obj1. obj1.add(2, 3) đặt obj1.x = 5, obj1.y = 8. obj2.add(5, 2) đặt obj2.x = 7, obj2.y = 9. Vì thế Console.WriteLine in 5, 9, tương ứng phương án D.",
    "bankId": "NET2-S011",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 13,
      "questionNumber": "30"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1570,
    "questionText": "Which rule applies to a binary + operator declared in a non-generic class Fraction?",
    "options": [
      "It must be public static, and at least one operand must be Fraction.",
      "It must be private virtual and non-static.",
      "Every C# operator, including . and =, can be overloaded.",
      "Overloading == never requires overloading !=."
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu đã chỉnh sửa từ C# Programming Exam Questions (2).pdf, trang 27, câu 10. Các lựa chọn nguồn viết chữ ký toán tử thiếu kiểu trả về; không dùng key All of the above làm đáp án chuẩn.\n\n💡 Quy tắc cốt lõi về **Operator Overloading** trong C#:\n1. Mọi hàm `operator` trong C# **bắt buộc phải là `public static`** (không bao giờ là instance method hay `virtual`/`private`).\n2. Ít nhất một trong các tham số của toán tử phải có kiểu là chính lớp/struct đang khai báo nó.\n3. Các toán tử so sánh phải được **nạp chồng theo cặp đối xứng**: nạp chồng `==` bắt buộc phải nạp chồng cả `!=` (tương tự `<` đi đôi với `>`, `<=` đi đôi với `>=`), và nên ghi đè `Equals()` + `GetHashCode()`.\n✅ Giải thích đáp án đúng: `public static <ReturnType> operator < symbol >(...)` là chữ ký duy nhất hợp lệ.\n⚠️ Đính chính tài liệu mạng: Trong PDF trắc nghiệm tiếng Anh tải trên mạng, có câu đánh dấu sai operator overloading là instance method; trình biên dịch C# luôn báo lỗi `CS0558: User-defined operator must be declared static and public` nếu thiếu `public static`!",
    "bankId": "NET2-S012",
    "source": {
      "kind": "adapted",
      "document": "C# Programming Exam Questions (2).pdf",
      "page": 27,
      "questionNumber": "10",
      "note": "Các lựa chọn nguồn viết chữ ký toán tử thiếu kiểu trả về; không dùng key All of the above làm đáp án chuẩn."
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1560,
    "questionText": "How does a public event differ from a public delegate field?",
    "options": [
      "External code can freely assign null to either one.",
      "External code can subscribe or unsubscribe but cannot raise or assign the event.",
      "An event supports only one handler.",
      "Event handlers must run on a separate physical server."
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc cốt lõi: Nếu khai báo một trường delegate `public` trần mà không có từ khóa `event`, bất kỳ lớp ngoài nào cũng có thể gây ra 2 thảm họa phá vỡ đóng gói: (1) Gán trực tiếp `obj.MyDelegate = MyHandler;` hoặc `= null;` làm xóa sạch toàn bộ các subscriber khác đã đăng ký trước đó; (2) Giả mạo lớp chủ để tự phát thông báo `obj.MyDelegate(this, EventArgs.Empty);`.\n✅ Giải thích đáp án đúng: Khi thêm từ khóa **`event`**, trình biên dịch C# sinh ra cặp accessor `add` và `remove` giống như Property bảo vệ Field: từ bên ngoài lớp chỉ được phép dùng **`+=`** và **`-=`**, còn quyền gán hoặc kích hoạt gọi (`ThresholdReached?.Invoke(this, e)`) chỉ thuộc về duy nhất nội bộ lớp khai báo sự kiện đó!\n⚠️ Bẫy thường gặp: Ngay cả lớp dẫn xuất (lớp con kế thừa) cũng không thể gọi trực tiếp `ThresholdReached?.Invoke(...)` của lớp cha mà phải gọi qua phương thức `protected virtual void OnThresholdReached(EventArgs e)` theo chuẩn thiết kế .NET!",
    "bankId": "NET2-S013",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1550,
    "questionText": "Which statement about C# structs is incorrect?",
    "options": [
      "A struct can implement interfaces but cannot inherit another struct or class.",
      "A struct cannot declare protected instance members.",
      "A struct type can be declared inside a method body.",
      "A struct is a value type derived from System.ValueType."
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu đã chỉnh sửa từ Đề thi cuối kỳ DUT 2025.pdf, trang 22, câu 54. Nguồn có hai phát biểu sai: struct rỗng hợp lệ và không được khai báo kiểu struct trong thân phương thức. Câu bổ sung bỏ mơ hồ.\n\n💡 Quy tắc cốt lõi về **`struct`** trong C# (câu `CK#54` đề thi cuối kỳ DUT: *\"Choose the wrong statement about structures in C#.NET?\"*):\n- `struct` là **kiểu dữ liệu (Type declaration)**, nên chỉ được phép khai báo ở cấp **namespace** hoặc làm kiểu lồng nhau bên trong một `class`/`struct` khác — C# **cấm tuyệt đối** việc định nghĩa một kiểu `struct` hay `class` mới ngay bên trong thân một phương thức/thủ tục (procedure)!\n- `struct` ngầm định là `sealed` (kế thừa từ `System.ValueType`): không thể kế thừa `class`/`struct` khác và không lớp nào kế thừa được nó (do đó khai báo thành viên `protected` trong `struct` bị lỗi biên dịch `CS0666`), nhưng `struct` **hoàn toàn cài đặt được nhiều `interface`**!\n✅ Giải thích đáp án đúng: Phát biểu *\"Structures can be declared within a procedure\"* là phát biểu **SAI**.\n⚠️ Bẫy thường gặp: Nhầm giữa \"khai báo một biến có kiểu `struct` sẵn trong hàm (`Book b = new Book();` - hợp lệ)\" với \"định nghĩa kiểu `struct Book { ... }` bên trong thân hàm (bất hợp lệ)\".",
    "bankId": "NET2-S014",
    "source": {
      "kind": "adapted",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 22,
      "questionNumber": "54",
      "note": "Nguồn có hai phát biểu sai: struct rỗng hợp lệ và không được khai báo kiểu struct trong thân phương thức. Câu bổ sung bỏ mơ hồ."
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1540,
    "questionText": "What does where T : class, IEntity, new() require?",
    "options": [
      "A value type without a default constructor, with new() first.",
      "Any numeric type, regardless of its interfaces.",
      "Only an IntelliSense suggestion with no compiler enforcement.",
      "A reference type implementing IEntity with a public parameterless constructor."
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc cốt lõi về **Generic Type Constraints (`where T : ...`)**:\n- Ràng buộc chính (Primary constraint: `class`, `struct`, hoặc tên một `BaseClass`) nếu có thì **phải đứng đầu tiên**.\n- Tiếp theo là danh sách các `Interface` mà `T` phải cài đặt (`IEntity`, `IComparable<T>`...).\n- Ràng buộc khởi tạo **`new()`** (yêu cầu `T` có public parameterless constructor để gọi được `new T()` bên trong lớp Generic) nếu có thì **bắt buộc phải đứng ở vị trí CUỐI CÙNG** (và không dùng chung với `struct` vì mọi `struct` đã mặc định có `new()`).\n✅ Giải thích đáp án đúng: `where T : class, IEntity, new()` là mẫu ràng buộc cực kỳ phổ biến khi viết Generic Repository cho Entity Framework!\n⚠️ Bẫy thường gặp: Đặt `new()` lên trước `class` hoặc trước `IEntity` (`where T : new(), class`) sẽ bị lỗi biên dịch `CS0401: The new() constraint must be the last constraint specified`.",
    "bankId": "NET2-S015",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1440,
    "questionText": "You are C# developer who is developing a Windows application. You need to\nprovide derived classes the ability to share common functionality with base classes but\nstill define their own unique behavior. Which object-oriented programming concept\nshould you use to accomplish this functionality?",
    "options": [
      "polymorphism",
      "encapsulation",
      "abstraction",
      "inheritance"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 14, câu 23.\n\n💡 Kiến thức cốt lõi (Giải quyết dứt điểm câu tranh luận kinh điển trong đề thi .NET DUT):\n- **Inheritance (Kế thừa)** chỉ mới giải quyết vế đầu: cho phép lớp con tái sử dụng/chia sẻ thuộc tính và phương thức chung từ lớp cha.\n- **Polymorphism (Đa hình)** mới là tính chất đáp ứng trọn vẹn cả câu hỏi: vừa chia sẻ giao diện/chức năng chung từ lớp cha, vừa cho phép mỗi lớp con **định nghĩa hành vi riêng biệt của mình** (`define their own unique behavior`) cho cùng một lời gọi phương thức qua `virtual` / `override`!\n✅ Giải thích đáp án đúng: Theo đúng đáp án chuẩn chính thức của kỳ thi Microsoft 98-361 Software Development Fundamentals, câu hỏi có cụm *\"share common functionality with base classes, yet define their own unique behavior\"* có đáp án là **Polymorphism**.\n⚠️ Lưu ý bẫy thi: Nếu đề chỉ hỏi *\"tạo lớp mới kế thừa lại các thuộc tính và hành vi sẵn có của lớp hiện hữu\"* mà KHÔNG có vế *\"define their own unique behavior\"*, khi đó mới chọn `Inheritance`!",
    "bankId": "NET2-S016",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 14,
      "questionNumber": "23"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1430,
    "questionText": "You are writing a C# program that defines a class named Product. The\nclass Product contains a data field, discount, which needs to be available to other\nclasses. When a value is assigned to the discount data field, you need to include code\nfor consistency and  validity check. What should you do  to accomplish  this\nrequirement?",
    "options": [
      "Define a property corresponding to the data field, discount. Include the code\n       for consistency and validity check as part of the set accessor of the property",
      "Control data field initialization in the constructor of the Product class",
      "Define a static method with code for consistency and validity check",
      "Create an event that fires when a value is assigned to the discount data field. Use\n     an event handler to check for consistency and validity"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 14, câu 21.\n\n💡 Kiến thức cốt lõi: **Property** trong C# thực hiện nguyên lý **Encapsulation (Đóng gói)** bằng cách kết hợp cú pháp truy cập tự nhiên như biến trường (`product.Discount = 20;`) với khả năng kiểm soát logic như phương thức thông qua hai khối `get` và `set`.\n✅ Giải thích đáp án đúng: Đặt backing field là `private decimal _discount;` và kiểm tra điều kiện `if (value < 0 || value > 50) throw new ArgumentOutOfRangeException();` ngay trong **`set` accessor** của Property đảm bảo không một mã ngoài nào có thể đưa dữ liệu bẩn vào đối tượng.\n⚠️ Lưu ý: Đây là câu hỏi tình huống xuất hiện trực tiếp trong cả đề thi Microsoft MTA và đề ôn tập giữa kỳ .NET DUT.",
    "bankId": "NET2-S017",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 14,
      "questionNumber": "21"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1420,
    "questionText": "What will be the output of the following C# code?\n\n```csharp\nclass number\n{\n   int length = 60;\n   public int number1\n   {\n     get\n       {\n        return length;\n       }\n   }\n}\n\nclass Program\n{\n   public static void Main(string[] args)\n   {\n    number p = new number();\n      int l;\n          l = p.number1 + 40;\n      int k = l * 3 / 4;\n     System.Console.WriteLine(k);\n    System.Console.ReadKey();\n   }\n}\n```",
    "options": [
      "30",
      "75",
      "0",
      "80"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 5, câu 15.\n\nTrong mã gốc, trường length = 60 và getter number1 trả về length. Do đó l = 60 + 40 = 100 và k = 100 × 3 / 4 = 75. Chọn B. Property chỉ có get nên chỉ đọc được từ mã gọi; không thể gán p.number1 = 10.",
    "bankId": "NET2-S018",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 5,
      "questionNumber": "15"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1410,
    "questionText": "If no access modifier for a class is specified, then class accessibility is defined\nas?",
    "options": [
      "internal",
      "protected",
      "private",
      "public"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 46, câu 12.\n\n💡 Quy tắc cốt lõi (Câu bẫy cực hay gặp trong đề thi C#):\n- **Kiểu cấp cao nhất trực tiếp trong Namespace** (`class`, `struct`, `interface`, `enum`, `delegate` không lồng trong lớp khác): chỉ có thể là `public` hoặc `internal`, và **mặc định luôn là `internal`** (một top-level class tuyệt đối KHÔNG THỂ là `private`!).\n- **Thành viên bên trong `class` hoặc `struct`** (field, method, property, nested class): **mặc định luôn là `private`** (hạn chế chặt nhất).\n- Riêng thành viên của `interface` và `enum`: mặc định luôn là `public`.\n✅ Giải thích đáp án đúng: Top-level class mặc định = **`internal`**, class member mặc định = **`private`**.\n⚠️ Đính chính đáp án sai trên mạng: Tài liệu PDF truyền tay trang 46 từng tô nhầm mặc định của lớp cấp cao nhất là `private` — nếu viết `private class OrderService` ngay dưới `namespace`, trình biên dịch C# báo lỗi `CS1527` ngay!",
    "bankId": "NET2-S019",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 46,
      "questionNumber": "12"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1400,
    "questionText": "Which of the following statements is correct about constructors in C#.NET?",
    "options": [
      "A constructor cannot be overloaded",
      "None of the mentioned",
      "A constructor can be a static constructor",
      "A constructor cannot be declared as private"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 3, câu 9.\n\n💡 Kiến thức cốt lõi về **Constructors** trong C# (tổng hợp 2 câu hỏi đề giữa kỳ DUT):\n1. Constructor trùng tên với lớp và **không có kiểu trả về** (kể cả `void`).\n2. Instance constructors **có thể nạp chồng (overloaded)** với nhiều danh sách tham số khác nhau, và **có thể là `private`** (dùng trong mẫu thiết kế **Singleton** hoặc lớp tiện ích để chặn bên ngoài gọi `new`).\n3. **Static Constructor (`static MyClass()`)**: không có access modifier, không có tham số, mỗi lớp tối đa 1 cái, và **được CLR tự động gọi đúng 1 lần duy nhất** trước khi thực thể đầu tiên được tạo hoặc thành viên `static` đầu tiên được truy cập.\n✅ Giải thích đáp án đúng: Bao quát chính xác toàn bộ quy tắc của static constructor, overloading và private constructor.\n⚠️ Bẫy thường gặp: Viết `public static MyClass()` (thêm `public` vào static constructor) sẽ bị lỗi biên dịch `CS0515`!",
    "bankId": "NET2-S020",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 3,
      "questionNumber": "9"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1390,
    "questionText": "In Child : Parent, in what order do the constructor bodies execute for new Child()?",
    "options": [
      "Parent, then Child",
      "Child, then Parent",
      "Only Child executes.",
      "The source-file order determines execution."
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu đã chỉnh sửa từ Đề thi cuối kỳ DUT 2025.pdf, trang 11, câu 24. Key A sai thứ tự thân constructor; đáp án C mới phản ánh thân constructor cha chạy trước thân constructor con. Câu bổ sung làm rõ đối tượng được tạo.\n\n💡 Kiến thức cốt lõi: Trong hệ phân cấp kế thừa .NET (`System.Object -> Parent -> Child`), trạng thái nền móng của lớp cha phải được thiết lập xong xuôi trước khi lớp con sử dụng các thành viên kế thừa.\n✅ Giải thích đáp án đúng: Khi khởi tạo `new Child()`, chuỗi khởi tạo chạy từ gốc xuống ngọn: **`System.Object()` → `Parent()` → `Child()`** (nếu lớp con không chỉ định `: base(...)`, trình biên dịch tự động chèn lời gọi `: base()` không tham số của lớp cha).\n⚠️ Lưu ý cách diễn đạt tiếng Anh trong đề cũ (`CK#24`): Trong một số câu Sanfoundry tiếng Anh viết *\"class sample is inherited by class sample1\"*, ý tác giả gốc muốn nói `class sample : sample1` (`sample1` là lớp cha chạy trước, `sample` là lớp con chạy sau). Hãy luôn bám chắc nguyên lý bất biến: **Constructor lớp cha chạy TRƯỚC, Constructor lớp con chạy SAU**!",
    "bankId": "NET2-S021",
    "source": {
      "kind": "adapted",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 11,
      "questionNumber": "24",
      "note": "Key A sai thứ tự thân constructor; đáp án C mới phản ánh thân constructor cha chạy trước thân constructor con. Câu bổ sung làm rõ đối tượng được tạo."
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1380,
    "questionText": "A concrete class implements IPayment with abstract members Pay() and Refund(), but implements only Pay(). What happens?",
    "options": [
      "An empty Refund implementation is generated.",
      "Compile Error",
      "Adding partial alone makes the class valid.",
      "The missing member is checked only when the DLL is deleted."
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu đã chỉnh sửa từ DotNET_GK.pdf, trang 10, câu 25. Câu nguồn không nêu abstract class hoặc default interface members; câu bổ sung dùng interface cụ thể và lớp concrete.\n\n💡 Kiến thức cốt lõi: Một `interface` là một **bản hợp đồng bắt buộc (strict contract)**. Mọi lớp không trừu tượng (concrete class) kế thừa interface đều phải thực thi **100% tất cả các thành viên** chưa có thân mặc định của interface đó.\n✅ Giải thích đáp án đúng: Đối với câu hỏi *\"Does C# allow partial implementation of an interface in a concrete class?\"*, đáp án chắc chắn là **False (Không)**. Nếu lớp chưa muốn cài đặt `Refund()`, lớp đó bắt buộc phải khai báo là `abstract class` và đánh dấu `public abstract void Refund();` đẩy nghĩa vụ xuống lớp cháu.\n⚠️ Bẫy thường gặp: Đừng nhầm với từ khóa `partial class` / `partial interface` (chỉ dùng để tách mã nguồn một lớp ra nhiều file `.cs`, khi gộp lại lúc compile vẫn phải đủ 100% thành viên của interface!).",
    "bankId": "NET2-S022",
    "source": {
      "kind": "adapted",
      "document": "DotNET_GK.pdf",
      "page": 10,
      "questionNumber": "25",
      "note": "Câu nguồn không nêu abstract class hoặc default interface members; câu bổ sung dùng interface cụ thể và lớp concrete."
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1370,
    "questionText": "Which statement about Action, Func and Predicate<T> is correct?",
    "options": [
      "Action returns int; Func returns void; Predicate<T> returns string.",
      "Func<int, string> takes a string and returns int.",
      "Action returns void; Func returns its last type argument; Predicate<T> returns bool.",
      "They can be used only in ASP.NET Web Forms."
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Bộ ba Generic Delegates chuẩn giúp không cần tự khai báo `delegate` thủ công):\n- **`Action` / `Action<T1, ..., T16>`**: thực hiện hành động, **kiểu trả về luôn là `void`** (ví dụ `Action<string> log = msg => Console.WriteLine(msg);`).\n- **`Func<TResult>` / `Func<T1, ..., TResult>`**: tính toán trả về giá trị, trong đó **tham số kiểu CUỐI CÙNG (`TResult`) luôn là kiểu trả về**! Ví dụ `Func<int, string>` nhận vào `int` và trả về `string`.\n- **`Predicate<T>`**: nhận đúng 1 đối số kiểu `T` và **trả về `bool`** (tương đương `Func<T, bool>`, hay dùng trong `List<T>.Find`, `RemoveAll`).\n✅ Giải thích đáp án đúng: Nắm vững bộ ba này giúp bạn đọc hiểu ngay mọi hàm LINQ (`Where(Func<T, bool>)`, `Select(Func<T, TResult>)`) và Middleware ASP.NET Core!\n⚠️ Bẫy thường gặp: Nhớ kỹ trong `Func<A, B, C>`, `A` và `B` là đầu vào còn **`C` ở cuối mới là kiểu trả về**!",
    "bankId": "NET2-S023",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1360,
    "questionText": "Which the following are important pieces of information of a delegate type?\n\n    1) The name of the method on which it makes calls.\n\n    2) The arguments (if any) of this method.\n\n    3) The return value of this method must be object type.",
    "options": [
      "1, 2",
      "2, 3",
      "1, 3",
      "1, 2, 3"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nNguồn nguyên văn: Đề thi cuối kỳ DUT 2025.pdf, trang 9, câu 18.\n\nĐề gốc chọn A theo cách diễn đạt về phương thức đích và các đối số. Cần phân biệt kiểu delegate với đối tượng delegate. Kiểu delegate mô tả danh sách tham số và kiểu trả về, còn đối tượng delegate mới lưu phương thức đích để gọi. Các phương thức khác tên vẫn có thể gán cho cùng một kiểu delegate nếu chữ ký tương thích. Mệnh đề (3) sai vì kiểu trả về có thể là void, int hoặc một kiểu khác.",
    "bankId": "NET2-S024",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 9,
      "questionNumber": "18"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1350,
    "questionText": "Which method is used to invoke each method maintained by the delegate type in a\nsynchronous manner (the caller waits for the call to complete)?",
    "options": [
      "Invoke()",
      "EndInvoke()",
      "SynInvoke()",
      "BeginInvoke()"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nNguồn nguyên văn: Đề thi cuối kỳ DUT 2025.pdf, trang 12, câu 29.\n\n💡 Kiến thức cốt lõi: Khi bạn khai báo `public delegate int BinaryOp(int x, int y);`, trình biên dịch C# tự động sinh ra một lớp `sealed` kế thừa `MulticastDelegate` có sẵn phương thức đồng bộ **`public int Invoke(int x, int y)`** (cùng cặp bất đồng bộ cổ điển `BeginInvoke` / `EndInvoke`).\n✅ Giải thích đáp án đúng: Gọi đồng bộ (caller đợi hàm chạy xong) chính là **`Invoke()`**. Đặc biệt trong C# 6.0+, cú pháp ` ThresholdReached?.Invoke(this, EventArgs.Empty); ` là cách chuẩn mực nhất để phát sự kiện an toàn không bị `NullReferenceException` khi chưa có ai đăng ký!\n⚠️ Lưu ý trên .NET Core / .NET 5+: `BeginInvoke`/`EndInvoke` trên delegate đã không còn được hỗ trợ trên .NET Core (ném `PlatformNotSupportedException`), thay bằng `Task.Run(...)`; còn `Invoke()` đồng bộ vẫn là cốt lõi của mọi phiên bản .NET.",
    "bankId": "NET2-S025",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 12,
      "questionNumber": "29"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1340,
    "questionText": "You are developing a desktop-based application that manages inventory. When\na new item record is created, the application fires an event. You need to pass the newly\nadded item as part of the event so that the method handling the event can use this\ninformation. What should you do?",
    "options": [
      "Create a custom class derived from the EventArgs class. Use an object of this class\nto hold the event related data.",
      "Use the EventHandler delegate to hold the event related data.",
      "Use an object of EventArgs class to hold the event related data.",
      "Use the delegate keyword to define custom event related data."
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 31, câu 4.\n\n💡 Kiến thức cốt lõi: Mẫu sự kiện chuẩn của .NET (**Standard .NET Event Pattern**) quy định chữ ký hàm xử lý sự kiện gồm 2 tham số: `(object sender, TEventArgs e)` — trong đó `sender` là đối tượng phát sự kiện, còn `e` là đối tượng mang dữ liệu sự kiện kế thừa từ **`System.EventArgs`**.\n✅ Giải thích đáp án đúng: Tạo lớp kế thừa **`EventArgs`** và khai báo sự kiện bằng Generic delegate có sẵn `public event EventHandler<OrderCompletedEventArgs> OrderCompleted;`. Khi sự kiện không có dữ liệu đính kèm, ta truyền hằng có sẵn `EventArgs.Empty`.\n⚠️ Lưu ý: Đây là câu hỏi xuất hiện trực tiếp trong đề ôn tập giữa kỳ .NET DUT (*\"To pass custom event data, your class should derive from `EventArgs`\"*).",
    "bankId": "NET2-S026",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 31,
      "questionNumber": "4"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1330,
    "questionText": "Why is List<int> generally preferable to ArrayList for storing integers?",
    "options": [
      "ArrayList cannot contain more than ten items.",
      "List<int> is a value type stored entirely in CPU registers.",
      "ArrayList requires a SQL Server connection.",
      "It provides compile-time type checking and avoids boxing each integer."
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Các tập hợp cũ trong `System.Collections` (`ArrayList`, `Hashtable`, `Queue`, `Stack` không generic) lưu trữ mọi phần tử dưới kiểu **`object`**.\n✅ Giải thích đáp án đúng: Hệ quả của việc lưu `object` trong `ArrayList` là:\n1. **Mất an toàn kiểu (No compile-time type safety)**: bạn có thể nhét lẫn cả `10` và `\"abc\"` vào cùng `ArrayList`, đến lúc duyệt ép `(int)item` mới nổ `InvalidCastException` tại runtime!\n2. **Phạt hiệu năng Boxing/Unboxing**: mỗi số `int` thêm vào `ArrayList` đều bị **Box** cấp phát trên Heap và khi đọc ra lại phải **Unbox**.\nNgược lại, **`List<int>`** (`System.Collections.Generic`) khóa cứng kiểu `int` lúc compile và dùng mảng `int[]` thuần bên dưới, loại bỏ 100% Boxing/Unboxing!\n⚠️ Mở rộng tương tự: Luôn dùng `Dictionary<TKey, TValue>` thay cho `Hashtable`, `Queue<T>` thay cho `Queue`, và `Stack<T>` thay cho `Stack` cổ điển.",
    "bankId": "NET2-S027",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1320,
    "questionText": "You are reviewing the code of a C# application that handles exceptions. Which of the\nfollowing statements are correct about the way exception handling works in the .NET\nFramework?",
    "options": [
      "A try block must have at least a catch block or a finally block associated with it",
      "A try block must have at least a catch block associated with it",
      "A try block must have at least a finally block associated with it",
      "A try block must have at least a catch block and a finally block associated with it"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nNguồn nguyên văn: Đề thi cuối kỳ DUT 2025.pdf, trang 6, câu 13.\n\n💡 Quy tắc cốt lõi về cấu trúc **`try`** trong C#:\n- C# cho phép đúng 3 dạng tổ hợp: (1) `try - catch` (1 hoặc nhiều `catch`); (2) `try - finally` (không có `catch` — dùng để đảm bảo dọn tài nguyên trước khi ngoại lệ bay lên tầng trên); (3) `try - catch - finally`.\n- Khi có nhiều khối `catch`, ngoại lệ **chuyên biệt (con)** như `DivideByZeroException`, `SqlException` **bắt buộc phải viết TRƯỚC** ngoại lệ tổng quát `Exception` (viết `catch (Exception)` lên đầu sẽ gây lỗi biên dịch `CS0160` cho các `catch` phía sau!).\n- Mỗi khối `try` chỉ được phép có **tối đa 1 khối `finally`** duy nhất.\n✅ Giải thích đáp án đúng: Tóm lược trọn vẹn đáp án chuẩn của cả hai câu hỏi ngoại lệ trong đề thi cuối kỳ DUT.\n⚠️ Bẫy đọc chữ tiếng Anh: Chú ý sự khác nhau giữa *\"at least a `catch` **OR** a `finally`\"* (ĐÚNG) và *\"at least a `catch` **AND** a `finally`\"* (SAI)!",
    "bankId": "NET2-S028",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 6,
      "questionNumber": "13"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1310,
    "questionText": "You need to perform file operations (copy/move/delete) efficiently and possibly\nmultiple operations per file. Which class should you choose?",
    "options": [
      "FileSystemInfo",
      "FileStream",
      "File",
      "FileInfo"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nNguồn nguyên văn: Đề thi cuối kỳ DUT 2025.pdf, trang 18, câu 44.\n\nFileInfo biểu diễn một tệp cụ thể và cung cấp các phương thức thao tác tệp, phù hợp khi thực hiện nhiều thao tác trên cùng đường dẫn. Không có cam kết FileInfo luôn nhanh hơn File trong mọi môi trường; cần đo nếu bài toán thực tế phụ thuộc hiệu năng. FileSystemInfo là lớp trừu tượng nên không thể khởi tạo trực tiếp.",
    "bankId": "NET2-S029",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 18,
      "questionNumber": "44"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1300,
    "questionText": "Which among the following is NOT an exception?",
    "options": [
      "All of the mentioned",
      "Stack Overflow",
      "Arithmetic Overflow or underflow",
      "Incorrect Arithmetic Expression"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nNguồn nguyên văn: Đề thi cuối kỳ DUT 2025.pdf, trang 22, câu 55.\n\n💡 Kiến thức cốt lõi: **Exception (Ngoại lệ)** trong .NET là các sự kiện bất thường phát sinh **tại thời điểm chương trình đang chạy (Runtime)** được đại diện bởi các lớp kế thừa từ `System.Exception` (`StackOverflowException`, `OverflowException`, `DivideByZeroException`, `NullReferenceException`...).\n✅ Giải thích đáp án đúng: Một **biểu thức số học sai cú pháp (`Incorrect Arithmetic Expression`)** bị bộ phân tích cú pháp của trình biên dịch C# phát hiện và từ chối tạo file thực thi ngay ở **Compile-time** (Syntax/Compile Error), nên chương trình thậm chí chưa chạy để sinh ra Runtime Exception!\n⚠️ Mẹo bổ sung: Đối với phép toán tràn số nguyên `int.MaxValue + 1` lúc runtime, mặc định C# chạy ở chế độ `unchecked` (quay vòng bit âm mà không ném lỗi); khi bọc trong khối **`checked { ... }`**, CLR sẽ ném `OverflowException`.",
    "bankId": "NET2-S030",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 22,
      "questionNumber": "55"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1290,
    "questionText": "Which statement correctly compares abstract classes and interfaces?",
    "options": [
      "A class can inherit one base class and implement multiple interfaces; interfaces cannot contain instance state or instance constructors.",
      "A class can inherit five abstract classes but implement only one interface.",
      "Both can be instantiated directly.",
      "Interfaces can have instance constructors, but abstract classes cannot."
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\nC# chỉ cho một lớp kế thừa trực tiếp một lớp cơ sở, nhưng có thể triển khai nhiều interface. Abstract class có thể chứa trạng thái và instance constructor; interface không có instance field hoặc instance constructor. Interface hiện đại vẫn có thể chứa thành viên static, hằng, và một số triển khai mặc định; không được hiểu nhầm rằng interface tuyệt đối không thể chứa field static hay thân phương thức.",
    "bankId": "NET2-S031",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1280,
    "questionText": "Which Dictionary method safely retrieves a value if the key may be absent?",
    "options": [
      "scores[\"SV01\"]",
      "scores.TryGetValue(\"SV01\", out int val)",
      "scores.Add(\"SV01\", 0) on every read",
      "(int[])scores"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi về `Dictionary<TKey, TValue>`:\n- Đọc trực tiếp `scores[\"SV01\"]` khi khóa chưa có sẽ ném **`KeyNotFoundException`**.\n- Gọi `scores.Add(\"SV01\", ...)` khi khóa đã tồn tại sẽ ném **`ArgumentException`** (trong khi gán qua indexer `scores[\"SV01\"] = 9;` thì thêm mới nếu chưa có hoặc cập nhật đè nếu đã có!).\n- Kiểm tra `if (scores.ContainsKey(k)) val = scores[k];` tuy không lỗi nhưng phải tính mã băm tra cứu 2 lần.\n✅ Giải thích đáp án đúng: **`scores.TryGetValue(\"SV01\", out int val)`** chỉ tra bảng băm đúng **1 lần duy nhất (`O(1)`)**, trả về `true` kèm giá trị vào `val` nếu tìm thấy, hoặc trả về `false` (`val = 0`) mà không ném ngoại lệ!\n⚠️ Lưu ý thêm: Khóa `TKey` truyền vào `Dictionary` không bao giờ được phép là `null` (sẽ ném `ArgumentNullException`).",
    "bankId": "NET2-S032",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1270,
    "questionText": "Which standard interface can Classroom implement to support foreach over Student objects?",
    "options": [
      "IDisposable",
      "System.Exception",
      "IEnumerable<Student>",
      "A const sealed field"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Mẫu Iterator trong .NET): Vòng lặp `foreach` được trình biên dịch C# dịch thành lời gọi `GetEnumerator()`, sau đó lặp `while (enumerator.MoveNext()) { var item = enumerator.Current; ... }` và tự động gọi `Dispose()` trên `IEnumerator<T>` ở khối `finally`.\n✅ Giải thích đáp án đúng: Chuẩn mực trong .NET là cài đặt **`IEnumerable<T>`** (trong `System.Collections.Generic`). Đặc biệt trong C#, bạn có thể dùng từ khóa **`yield return`** bên trong `GetEnumerator()` để trình biên dịch tự động sinh máy trạng thái `IEnumerator<T>` cực kỳ ngắn gọn!\n⚠️ Bẫy thường gặp: Khi đang duyệt một `List<T>` bằng `foreach`, nếu bạn gọi `list.Add(...)` hoặc `list.Remove(...)` làm thay đổi tập hợp ngay trong thân `foreach`, CLR sẽ ném ngoại lệ **`InvalidOperationException: Collection was modified`**!",
    "bankId": "NET2-S033",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1260,
    "questionText": "What is a lambda expression in C#?",
    "options": [
      "An unchecked SQL string.",
      "A reversed greater-than-or-equal comparison.",
      "A function that can never capture local variables.",
      "An anonymous-function expression convertible to a compatible delegate or, where supported, expression tree."
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Toán tử Lambda `=>` (đọc là *\"goes to\"*) ra đời từ C# 3.0 có hai chế độ biên dịch cực kỳ quan trọng:\n1. Khi gán vào kiểu **Delegate** (`Func<int, bool> f = x => x > 5;`): biên dịch thành **mã thực thi IL** chạy trực tiếp trong RAM (dùng cho LINQ to Objects / `IEnumerable<T>`).\n2. Khi gán vào kiểu **`Expression<Func<T, bool>>`** (`IQueryable<T>` trong Entity Framework): trình biên dịch biến biểu thức Lambda thành **Cây biểu thức cấu trúc dữ liệu (Expression Tree)** để EF phân tích và dịch sang câu lệnh SQL `WHERE x > 5` chạy dưới Database Server!\n✅ Giải thích đáp án đúng: Hiểu được hai vai trò này của Lambda cũng chính là chìa khóa để hiểu bản chất của Entity Framework và LINQ!\n⚠️ Mở rộng: Biểu thức Lambda còn có khả năng **Closure** — bắt giữ (capture) và sử dụng các biến cục bộ ở phạm vi hàm bao ngoài.",
    "bankId": "NET2-S034",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1250,
    "questionText": "Classes declared with the sealed keyword cannot be base class.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nNguồn nguyên văn: C# Programming Exam Questions (2).pdf, trang 23, câu 96.\n\n💡 Kiến thức cốt lõi: Từ khóa **`sealed`** (\"niêm phong\") dùng để chốt chặn chuỗi kế thừa/đa hình:\n- Trên lớp (`sealed class`, ví dụ chính lớp `System.String` trong .NET là `sealed class`!): **cấm mọi lớp khác kế thừa từ nó**, nhưng vẫn khởi tạo đối tượng bằng `new` bình thường (khác với `static class` vừa cấm kế thừa vừa cấm `new`!).\n- Trên phương thức/property: chỉ được phép đi kèm với **`override`** (`sealed override`), cho phép lớp hiện tại ghi đè lớp cha nhưng khóa lại không cho lớp cháu ghi đè tiếp.\n✅ Giải thích đáp án đúng: Nêu chính xác cả hai ngữ cảnh sử dụng hợp lệ của `sealed`.\n⚠️ Bẫy thường gặp: Không bao giờ được dùng đồng thời `abstract` và `sealed` trên cùng một lớp (vì `abstract` bắt buộc phải kế thừa còn `sealed` lại cấm kế thừa — mâu thuẫn tuyệt đối!), và viết `public sealed void Foo()` không có `override` sẽ lỗi biên dịch.",
    "bankId": "NET2-S035",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "C# Programming Exam Questions (2).pdf",
      "page": 23,
      "questionNumber": "96"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1240,
    "questionText": "How is a traditional C# extension method declared?",
    "options": [
      "As a static method in a top-level non-generic static class, with this on its first parameter.",
      "As a virtual method added by recompiling System.String.",
      "By deriving a class from System.String.",
      "With an extension keyword inside Main."
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Vì nhiều kiểu như `string` là `sealed` hoặc thuộc thư viện bên thứ ba (`IEnumerable<T>`) mà ta không sửa mã gốc được, C# 3.0 cung cấp **Extension Methods** để \"gắn thêm\" phương thức gọi qua dấu chấm `str.IsValidEmail()` như thể là hàm của chính đối tượng đó!\n✅ Giải thích đáp án đúng: Ba điều kiện bắt buộc để tạo Extension Method là: (1) Lớp chứa nó phải là **`static class`** cấp cao nhất; (2) Bản thân phương thức phải là **`static`**; (3) Tham số đầu tiên có từ khóa **`this`** chỉ định kiểu được mở rộng (`this IServiceCollection services` trong ASP.NET Core DI cũng chính là Extension Method!).\n⚠️ Lưu ý: Extension Method thực chất chỉ là cú pháp đường (syntactic sugar) cho lời gọi hàm tĩnh nên nó **không thể truy cập thành viên `private` hay `protected`** bên trong kiểu mà nó mở rộng.",
    "bankId": "NET2-S036",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1230,
    "questionText": "How do Stack<T> and Queue<T> differ?",
    "options": [
      "Stack is FIFO; Queue is LIFO.",
      "Stack is LIFO with Push/Pop; Queue is FIFO with Enqueue/Dequeue.",
      "Both provide an O(1) indexer.",
      "Stack holds at most two values; Queue automatically sorts them."
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi:\n- **`Stack<T>` (Ngăn xếp — Last-In, First-Out / LIFO)**: phần tử đưa vào cuối cùng bằng **`Push(item)`** sẽ được lấy ra đầu tiên bằng **`Pop()`** (hoặc xem đỉnh không xóa bằng **`Peek()`**). Ứng dụng: lịch sử Undo/Redo, khử đệ quy DFS, kiểm tra dấu ngoặc.\n- **`Queue<T>` (Hàng đợi — First-In, First-Out / FIFO)**: phần tử xếp hàng trước bằng **`Enqueue(item)`** sẽ được phục vụ lấy ra trước bằng **`Dequeue()`** (xem đầu hàng không xóa bằng **`Peek()`**). Ứng dụng: hàng đợi tác vụ nền, duyệt đồ thị BFS.\n✅ Giải thích đáp án đúng: Ghép đúng LIFO (`Push`/`Pop`) cho `Stack<T>` và FIFO (`Enqueue`/`Dequeue`) cho `Queue<T>`.\n⚠️ Bẫy thường gặp: Cả `Stack<T>` và `Queue<T>` đều **KHÔNG hỗ trợ truy cập chỉ số `s[i]`**; nếu gọi `Pop()` hoặc `Dequeue()` khi tập hợp đang rỗng (`Count == 0`) sẽ ném `InvalidOperationException` (trên .NET hiện đại có `TryPop`/`TryDequeue` an toàn).",
    "bankId": "NET2-S037",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1150,
    "questionText": "Which keyword is used to refer baseclass constructor to subclass constructor?",
    "options": [
      "static",
      "this",
      "extend",
      "base"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 2, câu 3.\n\n💡 Kiến thức cốt lõi: C# sử dụng từ khóa **`base`** để tham chiếu lên lớp cơ sở trực tiếp: `: base(...)` trên dòng tiêu đề hàm dựng để gọi constructor lớp cha, và `base.MethodName()` để gọi phương thức lớp cha đã bị ghi đè.\n✅ Giải thích đáp án đúng: Gọi constructor lớp cha dùng **`base`** (còn gọi constructor nạp chồng khác trong cùng một lớp gọi là Constructor Chaining dùng `: this(...)`).\n⚠️ Bẫy thường gặp: Sinh viên học song song Java và C# rất hay khoanh nhầm `super` — C# dùng `base` (và dùng dấu hai chấm `:` thay cho `extends`/`implements`)!",
    "bankId": "NET2-S038",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 2,
      "questionNumber": "3"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1140,
    "questionText": "Which keyword is used to declare a base class method while performing\noverriding of base class methods?",
    "options": [
      "override",
      "virtual",
      "extend",
      "this"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 4, câu 11.\n\n💡 Kiến thức cốt lõi (Khác biệt rất lớn giữa C# và Java): Trong Java, mọi phương thức không `final`/`private`/`static` mặc định đều là ảo (có thể ghi đè). Ngược lại trong **C#**, mọi phương thức mặc định là **không ảo (non-virtual)** — lớp con chỉ được phép dùng `override` nếu lớp cha chủ động đánh dấu phương thức đó là **`virtual`** (hoặc `abstract` / `override`)!\n✅ Giải thích đáp án đúng: Khai báo ở lớp cơ sở phải dùng **`virtual`** (ví dụ `public virtual decimal CalculateTax()`).\n⚠️ Lưu ý: Đây là câu hỏi xuất hiện lặp lại ở cả đề thi giữa kỳ và đề thi cuối kỳ (`CK#23`) môn .NET DUT.",
    "bankId": "NET2-S039",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 4,
      "questionNumber": "11"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1130,
    "questionText": "Which modifier provides an implementation of an inherited virtual or abstract method?",
    "options": [
      "overload",
      "implements",
      "override",
      "redefine"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Cặp từ khóa đa hình đi đôi với nhau trong C# là: lớp cha khai báo **`virtual`** (có thân hàm mặc định) hoặc **`abstract`** (không có thân hàm) ↔ lớp con ghi đè bằng **`override`**.\n✅ Giải thích đáp án đúng: Ghi đè phương thức lớp cha dùng từ khóa **`override`**.\n⚠️ Phân biệt khái niệm: **Overriding (Ghi đè)** là viết lại phương thức `virtual`/`abstract` của lớp cha với cùng hệt chữ ký dùng từ khóa `override`; còn **Overloading (Nạp chồng)** là viết nhiều phương thức cùng tên nhưng **khác danh sách tham số** và KHÔNG dùng từ khóa `overload` nào cả!",
    "bankId": "NET2-S040",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1120,
    "questionText": "Choose the incorrect statement about the delegate?",
    "options": [
      "Delegates are used to invoke methods that have the same signatures",
      "Delegates are type safe",
      "Delegates are of reference types",
      "Delegate cannot use with event"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nNguồn nguyên văn: Đề thi cuối kỳ DUT 2025.pdf, trang 2, câu 5.\n\n💡 Kiến thức cốt lõi: **Delegate** được mệnh danh là \"con trỏ hàm hướng đối tượng, an toàn kiểu\" trong C#:\n- Là **Reference Type** (`class` kế thừa `System.MulticastDelegate`).\n- **Type-safe**: kiểm tra khớp danh sách tham số và kiểu trả về ngay lúc compile.\n- Là **nền tảng cốt lõi của cơ chế `event`** trong toàn bộ .NET (WinForms, WPF, ASP.NET) — mọi `event` đều bắt buộc khai báo dựa trên một kiểu `delegate` (như `EventHandler`)!\n✅ Giải thích đáp án đúng: Khẳng định *\"Delegate không thể dùng với event\"* là khẳng định **SAI** hoàn toàn.\n⚠️ Lưu ý: Câu hỏi yêu cầu chọn phát biểu **SAI (`incorrect statement`)** nên hãy đọc kỹ yêu cầu phủ định trên đề bài!",
    "bankId": "NET2-S041",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 2,
      "questionNumber": "5"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1110,
    "questionText": "Which modifier limits a member to its containing type?",
    "options": [
      "public",
      "internal",
      "protected",
      "private"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: **`private`** là mức phạm vi truy cập chặt chẽ nhất trong C#, che giấu hoàn toàn thành viên khỏi mọi lớp bên ngoài lẫn các lớp dẫn xuất kế thừa, nhằm bảo vệ tính đóng gói (Encapsulation).\n✅ Giải thích đáp án đúng: Giới hạn chỉ trong nội bộ kiểu khai báo là **`private`**.\n⚠️ Ngoại lệ nhỏ cần biết: Một lớp con lồng trực tiếp bên trong lớp cha (**Nested Class**) vẫn có quyền truy cập các thành viên `private` của lớp bao ngoài nó.",
    "bankId": "NET2-S042",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1105,
    "questionText": "Which modifier allows access throughout the same assembly?",
    "options": [
      "internal",
      "private",
      "protected",
      "public"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: **`internal`** giới hạn khả năng hiển thị trong phạm vi của một **Assembly** (tương ứng một dự án biên dịch ra `.dll` hoặc `.exe`). Đây là công cụ cực kỳ hữu hiệu khi xây dựng thư viện lớp để giấu các lớp helper nội bộ không cho dự án ngoài gọi nhầm.\n✅ Giải thích đáp án đúng: Truy cập tự do trong cùng Assembly và chặn ngoài Assembly là **`internal`**.\n⚠️ Mở rộng hữu ích khi viết Unit Test: Nếu muốn cho phép dự án `MyApp.Tests` nhìn thấy các lớp `internal` của `MyApp`, ta có thể khai báo attribute `[assembly: InternalsVisibleTo(\"MyApp.Tests\")]`.",
    "bankId": "NET2-S043",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1100,
    "questionText": "Which modifier permits access in the containing class and its derived classes?",
    "options": [
      "private",
      "protected",
      "internal",
      "static"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: **`protected`** được thiết kế riêng cho quan hệ kế thừa hướng đối tượng: các lớp ngoài không kế thừa thì bị chặn như `private`, nhưng các lớp con (`class Derived : Base`) được phép truy cập và sử dụng.\n✅ Giải thích đáp án đúng: Mở cho chính lớp đó và các lớp kế thừa là **`protected`**.\n⚠️ Bẫy thường gặp: Trong lớp con `Derived`, bạn chỉ truy cập được thành viên `protected` thông qua tham chiếu kiểu `Derived` (hoặc `this`/`base`), không truy cập được qua một biến độc lập khai báo kiểu `Base b = new Base();`!",
    "bankId": "NET2-S044",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1095,
    "questionText": "Every class directly or indirectly extends the______class.",
    "options": [
      "System",
      "Object",
      "Drawing",
      "Console"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nNguồn nguyên văn: C# Programming Exam Questions (2).pdf, trang 21, câu 88.\n\n💡 Kiến thức cốt lõi (Unified Type System của .NET): Toàn bộ hệ thống kiểu CTS có gốc tối cao duy nhất là **`System.Object`** (`object`). Nhờ vậy, mọi đối tượng và giá trị trong C# đều thừa hưởng sẵn 4 phương thức nền tảng: `ToString()`, `Equals()`, `GetHashCode()` và `GetType()`.\n✅ Giải thích đáp án đúng: Lớp gốc tối cao của mọi kiểu trong .NET là **`System.Object`**.\n⚠️ Lưu ý: Kể cả `struct` hay `int` cũng kế thừa từ `System.ValueType`, mà `System.ValueType` lại kế thừa từ `System.Object`!",
    "bankId": "NET2-S045",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "C# Programming Exam Questions (2).pdf",
      "page": 21,
      "questionNumber": "88"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1090,
    "questionText": "In the body of a method, C# uses the variable named_____to refer to the\ncurrent object whose method is being invoked",
    "options": [
      "call",
      "this",
      "do",
      "that"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nNguồn nguyên văn: C# Programming Exam Questions (2).pdf, trang 19, câu 80.\n\n💡 Kiến thức cốt lõi: Từ khóa **`this`** đại diện cho tham chiếu tới đối tượng hiện hành đang thực thi phương thức, dùng để phân biệt instance field với tham số cùng tên, truyền đối tượng hiện tại làm đối số (`RaiseEvent(this)`), gọi constructor cùng lớp (`: this(...)`) hoặc khai báo Indexer (`this[int i]`).\n✅ Giải thích đáp án đúng: Tham chiếu đối tượng hiện tại trong C# là **`this`** (`self` là Python/Rust, `Me` là VB.NET).\n⚠️ Bẫy thường gặp: Phương thức tĩnh (`static method`) thuộc về cấp lớp chứ không gắn với đối tượng cụ thể nào nên **cấm tuyệt đối việc dùng từ khóa `this` bên trong phương thức `static`**!",
    "bankId": "NET2-S046",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "C# Programming Exam Questions (2).pdf",
      "page": 19,
      "questionNumber": "80"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1085,
    "questionText": "What is public string FullName { get; set; } called?",
    "options": [
      "A compile-time constant",
      "An abstract method",
      "An auto-implemented property",
      "An array indexer"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Khi không cần viết thêm logic tùy biến trong `get`/`set`, C# 3.0+ cho phép viết **Auto-Implemented Property** `public string FullName { get; set; } = \"\";`. Trình biên dịch tự động tạo một backing field `private` ẩn để lưu dữ liệu, và khi sau này cần thêm validation vào `set`, ta nâng cấp mà không phá vỡ mã gọi bên ngoài!\n✅ Giải thích đáp án đúng: Đây là **Auto-Implemented Property**, cú pháp chuẩn mực khi định nghĩa các lớp POCO Entity trong Entity Framework Code First và ViewModel trong ASP.NET MVC.\n⚠️ Mẹo hay: Có thể giới hạn quyền ghi chỉ cho nội bộ lớp bằng `public string Id { get; private set; }` hoặc chỉ cho phép gán lúc khởi tạo đối tượng bằng `public string Id { get; init; }` (C# 9.0+).",
    "bankId": "NET2-S047",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1080,
    "questionText": "Which statement about a static class is correct?",
    "options": [
      "It can be instantiated once and implement interfaces.",
      "It can contain instance fields and virtual instance methods.",
      "It must be declared inside Main.",
      "It cannot be instantiated or inherited and cannot contain instance members."
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\nStatic class không thể khởi tạo hoặc bị kế thừa và không được chứa thành viên thể hiện. Các phương thức, field, property và event thông thường phải là static. Hằng const và kiểu lồng nhau là ngoại lệ về cú pháp: chúng không cần và cũng không được gắn static như một field thông thường. Vì vậy không phát biểu rằng mọi thành viên đều phải viết tường minh từ khóa static.",
    "bankId": "NET2-S048",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1075,
    "questionText": "Which naming convention applies to .NET interfaces?",
    "options": [
      "An uppercase I followed by a PascalCase name",
      "A lowercase underscore prefix",
      "The cls_ prefix",
      "A dollar-sign prefix"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Chuẩn thiết kế .NET Framework Design Guidelines quy định rõ:\n- **Interface**: bắt đầu bằng tiền tố **`I`** theo chuẩn PascalCase (`IDisposable`, `IComparable`, `IActionResult`, `IRepository<T>`).\n- **Class, Struct, Method, Property, Namespace**: viết theo **PascalCase** (`StudentController`, `SaveChanges`).\n- **Tham số hàm & biến cục bộ**: viết theo **camelCase** (`studentId`, `totalPrice`; private field thường dùng `_camelCase`).\n✅ Giải thích đáp án đúng: Mọi interface chuẩn trong .NET đều bắt đầu bằng chữ **`I`** hoa.\n⚠️ Lợi ích thực tế: Nhìn vào `class OrderService : BaseService, IOrderService`, lập trình viên phân biệt được ngay `BaseService` là lớp cha duy nhất còn `IOrderService` là interface!",
    "bankId": "NET2-S049",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1070,
    "questionText": "Which statement explicitly raises an exception?",
    "options": [
      "raise",
      "throw",
      "catch",
      "try"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Bộ 4 từ khóa xử lý ngoại lệ trong C# gồm: **`try`** (giám sát vùng mã có thể lỗi), **`catch`** (bắt và xử lý lỗi), **`finally`** (luôn thực thi để dọn dẹp tài nguyên), và **`throw`** (chủ động ném một đối tượng kế thừa từ `System.Exception`).\n✅ Giải thích đáp án đúng: Để chủ động ném ngoại lệ trong C#, ta dùng từ khóa **`throw`** (từ C# 7.0 còn hỗ trợ `throw expression` gọn ngay sau `??`: `var name = input ?? throw new ArgumentNullException(nameof(input));`).\n⚠️ Bẫy thường gặp: Trong C#, mọi đối tượng được `throw` bắt buộc phải dẫn xuất từ lớp `System.Exception` (không thể `throw \"Lỗi rồi\";` hay `throw 404;` như C++ hay JavaScript!).",
    "bankId": "NET2-S050",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1065,
    "questionText": "Which block executes when control normally leaves a try, including during ordinary exception propagation?",
    "options": [
      "catch",
      "switch",
      "finally",
      "default"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Khối `catch` chỉ chạy khi có ngoại lệ khớp kiểu phát sinh trong `try`, còn khối **`finally`** chạy trong **cả hai trường hợp** (thành công trơn tru lẫn khi có ngoại lệ), nên là nơi lý tưởng để gọi `.Close()` hoặc `.Dispose()` cho DB connection, file stream.\n✅ Giải thích đáp án đúng: Khối luôn thực thi để dọn dẹp tài nguyên là **`finally`**.\n⚠️ Liên hệ thực tế: Câu lệnh `using (var conn = new SqlConnection(...)) { ... }` chính là cách viết gọn tự động sinh ra khối `try ... finally { conn.Dispose(); }` chuẩn mực!",
    "bankId": "NET2-S051",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1060,
    "questionText": "Which exception results from dereferencing a null object reference?",
    "options": [
      "DivideByZeroException",
      "IndexOutOfRangeException",
      "FileNotFoundException",
      "NullReferenceException"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: **`NullReferenceException`** là ngoại lệ phổ biến số 1 trong lập trình .NET, xảy ra khi dereference (gọi instance method, đọc property/field, truy cập chỉ số mảng) trên một biến tham chiếu đang mang giá trị `null`.\n✅ Giải thích đáp án đúng: Truy cập `.Length` trên biến `s = null` ném **`NullReferenceException`** (tương đương `NullPointerException` bên Java).\n⚠️ Cách phòng tránh hiện đại: Bật tính năng Nullable Reference Types (`<Nullable>enable</Nullable>`) kết hợp kiểm tra bằng toán tử `s?.Length ?? 0` hoặc `string.IsNullOrEmpty(s)`.",
    "bankId": "NET2-S052",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1055,
    "questionText": "Which exception results from accessing a[5] when a is an int[5]?",
    "options": [
      "IndexOutOfRangeException",
      "FormatException",
      "OutOfMemoryException",
      "NotImplementedException"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Khác với C/C++ (cho phép đọc/ghi tràn qua biên mảng gây lỗi hỏng vùng nhớ ngầm cực kỳ nguy hiểm), CLR của .NET tự động kiểm tra biên mảng (Array Bounds Checking) và ném **`IndexOutOfRangeException`** ngay khi chỉ số nhỏ hơn `0` hoặc `>= array.Length`.\n✅ Giải thích đáp án đúng: Truy cập vượt biên mảng `int[]` ném **`IndexOutOfRangeException`**.\n⚠️ Phân biệt nhỏ tinh tế: Mảng thuần `int[]` vượt biên ném `IndexOutOfRangeException`, còn danh sách `List<int>` vượt biên tại indexer `list[5]` ném `ArgumentOutOfRangeException`!",
    "bankId": "NET2-S053",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1050,
    "questionText": "Which namespace contains List<T>, Dictionary<TKey, TValue> and HashSet<T>?",
    "options": [
      "System.Drawing.Printing",
      "System.Collections.Generic",
      "System.Windows.Forms",
      "System.Net.Sockets"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi:\n- **`System.Collections.Generic`**: chứa toàn bộ tập hợp Generic hiện đại (`List<T>`, `Dictionary<TKey, TValue>`, `HashSet<T>`, `Queue<T>`, `Stack<T>`, `LinkedList<T>`, `IEnumerable<T>`, `ICollection<T>`, `IList<T>`).\n- `System.Collections`: chứa các tập hợp phi-Generic đời cũ (`ArrayList`, `Hashtable`).\n- `System.Collections.Concurrent`: chứa các tập hợp an toàn đa luồng (`ConcurrentDictionary<TKey, TValue>`, `BlockingCollection<T>`).\n✅ Giải thích đáp án đúng: `List<T>` và `Dictionary<TKey, TValue>` nằm trong **`System.Collections.Generic`**.\n⚠️ Lưu ý: Trong các dự án .NET 6+ có bật `<ImplicitUsings>enable</ImplicitUsings>`, namespace `System.Collections.Generic` đã được import tự động toàn dự án.",
    "bankId": "NET2-S054",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1045,
    "questionText": "Which List<T> property returns the number of stored items?",
    "options": [
      "Size",
      "Length",
      "Count",
      "Width"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Phân biệt thuộc tính đếm kích thước trong C#):\n- Mảng (`int[]`, `string[]`) và chuỗi `string`: dùng thuộc tính **`.Length`**.\n- Các tập hợp Collection (`List<T>`, `Dictionary<K,V>`, `HashSet<T>`, `ICollection<T>`): dùng thuộc tính **`.Count`** (còn `.Capacity` của `List<T>` là sức chứa mảng đệm cấp sẵn bên dưới, luôn `>= Count`).\n- Trên `IEnumerable<T>` với LINQ: dùng phương thức mở rộng có ngoặc tròn **`.Count()`**.\n✅ Giải thích đáp án đúng: Số phần tử hiện có của `List<T>` là **`Count`** (`Size()` là tên hàm bên Java/C++, không có trên `List<T>` của C#).\n⚠️ Bẫy thường gặp: Viết `names.Length` trên `List<string>` hoặc viết `arr.Count` (không có ngoặc tròn LINQ) trên mảng `int[]` đều báo lỗi biên dịch!",
    "bankId": "NET2-S055",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1040,
    "questionText": "All methods in an abstract base class must be declared abstract.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nNguồn nguyên văn: C# Programming Exam Questions (2).pdf, trang 22, câu 92.\n\n💡 Kiến thức cốt lõi: **`abstract class`** là bản thiết kế khuôn mẫu chưa hoàn chỉnh nên **không thể khởi tạo trực tiếp bằng toán tử `new`**. Nó có thể kết hợp linh hoạt cả các thành viên thông thường (fields, constructors, properties, methods có thân đầy đủ) lẫn các thành viên `abstract` (chỉ có chữ ký, buộc lớp con concrete phải `override`).\n✅ Giải thích đáp án đúng: Mô tả chuẩn xác bản chất và mục đích của `abstract class`.\n⚠️ Quy tắc đi kèm: Một lớp `abstract` không bắt buộc phải có phương thức `abstract` nào; nhưng ngược lại, nếu một lớp có chứa dù chỉ **1 phương thức `abstract`**, thì lớp đó **bắt buộc phải khai báo là `abstract class`**!",
    "bankId": "NET2-S056",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "C# Programming Exam Questions (2).pdf",
      "page": 22,
      "questionNumber": "92"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1035,
    "questionText": "Two methods with the same name but with different parameters.",
    "options": [
      "Overloading",
      "Multiplexing",
      "Duplexing",
      "Loading"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nNguồn nguyên văn: C# Programming Exam Questions (2).pdf, trang 14, câu 61.\n\n💡 Kiến thức cốt lõi: **Method Overloading** cho phép đặt cùng một tên hành động thống nhất (như `Console.WriteLine(...)` có tới gần 20 bản nạp chồng cho `int`, `double`, `bool`, `string`, `object`...) với danh sách tham số khác nhau; trình biên dịch chọn đúng hàm ngay tại **Compile-time**.\n✅ Giải thích đáp án đúng: Cùng tên khác danh sách tham số trong một lớp là **Method Overloading**.\n⚠️ Quy tắc sống còn: **Chỉ khác riêng kiểu trả về (`int Foo(int x)` và `double Foo(int x)`) KHÔNG ĐƯỢC xem là Overloading hợp lệ** — trình biên dịch C# sẽ báo lỗi trùng chữ ký phương thức ngay lập tức!",
    "bankId": "NET2-S057",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "C# Programming Exam Questions (2).pdf",
      "page": 14,
      "questionNumber": "61"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1030,
    "questionText": "What does partial allow for a class?",
    "options": [
      "It can omit half the required interface members.",
      "Only half its statements are compiled.",
      "Its instances exist for only thirty seconds.",
      "Its definition can be split across multiple source files compiled together."
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: **`partial class`** (ra đời từ C# 2.0) cực kỳ phổ biến trong **Windows Forms** (`Form1.cs` chứa code xử lý sự kiện của lập trình viên + `Form1.Designer.cs` chứa code giao diện do Visual Studio tự sinh) cũng như trong **EF Database-First** scaffolding để khi công cụ sinh lại code không ghi đè mất code nghiệp vụ của bạn!\n✅ Giải thích đáp án đúng: `partial` tách định nghĩa 1 lớp/struct/interface ra nhiều file `.cs` trong cùng một Assembly và hợp nhất thành 1 kiểu duy nhất lúc biên dịch.\n⚠️ Bẫy thường gặp: Tất cả các phần `partial` của cùng một lớp bắt buộc phải nằm trong **cùng một Namespace và cùng một Assembly** (không thể chia một `partial class` sang 2 project `.dll` khác nhau).",
    "bankId": "NET2-S058",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1025,
    "questionText": "Which collection stores unique elements and provides average O(1) membership lookup?",
    "options": [
      "HashSet<T>",
      "List<T>",
      "LinkedList<T>",
      "Queue<T>"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: **`HashSet<T>`** cài đặt cấu trúc tập hợp toán học dựa trên bảng băm: tự động từ chối phần tử trùng lặp (`Add` trả về `false` nếu phần tử đã có), hỗ trợ phép toán tập hợp (`UnionWith`, `IntersectWith`, `ExceptWith`) và tra cứu `.Contains(x)` cực nhanh **`O(1)`** (so với `List<T>.Contains(x)` phải quét tuần tự `O(n)`).\n✅ Giải thích đáp án đúng: Lưu tập không trùng lặp kèm tra cứu `O(1)` dùng **`HashSet<T>`** (trong EF Code First, các navigation collection `ICollection<Student>` rất hay được khởi tạo mặc định bằng `new HashSet<Student>()`!).\n⚠️ Lưu ý: `HashSet<T>` không đảm bảo thứ tự chỉ số và không có phép truy cập `set[index]` như `List<T>`.",
    "bankId": "NET2-S059",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1020,
    "questionText": "For enum OrderStatus { Pending, Confirmed, Shipped, Cancelled }, what are the default underlying type and first value?",
    "options": [
      "double and 1.0",
      "int and 0",
      "string with no numeric values",
      "bool with at most two values"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: **`enum`** là một **Value Type** đặt tên có ý nghĩa cho tập hằng số nguyên. Mặc định kiểu lưu trữ bên dưới (underlying type) là **`int`** (có thể đổi sang `byte`, `short`, `long`... qua `enum Status : byte`), và phần tử đầu tiên bắt đầu từ **`0`**, mỗi phần tử tiếp theo tự động cộng `1`.\n✅ Giải thích đáp án đúng: Mặc định kiểu `int` và bắt đầu từ `0` (`(int)OrderStatus.Pending == 0`, `(int)OrderStatus.Confirmed == 1`).\n⚠️ Ứng dụng trong EF Code First: Khi một Entity có thuộc tính kiểu `enum OrderStatus`, Entity Framework mặc định lưu giá trị số nguyên **`int`** tương ứng (`0, 1, 2, 3`) xuống cột trong SQL Server (hoặc có thể dùng `.HasConversion<string>()` trong Fluent API nếu muốn lưu tên chuỗi!).",
    "bankId": "NET2-S060",
    "source": {
      "kind": "supplemental"
    }
  }
];
