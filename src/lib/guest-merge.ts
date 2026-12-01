import type {
  DailyActivityData,
  FlashcardMasteryData,
  LearningStateSnapshot,
  LessonNoteData,
  LessonProgressData,
  QuizAttemptData,
} from '../types/learning.js';
import { computeQuizStats, computeStreaksFromActivity } from './streak.js';

export const GUEST_STORAGE_KEY = 'lw:guest:v1';
export const GUEST_NOTE_SEPARATOR = '\n\n— catatan dari sesi tamu —\n\n';

export function createEmptyLearningState(): LearningStateSnapshot {
  return {
    dailyGoalSessions: 3,
    currentStreak: 0,
    longestStreak: 0,
    lastActiveDate: '',
    dailyActivity: {},
    lessonProgress: {},
    flashcardMastery: {},
    notes: {},
    quizAttempts: [],
    aiQuizzes: [],
    uploadedQuizzes: [],
    lksMaterials: [],
    quizStats: {
      totalAttempts: 0,
      averageScore: 0,
      weakTopicTags: [],
      subjectAverages: {},
    },
  };
}

export function hasGuestProgress(guest: LearningStateSnapshot): boolean {
  return (
    Object.keys(guest.lessonProgress).length > 0 ||
    Object.keys(guest.flashcardMastery).length > 0 ||
    Object.keys(guest.notes).length > 0 ||
    guest.quizAttempts.length > 0 ||
    guest.uploadedQuizzes.length > 0 ||
    Object.keys(guest.dailyActivity).length > 0
  );
}

export function loadGuestState(): LearningStateSnapshot {
  if (typeof window === 'undefined') return createEmptyLearningState();
  try {
    const raw = window.localStorage.getItem(GUEST_STORAGE_KEY);
    if (!raw) return createEmptyLearningState();
    const parsed = JSON.parse(raw) as Partial<LearningStateSnapshot>;
    return {
      ...createEmptyLearningState(),
      ...parsed,
      dailyActivity: parsed.dailyActivity ?? {},
      lessonProgress: parsed.lessonProgress ?? {},
      flashcardMastery: parsed.flashcardMastery ?? {},
      notes: parsed.notes ?? {},
      quizAttempts: Array.isArray(parsed.quizAttempts) ? parsed.quizAttempts : [],
      aiQuizzes: Array.isArray(parsed.aiQuizzes) ? parsed.aiQuizzes : [],
      uploadedQuizzes: Array.isArray(parsed.uploadedQuizzes) ? parsed.uploadedQuizzes : [],
      lksMaterials: Array.isArray(parsed.lksMaterials) ? parsed.lksMaterials : [],
    };
  } catch {
    return createEmptyLearningState();
  }
}

export function saveGuestState(state: LearningStateSnapshot): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Abaikan jika penyimpanan browser tidak tersedia
  }
}

export function clearGuestState(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(GUEST_STORAGE_KEY);
  } catch {
    // Abaikan
  }
}

/**
 * Menggabungkan catatan tamu dan cloud tanpa kehilangan teks (Bab 7.2).
 * Maksimal 2000 karakter agar mematuhi batas dokumen Firestore.
 */
export function mergeNoteText(cloudText: string | undefined, guestText: string | undefined): string {
  const c = (cloudText ?? '').trim();
  const g = (guestText ?? '').trim();
  if (!c) return g.slice(0, 2000);
  if (!g || c === g || c.includes(g)) return c.slice(0, 2000);
  const combined = `${c}${GUEST_NOTE_SEPARATOR}${g}`;
  return combined.slice(0, 2000);
}

/**
 * Penggabungan deterministik & idempoten antara data tamu dan data cloud (Bab 7.2).
 */
