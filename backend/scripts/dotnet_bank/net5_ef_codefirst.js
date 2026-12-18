// Câu hỏi và lựa chọn bằng tiếng Anh; đáp án và giải thích bằng tiếng Việt.
// source.kind phân biệt nguyên văn PDF, câu đã sửa lỗi nguồn và câu bổ sung.
module.exports = [
  {
    "difficulty": "hard",
    "difficultyRating": 1690,
    "questionText": "How do the following EF Core queries differ when Students contains one million rows?\n\n```csharp\n// Query 1:\nIQueryable<Student> q1 = db.Students;\nvar res1 = q1.Where(s => s.Gpa >= 3.6).Take(5).ToList();\n\n// Query 2:\nIEnumerable<Student> q2 = db.Students;\nvar res2 = q2.Where(s => s.Gpa >= 3.6).Take(5).ToList();\n```",
    "options": [
      "The IEnumerable query always sends TOP(5) to SQL Server.",
      "Both always generate identical SQL.",
      "DbSet<Student> does not implement IQueryable<Student>.",
      "The IQueryable query filters and limits in SQL; the IEnumerable query filters client-side while enumerating database results."
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\nIQueryable giữ cây biểu thức để EF dịch Where và Take thành điều kiện lọc và giới hạn trong SQL. Khi dùng IEnumerable rồi gọi các toán tử Enumerable, phần lọc và lấy 5 phần tử chạy phía ứng dụng. Tuy nhiên IEnumerable có thể đọc theo luồng và Take có thể dừng duyệt sớm; không được khẳng định luôn tải đủ một triệu bản ghi vào RAM. SQL không được giới hạn tương ứng nên vẫn có thể gây truyền/đọc dư dữ liệu.",
    "bankId": "NET5-S001",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1680,
    "questionText": "Assuming no other tracked changes, what is printed and persisted by the following EF Core code?\n\n```csharp\nvar student = db.Students.AsNoTracking().First(s => s.Id == 10);\nstudent.FullName = \"Updated Student\";\nint affected = db.SaveChanges();\nConsole.WriteLine($\"{db.Entry(student).State} - {affected}\");\n```",
    "options": [
      "Detached - 0; the name is not updated.",
      "Modified - 1; the name is updated.",
      "Unchanged - 0; a hidden UPDATE still occurs.",
      "InvalidOperationException when assigning FullName"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc cốt lõi về **`.AsNoTracking()`**:\n- Mặc định khi truy vấn thực thể từ `DbContext`, EF lưu bản chụp giá trị gốc (snapshot) vào **`ChangeTracker`** để theo dõi thay đổi.\n- Khi gắn **`.AsNoTracking()`**, EF bỏ qua hoàn toàn việc tạo snapshot trong `ChangeTracker` giúp truy vấn danh sách chỉ đọc nhanh hơn rõ rệt và tiết kiệm RAM, nhưng thực thể trả về mang trạng thái **`EntityState.Detached`** (tách rời khỏi Context)!\n✅ Giải thích từng bước chạy code:\n- Vì `student` có trạng thái `Detached`, việc sửa `student.FullName` trên RAM không được `ChangeTracker` ghi nhận.\n- Khi gọi `db.SaveChanges()`, không có thực thể nào ở trạng thái `Added`/`Modified`/`Deleted` nên EF không sinh câu lệnh SQL nào, trả về `affected = 0`. In ra **`Detached - 0`**.\n⚠️ Mẹo thực chiến: Nếu đã nạp `AsNoTracking()` (hoặc nhận đối tượng từ Form MVC gửi lên) mà muốn lưu cập nhật, bạn phải chủ động báo cho Context bằng **`db.Students.Update(student);`** (hoặc `db.Attach(student)` rồi đánh dấu `IsModified = true`) trước khi gọi `SaveChanges()`!",
    "bankId": "NET5-S002",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1670,
    "questionText": "CourseCode has [MaxLength(20)], but Fluent API configures HasMaxLength(10). Which SQL Server column length is used?",
    "options": [
      "nvarchar(20)",
      "nvarchar(10)",
      "nvarchar(max)",
      "A configuration conflict always prevents migration."
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc vàng của **EF Code First Configuration Precedence** (Thứ tự ưu tiên từ thấp đến cao):\n1. **Conventions (Quy ước ngầm định — thấp nhất)**: EF tự suy luận từ tên và kiểu thuộc tính.\n2. **Data Annotations (Thuộc tính đánh dấu — trung bình)**: ghi đè lên Conventions ngay trên lớp POCO.\n3. **Fluent API (`OnModelCreating` — CAO NHẤT)**: ghi đè lên cả Conventions LẪN Data Annotations mà không làm bẩn lớp Entity Domain bằng các attribute hạ tầng CSDL!\n✅ Giải thích đáp án đúng: Fluent API `.HasMaxLength(10)` có quyền tối cao nên ghi đè `[MaxLength(20)]`, sinh ra cột **`nvarchar(10)`** trong tệp Migration.\n⚠️ Ngoài ra chỉ Fluent API mới làm được nhiều cấu hình nâng cao: ví dụ `OnDelete(DeleteBehavior.Restrict)`, Global Query Filters `HasQueryFilter(...)`, Value Conversions, cấu hình bảng trung gian phức tạp hoặc khóa chính phức hợp trong EF6!",
    "bankId": "NET5-S003",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1660,
    "questionText": "Which Fluent API configuration defines Author as principal and AuthorBiography as dependent in a one-to-one relationship?\n\n```csharp\npublic class Author {\n    public int Id { get; set; }\n    public string Name { get; set; }\n    public AuthorBiography Biography { get; set; }\n}\npublic class AuthorBiography {\n    public int Id { get; set; }\n    public string Summary { get; set; }\n    public int AuthorRefKey { get; set; }\n    public Author Author { get; set; }\n}\n```",
    "options": [
      "modelBuilder.Entity<Author>().HasOne(a => a.Biography).WithMany(b => b.Author).HasForeignKey(b => b.AuthorRefKey);",
      "modelBuilder.Entity<Author>().HasOne(a => a.Biography).WithOne(b => b.Author).HasForeignKey(b => b.AuthorRefKey);",
      "modelBuilder.Entity<Author>().HasOne(a => a.Biography).WithOne(b => b.Author).HasForeignKey<AuthorBiography>(b => b.AuthorRefKey);",
      "modelBuilder.Entity<Author>().HasMany(a => a.Biography).WithMany(b => b.Author);"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc cốt lõi về **Quan hệ 1–1 (`HasOne().WithOne()`)** trong EF Core Code First:\n- Trong quan hệ `1–N`, bên \"Nhiều\" luôn mặc nhiên là bảng phụ thuộc giữ khóa ngoại. Nhưng trong quan hệ **`1–1`**, cả hai đầu đều là tham chiếu đơn nên EF **bắt buộc bạn phải chỉ định tường minh kiểu thực thể nào là bảng phụ thuộc (Dependent Entity) giữ cột khóa ngoại**!\n✅ Giải thích đáp án đúng: Trong `.HasOne(a => a.Biography).WithOne(b => b.Author).HasForeignKey<AuthorBiography>(b => b.AuthorRefKey);`, tham số kiểu Generic **`<AuthorBiography>`** trong `HasForeignKey<AuthorBiography>(...)` là bắt buộc để trình biên dịch biết `b` thuộc lớp `AuthorBiography` (đồng thời EF sẽ tự tạo thêm một `UNIQUE INDEX` trên cột `AuthorRefKey` dưới SQL Server để đảm bảo tính 1–1!).\n⚠️ Bẫy cú pháp thực tế: Nếu quên viết `<AuthorBiography>` ở `HasForeignKey(...)` trong cấu hình `HasOne().WithOne()`, trình biên dịch C# sẽ báo lỗi không suy luận được kiểu Lambda ngay lập tức!",
    "bankId": "NET5-S004",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1650,
    "questionText": "With lazy loading enabled, 50 initially unloaded faculty collections and no cached entities, how many queries occur, and how can they be reduced?\n\n```csharp\n// Assume 50 faculties in the database and lazy loading is enabled:\nvar faculties = db.Faculties.ToList();\nforeach (var f in faculties) {\n    Console.WriteLine($\"{f.Name}: {f.Students.Count} students\");\n}\n```",
    "options": [
      "One query; lazy loading predicts the loop.",
      "Zero additional queries; every Count is zero.",
      "2500 queries; removing the foreign key is the only fix.",
      "51 queries; use an appropriate projection or eager loading, with a single-query configuration if needed."
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\nVới 50 khoa và mỗi collection Students chưa nạp, một truy vấn lấy khoa cộng 50 truy vấn lazy loading tạo thành 51 truy vấn. Có thể dùng phép chiếu Select để tính Count ở máy chủ hoặc Include để nạp trước. Include không đảm bảo chỉ một câu SQL nếu bật split queries; muốn yêu cầu chính xác một truy vấn phải xét cấu hình AsSingleQuery hoặc dùng phép chiếu phù hợp.",
    "bankId": "NET5-S005",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1640,
    "questionText": "How should separate HomeTeam and GuestTeam relationships to Team be configured while avoiding SQL Server multiple cascade paths?\n\n```csharp\npublic class Team {\n    public int Id { get; set; }\n    public string Name { get; set; }\n    public ICollection<Match> HomeMatches { get; set; }\n    public ICollection<Match> GuestMatches { get; set; }\n}\n```",
    "options": [
      "Pair the navigations explicitly and disable database cascade delete for the conflicting relationships.",
      "Change Team.Id to double.",
      "Mark both foreign keys NotMapped while still storing their values.",
      "Duplicate Team into two unrelated tables because two foreign keys are forbidden."
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Hai vấn đề thực chiến kinh điển trong đồ án .NET Code First trên SQL Server):\n1. **Ghép cặp nhiều quan hệ giữa cùng 2 Entity**: Khi `Team` có 2 collection cùng kiểu `ICollection<Match>`, quy ước ngầm định bị mơ hồ. Data Annotation **`[InverseProperty(\"HomeTeam\")]`** (hoặc Fluent API `.HasOne(m => m.HomeTeam).WithMany(t => t.HomeMatches).HasForeignKey(m => m.HomeTeamId)`) chỉ rõ đầu điều hướng đối ứng!\n2. **Lỗi Multiple Cascade Paths trên SQL Server**: Vì `HomeTeamId` và `GuestTeamId` đều là `int` (non-nullable), mặc định EF bật `ON DELETE CASCADE` cho cả 2 nhánh cùng trỏ về `Teams` — SQL Server từ chối tạo khóa ngoại thứ hai! Khắc phục chuẩn là tắt Cascade Delete bằng **`.OnDelete(DeleteBehavior.Restrict)`** (hoặc `DeleteBehavior.NoAction` / `ClientSetNull`) trong `OnModelCreating`.\n✅ Giải thích đáp án đúng: Giải quyết trọn vẹn cả lỗi ánh xạ mô hình của EF lẫn lỗi ràng buộc `multiple cascade paths` của SQL Server!\n⚠️ Ghi nhớ cho đồ án PBL/Đồ án môn học: Bất cứ khi nào gặp lỗi SQL Server `Error 1785: Introducing FOREIGN KEY constraint ... may cause cycles or multiple cascade paths`, hãy mở ngay `OnModelCreating` và thêm `.OnDelete(DeleteBehavior.Restrict)`!",
    "bankId": "NET5-S006",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1630,
    "questionText": "When Student 5 is already tracked, how do Find(5) and FirstOrDefault(s => s.Id == 5) differ?",
    "options": [
      "FirstOrDefault searches the tracker first; Find always queries.",
      "Find can return the tracked instance without a query; FirstOrDefault executes a database query.",
      "Find supports Include immediately before it; FirstOrDefault does not.",
      "Find throws KeyNotFoundException for a missing row."
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Điểm độc đáo của **`DbSet<T>.Find(params object[] keyValues)`**):\n- **`Find(key)`**: tìm theo **Khóa chính** (hỗ trợ cả khóa chính phức hợp nhiều cột như `db.Enrollments.Find(studentId, courseId)`!). Đặc biệt, nó **tra cứu trong bộ nhớ `ChangeTracker` cục bộ (bao gồm cả thực thể vừa `Add` chưa `SaveChanges`) TRƯỚC**; chỉ khi không có trong RAM nó mới gửi câu SQL xuống DB, và nếu DB cũng không có thì trả về `null`.\n- **`FirstOrDefault(x => x.Id == key)`**: là phương thức mở rộng LINQ trên `IQueryable<T>` nên **luôn luôn dịch và gửi câu SQL xuống Database**!\n✅ Giải thích đáp án đúng: `Find()` ưu tiên cache cục bộ của `ChangeTracker` tránh truy vấn thừa xuống DB.\n⚠️ Hạn chế của `Find()` cần nhớ: Vì `Find()` là phương thức trực tiếp của lớp `DbSet<T>` (không có trên `IQueryable<T>` trả về từ `.Include()` hay `.AsNoTracking()`), nên khi bạn cần **Eager Loading `.Include(...)`** hoặc **`.AsNoTracking()`**, bạn phải chuyển sang dùng **`FirstOrDefault(s => s.Id == id)`**!",
    "bankId": "NET5-S007",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1620,
    "questionText": "For a detached Student with an existing non-default generated key, what does Update(student) normally do before SaveChanges?",
    "options": [
      "Immediately sends SQL without SaveChanges.",
      "Always inserts another student regardless of its key.",
      "Attaches it as Modified and schedules an UPDATE.",
      "Marks it Detached and ignores it."
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\nTrong EF Core, Update với entity rời có khóa sinh tự động đã được gán giá trị hợp lệ thường đánh dấu Modified; SaveChanges mới thực thi UPDATE. Nếu khóa sinh tự động còn mặc định, EF có thể đánh dấu Added. Phải nêu giả định khóa để tránh khẳng định Update luôn tạo UPDATE. Với input từ web, nên dùng ViewModel và chỉ ánh xạ các trường cho phép sửa.",
    "bankId": "NET5-S008",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1610,
    "questionText": "Which configuration supports SQL Server optimistic concurrency, and which exception signals a conflict?",
    "options": [
      "[NotMapped] on the key; silent deletion of both rows",
      "A singleton DbContext for every user",
      "A table lock held while the browser page is open",
      "A [Timestamp] rowversion property; DbUpdateConcurrencyException"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\nVới SQL Server, byte[] RowVersion gắn Timestamp được ánh xạ thành rowversion và dùng làm concurrency token tự cập nhật ở cơ sở dữ liệu. Khi giá trị gốc không còn khớp, SaveChanges ném DbUpdateConcurrencyException. ConcurrencyCheck cũng đánh dấu token nhưng không đồng nghĩa với Timestamp: nó không tự sinh giá trị rowversion cho mọi thuộc tính hoặc mọi provider.",
    "bankId": "NET5-S009",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1600,
    "questionText": "Which Fluent API configures the composite Enrollment primary key?\n\n```csharp\npublic class Enrollment {\n    public int StudentId { get; set; }\n    public Student Student { get; set; }\n    public int CourseId { get; set; }\n    public Course Course { get; set; }\n    public decimal? Grade { get; set; }\n}\n```",
    "options": [
      "modelBuilder.Entity<Enrollment>().HasKey(e => new { e.StudentId, e.CourseId });",
      "modelBuilder.Entity<Enrollment>().HasKey(e => e.StudentId && e.CourseId);",
      "modelBuilder.Entity<Enrollment>().HasKey(e => e.StudentId).HasKey(e => e.CourseId);",
      "Every int property automatically becomes part of a composite key."
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc cốt lõi về **Composite Primary Key (Khóa chính phức hợp)** trong EF Code First:\n- Code First Conventions **chỉ tự nhận diện khóa chính đơn** có tên `Id` hoặc `<ClassName>Id` (ở đây lớp `Enrollment` không có `Id` hay `EnrollmentId` nên nếu không cấu hình, EF sẽ báo lỗi *\"The entity type 'Enrollment' requires a primary key to be defined\"*!).\n- Trong Fluent API (hoạt động đồng nhất trên cả **EF6** lẫn **EF Core**), khóa chính nhiều cột luôn được định nghĩa bằng cách trả về một **Anonymous Type** trong **`HasKey`**: **`modelBuilder.Entity<Enrollment>().HasKey(e => new { e.StudentId, e.CourseId });`**!\n✅ Giải thích đáp án đúng: Cú pháp `HasKey(e => new { e.StudentId, e.CourseId })` vừa tạo `PRIMARY KEY (StudentId, CourseId)` vừa đảm bảo mỗi students không thể đăng ký trùng cùng một học phần 2 lần.\n⚠️ Cập nhật thêm về EF Core 7.0+: Trong EF6 và EF Core <= 6, Composite Key bắt buộc 100% phải dùng Fluent API (vì đặt hai `[Key]` mà thiếu `[Column(Order = ...)]` hoặc trên EF Core < 7 bị cấm); từ EF Core 7.0+ Microsoft bổ sung thêm attribute cấp lớp `[PrimaryKey(nameof(StudentId), nameof(CourseId))]`, nhưng Fluent API `HasKey(e => new { ... })` vẫn là cách chuẩn phổ quát nhất!",
    "bankId": "NET5-S010",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1590,
    "questionText": "Which rule applies to model-managed data configured with HasData?",
    "options": [
      "Every key must be omitted or set to zero.",
      "Explicit primary-key values are required, including for identity columns.",
      "HasData reruns on every browser refresh.",
      "Related entities can be seeded solely by nested navigation objects without foreign keys."
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc cốt lõi của **`HasData(...)` (Model Seed Data trong EF Core Migrations)**:\n- Dữ liệu khai báo trong `HasData` được nướng thẳng vào tệp **Migration** (EF tự động bọc lệnh `SET IDENTITY_INSERT [Roles] ON ... OFF` trên SQL Server!).\n- Vì qua các bản Migration tiếp theo EF cần so sánh biết bản ghi Seed nào là thêm mới, bản ghi nào là sửa tên hay xóa đi, bạn **BẮT BUỘC phải truyền giá trị Primary Key cố định tường minh (`Id = 1`, `Id = 2`...)** — nếu để `Id = 0`, lệnh `Add-Migration` sẽ báo lỗi ngay lập tức!\n- Ngoài ra trong `HasData`, các thực thể con liên kết phải gán qua **giá trị cột Foreign Key tường minh (`FacultyId = 1`)** chứ không gán lồng qua Navigation Property.\n✅ Giải thích đáp án đúng: Luôn phải gán tường minh khóa chính (`Id = 1`) trong `HasData`.\n⚠️ Mẹo tránh lỗi Migration động: Không dùng `DateTime.Now` hay `Guid.NewGuid()` bên trong `HasData(...)` vì mỗi lần tạo Migration mới nó sẽ sinh giá trị khác làm EF tưởng dữ liệu Seed vừa bị sửa liên tục!",
    "bankId": "NET5-S011",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1580,
    "questionText": "What happens when Remove-Migration is called without force for a migration already applied to the database?",
    "options": [
      "It silently deletes the entire database.",
      "It removes the file without checking migration history.",
      "It reports an error; roll the database back before removing the migration.",
      "Remove-Migration does not exist."
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc vận hành an toàn của **EF Code First Migrations** (rất hay gặp cả trong thi lẫn khi làm đồ án!):\n- Trước khi xóa tệp code của bản Migration cuối cùng, lệnh **`Remove-Migration`** (`dotnet ef migrations remove`) luôn đối chiếu bảng **`__EFMigrationsHistory`** dưới DB.\n- Nếu Migration đó **CHƯA** chạy lên DB → `Remove-Migration` xóa sạch tệp Migration và khôi phục `AppDbContextModelSnapshot.cs` về trạng thái trước đó an toàn.\n- Nếu Migration đó **ĐÃ** chạy lên DB → EF chặn lại báo lỗi *\"The migration 'AddPhoneToStudent' has already been applied to the database. Revert it and try again.\"*!\n✅ Giải thích đáp án đúng: Quy trình chuẩn 2 bước để gỡ một Migration đã lỡ chạy lên DB là:\n1. Chạy `Update-Database <TenMigrationTruocDo>` (hoặc `dotnet ef database update <TenMigrationTruocDo>`, dùng `0` nếu muốn lùi về trước cả bản đầu tiên) để EF gọi hàm **`Down()`** gỡ cột khỏi DB và xóa dòng lịch sử.\n2. Chạy `Remove-Migration` (`dotnet ef migrations remove`) để xóa tệp Migration và cập nhật Snapshot.\n⚠️ Cảnh báo tuyệt đối: Đừng bao giờ nhấn phím `Delete` xóa tay file Migration `.cs` trong Solution Explorer vì làm vậy tệp `ModelSnapshot.cs` không được hoàn tác sẽ làm hỏng toàn bộ chuỗi Migration về sau!",
    "bankId": "NET5-S012",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1570,
    "questionText": "Which query eagerly loads Customer, OrderItems and each item's Product?",
    "options": [
      "db.Orders.Include(o => o.Customer).Include(o => o.OrderItems.Product).ToList()",
      "db.Orders.ThenInclude(o => o.Customer).ThenInclude(o => o.OrderItems).ToList()",
      "db.Orders.Load(o => o.Customer).Load(o => o.OrderItems).ToList()",
      "db.Orders.Include(o => o.Customer).Include(o => o.OrderItems).ThenInclude(oi => oi.Product).ToList()"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc cốt lõi của **Multi-level Eager Loading (`Include` + `ThenInclude`)** trong EF Core:\n- **`.Include(...)`**: luôn bắt đầu tính từ **thực thể gốc của truy vấn** (`Order` → `o.Customer`, và nhánh mới từ `Order` → `o.OrderItems`).\n- **`.ThenInclude(...)`**: đi sâu tiếp từ **thực thể vừa được nạp ở `Include` (hoặc `ThenInclude`) ngay liền trước nó** (`OrderItem` → `oi.Product`)!\n✅ Giải thích đáp án đúng: Vì `o.OrderItems` là một tập hợp `ICollection<OrderItem>`, bạn không thể viết `o.OrderItems.Product`, mà phải nối `.Include(o => o.OrderItems).ThenInclude(oi => oi.Product)`. Khi muốn mở tiếp một nhánh khác quay lại từ gốc `Order` (như `o.Customer`), bạn gọi tiếp `.Include(o => o.Customer)`!\n⚠️ So sánh nhỏ với EF6 truyền thống: Trong EF6 cũ chưa có `ThenInclude`, người ta phải dùng `using System.Data.Entity;` với `.Include(o => o.OrderItems.Select(oi => oi.Product))`; sang EF Core cú pháp `.ThenInclude(...)` trực quan và sạch đẹp hơn rất nhiều!",
    "bankId": "NET5-S013",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1560,
    "questionText": "Which calls explicitly load a course's Students collection and Department reference?",
    "options": [
      "db.Entry(course).Collection(c => c.Students).Load(); and db.Entry(course).Reference(c => c.Department).Load();",
      "Reference for Students and Collection for Department",
      "course.Students.Include(); and course.Department.Include();",
      "db.SaveChanges();"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (**3 Chiến lược Nạp dữ liệu liên quan trong EF** cần phân biệt rạch ròi):\n1. **Eager Loading (Nạp sớm)**: dùng **`.Include()` / `.ThenInclude()`** ngay trong câu truy vấn đầu tiên.\n2. **Lazy Loading (Nạp trễ tự động)**: dùng từ khóa **`virtual`** trên navigation property + Proxy, tự động bắn SQL ngầm khi code đọc tới thuộc tính đó.\n3. **Explicit Loading (Nạp tường minh theo yêu cầu sau khi đã có thực thể cha)**: thông qua `db.Entry(entity)`:\n   - Nếu navigation property là **tập hợp (`ICollection<T>`)**: dùng **`.Collection(x => x.Items).Load()`** (hoặc `.Query().Where(...).Load()` để lọc luôn khi nạp!).\n   - Nếu navigation property là **đối tượng đơn (`1` thực thể)**: dùng **`.Reference(x => x.Parent).Load()`**.\n✅ Giải thích đáp án đúng: Nhớ đúng cặp từ khóa: **`Collection` → tập hợp nhiều (`Students`)**, **`Reference` → tham chiếu đơn (`Department`)**, kết thúc bằng **`.Load()`** (hoặc `LoadAsync()`).\n⚠️ Bẫy thường gặp: Đảo ngược `Collection` với `Reference`, hoặc gọi Explicit Loading trên thực thể đang ở trạng thái `Detached` (`AsNoTracking`) sẽ báo lỗi!",
    "bankId": "NET5-S014",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1550,
    "questionText": "Given a user-supplied pattern variable, which EF Core query parameterizes its value?",
    "options": [
      "db.Students.FromSqlRaw($\"SELECT * FROM Students WHERE FullName LIKE '{pattern}'\").ToList()",
      "db.Students.FromSqlInterpolated($\"SELECT * FROM Students WHERE FullName LIKE {pattern}\").ToList()",
      "db.Students.AsNoTracking(pattern).ToList()",
      "db.Database.EnsureDeleted(pattern)"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc bảo mật cốt lõi khi chạy Raw SQL trong EF Core:\n- **`FromSqlInterpolated($\"... {variable} ...\")`** (và `.FromSql($\"...\")` từ EF Core 7+ nhận kiểu đặc biệt `FormattableString`): KHÔNG ghép chuỗi thô mà tự động bóc tách mọi biểu thức `{variable}` thành đối tượng **`SqlParameter` (`@p0`)** an toàn 100% trước SQL Injection!\n- Ngược lại, nếu bạn truyền chuỗi nội suy `$\"... '{pattern}'\"` vào **`FromSqlRaw(string sql)`**, C# sẽ nối thành một `string` thuần trước khi đưa vào hàm → **dính SQL Injection ngay lập tức** (muốn dùng `FromSqlRaw` an toàn phải viết placeholder `FromSqlRaw(\"... WHERE FullName LIKE {0}\", pattern)` hoặc truyền `new SqlParameter(...)`)!\n✅ Giải thích đáp án đúng: `FromSqlInterpolated` (cho câu `SELECT` trả về Entity) và `Database.ExecuteSqlInterpolated` (cho lệnh `UPDATE`/`DELETE` không trả về Entity) là chuẩn an toàn tuyệt đối.\n⚠️ Hai quy tắc của `FromSql*` trên `DbSet<T>`: Câu SQL thuần phải trả về **đầy đủ tất cả các cột** của kiểu Entity `T` và tên cột phải khớp ánh xạ của Model.",
    "bankId": "NET5-S015",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1540,
    "questionText": "What does HasQueryFilter(p => !p.IsDeleted) do, and how can a query bypass it?",
    "options": [
      "It physically deletes soft-deleted rows every night.",
      "It filters only Console output.",
      "It applies a default filter to entity queries; IgnoreQueryFilters bypasses it.",
      "Bypassing requires deleting migration files."
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (**Global Query Filters** — mẫu thiết kế cực hay cho **Soft Delete / Xóa mềm** và **Multi-tenancy** trong các dự án thực tế):\n- Khai báo một lần duy nhất `HasQueryFilter(p => !p.IsDeleted)` trong `OnModelCreating`, toàn bộ các truy vấn `db.Products.ToList()`, `FirstOrDefault`, thậm chí cả tập con nạp qua `.Include(c => c.Products)` đều tự động được chèn `WHERE [p].[IsDeleted] = CAST(0 AS bit)` mà dev không bao giờ sợ quên viết `.Where(p => !p.IsDeleted)` ở từng màn hình!\n- Khi ở màn hình Khôi phục thùng rác của Admin cần xem cả bản ghi đã xóa mềm, EF Core cung cấp sẵn phương thức **`.IgnoreQueryFilters()`**!\n✅ Giải thích đáp án đúng: Cặp đôi **`HasQueryFilter(...)`** + **`.IgnoreQueryFilters()`** là chuẩn thiết kế hiện đại của EF Core Code First.\n⚠️ Lưu ý nhỏ cực tinh tế: Phương thức `db.Products.Find(id)` tìm trong cache hoặc theo khóa chính **vẫn áp dụng** `HasQueryFilter` khi truy vấn DB, nhưng nếu thực thể `IsDeleted = true` đã đang nằm sẵn trong `ChangeTracker` của cùng Context thì `Find(id)` vẫn có thể trả về nó từ RAM!",
    "bankId": "NET5-S016",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1530,
    "questionText": "\n\n```csharp\nmodelBuilder\n    .Entity<Student>()\n    .HasRequired<Standard>(s => s.Standard)\n    .WithMany(s => s.Students)\n    .HasForeignKey(s => s.StdId);\n```\n\nThe above code configures _____ relationship between Student and Standard.",
    "options": [
      "One-to-One",
      "One-to-many",
      "One-to-Zero or One",
      "Many-to-Many"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nNguồn nguyên văn: Đề thi cuối kỳ DUT 2025.pdf, trang 11, câu 25.\n\n💡 Quy tắc đọc nhanh Fluent API quan hệ trong đề thi (cả EF6 lẫn EF Core):\n- Ghép hai vế **`Has...` + `With...`** để đọc ngay bản số (cardinality) của quan hệ:\n  - `HasRequired` / `HasOptional` / `HasOne` → đầu bên kia là **MỘT (`1`)** (`Standard`).\n  - `.WithMany(g => g.Students)` → đầu bên này là **NHIỀU (`N`)** (`Students`).\n  - `.HasForeignKey(s => s.StdId)` → chỉ định cột khóa ngoại nằm trên bảng `Student` là `StdId`.\n✅ Giải thích đáp án đúng: Ghép `1` (`HasRequired`/`HasOne`) với `N` (`WithMany`) ta khẳng định ngay 100% đây là quan hệ **One-to-Many (Một - Nhiều)**!\n⚠️ Đối chiếu toàn bộ các tổ hợp để đi thi gặp câu biến thể nào cũng làm được ngay:\n- `HasRequired().WithMany()` / `HasOne().WithMany()`: **One-to-Many (`1 - N`)**.\n- `HasRequired().WithOptional()` (EF6): **One-to-Zero-or-One (`1 - 0..1`)**.\n- `HasOne().WithOne()` (EF Core): **One-to-One (`1 - 1`)**.\n- `HasMany().WithMany()`: **Many-to-Many (`N - N`)**.",
    "bankId": "NET5-S017",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 11,
      "questionNumber": "25"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1440,
    "questionText": "When is Code First a suitable approach?",
    "options": [
      "When code is prohibited from managing a fixed legacy database and reverse engineering is required.",
      "When only the EF6 graphical EDMX designer should be used.",
      "When the application never uses a database.",
      "When C# domain classes and migrations should define and evolve the schema."
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (3 Workflows trong Entity Framework):\n1. **Code First**: Viết C# POCO Classes + `DbContext` trước → chạy Migrations tự sinh & cập nhật Database (hoặc ánh xạ bằng code vào DB). Mọi thay đổi schema đều nằm trong file `.cs` commit lên Git đồng bộ cho cả nhóm!\n2. **Database First**: Thiết kế bảng trong SQL Server trước → chạy lệnh `Scaffold-DbContext` (EF Core) hoặc `.edmx` Wizard (EF6) để sinh ngược ra các lớp C# và `DbContext`.\n3. **Model First** (chỉ có ở EF6 cũ): Vẽ sơ đồ thực thể trên giao diện `.edmx` Designer trước → nhấn chuột phải sinh ra cả script SQL tạo DB lẫn các lớp C#.\n✅ Giải thích đáp án đúng: **Code First** đặt mã nguồn C# làm trung tâm (Source of Truth) và quản lý lịch sử thay đổi CSDL bằng Migrations — đây là hướng chuẩn mực phổ biến nhất trong các dự án ASP.NET Core MVC hiện nay!\n⚠️ Lưu ý cho câu `CK#26` đề cuối kỳ DUT: Khi đề hỏi *\"Is it possible to create an entity model without a pre-existing database?\"*, câu trả lời là **CÓ (`Yes`)** chính là nhờ **Code First** (và Model First)!",
    "bankId": "NET5-S018",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1430,
    "questionText": "Which Product property names are primary-key conventions, with generated integer keys on SQL Server?",
    "options": [
      "Id or ProductId",
      "Any first property regardless of name",
      "Only PrimaryKey_Product",
      "No key is ever discovered by convention."
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (**Primary Key Convention** trong EF Code First):\n- EF tự động quét lớp `<ClassName>`: nếu thấy thuộc tính `public` có tên **`Id`** (ví dụ `public int Id { get; set; }`) hoặc **`<ClassName>Id`** (ví dụ `public int ProductId { get; set; }`), nó tự động chọn làm **Primary Key**!\n- Nếu khóa chính có kiểu số nguyên (`int`, `long`), SQL Server Provider tự động bật **`IDENTITY(1, 1)`** (cấp phát tự tăng khi `INSERT`); nếu kiểu `Guid` thì EF Core tự sinh tuần tự phía client khi `Add`; nếu kiểu `string` thì bạn tự gán mã.\n✅ Giải thích đáp án đúng: Hai mẫu tên vàng của quy ước khóa chính là **`Id`** và **`<ClassName>Id`**.\n⚠️ Khi nào cần dùng `[Key]`? Chỉ khi cột khóa chính của bạn đặt tên khác quy ước (ví dụ `public string StudentCode { get; set; }` hoặc `MaSinhVien`), lúc đó ta gắn `[Key]` lên trên thuộc tính đó!",
    "bankId": "NET5-S019",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1420,
    "questionText": "Which annotations define a manually assigned primary key?",
    "options": [
      "[DatabaseGenerated(DatabaseGeneratedOption.Identity)]",
      "[Key] and [DatabaseGenerated(DatabaseGeneratedOption.None)]",
      "[NotMapped]",
      "[AllowAnonymous]"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (3 tùy chọn của **`DatabaseGeneratedOption`** trong `System.ComponentModel.DataAnnotations.Schema`):\n1. **`DatabaseGeneratedOption.Identity`**: Database tự sinh giá trị một lần khi **`INSERT`** (mặc định cho khóa chính kiểu `int`/`long`). Nếu bạn tự gán `ManualId = 100` trên cột `IDENTITY` rồi gọi `SaveChanges()`, SQL Server sẽ ném lỗi `Cannot insert explicit value for identity column when IDENTITY_INSERT is set to OFF`!\n2. **`DatabaseGeneratedOption.None`**: **Tắt chế độ tự sinh của DB** — ứng dụng C# tự chịu trách nhiệm gán giá trị khóa trước khi `Add` / `SaveChanges`!\n3. **`DatabaseGeneratedOption.Computed`**: Database tự tính lại giá trị ở cả khi `INSERT` lẫn khi `UPDATE` (dành cho Computed Column như `Total = Qty * Price` hoặc triggers).\n✅ Giải thích đáp án đúng: Tự gán khóa nguyên thủ công phải dùng **`[DatabaseGenerated(DatabaseGeneratedOption.None)]`**.\n⚠️ Rất thực tế khi làm đồ án nhập điểm/mã students số nguyên của DUT (ví dụ MSSV `102220123` kiểu `int`/`long` không phải tự tăng 1, 2, 3)!",
    "bankId": "NET5-S020",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1410,
    "questionText": "How can an entity property be excluded explicitly from database mapping?",
    "options": [
      "[Required]",
      "[Column(\"NoColumn\")]",
      "[NotMapped] or Fluent API Ignore",
      "[ForeignKey(\"None\")]"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi:\n- Thuộc tính chỉ có `get` không có `set` (`public string FullName => ...`) mặc định EF cũng thường bỏ qua, nhưng với các thuộc tính có cả `{ get; set; }` (như `ConfirmPassword`, `UploadedAvatarFile`, `TempScore` tính tạm trên RAM), EF sẽ cố gắng ánh xạ thành cột DB.\n- Gắn **`[NotMapped]`** (thuộc `System.ComponentModel.DataAnnotations.Schema`) hoặc gọi Fluent API **`.Ignore(e => e.Prop)`** chỉ định rõ ràng cho EF bỏ qua hoàn toàn thuộc tính/lớp đó khi tạo Migration và khi truy vấn SQL!\n✅ Giải thích đáp án đúng: **`[NotMapped]`** và **`.Ignore(...)`** là cặp đôi chuẩn để loại trừ thuộc tính chỉ dùng trên tầng C# khỏi lược đồ CSDL.\n⚠️ Bẫy khi truy vấn LINQ to Entities: Vì cột `[NotMapped]` không tồn tại dưới SQL Server, bạn **không thể đặt thuộc tính `[NotMapped]` trực tiếp bên trong `.Where(e => e.FullName == \"...\")` của `IQueryable`** (EF Core sẽ báo không dịch được sang SQL — phải lọc trên `e.LastName` và `e.FirstName`)!",
    "bankId": "NET5-S021",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1400,
    "questionText": "By convention, how do int DepartmentId and int? DepartmentId differ?",
    "options": [
      "The nullable key is required and the non-nullable key is optional.",
      "Both always map to NOT NULL.",
      "Nullable foreign keys are forbidden.",
      "The first gives a required relationship with cascade delete by default; the second is optional without database cascade delete by default."
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc cực kỳ quan trọng của **Code First Foreign Key Convention**:\n- **`public int DepartmentId { get; set; }` (Non-nullable value type)**: EF hiểu mỗi `Employee` **bắt buộc** phải thuộc 1 `Department` → sinh cột `DepartmentId INT NOT NULL` và mặc định cấu hình **`DeleteBehavior.Cascade` (`ON DELETE CASCADE`)** — xóa phòng ban sẽ xóa luôn các nhân viên thuộc phòng đó!\n- **`public int? DepartmentId { get; set; }` (Nullable `int?`)**: EF hiểu nhân viên có thể chưa phân phòng ban → sinh cột `DepartmentId INT NULL` (**Optional Relationship**) và mặc định dùng `ClientSetNull` / `Restrict` (không tự xóa mất nhân viên!).\n✅ Giải thích đáp án đúng: Chỉ một dấu hỏi chấm `?` trên kiểu khóa ngoại trong Code First quyết định cả ràng buộc `NULL / NOT NULL` lẫn hành vi `Cascade Delete` mặc định dưới CSDL!\n⚠️ Thực hành an toàn: Kể cả với quan hệ bắt buộc `int DepartmentId`, nếu nghiệp vụ yêu cầu \"phòng ban đang còn nhân viên thì cấm xóa phòng ban\", hãy chủ động cấu hình `.OnDelete(DeleteBehavior.Restrict)` trong `OnModelCreating`!",
    "bankId": "NET5-S022",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1390,
    "questionText": "Which migration mechanisms does EF6 Code First support?",
    "options": [
      "Automatic migrations and code-based migrations",
      "Only deleting and recreating the database",
      "XML, JSON, Registry and HTML migrations",
      "No migrations"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Câu `CK#35` trong đề cuối kỳ DUT và `net_csharp_test2_ef.json`):\nEF 6 Code-First cung cấp đúng **2 loại Migrations**:\n1. **Automated Migrations**: bật `AutomaticMigrationsEnabled = true;` trong lớp `Configuration` — chỉ cần gọi `Update-Database`, EF tự suy ra thay đổi mà không cần sinh từng file `.cs` lẻ.\n2. **Code-based Migrations**: chạy `Add-Migration <Name>` để sinh ra file C# chứa rõ ràng hai phương thức `Up()` và `Down()`, cho phép kiểm soát chi tiết, review code trên Git và tùy chỉnh SQL.\n✅ Giải thích đáp án đúng: Có đúng 2 loại là **Code-based** và **Automated** Migrations.\n⚠️ Tiến hóa lên EF Core: Trên **EF Core**, Microsoft đã **loại bỏ Automated Migrations** (vì dễ gây xung đột khi làm việc nhóm trên Git) và chuẩn hóa 100% sang **Code-based Migrations** (`Add-Migration` / `dotnet ef migrations add`)!",
    "bankId": "NET5-S023",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1380,
    "questionText": "What do Up and Down do in a migration?",
    "options": [
      "Start and stop SQL Server.",
      "Apply schema changes and describe their reversal.",
      "Sort rows ascending and descending.",
      "Always run consecutively on every update."
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Mỗi tệp Migration hoạt động như một giao dịch thay đổi lược đồ có khả năng đảo chiều hai hướng:\n- **`protected override void Up(MigrationBuilder migrationBuilder)`**: thực thi khi tiến tới phiên bản này (`Update-Database`). Ví dụ `migrationBuilder.AddColumn<string>(name: \"Email\", table: \"Students\", ...);`.\n- **`protected override void Down(MigrationBuilder migrationBuilder)`**: thực thi khi hạ cấp lùi khỏi phiên bản này về một bản cũ hơn (`Update-Database <TenBanCuHon>`). Ví dụ `migrationBuilder.DropColumn(name: \"Email\", table: \"Students\");`.\n✅ Giải thích đáp án đúng: `Up()` = tiến lên áp dụng schema mới; `Down()` = lùi lại hoàn tác schema.\n⚠️ Mẹo hay khi chỉnh sửa Migration: Bạn hoàn toàn có thể thêm lệnh `migrationBuilder.Sql(\"UPDATE Students SET ...\");` tùy chỉnh bên trong `Up()` để chuyển đổi dữ liệu cũ khi tách/gộp cột!",
    "bankId": "NET5-S024",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1370,
    "questionText": "How does EF determine which migrations have already been applied?",
    "options": [
      "Only local file modification dates",
      "It reruns every migration and ignores duplicate-table errors.",
      "A database history table: __EFMigrationsHistory in EF Core or __MigrationHistory in EF6.",
      "Browser cookies"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Ngay ở lần chạy `Update-Database` đầu tiên, EF tự động tạo bảng quản lý phiên bản lược đồ bên trong chính Database đó:\n- Trên **EF Core**: bảng tên là **`__EFMigrationsHistory`** (gồm 2 cột `MigrationId` — ví dụ `\"20261211083000_InitialCreate\"` — và `ProductVersion`).\n- Trên **EF 6**: bảng tên là **`__MigrationHistory`** (lưu thêm cột nén model hash).\n✅ Giải thích đáp án đúng: Khi chạy `Update-Database`, EF so sánh danh sách các lớp Migration trong Assembly C# với các `MigrationId` đã có trong bảng `__EFMigrationsHistory`, chỉ thực thi phương thức `Up()` của các Migration còn thiếu rồi chèn dòng lịch sử mới vào bảng này!\n⚠️ Thực hành triển khai Production: Khi deploy lên server thật không cài SDK, bạn có thể xuất ra file SQL an toàn có kiểm tra `IF NOT EXISTS (SELECT * FROM [__EFMigrationsHistory] WHERE ...)` bằng lệnh **`dotnet ef migrations script --idempotent`** (hoặc `Script-Migration -Idempotent`)!",
    "bankId": "NET5-S025",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1360,
    "questionText": "What is the default EF6 database initializer when no alternative initializer or migrations strategy is configured?",
    "options": [
      "DropCreateDatabaseAlways<TContext>",
      "DropCreateDatabaseIfModelChanges<TContext>",
      "NullDatabaseInitializer",
      "CreateDatabaseIfNotExists<TContext>"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (4 Database Initializers chuẩn của EF6 Code First thông qua `Database.SetInitializer(...)`):\n1. **`CreateDatabaseIfNotExists<TContext>` (MẶC ĐỊNH!)**: an toàn nhất — chỉ tạo DB mới ở lần chạy đầu tiên khi DB chưa có.\n2. `DropCreateDatabaseIfModelChanges<TContext>`: chỉ dùng lúc thử nghiệm mẫu (prototyping) vì hễ sửa class C# là nó `DROP` mất sạch dữ liệu cũ để tạo bảng mới.\n3. `DropCreateDatabaseAlways<TContext>`: xóa và tạo lại DB ở mọi lần chạy (thường chỉ dùng cho môi trường Integration Test tự động).\n4. `MigrateDatabaseToLatestVersion<TContext, TConfig>`: tự động chạy Code First Migrations nâng cấp DB lên bản mới nhất mà bảo toàn dữ liệu cũ.\n✅ Giải thích đáp án đúng: Mặc định của EF6 Code First là **`CreateDatabaseIfNotExists`**.\n⚠️ Đối chiếu sang EF Core: EF Core không tự động chạy ngầm Initializer; nếu làm bài lab nhỏ không cần lịch sử Migration bạn có thể gọi `context.Database.EnsureCreated()`, còn dự án thật luôn dùng **`context.Database.Migrate()`** (tương ứng Migrations)!",
    "bankId": "NET5-S026",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1350,
    "questionText": "Which modifier is required on navigation properties for conventional proxy-based lazy loading?",
    "options": [
      "virtual",
      "static",
      "sealed",
      "const"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Cơ chế kỹ thuật bên dưới của Lazy Loading Proxies):\n- Để biết chính xác khoảnh khắc bạn chấm đọc `student.Department` lần đầu tiên và lén gửi câu SQL nạp `Department`, EF phải tạo động một lớp con kế thừa từ `Student` lúc runtime (`StudentProxy : Student`) và **`override` bộ `get` accessor** của thuộc tính `Department`!\n- Mà trong OOP C# (như đã học ở NET2), muốn lớp con `override` được một Property của lớp cha, Property ở lớp cha **BẮT BUỘC phải khai báo là `virtual`** (và bản thân lớp `Student` không được là `sealed`)!\n✅ Giải thích đáp án đúng: Đánh dấu **`public virtual ...`** trên các Navigation Properties (trong EF6 Lazy Loading bật mặc định khi có `virtual`; còn trong **EF Core**, Lazy Loading **tắt mặc định** để tránh N+1 — nếu muốn dùng phải cài thêm gói `Microsoft.EntityFrameworkCore.Proxies` và gọi `.UseLazyLoadingProxies()`!).\n⚠️ Liên hệ hay giữa NET2 và NET5: Nhờ hiểu bản chất `virtual`/`override`, bạn sẽ nhớ vĩnh viễn tại sao Lazy Loading cần chữ `virtual` mà không bao giờ phải học vẹt!",
    "bankId": "NET5-S027",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1340,
    "questionText": "Which method specifies eager loading of related entities?",
    "options": [
      "Attach",
      "Include",
      "SaveChanges",
      "AsNoTracking"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: **Eager Loading** nạp thực thể chính cùng với các thực thể liên quan chỉ định ngay trong một chuyến đi (single round-trip) xuống cơ sở dữ liệu thông qua phương thức **`.Include(navigationPropertyPath)`**.\n✅ Giải thích đáp án đúng: `db.Students.Include(s => s.Standard).ToList()` sinh ra câu lệnh SQL có mệnh đề `INNER JOIN` (hoặc `LEFT JOIN` nếu FK tùy chọn) lấy trọn dữ liệu của cả `Student` và `Standard` ngay từ đầu, giải quyết triệt để lỗi `null` trên thuộc tính điều hướng khi tắt Lazy Loading cũng như chống lỗi N+1 queries!\n⚠️ Lưu ý thực hành rất hay bị quên: Nếu bạn truy vấn `var s = db.Students.First();` trên EF Core (mặc định tắt Lazy Loading) mà **quên `.Include(x => x.Standard)`**, thì dù dưới DB cột khóa ngoại `s.StdId` có giá trị `= 2`, thuộc tính đối tượng **`s.Standard` trên C# vẫn sẽ bằng `null`**!",
    "bankId": "NET5-S028",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1330,
    "questionText": "How can SQL Server decimal precision and scale be configured explicitly in EF Core?",
    "options": [
      "Store every decimal as varchar(50).",
      "Replace decimal with bool.",
      "HasPrecision(18, 2), or [Precision(18, 2)] in supported versions",
      "Apply [EmailAddress] to Price."
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Trong C#, `decimal` có độ chính xác tới 28–29 chữ số, trong khi kiểu `decimal(p, s)` dưới SQL Server mặc định là `(18, 2)` (tổng cộng 18 chữ số, trong đó có 2 chữ số sau dấu phẩy). Do đó EF Core luôn nhắc cảnh báo `No store type was specified for the decimal property 'Price'...` để tránh làm tròn âm thầm dữ liệu tài chính!\n✅ Giải thích đáp án đúng: Khai báo tường minh bằng một trong ba cách chuẩn:\n- Fluent API (khuyên dùng, độc lập hệ quản trị DB): **`modelBuilder.Entity<Product>().Property(p => p.Price).HasPrecision(18, 2);`**\n- Data Annotation (EF Core 6.0+): **`[Precision(18, 2)]`**\n- Data Annotation chỉ định thẳng kiểu cột SQL: **`[Column(TypeName = \"decimal(18,2)\")]`**.\n⚠️ Gặp rất thường xuyên khi chạy `dotnet ef migrations add` trong đồ án thương mại điện tử / quản lý bán hàng!",
    "bankId": "NET5-S029",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1320,
    "questionText": "Which annotations map Student to tbl_SinhVien and FullName to HoVaTen?",
    "options": [
      "[Display(Name = \"tbl_SinhVien\")] and [Display(Name = \"HoVaTen\")]",
      "[Key(\"tbl_SinhVien\")] and [Required(\"HoVaTen\")]",
      "[Route(\"tbl_SinhVien\")] and [HttpGet(\"HoVaTen\")]",
      "[Table(\"tbl_SinhVien\")] and [Column(\"HoVaTen\")]"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Ánh xạ tên bảng & cột trong Code First):\n- Mặc định Code First đặt tên bảng theo **tên thuộc tính `DbSet<Student> Students` trên `DbContext`** (`\"Students\"`) và tên cột trùng tên Property (`\"FullName\"`).\n- Muốn tùy chỉnh bằng Data Annotations: dùng **`[Table(\"tbl_SinhVien\", Schema = \"dbo\")]`** trên class và **`[Column(\"HoVaTen\", TypeName = \"nvarchar(100)\")]`** trên property.\n- Tương đương trong Fluent API: `modelBuilder.Entity<Student>().ToTable(\"tbl_SinhVien\").Property(s => s.FullName).HasColumnName(\"HoVaTen\");`.\n✅ Giải thích đáp án đúng: `[Table(\"...\")]` đổi tên bảng vật lý và `[Column(\"...\")]` đổi tên cột vật lý dưới CSDL.\n⚠️ Phân biệt rõ với MVC UI Annotation: **`[Display(Name = \"Họ và tên\")]`** chỉ phục vụ hiển thị nhãn `<label asp-for=\"FullName\">` trên giao diện Web MVC, hoàn toàn KHÔNG tác động gì tới tên cột trong SQL Server!",
    "bankId": "NET5-S030",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1310,
    "questionText": "What SQL Server mapping normally results from [Required] and [MaxLength(150)] on a Unicode string Title?",
    "options": [
      "nvarchar(150) NOT NULL",
      "nvarchar(max) NULL",
      "An identity primary key requiring exactly 150 characters",
      "A compilation error because the annotations support only int"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Sức mạnh kép của `System.ComponentModel.DataAnnotations` giữa EF Code First và ASP.NET MVC):\n- Trong C# truyền thống (trước khi bật Nullable Reference Types), `string` là kiểu tham chiếu nên mặc định EF Code First tạo cột **`nvarchar(max) NULL`**.\n- Thêm **`[Required]`** → ép cột SQL thành **`NOT NULL`**.\n- Thêm **`[MaxLength(150)]`** (hoặc `[StringLength(150, MinimumLength = 3)]`) → giới hạn kích thước cột SQL thành **`nvarchar(150)`** (giúp tạo được Index trên cột chuỗi vì SQL Server không cho phép đánh Index thường trên cột `nvarchar(max)`!).\n✅ Giải thích đáp án đúng: Vừa định hình chuẩn schema DB `nvarchar(150) NOT NULL`, vừa cung cấp quy tắc xác thực dữ liệu cho `ModelState.IsValid`!\n⚠️ Lưu ý với C# 8.0+ (`<Nullable>enable</Nullable>`): Khi bật Nullable Reference Types trong project .NET 6/8+, khai báo `public string Title { get; set; }` (không có dấu `?`) đã tự động được EF Core hiểu là `NOT NULL`, còn `public string? Note { get; set; }` (có dấu `?`) mới là `NULL`!",
    "bankId": "NET5-S031",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1300,
    "questionText": "Which Fluent API creates a unique Email index without replacing the primary key?",
    "options": [
      "modelBuilder.Entity<User>().HasKey(u => u.Email);",
      "modelBuilder.Entity<User>().HasIndex(u => u.Email).IsUnique();",
      "modelBuilder.Entity<User>().Ignore(u => u.Email);",
      "modelBuilder.Entity<User>().Property(u => u.Email).HasDefaultValue(\"unique\");"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Khác với Primary Key (mỗi bảng chỉ có 1 khóa chính như `Id`), một bảng thường có nhiều cột nghiệp vụ khác cũng cần đảm bảo tính duy nhất (như `Email`, `Username`, `StudentCode`, `CitizenId`) và cần tăng tốc độ tìm kiếm `WHERE Email = @p0`.\n✅ Giải thích đáp án đúng: **`modelBuilder.Entity<User>().HasIndex(u => u.Email).IsUnique();`** sinh ra lệnh `CREATE UNIQUE INDEX [IX_Users_Email] ON [Users] ([Email])` dưới SQL Server (hoặc có thể đánh chỉ mục ghép nhiều cột `HasIndex(u => new { u.TenantId, u.Email }).IsUnique()`).\n⚠️ Lưu ý: Kiểm tra `if (await db.Users.AnyAsync(u => u.Email == email))` trên code C# là cần thiết để báo lỗi thân thiện trên form, nhưng vẫn **bắt buộc phải có `.HasIndex(...).IsUnique()` dưới DB** để chặn triệt để lỗi Race Condition khi 2 request gửi lên cùng một mili-giây!",
    "bankId": "NET5-S032",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1290,
    "questionText": "In EF6 or EF Core 5+, what can paired Student.Clubs and Club.Students collections model by convention?",
    "options": [
      "A collection stored directly in a single SQL cell",
      "One table being deleted to create a one-to-one relationship",
      "A many-to-many relationship with a join table",
      "One hundred fixed ClubId columns in Students"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (**Skip Navigation Many-to-Many** trong EF6 và EF Core 5.0+):\n- Khi cả hai thực thể cùng chứa collection trỏ sang nhau (`ICollection<Club>` ↔ `ICollection<Student>`), EF tự động tạo bảng nối trung gian (Join Table) ở tầng CSDL quan hệ (có thể tùy chỉnh tên bảng nối bằng Fluent API `.HasMany(s => s.Clubs).WithMany(c => c.Students).UsingEntity(j => j.ToTable(\"StudentClubs\"))`).\n✅ Giải thích đáp án đúng: Giúp code C# cực kỳ tự nhiên (`student.Clubs.Add(musicClub);` hoặc `db.Students.Include(s => s.Clubs)`).\n⚠️ Khi nào nên tạo lớp trung gian thứ ba tường minh (như `Enrollment`)? Ngay khi bảng trung gian cần **lưu thêm cột thông tin nghiệp vụ (payload)** như `JoinedDate`, `RoleInClub`, `Grade` — lúc đó ta tách thành 2 quan hệ `1–N` tường minh `Student (1) — (N) Enrollment (N) — (1) Course`!",
    "bankId": "NET5-S033",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1280,
    "questionText": "Which of the following statement is TRUE?",
    "options": [
      "EF cannot execute raw sql queries to the database",
      "EF can track multiple entities with the same key value",
      "EF builds and executes INSERT, UPDATE or DELETE commands based on the entity\nstate of an entity",
      "Database views, table-valued functions cannot be used with EF 6"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nNguồn nguyên văn: Đề thi cuối kỳ DUT 2025.pdf, trang 7, câu 15.\n\n💡 Kiến thức cốt lõi (Phân tích từng phương án của câu `CK#15` đề thi cuối kỳ DUT):\n- **Phương án đúng**: Khi gọi `SaveChanges()`, EF đọc `EntityState` của các thực thể đang được theo dõi: `Added` → sinh `INSERT`; `Modified` → sinh `UPDATE`; `Deleted` → sinh `DELETE` (tất cả chạy gọn trong 1 database transaction mặc định!).\n✅ Giải thích tại sao 3 phương án nhiễu đều SAI:\n  1. EF **CÓ** hỗ trợ Raw SQL (`FromSqlInterpolated`, `FromSqlRaw`, `SqlQuery`, `ExecuteSqlRaw`).\n  2. **Identity Map Pattern**: Một phiên `DbContext` **CHỈ theo dõi tối đa 1 instance cho mỗi giá trị khóa chính** (cố track 2 instance trùng `Id = 1` sẽ ném `InvalidOperationException`!).\n  3. EF6 & EF Core đều hỗ trợ ánh xạ **Database Views** và **Table-Valued Functions**!\n⚠️ Lưu ý bẫy thi: Rất nhiều bạn quên lỗi trùng khóa trong cùng `DbContext` khi gọi `db.Update(dto)` sau khi đã gọi `db.Find(id)` trước đó mà không dùng `AsNoTracking()`!",
    "bankId": "NET5-S034",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 7,
      "questionNumber": "15"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1270,
    "questionText": "Which of the following is NOT TRUE about the Entity Framework?",
    "options": [
      "It automatically generates the classes from the model and updates these classes\ndynamically when the model is changed",
      "It takes care of database connectivity",
      "It does not provide any mechanism to track changes to the model’s objects",
      "It provides query syntax for querying the model"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nNguồn nguyên văn: Đề thi cuối kỳ DUT 2025.pdf, trang 3, câu 8.\n\n💡 Kiến thức cốt lõi: Một trong những tính năng trung tâm mạnh mẽ nhất của mọi ORM đầy đủ như Entity Framework (so với micro-ORM thuần như Dapper) chính là bộ theo dõi thay đổi tự động **`ChangeTracker`** (`context.ChangeTracker`)!\n✅ Giải thích đáp án đúng: Vì câu hỏi yêu cầu chọn phát biểu **SAI (`NOT TRUE`)**, khẳng định nói rằng *\"EF không cung cấp cơ chế nào để theo dõi sự thay đổi của đối tượng\"* là khẳng định **SAI hoàn toàn**.\n⚠️ Mẹo đọc đề tiếng Anh: Luôn gạch chân các từ khóa phủ định viết hoa như **`NOT TRUE`**, **`INCORRECT`**, **`EXCEPT`**, **`CANNOT`** ngay từ giây đầu tiên đọc câu hỏi!",
    "bankId": "NET5-S035",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 3,
      "questionNumber": "8"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1260,
    "questionText": "Which of the following class provides information about an existing entity in a\ncontext?",
    "options": [
      "DbSet",
      "DbContext",
      "DbEntityEntry",
      "DbInfo"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nNguồn nguyên văn: Đề thi cuối kỳ DUT 2025.pdf, trang 3, câu 7.\n\n💡 Kiến thức cốt lõi: Khi gọi `var entry = context.Entry(entity);`, EF trả về đối tượng **`DbEntityEntry<TEntity>`** (trên EF 6) / **`EntityEntry<TEntity>`** (trên EF Core). Thông qua đối tượng này bạn có thể:\n- Đọc hoặc ép đổi trạng thái: `entry.State = EntityState.Modified;`\n- Kiểm tra từng cột cụ thể có bị sửa không: `entry.Property(x => x.Email).IsModified`\n- So sánh giá trị trước và sau khi sửa để ghi Audit Log: `entry.OriginalValues` vs `entry.CurrentValues`\n- Nạp dữ liệu liên quan tường minh (Explicit Loading): `entry.Collection(...).Load()` / `entry.Reference(...).Load()`.\n✅ Giải thích đáp án đúng: Trong đề thi DUT (`CK#7` & `Test 2`), đáp án chuẩn là **`DbEntityEntry`** (và trên EF Core là `EntityEntry`).\n⚠️ Mẹo ghi nhớ: `DbContext` = phiên làm việc; `DbSet<T>` = bảng tập hợp; `DbEntityEntry` / `EntityEntry` = hồ sơ theo dõi của 1 thực thể cụ thể!",
    "bankId": "NET5-S036",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 3,
      "questionNumber": "7"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1250,
    "questionText": "With a transactional SQL Server provider and default settings, what happens if one command in a SaveChanges call fails?",
    "options": [
      "All earlier commands remain permanently committed.",
      "EF silently ignores the failed command.",
      "All unrelated historical orders are deleted.",
      "The changes in that SaveChanges transaction are rolled back."
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (**Unit of Work & Default Transaction Behavior** của `DbContext.SaveChanges()`):\n- Bản thân `DbContext` chính là cài đặt chuẩn của mẫu thiết kế **Unit of Work**. Mặc định trong cả EF6 lẫn EF Core, **một lời gọi `SaveChanges()` (hoặc `SaveChangesAsync()`) luôn tự động thực thi tất cả các thao tác thay đổi bên trong một Database Transaction duy nhất**: hoặc thành công tất cả (`Commit`), hoặc thất bại tất cả (`Rollback`)!\n✅ Giải thích đáp án đúng: Bạn không cần mở `BeginTransaction()` thủ công nếu tất cả thay đổi đều gom chung vào **một lần gọi `SaveChanges()`** duy nhất ở cuối hàm.\n⚠️ Khi nào CẦN dùng `using var tran = await db.Database.BeginTransactionAsync();` thủ công? Khi một quy trình nghiệp vụ bắt buộc phải gọi **`SaveChanges()` nhiều lần liên tiếp** (hoặc kết hợp vừa gọi `SaveChanges()` của EF vừa chạy thêm một lệnh `ExecuteSqlInterpolated` / Stored Procedure ngoài) mà vẫn muốn tất cả các bước đó cùng thuộc chung 1 giao dịch nguyên tử!",
    "bankId": "NET5-S037",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1240,
    "questionText": "How is DbContext normally registered in ASP.NET Core MVC?",
    "options": [
      "AddDbContext<AppDbContext>, with a Scoped lifetime by default",
      "AddSingleton<AppDbContext> shared by all requests",
      "Only through hard-coded strings in Razor views",
      "AddDbContext is available only to Console applications."
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cầu nối cực kỳ quan trọng giữa **EF Code First (NET5)** và **ASP.NET Core MVC (NET6)**:\n- Trong `Program.cs`, ta đọc chuỗi kết nối từ `appsettings.json` (`builder.Configuration.GetConnectionString(\"DefaultConnection\")`) và đăng ký bằng **`builder.Services.AddDbContext<AppDbContext>(...)`**.\n- Mặc định `AddDbContext` đăng ký `AppDbContext` với vòng đời **`ServiceLifetime.Scoped`**: tạo đúng 1 `DbContext` cho mỗi HTTP Request (đảm bảo tất cả Repositories/Services tham gia xử lý request đó dùng chung một Unit of Work!) và tự động gọi `Dispose()` trả kết nối về Pool ngay khi HTTP Response gửi xong.\n✅ Giải thích đáp án đúng: **`AddDbContext`** + vòng đời **`Scoped`** là chuẩn kiến trúc số 1 của .NET hiện đại.\n⚠️ Tại sao CẤM đăng ký `DbContext` là `Singleton`? Vì `DbContext` **KHÔNG an toàn đa luồng (NOT thread-safe)** và `ChangeTracker` của nó sẽ tích tụ hàng triệu thực thể qua thời gian gây tràn bộ nhớ RAM (Memory Leak) và nổ lỗi đồng thời ngay khi 2 người dùng bấm web cùng lúc!",
    "bankId": "NET5-S038",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1235,
    "questionText": "How do OnConfiguring and OnModelCreating differ?",
    "options": [
      "OnConfiguring defines keys; OnModelCreating stores only passwords.",
      "OnConfiguring sets provider/options; OnModelCreating configures entity mappings.",
      "OnModelCreating runs for every SELECT.",
      "Both exist only on DataSet."
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Hai phương thức `protected override` trụ cột trong lớp `AppDbContext : DbContext`):\n1. **`OnConfiguring(DbContextOptionsBuilder optionsBuilder)`**: cấu hình **cách kết nối & vận hành hạ tầng** (ví dụ `if (!optionsBuilder.IsConfigured) optionsBuilder.UseSqlServer(\"...\");`, `.LogTo(Console.WriteLine)` — rất tiện cho app WinForms/Console không dùng DI Container; còn trên ASP.NET Core MVC thường truyền qua constructor `public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)`).\n2. **`OnModelCreating(ModelBuilder modelBuilder)`**: cấu hình **mô hình dữ liệu Code First bằng Fluent API** (chỉ chạy 1 lần lúc khởi tạo để biên dịch và cache siêu dữ liệu Model cho toàn ứng dụng!).\n✅ Giải thích đáp án đúng: Phân biệt rõ cấu hình hạ tầng kết nối (`OnConfiguring`) và cấu hình ánh xạ mô hình Fluent API (`OnModelCreating`).\n⚠️ Mẹo dự án lớn có hàng chục bảng: Thay vì viết hàng nghìn dòng trong `OnModelCreating`, bạn tách cấu hình từng bảng ra các lớp cài đặt `IEntityTypeConfiguration<Student>` rồi gọi 1 dòng duy nhất `modelBuilder.ApplyConfigurationsFromAssembly(typeof(AppDbContext).Assembly);`!",
    "bankId": "NET5-S039",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1230,
    "questionText": "What is EF's default inheritance mapping strategy for a mapped hierarchy?",
    "options": [
      "Table-per-type with no configuration",
      "Table-per-concrete-type with no configuration",
      "Table-per-hierarchy with a discriminator",
      "Entity inheritance is prohibited."
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (3 chiến lược ánh xạ kế thừa OOP → CSDL quan hệ trong EF Code First):\n1. **TPH — Table-Per-Hierarchy (MẶC ĐỊNH trong cả EF6 & EF Core!)**: gộp vào **1 bảng vật lý duy nhất** kèm cột ẩn **`Discriminator`** để phân biệt dòng nào là `Student`, dòng nào là `Teacher` — cho tốc độ truy vấn đọc nhanh nhất vì không tốn phép `JOIN`!\n2. **TPT — Table-Per-Type** (`.UseTptMappingStrategy()` / `.ToTable(\"Students\")`): bảng cha chứa cột chung, mỗi bảng con chỉ chứa khóa chính kiêm khóa ngoại và các cột riêng của con.\n3. **TPC — Table-Per-Concrete-Type** (`.UseTpcMappingStrategy()` trên EF Core 7+): mỗi lớp cụ thể có một bảng độc lập chứa đầy đủ cả cột kế thừa lẫn cột riêng.\n✅ Giải thích đáp án đúng: Mặc định của EF Code First luôn là **TPH (Table-Per-Hierarchy)** kèm cột **`Discriminator`**.\n⚠️ Bất ngờ thú vị khi làm đồ án: Nếu bạn tạo một lớp `BaseAuditEntity` chứa `CreatedAt`, `UpdatedAt` cho mọi bảng kế thừa, hãy nhớ **KHÔNG khai báo `DbSet<BaseAuditEntity>`** (và có thể đánh dấu `public abstract class BaseAuditEntity`), nếu không EF tưởng bạn muốn gom tất cả các bảng trong hệ thống vào chung 1 bảng TPH khổng lồ có cột `Discriminator`!",
    "bankId": "NET5-S040",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1225,
    "questionText": "Which EF Core 7+ method updates matching rows without loading them into the change tracker?",
    "options": [
      "Always load every row and call SaveChanges.",
      "db.Students.AsNoTracking().SaveChanges()",
      "db.Students.RemoveRange()",
      "db.Students.Where(s => s.GradYear == 2026).ExecuteUpdate(s => s.SetProperty(x => x.IsGraduated, true))"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức thực chiến hiện đại trên EF Core 7.0+:\n- Cách truyền thống (`Where(...).ToList()` → `foreach` sửa → `SaveChanges()`) phải tải `50.000` dòng về RAM và gửi hàng nghìn lệnh `UPDATE` lẻ theo từng khóa chính.\n- Với **`.ExecuteUpdate(...)`** và **`.ExecuteDelete()`** (cùng bản bất đồng bộ `ExecuteUpdateAsync` / `ExecuteDeleteAsync`), EF Core dịch trực tiếp biểu thức LINQ thành **đúng 1 câu lệnh SQL `UPDATE ... WHERE` hoặc `DELETE ... WHERE` duy nhất** thực thi tức thì dưới SQL Server (Immediate Execution, không đi qua `ChangeTracker` và không cần gọi `SaveChanges()`)!\n✅ Giải thích đáp án đúng: `ExecuteUpdate` và `ExecuteDelete` kết hợp được sự an toàn kiểu của LINQ với tốc độ xử lý lô (bulk operation) thuần SQL.\n⚠️ Lưu ý quan trọng: Vì `ExecuteUpdate` / `ExecuteDelete` chạy thẳng dưới DB không qua `ChangeTracker`, nếu trong cùng `DbContext` đang có thực thể cũ được track trong RAM thì trạng thái trên RAM của nó chưa tự làm mới!",
    "bankId": "NET5-S041",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1150,
    "questionText": "What kind of technology is Entity Framework?",
    "options": [
      "Object-relational mapper",
      "A replacement database server",
      "A DirectX animation library",
      "An HTML-to-EXE compiler"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: **Entity Framework (EF)** là **ORM (Object-Relational Mapper)** chính thức của Microsoft dành cho .NET, làm cầu nối tự động ánh xạ giữa thế giới **Hướng đối tượng C#** (Classes, Objects, Properties, Navigation references) và thế giới **CSDL Quan hệ** (Tables, Rows, Columns, Foreign Keys), được xây dựng trên nền tảng kết nối ADO.NET bên dưới.\n✅ Giải thích đáp án đúng: EF là một **ORM framework** (nó giao tiếp với HQTCSDL như SQL Server, PostgreSQL, MySQL, SQLite chứ bản thân nó không phải là máy chủ lưu trữ CSDL!).\n⚠️ Hai nhánh phiên bản cần biết: **Entity Framework 6 (EF6)** là bản truyền thống trên .NET Framework; **Entity Framework Core (EF Core)** là bản viết lại từ đầu nhẹ, nhanh, đa nền tảng chuẩn cho .NET Core / .NET 5, 6, 8, 10+.",
    "bankId": "NET5-S042",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1145,
    "questionText": "Which EF class represents a session with the database?",
    "options": [
      "DataSet",
      "DbContext",
      "Controller",
      "Form"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: **`DbContext`** (trong `Microsoft.EntityFrameworkCore` hoặc `System.Data.Entity` của EF6) là trái tim của Entity Framework, kết hợp hai mẫu thiết kế kinh điển là **Unit of Work** (gom và lưu thay đổi theo phiên giao dịch) và **Repository** (thông qua các thuộc tính `DbSet<TEntity>`).\n✅ Giải thích đáp án đúng: Mọi dự án EF Code First đều bắt đầu bằng việc tạo lớp ngữ cảnh kế thừa từ **`DbContext`**.\n⚠️ Lưu ý: `DbContext` cài đặt giao diện `IDisposable`, nên khi tự khởi tạo thủ công trong WinForms/Console luôn phải bọc trong khối `using (var db = new AppDbContext()) { ... }`!",
    "bankId": "NET5-S043",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1140,
    "questionText": "Which generic property type represents an entity set on DbContext?",
    "options": [
      "DataTable<TEntity>",
      "SqlDataReader<TEntity>",
      "DbSet<TEntity>",
      "ActionResult<TEntity>"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Mỗi thuộc tính **`public DbSet<TEntity> PluralName { get; set; }`** khai báo trong `DbContext` ánh xạ tới một bảng thực thể trong cơ sở dữ liệu và cài đặt sẵn `IQueryable<TEntity>` để bạn viết truy vấn LINQ (`db.Students.Where(...)`) cũng như gọi `.Add()`, `.Update()`, `.Remove()`, `.Find()`.\n✅ Giải thích đáp án đúng: Tập hợp thực thể trong `DbContext` luôn có kiểu **`DbSet<TEntity>`**.\n⚠️ Quy ước đặt tên bảng Code First: Nếu bạn đặt tên thuộc tính là `public DbSet<Student> Students { get; set; }`, Code First sẽ tạo tên bảng dưới SQL Server đúng theo tên thuộc tính `DbSet` là **`Students`**!",
    "bankId": "NET5-S044",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1135,
    "questionText": "Which DbContext method persists pending tracked changes?",
    "options": [
      "Commit()",
      "Flush()",
      "AcceptChanges()",
      "SaveChanges()"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Các lệnh như `db.Students.Add(sv)`, `sv.Name = \"Mới\"`, hay `db.Students.Remove(sv)` **chỉ mới thay đổi trạng thái trong bộ nhớ `ChangeTracker` trên RAM**, hoàn toàn CHƯA gửi lệnh SQL nào xuống Database! Chỉ khi bạn gọi **`db.SaveChanges()`** (trả về `int` số bản ghi bị tác động dưới DB) hoặc **`await db.SaveChangesAsync()`**, EF mới sinh và thực thi SQL `INSERT` / `UPDATE` / `DELETE`!\n✅ Giải thích đáp án đúng: Lưu mọi thay đổi xuống CSDL trên `DbContext` là **`SaveChanges()`** / **`SaveChangesAsync()`**.\n⚠️ Lỗi cực hay gặp của người mới học EF: Viết `db.Students.Add(student); return RedirectToAction(\"Index\");` mà **quên gọi `db.SaveChanges()`**, dẫn đến quay về danh sách không thấy students mới đâu!",
    "bankId": "NET5-S045",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1130,
    "questionText": "Is it possible to create an entity model without a pre-existing database?",
    "options": [
      "No",
      "Yes"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nNguồn nguyên văn: Đề thi cuối kỳ DUT 2025.pdf, trang 11, câu 26.\n\n💡 Kiến thức cốt lõi: Đây chính là câu hỏi `CK#26` trong đề cuối kỳ DUT (và từng là câu bị thiếu đáp án trong `Test 2` cũ, nay đã được chuẩn hóa đủ 4 phương án rõ ràng!). Với **Code First** (cũng như Model First trong EF6), bạn hoàn toàn **không cần có sẵn Database từ trước** — EF sẽ tự đọc mô hình C# và chạy lệnh `CREATE DATABASE` + `CREATE TABLE` kèm đầy đủ Primary Keys, Foreign Keys và Indexes!\n✅ Giải thích đáp án đúng: **Yes — Code First** cho phép khởi tạo toàn bộ lược đồ CSDL trực tiếp từ các lớp C#.\n⚠️ Lưu ý thêm: Thậm chí tên gọi \"Code First\" cũng dùng được cho trường hợp ánh xạ bằng code C# thuần (không dùng file `.edmx`) vào một Database có sẵn.",
    "bankId": "NET5-S046",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 11,
      "questionNumber": "26"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1125,
    "questionText": "What does POCO stand for?",
    "options": [
      "Plain Old CLR Object",
      "Private Object Connection Only",
      "Persistent Offline Cache Object",
      "Precompiled Output Command Object"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Ở phiên bản EF 1.0 rất cũ, mọi lớp thực thể bị ép phải kế thừa từ `EntityObject` nặng nề làm tầng Domain dính chặt vào thư viện EF. Từ EF 4.1+ Code First đến EF Core hiện nay, các lớp thực thể là **POCO (Plain Old CLR Object — tương tự POJO bên Java)**: chỉ là một `public class Student` bình thường hoàn toàn độc lập, sạch sẽ, dễ kiểm thử Unit Test!\n✅ Giải thích đáp án đúng: `POCO` = **Plain Old CLR Object**.\n⚠️ Lợi ích kiến trúc Clean / 3-Layer: Nhờ Entity là POCO thuần, bạn có thể đặt các lớp Entity ở project `Domain` / `Core` trung tâm mà project `Domain` không cần cài gói phụ thuộc SQL Server!",
    "bankId": "NET5-S047",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1120,
    "questionText": "What is the state of a new Student after db.Students.Add(student), before saving?",
    "options": [
      "Modified",
      "Added",
      "Deleted",
      "Detached"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Vòng đời 5 trạng thái **`EntityState`** trong Entity Framework cần thuộc nằm lòng):\n1. `Detached`: vừa `new Student()` trên RAM (hoặc nạp qua `AsNoTracking()`), Context chưa biết tới nó.\n2. **`Added`**: sau khi gọi **`db.Students.Add(sv)`** → chờ `SaveChanges()` chạy **`INSERT`**.\n3. `Unchanged`: vừa truy vấn từ DB lên chưa sửa gì, hoặc vừa **`SaveChanges()` thành công xong**.\n4. `Modified`: thực thể đang `Unchanged` bị gán giá trị mới cho thuộc tính (hoặc gọi `db.Update(sv)`) → chờ `SaveChanges()` chạy **`UPDATE`**.\n5. `Deleted`: sau khi gọi `db.Students.Remove(sv)` → chờ `SaveChanges()` chạy **`DELETE`** (sau khi xóa xong chuyển sang `Detached`).\n✅ Giải thích đáp án đúng: Ngay sau `db.Students.Add(sv)` và trước `SaveChanges()`, trạng thái là **`EntityState.Added`**!\n⚠️ Điểm cộng cực tiện sau `SaveChanges()`: Với cột khóa chính tự tăng `IDENTITY`, ngay sau dòng `db.SaveChanges()`, EF tự động đọc ID mới sinh dưới SQL Server gán ngược vào thuộc tính **`sv.Id`** cho bạn dùng ngay!",
    "bankId": "NET5-S048",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1115,
    "questionText": "How is a loaded entity deleted through the tracked EF workflow?",
    "options": [
      "Set its variable to null.",
      "Call DbSet.Clear().",
      "Call Remove, then SaveChanges.",
      "Call Dispose on the POCO."
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Để xóa một bản ghi qua EF, bạn truyền thực thể đó vào **`db.Students.Remove(student)`** (hoặc `db.Remove(student)`, hoặc xóa nhiều bản ghi một lúc bằng **`db.Students.RemoveRange(listToDelete)`**), làm `EntityState` chuyển sang `Deleted`, rồi gọi **`db.SaveChanges()`** để gửi lệnh `DELETE FROM [Students] WHERE [Id] = @p0` xuống CSDL.\n✅ Giải thích đáp án đúng: Luôn là cặp **`Remove(entity)` + `SaveChanges()`**.\n⚠️ Bẫy người mới: Gán `student = null;` chỉ làm biến cục bộ C# không trỏ vào vùng nhớ RAM nữa, hoàn toàn không thông báo gì cho `DbContext` và không bao giờ xóa dữ liệu dưới SQL Server!",
    "bankId": "NET5-S049",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1110,
    "questionText": "Which PMC commands create and apply an InitialCreate migration?",
    "options": [
      "Create-Table InitialCreate; Save-Database",
      "New-Schema InitialCreate; Push-SqlServer",
      "Remove-Migration InitialCreate; Drop-Database",
      "Add-Migration InitialCreate; Update-Database"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Bảng đối chiếu lệnh EF Migrations giữa Visual Studio PMC và Cross-platform .NET CLI — bắt buộc nhớ cả hai!):\n- Tạo Migration mới: **`Add-Migration <Name>`** (PMC, cần gói `Microsoft.EntityFrameworkCore.Tools`) ↔ **`dotnet ef migrations add <Name>`** (CLI, cần gói `Microsoft.EntityFrameworkCore.Design`).\n- Áp dụng lên Database: **`Update-Database`** (PMC) ↔ **`dotnet ef database update`** (CLI).\n- Gỡ Migration cuối chưa chạy: **`Remove-Migration`** (PMC) ↔ **`dotnet ef migrations remove`** (CLI).\n✅ Giải thích đáp án đúng: Ghi nhớ chính xác cả bộ lệnh PMC lẫn `dotnet ef` CLI phục vụ cả thi lý thuyết lẫn làm đồ án trên Windows/macOS.\n⚠️ Lưu ý với EF6 cũ: Riêng trên EF6 (`.NET Framework` cũ), lần đầu tiên trước khi gọi `Add-Migration` còn có thêm lệnh khởi tạo thư mục Migrations là `Enable-Migrations` (trên EF Core không cần `Enable-Migrations` nữa, gõ thẳng `Add-Migration` là tự tạo luôn!).",
    "bankId": "NET5-S050",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1105,
    "questionText": "Which annotation explicitly identifies a primary-key property?",
    "options": [
      "[Key]",
      "[Primary]",
      "[Identity]",
      "[IndexKey]"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Khi tên thuộc tính khóa chính không tuân theo quy ước `Id` hay `<ClassName>Id` (ví dụ đặt tên tiếng Việt `MaHocPhan`, `MaSinhVien`, hoặc `ISBN`), ta đặt Data Annotation **`[Key]`** ngay phía trên thuộc tính đó (hoặc dùng Fluent API `.HasKey(c => c.MaHocPhan)`).\n✅ Giải thích đáp án đúng: Tên chuẩn duy nhất trong `System.ComponentModel.DataAnnotations` cho khóa chính đơn là **`[Key]`**.\n⚠️ Bẫy thường gặp: Không tồn tại `[Primary]` hay `[Identity]` trong Data Annotations (muốn cấu hình tự tăng hay không tự tăng phải dùng `[DatabaseGenerated(DatabaseGeneratedOption.Identity / None)]`)!",
    "bankId": "NET5-S051",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1100,
    "questionText": "Which annotation associates a foreign-key property with a navigation?",
    "options": [
      "[ReferenceKey(\"Faculty\")]",
      "[ForeignKey(\"Faculty\")]",
      "[ExternalKey(\"Faculty\")]",
      "[RelationKey(\"Faculty\")]"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Nếu bạn đặt tên khóa ngoại theo đúng quy ước như `public int FacultyId { get; set; }` đi kèm `public Faculty Faculty { get; set; }`, Code First tự nhận diện không cần attribute. Nhưng khi tên khóa ngoại đặt khác quy ước (ví dụ `MaKhoa` hoặc `StdId`), bạn gắn **`[ForeignKey(nameof(Faculty))]`** trên `MaKhoa` (hoặc gắn `[ForeignKey(nameof(MaKhoa))]` trên `Faculty` — cả hai vị trí đều hợp lệ!).\n✅ Giải thích đáp án đúng: Chỉ định khóa ngoại bằng Data Annotation là **`[ForeignKey(\"...\")]`**.\n⚠️ Mẹo dùng `nameof(...)`: Viết `[ForeignKey(nameof(Faculty))]` thay vì gõ chuỗi tay `\"Faculty\"` giúp trình biên dịch kiểm tra lỗi chính tả ngay lúc compile và hỗ trợ đổi tên Refactor an toàn!",
    "bankId": "NET5-S052",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1095,
    "questionText": "What is a property referring to a related entity or entity collection called?",
    "options": [
      "Scalar property",
      "Static field",
      "Navigation property",
      "Connection string"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Phân biệt 2 loại Property trên lớp Entity của EF):\n1. **Scalar Properties (Thuộc tính vô hướng)**: mang giá trị dữ liệu thực tế ánh xạ trực tiếp thành từng cột vật lý trong bảng (`Id`, `FullName`, `Gpa`, `FacultyId`).\n2. **Navigation Properties (Thuộc tính điều hướng)**: biểu diễn mối liên kết sang thực thể khác trên đồ thị đối tượng C# (bản thân thuộc tính `public Faculty Faculty { get; set; }` không tạo cột kiểu `Faculty`, mà dựa trên cột khóa ngoại vô hướng `FacultyId` dưới DB!). Chia làm 2 dạng: **Reference Navigation** (trỏ 1 đối tượng) và **Collection Navigation** (`ICollection<T>`, `List<T>` trỏ nhiều đối tượng).\n✅ Giải thích đáp án đúng: Thuộc tính biểu diễn liên kết sang thực thể khác gọi là **Navigation Property**.\n⚠️ Thực hành tốt: Với Collection Navigation, nên khởi tạo sẵn danh sách rỗng `public ICollection<Enrollment> Enrollments { get; set; } = new List<Enrollment>();` để không bao giờ bị `NullReferenceException` khi gọi `student.Enrollments.Add(...)` trên đối tượng mới tạo!",
    "bankId": "NET5-S053",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1090,
    "questionText": "Which EF Core package supplies the Microsoft SQL Server provider?",
    "options": [
      "Microsoft.AspNetCore.Authentication.JwtBearer",
      "Newtonsoft.Json",
      "System.Windows.Forms.DataVisualization",
      "Microsoft.EntityFrameworkCore.SqlServer"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Kiến trúc Provider mô-đun của EF Core): EF Core tách phần lõi ORM và phần giao tiếp từng HQTCSDL thành các gói Database Provider riêng biệt:\n- **SQL Server**: **`Microsoft.EntityFrameworkCore.SqlServer`** (`options.UseSqlServer(connStr)`)\n- **PostgreSQL (như Neon DB)**: `Npgsql.EntityFrameworkCore.PostgreSQL` (`options.UseNpgsql(connStr)`)\n- **SQLite**: `Microsoft.EntityFrameworkCore.Sqlite` (`options.UseSqlite(connStr)`)\n- **In-Memory (cho Unit Testing)**: `Microsoft.EntityFrameworkCore.InMemory` (`options.UseInMemoryDatabase(\"TestDb\")`).\n✅ Giải thích đáp án đúng: Làm việc với MS SQL Server trên EF Core dùng gói **`Microsoft.EntityFrameworkCore.SqlServer`**.\n⚠️ Bộ 3 gói NuGet quen thuộc của mọi đồ án EF Core Code First trên Visual Studio: `Microsoft.EntityFrameworkCore.SqlServer` + `Microsoft.EntityFrameworkCore.Tools` (cho lệnh PMC `Add-Migration`) + `Microsoft.EntityFrameworkCore.Design`!",
    "bankId": "NET5-S054",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1085,
    "questionText": "Which traditional EF modeling approaches are commonly distinguished?",
    "options": [
      "Code First, Database First and Model First",
      "View First, Controller First and CSS First",
      "Stack First, Heap First and Garbage First",
      "Button First, Form First and Dialog First"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Giáo trình Entity Framework kinh điển chia thành 3 cách tiếp cận:\n- **Code First**: Viết C# Classes trước → sinh Database (hoặc map bằng code vào DB).\n- **Database First**: Có sẵn Database trước → sinh C# Classes & `DbContext`.\n- **Model First** (EF6): Vẽ lược đồ thực thể trên trình thiết kế đồ họa `.edmx` trước → sinh cả SQL tạo Database lẫn C# Classes.\n✅ Giải thích đáp án đúng: Bộ ba chuẩn xác là **Code First, Database First, Model First**.\n⚠️ Ghi chú thêm: Khi làm việc với **EF Core** mới (từ .NET Core trở đi), tệp đồ họa `.edmx` đã được loại bỏ nên EF Core tập trung vào 2 hướng thực chất nhất là **Code First** (qua Migrations) và **Database First** (Reverse Engineering qua `Scaffold-DbContext` / `dotnet ef dbcontext scaffold`).",
    "bankId": "NET5-S055",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1080,
    "questionText": "Which DbSet method adds multiple new entities before saving?",
    "options": [
      "Fill(newStudents)",
      "AddRange(newStudents)",
      "Include(newStudents)",
      "Find(newStudents)"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Các thao tác theo lô (Batch tracking methods) trên `DbSet<T>` trong EF gồm:\n- **`AddRange(entities)`**: đánh dấu thêm mới cả danh sách (`EntityState.Added`).\n- **`UpdateRange(entities)`**: đánh dấu cập nhật cả danh sách (`EntityState.Modified`).\n- **`RemoveRange(entities)`**: đánh dấu xóa cả danh sách (`EntityState.Deleted`).\n✅ Giải thích đáp án đúng: Thêm nhiều thực thể cùng lúc dùng **`AddRange(...)`** — không chỉ ngắn gọn hơn vòng lặp `foreach { db.Add(...); }` mà còn tối ưu hiệu năng phát hiện thay đổi (`DetectChanges` chỉ chạy 1 lần cho cả lô thay vì chạy lặp ở từng phần tử!), và khi `SaveChanges()` EF Core còn tự động gộp nhiều lệnh `INSERT` vào chung một batch gửi xuống SQL Server!\n⚠️ Mẹo hiệu năng EF6 cũ: Trên EF6 cũ nếu từng lỡ dùng `foreach` gọi `.Add()`, `DetectChanges` bị kích hoạt `N` lần rất chậm trong khi `AddRange` chỉ kích hoạt 1 lần!",
    "bankId": "NET5-S056",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1075,
    "questionText": "Which Fluent API maps Product to Products_Catalog?",
    "options": [
      "HasTableName(\"Products_Catalog\")",
      "SetDatabase(\"Products_Catalog\")",
      "ToTable(\"Products_Catalog\")",
      "MapViewOnly(\"Products_Catalog\")"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Bảng từ vựng Fluent API cơ bản trong `OnModelCreating` rất dễ nhớ):\n- Đổi tên bảng & schema: **`.ToTable(\"TenBang\", \"TenSchema\")`** (tương đương `[Table]`).\n- Đổi tên cột: **`.Property(p => p.Name).HasColumnName(\"TenCot\")`** (tương đương `[Column]`).\n- Khai báo khóa chính: **`.HasKey(p => p.Id)`** (tương đương `[Key]`).\n- Bắt buộc không null: **`.Property(p => p.Name).IsRequired()`** (tương đương `[Required]`).\n- Độ dài tối đa: **`.Property(p => p.Name).HasMaxLength(100)`** (tương đương `[MaxLength(100)]`).\n- Bỏ qua không tạo cột/bảng: **`.Ignore(p => p.Temp)`** (tương đương `[NotMapped]`).\n✅ Giải thích đáp án đúng: Ánh xạ tên bảng trong Fluent API luôn dùng **`.ToTable(\"...\")`**.\n⚠️ Bảng đối chiếu 6 dòng trên tóm gọn 80% các câu hỏi chuyển đổi qua lại giữa Data Annotations và Fluent API trong bài kiểm tra .NET!",
    "bankId": "NET5-S057",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1070,
    "questionText": "What is the purpose of ModelSnapshot.cs in EF Core migrations?",
    "options": [
      "To store all production passwords and customer records",
      "To display an HTML diagram",
      "To act as a disposable Git temporary file",
      "To capture the last migration's model for comparison when generating the next migration"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Khi bạn thêm một cột mới và gõ `Add-Migration AddAddress`, EF Core **KHÔNG kết nối xuống Database thật** để tính sự thay đổi (vì Database của mỗi thành viên trong nhóm có thể đang ở trạng thái khác nhau!), mà nó so sánh **các lớp C# hiện tại** với tệp **`<ContextName>ModelSnapshot.cs`** (bức ảnh chụp mô hình ở lần Migration cuối cùng) để sinh ra các lệnh `AddColumn` / `DropColumn` chính xác!\n✅ Giải thích đáp án đúng: `ModelSnapshot.cs` là mốc chuẩn để EF Core tính toán chênh lệch mô hình cho các bản Migration kế tiếp.\n⚠️ Quy tắc làm việc nhóm trên Git: **Luôn phải commit cả thư mục `Migrations` (bao gồm các file Migration VÀ file `ModelSnapshot.cs`) lên Git** — xóa hoặc bỏ sót `ModelSnapshot.cs` trong `.gitignore` sẽ khiến lần `Add-Migration` sau sinh lại toàn bộ lệnh `CREATE TABLE` từ đầu gây lỗi trùng bảng!",
    "bankId": "NET5-S058",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1065,
    "questionText": "After changing a tracked Student.Gpa and running DetectChanges, what state represents the pending update?",
    "options": [
      "Modified",
      "Added",
      "Deleted",
      "Detached"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\nVới theo dõi bằng snapshot, gán Gpa chỉ thay đổi đối tượng trước; DetectChanges so sánh với giá trị gốc rồi xác định Modified. SaveChanges hoặc một số API truy cập tracker có thể kích hoạt phát hiện thay đổi tự động. Câu hỏi đã nêu rõ sau DetectChanges để không phụ thuộc thời điểm trạng thái được cập nhật.",
    "bankId": "NET5-S059",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1060,
    "questionText": "Which EF Core provider supports isolated tests without a SQL Server instance?",
    "options": [
      "UseWindowsForms(\"TestDb\")",
      "UseInMemoryDatabase(\"TestDb\")",
      "UseRazorViewEngine(\"TestDb\")",
      "UseGarbageCollector(\"TestDb\")"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Một lợi điểm rất lớn của kiến trúc `DbContextOptions<AppDbContext>` trong EF Core là lớp `AppDbContext` nhận `options` qua Constructor: ở ứng dụng thật (`Program.cs`) ta truyền `options.UseSqlServer(connStr)`, còn trong dự án Unit Test (xUnit / NUnit / Jest-like) ta truyền **`options.UseInMemoryDatabase(Guid.NewGuid().ToString())`** (hoặc SQLite In-Memory) để chạy hàng trăm bài test cô lập trong vài phần mười giây!\n✅ Giải thích đáp án đúng: `UseInMemoryDatabase` (hoặc SQLite `:memory:`) là công cụ chuẩn để giả lập `DbContext` trong kiểm thử tự động.\n⚠️ Lưu ý thực tế: `InMemory` provider mô phỏng tập hợp trên RAM nên không kiểm tra đầy đủ Foreign Key constraints hay Transaction của SQL — nếu bài test cần kiểm tra chặt ràng buộc khóa ngoại quan hệ, `UseSqlite(\"DataSource=:memory:\")` là lựa chọn sát SQL thật nhất!",
    "bankId": "NET5-S060",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1055,
    "questionText": "What does DbContext.ChangeTracker do?",
    "options": [
      "Tracks Git commits and branches.",
      "Downloads Visual Studio updates.",
      "Tracks entity states and changes used by SaveChanges.",
      "Monitors mouse coordinates in a browser."
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: **`ChangeTracker`** là bộ máy quản lý trạng thái bên trong mỗi thể hiện `DbContext`. Thông qua `context.ChangeTracker.Entries()`, bạn có thể duyệt tất cả các thực thể đang được theo dõi (rất hay dùng để tự động gán `CreatedAt = DateTime.UtcNow` cho mọi thực thể `Added` và `UpdatedAt = DateTime.UtcNow` cho mọi thực thể `Modified` ngay trước khi gọi `base.SaveChanges()`!).\n✅ Giải thích đáp án đúng: `ChangeTracker` quản lý theo dõi thay đổi các thực thể trong phiên `DbContext`.\n⚠️ Mẹo hay trên EF Core 5.0+: Phương thức `context.ChangeTracker.Clear()` giúp xóa sạch toàn bộ các thực thể đang được theo dõi trong `DbContext` hiện hành (đưa tất cả về `Detached`) khi xử lý các tác vụ chạy lô nhiều đợt!",
    "bankId": "NET5-S061",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1050,
    "questionText": "Which Fluent API gives CreatedAt a SQL Server GETDATE() default?",
    "options": [
      "modelBuilder.Entity<Post>().Property(p => p.CreatedAt).HasMaxLength(100);",
      "modelBuilder.Entity<Post>().HasKey(p => p.CreatedAt);",
      "modelBuilder.Entity<Post>().Ignore(p => p.CreatedAt);",
      "modelBuilder.Entity<Post>().Property(p => p.CreatedAt).HasDefaultValueSql(\"GETDATE()\");"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Hai phương thức gán giá trị mặc định cột DB trong Fluent API):\n- **`.HasDefaultValue(constantValue)`**: gán một hằng số cố định (ví dụ `.HasDefaultValue(true)` cho cột `IsActive` → sinh `DEFAULT 1`, hoặc `.HasDefaultValue(0)` cho cột `ViewCount`).\n- **`.HasDefaultValueSql(\"SQL_EXPRESSION\")`**: gán một biểu thức hoặc hàm của HQTCSDL (ví dụ `.HasDefaultValueSql(\"GETDATE()\")` hoặc `\"GETUTCDATE()\"` hoặc `\"NEWID()\"` → sinh `DEFAULT (GETDATE())` dưới SQL Server).\n✅ Giải thích đáp án đúng: Dùng hàm SQL `GETDATE()` làm mặc định cột phải dùng **`.HasDefaultValueSql(\"GETDATE()\")`**.\n⚠️ Lưu ý nhỏ: Nếu trong C# thuộc tính `DateTime CreatedAt` không nullable và bạn không gán gì, mặc định C# của `DateTime` là `0001-01-01` trùng với sentinel default nên EF Core sẽ bỏ qua không gửi `0001-01-01` để SQL Server kích hoạt `DEFAULT (GETDATE())` điền giờ hiện tại!",
    "bankId": "NET5-S062",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1045,
    "questionText": "Which EF Core options call logs generated SQL at information level?",
    "options": [
      "optionsBuilder.LogTo(Console.WriteLine, LogLevel.Information)",
      "optionsBuilder.DeleteDatabase()",
      "Generated SQL can never be inspected.",
      "[NotMapped] on AppDbContext"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Khi học và làm việc với EF Code First, thói quen tốt nhất là **luôn quan sát câu SQL thực tế mà EF sinh ra**:\n- Trên **EF Core 5.0+**: chỉ cần 1 dòng `options.LogTo(Console.WriteLine, LogLevel.Information)` (hoặc xem sẵn trên cửa sổ Console của ASP.NET Core vốn đã tích hợp `ILogger` mặc định, hoặc gọi `query.ToQueryString()` ngay trong code/debugger để lấy chuỗi SQL của một `IQueryable`!).\n- Trên **EF 6**: gán `context.Database.Log = Console.WriteLine;`.\n✅ Giải thích đáp án đúng: `.LogTo(Console.WriteLine)` (cùng `.EnableSensitiveDataLogging()` chỉ bật ở chế độ `IsDevelopment()` để hiển thị giá trị thật của `@p0`, `@p1`) giúp phát hiện tức thì lỗi N+1 hay lỗi kéo thừa cột.\n⚠️ Cảnh báo bảo mật: Tuyệt đối KHÔNG bật `.EnableSensitiveDataLogging()` trên môi trường Production để tránh ghi lộ dữ liệu nhạy cảm của người dùng vào file log!",
    "bankId": "NET5-S063",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1040,
    "questionText": "Which async EF Core methods correspond to ToList and SaveChanges?",
    "options": [
      "Thread.Sleep before ToList",
      "ToListAsync and SaveChangesAsync",
      "Five concurrent Task.Run calls sharing one context",
      "EF Core has no asynchronous methods."
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Thao tác chờ phản hồi I/O mạng từ Database Server là điểm nghẽn lớn nhất trong ứng dụng Web. Khi dùng **`await ...ToListAsync()`** và **`await db.SaveChangesAsync()`**, luồng ThreadPool của Web Server Kestrel được giải phóng ngay để phục vụ các HTTP Request của người dùng khác trong lúc chờ SQL Server xử lý, rồi tự tiếp tục khi có kết quả!\n✅ Giải thích đáp án đúng: Bộ phương thức `ToListAsync()`, `FirstOrDefaultAsync()`, `SingleOrDefaultAsync()`, `CountAsync()`, `AnyAsync()`, `FindAsync()`, `SaveChangesAsync()` là chuẩn mực trong mọi Action `public async Task<IActionResult>` của ASP.NET Core MVC.\n⚠️ Quy tắc an toàn bắt buộc của `DbContext` với `async`: Tuyệt đối **KHÔNG chạy 2 tác vụ `Async` song song cùng một lúc (`Task.WhenAll`) trên CÙNG một thể hiện `DbContext`** — luôn phải **`await` xong hoàn toàn** truy vấn trước rồi mới gọi truy vấn tiếp theo trên cùng `DbContext` đó (nếu không sẽ nổ lỗi `A second operation was started on this context instance before a previous operation completed`)!",
    "bankId": "NET5-S064",
    "source": {
      "kind": "supplemental"
    }
  }
];
