import json, re, unicodedata
from difflib import SequenceMatcher
from collections import defaultdict
from clean_helpers import norm_nfc, clean_key, generate_explanation, is_midterm

print("=== BẮT ĐẦU QUÁ TRÌNH TÁCH, LÀM SẠCH VÀ KHỬ TRÙNG LẶP TOÀN DIỆN ===")

# 1. Load Web questions (15 bộ - 375 câu)
with open("./data/quan_ly_du_an_cntt.json", "r", encoding="utf-8") as f:
    web_data = json.load(f)

web_pool = []
for s in web_data:
    s_title = s.get("title", "")
    for q in s.get("questions", []):
        q_text = norm_nfc(q.get("question_text") or q.get("text") or "")
        raw_opts = q.get("options", [])
        opts = []
        for o in raw_opts:
            if isinstance(o, dict):
                opts.append(f"{o.get('id', '')}. {norm_nfc(o.get('content', ''))}")
            elif isinstance(o, str):
                opts.append(norm_nfc(o))
        
        ca = norm_nfc(q.get("correct_answer_content") or q.get("correct_answer") or "")
        cid = q.get("correct_answer_id", "")
        if cid and not ca.startswith(cid):
            ca = f"{cid}. {ca}"
            
        web_pool.append({
            "source": s_title,
            "text": q_text,
            "options": opts,
            "correct_answer": ca,
            "explanation": generate_explanation(q_text, ca),
            "is_midterm": is_midterm(q_text)
        })

print(f"✅ Đã tải {len(web_pool)} câu hỏi từ Web voviethoang.com.")

# 2. Load PDF 1 (169 câu)
with open("./data/pdf1_processed.json", "r", encoding="utf-8") as f:
    pdf1_data = json.load(f)

pdf1_pool = []
for q in pdf1_data:
    q_text = norm_nfc(q.get("question_text") or q.get("text") or "")
    if len(q_text) < 10:
        continue
    raw_opts = q.get("options", [])
    opts = []
    for o in raw_opts:
        if isinstance(o, (list, tuple)) and len(o) >= 2:
            opts.append(f"{o[0]}. {norm_nfc(o[1])}")
        elif isinstance(o, str):
            opts.append(norm_nfc(o))
            
    # Normalize options to max 4 if > 4
    ca = norm_nfc(q.get("correct_answer_content") or "")
    cid = q.get("correct_answer_id") or ""
    if cid and not ca.startswith(cid):
        ca = f"{cid}. {ca}"
        
    # If more than 4 options, keep the correct option and first 3 distractors
    if len(opts) > 4:
        # Find which option is correct
        correct_idx = -1
        for idx, o in enumerate(opts):
            if cid and o.startswith(cid):
                correct_idx = idx
                break
            if ca and (ca.lower() in o.lower() or o.lower() in ca.lower()):
                correct_idx = idx
                break
        
        new_opts = []
        if correct_idx != -1:
            new_opts.append(opts[correct_idx])
            for idx, o in enumerate(opts):
                if idx != correct_idx and len(new_opts) < 4:
                    new_opts.append(o)
        else:
            new_opts = opts[:4]
            
        # Re-letter A, B, C, D
        final_opts = []
        for i_opt, opt_str in enumerate(new_opts):
            clean_str = re.sub(r'^[A-Z][\.\:\s]+', '', opt_str).strip()
            final_opts.append(f"{chr(65 + i_opt)}. {clean_str}")
        if correct_idx != -1:
            ca = final_opts[0] # because we put it first
        opts = final_opts

    pdf1_pool.append({
        "source": q.get("source", "PDF1_123DOC"),
        "text": q_text,
        "options": opts,
        "correct_answer": ca,
        "explanation": generate_explanation(q_text, ca),
        "is_midterm": is_midterm(q_text)
    })

print(f"✅ Đã tải và chuẩn hóa {len(pdf1_pool)} câu hỏi từ PDF 1 (123DOC).")

# 3. Load PDF 2 and perform atomic splitting of concatenated questions
with open("./data/pdf2_processed.json", "r", encoding="utf-8") as f:
    pdf2_raw = json.load(f)

