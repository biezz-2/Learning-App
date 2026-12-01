import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Play,
  RotateCcw,
  Sparkles,
  Upload,
  XCircle,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext.js';
import { EXAM_CONFIG, SUBJECT_BY_ID, SUBJECTS_META } from '../config/examConfig.js';
import {
  CHAPTER_SUMMARIES_INDEX,
  loadQuestionsByIds,
  loadSubjectBundle,
  loadUtbkSubjectBundles,
} from '../content/index.js';
import {
  evaluateQuiz,
  getMiniTryoutDurationMs,
  loadPersistedQuizSession,
  prepareQuizQuestions,
  savePersistedQuizSession,
  selectMiniTryoutQuestions,
  type ActiveQuizQuestion,
  type PersistedQuizSession,
  type QuizEvaluation,
} from '../lib/quiz-engine.js';
import type { AiQuizRecord, Question, QuizMode, UploadedQuizRecord } from '../types/learning.js';
import { MathText } from '../components/MathText.js';
import { UploadQuizPanel } from '../components/UploadQuizPanel.js';

export interface QuizLaunchRequest {
  kind: 'chapter' | 'tryout' | 'ai' | 'uploaded' | 'open_upload';
  subjectId?: string;
  chapterId?: string;
  tryoutSize?: 10 | 20 | 30;
  aiQuiz?: AiQuizRecord;
  uploadedQuiz?: UploadedQuizRecord;
  timed?: boolean;
  nonce: number;
}

