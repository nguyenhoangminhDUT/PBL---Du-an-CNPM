// Chuyên đề NET2: OOP C#, Interface, Delegate, Event, Generic, Collection & Exception Handling (60 câu: 15 Hard, 22 Medium, 23 Easy)
module.exports = [
  // ==================== HARD (15 câu) ====================
  {
    difficulty: 'hard',
    difficultyRating: 1680,
    questionText: [
      'Cho đoạn mã C# so sánh sự khác biệt giữa ghi đè đa hình (`override`) và che khuất phương thức (`new` - Method Hiding):',
      '```csharp',
      'class Animal {',
      '    public virtual string Speak() => "Animal";',
      '    public virtual string Move() => "Walk";',
      '}',
      'class Bird : Animal {',
      '    public override string Speak() => "Chirp";',
      '    public new string Move() => "Fly";',
      '}',
      'class Program {',
      '    static void Main() {',
      '        Animal pet = new Bird();',
      '        Console.WriteLine($"{pet.Speak()} - {pet.Move()}");',
      '    }',
      '}',
      '```',
      'Kết quả chính xác in ra màn hình khi thực thi `Main()` là gì?'
    ].join('\n'),
    options: [
      'In ra `Chirp - Walk` trên màn hình Console.',
      'In ra `Chirp - Fly` trên màn hình Console.',
      'In ra `Animal - Walk` trên màn hình Console.',
      'In ra `Animal - Fly` trên màn hình Console.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi (Đa hình động vs Liên kết tĩnh trong OOP C#):',
      '- **`override`** ghi đè bảng phương thức ảo (vtable), nên CLR quyết định gọi hàm dựa theo **kiểu đối tượng thực tế lúc runtime** (`new Bird()`).',
      '- **`new` (Method Hiding)** ngắt chuỗi đa hình và tạo một phương thức mới độc lập chỉ che tên lớp cha, nên trình biên dịch quyết định gọi hàm dựa theo **kiểu khai báo của biến tham chiếu lúc compile-time** (`Animal pet`).',
      '✅ Giải thích từng bước chạy code:',
      '- Biến `pet` có kiểu khai báo là `Animal` nhưng trỏ tới đối tượng thực tế là `Bird`.',
      '- Gọi `pet.Speak()`: vì `Bird.Speak` dùng `override`, đa hình runtime kích hoạt trả về `"Chirp"`.',
      '- Gọi `pet.Move()`: vì `Bird.Move` dùng `new` (che khuất), trình biên dịch gọi theo kiểu khai báo `Animal` nên trả về `"Walk"`. Ghép lại in ra `Chirp - Walk`.',
      '⚠️ Bẫy thường gặp: Chỉ khi khai báo biến kiểu `Bird b = new Bird();` thì `b.Move()` mới gọi hàm che khuất để in ra `"Fly"`.'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1670,
    questionText: [
      'Cho đoạn mã C# minh họa chuỗi gọi Constructor giữa lớp cơ sở và lớp dẫn xuất (trích đề thi giữa kỳ .NET DUT):',
      '```csharp',
      'class Base {',
      '    public Base(int var_x = 1) {',
      '        Console.Write(var_x);',
      '    }',
      '    public void FuncBase() {',
      '        Console.Write("2");',
      '    }',
      '}',
      'class Derived : Base {',
      '    public Derived(int var_x) : base(var_x) {',
      '        var_x = 3;',
      '    }',
      '    public void FuncDerived() {',
      '        base.FuncBase();',
      '    }',
      '}',
      'class Program {',
      '    static void Main() {',
      '        Derived obj = new Derived(1);',
      '        obj.FuncDerived();',
      '    }',
      '}',
      '```',
      'Kết quả xuất ra màn hình khi thực thi chương trình là gì?'
    ].join('\n'),
    options: [
      'In ra chuỗi `12` trên màn hình Console.',
      'In ra chuỗi `32` trên màn hình Console.',
      'In ra chuỗi `21` trên màn hình Console.',
      'In ra chuỗi `31` trên màn hình Console.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi: Khi khởi tạo đối tượng lớp con `new Derived(1)`, biểu thức `: base(var_x)` chuyển đối số lên chạy **Constructor của lớp cha `Base` TRƯỚC**, sau đó mới quay về chạy phần thân `{ var_x = 3; }` của Constructor lớp con.',
      '✅ Giải thích từng bước chạy code:',
      '1. `new Derived(1)` truyền `var_x = 1` lên `Base(1)` -> thân `Base` chạy `Console.Write(1)` in ra ký tự `1`.',
      '2. Quay về thân `Derived(int var_x)`, lệnh `var_x = 3;` chỉ sửa tham số cục bộ và không có lệnh in nào.',
      '3. Dòng `obj.FuncDerived()` gọi `base.FuncBase()`, thực thi `Console.Write("2")` in tiếp ký tự `2`. Kết quả ghép lại là `12`.',
      '⚠️ Bẫy thường gặp: Tưởng thân `Derived` gán `var_x = 3` chạy trước khi gọi `base(var_x)` nên chọn nhầm `32`.'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1660,
    questionText: [
      'Cho đoạn mã C# với lớp trừu tượng và hai thể hiện đối tượng độc lập (trích đề thi .NET DUT):',
      '```csharp',
      'abstract class A {',
      '    public int i;',
      '    public abstract void Display();',
      '}',
      'class B : A {',
      '    public int j;',
      '    public int sum;',
      '    public override void Display() {',
      '        sum = i + j;',
      '        Console.WriteLine($"{i}, {j} | {sum}");',
      '    }',
      '}',
      'class Program {',
      '    static void Main() {',
      '        A obj = new B();',
      '        obj.i = 2;',
      '        B obj1 = new B();',
      '        obj1.j = 10;',
      '        obj.Display();',
      '    }',
      '}',
      '```',
      'Kết quả chính xác in ra màn hình là gì?'
    ].join('\n'),
    options: [
      'In ra `2, 0 | 2` vì `obj` và `obj1` là hai vùng nhớ đối tượng hoàn toàn tách biệt trên Heap.',
      'In ra `2, 10 | 12` vì trường `j = 10` được chia sẻ chung giữa mọi đối tượng của lớp `B`.',
      'In ra `0, 10 | 10` vì biến `obj` khai báo kiểu `A` nên không lưu giữ được giá trị `i = 2`.',
      'Báo lỗi biên dịch vì không được phép khai báo biến tham chiếu có kiểu lớp trừu tượng `A obj`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi:',
      '- Lớp `abstract` không thể khởi tạo trực tiếp (`new A()` lỗi), nhưng **hoàn toàn được dùng làm kiểu tham chiếu đa hình** trỏ tới đối tượng lớp con (`A obj = new B();`).',
      '- Các trường không có từ khóa `static` (`i`, `j`, `sum`) là **instance fields** — mỗi lệnh `new B()` tạo một bộ biến riêng biệt trên Managed Heap, khởi tạo mặc định bằng `0`.',
      '✅ Giải thích từng bước chạy code:',
      '- `obj = new B()` có `obj.i = 2`, còn `obj.j` chưa bao giờ được gán nên giữ mặc định là `0`.',
      '- Lệnh `obj1.j = 10` gán trên một đối tượng **khác hoàn toàn** (`obj1`), không liên quan tới `obj`.',
      '- Khi gọi `obj.Display()`, `sum = 2 + 0 = 2`, in ra `2, 0 | 2`.',
      '⚠️ Đính chính dữ liệu cũ: Trong bộ JSON cũ chưa kiểm duyệt, câu này từng bị map nhầm đáp án sang `0, 10 | 10`. Đáp án chuẩn xác của trình biên dịch C# là `2, 0` và tổng `2`.'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1650,
    questionText: [
      'Cho đoạn mã C# sử dụng Multicast Delegate có kiểu trả về khác `void`:',
      '```csharp',
      'delegate int CalcOp(int x);',
      'class Program {',
      '    static int DoubleIt(int x) { Console.Write("D"); return x * 2; }',
      '    static int TripleIt(int x) { Console.Write("T"); return x * 3; }',
      '    static void Main() {',
      '        CalcOp op = DoubleIt;',
      '        op += TripleIt;',
      '        int result = op(4);',
      '        Console.Write($"={result}");',
      '    }',
      '}',
      '```',
      'Kết quả xuất ra màn hình khi thực thi `Main()` là gì?'
    ].join('\n'),
    options: [
      'In ra `DT=12` vì cả hai hàm đều chạy tuần tự nhưng kết quả trả về chỉ lấy của hàm cuối cùng trong danh sách.',
      'In ra `DT=20` vì Multicast Delegate tự động cộng dồn giá trị trả về `8 + 12` của mọi hàm đăng ký.',
      'In ra `T=12` vì toán tử `+=` ghi đè làm mất hàm `DoubleIt` đã gán ở dòng trước đó.',
      'In ra `D=8` vì Delegate dừng thực thi ngay sau khi nhận lệnh `return` của hàm đầu tiên.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi: Mọi Delegate trong C# đều kế thừa từ `System.MulticastDelegate`, lưu trữ một danh sách gọi hàm (**Invocation List**). Toán tử `+=` nối thêm hàm vào cuối danh sách chứ không ghi đè.',
      '✅ Giải thích từng bước chạy code:',
      '- Khi gọi `op(4)`, CLR duyệt Invocation List theo đúng thứ tự đăng ký: gọi `DoubleIt(4)` trước (in `"D"`, trả về `8` nhưng giá trị `8` này bị bỏ qua), sau đó gọi tiếp `TripleIt(4)` (in `"T"`, trả về `12`).',
      '- Giá trị trả về cuối cùng gán cho `result` **chỉ là giá trị trả về của phương thức cuối cùng** trong chuỗi (`12`). Ghép lại in ra `DT=12`.',
      '⚠️ Bẫy thường gặp: Muốn thu thập tất cả các giá trị trả về của từng hàm trong Multicast Delegate, ta phải duyệt thủ công mảng `op.GetInvocationList()`.'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1640,
    questionText: 'Một lớp `ReportExporter` cần cài đặt đồng thời hai interface `IFileExport` và `ICloudExport` đều chứa phương thức trùng chữ ký `void Export()`. Nếu muốn cung cấp hai thân hàm xử lý riêng biệt tùy theo kiểu interface mà client gọi, kỹ thuật nào trong C# giải quyết đúng yêu cầu này?',
    options: [
      'Dùng Explicit Interface Implementation: viết `void IFileExport.Export() { ... }` và `void ICloudExport.Export() { ... }` không kèm `public`.',
      'Sử dụng hai phương thức `public override void Export()` đặt cạnh nhau trong lớp `ReportExporter` để CLR tự đoán theo ngữ cảnh.',
      'Gắn từ khóa `partial` lên khai báo interface để lớp `ReportExporter` chỉ cần cài đặt một nửa số phương thức.',
      'Đổi kiểu trả về của một trong hai hàm thành `int Export()` ngay trong lớp `ReportExporter` mà không sửa interface gốc.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi: Khi hai interface có phương thức trùng hệt tên và danh sách tham số, cài đặt ngầm định (Implicit Implementation: `public void Export()`) chỉ tạo được một thân hàm dùng chung cho cả hai.',
      '✅ Giải thích đáp án đúng: **Explicit Interface Implementation** (Cài đặt giao diện tường minh) cho phép gắn tiền tố tên interface trực tiếp trước tên phương thức: `void IFileExport.Export()` và `void ICloudExport.Export()`. Theo chuẩn C#, thành viên cài đặt tường minh **không được viết access modifier (`public`/`private`)** và chỉ có thể được gọi khi truy cập qua biến tham chiếu ép kiểu về đúng interface đó (`((IFileExport)exporter).Export()`).',
      '⚠️ Bẫy thường gặp: Viết `public void IFileExport.Export()` sẽ bị trình biên dịch báo lỗi `CS0106` ngay lập tức!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1630,
    questionText: 'Trong khối xử lý ngoại lệ `catch (Exception ex)` của C#, sự khác biệt sống còn giữa việc tái ném ngoại lệ bằng câu lệnh `throw;` đứng độc lập so với `throw ex;` là gì?',
    options: [
      '`throw;` bảo toàn nguyên vẹn `StackTrace` gốc nơi phát sinh lỗi đầu tiên, còn `throw ex;` đặt lại `StackTrace` tại dòng `throw ex;` làm mất vị trí lỗi thật.',
      '`throw ex;` giữ nguyên toàn bộ `StackTrace` gốc của dòng gây lỗi sâu bên trong, còn `throw;` xóa trắng toàn bộ thông báo `ex.Message` về chuỗi rỗng.',
      'Câu lệnh `throw;` đứng một mình mà không có tên biến theo sau sẽ gây lỗi biên dịch `Compile Error` trên mọi phiên bản C#.',
      '`throw;` bỏ qua không cho khối `finally` chạy, trong khi chỉ có `throw ex;` mới kích hoạt khối `finally` trước khi thoát hàm.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi (Câu hỏi phỏng vấn & đề thi phân loại kinh điển của .NET):',
      '- **`throw;`** (mã IL là `rethrow`): yêu cầu CLR chuyển tiếp nguyên trạng đối tượng ngoại lệ hiện hành lên tầng gọi trên mà **giữ nguyên 100% `StackTrace` ban đầu** (chỉ rõ đúng số dòng ở tầng DAL/Service nơi lỗi thực sự nổ ra).',
      '- **`throw ex;`** (mã IL là `throw`): bị CLR xem như ném một ngoại lệ mới tại dòng `catch`, khiến thuộc tính `ex.StackTrace` bị **ghi đè (reset)** về dòng `throw ex;`, làm lập trình viên mất sạch dấu vết dòng gây lỗi gốc khi gỡ lỗi!',
      '✅ Giải thích đáp án đúng: Luôn dùng `throw;` (hoặc bọc vào ngoại lệ mới kèm `innerException`: `throw new AppException("...", ex);`), tuyệt đối tránh `throw ex;`.',
      '⚠️ Lưu ý: Trong cả hai trường hợp `throw;` và `throw ex;`, khối `finally` của tầng hiện tại vẫn luôn được đảm bảo thực thi trước khi ngoại lệ bay lên tầng trên.'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1620,
    questionText: 'Cho câu hỏi triển khai Indexer từ đề thi cuối kỳ .NET DUT: Lớp `Student` chứa mảng `int[] scores = new int[5] { 23, 42, 54, 11, 65 };`. Cách cài đặt Indexer nào sau đây cho phép cả đọc và ghi điểm theo cú pháp `sv[i]`, đồng thời kiểm tra biên hợp lệ (`0 <= index && index < 5`) và in `"invalid index"` mà không bị lỗi biên dịch thiếu đường trả về?',
    options: [
      '`public int this[int i] { get { if (i >= 0 && i < 5) return scores[i]; Console.WriteLine("invalid index"); return 0; } set { if (i >= 0 && i < 5) scores[i] = value; else Console.WriteLine("invalid index"); } }`',
      '`public int this[int i] { get { if (i >= 0 && i < 5) return scores[i]; } set { if (i >= 0 && i < 5) scores[i] = value; else { Console.WriteLine("invalid index"); } } }`',
      '`public int this[int i] { get { return scores[i]; } set { if (i >= 0 && i < 5) return scores[i]; else { Console.WriteLine("invalid index"); return 0; } } }`',
      '`public static int this[int i] { get { if (i >= 0 && i < 5) return scores[i]; return 0; } set { if (i >= 0 && i < 5) scores[i] = value; else Console.WriteLine("invalid index"); } }`'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi về **Indexer** trong C# (`public <Type> this[<ParamList>]`):',
      '1. Indexer **luôn luôn là thành viên thể hiện (instance member)** vì gắn với từ khóa `this` — khai báo `static` trên Indexer chắc chắn lỗi biên dịch!',
      '2. Bộ đọc `get` tương ứng một phương thức có kiểu trả về `int`, nên **mọi nhánh đường đi (`if` và `else`) đều bắt buộc phải trả về một giá trị `int`** (hoặc `throw` ngoại lệ); bỏ trống nhánh `else` gây lỗi `CS0161: not all code paths return a value`.',
      '3. Bộ ghi `set` có kiểu trả về ngầm định là `void` và nhận giá trị gán qua từ khóa ngữ cảnh **`value`**, tuyệt đối không được `return 0;` trong `set`.',
      '✅ Giải thích đáp án đúng: Chỉ có phương án đầu thỏa mãn đầy đủ cú pháp `this[int index]`, trả về đủ mọi nhánh ở `get` và gán qua `value` ở `set`.',
      '⚠️ Liên hệ đề cuối kỳ DUT (`CK#2` & `CK#17`): Nhớ thêm quy tắc *"Property có thể là `static`, nhưng Indexer luôn luôn là instance member; và cấm khai báo biến cục bộ bên trong Indexer trùng tên với tham số của Indexer"*.'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1610,
    questionText: 'Trong hệ thống phạm vi truy cập (Access Modifiers) của C# (từ C# 7.2+), sự khác biệt chính xác giữa hai tổ hợp dễ nhầm lẫn `protected internal` và `private protected` là gì?',
    options: [
      '`protected internal` cho phép truy cập từ bất kỳ đâu trong cùng Assembly HOẶC từ lớp con ở Assembly khác (hợp `OR`), còn `private protected` chỉ cho phép truy cập từ lớp con nằm TRONG CÙNG Assembly đó (giao `AND`).',
      '`protected internal` chỉ cho phép truy cập từ lớp con nằm trong cùng Assembly (giao `AND`), còn `private protected` mở quyền truy cập cho mọi lớp bất kỳ ở cả trong và ngoài Assembly.',
      'Cả `protected internal` và `private protected` đều hoàn toàn tương đương với `private`, chỉ cho phép truy cập duy nhất bên trong cặp ngoặc nhọn của chính lớp khai báo.',
      '`private protected` là cú pháp bất hợp lệ gây lỗi biên dịch vì C# không bao giờ cho phép ghép hai từ khóa phạm vi truy cập đứng cạnh nhau.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi (6 mức Access Modifiers chuẩn trong C#):',
      '- `public`: không giới hạn.',
      '- `internal`: chỉ trong cùng một Assembly (`.dll`/`.exe` hiện tại).',
      '- `protected`: trong lớp hiện tại và mọi lớp dẫn xuất (`Derived`), dù lớp dẫn xuất nằm ở Assembly khác.',
      '- **`protected internal` = `protected` OR `internal`**: truy cập được nếu nằm cùng Assembly **HOẶC** là lớp kế thừa ở Assembly ngoài!',
      '- **`private protected` (C# 7.2+) = `protected` AND `internal`**: truy cập được **CHỈ KHI vừa là lớp kế thừa VỪA nằm trong cùng Assembly**!',
      '- `private`: chỉ trong nội bộ thân kiểu khai báo.',
      '✅ Giải thích đáp án đúng: Nhớ công thức vàng: `protected internal` là phép **HỢP (`OR`)**, còn `private protected` là phép **GIAO (`AND`)**.',
      '⚠️ Bẫy thường gặp: 90% người mới học dịch chữ `protected internal` theo tiếng Việt là "bảo vệ nội bộ" rồi tưởng nhầm là phép `AND` — thực tế nó mở rộng hơn cả `internal` và `protected`!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1600,
    questionText: 'Trong Generics C#, hai từ khóa biến thiên kiểu `out` (Covariance - Hiệp biến, ví dụ `IEnumerable<out T>`) và `in` (Contravariance - Nghịch biến, ví dụ `Action<in T>`) trên giao diện/delegate hoạt động theo quy tắc nào với quan hệ kế thừa `Dog : Animal`?',
    options: [
      'Covariance (`out T`) dùng cho kiểu trả về cho phép gán `IEnumerable<Dog>` vào `IEnumerable<Animal>`; Contravariance (`in T`) dùng cho tham số vào cho phép gán `Action<Animal>` vào `Action<Dog>`.',
      'Covariance (`out T`) cho phép gán ngược `List<Animal>` vào `List<Dog>`, còn Contravariance (`in T`) cho phép truyền biến chưa khởi tạo ra khỏi phương thức giống từ khóa `out` của hàm.',
      'Cả `in` và `out` trong Generic đều áp dụng được trực tiếp trên khai báo lớp cụ thể `class MyBox<out T>` cũng như cho các kiểu giá trị `struct` như `int` và `double`.',
      'Covariance (`out T`) chỉ cho phép `T` xuất hiện ở tham số đầu vào, còn Contravariance (`in T`) chỉ cho phép `T` xuất hiện ở vị trí kiểu trả về của hàm.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi (Variance trong Generic Interfaces & Delegates — chỉ áp dụng cho **Reference Types** trên **Interface** và **Delegate**, không áp dụng cho `class` hay Value Types):',
      '- **Covariance (`out T` — đầu ra)**: `T` chỉ nằm ở vị trí **return type**. Một nguồn phát ra `Dog` đương nhiên phát ra `Animal`, nên `IEnumerable<Dog>` gán an toàn vào `IEnumerable<Animal>` (cùng chiều kế thừa `Dog -> Animal`).',
      '- **Contravariance (`in T` — đầu vào)**: `T` chỉ nằm ở vị trí **input parameter**. Một hàm xử lý được mọi `Animal` (`Action<Animal>`) đương nhiên nhận và xử lý an toàn một `Dog`, nên `Action<Animal>` gán được vào `Action<Dog>` (ngược chiều kế thừa `Animal -> Dog`).',
      '✅ Giải thích đáp án đúng: Gắn chuẩn xác `out` = Return/Output = cùng chiều kế thừa, và `in` = Input parameter = ngược chiều kế thừa.',
      '⚠️ Bẫy thường gặp: `List<T>` (`IList<T>`) vừa đọc vừa ghi `T` nên là **Invariant** (bất biến): `List<Dog>` KHÔNG THỂ gán cho `List<Animal>`!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1590,
    questionText: [
      'Cho đoạn mã C# kết hợp khối `try - catch - finally` có chứa lệnh `return` bên trong `try`:',
      '```csharp',
      'static string TestFlow() {',
      '    string log = "A";',
      '    try {',
      '        log += "B";',
      '        return log;',
      '    }',
      '    finally {',
      '        log += "C";',
      '    }',
      '}',
      '```',
      'Khi gọi `Console.WriteLine(TestFlow());`, kết quả trả về và thứ tự thực thi thực tế là gì?'
    ].join('\n'),
    options: [
      'Khối `finally` vẫn chạy trước khi hàm thoát, nhưng giá trị trả về của `TestFlow()` đã chốt tại lệnh `return log;` nên in ra `"AB"`.',
      'Vì gặp lệnh `return log;` trong `try`, chương trình thoát khỏi hàm ngay lập tức và bỏ qua hoàn toàn không thực thi khối `finally`.',
      'Khối `finally` nối thêm `"C"` làm thay đổi trực tiếp giá trị đã chốt ở khe trả về của hàm nên kết quả in ra màn hình là `"ABC"`.',
      'Trình biên dịch C# báo lỗi vì cấm đặt câu lệnh `return` bên trong khối `try` khi phía dưới có đi kèm khối `finally`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi: Trong CLR, khối `finally` **luôn luôn chạy** trước khi luồng điều khiển rời khỏi `try` (dù rời bằng kết thúc tự nhiên, `return`, `break`, `continue` hay ném ngoại lệ), ngoại trừ khi tiến trình bị buộc dừng khẩn cấp (`Environment.FailFast`).',
      '✅ Giải thích từng bước chạy code:',
      '1. Khởi tạo `log = "A"`, vào `try` nối thành `"AB"`.',
      '2. Tại `return log;`, CLR sao chép tham chiếu hiện tại của chuỗi bất biến `"AB"` vào biến tạm lưu kết quả trả về (return slot) trước khi nhảy sang `finally`.',
      '3. Khối `finally` chạy `log += "C";`: vì `string` là **bất biến (immutable)**, phép `+=` tạo chuỗi mới `"ABC"` gán cho biến cục bộ `log`, không làm thay đổi tham chiếu `"AB"` đã lưu ở return slot! Hàm kết thúc trả về `"AB"`.',
      '⚠️ Mở rộng tinh tế: Nếu giá trị trả về là một đối tượng khả biến (`StringBuilder sb`) và trong `finally` ta gọi `sb.Append("C")`, thì cùng đối tượng đó bị sửa nên nơi gọi sẽ nhận `"ABC"`; đồng thời C# **cấm tuyệt đối** việc viết lệnh `return` trực tiếp bên trong thân `finally`!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1580,
    questionText: [
      'Cho đoạn mã C# thao tác trên hai đối tượng khác nhau của cùng một lớp (trích đề thi cuối kỳ .NET DUT):',
      '```csharp',
      'class Sum {',
      '    public int x, y;',
      '    public int Add(int a, int b) {',
      '        x = a + b;',
      '        y = x + b;',
      '        return 0;',
      '    }',
      '}',
      'class Program {',
      '    static void Main() {',
      '        Sum obj1 = new Sum();',
      '        Sum obj2 = new Sum();',
      '        int a = 2;',
      '        obj1.Add(a, a + 1);',
      '        obj2.Add(5, a);',
      '        Console.WriteLine($"{obj1.x}, {obj1.y}");',
      '    }',
      '}',
      '```',
      'Kết quả xuất ra màn hình khi thực thi `Main()` là gì?'
    ].join('\n'),
    options: [
      'In ra `5, 8` vì lời gọi `obj1.Add(2, 3)` gán `obj1.x = 5` và `obj1.y = 5 + 3 = 8`.',
      'In ra `7, 9` do lời gọi `obj2.Add(5, 2)` ghi đè lên các biến `x` và `y` của `obj1`.',
      'In ra `2, 3` do các tham số truyền vào không cập nhật được trường `x` và `y`.',
      'In ra `0, 0` do phương thức `Add` có câu lệnh `return 0;` đặt lại toàn bộ đối tượng.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi: `obj1` và `obj2` là hai thể hiện độc lập của lớp `Sum` trên Managed Heap; lời gọi `obj2.Add(5, a)` là một dòng đánh lạc hướng vì `Console.WriteLine` ở cuối chỉ in `obj1.x` và `obj1.y`!',
      '✅ Giải thích từng bước chạy code:',
      '- Với `a = 2`, lời gọi `obj1.Add(a, a + 1)` truyền vào `Add(2, 3)` (tức tham số `a = 2, b = 3`).',
      '- Bên trong `obj1.Add(2, 3)`: `obj1.x = 2 + 3 = 5`; tiếp theo `obj1.y = x + b = 5 + 3 = 8`.',
      '- Dòng `obj2.Add(5, 2)` chỉ sửa `obj2.x = 7, obj2.y = 9`, hoàn toàn không đụng tới `obj1`. Kết quả in ra `5, 8` (lưu ý: nếu đề thi viết `y = x + a + a;` hoặc `obj1.Add(a, a + 2)` thì vẫn áp dụng đúng quy tắc chỉ tính trên `obj1`, bỏ qua `obj2`).',
      '⚠️ Bẫy thường gặp: Mất thời gian tính `obj2.Add(5, 2)` rồi khoanh nhầm kết quả của `obj2`!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1570,
    questionText: 'Khi thiết kế lớp C# có nạp chồng toán tử hai ngôi (Operator Overloading, ví dụ nạp chồng toán tử `+` để cộng hai phân số `Fraction`), quy tắc bắt buộc nào của trình biên dịch C# phải được tuân thủ?',
    options: [
      'Phương thức nạp chồng toán tử bắt buộc khai báo `public static` (như `public static Fraction operator +(...)`), với ít nhất một tham số mang kiểu lớp chứa nó.',
      'Phương thức nạp chồng toán tử bắt buộc phải là phương thức thể hiện `private virtual` không có từ khóa `static` giống như ngôn ngữ C++.',
      'Mọi toán tử trong C# kể cả dấu chấm truy cập thành viên `.`, toán tử gán `=` và toán tử `new` đều có thể nạp chồng tự do không hạn chế.',
      'Khi nạp chồng toán tử so sánh bằng `operator ==`, C# hoàn toàn không yêu cầu nạp chồng cặp toán tử đối xứng `operator !=` đi kèm.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi về **Operator Overloading** trong C#:',
      '1. Mọi hàm `operator` trong C# **bắt buộc phải là `public static`** (không bao giờ là instance method hay `virtual`/`private`).',
      '2. Ít nhất một trong các tham số của toán tử phải có kiểu là chính lớp/struct đang khai báo nó.',
      '3. Các toán tử so sánh phải được **nạp chồng theo cặp đối xứng**: nạp chồng `==` bắt buộc phải nạp chồng cả `!=` (tương tự `<` đi đôi với `>`, `<=` đi đôi với `>=`), và nên ghi đè `Equals()` + `GetHashCode()`.',
      '✅ Giải thích đáp án đúng: `public static <ReturnType> operator < symbol >(...)` là chữ ký duy nhất hợp lệ.',
      '⚠️ Đính chính tài liệu mạng: Trong PDF trắc nghiệm tiếng Anh tải trên mạng, có câu đánh dấu sai operator overloading là instance method; trình biên dịch C# luôn báo lỗi `CS0558: User-defined operator must be declared static and public` nếu thiếu `public static`!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1560,
    questionText: 'So sánh sự khác biệt giữa khai báo thành viên sự kiện có từ khóa `event` (`public event EventHandler ThresholdReached;`) so với việc phơi bày trực tiếp một trường delegate công khai (`public EventHandler ThresholdReached;`) trong lớp C#?',
    options: [
      'Từ khóa `event` đóng gói delegate: bên ngoài chỉ được phép đăng ký (`+=`) hoặc hủy (`-=`), không thể tự phát sự kiện hay gán `=` xóa danh sách người nghe.',
      'Từ khóa `event` chỉ là từ đồng nghĩa trang trí hoàn toàn giống hệt trường delegate công khai, cho phép mọi lớp bên ngoài gán `publisher.ThresholdReached = null;` bất cứ lúc nào.',
      'Khi dùng từ khóa `event`, sự kiện chỉ cho phép duy nhất 1 phương thức đăng ký lắng nghe, không còn hỗ trợ Multicast cho nhiều người nghe cùng lúc.',
      'Từ khóa `event` bắt buộc mọi phương thức xử lý sự kiện phải chạy trên một máy chủ vật lý khác thông qua kết nối cơ sở dữ liệu SQL.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi: Nếu khai báo một trường delegate `public` trần mà không có từ khóa `event`, bất kỳ lớp ngoài nào cũng có thể gây ra 2 thảm họa phá vỡ đóng gói: (1) Gán trực tiếp `obj.MyDelegate = MyHandler;` hoặc `= null;` làm xóa sạch toàn bộ các subscriber khác đã đăng ký trước đó; (2) Giả mạo lớp chủ để tự phát thông báo `obj.MyDelegate(this, EventArgs.Empty);`.',
      '✅ Giải thích đáp án đúng: Khi thêm từ khóa **`event`**, trình biên dịch C# sinh ra cặp accessor `add` và `remove` giống như Property bảo vệ Field: từ bên ngoài lớp chỉ được phép dùng **`+=`** và **`-=`**, còn quyền gán hoặc kích hoạt gọi (`ThresholdReached?.Invoke(this, e)`) chỉ thuộc về duy nhất nội bộ lớp khai báo sự kiện đó!',
      '⚠️ Bẫy thường gặp: Ngay cả lớp dẫn xuất (lớp con kế thừa) cũng không thể gọi trực tiếp `ThresholdReached?.Invoke(...)` của lớp cha mà phải gọi qua phương thức `protected virtual void OnThresholdReached(EventArgs e)` theo chuẩn thiết kế .NET!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1550,
    questionText: 'Trong C#, phát biểu nào sau đây là SAI khi nói về đặc điểm của kiểu cấu trúc `struct` (chuẩn hóa từ đề thi cuối kỳ .NET DUT)?',
    options: [
      'Một kiểu dữ liệu `struct` có thể được khai báo định nghĩa trực tiếp ngay bên trong thân của một phương thức / thủ tục (`Main` hoặc hàm cục bộ).',
      'Một `struct` có thể cài đặt (implement) một hoặc nhiều `interface`, nhưng không thể kế thừa từ một `struct` hay một `class` khác.',
      'Các thành viên bên trong `struct` không được phép khai báo với phạm vi truy cập `protected` (vì `struct` ngầm định là `sealed` không cho kế thừa).',
      'Biến kiểu `struct` là kiểu giá trị (Value Type), không thể kế thừa lớp khác ngoài `System.ValueType` ngầm định.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi về **`struct`** trong C# (câu `CK#54` đề thi cuối kỳ DUT: *"Choose the wrong statement about structures in C#.NET?"*):',
      '- `struct` là **kiểu dữ liệu (Type declaration)**, nên chỉ được phép khai báo ở cấp **namespace** hoặc làm kiểu lồng nhau bên trong một `class`/`struct` khác — C# **cấm tuyệt đối** việc định nghĩa một kiểu `struct` hay `class` mới ngay bên trong thân một phương thức/thủ tục (procedure)!',
      '- `struct` ngầm định là `sealed` (kế thừa từ `System.ValueType`): không thể kế thừa `class`/`struct` khác và không lớp nào kế thừa được nó (do đó khai báo thành viên `protected` trong `struct` bị lỗi biên dịch `CS0666`), nhưng `struct` **hoàn toàn cài đặt được nhiều `interface`**!',
      '✅ Giải thích đáp án đúng: Phát biểu *"Structures can be declared within a procedure"* là phát biểu **SAI**.',
      '⚠️ Bẫy thường gặp: Nhầm giữa "khai báo một biến có kiểu `struct` sẵn trong hàm (`Book b = new Book();` - hợp lệ)" với "định nghĩa kiểu `struct Book { ... }` bên trong thân hàm (bất hợp lệ)".'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1540,
    questionText: 'Khi khai báo ràng buộc kiểu cho một lớp hoặc phương thức Generic trong C# như `class Repository<T> where T : class, IEntity, new()`, ý nghĩa và thứ tự cú pháp bắt buộc của mệnh đề `where` này là gì?',
    options: [
      '`T` bắt buộc phải là kiểu tham chiếu (`class` đứng đầu), cài đặt giao diện `IEntity`, và có một constructor công khai không tham số (`new()` bắt buộc đứng ở vị trí cuối cùng).',
      '`T` bắt buộc phải là kiểu giá trị (`struct`), không được có constructor mặc định và từ khóa `new()` bắt buộc phải đặt ở vị trí đầu tiên ngay sau dấu hai chấm.',
      '`T` có thể nhận bất kỳ kiểu số nguyên `int` hoặc `double` nào miễn là lớp `Repository` không gọi toán tử `new T()` bên trong thân hàm.',
      'Mệnh đề `where` chỉ là gợi ý ghi chú tài liệu cho IntelliSense và hoàn toàn không được trình biên dịch C# kiểm tra khi truyền kiểu thực tế.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi về **Generic Type Constraints (`where T : ...`)**:',
      '- Ràng buộc chính (Primary constraint: `class`, `struct`, hoặc tên một `BaseClass`) nếu có thì **phải đứng đầu tiên**.',
      '- Tiếp theo là danh sách các `Interface` mà `T` phải cài đặt (`IEntity`, `IComparable<T>`...).',
      '- Ràng buộc khởi tạo **`new()`** (yêu cầu `T` có public parameterless constructor để gọi được `new T()` bên trong lớp Generic) nếu có thì **bắt buộc phải đứng ở vị trí CUỐI CÙNG** (và không dùng chung với `struct` vì mọi `struct` đã mặc định có `new()`).',
      '✅ Giải thích đáp án đúng: `where T : class, IEntity, new()` là mẫu ràng buộc cực kỳ phổ biến khi viết Generic Repository cho Entity Framework!',
      '⚠️ Bẫy thường gặp: Đặt `new()` lên trước `class` hoặc trước `IEntity` (`where T : new(), class`) sẽ bị lỗi biên dịch `CS0401: The new() constraint must be the last constraint specified`.'
    ].join('\n')
  },

  // ==================== MEDIUM (22 câu) ====================
  {
    difficulty: 'medium',
    difficultyRating: 1440,
    questionText: 'Trong câu hỏi lý thuyết chuẩn của Microsoft MTA / đề thi .NET DUT: *"Tính chất nào của lập trình hướng đối tượng cho phép các lớp dẫn xuất chia sẻ chức năng chung với lớp cơ sở nhưng vẫn tự định nghĩa hành vi riêng biệt đặc thù của riêng chúng?"*',
    options: [
      'Tính đa hình — **Polymorphism** (thông qua cơ chế `virtual` ở lớp cơ sở và `override` ở lớp dẫn xuất).',
      'Tính đóng gói — **Encapsulation** (che giấu dữ liệu nội bộ bằng phạm vi `private` và `Property`).',
      'Tính tuần tự hóa — **Serialization** (chuyển trạng thái đối tượng thành chuỗi JSON hoặc XML).',
      'Tính thu gom rác — **Garbage Collection** (tự động giải phóng đối tượng không còn tham chiếu).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Giải quyết dứt điểm câu tranh luận kinh điển trong đề thi .NET DUT):',
      '- **Inheritance (Kế thừa)** chỉ mới giải quyết vế đầu: cho phép lớp con tái sử dụng/chia sẻ thuộc tính và phương thức chung từ lớp cha.',
      '- **Polymorphism (Đa hình)** mới là tính chất đáp ứng trọn vẹn cả câu hỏi: vừa chia sẻ giao diện/chức năng chung từ lớp cha, vừa cho phép mỗi lớp con **định nghĩa hành vi riêng biệt của mình** (`define their own unique behavior`) cho cùng một lời gọi phương thức qua `virtual` / `override`!',
      '✅ Giải thích đáp án đúng: Theo đúng đáp án chuẩn chính thức của kỳ thi Microsoft 98-361 Software Development Fundamentals, câu hỏi có cụm *"share common functionality with base classes, yet define their own unique behavior"* có đáp án là **Polymorphism**.',
      '⚠️ Lưu ý bẫy thi: Nếu đề chỉ hỏi *"tạo lớp mới kế thừa lại các thuộc tính và hành vi sẵn có của lớp hiện hữu"* mà KHÔNG có vế *"define their own unique behavior"*, khi đó mới chọn `Inheritance`!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1430,
    questionText: 'Khi bạn thiết kế lớp `Product` và cần đảm bảo giá trị chiết khấu `Discount` mỗi khi được gán mới luôn phải nằm trong khoảng từ `0` đến `50` (nếu sai sẽ từ chối hoặc ném ngoại lệ), cách thiết kế nào chuẩn hướng đối tượng C# nhất?',
    options: [
      'Khai báo backing field `private` và định nghĩa một **Property** `public decimal Discount`, đặt logic kiểm tra hợp lệ (validation) bên trong bộ gán **`set` accessor**.',
      'Khai báo biến trường `public decimal Discount;` hoàn toàn công khai và hy vọng mọi lập trình viên gọi từ bên ngoài đều tự nhớ viết lệnh `if` trước khi gán.',
      'Đặt logic kiểm tra giá trị chiết khấu bên trong bộ hủy Finalizer `~Product()` để chỉ kiểm tra sau khi đối tượng bị xóa khỏi bộ nhớ.',
      'Khai báo `const decimal Discount = 0;` để không một dòng mã nào trong toàn bộ chương trình có thể thay đổi giá trị chiết khấu được nữa.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: **Property** trong C# thực hiện nguyên lý **Encapsulation (Đóng gói)** bằng cách kết hợp cú pháp truy cập tự nhiên như biến trường (`product.Discount = 20;`) với khả năng kiểm soát logic như phương thức thông qua hai khối `get` và `set`.',
      '✅ Giải thích đáp án đúng: Đặt backing field là `private decimal _discount;` và kiểm tra điều kiện `if (value < 0 || value > 50) throw new ArgumentOutOfRangeException();` ngay trong **`set` accessor** của Property đảm bảo không một mã ngoài nào có thể đưa dữ liệu bẩn vào đối tượng.',
      '⚠️ Lưu ý: Đây là câu hỏi tình huống xuất hiện trực tiếp trong cả đề thi Microsoft MTA và đề ôn tập giữa kỳ .NET DUT.'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1420,
    questionText: [
      'Cho đoạn mã C# sử dụng Property tính toán (trích đề ôn tập giữa kỳ .NET DUT):',
      '```csharp',
      'class CalcProp {',
      '    private int _x = 20;',
      '    public int Number1 {',
      '        get { return _x * 3; }',
      '    }',
      '}',
      'class Program {',
      '    static void Main() {',
      '        CalcProp p = new CalcProp();',
      '        int l = p.Number1 + 40;',
      '        int k = l * 3 / 4;',
      '        Console.WriteLine(k);',
      '    }',
      '}',
      '```',
      'Kết quả in ra màn hình và đặc điểm của thuộc tính `Number1` ở trên là gì?'
    ].join('\n'),
    options: [
      'In ra `75`; đồng thời `Number1` là thuộc tính chỉ đọc (Read-only Property) vì chỉ khai báo duy nhất `get` accessor.',
      'In ra `45`; đồng thời `Number1` cho phép gán `p.Number1 = 10;` bình thường ở bên trong hàm `Main`.',
      'In ra `100`; đồng thời `Number1` là thuộc tính chỉ ghi (Write-only Property) không cho phép đọc giá trị.',
      'Báo lỗi biên dịch vì một Property trong C# bắt buộc phải có đủ cả hai khối `get` và `set` cùng lúc.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Một Property trong C# có thể có cả `get` và `set` (Read-Write), **chỉ có `get`** (**Read-only Property** — nếu bên ngoài cố gán `p.Number1 = 10;` sẽ báo lỗi biên dịch!), hoặc chỉ có `set` (Write-only Property).',
      '✅ Giải thích từng bước chạy code:',
      '- Truy cập `p.Number1` kích hoạt khối `get`, trả về `20 * 3 = 60`.',
      '- Tính `l = 60 + 40 = 100`.',
      '- Tính `k = 100 * 3 / 4 = 300 / 4 = 75`. In ra `75`.',
      '⚠️ Đính chính tài liệu sinh viên: Trong file ôn tập sinh viên truyền tay (trang 45), câu hỏi vì sao `b.sum = 10;` bị lỗi từng bị tô nhầm; lý do chính xác là Property đó **chỉ được định nghĩa `get` accessor (thiếu `set` accessor)**!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1410,
    questionText: 'Nếu bạn khai báo một lớp `class OrderService { int count; }` đặt trực tiếp bên dưới `namespace ShopApp` mà KHÔNG ghi rõ bất kỳ từ khóa phạm vi truy cập nào trước `class` cũng như trước biến `count`, phạm vi truy cập mặc định của `OrderService` và `count` lần lượt là gì?',
    options: [
      'Lớp `OrderService` mặc định là `internal`, còn thành viên `count` bên trong lớp mặc định là `private`.',
      'Cả lớp `OrderService` lẫn thành viên `count` đều có phạm vi truy cập mặc định là `private`.',
      'Lớp `OrderService` mặc định là `public`, còn thành viên `count` bên trong lớp mặc định là `protected`.',
      'Cả lớp `OrderService` lẫn thành viên `count` đều có phạm vi truy cập mặc định là `internal`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi (Câu bẫy cực hay gặp trong đề thi C#):',
      '- **Kiểu cấp cao nhất trực tiếp trong Namespace** (`class`, `struct`, `interface`, `enum`, `delegate` không lồng trong lớp khác): chỉ có thể là `public` hoặc `internal`, và **mặc định luôn là `internal`** (một top-level class tuyệt đối KHÔNG THỂ là `private`!).',
      '- **Thành viên bên trong `class` hoặc `struct`** (field, method, property, nested class): **mặc định luôn là `private`** (hạn chế chặt nhất).',
      '- Riêng thành viên của `interface` và `enum`: mặc định luôn là `public`.',
      '✅ Giải thích đáp án đúng: Top-level class mặc định = **`internal`**, class member mặc định = **`private`**.',
      '⚠️ Đính chính đáp án sai trên mạng: Tài liệu PDF truyền tay trang 46 từng tô nhầm mặc định của lớp cấp cao nhất là `private` — nếu viết `private class OrderService` ngay dưới `namespace`, trình biên dịch C# báo lỗi `CS1527` ngay!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1400,
    questionText: 'Khi xét các đặc điểm của Hàm dựng (Constructor) trong ngôn ngữ C#, phát biểu nào sau đây là ĐÚNG (trích đề thi giữa kỳ .NET DUT)?',
    options: [
      'Lớp có thể khai báo `static` constructor để khởi tạo dữ liệu tĩnh, đồng thời các instance constructor có thể nạp chồng hoặc đặt là `private`.',
      'Constructor trong C# không bao giờ được phép nạp chồng (overload), mỗi lớp chỉ được phép có tối đa duy nhất một hàm dựng.',
      'Constructor trong C# bắt buộc phải luôn khai báo là `public` và phải ghi rõ kiểu trả về là `void` ngay trước tên lớp.',
      'Static constructor phải được lập trình viên gọi tường minh bằng câu lệnh `MyClass.MyClass();` ở dòng đầu tiên của hàm `Main`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi về **Constructors** trong C# (tổng hợp 2 câu hỏi đề giữa kỳ DUT):',
      '1. Constructor trùng tên với lớp và **không có kiểu trả về** (kể cả `void`).',
      '2. Instance constructors **có thể nạp chồng (overloaded)** với nhiều danh sách tham số khác nhau, và **có thể là `private`** (dùng trong mẫu thiết kế **Singleton** hoặc lớp tiện ích để chặn bên ngoài gọi `new`).',
      '3. **Static Constructor (`static MyClass()`)**: không có access modifier, không có tham số, mỗi lớp tối đa 1 cái, và **được CLR tự động gọi đúng 1 lần duy nhất** trước khi thực thể đầu tiên được tạo hoặc thành viên `static` đầu tiên được truy cập.',
      '✅ Giải thích đáp án đúng: Bao quát chính xác toàn bộ quy tắc của static constructor, overloading và private constructor.',
      '⚠️ Bẫy thường gặp: Viết `public static MyClass()` (thêm `public` vào static constructor) sẽ bị lỗi biên dịch `CS0515`!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1390,
    questionText: 'Cho khai báo kế thừa `class Parent { ... }` và `class Child : Parent { ... }`. Khi chương trình thực thi lệnh `Child obj = new Child();`, thứ tự thực thi thân các hàm dựng (Constructors) diễn ra như thế nào?',
    options: [
      'Constructor của lớp cơ sở (`Parent`) luôn được thực thi hoàn tất trước, sau đó mới thực thi thân Constructor của lớp dẫn xuất (`Child`).',
      'Constructor của lớp dẫn xuất (`Child`) thực thi trước để cấp phát biến riêng, sau đó mới gọi ngược lên Constructor của lớp cơ sở (`Parent`).',
      'Chỉ có duy nhất Constructor của lớp dẫn xuất (`Child`) được gọi, còn Constructor của lớp `Parent` bị bỏ qua hoàn toàn.',
      'Thứ tự gọi Constructor phụ thuộc ngẫu nhiên vào việc lớp `Parent` được viết ở phía trên hay phía dưới lớp `Child` trong tệp `.cs`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Trong hệ phân cấp kế thừa .NET (`System.Object -> Parent -> Child`), trạng thái nền móng của lớp cha phải được thiết lập xong xuôi trước khi lớp con sử dụng các thành viên kế thừa.',
      '✅ Giải thích đáp án đúng: Khi khởi tạo `new Child()`, chuỗi khởi tạo chạy từ gốc xuống ngọn: **`System.Object()` → `Parent()` → `Child()`** (nếu lớp con không chỉ định `: base(...)`, trình biên dịch tự động chèn lời gọi `: base()` không tham số của lớp cha).',
      '⚠️ Lưu ý cách diễn đạt tiếng Anh trong đề cũ (`CK#24`): Trong một số câu Sanfoundry tiếng Anh viết *"class sample is inherited by class sample1"*, ý tác giả gốc muốn nói `class sample : sample1` (`sample1` là lớp cha chạy trước, `sample` là lớp con chạy sau). Hãy luôn bám chắc nguyên lý bất biến: **Constructor lớp cha chạy TRƯỚC, Constructor lớp con chạy SAU**!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1380,
    questionText: 'Một lớp thông thường (không khai báo `abstract`) trong C# cài đặt một giao diện `interface IPayment { void Pay(); void Refund(); }` nhưng chỉ mới viết thân hàm cho `Pay()` mà bỏ trống chưa cài đặt `Refund()`. Điều gì sẽ xảy ra (câu hỏi về Partial Implementation of Interface trong đề thi DUT)?',
    options: [
      'Báo lỗi biên dịch (`False` / `Compile Error`): lớp cụ thể trong C# bắt buộc phải cài đặt đủ mọi thành viên của interface hoặc phải là `abstract`.',
      'Đúng / Biên dịch thành công (`True`): Trình biên dịch C# tự động sinh thân hàm rỗng không làm gì cho phương thức `Refund()` còn thiếu.',
      'Biên dịch thành công nếu thêm từ khóa `partial` trước tên lớp `partial class CashPayment : IPayment` trong một tệp duy nhất.',
      'Biên dịch thành công và chỉ khi nào người dùng xóa tập tin `.dll` đi thì phương thức `Refund()` mới bị kiểm tra.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Một `interface` là một **bản hợp đồng bắt buộc (strict contract)**. Mọi lớp không trừu tượng (concrete class) kế thừa interface đều phải thực thi **100% tất cả các thành viên** chưa có thân mặc định của interface đó.',
      '✅ Giải thích đáp án đúng: Đối với câu hỏi *"Does C# allow partial implementation of an interface in a concrete class?"*, đáp án chắc chắn là **False (Không)**. Nếu lớp chưa muốn cài đặt `Refund()`, lớp đó bắt buộc phải khai báo là `abstract class` và đánh dấu `public abstract void Refund();` đẩy nghĩa vụ xuống lớp cháu.',
      '⚠️ Bẫy thường gặp: Đừng nhầm với từ khóa `partial class` / `partial interface` (chỉ dùng để tách mã nguồn một lớp ra nhiều file `.cs`, khi gộp lại lúc compile vẫn phải đủ 100% thành viên của interface!).'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1370,
    questionText: 'So sánh ba kiểu Delegate dựng sẵn cực kỳ phổ biến trong thư viện chuẩn .NET là `Action`, `Func` và `Predicate<T>`, phát biểu nào mô tả CHÍNH XÁC chữ ký của chúng?',
    options: [
      '`Action<...>` luôn có kiểu trả về `void`; `Func<..., TResult>` trả về kiểu tham số cuối `TResult`; còn `Predicate<T>` nhận 1 tham số `T` và luôn trả về `bool`.',
      '`Action<...>` luôn trả về số nguyên `int`; `Func<...>` luôn có kiểu trả về là `void` không nhận tham số; còn `Predicate<T>` luôn trả về một chuỗi văn bản `string`.',
      '`Func<int, string>` nhận vào một tham số kiểu `string` và trả về một số nguyên kiểu `int` vì tham số kiểu đầu tiên luôn là kiểu trả về.',
      'Cả ba kiểu `Action`, `Func` và `Predicate` chỉ dùng được trong ASP.NET Web Forms, hoàn toàn không thể dùng với biểu thức Lambda hay LINQ.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Bộ ba Generic Delegates chuẩn giúp không cần tự khai báo `delegate` thủ công):',
      '- **`Action` / `Action<T1, ..., T16>`**: thực hiện hành động, **kiểu trả về luôn là `void`** (ví dụ `Action<string> log = msg => Console.WriteLine(msg);`).',
      '- **`Func<TResult>` / `Func<T1, ..., TResult>`**: tính toán trả về giá trị, trong đó **tham số kiểu CUỐI CÙNG (`TResult`) luôn là kiểu trả về**! Ví dụ `Func<int, string>` nhận vào `int` và trả về `string`.',
      '- **`Predicate<T>`**: nhận đúng 1 đối số kiểu `T` và **trả về `bool`** (tương đương `Func<T, bool>`, hay dùng trong `List<T>.Find`, `RemoveAll`).',
      '✅ Giải thích đáp án đúng: Nắm vững bộ ba này giúp bạn đọc hiểu ngay mọi hàm LINQ (`Where(Func<T, bool>)`, `Select(Func<T, TResult>)`) và Middleware ASP.NET Core!',
      '⚠️ Bẫy thường gặp: Nhớ kỹ trong `Func<A, B, C>`, `A` và `B` là đầu vào còn **`C` ở cuối mới là kiểu trả về**!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1360,
    questionText: 'Theo đặc tả của nền tảng .NET (trích câu hỏi `CK#18` đề thi cuối kỳ DUT), một kiểu `delegate` lưu giữ những thông tin cốt lõi nào trong các mệnh đề sau: (1) Địa chỉ/tên phương thức mà nó gọi tới; (2) Danh sách các tham số (nếu có) của phương thức đó; (3) Giá trị trả về của phương thức đó bắt buộc phải có kiểu `object`?',
    options: [
      'Chỉ mệnh đề `(1)` và `(2)` là đúng (vì phương thức gắn với delegate có thể trả về bất kỳ kiểu nào hoặc `void`).',
      'Chỉ mệnh đề `(2)` và `(3)` là đúng (vì delegate không cần biết địa chỉ phương thức mà tự quét ngẫu nhiên trong RAM).',
      'Chỉ mệnh đề `(1)` và `(3)` là đúng (vì delegate trong C# cấm tuyệt đối việc truyền tham số đầu vào cho phương thức).',
      'Cả ba mệnh đề `(1)`, `(2)` và `(3)` đều đúng theo đặc tả chuẩn của trình biên dịch ngôn ngữ C#.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Theo giáo trình *Pro C# and the .NET Platform* của Andrew Troelsen — tài liệu gốc mà giảng viên DUT trích câu hỏi):',
      'Một kiểu `.NET delegate` thực chất là một lớp an toàn kiểu lưu giữ 3 thông tin: (1) Địa chỉ/tên phương thức được gọi; (2) Các tham số đầu vào (nếu có); và (3) Kiểu giá trị trả về (nếu có — có thể là `void`, `int`, `string`, `bool`, `CustomClass`... bất kỳ!).',
      '✅ Giải thích đáp án đúng: Trong đề thi cuối kỳ DUT, giảng viên đã cố tình sửa mệnh đề (3) từ *"The return value (if any) of this method"* thành *"The return value of this method **must be object type**"* để kiểm tra độ hiểu bài! Vì kiểu trả về của delegate KHÔNG bắt buộc phải là `object`, mệnh đề (3) trở thành SAI, chỉ còn **`(1)` và `(2)`** đúng.',
      '⚠️ Bẫy học vẹt: Ai học vẹt sách tiếng Anh gốc thấy 3 gạch đầu dòng mà không đọc kỹ chữ *"must be object type"* ở dòng 3 sẽ khoanh nhầm `1, 2, 3`!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1350,
    questionText: 'Phương thức nào của một đối tượng Delegate trong C# được sử dụng để kích hoạt gọi tuần tự các phương thức trong danh sách của nó theo chế độ ĐỒNG BỘ (synchronous — luồng gọi chờ cho tới khi hàm thực thi xong mới chạy tiếp)?',
    options: [
      'Phương thức `Invoke()` (thực thi tuần tự các hàm đăng ký ngay trên luồng hiện tại và chờ hoàn tất).',
      'Phương thức `BeginInvoke()` (khởi chạy bất đồng bộ trên luồng ThreadPool và trả về ngay đối tượng `IAsyncResult`).',
      'Phương thức `EndInvoke()` (chỉ dùng để thu kết quả sau khi đã gọi bất đồng bộ bằng `BeginInvoke`).',
      'Phương thức `SynInvoke()` (phương thức gọi đồng bộ chuyên biệt nằm ngoài lớp `System.Delegate` của .NET).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Khi bạn khai báo `public delegate int BinaryOp(int x, int y);`, trình biên dịch C# tự động sinh ra một lớp `sealed` kế thừa `MulticastDelegate` có sẵn phương thức đồng bộ **`public int Invoke(int x, int y)`** (cùng cặp bất đồng bộ cổ điển `BeginInvoke` / `EndInvoke`).',
      '✅ Giải thích đáp án đúng: Gọi đồng bộ (caller đợi hàm chạy xong) chính là **`Invoke()`**. Đặc biệt trong C# 6.0+, cú pháp ` ThresholdReached?.Invoke(this, EventArgs.Empty); ` là cách chuẩn mực nhất để phát sự kiện an toàn không bị `NullReferenceException` khi chưa có ai đăng ký!',
      '⚠️ Lưu ý trên .NET Core / .NET 5+: `BeginInvoke`/`EndInvoke` trên delegate đã không còn được hỗ trợ trên .NET Core (ném `PlatformNotSupportedException`), thay bằng `Task.Run(...)`; còn `Invoke()` đồng bộ vẫn là cốt lõi của mọi phiên bản .NET.'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1340,
    questionText: 'Khi thiết kế một sự kiện tùy chỉnh trong C# cần gửi kèm dữ liệu bổ sung cho bên lắng nghe (ví dụ gửi kèm `OrderId` và `TotalAmount` khi đơn hàng hoàn tất), lớp gói dữ liệu sự kiện chuẩn quy ước .NET nên kế thừa từ lớp cơ sở nào?',
    options: [
      'Kế thừa từ lớp cơ sở `System.EventArgs` để đóng gói dữ liệu kèm theo đối tượng `EventHandler<TEventArgs>`.',
      'Kế thừa từ lớp `System.Exception` để buộc mọi sự kiện giao diện phải chạy thông qua khối bắt lỗi `try - catch`.',
      'Kế thừa từ lớp `System.Console` để chỉ cho phép gửi dữ liệu sự kiện dưới dạng văn bản đen trắng trên màn hình DOS.',
      'Kế thừa từ lớp `System.Math` để tận dụng các hàm toán học tĩnh cho mọi đối tượng sự kiện phát sinh.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Mẫu sự kiện chuẩn của .NET (**Standard .NET Event Pattern**) quy định chữ ký hàm xử lý sự kiện gồm 2 tham số: `(object sender, TEventArgs e)` — trong đó `sender` là đối tượng phát sự kiện, còn `e` là đối tượng mang dữ liệu sự kiện kế thừa từ **`System.EventArgs`**.',
      '✅ Giải thích đáp án đúng: Tạo lớp kế thừa **`EventArgs`** và khai báo sự kiện bằng Generic delegate có sẵn `public event EventHandler<OrderCompletedEventArgs> OrderCompleted;`. Khi sự kiện không có dữ liệu đính kèm, ta truyền hằng có sẵn `EventArgs.Empty`.',
      '⚠️ Lưu ý: Đây là câu hỏi xuất hiện trực tiếp trong đề ôn tập giữa kỳ .NET DUT (*"To pass custom event data, your class should derive from `EventArgs`"*).'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1330,
    questionText: 'Tại sao trong C# hiện đại (từ .NET 2.0+), việc sử dụng tập hợp Generic `List<int>` lại vượt trội hoàn toàn cả về tính an toàn lẫn hiệu năng so với tập hợp phi-Generic cổ điển `System.Collections.ArrayList`?',
    options: [
      '`List<int>` kiểm tra kiểu lúc biên dịch và lưu trực tiếp `int[]` không tốn Boxing/Unboxing, còn `ArrayList` lưu kiểu `object` gây tốn Heap và dễ lỗi ép kiểu.',
      '`ArrayList` không cho phép thêm quá 10 phần tử cùng lúc, trong khi chỉ có `List<int>` mới tự động mở rộng kích thước mảng khi gọi phương thức `.Add()`.',
      '`List<int>` là kiểu giá trị lưu hoàn toàn trên thanh ghi CPU, còn `ArrayList` chỉ lưu trữ được duy nhất kiểu chuỗi văn bản `string` trong bộ nhớ.',
      '`ArrayList` bắt buộc phải kết nối mạng tới máy chủ SQL Server mới hoạt động được, còn `List<int>` cho phép chạy ngoại tuyến ngay trong bộ nhớ.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Các tập hợp cũ trong `System.Collections` (`ArrayList`, `Hashtable`, `Queue`, `Stack` không generic) lưu trữ mọi phần tử dưới kiểu **`object`**.',
      '✅ Giải thích đáp án đúng: Hệ quả của việc lưu `object` trong `ArrayList` là:',
      '1. **Mất an toàn kiểu (No compile-time type safety)**: bạn có thể nhét lẫn cả `10` và `"abc"` vào cùng `ArrayList`, đến lúc duyệt ép `(int)item` mới nổ `InvalidCastException` tại runtime!',
      '2. **Phạt hiệu năng Boxing/Unboxing**: mỗi số `int` thêm vào `ArrayList` đều bị **Box** cấp phát trên Heap và khi đọc ra lại phải **Unbox**.',
      'Ngược lại, **`List<int>`** (`System.Collections.Generic`) khóa cứng kiểu `int` lúc compile và dùng mảng `int[]` thuần bên dưới, loại bỏ 100% Boxing/Unboxing!',
      '⚠️ Mở rộng tương tự: Luôn dùng `Dictionary<TKey, TValue>` thay cho `Hashtable`, `Queue<T>` thay cho `Queue`, và `Stack<T>` thay cho `Stack` cổ điển.'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1320,
    questionText: 'Bạn đang rà soát mã nguồn xử lý ngoại lệ của một ứng dụng C#. Theo quy tắc của trình biên dịch C# (câu `CK#13` & `CK#46` đề thi cuối kỳ DUT), tổ hợp cấu trúc `try` nào dưới đây là HỢP LỆ và phát biểu nào là ĐÚNG?',
    options: [
      'Một khối `try` bắt buộc đi kèm ít nhất một khối `catch` HOẶC một khối `finally`, và mỗi khối `try` chỉ có tối đa một khối `finally`.',
      'Một khối `try` bắt buộc luôn phải có ĐỒNG THỜI cả khối `catch` lẫn khối `finally`, nếu thiếu một trong hai sẽ báo lỗi biên dịch.',
      'Một khối `try` đơn lẻ có thể đứng độc lập một mình mà không cần bất kỳ khối `catch` hay `finally` nào đi theo sau.',
      'Một khối `try` đơn lẻ được phép đính kèm liên tiếp 3 khối `finally` khác nhau ở ngay bên dưới để chia nhỏ bước dọn dẹp.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi về cấu trúc **`try`** trong C#:',
      '- C# cho phép đúng 3 dạng tổ hợp: (1) `try - catch` (1 hoặc nhiều `catch`); (2) `try - finally` (không có `catch` — dùng để đảm bảo dọn tài nguyên trước khi ngoại lệ bay lên tầng trên); (3) `try - catch - finally`.',
      '- Khi có nhiều khối `catch`, ngoại lệ **chuyên biệt (con)** như `DivideByZeroException`, `SqlException` **bắt buộc phải viết TRƯỚC** ngoại lệ tổng quát `Exception` (viết `catch (Exception)` lên đầu sẽ gây lỗi biên dịch `CS0160` cho các `catch` phía sau!).',
      '- Mỗi khối `try` chỉ được phép có **tối đa 1 khối `finally`** duy nhất.',
      '✅ Giải thích đáp án đúng: Tóm lược trọn vẹn đáp án chuẩn của cả hai câu hỏi ngoại lệ trong đề thi cuối kỳ DUT.',
      '⚠️ Bẫy đọc chữ tiếng Anh: Chú ý sự khác nhau giữa *"at least a `catch` **OR** a `finally`"* (ĐÚNG) và *"at least a `catch` **AND** a `finally`"* (SAI)!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1310,
    questionText: 'Ứng dụng C# của bạn cần thực hiện liên tiếp nhiều thao tác kiểm tra thuộc tính, sao chép, đổi tên và xóa trên CÙNG một tập tin cụ thể trên ổ đĩa (câu `CK#44` đề thi cuối kỳ DUT). Bạn nên chọn lớp nào trong `System.IO` để đạt hiệu năng tối ưu nhất?',
    options: [
      'Lớp thể hiện `FileInfo` (khởi tạo một lần `var fi = new FileInfo(path);` giúp lưu trạng thái siêu dữ liệu và không phải lặp lại bước kiểm tra bảo mật đường dẫn ở từng thao tác).',
      'Lớp tĩnh `File` (vì các phương thức `static` của `File` luôn nhanh hơn trong mọi trường hợp bất kể gọi lặp lại bao nhiêu chục lần trên cùng một đường dẫn).',
      'Lớp trừu tượng `FileSystemInfo` (khởi tạo trực tiếp bằng toán tử `new FileSystemInfo(path)` để thao tác tệp).',
      'Lớp luồng byte thô `FileStream` (vì `FileStream` có sẵn các phương thức đổi tên và di chuyển thư mục mà không cần mở tệp).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Phân biệt `System.IO.File` vs `System.IO.FileInfo` — câu hỏi chuẩn Microsoft 70-536 trong đề cuối kỳ DUT):',
      '- **`File` (`static class`)**: cung cấp các phương thức tĩnh (`File.Exists`, `File.Copy`, `File.Delete`). Vì không lưu trạng thái, **mỗi lần gọi một hàm của `File` đều phải phân giải lại chuỗi đường dẫn và thực hiện lại kiểm tra quyền bảo mật (security check)** — phù hợp khi chỉ thao tác **1 lần đơn lẻ** trên một tệp.',
      '- **`FileInfo` (instance `sealed class` kế thừa `FileSystemInfo`)**: khi khởi tạo `new FileInfo(path)`, đối tượng giữ sẵn tham chiếu và kiểm tra bảo mật một lần khi tạo, rất hiệu quả khi thực hiện **nhiều thao tác liên tiếp trên cùng một tập tin**!',
      '✅ Giải thích đáp án đúng: Khi đề bài nhấn mạnh *"multiple operations per file efficiently"*, đáp án chuẩn xác là **`FileInfo`** (tương tự với thư mục: `Directory` cho 1 thao tác lẻ vs `DirectoryInfo` cho nhiều thao tác trên cùng thư mục).',
      '⚠️ Bẫy thường gặp: `FileSystemInfo` là lớp cơ sở `abstract` nên không thể `new FileSystemInfo()` trực tiếp!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1300,
    questionText: 'Trong các tình huống dưới đây, trường hợp nào KHÔNG PHẢI là một ngoại lệ thời gian chạy (Runtime Exception) của CLR mà là lỗi cú pháp bị chặn ngay từ giai đoạn biên dịch (câu `CK#55` đề thi cuối kỳ DUT)?',
    options: [
      'Biểu thức số học viết sai cú pháp — `Incorrect Arithmetic Expression` (ví dụ `int x = 5 + * 3;`).',
      'Tràn ngăn xếp đệ quy vô hạn — `Stack Overflow` (`System.StackOverflowException`).',
      'Tràn số học trong khối `checked` — `Arithmetic Overflow or Underflow` (`System.OverflowException`).',
      'Chia số nguyên cho số không tại thời điểm chạy — `Divide By Zero` (`System.DivideByZeroException`).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: **Exception (Ngoại lệ)** trong .NET là các sự kiện bất thường phát sinh **tại thời điểm chương trình đang chạy (Runtime)** được đại diện bởi các lớp kế thừa từ `System.Exception` (`StackOverflowException`, `OverflowException`, `DivideByZeroException`, `NullReferenceException`...).',
      '✅ Giải thích đáp án đúng: Một **biểu thức số học sai cú pháp (`Incorrect Arithmetic Expression`)** bị bộ phân tích cú pháp của trình biên dịch C# phát hiện và từ chối tạo file thực thi ngay ở **Compile-time** (Syntax/Compile Error), nên chương trình thậm chí chưa chạy để sinh ra Runtime Exception!',
      '⚠️ Mẹo bổ sung: Đối với phép toán tràn số nguyên `int.MaxValue + 1` lúc runtime, mặc định C# chạy ở chế độ `unchecked` (quay vòng bit âm mà không ném lỗi); khi bọc trong khối **`checked { ... }`**, CLR sẽ ném `OverflowException`.'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1290,
    questionText: 'So sánh sự khác biệt giữa Lớp trừu tượng (`abstract class`) và Giao diện (`interface`) trong thiết kế hướng đối tượng C#, nhận định nào sau đây là CHÍNH XÁC?',
    options: [
      'Lớp C# chỉ kế thừa đơn từ tối đa một `abstract class` nhưng cài đặt được nhiều `interface`; `abstract class` chứa được fields và constructors còn `interface` thì không.',
      'Một lớp C# có thể kế thừa cùng lúc từ 5 `abstract class` khác nhau nhưng chỉ được phép cài đặt tối đa duy nhất 1 `interface`.',
      'Cả `abstract class` lẫn `interface` đều cho phép lập trình viên khởi tạo đối tượng trực tiếp bằng toán tử `new` trên Managed Heap.',
      '`interface` cho phép khai báo các hàm dựng `public Constructor()` có tham số để cấp phát biến trường `private int _id;`, còn `abstract class` thì không có Constructor.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Bảng đối chiếu `abstract class` vs `interface` bắt buộc thuộc lòng):',
      '1. **Đa kế thừa**: C# chỉ hỗ trợ **đơn kế thừa lớp** (tối đa 1 base class / `abstract class`), nhưng hỗ trợ **đa thực thi giao diện** (nhiều `interface` cách nhau bởi dấu phẩy, với lớp cha luôn phải viết đứng trước các interface: `class MyController : ControllerBase, IDisposable`).',
      '2. **Trạng thái & Hàm dựng**: `abstract class` có thể có **instance fields**, **constructors** (để lớp con gọi qua `: base(...)`) và đầy đủ các mức access modifiers; còn `interface` **không có instance fields** và **không có instance constructors**!',
      '3. **Khởi tạo**: Cả hai đều KHÔNG THỂ khởi tạo trực tiếp bằng `new`.',
      '✅ Giải thích đáp án đúng: Nêu chính xác ranh giới đơn kế thừa lớp vs đa kế thừa interface cùng khả năng lưu giữ trạng thái/constructor.',
      '⚠️ Ghi chú C# 8.0+: Dù C# 8.0 cho phép `interface` viết Default Interface Methods, `interface` vẫn tuyệt đối không được chứa instance fields hay instance constructors!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1280,
    questionText: 'Trong tập hợp ánh xạ khóa - giá trị `Dictionary<string, int> scores = new Dictionary<string, int>();` của C#, cách viết nào giúp tra cứu điểm theo khóa `"SV01"` an toàn và nhanh nhất (chỉ băm khóa 1 lần) mà KHÔNG ném ngoại lệ `KeyNotFoundException` khi khóa chưa tồn tại?',
    options: [
      'Sử dụng phương thức `if (scores.TryGetValue("SV01", out int val)) { ... }`.',
      'Truy cập trực tiếp qua indexer `int val = scores["SV01"];` mà không kiểm tra gì trước.',
      'Gọi `scores.Add("SV01", 0)` mỗi lần muốn đọc điểm dù khóa `"SV01"` đã tồn tại sẵn trong từ điển.',
      'Ép kiểu trực tiếp đối tượng `Dictionary` sang mảng một chiều `(int[])scores` rồi lấy phần tử đầu tiên.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi về `Dictionary<TKey, TValue>`:',
      '- Đọc trực tiếp `scores["SV01"]` khi khóa chưa có sẽ ném **`KeyNotFoundException`**.',
      '- Gọi `scores.Add("SV01", ...)` khi khóa đã tồn tại sẽ ném **`ArgumentException`** (trong khi gán qua indexer `scores["SV01"] = 9;` thì thêm mới nếu chưa có hoặc cập nhật đè nếu đã có!).',
      '- Kiểm tra `if (scores.ContainsKey(k)) val = scores[k];` tuy không lỗi nhưng phải tính mã băm tra cứu 2 lần.',
      '✅ Giải thích đáp án đúng: **`scores.TryGetValue("SV01", out int val)`** chỉ tra bảng băm đúng **1 lần duy nhất (`O(1)`)**, trả về `true` kèm giá trị vào `val` nếu tìm thấy, hoặc trả về `false` (`val = 0`) mà không ném ngoại lệ!',
      '⚠️ Lưu ý thêm: Khóa `TKey` truyền vào `Dictionary` không bao giờ được phép là `null` (sẽ ném `ArgumentNullException`).'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1270,
    questionText: 'Để một đối tượng tập hợp tự định nghĩa `class Classroom` có thể sử dụng được trực tiếp bên trong vòng lặp `foreach (Student s in myClassroom)`, lớp `Classroom` cần đáp ứng giao diện chuẩn nào của .NET?',
    options: [
      'Cài đặt giao diện `IEnumerable<Student>` và cung cấp phương thức `GetEnumerator()` trả về bộ lặp phần tử.',
      'Cài đặt giao diện `IDisposable` và gọi phương thức `Dispose()` sau mỗi phần tử sinh viên trong danh sách.',
      'Bắt buộc phải kế thừa trực tiếp từ lớp `System.Exception` và nạp chồng toán tử chia `/` trong lớp.',
      'Khai báo toàn bộ các trường dữ liệu bên trong lớp `Classroom` với từ khóa `const` và `sealed`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Mẫu Iterator trong .NET): Vòng lặp `foreach` được trình biên dịch C# dịch thành lời gọi `GetEnumerator()`, sau đó lặp `while (enumerator.MoveNext()) { var item = enumerator.Current; ... }` và tự động gọi `Dispose()` trên `IEnumerator<T>` ở khối `finally`.',
      '✅ Giải thích đáp án đúng: Chuẩn mực trong .NET là cài đặt **`IEnumerable<T>`** (trong `System.Collections.Generic`). Đặc biệt trong C#, bạn có thể dùng từ khóa **`yield return`** bên trong `GetEnumerator()` để trình biên dịch tự động sinh máy trạng thái `IEnumerator<T>` cực kỳ ngắn gọn!',
      '⚠️ Bẫy thường gặp: Khi đang duyệt một `List<T>` bằng `foreach`, nếu bạn gọi `list.Add(...)` hoặc `list.Remove(...)` làm thay đổi tập hợp ngay trong thân `foreach`, CLR sẽ ném ngoại lệ **`InvalidOperationException: Collection was modified`**!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1260,
    questionText: 'Cho biểu thức Lambda `Func<int, int, int> calc = (a, b) => a * b + 1;` trong C#. Phát biểu nào mô tả ĐÚNG bản chất của biểu thức Lambda (`=>`) trong .NET?',
    options: [
      'Biểu thức Lambda là cú pháp hàm ẩn danh ngắn gọn, có thể biên dịch thành đối tượng **Delegate** hoặc thành cây biểu thức **Expression Tree** (`Expression<Func<...>>`).',
      'Biểu thức Lambda chỉ là một chuỗi văn bản SQL được gửi thẳng xuống cơ sở dữ liệu mà không hề được trình biên dịch C# kiểm tra cú pháp hay kiểu dữ liệu.',
      'Toán tử `=>` trong biểu thức Lambda là toán tử so sánh lớn hơn hoặc bằng viết ngược, luôn trả về giá trị logic `true` hoặc `false`.',
      'Biểu thức Lambda bị cấm truy cập tới bất kỳ biến cục bộ nào nằm ở phương thức bao ngoài nó trong mọi trường hợp.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Toán tử Lambda `=>` (đọc là *"goes to"*) ra đời từ C# 3.0 có hai chế độ biên dịch cực kỳ quan trọng:',
      '1. Khi gán vào kiểu **Delegate** (`Func<int, bool> f = x => x > 5;`): biên dịch thành **mã thực thi IL** chạy trực tiếp trong RAM (dùng cho LINQ to Objects / `IEnumerable<T>`).',
      '2. Khi gán vào kiểu **`Expression<Func<T, bool>>`** (`IQueryable<T>` trong Entity Framework): trình biên dịch biến biểu thức Lambda thành **Cây biểu thức cấu trúc dữ liệu (Expression Tree)** để EF phân tích và dịch sang câu lệnh SQL `WHERE x > 5` chạy dưới Database Server!',
      '✅ Giải thích đáp án đúng: Hiểu được hai vai trò này của Lambda cũng chính là chìa khóa để hiểu bản chất của Entity Framework và LINQ!',
      '⚠️ Mở rộng: Biểu thức Lambda còn có khả năng **Closure** — bắt giữ (capture) và sử dụng các biến cục bộ ở phạm vi hàm bao ngoài.'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1250,
    questionText: 'Từ khóa `sealed` trong ngôn ngữ C# khi được đặt trước khai báo một lớp (`public sealed class TokenHelper`) hoặc đặt trước một phương thức ghi đè (`public sealed override void Process()`) có tác dụng gì?',
    options: [
      '`sealed class` ngăn mọi lớp khác kế thừa nó; còn `sealed override` trên phương thức ngăn các lớp cháu tiếp tục ghi đè phương thức đó.',
      '`sealed class` biến lớp đó thành lớp trừu tượng bắt buộc phải có lớp con kế thừa thì mới sử dụng được.',
      '`sealed` cấm không cho tạo đối tượng bằng từ khóa `new`, buộc mọi thành viên trong lớp chỉ được gọi một lần duy nhất rồi tự xóa.',
      '`sealed` cho phép đặt trực tiếp trên một phương thức mới tinh chưa từng `override` từ lớp cha (`public sealed void Foo()`).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Từ khóa **`sealed`** ("niêm phong") dùng để chốt chặn chuỗi kế thừa/đa hình:',
      '- Trên lớp (`sealed class`, ví dụ chính lớp `System.String` trong .NET là `sealed class`!): **cấm mọi lớp khác kế thừa từ nó**, nhưng vẫn khởi tạo đối tượng bằng `new` bình thường (khác với `static class` vừa cấm kế thừa vừa cấm `new`!).',
      '- Trên phương thức/property: chỉ được phép đi kèm với **`override`** (`sealed override`), cho phép lớp hiện tại ghi đè lớp cha nhưng khóa lại không cho lớp cháu ghi đè tiếp.',
      '✅ Giải thích đáp án đúng: Nêu chính xác cả hai ngữ cảnh sử dụng hợp lệ của `sealed`.',
      '⚠️ Bẫy thường gặp: Không bao giờ được dùng đồng thời `abstract` và `sealed` trên cùng một lớp (vì `abstract` bắt buộc phải kế thừa còn `sealed` lại cấm kế thừa — mâu thuẫn tuyệt đối!), và viết `public sealed void Foo()` không có `override` sẽ lỗi biên dịch.'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1240,
    questionText: 'Phương thức mở rộng (Extension Method — tính năng nền tảng giúp các hàm LINQ như `.Where()`, `.Select()` gọi được trên mọi mảng và danh sách) bắt buộc phải được khai báo theo đúng quy tắc cú pháp nào trong C#?',
    options: [
      'Phải là phương thức `static` nằm trong một lớp `static` cấp cao nhất, và tham số đầu tiên có từ khóa `this` đứng trước kiểu cần mở rộng.',
      'Phải là một phương thức `virtual` nằm bên trong chính mã nguồn gốc của lớp `System.String` do Microsoft cung cấp rồi biên dịch lại thư viện CLR.',
      'Phải kế thừa trực tiếp từ lớp `System.String` (`class MyString : string`) rồi thêm phương thức thể hiện mới vào lớp con.',
      'Phải khai báo từ khóa `extension` đứng trước từ khóa `void` bên trong hàm `Main` của lớp `Program`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Vì nhiều kiểu như `string` là `sealed` hoặc thuộc thư viện bên thứ ba (`IEnumerable<T>`) mà ta không sửa mã gốc được, C# 3.0 cung cấp **Extension Methods** để "gắn thêm" phương thức gọi qua dấu chấm `str.IsValidEmail()` như thể là hàm của chính đối tượng đó!',
      '✅ Giải thích đáp án đúng: Ba điều kiện bắt buộc để tạo Extension Method là: (1) Lớp chứa nó phải là **`static class`** cấp cao nhất; (2) Bản thân phương thức phải là **`static`**; (3) Tham số đầu tiên có từ khóa **`this`** chỉ định kiểu được mở rộng (`this IServiceCollection services` trong ASP.NET Core DI cũng chính là Extension Method!).',
      '⚠️ Lưu ý: Extension Method thực chất chỉ là cú pháp đường (syntactic sugar) cho lời gọi hàm tĩnh nên nó **không thể truy cập thành viên `private` hay `protected`** bên trong kiểu mà nó mở rộng.'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1230,
    questionText: 'Sự khác nhau về nguyên lý hoạt động giữa hai cấu trúc tập hợp Generic `Stack<T>` và `Queue<T>` trong không gian tên `System.Collections.Generic` là gì?',
    options: [
      '`Stack<T>` hoạt động theo cơ chế **LIFO** (dùng `Push`/`Pop`), còn `Queue<T>` hoạt động theo cơ chế **FIFO** (dùng `Enqueue`/`Dequeue`).',
      '`Stack<T>` hoạt động theo cơ chế **FIFO** (dùng `Enqueue`/`Dequeue`), còn `Queue<T>` hoạt động theo cơ chế **LIFO** (dùng `Push`/`Pop`).',
      'Cả `Stack<T>` và `Queue<T>` đều hỗ trợ truy cập ngẫu nhiên và sửa phần tử ở vị trí bất kỳ qua chỉ số `collection[index]` với độ phức tạp `O(1)`.',
      '`Stack<T>` chỉ lưu trữ được tối đa 2 phần tử kiểu số, còn `Queue<T>` tự động sắp xếp các phần tử tăng dần theo thứ tự bảng chữ cái.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi:',
      '- **`Stack<T>` (Ngăn xếp — Last-In, First-Out / LIFO)**: phần tử đưa vào cuối cùng bằng **`Push(item)`** sẽ được lấy ra đầu tiên bằng **`Pop()`** (hoặc xem đỉnh không xóa bằng **`Peek()`**). Ứng dụng: lịch sử Undo/Redo, khử đệ quy DFS, kiểm tra dấu ngoặc.',
      '- **`Queue<T>` (Hàng đợi — First-In, First-Out / FIFO)**: phần tử xếp hàng trước bằng **`Enqueue(item)`** sẽ được phục vụ lấy ra trước bằng **`Dequeue()`** (xem đầu hàng không xóa bằng **`Peek()`**). Ứng dụng: hàng đợi tác vụ nền, duyệt đồ thị BFS.',
      '✅ Giải thích đáp án đúng: Ghép đúng LIFO (`Push`/`Pop`) cho `Stack<T>` và FIFO (`Enqueue`/`Dequeue`) cho `Queue<T>`.',
      '⚠️ Bẫy thường gặp: Cả `Stack<T>` và `Queue<T>` đều **KHÔNG hỗ trợ truy cập chỉ số `s[i]`**; nếu gọi `Pop()` hoặc `Dequeue()` khi tập hợp đang rỗng (`Count == 0`) sẽ ném `InvalidOperationException` (trên .NET hiện đại có `TryPop`/`TryDequeue` an toàn).'
    ].join('\n')
  },

  // ==================== EASY (23 câu) ====================
  {
    difficulty: 'easy',
    difficultyRating: 1150,
    questionText: 'Trong C#, từ khóa nào được sử dụng bên trong hàm dựng của lớp dẫn xuất (Derived class constructor) để gọi tường minh một hàm dựng của lớp cơ sở (Base class constructor)?',
    options: [
      'Từ khóa `base` (ví dụ `public Student(string name) : base(name)`).',
      'Từ khóa `super` (từ khóa của ngôn ngữ Java, không tồn tại trong C#).',
      'Từ khóa `parent` (không phải từ khóa của ngôn ngữ C#).',
      'Từ khóa `this` (chỉ dùng để gọi một constructor khác trong cùng chính lớp hiện tại).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: C# sử dụng từ khóa **`base`** để tham chiếu lên lớp cơ sở trực tiếp: `: base(...)` trên dòng tiêu đề hàm dựng để gọi constructor lớp cha, và `base.MethodName()` để gọi phương thức lớp cha đã bị ghi đè.',
      '✅ Giải thích đáp án đúng: Gọi constructor lớp cha dùng **`base`** (còn gọi constructor nạp chồng khác trong cùng một lớp gọi là Constructor Chaining dùng `: this(...)`).',
      '⚠️ Bẫy thường gặp: Sinh viên học song song Java và C# rất hay khoanh nhầm `super` — C# dùng `base` (và dùng dấu hai chấm `:` thay cho `extends`/`implements`)!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1140,
    questionText: 'Khi thiết kế lớp cơ sở (Base class) trong C#, từ khóa nào cần được khai báo trên một phương thức có sẵn thân hàm để cho phép các lớp dẫn xuất (Derived classes) có quyền ghi đè nó bằng `override`?',
    options: [
      'Từ khóa `virtual`.',
      'Từ khóa `extend`.',
      'Từ khóa `sealed`.',
      'Từ khóa `const`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Khác biệt rất lớn giữa C# và Java): Trong Java, mọi phương thức không `final`/`private`/`static` mặc định đều là ảo (có thể ghi đè). Ngược lại trong **C#**, mọi phương thức mặc định là **không ảo (non-virtual)** — lớp con chỉ được phép dùng `override` nếu lớp cha chủ động đánh dấu phương thức đó là **`virtual`** (hoặc `abstract` / `override`)!',
      '✅ Giải thích đáp án đúng: Khai báo ở lớp cơ sở phải dùng **`virtual`** (ví dụ `public virtual decimal CalculateTax()`).',
      '⚠️ Lưu ý: Đây là câu hỏi xuất hiện lặp lại ở cả đề thi giữa kỳ và đề thi cuối kỳ (`CK#23`) môn .NET DUT.'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1130,
    questionText: 'Ở phía lớp dẫn xuất (Derived class) trong C#, từ khóa nào được sử dụng để chính thức ghi đè và cung cấp cài đặt đa hình mới cho một phương thức `virtual` hoặc `abstract` của lớp cơ sở?',
    options: [
      'Từ khóa `override`.',
      'Từ khóa `overload`.',
      'Từ khóa `implements`.',
      'Từ khóa `redefine`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Cặp từ khóa đa hình đi đôi với nhau trong C# là: lớp cha khai báo **`virtual`** (có thân hàm mặc định) hoặc **`abstract`** (không có thân hàm) ↔ lớp con ghi đè bằng **`override`**.',
      '✅ Giải thích đáp án đúng: Ghi đè phương thức lớp cha dùng từ khóa **`override`**.',
      '⚠️ Phân biệt khái niệm: **Overriding (Ghi đè)** là viết lại phương thức `virtual`/`abstract` của lớp cha với cùng hệt chữ ký dùng từ khóa `override`; còn **Overloading (Nạp chồng)** là viết nhiều phương thức cùng tên nhưng **khác danh sách tham số** và KHÔNG dùng từ khóa `overload` nào cả!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1120,
    questionText: 'Chọn nhận định SAI về kiểu dữ liệu `Delegate` trong ngôn ngữ C# (câu `CK#5` đề thi cuối kỳ .NET DUT)?',
    options: [
      'Delegate không thể được sử dụng kết hợp với sự kiện `event` (`Delegate cannot be used with event`).',
      'Delegate được dùng để tham chiếu và gọi các phương thức có chữ ký (tham số và kiểu trả về) tương thích.',
      'Delegate đảm bảo tính an toàn kiểu chặt chẽ (`type-safe`) ngay tại thời điểm biên dịch.',
      'Delegate thuộc nhóm Kiểu tham chiếu (`Reference types`), kế thừa ngầm từ `System.MulticastDelegate`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: **Delegate** được mệnh danh là "con trỏ hàm hướng đối tượng, an toàn kiểu" trong C#:',
      '- Là **Reference Type** (`class` kế thừa `System.MulticastDelegate`).',
      '- **Type-safe**: kiểm tra khớp danh sách tham số và kiểu trả về ngay lúc compile.',
      '- Là **nền tảng cốt lõi của cơ chế `event`** trong toàn bộ .NET (WinForms, WPF, ASP.NET) — mọi `event` đều bắt buộc khai báo dựa trên một kiểu `delegate` (như `EventHandler`)!',
      '✅ Giải thích đáp án đúng: Khẳng định *"Delegate không thể dùng với event"* là khẳng định **SAI** hoàn toàn.',
      '⚠️ Lưu ý: Câu hỏi yêu cầu chọn phát biểu **SAI (`incorrect statement`)** nên hãy đọc kỹ yêu cầu phủ định trên đề bài!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1110,
    questionText: 'Phạm vi truy cập (Access Modifier) nào trong C# giới hạn thành viên chỉ được phép truy cập duy nhất từ bên trong thân của chính lớp hoặc cấu trúc nơi thành viên đó được khai báo?',
    options: [
      'Từ khóa `private`.',
      'Từ khóa `public`.',
      'Từ khóa `internal`.',
      'Từ khóa `protected`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: **`private`** là mức phạm vi truy cập chặt chẽ nhất trong C#, che giấu hoàn toàn thành viên khỏi mọi lớp bên ngoài lẫn các lớp dẫn xuất kế thừa, nhằm bảo vệ tính đóng gói (Encapsulation).',
      '✅ Giải thích đáp án đúng: Giới hạn chỉ trong nội bộ kiểu khai báo là **`private`**.',
      '⚠️ Ngoại lệ nhỏ cần biết: Một lớp con lồng trực tiếp bên trong lớp cha (**Nested Class**) vẫn có quyền truy cập các thành viên `private` của lớp bao ngoài nó.'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1105,
    questionText: 'Phạm vi truy cập nào trong C# cho phép một lớp hoặc thành viên có thể được truy cập tự do từ bất kỳ đoạn mã nào nằm trong CÙNG một Assembly (`.dll` hoặc `.exe`), nhưng ẩn hoàn toàn đối với các Assembly bên ngoài?',
    options: [
      'Từ khóa `internal`.',
      'Từ khóa `private`.',
      'Từ khóa `protected`.',
      'Từ khóa `public`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: **`internal`** giới hạn khả năng hiển thị trong phạm vi của một **Assembly** (tương ứng một dự án biên dịch ra `.dll` hoặc `.exe`). Đây là công cụ cực kỳ hữu hiệu khi xây dựng thư viện lớp để giấu các lớp helper nội bộ không cho dự án ngoài gọi nhầm.',
      '✅ Giải thích đáp án đúng: Truy cập tự do trong cùng Assembly và chặn ngoài Assembly là **`internal`**.',
      '⚠️ Mở rộng hữu ích khi viết Unit Test: Nếu muốn cho phép dự án `MyApp.Tests` nhìn thấy các lớp `internal` của `MyApp`, ta có thể khai báo attribute `[assembly: InternalsVisibleTo("MyApp.Tests")]`.'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1100,
    questionText: 'Phạm vi truy cập nào trong C# cho phép thành viên được truy cập từ bên trong chính lớp khai báo nó VÀ từ bên trong các lớp dẫn xuất (lớp con kế thừa từ nó), kể cả khi lớp con nằm ở Assembly khác?',
    options: [
      'Từ khóa `protected`.',
      'Từ khóa `private`.',
      'Từ khóa `internal`.',
      'Từ khóa `static`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: **`protected`** được thiết kế riêng cho quan hệ kế thừa hướng đối tượng: các lớp ngoài không kế thừa thì bị chặn như `private`, nhưng các lớp con (`class Derived : Base`) được phép truy cập và sử dụng.',
      '✅ Giải thích đáp án đúng: Mở cho chính lớp đó và các lớp kế thừa là **`protected`**.',
      '⚠️ Bẫy thường gặp: Trong lớp con `Derived`, bạn chỉ truy cập được thành viên `protected` thông qua tham chiếu kiểu `Derived` (hoặc `this`/`base`), không truy cập được qua một biến độc lập khai báo kiểu `Base b = new Base();`!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1095,
    questionText: 'Trong ngôn ngữ C#, mọi lớp (`class`), cấu trúc (`struct`), mảng và kiểu dữ liệu có sẵn xét đến tận cùng gốc cây phân cấp kế thừa đều dẫn xuất trực tiếp hoặc gián tiếp từ lớp gốc duy nhất nào?',
    options: [
      'Lớp `System.Object` (tương ứng từ khóa bí danh `object` trong C#).',
      'Lớp `System.String` (tương ứng từ khóa bí danh `string` trong C#).',
      'Lớp `System.Console` (lớp tĩnh nhập xuất màn hình dòng lệnh).',
      'Lớp `System.Exception` (lớp cơ sở riêng của các ngoại lệ lỗi).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Unified Type System của .NET): Toàn bộ hệ thống kiểu CTS có gốc tối cao duy nhất là **`System.Object`** (`object`). Nhờ vậy, mọi đối tượng và giá trị trong C# đều thừa hưởng sẵn 4 phương thức nền tảng: `ToString()`, `Equals()`, `GetHashCode()` và `GetType()`.',
      '✅ Giải thích đáp án đúng: Lớp gốc tối cao của mọi kiểu trong .NET là **`System.Object`**.',
      '⚠️ Lưu ý: Kể cả `struct` hay `int` cũng kế thừa từ `System.ValueType`, mà `System.ValueType` lại kế thừa từ `System.Object`!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1090,
    questionText: 'Bên trong một phương thức thể hiện (instance method) hoặc constructor của lớp C#, từ khóa nào dùng để tham chiếu tới chính thể hiện đối tượng hiện tại (ví dụ `this.name = name;` để phân biệt trường của lớp với tham số trùng tên)?',
    options: [
      'Từ khóa `this`.',
      'Từ khóa `self`.',
      'Từ khóa `me`.',
      'Từ khóa `current`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Từ khóa **`this`** đại diện cho tham chiếu tới đối tượng hiện hành đang thực thi phương thức, dùng để phân biệt instance field với tham số cùng tên, truyền đối tượng hiện tại làm đối số (`RaiseEvent(this)`), gọi constructor cùng lớp (`: this(...)`) hoặc khai báo Indexer (`this[int i]`).',
      '✅ Giải thích đáp án đúng: Tham chiếu đối tượng hiện tại trong C# là **`this`** (`self` là Python/Rust, `Me` là VB.NET).',
      '⚠️ Bẫy thường gặp: Phương thức tĩnh (`static method`) thuộc về cấp lớp chứ không gắn với đối tượng cụ thể nào nên **cấm tuyệt đối việc dùng từ khóa `this` bên trong phương thức `static`**!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1085,
    questionText: 'Cú pháp ngắn gọn `public string FullName { get; set; }` trong một lớp Entity hoặc Model của C# được gọi là gì?',
    options: [
      'Thuộc tính tự động cài đặt — **Auto-Implemented Property** có trường `private` ẩn bên dưới.',
      'Biến hằng toàn cục — **Compile-time Constant** không bao giờ thay đổi giá trị được.',
      'Phương thức trừu tượng — **Abstract Method** bắt buộc lớp chứa nó phải là `abstract class`.',
      'Bộ chỉ mục mảng — **Array Indexer** cho phép truy cập đối tượng bằng dấu ngoặc vuông `[0]`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Khi không cần viết thêm logic tùy biến trong `get`/`set`, C# 3.0+ cho phép viết **Auto-Implemented Property** `public string FullName { get; set; } = "";`. Trình biên dịch tự động tạo một backing field `private` ẩn để lưu dữ liệu, và khi sau này cần thêm validation vào `set`, ta nâng cấp mà không phá vỡ mã gọi bên ngoài!',
      '✅ Giải thích đáp án đúng: Đây là **Auto-Implemented Property**, cú pháp chuẩn mực khi định nghĩa các lớp POCO Entity trong Entity Framework Code First và ViewModel trong ASP.NET MVC.',
      '⚠️ Mẹo hay: Có thể giới hạn quyền ghi chỉ cho nội bộ lớp bằng `public string Id { get; private set; }` hoặc chỉ cho phép gán lúc khởi tạo đối tượng bằng `public string Id { get; init; }` (C# 9.0+).'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1080,
    questionText: 'Một lớp được khai báo với từ khóa `static` (`public static class MathHelper`) trong C# phải tuân theo các ràng buộc nào sau đây?',
    options: [
      'Không thể khởi tạo đối tượng bằng `new`, không thể bị kế thừa, và tất cả mọi thành viên bên trong nó bắt buộc đều phải là `static`.',
      'Cho phép khởi tạo tối đa 1 đối tượng bằng từ khóa `new MathHelper()` và có thể cài đặt nhiều `interface` khác nhau.',
      'Được phép chứa cả trường dữ liệu thể hiện (non-static fields) lẫn các phương thức ảo `public virtual`.',
      'Chỉ được phép khai báo bên trong thân phương thức `Main` và tự động bị xóa sau lần gọi đầu tiên.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Một **`static class`** (ví dụ `System.Math`, `System.Console`, `System.IO.File`, hoặc lớp chứa Extension Methods) trên mã IL thực chất vừa là `abstract` (cấm `new`) vừa là `sealed` (cấm kế thừa).',
      '✅ Giải thích đáp án đúng: `static class` **chỉ chứa các thành viên `static`**, không thể tạo instance bằng `new`, không thể kế thừa lớp khác (ngoài `object`) và cũng không thể cài đặt `interface`.',
      '⚠️ So sánh với Singleton Pattern: Nếu bạn cần một đối tượng duy nhất nhưng phải cài đặt `interface` để tiêm qua Dependency Injection (DI), hãy dùng lớp thường đăng ký `AddSingleton<IMyService, MyService>()` thay vì `static class`.'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1075,
    questionText: 'Theo quy ước đặt tên chuẩn (Naming Convention) của Microsoft trên nền tảng .NET / C#, tên của tất cả các giao diện (`interface`) luôn bắt đầu bằng chữ cái nào?',
    options: [
      'Bắt đầu bằng chữ cái in hoa `I` đi liền với tên kiểu PascalCase (ví dụ `IDisposable`, `IEnumerable`).',
      'Bắt đầu bằng dấu gạch dưới `_` viết thường toàn bộ giống biến trường `private` (ví dụ `_student_service`).',
      'Bắt đầu bằng tiền tố `cls_` theo sau là chữ in hoa toàn bộ (ví dụ `cls_STUDENT_SERVICE`).',
      'Bắt đầu bằng ký tự đô-la `$` để phân biệt với lớp trừu tượng (ví dụ `$StudentService`).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Chuẩn thiết kế .NET Framework Design Guidelines quy định rõ:',
      '- **Interface**: bắt đầu bằng tiền tố **`I`** theo chuẩn PascalCase (`IDisposable`, `IComparable`, `IActionResult`, `IRepository<T>`).',
      '- **Class, Struct, Method, Property, Namespace**: viết theo **PascalCase** (`StudentController`, `SaveChanges`).',
      '- **Tham số hàm & biến cục bộ**: viết theo **camelCase** (`studentId`, `totalPrice`; private field thường dùng `_camelCase`).',
      '✅ Giải thích đáp án đúng: Mọi interface chuẩn trong .NET đều bắt đầu bằng chữ **`I`** hoa.',
      '⚠️ Lợi ích thực tế: Nhìn vào `class OrderService : BaseService, IOrderService`, lập trình viên phân biệt được ngay `BaseService` là lớp cha duy nhất còn `IOrderService` là interface!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1070,
    questionText: 'Trong cơ chế xử lý ngoại lệ của C#, câu lệnh nào được lập trình viên sử dụng để chủ động phát sinh (ném ra) một đối tượng ngoại lệ khi phát hiện điều kiện nghiệp vụ không hợp lệ?',
    options: [
      'Câu lệnh `throw` (ví dụ `throw new ArgumentException("Số lượng phải lớn hơn 0");`).',
      'Câu lệnh `raise` (cú pháp của ngôn ngữ Python, không tồn tại trong C#).',
      'Câu lệnh `catch` (chỉ dùng để bắt và xử lý ngoại lệ đã được ném ra từ khối `try`).',
      'Câu lệnh `try` (chỉ dùng để bao bọc đoạn mã có nguy cơ phát sinh ngoại lệ).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Bộ 4 từ khóa xử lý ngoại lệ trong C# gồm: **`try`** (giám sát vùng mã có thể lỗi), **`catch`** (bắt và xử lý lỗi), **`finally`** (luôn thực thi để dọn dẹp tài nguyên), và **`throw`** (chủ động ném một đối tượng kế thừa từ `System.Exception`).',
      '✅ Giải thích đáp án đúng: Để chủ động ném ngoại lệ trong C#, ta dùng từ khóa **`throw`** (từ C# 7.0 còn hỗ trợ `throw expression` gọn ngay sau `??`: `var name = input ?? throw new ArgumentNullException(nameof(input));`).',
      '⚠️ Bẫy thường gặp: Trong C#, mọi đối tượng được `throw` bắt buộc phải dẫn xuất từ lớp `System.Exception` (không thể `throw "Lỗi rồi";` hay `throw 404;` như C++ hay JavaScript!).'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1065,
    questionText: 'Khối lệnh nào trong cấu trúc `try - catch - finally` của C# được đảm bảo luôn luôn thực thi dù trong khối `try` có xảy ra ngoại lệ hay không, thường dùng để đóng kết nối mạng hoặc tập tin?',
    options: [
      'Khối `finally`.',
      'Khối `catch`.',
      'Khối `switch`.',
      'Khối `default`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Khối `catch` chỉ chạy khi có ngoại lệ khớp kiểu phát sinh trong `try`, còn khối **`finally`** chạy trong **cả hai trường hợp** (thành công trơn tru lẫn khi có ngoại lệ), nên là nơi lý tưởng để gọi `.Close()` hoặc `.Dispose()` cho DB connection, file stream.',
      '✅ Giải thích đáp án đúng: Khối luôn thực thi để dọn dẹp tài nguyên là **`finally`**.',
      '⚠️ Liên hệ thực tế: Câu lệnh `using (var conn = new SqlConnection(...)) { ... }` chính là cách viết gọn tự động sinh ra khối `try ... finally { conn.Dispose(); }` chuẩn mực!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1060,
    questionText: 'Khi một biến kiểu tham chiếu trong C# đang mang giá trị `null` (ví dụ `string s = null;`) mà chương trình lại cố truy cập thuộc tính hoặc gọi phương thức thể hiện của nó (`int n = s.Length;`), CLR sẽ ném ra ngoại lệ cụ thể nào?',
    options: [
      '`System.NullReferenceException`.',
      '`System.DivideByZeroException`.',
      '`System.IndexOutOfRangeException`.',
      '`System.FileNotFoundException`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: **`NullReferenceException`** là ngoại lệ phổ biến số 1 trong lập trình .NET, xảy ra khi dereference (gọi instance method, đọc property/field, truy cập chỉ số mảng) trên một biến tham chiếu đang mang giá trị `null`.',
      '✅ Giải thích đáp án đúng: Truy cập `.Length` trên biến `s = null` ném **`NullReferenceException`** (tương đương `NullPointerException` bên Java).',
      '⚠️ Cách phòng tránh hiện đại: Bật tính năng Nullable Reference Types (`<Nullable>enable</Nullable>`) kết hợp kiểm tra bằng toán tử `s?.Length ?? 0` hoặc `string.IsNullOrEmpty(s)`.'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1055,
    questionText: 'Khi chương trình C# có mảng `int[] a = new int[5];` (các chỉ số hợp lệ từ `0` đến `4`) nhưng lại truy cập phần tử `a[5]` hoặc `a[-1]`, ngoại lệ nào sẽ được CLR ném ra ngay tại thời điểm chạy?',
    options: [
      '`System.IndexOutOfRangeException`.',
      '`System.FormatException`.',
      '`System.OutOfMemoryException`.',
      '`System.NotImplementedException`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Khác với C/C++ (cho phép đọc/ghi tràn qua biên mảng gây lỗi hỏng vùng nhớ ngầm cực kỳ nguy hiểm), CLR của .NET tự động kiểm tra biên mảng (Array Bounds Checking) và ném **`IndexOutOfRangeException`** ngay khi chỉ số nhỏ hơn `0` hoặc `>= array.Length`.',
      '✅ Giải thích đáp án đúng: Truy cập vượt biên mảng `int[]` ném **`IndexOutOfRangeException`**.',
      '⚠️ Phân biệt nhỏ tinh tế: Mảng thuần `int[]` vượt biên ném `IndexOutOfRangeException`, còn danh sách `List<int>` vượt biên tại indexer `list[5]` ném `ArgumentOutOfRangeException`!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1050,
    questionText: 'Không gian tên (Namespace) chuẩn nào trong thư viện .NET chứa các lớp tập hợp Generic an toàn kiểu như `List<T>`, `Dictionary<TKey, TValue>`, `HashSet<T>`, `Queue<T>` và `Stack<T>`?',
    options: [
      'Không gian tên `System.Collections.Generic`.',
      'Không gian tên `System.Drawing.Printing`.',
      'Không gian tên `System.Windows.Forms`.',
      'Không gian tên `System.Net.Sockets`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi:',
      '- **`System.Collections.Generic`**: chứa toàn bộ tập hợp Generic hiện đại (`List<T>`, `Dictionary<TKey, TValue>`, `HashSet<T>`, `Queue<T>`, `Stack<T>`, `LinkedList<T>`, `IEnumerable<T>`, `ICollection<T>`, `IList<T>`).',
      '- `System.Collections`: chứa các tập hợp phi-Generic đời cũ (`ArrayList`, `Hashtable`).',
      '- `System.Collections.Concurrent`: chứa các tập hợp an toàn đa luồng (`ConcurrentDictionary<TKey, TValue>`, `BlockingCollection<T>`).',
      '✅ Giải thích đáp án đúng: `List<T>` và `Dictionary<TKey, TValue>` nằm trong **`System.Collections.Generic`**.',
      '⚠️ Lưu ý: Trong các dự án .NET 6+ có bật `<ImplicitUsings>enable</ImplicitUsings>`, namespace `System.Collections.Generic` đã được import tự động toàn dự án.'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1045,
    questionText: 'Trong tập hợp `List<string> names = new List<string>();` của C#, thuộc tính nào trả về số lượng phần tử thực tế hiện đang được lưu trữ trong danh sách (khác với mảng `string[]` dùng thuộc tính `.Length`)?',
    options: [
      'Thuộc tính `names.Count`.',
      'Thuộc tính `names.Size`.',
      'Thuộc tính `names.Length`.',
      'Thuộc tính `names.Width`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Phân biệt thuộc tính đếm kích thước trong C#):',
      '- Mảng (`int[]`, `string[]`) và chuỗi `string`: dùng thuộc tính **`.Length`**.',
      '- Các tập hợp Collection (`List<T>`, `Dictionary<K,V>`, `HashSet<T>`, `ICollection<T>`): dùng thuộc tính **`.Count`** (còn `.Capacity` của `List<T>` là sức chứa mảng đệm cấp sẵn bên dưới, luôn `>= Count`).',
      '- Trên `IEnumerable<T>` với LINQ: dùng phương thức mở rộng có ngoặc tròn **`.Count()`**.',
      '✅ Giải thích đáp án đúng: Số phần tử hiện có của `List<T>` là **`Count`** (`Size()` là tên hàm bên Java/C++, không có trên `List<T>` của C#).',
      '⚠️ Bẫy thường gặp: Viết `names.Length` trên `List<string>` hoặc viết `arr.Count` (không có ngoặc tròn LINQ) trên mảng `int[]` đều báo lỗi biên dịch!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1040,
    questionText: 'Một lớp được đánh dấu từ khóa `abstract` (`public abstract class Shape`) trong C# có đặc điểm cơ bản nào sau đây?',
    options: [
      'Không thể khởi tạo bằng `new Shape()`, làm lớp cơ sở cho lớp con kế thừa và chứa được cả hàm trừu tượng lẫn hàm có thân.',
      'Cho phép khởi tạo trực tiếp `Shape s = new Shape();` trong hàm `Main` miễn là lớp đó không có biến trường `private`.',
      'Bắt buộc tất cả 100% phương thức bên trong nó đều không được có thân hàm giống như một `interface` ở C# 7.0.',
      'Tự động ngăn chặn không cho bất kỳ lớp con nào kế thừa từ nó tương tự như từ khóa `sealed`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: **`abstract class`** là bản thiết kế khuôn mẫu chưa hoàn chỉnh nên **không thể khởi tạo trực tiếp bằng toán tử `new`**. Nó có thể kết hợp linh hoạt cả các thành viên thông thường (fields, constructors, properties, methods có thân đầy đủ) lẫn các thành viên `abstract` (chỉ có chữ ký, buộc lớp con concrete phải `override`).',
      '✅ Giải thích đáp án đúng: Mô tả chuẩn xác bản chất và mục đích của `abstract class`.',
      '⚠️ Quy tắc đi kèm: Một lớp `abstract` không bắt buộc phải có phương thức `abstract` nào; nhưng ngược lại, nếu một lớp có chứa dù chỉ **1 phương thức `abstract`**, thì lớp đó **bắt buộc phải khai báo là `abstract class`**!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1035,
    questionText: 'Kỹ thuật viết nhiều phương thức có CÙNG TÊN trong cùng một lớp C# nhưng khác nhau về số lượng, kiểu dữ liệu hoặc thứ tự các tham số đầu vào (ví dụ `Print(int x)` và `Print(string s)`) được gọi là gì?',
    options: [
      'Nạp chồng phương thức — **Method Overloading** (đa hình tĩnh quyết định lúc biên dịch).',
      'Ghi đè phương thức — **Method Overriding** (đa hình động lúc chạy giữa lớp cha và lớp con).',
      'Đóng hộp dữ liệu — **Value Boxing** (chuyển kiểu giá trị lên vùng nhớ Heap).',
      'Phản chiếu siêu dữ liệu — **Type Reflection** (đọc thông tin Assembly lúc runtime).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: **Method Overloading** cho phép đặt cùng một tên hành động thống nhất (như `Console.WriteLine(...)` có tới gần 20 bản nạp chồng cho `int`, `double`, `bool`, `string`, `object`...) với danh sách tham số khác nhau; trình biên dịch chọn đúng hàm ngay tại **Compile-time**.',
      '✅ Giải thích đáp án đúng: Cùng tên khác danh sách tham số trong một lớp là **Method Overloading**.',
      '⚠️ Quy tắc sống còn: **Chỉ khác riêng kiểu trả về (`int Foo(int x)` và `double Foo(int x)`) KHÔNG ĐƯỢC xem là Overloading hợp lệ** — trình biên dịch C# sẽ báo lỗi trùng chữ ký phương thức ngay lập tức!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1030,
    questionText: 'Trong C#, từ khóa `partial` khi đặt trước khai báo lớp (`public partial class MainForm : Form`) có công dụng thực tế là gì?',
    options: [
      'Cho phép chia mã nguồn một lớp ra nhiều tệp `.cs` cùng dự án và gộp thành một lớp duy nhất khi biên dịch.',
      'Cho phép lớp đó chỉ cần cài đặt một nửa số phương thức bắt buộc của một `interface` mà không bị trình biên dịch báo lỗi.',
      'Chỉ biên dịch một nửa số dòng lệnh đầu tiên của lớp và bỏ qua nửa số dòng lệnh phía sau để tăng tốc độ chạy.',
      'Biến lớp đó thành lớp chỉ tồn tại trong 30 giây đầu tiên khi khởi động chương trình rồi tự động hủy khỏi bộ nhớ.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: **`partial class`** (ra đời từ C# 2.0) cực kỳ phổ biến trong **Windows Forms** (`Form1.cs` chứa code xử lý sự kiện của lập trình viên + `Form1.Designer.cs` chứa code giao diện do Visual Studio tự sinh) cũng như trong **EF Database-First** scaffolding để khi công cụ sinh lại code không ghi đè mất code nghiệp vụ của bạn!',
      '✅ Giải thích đáp án đúng: `partial` tách định nghĩa 1 lớp/struct/interface ra nhiều file `.cs` trong cùng một Assembly và hợp nhất thành 1 kiểu duy nhất lúc biên dịch.',
      '⚠️ Bẫy thường gặp: Tất cả các phần `partial` của cùng một lớp bắt buộc phải nằm trong **cùng một Namespace và cùng một Assembly** (không thể chia một `partial class` sang 2 project `.dll` khác nhau).'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1025,
    questionText: 'Tập hợp Generic nào trong `System.Collections.Generic` được tối ưu hóa bằng bảng băm để lưu trữ một tập các phần tử DUY NHẤT KHÔNG TRÙNG LẶP và kiểm tra sự tồn tại `.Contains(item)` với độ phức tạp trung bình `O(1)`?',
    options: [
      'Lớp `HashSet<T>`.',
      'Lớp `List<T>`.',
      'Lớp `LinkedList<T>`.',
      'Lớp `Queue<T>`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: **`HashSet<T>`** cài đặt cấu trúc tập hợp toán học dựa trên bảng băm: tự động từ chối phần tử trùng lặp (`Add` trả về `false` nếu phần tử đã có), hỗ trợ phép toán tập hợp (`UnionWith`, `IntersectWith`, `ExceptWith`) và tra cứu `.Contains(x)` cực nhanh **`O(1)`** (so với `List<T>.Contains(x)` phải quét tuần tự `O(n)`).',
      '✅ Giải thích đáp án đúng: Lưu tập không trùng lặp kèm tra cứu `O(1)` dùng **`HashSet<T>`** (trong EF Code First, các navigation collection `ICollection<Student>` rất hay được khởi tạo mặc định bằng `new HashSet<Student>()`!).',
      '⚠️ Lưu ý: `HashSet<T>` không đảm bảo thứ tự chỉ số và không có phép truy cập `set[index]` như `List<T>`.'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1020,
    questionText: 'Khi khai báo kiểu liệt kê `enum OrderStatus { Pending, Confirmed, Shipped, Cancelled }` trong C# mà không gán giá trị số cụ thể, kiểu số nguyên nền mặc định và giá trị số của phần tử đầu tiên `OrderStatus.Pending` lần lượt là gì?',
    options: [
      'Kiểu nền mặc định là `int` và phần tử đầu tiên `Pending` có giá trị nguyên mặc định bằng `0`.',
      'Kiểu nền mặc định là `double` và phần tử đầu tiên `Pending` có giá trị thực bằng `1.0`.',
      'Kiểu nền mặc định là `string` và các phần tử trong `enum` không thể ép kiểu sang số nguyên.',
      'Kiểu nền mặc định là `bool` nên một `enum` trong C# chỉ được phép chứa tối đa 2 phần tử.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: **`enum`** là một **Value Type** đặt tên có ý nghĩa cho tập hằng số nguyên. Mặc định kiểu lưu trữ bên dưới (underlying type) là **`int`** (có thể đổi sang `byte`, `short`, `long`... qua `enum Status : byte`), và phần tử đầu tiên bắt đầu từ **`0`**, mỗi phần tử tiếp theo tự động cộng `1`.',
      '✅ Giải thích đáp án đúng: Mặc định kiểu `int` và bắt đầu từ `0` (`(int)OrderStatus.Pending == 0`, `(int)OrderStatus.Confirmed == 1`).',
      '⚠️ Ứng dụng trong EF Code First: Khi một Entity có thuộc tính kiểu `enum OrderStatus`, Entity Framework mặc định lưu giá trị số nguyên **`int`** tương ứng (`0, 1, 2, 3`) xuống cột trong SQL Server (hoặc có thể dùng `.HasConversion<string>()` trong Fluent API nếu muốn lưu tên chuỗi!).'
    ].join('\n')
  }
];