# Manually defined splits for concatenated entries in PDF2 to ensure 100% precision
manual_split_map = {
    "c1": [ # index 558 in master: Điều nào sau đây không phải là một phần của trong ba ràng buộc...
        {
            "text": "Điều nào sau đây không phải là một phần của trong ba ràng buộc của quản lý dự án (Triple Constraint)?",
            "options": ["A. Đáp ứng các mục tiêu phạm vi", "B. Đáp ứng các mục tiêu thời gian", "C. Đáp ứng các mục tiêu truyền thông", "D. Đáp ứng các mục tiêu chi phí"],
            "correct_answer": "C. Đáp ứng các mục tiêu truyền thông"
        },
        {
            "text": "Các lĩnh vực kiến thức cơ bản cốt lõi trong quản lý dự án là gì?",
            "options": ["A. Nguồn nhân lực, truyền thông, rủi ro, mua sắm", "B. Phạm vi, thời gian, chi phí, chất lượng", "C. Chi phí, thời gian, chất lượng, tích hợp", "D. Tích hợp, nguồn nhân lực, truyền thông, rủi ro"],
            "correct_answer": "B. Phạm vi, thời gian, chi phí, chất lượng"
        }
    ],
    "p7": [ # index 566: ______ bao gồm việc đo tiến độ...
        {
            "text": "______ bao gồm việc đo tiến độ đạt được các mục tiêu của dự án, theo dõi độ lệch so với kế hoạch và thực hiện các hoạt động chỉnh sửa cho phù hợp.",
            "options": ["A. Khởi động dự án (Initiating)", "B. Lập kế hoạch dự án (Planning)", "C. Thực thi dự án (Executing)", "D. Kiểm soát và điều khiển (Monitoring and controlling)"],
            "correct_answer": "D. Kiểm soát và điều khiển (Monitoring and controlling)"
        },
        {
            "text": "Chọn mệnh đề SAI về các nhóm quy trình quản lý dự án:",
            "options": [
                "A. Quy trình kiểm soát và điều khiển xảy ra trong tất cả các giai đoạn của chu trình dự án",
                "B. Quy trình thực thi tác động đến tất cả các nhóm quy trình khác",
                "C. Một trong các kết quả của quá trình khởi động là hoàn tất luận chứng kinh doanh (business case)",
                "D. Quy trình lập kế hoạch không bao gồm việc hoàn tất tuyên bố dự án"
            ],
            "correct_answer": "D. Quy trình lập kế hoạch không bao gồm việc hoàn tất tuyên bố dự án"
        }
    ],
    "p10": [ # index 574: Kế hoạch quản lý phạm vi...
        {
            "text": "Kế hoạch quản lý phạm vi được bao gồm trong tài liệu nào sau đây?",
            "options": ["A. Kế hoạch dự án", "B. Cơ cấu phân chia công việc (WBS)", "C. Phát biểu phạm vi (Scope Statement)", "D. Tuyên bố dự án (Project Charter)"],
            "correct_answer": "C. Phát biểu phạm vi (Scope Statement)"
        },
        {
            "text": "Điều nào sau đây KHÔNG ĐÚNG về Tuyên bố phạm vi dự án (Scope Statement)?",
            "options": [
                "A. Nó là một đầu ra của quy trình xác định phạm vi.",
                "B. Nó mô tả chi tiết các sản phẩm của dự án và công việc cần thiết để tạo ra các sản phẩm đó.",
                "C. Nó cung cấp sự hiểu biết chung về phạm vi dự án giữa tất cả các bên liên quan.",
                "D. Nó là tài liệu cố định tuyệt đối không được phép chỉnh sửa trong suốt dự án"
            ],
            "correct_answer": "D. Nó là tài liệu cố định tuyệt đối không được phép chỉnh sửa trong suốt dự án"
        }
    ],
    "p12": [ # index 582: ___________ là một kỹ thuật phân tích...
        {
            "text": "___________ là một kỹ thuật phân tích dùng để ước lượng thời gian tổng thể của toàn bộ dự án.",
            "options": ["A. PERT", "B. Biểu đồ Gantt", "C. Phương pháp đường găng (Critical Path Method - CPM)", "D. Rút ngắn tiến độ (Crashing)"],
            "correct_answer": "C. Phương pháp đường găng (Critical Path Method - CPM)"
        },
        {
            "text": "Phương pháp sơ đồ ưu tiên (Precedence Diagramming Method - PDM / AON) cung cấp cho các nhà quản lý dự án kiến thức trực quan về yếu tố nào?",
            "options": [
                "A. Tất cả các cấp độ của cấu trúc phân chia công việc (WBS)",
                "B. Các hoạt động liên quan đến chức năng tích hợp và phân bổ nguồn lực",
                "C. Mối quan hệ phụ thuộc trước sau giữa các công việc (FS, SS, FF, SF)",
                "D. Ngày hoàn thành cụ thể của từng công việc con"
            ],
            "correct_answer": "C. Mối quan hệ phụ thuộc trước sau giữa các công việc (FS, SS, FF, SF)"
        },
        {
            "text": "Trình tự các quy trình chuẩn trong Quản lý thời gian dự án bao gồm:",
            "options": [
                "A. Xác định hoạt động → Kiểm soát lịch biểu → Sắp xếp thứ tự hoạt động → Phát triển lịch biểu → Ước tính thời gian",
                "B. Xác định hoạt động → Sắp xếp thứ tự hoạt động → Phát triển lịch biểu → Ước tính thời gian → Kiểm soát lịch biểu",
                "C. Xác định hoạt động → Sắp xếp thứ tự hoạt động → Ước tính thời gian hoạt động → Phát triển lịch biểu → Kiểm soát lịch biểu",
                "D. Xác định hoạt động → Sắp xếp thứ tự hoạt động → Phát triển lịch biểu → Kiểm soát lịch biểu → Ước tính thời gian"
            ],
            "correct_answer": "C. Xác định hoạt động → Sắp xếp thứ tự hoạt động → Ước tính thời gian hoạt động → Phát triển lịch biểu → Kiểm soát lịch biểu"
        },
        {
            "text": "Một phụ thuộc yêu cầu phần thiết kế kiến trúc phải được hoàn thành trước khi có thể bắt đầu lập trình sản xuất là ví dụ về loại phụ thuộc nào?",
            "options": ["A. Phụ thuộc tùy chọn (Discretionary dependency)", "B. Phụ thuộc bên ngoài (External dependency)", "C. Phụ thuộc bắt buộc (Mandatory dependency)", "D. Phụ thuộc bên trong (Internal dependency)"],
            "correct_answer": "C. Phụ thuộc bắt buộc (Mandatory dependency)"
        }
    ],
    "p16": [ # index 594: Công cụ nào sau đây...
        {
            "text": "Công cụ nào sau đây là công cụ để xác định chuỗi công việc có thời gian dài nhất mà dự án sẽ trải qua?",
            "options": ["A. Cấu trúc WBS", "B. Sơ đồ mạng đường găng (CPM Network Diagram)", "C. Biểu đồ Gantt", "D. Bản hiến chương dự án"],
            "correct_answer": "B. Sơ đồ mạng đường găng (CPM Network Diagram)"
        },
        {
            "text": "Điều nào sau đây là ĐÚNG khi nói về Đường găng (Critical Path)?",
            "options": [
                "A. Đường găng có thể thay đổi linh hoạt trong quá trình thực hiện dự án",
                "B. Dự án chỉ có thể có duy nhất một đường găng trong suốt vòng đời",
                "C. Sơ đồ mạng sẽ thay đổi mỗi khi ngày kết thúc dự án thay đổi",
                "D. Một dự án không thể có tổng độ trôi (float) âm"
            ],
            "correct_answer": "A. Đường găng có thể thay đổi linh hoạt trong quá trình thực hiện dự án"
        }
    ],
    "p18": [ # index 601: Ai là người được biết đến với 14 nguyên tắc...
        {
            "text": "Ai là chuyên gia nổi tiếng về quản lý chất lượng ở Nhật Bản và đã phát triển 14 nguyên tắc quản lý chất lượng?",
            "options": ["A. Joseph Juran", "B. W. Edwards Deming", "C. Philip Crosby", "D. Kaoru Ishikawa"],
            "correct_answer": "B. W. Edwards Deming"
        },
        {
            "text": "Phát biểu nào sau đây là ĐÚNG về bản chất của ISO 9001 và Six Sigma?",
            "options": [
                "A. Six Sigma là một tiêu chuẩn quốc tế bắt buộc về quản lý chất lượng",
                "B. Six Sigma là một mô hình phần mềm về quản lý chất lượng",
                "C. ISO 9001 là một bộ tiêu chuẩn quốc tế về hệ thống quản lý chất lượng",
                "D. ISO 9001 là một hệ phương pháp thống kê giảm tỷ lệ khuyết tật"
            ],
            "correct_answer": "C. ISO 9001 là một bộ tiêu chuẩn quốc tế về hệ thống quản lý chất lượng"
        }
    ],
    "p19": [ # index 604: process adjustments...
        {
            "text": "Điều chỉnh quy trình (Process Adjustments) là kết quả (đầu ra) của quy trình nào trong quản lý chất lượng?",
            "options": ["A. Lập kế hoạch chất lượng", "B. Thực hiện đảm bảo chất lượng (QA)", "C. Điều chỉnh chất lượng định kỳ", "D. Kiểm soát chất lượng (QC)"],
            "correct_answer": "D. Kiểm soát chất lượng (QC)"
        },
        {
            "text": "Phát biểu nào sau đây là ĐÚNG khi nói về Quản lý chất lượng dự án?",
            "options": [
                "A. Chất lượng được xem ngang hàng và chịu ảnh hưởng trực tiếp từ phạm vi, thời gian và chi phí",
                "B. Quản lý chất lượng chỉ bao gồm 2 quy trình duy nhất",
                "C. Lợi ích duy nhất của kiểm soát chất lượng là tìm ra người chịu trách nhiệm cho lỗi sai",
                "D. Quản lý chất lượng thuộc lĩnh vực kiến thức thứ yếu trong PMBOK"
            ],
            "correct_answer": "A. Chất lượng được xem ngang hàng và chịu ảnh hưởng trực tiếp từ phạm vi, thời gian và chi phí"
        }
    ],
    "p21": [ # index 611: Nhóm dự án của bạn...
        {
            "text": "Nhóm dự án của bạn đã quyết định không sử dụng bản phát hành sắp tới của một phần mềm bên ngoài vì nhận thấy nó có nguy cơ gây lỗi hệ thống. Đây là chiến lược ứng phó rủi ro nào?",
            "options": ["A. Né tránh rủi ro (Risk Avoidance)", "B. Chấp nhận rủi ro (Risk Acceptance)", "C. Chuyển giao rủi ro (Risk Transference)", "D. Giảm thiểu rủi ro (Risk Mitigation)"],
            "correct_answer": "A. Né tránh rủi ro (Risk Avoidance)"
        },
        {
            "text": "Kỹ thuật Cây quyết định (Decision Tree Analysis) được sử dụng tốt nhất cho mục đích nào sau đây?",
            "options": [
                "A. Xác định tương tác của số tiền gặp rủi ro và tính giá trị tiền tệ mong đợi (EMV)",
                "B. Đo lường liên hệ xác suất giữa các lỗi sai trong mã nguồn phần mềm",
                "C. Lựa chọn phương án hành động tối ưu trong bối cảnh tương lai không chắc chắn",
                "D. Tính toán độ lệch chuẩn của toàn bộ lịch biểu dự án"
            ],
            "correct_answer": "C. Lựa chọn phương án hành động tối ưu trong bối cảnh tương lai không chắc chắn"
        }
    ],
    "p25": [ # index 627: Quy trình nào không thuộc quản lý nhân lực...
        {
            "text": "Quy trình nào sau đây KHÔNG THUỘC lĩnh vực Quản lý nguồn nhân lực dự án?",
            "options": ["A. Phát triển nhóm dự án", "B. Ước lượng nguồn lực hoạt động (Estimate Activity Resources)", "C. Tuyển dụng & thu nhận nhân sự", "D. Quản lý và lãnh đạo nhóm dự án"],
            "correct_answer": "B. Ước lượng nguồn lực hoạt động (Estimate Activity Resources)"
        },
        {
            "text": "Theo các lý thuyết tâm lý quản trị, yếu tố nào tạo ra động lực làm việc bền vững và say mê nhất từ bên trong con người?",
            "options": ["A. Động lực xã hội (Social motivation)", "B. Động lực bên ngoài (Thưởng tiền, phạt vi phạm)", "C. Động lực nội tại (Intrinsic motivation - sự thỏa mãn và ý nghĩa công việc)", "D. Sự tự khẳng định bề nổi"],
            "correct_answer": "C. Động lực nội tại (Intrinsic motivation - sự thỏa mãn và ý nghĩa công việc)"
        }
    ],
    "p27": [ # index 635: Báo cáo bài học kinh nghiệm...
        {
            "text": "Báo cáo ________________ là tài liệu đúc kết ghi lại những điều quan trọng mà nhóm dự án đã học được để làm tài sản quy trình cho các dự án tương lai.",
            "options": ["A. Đóng dự án cuối cùng", "B. Bài học kinh nghiệm (Lessons Learned Report)", "C. Báo cáo lưu trữ dự án", "D. Báo cáo tiến triển định kỳ"],
            "correct_answer": "B. Bài học kinh nghiệm (Lessons Learned Report)"
        },
        {
            "text": "Ba phương thức quản lý truyền thông cơ bản trong dự án bao gồm:",
            "options": ["A. Clone, Push, Pull", "B. Clone, Interactive, Push", "C. Interactive, Clone, Pull", "D. Interactive (Tương tác trực tiếp), Push (Đẩy đi), Pull (Kéo về)"],
            "correct_answer": "D. Interactive (Tương tác trực tiếp), Push (Đẩy đi), Pull (Kéo về)"
        }
    ],
    "p35": [ # index 667: Kết thúc mỗi Sprint...
        {
            "text": "Kết thúc mỗi Sprint trong Scrum, Nhóm Phát triển (Development Team) bắt buộc phải chuyển giao kết quả gì?",
            "options": [
                "A. Một bản thiết kế hoàn chỉnh trên giấy của toàn bộ sản phẩm",
                "B. Một bản mẫu giao diện người dùng thử nghiệm",
                "C. Một phần tăng trưởng chuyển giao được của sản phẩm (Potentially Shippable Increment)",
                "D. Bất cứ tài liệu nào nhóm hoàn thành được"
            ],
            "correct_answer": "C. Một phần tăng trưởng chuyển giao được của sản phẩm (Potentially Shippable Increment)"
        },
        {
            "text": "Điền từ còn thiếu vào Tuyên ngôn Agile: 'Phản hồi với …… hơn là bám sát kế hoạch':",
            "options": ["A. Người dùng", "B. Sự thay đổi", "C. Môi trường công nghệ", "D. Khách hàng"],
            "correct_answer": "B. Sự thay đổi"
        },
        {
            "text": "Điền từ còn thiếu vào Tuyên ngôn Agile: 'Cá nhân và …… hơn là quy trình và ……':",
            "options": ["A. Sự tương tác, các công cụ", "B. Các chuyên gia, dự án", "C. Nhóm làm việc, các công cụ", "D. Sự tương tác, các hợp đồng"],
            "correct_answer": "A. Sự tương tác, các công cụ"
        },
        {
            "text": "Phát biểu: 'Đặc điểm của các phương pháp Agile là dựa trên một bảng kế hoạch đầy đủ, chi tiết cố định từ đầu' là Đúng hay Sai?",
            "options": ["A. Đúng", "B. Sai"],
            "correct_answer": "B. Sai"
        }
    ],
    "p37": [ # index 668: Phát biểu đúng về Development team...
        {
            "text": "Trong khung làm việc Scrum, đặc điểm nổi bật nhất của Development Team (Nhóm phát triển) là gì?",
            "options": [
                "A. Nhóm chỉ chuyên tìm kiếm lỗi và các điểm hạn chế",
                "B. Là nhóm tự tổ chức (Self-organizing) và liên chức năng (Cross-functional)",
                "C. Thành viên làm việc cho 5 dự án khác nhau cùng lúc",
                "D. Nhóm chịu sự chỉ đạo trực tiếp từng đầu việc từ Scrum Master"
            ],
            "correct_answer": "B. Là nhóm tự tổ chức (Self-organizing) và liên chức năng (Cross-functional)"
        },
        {
            "text": "Kỹ thuật Quản lý giá trị thu được EVM (Earned Value Management) được dùng để làm gì?",
            "options": [
                "A. Đo lường sự thực hiện dự án so với đường cơ sở và báo cáo hiện trạng ngân sách",
                "B. Dự báo tiến triển tương lai về thời gian và chi phí khi kết thúc dự án (EAC, ETC)",
                "C. Cả A và B đều đúng",
                "D. Cả A và B đều sai"
            ],
            "correct_answer": "C. Cả A và B đều đúng"
        },
        {
            "text": "Một công việc có ước lượng thời gian khả dĩ M = 5 ngày, lạc quan O = 4 ngày, bi quan P = 12 ngày. Sử dụng phương pháp PERT, thời gian kỳ vọng (Te) hoàn thành công việc là bao nhiêu ngày?",
            "options": ["A. 5 ngày", "B. 8 ngày", "C. 7 ngày", "D. 6 ngày"],
            "correct_answer": "D. 6 ngày"
        }
    ],
    "p38_1": [ # index 669: Kỹ thuật phân tích rủi ro định lượng & WBS...
        {
            "text": "Kỹ thuật nào sau đây được sử dụng để Phân tích rủi ro định lượng (Quantitative Risk Analysis)?",
            "options": ["A. Biểu đồ Pareto", "B. Kỹ thuật Delphi", "C. Ma trận xác suất / ảnh hưởng (P-I Matrix)", "D. Kỹ thuật mô phỏng Monte Carlo"],
            "correct_answer": "D. Kỹ thuật mô phỏng Monte Carlo"
        },
        {
            "text": "Chọn phát biểu SAI về Cấu trúc phân rã công việc (WBS) trong quản lý dự án:",
            "options": [
                "A. WBS cung cấp cơ sở để lập kế hoạch tiến độ, chi phí và quản lý thay đổi",
                "B. WBS là cây phân cấp các nhóm công việc xác định 100% phạm vi tổng thể dự án",
                "C. WBS là công cụ nền tảng thiết yếu khi quản lý dự án CNTT",
                "D. WBS là công cụ tùy chọn không cần thiết khi quản lý dự án CNTT"
            ],
            "correct_answer": "D. WBS là công cụ tùy chọn không cần thiết khi quản lý dự án CNTT"
        }
    ],
    "p38_2": [ # index 670: Tuyên ngôn Agile, EMV, CMMI, Scrum Master
        {
            "text": "Phát biểu nào sau đây KHÔNG PHẢI là một trong 4 giá trị cốt lõi của Tuyên ngôn Agile?",
            "options": [
                "A. Phản hồi với thay đổi hơn là bám sát kế hoạch",
                "B. Quy trình và công cụ hơn là cá nhân và tương tác",
                "C. Cộng tác với khách hàng hơn là đàm phán hợp đồng",
                "D. Phần mềm chạy tốt hơn là tài liệu đầy đủ"
            ],
            "correct_answer": "B. Quy trình và công cụ hơn là cá nhân và tương tác"
        },
        {
            "text": "Sử dụng phân tích Giá trị tiền tệ mong đợi (EMV): Nhà cung cấp 1 (70% thành công, lợi nhuận $25.000); NCC 2 (80% thành công, lợi nhuận $22.000); NCC 3 (85% thành công, lợi nhuận $20.000); NCC 4 (90% thành công, lợi nhuận $18.000). Bạn nên chọn nhà cung cấp nào có EMV cao nhất?",
            "options": ["A. Nhà cung cấp 1 ($17.500)", "B. Nhà cung cấp 2 ($17.600)", "C. Nhà cung cấp 3 ($17.000)", "D. Nhà cung cấp 4 ($16.200)"],
            "correct_answer": "B. Nhà cung cấp 2 ($17.600)"
        },
        {
            "text": "Chọn phát biểu SAI khi nói về các tiêu chuẩn và mô hình quản lý chất lượng:",
            "options": [
                "A. CMMI là bộ tiêu chuẩn quốc tế bắt buộc về kiểm thử phần mềm",
                "B. Six Sigma là một hệ phương pháp cải tiến quy trình dựa trên thống kê",
                "C. ISO 9001 là bộ tiêu chuẩn quốc tế về hệ thống quản lý chất lượng",
                "D. Các tổ chức có thể kết hợp áp dụng cả CMMI và ISO 9001"
            ],
            "correct_answer": "A. CMMI là bộ tiêu chuẩn quốc tế bắt buộc về kiểm thử phần mềm"
        },
        {
            "text": "Chọn phát biểu ĐÚNG về vai trò của Scrum Master trong khung làm việc Scrum:",
            "options": [
                "A. Scrum Master là Project Manager có toàn quyền phân công công việc",
                "B. Scrum Master là Team Leader chịu trách nhiệm kỹ thuật chính",
                "C. Scrum Master là Servant Leader hỗ trợ gỡ bỏ rào cản và giúp nhóm nâng cao hiệu quả",
                "D. Scrum Master không tham gia vào các sự kiện Sprint Retrospective"
            ],
            "correct_answer": "C. Scrum Master là Servant Leader hỗ trợ gỡ bỏ rào cản và giúp nhóm nâng cao hiệu quả"
        }
    ],
    "p39": [ # index 671: Rủi ro, Fishbone, Product Owner, Communication channels
        {
            "text": "Một công ty quyết định không tham gia đấu thầu một dự án vì nhận thấy khả năng hoàn thành đúng hạn quá mong manh. Đây là chiến lược quản lý rủi ro nào?",
            "options": ["A. Chấp nhận rủi ro", "B. Né tránh rủi ro (Risk Avoidance)", "C. Chuyển giao rủi ro", "D. Giảm nhẹ rủi ro"],
            "correct_answer": "B. Né tránh rủi ro (Risk Avoidance)"
        },
        {
            "text": "Chọn phát biểu ĐÚNG về Biểu đồ nguyên nhân - kết quả (Fishbone / Biểu đồ xương cá Ishikawa):",
            "options": [
                "A. Là công cụ để quản lý chi phí dự án",
                "B. Là công cụ để quản lý tiến độ thời gian",
                "C. Là công cụ phân tích chất lượng để tìm ra nguyên nhân gốc rễ (Root Cause)",
                "D. Là công cụ tính toán đường găng dự án"
            ],
            "correct_answer": "C. Là công cụ phân tích chất lượng để tìm ra nguyên nhân gốc rễ (Root Cause)"
        },
        {
            "text": "Chọn phát biểu ĐÚNG về vai trò của Product Owner trong Scrum:",
            "options": [
                "A. Product Owner chỉ được tham gia cuộc họp khi Development Team yêu cầu",
                "B. Product Owner là người quyết định nghiệm thu chấp nhận hoặc từ chối sản phẩm tăng trưởng",
                "C. Product Owner không được phép thay đổi thứ tự ưu tiên của Product Backlog",
                "D. Product Owner không phải là đại diện cho tiếng nói và lợi ích của khách hàng"
            ],
            "correct_answer": "B. Product Owner là người quyết định nghiệm thu chấp nhận hoặc từ chối sản phẩm tăng trưởng"
        },
        {
            "text": "Một nhóm dự án có 7 thành viên (kể cả Project Manager). Nếu bổ sung thêm 2 thành viên mới (thành 9 người), thì số lượng kênh truyền thông N*(N-1)/2 của dự án sẽ tăng thêm bao nhiêu kênh?",
            "options": ["A. Tăng 2 kênh", "B. Tăng 19 kênh", "C. Tăng 15 kênh", "D. Tăng 4 kênh"],
            "correct_answer": "C. Tăng 15 kênh"
        }
    ],
    "p41": [ # index 674: Mục đích QLDA & Sprint meetings
        {
            "text": "Phát biểu nào sau đây SAI khi nói về mục đích của Quản lý dự án?",
            "options": [
                "A. Cắt giảm tối đa mọi chi phí phát triển dự án bất chấp chất lượng sản phẩm",
                "B. Mang lại sự hài lòng cao nhất cho khách hàng và các bên liên quan",
                "C. Hoàn thành dự án trong phạm vi, thời gian và ngân sách đã cam kết",
                "D. Đạt được các mục tiêu kinh doanh chiến lược đã đề ra"
            ],
            "correct_answer": "A. Cắt giảm tối đa mọi chi phí phát triển dự án bất chấp chất lượng sản phẩm"
        },
        {
            "text": "Trong khung làm việc Scrum, một Sprint chuẩn bao gồm các cuộc họp (sự kiện) nào sau đây?",
            "options": [
                "A. Sprint Planning, Daily Scrum, Sprint Retrospective",
                "B. Sprint Planning, Daily Scrum, Sprint Review, Sprint Retrospective",
                "C. Daily Scrum, Sprint Review, Sprint Retrospective",
                "D. Kick-off Meeting, Sprint Planning, Daily Scrum, Sprint Review"
            ],
            "correct_answer": "B. Sprint Planning, Daily Scrum, Sprint Review, Sprint Retrospective"
        }
    ],
    "fill_3": [ # index 548: QLDA là việc áp dụng...
        {
            "text": "Quản lý dự án là việc áp dụng ________________________ vào các hoạt động của dự án nhằm đáp ứng đầy đủ các yêu cầu đã đề ra.",
            "options": [
                "A. Kiến thức, kỹ năng, công cụ và kỹ thuật",
                "B. Tài chính, thiết bị và công nghệ mới",
                "C. Quy trình pháp lý và chính sách nhà nước",
                "D. Nhân lực tạm thời và tài nguyên dư thừa"
            ],
            "correct_answer": "A. Kiến thức, kỹ năng, công cụ và kỹ thuật"
        }
    ],
    "fill_8": [ # index 569: Tài liệu nền tảng trong quản lý dự án là gì?
        {
            "text": "Tài liệu kỹ thuật nền tảng, cơ sở cốt lõi để phân chia và quản lý phạm vi toàn bộ dự án là gì?",
            "options": [
                "A. Cấu trúc phân rã công việc (Work Breakdown Structure - WBS)",
                "B. Sơ đồ mạng CPM",
                "C. Sổ nhật ký rủi ro (Risk Register)",
                "D. Biểu đồ đường cong chữ S (S-Curve)"
            ],
            "correct_answer": "A. Cấu trúc phân rã công việc (Work Breakdown Structure - WBS)"
        }
    ]
}

