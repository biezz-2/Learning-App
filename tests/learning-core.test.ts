import { describe, expect, it } from 'vitest';
import {
  computeQuizStats,
  computeStreaksFromActivity,
  formatDateKeyInTimezone,
  getRecommendedNextChapter,
} from '../src/lib/streak.js';
import {
  createEmptyLearningState,
  GUEST_NOTE_SEPARATOR,
  mergeGuestIntoCloud,
  mergeNoteText,
} from '../src/lib/guest-merge.js';
import {
  evaluateQuiz,
  prepareQuizQuestions,
  selectMiniTryoutQuestions,
} from '../src/lib/quiz-engine.js';
import {
  chunkLksMarkdown,
  cosineSimilarity,
  generateSampleCsvTemplate,
  parseCsvOrTextQuestions,
  retrieveTopChunks,
} from '../src/lib/rag-utils.js';
import {
  deleteTutorThread,
  deriveThreadTitle,
  formatRelativeThreadTime,
  MAX_TUTOR_THREADS,
  upsertTutorThread,
  type TutorChatThread,
} from '../src/lib/tutor-history.js';
import {
  getSafeOpenAiBaseUrl,
  redactSensitiveText,
  sanitizeApiKey,
} from '../server/ai-provider.js';
import type { DailyActivityData, Question } from '../src/types/learning.js';

describe('Streak & Timezone Logic', () => {
  it('formats date key accurately across Asia/Jakarta and Asia/Jayapura midnight rollover', () => {
    // 2026-05-10T16:30:00Z -> 23:30 WIB (2026-05-10), 01:30 WIT (2026-05-11)
    const epoch = Date.parse('2026-05-10T16:30:00Z');
    expect(formatDateKeyInTimezone(epoch, 'Asia/Jakarta')).toBe('2026-05-10');
    expect(formatDateKeyInTimezone(epoch, 'Asia/Jayapura')).toBe('2026-05-11');
  });

  it('keeps streak active if yesterday had activity, resets if a full day was missed, and preserves longestStreak', () => {
    const act: Record<string, DailyActivityData> = {
      '2026-05-01': { date: '2026-05-01', sessions: 1, readingSessions: 1, quizSessions: 0, flashcardSessions: 0 },
      '2026-05-02': { date: '2026-05-02', sessions: 2, readingSessions: 1, quizSessions: 1, flashcardSessions: 0 },
      '2026-05-03': { date: '2026-05-03', sessions: 1, readingSessions: 0, quizSessions: 0, flashcardSessions: 1 },
    };

    const stillActive = computeStreaksFromActivity(act, '2026-05-04', 2);
    expect(stillActive.currentStreak).toBe(3);
    expect(stillActive.longestStreak).toBe(3);

    const broken = computeStreaksFromActivity(act, '2026-05-05', 3);
    expect(broken.currentStreak).toBe(0);
    expect(broken.longestStreak).toBe(3);
  });

  it('recommends weak-topic chapter first deterministically', () => {
    const rec = getRecommendedNextChapter(
      {},
      [
        {
          attemptId: 'att_1',
          mode: 'practice',
          subjectId: 'mat',
          chapterId: 'mat-02-geometri-pengukuran',
          scorePercent: 40,
          correctCount: 4,
          totalCount: 10,
          durationSec: 200,
          weakTopicTags: ['Lingkaran & Juring'],
          wrongQuestionIds: ['mat-02-q001'],
          createdAt: Date.now(),
        },
      ]
    );
    expect(rec.chapterId).toBe('mat-02-geometri-pengukuran');
  });
});

