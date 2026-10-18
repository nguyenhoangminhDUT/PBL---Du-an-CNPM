const fs = require('fs');
const path = require('path');

const rawData = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/raw_ocr_results.json'), 'utf8'));

function cleanNoise(text) {
  if (!text) return "";
  return text
    // Strip moodle artifacts
    .replace(/(?:Not\s+y[eo]t\s+[ao]nswered|Chưa\s+trả\s+lời)/gi, "")
    .replace(/(?:Marked|Naked)\s+ou[tf]\s+of\s+[\d\.]+/gi, "")
    .replace(/Đạt\s+điểm\s+[\d,\.]+/gi, "")
    .replace(/[PTF1]?\s*(?:Flag|Hag|Hog|Pag)\s*(?:question|questian)?/gi, "")
    .replace(/Đặt\s+cờ/gi, "")
    .replace(/Time\s+le[tf]{2}\s*[\d:]+/gi, "")
    .replace(/Thời\s+gian\s+còn\s+lại:?\s*[\d:]+/gi, "")
    .replace(/Quiz\s+navigation[^\n]*/gi, "")
    .replace(/Finish\s+attempt[^\n]*/gi, "")
    .replace(/Next\s+page/gi, "")
    .replace(/Previous\s+page/gi, "")
    .replace(/Trang\s+(?:trước|tiếp)/gi, "")
    .replace(/Xong\s+bài\s+thi[^\n]*/gi, "")
    .replace(/Hiển\s+thị\s+gợi\s+ý/gi, "")
    .replace(/Hiền\s+thị\s+Gơi\s+ý/gi, "")
    .replace(/Xem\s+kết\s+quả/gi, "")
    .replace(/Xem\s+Két\s+qua/gi, "")
    .replace(/Câu\s+tiếp\s+theo/gi, "")
    .replace(/Quay\s+lại/gi, "")
    .replace(/Nhật\s+ký\s+kiểm\s+tra[^\n]*/gi, "")
    .replace(/Trang\s+chủ\s*\/[^\n]*/gi, "")
    .replace(/Thời\s+gian\s+bắt\s+đầu[^\n]*/gi, "")
    .replace(/Tình\s+trạng[^\n]*/gi, "")
    .replace(/Gửi\s+và\s+kết\s+thúc/gi, "")
    .replace(/Thu\s+gọn\s+bài\s+kiểm\s+tra/gi, "")
    .replace(/\bquestion\b/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}

function matchOption(line) {
  const m = line.match(/^(?:[O•o●\*\-Q]\s*)?([a-d])[\.\)]\s*(.*)/i) || 
            line.match(/^[O•o●\*\-Q]\s+([a-d])\s+(.*)/i);
  if (m) {
    return {
      key: m[1].toLowerCase(),
      text: m[2].trim()
    };
  }
  return null;
}

function normalizeKey(str) {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\w\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

const extractedQuestions = [];

for (const item of rawData) {
  const fullText = item.lines.join("\n");
  
  // Split using question markers
  const qMarkerRegex = /(?:^|\n)\s*(?:Question|Quesfion|Gunsfion|Donstion|Questais|Coenion|Toet|Câu)\s*\d+[\/:\s]*/gi;
  
  const matches = [];
  let match;
  while ((match = qMarkerRegex.exec(fullText)) !== null) {
    matches.push({ index: match.index, length: match[0].length });
  }

  if (matches.length === 0) {
    matches.push({ index: 0, length: 0 });
  }

  for (let i = 0; i < matches.length; i++) {
    const start = matches[i].index + matches[i].length;
    const end = i + 1 < matches.length ? matches[i + 1].index : fullText.length;
    const block = fullText.substring(start, end);
    const lines = block.split("\n");

    let qLines = [];
    let opts = [];
    let currentOpt = null;

    for (let l of lines) {
      l = l.trim();
      if (!l) continue;

      const opt = matchOption(l);
      if (opt) {
        currentOpt = {
          key: opt.key,
          text: opt.text
        };
        opts.push(currentOpt);
      } else if (currentOpt) {
        currentOpt.text += " " + l;
      } else {
        qLines.push(l);
      }
    }

    const cleanQ = cleanNoise(qLines.join(" "));
    const cleanOpts = opts.map(o => ({
      key: o.key,
      text: cleanNoise(o.text)
    })).filter(o => o.text.length > 2);

    // Keep questions that have reasonable length and at least 2 options
    if (cleanQ.length >= 10 && cleanOpts.length >= 2) {
      extractedQuestions.push({
        rawQuestion: cleanQ,
        options: cleanOpts,
        source: `${item.folder}/${item.fileName}`
      });
    }
  }
}

console.log(`Total parsed questions: ${extractedQuestions.length}`);

// Deduplicate questions by key similarity
const clusters = [];
for (const q of extractedQuestions) {
  let norm = normalizeKey(q.rawQuestion)
    .replace(/^\d+\s*/, "")
    .replace(/^(phat bieu nao|chon cau|trong cac|mo ta nao|theo ban|hay chi ra|cau hoi|cau)\s*/i, "")
    .slice(0, 40);

  if (norm.length < 8) continue;

  let found = false;
  for (const c of clusters) {
    let cNorm = normalizeKey(c.question)
      .replace(/^\d+\s*/, "")
      .replace(/^(phat bieu nao|chon cau|trong cac|mo ta nao|theo ban|hay chi ra|cau hoi|cau)\s*/i, "")
      .slice(0, 40);

    if (norm === cNorm || norm.includes(cNorm) || cNorm.includes(norm)) {
      c.count++;
      c.sources.push(q.source);
      // Pick best version with 4 options or longer text
      if (q.options.length > c.options.length || 
         (q.options.length === c.options.length && q.rawQuestion.length > c.question.length)) {
        c.question = q.rawQuestion;
        c.options = q.options;
      }
      found = true;
      break;
    }
  }

  if (!found) {
    clusters.push({
      id: clusters.length + 1,
      question: q.rawQuestion,
      options: q.options,
      count: 1,
      sources: [q.source]
    });
  }
}

console.log(`Clustered into ${clusters.length} unique questions.`);

// Sort by count descending (most frequent exam questions first)
clusters.sort((a, b) => b.count - a.count);

fs.writeFileSync(
  path.join(__dirname, '../data/cleaned_clusters.json'),
  JSON.stringify(clusters, null, 2),
  'utf8'
);
console.log("Saved cleaned clusters to backend/data/cleaned_clusters.json");
