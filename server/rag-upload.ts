import crypto from 'node:crypto';
import http from 'node:http';
import { Type } from '@google/genai';
import katex from 'katex';
import 'katex/contrib/mhchem';
import { z } from 'zod';
import { AuthError, verifyFirebaseBearerToken } from './auth-verify.js';
import {
  generateJsonObject,
  getGeminiClientOrNull,
  redactSensitiveText,
  streamChatTurn,
} from './ai-provider.js';
import { SUBJECT_BY_ID } from '../src/config/examConfig.js';
import {
  chunkLksMarkdown,
  normalizeVector,
  retrieveTopChunks,
  type SearchableLksChunk,
} from '../src/lib/rag-utils.js';
import type { LksChunk, Question } from '../src/types/learning.js';

const EMBEDDING_MODEL = 'gemini-embedding-2';
const REQUEST_TIMEOUT_MS = 45_000;
const MAX_UPLOAD_BODY_BYTES = 14 * 1024 * 1024; // 14 MB for up to 5 compressed LKS photos / PDF
const MAX_RAG_CHAT_BODY_BYTES = 2 * 1024 * 1024; // 2 MB for chunks + compact embeddings
const AI_DAILY_CAP = Math.max(
  10,
  Number.parseInt(process.env.AI_DAILY_REQUEST_CAP || '500', 10) || 500
);

const SUBJECT_ENUM = z.enum(['mat', 'lbi', 'pu', 'fis', 'kim', 'bio', 'mtkw', 'mtkl', 'pai', 'sos', 'umum']);
const DIFFICULTY_ENUM = z.enum(['mudah', 'sedang', 'hots']);

const BinaryFileSchema = z.object({
  name: z.string().trim().min(1).max(160),
  mimeType: z.enum(['image/jpeg', 'image/png', 'image/webp', 'application/pdf']),
  base64: z
    .string()
    .min(16)
    .max(6 * 1024 * 1024, 'Ukuran satu berkas melebihi batas 4 MB.')
    .regex(/^[A-Za-z0-9+/=]+$/, 'Format base64 berkas tidak valid.'),
});

const ExtractQuestionsRequestSchema = z
  .object({
    subjectId: SUBJECT_ENUM.default('mat'),
    title: z.string().trim().max(120).optional(),
    files: z.array(BinaryFileSchema).max(5).optional(),
    rawText: z.string().trim().max(25_000).optional(),
  })
  .refine((d) => (d.files && d.files.length > 0) || (d.rawText && d.rawText.length >= 20), {
    message: 'Unggah minimal 1 foto/PDF soal atau tempel teks soal minimal 20 karakter.',
  });

const IngestLksRequestSchema = z
  .object({
    subjectId: SUBJECT_ENUM.default('mat'),
    title: z.string().trim().max(120).optional(),
    pages: z.array(BinaryFileSchema).max(5).optional(),
    rawText: z.string().trim().max(30_000).optional(),
  })
  .refine((d) => (d.pages && d.pages.length > 0) || (d.rawText && d.rawText.length >= 40), {
    message: 'Unggah minimal 1 foto/PDF halaman LKS atau masukkan teks materi minimal 40 karakter.',
  });

const RagChunkInputSchema = z.object({
  id: z.string().trim().min(1).max(64),
  materialId: z.string().trim().min(1).max(64),
  materialTitle: z.string().trim().min(1).max(120),
  pageLabel: z.string().trim().min(1).max(40),
  heading: z.string().trim().min(1).max(120),
  text: z.string().trim().min(1).max(2000),
  embedding: z.array(z.number().finite()).max(768).optional(),
});

const RagChatRequestSchema = z.object({
  message: z.string().trim().min(1, 'Pertanyaan tidak boleh kosong.').max(1000),
  chunks: z.array(RagChunkInputSchema).min(1, 'Pilih minimal 1 materi LKS untuk mode RAG.').max(80),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'model']),
        text: z.string().trim().min(1).max(1500),
      })
    )
    .max(8)
    .optional(),
});

const LksGenerateQuizRequestSchema = z.object({
  materialTitle: z.string().trim().min(1).max(120),
  subjectId: SUBJECT_ENUM.default('mat'),
  difficulty: DIFFICULTY_ENUM.default('sedang'),
  count: z.number().int().min(3).max(5).default(4),
  chunks: z.array(RagChunkInputSchema).min(1).max(24),
});