describe('Deterministic Guest-to-Cloud Merge', () => {
  it('preserves both cloud and guest notes with separator and enforces idempotency', () => {
    const mergedOnce = mergeNoteText('Catatan cloud', 'Catatan tamu');
    expect(mergedOnce).toBe(`Catatan cloud${GUEST_NOTE_SEPARATOR}Catatan tamu`);
    const mergedTwice = mergeNoteText(mergedOnce, 'Catatan tamu');
    expect(mergedTwice).toBe(mergedOnce);
  });

  it('merges lessonProgress (OR/max), flashcardMastery (latest timestamp), quizAttempts (by attemptId), and dailyActivity', () => {
    const cloud = createEmptyLearningState();
    cloud.lessonProgress['mat-01-aljabar-kontekstual'] = {
      lessonId: 'mat-01-aljabar-kontekstual',
      completed: false,
      bookmarked: true,
      readPercent: 45,
      lastAccessedAt: 1000,
    };
    cloud.flashcardMastery['mat-01-aljabar-kontekstual'] = {
      chapterId: 'mat-01-aljabar-kontekstual',
      cards: {
        'mat-01-fc01': { status: 'needs_review', count: 1, lastReviewedAt: 1000 },
      },
    };
    cloud.quizAttempts = [
      {
        attemptId: 'att_same',
        mode: 'practice',
        subjectId: 'mat',
        chapterId: 'mat-01-aljabar-kontekstual',
        scorePercent: 80,
        correctCount: 8,
        totalCount: 10,
        durationSec: 300,
        weakTopicTags: [],
        wrongQuestionIds: [],
        createdAt: 1000,
      },
    ];
    cloud.dailyActivity['2026-05-10'] = {
      date: '2026-05-10',
      sessions: 1,
      readingSessions: 1,
      quizSessions: 0,
      flashcardSessions: 0,
    };

    const guest = createEmptyLearningState();
    guest.lessonProgress['mat-01-aljabar-kontekstual'] = {
      lessonId: 'mat-01-aljabar-kontekstual',
      completed: true,
      bookmarked: false,
      readPercent: 90,
      lastAccessedAt: 2000,
    };
    guest.flashcardMastery['mat-01-aljabar-kontekstual'] = {
      chapterId: 'mat-01-aljabar-kontekstual',
      cards: {
        'mat-01-fc01': { status: 'mastered', count: 2, lastReviewedAt: 3000 },
      },
    };
    guest.quizAttempts = [
      ...cloud.quizAttempts,
      {
        attemptId: 'att_new',
        mode: 'tryout',
        subjectId: 'tryout',
        chapterId: '',
        scorePercent: 70,
        correctCount: 7,
        totalCount: 10,
        durationSec: 400,
        weakTopicTags: ['Silogisme'],
        wrongQuestionIds: ['pu-01-q003'],
        createdAt: 2000,
      },
    ];
    guest.dailyActivity['2026-05-10'] = {
      date: '2026-05-10',
      sessions: 2,
      readingSessions: 0,
      quizSessions: 2,
      flashcardSessions: 0,
    };

    const merged = mergeGuestIntoCloud(cloud, guest, '2026-05-10');
    expect(merged.lessonProgress['mat-01-aljabar-kontekstual']?.completed).toBe(true);
    expect(merged.lessonProgress['mat-01-aljabar-kontekstual']?.bookmarked).toBe(true);
    expect(merged.lessonProgress['mat-01-aljabar-kontekstual']?.readPercent).toBe(90);
    expect(merged.flashcardMastery['mat-01-aljabar-kontekstual']?.cards['mat-01-fc01']?.status).toBe('mastered');
    expect(merged.quizAttempts).toHaveLength(2);
    expect(merged.dailyActivity['2026-05-10']?.sessions).toBe(3);
    expect(computeQuizStats(merged.quizAttempts).averageScore).toBe(75);
  });
});

