import type {
  DailyActivityData,
  LessonProgressData,
  QuizAttemptData,
  QuizStats,
} from '../types/learning.js';
import { ALL_MVP_CHAPTER_IDS, SUBJECTS_META } from '../config/examConfig.js';

/**
 * Mengembalikan zona waktu IANA perangkat pengguna (default Asia/Jakarta).
 */
export function getLocalTimezone(): string {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return tz && tz.length <= 64 ? tz : 'Asia/Jakarta';
  } catch {
    return 'Asia/Jakarta';
  }
}

/**
 * Memformat epoch ms / Date menjadi string YYYY-MM-DD sesuai zona waktu IANA pengguna.
 */
export function formatDateKeyInTimezone(date: Date | number, timezone: string): string {
  const d = typeof date === 'number' ? new Date(date) : date;
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: timezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(d);
    const year = parts.find((p) => p.type === 'year')?.value ?? '2026';
    const month = parts.find((p) => p.type === 'month')?.value ?? '01';
    const day = parts.find((p) => p.type === 'day')?.value ?? '01';
    return `${year}-${month}-${day}`;
  } catch {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }
}

/**
 * Mengembalikan selisih hari kalender antara dua tanggal YYYY-MM-DD (b - a).
 */
export function diffDateKeys(dateKeyA: string, dateKeyB: string): number {
  const [y1, m1, d1] = dateKeyA.split('-').map(Number);
  const [y2, m2, d2] = dateKeyB.split('-').map(Number);
  if (!y1 || !m1 || !d1 || !y2 || !m2 || !d2) return 0;
  const utcA = Date.UTC(y1, m1 - 1, d1);
  const utcB = Date.UTC(y2, m2 - 1, d2);
  return Math.round((utcB - utcA) / 86_400_000);
}

/**
 * Menghitung streak harian dari peta dailyActivity terhadap tanggal hari ini (todayKey).
 * - Hari berturut-turut dengan >= 1 sesi.
 * - Jika hari ini belum ada sesi tapi kemarin ada, streak masih aktif (belum terputus hari ini).
 * - Jika melewati satu hari penuh tanpa sesi (selisih >= 2 hari), streak saat ini = 0.
 * - longestStreak tidak pernah turun (mengambil maks dari riwayat + previousLongest).
 */
export function computeStreaksFromActivity(
  dailyActivity: Record<string, DailyActivityData>,
  todayKey: string,
  previousLongest = 0
): { currentStreak: number; longestStreak: number; lastActiveDate: string } {
  const activeDates = Object.values(dailyActivity)
    .filter((entry) => entry.sessions >= 1 && /^\d{4}-\d{2}-\d{2}$/.test(entry.date))
    .map((entry) => entry.date)
    .sort();

  if (activeDates.length === 0) {
    return {
      currentStreak: 0,
      longestStreak: previousLongest,
      lastActiveDate: '',
    };
  }

  let bestRun = 1;
  let running = 1;
  for (let i = 1; i < activeDates.length; i++) {
    const gap = diffDateKeys(activeDates[i - 1]!, activeDates[i]!);
    if (gap === 1) {
      running += 1;
      if (running > bestRun) bestRun = running;
    } else if (gap > 1) {
      running = 1;
    }
  }

  const lastActiveDate = activeDates[activeDates.length - 1]!;
  const gapToToday = diffDateKeys(lastActiveDate, todayKey);

  let currentStreak = 0;
  if (gapToToday === 0 || gapToToday === 1) {
    currentStreak = 1;
    for (let i = activeDates.length - 1; i >= 1; i--) {
      if (diffDateKeys(activeDates[i - 1]!, activeDates[i]!) === 1) {
        currentStreak += 1;
      } else {
        break;
      }
    }
  } else if (gapToToday < 0) {
    // Jika tanggal aktivitas lebih maju (mis. perpindahan zona waktu), hitung mundur dari tanggal terakhir
    currentStreak = running;
  }

  return {
    currentStreak,
    longestStreak: Math.max(previousLongest, bestRun, currentStreak),
    lastActiveDate,
  };
}

/**
 * Menghitung ringkasan statistik kuis dari daftar percobaan.
 */
