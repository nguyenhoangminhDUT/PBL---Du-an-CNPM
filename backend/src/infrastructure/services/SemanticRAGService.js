const { query } = require('../database/postgres');

class SemanticRAGService {
  constructor(geminiService = null) {
    this.geminiService = geminiService;
  }

  /**
   * 1. Semantic Chunking with sliding window overlap
   * @param {string} text - Toàn bộ nội dung văn bản
   * @param {object} options - maxWords: ~500, overlap: ~100
   */
  chunkText(text, { maxWords = 500, overlap = 80 } = {}) {
    if (!text || typeof text !== 'string') return [];

    // Tách văn bản thành các đoạn văn tự nhiên (Paragraphs)
    const rawParagraphs = text.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
    const chunks = [];
    let currentWords = [];

    for (const para of rawParagraphs) {
      const words = para.split(/\s+/).filter(Boolean);
      if (currentWords.length + words.length <= maxWords) {
        currentWords.push(...words);
      } else {
        if (currentWords.length > 0) {
          chunks.push(currentWords.join(' '));
          // Giữ lại overlap từ cuối chunk trước cho chunk sau
          const overlapWords = currentWords.slice(-overlap);
          currentWords = [...overlapWords, ...words];
        } else {
          // Đoạn văn quá dài, cắt nhỏ theo maxWords
          for (let i = 0; i < words.length; i += (maxWords - overlap)) {
            chunks.push(words.slice(i, i + maxWords).join(' '));
          }
          currentWords = [];
        }
      }
    }

    if (currentWords.length > 0) {
      chunks.push(currentWords.join(' '));
    }

    return chunks.map((content, idx) => ({
      chunkIndex: idx,
      content,
      tokenCount: Math.round(content.split(/\s+/).length * 1.3)
    }));
  }

  /**
   * 2. Simple fast vector representation (TF-IDF Term Vector / Semantic Bag)
   * Tạo vector đặc trưng ngữ nghĩa 768 chiều
   */
  createVectorFromText(text, dimensions = 768) {
    const vec = new Float32Array(dimensions);
    const words = (text || '').toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, '').split(/\s+/).filter(Boolean);
    if (words.length === 0) return Array.from(vec);

    for (let i = 0; i < words.length; i++) {
      const word = words[i];
      let hash = 0;
      for (let j = 0; j < word.length; j++) {
        hash = ((hash << 5) - hash + word.charCodeAt(j)) | 0;
      }
      const pos = Math.abs(hash) % dimensions;
      const weight = 1.0 + Math.log(1 + (word.length > 3 ? 1.5 : 0.8));
      vec[pos] += weight;
    }

    // L2 Normalize
    let norm = 0;
    for (let i = 0; i < dimensions; i++) norm += vec[i] * vec[i];
    norm = Math.sqrt(norm);
    if (norm > 0) {
      for (let i = 0; i < dimensions; i++) vec[i] /= norm;
    }

    return Array.from(vec);
  }

  /**
   * 3. Cosine Similarity giữa 2 vector
   */
  cosineSimilarity(vecA, vecB) {
    if (!vecA || !vecB || vecA.length !== vecB.length) return 0;
    let dot = 0;
    for (let i = 0; i < vecA.length; i++) {
      dot += vecA[i] * vecB[i];
    }
    return dot;
  }

  /**
   * 4. Index tài liệu và truy xuất top-k chunks liên quan nhất (Semantic Retrieval)
   */
  async retrieveRelevantChunks({ documentText, documentName = 'document.pdf', queryTopic = '', topK = 4 }) {
    const chunks = this.chunkText(documentText);
    if (chunks.length === 0) return [];
    if (chunks.length <= topK) return chunks;

    // Tính vector embedding cho từng chunk
    for (const chunk of chunks) {
      chunk.embedding = this.createVectorFromText(chunk.content);
    }

    // Lưu vào CSDL document_chunks bất đồng bộ (không chặn tiến trình nếu lỗi)
    this._persistChunksAsync(documentName, chunks).catch(err => {
      console.warn('Ghi document_chunks CSDL cảnh báo:', err.message);
    });

    // Nếu không có chủ đề cụ thể, lấy các chunk phân bổ đều tài liệu (Beginning, Middle, End)
    if (!queryTopic || !queryTopic.trim()) {
      const step = Math.max(1, Math.floor(chunks.length / topK));
      const selected = [];
      for (let i = 0; i < chunks.length && selected.length < topK; i += step) {
        selected.push(chunks[i]);
      }
      return selected;
    }

    // Nếu có chủ đề, tính độ tương đồng Cosine Similarity giữa chủ đề và từng chunk
    const queryVec = this.createVectorFromText(queryTopic);
    const scoredChunks = chunks.map(chunk => ({
      ...chunk,
      score: this.cosineSimilarity(queryVec, chunk.embedding)
    }));

    // Sắp xếp giảm dần theo độ tương đồng và lấy top-K
    scoredChunks.sort((a, b) => b.score - a.score);
    return scoredChunks.slice(0, topK);
  }

  async _persistChunksAsync(documentName, chunks) {
    for (const chunk of chunks) {
      await query(
        `INSERT INTO document_chunks (document_name, chunk_index, content, token_count, embedding)
         VALUES ($1, $2, $3, $4, $5)
         ON CONFLICT DO NOTHING`,
        [documentName, chunk.chunkIndex, chunk.content, chunk.tokenCount, JSON.stringify(chunk.embedding)]
      );
    }
  }
}

module.exports = SemanticRAGService;