interface QuizPageProps {
  launchRequest: QuizLaunchRequest | null;
  onConsumeLaunch: () => void;
  onTryoutActiveChange: (active: boolean) => void;
  onGenerateSimilarWithAi: (params: {
    subjectId: string;
    chapterId?: string;
    topicTag?: string;
    similarToQuestionIds: string[];
  }) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

function formatTimer(ms: number): string {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function makeId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

export function QuizPage({
  launchRequest,
  onConsumeLaunch,
  onTryoutActiveChange,
  onGenerateSimilarWithAi,
}: QuizPageProps) {
  const { state, saveQuizAttempt, flagAiQuestion, addToast } = useLearning();

  // Lobby form state
  const [lobbyTab, setLobbyTab] = useState<'curated' | 'upload'>('curated');
  const [selectedSubjectId, setSelectedSubjectId] = useState('mat');
  const [selectedChapterId, setSelectedChapterId] = useState<string>('all');
  const [practiceMode, setPracticeMode] = useState<'practice' | 'tryout'>('practice');
  const [tryoutSize, setTryoutSize] = useState<10 | 20 | 30>(EXAM_CONFIG.defaultMiniTryoutSize);
  const [busyLoading, setBusyLoading] = useState(false);

  // Active quiz session state
  const [session, setSession] = useState<PersistedQuizSession | null>(null);
  const [prepared, setPrepared] = useState<ActiveQuizQuestion[]>([]);
  const [activeAiQuizId, setActiveAiQuizId] = useState<string | null>(null);
  const [remainingMs, setRemainingMs] = useState<number | null>(null);
  const [timerAnnouncement, setTimerAnnouncement] = useState('');
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
  const [evaluation, setEvaluation] = useState<QuizEvaluation | null>(null);

  const announcedThresholdsRef = useRef<Set<number>>(new Set());
  const submittingRef = useRef(false);

  const subjectChapters = useMemo(
    () => CHAPTER_SUMMARIES_INDEX.filter((c) => c.subjectId === selectedSubjectId),
    [selectedSubjectId]
  );

  // Notify App whether Tryout timer is currently active (locks Tutor AI)
  useEffect(() => {
    const isTryoutRunning = Boolean(
      session && !session.submitted && session.mode === 'tryout' && session.deadline !== null
    );
    onTryoutActiveChange(isTryoutRunning);
  }, [session, onTryoutActiveChange]);

  // Restore active quiz session on mount (survives page refresh)
  useEffect(() => {
    const saved = loadPersistedQuizSession();
    if (!saved || saved.submitted) return;

    let active = true;
    const hydrate = async () => {
      try {
        const rawQuestions =
          saved.inlineQuestions && saved.inlineQuestions.length > 0
            ? saved.inlineQuestions
            : await loadQuestionsByIds(saved.questionIds);
        if (!active || rawQuestions.length === 0) {
          savePersistedQuizSession(null);
          return;
        }
        const preparedQs = prepareQuizQuestions(rawQuestions, saved.seed);
        setSession(saved);
        setPrepared(preparedQs);
        if (saved.mode === 'ai' && saved.sessionId.startsWith('aiq_')) {
          setActiveAiQuizId(saved.sessionId);
        }
        if (saved.deadline) {
          setRemainingMs(Math.max(0, saved.deadline - Date.now()));
        }
      } catch {
        savePersistedQuizSession(null);
      }
    };
    void hydrate();
    return () => {
      active = false;
    };
  }, []);

  const beginQuiz = useCallback(
    (params: {
      title: string;
      mode: QuizMode;
      subjectId: string;
      chapterId: string;
      questions: Question[];
      durationMs: number | null;
      inlineQuestions?: Question[];
      sessionIdOverride?: string;
    }) => {
      if (params.questions.length === 0) {
        addToast('Belum ada soal tersedia untuk pilihan ini.', 'warning');
        return;
      }
      const seed = Math.floor(Math.random() * 2_000_000_000) + 1;
      const now = Date.now();
      const preparedQs = prepareQuizQuestions(params.questions, seed);
      const nextSession: PersistedQuizSession = {
        sessionId: params.sessionIdOverride || makeId('qses'),
        attemptId: makeId('att'),
        title: params.title,
        mode: params.mode,
        subjectId: params.subjectId,
        chapterId: params.chapterId,
        seed,
        startedAt: now,
        deadline: params.durationMs ? now + params.durationMs : null,
        currentIndex: 0,
        answers: {},
        flaggedIds: [],
        questionIds: params.questions.map((q) => q.id),
        inlineQuestions: params.inlineQuestions,
        submitted: false,
      };

      announcedThresholdsRef.current = new Set();
      submittingRef.current = false;
      setTimerAnnouncement('');
      setShowSubmitConfirm(false);
      setEvaluation(null);
      setActiveAiQuizId(params.mode === 'ai' ? params.sessionIdOverride || null : null);
      setPrepared(preparedQs);
      setSession(nextSession);
      setRemainingMs(params.durationMs);
      savePersistedQuizSession(nextSession);
    },
    [addToast]
  );

  const startMiniTryout = useCallback(
    async (size: 10 | 20 | 30) => {
      setBusyLoading(true);
      try {
        const bundles = await loadUtbkSubjectBundles();
        const bySubject: Record<string, Question[]> = {};
        for (const b of bundles) {
          bySubject[b.meta.id] = b.questions;
        }
        const seed = Math.floor(Math.random() * 2_000_000_000) + 1;
        const selected = selectMiniTryoutQuestions(bySubject, size, seed);
        beginQuiz({
          title: `Mini Tryout UTBK-SNBT (${selected.length} Soal)`,
          mode: 'tryout',
          subjectId: 'tryout',
          chapterId: '',
          questions: selected,
          durationMs: getMiniTryoutDurationMs(selected.length),
        });
      } finally {
        setBusyLoading(false);
      }
    },
    [beginQuiz]
  );

  const startSubjectOrChapterQuiz = useCallback(
    async (subjectId: string, chapterId: string, mode: 'practice' | 'tryout') => {
      setBusyLoading(true);
      try {
        const bundle = await loadSubjectBundle(subjectId);
        const filtered =
          chapterId === 'all' || !chapterId
            ? bundle.questions
            : bundle.questions.filter((q) => q.chapterId === chapterId);
        const chapterTitle =
          chapterId !== 'all'
            ? bundle.chapters.find((c) => c.id === chapterId)?.title
            : null;
        beginQuiz({
          title: chapterTitle ? `${bundle.meta.shortName} — ${chapterTitle}` : `Kuis ${bundle.meta.name}`,
          mode,
          subjectId,
          chapterId: chapterId === 'all' ? '' : chapterId,
          questions: filtered,
          durationMs: mode === 'tryout' ? getMiniTryoutDurationMs(filtered.length) : null,
        });
      } finally {
        setBusyLoading(false);
      }
    },
    [beginQuiz]
  );

  const startAiQuiz = useCallback(
    (record: AiQuizRecord) => {
      const subjName = SUBJECT_BY_ID[record.subjectId]?.shortName || record.subjectId;
      beginQuiz({
        title: `Latihan AI — ${subjName} (${record.difficulty.toUpperCase()})`,
        mode: 'ai',
        subjectId: record.subjectId,
        chapterId: record.chapterId,
        questions: record.questions,
        durationMs: null,
        inlineQuestions: record.questions,
        sessionIdOverride: record.quizId,
      });
    },
    [beginQuiz]
  );

  const startUploadedQuiz = useCallback(
    (record: UploadedQuizRecord, timed = false) => {
      beginQuiz({
        title: record.title,
        mode: timed ? 'tryout' : 'uploaded',
        subjectId: record.subjectId,
        chapterId: '',
        questions: record.questions,
        durationMs: timed ? getMiniTryoutDurationMs(record.questions.length) : null,
        inlineQuestions: record.questions,
        sessionIdOverride: record.quizId,
      });
    },
    [beginQuiz]
  );

  // Handle incoming deep-link launch requests (from HomePage, StudyPage, TutorPage)
  useEffect(() => {
    if (!launchRequest) return;
    if (launchRequest.kind === 'tryout') {
      void startMiniTryout(launchRequest.tryoutSize || EXAM_CONFIG.defaultMiniTryoutSize);
    } else if (launchRequest.kind === 'chapter' && launchRequest.subjectId) {
      setSelectedSubjectId(launchRequest.subjectId);
      setSelectedChapterId(launchRequest.chapterId || 'all');
      void startSubjectOrChapterQuiz(
        launchRequest.subjectId,
        launchRequest.chapterId || 'all',
        'practice'
      );
    } else if (launchRequest.kind === 'ai' && launchRequest.aiQuiz) {
      startAiQuiz(launchRequest.aiQuiz);
    } else if (launchRequest.kind === 'uploaded' && launchRequest.uploadedQuiz) {
      startUploadedQuiz(launchRequest.uploadedQuiz, Boolean(launchRequest.timed));
    } else if (launchRequest.kind === 'open_upload') {
      setLobbyTab('upload');
    }
    onConsumeLaunch();
  }, [
    launchRequest,
    onConsumeLaunch,
    startAiQuiz,
    startMiniTryout,
    startSubjectOrChapterQuiz,
    startUploadedQuiz,
  ]);

  const handleSubmitQuiz = useCallback(
    async (autoSubmitted = false) => {
      if (!session || session.submitted || submittingRef.current) return;
      submittingRef.current = true;
      setShowSubmitConfirm(false);

      const result = evaluateQuiz(prepared, session.answers, session.startedAt, Date.now());
      const finishedSession: PersistedQuizSession = { ...session, submitted: true };
      setSession(finishedSession);
      setEvaluation(result);
      setRemainingMs(null);
      savePersistedQuizSession(null);

      try {
        await saveQuizAttempt(
          {
            attemptId: session.attemptId,
            mode: session.mode,
            subjectId: session.subjectId,
            chapterId: session.chapterId,
            scorePercent: result.scorePercent,
            correctCount: result.correctCount,
            totalCount: result.totalCount,
            durationSec: result.durationSec,
            weakTopicTags: result.weakTopicTags,
            wrongQuestionIds: result.wrongQuestionIds,
            createdAt: Date.now(),
          },
          result.answeredCount
        );
        addToast(
          autoSubmitted
            ? 'Waktu habis! Jawabanmu dikumpulkan otomatis.'
            : result.answeredCount >= 5
              ? 'Evaluasi kuis tersimpan dan +1 sesi belajar tercatat!'
              : 'Evaluasi kuis selesai dan tersimpan.',
          autoSubmitted ? 'warning' : 'success'
        );
      } catch {
        addToast('Evaluasi ditampilkan, namun sinkronisasi cloud tertunda.', 'warning');
      } finally {
        submittingRef.current = false;
      }
    },
    [addToast, prepared, saveQuizAttempt, session]
  );

  // Absolute deadline countdown timer with milestone-only aria-live announcements (10m, 5m, 1m)
  useEffect(() => {
    if (!session || session.submitted || session.deadline === null) return;

    const tick = () => {
      const rem = session.deadline! - Date.now();
      if (rem <= 0) {
        setRemainingMs(0);
        void handleSubmitQuiz(true);
        return;
      }
      setRemainingMs(rem);

      const remSec = Math.ceil(rem / 1000);
      for (const milestoneSec of [600, 300, 60]) {
        if (remSec <= milestoneSec && !announcedThresholdsRef.current.has(milestoneSec)) {
          announcedThresholdsRef.current.add(milestoneSec);
          const mins = milestoneSec / 60;
          setTimerAnnouncement(`Sisa waktu ${mins} menit lagi.`);
        }
      }
    };

    tick();
    const id = window.setInterval(tick, 500);
    return () => window.clearInterval(id);
  }, [handleSubmitQuiz, session]);

  const selectAnswer = (questionId: string, displayIdx: number) => {
    if (!session || session.submitted) return;
    // In practice/uploaded mode, lock option once chosen so feedback stays honest
    if (
      (session.mode === 'practice' || session.mode === 'uploaded') &&
      typeof session.answers[questionId] === 'number'
    ) {
      return;
    }
    const next: PersistedQuizSession = {
      ...session,
      answers: { ...session.answers, [questionId]: displayIdx },
    };
    setSession(next);
    savePersistedQuizSession(next);
  };

  const toggleFlag = (questionId: string) => {
    if (!session || session.submitted) return;
    const exists = session.flaggedIds.includes(questionId);
    const flaggedIds = exists
      ? session.flaggedIds.filter((id) => id !== questionId)
      : [...session.flaggedIds, questionId];
    const next = { ...session, flaggedIds };
    setSession(next);
    savePersistedQuizSession(next);
  };

  const goToIndex = (idx: number) => {
    if (!session) return;
    const bounded = Math.max(0, Math.min(prepared.length - 1, idx));
    const next = { ...session, currentIndex: bounded };
    setSession(next);
    savePersistedQuizSession(next);
  };

  const handleRetryWrongQuestions = () => {
    if (!evaluation || !session) return;
    const wrongSet = new Set(evaluation.wrongQuestionIds);
    const wrongQuestions = prepared
      .map((item) => item.question)
      .filter((q) => wrongSet.has(q.id));
    if (wrongQuestions.length === 0) return;
    beginQuiz({
      title: `Ulangi Soal Salah — ${session.title}`,
      mode: 'practice',
      subjectId: session.subjectId,
      chapterId: session.chapterId,
      questions: wrongQuestions,
      durationMs: null,
      inlineQuestions: wrongQuestions,
    });
  };

  const handleExitToLobby = () => {
    savePersistedQuizSession(null);
    setSession(null);
    setPrepared([]);
    setEvaluation(null);
    setRemainingMs(null);
    setShowSubmitConfirm(false);
    setActiveAiQuizId(null);
  };

  // ==========================================================
  // VIEW 3: EVALUATION SCREEN
  // ==========================================================
  if (session && session.submitted && evaluation) {
    const activeAiRecord = activeAiQuizId
      ? state.aiQuizzes.find((q) => q.quizId === activeAiQuizId)
      : null;

    const firstWrongQuestion = prepared.find((p) => evaluation.wrongQuestionIds.includes(p.question.id))?.question;
    const aiTargetSubject =
      session.subjectId !== 'tryout'
        ? session.subjectId
        : firstWrongQuestion?.subjectId || 'mat';
    const aiTargetChapter =
      session.chapterId || firstWrongQuestion?.chapterId || undefined;

    return (
      <div className="mx-auto max-w-4xl space-y-6 pb-6 sm:space-y-8 sm:pb-12">
        {/* Score Summary Card */}
        <section className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4 sm:p-8">
          <p className="text-xs font-semibold tracking-wider text-[var(--primary)] uppercase">
            Hasil Evaluasi ·{' '}
            {session.mode === 'tryout'
              ? 'Mini Tryout'
              : session.mode === 'ai'
                ? 'Latihan AI'
                : session.mode === 'uploaded'
                  ? 'Soal Unggahan'
                  : 'Mode Latihan'}
          </p>
          <h1 className="mt-1 font-display text-xl font-semibold text-[var(--foreground)] sm:text-3xl">
            {session.title}
          </h1>

          <div className="mt-5 grid grid-cols-3 gap-2 sm:mt-6 sm:gap-4">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 sm:p-4">
              <p className="text-[11px] text-[var(--muted)] sm:text-xs">Skor Benar</p>
              <p className="mt-1 font-mono text-xl font-bold text-[var(--foreground)] sm:text-3xl">
                {evaluation.scorePercent}%
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 sm:p-4">
              <p className="text-[11px] text-[var(--muted)] sm:text-xs">Benar</p>
              <p className="mt-1 font-mono text-xl font-bold text-[var(--success)] sm:text-3xl">
                {evaluation.correctCount}/{evaluation.totalCount}
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 sm:p-4">
              <p className="text-[11px] text-[var(--muted)] sm:text-xs">Durasi</p>
              <p className="mt-1 font-mono text-xl font-bold text-[var(--foreground)] sm:text-3xl">
                {formatTimer(evaluation.durationSec * 1000)}
              </p>
            </div>
          </div>

          {/* SNBT IRT Disclaimer */}
          <p className="mt-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--muted)] sm:mt-5 sm:px-4 sm:py-3">
            {EXAM_CONFIG.disclaimerText}
          </p>

          {/* Actions */}
          <div className="mt-4 flex flex-col gap-2.5 sm:mt-5 sm:flex-row sm:flex-wrap sm:gap-3">
            {evaluation.wrongQuestionIds.length > 0 && (
              <button
                type="button"
                onClick={handleRetryWrongQuestions}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[var(--primary)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--primary-hover)] sm:min-h-[44px] sm:w-auto"
              >
                <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                Ulangi {evaluation.wrongQuestionIds.length} Soal yang Salah
              </button>
            )}

            <button
              type="button"
              onClick={() =>
                onGenerateSimilarWithAi({
                  subjectId: aiTargetSubject,
                  chapterId: aiTargetChapter,
                  topicTag: evaluation.weakTopicTags[0],
                  similarToQuestionIds: evaluation.wrongQuestionIds.slice(0, 3),
                })
              }
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg border border-[var(--primary)] bg-[var(--card)] px-4 py-2 text-sm font-medium text-[var(--primary)] hover:bg-blue-50 sm:min-h-[44px] sm:w-auto"
            >
              <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
              Buat Soal Serupa dengan AI
            </button>

            <button
              type="button"
              onClick={handleExitToLobby}
              className="inline-flex min-h-[46px] w-full items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--foreground)] hover:bg-[var(--border)]/40 sm:min-h-[44px] sm:w-auto"
            >
              Kembali ke Menu Kuis
            </button>
          </div>
        </section>

        {/* Breakdown per TopicTag */}
        <section className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-6">
          <h2 className="font-display text-xl font-semibold text-[var(--foreground)]">
            Analisis Penguasaan per Topik
          </h2>
          <p className="mt-1 text-xs text-[var(--muted)]">
            Topik dengan akurasi di bawah 60% (minimal 2 soal) ditandai sebagai prioritas penguatan.
          </p>

          <div className="mt-4 space-y-3">
            {evaluation.topicBreakdown.map((topic) => (
              <div
                key={topic.topicTag}
                className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span className="font-medium text-[var(--foreground)]">
                    {topic.topicTag}
                    {topic.isWeak && (
                      <span className="ml-2 text-xs font-semibold text-[var(--warning)]">
                        · Perlu Diperkuat
                      </span>
                    )}
                  </span>
                  <span className="font-mono text-xs font-semibold text-[var(--foreground)]">
                    {topic.correct}/{topic.total} ({topic.accuracyPercent}%)
                  </span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[var(--border)]">
                  <div
                    className={`h-full rounded-full ${
                      topic.isWeak
                        ? 'bg-[var(--warning)]'
                        : topic.accuracyPercent >= 80
                          ? 'bg-[var(--success)]'
                          : 'bg-[var(--primary)]'
                    }`}
                    style={{ width: `${topic.accuracyPercent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Question-by-Question Review */}
        <section className="space-y-4">
          <h2 className="font-display text-xl font-semibold text-[var(--foreground)]">
            Pembahasan Lengkap ({prepared.length} Soal)
          </h2>

          {prepared.map((item, idx) => {
            const q = item.question;
            const chosen = session.answers[q.id];
            const isCorrect = chosen === item.correctDisplayIndex;
            const isFlaggedByUser = activeAiRecord?.flaggedQuestionIds.includes(q.id) ?? false;

            return (
              <article
                key={q.id}
                className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted)]">
                  <span className="flex items-center gap-1.5 font-semibold">
                    {isCorrect ? (
                      <CheckCircle2 className="h-4 w-4 text-[var(--success)]" aria-hidden="true" />
                    ) : (
                      <XCircle className="h-4 w-4 text-[var(--danger)]" aria-hidden="true" />
                    )}
                    <span className={isCorrect ? 'text-[var(--success)]' : 'text-[var(--danger)]'}>
                      Soal {idx + 1} · {isCorrect ? 'Benar' : typeof chosen === 'number' ? 'Salah' : 'Tidak Dijawab'}
                    </span>
                    <span>· {q.topicTag}</span>
                  </span>

                  {q.source === 'ai' && (
                    <span className="flex items-center gap-2">
                      <span className="font-medium text-[var(--warning)]">
                        Dibuat AI — periksa kembali
                      </span>
                      {activeAiQuizId && (
                        <button
                          type="button"
                          disabled={isFlaggedByUser}
                          onClick={() => void flagAiQuestion(activeAiQuizId, q.id)}
                          className="text-xs font-medium text-[var(--danger)] hover:underline disabled:opacity-50"
                        >
                          {isFlaggedByUser ? 'Dilaporkan' : 'Laporkan soal'}
                        </button>
                      )}
                    </span>
                  )}
                </div>

                <div className="mt-3 text-[15px] leading-relaxed text-[var(--foreground)]">
                  <MathText content={q.stem} />
                </div>

                <div className="mt-3 grid gap-2">
                  {item.displayOptions.map((opt, optIdx) => {
                    const isAnswer = optIdx === item.correctDisplayIndex;
                    const isSelected = optIdx === chosen;
                    const rowClass = isAnswer
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                      : isSelected
                        ? 'border-red-300 bg-red-50 text-red-950'
                        : 'border-[var(--border)] bg-[var(--background)] text-[var(--muted)]';
                    return (
                      <div key={optIdx} className={`flex items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-sm ${rowClass}`}>
                        <span className="font-mono font-semibold">{OPTION_LETTERS[optIdx]}.</span>
                        <div className="min-w-0 flex-1">
                          <MathText content={opt} inline />
                        </div>
                        {isAnswer && <span className="shrink-0 text-xs font-semibold">Kunci</span>}
                        {isSelected && !isAnswer && <span className="shrink-0 text-xs font-semibold">Pilihanmu</span>}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4">
                  <p className="text-xs font-semibold tracking-wide text-[var(--muted)] uppercase">
                    Pembahasan Langkah demi Langkah
                  </p>
                  <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--foreground)]">
                    {q.explanationSteps.map((step, sIdx) => (
                      <li key={sIdx}>
                        <MathText content={step} inline />
                      </li>
                    ))}
                  </ol>
                </div>
              </article>
            );
          })}
        </section>
      </div>
    );
  }

  // ==========================================================
  // VIEW 2: ACTIVE QUIZ RUNNER
  // ==========================================================
  if (session && prepared.length > 0) {
    const activeItem = prepared[session.currentIndex] ?? prepared[0]!;
    const q = activeItem.question;
    const chosen = session.answers[q.id];
    const hasAnsweredCurrent = typeof chosen === 'number';
    const isFlagged = session.flaggedIds.includes(q.id);
    const answeredCount = Object.keys(session.answers).length;
    const unansweredCount = prepared.length - answeredCount;
    const showImmediateFeedback = session.mode !== 'tryout' && hasAnsweredCurrent;

    return (
      <div className="mx-auto max-w-4xl space-y-4 pb-6 sm:space-y-5 sm:pb-12">
        {/* Screen-reader-only milestone timer announcer (10m, 5m, 1m only) */}
        <div className="sr-only" aria-live="polite">
          {timerAnnouncement}
        </div>

        {/* Sticky Runner Top Info */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--card)] px-3.5 py-2.5 sm:gap-3 sm:px-4 sm:py-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-[var(--foreground)]">{session.title}</p>
            <p className="text-xs text-[var(--muted)]">
              Soal{' '}
              <span className="font-mono font-semibold text-[var(--foreground)]">
                {session.currentIndex + 1}/{prepared.length}
              </span>{' '}
              · Terjawab <span className="font-mono">{answeredCount}</span>
              {session.mode === 'tryout' ? ' · Tryout' : ''}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            {remainingMs !== null && (
              <div
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-xs font-bold sm:px-3 sm:text-sm ${
                  remainingMs <= 60_000
                    ? 'border-red-300 bg-red-50 text-[var(--danger)]'
                    : remainingMs <= 300_000
                      ? 'border-amber-300 bg-amber-50 text-[var(--warning)]'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)]'
                }`}
              >
                <Clock className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                <span>{formatTimer(remainingMs)}</span>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                if (unansweredCount > 0) {
                  setShowSubmitConfirm(true);
                } else {
                  void handleSubmitQuiz(false);
                }
              }}
              className="inline-flex min-h-[42px] items-center rounded-lg bg-[var(--primary)] px-3 text-xs font-semibold text-white whitespace-nowrap hover:bg-[var(--primary-hover)] sm:min-h-[44px] sm:px-4"
            >
              Selesai &amp; Nilai
            </button>
          </div>
        </div>

        {/* Inline Submit Confirmation (zero window.confirm) */}
        {showSubmitConfirm && (
          <div className="flex flex-col gap-3 rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-sm sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:p-4">
            <div className="flex items-start gap-2 text-[var(--foreground)]">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--warning)]" aria-hidden="true" />
              <p>
                Masih ada <strong className="font-mono">{unansweredCount}</strong> soal belum dijawab. Yakin ingin mengumpulkan sekarang?
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setShowSubmitConfirm(false)}
                className="min-h-[44px] flex-1 rounded-lg border border-[var(--border-strong)] bg-white px-3 text-xs font-medium text-[var(--foreground)] sm:min-h-[40px] sm:flex-none"
              >
                Lanjut Mengerjakan
              </button>
              <button
                type="button"
                onClick={() => void handleSubmitQuiz(false)}
                className="min-h-[44px] flex-1 rounded-lg bg-[var(--primary)] px-3 text-xs font-semibold text-white sm:min-h-[40px] sm:flex-none"
              >
                Ya, Kumpulkan
              </button>
            </div>
          </div>
        )}

        {/* Question Number Strip (single scrollable row on mobile so stem stays above the fold) */}
        <div className="scrollbar-none flex flex-nowrap gap-1.5 overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2.5 sm:flex-wrap sm:p-3">
          {prepared.map((item, idx) => {
            const isCurrent = idx === session.currentIndex;
            const isAns = typeof session.answers[item.question.id] === 'number';
            const isFlg = session.flaggedIds.includes(item.question.id);
            return (
              <button
                key={item.question.id}
                type="button"
                onClick={() => goToIndex(idx)}
                aria-label={`Soal nomor ${idx + 1}${isAns ? ', sudah dijawab' : ''}${isFlg ? ', ditandai ragu-ragu' : ''}`}
                className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-semibold transition-colors ${
                  isCurrent
                    ? 'border-[var(--primary)] bg-[var(--primary)] text-white'
                    : isFlg
                      ? 'border-amber-400 bg-amber-50 text-[var(--warning)]'
                      : isAns
                        ? 'border-emerald-300 bg-emerald-50 text-[var(--success)]'
                        : 'border-[var(--border)] bg-[var(--card)] text-[var(--muted)] hover:text-[var(--foreground)]'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>

        {/* Active Question Sheet */}
        <article className="min-w-0 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted)]">
            <span>
              {SUBJECT_BY_ID[q.subjectId]?.shortName || q.subjectId} · {q.topicTag} ·{' '}
              <span className="uppercase">{q.difficulty}</span>
              {q.source === 'ai' ? ' · Dibuat AI — periksa kembali' : ''}
            </span>
            <button
              type="button"
              onClick={() => toggleFlag(q.id)}
              className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium ${
                isFlagged
                  ? 'border-amber-300 bg-amber-50 text-[var(--warning)]'
                  : 'border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--foreground)]'
              }`}
            >
              <Flag className="h-3.5 w-3.5" aria-hidden="true" />
              {isFlagged ? 'Ditandai Ragu' : 'Tandai Ragu-Ragu'}
            </button>
          </div>

          <div className="mt-4 text-base leading-relaxed text-[var(--foreground)]">
            <MathText content={q.stem} />
          </div>

          <div className="mt-5 space-y-2.5">
            {activeItem.displayOptions.map((opt, optIdx) => {
              const isSelected = chosen === optIdx;
              const isCorrectOpt = optIdx === activeItem.correctDisplayIndex;
              let btnStyle =
                'border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] hover:border-[var(--border-strong)]';
              if (showImmediateFeedback) {
                if (isCorrectOpt) {
                  btnStyle = 'border-emerald-400 bg-emerald-50 text-emerald-950';
                } else if (isSelected) {
                  btnStyle = 'border-red-400 bg-red-50 text-red-950';
                }
              } else if (isSelected) {
                btnStyle = 'border-[var(--primary)] bg-blue-50 text-[var(--foreground)]';
              }

              return (
                <button
                  key={optIdx}
                  type="button"
                  onClick={() => selectAnswer(q.id, optIdx)}
                  className={`flex min-h-[48px] w-full items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors ${btnStyle}`}
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-current/25 font-mono text-xs font-bold">
                    {OPTION_LETTERS[optIdx]}
                  </span>
                  <div className="min-w-0 flex-1 leading-relaxed">
                    <MathText content={opt} inline />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Immediate Feedback (Practice / AI mode only) */}
          {showImmediateFeedback && (
            <div className="mt-5 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
              <div className="flex items-center gap-2 text-sm font-semibold">
                {chosen === activeItem.correctDisplayIndex ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-[var(--success)]" aria-hidden="true" />
                    <span className="text-[var(--success)]">Jawaban Benar!</span>
                  </>
                ) : (
                  <>
                    <XCircle className="h-4 w-4 text-[var(--danger)]" aria-hidden="true" />
                    <span className="text-[var(--danger)]">
                      Belum tepat — Kunci: {OPTION_LETTERS[activeItem.correctDisplayIndex]}
                    </span>
                  </>
                )}
              </div>
              <ol className="mt-2.5 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--foreground)]">
                {q.explanationSteps.map((step, sIdx) => (
                  <li key={sIdx}>
                    <MathText content={step} inline />
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Bottom Prev / Next Controls */}
          <div className="mt-6 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-4">
            <button
              type="button"
              disabled={session.currentIndex === 0}
              onClick={() => goToIndex(session.currentIndex - 1)}
              className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 text-xs font-medium text-[var(--foreground)] whitespace-nowrap disabled:opacity-40 sm:gap-1.5 sm:px-4 sm:text-sm"
            >
              <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              Sebelumnya
            </button>

            {session.currentIndex < prepared.length - 1 ? (
              <button
                type="button"
                onClick={() => goToIndex(session.currentIndex + 1)}
                className="inline-flex min-h-[44px] items-center gap-1 rounded-lg bg-[var(--primary)] px-3.5 text-xs font-medium text-white whitespace-nowrap hover:bg-[var(--primary-hover)] sm:gap-1.5 sm:px-4 sm:text-sm"
              >
                Berikutnya
                <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  if (unansweredCount > 0) {
                    setShowSubmitConfirm(true);
                  } else {
                    void handleSubmitQuiz(false);
                  }
                }}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-[var(--success)] px-3.5 text-xs font-medium text-white whitespace-nowrap hover:opacity-90 sm:px-4 sm:text-sm"
              >
                Kumpulkan Jawaban
              </button>
            )}
          </div>
        </article>
      </div>
    );
  }

  // ==========================================================
  // VIEW 1: QUIZ & MINI TRYOUT LOBBY
  // ==========================================================
  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-6 sm:space-y-8 sm:pb-12">
      <header className="border-b border-[var(--border)] pb-0">
        <h1 className="font-display text-2xl font-semibold text-[var(--foreground)] sm:text-3xl">
          Kuis Interaktif, Mini Tryout &amp; Upload Soal
        </h1>
        <p className="mt-1.5 text-sm text-[var(--muted)]">
          Pilih simulasi Mini Tryout berbatas waktu, latihan kurasi per bab, atau unggah foto soal/PDF/CSV milikmu sendiri untuk dijadikan latihan interaktif.
        </p>

        <div className="mt-4 grid grid-cols-2 gap-2 text-xs sm:flex sm:gap-6 sm:text-sm">
          <button
            type="button"
            onClick={() => setLobbyTab('curated')}
            className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 border-b-2 px-1 font-medium whitespace-nowrap transition-colors sm:justify-start sm:gap-2 ${
              lobbyTab === 'curated'
                ? 'border-[var(--primary)] text-[var(--primary)]'
                : 'border-transparent text-[var(--muted)] hover:text-[var(--foreground)]'
            }`}
          >
            <Play className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="truncate">
              Tryout &amp; Bank Soal<span className="hidden sm:inline"> Kurasi</span>
            </span>
          </button>
          <button
            type="button"
            onClick={() => setLobbyTab('upload')}
            className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 border-b-2 px-1 font-medium whitespace-nowrap transition-colors sm:justify-start sm:gap-2 ${
              lobbyTab === 'upload'
                ? 'border-[var(--primary)] text-[var(--primary)]'
                : 'border-transparent text-[var(--muted)] hover:text-[var(--foreground)]'
            }`}
          >
            <Upload className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="truncate">
              Upload Soal<span className="hidden sm:inline"> Sendiri</span>
              {state.uploadedQuizzes.length > 0 && (
                <span className="ml-1 font-mono text-xs">({state.uploadedQuizzes.length})</span>
              )}
            </span>
          </button>
        </div>
      </header>

      {lobbyTab === 'upload' ? (
        <UploadQuizPanel onStartUploadedQuiz={(deck, timed) => startUploadedQuiz(deck, timed)} />
      ) : (
        <>

      <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
        {/* Mini Tryout Card */}
        <section className="flex min-w-0 flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4 sm:p-6 lg:col-span-6">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[var(--primary)] uppercase">
              Simulasi Ujian · Jalur UTBK-SNBT
            </p>
            <h2 className="mt-1.5 font-display text-xl font-semibold text-[var(--foreground)] sm:text-2xl">
              Mini Tryout Berbatas Waktu
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
              Soal ditarik proporsional dari 3 subtes UTBK aktif (Penalaran Matematika, Literasi Bahasa Indonesia, dan Penalaran Umum) dengan tempo 70 detik/soal. Pembahasan dibuka setelah selesai &amp; Tutor AI dikunci selama timer berjalan.
            </p>

            <div className="mt-5">
              <span className="block text-xs font-medium text-[var(--foreground)]">
                Pilih Jumlah Soal
              </span>
              <div className="mt-2 grid grid-cols-3 gap-2.5">
                {EXAM_CONFIG.miniTryoutSizeOptions.map((size) => {
                  const selected = tryoutSize === size;
                  const minutes = Math.round((size * EXAM_CONFIG.miniTryoutSecondsPerQuestion) / 60);
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setTryoutSize(size)}
                      className={`flex min-h-[54px] flex-col items-center justify-center rounded-xl border transition-colors ${
                        selected
                          ? 'border-[var(--primary)] bg-blue-50 text-[var(--primary)]'
                          : 'border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <span className="font-mono text-base font-bold">{size} soal</span>
                      <span className="text-[11px] text-[var(--muted)]">±{minutes} menit</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <button
            type="button"
            disabled={busyLoading}
            onClick={() => void startMiniTryout(tryoutSize)}
            className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-4 text-sm font-semibold text-white hover:bg-[var(--primary-hover)] disabled:opacity-50"
          >
            <Play className="h-4 w-4" aria-hidden="true" />
            {busyLoading ? 'Menyiapkan Soal...' : `Mulai Mini Tryout (${tryoutSize} Soal)`}
          </button>
        </section>

        {/* Subject / Chapter Practice Card */}
        <section className="flex min-w-0 flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4 sm:p-6 lg:col-span-6">
          <div className="space-y-4">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[var(--success)] uppercase">
                Latihan Terfokus · 12 Mapel (423 Soal Kurasi)
              </p>
              <h2 className="mt-1.5 font-display text-xl font-semibold text-[var(--foreground)] sm:text-2xl">
                Kuis per Mapel atau Bab
              </h2>
            </div>

            <div>
              <label htmlFor="quiz-subj" className="block text-xs font-medium text-[var(--muted)]">
                Mata Pelajaran
              </label>
              <select
                id="quiz-subj"
                value={selectedSubjectId}
                onChange={(e) => {
                  setSelectedSubjectId(e.target.value);
                  setSelectedChapterId('all');
                }}
                className="mt-1 min-h-[44px] w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 text-sm text-[var(--foreground)]"
              >
                <optgroup label="Persiapan PSAS Kelas XII">
                  {SUBJECTS_META.filter((s) => s.track === 'psas').map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Jalur UTBK-SNBT">
                  {SUBJECTS_META.filter((s) => s.track === 'utbk').map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Penguatan Mapel SMA">
                  {SUBJECTS_META.filter((s) => s.track === 'mapel').map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </optgroup>
              </select>
            </div>

            <div>
              <label htmlFor="quiz-chap" className="block text-xs font-medium text-[var(--muted)]">
                Cakupan Bab
              </label>
              <select
                id="quiz-chap"
                value={selectedChapterId}
                onChange={(e) => setSelectedChapterId(e.target.value)}
                className="mt-1 min-h-[44px] w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 text-sm text-[var(--foreground)]"
              >
                <option value="all">Semua Bab (paket lengkap mapel)</option>
                {subjectChapters.map((ch) => (
                  <option key={ch.id} value={ch.id}>
                    {ch.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="block text-xs font-medium text-[var(--muted)]">Mode Pengerjaan</span>
              <div className="mt-1.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setPracticeMode('practice')}
                  className={`min-h-[44px] rounded-lg border px-3 py-2 text-xs font-semibold ${
                    practiceMode === 'practice'
                      ? 'border-[var(--primary)] bg-blue-50 text-[var(--primary)]'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)]'
                  }`}
                >
                  Latihan (Pembahasan Langsung)
                </button>
                <button
                  type="button"
                  onClick={() => setPracticeMode('tryout')}
                  className={`min-h-[44px] rounded-lg border px-3 py-2 text-xs font-semibold ${
                    practiceMode === 'tryout'
                      ? 'border-[var(--primary)] bg-blue-50 text-[var(--primary)]'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)]'
                  }`}
                >
                  Simulasi Timer (70 dtk/soal)
                </button>
              </div>
            </div>
          </div>

          <button
            type="button"
            disabled={busyLoading}
            onClick={() =>
              void startSubjectOrChapterQuiz(selectedSubjectId, selectedChapterId, practiceMode)
            }
            className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-4 text-sm font-semibold text-[var(--foreground)] hover:bg-[var(--border)]/40 disabled:opacity-50"
          >
            <Play className="h-4 w-4" aria-hidden="true" />
            Mulai Kuis Sekarang
          </button>
        </section>
      </div>

      {/* Saved AI Quizzes */}
      {state.aiQuizzes.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-display text-xl font-semibold text-[var(--foreground)]">
            Paket Soal Latihan dari Tutor AI
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {state.aiQuizzes.slice(0, 6).map((aiq) => (
              <div
                key={aiq.quizId}
                className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--card)] p-4"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[var(--foreground)]">
                    {SUBJECT_BY_ID[aiq.subjectId]?.name || aiq.subjectId}
                  </p>
                  <p className="text-xs text-[var(--muted)]">
                    <span className="font-mono">{aiq.questions.length}</span> soal · Kesulitan{' '}
                    <span className="uppercase">{aiq.difficulty}</span> · Dibuat AI
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => startAiQuiz(aiq)}
                  className="inline-flex min-h-[40px] shrink-0 items-center rounded-lg border border-[var(--primary)] px-3 text-xs font-semibold text-[var(--primary)] hover:bg-blue-50"
                >
                  Kerjakan
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Quiz Attempt History */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold text-[var(--foreground)]">
            Riwayat Evaluasi Kuis
          </h2>
          <span className="font-mono text-xs text-[var(--muted)]">
            Total {state.quizAttempts.length} percobaan
          </span>
        </div>

        {state.quizAttempts.length === 0 ? (
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 text-center text-sm text-[var(--muted)]">
            Belum ada riwayat kuis. Selesaikan kuis pertama atau Mini Tryout untuk melihat analisis topik lemahmu di sini.
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--card)]">
            <ul className="divide-y divide-[var(--border)]">
              {state.quizAttempts.slice(0, 10).map((att) => {
                const subjectLabel =
                  att.subjectId === 'tryout'
                    ? 'Mini Tryout UTBK-SNBT'
                    : SUBJECT_BY_ID[att.subjectId]?.name || att.subjectId;
                const dateLabel = new Date(att.createdAt).toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'short',
                  hour: '2-digit',
                  minute: '2-digit',
                });
                return (
                  <li
                    key={att.attemptId}
                    className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5"
                  >
                    <div>
                      <p className="text-sm font-medium text-[var(--foreground)]">{subjectLabel}</p>
                      <p className="text-xs text-[var(--muted)]">
                        {dateLabel} ·{' '}
                        {att.mode === 'tryout'
                          ? 'Tryout'
                          : att.mode === 'ai'
                            ? 'Latihan AI'
                            : att.mode === 'uploaded'
                              ? 'Soal Unggahan'
                              : 'Latihan'}{' '}
                        ·{' '}
                        <span className="font-mono">
                          {att.correctCount}/{att.totalCount}
                        </span>{' '}
                        benar
                        {att.weakTopicTags.length > 0 ? ` · Perlu penguatan: ${att.weakTopicTags.join(', ')}` : ''}
                      </p>
                    </div>
                    <span
                      className={`font-mono text-base font-bold ${
                        att.scorePercent >= 80
                          ? 'text-[var(--success)]'
                          : att.scorePercent >= 60
                            ? 'text-[var(--primary)]'
                            : 'text-[var(--warning)]'
                      }`}
                    >
                      {att.scorePercent}%
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </section>
        </>
      )}
    </div>
  );
}