# Collect questions from PDF 2
pdf2_pool = []
for q in pdf2_raw:
    raw_text = norm_nfc(q.get("question_text") or q.get("text") or "")
    if len(raw_text) < 10:
        continue
        
    # Check if this raw item is one of our concatenated / fill-in questions
    matched_split_key = None
    lower_t = raw_text.lower()
    
    if "không phải là một phần của trong ba ràng buộc" in lower_t:
        matched_split_key = "c1"
    elif "bao gồm việc đo tiến độ đạt được các mục tiêu" in lower_t:
        matched_split_key = "p7"
    elif "kế hoạch quản lý phạm vi được bao gồm trong tài liệu nào" in lower_t:
        matched_split_key = "p10"
    elif "là một kỹ thuật phân tích dùng để ước lượng thời gian tổng thể" in lower_t:
        matched_split_key = "p12"
    elif "công cụ nào sau đây là công công cụ để xác định thời gian dài nhất" in lower_t:
        matched_split_key = "p16"
    elif "ai là người được biết đến với công việc của mình về quản lý chất lượng ở nhật bản" in lower_t:
        matched_split_key = "p18"
    elif "process adjustments" in lower_t:
        matched_split_key = "p19"
    elif "quyết định không sử dụng bản phát hành sắp tới của phần mềm" in lower_t:
        matched_split_key = "p21"
    elif "quy trình nào không thuộc quản lý nhân lực" in lower_t:
        matched_split_key = "p25"
    elif "ghi lại những điều quan trọng mà mọi người đã học" in lower_t:
        matched_split_key = "p27"
    elif "kết thúc mỗi sprint, nhóm phát triển cần chuyển giao gì" in lower_t:
        matched_split_key = "p35"
    elif "phát biểu nào sau đây về agile và scrum là đúng" in lower_t:
        matched_split_key = "p37"
    elif "kỹ thuật nào sau đây dùng để phân tích rủi ro định lượng" in lower_t:
        matched_split_key = "p38_1"
    elif "phát biểu nào sau đây không là tuyên ngôn của agile" in lower_t:
        matched_split_key = "p38_2"
    elif "trong thời gian dự định là rất mong manh" in lower_t or "không cạnh tranh trong một gói thầu" in lower_t:
        matched_split_key = "p39"
    elif "sai về mục đích của quản lý dự án" in lower_t:
        matched_split_key = "p41"
    elif "qlda là việc áp dụng" in lower_t:
        matched_split_key = "fill_3"
    elif "tài liệu nền tảng trong quản lý dự án là gì" in lower_t:
        matched_split_key = "fill_8"
        
    if matched_split_key and matched_split_key in manual_split_map:
        for sq in manual_split_map[matched_split_key]:
            pdf2_pool.append({
                "source": q.get("source", "PDF2_Review"),
                "text": sq["text"],
                "options": sq["options"],
                "correct_answer": sq["correct_answer"],
                "explanation": generate_explanation(sq["text"], sq["correct_answer"]),
                "is_midterm": is_midterm(sq["text"])
            })
        continue
        
    # Standard PDF 2 item
    raw_opts = q.get("options", [])
    opts = []
    ca = None
    for o in raw_opts:
        opt_id = o.get("id", "").strip().upper()
        content = norm_nfc(o.get("content", ""))
        opt_str = f"{opt_id}. {content}"
        opts.append(opt_str)
        if o.get("is_red", False) and not ca:
            ca = opt_str
            
    fill_ans = q.get("fill_answer")
    if fill_ans and not ca:
        ca = f"A. {norm_nfc(fill_ans)}"
        if not opts:
            opts = [ca, "B. Phương án không chính xác 1", "C. Phương án không chính xác 2", "D. Phương án không chính xác 3"]
            
    if not ca and opts:
        ca = opts[0]
        
    if len(opts) < 2:
        opts = ["A. Đúng", "B. Sai"]
        if not ca: ca = "A. Đúng"
        
    pdf2_pool.append({
        "source": q.get("source", "PDF2_Review"),
        "text": raw_text,
        "options": opts,
        "correct_answer": ca or opts[0],
        "explanation": generate_explanation(raw_text, ca or opts[0]),
        "is_midterm": is_midterm(raw_text)
    })