describe('Quiz Engine & Mini Tryout Selection', () => {
  const sampleQuestions: Question[] = [
    {
      id: 'q1',
      chapterId: 'mat-01-aljabar-kontekstual',
      subjectId: 'mat',
      topicTag: 'Fungsi Kuadrat',
      difficulty: 'mudah',
      stem: 'Soal 1',
      options: ['Opsi A', 'Opsi B', 'Opsi C', 'Opsi D'],
      answerIndex: 2,
      explanationSteps: ['Langkah 1', 'Langkah 2'],
      shuffleOptions: false,
      tryoutEligible: true,
      source: 'curated',
    },
    {
      id: 'q2',
      chapterId: 'mat-01-aljabar-kontekstual',
      subjectId: 'mat',
      topicTag: 'Fungsi Kuadrat',
      difficulty: 'sedang',
      stem: 'Soal 2',
      options: ['1', '2', '3', '4'],
      answerIndex: 0,
      explanationSteps: ['Langkah 1', 'Langkah 2'],
      shuffleOptions: true,
      tryoutEligible: true,
      source: 'curated',
    },
  ];

  it('respects shuffleOptions: false and produces deterministic seeded order', () => {
    const run1 = prepareQuizQuestions(sampleQuestions, 42);
    const run2 = prepareQuizQuestions(sampleQuestions, 42);
    expect(run1.map((r) => r.question.id)).toEqual(run2.map((r) => r.question.id));

    const fixed = run1.find((r) => r.question.id === 'q1')!;
    expect(fixed.optionOrder).toEqual([0, 1, 2, 3]);
    expect(fixed.correctDisplayIndex).toBe(2);
  });

  it('flags weak topics when accuracy < 60% and >= 2 questions', () => {
    const prepared = prepareQuizQuestions(sampleQuestions, 100);
    // Deliberately answer both wrong
    const answers: Record<string, number> = {};
    for (const item of prepared) {
      answers[item.question.id] = (item.correctDisplayIndex + 1) % item.displayOptions.length;
    }
    const evalRes = evaluateQuiz(prepared, answers, Date.now() - 10_000, Date.now());
    expect(evalRes.scorePercent).toBe(0);
    expect(evalRes.weakTopicTags).toEqual(['Fungsi Kuadrat']);
    expect(evalRes.wrongQuestionIds).toHaveLength(2);
  });

  it('selects Mini Tryout questions proportionally and excludes non-tryoutEligible questions', () => {
    const mk = (subj: string, count: number, eligible: boolean): Question[] =>
      Array.from({ length: count }, (_, i) => ({
        id: `${subj}-${i}`,
        chapterId: `${subj}-01`,
        subjectId: subj,
        topicTag: 'Topik',
        difficulty: 'sedang',
        stem: `Stem ${subj} ${i}`,
        options: ['A', 'B', 'C', 'D'],
        answerIndex: 0,
        explanationSteps: ['S1', 'S2'],
        tryoutEligible: eligible,
        source: 'curated',
      }));

    const picked = selectMiniTryoutQuestions(
      {
        mat: mk('mat', 10, true),
        lbi: mk('lbi', 10, true),
        pu: mk('pu', 10, true),
        fis: mk('fis', 10, false),
      },
      12,
      777
    );

    expect(picked).toHaveLength(12);
    expect(picked.every((q) => q.tryoutEligible)).toBe(true);
    expect(picked.filter((q) => q.subjectId === 'fis')).toHaveLength(0);
    expect(picked.filter((q) => q.subjectId === 'mat')).toHaveLength(4);
    expect(picked.filter((q) => q.subjectId === 'lbi')).toHaveLength(4);
    expect(picked.filter((q) => q.subjectId === 'pu')).toHaveLength(4);
  });
});

describe('LKS RAG Chunking, Hybrid Retrieval & Question Upload Parser', () => {
  it('chunks LKS markdown preserving page labels and headings cleanly', () => {
    const chunks = chunkLksMarkdown(
      [
        {
          pageLabel: 'Hal. 1',
          markdown:
            '## Hukum II Newton\nPercepatan benda berbanding lurus dengan resultan gaya dan berbanding terbalik dengan massa ($\\sum F = m a$).\n\n## Gaya Gesek\nGaya gesek statis maksimum dirumuskan $f_{s,\\max} = \\mu_s N$.',
        },
      ],
      180,
      30
    );
    expect(chunks.length).toBeGreaterThanOrEqual(2);
    expect(chunks[0]?.pageLabel).toBe('Hal. 1');
    expect(chunks[0]?.heading).toBe('Hukum II Newton');
    expect(chunks[1]?.heading).toBe('Gaya Gesek');
  });

  it('ranks LKS chunks accurately with hybrid vector + lexical RAG retrieval and lexical fallback', () => {
    expect(cosineSimilarity([1, 0], [1, 0])).toBeCloseTo(1, 4);
    expect(cosineSimilarity([1, 0], [0, 1])).toBeCloseTo(0, 4);

    const chunks = [
      {
        id: 'c1',
        materialId: 'm1',
        materialTitle: 'LKS Kimia Bab Penyangga',
        pageLabel: 'Hal. 12',
        heading: 'Larutan Penyangga Asam',
        text: 'Larutan penyangga asam terdiri dari asam lemah dan basa konjugasinya dengan pH = pKa - log([asam]/[garam]).',
        embedding: [0.95, 0.31, 0.0],
      },
      {
        id: 'c2',
        materialId: 'm2',
        materialTitle: 'LKS Fisika Dinamika',
        pageLabel: 'Hal. 4',
        heading: 'Hukum Newton',
        text: 'Resultan gaya yang bekerja pada benda bermassa m menghasilkan percepatan a.',
        embedding: [0.05, 0.0, 0.99],
      },
    ];

    const hybridTop = retrieveTopChunks('Rumus pH larutan penyangga asam lemah', [0.94, 0.34, 0.0], chunks, 2);
    expect(hybridTop[0]?.materialId).toBe('m1');
    expect(hybridTop[0]?.score).toBeGreaterThan(hybridTop[1]!.score);

    const lexicalFallbackTop = retrieveTopChunks('percepatan resultan gaya benda', null, chunks, 2);
    expect(lexicalFallbackTop[0]?.materialId).toBe('m2');
  });

  it('parses both CSV spreadsheet template and numbered plaintext MCQs deterministically', () => {
    const csvQs = parseCsvOrTextQuestions(generateSampleCsvTemplate(), 'mat');
    expect(csvQs).toHaveLength(2);
    expect(csvQs[0]?.answerIndex).toBe(2);
    expect(csvQs[0]?.options).toHaveLength(5);
    expect(csvQs[0]?.explanationSteps.length).toBeGreaterThanOrEqual(2);
    expect(csvQs[0]?.source).toBe('uploaded');

    const plainText = [
      '1. Nilai dari $3^2 + 4^2$ adalah...',
      'A. 12',
      'B. 25',
      'C. 49',
      'D. 14',
      'Kunci: B',
      'Pembahasan: Hitung $3^2 = 9$ dan $4^2 = 16$, lalu jumlahkan $9 + 16 = 25$.',
    ].join('\n');
    const txtQs = parseCsvOrTextQuestions(plainText, 'mat');
    expect(txtQs).toHaveLength(1);
    expect(txtQs[0]?.answerIndex).toBe(1);
    expect(txtQs[0]?.options).toEqual(['12', '25', '49', '14']);
  });
});

