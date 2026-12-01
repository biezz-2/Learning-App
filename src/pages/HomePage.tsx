import React, { useMemo } from 'react';
import {
  ArrowRight,
  BookOpen,
  Camera,
  CheckCircle2,
  ClipboardCheck,
  Flame,
  Layers,
  Sparkles,
  Target,
  Upload,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext.js';
import { ALL_MVP_CHAPTER_IDS, EXAM_CONFIG, SUBJECT_BY_ID, SUBJECTS_META } from '../config/examConfig.js';
import { CHAPTER_SUMMARIES_INDEX } from '../content/index.js';
import { getRecommendedNextChapter, getSubjectCompletionPercent } from '../lib/streak.js';
import type { AppRoute } from '../components/Navigation.js';

interface HomePageProps {
  onOpenChapter: (chapterId: string) => void;
  onStartMiniTryout: () => void;
  onStartSubjectQuiz: (subjectId: string) => void;
  onOpenUploadSoal: () => void;
  onOpenLksRag: () => void;
  onNavigate: (route: AppRoute) => void;
  onOpenTutorWithTopic: (chapterId?: string, prompt?: string) => void;
}

export function HomePage({
  onOpenChapter,
  onStartMiniTryout,
  onStartSubjectQuiz,
  onOpenUploadSoal,
  onOpenLksRag,
  onNavigate,
  onOpenTutorWithTopic,
}: HomePageProps) {
  const {
    user,
    profile,
    state,
    todaySessions,
    signInWithGoogle,
    setShowAccountModal,
  } = useLearning();

  const recommendation = useMemo(
    () => getRecommendedNextChapter(state.lessonProgress, state.quizAttempts),
    [state.lessonProgress, state.quizAttempts]
  );

  const recommendedMeta = useMemo(() => {
    const ch = CHAPTER_SUMMARIES_INDEX.find((c) => c.id === recommendation.chapterId);
    const subj = ch ? SUBJECT_BY_ID[ch.subjectId] : null;
    return { chapter: ch, subject: subj };
  }, [recommendation.chapterId]);

  const completedChaptersCount = useMemo(
    () => Object.values(state.lessonProgress).filter((p) => p.completed).length,
    [state.lessonProgress]
  );

  const masteredFlashcardsCount = useMemo(() => {
    let total = 0;
    for (const ch of Object.values(state.flashcardMastery)) {
      for (const card of Object.values(ch.cards)) {
        if (card.status === 'mastered') total += 1;
      }
    }
    return total;
  }, [state.flashcardMastery]);

  const goalPct = Math.min(100, Math.round((todaySessions / Math.max(1, state.dailyGoalSessions)) * 100));
  const psasSubjects = SUBJECTS_META.filter((s) => s.track === 'psas');
  const utbkSubjects = SUBJECTS_META.filter((s) => s.track === 'utbk');
  const mapelSubjects = SUBJECTS_META.filter((s) => s.track === 'mapel');
  const totalChaptersCount = ALL_MVP_CHAPTER_IDS.length;
  const totalFlashcardsCount = totalChaptersCount * 10;

  const greetingName = profile?.displayName?.split(' ')[0] || user?.displayName?.split(' ')[0];

  return (
    <div className="space-y-7 pb-6 sm:space-y-10 sm:pb-12">
      {/* Editorial Hero & Daily Progress */}
      <section className="grid gap-5 lg:grid-cols-12 lg:items-start lg:gap-6">
        <div className="min-w-0 space-y-3.5 sm:space-y-4 lg:col-span-7">
          <p className="text-[11px] font-semibold tracking-wider text-[var(--muted)] uppercase sm:text-xs">
            Panduan Belajar SMA &amp; Persiapan UTBK-SNBT {EXAM_CONFIG.referenceYear}
          </p>
          <h1 className="font-display text-2xl leading-tight font-semibold text-[var(--foreground)] sm:text-4xl">
            {greetingName
              ? `Selamat belajar kembali, ${greetingName}.`
              : 'Belajar terstruktur untuk SMA dan UTBK-SNBT.'}
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            Baca ringkasan konsep dengan rumus yang jelas, bedah contoh soal langkah demi langkah, uji pemahaman lewat kuis &amp; Mini Tryout, lalu pantapkan ingatan lewat flashcard.
          </p>

          {/* Deterministic Next Step Card */}
          {recommendedMeta.chapter && recommendedMeta.subject && (
            <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-1.5 text-xs text-[var(--muted)]">
                <span className="font-semibold tracking-wide text-[var(--primary)] uppercase">
                  Rekomendasi Bab Berikutnya
                </span>
                <span>
                  {recommendedMeta.subject.name} ·{' '}
                  {recommendedMeta.subject.track === 'psas'
                    ? 'Persiapan PSAS Kelas XII'
                    : recommendedMeta.subject.track === 'utbk'
                      ? 'Jalur UTBK-SNBT'
                      : 'Penguatan Mapel SMA'}
                </span>
              </div>
              <h2 className="mt-2 font-display text-lg font-semibold text-[var(--foreground)] sm:text-xl">
                {recommendedMeta.chapter.title}
              </h2>
              <p className="mt-1 text-sm text-[var(--muted)]">{recommendation.reason}</p>
              <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <button
                  type="button"
                  onClick={() => onOpenChapter(recommendedMeta.chapter!.id)}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[var(--primary)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--primary-hover)] sm:min-h-[44px] sm:w-auto"
                >
                  <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Buka Materi Bab Ini
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onStartMiniTryout}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--card)] px-4 py-2 text-sm font-medium text-[var(--foreground)] hover:bg-[var(--surface)] sm:min-h-[44px] sm:w-auto"
                >
                  <ClipboardCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Mulai Mini Tryout UTBK
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Daily Goal & Streak Summary Sheet */}
        <div className="min-w-0 space-y-4 lg:col-span-5">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold text-[var(--foreground)]">
                Target &amp; Ritme Harian
              </h2>
              <button
                type="button"
                onClick={() => setShowAccountModal(true)}
                className="text-xs font-medium text-[var(--primary)] hover:underline"
              >
                Ubah target
              </button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3.5">
                <div className="flex items-center gap-1.5 text-xs text-[var(--muted)]">
                  <Flame className="h-4 w-4 text-[var(--warning)]" aria-hidden="true" />
                  <span>Streak Harian</span>
                </div>
                <div className="mt-1.5 font-mono text-2xl font-bold text-[var(--foreground)]">
                  {state.currentStreak}{' '}
                  <span className="font-sans text-xs font-normal text-[var(--muted)]">hari</span>
                </div>
                <p className="mt-0.5 text-xs text-[var(--muted)]">
                  Terpanjang: <span className="font-mono font-medium">{state.longestStreak}</span> hari
                </p>
              </div>

              <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3.5">
                <div className="flex items-center gap-1.5 text-xs text-[var(--muted)]">
                  <Target className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                  <span>Sesi Hari Ini</span>
                </div>
                <div className="mt-1.5 font-mono text-2xl font-bold text-[var(--foreground)]">
                  {todaySessions}/{state.dailyGoalSessions}
                </div>
                <p className="mt-0.5 text-xs text-[var(--muted)]">
                  {todaySessions >= state.dailyGoalSessions
                    ? 'Target harian tercapai'
                    : `${state.dailyGoalSessions - todaySessions} sesi lagi`}
                </p>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-4">
              <div className="flex items-center justify-between text-xs text-[var(--muted)]">
                <span>Progres target hari ini</span>
                <span className="font-mono font-medium text-[var(--foreground)]">{goalPct}%</span>
              </div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[var(--surface)]">
                <div
                  className="h-full rounded-full bg-[var(--primary)] transition-all"
                  style={{ width: `${goalPct}%` }}
                />
              </div>
            </div>

            {/* Compact Lifetime Stats */}
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-[var(--border)] pt-3.5 text-xs text-[var(--muted)]">
              <span>
                Bab selesai:{' '}
                <strong className="font-mono text-[var(--foreground)]">
                  {completedChaptersCount}/{totalChaptersCount}
                </strong>
              </span>
              <span>·</span>
              <span>
                Flashcard paham:{' '}
                <strong className="font-mono text-[var(--foreground)]">
                  {masteredFlashcardsCount}/{totalFlashcardsCount}
                </strong>
              </span>
              <span>·</span>
              <span>
                Rata-rata kuis:{' '}
                <strong className="font-mono text-[var(--foreground)]">
                  {state.quizStats.totalAttempts > 0 ? `${state.quizStats.averageScore}%` : '—'}
                </strong>
              </span>
            </div>
          </div>

          {/* Guest Sync Notice */}
          {!user && (
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-[var(--foreground)]">
                    Mode Tamu Aktif
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[var(--muted)]">
                    Masuk dengan Google agar progres tersinkron lintas perangkat dan Tutor AI aktif. Data tamu akan digabungkan otomatis.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => void signInWithGoogle()}
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-lg border border-[var(--primary)] bg-[var(--card)] px-3.5 py-2 text-xs font-semibold text-[var(--primary)] hover:bg-blue-50"
                >
                  Masuk Google
                </button>
              </div>
            </div>
          )}

          {/* Weak Topics Quick Callout (if any) */}
          {state.quizStats.weakTopicTags.length > 0 && (
            <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold tracking-wide text-[var(--warning)] uppercase">
                  Perlu Penguatan dari Kuis Terakhir
                </p>
                <button
                  type="button"
                  onClick={() =>
                    onOpenTutorWithTopic(
                      undefined,
                      `Tolong jelaskan konsep dan beri contoh soal sederhana untuk topik: ${state.quizStats.weakTopicTags[0]}.`
                    )
                  }
                  className="inline-flex items-center gap-1 text-xs font-medium text-[var(--primary)] hover:underline"
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Tanya Tutor AI
                </button>
              </div>
              <p className="mt-1.5 text-sm text-[var(--foreground)]">
                {state.quizStats.weakTopicTags.join(' · ')}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Personal Study Workspace Strip: Upload Soal & Photo LKS RAG */}
      <section className="grid gap-3.5 sm:gap-4 md:grid-cols-2">
        <button
          type="button"
          onClick={onOpenUploadSoal}
          className="group flex min-w-0 items-start justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 text-left transition-colors hover:border-[var(--primary)] sm:gap-4 sm:p-5"
        >
          <div className="min-w-0 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[var(--primary)] uppercase">
              <Upload className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate">Bank Soal Pribadi · {state.uploadedQuizzes.length} Paket</span>
            </div>
            <h2 className="font-display text-base font-semibold text-[var(--foreground)] sm:text-lg">
              Upload Soal Sendiri Jadi Latihan
            </h2>
            <p className="text-xs leading-relaxed text-[var(--muted)]">
              Foto lembar soal, unggah PDF, atau impor CSV/teks untuk langsung diubah menjadi kuis interaktif dengan kunci &amp; pembahasan KaTeX.
            </p>
          </div>
          <ArrowRight
            className="mt-1 h-4 w-4 shrink-0 text-[var(--muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--primary)]"
            aria-hidden="true"
          />
        </button>

        <button
          type="button"
          onClick={onOpenLksRag}
          className="group flex min-w-0 items-start justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 text-left transition-colors hover:border-[var(--primary)] sm:gap-4 sm:p-5"
        >
          <div className="min-w-0 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[var(--success)] uppercase">
              <Camera className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate">Materi Foto LKS (RAG) · {state.lksMaterials.length} Materi</span>
            </div>
            <h2 className="font-display text-base font-semibold text-[var(--foreground)] sm:text-lg">
              Input Foto LKS &amp; Olah dengan RAG
            </h2>
            <p className="text-xs leading-relaxed text-[var(--muted)]">
              Foto halaman LKS atau catatan kelasmu, ekstrak rumus &amp; ringkasan otomatis ke indeks vektor RAG, lalu tanya Tutor AI atau buat kuis dari LKS tersebut.
            </p>
          </div>
          <ArrowRight
            className="mt-1 h-4 w-4 shrink-0 text-[var(--muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--primary)]"
            aria-hidden="true"
          />
        </button>
      </section>

      {/* Track PSAS: Persiapan Ulangan PSAS Kelas XII */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[var(--border)] pb-3">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[var(--warning)] uppercase">
              Target Terdekat · Persiapan Ulangan Hari Senin
            </p>
            <h2 className="mt-0.5 font-display text-2xl font-semibold text-[var(--foreground)]">
              Persiapan PSAS Kelas XII (6 Mapel Lengkap)
            </h2>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Sesuai kisi-kisi PSAS: Mat. Wajib, Mat. Lanjutan (+ UH Hal. 70–71), PAI, Sosiologi, Biologi XII (47 gambar diagram + 2 video hafalan), &amp; Informatika XII
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('flashcard')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--primary)] hover:underline"
          >
            <Layers className="h-4 w-4" aria-hidden="true" />
            Flashcard PSAS ({psasSubjects.reduce((sum, s) => sum + s.chapterIds.length * 10, 0)} Kartu) →
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {psasSubjects.map((subject) => {
            const pct = getSubjectCompletionPercent(subject.id, state.lessonProgress);
            const chapters = CHAPTER_SUMMARIES_INDEX.filter((c) => c.subjectId === subject.id);
            const avg = state.quizStats.subjectAverages[subject.id];
            const questionLabel =
              subject.id === 'mtkw'
                ? '3 bab · 34 soal'
                : subject.id === 'mtkl'
                  ? '3 bab · 36 soal'
                  : subject.id === 'pai'
                    ? '2 bab · 35 soal'
                    : subject.id === 'sos'
                      ? '3 bab · 42 soal'
                      : subject.id === 'biop'
                        ? '5 bab · 60 soal · 47 gambar + 2 video'
                        : '3 bab · 36 soal';
            return (
              <article
                key={subject.id}
                className="flex min-w-0 flex-col justify-between rounded-xl border border-[var(--border-strong)] bg-[var(--card)] p-4 transition-colors hover:border-[var(--primary)] sm:p-5"
              >
                <div className="min-w-0">
                  <div className="flex items-center justify-between gap-2 text-xs text-[var(--muted)]">
                    <span className="font-semibold uppercase" style={{ color: subject.accentHex }}>
                      PSAS Kelas XII
                    </span>
                    <span className="shrink-0 font-mono">{questionLabel}</span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-semibold text-[var(--foreground)] sm:text-xl">
                    {subject.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">
                    {subject.tagline}
                  </p>

                  <ul className="mt-4 space-y-1 border-t border-[var(--border)] pt-3">
                    {chapters.map((ch) => {
                      const done = Boolean(state.lessonProgress[ch.id]?.completed);
                      return (
                        <li key={ch.id}>
                          <button
                            type="button"
                            onClick={() => onOpenChapter(ch.id)}
                            className="group flex min-h-[40px] w-full items-center justify-between gap-2 rounded-md py-1.5 text-left text-sm text-[var(--foreground)] hover:text-[var(--primary)]"
                          >
                            <span className="flex min-w-0 items-center gap-2">
                              <CheckCircle2
                                className={`h-4 w-4 shrink-0 ${
                                  done ? 'text-[var(--success)]' : 'text-[var(--border-strong)]'
                                }`}
                                aria-hidden="true"
                              />
                              <span className="truncate">{ch.title}</span>
                            </span>
                            <ArrowRight
                              className="h-3.5 w-3.5 shrink-0 opacity-55 transition-opacity md:opacity-0 md:group-hover:opacity-100"
                              aria-hidden="true"
                            />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="mt-4 space-y-3 border-t border-[var(--border)] pt-3">
                  <div>
                    <div className="flex items-center justify-between text-xs text-[var(--muted)]">
                      <span>
                        Selesai <strong className="font-mono text-[var(--foreground)]">{pct}%</strong>
                      </span>
                      {typeof avg === 'number' && (
                        <span>
                          Rata-rata kuis <strong className="font-mono text-[var(--foreground)]">{avg}%</strong>
                        </span>
                      )}
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[var(--surface)]">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${pct}%`, backgroundColor: subject.accentHex }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenChapter(chapters[0]!.id)}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 text-xs font-semibold text-[var(--foreground)] whitespace-nowrap hover:bg-[var(--border)]/40"
                    >
                      <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      Baca Materi
                    </button>
                    <button
                      type="button"
                      onClick={() => onStartSubjectQuiz(subject.id)}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[var(--primary)] px-2.5 text-xs font-semibold text-white whitespace-nowrap hover:bg-[var(--primary-hover)]"
                    >
                      <ClipboardCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      Latihan Kuis
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Track A: Jalur UTBK-SNBT */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[var(--border)] pb-3">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[var(--foreground)]">
              Jalur UTBK-SNBT
            </h2>
            <p className="mt-1 text-sm text-[var(--muted)]">
              3 subtes inti tersedia penuh · 9 bab materi, 90 soal kurasi &amp; bank Mini Tryout proporsional
            </p>
          </div>
          <button
            type="button"
            onClick={onStartMiniTryout}
            className="text-sm font-medium text-[var(--primary)] hover:underline"
          >
            Coba Mini Tryout (10/20/30 soal) →
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {utbkSubjects.map((subject) => {
            const pct = getSubjectCompletionPercent(subject.id, state.lessonProgress);
            const chapters = CHAPTER_SUMMARIES_INDEX.filter((c) => c.subjectId === subject.id);
            const avg = state.quizStats.subjectAverages[subject.id];
            return (
              <article
                key={subject.id}
                className="flex min-w-0 flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 transition-colors hover:border-[var(--border-strong)] sm:p-5"
              >
                <div className="min-w-0">
                  <div className="flex items-center justify-between gap-2 text-xs text-[var(--muted)]">
                    <span className="font-semibold uppercase" style={{ color: subject.accentHex }}>
                      Subtes SNBT
                    </span>
                    <span className="shrink-0 font-mono">
                      {subject.snbtQuestionCount} soal · {subject.snbtDurationMinutes} mnt
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-semibold text-[var(--foreground)] sm:text-xl">
                    {subject.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">
                    {subject.tagline}
                  </p>

                  <ul className="mt-4 space-y-1 border-t border-[var(--border)] pt-3">
                    {chapters.map((ch) => {
                      const done = Boolean(state.lessonProgress[ch.id]?.completed);
                      return (
                        <li key={ch.id}>
                          <button
                            type="button"
                            onClick={() => onOpenChapter(ch.id)}
                            className="group flex min-h-[40px] w-full items-center justify-between gap-2 rounded-md py-1.5 text-left text-sm text-[var(--foreground)] hover:text-[var(--primary)]"
                          >
                            <span className="flex min-w-0 items-center gap-2">
                              <CheckCircle2
                                className={`h-4 w-4 shrink-0 ${
                                  done ? 'text-[var(--success)]' : 'text-[var(--border-strong)]'
                                }`}
                                aria-hidden="true"
                              />
                              <span className="truncate">{ch.title}</span>
                            </span>
                            <ArrowRight
                              className="h-3.5 w-3.5 shrink-0 opacity-55 transition-opacity md:opacity-0 md:group-hover:opacity-100"
                              aria-hidden="true"
                            />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="mt-4 border-t border-[var(--border)] pt-3">
                  <div className="flex items-center justify-between text-xs text-[var(--muted)]">
                    <span>
                      Selesai <strong className="font-mono text-[var(--foreground)]">{pct}%</strong>
                    </span>
                    {typeof avg === 'number' && (
                      <span>
                        Rata-rata kuis <strong className="font-mono text-[var(--foreground)]">{avg}%</strong>
                      </span>
                    )}
                  </div>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[var(--surface)]">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${pct}%`, backgroundColor: subject.accentHex }}
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Honest Roadmap Note for remaining 4 SNBT subtests */}
        <p className="text-xs leading-relaxed text-[var(--muted)]">
          Catatan cakupan SNBT {EXAM_CONFIG.referenceYear} ({EXAM_CONFIG.totalOfficialQuestions} soal resmi): 4 subtes lainnya —{' '}
          {EXAM_CONFIG.upcomingSnbtSubtests.map((s) => s.name).join(', ')} — direncanakan pada pembaruan kurikulum berikutnya.
        </p>
      </section>

      {/* Track B: Penguatan Mapel SMA */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[var(--border)] pb-3">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[var(--foreground)]">
              Penguatan Mapel SMA
            </h2>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Fisika, Kimia, dan Biologi SMA untuk pendalaman ujian sekolah &amp; TKA (bukan subtes UTBK-SNBT)
            </p>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <button
              type="button"
              onClick={() => onNavigate('flashcard')}
              className="inline-flex items-center gap-1.5 font-medium text-[var(--primary)] hover:underline"
            >
              <Layers className="h-4 w-4" aria-hidden="true" />
              Latihan Flashcard
            </button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {mapelSubjects.map((subject) => {
            const pct = getSubjectCompletionPercent(subject.id, state.lessonProgress);
            const chapters = CHAPTER_SUMMARIES_INDEX.filter((c) => c.subjectId === subject.id);
            const avg = state.quizStats.subjectAverages[subject.id];
            return (
              <article
                key={subject.id}
                className="flex min-w-0 flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 transition-colors hover:border-[var(--border-strong)] sm:p-5"
              >
                <div className="min-w-0">
                  <div className="flex items-center justify-between gap-2 text-xs text-[var(--muted)]">
                    <span className="font-semibold uppercase" style={{ color: subject.accentHex }}>
                      Mapel SMA
                    </span>
                    <span className="shrink-0 font-mono">3 bab · 30 soal</span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-semibold text-[var(--foreground)] sm:text-xl">
                    {subject.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">
                    {subject.tagline}
                  </p>

                  <ul className="mt-4 space-y-1 border-t border-[var(--border)] pt-3">
                    {chapters.map((ch) => {
                      const done = Boolean(state.lessonProgress[ch.id]?.completed);
                      return (
                        <li key={ch.id}>
                          <button
                            type="button"
                            onClick={() => onOpenChapter(ch.id)}
                            className="group flex min-h-[40px] w-full items-center justify-between gap-2 rounded-md py-1.5 text-left text-sm text-[var(--foreground)] hover:text-[var(--primary)]"
                          >
                            <span className="flex min-w-0 items-center gap-2">
                              <CheckCircle2
                                className={`h-4 w-4 shrink-0 ${
                                  done ? 'text-[var(--success)]' : 'text-[var(--border-strong)]'
                                }`}
                                aria-hidden="true"
                              />
                              <span className="truncate">{ch.title}</span>
                            </span>
                            <ArrowRight
                              className="h-3.5 w-3.5 shrink-0 opacity-55 transition-opacity md:opacity-0 md:group-hover:opacity-100"
                              aria-hidden="true"
                            />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="mt-4 border-t border-[var(--border)] pt-3">
                  <div className="flex items-center justify-between text-xs text-[var(--muted)]">
                    <span>
                      Selesai <strong className="font-mono text-[var(--foreground)]">{pct}%</strong>
                    </span>
                    {typeof avg === 'number' && (
                      <span>
                        Rata-rata kuis <strong className="font-mono text-[var(--foreground)]">{avg}%</strong>
                      </span>
                    )}
                  </div>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[var(--surface)]">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${pct}%`, backgroundColor: subject.accentHex }}
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
