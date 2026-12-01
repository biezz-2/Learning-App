import type { Question, QuizMode } from '../types/learning.js';
import { EXAM_CONFIG } from '../config/examConfig.js';

export interface ActiveQuizQuestion {
  question: Question;
  displayOptions: string[];
  /** Pemetaan indeks tampilan -> indeks asli opsi */
  optionOrder: number[];
  /** Indeks benar pada urutan tampilan */
  correctDisplayIndex: number;
}

export interface PersistedQuizSession {
  sessionId: string;
  attemptId: string;
  title: string;
  mode: QuizMode;
  subjectId: string;
  chapterId: string;
  seed: number;
  startedAt: number;
  /** Tenggat absolut (epoch ms), null jika tanpa timer */
  deadline: number | null;
  currentIndex: number;
  answers: Record<string, number>;
  flaggedIds: string[];
  questionIds: string[];
  /** Untuk soal AI atau sesi kustom, simpan snapshot soal agar tahan refresh */
  inlineQuestions?: Question[];
  submitted: boolean;
}

export interface TopicBreakdown {
  topicTag: string;
  correct: number;
  total: number;
  accuracyPercent: number;
  isWeak: boolean;
}

export interface QuizEvaluation {
  scorePercent: number;
  correctCount: number;
  totalCount: number;
  answeredCount: number;
  durationSec: number;
  topicBreakdown: TopicBreakdown[];
  weakTopicTags: string[];
  wrongQuestionIds: string[];
}

/**
 * PRNG deterministik Mulberry32 untuk pengacakan berseed.
 */
export function createSeededRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function seededShuffle<T>(items: readonly T[], seed: number): T[] {
  const arr = [...items];
  const rng = createSeededRng(seed);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = arr[i]!;
    arr[i] = arr[j]!;
    arr[j] = tmp;
  }
  return arr;
}

/**
 * Membangun urutan soal & opsi yang stabil dari seed.
 * Soal dengan `shuffleOptions === false` mempertahankan urutan opsi aslinya.
 */
export function prepareQuizQuestions(questions: readonly Question[], seed: number): ActiveQuizQuestion[] {
  const ordered = seededShuffle(questions, seed);
  return ordered.map((question, idx) => {
    const indices = question.options.map((_, i) => i);
    const optionOrder =
      question.shuffleOptions === false ? indices : seededShuffle(indices, seed + (idx + 1) * 9973);
    const displayOptions = optionOrder.map((origIdx) => question.options[origIdx]!);
    const correctDisplayIndex = optionOrder.indexOf(question.answerIndex);
    return {
      question,
      displayOptions,
      optionOrder,
      correctDisplayIndex,
    };
  });
}

/**
 * Memilih soal Mini Tryout secara proporsional dari subtes Jalur UTBK-SNBT yang tersedia.
 */
export function selectMiniTryoutQuestions(
  utbkQuestionsBySubject: Record<string, Question[]>,
  targetCount: number,
  seed: number
): Question[] {
  const subjectIds = Object.keys(utbkQuestionsBySubject).filter(
    (id) => (utbkQuestionsBySubject[id]?.length ?? 0) > 0
  );
  if (subjectIds.length === 0) return [];

  const eligiblePools: Record<string, Question[]> = {};
  for (const subjectId of subjectIds) {
    const pool = (utbkQuestionsBySubject[subjectId] ?? []).filter(
      (q) => q.tryoutEligible && !q.deprecated
    );
    eligiblePools[subjectId] = seededShuffle(pool, seed + subjectId.charCodeAt(0) * 31);
  }

  const basePerSubject = Math.floor(targetCount / subjectIds.length);
  let remainder = targetCount % subjectIds.length;

  const picked: Question[] = [];
  const overflowPool: Question[] = [];

  for (const subjectId of subjectIds) {
    const pool = eligiblePools[subjectId] ?? [];
    const quota = basePerSubject + (remainder > 0 ? 1 : 0);
    if (remainder > 0) remainder -= 1;
    picked.push(...pool.slice(0, quota));
    overflowPool.push(...pool.slice(quota));
  }

  if (picked.length < targetCount && overflowPool.length > 0) {
    const extras = seededShuffle(overflowPool, seed + 777);
    picked.push(...extras.slice(0, targetCount - picked.length));
  }

  return seededShuffle(picked, seed + 1337);
}

/**
 * Menghitung evaluasi kuis secara menyeluruh.
 * Topik lemah: akurasi < 60% dengan minimal 2 soal pada topik tersebut (Bab 7.3).
 */
export function evaluateQuiz(
  preparedQuestions: readonly ActiveQuizQuestion[],
  answers: Record<string, number>,
  startedAt: number,
  nowMs = Date.now()
): QuizEvaluation {
  const totalCount = preparedQuestions.length;
  let correctCount = 0;
  let answeredCount = 0;
  const wrongQuestionIds: string[] = [];
  const topicStats: Record<string, { correct: number; total: number }> = {};

  for (const item of preparedQuestions) {
    const q = item.question;
    const chosen = answers[q.id];
    const hasAnswer = typeof chosen === 'number' && chosen >= 0;
    if (hasAnswer) answeredCount += 1;

    const isCorrect = hasAnswer && chosen === item.correctDisplayIndex;
    if (isCorrect) {
      correctCount += 1;
    } else {
      wrongQuestionIds.push(q.id);
    }

    const bucket = topicStats[q.topicTag] ?? { correct: 0, total: 0 };
    bucket.total += 1;
    if (isCorrect) bucket.correct += 1;
    topicStats[q.topicTag] = bucket;
  }

  const topicBreakdown: TopicBreakdown[] = Object.entries(topicStats)
    .map(([topicTag, stat]) => {
      const accuracyPercent = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0;
      return {
        topicTag,
        correct: stat.correct,
        total: stat.total,
        accuracyPercent,
        isWeak: stat.total >= 2 && accuracyPercent < 60,
      };
    })
    .sort((a, b) => a.accuracyPercent - b.accuracyPercent);

  const weakTopicTags = topicBreakdown.filter((t) => t.isWeak).map((t) => t.topicTag);
  const scorePercent = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
  const durationSec = Math.max(1, Math.round((nowMs - startedAt) / 1000));

  return {
    scorePercent,
    correctCount,
    totalCount,
    answeredCount,
    durationSec,
    topicBreakdown,
    weakTopicTags,
    wrongQuestionIds,
  };
}

export function getMiniTryoutDurationMs(questionCount: number): number {
  return questionCount * EXAM_CONFIG.miniTryoutSecondsPerQuestion * 1000;
}

const ACTIVE_QUIZ_STORAGE_KEY = 'lw:quizSession:active';

export function savePersistedQuizSession(session: PersistedQuizSession | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (!session) {
      window.localStorage.removeItem(ACTIVE_QUIZ_STORAGE_KEY);
    } else {
      window.localStorage.setItem(ACTIVE_QUIZ_STORAGE_KEY, JSON.stringify(session));
    }
  } catch {
    // Abaikan kuota penyimpanan penuh
  }
}

export function loadPersistedQuizSession(): PersistedQuizSession | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(ACTIVE_QUIZ_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PersistedQuizSession;
    if (!parsed || typeof parsed.sessionId !== 'string' || !Array.isArray(parsed.questionIds)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}