export function computeQuizStats(attempts: QuizAttemptData[]): QuizStats {
  if (attempts.length === 0) {
    return {
      totalAttempts: 0,
      averageScore: 0,
      weakTopicTags: [],
      subjectAverages: {},
    };
  }

  const sorted = [...attempts].sort((a, b) => b.createdAt - a.createdAt);
  const totalScore = sorted.reduce((sum, a) => sum + a.scorePercent, 0);
  const averageScore = Math.round(totalScore / sorted.length);

  const bySubject: Record<string, { sum: number; count: number }> = {};
  for (const attempt of sorted) {
    if (!attempt.subjectId || attempt.subjectId === 'tryout') continue;
    const bucket = bySubject[attempt.subjectId] ?? { sum: 0, count: 0 };
    bucket.sum += attempt.scorePercent;
    bucket.count += 1;
    bySubject[attempt.subjectId] = bucket;
  }

  const subjectAverages: Record<string, number> = {};
  for (const [subjectId, bucket] of Object.entries(bySubject)) {
    subjectAverages[subjectId] = Math.round(bucket.sum / bucket.count);
  }

  const weakSet = new Set<string>();
  for (const attempt of sorted.slice(0, 5)) {
    for (const tag of attempt.weakTopicTags) {
      if (weakSet.size < 6) weakSet.add(tag);
    }
  }

  return {
    totalAttempts: sorted.length,
    averageScore,
    weakTopicTags: Array.from(weakSet),
    subjectAverages,
  };
}

/**
 * Menghitung persentase penyelesaian sebuah mata pelajaran (bab selesai / total bab).
 */
export function getSubjectCompletionPercent(
  subjectId: string,
  lessonProgress: Record<string, LessonProgressData>
): number {
  const subject = SUBJECTS_META.find((s) => s.id === subjectId);
  if (!subject || subject.chapterIds.length === 0) return 0;
  const done = subject.chapterIds.filter((id) => lessonProgress[id]?.completed).length;
  return Math.round((done / subject.chapterIds.length) * 100);
}

export interface ChapterRecommendation {
  chapterId: string;
  reason: string;
}

/**
 * Rekomendasi "bab berikutnya" deterministik (Bab 7.1):
 * 1. Jika kuis terakhir memiliki topik lemah & terkait bab yang belum selesai -> prioritaskan bab tersebut.
 * 2. Bab terakhir dibuka yang belum selesai.
 * 3. Bab belum selesai pertama pada mapel dengan progres terendah.
 */
export function getRecommendedNextChapter(
  lessonProgress: Record<string, LessonProgressData>,
  quizAttempts: QuizAttemptData[],
  topicTagToChapterId?: Record<string, string>
): ChapterRecommendation {
  // 1. Cek topik lemah pada kuis terakhir
  const sortedAttempts = [...quizAttempts].sort((a, b) => b.createdAt - a.createdAt);
  const latestAttempt = sortedAttempts[0];
  if (latestAttempt && latestAttempt.weakTopicTags.length > 0) {
    if (latestAttempt.chapterId && ALL_MVP_CHAPTER_IDS.includes(latestAttempt.chapterId)) {
      return {
        chapterId: latestAttempt.chapterId,
        reason: `Perkuat topik lemah (${latestAttempt.weakTopicTags[0]}) dari kuis terakhir`,
      };
    }
    if (topicTagToChapterId) {
      for (const tag of latestAttempt.weakTopicTags) {
        const matchedChapter = topicTagToChapterId[tag];
        if (matchedChapter) {
          return {
            chapterId: matchedChapter,
            reason: `Prioritas perbaikan topik "${tag}" dari evaluasi kuis terakhir`,
          };
        }
      }
    }
  }

  // 2. Bab terakhir dibuka yang belum selesai
  const inProgress = Object.values(lessonProgress)
    .filter((p) => !p.completed && ALL_MVP_CHAPTER_IDS.includes(p.lessonId))
    .sort((a, b) => b.lastAccessedAt - a.lastAccessedAt);

  if (inProgress.length > 0) {
    return {
      chapterId: inProgress[0]!.lessonId,
      reason: 'Lanjutkan bab terakhir yang sedang kamu pelajari',
    };
  }

  // 3. Bab belum selesai pertama pada mapel dengan progres terendah
  const sortedSubjects = [...SUBJECTS_META].sort((a, b) => {
    const pctA = getSubjectCompletionPercent(a.id, lessonProgress);
    const pctB = getSubjectCompletionPercent(b.id, lessonProgress);
    return pctA - pctB;
  });

  for (const subject of sortedSubjects) {
    const nextUnfinished = subject.chapterIds.find((id) => !lessonProgress[id]?.completed);
    if (nextUnfinished) {
      return {
        chapterId: nextUnfinished,
        reason: `Rekomendasi bab baru pada ${subject.name}`,
      };
    }
  }

  return {
    chapterId: ALL_MVP_CHAPTER_IDS[0]!,
    reason: 'Semua bab telah selesai — tinjau kembali materi inti',
  };
}
