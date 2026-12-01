import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
  type DocumentData,
} from 'firebase/firestore';
import {
  auth,
  completePendingRedirectSignIn,
  db,
  deleteCurrentAuthUser,
  handleFirestoreError,
  isInAppBrowser,
  mapAuthErrorIndonesian,
  OperationType,
  reauthenticateCurrentUser,
  signInWithGoogleSmart,
  signOutFirebase,
  testFirestoreConnection,
} from '../lib/firebase.js';
import {
  clearGuestState,
  createEmptyLearningState,
  hasGuestProgress,
  loadGuestState,
  mergeGuestIntoCloud,
  saveGuestState,
} from '../lib/guest-merge.js';
import { savePersistedQuizSession } from '../lib/quiz-engine.js';
import {
  computeQuizStats,
  computeStreaksFromActivity,
  formatDateKeyInTimezone,
  getLocalTimezone,
} from '../lib/streak.js';
import type {
  AiQuizRecord,
  DailyActivityData,
  FlashcardMasteryData,
  FlashcardStatus,
  LearningStateSnapshot,
  LessonNoteData,
  LessonProgressData,
  LksMaterialRecord,
  QuizAttemptData,
  UploadedQuizRecord,
  UserProfileData,
} from '../types/learning.js';

export interface ToastItem {
  id: string;
  message: string;
  tone: 'info' | 'success' | 'warning' | 'danger';
}

interface LearningContextValue {
  user: User | null;
  authLoading: boolean;
  isGuest: boolean;
  isOnline: boolean;
  syncStatus: 'idle' | 'syncing' | 'synced' | 'error';
  profile: UserProfileData | null;
  state: LearningStateSnapshot;
  timezone: string;
  todayKey: string;
  todaySessions: number;
  toasts: ToastItem[];
  inAppBrowserDetected: boolean;
  showInAppBrowserModal: boolean;
  setShowInAppBrowserModal: (open: boolean) => void;
  showAccountModal: boolean;
  setShowAccountModal: (open: boolean) => void;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  getIdToken: () => Promise<string | null>;
  addToast: (message: string, tone?: ToastItem['tone']) => void;
  dismissToast: (id: string) => void;
  updateDailyGoal: (sessions: number) => Promise<void>;
  recordStudySession: (kind: 'reading' | 'quiz' | 'flashcard') => Promise<void>;
  updateLessonProgress: (
    lessonId: string,
    partial: { completed?: boolean; bookmarked?: boolean; readPercent?: number },
    countReadingSession?: boolean
  ) => Promise<void>;
  loadLessonNote: (lessonId: string) => Promise<LessonNoteData | null>;
  saveLessonNote: (lessonId: string, text: string) => Promise<void>;
  rateFlashcard: (chapterId: string, cardId: string, status: FlashcardStatus) => Promise<void>;
  saveQuizAttempt: (attempt: QuizAttemptData, answeredCount: number) => Promise<void>;
  saveAiQuiz: (record: AiQuizRecord) => Promise<void>;
  flagAiQuestion: (quizId: string, questionId: string) => Promise<void>;
  saveUploadedQuiz: (record: UploadedQuizRecord) => Promise<void>;
  deleteUploadedQuiz: (quizId: string) => Promise<void>;
  saveLksMaterial: (record: LksMaterialRecord) => Promise<void>;
  deleteLksMaterial: (materialId: string) => Promise<void>;
  deleteAccountAndData: () => Promise<void>;
}

const LearningContext = createContext<LearningContextValue | null>(null);

function tsToMs(value: unknown): number {
  if (value instanceof Timestamp) return value.toMillis();
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (
    typeof value === 'object' &&
    value !== null &&
    'seconds' in value &&
    typeof (value as { seconds: unknown }).seconds === 'number'
  ) {
    return (value as { seconds: number }).seconds * 1000;
  }
  return Date.now();
}

function buildDisplayName(user: User): string {
  const raw = (user.displayName || 'Pelajar Learning Web').trim();
  return raw.slice(0, 100) || 'Pelajar Learning Web';
}

function buildPhotoURL(user: User): string {
  return (user.photoURL || '').slice(0, 500);
}

function parseProfileDoc(data: DocumentData, uid: string): UserProfileData {
  const stats = data.quizStats ?? {};
  return {
    uid,
    displayName: typeof data.displayName === 'string' ? data.displayName : 'Pelajar Learning Web',
    photoURL: typeof data.photoURL === 'string' ? data.photoURL : '',
    timezone: typeof data.timezone === 'string' ? data.timezone : getLocalTimezone(),
    dailyGoalSessions:
      typeof data.dailyGoalSessions === 'number' && data.dailyGoalSessions >= 1 && data.dailyGoalSessions <= 5
        ? Math.round(data.dailyGoalSessions)
        : 3,
    currentStreak: typeof data.currentStreak === 'number' ? Math.max(0, Math.round(data.currentStreak)) : 0,
    longestStreak: typeof data.longestStreak === 'number' ? Math.max(0, Math.round(data.longestStreak)) : 0,
    lastActiveDate: typeof data.lastActiveDate === 'string' ? data.lastActiveDate : '',
    quizStats: {
      totalAttempts: typeof stats.totalAttempts === 'number' ? stats.totalAttempts : 0,
      averageScore: typeof stats.averageScore === 'number' ? stats.averageScore : 0,
      weakTopicTags: Array.isArray(stats.weakTopicTags) ? stats.weakTopicTags : [],
      subjectAverages:
        stats.subjectAverages && typeof stats.subjectAverages === 'object' ? stats.subjectAverages : {},
    },
    schemaVersion: 1,
  };
}

