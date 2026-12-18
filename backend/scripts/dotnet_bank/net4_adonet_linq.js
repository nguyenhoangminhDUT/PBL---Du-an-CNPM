// Câu hỏi và lựa chọn bằng tiếng Anh; đáp án và giải thích bằng tiếng Việt.
// source.kind phân biệt nguyên văn PDF, câu đã sửa lỗi nguồn và câu bổ sung.
module.exports = [
  {
    "difficulty": "hard",
    "difficultyRating": 1680,
    "questionText": "Which of the following statements is correct about the C# code? (All necessary\nnamespaces have already been used; a connection to the database has been established\nsuccessfully through SqlConnection; the database already has a table Student with some\ndata.)\n\nprivate static void GetListStudent(SqlConnection cnn)\n{\n    string query = \"select * from Student\";\n    SqlCommand cmd = new SqlCommand(query, cnn);\n\n\n    SqlDataReader reader;\n\n\n    cnn.Open();\n    reader = cmd.ExecuteNonQuery();\n    while (reader.Read())\n    {\n        for (int i = 0; i < reader.FieldCount; ++i)\n        {\n            Console.Write(\"{0} = {1}\", reader.GetName(i).Trim(),\nreader.GetValue(i).ToString().Trim());\n        }\n        Console.WriteLine();\n    }\n    cnn.Close();\n}",
    "options": [
      "The code has a compile error",
      "The code will throw an exception if it is excuted",
      "The code will be executed successfully but nothing will be printed out",
      "The code will be executed successfully and will print the content of the Student table"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nNguồn nguyên văn: Đề thi cuối kỳ DUT 2025.pdf, trang 6, câu 14.\n\n💡 Quy tắc cốt lõi (Kiểu trả về của 3 phương thức thực thi trên `SqlCommand` — bẫy số 1 của đề thi ADO.NET):\n- **`cmd.ExecuteReader()`** → trả về đối tượng **`SqlDataReader`** (dùng cho truy vấn `SELECT` nhiều dòng/cột).\n- **`cmd.ExecuteNonQuery()`** → trả về kiểu số nguyên **`int`** là số dòng bị tác động (dùng cho `INSERT`, `UPDATE`, `DELETE`).\n- **`cmd.ExecuteScalar()`** → trả về kiểu **`object`** là giá trị ô ở cột đầu tiên, dòng đầu tiên (dùng cho `SELECT COUNT(*)`, `MAX(...)`).\n✅ Giải thích đáp án đúng: Tại dòng `reader = cmd.ExecuteNonQuery();`, vế phải có kiểu `int` trong khi vế trái `reader` có kiểu `SqlDataReader`. Trình biên dịch C# chặn ngay lập tức với lỗi `CS0029: Cannot implicitly convert type 'int' to 'System.Data.SqlClient.SqlDataReader'` (**Compile Error**)!\n⚠️ Bẫy thường gặp: Nhiều thí sinh biết `ExecuteNonQuery` dùng sai chỗ cho `SELECT` nhưng lại đoán nhầm là \"Runtime Exception\" hoặc \"chạy ra rỗng\" mà quên kiểm tra sự bất tương thích kiểu tĩnh ngay lúc biên dịch!",
    "bankId": "NET4-S001",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 6,
      "questionNumber": "14"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1670,
    "questionText": "Which SQL query is equivalent to the following Entity Framework LINQ query?\n\n```csharp\nvar query = from p in db.Purchases\n            where p.Customer.Address.State == \"WA\" || p.Customer == null\n            where p.PurchaseItems.Sum(pi => pi.SaleAmount) > 1000\n            select p;\n```",
    "options": [
      "SELECT p.* FROM Purchase p WHERE p.ID IN (SELECT PurchaseID FROM PurchaseItem GROUP BY PurchaseID WHERE SUM(SaleAmount) > 1000)",
      "SELECT p.* FROM Purchase p INNER JOIN Customer c ON p.CustomerID = c.ID INNER JOIN Address a ON c.AddressID = a.ID WHERE a.State = 'WA' AND p.ID IN (SELECT PurchaseID FROM PurchaseItem GROUP BY PurchaseID HAVING SUM(SaleAmount) < 1000)",
      "SELECT p.* FROM Purchase p CROSS JOIN PurchaseItem pi WHERE SUM(pi.SaleAmount) > 1000",
      "SELECT p.* FROM Purchase p LEFT OUTER JOIN (Customer c INNER JOIN Address a ON c.AddressID = a.ID) ON p.CustomerID = c.ID WHERE (a.State = 'WA' OR p.CustomerID IS NULL) AND p.ID IN (SELECT PurchaseID FROM PurchaseItem GROUP BY PurchaseID HAVING SUM(SaleAmount) > 1000)"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu đã chỉnh sửa từ Đề thi cuối kỳ DUT 2025.pdf, trang 13, câu 31. Câu bổ sung chuẩn hóa cú pháp SQL và điều kiện HAVING; không gắn nhãn nguyên văn.\n\n💡 Quy tắc cốt lõi (Ánh xạ LINQ sang SQL chuẩn):\n1. Điều kiện `p.Customer.Address.State == \"WA\" || p.Customer == null` chấp nhận cả những đơn hàng không gắn khách hàng (`p.Customer == null`), nên phép nối từ `Purchase` sang `Customer` bắt buộc phải là **`LEFT OUTER JOIN`** (nếu dùng `INNER JOIN` sẽ làm mất các đơn có `CustomerID IS NULL`).\n2. Trong SQL chuẩn, điều kiện lọc trên hàm tổng hợp `SUM(SaleAmount) > 1000` đi sau `GROUP BY PurchaseID` **bắt buộc phải dùng mệnh đề `HAVING`**, tuyệt đối KHÔNG ĐƯỢC dùng `WHERE SUM(...)` (cú pháp SQL bất hợp lệ)!\n✅ Giải thích đáp án đúng: Phương án chính xác kết hợp đúng cả `LEFT OUTER JOIN`, điều kiện `IS NULL`, và truy vấn con `GROUP BY PurchaseID HAVING SUM(SaleAmount) > 1000`.\n⚠️ Mẹo giải nhanh trong phòng thi: Khi gặp câu SQL dài này trong đề DUT, chỉ cần nhìn vào cuối câu truy vấn con: loại ngay phương án viết `GROUP BY ... WHERE SUM(...)` (lỗi cú pháp SQL) và loại phương án đổi dấu `< 1000`, chọn ngay phương án có **`GROUP BY PurchaseID HAVING SUM(SaleAmount) > 1000`**!",
    "bankId": "NET4-S002",
    "source": {
      "kind": "adapted",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 13,
      "questionNumber": "31",
      "note": "Câu bổ sung chuẩn hóa cú pháp SQL và điều kiện HAVING; không gắn nhãn nguyên văn."
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1660,
    "questionText": "What is printed, and what changes if ToList() is added when evens is defined?\n\n```csharp\nvar numbers = new List<int> { 1, 2, 3 };\nvar evens = numbers.Where(n => n % 2 == 0);\nnumbers.Add(4);\nnumbers.Add(6);\nConsole.WriteLine(string.Join(\", \", evens));\n```",
    "options": [
      "2, 4, 6; with ToList(), only 2",
      "Only 2 in both cases",
      "InvalidOperationException",
      "1, 2, 3, 4, 6"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc cốt lõi (Deferred Execution vs Immediate Execution — linh hồn của LINQ):\n- **Deferred Execution (Thực thi trì hoãn)**: Các toán tử trả về `IEnumerable<T>` / `IQueryable<T>` như `Where`, `Select`, `OrderBy`, `Skip`, `Take` **chưa hề chạy lọc dữ liệu** tại dòng khai báo — biến `evens` chỉ lưu công thức truy vấn! Truy vấn chỉ thực sự chạy khi bạn duyệt qua nó (`foreach`, `string.Join`...) trên trạng thái dữ liệu mới nhất tại thời điểm duyệt.\n- **Immediate Execution (Thực thi tức thì)**: Các hàm kết thúc bằng chuyển đổi tập hợp (`.ToList()`, `.ToArray()`, `.ToDictionary()`) hoặc trả về giá trị đơn (`.Count()`, `.Sum()`, `.Average()`, `.First()`, `.Single()`) ép truy vấn chạy ngay lập tức và chốt kết quả vào RAM.\n✅ Giải thích đáp án đúng: Vì chưa gọi `.ToList()` ở dòng 2, tới dòng `string.Join` danh sách `numbers` đã có `{1, 2, 3, 4, 6}` nên lọc số chẵn ra **`2, 4, 6`** (còn nếu có `.ToList()` ở dòng 2 thì chốt sớm chỉ có **`2`**).\n⚠️ Ứng dụng trong EF Core: Cũng nhờ Deferred Execution, bạn có thể nối chuỗi `if (!string.IsNullOrEmpty(keyword)) query = query.Where(...);` qua nhiều nhánh điều kiện rồi cuối cùng mới gọi `await query.ToListAsync();` để gửi đúng 1 câu SQL tối ưu xuống DB!",
    "bankId": "NET4-S003",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1650,
    "questionText": "Which statement correctly describes LINQ element operators?",
    "options": [
      "FirstOrDefault and SingleOrDefault always behave identically.",
      "First requires a nonempty sequence; FirstOrDefault permits empty; Single requires exactly one; SingleOrDefault permits zero or one.",
      "Single ignores additional elements; First rejects them.",
      "All four return List<T>."
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc cốt lõi (Bảng phân biệt 4 hàm lấy phần tử đơn cực kỳ hay gặp trong cả đề thi LINQ lẫn thực chiến EF / MVC):\n- **Khi tập hợp RỖNG (0 phần tử)**: `First()` và `Single()` đều ném `InvalidOperationException`; còn `FirstOrDefault()` và `SingleOrDefault()` trả về `default(T)` (`null` cho class, `0` cho `int`).\n- **Khi tập hợp có ĐÚNG 1 phần tử**: cả 4 hàm đều trả về phần tử đó.\n- **Khi tập hợp có NHIỀU HƠN 1 phần tử (>= 2)**: `First()` và `FirstOrDefault()` bình thản lấy phần tử đầu tiên (trong EF sinh `SELECT TOP(1)`); ngược lại **`Single()` VÀ `SingleOrDefault()` đều NÉM NGOẠI LỆ `InvalidOperationException: Sequence contains more than one element`** (trong EF sinh `SELECT TOP(2)` để kiểm tra tính duy nhất)!\n✅ Giải thích đáp án đúng: Phân tích chuẩn xác cả 3 kịch bản (`0`, `1`, `>= 2` phần tử) cho cả 4 phương thức.\n⚠️ Bẫy kinh điển: Rất nhiều lập trình viên tưởng `SingleOrDefault()` khi gặp 2 bản ghi trùng email sẽ trả về `null` hoặc bản ghi đầu — thực tế nó **NÉM EXCEPTION**!",
    "bankId": "NET4-S004",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1640,
    "questionText": "What risk results from concatenating untrusted input into SQL, and what is the appropriate remedy?",
    "options": [
      "Only slower string concatenation; SQL Server separates input automatically.",
      "Stack overflow; replace SqlConnection with StringBuilder.",
      "SQL injection; use parameterized commands.",
      "Hide the login button or limit TextBox length."
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Nối chuỗi đầu vào người dùng trực tiếp vào câu lệnh SQL cho phép kẻ tấn công chèn các ký tự điều khiển SQL (`'`, `--`, `; DROP TABLE...`) làm biến đổi cấu trúc cây cú pháp SQL — gọi là tấn công **SQL Injection**.\n✅ Giải thích đáp án đúng: Sử dụng **Truy vấn tham số hóa (`SqlParameter`)**:\n`string sql = \"SELECT * FROM Users WHERE Username = @User\";`\n`cmd.Parameters.Add(\"@User\", SqlDbType.NVarChar, 50).Value = txtUser.Text;`\nKhi đó SQL Server tách biệt hoàn toàn kế hoạch thực thi câu lệnh với giá trị tham số (mọi dấu nháy đơn trong `@User` chỉ được coi là dữ liệu văn bản thuần, triệt tiêu 100% SQL Injection và còn giúp SQL Server tái sử dụng Execution Plan!).\n⚠️ Mẹo nâng cao: Trong thực tế nên ưu tiên `Parameters.Add(\"@User\", SqlDbType.NVarChar, 50).Value = ...` chỉ định rõ kiểu và kích thước cột thay vì lạm dụng `AddWithValue` (vì `AddWithValue` đôi khi suy đoán sai độ dài `nvarchar` làm lệch cache Execution Plan).",
    "bankId": "NET4-S005",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1630,
    "questionText": "With default AcceptChangesDuringUpdate, how does DataAdapter.Update process changed DataRows?",
    "options": [
      "It truncates the entire database table and reinserts every row.",
      "Calling AcceptChanges first still preserves all pending modifications for Update.",
      "RowState is Boolean and unrelated to update commands.",
      "It runs the corresponding INSERT, UPDATE or DELETE; successful added/modified rows become Unchanged and deleted rows are removed."
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\nVới các command được cấu hình phù hợp và AcceptChangesDuringUpdate = true mặc định, DataAdapter.Update chọn InsertCommand cho Added, UpdateCommand cho Modified và DeleteCommand cho Deleted. Dòng thêm/sửa thành công trở về Unchanged; dòng Deleted sau AcceptChanges bị loại khỏi bảng, không còn là một dòng Unchanged. Gọi AcceptChanges trước Update sẽ xóa dấu vết thay đổi cần đồng bộ.",
    "bankId": "NET4-S006",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1620,
    "questionText": "By default, which constraints are created for a new DataRelation when needed?",
    "options": [
      "A UniqueConstraint on the parent and a ForeignKeyConstraint on the child",
      "An Oracle connection and permanent table locks",
      "A merged table replacing both original tables",
      "No constraints of any kind"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Một `DataSet` hoạt động như một \"Cơ sở dữ liệu quan hệ thu nhỏ nằm trong bộ nhớ RAM (In-memory relational cache)\". Khi bạn thêm `new DataRelation(\"FK_Cat_Prod\", parentCol, childCol)` (mặc định tham số `createConstraints = true`), ADO.NET tự động sinh ra 2 ràng buộc:\n1. **`UniqueConstraint`** trên cột của bảng cha (`parentCol`) để đảm bảo giá trị khóa cha không trùng lặp.\n2. **`ForeignKeyConstraint`** trên cột của bảng con (`childCol`) để đảm bảo mọi dòng con đều tham chiếu khóa cha hợp lệ và quản lý quy tắc Cascade Update/Delete ngay trong RAM!\n✅ Giải thích đáp án đúng: Cặp **`UniqueConstraint` + `ForeignKeyConstraint`** là kiến thức chuẩn mực của ADO.NET `DataRelation`.\n⚠️ Mở rộng: Sau khi có `DataRelation`, từ một dòng cha `catRow` bạn có thể lấy ngay mảng các dòng sản phẩm con bằng `catRow.GetChildRows(\"FK_Cat_Prod\")`!",
    "bankId": "NET4-S007",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1610,
    "questionText": "What will be the output of the following C# code?\n\n```csharp\nint[] a = { 3, 1, 2, 5, 4 };\ndouble avg = a.Average();\n\nint[] b = { 1, -2, 3, 0, -4, 5 };\nvar posDoubled = b.Where(n => n > 0).Select(r => r * 2).OrderByDescending(r => r);\nConsole.WriteLine($\"{avg} | {string.Join(\" \", posDoubled)}\");\n```",
    "options": [
      "5 | 2 6 10",
      "3 | 10 6 2",
      "3 | 10 6 2 0",
      "DivideByZeroException"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc cốt lõi: Các toán tử chuỗi ống (pipeline) trong LINQ thực thi tuần tự dữ liệu chảy từ trái qua phải: `Where` (lọc dòng) → `Select` (biến đổi/chiếu từng phần tử) → `OrderByDescending` (sắp xếp giảm dần).\n✅ Giải thích từng bước chạy code:\n- Đoạn 1 (`CK#27`): Mảng `a = { 3, 1, 2, 5, 4 }` có tổng `3 + 1 + 2 + 5 + 4 = 15`, chia cho `5` phần tử được `avg = 15.0 / 5 = 3` (in ra `3`).\n- Đoạn 2 (`CK#32`): Trên `b = { 1, -2, 3, 0, -4, 5 }`:\n  1. `.Where(n => n > 0)` lọc giữ lại các số dương thực sự lớn hơn `0` (số `0` không thỏa `0 > 0`!): còn `{ 1, 3, 5 }`.\n  2. `.Select(r => r * 2)` nhân đôi từng phần tử thành các bội số của 2: `{ 2, 6, 10 }`.\n  3. `.OrderByDescending(r => r)` sắp xếp giảm dần thành: **`10 6 2`**.\n⚠️ Bẫy thường gặp: Đưa nhầm số `0` vào tập `n > 0` hoặc quên `OrderByDescending` là sắp giảm dần (từ lớn về nhỏ)!",
    "bankId": "NET4-S008",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1600,
    "questionText": "In older .NET Framework SqlClient versions requiring opt-in for BeginExecuteReader, which connection-string option enables asynchronous processing?",
    "options": [
      "BeginExecuteReader=true",
      "MultiThreadedAccess=true",
      "Asynchronous Processing=true",
      "AutoAsyncConnection=true"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\nAsynchronous Processing=true là yêu cầu của một số phiên bản SqlClient cũ trên .NET Framework khi dùng mẫu BeginExecuteReader/EndExecuteReader. Từ .NET Framework 4.5, thuộc tính này không còn bắt buộc cho luồng bất đồng bộ như trước; các API ExecuteReaderAsync hiện đại không cần bật tùy chọn cổ điển đó. Phải đọc câu hỏi theo phiên bản đã nêu.",
    "bankId": "NET4-S009",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1590,
    "questionText": "How do Select and SelectMany differ when projecting each classroom's Students list?",
    "options": [
      "SelectMany selects only the largest classroom.",
      "Select flattens; SelectMany creates three-dimensional arrays.",
      "SelectMany is not available in System.Linq.",
      "Select returns nested sequences; SelectMany flattens them into a student sequence."
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi:\n- **`Select` (Ánh xạ 1-đối-1)**: có `N` lớp học đầu vào thì trả về đúng `N` phần tử đầu ra — nếu mỗi phần tử đầu ra là một `List<Student>`, kết quả bị lồng 2 tầng `IEnumerable<List<Student>>` (muốn duyệt từng sinh viên phải dùng 2 vòng `foreach` lồng nhau).\n- **`SelectMany` (Ánh xạ 1-đối-nhiều & Làm phẳng / Flattening)**: trích tập con `c.Students` từ từng lớp rồi **trải phẳng (flatten)** nối tất cả lại thành một dãy đơn cấp **`IEnumerable<Student>`**! (Trong Query Syntax, việc viết **2 mệnh đề `from` liên tiếp** `from c in classes from s in c.Students select s` chính là biên dịch thành `SelectMany`!).\n✅ Giải thích đáp án đúng: `Select` giữ nguyên cấu trúc lồng `IEnumerable<List<Student>>`, còn `SelectMany` trải phẳng thành `IEnumerable<Student>`.\n⚠️ Liên hệ thực tế: Khi muốn lấy danh sách tất cả các sản phẩm đã mua trong mọi đơn hàng của một khách hàng, `orders.SelectMany(o => o.OrderItems)` giải quyết chỉ trong 1 dòng!",
    "bankId": "NET4-S010",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1580,
    "questionText": "How do DataSet.Clone() and Copy() differ?",
    "options": [
      "Clone copies the schema; Copy copies schema and data.",
      "Clone copies all data; Copy produces a schemaless object.",
      "Both return the original object reference.",
      "Copy returns only a string name."
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Câu hỏi phân biệt kinh điển xuất hiện dày đặc trong đề thi ADO.NET):\n- **`Clone()` = Schema ONLY (Empty tables)**: tạo một `DataSet` (hoặc `DataTable`) mới có y hệt cấu trúc bảng, tên cột, kiểu dữ liệu cột, khóa chính và `DataRelation`, nhưng **số dòng dữ liệu `Rows.Count == 0`**!\n- **`Copy()` = Schema + Data**: tạo bản sao sâu chứa **cả toàn bộ cấu trúc Schema LẪN toàn bộ các dòng dữ liệu (`DataRow`)** hiện có!\n✅ Giải thích đáp án đúng: Nhớ mẹo ngắn gọn: **`Clone` = Chỉ khung xương (Schema)**; **`Copy` = Cả khung xương lẫn thịt (Schema + Data)**.\n⚠️ Mở rộng liên quan: Nếu muốn chép thêm một dòng `DataRow` lẻ từ bảng A sang bảng B đã được `Clone()` sẵn cấu trúc, ta dùng phương thức **`tableB.ImportRow(rowFromA)`** (chứ không dùng `tableB.Rows.Add(rowFromA)` vì 1 đối tượng `DataRow` không thể thuộc 2 `DataTable` cùng lúc!).",
    "bankId": "NET4-S011",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1570,
    "questionText": "How should two commands share a local ADO.NET transaction?",
    "options": [
      "Begin a transaction without assigning it to either command.",
      "Begin a transaction, assign it to both commands, commit on success and roll back on failure.",
      "Roll back before executing and commit only in catch.",
      "SqlConnection does not support local transactions."
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc cốt lõi (Local Transaction đảm bảo tính ACID trong ADO.NET):\n1. Mở kết nối `conn.Open()` trước, sau đó bắt đầu giao dịch bằng **`SqlTransaction tran = conn.BeginTransaction();`**.\n2. **Bắt buộc gán tường minh `cmd.Transaction = tran;`** cho TẤT CẢ các `SqlCommand` chạy trên kết nối đó!\n3. Nếu toàn bộ thành công → gọi **`tran.Commit()`** xác nhận lưu vĩnh viễn; nếu có bất kỳ ngoại lệ nào vào `catch` → gọi **`tran.Rollback()`** khôi phục nguyên trạng.\n✅ Giải thích đáp án đúng: Nêu đầy đủ quy trình 4 bước và yêu cầu bắt buộc gán `cmd.Transaction = tran`.\n⚠️ Bẫy cực hay gặp khi code thật: Một khi `conn.BeginTransaction()` đã được gọi trên `conn`, nếu bạn quên gán `cmd1.Transaction = tran;` mà gọi ngay `cmd1.ExecuteNonQuery()`, ADO.NET sẽ **ném ngay ngoại lệ `InvalidOperationException`** (*\"ExecuteNonQuery requires the command to have a transaction when the connection assigned to the command is in a pending local transaction\"*)!",
    "bankId": "NET4-S012",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "hard",
    "difficultyRating": 1560,
    "questionText": "For students.GroupBy(s => s.FacultyId), assuming FacultyId is int, how is each group represented?",
    "options": [
      "An int count with all student details discarded",
      "A DELETE operation retaining one student per faculty",
      "IGrouping<int, Student>, with g.Key and enumerable group elements",
      "A JSON string requiring Substring"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Khác với `GROUP BY` trong SQL thuần (vốn thu gọn các dòng chi tiết lại chỉ còn khóa nhóm và các hàm tổng hợp `COUNT`/`SUM`), toán tử **`GroupBy`** của LINQ giữ cấu trúc phân cấp thông qua giao diện **`IGrouping<TKey, TElement>`** (kế thừa từ `IEnumerable<TElement>`!):\n- **`g.Key`**: trả về giá trị khóa của nhóm đó (ở đây là `FacultyId`).\n- **Bản thân `g`**: là tập hợp các phần tử `Student` thuộc nhóm `g.Key` đó — bạn vừa có thể tính `g.Count()`, `g.Max(s => s.Gpa)`, vừa có thể lặp `foreach (Student s in g)` (trên LINQ to Objects) để lấy từng sinh viên!\n✅ Giải thích đáp án đúng: Hiểu rõ `IGrouping<TKey, TElement>` với `.Key` và khả năng lặp `IEnumerable<TElement>` giúp bạn viết mọi truy vấn thống kê báo cáo trong .NET cực kỳ tự tin.\n⚠️ Lưu ý với EF Core (LINQ to Entities): Khi dịch `GroupBy` sang SQL trên EF Core, phần `Select` ngay sau `GroupBy` chỉ nên chiếu ra `g.Key` và các hàm tổng hợp SQL (`g.Count()`, `g.Sum(...)`, `g.Average(...)`, `g.Min(...)`, `g.Max(...)`) để EF dịch thành câu `SELECT FacultyId, COUNT(*) ... GROUP BY FacultyId` hợp lệ dưới SQL Server!",
    "bankId": "NET4-S013",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1430,
    "questionText": "Choose the correct one\n\n```csharp\nint[] numbers = { 5, 4, 11, 3, 9, 8, 6, 7, 2, 0 };\nvar nums = numbers.Skip(4);\nforeach (var n in nums)\n{\n    Console.Write(n + \" \");\n}\n```",
    "options": [
      "5 4 11 3 9 8",
      "5 4 11 3",
      "Another Answer",
      "9 8 6 7 2 0"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nNguồn nguyên văn: Đề thi cuối kỳ DUT 2025.pdf, trang 5, câu 12.\n\n💡 Kiến thức cốt lõi (Cặp toán tử phân trang chuẩn trong LINQ):\n- **`.Skip(count)`**: **bỏ qua `count` phần tử đầu tiên** của dãy và trả về tất cả các phần tử còn lại phía sau.\n- **`.Take(count)`**: **lấy tối đa `count` phần tử đầu tiên** tính từ đầu dãy hiện tại.\n- Công thức phân trang (Pagination) kinh điển cho trang `page` (tính từ 1) với kích thước `pageSize`: **`query.OrderBy(...).Skip((page - 1) * pageSize).Take(pageSize)`**!\n✅ Giải thích từng bước chạy code: Mảng `numbers` có 10 phần tử. `numbers.Skip(4)` bỏ qua 4 phần tử đầu tiên ở chỉ số `0, 1, 2, 3` (là `5, 4, 11, 3`), giữ lại phần còn lại từ chỉ số `4` đến hết là **`9 8 6 7 2 0`**.\n⚠️ Bẫy thường gặp: Nhầm `Skip(4)` (\"bỏ qua 4 phần tử đầu\") với \"xóa phần tử có giá trị bằng 4\" hoặc nhầm sang `Take(4)`!",
    "bankId": "NET4-S014",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 5,
      "questionNumber": "12"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1420,
    "questionText": "When is ParameterDirection.Input normally used?",
    "options": [
      "Only for INSERT, never SELECT, UPDATE or DELETE",
      "Only to receive a stored procedure's RETURN code",
      "Only when a physical keyboard supplies the value",
      "When sending a parameter value from the application to the database"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu đã chỉnh sửa từ Đề thi cuối kỳ DUT 2025.pdf, trang 10, câu 22. Các phương án mô tả cả định nghĩa và ví dụ có thể dùng Input; không có một tập đáp án duy nhất nếu thiếu bối cảnh. Câu bổ sung hỏi định nghĩa rõ ràng.\n\n💡 Kiến thức cốt lõi (4 hướng tham số `ParameterDirection` chuẩn trong ADO.NET):\n- **`ParameterDirection.Input` (mặc định)**: truyền dữ liệu một chiều **từ ứng dụng (Application) xuống Cơ sở dữ liệu (Database)** (dùng cho mọi câu lệnh `SELECT ... WHERE`, `INSERT`, `UPDATE`, `DELETE` lẫn tham số đầu vào của Stored Procedure!).\n- `ParameterDirection.Output`: nhận dữ liệu đầu ra từ tham số `OUTPUT` của Stored Procedure về ứng dụng.\n- `ParameterDirection.InputOutput`: truyền dữ liệu hai chiều cả đi lẫn về.\n- `ParameterDirection.ReturnValue`: hứng giá trị nguyên từ lệnh `RETURN` của Stored Procedure.\n✅ Giải thích đáp án đúng: Định nghĩa chuẩn của Microsoft cho `Input parameter` là **gửi dữ liệu từ ứng dụng xuống cơ sở dữ liệu**.\n⚠️ Bẫy câu chữ đề thi (`CK#22`): Các phương án nhiễu như *\"chỉ khi có mệnh đề WHERE\"*, *\"chỉ khi dùng cho lệnh INSERT\"*, hay *\"chỉ khi lấy từ user input\"* đều quá hẹp và sai bản chất (vì biến hệ thống như `DateTime.UtcNow` truyền xuống `UPDATE` vẫn là `Input parameter`!).",
    "bankId": "NET4-S015",
    "source": {
      "kind": "adapted",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 10,
      "questionNumber": "22",
      "note": "Các phương án mô tả cả định nghĩa và ví dụ có thể dùng Input; không có một tập đáp án duy nhất nếu thiếu bối cảnh. Câu bổ sung hỏi định nghĩa rõ ràng."
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1410,
    "questionText": "When using DataReader, what do you need to provide for the data, in the form of a\ndisplay, variable array, or another table?",
    "options": [
      "service",
      "constraint",
      "destination",
      "query"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nNguồn nguyên văn: Đề thi cuối kỳ DUT 2025.pdf, trang 17, câu 39.\n\n💡 Kiến thức cốt lõi: Khác với `DataSet`/`DataTable` (lưu giữ toàn bộ các dòng trong RAM), **`SqlDataReader`** là con trỏ luồng đọc **một chiều tiến tới, chỉ đọc (forward-only, read-only stream)** và mỗi thời điểm chỉ giữ duy nhất dòng hiện hành trong bộ đệm mạng — ngay khi gọi `reader.Read()` sang dòng kế tiếp, dòng trước đó đã trôi qua!\n✅ Giải thích đáp án đúng: Trong câu hỏi lý thuyết chuẩn ADO.NET (*\"When using DataReader, what do you need to provide for the data, in the form of a display, variable array, or another table?\"*), từ khóa chính xác là **`destination`** (nơi đích nhận dữ liệu như `List<Student>`, mảng, điều khiển hiển thị, hoặc `dataTable.Load(reader)`).\n⚠️ Đính chính dữ liệu cũ: Trong bộ JSON cũ (`CK#39`), đáp án từng bị điền sai thành `query` (câu `query` là thứ cung cấp cho `SqlCommand` để tạo ra `DataReader`, còn thứ cung cấp dưới dạng *\"display, variable array, or another table\"* để nhận dữ liệu từ `DataReader` chắc chắn là **`destination`**!).",
    "bankId": "NET4-S016",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 17,
      "questionNumber": "39"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1400,
    "questionText": "Which is not a SqlDataReader method?",
    "options": [
      "GetDataType()",
      "NextResult()",
      "GetName(int i)",
      "GetValue(int i)"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Các phương thức quan trọng của `SqlDataReader` / `IDataReader` cần nắm):\n- `Read()`: dịch chuyển sang dòng tiếp theo (`true` nếu còn dòng, `false` nếu hết).\n- `NextResult()`: chuyển sang bảng kết quả kế tiếp khi một `SqlCommand` chạy nhiều lệnh `SELECT` gộp (`SELECT * FROM Categories; SELECT * FROM Products;`).\n- `GetName(i)` ↔ `GetOrdinal(\"ColName\")`: đổi qua lại giữa chỉ số cột `i` và tên cột.\n- `GetValue(i)`, `GetInt32(i)`, `GetString(i)`, `IsDBNull(i)`: đọc giá trị cột và kiểm tra `NULL` SQL (`DBNull.Value`).\n- `GetDataTypeName(i)` (trả về tên kiểu SQL như `\"nvarchar\"`) và `GetFieldType(i)` (trả về kiểu `.NET Type` như `typeof(string)`).\n✅ Giải thích đáp án đúng: `SqlDataReader` **KHÔNG CÓ** phương thức tên là **`GetDataType`**!\n⚠️ Bẫy đọc giá trị `NULL` từ DB: Trước khi gọi `reader.GetString(i)` trên cột có thể `NULL`, luôn kiểm tra `reader.IsDBNull(i) ? null : reader.GetString(i)` để tránh ngoại lệ `SqlNullValueException`!",
    "bankId": "NET4-S017",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1390,
    "questionText": "What are the steps to create a DataTable programmatically?",
    "options": [
      "Instantiate a new DataTable and add DataColumn objects to the DataTable.Columns\ncollection",
      "Run the Data Source Configuration Wizard",
      "Instantiate a new DataSet object",
      "None of the above"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nNguồn nguyên văn: Đề thi cuối kỳ DUT 2025.pdf, trang 21, câu 52.\n\n💡 Kiến thức cốt lõi (Tạo `DataTable` bằng code C# chỉ trong 4 dòng trực quan):\n1. Tạo bảng: `DataTable dt = new DataTable(\"Students\");`\n2. Định nghĩa cột vào **`dt.Columns`**: `dt.Columns.Add(\"Id\", typeof(int)); dt.Columns.Add(\"Name\", typeof(string));` (hoặc `dt.Columns.Add(new DataColumn(...))`).\n3. Tạo dòng khớp schema bằng **`DataRow row = dt.NewRow();`** → gán `row[\"Id\"] = 1; row[\"Name\"] = \"Minh\";`.\n4. Đưa dòng vào bảng: **`dt.Rows.Add(row);`** (hoặc ngắn gọn `dt.Rows.Add(1, \"Minh\");`).\n✅ Giải thích đáp án đúng: Khởi tạo `new DataTable` và thêm các `DataColumn` vào tập hợp `DataTable.Columns` là đáp án chuẩn xác của câu `CK#52`.\n⚠️ Lưu ý: Không khởi tạo trực tiếp `new DataRow()` (constructor của `DataRow` là `protected internal`), mà luôn phải tạo dòng thông qua phương thức nhà máy **`dt.NewRow()`** của bảng chứa nó!",
    "bankId": "NET4-S018",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 21,
      "questionNumber": "52"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1380,
    "questionText": "How can an in-memory DataTable be filtered by Price > 500 and sorted by ProductName?",
    "options": [
      "Set SqlConnection.ConnectionTimeout to 500.",
      "Use a DataView with RowFilter and Sort.",
      "Call DataTable.Clear().",
      "Set SqlDataReader.RowFilter."
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: **`DataView`** là một khung nhìn tùy biến động (customizable bindable view) gắn trên một `DataTable` trong bộ nhớ, cực kỳ hữu hiệu cho giao diện WinForms:\n- **`dv.RowFilter`**: viết biểu thức lọc giống mệnh đề `WHERE` của SQL (ví dụ `\"Price > 500 AND CategoryId = 2\"`, `\"ProductName LIKE '%Laptop%'\"`).\n- **`dv.Sort`**: viết biểu thức sắp xếp giống mệnh đề `ORDER BY` của SQL (ví dụ `\"Price DESC, ProductName ASC\"`).\n✅ Giải thích đáp án đúng: Bạn có thể tạo nhiều `DataView` khác nhau trên cùng 1 `DataTable` (hoặc dùng ngay `dtProducts.DefaultView`) để hiển thị nhiều góc lọc/sắp xếp mà dữ liệu gốc trong `dtProducts` không hề bị xóa mất và không tốn một truy vấn mạng nào xuống DB!\n⚠️ Bẫy thường gặp: Viết nhầm tên thuộc tính lọc thành `dv.Filter` hay `dv.Where` — tên thuộc tính chuẩn trên `DataView` là **`RowFilter`**!",
    "bankId": "NET4-S019",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1370,
    "questionText": "What do Data Source, Initial Catalog and Integrated Security=True specify?",
    "options": [
      "Password, TCP port and disabled firewall",
      "Table name, row limit and source-code encryption",
      "SQL Server instance, database name and Windows authentication",
      "Excel-only settings unsupported by SqlConnection"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Giải mã chuẩn `SqlConnection.ConnectionString` — tổng hợp 3 câu hỏi nhỏ trong PDF ôn tập ADO.NET):\n- **`Data Source`** (từ đồng nghĩa: `Server`): địa chỉ máy chủ SQL Server (ví dụ `.\\SQLEXPRESS`, `(localdb)\\mssqllocaldb`, hoặc IP `192.168.1.10,1433`).\n- **`Initial Catalog`** (từ đồng nghĩa: `Database`): tên Database đích trên server đó (ví dụ `DUTQuizDB`).\n- **`Integrated Security=True`** (từ đồng nghĩa: `Trusted_Connection=True`): dùng **Windows Authentication**; nếu đặt `False` (SQL Server Authentication) thì truyền `User ID=sa;Password=...;`.\n✅ Giải thích đáp án đúng: Nắm rõ bộ ba này giúp bạn vừa trả lời đúng các câu trắc nghiệm ADO.NET vừa viết chuỗi kết nối cho EF Code First trong `appsettings.json` / `App.config` không bao giờ sai!\n⚠️ Lưu ý trên `Microsoft.Data.SqlClient` hiện đại (.NET 6/8+): Mặc định kết nối bật mã hóa TLS nên với SQL Server local tự ký chứng chỉ, ta thường thêm `TrustServerCertificate=True;` vào cuối chuỗi kết nối.",
    "bankId": "NET4-S020",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1360,
    "questionText": "What is the default SqlCommand.CommandTimeout?",
    "options": [
      "30 milliseconds",
      "60 minutes",
      "0 seconds with no limit",
      "30 seconds"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi:\n- **`SqlCommand.CommandTimeout`**: thời gian tối đa đợi một câu lệnh SQL thực thi trả kết quả, mặc định là **`30` giây** (tính bằng đơn vị **seconds**, không phải milliseconds!). Đặt `CommandTimeout = 0` có nghĩa là không giới hạn thời gian chờ (infinite wait — không khuyến khích trên production).\n- Lưu ý thêm: `SqlConnection.ConnectionTimeout` (thời gian tối đa đợi bắt tay mở kết nối `Open()`) cũng có mặc định là **`15` giây**.\n✅ Giải thích đáp án đúng: Mặc định của `CommandTimeout` trong ADO.NET là **`30` giây**.\n⚠️ Bẫy đơn vị đo: Khác với `WinForms.Timer.Interval` hay `Thread.Sleep` (dùng **mili-giây**), `CommandTimeout` và `ConnectionTimeout` trong ADO.NET luôn tính bằng **giây (seconds)**!",
    "bankId": "NET4-S021",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1350,
    "questionText": "Which command method retrieves the first column of the first row, such as SELECT COUNT(*)?",
    "options": [
      "ExecuteScalar(), returning object",
      "ExecuteNonQuery(), returning the count from SELECT",
      "ExecuteXmlReader(), because COUNT cannot return an integer",
      "Load every row into a DataSet first."
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: **`ExecuteScalar()`** được thiết kế chuyên biệt cho các truy vấn vô hướng (scalar queries) trả về 1 ô giá trị đơn lẻ (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`, hoặc `SELECT SCOPE_IDENTITY()` lấy ID vừa chèn), nhanh và nhẹ hơn rất nhiều so với việc dựng cả một `SqlDataReader` hay `DataTable`.\n✅ Giải thích đáp án đúng: `ExecuteScalar()` trả về kiểu **`object`** (ô đầu tiên của dòng đầu tiên; trả về `null` của C# nếu tập kết quả rỗng không có dòng nào, và trả về `DBNull.Value` nếu dòng đầu có giá trị SQL `NULL` như `SUM` trên tập rỗng!).\n⚠️ Bẫy cực kỳ phổ biến: Dùng `cmd.ExecuteNonQuery()` cho câu lệnh `SELECT COUNT(*)` — với câu lệnh `SELECT`, `ExecuteNonQuery()` **luôn trả về `-1`** chứ KHÔNG BAO GIỜ trả về kết quả của `COUNT(*)`!",
    "bankId": "NET4-S022",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1340,
    "questionText": "What does DataAdapter.Fill do if its connection was closed before the call?",
    "options": [
      "It always fails unless Open was called manually.",
      "It opens the connection and closes it again after filling.",
      "It opens the connection and permanently leaves it open.",
      "It creates only an empty table without contacting the database."
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Đây chính là lý do `DataAdapter` + `DataSet` được gọi là **Kiến trúc Ngắt kết nối (Disconnected Architecture)**! Phương thức `Fill()` (cũng như `Update()`) tự quản lý thông minh vòng đời kết nối:\n- Nếu `Connection` đang **Closed** → `DataAdapter` tự `Open()`, chuyển dữ liệu cực nhanh về RAM rồi **tự `Close()` ngay** để trả kết nối về Connection Pool.\n- Nếu bạn chủ động `conn.Open()` trước (ví dụ để `Fill` liên tiếp 3 bảng chung 1 lần mở kết nối) → `DataAdapter` thấy đang mở sẵn nên sau khi `Fill` xong sẽ giữ nguyên trạng thái mở cho bạn tự đóng.\n✅ Giải thích đáp án đúng: Ngược hẳn với `cmd.ExecuteReader()` (bắt buộc bạn phải tự `conn.Open()` trước và phải giữ mở suốt lúc đọc!), `DataAdapter.Fill()` tự mở và tự đóng khi kết nối ban đầu đang đóng.\n⚠️ Mẹo hay với `ExecuteReader`: Khi dùng `cmd.ExecuteReader(CommandBehavior.CloseConnection)`, ngay khi bên nhận gọi `reader.Close()`, kết nối `SqlConnection` đi kèm cũng sẽ tự động đóng theo!",
    "bankId": "NET4-S023",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1330,
    "questionText": "When can SqlCommandBuilder generate update commands automatically?",
    "options": [
      "For any ten-table JOIN without key information",
      "When compiling Designer.cs files into a database",
      "For a suitable single-table SELECT exposing a primary key or unique key",
      "When no connection string is available"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\nSqlCommandBuilder có thể sinh lệnh INSERT, UPDATE và DELETE cho một số SelectCommand truy vấn một bảng đơn, khi truy vấn trả đủ thông tin khóa chính hoặc cột duy nhất và các cột cần thiết. Nó không phải bộ sinh cập nhật tổng quát cho mọi JOIN. Nếu truy vấn phức tạp, cần cấu hình các command thủ công.",
    "bankId": "NET4-S024",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1320,
    "questionText": "Which clauses begin and end a LINQ query expression?",
    "options": [
      "select; where",
      "where; orderby",
      "join; return",
      "from; select or group"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc cốt lõi (Khác biệt thứ tự giữa LINQ Query Syntax và SQL):\n- Trong SQL truyền thống: viết `SELECT ...` ở đầu trước khi biết chọn từ bảng `FROM ...` nào.\n- Trong **C# LINQ Query Syntax**: Microsoft cố tình thiết kế bắt đầu bằng **`from <rangeVar> in <source>`** trước để trình biên dịch và **IntelliSense của Visual Studio** biết ngay kiểu phần tử của `rangeVar`, giúp gợi ý thuộc tính tự động ở các mệnh đề giữa (`let`, `where`, `join`, `orderby`), và kết thúc truy vấn bằng **`select`** hoặc **`group ... by ...`**!\n✅ Giải thích đáp án đúng: Luôn bắt đầu bằng **`from`** và kết thúc bằng **`select`** hoặc **`group`**.\n⚠️ Lưu ý: Khi biên dịch, trình biên dịch C# dịch toàn bộ Query Syntax sang các lời gọi Method Syntax (`.Where()`, `.OrderBy()`, `.Select()`, `.GroupBy()`) tương ứng.",
    "bankId": "NET4-S025",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1310,
    "questionText": "What does let do in a LINQ query expression?",
    "options": [
      "Introduces a range variable for a subexpression's value",
      "Deletes rejected elements from the source array",
      "Creates a physical SQL table",
      "Abbreviates LEFT OUTER JOIN"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Mệnh đề **`let`** trong LINQ Query Syntax cho phép định nghĩa một định danh trung gian gắn với kết quả của biểu thức (ví dụ `let lowerName = s.Name.ToLower()` hoặc `let total = order.Qty * order.UnitPrice`), tránh phải viết lặp lại công thức đó ở cả `where total > 1000`, `orderby total descending` lẫn `select new { order.Id, total }`!\n✅ Giải thích đáp án đúng: `let` lưu trữ kết quả biểu thức con vào biến phạm vi mới trong suốt phần còn lại của truy vấn.\n⚠️ Lưu ý hiệu năng nhỏ trên LINQ to Objects: Trong `from n in nums let avg = nums.Average()`, biểu thức `let` gắn theo từng phần tử `n` nên `nums.Average()` sẽ bị tính lại cho mỗi phần tử — trong code thực tế trên RAM, tính `double avg = nums.Average();` một lần bên ngoài truy vấn sẽ tối ưu `O(n)` thay vì `O(n^2)`!",
    "bankId": "NET4-S026",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1300,
    "questionText": "For an empty List<int>, what do Any(x => x > 0) and All(x => x > 0) return?",
    "options": [
      "Both throw InvalidOperationException.",
      "false and true",
      "true and false",
      "Both return the integer 0."
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Logic lượng từ trong LINQ & Tối ưu hiệu năng EF):\n- **`Any()`**: trả về `true` ngay khi tìm thấy **ít nhất 1 phần tử** thỏa điều kiện (ngắt mạch sớm — trong EF dịch thành `IF EXISTS (...)` cực nhanh, luôn dùng **`query.Any(...)` thay vì `query.Count(...) > 0`**!). Trên tập rỗng, không có phần tử nào nên `Any` trả về **`false`**.\n- **`All()`**: trả về `false` ngay khi gặp 1 phần tử vi phạm điều kiện; nếu duyệt hết không ai vi phạm thì trả về `true`. Do đó trên **tập hợp rỗng**, không có phản ví dụ nào vi phạm nên theo logic toán học (vacuous truth), **`emptyList.All(...)` trả về `true`**!\n✅ Giải thích đáp án đúng: Trên tập rỗng: `Any` → **`false`**, `All` → **`true`**.\n⚠️ Bẫy thực tế khi validate đơn hàng: Nếu bạn kiểm tra `if (order.Items.All(i => i.Qty > 0))` mà quên kiểm tra `order.Items.Any()`, một đơn hàng rỗng `0` sản phẩm vẫn lọt qua vì `.All(...)` trả về `true`!",
    "bankId": "NET4-S027",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1290,
    "questionText": "Which query sorts by Gpa descending, then Name ascending?",
    "options": [
      "students.OrderByDescending(s => s.Gpa).OrderBy(s => s.Name)",
      "students.ThenByDescending(s => s.Gpa).ThenBy(s => s.Name)",
      "students.OrderByDescending(s => s.Gpa).ThenBy(s => s.Name)",
      "students.SortDescending(s => s.Gpa, s => s.Name)"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc cốt lõi (Bẫy sắp xếp đa tiêu chí cực kỳ phổ biến trong LINQ):\n- Tiêu chí sắp xếp đầu tiên dùng **`OrderBy`** (tăng dần) hoặc **`OrderByDescending`** (giảm dần), trả về kiểu đặc biệt `IOrderedEnumerable<T>` / `IOrderedQueryable<T>`.\n- Từ tiêu chí phụ thứ hai trở đi **BẮT BUỘC phải dùng `ThenBy`** (tăng dần) hoặc **`ThenByDescending`** (giảm dần)!\n✅ Giải thích đáp án đúng: `OrderByDescending(s => s.Gpa).ThenBy(s => s.Name)` giữ nguyên thứ tự giảm dần của `Gpa` và chỉ phân xử tăng dần theo `Name` cho những sinh viên có cùng `Gpa` (trong SQL sinh ra `ORDER BY Gpa DESC, Name ASC`).\n⚠️ Sai lầm kinh điển: Nếu viết nối hai lần `.OrderByDescending(s => s.Gpa).OrderBy(s => s.Name)`, lời gọi `.OrderBy(s => s.Name)` sau sẽ **tái sắp xếp lại toàn bộ danh sách từ đầu chỉ theo `Name`**, làm hỏng hoàn toàn thứ tự `Gpa`!",
    "bankId": "NET4-S028",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1280,
    "questionText": "With connection pooling enabled, what normally happens when a SqlConnection is closed or disposed?",
    "options": [
      "The SQL Server service is stopped.",
      "Pooling works only if connections are never closed.",
      "All databases and credentials share one physical connection.",
      "The physical connection is returned to its pool for reuse."
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Việc thiết lập một kết nối vật lý mới tới SQL Server (bắt tay TCP, thương lượng TLS, xác thực đăng nhập) rất tốn thời gian. Với **Connection Pooling** (mặc định `Pooling=true`), ADO.NET duy trì một hồ các kết nối vật lý theo từng chuỗi kết nối khớp chính xác (`exact ConnectionString match`).\n✅ Giải thích đáp án đúng: Khi bạn gọi `conn.Close()` hoặc kết thúc khối `using`, kết nối logic ở tầng C# đóng lại và **trả kết nối vật lý về Pool** để request kế tiếp lấy ra dùng ngay trong vài micro-giây! Đó là nguyên tắc vàng của ADO.NET: **\"Open as late as possible, Close/Dispose as early as possible\"**.\n⚠️ Bẫy nghiêm trọng: Nếu quên đóng `SqlConnection` (không dùng `using` và không gọi `Close()`), các kết nối bị rò rỉ không trả về Pool cho tới khi chạm ngưỡng `Max Pool Size` (mặc định `100`), gây sập ứng dụng với lỗi `Timeout expired. The timeout period elapsed prior to obtaining a connection from the pool`!",
    "bankId": "NET4-S029",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1270,
    "questionText": "What does students.Select(s => new { s.Id, StudentName = s.Name }) create?",
    "options": [
      "Anonymous-type objects with read-only properties and value-based equality",
      "Objects whose properties can always be reassigned",
      "Unchecked dynamic objects",
      "A named public type called AnonymousType"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: **Anonymous Types (`new { Prop1 = ..., Prop2 = ... }`)** ra đời cùng LINQ trong C# 3.0 để hứng các cột dữ liệu chọn lọc (projection) mà không phải tạo hàng chục lớp DTO dùng 1 lần:\n- Vẫn là **kiểu tĩnh mạnh 100%** (có đầy đủ IntelliSense lúc gõ dấu chấm!) và phải hứng bằng biến cục bộ **`var`**.\n- Mọi thuộc tính của Anonymous Type trong C# đều là **Read-only (`get`-only / immutable)** — nếu viết `item.StudentName = \"ABC\";` sẽ báo lỗi biên dịch!\n- Tự động override `Equals()`, `GetHashCode()` theo giá trị các thuộc tính (rất tiện khi dùng làm khóa ghép nhiều cột trong LINQ `GroupBy(x => new { x.Year, x.Month })` hoặc `Join`!).\n✅ Giải thích đáp án đúng: Mô tả đầy đủ tính bất biến `read-only` và cơ chế so sánh theo giá trị của Anonymous Type.\n⚠️ Liên hệ với ASP.NET MVC: Vì Anonymous Type mang phạm vi `internal` không đặt tên tường minh để truyền qua `@model` của Razor View được, khi cần truyền dữ liệu nhiều bảng sang View trong MVC bạn nên chiếu sang một lớp **ViewModel** tường minh (`Select(s => new StudentListViewModel { ... })`)!",
    "bankId": "NET4-S030",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1260,
    "questionText": "What represents a database NULL returned through DataRow or SqlDataReader.GetValue?",
    "options": [
      "The string \"NULL\"",
      "DBNull.Value",
      "The integer -9999",
      "Always a C# null reference"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Cạm bẫy kinh điển của ADO.NET thuần so với EF): Trong ADO.NET (`DataRow`, `SqlDataReader`, `SqlParameter`), giá trị `NULL` của cơ sở dữ liệu quan hệ được biểu diễn bằng đối tượng Singleton **`System.DBNull.Value`** chứ KHÔNG phải `null` của C#!\n✅ Giải thích đáp án đúng:\n- Khi đọc từ DB: kiểm tra bằng **`reader.IsDBNull(i)`**, **`row.IsNull(\"Phone\")`** hoặc `val == DBNull.Value` (nếu chỉ kiểm tra `row[\"Phone\"] == null` sẽ trả về `false` rồi dòng sau ép `(string)row[\"Phone\"]` sẽ nổ `InvalidCastException: Unable to cast object of type 'System.DBNull' to type 'System.String'`!).\n- Khi truyền tham số `NULL` xuống `SqlParameter`: cũng phải gán `param.Value = (object)phone ?? DBNull.Value;` (nếu gán `param.Value = null`, ADO.NET tưởng bạn quên truyền tham số và báo lỗi thiếu `@Phone`!).\n⚠️ So sánh với Entity Framework: Lên tới Entity Framework, ORM đã tự động ánh xạ `DBNull.Value` sang `null` của C# (`string?`, `int?`) giúp lập trình viên không còn phải lo xử lý `DBNull.Value` thủ công nữa!",
    "bankId": "NET4-S031",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "medium",
    "difficultyRating": 1250,
    "questionText": "Which LINQ query performs an inner join on department identifiers?",
    "options": [
      "from d in departments inner join e in employees where d.Id == e.DepartmentId select d, e",
      "select d.Name, e.FullName from departments d join employees e on d.Id = e.DepartmentId",
      "from d in departments join e in employees on d.Id equals e.DepartmentId select new { d.Name, EmpName = e.FullName }",
      "from d in departments merge e in employees by d.Id == e.DepartmentId"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Quy tắc cốt lõi (Bẫy cú pháp `join` của LINQ Query Syntax): Trong mệnh đề `join ... in ... on <leftKey> equals <rightKey>`, C# **BẮT BUỘC dùng từ khóa ngữ cảnh `equals`** chứ tuyệt đối KHÔNG cho phép viết toán tử `==` hay `=`; đồng thời vế trái của `equals` phải thuộc nguồn ngoài (`d.Id`) và vế phải phải thuộc nguồn mới nối vào (`e.DepartmentId`)!\n✅ Giải thích đáp án đúng: `from d in departments join e in employees on d.Id equals e.DepartmentId select ...` là cú pháp chuẩn duy nhất.\n⚠️ Mở rộng cho `LEFT OUTER JOIN` trong LINQ: Nếu cần Left Join bằng Query Syntax, ta dùng `join e in employees on d.Id equals e.DepartmentId into empGroup from subEmp in empGroup.DefaultIfEmpty() select ...`!",
    "bankId": "NET4-S032",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1150,
    "questionText": "Which ado.net class provide disconnected environment?",
    "options": [
      "Command",
      "DataSet",
      "DataReader",
      "None of the above"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nNguồn nguyên văn: Đề thi cuối kỳ DUT 2025.pdf, trang 7, câu 16.\n\n💡 Kiến thức cốt lõi (Hai trụ cột kiến trúc của ADO.NET):\n1. **Connected Architecture (Kiến trúc Kết nối)**: `Connection`, `Command`, `DataReader`, `Transaction` — làm việc trực tuyến khi kết nối đang mở.\n2. **Disconnected Architecture (Kiến trúc Ngắt kết nối)**: **`DataSet`** (cùng các `DataTable` bên trong), dùng `DataAdapter` làm cầu nối nạp/cập nhật — làm việc hoàn toàn ngoại tuyến trong RAM sau khi kết nối đã đóng!\n✅ Giải thích đáp án đúng: `DataSet` hỗ trợ **Disconnected architecture** (câu hỏi xuất hiện tới 2 lần dưới hai cách hỏi xuôi - ngược trong đề cuối kỳ DUT `CK#16` và `CK#49`!).\n⚠️ Đặc điểm thêm của `DataSet`: `DataSet` nằm trong `System.Data`, hoàn toàn độc lập với hệ quản trị CSDL (không có tiền tố `Sql` hay `OleDb` — dữ liệu bên trong có thể nạp từ SQL Server, Oracle, MySQL hay file XML).",
    "bankId": "NET4-S033",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 7,
      "questionNumber": "16"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1140,
    "questionText": "Which method do you invoke on the SqlDataAdapter control to load your generated\ndataset with data?",
    "options": [
      "DataList",
      "DataBind",
      "Load()",
      "Fill()"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nNguồn nguyên văn: Đề thi cuối kỳ DUT 2025.pdf, trang 18, câu 41.\n\n💡 Kiến thức cốt lõi: Đối tượng `SqlDataAdapter` có đúng một cặp phương thức đối xứng hai chiều cần nhớ:\n- **`adapter.Fill(dataSet)`** (hoặc `adapter.Fill(dataTable)`): kéo dữ liệu **từ Database → nạp vào `DataSet` / `DataTable`**.\n- **`adapter.Update(dataSet)`** (hoặc `adapter.Update(dataTable)`): đẩy các thay đổi (`Added`, `Modified`, `Deleted`) **từ `DataSet` / `DataTable` → cập nhật xuống Database**.\n✅ Giải thích đáp án đúng: Nạp dữ liệu vào `DataSet` bằng `SqlDataAdapter` là phương thức **`Fill()`**.\n⚠️ Phân biệt tránh nhầm: `DataTable` có phương thức `dt.Load(dataReader)` (nhận một `IDataReader`), còn trên **`SqlDataAdapter`** thì phương thức nạp dữ liệu luôn là **`Fill()`**!",
    "bankId": "NET4-S034",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 18,
      "questionNumber": "41"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1130,
    "questionText": "Which SqlCommand method executes INSERT, UPDATE, DELETE or DDL without returning a result set?",
    "options": [
      "ExecuteUpdateQuery()",
      "UpdateWithoutQuery()",
      "ExecuteWithoutQuery()",
      "ExecuteNonQuery()"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu đã chỉnh sửa từ Đề thi cuối kỳ DUT 2025.pdf, trang 19, câu 45. Nguồn in ExecuteNoneQuery() thay vì ExecuteNonQuery(); không có phương án đúng về tên API.\n\n💡 Kiến thức cốt lõi: Trong ADO.NET, mọi câu lệnh thay đổi dữ liệu (`INSERT`, `UPDATE`, `DELETE`) và câu lệnh định nghĩa cấu trúc (`CREATE TABLE`, `ALTER TABLE`) đều được gọi chung là \"Non-Query statements\" (không phải truy vấn `SELECT` lấy bảng kết quả) và thực thi qua **`cmd.ExecuteNonQuery()`**.\n✅ Giải thích đáp án đúng: Tên chuẩn trong thư viện .NET là **`ExecuteNonQuery()`** (trả về kiểu `int` là số dòng bị ảnh hưởng; trả về `-1` đối với lệnh DDL hoặc khi bật `SET NOCOUNT ON`).\n⚠️ Lưu ý nhỏ khi đi thi giấy/máy ở trường: Trong đề cuối kỳ cũ `CK#45`, người gõ đề từng gõ dư chữ `e` thành `ExecuteNoneQuery()` ở phương án đúng trong khi 3 phương án nhiễu là `UpdateWithoutQuery`, `ExecuteUpdateQuery`, `ExecuteWithoutQuery` — nếu gặp đúng câu đó thì nhận diện ngay từ khóa `ExecuteNonQuery`!",
    "bankId": "NET4-S035",
    "source": {
      "kind": "adapted",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 19,
      "questionNumber": "45",
      "note": "Nguồn in ExecuteNoneQuery() thay vì ExecuteNonQuery(); không có phương án đúng về tên API."
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1120,
    "questionText": "What are the Command Object Methods?",
    "options": [
      "ExecuteReader",
      "ExecuteNonQuery",
      "All of the above",
      "ExecuteScalar"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nNguồn nguyên văn: Đề thi cuối kỳ DUT 2025.pdf, trang 17, câu 40.\n\n💡 Kiến thức cốt lõi: Ba phương thức trụ cột của mọi lớp `DbCommand` (`SqlCommand`, `NpgsqlCommand`, `SqliteCommand`...) là:\n1. **`ExecuteReader()`** → trả về `DataReader` đọc luồng nhiều dòng kết quả.\n2. **`ExecuteNonQuery()`** → trả về `int` số dòng bị tác động bởi `INSERT` / `UPDATE` / `DELETE`.\n3. **`ExecuteScalar()`** → trả về `object` giá trị đơn ở dòng 1 cột 1.\n✅ Giải thích đáp án đúng: Khi đề hỏi *\"What are the Command Object Methods? A. ExecuteReader, B. ExecuteNonQuery, C. All of the above, D. ExecuteScalar\"*, đáp án là **Cả 3 phương thức trên (`All of the above`)**.\n⚠️ Ghi nhớ hiện đại: Trong lập trình bất đồng bộ `async/await`, cả ba đều có phiên bản tương ứng là `ExecuteReaderAsync()`, `ExecuteNonQueryAsync()` và `ExecuteScalarAsync()`.",
    "bankId": "NET4-S036",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 17,
      "questionNumber": "40"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1110,
    "questionText": "What are the three main objects of DataSet?",
    "options": [
      "DataReader, DataAdapter, and Command",
      "DataTable, DataColumn, and type",
      "DataTable, DataRelation, and DataAdapter",
      "DataTable, DataColumn, and DataRelation"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nNguồn nguyên văn: Đề thi cuối kỳ DUT 2025.pdf, trang 18, câu 42.\n\n💡 Kiến thức cốt lõi: Bên trong đối tượng **`DataSet`** hoàn toàn KHÔNG chứa `Connection`, `Command`, `DataReader` hay `DataAdapter`! Cấu trúc phân cấp bên trong `DataSet` chỉ gồm:\n- Tập hợp các bảng **`Tables` (`DataTable`)** — mỗi `DataTable` lại chứa các **`DataColumn`** (định nghĩa cột), **`DataRow`** (dòng dữ liệu) và `Constraint`.\n- Tập hợp các mối quan hệ giữa các bảng **`Relations` (`DataRelation`)**.\n✅ Giải thích đáp án đúng: Tổ hợp **`DataTable, DataColumn, and DataRelation`** là đáp án chính xác của câu `CK#42` trong đề thi cuối kỳ DUT.\n⚠️ Bẫy loại trừ nhanh: Hễ phương án nào nhét `DataAdapter`, `DataReader` hoặc `Command` vào làm thành phần con của `DataSet` thì loại ngay lập tức!",
    "bankId": "NET4-S037",
    "questionType": "single_choice",
    "correctAnswers": null,
    "source": {
      "kind": "original",
      "document": "Đề thi cuối kỳ DUT 2025.pdf",
      "page": 18,
      "questionNumber": "42"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1105,
    "questionText": "Which namespace contains DataSet, DataTable, DataView and CommandType?",
    "options": [
      "System.Data",
      "System.Drawing",
      "System.Security",
      "System.Diagnostics"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Hệ phân cấp Namespace của ADO.NET):\n- **`System.Data`**: chứa các lớp lõi độc lập nguồn dữ liệu (`DataSet`, `DataTable`, `DataRow`, `DataColumn`, `DataView`, `CommandType`, `ConnectionState`, `ParameterDirection`).\n- **`System.Data.SqlClient`** (hoặc gói NuGet hiện đại **`Microsoft.Data.SqlClient`**): Data Provider tối ưu riêng cho **Microsoft SQL Server** (`SqlConnection`, `SqlCommand`, `SqlDataReader`, `SqlDataAdapter`).\n- `System.Data.OleDb` / `System.Data.Odbc`: Data Provider cho nguồn OLE DB / ODBC tổng quát.\n✅ Giải thích đáp án đúng: Các lớp `DataSet` và `DataTable` nằm trực tiếp trong **`System.Data`**.\n⚠️ Mẹo nhớ nhanh: Không có tiền tố `Sql` (`DataSet`, `DataTable`) → `System.Data`; có tiền tố `Sql` (`SqlConnection`, `SqlCommand`) → `System.Data.SqlClient` / `Microsoft.Data.SqlClient`!",
    "bankId": "NET4-S038",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1100,
    "questionText": "Which CommandType invokes a stored procedure?",
    "options": [
      "CommandType.Text",
      "CommandType.StoredProcedure",
      "CommandType.TableDirect",
      "null"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Kiểu liệt kê `System.Data.CommandType` có 3 giá trị:\n- `CommandType.Text` (mặc định): `CommandText` là câu lệnh SQL (`\"SELECT * FROM ...\"`).\n- **`CommandType.StoredProcedure`**: `CommandText` chỉ ghi đúng **tên Stored Procedure** (`\"sp_GetStudentsByFaculty\"`), sau đó truyền các tham số qua `cmd.Parameters.Add(...)`.\n- `CommandType.TableDirect`: đọc toàn bộ bảng theo tên (không hỗ trợ trên `SqlClient`).\n✅ Giải thích đáp án đúng: Gọi Stored Procedure bắt buộc đặt **`CommandType.StoredProcedure`**.\n⚠️ Lỗi thực hành thường gặp: Gán `cmd.CommandText = \"sp_GetStudentsByFaculty\"` và thêm `cmd.Parameters` nhưng **quên đổi `cmd.CommandType = CommandType.StoredProcedure`** khiến SQL Server tưởng `\"sp_GetStudentsByFaculty\"` là câu T-SQL không khai báo tham số!",
    "bankId": "NET4-S039",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1095,
    "questionText": "Which call advances a SqlDataReader to the next record?",
    "options": [
      "reader.Open()",
      "reader.Fill()",
      "reader.Read()",
      "reader.MovePrevious()"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Khi `ExecuteReader()` vừa trả về `SqlDataReader`, vị trí con trỏ mặc định đang đứng **ở phía TRƯỚC dòng đầu tiên**! Bạn **bắt buộc phải gọi `reader.Read()`** ít nhất 1 lần để dịch con trỏ vào dòng đầu tiên (`Read()` trả về `true` nếu có dòng để đọc và `false` khi đã đi qua hết dòng cuối cùng).\n✅ Giải thích đáp án đúng: Mẫu chuẩn mực là `while (reader.Read()) { ... }` (hoặc `if (reader.Read())` khi chỉ lấy 1 dòng theo ID).\n⚠️ Bẫy thường gặp: Vừa gọi `var reader = cmd.ExecuteReader();` xong đã đọc ngay `reader[\"Name\"]` mà **chưa gọi `reader.Read()`** sẽ bị ném ngay ngoại lệ `InvalidOperationException: Invalid attempt to read when no data is present`! Và nhớ `DataReader` chỉ đi tiến 1 chiều, tuyệt đối không có `MovePrevious()`!",
    "bankId": "NET4-S040",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1090,
    "questionText": "Which SqlDataReader property indicates whether a result set has rows?",
    "options": [
      "Rows.Count",
      "IsEmpty",
      "Length",
      "HasRows"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Vì `SqlDataReader` là luồng đọc tuần tự trên mạng chưa tải hết toàn bộ bảng về RAM, nó **KHÔNG THỂ biết trước tổng số dòng** (nên không hề có thuộc tính `Count` hay `Rows.Count`!), nhưng nó biết ngay trong gói tin đầu tiên có dòng nào không thông qua thuộc tính **`reader.HasRows`** (`true`/`false`), cùng số lượng cột qua **`reader.FieldCount`**.\n✅ Giải thích đáp án đúng: Kiểm tra `SqlDataReader` có dữ liệu hay rỗng dùng **`reader.HasRows`**.\n⚠️ Bẫy rất hay ra thi: Nếu đề hỏi làm sao lấy tổng số dòng từ `SqlDataReader` mà không duyệt hết `while (reader.Read())`, câu trả lời là **không có thuộc tính sẵn** (phải đếm lúc lặp `Read()` hoặc chạy `SELECT COUNT(*)` bằng `ExecuteScalar()`)!",
    "bankId": "NET4-S041",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1085,
    "questionText": "What does LINQ stand for?",
    "options": [
      "Language Integrated Query",
      "Local Internet Network Queue",
      "Linear Indexing Numeric Quantifier",
      "Linked Interface Native Quickload"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: **LINQ (Language Integrated Query)** tích hợp cú pháp truy vấn thống nhất, an toàn kiểu ngay bên trong ngôn ngữ C# để truy vấn mọi nguồn dữ liệu khác nhau: tập hợp trong bộ nhớ (**LINQ to Objects**), cơ sở dữ liệu qua ORM (**LINQ to Entities**), tài liệu XML (**LINQ to XML**) hay `DataTable` (**LINQ to DataSet**).\n✅ Giải thích đáp án đúng: `LINQ` = **Language Integrated Query**.\n⚠️ Lưu ý: Để sử dụng các phương thức mở rộng của LINQ (`.Where()`, `.Select()`, `.ToList()`, `.FirstOrDefault()`...), tệp mã nguồn cần khai báo không gian tên **`using System.Linq;`**.",
    "bankId": "NET4-S042",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1080,
    "questionText": "Which namespace provides standard LINQ extension methods?",
    "options": [
      "System.Drawing",
      "System.Linq",
      "System.Reflection",
      "System.Media"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Toàn bộ các lớp tĩnh chứa Extension Methods của LINQ (`System.Linq.Enumerable` cho `IEnumerable<T>` và `System.Linq.Queryable` cho `IQueryable<T>`) đều nằm trong namespace **`System.Linq`**.\n✅ Giải thích đáp án đúng: Khai báo **`using System.Linq;`** ở đầu tệp `.cs` kích hoạt toàn bộ bộ toán tử LINQ.\n⚠️ Bẫy đọc code trong phòng thi: Nếu một đoạn code trên đề thi viết đầy đủ từ dòng đầu tiên `using System;` mà cố tình **thiếu `using System.Linq;`** (trong môi trường .NET Framework truyền thống không có Implicit Usings) rồi gọi `nums.Where(...)` hoặc `nums.Average()`, trình biên dịch sẽ báo lỗi thiếu định nghĩa hàm mở rộng; tuy nhiên trong đa số đề thi DUT, nếu đề chỉ trích từ `class Program` hoặc ghi chú đã `using` đầy đủ thì ta tính kết quả chạy bình thường!",
    "bankId": "NET4-S043",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1075,
    "questionText": "Which methods filter and project a sequence, respectively?",
    "options": [
      "Filter and Map",
      "Find and Convert",
      "Where and Select",
      "Skip and Take"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Ánh xạ dễ nhớ giữa C# LINQ và JavaScript/SQL cho sinh viên học cả Web lẫn .NET):\n- Lọc theo điều kiện (`SQL WHERE` / JS `array.filter`): trong C# LINQ là **`.Where(x => ...)`**.\n- Chiếu / biến đổi từng phần tử (`SQL SELECT` / JS `array.map`): trong C# LINQ là **`.Select(x => ...)`**.\n- Gộp tích lũy (JS `array.reduce`): trong C# LINQ là **`.Aggregate(...)`** (hoặc chuyên biệt `.Sum()`, `.Count()`, `.Max()`, `.Min()`, `.Average()`).\n✅ Giải thích đáp án đúng: Cặp nền tảng nhất của LINQ là **`.Where(...)`** và **`.Select(...)`**.\n⚠️ Bẫy cho bạn nào code React/JS nhiều: Đừng viết `list.Filter(...)` hay `list.Map(...)` trong bài thi C# — C# LINQ luôn dùng `.Where(...)` và `.Select(...)`!",
    "bankId": "NET4-S044",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1070,
    "questionText": "Which LINQ method removes duplicate values?",
    "options": [
      "Unique()",
      "Reverse()",
      "Concat()",
      "Distinct()"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: **`query.Distinct()`** trả về tập các phần tử không trùng lặp (ví dụ `new[] { 1, 2, 2, 3, 1 }.Distinct()` cho ra `{ 1, 2, 3 }`, và trong EF dịch thẳng sang `SELECT DISTINCT` dưới SQL Server; từ .NET 6+ còn có thêm `.DistinctBy(x => x.Email)` cực tiện trên bộ nhớ!).\n✅ Giải thích đáp án đúng: Khử phần tử trùng lặp trong LINQ là **`.Distinct()`**.\n⚠️ Phân biệt các hàm tập hợp khác trong LINQ: `.Union(other)` = hợp 2 tập **có khử trùng**; `.Concat(other)` = nối đuôi 2 tập **giữ nguyên phần tử trùng** (tương đương `UNION ALL` trong SQL); `.Intersect(other)` = phần giao; `.Except(other)` = phần hiệu!",
    "bankId": "NET4-S045",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1065,
    "questionText": "Which LINQ method takes at most the first five elements?",
    "options": [
      "Take(5)",
      "Skip(5)",
      "Top(5)",
      "Limit(5)"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Trong LINQ (cả LINQ to Objects lẫn Entity Framework), phương thức **`.Take(n)`** lấy tối đa `n` phần tử đầu tiên từ nguồn dữ liệu (và nếu nguồn chỉ có 3 phần tử mà gọi `.Take(5)`, nó trả về an toàn cả 3 phần tử mà không hề ném lỗi vượt biên!).\n✅ Giải thích đáp án đúng: Lấy `5` phần tử đầu tiên dùng **`.Take(5)`** (EF tự dịch sang `SELECT TOP(@__p_0)` trên SQL Server).\n⚠️ Bẫy thường gặp: C# LINQ không có hàm `.Top(5)` hay `.Limit(5)`!",
    "bankId": "NET4-S046",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1060,
    "questionText": "Which method executes an IEnumerable<Student> query and materializes a List<Student>?",
    "options": [
      "AsQueryable()",
      "ToList()",
      "Where(x => true)",
      "ToString()"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\nToList duyệt truy vấn IEnumerable<Student> ngay và đưa kết quả vào List<Student>. AsQueryable hoặc Where vẫn chỉ xây dựng/bọc truy vấn. ToListAsync của EF Core cần IQueryable có nhà cung cấp bất đồng bộ phù hợp, không thể gọi tùy ý trên mọi IEnumerable thông thường.",
    "bankId": "NET4-S047",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1055,
    "questionText": "Which SqlConnection property reports ConnectionState.Open or Closed?",
    "options": [
      "Status",
      "IsAlive",
      "State",
      "HasRows"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Mọi đối tượng kết nối kế thừa `DbConnection` (`SqlConnection`) đều cung cấp thuộc tính chỉ đọc **`conn.State`** thuộc kiểu enum `System.Data.ConnectionState` (`Closed`, `Open`, `Connecting`, `Executing`, `Fetching`, `Broken`).\n✅ Giải thích đáp án đúng: Kiểm tra kết nối đang mở hay đóng qua `if (conn.State == ConnectionState.Closed) conn.Open();`.\n⚠️ Mẹo nhỏ: Khi bọc `SqlConnection` trong khối `using (var conn = new SqlConnection(connStr)) { conn.Open(); ... }`, bạn không cần viết tay `if (conn.State == ConnectionState.Open) conn.Close();` ở cuối nữa vì `Dispose()` đã tự động xử lý an toàn 100%.",
    "bankId": "NET4-S048",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1050,
    "questionText": "Which provider can access an Access database through OLE DB?",
    "options": [
      "SqlClient",
      "System.Windows.Forms",
      "System.Drawing",
      "System.Data.OleDb"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi (Các Data Providers chuẩn trong kiến trúc ADO.NET):\n- **`SqlClient`**: dành riêng và nhanh nhất cho **Microsoft SQL Server** (giao tiếp thẳng giao thức TDS không qua tầng trung gian).\n- **`OleDb` (`System.Data.OleDb`)**: kết nối các nguồn có OLE DB Provider như **MS Access (`Microsoft.ACE.OLEDB.12.0`)**, Excel...\n- **`Odbc` (`System.Data.Odbc`)**: kết nối mọi nguồn có ODBC Driver đa nền tảng.\n- Các provider bên thứ ba chuyên biệt: `Npgsql` (PostgreSQL), `MySqlConnector` (MySQL), `Oracle.ManagedDataAccess` (Oracle), `Microsoft.Data.Sqlite` (SQLite).\n✅ Giải thích đáp án đúng: Làm việc với nguồn OLE DB / MS Access dùng **`System.Data.OleDb`**.\n⚠️ Điểm hay của kiến trúc ADO.NET: Tất cả các Provider này đều cùng cài đặt bộ giao diện/lớp cơ sở chung trong `System.Data.Common` (`DbConnection`, `DbCommand`, `DbDataReader`, `DbDataAdapter`) nên cách viết code hầu như giống hệt nhau!",
    "bankId": "NET4-S049",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1045,
    "questionText": "Which method removes all DataTable rows while retaining its schema?",
    "options": [
      "Clear()",
      "Dispose() followed by setting the variable to null",
      "Columns.Clear()",
      "Application.Exit()"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Phương thức **`dataTable.Clear()`** (hoặc `dataSet.Clear()`) xóa toàn bộ các đối tượng `DataRow` đang nằm trong bộ nhớ RAM của bảng đó (`Rows.Count` trở về `0`), trong khi giữ nguyên vẹn 100% cấu trúc `Columns`, `Constraints` và `Relations`.\n✅ Giải thích đáp án đúng: Rất thường dùng trước khi gọi lại `dataAdapter.Fill(dataTable)` để làm mới bảng trên giao diện (nếu không gọi `dataTable.Clear()` trước khi gọi lại `Fill(dataTable)` trên bảng không khai báo Primary Key, `Fill` sẽ nối chồng làm nhân đôi các dòng cũ!).\n⚠️ Lưu ý quan trọng: `dataTable.Clear()` chỉ xóa dữ liệu đệm trên RAM, nó **KHÔNG đánh dấu `DataRowState.Deleted`** nên gọi `adapter.Update(dataTable)` sau `Clear()` sẽ không xóa dữ liệu thật dưới SQL Server (khác hẳn với việc duyệt gọi `row.Delete()`!).",
    "bankId": "NET4-S050",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1040,
    "questionText": "Which LINQ methods compute sum, average, maximum, minimum and count?",
    "options": [
      "Total, Mean, Highest, Lowest and Length",
      "Sum, Average, Max, Min and Count",
      "AddAll, Mid, TopValue, BottomValue and Size",
      "Plus, Avg, Maximum, Minimum and NumberOf"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: 5 toán tử tổng hợp (Aggregation Operators) chuẩn của LINQ (kích hoạt **Immediate Execution**) có tên rất rõ ràng:\n- **`.Count()`** (kiểu `int`) / **`.LongCount()`** (kiểu `long`)\n- **`.Sum()`**\n- **`.Average()`** (chú ý trong C# LINQ viết đầy đủ chữ **`Average`**, không viết tắt `Avg` như SQL!)\n- **`.Min()`** và **`.Max()`**\n✅ Giải thích đáp án đúng: `.Sum()`, `.Average()`, `.Max()`, `.Min()`, `.Count()` (tất cả đều nhận được biểu thức Lambda chọn thuộc tính, ví dụ `products.Sum(p => p.Price * p.Stock)`).\n⚠️ Bẫy trên tập hợp rỗng: Gọi `.Average()`, `.Min()`, hoặc `.Max()` trên một tập hợp rỗng của kiểu giá trị non-nullable (`new int[0].Max()`) sẽ ném `InvalidOperationException: Sequence contains no elements` (trong khi `.Sum()` và `.Count()` trên tập rỗng vẫn trả về `0` an toàn!).",
    "bankId": "NET4-S051",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "difficulty": "easy",
    "difficultyRating": 1035,
    "questionText": "Which expression accesses the FullName column of an ordinary DataRow?",
    "options": [
      "row.FullName",
      "row.ExecuteScalar(\"FullName\")",
      "row[\"FullName\"]",
      "row.CancelButton"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập; không phải câu trích nguyên văn từ PDF.\n\n💡 Kiến thức cốt lõi: Đối tượng `DataRow` không biết tên các cột tại compile-time nên cung cấp **Indexer** theo tên cột (`row[\"FullName\"]`) hoặc theo chỉ số cột (`row[0]`), trả về kiểu **`object`**. Đặc biệt khi dùng `System.Data.DataSetExtensions` (LINQ to DataSet), phương thức Generic **`row.Field<string>(\"FullName\")`** hoặc `row.Field<int?>(\"Age\")` còn tự động chuyển `DBNull.Value` về `null` của C# cực kỳ an toàn!\n✅ Giải thích đáp án đúng: Truy cập qua indexer `row[\"FullName\"]` / `row[index]` hoặc `row.Field<T>(\"FullName\")`.\n⚠️ Lưu ý: Việc viết trực tiếp `row.FullName` chỉ có trên **Strongly-Typed DataSet** (file `.xsd` sinh lớp kế thừa riêng) hoặc trên **Entity POCO Class của Entity Framework** — đó cũng chính là động lực lớn để các dự án .NET hiện đại chuyển từ `DataTable` sang **Entity Framework Code First** ở chuyên đề tiếp theo!",
    "bankId": "NET4-S052",
    "source": {
      "kind": "supplemental"
    }
  }
];
