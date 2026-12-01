import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Camera,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Layers,
  Lightbulb,
  PlayCircle,
  RotateCcw,
  Save,
  Sparkles,
  X,
  ZoomIn,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext.js';
import { ALL_MVP_CHAPTER_IDS, SUBJECT_BY_ID, SUBJECTS_META } from '../config/examConfig.js';
import { CHAPTER_SUMMARIES_INDEX, loadChapterById } from '../content/index.js';
import type { Chapter, ChapterMediaItem, UploadedQuizRecord, WorkedExample } from '../types/learning.js';
import { FormulaBlock, MathText } from '../components/MathText.js';
import { ConceptDiagram } from '../components/ConceptDiagrams.js';
import { LksRagPanel } from '../components/LksRagPanel.js';

export interface StudyModeIntent {
  mode: 'curriculum' | 'lks';
  nonce: number;
}

interface StudyPageProps {
  selectedChapterId: string;
  modeIntent: StudyModeIntent | null;
  onConsumeModeIntent: () => void;
  onSelectChapter: (chapterId: string) => void;
  onStartChapterQuiz: (subjectId: string, chapterId: string) => void;
  onStartChapterFlashcards: (subjectId: string, chapterId: string) => void;
  onAskTutorChapter: (chapterId: string, prompt?: string) => void;
  onAskTutorLks: (materialId: string) => void;
  onStartQuizFromLks: (record: UploadedQuizRecord) => void;
}

function WorkedExampleCard({ example, index }: { example: WorkedExample; index: number }) {
  const [showHint, setShowHint] = useState(false);
  const [revealedSteps, setRevealedSteps] = useState(0);

  const allRevealed = revealedSteps >= example.steps.length;

  return (
    <article className="min-w-0 rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2 text-xs text-[var(--muted)]">
        <span className="font-semibold tracking-wide text-[var(--primary)] uppercase">
          Contoh Soal {index + 1}
        </span>
        {(showHint || revealedSteps > 0) && (
          <button
            type="button"
            onClick={() => {
              setShowHint(false);
              setRevealedSteps(0);
            }}
            className="inline-flex items-center gap-1 text-xs font-medium text-[var(--muted)] hover:text-[var(--foreground)]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Ulangi
          </button>
        )}
      </div>

      <div className="mt-2.5 text-[15px] leading-relaxed font-medium text-[var(--foreground)]">
        <MathText content={example.stem} />
      </div>

      {/* Progressive Controls */}
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          aria-expanded={showHint}
          onClick={() => setShowHint((prev) => !prev)}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-medium text-[var(--foreground)] hover:border-[var(--border-strong)]"
        >
          <Lightbulb className="h-3.5 w-3.5 text-[var(--warning)]" aria-hidden="true" />
          {showHint ? 'Sembunyikan Petunjuk' : 'Lihat Petunjuk'}
        </button>

        {!allRevealed ? (
          <button
            type="button"
            aria-expanded={revealedSteps > 0}
            onClick={() => setRevealedSteps((n) => Math.min(example.steps.length, n + 1))}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-[var(--primary)] px-3.5 py-2 text-xs font-medium text-white hover:bg-[var(--primary-hover)]"
          >
            {revealedSteps === 0
              ? 'Tampilkan Langkah 1'
              : `Lanjut Langkah ${revealedSteps + 1} dari ${example.steps.length}`}
          </button>
        ) : null}

        {!allRevealed && example.steps.length > 1 && (
          <button
            type="button"
            aria-expanded={allRevealed}
            onClick={() => setRevealedSteps(example.steps.length)}
            className="inline-flex min-h-[44px] items-center rounded-lg border border-[var(--border)] px-3.5 py-2 text-xs font-medium text-[var(--muted)] hover:text-[var(--foreground)]"
          >
            Buka Semua Langkah
          </button>
        )}
      </div>

      {showHint && (
        <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50/60 px-4 py-3 text-sm text-[var(--foreground)]">
          <span className="font-semibold text-[var(--warning)]">Petunjuk: </span>
          <MathText content={example.hint} inline />
        </div>
      )}

      {revealedSteps > 0 && (
        <ol className="mt-4 space-y-2.5 border-t border-[var(--border)] pt-4">
          {example.steps.slice(0, revealedSteps).map((step, sIdx) => (
            <li key={sIdx} className="flex gap-3 text-sm leading-relaxed text-[var(--foreground)]">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--surface)] font-mono text-xs font-semibold text-[var(--primary)]">
                {sIdx + 1}
              </span>
              <div className="min-w-0 flex-1">
                <MathText content={step} />
              </div>
            </li>
          ))}
        </ol>
      )}

      {allRevealed && (
        <div className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-sm text-[var(--foreground)]">
          <span className="font-semibold text-[var(--success)]">Inti Pembelajaran: </span>
          <MathText content={example.takeaway} inline />
        </div>
      )}
    </article>
  );
}

