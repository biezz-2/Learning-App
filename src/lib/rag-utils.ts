import type { Difficulty, LksChunk, Question, RagSourceCitation } from '../types/learning.js';

const INDONESIAN_STOPWORDS = new Set([
  'yang', 'dan', 'di', 'ke', 'dari', 'pada', 'untuk', 'dengan', 'adalah', 'ini', 'itu',
  'atau', 'juga', 'dalam', 'tidak', 'akan', 'oleh', 'sebagai', 'dapat', 'bisa', 'jika',
  'agar', 'karena', 'sehingga', 'namun', 'tetapi', 'yaitu', 'yakni', 'apa', 'bagaimana',
  'mengapa', 'kenapa', 'tolong', 'jelaskan', 'beri', 'berikan', 'saya', 'aku', 'kamu',
  'kita', 'mereka', 'ada', 'sudah', 'belum', 'lebih', 'kurang', 'sangat', 'saat', 'ketika',
  'tentang', 'antara', 'sebuah', 'suatu', 'para', 'harus', 'maka', 'lalu', 'kemudian',
]);

export function normalizeVector(vec: number[], maxDim = 256): number[] {
  const sliced = vec.length > maxDim ? vec.slice(0, maxDim) : vec.slice();
  let normSq = 0;
  for (let i = 0; i < sliced.length; i++) {
    const v = Number(sliced[i]) || 0;
    normSq += v * v;
  }
  const norm = Math.sqrt(normSq);
  if (norm <= 1e-12) return sliced.map(() => 0);
  // Round to 4 decimals so embeddings stay compact inside Firestore documents
  return sliced.map((v) => Math.round(((Number(v) || 0) / norm) * 10_000) / 10_000);
}

export function cosineSimilarity(a: number[], b: number[]): number {
  if (a.length === 0 || b.length === 0) return 0;
  const len = Math.min(a.length, b.length);
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < len; i++) {
    const va = a[i]!;
    const vb = b[i]!;
    dot += va * vb;
    normA += va * va;
    normB += vb * vb;
  }
  const denom = Math.sqrt(normA) * Math.sqrt(normB);
  if (denom <= 1e-12) return 0;
  return dot / denom;
}

function tokenizeForSearch(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\u00c0-\u024f\s]/g, ' ')
    .split(/\s+/)
    .filter((tok) => tok.length >= 2 && !INDONESIAN_STOPWORDS.has(tok));
}

export function lexicalOverlapScore(query: string, text: string): number {
  const qTokens = Array.from(new Set(tokenizeForSearch(query)));
  if (qTokens.length === 0) return 0;
  const docTokens = new Set(tokenizeForSearch(text));
  if (docTokens.size === 0) return 0;

  let hits = 0;
  for (const qt of qTokens) {
    if (docTokens.has(qt)) {
      hits += 1;
    } else if (qt.length >= 4) {
      // Partial prefix match for Indonesian affixes (me-, ber-, -kan, -an)
      for (const dt of docTokens) {
        if (dt.includes(qt) || (dt.length >= 4 && qt.includes(dt))) {
          hits += 0.6;
          break;
        }
      }
    }
  }
  return Math.min(1, hits / qTokens.length);
}

