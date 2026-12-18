// Four practice questions per review topic. Source metadata identifies verbatim items.
module.exports = [
  {
    "bankId": "NET1-R001",
    "chapter": "NET1",
    "reviewTopic": "C# Fundamentals",
    "difficulty": "easy",
    "difficultyRating": 970,
    "questionText": "A variable which is declared inside a method is called a________variable",
    "options": [
      "Local",
      "Private",
      "Static",
      "Serial"
    ],
    "correctAnswerIndex": 0,
    "correctAnswers": null,
    "questionType": "single_choice",
    "explanation": "Đáp án đúng: A.\n\nNguồn nguyên văn: C# Programming Exam Questions (2).pdf, trang 14, câu 60.\n\nBiến khai báo trong thân phương thức là biến cục bộ. Phạm vi của biến phụ thuộc vào khối khai báo. Trình biên dịch yêu cầu gán giá trị trước khi đọc nó.",
    "source": {
      "kind": "original",
      "document": "C# Programming Exam Questions (2).pdf",
      "page": 14,
      "questionNumber": "60"
    }
  },
  {
    "bankId": "NET1-R002",
    "chapter": "NET1",
    "reviewTopic": "C# Fundamentals",
    "difficulty": "hard",
    "difficultyRating": 1580,
    "questionText": "What does this C# program print?\n\n```csharp\nint calls = 0;\nbool Check() { calls++; return true; }\nbool first = false && Check();\nbool second = false & Check();\nConsole.Write($\"{calls} {first} {second}\");\n```",
    "options": [
      "0 False False",
      "2 False False",
      "1 True False",
      "1 False False"
    ],
    "correctAnswerIndex": 3,
    "correctAnswers": null,
    "questionType": "single_choice",
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập theo chủ đề, không trích nguyên văn từ PDF.\n\nVới &&, vế trái đã sai nên C# bỏ qua Check(). Toán tử & trên hai giá trị bool vẫn tính cả hai vế. Check() chạy một lần và cả hai phép AND đều cho False.",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "bankId": "NET1-R003",
    "chapter": "NET1",
    "reviewTopic": "C# Fundamentals",
    "difficulty": "medium",
    "difficultyRating": 1250,
    "questionText": "What happens when a variable of type int with value 256 is converted to byte inside a checked block at run time?",
    "options": [
      "The result is 0.",
      "An OverflowException is thrown.",
      "The result is 255.",
      "The conversion returns null."
    ],
    "correctAnswerIndex": 1,
    "correctAnswers": null,
    "questionType": "single_choice",
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập theo chủ đề, không trích nguyên văn từ PDF.\n\nMiền giá trị của byte là 0 đến 255. Phép ép kiểu tường minh trong checked phát hiện giá trị vượt miền khi chạy. Với unchecked, việc giữ lại tám bit thấp sẽ cho 0.",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "bankId": "NET1-R004",
    "chapter": "NET1",
    "reviewTopic": "C# Fundamentals",
    "difficulty": "medium",
    "difficultyRating": 1250,
    "questionText": "Which expressions evaluate to true in C#? Select all that apply.",
    "options": [
      "-7 / 3 == -2",
      "-7 % 3 == 2",
      "7 / 3.0 > 2",
      "(double)(7 / 3) > 2"
    ],
    "correctAnswerIndex": 0,
    "correctAnswers": [
      0,
      2
    ],
    "questionType": "multiple_choice",
    "explanation": "Đáp án đúng: A, C.\n\nCâu bổ sung để ôn tập theo chủ đề, không trích nguyên văn từ PDF.\n\nChia hai số nguyên cắt phần lẻ về phía 0, nên -7 / 3 bằng -2 và phần dư là -1. Viết 3.0 khiến phép chia dùng double. Ép kiểu sau khi chia nguyên chỉ cho 2.0.",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "bankId": "NET2-R005",
    "chapter": "NET2",
    "reviewTopic": "OOP",
    "difficulty": "easy",
    "difficultyRating": 970,
    "questionText": "Methods that are declared abstract in the base class must show\nimplementation at the time of declaration.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswerIndex": 1,
    "correctAnswers": null,
    "questionType": "single_choice",
    "explanation": "Đáp án đúng: B.\n\nNguồn nguyên văn: C# Programming Exam Questions (2).pdf, trang 22, câu 93.\n\nPhương thức abstract trong lớp cơ sở chỉ có khai báo và kết thúc bằng dấu chấm phẩy. Lớp dẫn xuất cụ thể phải có phần cài đặt cho các phương thức trừu tượng còn lại.",
    "source": {
      "kind": "original",
      "document": "C# Programming Exam Questions (2).pdf",
      "page": 22,
      "questionNumber": "93"
    }
  },
  {
    "bankId": "NET2-R006",
    "chapter": "NET2",
    "reviewTopic": "OOP",
    "difficulty": "hard",
    "difficultyRating": 1580,
    "questionText": "What does this C# program print?\n\n```csharp\nclass Base {\n    public virtual string Name() => \"B\";\n    public string Label() => \"X\";\n}\nclass Child : Base {\n    public override string Name() => \"C\";\n    public new string Label() => \"Y\";\n}\nclass Program {\n    static void Main() {\n        Base x = new Child();\n        Console.Write(x.Name() + x.Label() + ((Child)x).Label());\n    }\n}\n```",
    "options": [
      "BXY",
      "CYY",
      "CXY",
      "BXX"
    ],
    "correctAnswerIndex": 2,
    "correctAnswers": null,
    "questionType": "single_choice",
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập theo chủ đề, không trích nguyên văn từ PDF.\n\nName dùng cơ chế gọi ảo nên chọn Child.Name. Label bị che bằng new nên lời gọi phụ thuộc kiểu tĩnh của biểu thức. x.Label() cho X, còn ((Child)x).Label() cho Y.",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "bankId": "NET2-R007",
    "chapter": "NET2",
    "reviewTopic": "OOP",
    "difficulty": "medium",
    "difficultyRating": 1250,
    "questionText": "A class Report owns a Formatter instance and forwards formatting work to it. Which relationship does this illustrate?",
    "options": [
      "Composition",
      "Method overloading",
      "Class inheritance",
      "Operator overloading"
    ],
    "correctAnswerIndex": 0,
    "correctAnswers": null,
    "questionType": "single_choice",
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập theo chủ đề, không trích nguyên văn từ PDF.\n\nReport có một đối tượng Formatter và giao việc định dạng cho đối tượng đó. Đây là quan hệ thành phần (has-a). Kế thừa sẽ diễn tả quan hệ là một loại của lớp cơ sở (is-a).",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "bankId": "NET2-R008",
    "chapter": "NET2",
    "reviewTopic": "OOP",
    "difficulty": "medium",
    "difficultyRating": 1250,
    "questionText": "Which statements hold for a sealed override of a virtual instance method in C#? Select all that apply.",
    "options": [
      "The containing class must be sealed.",
      "A further derived class cannot override that method.",
      "The method becomes static.",
      "Other virtual methods may still be overridden if the class remains inheritable and those methods are unsealed."
    ],
    "correctAnswerIndex": 1,
    "correctAnswers": [
      1,
      3
    ],
    "questionType": "multiple_choice",
    "explanation": "Đáp án đúng: B, D.\n\nCâu bổ sung để ôn tập theo chủ đề, không trích nguyên văn từ PDF.\n\nsealed override chặn việc ghi đè tiếp phương thức được đánh dấu. Lớp vẫn có thể cho phép kế thừa, và những phương thức ảo khác vẫn có thể được ghi đè nếu chưa bị khóa.",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "bankId": "NET3-R009",
    "chapter": "NET3",
    "reviewTopic": "3-Layer",
    "difficulty": "easy",
    "difficultyRating": 970,
    "questionText": "In a conventional three-layer application, which component should map a database row to a Student DTO?",
    "options": [
      "The form designer",
      "The data access layer",
      "The button click handler",
      "The validation label"
    ],
    "correctAnswerIndex": 1,
    "correctAnswers": null,
    "questionType": "single_choice",
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập theo chủ đề, không trích nguyên văn từ PDF.\n\nTầng truy xuất dữ liệu (DAL) biết tên cột và cách đọc bản ghi. DAL ánh xạ từng hàng thành đối tượng truyền dữ liệu (DTO) để các tầng khác không cần biết cấu trúc của DataReader.",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "bankId": "NET3-R010",
    "chapter": "NET3",
    "reviewTopic": "3-Layer",
    "difficulty": "medium",
    "difficultyRating": 1250,
    "questionText": "A registration rule limits a student to 24 credits. Both a desktop form and an API must apply it. Where should the shared rule live?",
    "options": [
      "In the desktop button handler",
      "In the API response serializer",
      "In a SQL connection factory",
      "In a business service used by both clients"
    ],
    "correctAnswerIndex": 3,
    "correctAnswers": null,
    "questionType": "single_choice",
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập theo chủ đề, không trích nguyên văn từ PDF.\n\nĐây là quy tắc nghiệp vụ dùng chung. Đặt kiểm tra trong BLL giúp cả hai giao diện áp dụng cùng một giới hạn. GUI vẫn có thể cảnh báo sớm và hiển thị lý do bị từ chối.",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "bankId": "NET3-R011",
    "chapter": "NET3",
    "reviewTopic": "3-Layer",
    "difficulty": "hard",
    "difficultyRating": 1580,
    "questionText": "A checkout service must save an order and its lines atomically in one SQL database. Which design prevents a partial save?",
    "options": [
      "Commit each line immediately.",
      "Commit the order before validating the lines.",
      "Coordinate both writes in one transaction and roll back if either fails.",
      "Retry only the UI refresh after a failed insert."
    ],
    "correctAnswerIndex": 2,
    "correctAnswers": null,
    "questionType": "single_choice",
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập theo chủ đề, không trích nguyên văn từ PDF.\n\nHai thao tác cùng tạo một đơn hàng nên cần chung một giao dịch. Dịch vụ điều phối thao tác, DAL dùng cùng giao dịch cho cả hai lệnh và chỉ xác nhận khi tất cả đều thành công.",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "bankId": "NET3-R012",
    "chapter": "NET3",
    "reviewTopic": "3-Layer",
    "difficulty": "medium",
    "difficultyRating": 1250,
    "questionText": "Which choices let a team unit-test business rules without a live database or a window? Select all that apply.",
    "options": [
      "Inject a repository interface into the business service.",
      "Pass a DataGridView into the business service.",
      "Open a production connection in the service constructor.",
      "Use an in-memory fake repository in the test."
    ],
    "correctAnswerIndex": 0,
    "correctAnswers": [
      0,
      3
    ],
    "questionType": "multiple_choice",
    "explanation": "Đáp án đúng: A, D.\n\nCâu bổ sung để ôn tập theo chủ đề, không trích nguyên văn từ PDF.\n\nTiêm phụ thuộc qua interface cho phép thay kho dữ liệu thật bằng bản giả khi kiểm thử. Ví dụ, kho giả trả về 22 tín chỉ và bài kiểm thử xác nhận dịch vụ từ chối đăng ký thêm 3 tín chỉ.",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "bankId": "NET2-R013",
    "chapter": "NET2",
    "reviewTopic": "Exception Handling",
    "difficulty": "easy",
    "difficultyRating": 970,
    "questionText": "A method_____an exception when that method detects that a problem has\noccured.",
    "options": [
      "Trys",
      "Catches",
      "Throws",
      "a and b"
    ],
    "correctAnswerIndex": 2,
    "correctAnswers": null,
    "questionType": "single_choice",
    "explanation": "Đáp án đúng: C.\n\nNguồn nguyên văn: C# Programming Exam Questions (2).pdf, trang 23, câu 97.\n\nPhương thức phát hiện lỗi có thể ném ngoại lệ bằng throw. Khối try bao quanh phần mã cần theo dõi và catch tiếp nhận ngoại lệ phù hợp để xử lý.",
    "source": {
      "kind": "original",
      "document": "C# Programming Exam Questions (2).pdf",
      "page": 23,
      "questionNumber": "97"
    }
  },
  {
    "bankId": "NET2-R014",
    "chapter": "NET2",
    "reviewTopic": "Exception Handling",
    "difficulty": "hard",
    "difficultyRating": 1580,
    "questionText": "What does this C# program print?\n\n```csharp\ntry { throw new ArgumentException(\"x\"); }\ncatch (ArgumentException ex) when (ex.Message == \"y\") { Console.Write(\"A\"); }\ncatch (Exception) { Console.Write(\"B\"); }\nfinally { Console.Write(\"F\"); }\n```",
    "options": [
      "AF",
      "BF",
      "ABF",
      "F"
    ],
    "correctAnswerIndex": 1,
    "correctAnswers": null,
    "questionType": "single_choice",
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập theo chủ đề, không trích nguyên văn từ PDF.\n\nKiểu ngoại lệ khớp với catch đầu tiên nhưng thông báo là x nên bộ lọc when trả về false. Khối catch tiếp theo xử lý ngoại lệ và in B. Sau đó finally in F.",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "bankId": "NET2-R015",
    "chapter": "NET2",
    "reviewTopic": "Exception Handling",
    "difficulty": "medium",
    "difficultyRating": 1250,
    "questionText": "When wrapping a caught exception ex, which expression preserves it as InnerException?",
    "options": [
      "new Exception(ex.Message)",
      "new Exception(ex.ToString())",
      "new InvalidOperationException(\"Import failed\", ex)",
      "new InvalidOperationException(\"Import failed\")"
    ],
    "correctAnswerIndex": 2,
    "correctAnswers": null,
    "questionType": "single_choice",
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập theo chủ đề, không trích nguyên văn từ PDF.\n\nHàm khởi tạo nhận thông báo và đối tượng ngoại lệ gốc sẽ lưu ex trong InnerException. Sao chép mỗi chuỗi thông báo làm mất liên kết tới kiểu lỗi và dấu vết gọi ban đầu.",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "bankId": "NET2-R016",
    "chapter": "NET2",
    "reviewTopic": "Exception Handling",
    "difficulty": "medium",
    "difficultyRating": 1250,
    "questionText": "Which statements about a C# using statement with an IDisposable resource are correct? Select all that apply.",
    "options": [
      "Dispose is called on a non-null resource when a return leaves the block.",
      "Dispose is called on a non-null resource during normal exception unwinding.",
      "The resource is immediately reclaimed by the garbage collector.",
      "An exception thrown in the body is automatically swallowed."
    ],
    "correctAnswerIndex": 0,
    "correctAnswers": [
      0,
      1
    ],
    "questionType": "multiple_choice",
    "explanation": "Đáp án đúng: A, B.\n\nCâu bổ sung để ôn tập theo chủ đề, không trích nguyên văn từ PDF.\n\nusing bảo đảm gọi Dispose khi rời khối, kể cả khi return hoặc khi ngoại lệ lan ra ngoài theo cơ chế thông thường. Thời điểm thu hồi bộ nhớ do GC quyết định và ngoại lệ vẫn có thể truyền lên bên gọi.",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "bankId": "NET2-R017",
    "chapter": "NET2",
    "reviewTopic": "Interfaces & Collections",
    "difficulty": "easy",
    "difficultyRating": 970,
    "questionText": "What is the proper header for a class that intends to use an interface.",
    "options": [
      "class MyClass IFace",
      "class MyClass ; IFace",
      "class MyClass : IFace",
      "class MyCalss {IFace}",
      "class MyCalss(IFace)"
    ],
    "correctAnswerIndex": 2,
    "correctAnswers": null,
    "questionType": "single_choice",
    "explanation": "Đáp án đúng: C.\n\nNguồn nguyên văn: C# Programming Exam Questions (2).pdf, trang 21, câu 86.\n\nTrong C#, dấu hai chấm mở đầu danh sách lớp cơ sở và các interface được triển khai. Nếu có lớp cơ sở, tên lớp đứng trước các interface, chẳng hạn class Book : Item, IFace.",
    "source": {
      "kind": "original",
      "document": "C# Programming Exam Questions (2).pdf",
      "page": 21,
      "questionNumber": "86"
    }
  },
  {
    "bankId": "NET2-R018",
    "chapter": "NET2",
    "reviewTopic": "Interfaces & Collections",
    "difficulty": "hard",
    "difficultyRating": 1580,
    "questionText": "What does this C# program print?\n\n```csharp\nvar map = new Dictionary<string, int>(StringComparer.OrdinalIgnoreCase);\nmap.Add(\"CS\", 1);\nmap[\"cs\"] = 4;\nConsole.Write($\"{map.Count} {map[\"CS\"]}\");\n```",
    "options": [
      "1 1",
      "2 1",
      "2 4",
      "1 4"
    ],
    "correctAnswerIndex": 3,
    "correctAnswers": null,
    "questionType": "single_choice",
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập theo chủ đề, không trích nguyên văn từ PDF.\n\nBộ so sánh bỏ qua khác biệt chữ hoa và chữ thường nên hai khóa trùng nhau. Gán qua chỉ mục cập nhật giá trị thành 4 và số phần tử vẫn là 1. Dùng Add lần thứ hai với khóa trùng sẽ gây lỗi.",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "bankId": "NET2-R019",
    "chapter": "NET2",
    "reviewTopic": "Interfaces & Collections",
    "difficulty": "medium",
    "difficultyRating": 1250,
    "questionText": "Which interface lets a caller supply a separate ordering strategy to List<Student>.Sort(comparer)?",
    "options": [
      "IComparer<Student>",
      "IComparable<Student>",
      "IEnumerable<Student>",
      "IEqualityComparer<Student>"
    ],
    "correctAnswerIndex": 0,
    "correctAnswers": null,
    "questionType": "single_choice",
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập theo chủ đề, không trích nguyên văn từ PDF.\n\nIComparer<Student> cung cấp Compare(x, y) từ bên ngoài. IComparable<Student> mô tả thứ tự tự nhiên trên chính Student qua CompareTo, còn IEqualityComparer chỉ xét bằng nhau và mã băm.",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "bankId": "NET2-R020",
    "chapter": "NET2",
    "reviewTopic": "Interfaces & Collections",
    "difficulty": "medium",
    "difficultyRating": 1250,
    "questionText": "Which operations on a nonempty Stack<int> leave its Count unchanged? Select all that apply.",
    "options": [
      "Pop()",
      "Peek()",
      "Push(0)",
      "Contains(0)"
    ],
    "correctAnswerIndex": 1,
    "correctAnswers": [
      1,
      3
    ],
    "questionType": "multiple_choice",
    "explanation": "Đáp án đúng: B, D.\n\nCâu bổ sung để ôn tập theo chủ đề, không trích nguyên văn từ PDF.\n\nPeek chỉ xem phần tử trên cùng, còn Contains tìm một giá trị trong ngăn xếp. Cả hai đều giữ nguyên số lượng. Pop lấy và xóa một phần tử, Push thêm một phần tử.",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "bankId": "NET2-R021",
    "chapter": "NET2",
    "reviewTopic": "Generic Programming",
    "difficulty": "easy",
    "difficultyRating": 970,
    "questionText": "Which declaration defines a generic method that returns its argument unchanged?",
    "options": [
      "static T Echo(T value) => value; // T is undeclared",
      "static Echo<T>(T value) => value;",
      "static T Echo<T>(T value) => value;",
      "static T<T> Echo(T value) => value; // T is undeclared"
    ],
    "correctAnswerIndex": 2,
    "correctAnswers": null,
    "questionType": "single_choice",
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập theo chủ đề, không trích nguyên văn từ PDF.\n\nEcho<T> khai báo tham số kiểu T cho phương thức. T đầu tiên chỉ kiểu trả về và T trong danh sách tham số chỉ kiểu đầu vào. Khi gọi Echo(5), trình biên dịch suy ra T là int.",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "bankId": "NET2-R022",
    "chapter": "NET2",
    "reviewTopic": "Generic Programming",
    "difficulty": "hard",
    "difficultyRating": 1580,
    "questionText": "What does this C# program print?\n\n```csharp\nclass Counter<T> { public static int Value; }\nclass Program {\n    static void Main() {\n        Counter<int>.Value++;\n        Counter<string>.Value += 3;\n        Counter<int>.Value++;\n        Console.Write($\"{Counter<int>.Value} {Counter<string>.Value}\");\n    }\n}\n```",
    "options": [
      "2 3",
      "5 5",
      "2 5",
      "1 3"
    ],
    "correctAnswerIndex": 0,
    "correctAnswers": null,
    "questionType": "single_choice",
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập theo chủ đề, không trích nguyên văn từ PDF.\n\nMỗi kiểu đóng của Counter<T> có trường tĩnh riêng. Hai lần tăng trên Counter<int> cho 2. Phép cộng 3 trên Counter<string> chỉ thay đổi trường của kiểu đó.",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "bankId": "NET2-R023",
    "chapter": "NET2",
    "reviewTopic": "Generic Programming",
    "difficulty": "medium",
    "difficultyRating": 1250,
    "questionText": "Which constraint lets Max<T>(T a, T b) call a.CompareTo(b) through a strongly typed comparison contract?",
    "options": [
      "where T : class",
      "where T : new()",
      "where T : struct",
      "where T : IComparable<T>"
    ],
    "correctAnswerIndex": 3,
    "correctAnswers": null,
    "questionType": "single_choice",
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập theo chủ đề, không trích nguyên văn từ PDF.\n\nRàng buộc IComparable<T> cho phép gọi CompareTo với đối số cùng kiểu T. Các ràng buộc class, struct và new() chỉ quy định loại kiểu hoặc cách tạo đối tượng.",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "bankId": "NET2-R024",
    "chapter": "NET2",
    "reviewTopic": "Generic Programming",
    "difficulty": "medium",
    "difficultyRating": 1250,
    "questionText": "Which statements about default(T) are correct? Select all that apply.",
    "options": [
      "It calls a public parameterless constructor for every T.",
      "It is zero when T is int.",
      "It is null when T is string.",
      "It is true when T is bool."
    ],
    "correctAnswerIndex": 1,
    "correctAnswers": [
      1,
      2
    ],
    "questionType": "multiple_choice",
    "explanation": "Đáp án đúng: B, C.\n\nCâu bổ sung để ôn tập theo chủ đề, không trích nguyên văn từ PDF.\n\ndefault(T) tạo giá trị mặc định của T. Với int giá trị là 0, với string là null và với bool là false. Biểu thức này không yêu cầu T có hàm khởi tạo công khai.",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "bankId": "NET1-R025",
    "chapter": "NET1",
    "reviewTopic": "Assemblies",
    "difficulty": "easy",
    "difficultyRating": 970,
    "questionText": "Which of the following assemblies can be stored in Global Assembly Cache?",
    "options": [
      "Friend Assemblies",
      "Public Assemblies",
      "Shared Assemblies",
      "Protected Assemblies",
      "Private Assemblies"
    ],
    "correctAnswerIndex": 2,
    "correctAnswers": null,
    "questionType": "single_choice",
    "explanation": "Đáp án đúng: C.\n\nNguồn nguyên văn: DotNET_GK.pdf, trang 19, câu 18.\n\nTrong .NET Framework, Global Assembly Cache lưu các assembly dùng chung có tên mạnh. Assembly riêng thường được triển khai cùng thư mục ứng dụng. Câu này dùng bối cảnh .NET Framework trên Windows.",
    "source": {
      "kind": "original",
      "document": "DotNET_GK.pdf",
      "page": 19,
      "questionNumber": "18"
    }
  },
  {
    "bankId": "NET1-R026",
    "chapter": "NET1",
    "reviewTopic": "Assemblies",
    "difficulty": "easy",
    "difficultyRating": 970,
    "questionText": "How does assembly versioning in .NET prevent DLL Hell?",
    "options": [
      "The runtime checks to see that only one version of an assembly is on the machine at\nany one time.",
      "The compiler offers compile time checking for backward compatibility.",
      ".NET allows assemblies to specify the name AND the version of any assemblies\nthey need to run.",
      "It doesn.t."
    ],
    "correctAnswerIndex": 2,
    "correctAnswers": null,
    "questionType": "single_choice",
    "explanation": "Đáp án đúng: C.\n\nNguồn nguyên văn: C# Programming Exam Questions (2).pdf, trang 13, câu 58.\n\nTham chiếu assembly có thể mô tả cả tên và phiên bản của phụ thuộc. Trong .NET Framework, các phiên bản của assembly có tên mạnh có thể cùng tồn tại và chính sách liên kết có thể chuyển hướng phiên bản.",
    "source": {
      "kind": "original",
      "document": "C# Programming Exam Questions (2).pdf",
      "page": 13,
      "questionNumber": "58"
    }
  },
  {
    "bankId": "NET1-R027",
    "chapter": "NET1",
    "reviewTopic": "Assemblies",
    "difficulty": "medium",
    "difficultyRating": 1250,
    "questionText": "A .NET application ships French translations in fr/Shop.resources.dll. What is this file typically called?",
    "options": [
      "A satellite assembly",
      "A source generator",
      "A native executable",
      "A configuration transform"
    ],
    "correctAnswerIndex": 0,
    "correctAnswers": null,
    "questionType": "single_choice",
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập theo chủ đề, không trích nguyên văn từ PDF.\n\nSatellite assembly chứa tài nguyên cho một ngôn ngữ hoặc vùng văn hóa. Khi giao diện dùng tiếng Pháp, ResourceManager có thể tìm chuỗi dịch trong thư mục fr mà không cần sao chép mã xử lý nghiệp vụ.",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "bankId": "NET1-R028",
    "chapter": "NET1",
    "reviewTopic": "Assemblies",
    "difficulty": "medium",
    "difficultyRating": 1250,
    "questionText": "Which statements describe the relationship between namespaces and assemblies? Select all that apply.",
    "options": [
      "Each namespace must have exactly one DLL.",
      "An assembly can contain types from several namespaces.",
      "A using directive installs an assembly into the GAC.",
      "Types in one namespace can be distributed across assemblies."
    ],
    "correctAnswerIndex": 1,
    "correctAnswers": [
      1,
      3
    ],
    "questionType": "multiple_choice",
    "explanation": "Đáp án đúng: B, D.\n\nCâu bổ sung để ôn tập theo chủ đề, không trích nguyên văn từ PDF.\n\nNamespace nhóm tên kiểu theo logic, còn assembly là đơn vị triển khai có siêu dữ liệu riêng. Một DLL có thể chứa nhiều namespace và nhiều DLL cũng có thể đóng góp kiểu vào cùng namespace.",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "bankId": "NET2-R029",
    "chapter": "NET2",
    "reviewTopic": "Delegate & Event",
    "difficulty": "easy",
    "difficultyRating": 970,
    "questionText": "Which of the following statements is incorrect about delegate?",
    "options": [
      "Delegates are reference types.",
      "Delegates are object-oriented.",
      "Delegates are type-safe.",
      "Only one can be called using a delegate."
    ],
    "correctAnswerIndex": 3,
    "correctAnswers": null,
    "questionType": "single_choice",
    "explanation": "Đáp án đúng: D.\n\nNguồn nguyên văn: C# Programming Exam Questions (2).pdf, trang 26, câu 4.\n\nĐề yêu cầu chọn phát biểu sai. Một delegate có thể chứa danh sách nhiều phương thức tương thích và gọi lần lượt khi không có ngoại lệ làm gián đoạn. Vì vậy khẳng định chỉ gọi được một phương thức là sai.",
    "source": {
      "kind": "original",
      "document": "C# Programming Exam Questions (2).pdf",
      "page": 26,
      "questionNumber": "4"
    }
  },
  {
    "bankId": "NET2-R030",
    "chapter": "NET2",
    "reviewTopic": "Delegate & Event",
    "difficulty": "hard",
    "difficultyRating": 1580,
    "questionText": "What does this C# program print?\n\n```csharp\nAction a = () => Console.Write(\"A\");\nAction b = () => Console.Write(\"B\");\nAction handlers = a + b + a;\nhandlers -= a;\nhandlers();\n```",
    "options": [
      "BA",
      "AB",
      "ABA",
      "B"
    ],
    "correctAnswerIndex": 1,
    "correctAnswers": null,
    "questionType": "single_choice",
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập theo chủ đề, không trích nguyên văn từ PDF.\n\nDanh sách gọi ban đầu là A, B, A. Phép trừ delegate bỏ lần khớp cuối cùng của a. Danh sách còn A, B nên kết quả là AB.",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "bankId": "NET2-R031",
    "chapter": "NET2",
    "reviewTopic": "Delegate & Event",
    "difficulty": "hard",
    "difficultyRating": 1580,
    "questionText": "A synchronous multicast Action has three handlers. The second throws and the caller catches the exception outside the invocation. What happens to the third handler?",
    "options": [
      "It runs before the catch block.",
      "It runs after the catch block.",
      "It is skipped for this invocation.",
      "It is permanently removed."
    ],
    "correctAnswerIndex": 2,
    "correctAnswers": null,
    "questionType": "single_choice",
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập theo chủ đề, không trích nguyên văn từ PDF.\n\nNgoại lệ chưa xử lý trong hàm thứ hai làm dừng lượt gọi và truyền ra bên ngoài. Hàm thứ ba vẫn còn đăng ký. Muốn cô lập lỗi từng hàm, bên phát có thể duyệt GetInvocationList và xử lý từng lần gọi.",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "bankId": "NET2-R032",
    "chapter": "NET2",
    "reviewTopic": "Delegate & Event",
    "difficulty": "medium",
    "difficultyRating": 1250,
    "questionText": "Which practices help manage subscriptions to a long-lived publisher with a normal field-like event? Select all that apply.",
    "options": [
      "Store the delegate used for an anonymous handler if it must be removed later.",
      "Subscribe twice to guarantee exactly one invocation.",
      "Assign null to the event from any subscriber.",
      "Unsubscribe with -= when the subscriber no longer needs notifications."
    ],
    "correctAnswerIndex": 0,
    "correctAnswers": [
      0,
      3
    ],
    "questionType": "multiple_choice",
    "explanation": "Đáp án đúng: A, D.\n\nCâu bổ sung để ôn tập theo chủ đề, không trích nguyên văn từ PDF.\n\nNguồn phát có thể giữ tham chiếu đến đối tượng nhận qua delegate. Giữ lại delegate giúp gỡ đúng hàm bằng -= khi hết nhu cầu. Đăng ký hai lần có thể khiến hàm được gọi hai lần.",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "bankId": "NET4-R033",
    "chapter": "NET4",
    "reviewTopic": "ADO.NET",
    "difficulty": "easy",
    "difficultyRating": 970,
    "questionText": "A SqlDataReader is positioned on the last row of the first result set. Which method advances to the next result set?",
    "options": [
      "Read()",
      "NextResult()",
      "GetValues()",
      "ExecuteReader()"
    ],
    "correctAnswerIndex": 1,
    "correctAnswers": null,
    "questionType": "single_choice",
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập theo chủ đề, không trích nguyên văn từ PDF.\n\nRead di chuyển giữa các hàng của tập kết quả hiện tại. NextResult chuyển sang tập tiếp theo nếu còn. Sau khi chuyển, cần gọi Read để đứng tại hàng đầu tiên trước khi lấy dữ liệu.",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "bankId": "NET4-R034",
    "chapter": "NET4",
    "reviewTopic": "ADO.NET",
    "difficulty": "medium",
    "difficultyRating": 1250,
    "questionText": "Which check should precede reader.GetInt32(2) when the third column can contain SQL NULL?",
    "options": [
      "reader.HasRows",
      "reader.FieldCount == 2",
      "reader.IsClosed",
      "!reader.IsDBNull(2)"
    ],
    "correctAnswerIndex": 3,
    "correctAnswers": null,
    "questionType": "single_choice",
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập theo chủ đề, không trích nguyên văn từ PDF.\n\nChỉ số cột bắt đầu từ 0. IsDBNull(2) kiểm tra giá trị ở cột thứ ba của hàng hiện tại. Chỉ gọi GetInt32 khi giá trị khác NULL và có kiểu số nguyên tương ứng.",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "bankId": "NET4-R035",
    "chapter": "NET4",
    "reviewTopic": "ADO.NET",
    "difficulty": "hard",
    "difficultyRating": 1580,
    "questionText": "What does this C# program print?\n\n```csharp\nvar table = new System.Data.DataTable();\ntable.Columns.Add(\"Score\", typeof(int));\nvar row = table.Rows.Add(7);\ntable.AcceptChanges();\nrow[\"Score\"] = 9;\nConsole.Write($\"{row[\"Score\", System.Data.DataRowVersion.Original]} \");\nrow.RejectChanges();\nConsole.Write($\"{row[\"Score\"]} {row.RowState}\");\n```",
    "options": [
      "7 7 Unchanged",
      "9 7 Modified",
      "7 9 Unchanged",
      "9 9 Added"
    ],
    "correctAnswerIndex": 0,
    "correctAnswers": null,
    "questionType": "single_choice",
    "explanation": "Đáp án đúng: A.\n\nCâu bổ sung để ôn tập theo chủ đề, không trích nguyên văn từ PDF.\n\nAcceptChanges xác nhận điểm 7 làm mốc ban đầu. Gán 9 chỉ thay đổi phiên bản hiện tại. RejectChanges khôi phục điểm 7 và đưa hàng về Unchanged mà không gửi lệnh SQL.",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "bankId": "NET4-R036",
    "chapter": "NET4",
    "reviewTopic": "ADO.NET",
    "difficulty": "medium",
    "difficultyRating": 1250,
    "questionText": "Which statements apply to a SqlCommand executed with ExecuteReader and an output parameter? Select all that apply.",
    "options": [
      "An output parameter must be read before the first Read().",
      "Close the reader before relying on the output value.",
      "ParameterDirection.Output marks a parameter that returns a value to the caller.",
      "Calling Read() commits the transaction."
    ],
    "correctAnswerIndex": 1,
    "correctAnswers": [
      1,
      2
    ],
    "questionType": "multiple_choice",
    "explanation": "Đáp án đúng: B, C.\n\nCâu bổ sung để ôn tập theo chủ đề, không trích nguyên văn từ PDF.\n\nKhi dùng ExecuteReader, hãy đóng hoặc giải phóng reader trước khi lấy tham số đầu ra. Output xác định hướng dữ liệu từ thủ tục về bên gọi. Read chỉ dịch con trỏ đọc và không xác nhận giao dịch.",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "bankId": "NET5-R037",
    "chapter": "NET5",
    "reviewTopic": "Entity Framework",
    "difficulty": "easy",
    "difficultyRating": 970,
    "questionText": "Which file stores the model and mappings in the classic EF6 Designer Database First workflow?",
    "options": [
      "Program.cs",
      ".csproj",
      "appsettings.json",
      ".edmx"
    ],
    "correctAnswerIndex": 3,
    "correctAnswers": null,
    "questionType": "single_choice",
    "explanation": "Đáp án đúng: D.\n\nCâu bổ sung để ôn tập theo chủ đề, không trích nguyên văn từ PDF.\n\nTrong quy trình Database First bằng EF6 Designer, tệp EDMX lưu mô hình khái niệm, mô hình lưu trữ và ánh xạ giữa chúng. EF Core dùng công cụ sinh lớp từ cơ sở dữ liệu và không cần tệp EDMX.",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "bankId": "NET5-R038",
    "chapter": "NET5",
    "reviewTopic": "Entity Framework",
    "difficulty": "medium",
    "difficultyRating": 1250,
    "questionText": "In EF6 Designer, which command imports a newly added database table into an existing EDMX model?",
    "options": [
      "Add Migration",
      "Update Model from Database",
      "Run Custom Tool on Program.cs",
      "Save Changes"
    ],
    "correctAnswerIndex": 1,
    "correctAnswers": null,
    "questionType": "single_choice",
    "explanation": "Đáp án đúng: B.\n\nCâu bổ sung để ôn tập theo chủ đề, không trích nguyên văn từ PDF.\n\nKhi bảng đã tồn tại trong cơ sở dữ liệu, lệnh Update Model from Database cho phép chọn bảng để đưa vào mô hình. SaveChanges ghi thay đổi dữ liệu của thực thể, còn migration phục vụ thay đổi lược đồ theo mô hình.",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "bankId": "NET5-R039",
    "chapter": "NET5",
    "reviewTopic": "Entity Framework",
    "difficulty": "hard",
    "difficultyRating": 1580,
    "questionText": "An EF Core context already tracks a Student with key 7. What does Students.Find(7) normally do when that key is requested again?",
    "options": [
      "Always runs a new SELECT.",
      "Detaches the tracked entity.",
      "Returns the tracked instance without a database query.",
      "Throws because the key is already tracked."
    ],
    "correctAnswerIndex": 2,
    "correctAnswers": null,
    "questionType": "single_choice",
    "explanation": "Đáp án đúng: C.\n\nCâu bổ sung để ôn tập theo chủ đề, không trích nguyên văn từ PDF.\n\nFind tra cứu khóa chính trong các thực thể mà DbContext đang theo dõi trước. Nếu tìm thấy, phương thức trả lại chính đối tượng đó. Giá trị có thể cũ nếu một tiến trình khác đã sửa dữ liệu trong cơ sở dữ liệu.",
    "source": {
      "kind": "supplemental"
    }
  },
  {
    "bankId": "NET5-R040",
    "chapter": "NET5",
    "reviewTopic": "Entity Framework",
    "difficulty": "medium",
    "difficultyRating": 1250,
    "questionText": "Which statements about the EF Core DbContext lifetime are correct? Select all that apply.",
    "options": [
      "A context can track changes for one unit of work.",
      "The same context should execute parallel queries concurrently.",
      "Await an asynchronous query before starting another operation on the same context.",
      "Disposing a context automatically commits every pending change."
    ],
    "correctAnswerIndex": 0,
    "correctAnswers": [
      0,
      2
    ],
    "questionType": "multiple_choice",
    "explanation": "Đáp án đúng: A, C.\n\nCâu bổ sung để ôn tập theo chủ đề, không trích nguyên văn từ PDF.\n\nMột DbContext thường phục vụ một đơn vị công việc. Hãy chờ thao tác bất đồng bộ hoàn tất trước khi dùng lại cùng context hoặc dùng các context riêng để chạy song song. Dispose không tự gọi SaveChanges.",
    "source": {
      "kind": "supplemental"
    }
  }
];
