# Cẩm nang ôn thi .NET và C#

[**Làm đề 40 câu theo 10 chủ đề**](https://pbl-du-an-cnpm.vercel.app/quiz/play/e1000000-0000-4000-9000-000000000104?mode=practice) · [Luyện cả 430 câu](https://pbl-du-an-cnpm.vercel.app/quiz/play/eae9ec15-ba84-44bc-b234-4353b361a3c1?mode=practice) · [Xem nguồn và đính chính](DOTNET_QUESTION_REVIEW.md)

Câu hỏi và phương án dùng tiếng Anh. Sau khi trả lời, bạn xem đáp án và giải thích bằng tiếng Việt. Trong 430 câu có **100 câu nguyên văn từ đề PDF**, 15 câu đã sửa lỗi nguồn và 315 câu bổ sung.

## Ôn theo 10 chủ đề

Mỗi chủ đề trong đề 40 câu có **3 câu chọn một đáp án và 1 câu chọn nhiều đáp án**. Mã R là mã tra cứu trong ngân hàng. Thứ tự trên web được sắp theo độ khó. Bảng ôn tập dựa trên tên 10 tài liệu được chọn. Chưa có nội dung các slide để đối chiếu từng trang. Tên tệp `6_GeneticProgrammingNET.pdf` được tạm hiểu là lập trình generic trong C#.

| Chủ đề và mã câu | Dấu hiệu trong đề tiếng Anh | Cách suy luận |
| --- | --- | --- |
| C# cơ bản · NET1-R001–004 | *local variable*, *checked*, *short-circuit* | Với `false && F()`, bỏ qua `F()`. Với `false & F()` trên hai toán hạng bool, vẫn gọi `F()`. Ép `int` 256 sang `byte` trong `checked` lúc chạy gây `OverflowException`. |
| Hướng đối tượng · NET2-R005–008 | *override*, *new*, *sealed override*, *composition* | Khi thấy `Base x = new Child()`, ghi cả kiểu khai báo và kiểu thực. Phương thức ảo được ghi đè chạy theo kiểu thực. Với phương thức bị che bằng `new`, xét kiểu khai báo của biểu thức gọi. |
| Ba lớp · NET3-R009–012 | *presentation*, *business rule*, *data access*, *atomic* | GUI nhận dữ liệu. BLL kiểm tra quy tắc. DAL truy vấn và ánh xạ dữ liệu. Khi hai lệnh phải cùng thành công hoặc cùng bị hủy, cần một giao dịch chung. |
| Ngoại lệ · NET2-R013–016 | *exception filter*, *InnerException*, *dispose* | Đối chiếu kiểu ngoại lệ rồi xét `when`. Nếu điều kiện sai, thử `catch` tiếp theo. Khi bọc lỗi, truyền ngoại lệ gốc cho hàm khởi tạo để giữ nguyên nguyên nhân. |
| Interface và collection · NET2-R017–020 | *comparer*, *duplicate key*, *peek* | `IComparable<T>` định nghĩa thứ tự tự nhiên. `IComparer<T>` cung cấp quy tắc sắp xếp riêng. `Peek` chỉ xem, `Pop` lấy ra và xóa. |
| Generic · NET2-R021–024 | *closed generic type*, *where*, *default(T)* | `Counter<int>` và `Counter<string>` có trường tĩnh riêng. Với `where T : IComparable<T>`, có thể gọi `a.CompareTo(b)`. |
| Assembly · NET1-R025–028 | *manifest*, *GAC*, *satellite assembly* | Manifest mô tả định danh và phụ thuộc. GAC là cơ chế dùng chung của .NET Framework. Tệp `fr/Shop.resources.dll` thường chứa tài nguyên tiếng Pháp. |
| Delegate và event · NET2-R029–032 | *invocation list*, *unsubscribe* | Viết danh sách hàm theo thứ tự đăng ký. Trừ một hàm sẽ gỡ lần khớp cuối. Khi một hàm ném lỗi ra ngoài, các hàm sau bị bỏ qua trong lượt gọi đồng bộ đó. |
| ADO.NET · NET4-R033–036 | *next result set*, *original value*, *output parameter* | `Read()` sang hàng kế tiếp, `NextResult()` sang tập kết quả kế tiếp. Kiểm tra `IsDBNull` trước khi đọc cột có thể rỗng. Đóng reader rồi lấy tham số đầu ra. |
| Entity Framework · NET5-R037–040 | *Database First*, *EDMX*, *tracked instance* | Với EF6 Designer, cập nhật EDMX từ cơ sở dữ liệu bằng **Update Model from Database**. Trong EF Core, `Find` kiểm tra đối tượng đang theo dõi theo khóa trước khi truy vấn. |

### Tự kiểm tra trước khi làm đề

**1. Where should the 24-credit registration limit be enforced if a desktop form and an API share the same rule?**

- A. In the desktop click handler
- B. In the shared business service
- C. In the API response formatter
- D. In the connection factory

**Đáp án đúng B.** Sinh viên đã đăng ký 22 tín chỉ và muốn thêm 3. Dịch vụ nghiệp vụ tính 22 + 3 = 25 và từ chối vì vượt 24. Cả hai giao diện nhận cùng kết quả. Để kiểm thử, có thể dùng kho dữ liệu giả trả về 22.

**2. What does the following C# code print?**

```csharp
Action a = () => Console.Write("A");
Action b = () => Console.Write("B");
Action handlers = a + b + a;
handlers -= a;
handlers();
```

- A. BA
- B. AB
- C. ABA
- D. B

**Đáp án đúng B.** Danh sách gọi ban đầu là A, B, A. Lệnh `handlers -= a` gỡ lần xuất hiện cuối của A nên hai hàm còn lại in `AB`.

**3. What are the original and current scores after each operation?**

| Lệnh | Original | Current | RowState |
| --- | ---: | ---: | --- |
| `var row = table.Rows.Add(7);` | Chưa có | 7 | Added |
| `table.AcceptChanges();` | 7 | 7 | Unchanged |
| `row["Score"] = 9;` | 7 | 9 | Modified |
| `row.RejectChanges();` | 7 | 7 | Unchanged |

**Giải thích.** Giả sử bảng có một cột số nguyên tên Score. `AcceptChanges` đặt mốc so sánh mới trong bộ nhớ, còn `RejectChanges` quay về mốc đó. Cả hai thao tác đều không tự ghi dữ liệu vào SQL Server.

---

## Phần 1 — Giải phẫu cấu trúc bộ đề tiếng Anh & Chiến lược làm bài đạt điểm tối đa

Có thể chia câu hỏi thành bốn nhóm để luyện tập. Tỷ trọng dưới đây chỉ là gợi ý phân bổ thời gian ôn, không phải cấu trúc đề thi chính thức.

| Nhóm câu hỏi | Thời gian ôn gợi ý | Đặc điểm nhận dạng | Chiến lược làm bài tối ưu điểm |
| :--- | :---: | :--- | :--- |
| **1. Lý thuyết từ khóa .NET, C# Core & OOP bằng tiếng Anh** | ~40% | Câu hỏi ngắn 1–3 dòng dạng điền từ hoặc định nghĩa (*"CLR is the .NET equivalent of..."*, *"Boxing converts..."*, *"Which keyword..."*) | **Làm trước tiên ở Vòng 1** (~15–20 giây/câu). Chỉ cần nắm **Bảng Từ Khóa Giải Mã nhanh** ở Phần 4 là chốt đáp án không cần dịch từng chữ. |
| **2. WinForms, ADO.NET, EF Code First & ASP.NET MVC** | ~25% | Tên lớp/thuộc tính/sự kiện (*`CancelButton`*, *`SelectedIndex`*, *`ExecuteScalar`*, *`RowFilter`*, *`Include`*, *`TempData`*) | **Làm ở Vòng 1** ngay sau nhóm lý thuyết vì không phải tính nhẩm; cẩn thận phân biệt các cặp control hay nhầm (*`MenuStrip`* vs *`ContextMenuStrip`*, *`TreeView`* vs *`ListView`*). |
| **3. Câu hỏi Đọc Code C# & Tìm Output / Compile Error** | 25% | *"What will be the output of the following C# code?"* có kèm đoạn code `++`/`--`, `ref`/`out`, `for`/`while`, `inheritance`, `virtual/override`, `~destructor()` | **Để sang Vòng 2** khi đã chắc túi 65–70% điểm lý thuyết. Dùng **giấy nháp lập bảng giá trị từng biến** và áp dụng **12 Bẫy Biên Dịch** ở Phần 3! |
| **4. Câu Chọn Từ 2 Đáp Án Trở Lên (`Multiple Choice`)** | 10% | Chọn 2–3 phát biểu đúng nhất (thường hỏi về EF Code First, ASP.NET MVC, Delegate/Event, ADO.NET, DI Lifetimes) | Dùng phương pháp **loại trừ 1 phát biểu sai rõ ràng** (hoặc tìm nhóm thuộc tính cùng tính chất). **Tuyệt đối kiểm tra lại đủ số lượng đáp án** trước khi bấm Next! |

### Phân bổ thời gian làm bài theo ba vòng
1. **Vòng 1 (35% thời gian đầu):** Lướt qua toàn bộ đề, giải sạch sẽ tất cả câu lý thuyết tiếng Anh + WinForms + ADO.NET + MVC/EF đã thuộc mặt chữ. Câu nào phải trace code quá 4 dòng hoặc còn phân vân → **bấm Gắn cờ (Flag)** bỏ qua ngay, tuyệt đối không sa lầy vào 1 câu đọc code khó lúc đầu giờ làm mất bình tĩnh.
2. **Vòng 2 (55% thời gian tiếp theo):** Quay lại giải dứt điểm các câu Đọc Code đã gắn cờ. Viết giá trị biến ra giấy nháp theo từng dòng lệnh (`a | b | c | output`). **Cẩn thận trước tiên kiểm tra xem code có lỗi biên dịch (`Compile Error`) không** trước khi hì hục tính kết quả!
3. **Vòng 3 (10% thời gian cuối):** Soát lại các câu chọn **từ 2 đáp án trở lên** (vì thi trắc nghiệm máy tính đa phần chỉ cho điểm khi chọn **đủ 100% đáp án đúng**, chọn thiếu 1 ý hoặc dư 1 ý sai đều mất điểm cả câu!).

---

## Phần 2 — CẢNH BÁO ĐỎ: Những câu BỊ ĐÁNH SAI ĐÁP ÁN trong 2 file PDF gốc!

> [!CAUTION]
> Nhiều bạn học vẹt theo đáp án `Ans:` ở cuối file `C#_Programming_Exam_Questions_(2).pdf` hoặc ghi chú truyền tay trong `DotNET_GK.pdf` nên đi thi bị sai oan! Dưới đây là danh sách các câu bị lỗi đáp án trong PDF gốc đã được kiểm chứng lại bằng **đặc tả ngôn ngữ và các trường hợp biên dịch được nêu trong bản rà soát**:

| Nguồn & Vị trí câu trong PDF gốc | Nội dung câu hỏi tiếng Anh | Đáp án sai / gây nhiễu trong PDF | Đáp án ĐÚNG CHUẨN & Giải thích ngắn |
| :--- | :--- | :--- | :--- |
| **`DotNET_GK` — Câu 20 (tr.8)** | *In C#, what keyword is used to create the object?* | Ghi chú trong đề: `// Câu này khoa sai` (có key đánh nhầm `D. object`) | **`new`** (`new MyClass()` cấp phát đối tượng trên Heap). |
| **`DotNET_GK` — Câu 28 (tr.11)** | *The expression used in the switch statement can not be one of the following types?* (`byte`, `class`, `long`, `short`) | Ghi chú `C. long // khoa` | **`class`** (C# cho phép `switch` trên `byte`, `short`, `int`, `long`, `char`, `string`, `enum`, `bool`...; trong C# cổ điển không cho switch trên `class` hoặc số thực — nếu xét theo các đáp án đó thì **`class`** là kiểu không hợp lệ). |
| **`DotNET_GK` — Câu 13 (tr.20)** | *Which event is used to initialize variables and perform tasks before a Windows Form is displayed to the user?* | Ghi chú `// không chắc` | **`Load`** (`Form.Load` xảy ra **trước** khi Form hiển thị lần đầu; **`Shown`** xảy ra **ngay sau** khi Form đã hiển thị). |
| **`DotNET_GK` — Câu 2 (tr.27)** | `static void Main() { p(); void p() { Console.Write("hi"); } }` | Sinh viên thường nhầm `Compile Error` (`// không chắc lắm`) | **`hi`** (Khai báo hàm cục bộ *Local Function* `void p()` bên trong `Main` hoàn toàn hợp lệ từ **C# 7.0+** — đã chạy thử `.NET SDK` xác nhận in ra `hi`!). |
| **`DotNET_GK` — Câu 18 (tr.42)** | `public double Func(int var_n, params int[] arr)` → `return var_s / var_n;` với `Func(4, 1, 3, 2, 3)` | Hay chọn nhầm `4.5` vì thấy kiểu trả về là `double`! | **E. `4`**: `var_s = 18` (`int`), `var_n = 4` (`int`) → `18 / 4` là **phép chia nguyên** = `4`, sau đó mới ép thành `double` `4.0` (in ra `4`!). |
| **`Exam_Q2` — Câu 38 (tr.8)** | *The ______ are the GUI components created for **web based** interactions.* | PDF ghi `Ans: B (Window Forms)` | **`Web Forms`** (đề hỏi rõ **web-based**, WinForms là desktop!). |
| **`Exam_Q2` — Câu 63 (tr.14)** | *Features of Read only variables* | PDF ghi `Ans: D (all of the above)` gồm cả *compile time* lẫn *runtime* | **`readonly`** được gán/cấp phát lúc **Runtime** (khác với `const` ở **Compile time**!). |
| **`Exam_Q2` — Câu 91 (tr.22)** | *To output the value of multidimensional array* | PDF ghi `Ans: a. myArray[1][3]` | **`myArray[1, 3]`** mới là mảng đa chiều hình chữ nhật (*Multidimensional/Rectangular*); còn `myArray[1][3]` là **Jagged Array** (mảng của mảng)! |
| **`Exam_Q2` — Câu 95 (tr.23)** | `public class B : A { public B(int i) : base(i) { } }` | PDF ghi `Ans: b (There is only a default constructor)` | Lớp A có hàm khởi tạo truy cập được và gọi được với đối số int. Tham số cũng có thể là long do có phép chuyển đổi ngầm định. |
| **`Exam_Q2` — Tr.27 Câu 10** | *The correct way to overload + operator?* | PDF ghi `Ans: D (all)` kể cả `public abstract operator +` | Các phương án thiếu kiểu trả về. Ví dụ hợp lệ trong lớp Sample là `public static Sample operator +(Sample a, Sample b) => new Sample();`. |
| **`Exam_Q2` — Tr.27 Câu 12** | *Choose the **wrong** statement about properties used in C#.NET* | PDF ghi `Ans: A` | **`A property cannot be either read or write-only`** (B) mới là phát biểu **SAI**, vì Property hoàn toàn có thể chỉ có `get` (read-only) hoặc chỉ có `set` (write-only)! |
| **`Exam_Q2` — Tr.34 Câu 8** | Code đặt `using n1;` vào bên trong thân hàm `Main()` | PDF ghi `Ans: c` | **Không hợp lệ!** Chỉ thị `using namespace;` luôn phải đặt ở đầu file / đầu namespace, không được đặt trong thân hàm `Main()`! |
| **`Exam_Q2` — Tr.45 Câu 5** | *ASP.NET is?* | PDF ghi `Ans: C (Both A and B)` | **`Server side technologies`** (ngay phần giải thích bên dưới của chính PDF cũng viết *"ASP and ASP.NET are server side technologies"*!). |
| **`Exam_Q2` — Tr.46 Câu 8** | *What class does the ASP.NET Web Form class inherit from by default?* | PDF ghi `Ans: B (System.Web.UI.Form)` | **`System.Web.UI.Page`** (lớp `System.Web.UI.Form` không tồn tại!). |

---

## Phần 3 — 12 Trick & Mẹo "Bắt Bài" Câu Đọc Code C# & Câu Bẫy Biên Dịch

Mỗi khi gặp câu hỏi **"What will be the output of the following C# code?"**, hãy **quét đúng 6 điểm mù** sau đây trước khi cộng trừ nhân chia:

### Trick 1: Luôn soi "Có lỗi biên dịch (`Compile Error`) không?" trong 5 giây đầu
Kiểm tra nhanh 6 lỗi kinh điển hay bị giấu trong code đề `.NET`:
1. **Destructor (`~ClassName`) có Access Modifier (`public ~box()` hoặc `private ~box()`):** → **Chốt ngay `Compile Error`!** Hàm hủy C# tuyệt đối KHÔNG được phép có `public/private/protected` và không nhận tham số.
2. **Constructor có kiểu trả về (`public int BankAccount()` hoặc `public void BankAccount()`):** → **Không còn là Constructor** (hoặc lỗi nếu gọi `new`), Constructor tuyệt đối KHÔNG có kiểu trả về (kể cả `void`!).
3. **Biến `const` không khởi tạo ngay hoặc gán giá trị runtime (`const int x; x = 5;` hoặc `const DateTime t = DateTime.Now;`):** → **`Compile Error`** (`const` bắt buộc gán giá trị hằng ngay lúc khai báo).
4. **Ghi đè hoặc truy cập thành viên `private` của lớp cha / gán vào property chỉ có `get` (`b.sum = 10`):** → **`Compile Error`**.
5. **Tham số `out` không được gán giá trị trước khi thoát khỏi hàm, hoặc truyền biến chưa khởi tạo vào `ref`:** → **`Compile Error`** (`ref` phải khởi tạo trước khi truyền; `out` bắt buộc phải được gán bên trong hàm được gọi!).
6. **Đặt `catch (Exception)` không có bộ lọc đứng TRƯỚC `catch (DivideByZeroException)`:** → **`Compile Error`**. Mã không thể chạy tới sau `return`/`throw` thường chỉ tạo cảnh báo `CS0162`; không tự kết luận lỗi biên dịch nếu cảnh báo chưa được nâng thành lỗi.

### Trick 2: Bẫy `int / int` trong hàm trả về `double` (`DotNET_GK` Câu 18 tr.42)
```csharp
public double Func(int var_n, params int[] arr) {
    int var_s = 1;
    for (int i = 0; i < var_n; i++) var_s *= arr[i];
    return var_s / var_n;
}
// Gọi: obj.Func(4, 1, 3, 2, 3)
```
- **Mẹo:** Đừng nhìn vào `public double Func` mà chia thập phân! Hãy nhìn **2 vế của dấu `/`**: `var_s` là `int` (`18`) và `var_n` là `int` (`4`).
- Trong C#, **`int / int` luôn là chia lấy nguyên** → `18 / 4 = 4` (vất phần dư `.5`), sau đó mới ngầm ép `4` thành `double` và in ra **`4`** (chứ KHÔNG phải `4.5`!).

### Trick 3: Bẫy 2 đối tượng `new B()` riêng rẽ (`DotNET_GK` Câu 2 tr.30)
```csharp
A obj = new B();
obj.i = 2;
B obj1 = new B();
obj1.j = 10;
obj.display(); // sum = i + j
```
- **Mẹo:** Đề cố tình đặt tên na ná `obj` và `obj1` để lừa mắt thí sinh tưởng `obj` có `i = 2, j = 10` → chọn nhầm `12`!
- Thực chất **`obj` và `obj1` là 2 vùng nhớ hoàn toàn độc lập**: `obj` chỉ gán `i = 2` (nên `obj.j` giữ giá trị mặc định `0`). Khi gọi `obj.display()`, kết quả là **`2, 0`** và tổng = **`2`**!

### Trick 4: Bẫy `Boxing` 2 biến riêng + toán tử `==` (`DotNET_GK` Câu 6 tr.25)
```csharp
double p = 4.5;
object o1 = p;
object o2 = p;
// o1.Equals(o2)  vs  o1 == o2
```
- **Mẹo:** Mỗi lần gán `object o = p;` là CLR thực hiện 1 lần **Boxing tạo 1 hộp mới trên Heap**. Vì vậy `o1` và `o2` trỏ tới **2 địa chỉ khác nhau trên Heap**:
  - `o1.Equals(o2)` so sánh **giá trị** bên trong → **`true`**.
  - `o1 == o2` (do cả 2 đều có kiểu biên dịch là `object`) so sánh **địa chỉ tham chiếu** → **`false`**!

### Trick 5: Bẫy `++x` vs `x++` và phép chia chuỗi phải-sang-trái (`DotNET_GK` Câu 18 tr.8, Câu 17 tr.19, `Exam_Q2` tr.29 Câu 15)
- **Nguyên tắc vàng 1:** `++b` / `--a` (**tiền tố**) = đổi giá trị **TRƯỚC**, lấy giá trị mới đưa vào biểu thức. `c--` / `a++` (**hậu tố**) = lấy giá trị cũ đưa vào biểu thức **TRƯỚC**, sau đó mới đổi giá trị biến.
  - Ví dụ trong `DotNET_GK` Câu 18 tr.8: `c = z.fun(++b * --a % 2)` rồi `d = z.fun(c-- + --a)` với `a=23, b=0` → `b=1, a=22 => fun(0)=0 => c=0`; tiếp `c--` đưa `0` vào cộng `--a` (`21`) = `21`, sau đó `c` thành `-1`! `d = fun(21) = 1`. In `c` (`-1`), `a++` (`21`), `d` (`1`) → **`-1211`**!
- **Nguyên tắc vàng 2:** Mọi toán tử gán (`=`, `+=`, `/=`, `*=`) kết hợp **TỪ PHẢI SANG TRÁI**:
  - `x /= c /= b;` với `x=8, b=16, c=64` → Tính `c /= b` trước (`c = 64 / 16 = 4`), rồi mới `x /= 4` (`x = 8 / 4 = 2`) → **`2 16 4`**!
- **Nguyên tắc vàng 3 (`while`):**
  - `var_x = 0; while (var_x++ < 5) Console.Write(var_x);` → Khi `var_x = 4`, so `4 < 5` đúng, `var_x` tăng thành **`5`** rồi mới in `5` → **`12345`**.
  - `var_x = 0; while (++var_x < 5) Console.Write(var_x);` → Khi `var_x = 4`, tăng thành `5` trước rồi mới so `5 < 5` sai → thoát ngay → **`1234`**.

### Trick 6: Bẫy "Điều kiện dừng đệ quy bất thường" (`DotNET_GK` Câu 22 tr.13)
- Đề cho hàm tên `fact(int n)` (nhìn giống giai thừa `n!`), nhưng dòng `if (n == 2) return 1;` bị sửa lại (giai thừa chuẩn là `2`, ở đây trả về **`1`**!).
- Do đó `fact(4) = 4 * fact(3) = 4 * 3 * fact(2) = 4 * 3 * 1` = **`12`** (đừng tính nhẩm theo phản xạ `4! = 24`!).

### Trick 7. Thời điểm thực thi finalizer
- Với `box b = new box(4, 5, 9);` rồi `Console.ReadKey();`, chương trình có thể kết thúc mà chưa in gì từ `~box()`. Phạm vi từ vựng của biến không bảo đảm đối tượng còn sống. Không dựa vào finalizer để dự đoán thời điểm in hoặc để đóng kết nối đúng lúc.

### Trick 8: Bẫy `Console.Write` (không xuống dòng) vs `WriteLine` (xuống dòng) & Mảng `ref int[]`
- `Console.Write(arr[i]);` không có khoảng trắng sẽ dính liền các số: `678910` (chứ không phải `6 7 8 9 10`).
- Tham số `ref int[] arr` trong `static void Func(ref int[] arr)` hoàn toàn hợp lệ về cú pháp (cho phép đổi cả mảng mới trỏ ra ngoài).

### Trick 9: Mẹo xử lý cặp phương án "ma" (`Another Answer` / `None of the mentioned` / `All of the above`)
- Trong đề `DotNET_GK.pdf` có rất nhiều câu xuất hiện phương án `Another Answer`: **đừng né nó mà cũng đừng chọn bừa nó!** Thực tế thống kê trong `DotNET_GK.pdf`:
  - Câu `Func(4, 1, 3, 2, 3)` cho đáp án `3.5 / 4.5 / 5 / Another Answer / 4` → `4` có sẵn (`E`).
  - Câu `while` / `for` lồng nhau (`Câu 21 tr.40`): `i` chạy `0..3` (nhưng `i > 1` thì `continue`), `j` chạy `0..2` → chỉ `i = 0, 1` in mỗi vòng 3 số `"1"` → `2 × 3 = 6` chữ số `"1"` = **`111111`**.
  - Chỉ chọn `Another Answer` khi bạn đã trace từng bước ra một con số chắc chắn mà 4 phương án kia không có.
- Với `All of the above`, hãy kiểm tra từng phương án. Chỉ cần một phát biểu sai là loại được lựa chọn này.

### Trick 10: Bẫy `struct` (Value Type) vs `class` (Reference Type)
- `employee q = new employee(); employee p = q;`: **`struct` là kiểu giá trị** (vị trí lưu phụ thuộc ngữ cảnh, không phải lúc nào cũng trên Stack), phép gán `p = q` **sao chép toàn bộ giá trị từng trường của `q` sang `p`** (`Elements of q will be copied into corresponding elements of p`), gán lại trường số của `p` không đổi trường tương ứng của `q`. Nếu trường chứa tham chiếu thì hai bản sao vẫn có thể cùng trỏ tới một đối tượng. Ngược lại với `class`, phép gán chỉ sao chép địa chỉ tham chiếu.
- Thành viên mặc định bên trong cả `class` lẫn `struct` đều là **`private`** (chỉ có mức độ truy cập mặc định của bản thân `class` khi không ghi modifier ở ngoài namespace là **`internal`**, còn thành viên `interface` mặc định là **`public`**!).

### Trick 11: Bẫy `Local Function` (`C# 7+`) & `Console.WriteLine(enumVar)`
- Hàm lồng bên trong `Main`: `p(); void p() { Console.Write("hi"); }` là **hợp lệ hoàn toàn** trong C# → in `hi`.
- Biến kiểu `enum letters { a, b, c }; letters var_l = letters.a; Console.WriteLine(var_l);` → `Console.WriteLine` gọi `.ToString()` trên `enum`, in ra **tên hằng `a`** (chứ không phải số `0`; muốn in `0` phải ép `(int)var_l`!).

### Trick 12: Mẹo giải nhanh câu Chọn Nhiều Đáp Án (`Multiple Choice`) EF Code First & ASP.NET MVC
- **Mẹo "Loại 1 câu phi lý":** Đa số câu chọn nhiều đáp án trong đề thi máy có 4 ý với tỷ lệ **3 đúng + 1 sai rõ ràng** (hoặc **2 đúng + 2 sai**). Đọc tìm nhanh **ý sai ngớ ngẩn** (ví dụ: *"dùng `AddSingleton` cho `DbContext`"*, *"xóa dữ liệu qua `HTTP GET`"*, *"`[Display]` tạo cột trong SQL Server"*, *"`Add-Migration` xóa sạch dữ liệu DB ngay lập tức"*, *"`@model` có thể khai báo 3 dòng trong 1 file `.cshtml`"*). Loại được 1–2 ý sai là chốt ngay tập đáp án còn lại!

---

## Phần 4 — Từ Điển Giải Mã Nhanh Tiếng Anh Chuyên Ngành .NET (Nhìn Từ Khóa → Chọn Đáp Án Trong 3 Giây)

### 4.1. Kiến trúc nền tảng `.NET`, `CLR`, `GC`, `GAC` & Kiểu dữ liệu C#

| Cụm từ khóa tiếng Anh trong đề | Chốt đáp án đúng ngay | Giải thích nhớ nhanh |
| :--- | :--- | :--- |
| *`CLR is the .NET equivalent of`* | **`Java Virtual Machine (JVM)`** | CLR thực thi mã trung gian CIL tương đương JVM chạy bytecode Java. |
| *`Managed code is the code that...`* | **`targets the services of the CLR`** | Code viết để chạy dưới sự quản lý của CLR (GC, JIT, Type Safety). |
| *`IL / MSIL stands for`* | **`Intermediate Language`** | Mã trung gian trước khi JIT biên dịch thành mã máy native. |
| *`Managed methods marked in MSIL`* | **`cil`** | Từ khóa `.method ... cil managed` trong MSIL. |
| *`NOT performed by Garbage Collector`* | **`Freeing stack`**, **`Closing DB connections / files`** | GC chỉ thu gom **Managed Heap**, KHÔNG quản lý Stack hay tự đóng DB/File (phải dùng `Dispose`/`using`). |
| *`Garbage collection includes ___ generations`* | **`three` (Gen 0, Gen 1, Gen 2)** | Cả 3 thế hệ đối tượng trên Managed Heap. |
| *`Special subfolder stores shared .NET component`* | **`GAC` (Global Assembly Cache)** | Lưu các **Shared Assemblies** dùng chung; quản lý bằng công cụ **`GacUtil.exe`**. |
| *`Assembly versioning prevent DLL Hell`* | **Specify name AND version** | Assembly ghi rõ Name + Version + PublicKeyToken trong Manifest. |
| *`Debug class is stripped out of release builds`* | **`Yes`** | Các lệnh `Debug.WriteLine` bị compiler bỏ khi build `Release` (khác `Trace`). |
| *`Integral type hold a value of any size`* | **`BigInteger`** | Nằm trong `System.Numerics`, không tràn giới hạn 64-bit như `long`. |
| *`Range -32,768 to 32,767`* | **`short` / `System.Int16`** | Số nguyên có dấu 16-bit (2 bytes). |
| *`Boxing` vs `Unboxing`* | **Boxing:** Value → Object (Managed Heap), **implicit**. **Unboxing:** Object → Value, **explicit `(int)o`**. | Ngược chiều nhau và chi phí hiệu năng cao khi lặp lớn. |
| *`var` vs `dynamic`* | **`var`**: xác định lúc **Compile time** (C# 3.0). **`dynamic`**: phân giải lúc **Runtime** nhờ **DLR** (C# 4.0, không hỗ trợ Extension Methods, hỗ trợ Duck Typing). | Lỗi của `var` bắt lúc Compile; lỗi của `dynamic` nổ lúc Runtime! |
| *`const` vs `readonly`* | **`const`**: compile-time. **`readonly`**: runtime-time (có thể gán trong constructor). | Đề hỏi gán runtime/tách khai báo & khởi tạo → `readonly`. |
| *`ref` vs `out` vs `params`* | **`ref`**: phải khởi tạo trước. **`out`**: dùng trả kết quả ra, bắt buộc gán trong hàm. **`params`**: truyền mảng độ dài tùy ý. | Nhớ: **O**utput = `out`. |
| *`Multidimensional` vs `Jagged`* | **Multidimensional (`[,]`) = Rectangular arrays**. **Jagged (`[][]`) = mảng của các mảng**. | Chữ bắt đầu bằng R (*Rectangular*) là `[,]`; *Jazzed* là tên bịa sai! |
| *`Console.ReadKey()` vs `Read()` vs `ReadLine()`* | **`ReadKey()`**: đọc ngay từng phím/phím chức năng khi vừa nhấn (*as they are pressed*). | `ReadLine()` đợi bấm Enter đọc cả chuỗi. |
| *`switch` can NOT be used on* | **`class`** (hoặc `float/double` ở câu cổ điển) | Chỉ dùng kiểu rời rạc `byte/short/int/long/char/string/enum`. |

### 4.2. OOP, Properties, Interface, Delegate, Event & Exception

| Cụm từ khóa tiếng Anh trong đề | Chốt đáp án đúng ngay | Giải thích nhớ nhanh |
| :--- | :--- | :--- |
| *`Root of the .NET type hierarchy`* | **`System.Object`** (`object`) | Mọi lớp/giá trị trong .NET đều kế thừa từ `System.Object`. |
| *`Default access modifier`* | Class (ngoài namespace) = **`internal`**; Thành viên class/struct = **`private`**; Thành viên interface = **`public`** | Cực hay ra thi phần *"by default"*! |
| *`Access limited to current assembly OR derived types`* | **`protected internal`** | Hợp của `protected` (lớp con) và `internal` (cùng assembly). |
| *`Same name, different parameter lists`* | **`Method Overloading`** | Đa hình tĩnh lúc Compile; ghi đè lớp cha = **`Overriding` (`virtual` + `override`)**. |
| *`Base class keyword while overriding`* | **`virtual`** (ở lớp cha) và **`override`** (ở lớp con) | Đọc kỹ câu hỏi hỏi **ở base class** (`virtual`) hay **ở derived class** (`override`)! |
| *`Refer base class constructor`* | **`base(...)`** | Còn tham chiếu chính đối tượng hiện tại là **`this`**. |
| *`Cannot be base class / prevent inheritance`* | **`sealed`** | Ngăn không cho lớp khác kế thừa. |
| *`Abstract class` vs `Interface`* | **`Abstract class`**: chứa cả abstract & non-abstract methods, có thể có biến/constructor. **`Interface`**: không cài đặt thân hàm (bản chuẩn), hỗ trợ *Explicit Interface Implementation* giải quyết xung đột tên khi đa kế thừa. | Lý do C# không hỗ trợ đa kế thừa lớp = **`Name collision`** (Kim cương). |
| *`Consistency and validity check when assigning field`* | **Property `set` accessor** | Đọc kỹ đề hỏi kiểm tra hợp lệ khi gán giá trị → dùng `set` của Property! |
| *`b.sum = 10 to fail` (Read-only property)* | **Declare property with only `get` accessor** | Chỉ có `get` = Read-only; chỉ có `set` = Write-only. |
| *`Pass custom data with an event`* | **Derive a custom class from `EventArgs`** | Đóng gói dữ liệu sự kiện vào lớp kế thừa `System.EventArgs`. |
| *`Pass method as argument / type-safe function pointer`* | **`Delegate`** | Đa điểm (*Multicast*): gọi được nhiều phương thức (`+=`), KHÔNG phải chỉ gọi được 1! |
| *`Point at which exception is thrown`* | **`Throw point`**; *Unreachable code* → **`Error`**; Multiple `catch` giống **`switch`** | Khối `finally` luôn chạy bất kể có lỗi hay không. |

### 4.3. Windows Forms, Common Dialogs & ADO.NET

| Cụm từ khóa tiếng Anh trong đề | Chốt đáp án đúng ngay | Giải thích nhớ nhanh |
| :--- | :--- | :--- |
| *`Encapsulates runtime operation of WinForms app`* | **`Application`** (`Application.Run(new Form1())`) | Còn **`Form`** là cửa sổ hiển thị giao diện. |
| *`WinForms app + log to console window`* | **WinForms project with Output Type = `Console Application`** | Chọn Output type thành Console sẽ hiện đồng thời cửa sổ Form và cửa sổ đen Console log! |
| *`Button clicked when user presses Esc / Enter`* | `Esc` = **`CancelButton`** · `Enter` = **`AcceptButton`** | Đọc kỹ đề hỏi phím `Esc` hay `Enter`! |
| *`Menu and sub-menus` vs `Shortcut menu` vs `Toolbar`* | Menu chính trên đầu = **`MenuStrip`** · Chuột phải = **`ContextMenuStrip`** · Thanh công cụ icon = **`ToolStrip`** | Tránh nhầm `MenuStrip` với `ContextMenuStrip`! |
| *`Prebuilt dialog to open file`* | **`OpenFileDialog`** | `FileDialog` là lớp cha trừu tượng không khởi tạo trực tiếp; `FileViewer` không tồn tại. |
| *`Text box combined with ListBox`* | **`ComboBox`** | Chỉ gõ/chọn 1 giá trị từ danh sách thả xuống. |
| *`Hierarchical view similar to file structure`* | **`TreeView`** | Cây thư mục phân cấp; còn bảng/danh sách icon nhiều cột là `ListView`. |
| *`Find index of selected item in ListBox`* | **`SelectedIndex`** | Nếu chưa chọn gì thì `SelectedIndex == -1`. |
| *`Toggle option on/off` vs `Mutually exclusive in group`* | Bật/tắt độc lập nhiều mục = **`CheckBox`** · Chỉ chọn 1 trong nhóm = **`RadioButton`** | Kiểm tra đúng chữ *"a particular option on or off"* vs *"only one choice"*. |
| *`Read-only text area providing information`* | **`Label`** | Không cho người dùng sửa trực tiếp bằng bàn phím. |
| *`Mouse event when user releases mouse button`* | **`MouseUp`** | Nhấn xuống = `MouseDown`; di chuột vào = `MouseEnter`; rời khỏi = `MouseLeave`. |
| *`Event before Form is displayed`* | **`Load`** | `Load` trước khi hiện Form; `Shown` sau khi Form hiện xong. |
| *`ADO.NET Disconnected class` vs `Connected`* | Disconnected = **`DataSet`** (lưu trong RAM nhiều bảng) · Connected chỉ đọc tiến = **`SqlDataReader`** | Cầu nối giữa DB và `DataSet` = **`SqlDataAdapter`** (`da.Fill(ds)`). |
| *`SqlCommand methods`* | **`ExecuteReader()`** (`SELECT` nhiều dòng) · **`ExecuteNonQuery()`** (`INSERT/UPDATE/DELETE`, trả số dòng) · **`ExecuteScalar()`** (`COUNT/SUM/MAX`, trả **`object`** ô đầu tiên) | Nhớ `ExecuteScalar()` trả về **`object`**, phải ép kiểu trước khi dùng! |
| *`Filter rows in DataView`* | **`RowFilter`** | Thuộc tính `dv.RowFilter = "Age > 20"`. |
| *`Connection string DB name & Auth`* | Tên DB = **`Initial Catalog`** (hoặc `Database`) · Windows Auth = **`Integrated Security=True`** · Trạng thái kết nối = **`State`** | Kết hợp dấu `\` trong `Admin\SQLEXPRESS`, KHÔNG dùng `/`. |
| *`DataSet.Clone()` vs `DataSet.Copy()`* | **`Clone()`**: chỉ chép cấu trúc **Schema & Constraints** (không dữ liệu) · **`Copy()`**: chép cả Schema + Dữ liệu | Rất hay hỏi phân biệt 2 hàm này! |

### 4.4. ASP.NET MVC & Entity Framework Code First (Trọng Tâm Thi Cuối Kỳ & Câu Nhiều Đáp Án)

1. **Routing & Controller → View:**
   - Mẫu `"{controller=Home}/{action=Index}/{id?}"`: URL `/`, `/Home`, `/Home/Index`, `/Home/Index/5` đều gọi **`HomeController.Index()`**.
   - Bỏ chữ `"Controller"` để tìm thư mục View: `StudentController` → `Views/Student/<Action>.cshtml` → fallback `Views/Shared/<Action>.cshtml`.
   - `return View("OtherView")` giữ nguyên URL cũ, **không** chạy hàm Action kia; `return RedirectToAction("OtherAction")` trả HTTP 302 đổi URL & chạy request mới từ đầu.
2. **4 Con đường truyền dữ liệu sang View:**
   - **`ViewData["Key"]`** (`object`, cần ép kiểu) và **`ViewBag.Key`** (`dynamic`, không cần ép kiểu) dùng **chung 1 bộ nhớ** (không phân biệt hoa/thường khóa) và **chết sạch (`null`) sau `RedirectToAction`**.
   - **`TempData["Key"]`** thường được đánh dấu xóa cuối yêu cầu đã đọc giá trị (`Keep()`/`Peek()` để giữ tiếp).
   - **`@model` (`m` thường)** khai báo kiểu ở đầu tệp `.cshtml` (tối đa **1 dòng** `@model` mỗi file, bật IntelliSense & kiểm lỗi lúc Build); **`@Model` (`M` hoa)** là đối tượng dữ liệu thật. Truyền `string` qua `View(str)` bị hiểu nhầm là tên View → phải ép `View((object)str)` hoặc ghi rõ `View("Index", str)`.
3. **Razor Layout, DI & Middleware Pipeline:**
   - `_Layout.cshtml` có đúng **1 lần `@RenderBody()`**, `_ViewStart.cshtml` chạy trước View con (View con ghi `@{ Layout = null; }` để ghi đè), `_ViewImports.cshtml` bật Tag Helpers (`asp-controller`, `asp-action`, `asp-for`).
   - Thứ tự middleware thường dùng: `UseExceptionHandler` → `UseStaticFiles` (`wwwroot/`) → **`UseRouting()`** → **`UseAuthentication()`** → **`UseAuthorization()`** → `MapControllerRoute()` → `app.Run()`.
   - Vòng đời DI: `AddTransient` (mới mỗi lần tiêm) — **`AddScoped`** (1 bản mỗi HTTP Request — mặc định của `AddDbContext`, tránh dùng đồng thời cùng một context) — `AddSingleton` (cấm tiêm `DbContext` vào `Singleton` để tránh lỗi *Captive Dependency*).
   - Bảo mật MVC: Chống **XSS** tự động qua `@expression` (tránh lạm dụng `@Html.Raw`); chống **CSRF** qua Form `method="post"` + `__RequestVerificationToken` + `[ValidateAntiForgeryToken]`; chống **Over-Posting** qua **`ViewModel`** hoặc `[Bind(...)]`.
4. **Entity Framework Core Code First:**
   - Thứ tự ưu tiên: **`Fluent API (OnModelCreating) > Data Annotations > Conventions`**.
   - **Schema Annotations** (`[Table]`, `[Column]`, `[Key]`, `[ForeignKey]`, `[Required]`, `[MaxLength]`, `[NotMapped]`, `[Timestamp]`) ảnh hưởng Migration; **UI Annotations** (`[Display]`, `[Compare]`, `[DataType]`, `[EmailAddress]`) KHÔNG sinh cột SQL.
   - `int FacultyId` (`NOT NULL`) → mặc định **`Cascade Delete`**; `int? FacultyId` (`NULL`) → tùy chọn; dùng `.OnDelete(DeleteBehavior.Restrict)` trong Fluent API để chặn xóa dây chuyền.
   - **Migrations:** `Add-Migration` chỉ sinh code C# `Up()/Down()` & `ModelSnapshot.cs` (**chưa đụng DB**); `Update-Database` mới chạy SQL và ghi bảng **`__EFMigrationsHistory`**. Quy tắc **`HasData(...)`**: bắt buộc truyền **Khóa chính tường minh khác 0** (`Id = 1`) và gán FK vô hướng (`FacultyId = 1`).
   - **Truy vấn & Hiệu năng:** 3 trạng thái sinh SQL khi `SaveChanges()` là **`Added` (`INSERT`), `Modified` (`UPDATE`), `Deleted` (`DELETE`)** (`Unchanged` & `Detached` không sinh SQL). Dùng **Eager Loading (`.Include` / `.ThenInclude`)** + **`.AsNoTracking()`** + **`IQueryable<T>`** cho màn hình danh sách `GET` (đặt điều kiện lọc trước khi chuyển sang LINQ to Objects. Gán vào `IEnumerable<T>` chưa tự tải toàn bộ dữ liệu, còn `ToList()` lưu các phần tử nhận được vào bộ nhớ).

---

## Phần 5 — Luyện tập trên DUTQuiz

Đăng nhập trước khi mở đề. Nếu chỉ còn ít thời gian, làm đề 40 câu rồi chọn chuyên đề có nhiều câu sai nhất.

| Bài luyện | Số câu | Mục tiêu |
| --- | ---: | --- |
| [10 chủ đề trọng tâm](https://pbl-du-an-cnpm.vercel.app/quiz/play/e1000000-0000-4000-9000-000000000104?mode=practice) | 40 | Tự kiểm tra bốn câu mỗi chủ đề |
| [Cơ bản](https://pbl-du-an-cnpm.vercel.app/quiz/play/e1000000-0000-4000-9000-000000000102?mode=practice) | 150 | Ôn từ khóa và API |
| [Chọn nhiều đáp án](https://pbl-du-an-cnpm.vercel.app/quiz/play/e1000000-0000-4000-9000-000000000101?mode=practice) | 55 | Đánh giá từng phát biểu độc lập |
| [EF và ASP.NET MVC](https://pbl-du-an-cnpm.vercel.app/quiz/play/b1a62718-83b1-45eb-8565-5a955d00779d?mode=practice) | 152 | Ôn mô hình dữ liệu và ứng dụng web |
| [Nâng cao](https://pbl-du-an-cnpm.vercel.app/quiz/play/e1000000-0000-4000-9000-000000000103?mode=practice) | 109 | Đọc mã và phân tích tình huống |
| [Trọn bộ NET1–NET6](https://pbl-du-an-cnpm.vercel.app/quiz/play/eae9ec15-ba84-44bc-b234-4353b361a3c1?mode=practice) | 430 | Tổng ôn cả sáu chương |

Các đề thành phần dùng lại câu trong bộ 430 câu. Xem thêm [Bài giảng MVC và Code First](BAI_GIANG_CHI_TIET_MVC_CODE_FIRST.md).