const ExtractedQuestionSchema = z
  .object({
    stem: z.string().trim().min(8).max(1200),
    topicTag: z.string().trim().min(2).max(80),
    difficulty: DIFFICULTY_ENUM.optional().default('sedang'),
    options: z.array(z.string().trim().min(1).max(400)).min(4).max(5),
    answerIndex: z.number().int().min(0).max(4),
    explanationSteps: z.array(z.string().trim().min(4).max(600)).min(1).max(6),
  })
  .refine((q) => q.answerIndex >= 0 && q.answerIndex < q.options.length, {
    message: 'Indeks jawaban di luar rentang opsi.',
  });

const ExtractedQuestionsOutputSchema = z.object({
  suggestedTitle: z.string().trim().max(120).optional(),
  questions: z.array(ExtractedQuestionSchema).min(1).max(20),
});

const LksExtractedOutputSchema = z.object({
  title: z.string().trim().min(2).max(120),
  summary: z.string().trim().min(20).max(1500),
  keyPoints: z.array(z.string().trim().min(3).max(300)).min(1).max(15),
  keyFormulas: z
    .array(
      z.object({
        label: z.string().trim().min(1).max(100),
        tex: z.string().trim().min(1).max(300),
      })
    )
    .max(15),
  pages: z
    .array(
      z.object({
        pageLabel: z.string().trim().min(1).max(40),
        markdown: z.string().trim().min(10).max(8000),
      })
    )
    .min(1)
    .max(10),
});

const uidUploadDaily = new Map<string, { day: string; count: number }>();
const ipUploadWindow = new Map<string, number[]>();
let globalUploadCounter = { day: getUtcDateKey(), count: 0 };

function getUtcDateKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function hashUid(uid: string): string {
  return crypto.createHash('sha256').update(uid).digest('hex').slice(0, 12);
}

function getClientIp(req: http.IncomingMessage): string {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.trim()) return fwd.split(',')[0]!.trim();
  return req.socket.remoteAddress || 'unknown';
}

function checkUploadRateLimit(
  uid: string,
  ip: string,
  kind: 'ingest' | 'rag_chat'
): { ok: true } | { ok: false; status: number; code: string; message: string } {
  const now = Date.now();
  const today = getUtcDateKey();
  if (globalUploadCounter.day !== today) {
    globalUploadCounter = { day: today, count: 0 };
  }
  if (globalUploadCounter.count >= AI_DAILY_CAP) {
    return {
      ok: false,
      status: 503,
      code: 'daily_cap_reached',
      message: 'Kuota harian pemrosesan AI penuh hari ini. Coba lagi besok.',
    };
  }

  const ipTimes = (ipUploadWindow.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  if (ipTimes.length >= 40) {
    return {
      ok: false,
      status: 429,
      code: 'ip_rate_limited',
      message: 'Terlalu banyak permintaan dari jaringanmu. Tunggu beberapa menit lalu coba lagi.',
    };
  }
  ipTimes.push(now);
  ipUploadWindow.set(ip, ipTimes);

  if (kind === 'ingest') {
    const daily = uidUploadDaily.get(uid);
    const currentCount = daily && daily.day === today ? daily.count : 0;
    if (currentCount >= 20) {
      return {
        ok: false,
        status: 429,
        code: 'upload_daily_limit',
        message: 'Batas harian 20 unggahan soal/LKS berbasis AI telah tercapai. Coba lagi besok atau gunakan impor CSV.',
      };
    }
    uidUploadDaily.set(uid, { day: today, count: currentCount + 1 });
  }

  globalUploadCounter.count += 1;
  return { ok: true };
}

function readJsonBodyWithLimit(req: http.IncomingMessage, maxBytes: number): Promise<unknown> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let total = 0;

    req.on('data', (chunk: Buffer) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(
          new AuthError(
            'Ukuran berkas terlalu besar. Kompres foto atau kurangi jumlah halaman (maks 5 berkas).',
            413,
            'payload_too_large'
          )
        );
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new AuthError('Format JSON permintaan tidak valid.', 400, 'invalid_json'));
      }
    });

    req.on('error', () => {
      reject(new AuthError('Gagal membaca isi permintaan.', 400, 'body_read_error'));
    });
  });
}

function sendJson(res: http.ServerResponse, status: number, body: unknown): void {
  if (res.writableEnded) return;
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(JSON.stringify(body));
}

async function withTimeout<T>(promise: Promise<T>, label: string): Promise<T> {
  return Promise.race([
    promise,
    new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error(`${label} melebihi batas waktu (45 detik).`)), REQUEST_TIMEOUT_MS)
    ),
  ]);
}