describe('Tutor AI Persistent Chat History', () => {
  it('derives clean titles, sorts/caps threads, deletes threads, and formats relative time', () => {
    expect(deriveThreadTitle('   Jelaskan $x^2 + y^2 = r^2$   untuk lingkaran!  ')).toBe(
      'Jelaskan x^2 + y^2 = r^2 untuk lingkaran!'
    );
    expect(deriveThreadTitle('a'.repeat(80)).length).toBeLessThanOrEqual(56);

    let list: TutorChatThread[] = [];
    for (let i = 0; i < MAX_TUTOR_THREADS + 5; i++) {
      list = upsertTutorThread(list, {
        id: `th_${i}`,
        title: `Thread ${i}`,
        sourceMode: 'curriculum',
        chapterId: 'mtkl-01-irisan-kerucut',
        lksId: 'all',
        tutorRole: 'tutor',
        useGoogleSearch: i % 2 === 0,
        createdAt: 1000 + i,
        updatedAt: 1000 + i,
        turns: [{ id: `u_${i}`, role: 'user', text: `Halo ${i}` }],
      });
    }

    expect(list).toHaveLength(MAX_TUTOR_THREADS);
    expect(list[0]?.id).toBe(`th_${MAX_TUTOR_THREADS + 4}`);

    const afterDelete = deleteTutorThread(list, list[0]!.id);
    expect(afterDelete).toHaveLength(MAX_TUTOR_THREADS - 1);

    const now = 1_700_000_000_000;
    expect(formatRelativeThreadTime(now - 20_000, now)).toBe('Baru saja');
    expect(formatRelativeThreadTime(now - 5 * 60_000, now)).toBe('5 mnt lalu');
    expect(formatRelativeThreadTime(now - 3 * 3600_000, now)).toBe('3 jam lalu');
    expect(formatRelativeThreadTime(now - 26 * 3600_000, now)).toBe('Kemarin');
  });
});

describe('AI Provider Config Sanitization & URL Normalization', () => {
  it('normalizes OPENAI_BASE_URL with missing /v1, trailing slash, quotes, or /chat/completions suffix', () => {
    expect(getSafeOpenAiBaseUrl('https://9router.biezz.my.id')).toBe('https://9router.biezz.my.id/v1');
    expect(getSafeOpenAiBaseUrl('https://9router.biezz.my.id/v1/')).toBe('https://9router.biezz.my.id/v1');
    expect(getSafeOpenAiBaseUrl('"https://9router.biezz.my.id/v1/chat/completions"')).toBe(
      'https://9router.biezz.my.id/v1'
    );
    expect(() => getSafeOpenAiBaseUrl('http://localhost:8080/v1')).toThrow();
    expect(() => getSafeOpenAiBaseUrl('https://127.0.0.1/v1')).toThrow();
  });

  it('sanitizes quoted or Bearer-prefixed API keys and redacts tokens in logs', () => {
    expect(sanitizeApiKey(' "Bearer example-token-value" ')).toBe('example-token-value');
    expect(sanitizeApiKey("'example-token-value'")).toBe('example-token-value');
    const redacted = redactSensitiveText('Upstream failed: Bearer secret_token_123 and sk-abcdefgh123456');
    expect(redacted).not.toContain('secret_token_123');
    expect(redacted).not.toContain('sk-abcdefgh123456');
    expect(redacted).toContain('[REDACTED]');
  });
});
