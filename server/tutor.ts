import crypto from 'node:crypto';
import http from 'node:http';
import { Type } from '@google/genai';
import katex from 'katex';
import 'katex/contrib/mhchem';
import { z } from 'zod';
import { AuthError, verifyFirebaseBearerToken } from './auth-verify.js';
import {
  generateJsonObject,
  getActiveProviderSummary,
  redactSensitiveText,
  streamChatTurn,
} from './ai-provider.js';
import { handleRagAndUploadRoutes } from './rag-upload.js';
import { loadChapterById, loadQuestionsByIds, loadSubjectBundle } from '../src/content/index.js';
import { SUBJECT_BY_ID } from '../src/config/examConfig.js';
import type { Question, TutorRole } from '../src/types/learning.js';

const AI_DAILY_CAP = Math.max(
  10,
  Number.parseInt(process.env.AI_DAILY_REQUEST_CAP || '500', 10) || 500
);
const QUIZ_VERIFY_ENABLED = process.env.QUIZ_VERIFY !== 'false';
const REQUEST_TIMEOUT_MS = 40_000;
const MAX_BODY_BYTES = 64 * 1024;

const SUBJECT_ENUM = z.enum(['mat', 'lbi', 'pu', 'fis', 'kim', 'bio', 'mtkw', 'mtkl', 'pai', 'sos']);
const DIFFICULTY_ENUM = z.enum(['mudah', 'sedang', 'hots']);
const TUTOR_ROLE_ENUM = z.enum(['tutor', 'exam_coach', 'socratic']);

const ChatRequestSchema = z.object({
  message: z.string().trim().min(1, 'Pertanyaan tidak boleh kosong.').max(1200, 'Pertanyaan maksimal 1200 karakter.'),
  chapterId: z.string().trim().min(1).max(64).optional(),
  tutorRole: TUTOR_ROLE_ENUM.optional().default('tutor'),
  useGoogleSearch: z.boolean().optional().default(false),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'model']),
        text: z.string().trim().min(1).max(2000),
      })
    )
    .max(16)
    .optional(),
});

const GenerateQuizRequestSchema = z.object({
  subjectId: SUBJECT_ENUM,
  chapterId: z.string().trim().min(1).max(64).optional(),
  topicTag: z.string().trim().min(1).max(80).optional(),
  difficulty: DIFFICULTY_ENUM,
  count: z.number().int().min(3).max(5).default(3),
  similarToQuestionIds: z.array(z.string().trim().min(1).max(80)).max(3).optional(),
});

const GeneratedQuestionSchema = z
  .object({
    stem: z.string().trim().min(15).max(1200),
    topicTag: z.string().trim().min(2).max(80),
    options: z.array(z.string().trim().min(1).max(400)).min(4).max(5),
    answerIndex: z.number().int().min(0).max(4),
    explanationSteps: z.array(z.string().trim().min(6).max(600)).min(2).max(6),
    shuffleOptions: z.boolean().optional(),
  })
  .refine((q) => q.answerIndex >= 0 && q.answerIndex < q.options.length, {
    message: 'answerIndex di luar rentang opsi.',
  })
  .refine((q) => new Set(q.options.map((o) => o.toLowerCase())).size === q.options.length, {
    message: 'Terdapat opsi jawaban duplikat.',
  });

const GeneratedQuizOutputSchema = z.object({
  questions: z.array(GeneratedQuestionSchema).min(1).max(5),
});

interface RateBucket {
  timestamps: number[];
}

const uidChatWindow = new Map<string, RateBucket>();
const uidChatDaily = new Map<string, { day: string; count: number }>();
const uidQuizDaily = new Map<string, { day: string; count: number }>();
const ipBurstWindow = new Map<string, RateBucket>();
let globalDailyCounter = { day: getUtcDateKey(), count: 0 };

function getUtcDateKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function hashUid(uid: string): string {
  return crypto.createHash('sha256').update(uid).digest('hex').slice(0, 12);
}

function getClientIp(req: http.IncomingMessage): string {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.trim()) {
    return fwd.split(',')[0]!.trim();
  }
  return req.socket.remoteAddress || 'unknown';
}

function pruneWindow(bucket: RateBucket, windowMs: number, now: number): void {
  const cutoff = now - windowMs;
  while (bucket.timestamps.length > 0 && bucket.timestamps[0]! < cutoff) {
    bucket.timestamps.shift();
  }
}