function sanitizeKatexText(text: string): string {
  // Verify KaTeX blocks; if an expression fails to parse, unwrap the invalid $ so UI never breaks
  return text.replace(/\$\$([^$]+)\$\$|\$([^$\n]+)\$/g, (match, blockTex?: string, inlineTex?: string) => {
    const tex = (blockTex ?? inlineTex ?? '').trim();
    if (!tex) return match;
    try {
      katex.renderToString(tex, {
        displayMode: Boolean(blockTex),
        throwOnError: true,
        strict: 'ignore',
      });
      return match;
    } catch {
      return tex;
    }
  });
}

function sanitizeFormulaTex(tex: string): string {
  const clean = tex.replace(/^\$+|\$+$/g, '').trim();
  try {
    katex.renderToString(clean, { displayMode: true, throwOnError: true, strict: 'ignore' });
    return clean;
  } catch {
    return clean.replace(/\\/g, '');
  }
}

async function embedTextsWithGemini(
  texts: string[]
): Promise<{ vectors: number[][]; modelUsed: string }> {
  if (texts.length === 0) return { vectors: [], modelUsed: 'lexical-only' };
  const ai = getGeminiClientOrNull();
  if (!ai) return { vectors: [], modelUsed: 'lexical-fallback' };

  try {
    const response = await withTimeout(
      ai.models.embedContent({
        model: EMBEDDING_MODEL,
        contents: texts,
        config: {
          outputDimensionality: 256,
        },
      }),
      'Pembuatan vektor RAG'
    );

    const embeddings = response.embeddings ?? [];
    if (embeddings.length === texts.length && embeddings.every((e) => Array.isArray(e.values) && e.values.length > 0)) {
      return {
        vectors: embeddings.map((e) => normalizeVector(e.values!, 256)),
        modelUsed: EMBEDDING_MODEL,
      };
    }
  } catch {
    try {
      const response = await withTimeout(
        ai.models.embedContent({
          model: EMBEDDING_MODEL,
          contents: texts,
        }),
        'Pembuatan vektor RAG'
      );
      const embeddings = response.embeddings ?? [];
      if (embeddings.length === texts.length && embeddings.every((e) => Array.isArray(e.values) && e.values.length > 0)) {
        return {
          vectors: embeddings.map((e) => normalizeVector(e.values!, 256)),
          modelUsed: EMBEDDING_MODEL,
        };
      }
    } catch {
      // Graceful fallback to lexical RAG retrieval if embedding quota/model unavailable
    }
  }

  return { vectors: [], modelUsed: 'lexical-fallback' };
}

/**
 * POST /api/upload/extract-questions
 * Extracts multiple-choice questions from uploaded photos/PDFs/text using Gemini multimodal vision.
 */
