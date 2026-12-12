// Chuyên đề NET5: Entity Framework & EF Code First Chuyên sâu (64 câu: 17 Hard, 24 Medium, 23 Easy)
module.exports = [
  // ==================== HARD (17 câu) ====================
  {
    difficulty: 'hard',
    difficultyRating: 1690,
    questionText: [
      'Cho hai đoạn mã truy vấn Entity Framework trông rất giống nhau nhưng khác nhau ở kiểu biến trung gian:',
      '```csharp',
      '// Cách 1:',
      'IQueryable<Student> q1 = db.Students;',
      'var res1 = q1.Where(s => s.Gpa >= 3.6).Take(5).ToList();',
      '',
      '// Cách 2:',
      'IEnumerable<Student> q2 = db.Students;',
      'var res2 = q2.Where(s => s.Gpa >= 3.6).Take(5).ToList();',
      '```',
      'Nếu bảng `Students` dưới SQL Server có `1.000.000` bản ghi, sự khác biệt thực thi giữa Cách 1 và Cách 2 là gì?'
    ].join('\n'),
    options: [
      'Cách 1 (`IQueryable<T>`) dịch sang SQL `SELECT TOP(5) ... WHERE` chạy trên SQL Server; còn Cách 2 (`IEnumerable<T>`) kéo hết 1 triệu dòng về RAM rồi mới lọc.',
      'Cách 2 (`IEnumerable<T>`) nhanh hơn vì bỏ qua bộ dịch cây biểu thức SQL và chỉ tải đúng 5 bản ghi từ SQL Server về bộ nhớ.',
      'Cả Cách 1 và Cách 2 đều sinh ra câu lệnh SQL `SELECT TOP(5) ... WHERE Gpa >= 3.6` hoàn toàn giống hệt nhau trên SQL Server.',
      'Cách 1 bị lỗi biên dịch vì `DbSet<Student>` chỉ cài đặt giao diện `IEnumerable<Student>` chứ không cài đặt `IQueryable<Student>`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc sống còn trong Entity Framework (`IQueryable<T>` vs `IEnumerable<T>`):',
      '- **`IQueryable<T>`** (trong `System.Linq.Queryable`): nhận tham số kiểu **`Expression<Func<T, bool>>` (Cây biểu thức)**. EF Provider phân tích cây biểu thức để dịch toàn bộ `.Where(...)` và `.Take(5)` thành câu SQL tối ưu chạy dưới **Database Server**!',
      '- **`IEnumerable<T>`** (trong `System.Linq.Enumerable`): nhận tham số kiểu **`Func<T, bool>` (Con trỏ hàm IL chạy trên RAM)**. Ngay khi gán `DbSet<Student>` vào biến kiểu tĩnh `IEnumerable<Student> q2`, lời gọi `q2.Where(...)` bị ràng buộc sang `Enumerable.Where` (LINQ to Objects), khiến EF phát lệnh **`SELECT * FROM Students`** kéo sạch 1 triệu dòng về RAM máy chủ Web rồi mới lọc!',
      '✅ Giải thích đáp án đúng: Luôn giữ truy vấn ở dạng **`IQueryable<T>`** (hoặc `var`) cho tới hết mọi bước `Where`, `OrderBy`, `Select`, `Skip`, `Take` rồi cuối cùng mới gọi `.ToList()` / `.ToListAsync()`!',
      '⚠️ Bẫy tương tự: Gọi `.ToList()` quá sớm ở giữa chuỗi (`db.Students.ToList().Where(...)`) cũng gây ra thảm họa kéo toàn bộ bảng về RAM y hệt Cách 2!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1680,
    questionText: [
      'Cho đoạn mã sử dụng truy vấn chỉ đọc `.AsNoTracking()` trong Entity Framework Core:',
      '```csharp',
      'var student = db.Students.AsNoTracking().First(s => s.Id == 10);',
      'student.FullName = "Nguyễn Văn Mới";',
      'int affected = db.SaveChanges();',
      'Console.WriteLine($"{db.Entry(student).State} - {affected}");',
      '```',
      'Kết quả xuất ra màn hình và dữ liệu trong cơ sở dữ liệu sau khi chạy đoạn mã trên là gì?'
    ].join('\n'),
    options: [
      'In ra `Detached - 0` và tên sinh viên dưới CSDL KHÔNG được cập nhật vì thực thể `AsNoTracking()` không được theo dõi.',
      'In ra `Modified - 1` và tên sinh viên dưới cơ sở dữ liệu được cập nhật thành `"Nguyễn Văn Mới"` bình thường.',
      'In ra `Unchanged - 0` nhưng cơ sở dữ liệu vẫn tự động chạy câu lệnh `UPDATE` ngầm định.',
      'Ném ngoại lệ `InvalidOperationException` ngay tại dòng gán `student.FullName = "Nguyễn Văn Mới"`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi về **`.AsNoTracking()`**:',
      '- Mặc định khi truy vấn thực thể từ `DbContext`, EF lưu bản chụp giá trị gốc (snapshot) vào **`ChangeTracker`** để theo dõi thay đổi.',
      '- Khi gắn **`.AsNoTracking()`**, EF bỏ qua hoàn toàn việc tạo snapshot trong `ChangeTracker` giúp truy vấn danh sách chỉ đọc nhanh hơn rõ rệt và tiết kiệm RAM, nhưng thực thể trả về mang trạng thái **`EntityState.Detached`** (tách rời khỏi Context)!',
      '✅ Giải thích từng bước chạy code:',
      '- Vì `student` có trạng thái `Detached`, việc sửa `student.FullName` trên RAM không được `ChangeTracker` ghi nhận.',
      '- Khi gọi `db.SaveChanges()`, không có thực thể nào ở trạng thái `Added`/`Modified`/`Deleted` nên EF không sinh câu lệnh SQL nào, trả về `affected = 0`. In ra **`Detached - 0`**.',
      '⚠️ Mẹo thực chiến: Nếu đã nạp `AsNoTracking()` (hoặc nhận đối tượng từ Form MVC gửi lên) mà muốn lưu cập nhật, bạn phải chủ động báo cho Context bằng **`db.Students.Update(student);`** (hoặc `db.Attach(student)` rồi đánh dấu `IsModified = true`) trước khi gọi `SaveChanges()`!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1670,
    questionText: [
      'Trong dự án Entity Framework Code First, khi đồng thời cấu hình độ dài tối đa của cột `CourseCode` ở cả 3 nơi khác nhau:',
      '1) Theo quy ước mặc định (Conventions): kiểu `string` ánh xạ thành `nvarchar(max)`.',
      '2) Trên lớp Entity dùng Data Annotations: `[MaxLength(20)] public string CourseCode { get; set; }`.',
      '3) Trong `OnModelCreating` dùng Fluent API: `modelBuilder.Entity<Course>().Property(c => c.CourseCode).HasMaxLength(10);`.',
      'Khi chạy `Add-Migration` và `Update-Database`, cột `CourseCode` dưới SQL Server sẽ được tạo với kích thước bao nhiêu?'
    ].join('\n'),
    options: [
      'Tạo cột `nvarchar(10)` vì thứ tự độ ưu tiên cấu hình trong EF Code First luôn là: **Fluent API > Data Annotations > Conventions**.',
      'Tạo cột `nvarchar(20)` vì Data Annotations viết trực tiếp trên thuộc tính của lớp nên luôn ghi đè Fluent API.',
      'Tạo cột `nvarchar(max)` vì quy ước mặc định Conventions không bao giờ bị thay đổi bởi cấu hình lập trình viên.',
      'Báo lỗi xung đột cấu hình khi chạy `Add-Migration` vì EF cấm dùng cả Data Annotations lẫn Fluent API trên cùng một thuộc tính.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc vàng của **EF Code First Configuration Precedence** (Thứ tự ưu tiên từ thấp đến cao):',
      '1. **Conventions (Quy ước ngầm định — thấp nhất)**: EF tự suy luận từ tên và kiểu thuộc tính.',
      '2. **Data Annotations (Thuộc tính đánh dấu — trung bình)**: ghi đè lên Conventions ngay trên lớp POCO.',
      '3. **Fluent API (`OnModelCreating` — CAO NHẤT)**: ghi đè lên cả Conventions LẪN Data Annotations mà không làm bẩn lớp Entity Domain bằng các attribute hạ tầng CSDL!',
      '✅ Giải thích đáp án đúng: Fluent API `.HasMaxLength(10)` có quyền tối cao nên ghi đè `[MaxLength(20)]`, sinh ra cột **`nvarchar(10)`** trong tệp Migration.',
      '⚠️ Ngoài ra chỉ Fluent API mới làm được nhiều cấu hình nâng cao: ví dụ `OnDelete(DeleteBehavior.Restrict)`, Global Query Filters `HasQueryFilter(...)`, Value Conversions, cấu hình bảng trung gian phức tạp hoặc khóa chính phức hợp trong EF6!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1660,
    questionText: [
      'Cho hai lớp Entity `Author` và `AuthorBiography` có mối quan hệ **Một - Một (One-to-One)** trong EF Core Code First:',
      '```csharp',
      'public class Author {',
      '    public int Id { get; set; }',
      '    public string Name { get; set; }',
      '    public AuthorBiography Biography { get; set; }',
      '}',
      'public class AuthorBiography {',
      '    public int Id { get; set; }',
      '    public string Summary { get; set; }',
      '    public int AuthorRefKey { get; set; }',
      '    public Author Author { get; set; }',
      '}',
      '```',
      'Vì tên khóa ngoại `AuthorRefKey` không theo quy ước mặc định, đoạn cấu hình Fluent API nào trong `OnModelCreating` thiết lập ĐÚNG quan hệ 1–1 với `Author` là thực thể chính (Principal) và `AuthorBiography` là thực thể phụ thuộc (Dependent)?'
    ].join('\n'),
    options: [
      '`modelBuilder.Entity<Author>().HasOne(a => a.Biography).WithOne(b => b.Author).HasForeignKey<AuthorBiography>(b => b.AuthorRefKey);`',
      '`modelBuilder.Entity<Author>().HasOne(a => a.Biography).WithMany(b => b.Author).HasForeignKey(b => b.AuthorRefKey);`',
      '`modelBuilder.Entity<Author>().HasOne(a => a.Biography).WithOne(b => b.Author).HasForeignKey(b => b.AuthorRefKey);` (bỏ trống tham số kiểu Generic trên `HasForeignKey`).',
      '`modelBuilder.Entity<Author>().HasMany(a => a.Biography).WithMany(b => b.Author);`'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi về **Quan hệ 1–1 (`HasOne().WithOne()`)** trong EF Core Code First:',
      '- Trong quan hệ `1–N`, bên "Nhiều" luôn mặc nhiên là bảng phụ thuộc giữ khóa ngoại. Nhưng trong quan hệ **`1–1`**, cả hai đầu đều là tham chiếu đơn nên EF **bắt buộc bạn phải chỉ định tường minh kiểu thực thể nào là bảng phụ thuộc (Dependent Entity) giữ cột khóa ngoại**!',
      '✅ Giải thích đáp án đúng: Trong `.HasOne(a => a.Biography).WithOne(b => b.Author).HasForeignKey<AuthorBiography>(b => b.AuthorRefKey);`, tham số kiểu Generic **`<AuthorBiography>`** trong `HasForeignKey<AuthorBiography>(...)` là bắt buộc để trình biên dịch biết `b` thuộc lớp `AuthorBiography` (đồng thời EF sẽ tự tạo thêm một `UNIQUE INDEX` trên cột `AuthorRefKey` dưới SQL Server để đảm bảo tính 1–1!).',
      '⚠️ Bẫy cú pháp thực tế: Nếu quên viết `<AuthorBiography>` ở `HasForeignKey(...)` trong cấu hình `HasOne().WithOne()`, trình biên dịch C# sẽ báo lỗi không suy luận được kiểu Lambda ngay lập tức!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1650,
    questionText: [
      'Cho bài toán "Vấn đề truy vấn N + 1" (**N+1 Queries Problem**) kinh điển khi bật Lazy Loading trong Entity Framework:',
      '```csharp',
      '// Giả sử có 50 Khoa (Faculties) trong CSDL và đã bật Lazy Loading:',
      'var faculties = db.Faculties.ToList();',
      'foreach (var f in faculties) {',
      '    Console.WriteLine($"{f.Name}: {f.Students.Count} sinh viên");',
      '}',
      '```',
      'Tổng cộng có bao nhiêu câu lệnh SQL bị gửi xuống cơ sở dữ liệu khi chạy đoạn mã trên, và cách tối ưu chuẩn xác nhất để giảm về đúng 1 câu lệnh SQL duy nhất là gì?'
    ].join('\n'),
    options: [
      'Phát sinh **`51` câu SQL** (`1` câu lấy 50 Khoa + `50` câu con trong vòng lặp); khắc phục bằng `.Include(f => f.Students)` hoặc `.Select(...)` đếm trực tiếp.',
      'Chỉ có đúng `1` câu lệnh SQL duy nhất vì Lazy Loading tự động đoán trước vòng lặp `foreach` để gộp `JOIN` ngay từ dòng đầu tiên.',
      'Có `0` câu lệnh SQL nào chạy trong vòng lặp và `f.Students.Count` luôn in ra số `0` khi đã bật Lazy Loading với từ khóa `virtual`.',
      'Có `2500` câu lệnh SQL bị gửi xuống và cách duy nhất để sửa là xóa khóa ngoại giữa bảng `Students` và bảng `Faculties`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (**N+1 Query Problem** — sát thủ hiệu năng số 1 khi dùng ORM):',
      '- Dòng `db.Faculties.ToList()` gửi **`1` câu SQL** lấy `N = 50` dòng Khoa (chưa nạp `Students`).',
      '- Trong vòng lặp `foreach` chạy `50` lần, mỗi lần truy cập thuộc tính `virtual f.Students`, Proxy của Lazy Loading lại âm thầm mở truy vấn gửi thêm **`1` câu SQL** `SELECT * FROM Students WHERE FacultyId = @p0` → phát sinh thêm **`50` câu SQL** nữa! Tổng cộng: **`1 + 50 = 51` câu SQL** (N + 1)!',
      '✅ Giải thích đáp án đúng:',
      '- Cách 1 (cần lấy danh sách thực thể con): Dùng **Eager Loading** `db.Faculties.Include(f => f.Students).ToList()` → gộp `LEFT JOIN` thành 1 lần truy vấn.',
      '- Cách 2 (chỉ cần tên khoa và con số đếm như ví dụ trên — tối ưu nhất!): Dùng **Projection** `db.Faculties.Select(f => new { f.Name, StudentCount = f.Students.Count() }).ToList()` → SQL Server đếm ngay bằng subquery chỉ trả về 2 cột nhẹ tênh mà không phải kéo hàng nghìn bản ghi sinh viên qua mạng!',
      '⚠️ Cảnh báo thứ hai của Lazy Loading: Nếu truyền thực thể có Lazy Loading ra khỏi phạm vi `using (var db = ...)` hoặc trả thẳng Entity ra `Json(faculties)` trong Web API/MVC, nó sẽ gây lỗi **`ObjectDisposedException`** hoặc **lỗi vòng lặp JSON vô tận (`Self referencing loop`)**!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1640,
    questionText: [
      'Trong hệ thống quản lý giải bóng đá dùng EF Code First, lớp `Match` (Trận đấu) có **hai mối quan hệ khóa ngoại độc lập cùng trỏ tới một lớp `Team` (Đội bóng)** là Đội chủ nhà (`HomeTeam`) và Đội khách (`GuestTeam`):',
      '```csharp',
      'public class Team {',
      '    public int Id { get; set; }',
      '    public string Name { get; set; }',
      '    public ICollection<Match> HomeMatches { get; set; }',
      '    public ICollection<Match> GuestMatches { get; set; }',
      '}',
      '```',
      'Nếu không cấu hình thêm, Code First Conventions không thể tự đoán tập nào ghép với khóa nào và SQL Server còn báo lỗi *"may cause cycles or multiple cascade paths"*. Giải pháp chuẩn xác trong Code First là gì?'
    ].join('\n'),
    options: [
      'Gắn `[InverseProperty("HomeTeam")]` và `[InverseProperty("GuestTeam")]` để ghép đúng cặp, đồng thời đặt `.OnDelete(DeleteBehavior.Restrict)` trong Fluent API.',
      'Đổi kiểu khóa chính `Id` của lớp `Team` sang `double` để EF tự động phân biệt hai nhánh quan hệ mà không cần cấu hình.',
      'Dùng thuộc tính `[NotMapped]` đặt lên cả hai khóa ngoại `HomeTeamId` và `GuestTeamId` để EF vẫn lưu được mã đội bóng xuống bảng `Matches`.',
      'EF Code First hoàn toàn không cho phép một bảng có hai khóa ngoại cùng tham chiếu tới một bảng cha nên bắt buộc phải nhân bản ra hai bảng `HomeTeams` và `GuestTeams`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Hai vấn đề thực chiến kinh điển trong đồ án .NET Code First trên SQL Server):',
      '1. **Ghép cặp nhiều quan hệ giữa cùng 2 Entity**: Khi `Team` có 2 collection cùng kiểu `ICollection<Match>`, quy ước ngầm định bị mơ hồ. Data Annotation **`[InverseProperty("HomeTeam")]`** (hoặc Fluent API `.HasOne(m => m.HomeTeam).WithMany(t => t.HomeMatches).HasForeignKey(m => m.HomeTeamId)`) chỉ rõ đầu điều hướng đối ứng!',
      '2. **Lỗi Multiple Cascade Paths trên SQL Server**: Vì `HomeTeamId` và `GuestTeamId` đều là `int` (non-nullable), mặc định EF bật `ON DELETE CASCADE` cho cả 2 nhánh cùng trỏ về `Teams` — SQL Server từ chối tạo khóa ngoại thứ hai! Khắc phục chuẩn là tắt Cascade Delete bằng **`.OnDelete(DeleteBehavior.Restrict)`** (hoặc `DeleteBehavior.NoAction` / `ClientSetNull`) trong `OnModelCreating`.',
      '✅ Giải thích đáp án đúng: Giải quyết trọn vẹn cả lỗi ánh xạ mô hình của EF lẫn lỗi ràng buộc `multiple cascade paths` của SQL Server!',
      '⚠️ Ghi nhớ cho đồ án PBL/Đồ án môn học: Bất cứ khi nào gặp lỗi SQL Server `Error 1785: Introducing FOREIGN KEY constraint ... may cause cycles or multiple cascade paths`, hãy mở ngay `OnModelCreating` và thêm `.OnDelete(DeleteBehavior.Restrict)`!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1630,
    questionText: 'So sánh hành vi truy xuất giữa hai phương thức `db.Students.Find(id)` và `db.Students.FirstOrDefault(s => s.Id == id)` trên `DbSet<Student>` trong Entity Framework khi thực thể có khóa chính `id = 5` ĐÃ được nạp và đang nằm sẵn trong `ChangeTracker` của cùng phiên `DbContext` đó?',
    options: [
      '`Find(5)` kiểm tra bộ đệm `ChangeTracker` trên RAM trước khi xuống DB, trong khi `FirstOrDefault(s => s.Id == 5)` luôn gửi truy vấn `SELECT` xuống CSDL.',
      '`FirstOrDefault(s => s.Id == 5)` tìm trong RAM trước mà không xuống cơ sở dữ liệu, còn `db.Students.Find(5)` luôn bỏ qua RAM để truy vấn lại SQL Server.',
      '`db.Students.Find(5)` hỗ trợ nối kèm `.Include(s => s.Faculty)` ngay phía trước `.Find(5)`, còn `FirstOrDefault` thì không thể dùng với `.Include()`.',
      '`db.Students.Find(5)` ném ngoại lệ `KeyNotFoundException` nếu không tìm thấy bản ghi có `id = 5` dưới cơ sở dữ liệu.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Điểm độc đáo của **`DbSet<T>.Find(params object[] keyValues)`**):',
      '- **`Find(key)`**: tìm theo **Khóa chính** (hỗ trợ cả khóa chính phức hợp nhiều cột như `db.Enrollments.Find(studentId, courseId)`!). Đặc biệt, nó **tra cứu trong bộ nhớ `ChangeTracker` cục bộ (bao gồm cả thực thể vừa `Add` chưa `SaveChanges`) TRƯỚC**; chỉ khi không có trong RAM nó mới gửi câu SQL xuống DB, và nếu DB cũng không có thì trả về `null`.',
      '- **`FirstOrDefault(x => x.Id == key)`**: là phương thức mở rộng LINQ trên `IQueryable<T>` nên **luôn luôn dịch và gửi câu SQL xuống Database**!',
      '✅ Giải thích đáp án đúng: `Find()` ưu tiên cache cục bộ của `ChangeTracker` tránh truy vấn thừa xuống DB.',
      '⚠️ Hạn chế của `Find()` cần nhớ: Vì `Find()` là phương thức trực tiếp của lớp `DbSet<T>` (không có trên `IQueryable<T>` trả về từ `.Include()` hay `.AsNoTracking()`), nên khi bạn cần **Eager Loading `.Include(...)`** hoặc **`.AsNoTracking()`**, bạn phải chuyển sang dùng **`FirstOrDefault(s => s.Id == id)`**!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1620,
    questionText: 'Trong một ứng dụng Web ASP.NET MVC (mô hình HTTP không trạng thái - Disconnected Scenario), khi Action `[HttpPost] Edit(Student student)` nhận một đối tượng `student` do Model Binder tạo mới tinh từ Form gửi lên (chưa từng được `DbContext` của request hiện tại truy vấn), chuyện gì xảy ra trong `ChangeTracker` khi bạn gọi `db.Students.Update(student);` và `db.SaveChanges();`?',
    options: [
      '`Update(student)` đính kèm `student` vào `ChangeTracker` với trạng thái **`EntityState.Modified`**, để `SaveChanges()` sinh câu lệnh SQL `UPDATE` theo `Id`.',
      '`db.Students.Update(student)` luôn tự động gửi câu lệnh SQL xuống CSDL ngay tại dòng gọi `Update()` mà không cần đợi tới dòng `db.SaveChanges()`.',
      'Vì `student` là đối tượng mới do Model Binder khởi tạo, `db.Students.Update(student)` luôn bỏ qua `Id` và sinh câu lệnh `INSERT` tạo thêm một sinh viên trùng lặp mới.',
      '`db.Students.Update(student)` đặt trạng thái thực thể về `EntityState.Detached` nên `SaveChanges()` sẽ không thực hiện bất kỳ thao tác nào.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi (Cập nhật thực thể trong môi trường Web MVC ngắt kết nối):',
      '- Mỗi HTTP Request trong ASP.NET MVC khởi tạo một `DbContext` mới tinh. Đối tượng `student` nhận ở tham số Action `[HttpPost]` ban đầu có trạng thái `Detached`.',
      '- Khi gọi **`db.Students.Update(student)`** (trong EF Core) hoặc **`db.Entry(student).State = EntityState.Modified;`** (trong cả EF6 & EF Core), thực thể có khóa chính khác mặc định được gắn vào `ChangeTracker` ở trạng thái **`EntityState.Modified`**.',
      '- Chỉ tới khi gọi **`db.SaveChanges()`**, câu lệnh SQL `UPDATE Students SET ... WHERE Id = @p0` mới thực sự được gửi xuống Database!',
      '✅ Giải thích đáp án đúng: Phân biệt rõ hai bước: `Update()` chỉ đổi trạng thái trong `ChangeTracker` sang `Modified` (trong RAM), còn `SaveChanges()` mới phát lệnh SQL!',
      '⚠️ Lưu ý bảo mật thực chiến (Chống Over-posting): Cách `db.Update(student)` sẽ ghi đè TẤT CẢ các cột của bảng (nếu Form thiếu ô ẩn cho cột `CreatedAt` thì cột đó dễ bị đè về `01/01/0001`!). Trong thực tế an toàn hơn là truy vấn `var entity = await db.Students.FindAsync(vm.Id);`, chỉ gán đúng các trường cho phép sửa từ `ViewModel` sang `entity`, rồi gọi `await db.SaveChangesAsync();`!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1610,
    questionText: 'Để kiểm soát xung đột cập nhật đồng thời lạc quan (Optimistic Concurrency Control — ngăn tình huống hai nhân viên cùng mở sửa một sản phẩm và người lưu sau vô tình ghi đè làm mất thay đổi của người lưu trước) trong EF Code First, kỹ thuật cấu hình nào được sử dụng và ngoại lệ nào sẽ được ném ra khi phát hiện xung đột?',
    options: [
      'Khai báo thuộc tính `byte[] RowVersion` gắn **`[Timestamp]`** (hoặc `[ConcurrencyCheck]`); khi có xung đột ghi đè, `SaveChanges()` ném **`DbUpdateConcurrencyException`**.',
      'Gắn thuộc tính `[NotMapped]` lên khóa chính `Id`; khi có hai người cùng sửa, EF sẽ tự động xóa cả hai bản ghi mà không ném bất kỳ ngoại lệ nào.',
      'Đặt `DbContext` thành dịch vụ `AddSingleton` dùng chung cho mọi người dùng trên toàn máy chủ web để tránh xung đột cập nhật.',
      'EF Code First luôn tự động khóa cứng toàn bộ bảng (`TABLOCKX`) từ lúc người dùng mở trang HTML cho tới khi tắt trình duyệt.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (**Optimistic Concurrency** trong Entity Framework):',
      '- EF mặc định không giữ khóa CSDL khi người dùng đang xem form trên trình duyệt. Khi gắn **`[Timestamp]`** trên thuộc tính `byte[] RowVersion` (hoặc `.IsRowVersion()`), SQL Server tạo cột kiểu `rowversion` tự động đổi mã nhị phân mỗi khi dòng bị `UPDATE`.',
      '- Khi gọi `SaveChanges()`, EF tự động chèn thêm điều kiện vào mệnh đề `WHERE` của câu SQL: `UPDATE Products SET Price = @p0 WHERE Id = @p1 AND RowVersion = @Original_RowVersion`.',
      '- Nếu người khác đã lưu trước làm `RowVersion` dưới DB đổi khác, câu `UPDATE` trả về **`0 rows affected`** → EF lập tức phát hiện xung đột và ném ngoại lệ **`DbUpdateConcurrencyException`** để bạn bắt `try-catch` thông báo cho người dùng!',
      '✅ Giải thích đáp án đúng: Tổ hợp `[Timestamp]` / `[ConcurrencyCheck]` + mệnh đề `WHERE` kiểm tra giá trị gốc + ngoại lệ **`DbUpdateConcurrencyException`** là chuẩn mực chính thức của EF.',
      '⚠️ Phân biệt ngoại lệ EF: Vi phạm khóa ngoại / trùng Unique Index dưới DB ném `DbUpdateException` (lớp cha), còn xung đột đồng thời `0 rows affected` ném lớp con chuyên biệt **`DbUpdateConcurrencyException`**!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1600,
    questionText: [
      'Cho mô hình quan hệ Nhiều - Nhiều có thuộc tính phụ trên bảng liên kết (ví dụ Sinh viên đăng ký Học phần cần lưu thêm cột `Grade` - Điểm số và `RegisteredAt` - Ngày đăng ký) trong EF Code First:',
      '```csharp',
      'public class Enrollment {',
      '    public int StudentId { get; set; }',
      '    public Student Student { get; set; }',
      '    public int CourseId { get; set; }',
      '    public Course Course { get; set; }',
      '    public decimal? Grade { get; set; }',
      '}',
      '```',
      'Cấu hình Fluent API nào trong `OnModelCreating` định nghĩa ĐÚNG **Khóa chính phức hợp (Composite Primary Key)** gồm hai cột `(StudentId, CourseId)` cho bảng `Enrollment`?'
    ].join('\n'),
    options: [
      '`modelBuilder.Entity<Enrollment>().HasKey(e => new { e.StudentId, e.CourseId });` (sử dụng kiểu ẩn danh `new { ... }` chứa các thuộc tính thành phần khóa trong `HasKey`).',
      '`modelBuilder.Entity<Enrollment>().HasKey(e => e.StudentId && e.CourseId);` (sử dụng toán tử logic `&&` giữa hai số nguyên).',
      '`modelBuilder.Entity<Enrollment>().HasKey(e => e.StudentId).HasKey(e => e.CourseId);` (gọi `HasKey` hai lần liên tiếp sẽ làm lần gọi sau ghi đè mất khóa đầu!).',
      'Không cần cấu hình gì vì Code First Conventions tự động ghép mọi thuộc tính kiểu `int` trong lớp thành khóa chính phức hợp.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi về **Composite Primary Key (Khóa chính phức hợp)** trong EF Code First:',
      '- Code First Conventions **chỉ tự nhận diện khóa chính đơn** có tên `Id` hoặc `<ClassName>Id` (ở đây lớp `Enrollment` không có `Id` hay `EnrollmentId` nên nếu không cấu hình, EF sẽ báo lỗi *"The entity type \'Enrollment\' requires a primary key to be defined"*!).',
      '- Trong Fluent API (hoạt động đồng nhất trên cả **EF6** lẫn **EF Core**), khóa chính nhiều cột luôn được định nghĩa bằng cách trả về một **Anonymous Type** trong **`HasKey`**: **`modelBuilder.Entity<Enrollment>().HasKey(e => new { e.StudentId, e.CourseId });`**!',
      '✅ Giải thích đáp án đúng: Cú pháp `HasKey(e => new { e.StudentId, e.CourseId })` vừa tạo `PRIMARY KEY (StudentId, CourseId)` vừa đảm bảo mỗi sinh viên không thể đăng ký trùng cùng một học phần 2 lần.',
      '⚠️ Cập nhật thêm về EF Core 7.0+: Trong EF6 và EF Core <= 6, Composite Key bắt buộc 100% phải dùng Fluent API (vì đặt hai `[Key]` mà thiếu `[Column(Order = ...)]` hoặc trên EF Core < 7 bị cấm); từ EF Core 7.0+ Microsoft bổ sung thêm attribute cấp lớp `[PrimaryKey(nameof(StudentId), nameof(CourseId))]`, nhưng Fluent API `HasKey(e => new { ... })` vẫn là cách chuẩn phổ quát nhất!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1590,
    questionText: 'Khi sử dụng tính năng nạp dữ liệu khởi tạo ban đầu **Data Seeding** trong `OnModelCreating` của EF Core bằng phương thức `modelBuilder.Entity<Role>().HasData(new Role { ... });`, quy tắc bắt buộc nào phải tuân thủ khác với việc gọi `db.Roles.Add(...)` lúc chạy ứng dụng?',
    options: [
      'Bắt buộc phải gán **giá trị Khóa chính tường minh** (ví dụ `new Role { Id = 1, Name = "Admin" }`), kể cả khi cột `Id` là cột tự tăng `IDENTITY`, để hệ thống Migration định danh được bản ghi qua các lần cập nhật lược đồ.',
      'Bắt buộc phải bỏ trống hoặc gán `Id = 0` cho mọi đối tượng trong `HasData(...)` vì SQL Server không bao giờ cho phép chèn giá trị cố định vào cột `IDENTITY`.',
      '`HasData(...)` tự động chạy lại mỗi khi người dùng nhấn F5 tải lại trang web mà không cần tạo hay chạy lệnh `Add-Migration` / `Update-Database`.',
      '`HasData(...)` cho phép khởi tạo trực tiếp cả đồ thị đối tượng lồng nhau qua Navigation Property (`new Faculty { Name = "CNTT", Students = new List<Student> { ... } }`) mà không cần điền khóa ngoại.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi của **`HasData(...)` (Model Seed Data trong EF Core Migrations)**:',
      '- Dữ liệu khai báo trong `HasData` được nướng thẳng vào tệp **Migration** (EF tự động bọc lệnh `SET IDENTITY_INSERT [Roles] ON ... OFF` trên SQL Server!).',
      '- Vì qua các bản Migration tiếp theo EF cần so sánh biết bản ghi Seed nào là thêm mới, bản ghi nào là sửa tên hay xóa đi, bạn **BẮT BUỘC phải truyền giá trị Primary Key cố định tường minh (`Id = 1`, `Id = 2`...)** — nếu để `Id = 0`, lệnh `Add-Migration` sẽ báo lỗi ngay lập tức!',
      '- Ngoài ra trong `HasData`, các thực thể con liên kết phải gán qua **giá trị cột Foreign Key tường minh (`FacultyId = 1`)** chứ không gán lồng qua Navigation Property.',
      '✅ Giải thích đáp án đúng: Luôn phải gán tường minh khóa chính (`Id = 1`) trong `HasData`.',
      '⚠️ Mẹo tránh lỗi Migration động: Không dùng `DateTime.Now` hay `Guid.NewGuid()` bên trong `HasData(...)` vì mỗi lần tạo Migration mới nó sẽ sinh giá trị khác làm EF tưởng dữ liệu Seed vừa bị sửa liên tục!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1580,
    questionText: 'Khi bạn đã tạo một bản Migration tên là `AddPhoneToStudent` và ĐÃ chạy lệnh `Update-Database` (`dotnet ef database update`) áp dụng nó lên cơ sở dữ liệu SQL Server, nếu bây giờ bạn gõ ngay lệnh `Remove-Migration` (`dotnet ef migrations remove`) để xóa tệp Migration đó thì chuyện gì sẽ xảy ra?',
    options: [
      'EF báo lỗi vì Migration đó đã áp dụng vào `__EFMigrationsHistory`; phải hoàn tác DB về bản trước (`Update-Database <Prev>`) rồi mới chạy `Remove-Migration`.',
      'EF tự động xóa ngay tệp `.cs` trên ổ đĩa và âm thầm xóa luôn toàn bộ cơ sở dữ liệu SQL Server mà không cảnh báo.',
      'EF xóa tệp `.cs` thành công nhưng để mặc cột `Phone` dưới SQL Server lệch hoàn toàn với `ModelSnapshot` mà không hề kiểm tra bảng lịch sử.',
      'Lệnh `Remove-Migration` không tồn tại trong bộ công cụ Entity Framework; cách duy nhất là nhấn phím `Delete` xóa tay tệp `.cs` trong Solution Explorer.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc vận hành an toàn của **EF Code First Migrations** (rất hay gặp cả trong thi lẫn khi làm đồ án!):',
      '- Trước khi xóa tệp code của bản Migration cuối cùng, lệnh **`Remove-Migration`** (`dotnet ef migrations remove`) luôn đối chiếu bảng **`__EFMigrationsHistory`** dưới DB.',
      '- Nếu Migration đó **CHƯA** chạy lên DB → `Remove-Migration` xóa sạch tệp Migration và khôi phục `AppDbContextModelSnapshot.cs` về trạng thái trước đó an toàn.',
      '- Nếu Migration đó **ĐÃ** chạy lên DB → EF chặn lại báo lỗi *"The migration \'AddPhoneToStudent\' has already been applied to the database. Revert it and try again."*!',
      '✅ Giải thích đáp án đúng: Quy trình chuẩn 2 bước để gỡ một Migration đã lỡ chạy lên DB là:',
      '1. Chạy `Update-Database <TenMigrationTruocDo>` (hoặc `dotnet ef database update <TenMigrationTruocDo>`, dùng `0` nếu muốn lùi về trước cả bản đầu tiên) để EF gọi hàm **`Down()`** gỡ cột khỏi DB và xóa dòng lịch sử.',
      '2. Chạy `Remove-Migration` (`dotnet ef migrations remove`) để xóa tệp Migration và cập nhật Snapshot.',
      '⚠️ Cảnh báo tuyệt đối: Đừng bao giờ nhấn phím `Delete` xóa tay file Migration `.cs` trong Solution Explorer vì làm vậy tệp `ModelSnapshot.cs` không được hoàn tác sẽ làm hỏng toàn bộ chuỗi Migration về sau!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1570,
    questionText: 'Khi cần nạp sớm (Eager Loading) dữ liệu quan hệ đa tầng trong EF Core: lấy danh sách Đơn hàng (`Orders`), kèm thông tin Khách hàng (`Customer`), đồng thời nạp các Chi tiết đơn hàng (`OrderItems`) và từ mỗi Chi tiết đơn hàng nạp tiếp thông tin Sản phẩm (`Product`) của chi tiết đó, câu truy vấn C# nào viết ĐÚNG?',
    options: [
      '`db.Orders.Include(o => o.Customer).Include(o => o.OrderItems).ThenInclude(oi => oi.Product).ToList()`',
      '`db.Orders.Include(o => o.Customer).Include(o => o.OrderItems.Product).ToList()` (truy cập `.Product` trực tiếp trên một tập hợp `ICollection<OrderItem>` gây lỗi biên dịch!).',
      '`db.Orders.ThenInclude(o => o.Customer).ThenInclude(o => o.OrderItems).ToList()` (không thể gọi `ThenInclude` đứng đầu khi chưa gọi `Include`).',
      '`db.Orders.Load(o => o.Customer).Load(o => o.OrderItems).ToList()` (`Load()` không nhận biểu thức đường dẫn Eager Loading).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi của **Multi-level Eager Loading (`Include` + `ThenInclude`)** trong EF Core:',
      '- **`.Include(...)`**: luôn bắt đầu tính từ **thực thể gốc của truy vấn** (`Order` → `o.Customer`, và nhánh mới từ `Order` → `o.OrderItems`).',
      '- **`.ThenInclude(...)`**: đi sâu tiếp từ **thực thể vừa được nạp ở `Include` (hoặc `ThenInclude`) ngay liền trước nó** (`OrderItem` → `oi.Product`)!',
      '✅ Giải thích đáp án đúng: Vì `o.OrderItems` là một tập hợp `ICollection<OrderItem>`, bạn không thể viết `o.OrderItems.Product`, mà phải nối `.Include(o => o.OrderItems).ThenInclude(oi => oi.Product)`. Khi muốn mở tiếp một nhánh khác quay lại từ gốc `Order` (như `o.Customer`), bạn gọi tiếp `.Include(o => o.Customer)`!',
      '⚠️ So sánh nhỏ với EF6 truyền thống: Trong EF6 cũ chưa có `ThenInclude`, người ta phải dùng `using System.Data.Entity;` với `.Include(o => o.OrderItems.Select(oi => oi.Product))`; sang EF Core cú pháp `.ThenInclude(...)` trực quan và sạch đẹp hơn rất nhiều!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1560,
    questionText: 'Bạn đã nạp một đối tượng `Course course = db.Courses.Find(1);` (KHÔNG dùng `Include` và KHÔNG bật Lazy Loading). Ngay sau đó ở một nhánh điều kiện `if (needStudents)`, bạn muốn chủ động nạp tường minh (**Explicit Loading**) danh sách tập hợp `course.Students` (`ICollection<Student>`) và tham chiếu đơn `course.Department` (`Department`) từ cơ sở dữ liệu. Cặp câu lệnh nào trên `DbContext` thực hiện ĐÚNG Explicit Loading?',
    options: [
      'Dùng `db.Entry(course).Collection(c => c.Students).Load();` cho tập hợp nhiều phần tử và dùng `db.Entry(course).Reference(c => c.Department).Load();` cho tham chiếu đối tượng đơn.',
      'Dùng `db.Entry(course).Reference(c => c.Students).Load();` cho tập hợp và dùng `db.Entry(course).Collection(c => c.Department).Load();` cho tham chiếu đơn.',
      'Gọi trực tiếp `course.Students.Include();` và `course.Department.Include();` ngay trên đối tượng POCO `course`.',
      'Gọi `db.SaveChanges();` để Entity Framework tự động điền toàn bộ các bảng liên quan vào biến `course`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (**3 Chiến lược Nạp dữ liệu liên quan trong EF** cần phân biệt rạch ròi):',
      '1. **Eager Loading (Nạp sớm)**: dùng **`.Include()` / `.ThenInclude()`** ngay trong câu truy vấn đầu tiên.',
      '2. **Lazy Loading (Nạp trễ tự động)**: dùng từ khóa **`virtual`** trên navigation property + Proxy, tự động bắn SQL ngầm khi code đọc tới thuộc tính đó.',
      '3. **Explicit Loading (Nạp tường minh theo yêu cầu sau khi đã có thực thể cha)**: thông qua `db.Entry(entity)`:',
      '   - Nếu navigation property là **tập hợp (`ICollection<T>`)**: dùng **`.Collection(x => x.Items).Load()`** (hoặc `.Query().Where(...).Load()` để lọc luôn khi nạp!).',
      '   - Nếu navigation property là **đối tượng đơn (`1` thực thể)**: dùng **`.Reference(x => x.Parent).Load()`**.',
      '✅ Giải thích đáp án đúng: Nhớ đúng cặp từ khóa: **`Collection` → tập hợp nhiều (`Students`)**, **`Reference` → tham chiếu đơn (`Department`)**, kết thúc bằng **`.Load()`** (hoặc `LoadAsync()`).',
      '⚠️ Bẫy thường gặp: Đảo ngược `Collection` với `Reference`, hoặc gọi Explicit Loading trên thực thể đang ở trạng thái `Detached` (`AsNoTracking`) sẽ báo lỗi!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1550,
    questionText: 'Khi bắt buộc phải thực thi một câu truy vấn SQL thuần có truyền biến tìm kiếm `string keyword` của người dùng trong EF Core để ánh xạ về `DbSet<Student>`, phương thức nào dưới đây tự động chuyển biến nội suy C# thành tham số `@p0` (`DbParameter`) giúp CHỐNG TRIỆT ĐỂ lỗ hổng SQL Injection?',
    options: [
      '`db.Students.FromSqlInterpolated($"SELECT * FROM Students WHERE FullName LIKE {pattern}").ToList()` (hoặc `.FromSql($"...")` trên EF Core 7.0+).',
      '`db.Students.FromSqlRaw($"SELECT * FROM Students WHERE FullName LIKE \'{pattern}\'").ToList()` (nối chuỗi trực tiếp vào `FromSqlRaw` làm mở toang lỗ hổng SQL Injection!).',
      '`db.Students.AsNoTracking(pattern).ToList()` (phương thức `AsNoTracking` không nhận chuỗi câu lệnh SQL).',
      '`db.Database.EnsureDeleted(pattern)` (phương thức dùng để xóa toàn bộ cơ sở dữ liệu).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc bảo mật cốt lõi khi chạy Raw SQL trong EF Core:',
      '- **`FromSqlInterpolated($"... {variable} ...")`** (và `.FromSql($"...")` từ EF Core 7+ nhận kiểu đặc biệt `FormattableString`): KHÔNG ghép chuỗi thô mà tự động bóc tách mọi biểu thức `{variable}` thành đối tượng **`SqlParameter` (`@p0`)** an toàn 100% trước SQL Injection!',
      '- Ngược lại, nếu bạn truyền chuỗi nội suy `$"... \'{pattern}\'"` vào **`FromSqlRaw(string sql)`**, C# sẽ nối thành một `string` thuần trước khi đưa vào hàm → **dính SQL Injection ngay lập tức** (muốn dùng `FromSqlRaw` an toàn phải viết placeholder `FromSqlRaw("... WHERE FullName LIKE {0}", pattern)` hoặc truyền `new SqlParameter(...)`)!',
      '✅ Giải thích đáp án đúng: `FromSqlInterpolated` (cho câu `SELECT` trả về Entity) và `Database.ExecuteSqlInterpolated` (cho lệnh `UPDATE`/`DELETE` không trả về Entity) là chuẩn an toàn tuyệt đối.',
      '⚠️ Hai quy tắc của `FromSql*` trên `DbSet<T>`: Câu SQL thuần phải trả về **đầy đủ tất cả các cột** của kiểu Entity `T` và tên cột phải khớp ánh xạ của Model.'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1540,
    questionText: 'Trong EF Core Code First, tính năng Bộ lọc truy vấn toàn cục `modelBuilder.Entity<Product>().HasQueryFilter(p => !p.IsDeleted);` khai báo trong `OnModelCreating` hoạt động như thế nào, và khi màn hình Quản trị thùng rác của Admin muốn lấy CẢ những sản phẩm đã xóa mềm (`IsDeleted == true`) thì dùng phương thức nào?',
    options: [
      'EF tự đính kèm `WHERE IsDeleted = 0` vào mọi truy vấn LINQ trên `Product`; khi Admin cần lấy cả bản ghi đã xóa mềm thì gọi **`.IgnoreQueryFilters()`**.',
      '`HasQueryFilter` tự động xóa vật lý các dòng có `IsDeleted = true` khỏi ổ cứng SQL Server mỗi đêm, và không có cách nào truy vấn lại được nữa.',
      '`HasQueryFilter` chỉ lọc dữ liệu trên màn hình Console chứ không có tác dụng trong các Controller của ASP.NET Core MVC.',
      'Để tạm tắt bộ lọc toàn cục cho trang Admin, lập trình viên bắt buộc phải xóa tệp Migration và chạy lại `Update-Database`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (**Global Query Filters** — mẫu thiết kế cực hay cho **Soft Delete / Xóa mềm** và **Multi-tenancy** trong các dự án thực tế):',
      '- Khai báo một lần duy nhất `HasQueryFilter(p => !p.IsDeleted)` trong `OnModelCreating`, toàn bộ các truy vấn `db.Products.ToList()`, `FirstOrDefault`, thậm chí cả tập con nạp qua `.Include(c => c.Products)` đều tự động được chèn `WHERE [p].[IsDeleted] = CAST(0 AS bit)` mà dev không bao giờ sợ quên viết `.Where(p => !p.IsDeleted)` ở từng màn hình!',
      '- Khi ở màn hình Khôi phục thùng rác của Admin cần xem cả bản ghi đã xóa mềm, EF Core cung cấp sẵn phương thức **`.IgnoreQueryFilters()`**!',
      '✅ Giải thích đáp án đúng: Cặp đôi **`HasQueryFilter(...)`** + **`.IgnoreQueryFilters()`** là chuẩn thiết kế hiện đại của EF Core Code First.',
      '⚠️ Lưu ý nhỏ cực tinh tế: Phương thức `db.Products.Find(id)` tìm trong cache hoặc theo khóa chính **vẫn áp dụng** `HasQueryFilter` khi truy vấn DB, nhưng nếu thực thể `IsDeleted = true` đã đang nằm sẵn trong `ChangeTracker` của cùng Context thì `Find(id)` vẫn có thể trả về nó từ RAM!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1530,
    questionText: [
      'Cho đoạn cấu hình Fluent API trong Entity Framework 6 Code First xuất hiện nguyên văn trong đề thi cuối kỳ .NET DUT (`CK#25`):',
      '```csharp',
      'modelBuilder.Entity<Student>()',
      '    .HasRequired<Standard>(s => s.Standard)',
      '    .WithMany(g => g.Students)',
      '    .HasForeignKey<int>(s => s.StdId);',
      '```',
      '(Tương ứng trên EF Core là `.HasOne(s => s.Standard).WithMany(g => g.Students).HasForeignKey(s => s.StdId).IsRequired()`). Đoạn mã trên thiết lập mối quan hệ loại nào giữa `Standard` (Lớp/Khối) và `Student` (Sinh viên)?'
    ].join('\n'),
    options: [
      'Mối quan hệ **Một - Nhiều (One-to-Many)**: mỗi `Student` thuộc một `Standard` và một `Standard` có nhiều `Students`.',
      'Mối quan hệ **Một - Một (One-to-One)**: mỗi `Standard` chỉ được phép chứa tối đa duy nhất một `Student`.',
      'Mối quan hệ **Nhiều - Nhiều (Many-to-Many)**: tự động sinh ra bảng trung gian thứ ba nối `Student` và `Standard`.',
      'Mối quan hệ **Một - Không hoặc Một (One-to-Zero-or-One)**: không cho phép tập hợp `Students` chứa nhiều phần tử.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc đọc nhanh Fluent API quan hệ trong đề thi (cả EF6 lẫn EF Core):',
      '- Ghép hai vế **`Has...` + `With...`** để đọc ngay bản số (cardinality) của quan hệ:',
      '  - `HasRequired` / `HasOptional` / `HasOne` → đầu bên kia là **MỘT (`1`)** (`Standard`).',
      '  - `.WithMany(g => g.Students)` → đầu bên này là **NHIỀU (`N`)** (`Students`).',
      '  - `.HasForeignKey(s => s.StdId)` → chỉ định cột khóa ngoại nằm trên bảng `Student` là `StdId`.',
      '✅ Giải thích đáp án đúng: Ghép `1` (`HasRequired`/`HasOne`) với `N` (`WithMany`) ta khẳng định ngay 100% đây là quan hệ **One-to-Many (Một - Nhiều)**!',
      '⚠️ Đối chiếu toàn bộ các tổ hợp để đi thi gặp câu biến thể nào cũng làm được ngay:',
      '- `HasRequired().WithMany()` / `HasOne().WithMany()`: **One-to-Many (`1 - N`)**.',
      '- `HasRequired().WithOptional()` (EF6): **One-to-Zero-or-One (`1 - 0..1`)**.',
      '- `HasOne().WithOne()` (EF Core): **One-to-One (`1 - 1`)**.',
      '- `HasMany().WithMany()`: **Many-to-Many (`N - N`)**.'
    ].join('\n')
  },

  // ==================== MEDIUM (24 câu) ====================
  {
    difficulty: 'medium',
    difficultyRating: 1440,
    questionText: 'Khi so sánh 3 hướng tiếp cận phát triển mô hình dữ liệu trong Entity Framework là **Code First**, **Database First** và **Model First**, khi nào lập trình viên nên lựa chọn hướng tiếp cận **Code First**?',
    options: [
      'Khi thiết kế hướng miền (Domain-centric): viết các lớp POCO C# trước rồi để EF tự tạo CSDL và quản lý tiến hóa lược đồ qua **Code First Migrations**.',
      'Khi công ty đã có sẵn một cơ sở dữ liệu Legacy khổng lồ hàng trăm bảng cố định do đội DBA quản lý chặt và tuyệt đối không cho phép sinh hay sửa bảng từ mã C#.',
      'Khi lập trình viên không muốn viết bất kỳ dòng mã C# nào mà chỉ muốn kéo thả các hộp hình chữ nhật trên trình thiết kế đồ họa XML `.edmx` của EF6 cũ.',
      'Khi ứng dụng hoàn toàn không sử dụng cơ sở dữ liệu mà chỉ lưu văn bản tạm thời vào bộ nhớ Clipboard của hệ điều hành Windows.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (3 Workflows trong Entity Framework):',
      '1. **Code First**: Viết C# POCO Classes + `DbContext` trước → chạy Migrations tự sinh & cập nhật Database (hoặc ánh xạ bằng code vào DB). Mọi thay đổi schema đều nằm trong file `.cs` commit lên Git đồng bộ cho cả nhóm!',
      '2. **Database First**: Thiết kế bảng trong SQL Server trước → chạy lệnh `Scaffold-DbContext` (EF Core) hoặc `.edmx` Wizard (EF6) để sinh ngược ra các lớp C# và `DbContext`.',
      '3. **Model First** (chỉ có ở EF6 cũ): Vẽ sơ đồ thực thể trên giao diện `.edmx` Designer trước → nhấn chuột phải sinh ra cả script SQL tạo DB lẫn các lớp C#.',
      '✅ Giải thích đáp án đúng: **Code First** đặt mã nguồn C# làm trung tâm (Source of Truth) và quản lý lịch sử thay đổi CSDL bằng Migrations — đây là hướng chuẩn mực phổ biến nhất trong các dự án ASP.NET Core MVC hiện nay!',
      '⚠️ Lưu ý cho câu `CK#26` đề cuối kỳ DUT: Khi đề hỏi *"Is it possible to create an entity model without a pre-existing database?"*, câu trả lời là **CÓ (`Yes`)** chính là nhờ **Code First** (và Model First)!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1430,
    questionText: 'Theo quy ước đặt tên mặc định của **EF Code First Conventions** (khi bạn không gắn `[Key]` hay cấu hình `HasKey`), những thuộc tính nào trong lớp `public class Product` sẽ được Entity Framework tự động nhận diện làm **Khóa chính (Primary Key)** và cấu hình tự tăng dưới SQL Server ra sao?',
    options: [
      'Thuộc tính tên **`Id`** hoặc **`ProductId`** (`<ClassName>Id`); nếu kiểu số nguyên (`int`, `long`) thì EF tự bật cột `IDENTITY` tự tăng.',
      'Bất kỳ thuộc tính đầu tiên nào xuất hiện ở dòng đầu của lớp `Product` bất kể tên của nó là `Title`, `Code` hay `Price`.',
      'Chỉ duy nhất thuộc tính có tên chính xác là `PrimaryKey_Product` viết kèm dấu gạch dưới mới được nhận diện làm khóa chính.',
      'Code First không bao giờ tự nhận diện khóa chính theo quy ước mà luôn bắt buộc phải viết `[Key]` trên mọi lớp thực thể.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (**Primary Key Convention** trong EF Code First):',
      '- EF tự động quét lớp `<ClassName>`: nếu thấy thuộc tính `public` có tên **`Id`** (ví dụ `public int Id { get; set; }`) hoặc **`<ClassName>Id`** (ví dụ `public int ProductId { get; set; }`), nó tự động chọn làm **Primary Key**!',
      '- Nếu khóa chính có kiểu số nguyên (`int`, `long`), SQL Server Provider tự động bật **`IDENTITY(1, 1)`** (cấp phát tự tăng khi `INSERT`); nếu kiểu `Guid` thì EF Core tự sinh tuần tự phía client khi `Add`; nếu kiểu `string` thì bạn tự gán mã.',
      '✅ Giải thích đáp án đúng: Hai mẫu tên vàng của quy ước khóa chính là **`Id`** và **`<ClassName>Id`**.',
      '⚠️ Khi nào cần dùng `[Key]`? Chỉ khi cột khóa chính của bạn đặt tên khác quy ước (ví dụ `public string StudentCode { get; set; }` hoặc `MaSinhVien`), lúc đó ta gắn `[Key]` lên trên thuộc tính đó!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1420,
    questionText: 'Trong EF Code First, nếu lớp `Student` có khóa chính là `public string StudentCode { get; set; }` hoặc `public int ManualId { get; set; }` mà bạn muốn TỰ GÁN mã thủ công từ ứng dụng thay vì để cơ sở dữ liệu tự sinh `IDENTITY`, bạn cần gắn Data Annotation nào?',
    options: [
      'Gắn `[Key]` kết hợp với **`[DatabaseGenerated(DatabaseGeneratedOption.None)]`** (tương ứng Fluent API `.ValueGeneratedNever()`).',
      'Gắn `[DatabaseGenerated(DatabaseGeneratedOption.Identity)]` (tùy chọn này lại yêu cầu CSDL tự động sinh giá trị tăng dần!).',
      'Gắn `[NotMapped]` lên thuộc tính `ManualId` (làm thuộc tính đó bị loại bỏ không tạo cột dưới CSDL!).',
      'Gắn `[AllowAnonymous]` lên thuộc tính `ManualId` (đây là bộ lọc xác thực của ASP.NET MVC, không phải của EF!).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (3 tùy chọn của **`DatabaseGeneratedOption`** trong `System.ComponentModel.DataAnnotations.Schema`):',
      '1. **`DatabaseGeneratedOption.Identity`**: Database tự sinh giá trị một lần khi **`INSERT`** (mặc định cho khóa chính kiểu `int`/`long`). Nếu bạn tự gán `ManualId = 100` trên cột `IDENTITY` rồi gọi `SaveChanges()`, SQL Server sẽ ném lỗi `Cannot insert explicit value for identity column when IDENTITY_INSERT is set to OFF`!',
      '2. **`DatabaseGeneratedOption.None`**: **Tắt chế độ tự sinh của DB** — ứng dụng C# tự chịu trách nhiệm gán giá trị khóa trước khi `Add` / `SaveChanges`!',
      '3. **`DatabaseGeneratedOption.Computed`**: Database tự tính lại giá trị ở cả khi `INSERT` lẫn khi `UPDATE` (dành cho Computed Column như `Total = Qty * Price` hoặc triggers).',
      '✅ Giải thích đáp án đúng: Tự gán khóa nguyên thủ công phải dùng **`[DatabaseGenerated(DatabaseGeneratedOption.None)]`**.',
      '⚠️ Rất thực tế khi làm đồ án nhập điểm/mã sinh viên số nguyên của DUT (ví dụ MSSV `102220123` kiểu `int`/`long` không phải tự tăng 1, 2, 3)!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1410,
    questionText: 'Trong một lớp Entity Code First `Employee` có hai cột `FirstName` và `LastName` lưu dưới CSDL, bạn muốn thêm một thuộc tính tiện ích `public string FullName => $"{LastName} {FirstName}";` để hiển thị trên giao diện C# / Razor View nhưng KHÔNG MUỐN Entity Framework tạo cột `FullName` dưới bảng SQL Server. Bạn dùng cấu hình nào?',
    options: [
      'Đặt Data Annotation **`[NotMapped]`** trên `FullName` (hoặc dùng Fluent API `.Ignore(e => e.FullName)`).',
      'Đặt Data Annotation `[Required]` trên `FullName` để khóa không cho sinh cột dưới cơ sở dữ liệu.',
      'Đặt Data Annotation `[Column("NoColumn")]` trên `FullName` để ẩn thuộc tính khỏi bảng SQL Server.',
      'Đặt Data Annotation `[ForeignKey("None")]` trên `FullName` để bỏ qua việc ánh xạ xuống bảng.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi:',
      '- Thuộc tính chỉ có `get` không có `set` (`public string FullName => ...`) mặc định EF cũng thường bỏ qua, nhưng với các thuộc tính có cả `{ get; set; }` (như `ConfirmPassword`, `UploadedAvatarFile`, `TempScore` tính tạm trên RAM), EF sẽ cố gắng ánh xạ thành cột DB.',
      '- Gắn **`[NotMapped]`** (thuộc `System.ComponentModel.DataAnnotations.Schema`) hoặc gọi Fluent API **`.Ignore(e => e.Prop)`** chỉ định rõ ràng cho EF bỏ qua hoàn toàn thuộc tính/lớp đó khi tạo Migration và khi truy vấn SQL!',
      '✅ Giải thích đáp án đúng: **`[NotMapped]`** và **`.Ignore(...)`** là cặp đôi chuẩn để loại trừ thuộc tính chỉ dùng trên tầng C# khỏi lược đồ CSDL.',
      '⚠️ Bẫy khi truy vấn LINQ to Entities: Vì cột `[NotMapped]` không tồn tại dưới SQL Server, bạn **không thể đặt thuộc tính `[NotMapped]` trực tiếp bên trong `.Where(e => e.FullName == "...")` của `IQueryable`** (EF Core sẽ báo không dịch được sang SQL — phải lọc trên `e.LastName` và `e.FirstName`)!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1400,
    questionText: 'Theo quy ước khóa ngoại mặc định của EF Code First, sự khác biệt giữa việc khai báo khóa ngoại kiểu KHÔNG cho phép null (`public int DepartmentId { get; set; }`) so với kiểu CHO PHÉP null (`public int? DepartmentId { get; set; }`) trong lớp `Employee` là gì?',
    options: [
      '`int DepartmentId` tạo quan hệ **Bắt buộc** (`NOT NULL`, mặc định `ON DELETE CASCADE`), còn `int? DepartmentId` tạo quan hệ **Tùy chọn** (`NULL`, không xóa dây chuyền).',
      '`int? DepartmentId` bắt buộc mọi nhân viên phải có phòng ban và luôn bật `ON DELETE CASCADE`, còn `int DepartmentId` cho phép nhân viên không thuộc phòng ban nào.',
      'Cả `int DepartmentId` và `int? DepartmentId` đều sinh ra cột `DepartmentId INT NOT NULL` hoàn toàn giống hệt nhau dưới SQL Server.',
      'EF Code First cấm khai báo khóa ngoại kiểu Nullable `int?` và sẽ báo lỗi ngay khi chạy lệnh `Add-Migration`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cực kỳ quan trọng của **Code First Foreign Key Convention**:',
      '- **`public int DepartmentId { get; set; }` (Non-nullable value type)**: EF hiểu mỗi `Employee` **bắt buộc** phải thuộc 1 `Department` → sinh cột `DepartmentId INT NOT NULL` và mặc định cấu hình **`DeleteBehavior.Cascade` (`ON DELETE CASCADE`)** — xóa phòng ban sẽ xóa luôn các nhân viên thuộc phòng đó!',
      '- **`public int? DepartmentId { get; set; }` (Nullable `int?`)**: EF hiểu nhân viên có thể chưa phân phòng ban → sinh cột `DepartmentId INT NULL` (**Optional Relationship**) và mặc định dùng `ClientSetNull` / `Restrict` (không tự xóa mất nhân viên!).',
      '✅ Giải thích đáp án đúng: Chỉ một dấu hỏi chấm `?` trên kiểu khóa ngoại trong Code First quyết định cả ràng buộc `NULL / NOT NULL` lẫn hành vi `Cascade Delete` mặc định dưới CSDL!',
      '⚠️ Thực hành an toàn: Kể cả với quan hệ bắt buộc `int DepartmentId`, nếu nghiệp vụ yêu cầu "phòng ban đang còn nhân viên thì cấm xóa phòng ban", hãy chủ động cấu hình `.OnDelete(DeleteBehavior.Restrict)` trong `OnModelCreating`!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1390,
    questionText: 'Trong Entity Framework 6, hướng tiếp cận Code First hỗ trợ mấy loại cơ chế di trú cơ sở dữ liệu (Database Migrations) và tên gọi chính xác của chúng là gì (chuẩn hóa từ câu `CK#35` đề thi cuối kỳ .NET DUT)?',
    options: [
      'Hỗ trợ **2 loại**: **Automated Migrations** (tự động cập nhật ngầm) và **Code-based Migrations** (sinh tệp C# có hàm `Up()` / `Down()`).',
      'Chỉ hỗ trợ duy nhất **1 loại** là xóa trắng toàn bộ cơ sở dữ liệu cũ rồi tạo lại từ đầu mỗi khi thêm một cột mới.',
      'Hỗ trợ **4 loại** gồm XML-based, JSON-based, Registry-based và HTML-based Migrations.',
      'EF 6 Code First hoàn toàn không hỗ trợ Migrations, lập trình viên bắt buộc phải tự mở SSMS gõ tay lệnh `ALTER TABLE` trong mọi trường hợp.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Câu `CK#35` trong đề cuối kỳ DUT và `net_csharp_test2_ef.json`):',
      'EF 6 Code-First cung cấp đúng **2 loại Migrations**:',
      '1. **Automated Migrations**: bật `AutomaticMigrationsEnabled = true;` trong lớp `Configuration` — chỉ cần gọi `Update-Database`, EF tự suy ra thay đổi mà không cần sinh từng file `.cs` lẻ.',
      '2. **Code-based Migrations**: chạy `Add-Migration <Name>` để sinh ra file C# chứa rõ ràng hai phương thức `Up()` và `Down()`, cho phép kiểm soát chi tiết, review code trên Git và tùy chỉnh SQL.',
      '✅ Giải thích đáp án đúng: Có đúng 2 loại là **Code-based** và **Automated** Migrations.',
      '⚠️ Tiến hóa lên EF Core: Trên **EF Core**, Microsoft đã **loại bỏ Automated Migrations** (vì dễ gây xung đột khi làm việc nhóm trên Git) và chuẩn hóa 100% sang **Code-based Migrations** (`Add-Migration` / `dotnet ef migrations add`)!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1380,
    questionText: 'Mỗi khi bạn chạy lệnh `Add-Migration AddEmailColumn` (hoặc `dotnet ef migrations add AddEmailColumn`) trong EF Code First, lớp Migration C# được sinh ra luôn chứa hai phương thức ghi đè là `Up(...)` và `Down(...)`. Vai trò chính xác của hai phương thức này là gì?',
    options: [
      '`Up()` định nghĩa thao tác nâng cấp áp dụng thay đổi mới lên CSDL, còn `Down()` định nghĩa thao tác ngược lại để hoàn tác (rollback) lược đồ.',
      'Phương thức `Up()` dùng để khởi động dịch vụ máy chủ SQL Server, còn phương thức `Down()` dùng để tắt nguồn máy chủ cơ sở dữ liệu.',
      'Phương thức `Up()` dùng để sắp xếp các dòng dữ liệu tăng dần, còn phương thức `Down()` dùng để sắp xếp các dòng dữ liệu giảm dần.',
      'Cả hai phương thức `Up()` và `Down()` đều được chạy liên tiếp nhau trong cùng một lần gọi `Update-Database` thông thường.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Mỗi tệp Migration hoạt động như một giao dịch thay đổi lược đồ có khả năng đảo chiều hai hướng:',
      '- **`protected override void Up(MigrationBuilder migrationBuilder)`**: thực thi khi tiến tới phiên bản này (`Update-Database`). Ví dụ `migrationBuilder.AddColumn<string>(name: "Email", table: "Students", ...);`.',
      '- **`protected override void Down(MigrationBuilder migrationBuilder)`**: thực thi khi hạ cấp lùi khỏi phiên bản này về một bản cũ hơn (`Update-Database <TenBanCuHon>`). Ví dụ `migrationBuilder.DropColumn(name: "Email", table: "Students");`.',
      '✅ Giải thích đáp án đúng: `Up()` = tiến lên áp dụng schema mới; `Down()` = lùi lại hoàn tác schema.',
      '⚠️ Mẹo hay khi chỉnh sửa Migration: Bạn hoàn toàn có thể thêm lệnh `migrationBuilder.Sql("UPDATE Students SET ...");` tùy chỉnh bên trong `Up()` để chuyển đổi dữ liệu cũ khi tách/gộp cột!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1370,
    questionText: 'Làm thế nào Entity Framework Code First biết được cơ sở dữ liệu đích hiện đã chạy tới bản Migration nào để khi bạn gõ `Update-Database` (`dotnet ef database update`), nó chỉ chạy tiếp đúng những bản Migration mới chưa được áp dụng?',
    options: [
      'EF tự tạo và tra cứu bảng hệ thống **`__EFMigrationsHistory`** (hoặc **`__MigrationHistory`** trên EF6) trong CSDL đích để lưu các `MigrationId` đã chạy.',
      'EF chỉ kiểm tra ngày sửa đổi tệp tin trên ổ cứng máy tính cá nhân của lập trình viên mà không hề lưu bất kỳ thông tin nào dưới cơ sở dữ liệu SQL Server.',
      'EF luôn chạy lại từ đầu tất cả các tệp Migration từ bản số 1 ở mỗi lần gọi `Update-Database` và bỏ qua lỗi trùng bảng bằng khối `catch`.',
      'EF lưu lịch sử Migration vào Cookie trên trình duyệt Chrome của người dùng truy cập trang web.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Ngay ở lần chạy `Update-Database` đầu tiên, EF tự động tạo bảng quản lý phiên bản lược đồ bên trong chính Database đó:',
      '- Trên **EF Core**: bảng tên là **`__EFMigrationsHistory`** (gồm 2 cột `MigrationId` — ví dụ `"20261211083000_InitialCreate"` — và `ProductVersion`).',
      '- Trên **EF 6**: bảng tên là **`__MigrationHistory`** (lưu thêm cột nén model hash).',
      '✅ Giải thích đáp án đúng: Khi chạy `Update-Database`, EF so sánh danh sách các lớp Migration trong Assembly C# với các `MigrationId` đã có trong bảng `__EFMigrationsHistory`, chỉ thực thi phương thức `Up()` của các Migration còn thiếu rồi chèn dòng lịch sử mới vào bảng này!',
      '⚠️ Thực hành triển khai Production: Khi deploy lên server thật không cài SDK, bạn có thể xuất ra file SQL an toàn có kiểm tra `IF NOT EXISTS (SELECT * FROM [__EFMigrationsHistory] WHERE ...)` bằng lệnh **`dotnet ef migrations script --idempotent`** (hoặc `Script-Migration -Idempotent`)!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1360,
    questionText: 'Trong Entity Framework 6 Code First (trước khi bật Migrations thủ công), chiến lược khởi tạo cơ sở dữ liệu mặc định (**Default Database Initialization Strategy** — câu hỏi trong cả `PDF1_CuoiKy2025` & `Test 2`) là chiến lược nào?',
    options: [
      '`CreateDatabaseIfNotExists<TContext>`: tự động tạo mới CSDL nếu chưa tồn tại, và giữ nguyên không xóa nếu CSDL đã tồn tại.',
      '`DropCreateDatabaseAlways<TContext>`: luôn xóa sạch và tạo lại toàn bộ cơ sở dữ liệu mới tinh ở mỗi lần khởi động lại ứng dụng làm mất toàn bộ dữ liệu.',
      '`DropCreateDatabaseIfModelChanges<TContext>`: tự động xóa sạch toàn bộ cơ sở dữ liệu cũ kèm dữ liệu khách hàng mỗi khi lập trình viên thêm một thuộc tính mới.',
      '`NullDatabaseInitializer`: mặc định tắt hoàn toàn không bao giờ tạo cơ sở dữ liệu mới kể cả khi CSDL chưa tồn tại.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (4 Database Initializers chuẩn của EF6 Code First thông qua `Database.SetInitializer(...)`):',
      '1. **`CreateDatabaseIfNotExists<TContext>` (MẶC ĐỊNH!)**: an toàn nhất — chỉ tạo DB mới ở lần chạy đầu tiên khi DB chưa có.',
      '2. `DropCreateDatabaseIfModelChanges<TContext>`: chỉ dùng lúc thử nghiệm mẫu (prototyping) vì hễ sửa class C# là nó `DROP` mất sạch dữ liệu cũ để tạo bảng mới.',
      '3. `DropCreateDatabaseAlways<TContext>`: xóa và tạo lại DB ở mọi lần chạy (thường chỉ dùng cho môi trường Integration Test tự động).',
      '4. `MigrateDatabaseToLatestVersion<TContext, TConfig>`: tự động chạy Code First Migrations nâng cấp DB lên bản mới nhất mà bảo toàn dữ liệu cũ.',
      '✅ Giải thích đáp án đúng: Mặc định của EF6 Code First là **`CreateDatabaseIfNotExists`**.',
      '⚠️ Đối chiếu sang EF Core: EF Core không tự động chạy ngầm Initializer; nếu làm bài lab nhỏ không cần lịch sử Migration bạn có thể gọi `context.Database.EnsureCreated()`, còn dự án thật luôn dùng **`context.Database.Migrate()`** (tương ứng Migrations)!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1350,
    questionText: 'Để kích hoạt cơ chế **Lazy Loading** (Nạp trễ tự động qua Dynamic Proxies) cho các thuộc tính điều hướng quan hệ (Navigation Properties, ví dụ `public ... Department Department { get; set; }` và `public ... ICollection<Enrollment> Enrollments { get; set; }`) trong một lớp Entity Code First, từ khóa C# nào BẮT BUỘC phải đặt trên các thuộc tính điều hướng đó?',
    options: [
      'Từ khóa **`virtual`** (cho phép EF sinh lớp Proxy ghi đè `get` để nạp ngầm khi đọc lần đầu).',
      'Từ khóa **`static`** (để thuộc tính điều hướng dùng chung cho mọi bản ghi trong bảng).',
      'Từ khóa **`sealed`** (để khóa cứng không cho phép EF kế thừa lớp thực thể lúc runtime).',
      'Từ khóa **`const`** (để cố định danh sách liên kết ngay tại thời điểm biên dịch mã nguồn).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Cơ chế kỹ thuật bên dưới của Lazy Loading Proxies):',
      '- Để biết chính xác khoảnh khắc bạn chấm đọc `student.Department` lần đầu tiên và lén gửi câu SQL nạp `Department`, EF phải tạo động một lớp con kế thừa từ `Student` lúc runtime (`StudentProxy : Student`) và **`override` bộ `get` accessor** của thuộc tính `Department`!',
      '- Mà trong OOP C# (như đã học ở NET2), muốn lớp con `override` được một Property của lớp cha, Property ở lớp cha **BẮT BUỘC phải khai báo là `virtual`** (và bản thân lớp `Student` không được là `sealed`)!',
      '✅ Giải thích đáp án đúng: Đánh dấu **`public virtual ...`** trên các Navigation Properties (trong EF6 Lazy Loading bật mặc định khi có `virtual`; còn trong **EF Core**, Lazy Loading **tắt mặc định** để tránh N+1 — nếu muốn dùng phải cài thêm gói `Microsoft.EntityFrameworkCore.Proxies` và gọi `.UseLazyLoadingProxies()`!).',
      '⚠️ Liên hệ hay giữa NET2 và NET5: Nhờ hiểu bản chất `virtual`/`override`, bạn sẽ nhớ vĩnh viễn tại sao Lazy Loading cần chữ `virtual` mà không bao giờ phải học vẹt!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1340,
    questionText: 'Trong Entity Framework, phương thức nào được dùng để thực hiện **Eager Loading** (Nạp sớm các thực thể liên quan ngay trong cùng một lần truy vấn SQL `JOIN` từ đầu — câu hỏi trong `net_csharp_test2_ef.json` & đề cuối kỳ DUT)?',
    options: [
      'Phương thức mở rộng **`.Include(...)`** (ví dụ `db.Students.Include(s => s.Standard).ToList()`, nằm trong `Microsoft.EntityFrameworkCore` hoặc `System.Data.Entity`).',
      'Phương thức `.Attach(...)` (chỉ đính kèm một đối tượng đã có trong RAM vào `ChangeTracker` ở trạng thái `Unchanged`, không hề truy vấn DB).',
      'Phương thức `.SaveChanges()` (chỉ dùng để lưu các thay đổi `INSERT`/`UPDATE`/`DELETE` xuống CSDL).',
      'Phương thức `.AsNoTracking()` (chỉ dùng để tắt theo dõi thay đổi, hoàn toàn không nạp thêm bảng quan hệ).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: **Eager Loading** nạp thực thể chính cùng với các thực thể liên quan chỉ định ngay trong một chuyến đi (single round-trip) xuống cơ sở dữ liệu thông qua phương thức **`.Include(navigationPropertyPath)`**.',
      '✅ Giải thích đáp án đúng: `db.Students.Include(s => s.Standard).ToList()` sinh ra câu lệnh SQL có mệnh đề `INNER JOIN` (hoặc `LEFT JOIN` nếu FK tùy chọn) lấy trọn dữ liệu của cả `Student` và `Standard` ngay từ đầu, giải quyết triệt để lỗi `null` trên thuộc tính điều hướng khi tắt Lazy Loading cũng như chống lỗi N+1 queries!',
      '⚠️ Lưu ý thực hành rất hay bị quên: Nếu bạn truy vấn `var s = db.Students.First();` trên EF Core (mặc định tắt Lazy Loading) mà **quên `.Include(x => x.Standard)`**, thì dù dưới DB cột khóa ngoại `s.StdId` có giá trị `= 2`, thuộc tính đối tượng **`s.Standard` trên C# vẫn sẽ bằng `null`**!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1330,
    questionText: 'Khi cấu hình kiểu dữ liệu tiền tệ `public decimal Price { get; set; }` trong lớp `Product` bằng EF Core Code First trên SQL Server mà KHÔNG khai báo độ chính xác (Precision & Scale), EF Core sẽ phát cảnh báo gì lúc tạo Migration và cách cấu hình chuẩn bằng Fluent API / Data Annotation là gì?',
    options: [
      'Cảnh báo nguy cơ làm tròn mất số lẻ do chưa chỉ định Precision/Scale; khắc phục bằng `.Property(p => p.Price).HasPrecision(18, 2)` hoặc `[Precision(18, 2)]`.',
      'EF Core tự động biến mọi thuộc tính `decimal` thành cột văn bản `varchar(50)` dưới SQL Server mà không có bất kỳ cảnh báo nào.',
      'Kiểu `decimal` bị cấm hoàn toàn trong EF Code First; mọi cột giá tiền bắt buộc phải khai báo bằng kiểu `bool` hoặc `char`.',
      'Chỉ cần gắn thuộc tính `[EmailAddress]` lên `Price` là SQL Server tự động hiểu độ chính xác 18 chữ số.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Trong C#, `decimal` có độ chính xác tới 28–29 chữ số, trong khi kiểu `decimal(p, s)` dưới SQL Server mặc định là `(18, 2)` (tổng cộng 18 chữ số, trong đó có 2 chữ số sau dấu phẩy). Do đó EF Core luôn nhắc cảnh báo `No store type was specified for the decimal property \'Price\'...` để tránh làm tròn âm thầm dữ liệu tài chính!',
      '✅ Giải thích đáp án đúng: Khai báo tường minh bằng một trong ba cách chuẩn:',
      '- Fluent API (khuyên dùng, độc lập hệ quản trị DB): **`modelBuilder.Entity<Product>().Property(p => p.Price).HasPrecision(18, 2);`**',
      '- Data Annotation (EF Core 6.0+): **`[Precision(18, 2)]`**',
      '- Data Annotation chỉ định thẳng kiểu cột SQL: **`[Column(TypeName = "decimal(18,2)")]`**.',
      '⚠️ Gặp rất thường xuyên khi chạy `dotnet ef migrations add` trong đồ án thương mại điện tử / quản lý bán hàng!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1320,
    questionText: 'Sử dụng Data Annotations trong EF Code First, cặp thuộc tính nào trong `System.ComponentModel.DataAnnotations.Schema` cho phép bạn ánh xạ lớp C# `public class Student` xuống một bảng dưới SQL Server có tên tùy chỉnh là `"tbl_SinhVien"` và ánh xạ thuộc tính `FullName` xuống cột tên là `"HoVaTen"`?',
    options: [
      'Đặt **`[Table("tbl_SinhVien")]`** phía trên khai báo `class Student` và đặt **`[Column("HoVaTen")]`** phía trên thuộc tính `FullName`.',
      'Đặt `[Display(Name = "tbl_SinhVien")]` trên lớp `Student` và đặt `[Display(Name = "HoVaTen")]` trên `FullName` (`[Display]` chỉ đổi nhãn chữ trên giao diện Razor View chứ không đổi tên bảng/cột DB!).',
      'Đặt `[Key("tbl_SinhVien")]` trên lớp `Student` và đặt `[Required("HoVaTen")]` trên thuộc tính `FullName`.',
      'Đặt `[Route("tbl_SinhVien")]` trên lớp `Student` và đặt `[HttpGet("HoVaTen")]` trên thuộc tính `FullName`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Ánh xạ tên bảng & cột trong Code First):',
      '- Mặc định Code First đặt tên bảng theo **tên thuộc tính `DbSet<Student> Students` trên `DbContext`** (`"Students"`) và tên cột trùng tên Property (`"FullName"`).',
      '- Muốn tùy chỉnh bằng Data Annotations: dùng **`[Table("tbl_SinhVien", Schema = "dbo")]`** trên class và **`[Column("HoVaTen", TypeName = "nvarchar(100)")]`** trên property.',
      '- Tương đương trong Fluent API: `modelBuilder.Entity<Student>().ToTable("tbl_SinhVien").Property(s => s.FullName).HasColumnName("HoVaTen");`.',
      '✅ Giải thích đáp án đúng: `[Table("...")]` đổi tên bảng vật lý và `[Column("...")]` đổi tên cột vật lý dưới CSDL.',
      '⚠️ Phân biệt rõ với MVC UI Annotation: **`[Display(Name = "Họ và tên")]`** chỉ phục vụ hiển thị nhãn `<label asp-for="FullName">` trên giao diện Web MVC, hoàn toàn KHÔNG tác động gì tới tên cột trong SQL Server!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1310,
    questionText: 'Trong EF Code First, khi gắn Data Annotation **`[Required]`** và **`[MaxLength(150)]`** lên một thuộc tính chuỗi `public string Title { get; set; }` của lớp Entity `Book`, hai thuộc tính này tác động lên lược đồ cột được sinh ra dưới SQL Server như thế nào (và đồng thời hỗ trợ gì cho ASP.NET MVC)?',
    options: [
      'Tạo cột **`nvarchar(150) NOT NULL`** dưới SQL Server, đồng thời kích hoạt xác thực không để trống và tối đa 150 ký tự cho ASP.NET MVC.',
      'Dưới SQL Server, cột `Title` vẫn được tạo là `nvarchar(max) NULL` vì Data Annotations hoàn toàn không ảnh hưởng tới câu lệnh `CREATE TABLE` của Migrations.',
      '`[Required]` biến cột `Title` thành Khóa chính tự tăng `IDENTITY`, còn `[MaxLength(150)]` bắt buộc chuỗi phải có độ dài chính xác đúng bằng 150 ký tự không được ngắn hơn.',
      '`[Required]` và `[MaxLength(150)]` chỉ hoạt động trên số nguyên `int`, nếu đặt lên thuộc tính kiểu `string` sẽ gây lỗi biên dịch.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Sức mạnh kép của `System.ComponentModel.DataAnnotations` giữa EF Code First và ASP.NET MVC):',
      '- Trong C# truyền thống (trước khi bật Nullable Reference Types), `string` là kiểu tham chiếu nên mặc định EF Code First tạo cột **`nvarchar(max) NULL`**.',
      '- Thêm **`[Required]`** → ép cột SQL thành **`NOT NULL`**.',
      '- Thêm **`[MaxLength(150)]`** (hoặc `[StringLength(150, MinimumLength = 3)]`) → giới hạn kích thước cột SQL thành **`nvarchar(150)`** (giúp tạo được Index trên cột chuỗi vì SQL Server không cho phép đánh Index thường trên cột `nvarchar(max)`!).',
      '✅ Giải thích đáp án đúng: Vừa định hình chuẩn schema DB `nvarchar(150) NOT NULL`, vừa cung cấp quy tắc xác thực dữ liệu cho `ModelState.IsValid`!',
      '⚠️ Lưu ý với C# 8.0+ (`<Nullable>enable</Nullable>`): Khi bật Nullable Reference Types trong project .NET 6/8+, khai báo `public string Title { get; set; }` (không có dấu `?`) đã tự động được EF Core hiểu là `NOT NULL`, còn `public string? Note { get; set; }` (có dấu `?`) mới là `NULL`!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1300,
    questionText: 'Trong Fluent API của EF Core (`OnModelCreating`), bạn muốn đảm bảo cột `Email` trong bảng `Users` không bao giờ cho phép hai tài khoản đăng ký trùng địa chỉ email ở ngay tầng ràng buộc cơ sở dữ liệu (Unique Index). Câu lệnh cấu hình nào thực hiện chính xác yêu cầu này?',
    options: [
      '`modelBuilder.Entity<User>().HasIndex(u => u.Email).IsUnique();` (hoặc dùng attribute `[Index(nameof(Email), IsUnique = true)]` trên lớp `User` từ EF Core 5.0+).',
      '`modelBuilder.Entity<User>().HasKey(u => u.Email);` (biến `Email` thành Khóa chính làm mất khóa chính `Id` gốc của bảng `Users`!).',
      '`modelBuilder.Entity<User>().Ignore(u => u.Email);` (xóa bỏ cột `Email` khỏi bảng `Users`).',
      '`modelBuilder.Entity<User>().Property(u => u.Email).HasDefaultValue("unique");` (chỉ gán chuỗi mặc định `"unique"` chứ không chống trùng lặp).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Khác với Primary Key (mỗi bảng chỉ có 1 khóa chính như `Id`), một bảng thường có nhiều cột nghiệp vụ khác cũng cần đảm bảo tính duy nhất (như `Email`, `Username`, `StudentCode`, `CitizenId`) và cần tăng tốc độ tìm kiếm `WHERE Email = @p0`.',
      '✅ Giải thích đáp án đúng: **`modelBuilder.Entity<User>().HasIndex(u => u.Email).IsUnique();`** sinh ra lệnh `CREATE UNIQUE INDEX [IX_Users_Email] ON [Users] ([Email])` dưới SQL Server (hoặc có thể đánh chỉ mục ghép nhiều cột `HasIndex(u => new { u.TenantId, u.Email }).IsUnique()`).',
      '⚠️ Lưu ý: Kiểm tra `if (await db.Users.AnyAsync(u => u.Email == email))` trên code C# là cần thiết để báo lỗi thân thiện trên form, nhưng vẫn **bắt buộc phải có `.HasIndex(...).IsUnique()` dưới DB** để chặn triệt để lỗi Race Condition khi 2 request gửi lên cùng một mili-giây!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1290,
    questionText: 'Khi hai lớp `Student` và `Club` (Câu lạc bộ) có mối quan hệ **Nhiều - Nhiều thuần túy (Pure Many-to-Many)** mà bảng liên kết trung gian không cần lưu thêm cột dữ liệu phụ nào khác ngoài hai khóa ngoại, EF Core (từ phiên bản 5.0+) và EF 6 Code First xử lý như thế nào nếu bạn khai báo `public ICollection<Club> Clubs { get; set; }` ở `Student` và `public ICollection<Student> Students { get; set; }` ở `Club`?',
    options: [
      'Theo quy ước, EF tự nhận diện quan hệ Nhiều - Nhiều và **tự động sinh bảng trung gian** (như `ClubStudent`) dưới CSDL mà không bắt buộc tạo lớp thứ ba.',
      'EF báo lỗi biên dịch vì cơ sở dữ liệu quan hệ SQL Server cho phép lưu trực tiếp mảng `ICollection<Club>` vào bên trong một ô đơn của bảng `Students` không cần bảng nối.',
      'EF tự động xóa một trong hai bảng `Students` hoặc `Clubs` để ép mối quan hệ về dạng Một - Một.',
      'EF tạo ra 100 cột `ClubId1`, `ClubId2`... `ClubId100` nằm ngang bên trong bảng `Students`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (**Skip Navigation Many-to-Many** trong EF6 và EF Core 5.0+):',
      '- Khi cả hai thực thể cùng chứa collection trỏ sang nhau (`ICollection<Club>` ↔ `ICollection<Student>`), EF tự động tạo bảng nối trung gian (Join Table) ở tầng CSDL quan hệ (có thể tùy chỉnh tên bảng nối bằng Fluent API `.HasMany(s => s.Clubs).WithMany(c => c.Students).UsingEntity(j => j.ToTable("StudentClubs"))`).',
      '✅ Giải thích đáp án đúng: Giúp code C# cực kỳ tự nhiên (`student.Clubs.Add(musicClub);` hoặc `db.Students.Include(s => s.Clubs)`).',
      '⚠️ Khi nào nên tạo lớp trung gian thứ ba tường minh (như `Enrollment`)? Ngay khi bảng trung gian cần **lưu thêm cột thông tin nghiệp vụ (payload)** như `JoinedDate`, `RoleInClub`, `Grade` — lúc đó ta tách thành 2 quan hệ `1–N` tường minh `Student (1) — (N) Enrollment (N) — (1) Course`!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1280,
    questionText: 'Phát biểu nào sau đây là ĐÚNG về cách thức Entity Framework thực thi các thao tác thêm, sửa, xóa dữ liệu xuống cơ sở dữ liệu (câu `CK#15` đề thi cuối kỳ .NET DUT & `Test 2`)?',
    options: [
      'EF tự động xây dựng và thực thi câu lệnh `INSERT`, `UPDATE` hoặc `DELETE` dựa trên trạng thái **`EntityState`** của từng thực thể khi gọi `SaveChanges()`.',
      'Entity Framework hoàn toàn không có khả năng thực thi bất kỳ câu lệnh SQL thuần (Raw SQL) nào xuống cơ sở dữ liệu.',
      'Một phiên đối tượng `DbContext` duy nhất có thể theo dõi cùng lúc nhiều thể hiện đối tượng khác nhau có CÙNG giá trị Khóa chính (`Id = 1`) mà không bao giờ báo lỗi.',
      'Database Views và Table-Valued Functions bị cấm tuyệt đối không thể ánh xạ hay sử dụng với Entity Framework.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Phân tích từng phương án của câu `CK#15` đề thi cuối kỳ DUT):',
      '- **Phương án đúng**: Khi gọi `SaveChanges()`, EF đọc `EntityState` của các thực thể đang được theo dõi: `Added` → sinh `INSERT`; `Modified` → sinh `UPDATE`; `Deleted` → sinh `DELETE` (tất cả chạy gọn trong 1 database transaction mặc định!).',
      '✅ Giải thích tại sao 3 phương án nhiễu đều SAI:',
      '  1. EF **CÓ** hỗ trợ Raw SQL (`FromSqlInterpolated`, `FromSqlRaw`, `SqlQuery`, `ExecuteSqlRaw`).',
      '  2. **Identity Map Pattern**: Một phiên `DbContext` **CHỈ theo dõi tối đa 1 instance cho mỗi giá trị khóa chính** (cố track 2 instance trùng `Id = 1` sẽ ném `InvalidOperationException`!).',
      '  3. EF6 & EF Core đều hỗ trợ ánh xạ **Database Views** và **Table-Valued Functions**!',
      '⚠️ Lưu ý bẫy thi: Rất nhiều bạn quên lỗi trùng khóa trong cùng `DbContext` khi gọi `db.Update(dto)` sau khi đã gọi `db.Find(id)` trước đó mà không dùng `AsNoTracking()`!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1270,
    questionText: 'Phát biểu nào sau đây là **KHÔNG ĐÚNG (`NOT TRUE`)** khi nói về Entity Framework (câu `CK#8` đề thi cuối kỳ .NET DUT & `Test 2`)?',
    options: [
      'Entity Framework không cung cấp bất kỳ cơ chế nào để theo dõi sự thay đổi trên các đối tượng thực thể của mô hình.',
      'Entity Framework tự động quản lý việc đóng mở kết nối cơ sở dữ liệu và ánh xạ dữ liệu dòng/cột thành đối tượng C#.',
      'Entity Framework hỗ trợ sinh mã các lớp thực thể từ mô hình/CSDL (hoặc sinh CSDL từ các lớp mã nguồn theo Code First).',
      'Entity Framework cung cấp cú pháp truy vấn mạnh mẽ an toàn kiểu thông qua LINQ to Entities để truy vấn trên mô hình.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Một trong những tính năng trung tâm mạnh mẽ nhất của mọi ORM đầy đủ như Entity Framework (so với micro-ORM thuần như Dapper) chính là bộ theo dõi thay đổi tự động **`ChangeTracker`** (`context.ChangeTracker`)!',
      '✅ Giải thích đáp án đúng: Vì câu hỏi yêu cầu chọn phát biểu **SAI (`NOT TRUE`)**, khẳng định nói rằng *"EF không cung cấp cơ chế nào để theo dõi sự thay đổi của đối tượng"* là khẳng định **SAI hoàn toàn**.',
      '⚠️ Mẹo đọc đề tiếng Anh: Luôn gạch chân các từ khóa phủ định viết hoa như **`NOT TRUE`**, **`INCORRECT`**, **`EXCEPT`**, **`CANNOT`** ngay từ giây đầu tiên đọc câu hỏi!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1260,
    questionText: 'Trong Entity Framework, lớp/đối tượng nào được trả về khi gọi phương thức `context.Entry(student)` để cung cấp quyền truy cập vào thông tin trạng thái (`State`), giá trị hiện tại (`CurrentValues`), giá trị gốc (`OriginalValues`) của một thực thể đang tồn tại trong `DbContext` (câu `CK#7` đề thi cuối kỳ DUT)?',
    options: [
      'Lớp **`DbEntityEntry`** (trong EF 6, hoặc lớp tương đương **`EntityEntry`** trong EF Core).',
      'Lớp `DbSet` (đại diện cho toàn bộ tập hợp bảng thực thể chứ không phải thông tin theo dõi của một thực thể đơn lẻ).',
      'Lớp `DbContext` (đại diện cho toàn bộ phiên làm việc với cơ sở dữ liệu).',
      'Lớp `DbInfo` (tên lớp hư cấu không tồn tại trong thư viện Entity Framework).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Khi gọi `var entry = context.Entry(entity);`, EF trả về đối tượng **`DbEntityEntry<TEntity>`** (trên EF 6) / **`EntityEntry<TEntity>`** (trên EF Core). Thông qua đối tượng này bạn có thể:',
      '- Đọc hoặc ép đổi trạng thái: `entry.State = EntityState.Modified;`',
      '- Kiểm tra từng cột cụ thể có bị sửa không: `entry.Property(x => x.Email).IsModified`',
      '- So sánh giá trị trước và sau khi sửa để ghi Audit Log: `entry.OriginalValues` vs `entry.CurrentValues`',
      '- Nạp dữ liệu liên quan tường minh (Explicit Loading): `entry.Collection(...).Load()` / `entry.Reference(...).Load()`.',
      '✅ Giải thích đáp án đúng: Trong đề thi DUT (`CK#7` & `Test 2`), đáp án chuẩn là **`DbEntityEntry`** (và trên EF Core là `EntityEntry`).',
      '⚠️ Mẹo ghi nhớ: `DbContext` = phiên làm việc; `DbSet<T>` = bảng tập hợp; `DbEntityEntry` / `EntityEntry` = hồ sơ theo dõi của 1 thực thể cụ thể!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1250,
    questionText: 'Mặc định khi bạn gọi `db.SaveChanges()` trong một lần để lưu đồng thời 1 đơn hàng mới (`Order`) cùng 5 dòng chi tiết đơn hàng (`OrderItems`), nếu tới dòng chi tiết thứ 5 bị lỗi vi phạm ràng buộc dưới SQL Server thì 1 đơn hàng và 4 dòng chi tiết đầu tiên có bị lưu dở dang vào cơ sở dữ liệu hay không?',
    options: [
      'KHÔNG bị lưu dở dang: mặc định mỗi lần `SaveChanges()` tự bọc tất cả lệnh trong một **Database Transaction** và tự **Rollback** toàn bộ nếu có bất kỳ lệnh nào lỗi.',
      'CÓ bị lưu dở dang: 1 đơn hàng và 4 dòng chi tiết đầu tiên vẫn nằm vĩnh viễn trong CSDL vì `SaveChanges()` không hề sử dụng giao dịch cơ sở dữ liệu.',
      '`SaveChanges()` tự động bỏ qua dòng thứ 5 bị lỗi mà không ném ngoại lệ nào và báo lưu thành công cả 5 dòng.',
      'EF xóa sạch toàn bộ các đơn hàng cũ của những khách hàng khác đã lưu từ tuần trước mỗi khi có một dòng mới bị lỗi.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (**Unit of Work & Default Transaction Behavior** của `DbContext.SaveChanges()`):',
      '- Bản thân `DbContext` chính là cài đặt chuẩn của mẫu thiết kế **Unit of Work**. Mặc định trong cả EF6 lẫn EF Core, **một lời gọi `SaveChanges()` (hoặc `SaveChangesAsync()`) luôn tự động thực thi tất cả các thao tác thay đổi bên trong một Database Transaction duy nhất**: hoặc thành công tất cả (`Commit`), hoặc thất bại tất cả (`Rollback`)!',
      '✅ Giải thích đáp án đúng: Bạn không cần mở `BeginTransaction()` thủ công nếu tất cả thay đổi đều gom chung vào **một lần gọi `SaveChanges()`** duy nhất ở cuối hàm.',
      '⚠️ Khi nào CẦN dùng `using var tran = await db.Database.BeginTransactionAsync();` thủ công? Khi một quy trình nghiệp vụ bắt buộc phải gọi **`SaveChanges()` nhiều lần liên tiếp** (hoặc kết hợp vừa gọi `SaveChanges()` của EF vừa chạy thêm một lệnh `ExecuteSqlInterpolated` / Stored Procedure ngoài) mà vẫn muốn tất cả các bước đó cùng thuộc chung 1 giao dịch nguyên tử!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1240,
    questionText: 'Trong kiến trúc ứng dụng Web ASP.NET Core MVC kết hợp Entity Framework Core Code First, chuỗi kết nối CSDL được đăng ký vào Dependency Injection Container trong tệp `Program.cs` bằng phương thức nào và vòng đời dịch vụ (Service Lifetime) mặc định của `DbContext` là gì?',
    options: [
      'Đăng ký bằng **`builder.Services.AddDbContext<AppDbContext>(...)`** với vòng đời mặc định là **`Scoped`** (1 thể hiện cho mỗi HTTP Request).',
      'Đăng ký bằng `builder.Services.AddSingleton<AppDbContext>()` để tất cả 10.000 người dùng truy cập web cùng lúc chia sẻ chung duy nhất một đối tượng `AppDbContext` trên đa luồng.',
      'Bắt buộc phải viết cứng chuỗi kết nối bên trong từng tệp giao diện Razor `.cshtml` và không được đăng ký `DbContext` vào `Program.cs`.',
      'Phương thức `AddDbContext` chỉ tồn tại trong dự án Console chứ không được phép sử dụng trong dự án ASP.NET Core MVC.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cầu nối cực kỳ quan trọng giữa **EF Code First (NET5)** và **ASP.NET Core MVC (NET6)**:',
      '- Trong `Program.cs`, ta đọc chuỗi kết nối từ `appsettings.json` (`builder.Configuration.GetConnectionString("DefaultConnection")`) và đăng ký bằng **`builder.Services.AddDbContext<AppDbContext>(...)`**.',
      '- Mặc định `AddDbContext` đăng ký `AppDbContext` với vòng đời **`ServiceLifetime.Scoped`**: tạo đúng 1 `DbContext` cho mỗi HTTP Request (đảm bảo tất cả Repositories/Services tham gia xử lý request đó dùng chung một Unit of Work!) và tự động gọi `Dispose()` trả kết nối về Pool ngay khi HTTP Response gửi xong.',
      '✅ Giải thích đáp án đúng: **`AddDbContext`** + vòng đời **`Scoped`** là chuẩn kiến trúc số 1 của .NET hiện đại.',
      '⚠️ Tại sao CẤM đăng ký `DbContext` là `Singleton`? Vì `DbContext` **KHÔNG an toàn đa luồng (NOT thread-safe)** và `ChangeTracker` của nó sẽ tích tụ hàng triệu thực thể qua thời gian gây tràn bộ nhớ RAM (Memory Leak) và nổ lỗi đồng thời ngay khi 2 người dùng bấm web cùng lúc!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1235,
    questionText: 'Trong lớp kế thừa `DbContext` của EF Core, sự khác nhau giữa hai phương thức ảo `OnConfiguring(DbContextOptionsBuilder optionsBuilder)` và `OnModelCreating(ModelBuilder modelBuilder)` là gì?',
    options: [
      '`OnConfiguring` cấu hình nhà cung cấp DB, chuỗi kết nối và logging; còn `OnModelCreating` cấu hình ánh xạ bảng, cột, khóa và quan hệ bằng **Fluent API**.',
      '`OnConfiguring` dùng để cấu hình khóa chính và quan hệ 1–N bằng Fluent API, còn `OnModelCreating` chỉ dùng để điền mật khẩu tài khoản SQL Server.',
      '`OnModelCreating` được gọi lặp lại hàng nghìn lần ở mỗi câu truy vấn `SELECT`, trong khi `OnConfiguring` chỉ dùng để xóa bảng.',
      'Hai phương thức `OnConfiguring` và `OnModelCreating` chỉ có trong ADO.NET `DataSet`, hoàn toàn không tồn tại trong lớp `DbContext`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Hai phương thức `protected override` trụ cột trong lớp `AppDbContext : DbContext`):',
      '1. **`OnConfiguring(DbContextOptionsBuilder optionsBuilder)`**: cấu hình **cách kết nối & vận hành hạ tầng** (ví dụ `if (!optionsBuilder.IsConfigured) optionsBuilder.UseSqlServer("...");`, `.LogTo(Console.WriteLine)` — rất tiện cho app WinForms/Console không dùng DI Container; còn trên ASP.NET Core MVC thường truyền qua constructor `public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)`).',
      '2. **`OnModelCreating(ModelBuilder modelBuilder)`**: cấu hình **mô hình dữ liệu Code First bằng Fluent API** (chỉ chạy 1 lần lúc khởi tạo để biên dịch và cache siêu dữ liệu Model cho toàn ứng dụng!).',
      '✅ Giải thích đáp án đúng: Phân biệt rõ cấu hình hạ tầng kết nối (`OnConfiguring`) và cấu hình ánh xạ mô hình Fluent API (`OnModelCreating`).',
      '⚠️ Mẹo dự án lớn có hàng chục bảng: Thay vì viết hàng nghìn dòng trong `OnModelCreating`, bạn tách cấu hình từng bảng ra các lớp cài đặt `IEntityTypeConfiguration<Student>` rồi gọi 1 dòng duy nhất `modelBuilder.ApplyConfigurationsFromAssembly(typeof(AppDbContext).Assembly);`!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1230,
    questionText: 'Khi tổ chức kế thừa hướng đối tượng trong EF Code First (ví dụ lớp cha `Person` có hai lớp con `Student : Person` và `Teacher : Person` cùng được quản lý bởi `DbContext`), chiến lược ánh xạ kế thừa mặc định (**Default Inheritance Mapping Strategy**) mà EF sử dụng là chiến lược nào?',
    options: [
      'Chiến lược **TPH (Table-Per-Hierarchy)**: gộp hệ phân cấp kế thừa vào **1 bảng duy nhất** kèm cột phân biệt loại **`Discriminator`**.',
      'Chiến lược **TPT (Table-Per-Type)**: mặc định luôn tách riêng thành 3 bảng rời và thực hiện `JOIN` ở mọi câu truy vấn mà không cần cấu hình gì thêm.',
      'Chiến lược **TPC (Table-Per-Concrete-Type)**: mặc định nhân bản tất cả các cột chung xuống từng bảng con độc lập không có bảng cha.',
      'EF Code First cấm tuyệt đối quan hệ kế thừa giữa các lớp Entity C# và sẽ báo lỗi biên dịch nếu một Entity kế thừa từ một lớp khác.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (3 chiến lược ánh xạ kế thừa OOP → CSDL quan hệ trong EF Code First):',
      '1. **TPH — Table-Per-Hierarchy (MẶC ĐỊNH trong cả EF6 & EF Core!)**: gộp vào **1 bảng vật lý duy nhất** kèm cột ẩn **`Discriminator`** để phân biệt dòng nào là `Student`, dòng nào là `Teacher` — cho tốc độ truy vấn đọc nhanh nhất vì không tốn phép `JOIN`!',
      '2. **TPT — Table-Per-Type** (`.UseTptMappingStrategy()` / `.ToTable("Students")`): bảng cha chứa cột chung, mỗi bảng con chỉ chứa khóa chính kiêm khóa ngoại và các cột riêng của con.',
      '3. **TPC — Table-Per-Concrete-Type** (`.UseTpcMappingStrategy()` trên EF Core 7+): mỗi lớp cụ thể có một bảng độc lập chứa đầy đủ cả cột kế thừa lẫn cột riêng.',
      '✅ Giải thích đáp án đúng: Mặc định của EF Code First luôn là **TPH (Table-Per-Hierarchy)** kèm cột **`Discriminator`**.',
      '⚠️ Bất ngờ thú vị khi làm đồ án: Nếu bạn tạo một lớp `BaseAuditEntity` chứa `CreatedAt`, `UpdatedAt` cho mọi bảng kế thừa, hãy nhớ **KHÔNG khai báo `DbSet<BaseAuditEntity>`** (và có thể đánh dấu `public abstract class BaseAuditEntity`), nếu không EF tưởng bạn muốn gom tất cả các bảng trong hệ thống vào chung 1 bảng TPH khổng lồ có cột `Discriminator`!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1225,
    questionText: 'Trong EF Core 7.0+ / 8.0+, khi bạn cần cập nhật đồng loạt trạng thái cho `50.000` sinh viên tốt nghiệp (`UPDATE Students SET IsGraduated = 1 WHERE GradYear = 2026`) với hiệu năng cao nhất mà KHÔNG CẦN kéo `50.000` đối tượng vào RAM của `ChangeTracker`, phương thức LINQ chuẩn nào được cung cấp sẵn?',
    options: [
      'Dùng phương thức cập nhật lô **`db.Students.Where(s => s.GradYear == 2026).ExecuteUpdate(s => s.SetProperty(x => x.IsGraduated, true))`**.',
      'Bắt buộc phải gọi `db.Students.ToList()` tải hết `50.000` đối tượng về RAM, chạy vòng lặp `foreach` sửa từng dòng rồi gọi `SaveChanges()`.',
      'Gọi `db.Students.AsNoTracking().SaveChanges()` để tự động đoán điều kiện cập nhật mà không cần viết `Where`.',
      'Sử dụng phương thức `db.Students.RemoveRange()` vì `RemoveRange` dùng để cập nhật cột `IsGraduated = true`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức thực chiến hiện đại trên EF Core 7.0+:',
      '- Cách truyền thống (`Where(...).ToList()` → `foreach` sửa → `SaveChanges()`) phải tải `50.000` dòng về RAM và gửi hàng nghìn lệnh `UPDATE` lẻ theo từng khóa chính.',
      '- Với **`.ExecuteUpdate(...)`** và **`.ExecuteDelete()`** (cùng bản bất đồng bộ `ExecuteUpdateAsync` / `ExecuteDeleteAsync`), EF Core dịch trực tiếp biểu thức LINQ thành **đúng 1 câu lệnh SQL `UPDATE ... WHERE` hoặc `DELETE ... WHERE` duy nhất** thực thi tức thì dưới SQL Server (Immediate Execution, không đi qua `ChangeTracker` và không cần gọi `SaveChanges()`)!',
      '✅ Giải thích đáp án đúng: `ExecuteUpdate` và `ExecuteDelete` kết hợp được sự an toàn kiểu của LINQ với tốc độ xử lý lô (bulk operation) thuần SQL.',
      '⚠️ Lưu ý quan trọng: Vì `ExecuteUpdate` / `ExecuteDelete` chạy thẳng dưới DB không qua `ChangeTracker`, nếu trong cùng `DbContext` đang có thực thể cũ được track trong RAM thì trạng thái trên RAM của nó chưa tự làm mới!'
    ].join('\n')
  },

  // ==================== EASY (23 câu) ====================
  {
    difficulty: 'easy',
    difficultyRating: 1150,
    questionText: 'Entity Framework (EF6 / EF Core) trong hệ sinh thái .NET thuộc nhóm công nghệ phần mềm nào?',
    options: [
      'Khung ánh xạ Đối tượng – Quan hệ (**ORM — Object-Relational Mapper**) giúp làm việc với CSDL quan hệ thông qua đối tượng C# và LINQ.',
      'Hệ quản trị cơ sở dữ liệu vật lý thay thế hoàn toàn phần mềm cài đặt Microsoft SQL Server hoặc PostgreSQL trên máy chủ.',
      'Thư viện thiết kế hoạt ảnh đồ họa 3D dành riêng cho các trò chơi điện tử chạy trên DirectX.',
      'Trình biên dịch chuyển đổi trực tiếp tệp giao diện HTML và CSS sang tệp thực thi `.exe` của Windows.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: **Entity Framework (EF)** là **ORM (Object-Relational Mapper)** chính thức của Microsoft dành cho .NET, làm cầu nối tự động ánh xạ giữa thế giới **Hướng đối tượng C#** (Classes, Objects, Properties, Navigation references) và thế giới **CSDL Quan hệ** (Tables, Rows, Columns, Foreign Keys), được xây dựng trên nền tảng kết nối ADO.NET bên dưới.',
      '✅ Giải thích đáp án đúng: EF là một **ORM framework** (nó giao tiếp với HQTCSDL như SQL Server, PostgreSQL, MySQL, SQLite chứ bản thân nó không phải là máy chủ lưu trữ CSDL!).',
      '⚠️ Hai nhánh phiên bản cần biết: **Entity Framework 6 (EF6)** là bản truyền thống trên .NET Framework; **Entity Framework Core (EF Core)** là bản viết lại từ đầu nhẹ, nhanh, đa nền tảng chuẩn cho .NET Core / .NET 5, 6, 8, 10+.'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1145,
    questionText: 'Trong Entity Framework, lớp cơ sở trung tâm nào đại diện cho một phiên làm việc (session) với cơ sở dữ liệu, chịu trách nhiệm quản lý kết nối, theo dõi thay đổi thực thể và thực hiện truy vấn cũng như lưu dữ liệu?',
    options: [
      'Lớp `DbContext` (lớp ngữ cảnh cơ sở dữ liệu của ứng dụng kế thừa từ `DbContext`).',
      'Lớp `DataSet` (lớp bộ nhớ ngắt kết nối của ADO.NET thuần, không phải lớp ngữ cảnh của Entity Framework).',
      'Lớp `Controller` (lớp điều phối HTTP Request của ASP.NET MVC).',
      'Lớp `Form` (lớp cửa sổ giao diện của Windows Forms).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: **`DbContext`** (trong `Microsoft.EntityFrameworkCore` hoặc `System.Data.Entity` của EF6) là trái tim của Entity Framework, kết hợp hai mẫu thiết kế kinh điển là **Unit of Work** (gom và lưu thay đổi theo phiên giao dịch) và **Repository** (thông qua các thuộc tính `DbSet<TEntity>`).',
      '✅ Giải thích đáp án đúng: Mọi dự án EF Code First đều bắt đầu bằng việc tạo lớp ngữ cảnh kế thừa từ **`DbContext`**.',
      '⚠️ Lưu ý: `DbContext` cài đặt giao diện `IDisposable`, nên khi tự khởi tạo thủ công trong WinForms/Console luôn phải bọc trong khối `using (var db = new AppDbContext()) { ... }`!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1140,
    questionText: 'Bên trong lớp kế thừa `DbContext`, kiểu thuộc tính Generic nào được khai báo để đại diện cho một bảng tập hợp các thực thể cùng loại dùng cho việc truy vấn LINQ và các thao tác CRUD (ví dụ `public ...<Student> Students { get; set; }`)?',
    options: [
      'Kiểu `DbSet<TEntity>` (ví dụ `public DbSet<Student> Students { get; set; }`).',
      'Kiểu `DataTable<TEntity>` (không tồn tại kiểu Generic `DataTable<T>` trong .NET).',
      'Kiểu `SqlDataReader<TEntity>` (luồng đọc một chiều của ADO.NET, không dùng khai báo bảng trong `DbContext`).',
      'Kiểu `ActionResult<TEntity>` (kiểu trả về của Action trong ASP.NET Web API / MVC).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Mỗi thuộc tính **`public DbSet<TEntity> PluralName { get; set; }`** khai báo trong `DbContext` ánh xạ tới một bảng thực thể trong cơ sở dữ liệu và cài đặt sẵn `IQueryable<TEntity>` để bạn viết truy vấn LINQ (`db.Students.Where(...)`) cũng như gọi `.Add()`, `.Update()`, `.Remove()`, `.Find()`.',
      '✅ Giải thích đáp án đúng: Tập hợp thực thể trong `DbContext` luôn có kiểu **`DbSet<TEntity>`**.',
      '⚠️ Quy ước đặt tên bảng Code First: Nếu bạn đặt tên thuộc tính là `public DbSet<Student> Students { get; set; }`, Code First sẽ tạo tên bảng dưới SQL Server đúng theo tên thuộc tính `DbSet` là **`Students`**!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1135,
    questionText: 'Trong Entity Framework, phương thức nào của `DbContext` phải được gọi để chính thức ghi nhận và lưu toàn bộ các thao tác thêm, sửa, xóa thực thể đã thực hiện trong ngữ cảnh xuống cơ sở dữ liệu vật lý (câu hỏi trong `Test 2` & đề cuối kỳ DUT)?',
    options: [
      'Phương thức `SaveChanges()` (hoặc phiên bản bất đồng bộ `await db.SaveChangesAsync()`).',
      'Phương thức `Commit()` (phương thức riêng của đối tượng `DbContextTransaction`, không có trực tiếp trên `DbContext`).',
      'Phương thức `Flush()` (tên phương thức của Hibernate bên Java, không tồn tại trên `DbContext` của .NET).',
      'Phương thức `AcceptChanges()` (phương thức đặt lại cờ trạng thái trên `DataSet` của ADO.NET).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Các lệnh như `db.Students.Add(sv)`, `sv.Name = "Mới"`, hay `db.Students.Remove(sv)` **chỉ mới thay đổi trạng thái trong bộ nhớ `ChangeTracker` trên RAM**, hoàn toàn CHƯA gửi lệnh SQL nào xuống Database! Chỉ khi bạn gọi **`db.SaveChanges()`** (trả về `int` số bản ghi bị tác động dưới DB) hoặc **`await db.SaveChangesAsync()`**, EF mới sinh và thực thi SQL `INSERT` / `UPDATE` / `DELETE`!',
      '✅ Giải thích đáp án đúng: Lưu mọi thay đổi xuống CSDL trên `DbContext` là **`SaveChanges()`** / **`SaveChangesAsync()`**.',
      '⚠️ Lỗi cực hay gặp của người mới học EF: Viết `db.Students.Add(student); return RedirectToAction("Index");` mà **quên gọi `db.SaveChanges()`**, dẫn đến quay về danh sách không thấy sinh viên mới đâu!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1130,
    questionText: 'Có thể xây dựng mô hình thực thể và phát triển ứng dụng với Entity Framework khi CHƯA HỀ CÓ SẴN một cơ sở dữ liệu tồn tại từ trước hay không, và hướng tiếp cận nào cho phép tạo CSDL trực tiếp từ các lớp mã nguồn C# (chuẩn hóa 4 đáp án từ câu `CK#26` đề thi cuối kỳ DUT)?',
    options: [
      'Hoàn toàn **CÓ (`Yes`)**: thông qua hướng tiếp cận **Code First**, lập trình viên viết các lớp Entity C# và `DbContext` trước rồi để EF tự động khởi tạo cơ sở dữ liệu và các bảng tương ứng.',
      'Hoàn toàn **KHÔNG (`No`)**: Entity Framework bắt buộc lúc nào cũng phải mở SQL Server Management Studio tạo tay toàn bộ các bảng trước thì mới tạo được project C#.',
      'Chỉ tạo được nếu cơ sở dữ liệu là tệp văn bản `.txt`, còn với SQL Server hay PostgreSQL thì Code First không thể tạo bảng.',
      'Chỉ tạo được tối đa 1 bảng duy nhất không có khóa chính, không thể tạo các mối quan hệ khóa ngoại giữa nhiều bảng.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Đây chính là câu hỏi `CK#26` trong đề cuối kỳ DUT (và từng là câu bị thiếu đáp án trong `Test 2` cũ, nay đã được chuẩn hóa đủ 4 phương án rõ ràng!). Với **Code First** (cũng như Model First trong EF6), bạn hoàn toàn **không cần có sẵn Database từ trước** — EF sẽ tự đọc mô hình C# và chạy lệnh `CREATE DATABASE` + `CREATE TABLE` kèm đầy đủ Primary Keys, Foreign Keys và Indexes!',
      '✅ Giải thích đáp án đúng: **Yes — Code First** cho phép khởi tạo toàn bộ lược đồ CSDL trực tiếp từ các lớp C#.',
      '⚠️ Lưu ý thêm: Thậm chí tên gọi "Code First" cũng dùng được cho trường hợp ánh xạ bằng code C# thuần (không dùng file `.edmx`) vào một Database có sẵn.'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1125,
    questionText: 'Trong thuật ngữ Entity Framework Code First, khái niệm **POCO Class** (khi nói các lớp Entity như `Student`, `Product` là các lớp POCO) là viết tắt của cụm từ nào và mang ý nghĩa gì?',
    options: [
      '**Plain Old CLR Object**: các lớp C# thuần túy, sạch gọn không bắt buộc kế thừa từ lớp cơ sở đặc biệt nào của Entity Framework.',
      '**Private Object Connection Only**: các lớp bắt buộc phải khai báo tất cả thuộc tính là `private` và chỉ kết nối được với một bảng duy nhất.',
      '**Persistent Offline Cache Object**: các tập tin nhị phân tạm lưu trong thư mục `Temp` của hệ điều hành Windows.',
      '**Precompiled Output Command Object**: các thủ tục lưu trữ viết bằng ngôn ngữ hợp ngữ Assembly dưới SQL Server.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Ở phiên bản EF 1.0 rất cũ, mọi lớp thực thể bị ép phải kế thừa từ `EntityObject` nặng nề làm tầng Domain dính chặt vào thư viện EF. Từ EF 4.1+ Code First đến EF Core hiện nay, các lớp thực thể là **POCO (Plain Old CLR Object — tương tự POJO bên Java)**: chỉ là một `public class Student` bình thường hoàn toàn độc lập, sạch sẽ, dễ kiểm thử Unit Test!',
      '✅ Giải thích đáp án đúng: `POCO` = **Plain Old CLR Object**.',
      '⚠️ Lợi ích kiến trúc Clean / 3-Layer: Nhờ Entity là POCO thuần, bạn có thể đặt các lớp Entity ở project `Domain` / `Core` trung tâm mà project `Domain` không cần cài gói phụ thuộc SQL Server!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1120,
    questionText: 'Khi bạn khởi tạo một đối tượng mới `var sv = new Student { Name = "Lan" };` và gọi phương thức `db.Students.Add(sv);` (trước khi gọi `db.SaveChanges()`), trạng thái `EntityState` của đối tượng `sv` trong `ChangeTracker` là gì?',
    options: [
      'Trạng thái `EntityState.Added` (chờ sinh câu lệnh SQL `INSERT` khi gọi `SaveChanges()`).',
      'Trạng thái `EntityState.Modified` (dành cho thực thể đã tồn tại dưới DB bị chỉnh sửa thuộc tính).',
      'Trạng thái `EntityState.Deleted` (dành cho thực thể bị gọi `Remove` chờ xóa khỏi DB).',
      'Trạng thái `EntityState.Detached` (trạng thái khi đối tượng mới `new` xong nhưng CHƯA gọi `db.Students.Add(sv)`).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Vòng đời 5 trạng thái **`EntityState`** trong Entity Framework cần thuộc nằm lòng):',
      '1. `Detached`: vừa `new Student()` trên RAM (hoặc nạp qua `AsNoTracking()`), Context chưa biết tới nó.',
      '2. **`Added`**: sau khi gọi **`db.Students.Add(sv)`** → chờ `SaveChanges()` chạy **`INSERT`**.',
      '3. `Unchanged`: vừa truy vấn từ DB lên chưa sửa gì, hoặc vừa **`SaveChanges()` thành công xong**.',
      '4. `Modified`: thực thể đang `Unchanged` bị gán giá trị mới cho thuộc tính (hoặc gọi `db.Update(sv)`) → chờ `SaveChanges()` chạy **`UPDATE`**.',
      '5. `Deleted`: sau khi gọi `db.Students.Remove(sv)` → chờ `SaveChanges()` chạy **`DELETE`** (sau khi xóa xong chuyển sang `Detached`).',
      '✅ Giải thích đáp án đúng: Ngay sau `db.Students.Add(sv)` và trước `SaveChanges()`, trạng thái là **`EntityState.Added`**!',
      '⚠️ Điểm cộng cực tiện sau `SaveChanges()`: Với cột khóa chính tự tăng `IDENTITY`, ngay sau dòng `db.SaveChanges()`, EF tự động đọc ID mới sinh dưới SQL Server gán ngược vào thuộc tính **`sv.Id`** cho bạn dùng ngay!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1115,
    questionText: 'Để đánh dấu xóa một thực thể `student` đã nạp từ `DbContext` và thực hiện xóa bản ghi đó khỏi cơ sở dữ liệu trong Entity Framework, cặp câu lệnh chuẩn xác là gì?',
    options: [
      'Gọi `db.Students.Remove(student);` rồi gọi `db.SaveChanges();` để thực thi câu lệnh SQL `DELETE`.',
      'Chỉ cần gán biến `student = null;` trong C# là bản ghi dưới SQL Server tự động bị xóa theo khi Garbage Collector chạy.',
      'Gọi `db.Students.Clear();` vì `DbSet<T>` hỗ trợ xóa trắng toàn bộ bảng bằng phương thức `Clear()` không tham số.',
      'Gọi `student.Dispose();` trên đối tượng POCO `Student` mà không cần thông qua `DbContext`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Để xóa một bản ghi qua EF, bạn truyền thực thể đó vào **`db.Students.Remove(student)`** (hoặc `db.Remove(student)`, hoặc xóa nhiều bản ghi một lúc bằng **`db.Students.RemoveRange(listToDelete)`**), làm `EntityState` chuyển sang `Deleted`, rồi gọi **`db.SaveChanges()`** để gửi lệnh `DELETE FROM [Students] WHERE [Id] = @p0` xuống CSDL.',
      '✅ Giải thích đáp án đúng: Luôn là cặp **`Remove(entity)` + `SaveChanges()`**.',
      '⚠️ Bẫy người mới: Gán `student = null;` chỉ làm biến cục bộ C# không trỏ vào vùng nhớ RAM nữa, hoàn toàn không thông báo gì cho `DbContext` và không bao giờ xóa dữ liệu dưới SQL Server!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1110,
    questionText: 'Trong cửa sổ **Package Manager Console (PMC)** của Visual Studio (hoặc tương ứng trên **.NET CLI** ở Terminal), cặp lệnh chuẩn dùng để (1) Tạo một bản Migration mới đặt tên `InitialCreate` và (2) Cập nhật áp dụng bản Migration đó xuống cơ sở dữ liệu SQL Server là gì?',
    options: [
      'Trên PMC: **`Add-Migration InitialCreate`** rồi **`Update-Database`** (CLI: `dotnet ef migrations add` / `database update`).',
      'Trên PMC: `Create-Table InitialCreate` rồi `Save-Database` (CLI: `dotnet ef table create` / `database save`).',
      'Trên PMC: `New-Schema InitialCreate` rồi `Push-SqlServer` (CLI: `dotnet ef schema new` / `sqlserver push`).',
      'Trên PMC: `Remove-Migration InitialCreate` rồi `Drop-Database` (CLI: `dotnet ef migrations remove` / `database drop`).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Bảng đối chiếu lệnh EF Migrations giữa Visual Studio PMC và Cross-platform .NET CLI — bắt buộc nhớ cả hai!):',
      '- Tạo Migration mới: **`Add-Migration <Name>`** (PMC, cần gói `Microsoft.EntityFrameworkCore.Tools`) ↔ **`dotnet ef migrations add <Name>`** (CLI, cần gói `Microsoft.EntityFrameworkCore.Design`).',
      '- Áp dụng lên Database: **`Update-Database`** (PMC) ↔ **`dotnet ef database update`** (CLI).',
      '- Gỡ Migration cuối chưa chạy: **`Remove-Migration`** (PMC) ↔ **`dotnet ef migrations remove`** (CLI).',
      '✅ Giải thích đáp án đúng: Ghi nhớ chính xác cả bộ lệnh PMC lẫn `dotnet ef` CLI phục vụ cả thi lý thuyết lẫn làm đồ án trên Windows/macOS.',
      '⚠️ Lưu ý với EF6 cũ: Riêng trên EF6 (`.NET Framework` cũ), lần đầu tiên trước khi gọi `Add-Migration` còn có thêm lệnh khởi tạo thư mục Migrations là `Enable-Migrations` (trên EF Core không cần `Enable-Migrations` nữa, gõ thẳng `Add-Migration` là tự tạo luôn!).'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1105,
    questionText: 'Data Annotation nào trong `System.ComponentModel.DataAnnotations` được đặt phía trên một thuộc tính của lớp Entity Code First (ví dụ `public string MaHocPhan { get; set; }`) để chỉ định tường minh thuộc tính đó là **Khóa chính (Primary Key)** của bảng?',
    options: [
      'Thuộc tính `[Key]`.',
      'Thuộc tính `[Primary]`.',
      'Thuộc tính `[Identity]`.',
      'Thuộc tính `[IndexKey]`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Khi tên thuộc tính khóa chính không tuân theo quy ước `Id` hay `<ClassName>Id` (ví dụ đặt tên tiếng Việt `MaHocPhan`, `MaSinhVien`, hoặc `ISBN`), ta đặt Data Annotation **`[Key]`** ngay phía trên thuộc tính đó (hoặc dùng Fluent API `.HasKey(c => c.MaHocPhan)`).',
      '✅ Giải thích đáp án đúng: Tên chuẩn duy nhất trong `System.ComponentModel.DataAnnotations` cho khóa chính đơn là **`[Key]`**.',
      '⚠️ Bẫy thường gặp: Không tồn tại `[Primary]` hay `[Identity]` trong Data Annotations (muốn cấu hình tự tăng hay không tự tăng phải dùng `[DatabaseGenerated(DatabaseGeneratedOption.Identity / None)]`)!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1100,
    questionText: 'Data Annotation nào trong `System.ComponentModel.DataAnnotations.Schema` được sử dụng để chỉ định tường minh thuộc tính nào là cột **Khóa ngoại (Foreign Key)** liên kết với thuộc tính điều hướng (Navigation Property) tương ứng trong lớp Entity Code First?',
    options: [
      'Thuộc tính `[ForeignKey("Faculty")]`.',
      'Thuộc tính `[ReferenceKey("Faculty")]`.',
      'Thuộc tính `[ExternalKey("Faculty")]`.',
      'Thuộc tính `[RelationKey("Faculty")]`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Nếu bạn đặt tên khóa ngoại theo đúng quy ước như `public int FacultyId { get; set; }` đi kèm `public Faculty Faculty { get; set; }`, Code First tự nhận diện không cần attribute. Nhưng khi tên khóa ngoại đặt khác quy ước (ví dụ `MaKhoa` hoặc `StdId`), bạn gắn **`[ForeignKey(nameof(Faculty))]`** trên `MaKhoa` (hoặc gắn `[ForeignKey(nameof(MaKhoa))]` trên `Faculty` — cả hai vị trí đều hợp lệ!).',
      '✅ Giải thích đáp án đúng: Chỉ định khóa ngoại bằng Data Annotation là **`[ForeignKey("...")]`**.',
      '⚠️ Mẹo dùng `nameof(...)`: Viết `[ForeignKey(nameof(Faculty))]` thay vì gõ chuỗi tay `"Faculty"` giúp trình biên dịch kiểm tra lỗi chính tả ngay lúc compile và hỗ trợ đổi tên Refactor an toàn!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1095,
    questionText: 'Trong một lớp Entity Code First `Student`, thuộc tính `public Faculty Faculty { get; set; }` (hoặc `public ICollection<Enrollment> Enrollments { get; set; }`) cho phép di chuyển qua lại giữa các đối tượng có quan hệ với nhau trên mã C# được gọi bằng thuật ngữ chuyên môn là gì?',
    options: [
      '**Navigation Property** (Thuộc tính điều hướng — gồm Reference Navigation cho đầu `1` và Collection Navigation cho đầu `Nhiều`).',
      '**Scalar Property** (Thuộc tính vô hướng — dùng để chỉ các cột dữ liệu nguyên thủy như `int Id`, `string Name`, `DateTime Dob`).',
      '**Static Field** (Biến trường tĩnh cấp lớp không ánh xạ vào thực thể).',
      '**Connection String** (Chuỗi thông tin cấu hình địa chỉ máy chủ cơ sở dữ liệu).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Phân biệt 2 loại Property trên lớp Entity của EF):',
      '1. **Scalar Properties (Thuộc tính vô hướng)**: mang giá trị dữ liệu thực tế ánh xạ trực tiếp thành từng cột vật lý trong bảng (`Id`, `FullName`, `Gpa`, `FacultyId`).',
      '2. **Navigation Properties (Thuộc tính điều hướng)**: biểu diễn mối liên kết sang thực thể khác trên đồ thị đối tượng C# (bản thân thuộc tính `public Faculty Faculty { get; set; }` không tạo cột kiểu `Faculty`, mà dựa trên cột khóa ngoại vô hướng `FacultyId` dưới DB!). Chia làm 2 dạng: **Reference Navigation** (trỏ 1 đối tượng) và **Collection Navigation** (`ICollection<T>`, `List<T>` trỏ nhiều đối tượng).',
      '✅ Giải thích đáp án đúng: Thuộc tính biểu diễn liên kết sang thực thể khác gọi là **Navigation Property**.',
      '⚠️ Thực hành tốt: Với Collection Navigation, nên khởi tạo sẵn danh sách rỗng `public ICollection<Enrollment> Enrollments { get; set; } = new List<Enrollment>();` để không bao giờ bị `NullReferenceException` khi gọi `student.Enrollments.Add(...)` trên đối tượng mới tạo!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1090,
    questionText: 'Trong Entity Framework Core, gói thư viện NuGet chính thức nào cần được cài đặt vào dự án khi bạn muốn sử dụng `DbContext` kết nối và làm việc với hệ quản trị cơ sở dữ liệu **Microsoft SQL Server**?',
    options: [
      'Gói `Microsoft.EntityFrameworkCore.SqlServer`.',
      'Gói `Microsoft.AspNetCore.Authentication.JwtBearer`.',
      'Gói `Newtonsoft.Json`.',
      'Gói `System.Windows.Forms.DataVisualization`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Kiến trúc Provider mô-đun của EF Core): EF Core tách phần lõi ORM và phần giao tiếp từng HQTCSDL thành các gói Database Provider riêng biệt:',
      '- **SQL Server**: **`Microsoft.EntityFrameworkCore.SqlServer`** (`options.UseSqlServer(connStr)`)',
      '- **PostgreSQL (như Neon DB)**: `Npgsql.EntityFrameworkCore.PostgreSQL` (`options.UseNpgsql(connStr)`)',
      '- **SQLite**: `Microsoft.EntityFrameworkCore.Sqlite` (`options.UseSqlite(connStr)`)',
      '- **In-Memory (cho Unit Testing)**: `Microsoft.EntityFrameworkCore.InMemory` (`options.UseInMemoryDatabase("TestDb")`).',
      '✅ Giải thích đáp án đúng: Làm việc với MS SQL Server trên EF Core dùng gói **`Microsoft.EntityFrameworkCore.SqlServer`**.',
      '⚠️ Bộ 3 gói NuGet quen thuộc của mọi đồ án EF Core Code First trên Visual Studio: `Microsoft.EntityFrameworkCore.SqlServer` + `Microsoft.EntityFrameworkCore.Tools` (cho lệnh PMC `Add-Migration`) + `Microsoft.EntityFrameworkCore.Design`!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1085,
    questionText: 'Ba hướng tiếp cận thiết kế mô hình dữ liệu truyền thống được biết đến trong Entity Framework (đặc biệt trong tài liệu giáo trình EF6 / .NET) bao gồm những hướng nào?',
    options: [
      '**Code First**, **Database First** và **Model First**.',
      '**View First**, **Controller First** và **CSS First**.',
      '**Stack First**, **Heap First** và **Garbage First**.',
      '**Button First**, **Form First** và **Dialog First**.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Giáo trình Entity Framework kinh điển chia thành 3 cách tiếp cận:',
      '- **Code First**: Viết C# Classes trước → sinh Database (hoặc map bằng code vào DB).',
      '- **Database First**: Có sẵn Database trước → sinh C# Classes & `DbContext`.',
      '- **Model First** (EF6): Vẽ lược đồ thực thể trên trình thiết kế đồ họa `.edmx` trước → sinh cả SQL tạo Database lẫn C# Classes.',
      '✅ Giải thích đáp án đúng: Bộ ba chuẩn xác là **Code First, Database First, Model First**.',
      '⚠️ Ghi chú thêm: Khi làm việc với **EF Core** mới (từ .NET Core trở đi), tệp đồ họa `.edmx` đã được loại bỏ nên EF Core tập trung vào 2 hướng thực chất nhất là **Code First** (qua Migrations) và **Database First** (Reverse Engineering qua `Scaffold-DbContext` / `dotnet ef dbcontext scaffold`).'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1080,
    questionText: 'Trong Entity Framework Core, phương thức nào dùng để thêm đồng loạt một danh sách gồm nhiều thực thể mới (ví dụ `List<Student> newStudents`) vào `DbSet<Student>` chỉ bằng một lời gọi gọn gàng trước khi gọi `SaveChanges()`?',
    options: [
      'Phương thức `db.Students.AddRange(newStudents);` (hoặc `AddRangeAsync`).',
      'Phương thức `db.Students.Fill(newStudents);` (phương thức của `SqlDataAdapter` trong ADO.NET).',
      'Phương thức `db.Students.Include(newStudents);` (phương thức dùng cho Eager Loading khi truy vấn).',
      'Phương thức `db.Students.Find(newStudents);` (phương thức tìm 1 thực thể theo khóa chính).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Các thao tác theo lô (Batch tracking methods) trên `DbSet<T>` trong EF gồm:',
      '- **`AddRange(entities)`**: đánh dấu thêm mới cả danh sách (`EntityState.Added`).',
      '- **`UpdateRange(entities)`**: đánh dấu cập nhật cả danh sách (`EntityState.Modified`).',
      '- **`RemoveRange(entities)`**: đánh dấu xóa cả danh sách (`EntityState.Deleted`).',
      '✅ Giải thích đáp án đúng: Thêm nhiều thực thể cùng lúc dùng **`AddRange(...)`** — không chỉ ngắn gọn hơn vòng lặp `foreach { db.Add(...); }` mà còn tối ưu hiệu năng phát hiện thay đổi (`DetectChanges` chỉ chạy 1 lần cho cả lô thay vì chạy lặp ở từng phần tử!), và khi `SaveChanges()` EF Core còn tự động gộp nhiều lệnh `INSERT` vào chung một batch gửi xuống SQL Server!',
      '⚠️ Mẹo hiệu năng EF6 cũ: Trên EF6 cũ nếu từng lỡ dùng `foreach` gọi `.Add()`, `DetectChanges` bị kích hoạt `N` lần rất chậm trong khi `AddRange` chỉ kích hoạt 1 lần!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1075,
    questionText: 'Trong Fluent API của EF Core (`OnModelCreating`), phương thức nào được gọi trên `modelBuilder.Entity<Product>()` để ánh xạ thực thể `Product` vào một tên bảng tùy chỉnh dưới cơ sở dữ liệu (tương đương với Data Annotation `[Table("Products_Catalog")]`)?',
    options: [
      'Phương thức `.ToTable("Products_Catalog")` (thuộc gói mở rộng quan hệ `Microsoft.EntityFrameworkCore`).',
      'Phương thức `.HasTableName("Products_Catalog")` (tên phương thức không tồn tại trong Fluent API).',
      'Phương thức `.SetDatabase("Products_Catalog")` (tên phương thức không tồn tại).',
      'Phương thức `.MapViewOnly("Products_Catalog")` (tên phương thức không tồn tại).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Bảng từ vựng Fluent API cơ bản trong `OnModelCreating` rất dễ nhớ):',
      '- Đổi tên bảng & schema: **`.ToTable("TenBang", "TenSchema")`** (tương đương `[Table]`).',
      '- Đổi tên cột: **`.Property(p => p.Name).HasColumnName("TenCot")`** (tương đương `[Column]`).',
      '- Khai báo khóa chính: **`.HasKey(p => p.Id)`** (tương đương `[Key]`).',
      '- Bắt buộc không null: **`.Property(p => p.Name).IsRequired()`** (tương đương `[Required]`).',
      '- Độ dài tối đa: **`.Property(p => p.Name).HasMaxLength(100)`** (tương đương `[MaxLength(100)]`).',
      '- Bỏ qua không tạo cột/bảng: **`.Ignore(p => p.Temp)`** (tương đương `[NotMapped]`).',
      '✅ Giải thích đáp án đúng: Ánh xạ tên bảng trong Fluent API luôn dùng **`.ToTable("...")`**.',
      '⚠️ Bảng đối chiếu 6 dòng trên tóm gọn 80% các câu hỏi chuyển đổi qua lại giữa Data Annotations và Fluent API trong bài kiểm tra .NET!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1070,
    questionText: 'Khi chạy lệnh `Add-Migration` lần đầu tiên trong một dự án EF Core Code First, bên cạnh tệp `<Timestamp>_<MigrationName>.cs`, EF Core còn tự động sinh ra một tệp đặc biệt tên là `<ContextName>ModelSnapshot.cs` trong thư mục `Migrations`. Tệp Snapshot này có vai trò gì?',
    options: [
      'Lưu bản chụp mô hình C# hiện tại ở lần Migration gần nhất để lần `Add-Migration` sau so sánh và tính phần chênh lệch (diff).',
      'Lưu trữ toàn bộ dữ liệu mật khẩu và danh sách khách hàng thật đang có trong cơ sở dữ liệu sản xuất của doanh nghiệp.',
      'Là tệp giao diện HTML dùng để hiển thị sơ đồ cơ sở dữ liệu trực tiếp cho khách hàng xem trên trình duyệt web.',
      'Là tệp rác tạm thời mà lập trình viên nên xóa bỏ thủ công mỗi khi thực hiện commit mã nguồn lên kho lưu trữ Git.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Khi bạn thêm một cột mới và gõ `Add-Migration AddAddress`, EF Core **KHÔNG kết nối xuống Database thật** để tính sự thay đổi (vì Database của mỗi thành viên trong nhóm có thể đang ở trạng thái khác nhau!), mà nó so sánh **các lớp C# hiện tại** với tệp **`<ContextName>ModelSnapshot.cs`** (bức ảnh chụp mô hình ở lần Migration cuối cùng) để sinh ra các lệnh `AddColumn` / `DropColumn` chính xác!',
      '✅ Giải thích đáp án đúng: `ModelSnapshot.cs` là mốc chuẩn để EF Core tính toán chênh lệch mô hình cho các bản Migration kế tiếp.',
      '⚠️ Quy tắc làm việc nhóm trên Git: **Luôn phải commit cả thư mục `Migrations` (bao gồm các file Migration VÀ file `ModelSnapshot.cs`) lên Git** — xóa hoặc bỏ sót `ModelSnapshot.cs` trong `.gitignore` sẽ khiến lần `Add-Migration` sau sinh lại toàn bộ lệnh `CREATE TABLE` từ đầu gây lỗi trùng bảng!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1065,
    questionText: 'Trong một lớp thực thể `Student` đã được truy vấn ra từ `db.Students.FirstOrDefault(s => s.Id == 1)` (mặc định có theo dõi thay đổi), khi bạn gán giá trị mới `student.Gpa = 3.85;` (khác với giá trị cũ `3.50`) nhưng CHƯA gọi `db.SaveChanges()`, trạng thái `EntityState` của `student` lúc này là gì?',
    options: [
      'Trạng thái `EntityState.Modified`.',
      'Trạng thái `EntityState.Added`.',
      'Trạng thái `EntityState.Deleted`.',
      'Trạng thái `EntityState.Detached`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Khi `student` vừa được nạp từ DB lên (không dùng `AsNoTracking`), nó bắt đầu ở trạng thái `EntityState.Unchanged` kèm bản chụp giá trị gốc `Gpa = 3.50`. Ngay khi bạn sửa `student.Gpa = 3.85;` và kiểm tra `db.Entry(student).State` (hoặc khi `DetectChanges()` chạy), EF thấy giá trị hiện tại khác giá trị gốc nên tự động chuyển trạng thái sang **`EntityState.Modified`** (và chỉ đánh dấu riêng cột `Gpa` là `IsModified = true` nên câu SQL `UPDATE` sinh ra rất gọn chỉ cập nhật đúng cột `SET [Gpa] = @p0`!).',
      '✅ Giải thích đáp án đúng: Thực thể đang track bị thay đổi giá trị thuộc tính sẽ mang trạng thái **`EntityState.Modified`**.',
      '⚠️ Chi tiết thông minh của `ChangeTracker`: Nếu giá trị cũ là `3.50` mà bạn gán lại vẫn đúng `student.Gpa = 3.50;`, EF so sánh thấy không có gì thay đổi thực sự nên vẫn giữ nguyên `Unchanged` và không tốn câu SQL `UPDATE` thừa nào!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1060,
    questionText: 'Trong EF Core, khi viết Unit Test cho tầng `Service` hoặc `Controller` mà muốn kiểm thử nhanh logic nghiệp vụ trên bộ nhớ RAM mà không cần cài đặt hay khởi chạy máy chủ SQL Server thật, nhà cung cấp (Provider) tiện lợi nào thường được sử dụng để khởi tạo `DbContextOptions`?',
    options: [
      'Nhà cung cấp `UseInMemoryDatabase("TestDb")` (hoặc SQLite `:memory:`).',
      'Nhà cung cấp `UseWindowsForms("TestDb")` trong gói giao diện Desktop.',
      'Nhà cung cấp `UseRazorViewEngine("TestDb")` trong gói giao diện Web.',
      'Nhà cung cấp `UseGarbageCollector("TestDb")` trong thư viện máy ảo CLR.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Một lợi điểm rất lớn của kiến trúc `DbContextOptions<AppDbContext>` trong EF Core là lớp `AppDbContext` nhận `options` qua Constructor: ở ứng dụng thật (`Program.cs`) ta truyền `options.UseSqlServer(connStr)`, còn trong dự án Unit Test (xUnit / NUnit / Jest-like) ta truyền **`options.UseInMemoryDatabase(Guid.NewGuid().ToString())`** (hoặc SQLite In-Memory) để chạy hàng trăm bài test cô lập trong vài phần mười giây!',
      '✅ Giải thích đáp án đúng: `UseInMemoryDatabase` (hoặc SQLite `:memory:`) là công cụ chuẩn để giả lập `DbContext` trong kiểm thử tự động.',
      '⚠️ Lưu ý thực tế: `InMemory` provider mô phỏng tập hợp trên RAM nên không kiểm tra đầy đủ Foreign Key constraints hay Transaction của SQL — nếu bài test cần kiểm tra chặt ràng buộc khóa ngoại quan hệ, `UseSqlite("DataSource=:memory:")` là lựa chọn sát SQL thật nhất!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1055,
    questionText: 'Thuộc tính `context.ChangeTracker` trên một đối tượng `DbContext` trong Entity Framework có chức năng chính là gì?',
    options: [
      'Lưu bản chụp và theo dõi trạng thái (`Added`, `Modified`, `Deleted`, `Unchanged`) của các thực thể để sinh SQL khi gọi `SaveChanges()`.',
      'Theo dõi toàn bộ lịch sử các bản commit mã nguồn C# và nhánh làm việc của lập trình viên trên kho lưu trữ đám mây GitHub.',
      'Tự động kiểm tra trên Internet và tải bản cập nhật phần mềm Visual Studio mới nhất về máy tính từ trang chủ Microsoft.',
      'Theo dõi tọa độ di chuyển con trỏ chuột và hành vi chuyển tab của người dùng trên màn hình trình duyệt web.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: **`ChangeTracker`** là bộ máy quản lý trạng thái bên trong mỗi thể hiện `DbContext`. Thông qua `context.ChangeTracker.Entries()`, bạn có thể duyệt tất cả các thực thể đang được theo dõi (rất hay dùng để tự động gán `CreatedAt = DateTime.UtcNow` cho mọi thực thể `Added` và `UpdatedAt = DateTime.UtcNow` cho mọi thực thể `Modified` ngay trước khi gọi `base.SaveChanges()`!).',
      '✅ Giải thích đáp án đúng: `ChangeTracker` quản lý theo dõi thay đổi các thực thể trong phiên `DbContext`.',
      '⚠️ Mẹo hay trên EF Core 5.0+: Phương thức `context.ChangeTracker.Clear()` giúp xóa sạch toàn bộ các thực thể đang được theo dõi trong `DbContext` hiện hành (đưa tất cả về `Detached`) khi xử lý các tác vụ chạy lô nhiều đợt!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1050,
    questionText: 'Trong Fluent API của EF Core, để thiết lập giá trị mặc định ở tầng cơ sở dữ liệu SQL Server cho cột ngày tạo `CreatedAt` bằng hàm thời gian hệ thống `GETDATE()` mỗi khi chèn bản ghi mới, phương thức nào được sử dụng?',
    options: [
      '`modelBuilder.Entity<Post>().Property(p => p.CreatedAt).HasDefaultValueSql("GETDATE()");`',
      '`modelBuilder.Entity<Post>().Property(p => p.CreatedAt).HasMaxLength(100);`',
      '`modelBuilder.Entity<Post>().HasKey(p => p.CreatedAt);`',
      '`modelBuilder.Entity<Post>().Ignore(p => p.CreatedAt);`'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Hai phương thức gán giá trị mặc định cột DB trong Fluent API):',
      '- **`.HasDefaultValue(constantValue)`**: gán một hằng số cố định (ví dụ `.HasDefaultValue(true)` cho cột `IsActive` → sinh `DEFAULT 1`, hoặc `.HasDefaultValue(0)` cho cột `ViewCount`).',
      '- **`.HasDefaultValueSql("SQL_EXPRESSION")`**: gán một biểu thức hoặc hàm của HQTCSDL (ví dụ `.HasDefaultValueSql("GETDATE()")` hoặc `"GETUTCDATE()"` hoặc `"NEWID()"` → sinh `DEFAULT (GETDATE())` dưới SQL Server).',
      '✅ Giải thích đáp án đúng: Dùng hàm SQL `GETDATE()` làm mặc định cột phải dùng **`.HasDefaultValueSql("GETDATE()")`**.',
      '⚠️ Lưu ý nhỏ: Nếu trong C# thuộc tính `DateTime CreatedAt` không nullable và bạn không gán gì, mặc định C# của `DateTime` là `0001-01-01` trùng với sentinel default nên EF Core sẽ bỏ qua không gửi `0001-01-01` để SQL Server kích hoạt `DEFAULT (GETDATE())` điền giờ hiện tại!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1045,
    questionText: 'Để xem trực tiếp các câu lệnh SQL mà Entity Framework Core tự động sinh ra và gửi xuống cơ sở dữ liệu trên cửa sổ Console / Output nhằm kiểm tra và tối ưu hiệu năng truy vấn trong lúc phát triển, cách cấu hình đơn giản nhất trên `DbContextOptionsBuilder` là gì?',
    options: [
      'Gọi `optionsBuilder.LogTo(Console.WriteLine, LogLevel.Information)` để xuất trực tiếp các câu lệnh SQL ra cửa sổ Console.',
      'Gọi phương thức `optionsBuilder.DeleteDatabase()` trước mỗi câu truy vấn LINQ để buộc SQL Server gửi báo cáo chi tiết.',
      'EF Core mã hóa kín toàn bộ câu lệnh SQL nên lập trình viên không bao giờ có cách nào xem được câu lệnh SQL sinh ra.',
      'Đặt thuộc tính `[NotMapped]` lên toàn bộ lớp `AppDbContext` để tự động in mọi câu lệnh SQL ra màn hình trình duyệt.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Khi học và làm việc với EF Code First, thói quen tốt nhất là **luôn quan sát câu SQL thực tế mà EF sinh ra**:',
      '- Trên **EF Core 5.0+**: chỉ cần 1 dòng `options.LogTo(Console.WriteLine, LogLevel.Information)` (hoặc xem sẵn trên cửa sổ Console của ASP.NET Core vốn đã tích hợp `ILogger` mặc định, hoặc gọi `query.ToQueryString()` ngay trong code/debugger để lấy chuỗi SQL của một `IQueryable`!).',
      '- Trên **EF 6**: gán `context.Database.Log = Console.WriteLine;`.',
      '✅ Giải thích đáp án đúng: `.LogTo(Console.WriteLine)` (cùng `.EnableSensitiveDataLogging()` chỉ bật ở chế độ `IsDevelopment()` để hiển thị giá trị thật của `@p0`, `@p1`) giúp phát hiện tức thì lỗi N+1 hay lỗi kéo thừa cột.',
      '⚠️ Cảnh báo bảo mật: Tuyệt đối KHÔNG bật `.EnableSensitiveDataLogging()` trên môi trường Production để tránh ghi lộ dữ liệu nhạy cảm của người dùng vào file log!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1040,
    questionText: 'Trong một ứng dụng Web ASP.NET Core MVC cần tránh nghẽn luồng máy chủ khi có nhiều người dùng truy cập đồng thời, cặp phương thức bất đồng bộ (`async` / `await`) nào của Entity Framework Core nên được ưu tiên sử dụng thay cho `.ToList()` và `.SaveChanges()` đồng bộ?',
    options: [
      'Dùng **`await db.Students.ToListAsync()`** khi truy vấn và **`await db.SaveChangesAsync()`** khi lưu dữ liệu xuống CSDL.',
      'Sử dụng `Thread.Sleep(5000)` trước khi gọi `db.Students.ToList()` để tạm dừng luồng hiện tại nhường CPU cho người dùng khác.',
      'Bọc `db.SaveChanges()` bên trong `Task.Run(() => db.SaveChanges())` trên cùng một `DbContext` từ 5 luồng chạy song song cùng lúc.',
      'Entity Framework Core chỉ hỗ trợ các phương thức đồng bộ, hoàn toàn không cung cấp các phương thức bất đồng bộ hậu tố `Async`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Thao tác chờ phản hồi I/O mạng từ Database Server là điểm nghẽn lớn nhất trong ứng dụng Web. Khi dùng **`await ...ToListAsync()`** và **`await db.SaveChangesAsync()`**, luồng ThreadPool của Web Server Kestrel được giải phóng ngay để phục vụ các HTTP Request của người dùng khác trong lúc chờ SQL Server xử lý, rồi tự tiếp tục khi có kết quả!',
      '✅ Giải thích đáp án đúng: Bộ phương thức `ToListAsync()`, `FirstOrDefaultAsync()`, `SingleOrDefaultAsync()`, `CountAsync()`, `AnyAsync()`, `FindAsync()`, `SaveChangesAsync()` là chuẩn mực trong mọi Action `public async Task<IActionResult>` của ASP.NET Core MVC.',
      '⚠️ Quy tắc an toàn bắt buộc của `DbContext` với `async`: Tuyệt đối **KHÔNG chạy 2 tác vụ `Async` song song cùng một lúc (`Task.WhenAll`) trên CÙNG một thể hiện `DbContext`** — luôn phải **`await` xong hoàn toàn** truy vấn trước rồi mới gọi truy vấn tiếp theo trên cùng `DbContext` đó (nếu không sẽ nổ lỗi `A second operation was started on this context instance before a previous operation completed`)!'
    ].join('\n')
  }
];