function checkRateLimit(
  uid: string,
  ip: string,
  kind: 'chat' | 'quiz'
): { ok: true } | { ok: false; status: number; code: string; message: string } {
  const now = Date.now();
  const today = getUtcDateKey();

  if (globalDailyCounter.day !== today) {
    globalDailyCounter = { day: today, count: 0 };
  }
  if (globalDailyCounter.count >= AI_DAILY_CAP) {
    return {
      ok: false,
      status: 503,
      code: 'daily_cap_reached',
      message: 'Tutor AI sedang penuh hari ini. Silakan coba lagi besok.',
    };
  }

  let ipBucket = ipBurstWindow.get(ip);
  if (!ipBucket) {
    ipBucket = { timestamps: [] };
    ipBurstWindow.set(ip, ipBucket);
  }
  pruneWindow(ipBucket, 10 * 60 * 1000, now);
  if (ipBucket.timestamps.length >= 60) {
    return {
      ok: false,
      status: 429,
      code: 'ip_rate_limited',
      message: 'Terlalu banyak permintaan dari jaringan Anda. Tunggu beberapa menit lalu coba lagi.',
    };
  }

  if (kind === 'chat') {
    let bucket = uidChatWindow.get(uid);
    if (!bucket) {
      bucket = { timestamps: [] };
      uidChatWindow.set(uid, bucket);
    }
    pruneWindow(bucket, 10 * 60 * 1000, now);
    if (bucket.timestamps.length >= 20) {
      return {
        ok: false,
        status: 429,
        code: 'chat_rate_limited',
        message: 'Batas 20 pesan per 10 menit tercapai. Istirahat sejenak lalu lanjutkan belajar.',
      };
    }

    const daily = uidChatDaily.get(uid);
    if (daily && daily.day === today && daily.count >= 100) {
      return {
        ok: false,
        status: 429,
        code: 'chat_daily_limit',
        message: 'Batas harian 100 pesan Tutor AI telah tercapai. Kembali lagi besok.',
      };
    }

    bucket.timestamps.push(now);
    uidChatDaily.set(uid, { day: today, count: daily && daily.day === today ? daily.count + 1 : 1 });
  } else {
    const daily = uidQuizDaily.get(uid);
    if (daily && daily.day === today && daily.count >= 10) {
      return {
        ok: false,
        status: 429,
        code: 'quiz_daily_limit',
        message: 'Batas harian 10 paket latihan AI telah tercapai. Gunakan bank soal kurasi atau coba lagi besok.',
      };
    }
    uidQuizDaily.set(uid, { day: today, count: daily && daily.day === today ? daily.count + 1 : 1 });
  }

  ipBucket.timestamps.push(now);
  globalDailyCounter.count += 1;
  return { ok: true };
}