export function chunkLksMarkdown(
  pages: Array<{ pageLabel: string; markdown: string }>,
  maxChars = 900,
  overlapChars = 120,
  maxChunks = 24
): LksChunk[] {
  const chunks: LksChunk[] = [];
  let seq = 1;

  for (const page of pages) {
    const pageLabel = (page.pageLabel || `Hal. ${seq}`).trim().slice(0, 40);
    const raw = (page.markdown || '').replace(/\r\n/g, '\n').trim();
    if (!raw) continue;

    // Split by markdown headings while keeping heading text
    const lines = raw.split('\n');
    const sections: Array<{ heading: string; paragraphs: string[] }> = [];
    let currentHeading = pageLabel;
    let currentParaLines: string[] = [];
    let currentParagraphs: string[] = [];

    const flushPara = () => {
      const joined = currentParaLines.join('\n').trim();
      if (joined) currentParagraphs.push(joined);
      currentParaLines = [];
    };

    const flushSection = () => {
      flushPara();
      if (currentParagraphs.length > 0) {
        sections.push({ heading: currentHeading, paragraphs: currentParagraphs });
        currentParagraphs = [];
      }
    };

    for (const line of lines) {
      const headingMatch = line.match(/^#{1,4}\s+(.+)$/);
      if (headingMatch) {
        flushSection();
        currentHeading = headingMatch[1]!.trim().slice(0, 100);
      } else if (line.trim() === '') {
        flushPara();
      } else {
        currentParaLines.push(line);
      }
    }
    flushSection();

    if (sections.length === 0) {
      sections.push({ heading: pageLabel, paragraphs: [raw] });
    }

    for (const section of sections) {
      let buffer = '';
      for (const para of section.paragraphs) {
        if (buffer && buffer.length + para.length + 2 > maxChars) {
          chunks.push({
            id: `chk_${seq++}`,
            pageLabel,
            heading: section.heading,
            text: buffer.trim(),
          });
          if (chunks.length >= maxChunks) return chunks;
          const tail = overlapChars > 0 ? buffer.slice(-overlapChars).trim() : '';
          buffer = tail ? `${tail}\n\n${para}` : para;
        } else {
          buffer = buffer ? `${buffer}\n\n${para}` : para;
        }

        // If a single paragraph still exceeds maxChars, slice cleanly at sentence/space boundaries
        while (buffer.length > maxChars + 150) {
          let splitAt = buffer.lastIndexOf('. ', maxChars);
          if (splitAt < maxChars * 0.5) splitAt = buffer.lastIndexOf(' ', maxChars);
          if (splitAt < maxChars * 0.4) splitAt = maxChars;

          chunks.push({
            id: `chk_${seq++}`,
            pageLabel,
            heading: section.heading,
            text: buffer.slice(0, splitAt + 1).trim(),
          });
          if (chunks.length >= maxChunks) return chunks;
          const overlapStart = Math.max(0, splitAt + 1 - overlapChars);
          buffer = buffer.slice(overlapStart).trim();
        }
      }

      if (buffer.trim()) {
        chunks.push({
          id: `chk_${seq++}`,
          pageLabel,
          heading: section.heading,
          text: buffer.trim(),
        });
        if (chunks.length >= maxChunks) return chunks;
      }
    }
  }

  return chunks;
}

export interface SearchableLksChunk extends LksChunk {
  materialId: string;
  materialTitle: string;
}

export function retrieveTopChunks(
  query: string,
  queryEmbedding: number[] | null,
  chunks: SearchableLksChunk[],
  topK = 4
): Array<RagSourceCitation & { text: string; chunkId: string }> {
  if (chunks.length === 0) return [];

  const scored = chunks.map((chunk) => {
    const lex = lexicalOverlapScore(query, `${chunk.heading} ${chunk.text}`);
    const hasVec =
      queryEmbedding !== null &&
      queryEmbedding.length > 0 &&
      Array.isArray(chunk.embedding) &&
      chunk.embedding.length > 0;
    const vec = hasVec ? Math.max(0, cosineSimilarity(queryEmbedding!, chunk.embedding!)) : 0;
    const score = hasVec ? 0.72 * vec + 0.28 * lex : lex;

    return {
      chunkId: chunk.id,
      materialId: chunk.materialId,
      materialTitle: chunk.materialTitle,
      pageLabel: chunk.pageLabel,
      heading: chunk.heading,
      text: chunk.text,
      excerpt: chunk.text.length > 220 ? `${chunk.text.slice(0, 217).trim()}...` : chunk.text,
      score: Math.round(score * 1000) / 1000,
    };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, Math.max(1, topK));
}

function parseCsvRows(csvText: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;
  const text = csvText.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');

  for (let i = 0; i < text.length; i++) {
    const ch = text[i]!;
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          cell += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',' || ch === ';') {
      row.push(cell.trim());
      cell = '';
    } else if (ch === '\n') {
      row.push(cell.trim());
      if (row.some((c) => c.length > 0)) rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }
  row.push(cell.trim());
  if (row.some((c) => c.length > 0)) rows.push(row);
  return rows;
}

function parseAnswerLetterOrIndex(raw: string, optionCount: number): number {
  const clean = raw.trim().toUpperCase();
  if (/^[A-E]$/.test(clean)) {
    const idx = clean.charCodeAt(0) - 65;
    if (idx >= 0 && idx < optionCount) return idx;
  }
  const num = Number.parseInt(clean, 10);
  if (Number.isFinite(num)) {
    if (num >= 0 && num < optionCount) return num;
    if (num >= 1 && num <= optionCount) return num - 1;
  }
  return 0;
}

function normalizeDifficulty(raw: string | undefined): Difficulty {
  const clean = (raw || '').trim().toLowerCase();
  if (clean === 'mudah' || clean === 'easy') return 'mudah';
  if (clean === 'hots' || clean === 'sulit' || clean === 'hard') return 'hots';
  return 'sedang';
}

/**
 * Deterministic parser for CSV spreadsheets and numbered plaintext multiple-choice questions.
 * Works offline without calling AI, and also serves as fast import for structured bank soal.
 */
export function parseCsvOrTextQuestions(rawText: string, subjectId: string): Question[] {
  const trimmed = rawText.trim();
  if (!trimmed) return [];

  const prefix = `upq_${Date.now().toString(36)}`;
  const results: Question[] = [];

  // 1. Try structured CSV first if lines contain commas/semicolons and look tabular
  const firstLine = trimmed.split(/\r?\n/)[0] || '';
  const looksCsv =
    (firstLine.includes(',') || firstLine.includes(';')) &&
    (firstLine.toLowerCase().includes('soal') ||
      firstLine.toLowerCase().includes('opsi') ||
      parseCsvRows(trimmed).every((r) => r.length >= 6));

  if (looksCsv) {
    const rows = parseCsvRows(trimmed);
    const hasHeader =
      rows.length > 0 &&
      (rows[0]![0]!.toLowerCase().includes('soal') || rows[0]![0]!.toLowerCase().includes('stem'));
    const dataRows = hasHeader ? rows.slice(1) : rows;

    for (let i = 0; i < dataRows.length && results.length < 30; i++) {
      const cols = dataRows[i]!;
      const stem = (cols[0] || '').trim();
      const optA = (cols[1] || '').trim();
      const optB = (cols[2] || '').trim();
      const optC = (cols[3] || '').trim();
      const optD = (cols[4] || '').trim();
      const optE = (cols[5] || '').trim();
      const options = [optA, optB, optC, optD, optE].filter((o) => o.length > 0);
      if (stem.length < 5 || options.length < 4) continue;

      const answerIndex = parseAnswerLetterOrIndex(cols[6] || 'A', options.length);
      const rawExp = (cols[7] || '').trim();
      const explanationSteps = rawExp
        ? rawExp
            .split(/\s*\|\s*|\n+/)
            .map((s) => s.trim())
            .filter(Boolean)
        : [
            `Jawaban yang tepat adalah opsi ${String.fromCharCode(65 + answerIndex)}: ${options[answerIndex]}.`,
            'Tinjau kembali konsep pada materi atau tanyakan ke Tutor AI untuk pembahasan lebih rinci.',
          ];

      results.push({
        id: `${prefix}_q${results.length + 1}`,
        chapterId: 'uploaded',
        subjectId,
        topicTag: (cols[8] || 'Soal Unggahan').trim().slice(0, 80) || 'Soal Unggahan',
        difficulty: normalizeDifficulty(cols[9]),
        stem: stem.slice(0, 1200),
        options,
        answerIndex,
        explanationSteps:
          explanationSteps.length >= 2
            ? explanationSteps.slice(0, 6)
            : [
                explanationSteps[0]!,
                `Pilihan yang sesuai dengan perhitungan/konsep adalah ${String.fromCharCode(65 + answerIndex)}.`,
              ],
        shuffleOptions: true,
        tryoutEligible: false,
        source: 'uploaded',
      });
    }

    if (results.length > 0) return results;
  }

  // 2. Fallback: Numbered plaintext MCQ blocks (1. ... A. ... B. ... C. ... D. ... Kunci: B)
  const normalized = trimmed.replace(/\r\n/g, '\n');
  const blocks = normalized
    .split(/(?=^\s*(?:Soal\s*)?\d+[.)]\s+)/gim)
    .map((b) => b.trim())
    .filter(Boolean);

  for (const block of blocks) {
    if (results.length >= 30) break;
    const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
    if (lines.length < 5) continue;

    const stemLines: string[] = [];
    const optionMap = new Map<string, string>();
    let answerRaw = '';
    const explanationLines: string[] = [];
    let topicTag = 'Soal Unggahan';
    let mode: 'stem' | 'opt' | 'exp' = 'stem';
    let currentOptKey = '';

    for (const line of lines) {
      const keyMatch = line.match(/^(?:kunci(?:\s*jawaban)?|jawaban|answer)\s*[:=-]\s*(.+)$/i);
      if (keyMatch) {
        answerRaw = keyMatch[1]!.trim();
        mode = 'stem';
        continue;
      }
      const expMatch = line.match(/^(?:pembahasan|penjelasan|solusi)\s*[:=-]\s*(.*)$/i);
      if (expMatch) {
        if (expMatch[1]!.trim()) explanationLines.push(expMatch[1]!.trim());
        mode = 'exp';
        continue;
      }
      const topicMatch = line.match(/^(?:topik|bab|materi)\s*[:=-]\s*(.+)$/i);
      if (topicMatch) {
        topicTag = topicMatch[1]!.trim().slice(0, 80);
        continue;
      }
      const optMatch = line.match(/^([A-Ea-e])[.)]\s+(.+)$/);
      if (optMatch) {
        currentOptKey = optMatch[1]!.toUpperCase();
        optionMap.set(currentOptKey, optMatch[2]!.trim());
        mode = 'opt';
        continue;
      }

      if (mode === 'exp') {
        explanationLines.push(line);
      } else if (mode === 'opt' && currentOptKey) {
        optionMap.set(currentOptKey, `${optionMap.get(currentOptKey) ?? ''} ${line}`.trim());
      } else {
        stemLines.push(line.replace(/^(?:Soal\s*)?\d+[.)]\s+/i, ''));
      }
    }

    const orderedLetters = ['A', 'B', 'C', 'D', 'E'];
    const options = orderedLetters
      .map((l) => optionMap.get(l))
      .filter((v): v is string => Boolean(v && v.length > 0));
    const stem = stemLines.join('\n').trim();
    if (stem.length < 5 || options.length < 4) continue;

    const answerIndex = parseAnswerLetterOrIndex(answerRaw || 'A', options.length);
    const explanationSteps =
      explanationLines.length >= 2
        ? explanationLines.slice(0, 6)
        : explanationLines.length === 1
          ? [
              explanationLines[0]!,
              `Maka jawaban yang benar adalah opsi ${String.fromCharCode(65 + answerIndex)}.`,
            ]
          : [
              `Kunci jawaban yang dipilih adalah opsi ${String.fromCharCode(65 + answerIndex)}: ${options[answerIndex]}.`,
              'Pelajari kembali langkah penyelesaiannya atau diskusikan bersama Tutor AI.',
            ];

    results.push({
      id: `${prefix}_q${results.length + 1}`,
      chapterId: 'uploaded',
      subjectId,
      topicTag,
      difficulty: 'sedang',
      stem: stem.slice(0, 1200),
      options,
      answerIndex,
      explanationSteps,
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'uploaded',
    });
  }

  return results;
}

export function generateSampleCsvTemplate(): string {
  return [
    'soal,opsi_a,opsi_b,opsi_c,opsi_d,opsi_e,kunci,pembahasan,topik,kesulitan',
    '"Jika $2x + 5 = 17$, berapakah nilai dari $3x - 4$?","10","12","14","16","18","C","Kurangi kedua ruas dengan 5 sehingga $2x = 12$, maka $x = 6$. | Substitusikan ke $3x - 4 = 3(6) - 4 = 14$.","Persamaan Linear","mudah"',
    '"Benda bermassa $2\\text{ kg}$ ditarik gaya mendatar $10\\text{ N}$ pada bidang licin. Percepatan benda adalah...","$2\\text{ m/s}^2$","$4\\text{ m/s}^2$","$5\\text{ m/s}^2$","$8\\text{ m/s}^2$","$20\\text{ m/s}^2$","C","Gunakan Hukum II Newton $\\sum F = m \\cdot a$. | Diperoleh $a = \\frac{10}{2} = 5\\text{ m/s}^2$.","Hukum Newton","mudah"',
  ].join('\n');
}