export function StudyPage({
  selectedChapterId,
  modeIntent,
  onConsumeModeIntent,
  onSelectChapter,
  onStartChapterQuiz,
  onStartChapterFlashcards,
  onAskTutorChapter,
  onAskTutorLks,
  onStartQuizFromLks,
}: StudyPageProps) {
  const {
    state,
    updateLessonProgress,
    loadLessonNote,
    saveLessonNote,
    addToast,
  } = useLearning();

  const [studyMode, setStudyMode] = useState<'curriculum' | 'lks'>('curriculum');
  const [chapter, setChapter] = useState<Chapter | null>(null);
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [noteDraft, setNoteDraft] = useState('');
  const [noteStatus, setNoteStatus] = useState<'idle' | 'saving' | 'saved'>('idle');
  const [zoomedImage, setZoomedImage] = useState<ChapterMediaItem | null>(null);

  useEffect(() => {
    if (!zoomedImage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomedImage(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomedImage]);

  useEffect(() => {
    if (!modeIntent) return;
    setStudyMode(modeIntent.mode);
    onConsumeModeIntent();
  }, [modeIntent, onConsumeModeIntent]);

  const articleRef = useRef<HTMLDivElement | null>(null);
  const maxReadRef = useRef(0);
  const lastSavedReadRef = useRef(0);
  const enteredAtRef = useRef(Date.now());
  const sessionCountedForChapterRef = useRef<Set<string>>(new Set());

  const progress = state.lessonProgress[selectedChapterId];
  const subjectMeta = chapter ? SUBJECT_BY_ID[chapter.subjectId] : null;

  // Load chapter lazily
  useEffect(() => {
    let active = true;
    setLoading(true);
    enteredAtRef.current = Date.now();
    maxReadRef.current = progress?.readPercent ?? 0;
    lastSavedReadRef.current = progress?.readPercent ?? 0;

    loadChapterById(selectedChapterId)
      .then((ch) => {
        if (!active) return;
        setChapter(ch);
        setLoading(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      })
      .catch(() => {
        if (active) setLoading(false);
      });

    void loadLessonNote(selectedChapterId).then((note) => {
      if (active) {
        setNoteDraft(note?.text ?? '');
        setNoteStatus('idle');
      }
    });

    return () => {
      active = false;
    };
  }, [selectedChapterId]);

  // Debounced scroll readPercent tracker (max 1x / 10s + flush on leave)
  useEffect(() => {
    if (!chapter) return;

    const computeScrollPercent = () => {
      const el = articleRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = Math.max(1, el.scrollHeight - window.innerHeight * 0.65);
      const scrolled = Math.max(0, -rect.top + window.innerHeight * 0.25);
      const pct = Math.min(100, Math.max(0, Math.round((scrolled / totalScrollable) * 100)));
      if (pct > maxReadRef.current) {
        maxReadRef.current = pct;
      }
    };

    const flushReadProgress = () => {
      const target = maxReadRef.current;
      if (target <= lastSavedReadRef.current) return;
      lastSavedReadRef.current = target;
      const elapsedMs = Date.now() - enteredAtRef.current;
      const qualifiesSession =
        target >= 80 &&
        elapsedMs >= 120_000 &&
        !sessionCountedForChapterRef.current.has(chapter.id);

      if (qualifiesSession) {
        sessionCountedForChapterRef.current.add(chapter.id);
      }

      void updateLessonProgress(chapter.id, { readPercent: target }, qualifiesSession);
    };

    window.addEventListener('scroll', computeScrollPercent, { passive: true });
    const interval = window.setInterval(flushReadProgress, 10_000);

    return () => {
      window.removeEventListener('scroll', computeScrollPercent);
      window.clearInterval(interval);
      flushReadProgress();
    };
  }, [chapter, updateLessonProgress]);

  const handleToggleCompleted = async () => {
    if (!chapter) return;
    const nextCompleted = !progress?.completed;
    const countSession = nextCompleted && !sessionCountedForChapterRef.current.has(chapter.id);
    if (countSession) sessionCountedForChapterRef.current.add(chapter.id);

    await updateLessonProgress(
      chapter.id,
      {
        completed: nextCompleted,
        readPercent: nextCompleted ? 100 : progress?.readPercent ?? 0,
      },
      countSession
    );
    addToast(
      nextCompleted
        ? 'Bab ditandai selesai — progres dan sesi belajarmu tercatat!'
        : 'Status selesai bab dibatalkan.',
      nextCompleted ? 'success' : 'info'
    );
  };

  const handleToggleBookmark = async () => {
    if (!chapter) return;
    const nextBookmarked = !progress?.bookmarked;
    await updateLessonProgress(chapter.id, { bookmarked: nextBookmarked }, false);
    addToast(nextBookmarked ? 'Bab disimpan ke penanda.' : 'Penanda bab dihapus.', 'info');
  };

  const handleSaveNote = async () => {
    if (!chapter) return;
    setNoteStatus('saving');
    try {
      await saveLessonNote(chapter.id, noteDraft);
      setNoteStatus('saved');
      addToast('Catatan pribadi bab tersimpan.', 'success');
    } catch {
      setNoteStatus('idle');
      addToast('Gagal menyimpan catatan. Coba lagi.', 'danger');
    }
  };

  const nextChapterId = useMemo(() => {
    const idx = ALL_MVP_CHAPTER_IDS.indexOf(selectedChapterId);
    if (idx === -1 || idx + 1 >= ALL_MVP_CHAPTER_IDS.length) return null;
    return ALL_MVP_CHAPTER_IDS[idx + 1]!;
  }, [selectedChapterId]);

  const renderSidebarList = () => (
    <div className="space-y-5">
      {(['psas', 'utbk', 'mapel'] as const).map((track) => (
        <div key={track}>
          <h2 className="mb-2 px-2 text-[11px] font-semibold tracking-wider text-[var(--muted)] uppercase">
            {track === 'psas'
              ? 'Persiapan PSAS Kelas XII'
              : track === 'utbk'
                ? 'Jalur UTBK-SNBT'
                : 'Penguatan Mapel SMA'}
          </h2>
          <div className="space-y-3">
            {SUBJECTS_META.filter((s) => s.track === track).map((subj) => {
              const chList = CHAPTER_SUMMARIES_INDEX.filter((c) => c.subjectId === subj.id);
              return (
                <div key={subj.id}>
                  <p className="px-2 text-xs font-semibold text-[var(--foreground)]">{subj.shortName}</p>
                  <ul className="mt-1 space-y-0.5">
                    {chList.map((ch) => {
                      const active = ch.id === selectedChapterId;
                      const p = state.lessonProgress[ch.id];
                      return (
                        <li key={ch.id}>
                          <button
                            type="button"
                            onClick={() => {
                              onSelectChapter(ch.id);
                              setMobileMenuOpen(false);
                            }}
                            className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition-colors ${
                              active
                                ? 'bg-[var(--card)] font-semibold text-[var(--primary)] ring-1 ring-[var(--border)]'
                                : 'text-[var(--muted)] hover:bg-[var(--card)]/70 hover:text-[var(--foreground)]'
                            }`}
                          >
                            <span className="line-clamp-2">{ch.title}</span>
                            <span className="flex shrink-0 items-center gap-1">
                              {p?.bookmarked && (
                                <Bookmark className="h-3.5 w-3.5 fill-current text-[var(--warning)]" aria-hidden="true" />
                              )}
                              {p?.completed && (
                                <CheckCircle2 className="h-3.5 w-3.5 text-[var(--success)]" aria-hidden="true" />
                              )}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="pb-6 sm:pb-12">
      {/* Editorial Mode Switcher: Curriculum vs Personal LKS (Photo -> RAG) */}
      <div className="mb-5 border-b border-[var(--border)] sm:mb-6">
        <div className="grid grid-cols-2 gap-2 text-xs sm:flex sm:gap-6 sm:text-sm">
          <button
            type="button"
            onClick={() => setStudyMode('curriculum')}
            className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 border-b-2 px-1 font-medium whitespace-nowrap transition-colors sm:justify-start sm:gap-2 ${
              studyMode === 'curriculum'
                ? 'border-[var(--primary)] text-[var(--primary)]'
                : 'border-transparent text-[var(--muted)] hover:text-[var(--foreground)]'
            }`}
          >
            <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="truncate">
              Materi <span className="hidden sm:inline">Kurikulum </span>({ALL_MVP_CHAPTER_IDS.length} Bab)
            </span>
          </button>
          <button
            type="button"
            onClick={() => setStudyMode('lks')}
            className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 border-b-2 px-1 font-medium whitespace-nowrap transition-colors sm:justify-start sm:gap-2 ${
              studyMode === 'lks'
                ? 'border-[var(--primary)] text-[var(--primary)]'
                : 'border-transparent text-[var(--muted)] hover:text-[var(--foreground)]'
            }`}
          >
            <Camera className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="truncate">
              LKS Saya (RAG)
              {state.lksMaterials.length > 0 && (
                <span className="ml-1 font-mono text-xs">({state.lksMaterials.length})</span>
              )}
            </span>
          </button>
        </div>
      </div>

      {studyMode === 'lks' ? (
        <LksRagPanel onAskTutorLks={onAskTutorLks} onStartQuizFromLks={onStartQuizFromLks} />
      ) : (
        <>
          {/* Mobile Chapter Drawer Accordion */}
          <div className="mb-5 lg:hidden">
        <button
          type="button"
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((v) => !v)}
          className="flex min-h-[46px] w-full items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--card)] px-3.5 py-2.5 text-left text-sm font-medium text-[var(--foreground)]"
        >
          <span className="min-w-0 truncate">
            Daftar Bab: <strong className="text-[var(--primary)]">{chapter?.title || 'Memuat...'}</strong>
          </span>
          {mobileMenuOpen ? (
            <ChevronUp className="h-4 w-4 shrink-0 text-[var(--muted)]" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4 shrink-0 text-[var(--muted)]" aria-hidden="true" />
          )}
        </button>
        {mobileMenuOpen && (
          <div className="mt-2 max-h-[60dvh] overflow-y-auto rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5">
            {renderSidebarList()}
          </div>
        )}
      </div>

      {/* Desktop Two-Zone Study Layout */}
      <div className="grid gap-8 lg:grid-cols-12">
        <aside
          aria-label="Daftar bab kurikulum"
          className="hidden lg:col-span-3 lg:block"
        >
          <div className="sticky top-22 max-h-[calc(100vh-7rem)] overflow-y-auto rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
            {renderSidebarList()}
          </div>
        </aside>

        <div ref={articleRef} className="min-w-0 lg:col-span-9">
          {loading || !chapter ? (
            <div className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--card)] p-8">
              <div className="h-4 w-40 animate-pulse rounded bg-[var(--surface)]" />
              <div className="h-8 w-3/4 animate-pulse rounded bg-[var(--surface)]" />
              <div className="h-32 w-full animate-pulse rounded bg-[var(--surface)]" />
            </div>
          ) : (
            <article className="mx-auto min-w-0 max-w-[70ch] space-y-6 sm:space-y-8">
              {/* Chapter Header */}
              <header className="border-b border-[var(--border)] pb-5 sm:pb-6">
                <p className="text-xs font-medium text-[var(--muted)]">
                  <span style={{ color: subjectMeta?.accentHex }} className="font-semibold">
                    {subjectMeta?.name}
                  </span>{' '}
                  ·{' '}
                  {chapter.track === 'psas'
                    ? 'Persiapan PSAS Kelas XII'
                    : chapter.track === 'utbk'
                      ? 'Jalur UTBK-SNBT'
                      : 'Penguatan Mapel SMA'}{' '}
                  · Estimasi{' '}
                  <span className="font-mono">{chapter.readMinutes}</span> menit baca
                  {progress?.completed ? ' · Selesai dibaca' : ''}
                </p>
                <h1 className="mt-2 font-display text-2xl leading-tight font-semibold text-[var(--foreground)] sm:text-3xl">
                  {chapter.title}
                </h1>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void handleToggleCompleted()}
                    className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors sm:px-4 sm:text-sm ${
                      progress?.completed
                        ? 'border border-emerald-200 bg-emerald-50 text-[var(--success)]'
                        : 'bg-[var(--primary)] text-white hover:bg-[var(--primary-hover)]'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {progress?.completed ? 'Bab Selesai' : 'Tandai Selesai'}
                  </button>

                  <button
                    type="button"
                    onClick={() => void handleToggleBookmark()}
                    className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium sm:px-3.5 sm:text-sm ${
                      progress?.bookmarked
                        ? 'border-amber-200 bg-amber-50 text-[var(--warning)]'
                        : 'border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] hover:bg-[var(--surface)]'
                    }`}
                  >
                    <Bookmark
                      className={`h-4 w-4 shrink-0 ${progress?.bookmarked ? 'fill-current' : ''}`}
                      aria-hidden="true"
                    />
                    {progress?.bookmarked ? 'Tersimpan' : 'Tandai Bab'}
                  </button>

                  <button
                    type="button"
                    onClick={() => onAskTutorChapter(chapter.id)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-xs font-medium text-[var(--primary)] hover:bg-[var(--surface)] sm:px-3.5 sm:text-sm"
                  >
                    <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Tanya Tutor AI
                  </button>
                </div>
              </header>

              {/* Learning Objectives */}
              <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
                <h2 className="text-xs font-semibold tracking-wider text-[var(--muted)] uppercase">
                  Target Pemahaman Bab Ini
                </h2>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--foreground)]">
                  {chapter.objectives.map((obj, idx) => (
                    <li key={idx}>{obj}</li>
                  ))}
                </ul>
              </section>

              {/* Reading Sections */}
              <div className="space-y-7 sm:space-y-8">
                {chapter.sections.map((sec, idx) => {
                  const mediaImages = (sec.media ?? []).filter((m) => m.type === 'image');
                  const mediaVideos = (sec.media ?? []).filter((m) => m.type === 'video');
                  return (
                    <section key={idx} className="min-w-0 space-y-3">
                      <h2 className="font-display text-xl font-semibold text-[var(--foreground)] sm:text-2xl">
                        {sec.heading}
                      </h2>
                      <div className="min-w-0 text-[15px] leading-[1.75] text-[var(--foreground)] sm:text-[16px]">
                        <MathText content={sec.body} />
                      </div>
                      {mediaImages.length > 0 && (
                        <div
                          className={`grid gap-3 pt-1 ${
                            mediaImages.length === 1 ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'
                          }`}
                        >
                          {mediaImages.map((img, mIdx) => (
                            <figure
                              key={mIdx}
                              className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2.5 sm:p-3"
                            >
                              <button
                                type="button"
                                onClick={() => setZoomedImage(img)}
                                className="group relative block w-full overflow-hidden rounded-lg border border-[var(--border)] bg-white text-left focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                                aria-label={`Perbesar gambar: ${img.alt}`}
                              >
                                <img
                                  src={img.src}
                                  alt={img.alt}
                                  loading="lazy"
                                  className="mx-auto max-h-[340px] w-full bg-white object-contain transition-transform duration-200 group-hover:scale-[1.01]"
                                />
                                <span className="pointer-events-none absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-md bg-[var(--foreground)]/80 px-2 py-1 text-[11px] font-medium text-white backdrop-blur-xs">
                                  <ZoomIn className="h-3 w-3" aria-hidden="true" />
                                  Perbesar
                                </span>
                              </button>
                              <figcaption className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                                {img.caption}
                              </figcaption>
                            </figure>
                          ))}
                        </div>
                      )}
                      {mediaVideos.length > 0 && (
                        <div className="space-y-3 pt-1">
                          {mediaVideos.map((vid, vIdx) => (
                            <figure
                              key={vIdx}
                              className="mx-auto max-w-md overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 sm:p-4"
                            >
                              <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[var(--primary)]">
                                <PlayCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                                <span>Video Hafalan Materi</span>
                              </div>
                              <video
                                src={vid.src}
                                controls
                                playsInline
                                preload="metadata"
                                aria-label={vid.alt}
                                className="max-h-[460px] w-full rounded-lg bg-black"
                              />
                              <figcaption className="mt-2.5 text-xs leading-relaxed text-[var(--muted)]">
                                {vid.caption}
                              </figcaption>
                            </figure>
                          ))}
                        </div>
                      )}
                      {idx === 0 && (
                        <ConceptDiagram diagramId={chapter.diagramId} caption={chapter.diagramCaption} />
                      )}
                    </section>
                  );
                })}
              </div>

              {/* Key Formulas */}
              {chapter.keyFormulas.length > 0 && (
                <section className="min-w-0 space-y-3">
                  <h2 className="font-display text-xl font-semibold text-[var(--foreground)]">
                    Rumus &amp; Ringkasan Kunci
                  </h2>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {chapter.keyFormulas.map((formula, idx) => (
                      <FormulaBlock key={idx} label={formula.label} tex={formula.tex} />
                    ))}
                  </div>
                </section>
              )}

              {/* Insights & Exam Traps */}
              <section className="min-w-0 space-y-3">
                <h2 className="font-display text-xl font-semibold text-[var(--foreground)]">
                  Insight &amp; Jebakan Umum Ujian
                </h2>
                <div className="grid gap-3">
                  {chapter.insights.map((ins, idx) => (
                    <div
                      key={idx}
                      className="min-w-0 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4"
                    >
                      <h3 className="flex items-start gap-2 text-sm font-semibold text-[var(--foreground)]">
                        <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[var(--warning)]" aria-hidden="true" />
                        <MathText content={ins.title} inline />
                      </h3>
                      <div className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">
                        <MathText content={ins.body} />
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Progressive Worked Examples */}
              <section className="space-y-4">
                <div>
                  <h2 className="font-display text-xl font-semibold text-[var(--foreground)]">
                    Contoh Soal &amp; Pembahasan Langkah demi Langkah
                  </h2>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    Coba pecahkan sendiri dulu, buka petunjuk bila buntu, lalu ungkap langkah pembahasan satu per satu.
                  </p>
                </div>
                <div className="space-y-4">
                  {chapter.examples.map((ex, idx) => (
                    <WorkedExampleCard key={ex.id} example={ex} index={idx} />
                  ))}
                </div>
              </section>

              {/* Personal Chapter Notes */}
              <section className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="font-display text-lg font-semibold text-[var(--foreground)]">
                      Catatan Pribadi Bab Ini
                    </h2>
                    <p className="text-xs text-[var(--muted)]">
                      Tulis ringkasan versimu sendiri atau rumus yang sering lupa.
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[var(--muted)]">
                    {noteDraft.length}/2.000
                  </span>
                </div>
                <textarea
                  rows={4}
                  maxLength={2000}
                  value={noteDraft}
                  onChange={(e) => {
                    setNoteDraft(e.target.value);
                    setNoteStatus('idle');
                  }}
                  placeholder="Contoh: Hati-hati tanda negatif saat menghitung percepatan perlambatan..."
                  className="mt-3 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] p-3 text-sm leading-relaxed text-[var(--foreground)] focus:border-[var(--primary)] focus:outline-none"
                />
                <div className="mt-3 flex items-center justify-between gap-3">
                  <span className="text-xs text-[var(--muted)]">
                    {noteStatus === 'saved'
                      ? 'Catatan tersimpan.'
                      : noteStatus === 'saving'
                        ? 'Menyimpan...'
                        : 'Tekan simpan setelah menulis.'}
                  </span>
                  <button
                    type="button"
                    onClick={() => void handleSaveNote()}
                    disabled={noteStatus === 'saving'}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-xs font-semibold text-[var(--foreground)] hover:bg-[var(--border)]/40"
                  >
                    <Save className="h-3.5 w-3.5" aria-hidden="true" />
                    Simpan Catatan
                  </button>
                </div>
              </section>

              {/* Next Actions Footer */}
              <footer className="flex flex-col gap-3 border-t border-[var(--border)] pt-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                  <button
                    type="button"
                    onClick={() => onStartChapterQuiz(chapter.subjectId, chapter.id)}
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[var(--primary)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--primary-hover)] sm:min-h-[44px] sm:w-auto"
                  >
                    <ClipboardCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Latihan Kuis Bab Ini
                  </button>
                  <button
                    type="button"
                    onClick={() => onStartChapterFlashcards(chapter.subjectId, chapter.id)}
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--card)] px-4 py-2 text-sm font-medium text-[var(--foreground)] hover:bg-[var(--surface)] sm:min-h-[44px] sm:w-auto"
                  >
                    <Layers className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Flashcard Bab Ini
                  </button>
                </div>

                {nextChapterId && (
                  <button
                    type="button"
                    onClick={() => onSelectChapter(nextChapterId)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 text-sm font-medium text-[var(--primary)] hover:underline sm:justify-start"
                  >
                    Bab Berikutnya
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                )}
              </footer>
            </article>
          )}
        </div>
      </div>
        </>
      )}

      {/* Image Lightbox Modal */}
      {zoomedImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomedImage.alt}
          onClick={() => setZoomedImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-xs sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-4 py-3">
              <p className="line-clamp-2 text-xs font-medium text-[var(--foreground)] sm:text-sm">
                {zoomedImage.caption}
              </p>
              <button
                type="button"
                onClick={() => setZoomedImage(null)}
                aria-label="Tutup tampilan gambar"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:bg-[var(--border)]/60"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1 overflow-auto bg-white p-2 sm:p-4">
              <img
                src={zoomedImage.src}
                alt={zoomedImage.alt}
                className="mx-auto max-h-[78dvh] w-auto max-w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