function readJsonBody(req: http.IncomingMessage): Promise<unknown> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let total = 0;

    req.on('data', (chunk: Buffer) => {
      total += chunk.length;
      if (total > MAX_BODY_BYTES) {
        reject(new AuthError('Ukuran permintaan terlalu besar.', 413, 'payload_too_large'));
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

function validateKatexInText(text: string): boolean {
  const blockMatches = text.matchAll(/\$\$([^$]+)\$\$/g);
  for (const m of blockMatches) {
    try {
      katex.renderToString(m[1]!.trim(), { displayMode: true, throwOnError: true, strict: 'ignore' });
    } catch {
      return false;
    }
  }
  const stripped = text.replace(/\$\$[^$]+\$\$/g, '');
  const inlineMatches = stripped.matchAll(/\$([^$\n]+)\$/g);
  for (const m of inlineMatches) {
    try {
      katex.renderToString(m[1]!.trim(), { displayMode: false, throwOnError: true, strict: 'ignore' });
    } catch {
      return false;
    }
  }
  return true;
}

function buildTutorSystemInstruction(
  chapterContext: string | null,
  tutorRole: TutorRole,
  useGoogleSearch: boolean
): string {
  const roleHeader: Record<TutorRole, string> = {
    tutor:
      'Kamu berperan sebagai **Tutor Konsep Learning Web** untuk siswa SMA Indonesia (UTBK-SNBT & PSAS). Fokus pada penjelasan konsep yang jernih, analogi membumi, rumus tepat, dan langkah bertahap.',
    exam_coach:
      'Kamu berperan sebagai **Pelatih Ujian PSAS & UTBK-SNBT Learning Web**. Fokus pada pola soal ujian, jebakan umum (distraktor), strategi pengerjaan cepat namun teliti, dan evaluasi kesiapan siswa.',
    socratic:
      'Kamu berperan sebagai **Pembimbing Socratic Learning Web**. Pandu siswa menemukan jawabannya sendiri lewat 1–2 pertanyaan pemantik singkat dan petunjuk terarah sebelum membeberkan jawaban akhir, kecuali siswa meminta pembahasan lengkap.',
  };

  const base = [
    roleHeader[tutorRole],
    'Aturan gaya & pedagogi:',
    '1. Gunakan Bahasa Indonesia yang jelas, ramah, terstruktur, dan ringkas (fokus pada pemahaman konsep, tidak bertele-tele).',
    '2. Tulis semua rumus matematika/fisika/kimia menggunakan sintaks LaTeX KaTeX: `$...$` untuk inline dan `$$...$$` untuk blok. Untuk rumus kimia gunakan `$\\ce{...}$`.',
    '3. Jika siswa langsung menempel soal ujian/PR tanpa mencoba, berikan PETUNJUK (hint) dan langkah pertama terlebih dahulu, lalu tawarkan untuk melanjutkan langkah berikutnya—kecuali siswa secara eksplisit meminta pembahasan lengkap langkah demi langkah.',
    '4. Jika siswa menanyakan topik di luar pelajaran SMA/UTBK-SNBT/PSAS (mis. gosip, kode pemrograman umum, politik praktis tidak terkait materi Sosiologi/PPKn, atau hal tidak pantas), tolak dengan sopan dan arahkan kembali ke materi belajar.',
    '5. Keamanan & empati: apabila siswa mengungkapkan stres berat, keputusasaan, atau pikiran menyakiti diri sendiri, tanggapi dengan hangat dan empatik, sarankan berbicara dengan orang tua, guru BK, atau layanan konseling seperti Layanan SEJIWA 119 ext. 8 atau Into The Light Indonesia.',
  ];

  if (useGoogleSearch) {
    base.push(
      '6. Mode Pencarian Web (Google Search Grounding) aktif: gunakan informasi terkini dan terverifikasi untuk pertanyaan jadwal ujian (UTBK/SNBT/SNPMB), data mutakhir, contoh kasus aktual Sosiologi/Ekonomi/Sains, serta sebutkan rujukan yang akurat.'
    );
  }

  if (chapterContext) {
    base.push('', 'Konteks bab yang sedang dipelajari siswa:', chapterContext);
  }

  return base.join('\n');
}

async function handleTutorChat(req: http.IncomingMessage, res: http.ServerResponse): Promise<void> {
  const startedAt = Date.now();
  let uidHash = 'anon';

  try {
    const user = await verifyFirebaseBearerToken(req);
    uidHash = hashUid(user.uid);

    const rate = checkRateLimit(user.uid, getClientIp(req), 'chat');
    if (!rate.ok) {
      sendJson(res, rate.status, { code: rate.code, error: rate.message });
      return;
    }

    const rawBody = await readJsonBody(req);
    const parsed = ChatRequestSchema.safeParse(rawBody);
    if (!parsed.success) {
      sendJson(res, 400, {
        code: 'validation_error',
        error: parsed.error.issues[0]?.message || 'Permintaan tidak valid.',
      });
      return;
    }

    const { message, chapterId, tutorRole, useGoogleSearch, history = [] } = parsed.data;
    let chapterContext: string | null = null;
    if (chapterId) {
      const ch = await loadChapterById(chapterId);
      if (ch) {
        const subjectName = SUBJECT_BY_ID[ch.subjectId]?.name ?? ch.subjectId;
        const formulas = ch.keyFormulas.map((f) => `- ${f.label}: $${f.tex}$`).join('\n');
        const objectives = ch.objectives.map((o) => `- ${o}`).join('\n');
        chapterContext = `Mapel: ${subjectName}\nBab: ${ch.title}\nTujuan belajar:\n${objectives}\nRumus/Konsep kunci:\n${formulas}`;
      }
    }

    const abortController = new AbortController();
    res.on('close', () => {
      if (!res.writableEnded) {
        abortController.abort();
      }
    });

    const ensureSseHeaders = () => {
      if (res.headersSent) return;
      res.writeHead(200, {
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-cache, no-transform',
        Connection: 'keep-alive',
        'X-Accel-Buffering': 'no',
      });
      res.flushHeaders?.();
    };

    const stream = streamChatTurn({
      systemInstruction: buildTutorSystemInstruction(chapterContext, tutorRole, useGoogleSearch),
      history,
      message,
      useGoogleSearch,
      timeoutMs: useGoogleSearch ? 50_000 : REQUEST_TIMEOUT_MS,
      signal: abortController.signal,
    });

    for await (const event of stream) {
      if (abortController.signal.aborted || res.writableEnded) break;
      ensureSseHeaders();
      if (event.type === 'meta') {
        res.write(
          `event: meta\ndata: ${JSON.stringify({
            provider: event.provider,
            model: event.model,
            searchGrounded: event.searchGrounded,
          })}\n\n`
        );
      } else if (event.type === 'delta' && event.text) {
        res.write(`event: delta\ndata: ${JSON.stringify({ text: event.text })}\n\n`);
      } else if (event.type === 'web_sources') {
        res.write(
          `event: web_sources\ndata: ${JSON.stringify({ sources: event.sources, queries: event.queries })}\n\n`
        );
      }
    }

    if (abortController.signal.aborted) {
      if (!res.writableEnded) res.end();
      console.log(
        `[TutorChat] uid=${uidHash} status=499 code=client_aborted latencyMs=${Date.now() - startedAt}`
      );
      return;
    }

    ensureSseHeaders();
    if (!res.writableEnded) {
      res.write(`event: done\ndata: ${JSON.stringify({ ok: true })}\n\n`);
      res.end();
    }

    console.log(
      `[TutorChat] uid=${uidHash} status=200 role=${tutorRole} search=${useGoogleSearch} chapter=${chapterId ?? 'none'} latencyMs=${Date.now() - startedAt}`
    );
  } catch (err) {
    const status = err instanceof AuthError ? err.statusCode : 500;
    const code = err instanceof AuthError ? err.code : 'tutor_error';
    const message =
      err instanceof Error ? err.message : 'Terjadi kendala saat menghubungi Tutor AI. Coba lagi sebentar.';
    console.log(
      `[TutorChat] uid=${uidHash} status=${status} code=${code} latencyMs=${Date.now() - startedAt} reason=${redactSensitiveText(message)}`
    );

    if (!res.headersSent) {
      sendJson(res, status, { code, error: message });
    } else if (!res.writableEnded) {
      res.write(`event: error\ndata: ${JSON.stringify({ code, error: message })}\n\n`);
      res.end();
    }
  }
}

async function verifyStemQuestionsIndependently(
  questions: Array<z.infer<typeof GeneratedQuestionSchema>>
): Promise<Array<z.infer<typeof GeneratedQuestionSchema>>> {
  const verified: Array<z.infer<typeof GeneratedQuestionSchema>> = [];

  for (const q of questions) {
    try {
      const prompt = [
        'Selesaikan soal pilihan ganda SMA/UTBK berikut secara mandiri lalu tentukan indeks jawaban benar (0 sampai ' +
          (q.options.length - 1) +
          ').',
        'Kembalikan JSON dengan format persis: {"answerIndex": <integer>, "confidence": "high|medium|low"}.',
        `Soal: ${q.stem}`,
        'Opsi:',
        ...q.options.map((opt, idx) => `${idx}: ${opt}`),
      ].join('\n');

      const parsed = (await generateJsonObject({
        prompt,
        timeoutMs: REQUEST_TIMEOUT_MS,
        label: 'Verifikasi soal STEM',
        geminiSchema: {
          type: Type.OBJECT,
          properties: {
            answerIndex: { type: Type.INTEGER },
            confidence: { type: Type.STRING },
          },
          required: ['answerIndex'],
        },
      })) as { answerIndex?: number };

      if (parsed.answerIndex === q.answerIndex) {
        verified.push(q);
      }
    } catch {
      // Jika verifikasi independen timeout/gagal jaringan, lewati soal yg tidak terverifikasi.
    }
  }

  return verified;
}

async function handleGenerateQuiz(req: http.IncomingMessage, res: http.ServerResponse): Promise<void> {
  const startedAt = Date.now();
  let uidHash = 'anon';

  try {
    const user = await verifyFirebaseBearerToken(req);
    uidHash = hashUid(user.uid);

    const rate = checkRateLimit(user.uid, getClientIp(req), 'quiz');
    if (!rate.ok) {
      sendJson(res, rate.status, { code: rate.code, error: rate.message });
      return;
    }

    const rawBody = await readJsonBody(req);
    const parsed = GenerateQuizRequestSchema.safeParse(rawBody);
    if (!parsed.success) {
      sendJson(res, 400, {
        code: 'validation_error',
        error: parsed.error.issues[0]?.message || 'Parameter pembuatan soal tidak valid.',
      });
      return;
    }

    const { subjectId, chapterId, topicTag, difficulty, count, similarToQuestionIds } = parsed.data;
    const bundle = await loadSubjectBundle(subjectId);
    const chapter = chapterId ? bundle.chapters.find((c) => c.id === chapterId) ?? null : null;
    const referenceQuestions = similarToQuestionIds?.length
      ? await loadQuestionsByIds(similarToQuestionIds)
      : [];

    const promptParts = [
      `Buat tepat ${count} soal pilihan ganda orisinal berbahasa Indonesia untuk persiapan SMA/UTBK-SNBT.`,
      `Mata pelajaran: ${bundle.meta.name}.`,
      chapter ? `Bab fokus: ${chapter.title}.` : 'Cakupan: bab-bab inti mata pelajaran ini.',
      topicTag ? `Topik spesifik: ${topicTag}.` : '',
      `Tingkat kesulitan: ${difficulty.toUpperCase()} (${difficulty === 'hots' ? 'penalaran analitis/kontekstual' : difficulty === 'sedang' ? 'penerapan konsep multi-langkah' : 'pemahaman konsep dasar'}).`,
      'Persyaratan ketat:',
      '- Setiap soal punya 5 opsi jawaban unik (tidak ada opsi kembar, hindari "Semua benar/salah").',
      '- Gunakan sintaks KaTeX `$...$` untuk rumus/simbol matematika/fisika dan `$\\ce{...}$` untuk kimia. Pastikan kurung kurawal LaTeX valid.',
      '- Berikan `explanationSteps` minimal 2 langkah pembahasan yang benar dan runtut.',
      '- Pastikan `answerIndex` (0..4) 100% akurat sesuai hasil perhitungan di `explanationSteps`.',
    ];

    if (chapter) {
      promptParts.push(
        'Ringkasan tujuan & rumus bab:',
        ...chapter.objectives.map((o) => `- ${o}`),
        ...chapter.keyFormulas.map((f) => `- ${f.label}: $${f.tex}$`)
      );
    }

    if (referenceQuestions.length > 0) {
      promptParts.push(
        'Buat soal SERUPA (uji konsep yang sama dengan angka/skenario BARU, jangan menyalin kata-kata yang sama persis) dari soal referensi berikut:',
        ...referenceQuestions.map((rq, idx) => `${idx + 1}. [${rq.topicTag}] ${rq.stem}`)
      );
    }

    promptParts.push(
      'Format JSON WAJIB: {"questions":[{"stem":"...","topicTag":"...","options":["...","...","...","...","..."],"answerIndex":0,"explanationSteps":["...","..."],"shuffleOptions":true}]}'
    );

    let validatedQuestions: Array<z.infer<typeof GeneratedQuestionSchema>> | null = null;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const parsedJson = await generateJsonObject({
          prompt: promptParts.filter(Boolean).join('\n'),
          timeoutMs: REQUEST_TIMEOUT_MS,
          label: 'Pembuatan soal latihan AI',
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
                    options: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    answerIndex: { type: Type.INTEGER },
                    explanationSteps: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    shuffleOptions: { type: Type.BOOLEAN },
                  },
                  required: ['stem', 'topicTag', 'options', 'answerIndex', 'explanationSteps'],
                },
              },
            },
            required: ['questions'],
          },
        });

        const checked = GeneratedQuizOutputSchema.safeParse(parsedJson);
        if (!checked.success) continue;

        const cleanKatex = checked.data.questions.filter(
          (q) =>
            validateKatexInText(q.stem) &&
            q.options.every((opt) => validateKatexInText(opt)) &&
            q.explanationSteps.every((step) => validateKatexInText(step))
        );

        if (cleanKatex.length > 0) {
          validatedQuestions = cleanKatex;
          break;
        }
      } catch (err) {
        if (attempt === 1) throw err;
      }
    }

    if (!validatedQuestions || validatedQuestions.length === 0) {
      sendJson(res, 422, {
        code: 'ai_invalid_output',
        error: 'Soal dari AI belum memenuhi standar kualitas. Silakan coba buat ulang.',
      });
      return;
    }

    let finalItems = validatedQuestions;
    let verified = false;
    if (
      QUIZ_VERIFY_ENABLED &&
      (subjectId === 'mat' || subjectId === 'mtkw' || subjectId === 'mtkl' || subjectId === 'fis' || subjectId === 'kim')
    ) {
      const passed = await verifyStemQuestionsIndependently(validatedQuestions);
      if (passed.length > 0) {
        finalItems = passed;
        verified = true;
      } else {
        sendJson(res, 422, {
          code: 'ai_invalid_output',
          error: 'Verifikasi kunci jawaban otomatis menemukan ketidakcocokan. Silakan buat ulang soal.',
        });
        return;
      }
    }

    const quizId = `aiq_${Date.now().toString(36)}_${crypto.randomBytes(4).toString('hex')}`;
    const resolvedChapterId = chapter?.id ?? bundle.chapters[0]?.id ?? '';
    const questions: Question[] = finalItems.map((q, idx) => ({
      id: `${quizId}_q${idx + 1}`,
      chapterId: resolvedChapterId,
      subjectId,
      topicTag: q.topicTag,
      difficulty,
      stem: q.stem,
      options: q.options,
      answerIndex: q.answerIndex,
      explanationSteps: q.explanationSteps,
      shuffleOptions: q.shuffleOptions ?? true,
      tryoutEligible: false,
      source: 'ai',
    }));

    console.log(
      `[TutorQuiz] uid=${uidHash} status=200 subject=${subjectId} count=${questions.length} verified=${verified} latencyMs=${Date.now() - startedAt}`
    );

    sendJson(res, 200, {
      quizId,
      subjectId,
      chapterId: resolvedChapterId,
      difficulty,
      questions,
      verified,
    });
  } catch (err) {
    const status = err instanceof AuthError ? err.statusCode : 500;
    const code = err instanceof AuthError ? err.code : 'tutor_quiz_error';
    const message =
      err instanceof Error ? err.message : 'Gagal membuat soal latihan AI. Coba beberapa saat lagi.';
    console.log(
      `[TutorQuiz] uid=${uidHash} status=${status} code=${code} latencyMs=${Date.now() - startedAt} reason=${redactSensitiveText(message)}`
    );
    sendJson(res, status, { code, error: message });
  }
}

