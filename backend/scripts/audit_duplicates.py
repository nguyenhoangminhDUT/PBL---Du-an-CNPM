import json, re, unicodedata
from collections import defaultdict
from difflib import SequenceMatcher

def clean_text(t):
    if not t: return ""
    t = unicodedata.normalize("NFC", t).lower()
    t = re.sub(r"^(?:câu|cau)\s*\d+[\s:.-]*", "", t)
    t = re.sub(r"^[0-9]+[\s:.-]+", "", t)
    t = re.sub(r"[^\w\s]", "", t)
    t = re.sub(r"\s+", " ", t).strip()
    return t

# 1. Load web questions (375)
with open("./data/quan_ly_du_an_cntt.json", "r", encoding="utf-8") as f:
    web_sets = json.load(f)

web_qs = []
for s in web_sets:
    s_title = s.get("title", "")
    for q in s.get("questions", []):
        q_text = q.get("question_text") or q.get("text") or ""
        web_qs.append({
            "source": s_title,
            "text": q_text,
            "options": q.get("options", []),
            "correct_answer": q.get("correct_answer_content") or q.get("correct_answer", ""),
            "clean": clean_text(q_text)
        })

print(f"Total web questions: {len(web_qs)}")

# 2. Load PDF 1
with open("./data/pdf1_processed.json", "r", encoding="utf-8") as f:
    pdf1_qs = json.load(f)
for q in pdf1_qs:
    q["text"] = q.get("question_text") or q.get("text") or ""
    q["clean"] = clean_text(q["text"])
print(f"Total PDF 1 questions: {len(pdf1_qs)}")

# 3. Load PDF 2
with open("./data/pdf2_processed.json", "r", encoding="utf-8") as f:
    pdf2_qs = json.load(f)
for q in pdf2_qs:
    q["text"] = q.get("question_text") or q.get("text") or ""
    q["clean"] = clean_text(q["text"])
print(f"Total PDF 2 questions: {len(pdf2_qs)}")

# Check duplicates inside Web
web_map = defaultdict(list)
for idx, q in enumerate(web_qs):
    web_map[q["clean"]].append((idx, q))
internal_web_dups = {k: v for k, v in web_map.items() if len(v) > 1}
print(f"\n1. Internal duplicate groups in 375 Web questions: {len(internal_web_dups)}")
for k, v in internal_web_dups.items():
    sample_text = v[0][1]["text"][:70]
    print(f"  Group ({len(v)} occurrences): {sample_text}...")
    for idx, q in v:
        print(f"    - index {idx}: {q['source']}")

# Check duplicates inside PDF 1
pdf1_map = defaultdict(list)
for idx, q in enumerate(pdf1_qs):
    pdf1_map[q["clean"]].append((idx, q))
internal_pdf1_dups = {k: v for k, v in pdf1_map.items() if len(v) > 1}
print(f"\n2. Internal duplicate groups in PDF 1: {len(internal_pdf1_dups)}")
for k, v in internal_pdf1_dups.items():
    sample_text = v[0][1]["text"][:70]
    print(f"  Group ({len(v)} occurrences): {sample_text}...")
    for idx, q in v:
        print(f"    - index {idx}: {q.get('source', '')}")

# Check duplicates inside PDF 2
pdf2_map = defaultdict(list)
for idx, q in enumerate(pdf2_qs):
    pdf2_map[q["clean"]].append((idx, q))
internal_pdf2_dups = {k: v for k, v in pdf2_map.items() if len(v) > 1}
print(f"\n3. Internal duplicate groups in PDF 2: {len(internal_pdf2_dups)}")
for k, v in internal_pdf2_dups.items():
    sample_text = v[0][1]["text"][:70]
    print(f"  Group ({len(v)} occurrences): {sample_text}...")
    for idx, q in v:
        print(f"    - index {idx}: {q.get('source', '')}")

# Check Cross Duplicates: PDF1 vs Web
p1_vs_web = []
for p in pdf1_qs:
    match = web_map.get(p["clean"])
    if match:
        p1_vs_web.append((p, match))
print(f"\n4. Exact matches between PDF 1 and Web: {len(p1_vs_web)}")
for p, matches in p1_vs_web[:5]:
    print(f"  P1 vs Web: {p['text'][:60]}... (matched with {len(matches)} web qs)")

# Check Cross Duplicates: PDF2 vs Web
p2_vs_web = []
for p in pdf2_qs:
    match = web_map.get(p["clean"])
    if match:
        p2_vs_web.append((p, match))
print(f"\n5. Exact matches between PDF 2 and Web: {len(p2_vs_web)}")
for p, matches in p2_vs_web[:5]:
    print(f"  P2 vs Web: {p['text'][:60]}... (matched with {len(matches)} web qs)")

# Check Cross Duplicates: PDF2 vs PDF1
p2_vs_p1 = []
for p in pdf2_qs:
    match = pdf1_map.get(p["clean"])
    if match:
        p2_vs_p1.append((p, match))
print(f"\n6. Exact matches between PDF 2 and PDF 1: {len(p2_vs_p1)}")
for p, matches in p2_vs_p1[:5]:
    print(f"  P2 vs P1: {p['text'][:60]}... (matched with {len(matches)} p1 qs)")

# 7. Fuzzy matching check across ALL pairs
print("\n--- 7. FUZZY DUPLICATE ANALYSIS (Similarity > 0.80) ---")
all_items = []
for q in web_qs:
    all_items.append({"source": f"Web: {q['source']}", "text": q["text"], "clean": q["clean"], "options": q["options"], "ans": q["correct_answer"]})
for q in pdf1_qs:
    all_items.append({"source": f"PDF1: {q.get('source', '')}", "text": q["text"], "clean": q["clean"], "options": q.get("options", []), "ans": q.get("correct_answer_content", "")})
for q in pdf2_qs:
    all_items.append({"source": f"PDF2: {q.get('source', '')}", "text": q["text"], "clean": q["clean"], "options": q.get("options", []), "ans": q.get("correct_answer_content", "")})

print(f"Total pool for fuzzy analysis: {len(all_items)} questions.")
fuzzy_pairs = []
for i in range(len(all_items)):
    c1 = all_items[i]["clean"]
    w1 = set(c1.split())
    if len(w1) < 4: continue
    for j in range(i + 1, len(all_items)):
        c2 = all_items[j]["clean"]
        w2 = set(c2.split())
        if len(w2) < 4: continue
        # Quick token overlap filter
        inter = len(w1 & w2)
        union = len(w1 | w2)
        jaccard = inter / union
        if jaccard > 0.60:
            ratio = SequenceMatcher(None, c1, c2).ratio()
            if ratio >= 0.75:
                fuzzy_pairs.append((i, j, ratio, all_items[i], all_items[j]))

print(f"Total fuzzy duplicate pairs found: {len(fuzzy_pairs)}")
for idx1, idx2, r, item1, item2 in fuzzy_pairs:
    print(f"  [{r:.2f}] '{item1['text'][:55]}...' ({item1['source'][:20]}) <==> '{item2['text'][:55]}...' ({item2['source'][:20]})")

