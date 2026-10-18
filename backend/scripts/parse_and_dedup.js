const fs = require('fs');
const path = require('path');

const rawData = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/raw_ocr_results.json'), 'utf8'));

function cleanNoise(text) {
  if (!text) return "";
  return text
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
    .replace(/question/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}

// Check if a line is an option marker
function matchOption(line) {
  // Matches: "O a. text", "• a. text", "O a text", "a. text", "A. text", "O. d. text", "O o. text"
  const m = line.match(/^(?:[O•o●\*\-Q]\s*)?([a-d])[\.\)]\s*(.*)/i);
  if (m) {
    return {
      key: m[1].toLowerCase(),
      text: m[2].trim()
    };
  }
  // Alternate match: "O a text" without period
  const m2 = line.match(/^[O•o●\*\-Q]\s+([a-d])\s+(.*)/i);
  if (m2) {
    return {
      key: m2[1].toLowerCase(),
      text: m2[2].trim()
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

const rawQuestions = [];

for (const fileItem of rawData) {
  const lines = fileItem.lines;
  
  // Segment the lines by Question markers
  // Line could be "Question 4", "Câu 2/ 26", "Question 10", etc.
  const qIndices = [];
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i].trim();
    if (/^(?:Question|Quesfion|Gunsfion|Donstion|Câu)\s*\d+/i.test(l) ||
        /\b(?:Question|Quesfion|Gunsfion|Donstion|Câu)\s*\d+[\/:\s]*/i.test(l)) {
      qIndices.push(i);
    }
  }

  // If no explicit Question marker found, treat whole file as 1 candidate question if it has options
  if (qIndices.length === 0) {
    qIndices.push(0);
  }

  for (let s = 0; s < qIndices.length; s++) {
    const startIdx = qIndices[s];
    const endIdx = s + 1 < qIndices.length ? qIndices[s + 1] : lines.length;
    const block = lines.slice(startIdx, endIdx);

    let qTextParts = [];
    let options = [];
    let currentOpt = null;
    let foundFirstOption = false;

    for (let i = 0; i < block.length; i++) {
      const line = block[i].trim();
      if (!line) continue;

      const opt = matchOption(line);
      if (opt) {
        foundFirstOption = true;
        currentOpt = {
          key: opt.key,
          text: opt.text
        };
        options.push(currentOpt);
      } else if (foundFirstOption && currentOpt) {
        // Append continuation to current option
        // But watch out for noise
        const cleaned = cleanNoise(line);
        if (cleaned && !/^(?:Question|Câu)\s*\d+/i.test(line)) {
          currentOpt.text += " " + cleaned;
        }
      } else {
        // Before options: Question body
        // Skip Question X header line
        if (/^(?:Question|Quesfion|Gunsfion|Donstion|Câu)\s*\d+[\/:\s]*/i.test(line) && line.length < 25) {
          continue;
        }
        const cleaned = cleanNoise(line);
        if (cleaned) {
          qTextParts.push(cleaned);
        }
      }
    }

    const fullQText = cleanNoise(qTextParts.join(" "));
    // Clean options text
    const cleanOpts = options.map(o => ({
      key: o.key,
      text: cleanNoise(o.text)
    })).filter(o => o.text.length > 0);

    if (fullQText.length > 10 && cleanOpts.length >= 2) {
      rawQuestions.push({
        rawQuestion: fullQText,
        options: cleanOpts,
        file: fileItem.fileName,
        folder: fileItem.folder
      });
    }
  }
}

console.log(`Parsed ${rawQuestions.length} raw question blocks with options from ${rawData.length} images.`);

// Deduplication
const dedupMap = new Map();

for (const q of rawQuestions) {
  // Normalize question text for grouping
  // Take first 50-80 chars of normalized text as key
  let norm = normalizeKey(q.rawQuestion);
  // Remove numbers at start like "1 ", "2 "
  norm = norm.replace(/^\d+\s*/, "");
  
  // Use first 60 chars of normalized text as deduplication cluster key
  const clusterKey = norm.slice(0, 65);

  if (!dedupMap.has(clusterKey)) {
    dedupMap.set(clusterKey, {
      questionText: q.rawQuestion,
      options: q.options,
      sources: [`${q.folder}/${q.file}`],
      count: 1
    });
  } else {
    const existing = dedupMap.get(clusterKey);
    existing.count++;
    existing.sources.push(`${q.folder}/${q.file}`);
    // If current version has more options or longer text, keep the cleaner/longer one
    if (q.options.length > existing.options.length || 
       (q.options.length === existing.options.length && q.rawQuestion.length > existing.questionText.length)) {
      existing.questionText = q.rawQuestion;
      existing.options = q.options;
    }
  }
}

const uniqueQuestions = Array.from(dedupMap.values());
console.log(`Found ${uniqueQuestions.length} UNIQUE questions after deduplication!`);

// Save parsed unique questions
fs.writeFileSync(
  path.join(__dirname, '../data/unique_parsed_questions.json'),
  JSON.stringify(uniqueQuestions, null, 2),
  'utf8'
);
console.log("Saved unique questions to backend/data/unique_parsed_questions.json");
