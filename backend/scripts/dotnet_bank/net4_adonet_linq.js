// Chuyên đề NET4: Truy xuất dữ liệu ADO.NET (Connected & Disconnected) & Truy vấn LINQ (52 câu: 13 Hard, 19 Medium, 20 Easy)
module.exports = [
  // ==================== HARD (13 câu) ====================
  {
    difficulty: 'hard',
    difficultyRating: 1680,
    questionText: [
      'Cho đoạn mã C# sử dụng ADO.NET xuất hiện trong đề thi cuối kỳ .NET DUT (`CK#14`, giả sử đã `using` đầy đủ các namespace và bảng `Student` đã có dữ liệu):',
      '```csharp',
      'private static void GetListStudent(SqlConnection cnn) {',
      '    string query = "SELECT * FROM Student";',
      '    SqlCommand cmd = new SqlCommand(query, cnn);',
      '    SqlDataReader reader;',
      '    cnn.Open();',
      '    reader = cmd.ExecuteNonQuery();',
      '    while (reader.Read()) {',
      '        for (int i = 0; i < reader.FieldCount; ++i)',
      '            Console.Write($"{reader.GetName(i).Trim()} = {reader.GetValue(i)} ");',
      '        Console.WriteLine();',
      '    }',
      '    cnn.Close();',
      '}',
      '```',
      'Nhận định nào sau đây là CHÍNH XÁC về đoạn mã trên?'
    ].join('\n'),
    options: [
      'Đoạn mã bị lỗi biên dịch (`Compile Error`) vì `cmd.ExecuteNonQuery()` trả về kiểu `int`, không thể gán cho biến `SqlDataReader`.',
      'Đoạn mã biên dịch thành công, chạy trơn tru và in ra toàn bộ danh sách sinh viên trong bảng `Student` lên màn hình.',
      'Đoạn mã biên dịch thành công, thực thi không lỗi nhưng không in ra dòng nào vì câu lệnh `SELECT` trả về `0` dòng bị sửa.',
      'Đoạn mã biên dịch thành công nhưng ném ngoại lệ `SqlException` tại thời điểm chạy khi gọi phương thức `cnn.Open()`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi (Kiểu trả về của 3 phương thức thực thi trên `SqlCommand` — bẫy số 1 của đề thi ADO.NET):',
      '- **`cmd.ExecuteReader()`** → trả về đối tượng **`SqlDataReader`** (dùng cho truy vấn `SELECT` nhiều dòng/cột).',
      '- **`cmd.ExecuteNonQuery()`** → trả về kiểu số nguyên **`int`** là số dòng bị tác động (dùng cho `INSERT`, `UPDATE`, `DELETE`).',
      '- **`cmd.ExecuteScalar()`** → trả về kiểu **`object`** là giá trị ô ở cột đầu tiên, dòng đầu tiên (dùng cho `SELECT COUNT(*)`, `MAX(...)`).',
      '✅ Giải thích đáp án đúng: Tại dòng `reader = cmd.ExecuteNonQuery();`, vế phải có kiểu `int` trong khi vế trái `reader` có kiểu `SqlDataReader`. Trình biên dịch C# chặn ngay lập tức với lỗi `CS0029: Cannot implicitly convert type \'int\' to \'System.Data.SqlClient.SqlDataReader\'` (**Compile Error**)!',
      '⚠️ Bẫy thường gặp: Nhiều thí sinh biết `ExecuteNonQuery` dùng sai chỗ cho `SELECT` nhưng lại đoán nhầm là "Runtime Exception" hoặc "chạy ra rỗng" mà quên kiểm tra sự bất tương thích kiểu tĩnh ngay lúc biên dịch!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1670,
    questionText: [
      'Cho truy vấn LINQ trên mô hình dữ liệu đơn hàng xuất hiện trong đề thi cuối kỳ .NET DUT (`CK#31`):',
      '```csharp',
      'var query = from p in db.Purchases',
      '            where p.Customer.Address.State == "WA" || p.Customer == null',
      '            where p.PurchaseItems.Sum(pi => pi.SaleAmount) > 1000',
      '            select p;',
      '```',
      'Câu lệnh SQL tương đương chuẩn xác nhất khi dịch truy vấn LINQ trên sang hệ quản trị CSDL quan hệ là câu nào?'
    ].join('\n'),
    options: [
      '`SELECT p.* FROM Purchase p LEFT OUTER JOIN Customer c INNER JOIN Address a ON c.AddressID = a.ID ON p.CustomerID = c.ID WHERE (a.State = \'WA\' OR p.CustomerID IS NULL) AND p.ID IN (SELECT PurchaseID FROM PurchaseItem GROUP BY PurchaseID HAVING SUM(SaleAmount) > 1000)`',
      '`SELECT p.* FROM Purchase p LEFT OUTER JOIN Customer c INNER JOIN Address a ON c.AddressID = a.ID ON p.CustomerID = c.ID WHERE (a.State = \'WA\' OR p.CustomerID IS NULL) AND p.ID IN (SELECT PurchaseID FROM PurchaseItem GROUP BY PurchaseID WHERE SUM(SaleAmount) > 1000)`',
      '`SELECT p.* FROM Purchase p INNER JOIN Customer c ON p.CustomerID = c.ID INNER JOIN Address a ON c.AddressID = a.ID WHERE a.State = \'WA\' AND p.ID IN (SELECT PurchaseID FROM PurchaseItem GROUP BY PurchaseID HAVING SUM(SaleAmount) < 1000)`',
      '`SELECT p.* FROM Purchase p CROSS JOIN PurchaseItem pi WHERE SUM(pi.SaleAmount) > 1000`'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi (Ánh xạ LINQ sang SQL chuẩn):',
      '1. Điều kiện `p.Customer.Address.State == "WA" || p.Customer == null` chấp nhận cả những đơn hàng không gắn khách hàng (`p.Customer == null`), nên phép nối từ `Purchase` sang `Customer` bắt buộc phải là **`LEFT OUTER JOIN`** (nếu dùng `INNER JOIN` sẽ làm mất các đơn có `CustomerID IS NULL`).',
      '2. Trong SQL chuẩn, điều kiện lọc trên hàm tổng hợp `SUM(SaleAmount) > 1000` đi sau `GROUP BY PurchaseID` **bắt buộc phải dùng mệnh đề `HAVING`**, tuyệt đối KHÔNG ĐƯỢC dùng `WHERE SUM(...)` (cú pháp SQL bất hợp lệ)!',
      '✅ Giải thích đáp án đúng: Phương án chính xác kết hợp đúng cả `LEFT OUTER JOIN`, điều kiện `IS NULL`, và truy vấn con `GROUP BY PurchaseID HAVING SUM(SaleAmount) > 1000`.',
      '⚠️ Mẹo giải nhanh trong phòng thi: Khi gặp câu SQL dài này trong đề DUT, chỉ cần nhìn vào cuối câu truy vấn con: loại ngay phương án viết `GROUP BY ... WHERE SUM(...)` (lỗi cú pháp SQL) và loại phương án đổi dấu `< 1000`, chọn ngay phương án có **`GROUP BY PurchaseID HAVING SUM(SaleAmount) > 1000`**!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1660,
    questionText: [
      'Cho đoạn mã C# minh họa cơ chế Thực thi trì hoãn (Deferred Execution) của LINQ:',
      '```csharp',
      'var numbers = new List<int> { 1, 2, 3 };',
      'var evens = numbers.Where(n => n % 2 == 0);',
      'numbers.Add(4);',
      'numbers.Add(6);',
      'Console.WriteLine(string.Join(", ", evens));',
      '```',
      'Kết quả chính xác in ra màn hình là gì, và kết quả sẽ đổi thế nào nếu dòng thứ hai viết là `var evens = numbers.Where(n => n % 2 == 0).ToList();`?'
    ].join('\n'),
    options: [
      'In ra `2, 4, 6` vì `Where` thực thi trì hoãn lúc duyệt tập hợp; còn nếu gắn `.ToList()` ngay ở dòng 2 thì kết quả chỉ in ra `2`.',
      'Đoạn mã trên chỉ in ra `2` vì câu lệnh `Where` đã chạy và chụp cứng kết quả ngay tại dòng thứ hai trước khi thêm `4` và `6`.',
      'Đoạn mã trên ném ngoại lệ `InvalidOperationException` vì không được phép gọi `numbers.Add` sau khi đã viết truy vấn LINQ trên `numbers`.',
      'Đoạn mã trên in ra `1, 2, 3, 4, 6` vì toán tử `Where` không có tác dụng lọc trên kiểu `List<int>`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi (Deferred Execution vs Immediate Execution — linh hồn của LINQ):',
      '- **Deferred Execution (Thực thi trì hoãn)**: Các toán tử trả về `IEnumerable<T>` / `IQueryable<T>` như `Where`, `Select`, `OrderBy`, `Skip`, `Take` **chưa hề chạy lọc dữ liệu** tại dòng khai báo — biến `evens` chỉ lưu công thức truy vấn! Truy vấn chỉ thực sự chạy khi bạn duyệt qua nó (`foreach`, `string.Join`...) trên trạng thái dữ liệu mới nhất tại thời điểm duyệt.',
      '- **Immediate Execution (Thực thi tức thì)**: Các hàm kết thúc bằng chuyển đổi tập hợp (`.ToList()`, `.ToArray()`, `.ToDictionary()`) hoặc trả về giá trị đơn (`.Count()`, `.Sum()`, `.Average()`, `.First()`, `.Single()`) ép truy vấn chạy ngay lập tức và chốt kết quả vào RAM.',
      '✅ Giải thích đáp án đúng: Vì chưa gọi `.ToList()` ở dòng 2, tới dòng `string.Join` danh sách `numbers` đã có `{1, 2, 3, 4, 6}` nên lọc số chẵn ra **`2, 4, 6`** (còn nếu có `.ToList()` ở dòng 2 thì chốt sớm chỉ có **`2`**).',
      '⚠️ Ứng dụng trong EF Core: Cũng nhờ Deferred Execution, bạn có thể nối chuỗi `if (!string.IsNullOrEmpty(keyword)) query = query.Where(...);` qua nhiều nhánh điều kiện rồi cuối cùng mới gọi `await query.ToListAsync();` để gửi đúng 1 câu SQL tối ưu xuống DB!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1650,
    questionText: 'So sánh chính xác hành vi của 4 phương thức lấy phần tử đơn trong LINQ là `First()`, `FirstOrDefault()`, `Single()` và `SingleOrDefault()` khi áp dụng trên một nguồn dữ liệu?',
    options: [
      '`First` lấy đầu (lỗi nếu rỗng); `FirstOrDefault` trả `default` nếu rỗng; `Single` đòi đúng 1 phần tử; `SingleOrDefault` trả `default` nếu rỗng nhưng lỗi nếu có từ 2 phần tử!',
      '`FirstOrDefault()` và `SingleOrDefault()` hoạt động giống hệt nhau 100% trong mọi trường hợp kể cả khi tập kết quả trả về có 5 phần tử trùng khớp.',
      '`Single()` tự động lấy phần tử đầu tiên mà không báo lỗi khi danh sách có 10 phần tử, còn `First()` ném ngoại lệ nếu danh sách có nhiều hơn 1 phần tử.',
      'Cả 4 phương thức trên đều luôn trả về một danh sách `List<T>` chứa nhiều phần tử chứ không bao giờ trả về một đối tượng đơn lẻ.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi (Bảng phân biệt 4 hàm lấy phần tử đơn cực kỳ hay gặp trong cả đề thi LINQ lẫn thực chiến EF / MVC):',
      '- **Khi tập hợp RỖNG (0 phần tử)**: `First()` và `Single()` đều ném `InvalidOperationException`; còn `FirstOrDefault()` và `SingleOrDefault()` trả về `default(T)` (`null` cho class, `0` cho `int`).',
      '- **Khi tập hợp có ĐÚNG 1 phần tử**: cả 4 hàm đều trả về phần tử đó.',
      '- **Khi tập hợp có NHIỀU HƠN 1 phần tử (>= 2)**: `First()` và `FirstOrDefault()` bình thản lấy phần tử đầu tiên (trong EF sinh `SELECT TOP(1)`); ngược lại **`Single()` VÀ `SingleOrDefault()` đều NÉM NGOẠI LỆ `InvalidOperationException: Sequence contains more than one element`** (trong EF sinh `SELECT TOP(2)` để kiểm tra tính duy nhất)!',
      '✅ Giải thích đáp án đúng: Phân tích chuẩn xác cả 3 kịch bản (`0`, `1`, `>= 2` phần tử) cho cả 4 phương thức.',
      '⚠️ Bẫy kinh điển: Rất nhiều lập trình viên tưởng `SingleOrDefault()` khi gặp 2 bản ghi trùng email sẽ trả về `null` hoặc bản ghi đầu — thực tế nó **NÉM EXCEPTION**!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1640,
    questionText: 'Trong ADO.NET, khi một lập trình viên ghép chuỗi trực tiếp `string sql = "SELECT * FROM Users WHERE Username = \'" + txtUser.Text + "\'";` để chạy `SqlCommand`, ứng dụng đối mặt với lỗ hổng bảo mật nghiêm trọng nào và cách khắc phục triệt để trong ADO.NET là gì?',
    options: [
      'Dính lỗ hổng **SQL Injection** do nối chuỗi trực tiếp; khắc phục bằng **Parameterized Queries** với tham số `@Username` và tập `cmd.Parameters`.',
      'Chỉ bị chậm tốc độ nối chuỗi `string` chứ hoàn toàn không có rủi ro bảo mật nào vì SQL Server tự động phân biệt đâu là dữ liệu người dùng nhập.',
      'Dính lỗi tràn bộ nhớ Stack của màn hình Windows Forms; khắc phục bằng cách đổi `SqlConnection` sang đối tượng `StringBuilder`.',
      'Khắc phục triệt để chỉ bằng cách ẩn nút Đăng nhập bằng `Visible = false` hoặc giới hạn `MaxLength = 50` trên ô `TextBox`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Nối chuỗi đầu vào người dùng trực tiếp vào câu lệnh SQL cho phép kẻ tấn công chèn các ký tự điều khiển SQL (`\'`, `--`, `; DROP TABLE...`) làm biến đổi cấu trúc cây cú pháp SQL — gọi là tấn công **SQL Injection**.',
      '✅ Giải thích đáp án đúng: Sử dụng **Truy vấn tham số hóa (`SqlParameter`)**:',
      '`string sql = "SELECT * FROM Users WHERE Username = @User";`',
      '`cmd.Parameters.Add("@User", SqlDbType.NVarChar, 50).Value = txtUser.Text;`',
      'Khi đó SQL Server tách biệt hoàn toàn kế hoạch thực thi câu lệnh với giá trị tham số (mọi dấu nháy đơn trong `@User` chỉ được coi là dữ liệu văn bản thuần, triệt tiêu 100% SQL Injection và còn giúp SQL Server tái sử dụng Execution Plan!).',
      '⚠️ Mẹo nâng cao: Trong thực tế nên ưu tiên `Parameters.Add("@User", SqlDbType.NVarChar, 50).Value = ...` chỉ định rõ kiểu và kích thước cột thay vì lạm dụng `AddWithValue` (vì `AddWithValue` đôi khi suy đoán sai độ dài `nvarchar` làm lệch cache Execution Plan).'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1630,
    questionText: 'Trong mô hình ngắt kết nối (Disconnected Architecture) của ADO.NET, mỗi đối tượng `DataRow` bên trong một `DataTable` duy trì thuộc tính `RowState` (`DataRowState`). Phương thức `SqlDataAdapter.Update(dataTable)` dựa vào `RowState` như thế nào để đồng bộ thay đổi về cơ sở dữ liệu, và chuyện gì xảy ra với `RowState` ngay sau khi `Update()` thành công?',
    options: [
      '`Update()` chạy `InsertCommand` cho dòng `Added`, `UpdateCommand` cho `Modified`, `DeleteCommand` cho `Deleted`, rồi tự gọi `AcceptChanges()` đưa về `Unchanged`.',
      '`DataAdapter.Update()` luôn xóa sạch toàn bộ bảng dưới SQL Server bằng lệnh `TRUNCATE TABLE` rồi chèn lại từ đầu tất cả các dòng kể cả những dòng có trạng thái `Unchanged`.',
      'Nếu lập trình viên tự gọi `dataTable.AcceptChanges()` TRƯỚC KHI gọi `DataAdapter.Update(dataTable)`, thì `DataAdapter.Update()` vẫn nhớ và cập nhật đầy đủ các dòng vừa sửa xuống SQL Server.',
      'Thuộc tính `RowState` chỉ có hai giá trị là `True` hoặc `False` và không liên quan gì tới `InsertCommand`, `UpdateCommand` hay `DeleteCommand`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Cơ chế đồng bộ `DataRowState` của `DataAdapter` — cực kỳ tương đồng với `EntityState` của Entity Framework sau này!):',
      '5 trạng thái của `DataRowState`: `Detached` (mới `NewRow()`, chưa `Rows.Add`), **`Added`** (vừa thêm vào bảng), **`Unchanged`** (chưa đổi kể từ lần nạp/lưu gần nhất), **`Modified`** (đã sửa ô dữ liệu), **`Deleted`** (đã gọi `row.Delete()`, đánh dấu chờ xóa).',
      '✅ Giải thích đáp án đúng: Khi gọi `adapter.Update(dt)`, nó duyệt `RowState` của từng dòng để kích hoạt đúng `InsertCommand` / `UpdateCommand` / `DeleteCommand`, rồi tự động gọi `AcceptChanges()` chốt trạng thái về `Unchanged` (và loại bỏ hẳn dòng `Deleted`).',
      '⚠️ Hai bẫy chết người trong ADO.NET: (1) Nếu bạn lỡ gọi **`dt.AcceptChanges()` TRƯỚC `adapter.Update(dt)`**, mọi dòng `Added`/`Modified` đều bị reset về `Unchanged` nên `Update()` sẽ **KHÔNG lưu được bất kỳ thay đổi nào xuống DB**! (2) Muốn đánh dấu xóa để `Update()` gửi `DELETE` xuống DB, phải gọi **`row.Delete()`**, tuyệt đối không gọi `dt.Rows.Remove(row)` (vì `Remove` vứt dòng khỏi bộ nhớ ngay lập tức nên `DataAdapter` không còn thấy dòng đó để xóa dưới DB!).'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1620,
    questionText: 'Khi thiết lập mối quan hệ cha - con giữa hai bảng `DataTable` (ví dụ bảng cha `Categories` và bảng con `Products`) nằm trong cùng một `DataSet` thông qua đối tượng `DataRelation`, hai ràng buộc toàn vẹn nào sẽ tự động được ADO.NET khởi tạo mặc định trên hai bảng đó?',
    options: [
      'Tự động tạo một **`UniqueConstraint`** trên cột cha của `Categories` và một **`ForeignKeyConstraint`** trên cột con của `Products`.',
      'Tự động tạo một kết nối mạng trực tiếp sang Oracle Database và khóa vĩnh viễn không cho thêm dòng mới vào cả hai bảng.',
      'Tự động gộp hai bảng `Categories` và `Products` thành một bảng phẳng duy nhất và xóa bỏ bảng `Products` khỏi tập hợp `DataSet.Tables`.',
      'Chỉ kiểm tra tên bảng có trùng chữ cái đầu hay không mà hoàn toàn không tạo bất kỳ đối tượng `Constraint` nào kiểm tra tính toàn vẹn khóa.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Một `DataSet` hoạt động như một "Cơ sở dữ liệu quan hệ thu nhỏ nằm trong bộ nhớ RAM (In-memory relational cache)". Khi bạn thêm `new DataRelation("FK_Cat_Prod", parentCol, childCol)` (mặc định tham số `createConstraints = true`), ADO.NET tự động sinh ra 2 ràng buộc:',
      '1. **`UniqueConstraint`** trên cột của bảng cha (`parentCol`) để đảm bảo giá trị khóa cha không trùng lặp.',
      '2. **`ForeignKeyConstraint`** trên cột của bảng con (`childCol`) để đảm bảo mọi dòng con đều tham chiếu khóa cha hợp lệ và quản lý quy tắc Cascade Update/Delete ngay trong RAM!',
      '✅ Giải thích đáp án đúng: Cặp **`UniqueConstraint` + `ForeignKeyConstraint`** là kiến thức chuẩn mực của ADO.NET `DataRelation`.',
      '⚠️ Mở rộng: Sau khi có `DataRelation`, từ một dòng cha `catRow` bạn có thể lấy ngay mảng các dòng sản phẩm con bằng `catRow.GetChildRows("FK_Cat_Prod")`!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1610,
    questionText: [
      'Cho hai đoạn mã LINQ dưới đây áp dụng trên cùng một mảng số nguyên (trích từ 2 câu đọc code `CK#27` và `CK#32` đề thi cuối kỳ .NET DUT):',
      '```csharp',
      'int[] a = { 3, 1, 2, 5, 4 };',
      'double avg = a.Average();',
      '',
      'int[] b = { 1, -2, 3, 0, -4, 5 };',
      'var posDoubled = b.Where(n => n > 0).Select(r => r * 2).OrderByDescending(r => r);',
      'Console.WriteLine($"{avg} | {string.Join(" ", posDoubled)}");',
      '```',
      'Kết quả xuất ra màn hình khi chạy đoạn mã trên (đã có `using System.Linq;`) là gì?'
    ].join('\n'),
    options: [
      'In ra `3 | 10 6 2` (trung bình cộng bằng `3`, và các số dương nhân đôi sắp xếp giảm dần là bội số của 2: `10 6 2`).',
      'In ra `5 | 2 6 10` (lấy phần tử lớn nhất là `5` và sắp xếp các số dương nhân đôi theo thứ tự tăng dần).',
      'In ra `3 | 10 6 2 0` (vì số `0` cũng thỏa mãn điều kiện số dương `n > 0` nên được nhân đôi thành `0`).',
      'Ném ngoại lệ `DivideByZeroException` tại thời điểm chạy do mảng `b` có chứa phần tử mang giá trị `0`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi: Các toán tử chuỗi ống (pipeline) trong LINQ thực thi tuần tự dữ liệu chảy từ trái qua phải: `Where` (lọc dòng) → `Select` (biến đổi/chiếu từng phần tử) → `OrderByDescending` (sắp xếp giảm dần).',
      '✅ Giải thích từng bước chạy code:',
      '- Đoạn 1 (`CK#27`): Mảng `a = { 3, 1, 2, 5, 4 }` có tổng `3 + 1 + 2 + 5 + 4 = 15`, chia cho `5` phần tử được `avg = 15.0 / 5 = 3` (in ra `3`).',
      '- Đoạn 2 (`CK#32`): Trên `b = { 1, -2, 3, 0, -4, 5 }`:',
      '  1. `.Where(n => n > 0)` lọc giữ lại các số dương thực sự lớn hơn `0` (số `0` không thỏa `0 > 0`!): còn `{ 1, 3, 5 }`.',
      '  2. `.Select(r => r * 2)` nhân đôi từng phần tử thành các bội số của 2: `{ 2, 6, 10 }`.',
      '  3. `.OrderByDescending(r => r)` sắp xếp giảm dần thành: **`10 6 2`**.',
      '⚠️ Bẫy thường gặp: Đưa nhầm số `0` vào tập `n > 0` hoặc quên `OrderByDescending` là sắp giảm dần (từ lớn về nhỏ)!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1600,
    questionText: 'Để thực hiện truy xuất dữ liệu bất đồng bộ theo cơ chế cổ điển `BeginExecuteReader` / `EndExecuteReader` trên `SqlCommand` trong ADO.NET .NET Framework (hoặc câu hỏi chuẩn đề thi `Order 174`: *"To perform asynchronous data access, what must be added to the connection string?"*), tham số nào cần được khai báo thêm vào chuỗi kết nối `ConnectionString`?',
    options: [
      'Tham số `Asynchronous Processing=true`.',
      'Tham số `BeginExecuteReader=true`.',
      'Tham số `MultiThreadedAccess=true`.',
      'Tham số `AutoAsyncConnection=true`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Trong kiến trúc ADO.NET .NET Framework truyền thống (`System.Data.SqlClient` trước .NET 4.5), để gọi các phương thức bất đồng bộ APM như `BeginExecuteReader`, `BeginExecuteNonQuery`, chuỗi kết nối `SqlConnection.ConnectionString` bắt buộc phải khai báo thuộc tính **`Asynchronous Processing=true`** (hoặc viết tắt `Async=true`).',
      '✅ Giải thích đáp án đúng: **`Asynchronous Processing=true`** là đáp án chuẩn chính thức của kỳ thi chứng chỉ Microsoft ADO.NET (lưu ý: trong file JSON cũ `Order 174`, câu hỏi này từng bị lỗi cắt mất đáp án thứ 4 khiến câu hỏi không có đáp án đúng!).',
      '⚠️ Phân biệt với MARS: Đừng nhầm với **`MultipleActiveResultSets=True` (MARS)** — MARS dùng để cho phép mở và đọc **nhiều `SqlDataReader` đồng thời trên cùng một `SqlConnection`** (rất hay dùng khi bật Lazy Loading trong Entity Framework!), chứ không phải tham số bật chế độ bất đồng bộ cổ điển.'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1590,
    questionText: 'Sự khác nhau bản chất giữa hai toán tử chiếu dữ liệu `Select` và `SelectMany` trong LINQ khi áp dụng trên danh sách các lớp học `List<Classroom> classes` (mỗi `Classroom` chứa danh sách sinh viên `List<Student> Students`) là gì?',
    options: [
      '`Select` trả về danh sách lồng 2 cấp `IEnumerable<List<Student>>`, còn `SelectMany` trải phẳng toàn bộ sinh viên thành một dãy đơn cấp `IEnumerable<Student>`.',
      '`SelectMany` chỉ chọn ra duy nhất 1 lớp học có đông sinh viên nhất, còn `Select` luôn trả về một số nguyên `int` là tổng số lớp.',
      '`Select` tự động làm phẳng mọi danh sách lồng nhau thành 1 cấp, còn `SelectMany` biến một danh sách phẳng thành mảng 3 chiều.',
      '`SelectMany` chỉ dùng được trong cú pháp SQL thuần chứ không tồn tại dưới dạng phương thức mở rộng C# trong `System.Linq`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi:',
      '- **`Select` (Ánh xạ 1-đối-1)**: có `N` lớp học đầu vào thì trả về đúng `N` phần tử đầu ra — nếu mỗi phần tử đầu ra là một `List<Student>`, kết quả bị lồng 2 tầng `IEnumerable<List<Student>>` (muốn duyệt từng sinh viên phải dùng 2 vòng `foreach` lồng nhau).',
      '- **`SelectMany` (Ánh xạ 1-đối-nhiều & Làm phẳng / Flattening)**: trích tập con `c.Students` từ từng lớp rồi **trải phẳng (flatten)** nối tất cả lại thành một dãy đơn cấp **`IEnumerable<Student>`**! (Trong Query Syntax, việc viết **2 mệnh đề `from` liên tiếp** `from c in classes from s in c.Students select s` chính là biên dịch thành `SelectMany`!).',
      '✅ Giải thích đáp án đúng: `Select` giữ nguyên cấu trúc lồng `IEnumerable<List<Student>>`, còn `SelectMany` trải phẳng thành `IEnumerable<Student>`.',
      '⚠️ Liên hệ thực tế: Khi muốn lấy danh sách tất cả các sản phẩm đã mua trong mọi đơn hàng của một khách hàng, `orders.SelectMany(o => o.OrderItems)` giải quyết chỉ trong 1 dòng!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1580,
    questionText: 'Khi sao chép một đối tượng `DataSet` (hoặc `DataTable`) trong ADO.NET, sự khác biệt chính xác giữa hai phương thức dễ nhầm lẫn `dataSet.Clone()` và `dataSet.Copy()` là gì?',
    options: [
      '`dataSet.Clone()` chỉ sao chép cấu trúc lược đồ (Schema) không chép dòng dữ liệu nào; còn `dataSet.Copy()` sao chép đầy đủ cả cấu trúc lược đồ lẫn toàn bộ dữ liệu.',
      '`dataSet.Clone()` sao chép đầy đủ cả cấu trúc bảng lẫn toàn bộ dữ liệu các dòng, còn `dataSet.Copy()` chỉ tạo ra một `DataSet` rỗng không có cột nào.',
      'Cả `dataSet.Clone()` và `dataSet.Copy()` đều không tạo đối tượng mới mà chỉ trả về lại chính địa chỉ tham chiếu của `dataSet` ban đầu.',
      '`dataSet.Copy()` chỉ sao chép tên của `DataSet` dưới dạng chuỗi văn bản `string` chứ không trả về đối tượng kiểu `DataSet`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Câu hỏi phân biệt kinh điển xuất hiện dày đặc trong đề thi ADO.NET):',
      '- **`Clone()` = Schema ONLY (Empty tables)**: tạo một `DataSet` (hoặc `DataTable`) mới có y hệt cấu trúc bảng, tên cột, kiểu dữ liệu cột, khóa chính và `DataRelation`, nhưng **số dòng dữ liệu `Rows.Count == 0`**!',
      '- **`Copy()` = Schema + Data**: tạo bản sao sâu chứa **cả toàn bộ cấu trúc Schema LẪN toàn bộ các dòng dữ liệu (`DataRow`)** hiện có!',
      '✅ Giải thích đáp án đúng: Nhớ mẹo ngắn gọn: **`Clone` = Chỉ khung xương (Schema)**; **`Copy` = Cả khung xương lẫn thịt (Schema + Data)**.',
      '⚠️ Mở rộng liên quan: Nếu muốn chép thêm một dòng `DataRow` lẻ từ bảng A sang bảng B đã được `Clone()` sẵn cấu trúc, ta dùng phương thức **`tableB.ImportRow(rowFromA)`** (chứ không dùng `tableB.Rows.Add(rowFromA)` vì 1 đối tượng `DataRow` không thể thuộc 2 `DataTable` cùng lúc!).'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1570,
    questionText: 'Trong ADO.NET, khi một chuỗi thao tác nghiệp vụ cần thực hiện nguyên tử (ví dụ trừ tiền tài khoản A bằng `cmd1` và cộng tiền tài khoản B bằng `cmd2` trên cùng một `SqlConnection` đang mở — nếu bước 2 lỗi phải hoàn tác bước 1), cách sử dụng `SqlTransaction` nào là ĐÚNG chuẩn?',
    options: [
      'Gọi `SqlTransaction tran = conn.BeginTransaction();`, gán `cmd1.Transaction = tran;` và `cmd2.Transaction = tran;`, gọi `tran.Commit();` ở cuối khối `try`, và gọi `tran.Rollback();` bên trong khối `catch`.',
      'Chỉ cần gọi `conn.BeginTransaction()` mà không cần gán đối tượng `tran` vào thuộc tính `.Transaction` của `cmd1` và `cmd2`, ADO.NET vẫn tự động cho phép chạy lệnh không lỗi.',
      'Gọi `tran.Rollback()` ngay trước khi chạy `cmd1.ExecuteNonQuery()` để khóa bảng, sau đó gọi `tran.Commit()` ở bên trong khối `catch` khi có lỗi.',
      'ADO.NET không hỗ trợ giao dịch cục bộ trên `SqlConnection`, bắt buộc mọi giao dịch chuyển tiền đều phải lưu tạm ra tệp văn bản `.txt` trên ổ đĩa.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi (Local Transaction đảm bảo tính ACID trong ADO.NET):',
      '1. Mở kết nối `conn.Open()` trước, sau đó bắt đầu giao dịch bằng **`SqlTransaction tran = conn.BeginTransaction();`**.',
      '2. **Bắt buộc gán tường minh `cmd.Transaction = tran;`** cho TẤT CẢ các `SqlCommand` chạy trên kết nối đó!',
      '3. Nếu toàn bộ thành công → gọi **`tran.Commit()`** xác nhận lưu vĩnh viễn; nếu có bất kỳ ngoại lệ nào vào `catch` → gọi **`tran.Rollback()`** khôi phục nguyên trạng.',
      '✅ Giải thích đáp án đúng: Nêu đầy đủ quy trình 4 bước và yêu cầu bắt buộc gán `cmd.Transaction = tran`.',
      '⚠️ Bẫy cực hay gặp khi code thật: Một khi `conn.BeginTransaction()` đã được gọi trên `conn`, nếu bạn quên gán `cmd1.Transaction = tran;` mà gọi ngay `cmd1.ExecuteNonQuery()`, ADO.NET sẽ **ném ngay ngoại lệ `InvalidOperationException`** (*"ExecuteNonQuery requires the command to have a transaction when the connection assigned to the command is in a pending local transaction"*)!'
    ].join('\n')
  },
  {
    difficulty: 'hard',
    difficultyRating: 1560,
    questionText: 'Trong LINQ, khi thực hiện gom nhóm danh sách sinh viên theo mã khoa bằng biểu thức `var groups = students.GroupBy(s => s.FacultyId);`, mỗi phần tử `g` khi duyệt `foreach (var g in groups)` có kiểu dữ liệu là gì và làm sao truy cập được cả Mã khoa lẫn Danh sách sinh viên bên trong nhóm đó?',
    options: [
      'Mỗi phần tử `g` cài đặt `IGrouping<int, Student>`: đọc khóa nhóm qua **`g.Key`**, và bản thân `g` là một `IEnumerable<Student>` chứa các sinh viên thuộc nhóm đó.',
      'Mỗi phần tử `g` chỉ là một số nguyên `int` chứa số lượng sinh viên của khoa đó và làm mất hoàn toàn thông tin chi tiết của từng đối tượng `Student`.',
      'Phương thức `GroupBy` trong LINQ bắt buộc phải đi kèm câu lệnh `DELETE` và luôn tự động xóa các sinh viên có cùng `FacultyId` chỉ chừa lại 1 người.',
      'Mỗi phần tử `g` là một chuỗi văn bản JSON nên muốn đọc Mã khoa bắt buộc phải cắt chuỗi bằng hàm `Substring(0, 5)`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Khác với `GROUP BY` trong SQL thuần (vốn thu gọn các dòng chi tiết lại chỉ còn khóa nhóm và các hàm tổng hợp `COUNT`/`SUM`), toán tử **`GroupBy`** của LINQ giữ cấu trúc phân cấp thông qua giao diện **`IGrouping<TKey, TElement>`** (kế thừa từ `IEnumerable<TElement>`!):',
      '- **`g.Key`**: trả về giá trị khóa của nhóm đó (ở đây là `FacultyId`).',
      '- **Bản thân `g`**: là tập hợp các phần tử `Student` thuộc nhóm `g.Key` đó — bạn vừa có thể tính `g.Count()`, `g.Max(s => s.Gpa)`, vừa có thể lặp `foreach (Student s in g)` (trên LINQ to Objects) để lấy từng sinh viên!',
      '✅ Giải thích đáp án đúng: Hiểu rõ `IGrouping<TKey, TElement>` với `.Key` và khả năng lặp `IEnumerable<TElement>` giúp bạn viết mọi truy vấn thống kê báo cáo trong .NET cực kỳ tự tin.',
      '⚠️ Lưu ý với EF Core (LINQ to Entities): Khi dịch `GroupBy` sang SQL trên EF Core, phần `Select` ngay sau `GroupBy` chỉ nên chiếu ra `g.Key` và các hàm tổng hợp SQL (`g.Count()`, `g.Sum(...)`, `g.Average(...)`, `g.Min(...)`, `g.Max(...)`) để EF dịch thành câu `SELECT FacultyId, COUNT(*) ... GROUP BY FacultyId` hợp lệ dưới SQL Server!'
    ].join('\n')
  },

  // ==================== MEDIUM (19 câu) ====================
  {
    difficulty: 'medium',
    difficultyRating: 1430,
    questionText: [
      'Cho đoạn mã C# sử dụng toán tử phân trang `Skip` của LINQ (câu `CK#12` đề thi cuối kỳ .NET DUT):',
      '```csharp',
      'int[] numbers = { 5, 4, 11, 3, 9, 8, 6, 7, 2, 0 };',
      'var nums = numbers.Skip(4);',
      'foreach (var n in nums) {',
      '    Console.Write(n + " ");',
      '}',
      '```',
      'Kết quả xuất ra màn hình khi thực thi đoạn mã trên là gì?'
    ].join('\n'),
    options: [
      'In ra `9 8 6 7 2 0 ` (bỏ qua 4 phần tử đầu tiên và lấy toàn bộ các phần tử còn lại từ vị trí thứ 5).',
      'In ra `5 4 11 3 ` (chỉ lấy đúng 4 phần tử đầu tiên của mảng — đây là hành vi của hàm `Take(4)`).',
      'In ra `5 11 3 9 8 6 7 2 0 ` (tìm và xóa phần tử mang giá trị bằng số `4` khỏi mảng).',
      'In ra `5 4 11 3 9 8 ` (bỏ đi 4 phần tử nằm ở cuối cùng của mảng).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Cặp toán tử phân trang chuẩn trong LINQ):',
      '- **`.Skip(count)`**: **bỏ qua `count` phần tử đầu tiên** của dãy và trả về tất cả các phần tử còn lại phía sau.',
      '- **`.Take(count)`**: **lấy tối đa `count` phần tử đầu tiên** tính từ đầu dãy hiện tại.',
      '- Công thức phân trang (Pagination) kinh điển cho trang `page` (tính từ 1) với kích thước `pageSize`: **`query.OrderBy(...).Skip((page - 1) * pageSize).Take(pageSize)`**!',
      '✅ Giải thích từng bước chạy code: Mảng `numbers` có 10 phần tử. `numbers.Skip(4)` bỏ qua 4 phần tử đầu tiên ở chỉ số `0, 1, 2, 3` (là `5, 4, 11, 3`), giữ lại phần còn lại từ chỉ số `4` đến hết là **`9 8 6 7 2 0`**.',
      '⚠️ Bẫy thường gặp: Nhầm `Skip(4)` ("bỏ qua 4 phần tử đầu") với "xóa phần tử có giá trị bằng 4" hoặc nhầm sang `Take(4)`!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1420,
    questionText: 'Trong ADO.NET, khi nào bạn thường sử dụng một tham số có chiều `ParameterDirection.Input` (giá trị mặc định của `SqlParameter`, câu `CK#22` đề thi cuối kỳ .NET DUT)?',
    options: [
      'Khi tham số được dùng để gửi dữ liệu từ phía ứng dụng xuống cơ sở dữ liệu (`When the parameter is used to send data from the application to the database`).',
      'Khi tham số chỉ được phép dùng riêng duy nhất trong câu lệnh `INSERT` mà bị cấm dùng trong `UPDATE`, `DELETE` hay `SELECT ... WHERE`.',
      'Khi tham số chỉ dùng để nhận mã trạng thái `RETURN` nguyên trả ngược từ Stored Procedure về cho ứng dụng.',
      'Khi tham số bắt buộc phải gắn trực tiếp với bàn phím cơ của người dùng mà không được truyền giá trị tính toán từ biến C#.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (4 hướng tham số `ParameterDirection` chuẩn trong ADO.NET):',
      '- **`ParameterDirection.Input` (mặc định)**: truyền dữ liệu một chiều **từ ứng dụng (Application) xuống Cơ sở dữ liệu (Database)** (dùng cho mọi câu lệnh `SELECT ... WHERE`, `INSERT`, `UPDATE`, `DELETE` lẫn tham số đầu vào của Stored Procedure!).',
      '- `ParameterDirection.Output`: nhận dữ liệu đầu ra từ tham số `OUTPUT` của Stored Procedure về ứng dụng.',
      '- `ParameterDirection.InputOutput`: truyền dữ liệu hai chiều cả đi lẫn về.',
      '- `ParameterDirection.ReturnValue`: hứng giá trị nguyên từ lệnh `RETURN` của Stored Procedure.',
      '✅ Giải thích đáp án đúng: Định nghĩa chuẩn của Microsoft cho `Input parameter` là **gửi dữ liệu từ ứng dụng xuống cơ sở dữ liệu**.',
      '⚠️ Bẫy câu chữ đề thi (`CK#22`): Các phương án nhiễu như *"chỉ khi có mệnh đề WHERE"*, *"chỉ khi dùng cho lệnh INSERT"*, hay *"chỉ khi lấy từ user input"* đều quá hẹp và sai bản chất (vì biến hệ thống như `DateTime.UtcNow` truyền xuống `UPDATE` vẫn là `Input parameter`!).'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1410,
    questionText: 'Khi đọc dữ liệu tuần tự bằng đối tượng `SqlDataReader` trong ADO.NET, vì `DataReader` chỉ là luồng đọc một chiều trực tuyến không tự lưu trữ bảng dữ liệu trong RAM, lập trình viên cần chuẩn bị gì để hứng và giữ lại dữ liệu đọc được (câu `CK#39` đề thi cuối kỳ DUT)?',
    options: [
      'Cần cung cấp một **đích lưu trữ / hiển thị (`destination`)** cho dữ liệu dưới dạng điều khiển giao diện, biến/danh sách mảng (`List<T>`), hoặc nạp sang một bảng khác.',
      'Cần cung cấp một ràng buộc khóa ngoại (`constraint`) trên `SqlDataReader` vì bản thân `SqlDataReader` lưu sẵn toàn bộ quan hệ nhiều bảng.',
      'Cần đăng ký một dịch vụ Windows nền (`service`) riêng biệt cho từng dòng dữ liệu khi gọi `reader.Read()`.',
      '`SqlDataReader` tự động lưu toàn bộ dữ liệu vĩnh viễn trong RAM ngay cả sau khi đã gọi `reader.Close()`, cho phép cuộn lùi về dòng đầu bất kỳ lúc nào.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Khác với `DataSet`/`DataTable` (lưu giữ toàn bộ các dòng trong RAM), **`SqlDataReader`** là con trỏ luồng đọc **một chiều tiến tới, chỉ đọc (forward-only, read-only stream)** và mỗi thời điểm chỉ giữ duy nhất dòng hiện hành trong bộ đệm mạng — ngay khi gọi `reader.Read()` sang dòng kế tiếp, dòng trước đó đã trôi qua!',
      '✅ Giải thích đáp án đúng: Trong câu hỏi lý thuyết chuẩn ADO.NET (*"When using DataReader, what do you need to provide for the data, in the form of a display, variable array, or another table?"*), từ khóa chính xác là **`destination`** (nơi đích nhận dữ liệu như `List<Student>`, mảng, điều khiển hiển thị, hoặc `dataTable.Load(reader)`).',
      '⚠️ Đính chính dữ liệu cũ: Trong bộ JSON cũ (`CK#39`), đáp án từng bị điền sai thành `query` (câu `query` là thứ cung cấp cho `SqlCommand` để tạo ra `DataReader`, còn thứ cung cấp dưới dạng *"display, variable array, or another table"* để nhận dữ liệu từ `DataReader` chắc chắn là **`destination`**!).'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1400,
    questionText: 'Trong các tên phương thức dưới đây, tên nào KHÔNG PHẢI là một phương thức hợp lệ có thật của đối tượng `IDataReader` / `SqlDataReader` trong ADO.NET (câu `Order 181` đề thi .NET)?',
    options: [
      'Phương thức `GetDataType()` (tên đúng trong `SqlDataReader` phải là `GetDataTypeName(int i)` hoặc `GetFieldType(int i)`).',
      'Phương thức `NextResult()` (chuyển con trỏ đọc sang tập kết quả `SELECT` tiếp theo khi chạy lô nhiều câu truy vấn).',
      'Phương thức `GetName(int i)` (trả về chuỗi tên cột tại vị trí chỉ số cột `i`).',
      'Phương thức `GetValue(int i)` (trả về giá trị ô dữ liệu tại cột chỉ số `i` của dòng hiện hành dưới kiểu `object`).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Các phương thức quan trọng của `SqlDataReader` / `IDataReader` cần nắm):',
      '- `Read()`: dịch chuyển sang dòng tiếp theo (`true` nếu còn dòng, `false` nếu hết).',
      '- `NextResult()`: chuyển sang bảng kết quả kế tiếp khi một `SqlCommand` chạy nhiều lệnh `SELECT` gộp (`SELECT * FROM Categories; SELECT * FROM Products;`).',
      '- `GetName(i)` ↔ `GetOrdinal("ColName")`: đổi qua lại giữa chỉ số cột `i` và tên cột.',
      '- `GetValue(i)`, `GetInt32(i)`, `GetString(i)`, `IsDBNull(i)`: đọc giá trị cột và kiểm tra `NULL` SQL (`DBNull.Value`).',
      '- `GetDataTypeName(i)` (trả về tên kiểu SQL như `"nvarchar"`) và `GetFieldType(i)` (trả về kiểu `.NET Type` như `typeof(string)`).',
      '✅ Giải thích đáp án đúng: `SqlDataReader` **KHÔNG CÓ** phương thức tên là **`GetDataType`**!',
      '⚠️ Bẫy đọc giá trị `NULL` từ DB: Trước khi gọi `reader.GetString(i)` trên cột có thể `NULL`, luôn kiểm tra `reader.IsDBNull(i) ? null : reader.GetString(i)` để tránh ngoại lệ `SqlNullValueException`!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1390,
    questionText: 'Quy trình chuẩn xác nhất để khởi tạo và định nghĩa cấu trúc một bảng dữ liệu `DataTable` hoàn toàn bằng mã C# (programmatically) trong bộ nhớ mà không cần kéo thả Wizard là gì (câu `CK#52` đề thi cuối kỳ DUT)?',
    options: [
      'Khởi tạo thể hiện `new DataTable("Students")` và thêm các đối tượng `DataColumn` vào tập hợp **`DataTable.Columns`**.',
      'Bắt buộc phải mở công cụ đồ họa Data Source Configuration Wizard trên menu Visual Studio vì lớp `DataTable` có hàm dựng `private`.',
      'Chỉ cần khởi tạo một đối tượng `new SqlConnection()` rỗng là tất cả các đối tượng `DataTable` tự động xuất hiện sẵn các cột trong RAM.',
      'Khởi tạo đối tượng `new DataSet()` là đủ vì `DataSet` không cho phép chứa bất kỳ đối tượng `DataTable` hay `DataColumn` nào bên trong.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Tạo `DataTable` bằng code C# chỉ trong 4 dòng trực quan):',
      '1. Tạo bảng: `DataTable dt = new DataTable("Students");`',
      '2. Định nghĩa cột vào **`dt.Columns`**: `dt.Columns.Add("Id", typeof(int)); dt.Columns.Add("Name", typeof(string));` (hoặc `dt.Columns.Add(new DataColumn(...))`).',
      '3. Tạo dòng khớp schema bằng **`DataRow row = dt.NewRow();`** → gán `row["Id"] = 1; row["Name"] = "Minh";`.',
      '4. Đưa dòng vào bảng: **`dt.Rows.Add(row);`** (hoặc ngắn gọn `dt.Rows.Add(1, "Minh");`).',
      '✅ Giải thích đáp án đúng: Khởi tạo `new DataTable` và thêm các `DataColumn` vào tập hợp `DataTable.Columns` là đáp án chuẩn xác của câu `CK#52`.',
      '⚠️ Lưu ý: Không khởi tạo trực tiếp `new DataRow()` (constructor của `DataRow` là `protected internal`), mà luôn phải tạo dòng thông qua phương thức nhà máy **`dt.NewRow()`** của bảng chứa nó!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1380,
    questionText: 'Khi đã nạp một `DataTable dtProducts` vào bộ nhớ RAM và bạn muốn lọc chỉ hiển thị các sản phẩm có `Price > 500` đồng thời sắp xếp theo `ProductName ASC` lên `DataGridView` mà KHÔNG cần mở lại kết nối truy vấn SQL Server, đối tượng và thuộc tính nào của ADO.NET được thiết kế cho việc này?',
    options: [
      'Dùng đối tượng **`DataView`**, thiết lập **`RowFilter = "Price > 500"`** và **`Sort = "ProductName ASC"`** rồi gán cho `DataGridView.DataSource`.',
      'Sử dụng thuộc tính `SqlConnection.ConnectionTimeout = 500` để tự động ẩn các dòng có giá nhỏ hơn 500 trên màn hình.',
      'Gọi phương thức `dtProducts.Clear()` để lọc giữ lại các sản phẩm có giá trên 500 trong bộ nhớ.',
      'Sử dụng đối tượng `SqlDataReader.RowFilter` vì chỉ có `DataReader` mới hỗ trợ lọc và sắp xếp dữ liệu ngoại tuyến trong RAM.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: **`DataView`** là một khung nhìn tùy biến động (customizable bindable view) gắn trên một `DataTable` trong bộ nhớ, cực kỳ hữu hiệu cho giao diện WinForms:',
      '- **`dv.RowFilter`**: viết biểu thức lọc giống mệnh đề `WHERE` của SQL (ví dụ `"Price > 500 AND CategoryId = 2"`, `"ProductName LIKE \'%Laptop%\'"`).',
      '- **`dv.Sort`**: viết biểu thức sắp xếp giống mệnh đề `ORDER BY` của SQL (ví dụ `"Price DESC, ProductName ASC"`).',
      '✅ Giải thích đáp án đúng: Bạn có thể tạo nhiều `DataView` khác nhau trên cùng 1 `DataTable` (hoặc dùng ngay `dtProducts.DefaultView`) để hiển thị nhiều góc lọc/sắp xếp mà dữ liệu gốc trong `dtProducts` không hề bị xóa mất và không tốn một truy vấn mạng nào xuống DB!',
      '⚠️ Bẫy thường gặp: Viết nhầm tên thuộc tính lọc thành `dv.Filter` hay `dv.Where` — tên thuộc tính chuẩn trên `DataView` là **`RowFilter`**!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1370,
    questionText: 'Trong chuỗi kết nối `ConnectionString` của `SqlConnection` dùng để kết nối tới Microsoft SQL Server, bộ ba từ khóa cấu hình chuẩn `Data Source`, `Initial Catalog` và `Integrated Security=True` lần lượt mang ý nghĩa gì?',
    options: [
      '`Data Source` chỉ định tên máy chủ SQL Server; `Initial Catalog` chỉ định tên cơ sở dữ liệu; và `Integrated Security=True` bật xác thực Windows Authentication.',
      '`Data Source` chỉ định mật khẩu đăng nhập; `Initial Catalog` chỉ định cổng mạng TCP; và `Integrated Security=True` tắt hoàn toàn tường lửa của hệ điều hành Windows.',
      '`Data Source` chỉ định tên bảng đầu tiên cần truy vấn; `Initial Catalog` chỉ định số dòng tối đa được đọc; và `Integrated Security=True` mã hóa tệp mã nguồn `.cs`.',
      'Cả ba từ khóa trên chỉ dùng riêng cho tệp Excel `.xlsx`, hoàn toàn không hợp lệ khi truyền vào `new SqlConnection(connStr)`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Giải mã chuẩn `SqlConnection.ConnectionString` — tổng hợp 3 câu hỏi nhỏ trong PDF ôn tập ADO.NET):',
      '- **`Data Source`** (từ đồng nghĩa: `Server`): địa chỉ máy chủ SQL Server (ví dụ `.\\SQLEXPRESS`, `(localdb)\\mssqllocaldb`, hoặc IP `192.168.1.10,1433`).',
      '- **`Initial Catalog`** (từ đồng nghĩa: `Database`): tên Database đích trên server đó (ví dụ `DUTQuizDB`).',
      '- **`Integrated Security=True`** (từ đồng nghĩa: `Trusted_Connection=True`): dùng **Windows Authentication**; nếu đặt `False` (SQL Server Authentication) thì truyền `User ID=sa;Password=...;`.',
      '✅ Giải thích đáp án đúng: Nắm rõ bộ ba này giúp bạn vừa trả lời đúng các câu trắc nghiệm ADO.NET vừa viết chuỗi kết nối cho EF Code First trong `appsettings.json` / `App.config` không bao giờ sai!',
      '⚠️ Lưu ý trên `Microsoft.Data.SqlClient` hiện đại (.NET 6/8+): Mặc định kết nối bật mã hóa TLS nên với SQL Server local tự ký chứng chỉ, ta thường thêm `TrustServerCertificate=True;` vào cuối chuỗi kết nối.'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1360,
    questionText: 'Giá trị thời gian chờ mặc định (default value) của thuộc tính `SqlCommand.CommandTimeout` trước khi ADO.NET hủy câu lệnh SQL đang treo quá lâu và ném ngoại lệ timeout là bao nhiêu?',
    options: [
      '`30` giây (đặt bằng `0` nghĩa là chờ không giới hạn thời gian).',
      '`30` mili-giây (tương ứng đúng `0.03` giây đồng hồ thực thi).',
      '`60` phút (tương ứng tối đa 1 giờ đồng hồ cho mỗi truy vấn).',
      '`0` giây (mặc định không bao giờ ngắt kết nối dù treo mãi mãi).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi:',
      '- **`SqlCommand.CommandTimeout`**: thời gian tối đa đợi một câu lệnh SQL thực thi trả kết quả, mặc định là **`30` giây** (tính bằng đơn vị **seconds**, không phải milliseconds!). Đặt `CommandTimeout = 0` có nghĩa là không giới hạn thời gian chờ (infinite wait — không khuyến khích trên production).',
      '- Lưu ý thêm: `SqlConnection.ConnectionTimeout` (thời gian tối đa đợi bắt tay mở kết nối `Open()`) cũng có mặc định là **`15` giây**.',
      '✅ Giải thích đáp án đúng: Mặc định của `CommandTimeout` trong ADO.NET là **`30` giây**.',
      '⚠️ Bẫy đơn vị đo: Khác với `WinForms.Timer.Interval` hay `Thread.Sleep` (dùng **mili-giây**), `CommandTimeout` và `ConnectionTimeout` trong ADO.NET luôn tính bằng **giây (seconds)**!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1350,
    questionText: 'Khi bạn cần thực thi một câu truy vấn thống kê chỉ trả về đúng một giá trị đơn duy nhất như `SELECT COUNT(*) FROM Students WHERE Active = 1` bằng `SqlCommand`, phương thức nào tối ưu nhất và kiểu dữ liệu trả về của nó là gì?',
    options: [
      'Gọi **`cmd.ExecuteScalar()`**; phương thức trả về kiểu **`object`** chứa giá trị tại cột đầu tiên của dòng đầu tiên.',
      'Gọi `cmd.ExecuteNonQuery()`; vì `ExecuteNonQuery()` trả về số lượng sinh viên đếm được từ câu lệnh `SELECT COUNT(*)`.',
      'Gọi `cmd.ExecuteXmlReader()`; vì SQL Server không bao giờ trả về được số nguyên từ hàm tổng hợp `COUNT(*)`.',
      'Bắt buộc phải nạp toàn bộ bảng `Students` hàng triệu dòng về `DataSet` trên máy khách rồi đếm bằng thuộc tính `Rows.Count`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: **`ExecuteScalar()`** được thiết kế chuyên biệt cho các truy vấn vô hướng (scalar queries) trả về 1 ô giá trị đơn lẻ (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`, hoặc `SELECT SCOPE_IDENTITY()` lấy ID vừa chèn), nhanh và nhẹ hơn rất nhiều so với việc dựng cả một `SqlDataReader` hay `DataTable`.',
      '✅ Giải thích đáp án đúng: `ExecuteScalar()` trả về kiểu **`object`** (ô đầu tiên của dòng đầu tiên; trả về `null` của C# nếu tập kết quả rỗng không có dòng nào, và trả về `DBNull.Value` nếu dòng đầu có giá trị SQL `NULL` như `SUM` trên tập rỗng!).',
      '⚠️ Bẫy cực kỳ phổ biến: Dùng `cmd.ExecuteNonQuery()` cho câu lệnh `SELECT COUNT(*)` — với câu lệnh `SELECT`, `ExecuteNonQuery()` **luôn trả về `-1`** chứ KHÔNG BAO GIỜ trả về kết quả của `COUNT(*)`!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1340,
    questionText: 'Khi gọi phương thức `sqlDataAdapter.Fill(dataSet, "Students")` trong khi đối tượng `SqlConnection` truyền cho `DataAdapter` hiện đang ở trạng thái ĐÓNG (`ConnectionState.Closed`), `SqlDataAdapter` sẽ xử lý kết nối như thế nào?',
    options: [
      '`SqlDataAdapter.Fill()` tự động mở `SqlConnection`, kéo dữ liệu nạp vào `DataSet`, rồi **tự động đóng kết nối ngay** sau khi nạp xong.',
      '`SqlDataAdapter.Fill()` lập tức ném ngoại lệ `InvalidOperationException` vì bắt buộc lập trình viên luôn phải gọi `conn.Open()` thủ công trước khi gọi `Fill()`.',
      '`SqlDataAdapter.Fill()` tự động mở kết nối nhưng luôn bỏ mặc giữ kết nối mở vĩnh viễn cho tới khi tắt máy tính làm cạn kiệt Connection Pool.',
      '`SqlDataAdapter.Fill()` chỉ tạo bảng rỗng mà không bao giờ giao tiếp với đối tượng `SqlConnection`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Đây chính là lý do `DataAdapter` + `DataSet` được gọi là **Kiến trúc Ngắt kết nối (Disconnected Architecture)**! Phương thức `Fill()` (cũng như `Update()`) tự quản lý thông minh vòng đời kết nối:',
      '- Nếu `Connection` đang **Closed** → `DataAdapter` tự `Open()`, chuyển dữ liệu cực nhanh về RAM rồi **tự `Close()` ngay** để trả kết nối về Connection Pool.',
      '- Nếu bạn chủ động `conn.Open()` trước (ví dụ để `Fill` liên tiếp 3 bảng chung 1 lần mở kết nối) → `DataAdapter` thấy đang mở sẵn nên sau khi `Fill` xong sẽ giữ nguyên trạng thái mở cho bạn tự đóng.',
      '✅ Giải thích đáp án đúng: Ngược hẳn với `cmd.ExecuteReader()` (bắt buộc bạn phải tự `conn.Open()` trước và phải giữ mở suốt lúc đọc!), `DataAdapter.Fill()` tự mở và tự đóng khi kết nối ban đầu đang đóng.',
      '⚠️ Mẹo hay với `ExecuteReader`: Khi dùng `cmd.ExecuteReader(CommandBehavior.CloseConnection)`, ngay khi bên nhận gọi `reader.Close()`, kết nối `SqlConnection` đi kèm cũng sẽ tự động đóng theo!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1330,
    questionText: 'Trong ADO.NET, lớp trợ giúp `SqlCommandBuilder` (`new SqlCommandBuilder(dataAdapter)`) được sử dụng trong trường hợp nào và có điều kiện tiên quyết bắt buộc là gì?',
    options: [
      'Tự sinh `InsertCommand`, `UpdateCommand`, `DeleteCommand` từ `SelectCommand` một bảng đơn có chứa cột **Khóa chính (Primary Key)**.',
      'Tự động sinh câu lệnh `SelectCommand` nối `JOIN` 10 bảng phức tạp và tự động cập nhật đồng thời cả 10 bảng mà không cần khóa chính.',
      'Dùng để biên dịch các tập tin giao diện Windows Forms `.Designer.cs` thành cơ sở dữ liệu SQL Server mới.',
      'Dùng để thay thế hoàn toàn lớp `SqlConnection` khi ứng dụng không biết địa chỉ IP của máy chủ cơ sở dữ liệu.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Khi mới khởi tạo `var da = new SqlDataAdapter("SELECT Id, Name, Gpa FROM Students", conn);`, `da` mới chỉ có `SelectCommand`. Nếu muốn sửa `DataTable` rồi gọi `da.Update(dt)` mà không phải tự viết tay 3 câu SQL `INSERT`, `UPDATE`, `DELETE`, ta chỉ cần gắn **`SqlCommandBuilder cb = new SqlCommandBuilder(da);`**.',
      '✅ Giải thích đáp án đúng: Hai giới hạn bắt buộc của `SqlCommandBuilder` rất hay ra thi là: (1) `SelectCommand` chỉ truy vấn trên **1 bảng đơn** (không chứa `JOIN` nhiều bảng); (2) Tập cột `SELECT` **bắt buộc phải bao gồm cột Primary Key** (hoặc Unique) để nó biết mệnh đề `WHERE Id = @Original_Id` khi sinh lệnh `UPDATE` và `DELETE`!',
      '⚠️ Bẫy thực hành: Nếu `SelectCommand` chỉ viết `"SELECT Name FROM Students"` thiếu cột khóa chính `Id`, `SqlCommandBuilder` sẽ ném `InvalidOperationException: Dynamic SQL generation for the UpdateCommand is not supported against a SelectCommand that does not return any key column information`!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1320,
    questionText: 'Một biểu thức truy vấn LINQ viết theo cú pháp Query Syntax (`from x in source ...`) trong C# bắt buộc phải BẮT ĐẦU bằng mệnh đề nào và KẾT THÚC bằng một trong hai mệnh đề nào?',
    options: [
      'Bắt đầu bằng mệnh đề **`from`** và bắt buộc kết thúc bằng mệnh đề **`select`** hoặc mệnh đề **`group`** (`group ... by ...`).',
      'Bắt đầu bằng mệnh đề **`select`** giống hệt thứ tự của SQL chuẩn và bắt buộc kết thúc bằng mệnh đề **`where`**.',
      'Bắt đầu bằng mệnh đề **`where`** và bắt buộc kết thúc bằng mệnh đề **`orderby`** mà không cần `select`.',
      'Bắt đầu bằng mệnh đề **`join`** và bắt buộc kết thúc bằng từ khóa **`return`**.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi (Khác biệt thứ tự giữa LINQ Query Syntax và SQL):',
      '- Trong SQL truyền thống: viết `SELECT ...` ở đầu trước khi biết chọn từ bảng `FROM ...` nào.',
      '- Trong **C# LINQ Query Syntax**: Microsoft cố tình thiết kế bắt đầu bằng **`from <rangeVar> in <source>`** trước để trình biên dịch và **IntelliSense của Visual Studio** biết ngay kiểu phần tử của `rangeVar`, giúp gợi ý thuộc tính tự động ở các mệnh đề giữa (`let`, `where`, `join`, `orderby`), và kết thúc truy vấn bằng **`select`** hoặc **`group ... by ...`**!',
      '✅ Giải thích đáp án đúng: Luôn bắt đầu bằng **`from`** và kết thúc bằng **`select`** hoặc **`group`**.',
      '⚠️ Lưu ý: Khi biên dịch, trình biên dịch C# dịch toàn bộ Query Syntax sang các lời gọi Method Syntax (`.Where()`, `.OrderBy()`, `.Select()`, `.GroupBy()`) tương ứng.'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1310,
    questionText: 'Bên trong một biểu thức LINQ Query Syntax (như câu `CK#27`: `from n in nums let avg = nums.Average() where n < avg select n`), từ khóa mệnh đề `let` có vai trò gì?',
    options: [
      'Tạo một biến phạm vi phụ lưu kết quả biểu thức con để tái sử dụng gọn gàng trong các mệnh đề `where`, `orderby` hoặc `select`.',
      'Dùng để xóa vĩnh viễn các phần tử không thỏa mãn điều kiện ra khỏi mảng gốc `nums` trong bộ nhớ của chương trình.',
      'Dùng để khai báo một bảng vật lý mới dưới cơ sở dữ liệu SQL Server ngay trong lúc đọc dữ liệu.',
      'Là từ viết tắt của phép nối `LEFT OUTER JOIN` giữa hai bảng dữ liệu khác nhau trong LINQ.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Mệnh đề **`let`** trong LINQ Query Syntax cho phép định nghĩa một định danh trung gian gắn với kết quả của biểu thức (ví dụ `let lowerName = s.Name.ToLower()` hoặc `let total = order.Qty * order.UnitPrice`), tránh phải viết lặp lại công thức đó ở cả `where total > 1000`, `orderby total descending` lẫn `select new { order.Id, total }`!',
      '✅ Giải thích đáp án đúng: `let` lưu trữ kết quả biểu thức con vào biến phạm vi mới trong suốt phần còn lại của truy vấn.',
      '⚠️ Lưu ý hiệu năng nhỏ trên LINQ to Objects: Trong `from n in nums let avg = nums.Average()`, biểu thức `let` gắn theo từng phần tử `n` nên `nums.Average()` sẽ bị tính lại cho mỗi phần tử — trong code thực tế trên RAM, tính `double avg = nums.Average();` một lần bên ngoài truy vấn sẽ tối ưu `O(n)` thay vì `O(n^2)`!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1300,
    questionText: 'So sánh hai phương thức kiểm tra điều kiện logic lượng từ `Any(...)` và `All(...)` trong LINQ khi áp dụng trên một danh sách RỖNG `var emptyList = new List<int>();`, kết quả của `emptyList.Any(x => x > 0)` và `emptyList.All(x => x > 0)` lần lượt là gì?',
    options: [
      '`emptyList.Any(x => x > 0)` trả về **`false`** (không có phần tử nào thỏa), còn `emptyList.All(x => x > 0)` trả về **`true`** (không có phần tử nào vi phạm!).',
      'Cả `emptyList.Any(...)` và `emptyList.All(...)` đều ném ngoại lệ `InvalidOperationException` khi danh sách đầu vào bị rỗng.',
      '`emptyList.Any(x => x > 0)` trả về **`true`** (luôn đúng trên tập rỗng), còn `emptyList.All(x => x > 0)` trả về **`false`**.',
      'Cả `emptyList.Any(...)` và `emptyList.All(...)` đều trả về số nguyên `0` thay vì giá trị kiểu `bool`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Logic lượng từ trong LINQ & Tối ưu hiệu năng EF):',
      '- **`Any()`**: trả về `true` ngay khi tìm thấy **ít nhất 1 phần tử** thỏa điều kiện (ngắt mạch sớm — trong EF dịch thành `IF EXISTS (...)` cực nhanh, luôn dùng **`query.Any(...)` thay vì `query.Count(...) > 0`**!). Trên tập rỗng, không có phần tử nào nên `Any` trả về **`false`**.',
      '- **`All()`**: trả về `false` ngay khi gặp 1 phần tử vi phạm điều kiện; nếu duyệt hết không ai vi phạm thì trả về `true`. Do đó trên **tập hợp rỗng**, không có phản ví dụ nào vi phạm nên theo logic toán học (vacuous truth), **`emptyList.All(...)` trả về `true`**!',
      '✅ Giải thích đáp án đúng: Trên tập rỗng: `Any` → **`false`**, `All` → **`true`**.',
      '⚠️ Bẫy thực tế khi validate đơn hàng: Nếu bạn kiểm tra `if (order.Items.All(i => i.Qty > 0))` mà quên kiểm tra `order.Items.Any()`, một đơn hàng rỗng `0` sản phẩm vẫn lọt qua vì `.All(...)` trả về `true`!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1290,
    questionText: 'Khi cần sắp xếp danh sách sinh viên trong LINQ Method Syntax theo hai tiêu chí: ưu tiên sắp theo Điểm trung bình `Gpa` GIẢM DẦN, và nếu hai sinh viên bằng điểm nhau thì sắp tiếp theo Tên `Name` TĂNG DẦN, chuỗi phương thức nào dưới đây là ĐÚNG?',
    options: [
      '`students.OrderByDescending(s => s.Gpa).ThenBy(s => s.Name)`',
      '`students.OrderByDescending(s => s.Gpa).OrderBy(s => s.Name)` (gọi `OrderBy` lần thứ hai sẽ xóa sạch kết quả sắp xếp theo `Gpa` trước đó!).',
      '`students.ThenByDescending(s => s.Gpa).ThenBy(s => s.Name)` (không thể gọi `ThenBy` đứng đầu khi chưa có `OrderBy`).',
      '`students.SortDescending(s => s.Gpa, s => s.Name)` (phương thức `SortDescending` không tồn tại trong LINQ).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi (Bẫy sắp xếp đa tiêu chí cực kỳ phổ biến trong LINQ):',
      '- Tiêu chí sắp xếp đầu tiên dùng **`OrderBy`** (tăng dần) hoặc **`OrderByDescending`** (giảm dần), trả về kiểu đặc biệt `IOrderedEnumerable<T>` / `IOrderedQueryable<T>`.',
      '- Từ tiêu chí phụ thứ hai trở đi **BẮT BUỘC phải dùng `ThenBy`** (tăng dần) hoặc **`ThenByDescending`** (giảm dần)!',
      '✅ Giải thích đáp án đúng: `OrderByDescending(s => s.Gpa).ThenBy(s => s.Name)` giữ nguyên thứ tự giảm dần của `Gpa` và chỉ phân xử tăng dần theo `Name` cho những sinh viên có cùng `Gpa` (trong SQL sinh ra `ORDER BY Gpa DESC, Name ASC`).',
      '⚠️ Sai lầm kinh điển: Nếu viết nối hai lần `.OrderByDescending(s => s.Gpa).OrderBy(s => s.Name)`, lời gọi `.OrderBy(s => s.Name)` sau sẽ **tái sắp xếp lại toàn bộ danh sách từ đầu chỉ theo `Name`**, làm hỏng hoàn toàn thứ tự `Gpa`!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1280,
    questionText: 'Trong ADO.NET, cơ chế Connection Pooling (Hồ chứa kết nối được bật mặc định trên `SqlConnection`) giúp cải thiện hiệu năng ứng dụng như thế nào khi lập trình viên gọi `conn.Close()` hoặc thoát khỏi khối `using (var conn = new SqlConnection(connStr))`?',
    options: [
      'Thay vì hủy kết nối vật lý, ADO.NET đặt lại trạng thái sạch và trả kết nối về Hồ chứa (Pool) trong RAM để lệnh `Open()` kế tiếp tái sử dụng tức thì.',
      '`conn.Close()` tắt hoàn toàn dịch vụ SQL Server trên máy chủ, buộc lần gọi `Open()` kế tiếp phải khởi động lại hệ quản trị cơ sở dữ liệu mất 5 giây.',
      'Connection Pooling chỉ hoạt động nếu lập trình viên KHÔNG BAO GIỜ gọi `conn.Close()` hay `Dispose()`, giữ cho mọi biến `SqlConnection` mở mãi mãi.',
      'Connection Pooling tự động gộp tất cả các chuỗi kết nối của mọi cơ sở dữ liệu khác nhau và mọi tài khoản đăng nhập khác nhau vào chung một kết nối vật lý duy nhất.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Việc thiết lập một kết nối vật lý mới tới SQL Server (bắt tay TCP, thương lượng TLS, xác thực đăng nhập) rất tốn thời gian. Với **Connection Pooling** (mặc định `Pooling=true`), ADO.NET duy trì một hồ các kết nối vật lý theo từng chuỗi kết nối khớp chính xác (`exact ConnectionString match`).',
      '✅ Giải thích đáp án đúng: Khi bạn gọi `conn.Close()` hoặc kết thúc khối `using`, kết nối logic ở tầng C# đóng lại và **trả kết nối vật lý về Pool** để request kế tiếp lấy ra dùng ngay trong vài micro-giây! Đó là nguyên tắc vàng của ADO.NET: **"Open as late as possible, Close/Dispose as early as possible"**.',
      '⚠️ Bẫy nghiêm trọng: Nếu quên đóng `SqlConnection` (không dùng `using` và không gọi `Close()`), các kết nối bị rò rỉ không trả về Pool cho tới khi chạm ngưỡng `Max Pool Size` (mặc định `100`), gây sập ứng dụng với lỗi `Timeout expired. The timeout period elapsed prior to obtaining a connection from the pool`!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1270,
    questionText: 'Cú pháp Khởi tạo kiểu ẩn danh (Anonymous Type) kết hợp phép chiếu `Select` trong LINQ như `var list = students.Select(s => new { s.Id, StudentName = s.Name });` tạo ra các đối tượng có đặc điểm kỹ thuật nào?',
    options: [
      'Trình biên dịch tự sinh lớp ẩn an toàn kiểu với các thuộc tính **chỉ đọc (`read-only`)**, cài sẵn `Equals()` và `GetHashCode()` theo giá trị.',
      'Các thuộc tính `Id` và `StudentName` của kiểu ẩn danh đều cho phép gán sửa giá trị thoải mái ở các dòng sau (`item.StudentName = "Mới";`).',
      'Kiểu ẩn danh thực chất là kiểu `dynamic` không có kiểm tra kiểu lúc biên dịch và không hỗ trợ gợi ý mã IntelliSense trong Visual Studio.',
      'C# cho phép khai báo trực tiếp kiểu ẩn danh làm kiểu trả về tường minh trên chữ ký hàm công khai `public AnonymousType GetData()`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: **Anonymous Types (`new { Prop1 = ..., Prop2 = ... }`)** ra đời cùng LINQ trong C# 3.0 để hứng các cột dữ liệu chọn lọc (projection) mà không phải tạo hàng chục lớp DTO dùng 1 lần:',
      '- Vẫn là **kiểu tĩnh mạnh 100%** (có đầy đủ IntelliSense lúc gõ dấu chấm!) và phải hứng bằng biến cục bộ **`var`**.',
      '- Mọi thuộc tính của Anonymous Type trong C# đều là **Read-only (`get`-only / immutable)** — nếu viết `item.StudentName = "ABC";` sẽ báo lỗi biên dịch!',
      '- Tự động override `Equals()`, `GetHashCode()` theo giá trị các thuộc tính (rất tiện khi dùng làm khóa ghép nhiều cột trong LINQ `GroupBy(x => new { x.Year, x.Month })` hoặc `Join`!).',
      '✅ Giải thích đáp án đúng: Mô tả đầy đủ tính bất biến `read-only` và cơ chế so sánh theo giá trị của Anonymous Type.',
      '⚠️ Liên hệ với ASP.NET MVC: Vì Anonymous Type mang phạm vi `internal` không đặt tên tường minh để truyền qua `@model` của Razor View được, khi cần truyền dữ liệu nhiều bảng sang View trong MVC bạn nên chiếu sang một lớp **ViewModel** tường minh (`Select(s => new StudentListViewModel { ... })`)!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1260,
    questionText: 'Trong ADO.NET, khi một giá trị cột dưới cơ sở dữ liệu SQL Server mang giá trị rỗng `NULL`, đối tượng `DataRow["Phone"]` hoặc `SqlDataReader.GetValue(i)` trong C# trả về giá trị đại diện đặc biệt nào (chứ KHÔNG PHẢI tham chiếu `null` thông thường của C#)?',
    options: [
      'Trả về thể hiện đơn nhất **`DBNull.Value`** thuộc lớp `System.DBNull` (kiểm tra qua `row.IsNull("Phone")`).',
      'Trả về chuỗi văn bản gồm 4 chữ cái `"NULL"` viết hoa để so sánh trực tiếp bằng toán tử `== "NULL"`.',
      'Trả về số nguyên mặc định `-9999` cho tất cả các kiểu cột dữ liệu văn bản cũng như ngày tháng.',
      'Luôn luôn trả về tham chiếu `null` của C# nên chỉ cần kiểm tra `row["Phone"] == null` là bắt được `NULL` của SQL.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Cạm bẫy kinh điển của ADO.NET thuần so với EF): Trong ADO.NET (`DataRow`, `SqlDataReader`, `SqlParameter`), giá trị `NULL` của cơ sở dữ liệu quan hệ được biểu diễn bằng đối tượng Singleton **`System.DBNull.Value`** chứ KHÔNG phải `null` của C#!',
      '✅ Giải thích đáp án đúng:',
      '- Khi đọc từ DB: kiểm tra bằng **`reader.IsDBNull(i)`**, **`row.IsNull("Phone")`** hoặc `val == DBNull.Value` (nếu chỉ kiểm tra `row["Phone"] == null` sẽ trả về `false` rồi dòng sau ép `(string)row["Phone"]` sẽ nổ `InvalidCastException: Unable to cast object of type \'System.DBNull\' to type \'System.String\'`!).',
      '- Khi truyền tham số `NULL` xuống `SqlParameter`: cũng phải gán `param.Value = (object)phone ?? DBNull.Value;` (nếu gán `param.Value = null`, ADO.NET tưởng bạn quên truyền tham số và báo lỗi thiếu `@Phone`!).',
      '⚠️ So sánh với Entity Framework: Lên tới Entity Framework, ORM đã tự động ánh xạ `DBNull.Value` sang `null` của C# (`string?`, `int?`) giúp lập trình viên không còn phải lo xử lý `DBNull.Value` thủ công nữa!'
    ].join('\n')
  },
  {
    difficulty: 'medium',
    difficultyRating: 1250,
    questionText: 'Trong LINQ, để kết hợp dữ liệu từ hai danh sách trong bộ nhớ `departments` và `employees` theo khóa chung `DepartmentId` tương đương phép nối `INNER JOIN` trong SQL, cú pháp Query Syntax nào sau đây là ĐÚNG chuẩn C#?',
    options: [
      '`from d in departments join e in employees on d.Id equals e.DepartmentId select new { d.Name, EmpName = e.FullName }` (dùng từ khóa **`equals`**).',
      '`from d in departments inner join e in employees where d.Id == e.DepartmentId select d, e` (sử dụng toán tử `==` bên trong mệnh đề `join`).',
      '`select d.Name, e.FullName from departments d join employees e on d.Id = e.DepartmentId` (dùng dấu bằng đơn `=` như SQL).',
      '`from d in departments merge e in employees by d.Id == e.DepartmentId` (sử dụng cặp từ khóa `merge ... by` của LINQ).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Quy tắc cốt lõi (Bẫy cú pháp `join` của LINQ Query Syntax): Trong mệnh đề `join ... in ... on <leftKey> equals <rightKey>`, C# **BẮT BUỘC dùng từ khóa ngữ cảnh `equals`** chứ tuyệt đối KHÔNG cho phép viết toán tử `==` hay `=`; đồng thời vế trái của `equals` phải thuộc nguồn ngoài (`d.Id`) và vế phải phải thuộc nguồn mới nối vào (`e.DepartmentId`)!',
      '✅ Giải thích đáp án đúng: `from d in departments join e in employees on d.Id equals e.DepartmentId select ...` là cú pháp chuẩn duy nhất.',
      '⚠️ Mở rộng cho `LEFT OUTER JOIN` trong LINQ: Nếu cần Left Join bằng Query Syntax, ta dùng `join e in employees on d.Id equals e.DepartmentId into empGroup from subEmp in empGroup.DefaultIfEmpty() select ...`!'
    ].join('\n')
  },

  // ==================== EASY (20 câu) ====================
  {
    difficulty: 'easy',
    difficultyRating: 1150,
    questionText: 'Trong thư viện ADO.NET, lớp nào đóng vai trò trung tâm cung cấp môi trường làm việc với dữ liệu theo kiến trúc NGẮT KẾT NỐI (Disconnected Architecture / Disconnected Environment — câu `CK#16` & `CK#49` đề thi cuối kỳ DUT)?',
    options: [
      'Lớp `DataSet` (lưu bản sao bảng và quan hệ trong RAM độc lập với kết nối cơ sở dữ liệu).',
      'Lớp `SqlDataReader` (luôn yêu cầu giữ kết nối `SqlConnection` mở liên tục trong suốt quá trình đọc).',
      'Lớp `SqlCommand` (dùng để đóng gói và gửi câu lệnh SQL trực tiếp qua kết nối đang mở).',
      'Lớp `SqlTransaction` (quản lý giao dịch trực tuyến trên một kết nối đang mở).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Hai trụ cột kiến trúc của ADO.NET):',
      '1. **Connected Architecture (Kiến trúc Kết nối)**: `Connection`, `Command`, `DataReader`, `Transaction` — làm việc trực tuyến khi kết nối đang mở.',
      '2. **Disconnected Architecture (Kiến trúc Ngắt kết nối)**: **`DataSet`** (cùng các `DataTable` bên trong), dùng `DataAdapter` làm cầu nối nạp/cập nhật — làm việc hoàn toàn ngoại tuyến trong RAM sau khi kết nối đã đóng!',
      '✅ Giải thích đáp án đúng: `DataSet` hỗ trợ **Disconnected architecture** (câu hỏi xuất hiện tới 2 lần dưới hai cách hỏi xuôi - ngược trong đề cuối kỳ DUT `CK#16` và `CK#49`!).',
      '⚠️ Đặc điểm thêm của `DataSet`: `DataSet` nằm trong `System.Data`, hoàn toàn độc lập với hệ quản trị CSDL (không có tiền tố `Sql` hay `OleDb` — dữ liệu bên trong có thể nạp từ SQL Server, Oracle, MySQL hay file XML).'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1140,
    questionText: 'Phương thức nào của đối tượng `SqlDataAdapter` được gọi để thực thi `SelectCommand` và nạp dữ liệu từ cơ sở dữ liệu vào một `DataSet` hoặc `DataTable` (câu `CK#41` đề thi cuối kỳ DUT)?',
    options: [
      'Phương thức `Fill()`.',
      'Phương thức `DataBind()`.',
      'Phương thức `Load()`.',
      'Phương thức `DataList()`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Đối tượng `SqlDataAdapter` có đúng một cặp phương thức đối xứng hai chiều cần nhớ:',
      '- **`adapter.Fill(dataSet)`** (hoặc `adapter.Fill(dataTable)`): kéo dữ liệu **từ Database → nạp vào `DataSet` / `DataTable`**.',
      '- **`adapter.Update(dataSet)`** (hoặc `adapter.Update(dataTable)`): đẩy các thay đổi (`Added`, `Modified`, `Deleted`) **từ `DataSet` / `DataTable` → cập nhật xuống Database**.',
      '✅ Giải thích đáp án đúng: Nạp dữ liệu vào `DataSet` bằng `SqlDataAdapter` là phương thức **`Fill()`**.',
      '⚠️ Phân biệt tránh nhầm: `DataTable` có phương thức `dt.Load(dataReader)` (nhận một `IDataReader`), còn trên **`SqlDataAdapter`** thì phương thức nạp dữ liệu luôn là **`Fill()`**!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1130,
    questionText: 'Phương thức nào của lớp `SqlCommand` được sử dụng để thực thi các câu lệnh SQL không trả về bảng dữ liệu như `INSERT`, `UPDATE`, `DELETE` hoặc câu lệnh DDL xuống SQL Server (câu `CK#45` đề thi cuối kỳ DUT)?',
    options: [
      'Phương thức `ExecuteNonQuery()`.',
      'Phương thức `ExecuteUpdateQuery()`.',
      'Phương thức `UpdateWithoutQuery()`.',
      'Phương thức `ExecuteWithoutQuery()`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Trong ADO.NET, mọi câu lệnh thay đổi dữ liệu (`INSERT`, `UPDATE`, `DELETE`) và câu lệnh định nghĩa cấu trúc (`CREATE TABLE`, `ALTER TABLE`) đều được gọi chung là "Non-Query statements" (không phải truy vấn `SELECT` lấy bảng kết quả) và thực thi qua **`cmd.ExecuteNonQuery()`**.',
      '✅ Giải thích đáp án đúng: Tên chuẩn trong thư viện .NET là **`ExecuteNonQuery()`** (trả về kiểu `int` là số dòng bị ảnh hưởng; trả về `-1` đối với lệnh DDL hoặc khi bật `SET NOCOUNT ON`).',
      '⚠️ Lưu ý nhỏ khi đi thi giấy/máy ở trường: Trong đề cuối kỳ cũ `CK#45`, người gõ đề từng gõ dư chữ `e` thành `ExecuteNoneQuery()` ở phương án đúng trong khi 3 phương án nhiễu là `UpdateWithoutQuery`, `ExecuteUpdateQuery`, `ExecuteWithoutQuery` — nếu gặp đúng câu đó thì nhận diện ngay từ khóa `ExecuteNonQuery`!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1120,
    questionText: 'Ba nhóm phương thức thực thi truy vấn chính của đối tượng Command (`SqlCommand`) trong ADO.NET bao gồm những phương thức nào (câu `CK#40` đề thi cuối kỳ DUT)?',
    options: [
      'Bao gồm cả ba phương thức cốt lõi: **`ExecuteReader()`**, **`ExecuteNonQuery()`** và **`ExecuteScalar()`**.',
      'Chỉ bao gồm duy nhất phương thức `ExecuteNonQuery()` cho mọi loại câu lệnh kể cả `SELECT *`.',
      'Bao gồm `Fill()`, `Update()` và `AcceptChanges()` (các phương thức thuộc về `DataAdapter` và `DataSet`).',
      'Bao gồm `Show()`, `ShowDialog()` và `Close()` (các phương thức thuộc về biểu mẫu Windows Forms).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Ba phương thức trụ cột của mọi lớp `DbCommand` (`SqlCommand`, `NpgsqlCommand`, `SqliteCommand`...) là:',
      '1. **`ExecuteReader()`** → trả về `DataReader` đọc luồng nhiều dòng kết quả.',
      '2. **`ExecuteNonQuery()`** → trả về `int` số dòng bị tác động bởi `INSERT` / `UPDATE` / `DELETE`.',
      '3. **`ExecuteScalar()`** → trả về `object` giá trị đơn ở dòng 1 cột 1.',
      '✅ Giải thích đáp án đúng: Khi đề hỏi *"What are the Command Object Methods? A. ExecuteReader, B. ExecuteNonQuery, C. All of the above, D. ExecuteScalar"*, đáp án là **Cả 3 phương thức trên (`All of the above`)**.',
      '⚠️ Ghi nhớ hiện đại: Trong lập trình bất đồng bộ `async/await`, cả ba đều có phiên bản tương ứng là `ExecuteReaderAsync()`, `ExecuteNonQueryAsync()` và `ExecuteScalarAsync()`.'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1110,
    questionText: 'Cấu trúc bên trong một đối tượng `DataSet` của ADO.NET được hợp thành từ ba thành phần đối tượng dữ liệu cốt lõi nào (câu `CK#42` đề thi cuối kỳ DUT)?',
    options: [
      '`DataTable` (bảng dữ liệu trong tập `Tables`), `DataColumn` / `DataRow` (cột và dòng cấu thành bảng) và `DataRelation` (quan hệ liên kết giữa các bảng trong tập `Relations`).',
      '`DataReader`, `DataAdapter` và `SqlCommand` (đây là các thành phần của Data Provider dùng để kết nối nguồn dữ liệu, không nằm bên trong `DataSet`).',
      '`Button`, `TextBox` và `MenuStrip` (các điều khiển giao diện của Windows Forms).',
      '`Controller`, `ActionResult` và `RazorView` (các thành phần của kiến trúc web ASP.NET MVC).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Bên trong đối tượng **`DataSet`** hoàn toàn KHÔNG chứa `Connection`, `Command`, `DataReader` hay `DataAdapter`! Cấu trúc phân cấp bên trong `DataSet` chỉ gồm:',
      '- Tập hợp các bảng **`Tables` (`DataTable`)** — mỗi `DataTable` lại chứa các **`DataColumn`** (định nghĩa cột), **`DataRow`** (dòng dữ liệu) và `Constraint`.',
      '- Tập hợp các mối quan hệ giữa các bảng **`Relations` (`DataRelation`)**.',
      '✅ Giải thích đáp án đúng: Tổ hợp **`DataTable, DataColumn, and DataRelation`** là đáp án chính xác của câu `CK#42` trong đề thi cuối kỳ DUT.',
      '⚠️ Bẫy loại trừ nhanh: Hễ phương án nào nhét `DataAdapter`, `DataReader` hoặc `Command` vào làm thành phần con của `DataSet` thì loại ngay lập tức!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1105,
    questionText: 'Không gian tên (Namespace) cốt lõi nào trong .NET chứa các lớp nền tảng độc lập nhà cung cấp của ADO.NET như `DataSet`, `DataTable`, `DataColumn`, `DataRow`, `DataRelation`, `DataView` và `CommandType`?',
    options: [
      'Không gian tên `System.Data`.',
      'Không gian tên `System.Drawing`.',
      'Không gian tên `System.Security`.',
      'Không gian tên `System.Diagnostics`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Hệ phân cấp Namespace của ADO.NET):',
      '- **`System.Data`**: chứa các lớp lõi độc lập nguồn dữ liệu (`DataSet`, `DataTable`, `DataRow`, `DataColumn`, `DataView`, `CommandType`, `ConnectionState`, `ParameterDirection`).',
      '- **`System.Data.SqlClient`** (hoặc gói NuGet hiện đại **`Microsoft.Data.SqlClient`**): Data Provider tối ưu riêng cho **Microsoft SQL Server** (`SqlConnection`, `SqlCommand`, `SqlDataReader`, `SqlDataAdapter`).',
      '- `System.Data.OleDb` / `System.Data.Odbc`: Data Provider cho nguồn OLE DB / ODBC tổng quát.',
      '✅ Giải thích đáp án đúng: Các lớp `DataSet` và `DataTable` nằm trực tiếp trong **`System.Data`**.',
      '⚠️ Mẹo nhớ nhanh: Không có tiền tố `Sql` (`DataSet`, `DataTable`) → `System.Data`; có tiền tố `Sql` (`SqlConnection`, `SqlCommand`) → `System.Data.SqlClient` / `Microsoft.Data.SqlClient`!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1100,
    questionText: 'Khi muốn sử dụng một đối tượng `SqlCommand cmd` để gọi thực thi một Thủ tục lưu trữ sẵn (Stored Procedure) tên là `sp_GetStudentsByFaculty` dưới SQL Server thay vì chạy câu SQL văn bản thường, bạn cần thiết lập thuộc tính `cmd.CommandType` thành giá trị nào?',
    options: [
      'Thiết lập `cmd.CommandType = CommandType.StoredProcedure;`.',
      'Thiết lập `cmd.CommandType = CommandType.Text;` (giá trị mặc định chỉ dành cho câu lệnh văn bản T-SQL trực tiếp).',
      'Thiết lập `cmd.CommandType = CommandType.TableDirect;` (chỉ dùng cho một số provider OLE DB đọc thẳng tên bảng).',
      'Thiết lập `cmd.CommandType = null;` để SQL Server tự quét tìm thủ tục bất kỳ.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Kiểu liệt kê `System.Data.CommandType` có 3 giá trị:',
      '- `CommandType.Text` (mặc định): `CommandText` là câu lệnh SQL (`"SELECT * FROM ..."`).',
      '- **`CommandType.StoredProcedure`**: `CommandText` chỉ ghi đúng **tên Stored Procedure** (`"sp_GetStudentsByFaculty"`), sau đó truyền các tham số qua `cmd.Parameters.Add(...)`.',
      '- `CommandType.TableDirect`: đọc toàn bộ bảng theo tên (không hỗ trợ trên `SqlClient`).',
      '✅ Giải thích đáp án đúng: Gọi Stored Procedure bắt buộc đặt **`CommandType.StoredProcedure`**.',
      '⚠️ Lỗi thực hành thường gặp: Gán `cmd.CommandText = "sp_GetStudentsByFaculty"` và thêm `cmd.Parameters` nhưng **quên đổi `cmd.CommandType = CommandType.StoredProcedure`** khiến SQL Server tưởng `"sp_GetStudentsByFaculty"` là câu T-SQL không khai báo tham số!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1095,
    questionText: 'Trong vòng lặp đọc dữ liệu từ `SqlDataReader reader = cmd.ExecuteReader();`, phương thức nào phải được gọi ở điều kiện `while (...)` để di chuyển con trỏ tới bản ghi đầu tiên và lần lượt qua từng bản ghi kế tiếp cho tới khi hết dữ liệu?',
    options: [
      'Phương thức `while (reader.Read()) { ... }`.',
      'Phương thức `while (reader.Open()) { ... }`.',
      'Phương thức `while (reader.Fill()) { ... }`.',
      'Phương thức `while (reader.MovePrevious()) { ... }`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Khi `ExecuteReader()` vừa trả về `SqlDataReader`, vị trí con trỏ mặc định đang đứng **ở phía TRƯỚC dòng đầu tiên**! Bạn **bắt buộc phải gọi `reader.Read()`** ít nhất 1 lần để dịch con trỏ vào dòng đầu tiên (`Read()` trả về `true` nếu có dòng để đọc và `false` khi đã đi qua hết dòng cuối cùng).',
      '✅ Giải thích đáp án đúng: Mẫu chuẩn mực là `while (reader.Read()) { ... }` (hoặc `if (reader.Read())` khi chỉ lấy 1 dòng theo ID).',
      '⚠️ Bẫy thường gặp: Vừa gọi `var reader = cmd.ExecuteReader();` xong đã đọc ngay `reader["Name"]` mà **chưa gọi `reader.Read()`** sẽ bị ném ngay ngoại lệ `InvalidOperationException: Invalid attempt to read when no data is present`! Và nhớ `DataReader` chỉ đi tiến 1 chiều, tuyệt đối không có `MovePrevious()`!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1090,
    questionText: 'Thuộc tính kiểu `bool` nào trên đối tượng `SqlDataReader` cho phép kiểm tra nhanh xem kết quả truy vấn `SELECT` có trả về ít nhất một dòng dữ liệu nào hay không mà chưa cần dịch chuyển con trỏ `Read()`?',
    options: [
      'Thuộc tính `reader.HasRows`.',
      'Thuộc tính `reader.Rows.Count`.',
      'Thuộc tính `reader.IsEmpty`.',
      'Thuộc tính `reader.Length`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Vì `SqlDataReader` là luồng đọc tuần tự trên mạng chưa tải hết toàn bộ bảng về RAM, nó **KHÔNG THỂ biết trước tổng số dòng** (nên không hề có thuộc tính `Count` hay `Rows.Count`!), nhưng nó biết ngay trong gói tin đầu tiên có dòng nào không thông qua thuộc tính **`reader.HasRows`** (`true`/`false`), cùng số lượng cột qua **`reader.FieldCount`**.',
      '✅ Giải thích đáp án đúng: Kiểm tra `SqlDataReader` có dữ liệu hay rỗng dùng **`reader.HasRows`**.',
      '⚠️ Bẫy rất hay ra thi: Nếu đề hỏi làm sao lấy tổng số dòng từ `SqlDataReader` mà không duyệt hết `while (reader.Read())`, câu trả lời là **không có thuộc tính sẵn** (phải đếm lúc lặp `Read()` hoặc chạy `SELECT COUNT(*)` bằng `ExecuteScalar()`)!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1085,
    questionText: 'Chữ viết tắt `LINQ` (công nghệ truy vấn tích hợp trực tiếp vào ngôn ngữ C# từ phiên bản C# 3.0 / .NET 3.5) là viết tắt của cụm từ tiếng Anh nào?',
    options: [
      '**Language Integrated Query** (Truy vấn tích hợp ngôn ngữ).',
      '**Local Internet Network Queue** (Hàng đợi mạng Internet cục bộ).',
      '**Linear Indexing Numeric Quantifier** (Bộ lượng từ số chỉ mục tuyến tính).',
      '**Linked Interface Native Quickload** (Giao diện liên kết nạp nhanh bản địa).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: **LINQ (Language Integrated Query)** tích hợp cú pháp truy vấn thống nhất, an toàn kiểu ngay bên trong ngôn ngữ C# để truy vấn mọi nguồn dữ liệu khác nhau: tập hợp trong bộ nhớ (**LINQ to Objects**), cơ sở dữ liệu qua ORM (**LINQ to Entities**), tài liệu XML (**LINQ to XML**) hay `DataTable` (**LINQ to DataSet**).',
      '✅ Giải thích đáp án đúng: `LINQ` = **Language Integrated Query**.',
      '⚠️ Lưu ý: Để sử dụng các phương thức mở rộng của LINQ (`.Where()`, `.Select()`, `.ToList()`, `.FirstOrDefault()`...), tệp mã nguồn cần khai báo không gian tên **`using System.Linq;`**.'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1080,
    questionText: 'Để sử dụng các phương thức mở rộng chuẩn của LINQ như `.Where()`, `.Select()`, `.OrderBy()`, `.Skip()`, `.Take()` và `.ToList()` trên mảng hoặc danh sách trong C#, bạn cần khai báo chỉ thị `using` cho không gian tên nào?',
    options: [
      'Không gian tên `System.Linq`.',
      'Không gian tên `System.Drawing`.',
      'Không gian tên `System.Reflection`.',
      'Không gian tên `System.Media`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Toàn bộ các lớp tĩnh chứa Extension Methods của LINQ (`System.Linq.Enumerable` cho `IEnumerable<T>` và `System.Linq.Queryable` cho `IQueryable<T>`) đều nằm trong namespace **`System.Linq`**.',
      '✅ Giải thích đáp án đúng: Khai báo **`using System.Linq;`** ở đầu tệp `.cs` kích hoạt toàn bộ bộ toán tử LINQ.',
      '⚠️ Bẫy đọc code trong phòng thi: Nếu một đoạn code trên đề thi viết đầy đủ từ dòng đầu tiên `using System;` mà cố tình **thiếu `using System.Linq;`** (trong môi trường .NET Framework truyền thống không có Implicit Usings) rồi gọi `nums.Where(...)` hoặc `nums.Average()`, trình biên dịch sẽ báo lỗi thiếu định nghĩa hàm mở rộng; tuy nhiên trong đa số đề thi DUT, nếu đề chỉ trích từ `class Program` hoặc ghi chú đã `using` đầy đủ thì ta tính kết quả chạy bình thường!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1075,
    questionText: 'Trong LINQ Method Syntax, cặp phương thức nào tương ứng trực tiếp với mệnh đề lọc dòng `WHERE` và mệnh đề chọn/biến đổi cột `SELECT` của ngôn ngữ SQL?',
    options: [
      'Phương thức **`.Where(predicate)`** dùng để lọc phần tử thỏa điều kiện `bool`, và phương thức **`.Select(selector)`** dùng để chiếu/biến đổi từng phần tử sang dạng dữ liệu mới.',
      'Phương thức `.Filter()` dùng để lọc phần tử, và phương thức `.Map()` dùng để biến đổi phần tử (đây là tên hàm của JavaScript, không phải LINQ C#!).',
      'Phương thức `.Find()` dùng cho mọi `IEnumerable<T>`, và phương thức `.Convert()` dùng để chọn cột trong LINQ.',
      'Phương thức `.Skip()` dùng để lọc theo điều kiện logic, và phương thức `.Take()` dùng để đổi kiểu dữ liệu phần tử.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Ánh xạ dễ nhớ giữa C# LINQ và JavaScript/SQL cho sinh viên học cả Web lẫn .NET):',
      '- Lọc theo điều kiện (`SQL WHERE` / JS `array.filter`): trong C# LINQ là **`.Where(x => ...)`**.',
      '- Chiếu / biến đổi từng phần tử (`SQL SELECT` / JS `array.map`): trong C# LINQ là **`.Select(x => ...)`**.',
      '- Gộp tích lũy (JS `array.reduce`): trong C# LINQ là **`.Aggregate(...)`** (hoặc chuyên biệt `.Sum()`, `.Count()`, `.Max()`, `.Min()`, `.Average()`).',
      '✅ Giải thích đáp án đúng: Cặp nền tảng nhất của LINQ là **`.Where(...)`** và **`.Select(...)`**.',
      '⚠️ Bẫy cho bạn nào code React/JS nhiều: Đừng viết `list.Filter(...)` hay `list.Map(...)` trong bài thi C# — C# LINQ luôn dùng `.Where(...)` và `.Select(...)`!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1070,
    questionText: 'Trong LINQ, phương thức nào được gọi ở sau một truy vấn để loại bỏ các phần tử có giá trị trùng lặp (tương đương với từ khóa `SELECT DISTINCT` trong SQL)?',
    options: [
      'Phương thức `.Distinct()`.',
      'Phương thức `.Unique()`.',
      'Phương thức `.Reverse()`.',
      'Phương thức `.Concat()`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: **`query.Distinct()`** trả về tập các phần tử không trùng lặp (ví dụ `new[] { 1, 2, 2, 3, 1 }.Distinct()` cho ra `{ 1, 2, 3 }`, và trong EF dịch thẳng sang `SELECT DISTINCT` dưới SQL Server; từ .NET 6+ còn có thêm `.DistinctBy(x => x.Email)` cực tiện trên bộ nhớ!).',
      '✅ Giải thích đáp án đúng: Khử phần tử trùng lặp trong LINQ là **`.Distinct()`**.',
      '⚠️ Phân biệt các hàm tập hợp khác trong LINQ: `.Union(other)` = hợp 2 tập **có khử trùng**; `.Concat(other)` = nối đuôi 2 tập **giữ nguyên phần tử trùng** (tương đương `UNION ALL` trong SQL); `.Intersect(other)` = phần giao; `.Except(other)` = phần hiệu!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1065,
    questionText: 'Phương thức nào trong LINQ dùng để lấy tối đa `5` bản ghi đầu tiên của một truy vấn (tương đương với `SELECT TOP(5)` trong SQL Server hoặc `LIMIT 5` trong PostgreSQL)?',
    options: [
      'Phương thức `.Take(5)`.',
      'Phương thức `.Skip(5)`.',
      'Phương thức `.Top(5)`.',
      'Phương thức `.Limit(5)`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Trong LINQ (cả LINQ to Objects lẫn Entity Framework), phương thức **`.Take(n)`** lấy tối đa `n` phần tử đầu tiên từ nguồn dữ liệu (và nếu nguồn chỉ có 3 phần tử mà gọi `.Take(5)`, nó trả về an toàn cả 3 phần tử mà không hề ném lỗi vượt biên!).',
      '✅ Giải thích đáp án đúng: Lấy `5` phần tử đầu tiên dùng **`.Take(5)`** (EF tự dịch sang `SELECT TOP(@__p_0)` trên SQL Server).',
      '⚠️ Bẫy thường gặp: C# LINQ không có hàm `.Top(5)` hay `.Limit(5)`!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1060,
    questionText: 'Sau khi xây dựng xong một truy vấn LINQ `IEnumerable<Student> query`, phương thức chuyển đổi nào thường được gọi ở cuối để thực thi truy vấn ngay lập tức và lưu kết quả thành một danh sách `List<Student>` cụ thể trong bộ nhớ?',
    options: [
      'Phương thức `.ToList()` (hoặc `await query.ToListAsync()` trong Entity Framework bất đồng bộ).',
      'Phương thức `.AsQueryable()` (chỉ bọc giao diện truy vấn chứ chưa hề thực thi nạp dữ liệu).',
      'Phương thức `.Where(x => true)` (vẫn là thực thi trì hoãn, không trả về kiểu `List<Student>`).',
      'Phương thức `.ToString()` (chỉ trả về chuỗi tên kiểu đối tượng truy vấn chứ không trả về danh sách sinh viên).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Các phương thức kết thúc bằng chuyển đổi kiểu tập hợp cụ thể gồm **`.ToList()`** (trả về `List<T>`), **`.ToArray()`** (trả về `T[]`), **`.ToDictionary(k => k.Id)`** (trả về `Dictionary<TKey, T>`) và `.ToHashSet()` đều kích hoạt **Immediate Execution** — chạy truy vấn ngay tại dòng đó và đóng gói toàn bộ kết quả vào RAM.',
      '✅ Giải thích đáp án đúng: Chuyển kết quả truy vấn LINQ thành `List<Student>` dùng **`.ToList()`**.',
      '⚠️ Lưu ý thực chiến Web MVC: Trong các Action bất đồng bộ của ASP.NET Core MVC truy vấn qua EF Core (`using Microsoft.EntityFrameworkCore;`), luôn ưu tiên gọi **`await _context.Students.ToListAsync()`** để giải phóng luồng Web Server trong lúc đợi SQL Server trả dữ liệu!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1055,
    questionText: 'Trên đối tượng kết nối `SqlConnection conn`, thuộc tính nào cho phép kiểm tra trạng thái hiện tại của kết nối đang mở (`ConnectionState.Open`) hay đang đóng (`ConnectionState.Closed`)?',
    options: [
      'Thuộc tính `conn.State` (so sánh với kiểu liệt kê `ConnectionState.Open` hoặc `ConnectionState.Closed`).',
      'Thuộc tính `conn.Status` (thuộc tính không tồn tại trên lớp `SqlConnection`).',
      'Thuộc tính `conn.IsAlive` (thuộc tính của lớp đa luồng `Thread`, không có trên `SqlConnection`).',
      'Thuộc tính `conn.HasRows` (thuộc tính chỉ có trên lớp `SqlDataReader`).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Mọi đối tượng kết nối kế thừa `DbConnection` (`SqlConnection`) đều cung cấp thuộc tính chỉ đọc **`conn.State`** thuộc kiểu enum `System.Data.ConnectionState` (`Closed`, `Open`, `Connecting`, `Executing`, `Fetching`, `Broken`).',
      '✅ Giải thích đáp án đúng: Kiểm tra kết nối đang mở hay đóng qua `if (conn.State == ConnectionState.Closed) conn.Open();`.',
      '⚠️ Mẹo nhỏ: Khi bọc `SqlConnection` trong khối `using (var conn = new SqlConnection(connStr)) { conn.Open(); ... }`, bạn không cần viết tay `if (conn.State == ConnectionState.Open) conn.Close();` ở cuối nữa vì `Dispose()` đã tự động xử lý an toàn 100%.'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1050,
    questionText: 'Trong ADO.NET, khi muốn truy vấn dữ liệu từ một tập tin Microsoft Access (`.mdb` / `.accdb`) hoặc nguồn dữ liệu tuân chuẩn OLE DB tổng quát thay vì SQL Server, nhà cung cấp dữ liệu (Data Provider) nào trong `System.Data` được sử dụng?',
    options: [
      'Bộ lớp `OleDb` trong `System.Data.OleDb` (`OleDbConnection`, `OleDbCommand`, `OleDbDataReader`, `OleDbDataAdapter`).',
      'Bộ lớp `SqlClient` (`SqlConnection`, vì `SqlClient` chỉ nói chuyện riêng bằng giao thức TDS độc quyền với Microsoft SQL Server!).',
      'Bộ lớp `System.Windows.Forms` (`FormConnection`, `ButtonCommand`).',
      'Bộ lớp `System.Drawing` (`BitmapConnection`, `GraphicsAdapter`).'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi (Các Data Providers chuẩn trong kiến trúc ADO.NET):',
      '- **`SqlClient`**: dành riêng và nhanh nhất cho **Microsoft SQL Server** (giao tiếp thẳng giao thức TDS không qua tầng trung gian).',
      '- **`OleDb` (`System.Data.OleDb`)**: kết nối các nguồn có OLE DB Provider như **MS Access (`Microsoft.ACE.OLEDB.12.0`)**, Excel...',
      '- **`Odbc` (`System.Data.Odbc`)**: kết nối mọi nguồn có ODBC Driver đa nền tảng.',
      '- Các provider bên thứ ba chuyên biệt: `Npgsql` (PostgreSQL), `MySqlConnector` (MySQL), `Oracle.ManagedDataAccess` (Oracle), `Microsoft.Data.Sqlite` (SQLite).',
      '✅ Giải thích đáp án đúng: Làm việc với nguồn OLE DB / MS Access dùng **`System.Data.OleDb`**.',
      '⚠️ Điểm hay của kiến trúc ADO.NET: Tất cả các Provider này đều cùng cài đặt bộ giao diện/lớp cơ sở chung trong `System.Data.Common` (`DbConnection`, `DbCommand`, `DbDataReader`, `DbDataAdapter`) nên cách viết code hầu như giống hệt nhau!'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1045,
    questionText: 'Để xóa sạch tất cả các dòng dữ liệu hiện có bên trong một đối tượng `DataTable` (hoặc toàn bộ các bảng trong `DataSet`) trong bộ nhớ RAM nhưng VẪN GIỮ NGUYÊN cấu trúc các cột của bảng đó để nạp đợt dữ liệu mới, bạn gọi phương thức nào?',
    options: [
      'Gọi phương thức `dataTable.Clear()` (hoặc `dataSet.Clear()`).',
      'Gọi phương thức `dataTable.Dispose()` và gán `dataTable = null;` rồi cố truy cập lại `dataTable.Columns`.',
      'Xóa từng cột trong tập hợp `dataTable.Columns.Clear()` (làm mất toàn bộ cấu trúc cột của bảng!).',
      'Gọi phương thức `Application.Exit()` để tắt toàn bộ chương trình.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Phương thức **`dataTable.Clear()`** (hoặc `dataSet.Clear()`) xóa toàn bộ các đối tượng `DataRow` đang nằm trong bộ nhớ RAM của bảng đó (`Rows.Count` trở về `0`), trong khi giữ nguyên vẹn 100% cấu trúc `Columns`, `Constraints` và `Relations`.',
      '✅ Giải thích đáp án đúng: Rất thường dùng trước khi gọi lại `dataAdapter.Fill(dataTable)` để làm mới bảng trên giao diện (nếu không gọi `dataTable.Clear()` trước khi gọi lại `Fill(dataTable)` trên bảng không khai báo Primary Key, `Fill` sẽ nối chồng làm nhân đôi các dòng cũ!).',
      '⚠️ Lưu ý quan trọng: `dataTable.Clear()` chỉ xóa dữ liệu đệm trên RAM, nó **KHÔNG đánh dấu `DataRowState.Deleted`** nên gọi `adapter.Update(dataTable)` sau `Clear()` sẽ không xóa dữ liệu thật dưới SQL Server (khác hẳn với việc duyệt gọi `row.Delete()`!).'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1040,
    questionText: 'Các phương thức tính toán tổng hợp số học dựng sẵn trong LINQ dùng để tính Tổng, Giá trị trung bình, Giá trị lớn nhất, Giá trị nhỏ nhất và Đếm số lượng phần tử lần lượt có tên chính xác là gì?',
    options: [
      '`.Sum()`, `.Average()`, `.Max()`, `.Min()` và `.Count()` (hoặc `.LongCount()`).',
      '`.Total()`, `.Mean()`, `.Highest()`, `.Lowest()` và `.Length()` trên tập hợp.',
      '`.AddAll()`, `.Mid()`, `.TopValue()`, `.BottomValue()` và `.Size()` chuẩn.',
      '`.Plus()`, `.Avg()`, `.Maximum()`, `.Minimum()` và `.NumberOf()` mặc định.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: 5 toán tử tổng hợp (Aggregation Operators) chuẩn của LINQ (kích hoạt **Immediate Execution**) có tên rất rõ ràng:',
      '- **`.Count()`** (kiểu `int`) / **`.LongCount()`** (kiểu `long`)',
      '- **`.Sum()`**',
      '- **`.Average()`** (chú ý trong C# LINQ viết đầy đủ chữ **`Average`**, không viết tắt `Avg` như SQL!)',
      '- **`.Min()`** và **`.Max()`**',
      '✅ Giải thích đáp án đúng: `.Sum()`, `.Average()`, `.Max()`, `.Min()`, `.Count()` (tất cả đều nhận được biểu thức Lambda chọn thuộc tính, ví dụ `products.Sum(p => p.Price * p.Stock)`).',
      '⚠️ Bẫy trên tập hợp rỗng: Gọi `.Average()`, `.Min()`, hoặc `.Max()` trên một tập hợp rỗng của kiểu giá trị non-nullable (`new int[0].Max()`) sẽ ném `InvalidOperationException: Sequence contains no elements` (trong khi `.Sum()` và `.Count()` trên tập rỗng vẫn trả về `0` an toàn!).'
    ].join('\n')
  },
  {
    difficulty: 'easy',
    difficultyRating: 1035,
    questionText: 'Khi đọc giá trị một cột kiểu chuỗi hoặc số nguyên từ một dòng `DataRow row` của `DataTable` trong ADO.NET (ví dụ cột `"FullName"`), cú pháp truy cập cơ bản qua Indexer của `DataRow` là gì?',
    options: [
      'Truy cập qua indexer tên cột `row["FullName"]`, chỉ số `row[1]` hoặc phương thức mở rộng `row.Field<string>("FullName")`.',
      'Truy cập bằng dấu chấm trực tiếp `string name = row.FullName;` trên đối tượng `DataRow` thường chưa sinh Typed DataSet.',
      'Truy cập thông qua hàm `row.ExecuteScalar("FullName")` vì `DataRow` kế thừa từ lớp `SqlCommand`.',
      'Bắt buộc phải chuyển `DataRow` sang giao diện `Form` rồi đọc qua thuộc tính `row.CancelButton`.'
    ],
    correctAnswerIndex: 0,
    explanation: [
      '💡 Kiến thức cốt lõi: Đối tượng `DataRow` không biết tên các cột tại compile-time nên cung cấp **Indexer** theo tên cột (`row["FullName"]`) hoặc theo chỉ số cột (`row[0]`), trả về kiểu **`object`**. Đặc biệt khi dùng `System.Data.DataSetExtensions` (LINQ to DataSet), phương thức Generic **`row.Field<string>("FullName")`** hoặc `row.Field<int?>("Age")` còn tự động chuyển `DBNull.Value` về `null` của C# cực kỳ an toàn!',
      '✅ Giải thích đáp án đúng: Truy cập qua indexer `row["FullName"]` / `row[index]` hoặc `row.Field<T>("FullName")`.',
      '⚠️ Lưu ý: Việc viết trực tiếp `row.FullName` chỉ có trên **Strongly-Typed DataSet** (file `.xsd` sinh lớp kế thừa riêng) hoặc trên **Entity POCO Class của Entity Framework** — đó cũng chính là động lực lớn để các dự án .NET hiện đại chuyển từ `DataTable` sang **Entity Framework Code First** ở chuyên đề tiếp theo!'
    ].join('\n')
  }
];
