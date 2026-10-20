import fitz, re, json, unicodedata

def normalize_text(text):
    if not text:
        return ""
    text = unicodedata.normalize('NFC', text)
    text = re.sub(r'\s+', ' ', text)
    return text.strip()

def extract_pdf1(pdf_path):
    doc = fitz.open(pdf_path)
    lines = []
    for page_idx in range(1, len(doc)): # skip page 0
        page = doc[page_idx]
        blocks = page.get_text('dict')['blocks']
        for b in blocks:
            if 'lines' in b:
                for l in b['lines']:
                    line_text = ''
                    bold_chars = 0
                    total_chars = 0
                    for s in l['spans']:
                        t = s['text']
                        if any(w in t for w in ['Studocu', 'Downloaded by', 'Scan to open', 'lOMoARcPSD']):
                            continue
                        line_text += t
                        font = s['font']
                        flags = s['flags']
                        is_b = ('bold' in font.lower()) or (flags & 16 != 0)
                        if is_b:
                            bold_chars += len(t.strip())
                        total_chars += len(t.strip())
                    lt_clean = line_text.strip()
                    if lt_clean:
                        is_b_ratio = (bold_chars / max(1, total_chars)) > 0.5
                        lines.append({
                            'text': lt_clean,
                            'is_bold': is_b_ratio,
                            'page': page_idx + 1
                        })
    
    questions = []
    curr_q = None
    for l in lines:
        txt = l['text']
        # Check start of question
        # Patterns: 'Câu 1:', 'Cau 1', 'Câu 1.', '1.' (if 1-3 digits followed by dot)
        q_match = re.match(r'^(?:Câu|Cau)\s+(\d+)[\s:.-]*(.*)', txt, re.IGNORECASE)
        
        if q_match:
            if curr_q:
                questions.append(curr_q)
            curr_q = {
                'source': f'PDF1_123DOC_p{l["page"]}',
                'num': q_match.group(1),
                'text': normalize_text(q_match.group(2)),
                'options': [],
                'page': l['page'],
                'is_q_bold': l['is_bold']
            }
        elif curr_q is not None:
            # Check option: A. B. C. D. or OA. OB. etc.
            opt_match = re.match(r'^(O?[A-G])[\.\)]\s*(.*)', txt)
            if opt_match:
                opt_id = opt_match.group(1).upper()
                opt_content = normalize_text(opt_match.group(2))
                curr_q['options'].append({
                    'id': opt_id,
                    'content': opt_content,
                    'is_bold': l['is_bold']
                })
            else:
                if curr_q['options']:
                    curr_q['options'][-1]['content'] = normalize_text(curr_q['options'][-1]['content'] + ' ' + txt)
                    if l['is_bold']:
                        curr_q['options'][-1]['is_bold'] = True
                else:
                    curr_q['text'] = normalize_text(curr_q['text'] + ' ' + txt)
    if curr_q:
        questions.append(curr_q)
    return questions

