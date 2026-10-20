import json

with open("./data/qldacntt_master_questions.json", "r", encoding="utf-8") as f:
    data = json.load(f)

qs = data["questions"]
print(f"Total questions: {len(qs)}")
bad = []
for idx, q in enumerate(qs):
    opts = q.get("options", [])
    if len(opts) < 2 or len(opts) > 6:
        bad.append((idx, q))

print(f"Found {len(bad)} bad option questions in master json.")
for idx, q in bad:
    src = q.get('source', '')
    opt_len = len(q.get('options', []))
    print(f"\n--- [{idx}] Source: {src} | Opt count: {opt_len} ---")
    print("Q:", q["text"][:100])
    for o_i, o in enumerate(q.get("options", [])):
        print(f"   ({o_i}) {o[:70]}")