export function mergeGuestIntoCloud(
  cloud: LearningStateSnapshot,
  guest: LearningStateSnapshot,
  todayKey: string
): LearningStateSnapshot {
  // 1. lessonProgress: completed & bookmarked = OR, readPercent = maks, lastAccessedAt = terbaru
  const lessonProgress: Record<string, LessonProgressData> = { ...cloud.lessonProgress };
  for (const [lessonId, gProg] of Object.entries(guest.lessonProgress)) {
    const cProg = lessonProgress[lessonId];
    if (!cProg) {
      lessonProgress[lessonId] = { ...gProg };
    } else {
      lessonProgress[lessonId] = {
        lessonId,
        completed: cProg.completed || gProg.completed,
        bookmarked: cProg.bookmarked || gProg.bookmarked,
        readPercent: Math.max(cProg.readPercent, gProg.readPercent),
        lastAccessedAt: Math.max(cProg.lastAccessedAt, gProg.lastAccessedAt),
      };
    }
  }

  // 2. flashcardMastery: per kartu, ambil entri dengan lastReviewedAt terbaru
  const flashcardMastery: Record<string, FlashcardMasteryData> = {};
  const allMasteryChapterIds = new Set([
    ...Object.keys(cloud.flashcardMastery),
    ...Object.keys(guest.flashcardMastery),
  ]);
  for (const chapterId of allMasteryChapterIds) {
    const cCards = cloud.flashcardMastery[chapterId]?.cards ?? {};
    const gCards = guest.flashcardMastery[chapterId]?.cards ?? {};
    const mergedCards = { ...cCards };
    for (const [cardId, gEntry] of Object.entries(gCards)) {
      const cEntry = mergedCards[cardId];
      if (!cEntry || gEntry.lastReviewedAt > cEntry.lastReviewedAt) {
        mergedCards[cardId] = { ...gEntry };
      }
    }
    flashcardMastery[chapterId] = {
      chapterId,
      cards: mergedCards,
    };
  }

  // 3. notes: pertahankan cloud + tambahkan tamu di bawah pemisah bila berbeda
  const notes: Record<string, LessonNoteData> = { ...cloud.notes };
  for (const [lessonId, gNote] of Object.entries(guest.notes)) {
    const cNote = notes[lessonId];
    const mergedText = mergeNoteText(cNote?.text, gNote.text);
    if (mergedText) {
      notes[lessonId] = {
        lessonId,
        text: mergedText,
        updatedAt: Math.max(cNote?.updatedAt ?? 0, gNote.updatedAt),
      };
    }
  }

  // 4. quizAttempts: gabungan berdasarkan attemptId (idempoten)
  const attemptMap = new Map<string, QuizAttemptData>();
  for (const a of cloud.quizAttempts) {
    attemptMap.set(a.attemptId, a);
  }
  for (const a of guest.quizAttempts) {
    if (!attemptMap.has(a.attemptId)) {
      attemptMap.set(a.attemptId, a);
    }
  }
  const quizAttempts = Array.from(attemptMap.values()).sort((a, b) => b.createdAt - a.createdAt);

  // 5. dailyActivity: jumlahkan sesi per tanggal & hitung ulang streak
  const dailyActivity: Record<string, DailyActivityData> = {};
  const allDates = new Set([
    ...Object.keys(cloud.dailyActivity),
    ...Object.keys(guest.dailyActivity),
  ]);
  for (const date of allDates) {
    const cAct = cloud.dailyActivity[date];
    const gAct = guest.dailyActivity[date];
    dailyActivity[date] = {
      date,
      sessions: Math.min(200, (cAct?.sessions ?? 0) + (gAct?.sessions ?? 0)),
      readingSessions: Math.min(100, (cAct?.readingSessions ?? 0) + (gAct?.readingSessions ?? 0)),
      quizSessions: Math.min(100, (cAct?.quizSessions ?? 0) + (gAct?.quizSessions ?? 0)),
      flashcardSessions: Math.min(
        100,
        (cAct?.flashcardSessions ?? 0) + (gAct?.flashcardSessions ?? 0)
      ),
    };
  }

  const streaks = computeStreaksFromActivity(
    dailyActivity,
    todayKey,
    Math.max(cloud.longestStreak, guest.longestStreak)
  );
  const quizStats = computeQuizStats(quizAttempts);

  // 6. uploadedQuizzes: gabungan berdasarkan quizId (idempoten)
  const uploadedMap = new Map(cloud.uploadedQuizzes.map((q) => [q.quizId, q]));
  for (const gq of guest.uploadedQuizzes) {
    if (!uploadedMap.has(gq.quizId)) uploadedMap.set(gq.quizId, gq);
  }
  const uploadedQuizzes = Array.from(uploadedMap.values()).sort((a, b) => b.createdAt - a.createdAt);

  return {
    dailyGoalSessions: cloud.dailyGoalSessions || guest.dailyGoalSessions || 3,
    currentStreak: streaks.currentStreak,
    longestStreak: streaks.longestStreak,
    lastActiveDate: streaks.lastActiveDate,
    dailyActivity,
    lessonProgress,
    flashcardMastery,
    notes,
    quizAttempts,
    aiQuizzes: cloud.aiQuizzes,
    uploadedQuizzes,
    lksMaterials: cloud.lksMaterials,
    quizStats,
  };
}