def extract_pdf2(pdf_path):
    doc = fitz.open(pdf_path)
    lines = []
    current_chapter = "Tổng quan"
    for page_idx in range(1, len(doc)):
        page = doc[page_idx]
        blocks = page.get_text('dict')['blocks']
        for b in blocks:
            if 'lines' in b:
                for l in b['lines']:
                    line_text = ''
                    red_chars = 0
                    bold_chars = 0
                    total_chars = 0
                    for s in l['spans']:
                        t = s['text']
                        if any(w in t for w in ['Studocu', 'Downloaded by', 'Scan to open', 'lOMoARcPSD']):
                            continue
                        line_text += t
                        color = s['color']
                        font = s['font']
                        flags = s['flags']
                        r = (color >> 16) & 0xFF
                        g = (color >> 8) & 0xFF
                        b_col = color & 0xFF
                        is_r = (r > 180 and g < 70 and b_col < 70)
                        if is_r:
                            red_chars += len(t.strip())
                        is_b = ('bold' in font.lower()) or (flags & 16 != 0)
                        if is_b:
                            bold_chars += len(t.strip())
                        total_chars += len(t.strip())
                    lt_clean = line_text.strip()
                    if lt_clean:
                        lines.append({
                            'text': lt_clean,
                            'is_red': (red_chars / max(1, total_chars)) > 0.4,
                            'is_bold': (bold_chars / max(1, total_chars)) > 0.5,
                            'page': page_idx + 1
                        })

    questions = []
    curr_q = None
    curr_chapter = "Chương 1"
    
    for l in lines:
        txt = l['text']
        if 'CHƯƠNG' in txt.upper() or 'ĐỀ ÔN TẬP' in txt.upper():
            curr_chapter = txt
            continue
        
        # Check start of question: '1.', '2.', 'Câu 1:'
        q_match = re.match(r'^(?:Câu|Cau)?\s*(\d+)[\.\)]\s*(.*)', txt)
        # Avoid option lines like 'a.', 'b.', 'c.', 'd.'
        is_opt = re.match(r'^[a-gA-G][\.\)]\s+', txt)
        
        # Special case: questions without number but ending with question mark or fill in the blank '____'
        is_unnum_q = (not q_match and not is_opt and len(txt) > 25 and ('?' in txt or '____' in txt or 'nào sau đây' in txt or 'là gì' in txt))
        
        if (q_match and not is_opt) or (is_unnum_q and (curr_q is None or len(curr_q['options']) >= 2)):
            if curr_q:
                questions.append(curr_q)
            q_num = q_match.group(1) if q_match else str(len(questions) + 1)
            q_txt = q_match.group(2) if q_match else txt
            curr_q = {
                'source': f'PDF2_Review_p{l["page"]}',
                'chapter': curr_chapter,
                'num': q_num,
                'text': normalize_text(q_txt),
                'options': [],
                'page': l['page'],
                'has_fill_answer': None
            }
        elif curr_q is not None:
            opt_match = re.match(r'^([a-gA-G])[\.\)]\s*(.*)', txt)
            if opt_match:
                curr_q['options'].append({
                    'id': opt_match.group(1).upper(),
                    'content': normalize_text(opt_match.group(2)),
                    'is_red': l['is_red']
                })
            else:
                if txt.startswith('Đáp án:'):
                    curr_q['has_fill_answer'] = normalize_text(txt.replace('Đáp án:', ''))
                elif curr_q['options']:
                    curr_q['options'][-1]['content'] = normalize_text(curr_q['options'][-1]['content'] + ' ' + txt)
                    if l['is_red']:
                        curr_q['options'][-1]['is_red'] = True
                else:
                    # check if this line itself is colored red (answer to fill-in question)
                    if l['is_red']:
                        curr_q['has_fill_answer'] = normalize_text(txt)
                    else:
                        curr_q['text'] = normalize_text(curr_q['text'] + ' ' + txt)

    if curr_q:
        questions.append(curr_q)
    return questions

q1 = extract_pdf1('/Users/nguyenhoangminh/Documents/PBL - Công nghệ phần mềm/quản lý dự án công nghệ thông tin/[studocu.com] - Tổng hợp câu hỏi trắc nghiệm quản trị dự án CNTT - Môn 123DOC.pdf')
q2 = extract_pdf2('/Users/nguyenhoangminh/Documents/PBL - Công nghệ phần mềm/quản lý dự án công nghệ thông tin/[studocu.com] - Trắc nghiệm ôn tập Quản lý Dự án CNTT - QLDA Exam Review.pdf')

print(f"Extracted from PDF 1 (123DOC): {len(q1)} questions")
print(f"Extracted from PDF 2 (Exam Review): {len(q2)} questions")

with open('backend/data/extracted_pdf1.json', 'w', encoding='utf-8') as f:
    json.dump(q1, f, ensure_ascii=False, indent=2)

with open('backend/data/extracted_pdf2.json', 'w', encoding='utf-8') as f:
    json.dump(q2, f, ensure_ascii=False, indent=2)
print("Saved extracted files to backend/data/extracted_pdf1.json & extracted_pdf2.json")