print(f"✅ Đã tải và phân rã thành công {len(pdf2_pool)} câu hỏi chuẩn từ PDF 2 (IS208 Review).")

# ==============================================================
# 4. COMPREHENSIVE DEDUPLICATION ACROSS ALL SOURCES
# ==============================================================
print("\n🔍 BẮT ĐẦU QUÉT VÀ KHỬ TOÀN BỘ CÂU HỎI TRÙNG LẶP...")

combined_candidates = []
# Give preference to well-formed web questions, then PDF1, then PDF2
for q in web_pool:
    combined_candidates.append(q)
for q in pdf1_pool:
    combined_candidates.append(q)
for q in pdf2_pool:
    combined_candidates.append(q)

print(f"Tổng số ứng viên đầu vào: {len(combined_candidates)} câu.")

def calc_similarity(c1, c2):
    w1 = set(c1.split())
    w2 = set(c2.split())
    if not w1 or not w2:
        return 0.0
    jaccard = len(w1 & w2) / len(w1 | w2)
    if jaccard < 0.65:
        return jaccard
    seq = SequenceMatcher(None, c1, c2).ratio()
    return max(jaccard, seq)

unique_questions = []
duplicate_records = []
norm_index_map = {}

for cand in combined_candidates:
    c_clean = clean_key(cand["text"])
    if len(c_clean) < 8:
        continue
        
    # Check exact match
    if c_clean in norm_index_map:
        existing_idx = norm_index_map[c_clean]
        duplicate_records.append({
            "type": "EXACT",
            "similarity": 1.0,
            "kept": unique_questions[existing_idx]["text"],
            "kept_source": unique_questions[existing_idx]["source"],
            "discarded": cand["text"],
            "discarded_source": cand["source"]
        })
        continue
        
    # Check fuzzy match against existing
    is_fuzzy_dup = False
    for existing_idx, existing_q in enumerate(unique_questions):
        e_clean = clean_key(existing_q["text"])
        sim = calc_similarity(c_clean, e_clean)
        if sim >= 0.82:
            is_fuzzy_dup = True
            duplicate_records.append({
                "type": "FUZZY",
                "similarity": round(sim, 3),
                "kept": existing_q["text"],
                "kept_source": existing_q["source"],
                "discarded": cand["text"],
                "discarded_source": cand["source"]
            })
            break
            
    if is_fuzzy_dup:
        continue
        
    # Standardize options to strictly 2 to 4 options
    opts = cand["options"]
    if len(opts) > 4:
        opts = opts[:4]
    elif len(opts) < 2:
        opts = ["A. Đúng", "B. Sai"]
        
    cand["options"] = opts
    
    # Check correct answer matches options
    ca = cand.get("correct_answer", "")
    has_match = False
    for o in opts:
        if ca.strip() and (ca.strip() == o.strip() or ca.strip() in o.strip() or o.strip() in ca.strip()):
            has_match = True
            break
    if not has_match and len(opts) > 0:
        cand["correct_answer"] = opts[0]
        
    idx = len(unique_questions)
    unique_questions.append(cand)
    norm_index_map[c_clean] = idx

