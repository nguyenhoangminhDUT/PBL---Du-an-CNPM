import fitz, re, json, unicodedata
from difflib import SequenceMatcher

def norm(text):
    if not text:
        return ""
    text = unicodedata.normalize('NFC', text)
    text = re.sub(r'\s+', ' ', text)
    return text.strip()

def clean_for_match(text):
    if not text:
        return ""
    text = unicodedata.normalize('NFC', text).lower()
    text = re.sub(r'^(?:câu|cau)?\s*\d+[\s:.-]*', '', text)
    text = re.sub(r'[^\w\s]', '', text)
    text = re.sub(r'\s+', ' ', text).strip()
    return text

print("=== BẮT ĐẦU TRÍCH XUẤT VÀ XỬ LÝ 2 FILE PDF ===")

# 1. PARSE PDF 1 (123DOC)
doc1 = fitz.open('/Users/nguyenhoangminh/Documents/PBL - Công nghệ phần mềm/quản lý dự án công nghệ thông tin/[studocu.com] - Tổng hợp câu hỏi trắc nghiệm quản trị dự án CNTT - Môn 123DOC.pdf')

pdf1_raw_questions = []
curr_q = None

for page_idx in range(1, len(doc1)):
    page = doc1[page_idx]
    blocks = page.get_text('dict')['blocks']
    for b in blocks:
        if 'lines' in b:
            for l in b['lines']:
                for s in l['spans']:
                    t = s['text']
                    if any(w in t for w in ['Studocu', 'Downloaded by', 'Scan to open', 'lOMoARcPSD']):
                        continue
                    t_clean = t.strip()
                    if not t_clean:
                        continue
                    is_bold = ('bold' in s['font'].lower()) or (s['flags'] & 16 != 0)
                    
                    q_m = re.match(r'^(?:Câu|Cau)\s+(\d+)[\s:.-]*(.*)', t_clean, re.IGNORECASE)
                    if q_m:
                        if curr_q:
                            pdf1_raw_questions.append(curr_q)
                        curr_q = {
                            'source': f'PDF1_123DOC_p{page_idx+1}',
                            'num': q_m.group(1),
                            'text': norm(q_m.group(2)),
                            'options': [],
                            'page': page_idx + 1
                        }
                    elif curr_q is not None:
                        opt_m = re.match(r'^(O?[A-G])[\.\)]\s*(.*)', t_clean)
                        if opt_m:
                            curr_q['options'].append({
                                'raw_id': opt_m.group(1),
                                'content': norm(opt_m.group(2)),
                                'is_bold': is_bold
                            })
                        else:
                            if curr_q['options']:
                                curr_q['options'][-1]['content'] = norm(curr_q['options'][-1]['content'] + ' ' + t_clean)
                                if is_bold:
                                    curr_q['options'][-1]['is_bold'] = True
                            else:
                                curr_q['text'] = norm(curr_q['text'] + ' ' + t_clean)

if curr_q:
    pdf1_raw_questions.append(curr_q)

print(f"Trích xuất thành công {len(pdf1_raw_questions)} câu từ PDF 1 (123DOC).")

# 2. PARSE PDF 2 (QLDA Exam Review)
doc2 = fitz.open('/Users/nguyenhoangminh/Documents/PBL - Công nghệ phần mềm/quản lý dự án công nghệ thông tin/[studocu.com] - Trắc nghiệm ôn tập Quản lý Dự án CNTT - QLDA Exam Review.pdf')

pdf2_raw_questions = []
curr_q2 = None
curr_chapter = "Chương 1: Tổng quan quản lý dự án"

for page_idx in range(1, len(doc2)):
    page = doc2[page_idx]
    blocks = page.get_text('dict')['blocks']
    for b in blocks:
        if 'lines' in b:
            for l in b['lines']:
                line_text = ''
                red_chars = 0
                total_chars = 0
                for s in l['spans']:
                    t = s['text']
                    if any(w in t for w in ['Studocu', 'Downloaded by', 'Scan to open', 'lOMoARcPSD']):
                        continue
                    line_text += t
                    color = s['color']
                    r = (color >> 16) & 0xFF
                    g = (color >> 8) & 0xFF
                    b_col = color & 0xFF
                    if r > 180 and g < 70 and b_col < 70:
                        red_chars += len(t.strip())
                    total_chars += len(t.strip())
                
                lt_clean = norm(line_text)
                if not lt_clean:
                    continue
                is_red = (red_chars > 0 and (red_chars / max(1, total_chars)) > 0.4)
                
                if 'CHƯƠNG' in lt_clean.upper() or 'ĐỀ ÔN TẬP' in lt_clean.upper():
                    curr_chapter = lt_clean
                    continue
                
                q_m = re.match(r'^(?:Câu|Cau)?\s*(\d+)[\.\)]\s*(.*)', lt_clean)
                is_opt = re.match(r'^[a-gA-G][\.\)]\s+', lt_clean)
                is_unnum_q = (not q_m and not is_opt and len(lt_clean) > 25 and ('?' in lt_clean or '____' in lt_clean or 'nào sau đây' in lt_clean or 'là gì' in lt_clean))
                
                if (q_m and not is_opt) or (is_unnum_q and (curr_q2 is None or len(curr_q2['options']) >= 2)):
                    if curr_q2:
                        pdf2_raw_questions.append(curr_q2)
                    q_num = q_m.group(1) if q_m else str(len(pdf2_raw_questions) + 1)
                    q_txt = q_m.group(2) if q_m else lt_clean
                    curr_q2 = {
                        'source': f'PDF2_Review_p{page_idx+1}',
                        'chapter': curr_chapter,
                        'num': q_num,
                        'text': norm(q_txt),
                        'options': [],
                        'page': page_idx + 1,
                        'fill_answer': None
                    }
                elif curr_q2 is not None:
                    opt_m = re.match(r'^([a-gA-G])[\.\)]\s*(.*)', lt_clean)
                    if opt_m:
                        curr_q2['options'].append({
                            'id': opt_m.group(1).upper(),
                            'content': norm(opt_m.group(2)),
                            'is_red': is_red
                        })
                    else:
                        if lt_clean.startswith('Đáp án:'):
                            curr_q2['fill_answer'] = norm(lt_clean.replace('Đáp án:', ''))
                        elif curr_q2['options']:
                            curr_q2['options'][-1]['content'] = norm(curr_q2['options'][-1]['content'] + ' ' + lt_clean)
                            if is_red:
                                curr_q2['options'][-1]['is_red'] = True
                        else:
                            if is_red:
                                curr_q2['fill_answer'] = norm(lt_clean)
                            else:
                                curr_q2['text'] = norm(curr_q2['text'] + ' ' + lt_clean)

if curr_q2:
    pdf2_raw_questions.append(curr_q2)

print(f"Trích xuất thành công {len(pdf2_raw_questions)} câu từ PDF 2 (QLDA Exam Review).")

with open('backend/data/pdf1_raw.json', 'w', encoding='utf-8') as f:
    json.dump(pdf1_raw_questions, f, ensure_ascii=False, indent=2)

with open('backend/data/pdf2_raw.json', 'w', encoding='utf-8') as f:
    json.dump(pdf2_raw_questions, f, ensure_ascii=False, indent=2)

