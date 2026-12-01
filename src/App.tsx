import React, { useCallback, useState } from 'react';
import { WifiOff } from 'lucide-react';
import { LearningProvider, useLearning } from './context/LearningContext.js';
import { Navigation, type AppRoute } from './components/Navigation.js';
import { AccountModal, InAppBrowserModal, ToastViewport } from './components/AccountModal.js';
import { ErrorBoundary } from './components/ErrorBoundary.js';
import { HomePage } from './pages/HomePage.js';
import { StudyPage, type StudyModeIntent } from './pages/StudyPage.js';
import { QuizPage, type QuizLaunchRequest } from './pages/QuizPage.js';
import { FlashcardPage } from './pages/FlashcardPage.js';
import { TutorPage, type TutorIntent } from './pages/TutorPage.js';
import { ALL_MVP_CHAPTER_IDS, EXAM_CONFIG } from './config/examConfig.js';
import type { AiQuizRecord, UploadedQuizRecord } from './types/learning.js';

function LearningAppShell() {
  const { isOnline, setShowAccountModal } = useLearning();

  const [route, setRoute] = useState<AppRoute>('home');
  const [selectedChapterId, setSelectedChapterId] = useState<string>(ALL_MVP_CHAPTER_IDS[0]!);
  const [studyModeIntent, setStudyModeIntent] = useState<StudyModeIntent | null>(null);
  const [flashcardTarget, setFlashcardTarget] = useState<{ subjectId?: string; chapterId?: string }>({});
  const [quizLaunch, setQuizLaunch] = useState<QuizLaunchRequest | null>(null);
  const [tutorIntent, setTutorIntent] = useState<TutorIntent | null>(null);
  const [isTryoutLocked, setIsTryoutLocked] = useState(false);

  const navigate = useCallback((next: AppRoute) => {
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenChapter = useCallback(
    (chapterId: string) => {
      setSelectedChapterId(chapterId);
      setStudyModeIntent({ mode: 'curriculum', nonce: Date.now() });
      navigate('study');
    },
    [navigate]
  );

  const handleOpenLksRag = useCallback(() => {
    setStudyModeIntent({ mode: 'lks', nonce: Date.now() });
    navigate('study');
  }, [navigate]);

  const handleOpenUploadSoal = useCallback(() => {
    setQuizLaunch({ kind: 'open_upload', nonce: Date.now() });
    navigate('quiz');
  }, [navigate]);

  const handleStartMiniTryout = useCallback(() => {
    setQuizLaunch({
      kind: 'tryout',
      tryoutSize: EXAM_CONFIG.defaultMiniTryoutSize,
      nonce: Date.now(),
    });
    navigate('quiz');
  }, [navigate]);

  const handleStartChapterQuiz = useCallback(
    (subjectId: string, chapterId: string) => {
      setQuizLaunch({
        kind: 'chapter',
        subjectId,
        chapterId,
        nonce: Date.now(),
      });
      navigate('quiz');
    },
    [navigate]
  );

  const handleLaunchAiQuiz = useCallback(
    (record: AiQuizRecord) => {
      setQuizLaunch({
        kind: 'ai',
        aiQuiz: record,
        nonce: Date.now(),
      });
      navigate('quiz');
    },
    [navigate]
  );

  const handleLaunchUploadedQuiz = useCallback(
    (record: UploadedQuizRecord, timed = false) => {
      setQuizLaunch({
        kind: 'uploaded',
        uploadedQuiz: record,
        timed,
        nonce: Date.now(),
      });
      navigate('quiz');
    },
    [navigate]
  );

  const handleStartChapterFlashcards = useCallback(
    (subjectId: string, chapterId: string) => {
      setFlashcardTarget({ subjectId, chapterId });
      navigate('flashcard');
    },
    [navigate]
  );

  const handleAskTutorChat = useCallback(
    (chapterId?: string, prompt?: string) => {
      setTutorIntent({
        tab: 'chat',
        sourceMode: 'curriculum',
        chapterId,
        prompt,
        nonce: Date.now(),
      });
      navigate('tutor');
    },
    [navigate]
  );

  const handleAskTutorLks = useCallback(
    (materialId: string) => {
      setTutorIntent({
        tab: 'chat',
        sourceMode: 'lks',
        lksMaterialId: materialId,
        nonce: Date.now(),
      });
      navigate('tutor');
    },
    [navigate]
  );

  const handleGenerateSimilarWithAi = useCallback(
    (params: {
      subjectId: string;
      chapterId?: string;
      topicTag?: string;
      similarToQuestionIds: string[];
    }) => {
      setTutorIntent({
        tab: 'generate',
        subjectId: params.subjectId,
        chapterId: params.chapterId,
        topicTag: params.topicTag,
        similarToQuestionIds: params.similarToQuestionIds,
        nonce: Date.now(),
      });
      navigate('tutor');
    },
    [navigate]
  );

  return (
    <div className="flex min-h-[100dvh] flex-col overflow-x-clip bg-[var(--background)] text-[var(--foreground)]">
      <Navigation activeRoute={route} onNavigate={navigate} isTryoutLocked={isTryoutLocked} />

      {/* Quiet Offline Banner (only shown when offline) */}
      {!isOnline && (
        <div
          role="status"
          className="border-b border-amber-200 bg-amber-50 px-3.5 py-2 text-center text-xs font-medium text-[var(--warning)]"
        >
          <span className="inline-flex items-center gap-1.5">
            <WifiOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            Kamu sedang luring (offline). Materi, kuis, dan flashcard tetap bisa dipakai; perubahan akan disinkronkan saat koneksi kembali.
          </span>
        </div>
      )}

      <main className="mx-auto w-full max-w-6xl min-w-0 flex-1 px-3.5 pt-4 pb-8 sm:px-6 sm:pt-6 md:pt-8 md:pb-10">
        <ErrorBoundary key={route} onReset={() => setRoute('home')}>
          {route === 'home' && (
            <HomePage
              onOpenChapter={handleOpenChapter}
              onStartMiniTryout={handleStartMiniTryout}
              onStartSubjectQuiz={(subjectId) => handleStartChapterQuiz(subjectId, 'all')}
              onOpenUploadSoal={handleOpenUploadSoal}
              onOpenLksRag={handleOpenLksRag}
              onNavigate={navigate}
              onOpenTutorWithTopic={handleAskTutorChat}
            />
          )}

          {route === 'study' && (
            <StudyPage
              selectedChapterId={selectedChapterId}
              modeIntent={studyModeIntent}
              onConsumeModeIntent={() => setStudyModeIntent(null)}
              onSelectChapter={setSelectedChapterId}
              onStartChapterQuiz={handleStartChapterQuiz}
              onStartChapterFlashcards={handleStartChapterFlashcards}
              onAskTutorChapter={(chId, prompt) => handleAskTutorChat(chId, prompt)}
              onAskTutorLks={handleAskTutorLks}
              onStartQuizFromLks={(rec) => handleLaunchUploadedQuiz(rec, false)}
            />
          )}

          {route === 'quiz' && (
            <QuizPage
              launchRequest={quizLaunch}
              onConsumeLaunch={() => setQuizLaunch(null)}
              onTryoutActiveChange={setIsTryoutLocked}
              onGenerateSimilarWithAi={handleGenerateSimilarWithAi}
            />
          )}

          {route === 'flashcard' && (
            <FlashcardPage
              initialSubjectId={flashcardTarget.subjectId}
              initialChapterId={flashcardTarget.chapterId}
            />
          )}

          {route === 'tutor' && (
            <TutorPage
              intent={tutorIntent}
              onConsumeIntent={() => setTutorIntent(null)}
              onLaunchAiQuiz={handleLaunchAiQuiz}
              onOpenLksUpload={handleOpenLksRag}
            />
          )}
        </ErrorBoundary>
      </main>

      {/* Quiet Editorial Footer (consistent across mobile & desktop) */}
      <footer className="border-t border-[var(--border)] bg-[var(--surface)]/60 pt-4 pb-[calc(5rem+env(safe-area-inset-bottom))] md:py-5">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2.5 px-3.5 text-xs text-[var(--muted)] sm:px-6">
          <span>
            Learning Web · Panduan Belajar SMA &amp; UTBK-SNBT · Tidak berafiliasi dengan SNPMB/BPPP
          </span>
          <button
            type="button"
            onClick={() => setShowAccountModal(true)}
            className="font-medium text-[var(--foreground)] hover:text-[var(--primary)] hover:underline"
          >
            Privasi, Ketentuan &amp; Kelola Data
          </button>
        </div>
      </footer>

      <AccountModal />
      <InAppBrowserModal />
      <ToastViewport />
    </div>
  );
}

export default function App() {
  return (
    <LearningProvider>
      <LearningAppShell />
    </LearningProvider>
  );
}