export function LearningProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [isOnline, setIsOnline] = useState(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'synced' | 'error'>('idle');
  const [profile, setProfile] = useState<UserProfileData | null>(null);
  const [state, setState] = useState<LearningStateSnapshot>(() => loadGuestState());
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [showInAppBrowserModal, setShowInAppBrowserModal] = useState(false);
  const [showAccountModal, setShowAccountModal] = useState(false);

  const inAppBrowserDetected = useMemo(() => isInAppBrowser(), []);
  const timezone = profile?.timezone || getLocalTimezone();
  const todayKey = formatDateKeyInTimezone(Date.now(), timezone);
  const flashcardRatingCounterRef = useRef(0);
  const stateRef = useRef(state);
  stateRef.current = state;
  const profileRef = useRef(profile);
  profileRef.current = profile;

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (message: string, tone: ToastItem['tone'] = 'info') => {
      const id = `t_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-3), { id, message, tone }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 4800);
    },
    [dismissToast]
  );

  // Monitor online/offline status & run startup Firebase connection check
  useEffect(() => {
    void testFirestoreConnection();
    void completePendingRedirectSignIn();

    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  // Persist guest state automatically when signed out
  const commitGuestState = useCallback((updater: (prev: LearningStateSnapshot) => LearningStateSnapshot) => {
    setState((prev) => {
      const next = updater(prev);
      saveGuestState(next);
      return next;
    });
  }, []);

  // Sync user cloud data & handle deterministic guest-to-cloud merge on login
  useEffect(() => {
    let unsubProfile: (() => void) | null = null;
    let unsubLessons: (() => void) | null = null;
    let unsubMastery: (() => void) | null = null;
    let cancelled = false;

    const cleanupListeners = () => {
      unsubProfile?.();
      unsubLessons?.();
      unsubMastery?.();
      unsubProfile = null;
      unsubLessons = null;
      unsubMastery = null;
    };

    const unsubAuth = onAuthStateChanged(auth, async (nextUser) => {
      cleanupListeners();
      setUser(nextUser);

      if (!nextUser) {
        setProfile(null);
        setState(loadGuestState());
        setSyncStatus('idle');
        setAuthLoading(false);
        return;
      }

      setSyncStatus('syncing');
      const uid = nextUser.uid;
      const tz = getLocalTimezone();
      const currentToday = formatDateKeyInTimezone(Date.now(), tz);

      try {
        const userDocRef = doc(db, 'users', uid);
        const userSnap = await getDoc(userDocRef);
        const existingProfile = userSnap.exists() ? parseProfileDoc(userSnap.data(), uid) : null;

        // Load existing cloud subcollections for deterministic merge
        const [
          actSnap,
          lessonSnap,
          masterySnap,
          notesSnap,
          attemptsSnap,
          aiSnap,
          uploadedSnap,
          lksSnap,
        ] = await Promise.all([
          getDocs(query(collection(db, 'users', uid, 'dailyActivity'), where('uid', '==', uid))),
          getDocs(query(collection(db, 'users', uid, 'lessonProgress'), where('uid', '==', uid))),
          getDocs(query(collection(db, 'users', uid, 'flashcardMastery'), where('uid', '==', uid))),
          getDocs(query(collection(db, 'users', uid, 'notes'), where('uid', '==', uid))),
          getDocs(
            query(
              collection(db, 'users', uid, 'quizAttempts'),
              where('uid', '==', uid),
              orderBy('createdAt', 'desc'),
              limit(25)
            )
          ),
          getDocs(
            query(
              collection(db, 'users', uid, 'aiQuizzes'),
              where('uid', '==', uid),
              orderBy('createdAt', 'desc'),
              limit(20)
            )
          ),
          getDocs(
            query(
              collection(db, 'users', uid, 'uploadedQuizzes'),
              where('uid', '==', uid),
              orderBy('createdAt', 'desc'),
              limit(30)
            )
          ),
          getDocs(
            query(
              collection(db, 'users', uid, 'lksMaterials'),
              where('uid', '==', uid),
              orderBy('createdAt', 'desc'),
              limit(20)
            )
          ),
        ]);

        const cloudState = createEmptyLearningState();
        if (existingProfile) {
          cloudState.dailyGoalSessions = existingProfile.dailyGoalSessions;
          cloudState.currentStreak = existingProfile.currentStreak;
          cloudState.longestStreak = existingProfile.longestStreak;
          cloudState.lastActiveDate = existingProfile.lastActiveDate;
          cloudState.quizStats = existingProfile.quizStats;
        }

        actSnap.forEach((d) => {
          const data = d.data();
          cloudState.dailyActivity[d.id] = {
            date: d.id,
            sessions: Number(data.sessions) || 0,
            readingSessions: Number(data.readingSessions) || 0,
            quizSessions: Number(data.quizSessions) || 0,
            flashcardSessions: Number(data.flashcardSessions) || 0,
          };
        });

        lessonSnap.forEach((d) => {
          const data = d.data();
          cloudState.lessonProgress[d.id] = {
            lessonId: d.id,
            completed: Boolean(data.completed),
            bookmarked: Boolean(data.bookmarked),
            readPercent: Number(data.readPercent) || 0,
            lastAccessedAt: tsToMs(data.lastAccessedAt),
          };
        });

        masterySnap.forEach((d) => {
          const data = d.data();
          cloudState.flashcardMastery[d.id] = {
            chapterId: d.id,
            cards: (data.cards as FlashcardMasteryData['cards']) ?? {},
          };
        });

        notesSnap.forEach((d) => {
          const data = d.data();
          cloudState.notes[d.id] = {
            lessonId: d.id,
            text: typeof data.text === 'string' ? data.text : '',
            updatedAt: tsToMs(data.updatedAt),
          };
        });

        attemptsSnap.forEach((d) => {
          const data = d.data();
          cloudState.quizAttempts.push({
            attemptId: d.id,
            mode: data.mode,
            subjectId: data.subjectId,
            chapterId: data.chapterId ?? '',
            scorePercent: Number(data.scorePercent) || 0,
            correctCount: Number(data.correctCount) || 0,
            totalCount: Number(data.totalCount) || 1,
            durationSec: Number(data.durationSec) || 0,
            weakTopicTags: Array.isArray(data.weakTopicTags) ? data.weakTopicTags : [],
            wrongQuestionIds: Array.isArray(data.wrongQuestionIds) ? data.wrongQuestionIds : [],
            createdAt: tsToMs(data.createdAt),
          });
        });

        aiSnap.forEach((d) => {
          const data = d.data();
          cloudState.aiQuizzes.push({
            quizId: d.id,
            subjectId: data.subjectId,
            chapterId: data.chapterId ?? '',
            difficulty: data.difficulty,
            questions: Array.isArray(data.questions) ? data.questions : [],
            flaggedQuestionIds: Array.isArray(data.flaggedQuestionIds) ? data.flaggedQuestionIds : [],
            createdAt: tsToMs(data.createdAt),
            expireAt: tsToMs(data.expireAt),
          });
        });

        uploadedSnap.forEach((d) => {
          const data = d.data();
          cloudState.uploadedQuizzes.push({
            quizId: d.id,
            title: typeof data.title === 'string' ? data.title : 'Latihan Unggahan',
            subjectId: typeof data.subjectId === 'string' ? data.subjectId : 'mat',
            sourceType: data.sourceType || 'text',
            questions: Array.isArray(data.questions) ? data.questions : [],
            createdAt: tsToMs(data.createdAt),
            updatedAt: tsToMs(data.updatedAt),
          });
        });

        lksSnap.forEach((d) => {
          const data = d.data();
          cloudState.lksMaterials.push({
            materialId: d.id,
            title: typeof data.title === 'string' ? data.title : 'Materi LKS',
            subjectId: typeof data.subjectId === 'string' ? data.subjectId : 'mat',
            summary: typeof data.summary === 'string' ? data.summary : '',
            keyPoints: Array.isArray(data.keyPoints) ? data.keyPoints : [],
            keyFormulas: Array.isArray(data.keyFormulas) ? data.keyFormulas : [],
            pageCount: Number(data.pageCount) || 1,
            chunks: Array.isArray(data.chunks) ? data.chunks : [],
            embeddingModel: typeof data.embeddingModel === 'string' ? data.embeddingModel : '',
            createdAt: tsToMs(data.createdAt),
            updatedAt: tsToMs(data.updatedAt),
          });
        });

        // Deterministic guest merge if guest progress exists
        const guestState = loadGuestState();
        const shouldMergeGuest = hasGuestProgress(guestState);
        const effectiveState = shouldMergeGuest
          ? mergeGuestIntoCloud(cloudState, guestState, currentToday)
          : cloudState;

        // Recompute streaks safely respecting Firestore rule `currentStreak <= existing.currentStreak + 1` on update
        const recomputedStreak = computeStreaksFromActivity(
          effectiveState.dailyActivity,
          currentToday,
          Math.max(existingProfile?.longestStreak ?? 0, effectiveState.longestStreak)
        );
        const safeCurrentStreak = existingProfile
          ? Math.min(recomputedStreak.currentStreak, existingProfile.currentStreak + 1)
          : recomputedStreak.currentStreak;
        const safeLongestStreak = Math.max(
          existingProfile?.longestStreak ?? 0,
          recomputedStreak.longestStreak,
          safeCurrentStreak
        );

        const nextProfile: UserProfileData = {
          uid,
          displayName: buildDisplayName(nextUser),
          photoURL: buildPhotoURL(nextUser),
          timezone: existingProfile?.timezone || tz,
          dailyGoalSessions: effectiveState.dailyGoalSessions || 3,
          currentStreak: safeCurrentStreak,
          longestStreak: safeLongestStreak,
          lastActiveDate: recomputedStreak.lastActiveDate,
          quizStats: computeQuizStats(effectiveState.quizAttempts),
          schemaVersion: 1,
        };

        // Write profile & any merged guest records
        if (!existingProfile) {
          await setDoc(userDocRef, {
            ...nextProfile,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } else if (
          shouldMergeGuest ||
          existingProfile.currentStreak !== nextProfile.currentStreak ||
          existingProfile.longestStreak !== nextProfile.longestStreak ||
          existingProfile.displayName !== nextProfile.displayName
        ) {
          await updateDoc(userDocRef, {
            displayName: nextProfile.displayName,
            photoURL: nextProfile.photoURL,
            timezone: nextProfile.timezone,
            dailyGoalSessions: nextProfile.dailyGoalSessions,
            currentStreak: nextProfile.currentStreak,
            longestStreak: nextProfile.longestStreak,
            lastActiveDate: nextProfile.lastActiveDate,
            quizStats: nextProfile.quizStats,
            updatedAt: serverTimestamp(),
          });
        }

        if (shouldMergeGuest) {
          const batch = writeBatch(db);
          for (const [dateKey, act] of Object.entries(effectiveState.dailyActivity)) {
            if (!guestState.dailyActivity[dateKey]) continue;
            batch.set(doc(db, 'users', uid, 'dailyActivity', dateKey), {
              uid,
              date: dateKey,
              sessions: act.sessions,
              readingSessions: act.readingSessions,
              quizSessions: act.quizSessions,
              flashcardSessions: act.flashcardSessions,
              updatedAt: serverTimestamp(),
            });
          }

          for (const [lessonId, prog] of Object.entries(effectiveState.lessonProgress)) {
            if (!guestState.lessonProgress[lessonId]) continue;
            batch.set(doc(db, 'users', uid, 'lessonProgress', lessonId), {
              uid,
              lessonId,
              completed: prog.completed,
              bookmarked: prog.bookmarked,
              readPercent: Math.round(prog.readPercent),
              lastAccessedAt: serverTimestamp(),
            });
          }

          for (const [chapterId, mastery] of Object.entries(effectiveState.flashcardMastery)) {
            if (!guestState.flashcardMastery[chapterId]) continue;
            batch.set(doc(db, 'users', uid, 'flashcardMastery', chapterId), {
              uid,
              chapterId,
              cards: mastery.cards,
              updatedAt: serverTimestamp(),
            });
          }

          for (const [lessonId, note] of Object.entries(effectiveState.notes)) {
            if (!guestState.notes[lessonId]) continue;
            batch.set(doc(db, 'users', uid, 'notes', lessonId), {
              uid,
              lessonId,
              text: note.text.slice(0, 2000),
              updatedAt: serverTimestamp(),
            });
          }

          const existingAttemptIds = new Set(cloudState.quizAttempts.map((a) => a.attemptId));
          for (const attempt of guestState.quizAttempts) {
            if (existingAttemptIds.has(attempt.attemptId)) continue;
            batch.set(doc(db, 'users', uid, 'quizAttempts', attempt.attemptId), {
              uid,
              attemptId: attempt.attemptId,
              mode: attempt.mode,
              subjectId: attempt.subjectId,
              chapterId: attempt.chapterId || '',
              scorePercent: Math.round(attempt.scorePercent),
              correctCount: Math.round(attempt.correctCount),
              totalCount: Math.max(1, Math.round(attempt.totalCount)),
              durationSec: Math.max(0, Math.round(attempt.durationSec)),
              weakTopicTags: attempt.weakTopicTags.slice(0, 20),
              wrongQuestionIds: attempt.wrongQuestionIds.slice(0, 60),
              createdAt: serverTimestamp(),
            });
          }

          const existingUploadedIds = new Set(cloudState.uploadedQuizzes.map((u) => u.quizId));
          for (const uq of guestState.uploadedQuizzes) {
            if (existingUploadedIds.has(uq.quizId)) continue;
            batch.set(doc(db, 'users', uid, 'uploadedQuizzes', uq.quizId), {
              uid,
              quizId: uq.quizId,
              title: uq.title.slice(0, 120),
              subjectId: uq.subjectId.slice(0, 40),
              sourceType: uq.sourceType,
              questions: uq.questions.slice(0, 30),
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          }

          await batch.commit();
          clearGuestState();
          addToast('Progres belajar dari sesi tamu berhasil digabungkan ke akun Google kamu.', 'success');
        }

        if (cancelled) return;

        setProfile(nextProfile);
        setState({
          ...effectiveState,
          dailyGoalSessions: nextProfile.dailyGoalSessions,
          currentStreak: nextProfile.currentStreak,
          longestStreak: nextProfile.longestStreak,
          lastActiveDate: nextProfile.lastActiveDate,
          quizStats: nextProfile.quizStats,
        });
        setSyncStatus('synced');

        // Real-time listeners (strictly 3 listeners per architecture spec)
        unsubProfile = onSnapshot(
          userDocRef,
          (snap) => {
            if (!snap.exists()) return;
            const parsed = parseProfileDoc(snap.data(), uid);
            setProfile(parsed);
            setState((prev) => ({
              ...prev,
              dailyGoalSessions: parsed.dailyGoalSessions,
              currentStreak: parsed.currentStreak,
              longestStreak: parsed.longestStreak,
              lastActiveDate: parsed.lastActiveDate,
              quizStats: parsed.quizStats,
            }));
          },
          (err) => {
            console.warn('Profile snapshot listener error:', err);
          }
        );

        unsubLessons = onSnapshot(
          query(collection(db, 'users', uid, 'lessonProgress'), where('uid', '==', uid)),
          (snap) => {
            const nextLessons: Record<string, LessonProgressData> = {};
            snap.forEach((d) => {
              const data = d.data();
              nextLessons[d.id] = {
                lessonId: d.id,
                completed: Boolean(data.completed),
                bookmarked: Boolean(data.bookmarked),
                readPercent: Number(data.readPercent) || 0,
                lastAccessedAt: tsToMs(data.lastAccessedAt),
              };
            });
            setState((prev) => ({ ...prev, lessonProgress: nextLessons }));
          },
          (err) => {
            console.warn('LessonProgress listener error:', err);
          }
        );

        unsubMastery = onSnapshot(
          query(collection(db, 'users', uid, 'flashcardMastery'), where('uid', '==', uid)),
          (snap) => {
            const nextMastery: Record<string, FlashcardMasteryData> = {};
            snap.forEach((d) => {
              const data = d.data();
              nextMastery[d.id] = {
                chapterId: d.id,
                cards: (data.cards as FlashcardMasteryData['cards']) ?? {},
              };
            });
            setState((prev) => ({ ...prev, flashcardMastery: nextMastery }));
          },
          (err) => {
            console.warn('FlashcardMastery listener error:', err);
          }
        );
      } catch (err) {
        console.error('Failed to sync cloud learning data:', err);
        setSyncStatus('error');
        addToast('Sebagian data cloud belum tersinkronisasi. Periksa koneksi internetmu.', 'warning');
      } finally {
        if (!cancelled) setAuthLoading(false);
      }
    });

    return () => {
      cancelled = true;
      cleanupListeners();
      unsubAuth();
    };
  }, [addToast]);

  const signInWithGoogle = useCallback(async () => {
    if (inAppBrowserDetected) {
      setShowInAppBrowserModal(true);
      return;
    }
    try {
      const res = await signInWithGoogleSmart();
      if (res.redirected) {
        addToast('Mengalihkan ke halaman masuk Google...', 'info');
      } else if (res.user) {
        addToast(`Selamat datang, ${res.user.displayName || 'Pelajar'}!`, 'success');
      }
    } catch (err) {
      addToast(mapAuthErrorIndonesian(err), 'danger');
    }
  }, [addToast, inAppBrowserDetected]);

  const signOutUser = useCallback(async () => {
    try {
      await signOutFirebase();
      setShowAccountModal(false);
      addToast('Kamu telah keluar dari akun Google.', 'info');
    } catch (err) {
      addToast(mapAuthErrorIndonesian(err), 'danger');
    }
  }, [addToast]);

  const getIdToken = useCallback(async (): Promise<string | null> => {
    if (!auth.currentUser) return null;
    try {
      return await auth.currentUser.getIdToken();
    } catch {
      return null;
    }
  }, []);

  const recordStudySession = useCallback(
    async (kind: 'reading' | 'quiz' | 'flashcard') => {
      const dateKey = formatDateKeyInTimezone(Date.now(), timezone);
      const prevAct = stateRef.current.dailyActivity[dateKey] ?? {
        date: dateKey,
        sessions: 0,
        readingSessions: 0,
        quizSessions: 0,
        flashcardSessions: 0,
      };
      const nextAct: DailyActivityData = {
        date: dateKey,
        sessions: Math.min(200, prevAct.sessions + 1),
        readingSessions: Math.min(100, prevAct.readingSessions + (kind === 'reading' ? 1 : 0)),
        quizSessions: Math.min(100, prevAct.quizSessions + (kind === 'quiz' ? 1 : 0)),
        flashcardSessions: Math.min(100, prevAct.flashcardSessions + (kind === 'flashcard' ? 1 : 0)),
      };

      const nextActivityMap = { ...stateRef.current.dailyActivity, [dateKey]: nextAct };
      const streaks = computeStreaksFromActivity(
        nextActivityMap,
        dateKey,
        stateRef.current.longestStreak
      );

      if (!user) {
        commitGuestState((prev) => ({
          ...prev,
          dailyActivity: nextActivityMap,
          currentStreak: streaks.currentStreak,
          longestStreak: streaks.longestStreak,
          lastActiveDate: streaks.lastActiveDate,
        }));
        return;
      }

      const existingCurrent = profileRef.current?.currentStreak ?? stateRef.current.currentStreak;
      const existingLongest = profileRef.current?.longestStreak ?? stateRef.current.longestStreak;
      const safeCurrent = Math.min(streaks.currentStreak, existingCurrent + 1);
      const safeLongest = Math.max(existingLongest, streaks.longestStreak, safeCurrent);

      setState((prev) => ({
        ...prev,
        dailyActivity: nextActivityMap,
        currentStreak: safeCurrent,
        longestStreak: safeLongest,
        lastActiveDate: streaks.lastActiveDate,
      }));

      try {
        const batch = writeBatch(db);
        batch.set(doc(db, 'users', user.uid, 'dailyActivity', dateKey), {
          uid: user.uid,
          date: dateKey,
          sessions: nextAct.sessions,
          readingSessions: nextAct.readingSessions,
          quizSessions: nextAct.quizSessions,
          flashcardSessions: nextAct.flashcardSessions,
          updatedAt: serverTimestamp(),
        });
        batch.update(doc(db, 'users', user.uid), {
          currentStreak: safeCurrent,
          longestStreak: safeLongest,
          lastActiveDate: streaks.lastActiveDate,
          updatedAt: serverTimestamp(),
        });
        await batch.commit();
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `users/${user.uid}/dailyActivity/${dateKey}`);
      }
    },
    [commitGuestState, timezone, user]
  );

  const updateDailyGoal = useCallback(
    async (sessions: number) => {
      const clamped = Math.max(1, Math.min(5, Math.round(sessions)));
      if (!user) {
        commitGuestState((prev) => ({ ...prev, dailyGoalSessions: clamped }));
        addToast(`Target harian diperbarui menjadi ${clamped} sesi/hari.`, 'success');
        return;
      }

      setState((prev) => ({ ...prev, dailyGoalSessions: clamped }));
      try {
        await updateDoc(doc(db, 'users', user.uid), {
          dailyGoalSessions: clamped,
          updatedAt: serverTimestamp(),
        });
        addToast(`Target harian diperbarui menjadi ${clamped} sesi/hari.`, 'success');
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}`);
      }
    },
    [addToast, commitGuestState, user]
  );

  const updateLessonProgress = useCallback(
    async (
      lessonId: string,
      partial: { completed?: boolean; bookmarked?: boolean; readPercent?: number },
      countReadingSession = false
    ) => {
      const prevProg = stateRef.current.lessonProgress[lessonId] ?? {
        lessonId,
        completed: false,
        bookmarked: false,
        readPercent: 0,
        lastAccessedAt: Date.now(),
      };
      const nextProg: LessonProgressData = {
        lessonId,
        completed: partial.completed ?? prevProg.completed,
        bookmarked: partial.bookmarked ?? prevProg.bookmarked,
        readPercent: Math.max(
          0,
          Math.min(100, Math.round(partial.readPercent ?? prevProg.readPercent))
        ),
        lastAccessedAt: Date.now(),
      };

      if (!user) {
        commitGuestState((prev) => ({
          ...prev,
          lessonProgress: { ...prev.lessonProgress, [lessonId]: nextProg },
        }));
      } else {
        setState((prev) => ({
          ...prev,
          lessonProgress: { ...prev.lessonProgress, [lessonId]: nextProg },
        }));
        try {
          await setDoc(doc(db, 'users', user.uid, 'lessonProgress', lessonId), {
            uid: user.uid,
            lessonId,
            completed: nextProg.completed,
            bookmarked: nextProg.bookmarked,
            readPercent: nextProg.readPercent,
            lastAccessedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, `users/${user.uid}/lessonProgress/${lessonId}`);
        }
      }

      if (countReadingSession) {
        await recordStudySession('reading');
      }
    },
    [commitGuestState, recordStudySession, user]
  );

  const loadLessonNote = useCallback(
    async (lessonId: string): Promise<LessonNoteData | null> => {
      const cached = stateRef.current.notes[lessonId];
      if (!user) return cached ?? null;
      if (cached) return cached;
      try {
        const snap = await getDoc(doc(db, 'users', user.uid, 'notes', lessonId));
        if (!snap.exists()) return null;
        const data = snap.data();
        const note: LessonNoteData = {
          lessonId,
          text: typeof data.text === 'string' ? data.text : '',
          updatedAt: tsToMs(data.updatedAt),
        };
        setState((prev) => ({ ...prev, notes: { ...prev.notes, [lessonId]: note } }));
        return note;
      } catch (err) {
        handleFirestoreError(err, OperationType.GET, `users/${user.uid}/notes/${lessonId}`);
      }
    },
    [user]
  );

  const saveLessonNote = useCallback(
    async (lessonId: string, text: string) => {
      const trimmed = text.slice(0, 2000);
      const nextNote: LessonNoteData = {
        lessonId,
        text: trimmed,
        updatedAt: Date.now(),
      };

      if (!user) {
        commitGuestState((prev) => ({
          ...prev,
          notes: { ...prev.notes, [lessonId]: nextNote },
        }));
        return;
      }

      setState((prev) => ({
        ...prev,
        notes: { ...prev.notes, [lessonId]: nextNote },
      }));

      try {
        await setDoc(doc(db, 'users', user.uid, 'notes', lessonId), {
          uid: user.uid,
          lessonId,
          text: trimmed,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `users/${user.uid}/notes/${lessonId}`);
      }
    },
    [commitGuestState, user]
  );

  const rateFlashcard = useCallback(
    async (chapterId: string, cardId: string, status: FlashcardStatus) => {
      const prevChapter = stateRef.current.flashcardMastery[chapterId] ?? {
        chapterId,
        cards: {},
      };
      const prevCard = prevChapter.cards[cardId];
      const nextCards = {
        ...prevChapter.cards,
        [cardId]: {
          status,
          count: (prevCard?.count ?? 0) + 1,
          lastReviewedAt: Date.now(),
        },
      };

      if (!user) {
        commitGuestState((prev) => ({
          ...prev,
          flashcardMastery: {
            ...prev.flashcardMastery,
            [chapterId]: { chapterId, cards: nextCards },
          },
        }));
      } else {
        setState((prev) => ({
          ...prev,
          flashcardMastery: {
            ...prev.flashcardMastery,
            [chapterId]: { chapterId, cards: nextCards },
          },
        }));
        try {
          await setDoc(doc(db, 'users', user.uid, 'flashcardMastery', chapterId), {
            uid: user.uid,
            chapterId,
            cards: nextCards,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, `users/${user.uid}/flashcardMastery/${chapterId}`);
        }
      }

      flashcardRatingCounterRef.current += 1;
      if (flashcardRatingCounterRef.current % 10 === 0) {
        await recordStudySession('flashcard');
        addToast('10 kartu flashcard selesai dinilai — +1 sesi belajar tercatat!', 'success');
      }
    },
    [addToast, commitGuestState, recordStudySession, user]
  );

  const saveQuizAttempt = useCallback(
    async (attempt: QuizAttemptData, answeredCount: number) => {
      const existingIdx = stateRef.current.quizAttempts.findIndex(
        (a) => a.attemptId === attempt.attemptId
      );
      if (existingIdx !== -1) return; // idempoten

      const nextAttempts = [attempt, ...stateRef.current.quizAttempts];
      const nextStats = computeQuizStats(nextAttempts);

      if (!user) {
        commitGuestState((prev) => ({
          ...prev,
          quizAttempts: nextAttempts,
          quizStats: nextStats,
        }));
      } else {
        setState((prev) => ({
          ...prev,
          quizAttempts: nextAttempts,
          quizStats: nextStats,
        }));
        try {
          const batch = writeBatch(db);
          batch.set(doc(db, 'users', user.uid, 'quizAttempts', attempt.attemptId), {
            uid: user.uid,
            attemptId: attempt.attemptId,
            mode: attempt.mode,
            subjectId: attempt.subjectId,
            chapterId: attempt.chapterId || '',
            scorePercent: Math.round(attempt.scorePercent),
            correctCount: Math.round(attempt.correctCount),
            totalCount: Math.max(1, Math.round(attempt.totalCount)),
            durationSec: Math.max(0, Math.round(attempt.durationSec)),
            weakTopicTags: attempt.weakTopicTags.slice(0, 20),
            wrongQuestionIds: attempt.wrongQuestionIds.slice(0, 60),
            createdAt: serverTimestamp(),
          });
          batch.update(doc(db, 'users', user.uid), {
            quizStats: nextStats,
            updatedAt: serverTimestamp(),
          });
          await batch.commit();
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, `users/${user.uid}/quizAttempts/${attempt.attemptId}`);
        }
      }

      if (answeredCount >= 5) {
        await recordStudySession('quiz');
      }
    },
    [commitGuestState, recordStudySession, user]
  );

  const saveAiQuiz = useCallback(
    async (record: AiQuizRecord) => {
      setState((prev) => ({
        ...prev,
        aiQuizzes: [record, ...prev.aiQuizzes.filter((q) => q.quizId !== record.quizId)].slice(0, 20),
      }));
      if (!user) return;
      try {
        await setDoc(doc(db, 'users', user.uid, 'aiQuizzes', record.quizId), {
          uid: user.uid,
          quizId: record.quizId,
          subjectId: record.subjectId,
          chapterId: record.chapterId || '',
          difficulty: record.difficulty,
          questions: record.questions,
          flaggedQuestionIds: record.flaggedQuestionIds,
          createdAt: serverTimestamp(),
          expireAt: Timestamp.fromMillis(record.expireAt),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `users/${user.uid}/aiQuizzes/${record.quizId}`);
      }
    },
    [user]
  );

  const flagAiQuestion = useCallback(
    async (quizId: string, questionId: string) => {
      const existing = stateRef.current.aiQuizzes.find((q) => q.quizId === quizId);
      const nextFlagged = Array.from(
        new Set([...(existing?.flaggedQuestionIds ?? []), questionId])
      ).slice(0, 5);

      setState((prev) => ({
        ...prev,
        aiQuizzes: prev.aiQuizzes.map((q) =>
          q.quizId === quizId ? { ...q, flaggedQuestionIds: nextFlagged } : q
        ),
      }));

      if (!user) {
        addToast('Laporan soal dicatat secara lokal.', 'info');
        return;
      }
      try {
        await updateDoc(doc(db, 'users', user.uid, 'aiQuizzes', quizId), {
          flaggedQuestionIds: nextFlagged,
        });
        addToast('Terima kasih! Soal ini telah ditandai untuk peninjauan kualitas.', 'success');
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}/aiQuizzes/${quizId}`);
      }
    },
    [addToast, user]
  );

  const saveUploadedQuiz = useCallback(
    async (record: UploadedQuizRecord) => {
      const sanitized: UploadedQuizRecord = {
        ...record,
        title: record.title.trim().slice(0, 120) || 'Latihan Unggahan',
        subjectId: record.subjectId.slice(0, 40),
        questions: record.questions.slice(0, 30),
      };

      if (!user) {
        commitGuestState((prev) => ({
          ...prev,
          uploadedQuizzes: [
            sanitized,
            ...prev.uploadedQuizzes.filter((q) => q.quizId !== sanitized.quizId),
          ].slice(0, 30),
        }));
        return;
      }

      setState((prev) => ({
        ...prev,
        uploadedQuizzes: [
          sanitized,
          ...prev.uploadedQuizzes.filter((q) => q.quizId !== sanitized.quizId),
        ].slice(0, 30),
      }));

      try {
        await setDoc(doc(db, 'users', user.uid, 'uploadedQuizzes', sanitized.quizId), {
          uid: user.uid,
          quizId: sanitized.quizId,
          title: sanitized.title,
          subjectId: sanitized.subjectId,
          sourceType: sanitized.sourceType,
          questions: sanitized.questions,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(
          err,
          OperationType.CREATE,
          `users/${user.uid}/uploadedQuizzes/${sanitized.quizId}`
        );
      }
    },
    [commitGuestState, user]
  );

  const deleteUploadedQuiz = useCallback(
    async (quizId: string) => {
      if (!user) {
        commitGuestState((prev) => ({
          ...prev,
          uploadedQuizzes: prev.uploadedQuizzes.filter((q) => q.quizId !== quizId),
        }));
        addToast('Paket soal unggahan dihapus.', 'info');
        return;
      }

      setState((prev) => ({
        ...prev,
        uploadedQuizzes: prev.uploadedQuizzes.filter((q) => q.quizId !== quizId),
      }));

      try {
        await deleteDoc(doc(db, 'users', user.uid, 'uploadedQuizzes', quizId));
        addToast('Paket soal unggahan berhasil dihapus.', 'info');
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `users/${user.uid}/uploadedQuizzes/${quizId}`);
      }
    },
    [addToast, commitGuestState, user]
  );

  const saveLksMaterial = useCallback(
    async (record: LksMaterialRecord) => {
      const sanitized: LksMaterialRecord = {
        ...record,
        title: record.title.trim().slice(0, 120) || 'Materi LKS',
        subjectId: record.subjectId.slice(0, 40),
        summary: record.summary.trim().slice(0, 1500),
        keyPoints: record.keyPoints.slice(0, 15),
        keyFormulas: record.keyFormulas.slice(0, 15),
        pageCount: Math.max(1, Math.min(10, Math.round(record.pageCount))),
        chunks: record.chunks.slice(0, 24),
        embeddingModel: record.embeddingModel.slice(0, 64),
      };

      setState((prev) => ({
        ...prev,
        lksMaterials: [
          sanitized,
          ...prev.lksMaterials.filter((m) => m.materialId !== sanitized.materialId),
        ].slice(0, 20),
      }));

      if (!user) return;
      try {
        await setDoc(doc(db, 'users', user.uid, 'lksMaterials', sanitized.materialId), {
          uid: user.uid,
          materialId: sanitized.materialId,
          title: sanitized.title,
          subjectId: sanitized.subjectId,
          summary: sanitized.summary,
          keyPoints: sanitized.keyPoints,
          keyFormulas: sanitized.keyFormulas,
          pageCount: sanitized.pageCount,
          chunks: sanitized.chunks,
          embeddingModel: sanitized.embeddingModel,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(
          err,
          OperationType.CREATE,
          `users/${user.uid}/lksMaterials/${sanitized.materialId}`
        );
      }
    },
    [user]
  );

  const deleteLksMaterial = useCallback(
    async (materialId: string) => {
      setState((prev) => ({
        ...prev,
        lksMaterials: prev.lksMaterials.filter((m) => m.materialId !== materialId),
      }));
      if (!user) return;
      try {
        await deleteDoc(doc(db, 'users', user.uid, 'lksMaterials', materialId));
        addToast('Materi LKS telah dihapus dari perpustakaan RAG.', 'info');
      } catch (err) {
        handleFirestoreError(
          err,
          OperationType.DELETE,
          `users/${user.uid}/lksMaterials/${materialId}`
        );
      }
    },
    [addToast, user]
  );

  const deleteAccountAndData = useCallback(async () => {
    if (!user) return;
    const uid = user.uid;

    // 1. Re-autentikasi Google demi keamanan deleteUser
    await reauthenticateCurrentUser();

    // 2. Hapus seluruh subkoleksi pengguna di Firestore
    const subcollections = [
      'dailyActivity',
      'lessonProgress',
      'quizAttempts',
      'flashcardMastery',
      'notes',
      'aiQuizzes',
      'uploadedQuizzes',
      'lksMaterials',
    ];
    for (const sub of subcollections) {
      const snap = await getDocs(query(collection(db, 'users', uid, sub), where('uid', '==', uid)));
      if (snap.empty) continue;
      let batch = writeBatch(db);
      let count = 0;
      for (const docSnap of snap.docs) {
        batch.delete(docSnap.ref);
        count += 1;
        if (count >= 400) {
          await batch.commit();
          batch = writeBatch(db);
          count = 0;
        }
      }
      if (count > 0) await batch.commit();
    }

    // 3. Hapus dokumen profil utama
    const finalBatch = writeBatch(db);
    finalBatch.delete(doc(db, 'users', uid));
    await finalBatch.commit();

    // 4. Hapus akun Firebase Auth & bersihkan penyimpanan lokal
    await deleteCurrentAuthUser();
    clearGuestState();
    savePersistedQuizSession(null);
    if (typeof window !== 'undefined') {
      try {
        window.sessionStorage.clear();
      } catch {
        // ignore
      }
    }

    setProfile(null);
    setState(createEmptyLearningState());
    setShowAccountModal(false);
    addToast('Akun dan seluruh data belajarmu telah dihapus secara permanen.', 'success');
  }, [addToast, user]);

  const todaySessions = state.dailyActivity[todayKey]?.sessions ?? 0;

  const value: LearningContextValue = {
    user,
    authLoading,
    isGuest: !user,
    isOnline,
    syncStatus,
    profile,
    state,
    timezone,
    todayKey,
    todaySessions,
    toasts,
    inAppBrowserDetected,
    showInAppBrowserModal,
    setShowInAppBrowserModal,
    showAccountModal,
    setShowAccountModal,
    signInWithGoogle,
    signOutUser,
    getIdToken,
    addToast,
    dismissToast,
    updateDailyGoal,
    recordStudySession,
    updateLessonProgress,
    loadLessonNote,
    saveLessonNote,
    rateFlashcard,
    saveQuizAttempt,
    saveAiQuiz,
    flagAiQuestion,
    saveUploadedQuiz,
    deleteUploadedQuiz,
    saveLksMaterial,
    deleteLksMaterial,
    deleteAccountAndData,
  };

  return <LearningContext.Provider value={value}>{children}</LearningContext.Provider>;
}

export function useLearning(): LearningContextValue {
  const ctx = useContext(LearningContext);
  if (!ctx) {
    throw new Error('useLearning harus digunakan di dalam LearningProvider.');
  }
  return ctx;
}