print(f"\n🎉 KẾT QUẢ KHỬ TRÙNG LẶP:")
print(f"  - Tổng số câu hỏi sau khi khử trùng hoàn toàn: {len(unique_questions)} câu độc bản.")
print(f"  - Số lượng câu trùng lặp đã phát hiện và loại bỏ: {len(duplicate_records)} câu.")

midterm_count = sum(1 for q in unique_questions if q["is_midterm"])
print(f"  - Trong đó có: {midterm_count} câu hỏi trọng tâm ôn thi GIỮA KỲ.")

# Option length distribution check
opt_dist = defaultdict(int)
for q in unique_questions:
    opt_dist[len(q["options"])] += 1
print(f"  - Phân bổ số lượng phương án (Options): {dict(opt_dist)}")

# Save to output files
master_output = {
    "subject": "Quản Lý Dự Án CNTT",
    "total_unique_questions": len(unique_questions),
    "midterm_questions_count": midterm_count,
    "questions": unique_questions
}

with open("./data/qldacntt_master_questions.json", "w", encoding="utf-8") as f:
    json.dump(master_output, f, ensure_ascii=False, indent=2)

with open("./data/duplicate_audit_report.json", "w", encoding="utf-8") as f:
    json.dump({
        "total_duplicates_found": len(duplicate_records),
        "duplicates": duplicate_records
    }, f, ensure_ascii=False, indent=2)

print("💾 Đã lưu master dataset vào: backend/data/qldacntt_master_questions.json")
print("💾 Đã lưu báo cáo trùng lặp chi tiết vào: backend/data/duplicate_audit_report.json")
