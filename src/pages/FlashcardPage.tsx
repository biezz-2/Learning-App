import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  RotateCw,
  Shuffle,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext.js';
import { SUBJECTS_META } from '../config/examConfig.js';
import { loadSubjectBundle } from '../content/index.js';
import type { Chapter, SubjectBundle } from '../types/learning.js';
import { MathText } from '../components/MathText.js';
import { seededShuffle } from '../lib/quiz-engine.js';

interface FlashcardPageProps {
  initialSubjectId?: string;
  initialChapterId?: string;
}

export function FlashcardPage({ initialSubjectId, initialChapterId }: FlashcardPageProps) {
  const { state, rateFlashcard } = useLearning();

  const [subjectId, setSubjectId] = useState(initialSubjectId || 'mat');
  const [bundle, setBundle] = useState<SubjectBundle | null>(null);
  const [chapterId, setChapterId] = useState(initialChapterId || '');
  const [onlyNeedsReview, setOnlyNeedsReview] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState<number | null>(null);
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    if (initialSubjectId) setSubjectId(initialSubjectId);
    if (initialChapterId) setChapterId(initialChapterId);
  }, [initialSubjectId, initialChapterId]);

  useEffect(() => {
    let active = true;
    loadSubjectBundle(subjectId).then((b) => {
      if (!active) return;
      setBundle(b);
      setChapterId((prev) =>
        b.chapters.some((c) => c.id === prev) ? prev : b.chapters[0]?.id ?? ''
      );
      setCardIndex(0);
      setFlipped(false);
    });
    return () => {
      active = false;
    };
  }, [subjectId]);

  const activeChapter: Chapter | null = useMemo(() => {
    if (!bundle) return null;
    return bundle.chapters.find((c) => c.id === chapterId) ?? bundle.chapters[0] ?? null;
  }, [bundle, chapterId]);

  const masteryCards = activeChapter
    ? state.flashcardMastery[activeChapter.id]?.cards ?? {}
    : {};

  const deck = useMemo(() => {
    if (!activeChapter) return [];
    let cards = activeChapter.flashcards;
    if (onlyNeedsReview) {
      cards = cards.filter((c) => masteryCards[c.id]?.status !== 'mastered');
    }
    if (shuffleSeed !== null) {
      cards = seededShuffle(cards, shuffleSeed);
    }
    return cards;
  }, [activeChapter, onlyNeedsReview, masteryCards, shuffleSeed]);

  const safeIndex = deck.length > 0 ? Math.min(cardIndex, deck.length - 1) : 0;
  const currentCard = deck[safeIndex] ?? null;
  const currentStatus = currentCard ? masteryCards[currentCard.id]?.status : undefined;

  const masteredCount = activeChapter
    ? activeChapter.flashcards.filter((c) => masteryCards[c.id]?.status === 'mastered').length
    : 0;

  const handleNext = () => {
    if (deck.length === 0) return;
    setFlipped(false);
    setCardIndex((prev) => (prev + 1) % deck.length);
  };

  const handlePrev = () => {
    if (deck.length === 0) return;
    setFlipped(false);
    setCardIndex((prev) => (prev - 1 + deck.length) % deck.length);
  };

  const handleRate = async (status: 'needs_review' | 'mastered') => {
    if (!activeChapter || !currentCard) return;
    await rateFlashcard(activeChapter.id, currentCard.id, status);
    setFlipped(false);
    if (deck.length > 1) {
      setCardIndex((prev) => (prev + 1) % deck.length);
    }
  };

  // Keyboard shortcuts: Space/Enter flip, Arrows navigate, 1/2 rate
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (!currentCard) return;

      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        setFlipped((v) => !v);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === '1') {
        e.preventDefault();
        void handleRate('needs_review');
      } else if (e.key === '2') {
        e.preventDefault();
        void handleRate('mastered');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentCard, deck.length, activeChapter?.id]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 pb-6 sm:space-y-8 sm:pb-12">
      {/* Header */}
      <header className="border-b border-[var(--border)] pb-4 sm:pb-5">
        <h1 className="font-display text-2xl font-semibold text-[var(--foreground)] sm:text-3xl">
          Flashcard &amp; Ringkasan Insight
        </h1>
        <p className="mt-1.5 text-sm text-[var(--muted)]">
          Latih daya ingat aktif untuk rumus, definisi, dan konsep kunci. Setiap 10 kartu yang dinilai otomatis mencatat +1 sesi belajar harian.
        </p>
      </header>

      {/* Filter Controls */}
      <div className="grid gap-3 rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 sm:grid-cols-12 sm:items-end">
        <div className="sm:col-span-4">
          <label htmlFor="fc-subject" className="block text-xs font-medium text-[var(--muted)]">
            Mata Pelajaran
          </label>
          <select
            id="fc-subject"
            value={subjectId}
            onChange={(e) => {
              setSubjectId(e.target.value);
              setShuffleSeed(null);
            }}
            className="mt-1 min-h-[44px] w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 text-sm text-[var(--foreground)]"
          >
            {SUBJECTS_META.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.track === 'psas' ? 'PSAS XII' : s.track === 'utbk' ? 'UTBK' : 'SMA'})
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-5">
          <label htmlFor="fc-chapter" className="block text-xs font-medium text-[var(--muted)]">
            Pilih Bab
          </label>
          <select
            id="fc-chapter"
            value={activeChapter?.id || ''}
            onChange={(e) => {
              setChapterId(e.target.value);
              setCardIndex(0);
              setFlipped(false);
            }}
            className="mt-1 min-h-[44px] w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 text-sm text-[var(--foreground)]"
          >
            {bundle?.chapters.map((ch) => (
              <option key={ch.id} value={ch.id}>
                {ch.title}
              </option>
            ))}
          </select>
        </div>

        <div className="flex gap-2 sm:col-span-3">
          <button
            type="button"
            onClick={() => {
              setShuffleSeed((s) => (s === null ? Date.now() : null));
              setCardIndex(0);
              setFlipped(false);
            }}
            className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg border px-3 text-xs font-medium ${
              shuffleSeed !== null
                ? 'border-[var(--primary)] bg-blue-50 text-[var(--primary)]'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)]'
            }`}
          >
            <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
            Acak
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-3 sm:col-span-12">
          <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[var(--foreground)]">
            <input
              type="checkbox"
              checked={onlyNeedsReview}
              onChange={(e) => {
                setOnlyNeedsReview(e.target.checked);
                setCardIndex(0);
                setFlipped(false);
              }}
              className="h-4 w-4 rounded border-[var(--border-strong)] accent-[var(--primary)]"
            />
            Tampilkan hanya kartu yang belum dikuasai
          </label>
          <p className="text-xs text-[var(--muted)]">
            Penguasaan bab:{' '}
            <strong className="font-mono text-[var(--foreground)]">
              {masteredCount}/{activeChapter?.flashcards.length ?? 0}
            </strong>{' '}
            kartu paham
          </p>
        </div>
      </div>

      {/* Interactive 3D Flashcard Stage */}
      {!currentCard ? (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-8 text-center">
          <CheckCircle2 className="mx-auto h-8 w-8 text-[var(--success)]" aria-hidden="true" />
          <h2 className="mt-3 font-display text-xl font-semibold text-[var(--foreground)]">
            Semua kartu di bab ini sudah kamu kuasai!
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Matikan filter &ldquo;belum dikuasai&rdquo; untuk mengulang seluruh dek atau pilih bab lainnya.
          </p>
          <button
            type="button"
            onClick={() => setOnlyNeedsReview(false)}
            className="mt-4 inline-flex min-h-[44px] items-center rounded-lg bg-[var(--primary)] px-4 py-2 text-sm font-medium text-white"
          >
            Tampilkan Semua Kartu
          </button>
        </div>
      ) : (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted)]">
            <span>
              Kartu{' '}
              <strong className="font-mono text-[var(--foreground)]">
                {safeIndex + 1}/{deck.length}
              </strong>{' '}
              ·{' '}
              {currentStatus === 'mastered'
                ? 'Sudah Paham'
                : currentStatus === 'needs_review'
                  ? 'Perlu Diulang'
                  : 'Belum Dinilai'}
            </span>
            <span className="hidden sm:inline">Klik kartu atau tekan Spasi untuk membalik</span>
          </div>

          <div
            className="flashcard-scene cursor-pointer select-none"
            onClick={() => setFlipped((v) => !v)}
            role="button"
            tabIndex={0}
            aria-pressed={flipped}
            aria-label={flipped ? 'Sisi jawaban flashcard, klik untuk kembali ke pertanyaan' : 'Sisi pertanyaan flashcard, klik untuk lihat jawaban'}
            onKeyDown={(e) => {
              if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault();
                setFlipped((v) => !v);
              }
            }}
          >
            <div className={`flashcard-card min-h-[240px] w-full sm:min-h-[260px] ${flipped ? 'is-flipped' : ''}`}>
              {/* Front Face */}
              <div className="flashcard-face flex min-h-[240px] flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-xs sm:min-h-[260px] sm:p-8">
                <div className="flex items-center justify-between text-xs font-semibold tracking-wider text-[var(--primary)] uppercase">
                  <span>Pertanyaan / Konsep</span>
                  <RotateCw className="h-4 w-4 text-[var(--muted)]" aria-hidden="true" />
                </div>
                <div className="my-5 w-full max-w-full overflow-x-auto text-center font-display text-lg leading-relaxed font-medium text-[var(--foreground)] sm:my-6 sm:text-2xl">
                  <MathText content={currentCard.front} />
                </div>
                <p className="text-center text-xs text-[var(--muted)]">
                  Ketuk kartu untuk melihat jawaban
                </p>
              </div>

              {/* Back Face */}
              <div className="flashcard-face flashcard-back flex min-h-[240px] flex-col justify-between overflow-hidden rounded-2xl border border-[var(--primary)]/40 bg-[var(--surface)] p-5 shadow-xs sm:min-h-[260px] sm:p-8">
                <div className="flex items-center justify-between text-xs font-semibold tracking-wider text-[var(--success)] uppercase">
                  <span>Jawaban &amp; Inti Rumus</span>
                  <RotateCw className="h-4 w-4 text-[var(--muted)]" aria-hidden="true" />
                </div>
                <div className="my-5 w-full max-w-full overflow-x-auto text-center text-sm leading-relaxed text-[var(--foreground)] sm:my-6 sm:text-lg">
                  <MathText content={currentCard.back} />
                </div>
                <p className="text-center text-xs text-[var(--muted)]">
                  Nilai penguasaanmu menggunakan tombol di bawah
                </p>
              </div>
            </div>
          </div>

          {/* Navigation & Rating Controls (rating first on mobile thumb zone) */}
          <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-3">
            <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
              <button
                type="button"
                onClick={handlePrev}
                className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--card)] px-3.5 text-sm font-medium text-[var(--foreground)] hover:bg-[var(--surface)]"
                aria-label="Kartu sebelumnya"
              >
                <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                Sebelumnya
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--card)] px-3.5 text-sm font-medium text-[var(--foreground)] hover:bg-[var(--surface)]"
                aria-label="Kartu berikutnya"
              >
                Berikutnya
                <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-1 sm:justify-end">
              <button
                type="button"
                onClick={() => void handleRate('needs_review')}
                className="inline-flex min-h-[46px] items-center justify-center rounded-lg border border-amber-300 bg-amber-50 px-3 text-xs font-semibold text-[var(--warning)] whitespace-nowrap hover:bg-amber-100 sm:min-h-[44px] sm:px-4 sm:text-sm"
              >
                <span className="hidden sm:inline">1 ·&nbsp;</span>Perlu Diulang
              </button>
              <button
                type="button"
                onClick={() => void handleRate('mastered')}
                className="inline-flex min-h-[46px] items-center justify-center rounded-lg bg-[var(--success)] px-3 text-xs font-semibold text-white whitespace-nowrap hover:opacity-90 sm:min-h-[44px] sm:px-4 sm:text-sm"
              >
                <span className="hidden sm:inline">2 ·&nbsp;</span>Sudah Paham
              </button>
            </div>
          </div>

          <p className="hidden text-center text-xs text-[var(--muted)] sm:block">
            Pintasan papan ketik: <kbd className="font-mono font-semibold">Spasi</kbd> balik kartu ·{' '}
            <kbd className="font-mono font-semibold">← / →</kbd> pindah ·{' '}
            <kbd className="font-mono font-semibold">1</kbd> perlu diulang ·{' '}
            <kbd className="font-mono font-semibold">2</kbd> sudah paham
          </p>
        </section>
      )}

      {/* Curated Exam Insights Browser */}
      {activeChapter && activeChapter.insights.length > 0 && (
        <section className="space-y-3 border-t border-[var(--border)] pt-6">
          <h2 className="font-display text-xl font-semibold text-[var(--foreground)]">
            Ringkasan Insight &amp; Jebakan Ujian — {activeChapter.title}
          </h2>
          <div className="grid gap-3 md:grid-cols-3">
            {activeChapter.insights.map((ins, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4"
              >
                <div className="flex items-start gap-2">
                  <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[var(--warning)]" aria-hidden="true" />
                  <h3 className="text-sm font-semibold text-[var(--foreground)]">
                    <MathText content={ins.title} inline />
                  </h3>
                </div>
                <div className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                  <MathText content={ins.body} />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