async function handleExtractQuestions(req: http.IncomingMessage, res: http.ServerResponse): Promise<void> {
  const startedAt = Date.now();
  let uidHash = 'anon';

  try {
    const user = await verifyFirebaseBearerToken(req);
    uidHash = hashUid(user.uid);

    const rate = checkUploadRateLimit(user.uid, getClientIp(req), 'ingest');
    if (!rate.ok) {
      sendJson(res, rate.status, { code: rate.code, error: rate.message });
      return;
    }

    const rawBody = await readJsonBodyWithLimit(req, MAX_UPLOAD_BODY_BYTES);
    const parsed = ExtractQuestionsRequestSchema.safeParse(rawBody);
    if (!parsed.success) {
      sendJson(res, 400, {
        code: 'validation_error',
        error: parsed.error.issues[0]?.message || 'Data unggahan soal tidak valid.',
      });
      return;
    }

    const { subjectId, title, files = [], rawText = '' } = parsed.data;
    const subjectName = SUBJECT_BY_ID[subjectId]?.name ?? 'Mata Pelajaran Umum SMA/UTBK';

    const promptText = [
      'Kamu adalah asisten kurator soal SMA & UTBK-SNBT Indonesia.',
      `Mata pelajaran target: ${subjectName}.`,
      'Tugasmu: Ekstrak seluruh soal latihan dari gambar/PDF/teks yang diberikan menjadi soal pilihan ganda (4 atau 5 opsi) yang bersih dan siap dikerjakan di platform belajar.',
      'Aturan ketat:',
      '1. Jika soal di dokumen berupa soal pilihan ganda, pertahankan maksud soal dan opsi aslinya secara akurat. Jika ada soal isian singkat/uraian di lembar soal, ubah menjadi pilihan ganda 5 opsi yang masuk akal dengan 1 kunci benar.',
      '2. Jika kunci jawaban atau pembahasan belum tercantum di gambar/teks, HITUNG DAN SELESAIKAN soalnya dengan teliti untuk menentukan `answerIndex` (0..4) yang benar serta tulis `explanationSteps` (2–5 langkah runtut berbahasa Indonesia).',
      '3. Gunakan sintaks KaTeX `$...$` untuk simbol/rumus matematika & fisika, dan `$\\ce{...}$` untuk rumus kimia.',
      '4. Ekstrak maksimal 20 soal terbaik yang terbaca jelas. Berikan `topicTag` singkat (mis. "Hukum Newton", "Integral Tentu") dan `difficulty` ("mudah", "sedang", atau "hots").',
      '5. Sertakan `suggestedTitle` yang ringkas (maks 80 karakter) yang menggambarkan paket soal ini.',
      '6. Format JSON WAJIB: {"suggestedTitle":"...","questions":[{"stem":"...","topicTag":"...","difficulty":"sedang","options":["...","...","...","...","..."],"answerIndex":0,"explanationSteps":["...","..."]}]}',
      rawText ? `\nTeks soal tambahan dari pengguna:\n${rawText}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const parsedJson = await generateJsonObject({
      prompt: promptText,
      files: files.map((f) => ({ mimeType: f.mimeType, base64: f.base64 })),
      timeoutMs: REQUEST_TIMEOUT_MS,
      label: 'Ekstraksi soal',
      geminiSchema: {
        type: Type.OBJECT,
        properties: {
          suggestedTitle: { type: Type.STRING },
          questions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                stem: { type: Type.STRING },
                topicTag: { type: Type.STRING },
                difficulty: { type: Type.STRING },
                options: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                answerIndex: { type: Type.INTEGER },
                explanationSteps: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
              },
              required: ['stem', 'topicTag', 'options', 'answerIndex', 'explanationSteps'],
            },
          },
        },
        required: ['questions'],
      },
    });

    const checked = ExtractedQuestionsOutputSchema.safeParse(parsedJson);
    if (!checked.success || checked.data.questions.length === 0) {
      sendJson(res, 422, {
        code: 'extract_empty',
        error: 'Tidak ada soal yang berhasil dibaca dengan jelas. Pastikan foto terang, tajam, dan tidak terpotong.',
      });
      return;
    }

    const quizId = `upq_${Date.now().toString(36)}_${crypto.randomBytes(4).toString('hex')}`;
    const questions: Question[] = checked.data.questions.map((q, idx) => ({
      id: `${quizId}_q${idx + 1}`,
      chapterId: 'uploaded',
      subjectId,
      topicTag: q.topicTag.slice(0, 80),
      difficulty: q.difficulty,
      stem: sanitizeKatexText(q.stem),
      options: q.options.map((o) => sanitizeKatexText(o)),
      answerIndex: Math.min(q.answerIndex, q.options.length - 1),
      explanationSteps:
        q.explanationSteps.length >= 2
          ? q.explanationSteps.map((s) => sanitizeKatexText(s))
          : [
              sanitizeKatexText(q.explanationSteps[0] || 'Selesaikan menggunakan konsep dasar yang sesuai.'),
              `Berdasarkan langkah tersebut, jawaban benar adalah opsi ${String.fromCharCode(65 + Math.min(q.answerIndex, q.options.length - 1))}.`,
            ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'uploaded',
    }));

    const resolvedTitle = (title || checked.data.suggestedTitle || `Latihan Unggahan ${subjectName}`).slice(0, 120);
    const sourceType = files.some((f) => f.mimeType === 'application/pdf')
      ? 'pdf'
      : files.length > 0
        ? 'image'
        : 'text';

    console.log(
      `[UploadExtract] uid=${uidHash} status=200 source=${sourceType} count=${questions.length} latencyMs=${Date.now() - startedAt}`
    );

    sendJson(res, 200, {
      quizId,
      title: resolvedTitle,
      subjectId,
      sourceType,
      questions,
    });
  } catch (err) {
    const status = err instanceof AuthError ? err.statusCode : 500;
    const code = err instanceof AuthError ? err.code : 'extract_error';
    const message =
      err instanceof Error ? err.message : 'Gagal membaca soal dari berkas. Coba foto ulang dengan pencahayaan lebih jelas.';
    console.log(
      `[UploadExtract] uid=${uidHash} status=${status} code=${code} latencyMs=${Date.now() - startedAt} reason=${redactSensitiveText(message)}`
    );
    sendJson(res, status, { code, error: message });
  }
}

/**
 * POST /api/lks/ingest
 * OCRs 1..5 LKS photos/PDF/text via Gemini Vision -> structured Markdown + formulas -> semantic chunks -> gemini-embedding-2 vectors.
 */
async function handleLksIngest(req: http.IncomingMessage, res: http.ServerResponse): Promise<void> {
  const startedAt = Date.now();
  let uidHash = 'anon';

  try {
    const user = await verifyFirebaseBearerToken(req);
    uidHash = hashUid(user.uid);

    const rate = checkUploadRateLimit(user.uid, getClientIp(req), 'ingest');
    if (!rate.ok) {
      sendJson(res, rate.status, { code: rate.code, error: rate.message });
      return;
    }

    const rawBody = await readJsonBodyWithLimit(req, MAX_UPLOAD_BODY_BYTES);
    const parsed = IngestLksRequestSchema.safeParse(rawBody);
    if (!parsed.success) {
      sendJson(res, 400, {
        code: 'validation_error',
        error: parsed.error.issues[0]?.message || 'Input materi LKS tidak valid.',
      });
      return;
    }

    const { subjectId, title, pages = [], rawText = '' } = parsed.data;
    const subjectName = SUBJECT_BY_ID[subjectId]?.name ?? 'Mata Pelajaran SMA';

    const promptText = [
      'Kamu adalah mesin ekstraksi materi LKS (Lembar Kerja Siswa) dan buku catatan SMA/UTBK Indonesia untuk sistem RAG (Retrieval-Augmented Generation).',
      `Mata pelajaran: ${subjectName}.`,
      'Tugasmu: Baca seluruh teks, definisi, tabel, contoh soal, dan rumus dari foto LKS/PDF/teks yang diberikan, lalu ubah menjadi materi belajar Markdown yang rapi, akurat, dan terstruktur.',
      'Aturan ketat:',
      '1. Transkripsikan isi penting per halaman pada array `pages` dengan `pageLabel` (mis. "Hal. 1", "Hal. 2") dan `markdown` yang memuat subjudul (`## ...`), definisi, langkah contoh soal, serta penjelasan gambar/diagram bila ada.',
      '2. Tulis semua rumus matematika/fisika memakai LaTeX KaTeX `$...$` atau `$$...$$`, dan rumus kimia memakai `$\\ce{...}$`.',
      '3. Susun `summary` (ringkasan padat 2–4 kalimat), `keyPoints` (3–8 poin inti materi), dan `keyFormulas` (daftar rumus penting dari LKS beserta labelnya; pada `tex` tulis ekspresi LaTeX murni TANPA tanda `$`).',
      '4. Berikan `title` yang jelas dan deskriptif sesuai isi LKS.',
      '5. Format JSON WAJIB: {"title":"...","summary":"...","keyPoints":["..."],"keyFormulas":[{"label":"...","tex":"..."}],"pages":[{"pageLabel":"Hal. 1","markdown":"..."}]}',
      rawText ? `\nTeks tambahan dari pengguna:\n${rawText}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const parsedJson = await generateJsonObject({
      prompt: promptText,
      files: pages.map((p) => ({ mimeType: p.mimeType, base64: p.base64 })),
      timeoutMs: REQUEST_TIMEOUT_MS,
      label: 'Pembacaan foto LKS',
      geminiSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          summary: { type: Type.STRING },
          keyPoints: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
          keyFormulas: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                label: { type: Type.STRING },
                tex: { type: Type.STRING },
              },
              required: ['label', 'tex'],
            },
          },
          pages: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                pageLabel: { type: Type.STRING },
                markdown: { type: Type.STRING },
              },
              required: ['pageLabel', 'markdown'],
            },
          },
        },
        required: ['title', 'summary', 'keyPoints', 'keyFormulas', 'pages'],
      },
    });

    const checked = LksExtractedOutputSchema.safeParse(parsedJson);
    if (!checked.success) {
      sendJson(res, 422, {
        code: 'lks_extract_failed',
        error: 'Materi dari foto LKS belum terbaca utuh. Pastikan foto tidak buram dan teks terlihat jelas.',
      });
      return;
    }

    const sanitizedPages = checked.data.pages.map((p, idx) => ({
      pageLabel: (p.pageLabel || `Hal. ${idx + 1}`).slice(0, 40),
      markdown: sanitizeKatexText(p.markdown),
    }));

    const baseChunks = chunkLksMarkdown(sanitizedPages, 880, 110, 24);
    if (baseChunks.length === 0) {
      sendJson(res, 422, {
        code: 'lks_empty_chunks',
        error: 'Konten teks pada foto LKS terlalu sedikit untuk diindeks RAG.',
      });
      return;
    }

    // Generate real vector embeddings for RAG via gemini-embedding-2 (falls back cleanly to lexical if unavailable)
    const chunkTextsForEmbedding = baseChunks.map(
      (c) => `${checked.data.title} - ${c.heading} (${c.pageLabel}):\n${c.text}`
    );
    const { vectors, modelUsed } = await embedTextsWithGemini(chunkTextsForEmbedding);

    const chunks: LksChunk[] = baseChunks.map((c, idx) => ({
      id: c.id,
      pageLabel: c.pageLabel,
      heading: c.heading.slice(0, 100),
      text: c.text.slice(0, 1800),
      ...(vectors[idx] ? { embedding: vectors[idx] } : {}),
    }));

    const materialId = `lks_${Date.now().toString(36)}_${crypto.randomBytes(4).toString('hex')}`;
    const resolvedTitle = (title || checked.data.title).slice(0, 120);
    const pageCount = Math.max(1, Math.min(10, pages.length || sanitizedPages.length));

    console.log(
      `[LksIngest] uid=${uidHash} status=200 pages=${pageCount} chunks=${chunks.length} embModel=${modelUsed} latencyMs=${Date.now() - startedAt}`
    );

    sendJson(res, 200, {
      materialId,
      title: resolvedTitle,
      subjectId,
      summary: sanitizeKatexText(checked.data.summary).slice(0, 1500),
      keyPoints: checked.data.keyPoints.slice(0, 15).map((kp) => sanitizeKatexText(kp).slice(0, 300)),
      keyFormulas: checked.data.keyFormulas.slice(0, 15).map((f) => ({
        label: f.label.slice(0, 100),
        tex: sanitizeFormulaTex(f.tex),
      })),
      pageCount,
      chunks,
      embeddingModel: modelUsed,
    });
  } catch (err) {
    const status = err instanceof AuthError ? err.statusCode : 500;
    const code = err instanceof AuthError ? err.code : 'lks_ingest_error';
    const message =
      err instanceof Error ? err.message : 'Gagal memproses foto LKS untuk RAG. Coba lagi sebentar.';
    console.log(
      `[LksIngest] uid=${uidHash} status=${status} code=${code} latencyMs=${Date.now() - startedAt} reason=${redactSensitiveText(message)}`
    );
    sendJson(res, status, { code, error: message });
  }
}

/**
 * POST /api/lks/rag-chat
 * Embeds user query with gemini-embedding-2, retrieves top-K LKS chunks via hybrid cosine+lexical ranking,
 * emits `event: sources` with cited excerpts, and streams grounded answer via SSE.
 */
async function handleLksRagChat(req: http.IncomingMessage, res: http.ServerResponse): Promise<void> {
  const startedAt = Date.now();
  let uidHash = 'anon';

  try {
    const user = await verifyFirebaseBearerToken(req);
    uidHash = hashUid(user.uid);

    const rate = checkUploadRateLimit(user.uid, getClientIp(req), 'rag_chat');
    if (!rate.ok) {
      sendJson(res, rate.status, { code: rate.code, error: rate.message });
      return;
    }

    const rawBody = await readJsonBodyWithLimit(req, MAX_RAG_CHAT_BODY_BYTES);
    const parsed = RagChatRequestSchema.safeParse(rawBody);
    if (!parsed.success) {
      sendJson(res, 400, {
        code: 'validation_error',
        error: parsed.error.issues[0]?.message || 'Permintaan tanya jawab RAG LKS tidak valid.',
      });
      return;
    }

    const { message, chunks, history = [] } = parsed.data;

    // Embed query only if at least one chunk has stored vectors
    const hasStoredVectors = chunks.some((c) => Array.isArray(c.embedding) && c.embedding.length > 0);
    let queryEmbedding: number[] | null = null;
    if (hasStoredVectors) {
      const { vectors } = await embedTextsWithGemini([message]);
      queryEmbedding = vectors[0] ?? null;
    }

    const searchable: SearchableLksChunk[] = chunks.map((c) => ({
      id: c.id,
      materialId: c.materialId,
      materialTitle: c.materialTitle,
      pageLabel: c.pageLabel,
      heading: c.heading,
      text: c.text,
      embedding: c.embedding,
    }));

    const topChunks = retrieveTopChunks(message, queryEmbedding, searchable, 4);

    const ragContextBlock = topChunks
      .map(
        (c, idx) =>
          `[SUMBER ${idx + 1} | LKS: ${c.materialTitle} · ${c.pageLabel} · ${c.heading}]\n${c.text}`
      )
      .join('\n\n---\n\n');

    const systemInstruction = [
      'Kamu adalah Tutor AI Learning Web dalam mode RAG (Retrieval-Augmented Generation) berbasis materi LKS/catatan yang diunggah siswa.',
      'Aturan ketat grounding RAG:',
      '1. Utamakan menjawab berdasarkan potongan materi LKS yang disediakan di bawah ini.',
      '2. Setiap kali kamu mengambil definisi, rumus, angka, atau contoh dari materi LKS, sertakan sitasi inline singkat seperti `[LKS: Judul · Hal. X]`.',
      '3. Jika pertanyaan siswa menanyakan sesuatu yang TIDAK dibahas di potongan LKS yang ditemukan, katakan dengan jujur bahwa bagian tersebut tidak tercantum di halaman LKS yang diunggah, lalu tawarkan penjelasan umum SMA/UTBK sebagai pelengkap.',
      '4. Tulis semua rumus matematika/fisika memakai sintaks KaTeX `$...$` atau `$$...$$`, dan kimia memakai `$\\ce{...}$`.',
      '5. Gunakan Bahasa Indonesia yang jelas, ramah, dan terstruktur.',
      '',
      '=== POTONGAN MATERI LKS TERKAIT (HASIL RETRIEVAL RAG) ===',
      ragContextBlock,
    ].join('\n');

    res.writeHead(200, {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
      'X-Accel-Buffering': 'no',
    });
    res.flushHeaders?.();

    // Send retrieved sources first so UI shows grounded RAG citations
    res.write(
      `event: sources\ndata: ${JSON.stringify({
        sources: topChunks.map((c) => ({
          materialId: c.materialId,
          materialTitle: c.materialTitle,
          pageLabel: c.pageLabel,
          heading: c.heading,
          excerpt: c.excerpt,
          score: c.score,
        })),
      })}\n\n`
    );

    const abortController = new AbortController();
    res.on('close', () => {
      if (!res.writableEnded) {
        abortController.abort();
      }
    });

    const stream = streamChatTurn({
      systemInstruction,
      history,
      message,
      timeoutMs: REQUEST_TIMEOUT_MS,
      signal: abortController.signal,
    });

    for await (const event of stream) {
      if (abortController.signal.aborted || res.writableEnded) break;
      if (event.type === 'delta' && event.text) {
        res.write(`event: delta\ndata: ${JSON.stringify({ text: event.text })}\n\n`);
      }
    }

    if (abortController.signal.aborted) {
      if (!res.writableEnded) res.end();
      console.log(
        `[LksRagChat] uid=${uidHash} status=499 code=client_aborted latencyMs=${Date.now() - startedAt}`
      );
      return;
    }

    if (!res.writableEnded) {
      res.write(`event: done\ndata: ${JSON.stringify({ ok: true })}\n\n`);
      res.end();
    }

    console.log(
      `[LksRagChat] uid=${uidHash} status=200 retrieved=${topChunks.length} vec=${Boolean(queryEmbedding)} latencyMs=${Date.now() - startedAt}`
    );
  } catch (err) {
    const status = err instanceof AuthError ? err.statusCode : 500;
    const code = err instanceof AuthError ? err.code : 'rag_chat_error';
    const message =
      err instanceof Error ? err.message : 'Gagal memproses tanya jawab RAG LKS. Coba lagi sebentar.';
    console.log(
      `[LksRagChat] uid=${uidHash} status=${status} code=${code} latencyMs=${Date.now() - startedAt} reason=${redactSensitiveText(message)}`
    );

    if (!res.headersSent) {
      sendJson(res, status, { code, error: message });
    } else if (!res.writableEnded) {
      res.write(`event: error\ndata: ${JSON.stringify({ code, error: message })}\n\n`);
      res.end();
    }
  }
}

/**
 * POST /api/lks/generate-quiz
 * Generates 3..5 multiple-choice practice questions grounded strictly in an uploaded LKS material.
 */
async function handleLksGenerateQuiz(req: http.IncomingMessage, res: http.ServerResponse): Promise<void> {
  const startedAt = Date.now();
  let uidHash = 'anon';

  try {
    const user = await verifyFirebaseBearerToken(req);
    uidHash = hashUid(user.uid);

    const rate = checkUploadRateLimit(user.uid, getClientIp(req), 'ingest');
    if (!rate.ok) {
      sendJson(res, rate.status, { code: rate.code, error: rate.message });
      return;
    }

    const rawBody = await readJsonBodyWithLimit(req, MAX_RAG_CHAT_BODY_BYTES);
    const parsed = LksGenerateQuizRequestSchema.safeParse(rawBody);
    if (!parsed.success) {
      sendJson(res, 400, {
        code: 'validation_error',
        error: parsed.error.issues[0]?.message || 'Parameter pembuatan latihan dari LKS tidak valid.',
      });
      return;
    }

    const { materialTitle, subjectId, difficulty, count, chunks } = parsed.data;

    const contextText = chunks
      .slice(0, 12)
      .map((c) => `[${c.pageLabel} · ${c.heading}]\n${c.text}`)
      .join('\n\n');

    const promptText = [
      `Buat tepat ${count} soal pilihan ganda berbahasa Indonesia yang BERSUMBER LANGSUNG dari materi LKS "${materialTitle}" di bawah ini.`,
      `Tingkat kesulitan: ${difficulty.toUpperCase()}.`,
      'Aturan ketat:',
      '- Setiap soal memiliki 5 opsi jawaban unik (tanpa opsi kembar).',
      '- Gunakan sintaks KaTeX `$...$` untuk matematika/fisika dan `$\\ce{...}$` untuk kimia.',
      '- Berikan `explanationSteps` 2–4 langkah runtut dan sebutkan bagian LKS yang mendasarinya.',
      '- Pastikan `answerIndex` (0..4) 100% akurat sesuai pembahasan.',
      '- Format JSON WAJIB: {"questions":[{"stem":"...","topicTag":"...","difficulty":"sedang","options":["...","...","...","...","..."],"answerIndex":0,"explanationSteps":["...","..."]}]}',
      '',
      '=== MATERI LKS ===',
      contextText,
    ].join('\n');

    const parsedJson = await generateJsonObject({
      prompt: promptText,
      timeoutMs: REQUEST_TIMEOUT_MS,
      label: 'Pembuatan latihan dari LKS',
      geminiSchema: {
        type: Type.OBJECT,
        properties: {
          questions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                stem: { type: Type.STRING },
                topicTag: { type: Type.STRING },
                difficulty: { type: Type.STRING },
                options: { type: Type.ARRAY, items: { type: Type.STRING } },
                answerIndex: { type: Type.INTEGER },
                explanationSteps: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
              required: ['stem', 'topicTag', 'options', 'answerIndex', 'explanationSteps'],
            },
          },
        },
        required: ['questions'],
      },
    });

    const checked = ExtractedQuestionsOutputSchema.safeParse(parsedJson);
    if (!checked.success || checked.data.questions.length === 0) {
      sendJson(res, 422, {
        code: 'lks_quiz_failed',
        error: 'Belum berhasil menyusun soal dari LKS ini. Silakan coba lagi.',
      });
      return;
    }

    const quizId = `upq_${Date.now().toString(36)}_${crypto.randomBytes(4).toString('hex')}`;
    const questions: Question[] = checked.data.questions.slice(0, count).map((q, idx) => ({
      id: `${quizId}_q${idx + 1}`,
      chapterId: 'lks',
      subjectId,
      topicTag: q.topicTag.slice(0, 80),
      difficulty,
      stem: sanitizeKatexText(q.stem),
      options: q.options.map((o) => sanitizeKatexText(o)),
      answerIndex: Math.min(q.answerIndex, q.options.length - 1),
      explanationSteps:
        q.explanationSteps.length >= 2
          ? q.explanationSteps.map((s) => sanitizeKatexText(s))
          : [
              sanitizeKatexText(q.explanationSteps[0] || 'Gunakan konsep dari materi LKS terkait.'),
              `Jawaban yang tepat adalah opsi ${String.fromCharCode(65 + Math.min(q.answerIndex, q.options.length - 1))}.`,
            ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'uploaded',
    }));

    console.log(
      `[LksQuiz] uid=${uidHash} status=200 count=${questions.length} latencyMs=${Date.now() - startedAt}`
    );

    sendJson(res, 200, {
      quizId,
      title: `Latihan LKS: ${materialTitle}`.slice(0, 120),
      subjectId,
      sourceType: 'lks',
      questions,
    });
  } catch (err) {
    const status = err instanceof AuthError ? err.statusCode : 500;
    const code = err instanceof AuthError ? err.code : 'lks_quiz_error';
    const message =
      err instanceof Error ? err.message : 'Gagal membuat soal latihan dari LKS. Coba lagi sebentar.';
    console.log(
      `[LksQuiz] uid=${uidHash} status=${status} code=${code} latencyMs=${Date.now() - startedAt} reason=${redactSensitiveText(message)}`
    );
    sendJson(res, status, { code, error: message });
  }
}

export async function handleRagAndUploadRoutes(
  pathname: string,
  req: http.IncomingMessage,
  res: http.ServerResponse
): Promise<boolean> {
  if (pathname === '/api/upload/extract-questions' && req.method === 'POST') {
    await handleExtractQuestions(req, res);
    return true;
  }
  if (pathname === '/api/lks/ingest' && req.method === 'POST') {
    await handleLksIngest(req, res);
    return true;
  }
  if (pathname === '/api/lks/rag-chat' && req.method === 'POST') {
    await handleLksRagChat(req, res);
    return true;
  }
  if (pathname === '/api/lks/generate-quiz' && req.method === 'POST') {
    await handleLksGenerateQuiz(req, res);
    return true;
  }
  return false;
}