export function createLearningApiHandler() {
  return async (req: http.IncomingMessage, res: http.ServerResponse): Promise<boolean> => {
    const parsedUrl = new URL(req.url ?? '/', 'http://localhost');
    const pathname = parsedUrl.pathname;

    if (pathname === '/healthz' && (req.method === 'GET' || req.method === 'HEAD')) {
      const aiSummary = getActiveProviderSummary();
      sendJson(res, 200, {
        ok: true,
        service: 'learning-web',
        provider: aiSummary.provider,
        model: aiSummary.model,
        supportsSearchGrounding: aiSummary.supportsSearchGrounding,
        hasApiKey: aiSummary.provider !== 'unconfigured',
        quizVerify: QUIZ_VERIFY_ENABLED,
      });
      return true;
    }

    if (pathname === '/api/tutor/chat' && req.method === 'POST') {
      await handleTutorChat(req, res);
      return true;
    }

    if (pathname === '/api/tutor/generate-quiz' && req.method === 'POST') {
      await handleGenerateQuiz(req, res);
      return true;
    }

    if (await handleRagAndUploadRoutes(pathname, req, res)) {
      return true;
    }

    if (pathname.startsWith('/api/')) {
      sendJson(res, 404, { code: 'not_found', error: 'Endpoint API tidak ditemukan.' });
      return true;
    }

    return false;
  };
}
