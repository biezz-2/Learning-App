import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Camera,
  Check,
  Copy,
  Database,
  ExternalLink,
  Globe,
  History,
  Loader2,
  Lock,
  MessageSquare,
  PanelLeft,
  Play,
  Plus,
  Send,
  ShieldCheck,
  Sparkles,
  Square,
  Trash2,
  X,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext.js';
import { CHAPTER_TO_SUBJECT_ID, SUBJECT_BY_ID, SUBJECTS_META } from '../config/examConfig.js';
import { CHAPTER_SUMMARIES_INDEX } from '../content/index.js';
import type {
  AiQuizRecord,
  Difficulty,
  Question,
  RagSourceCitation,
  TutorRole,
  WebSourceCitation,
} from '../types/learning.js';
import {
  createThreadId,
  deleteTutorThread,
  deriveThreadTitle,
  formatRelativeThreadTime,
  loadTutorThreads,
  saveTutorThreads,
  upsertTutorThread,
  type TutorChatThread,
  type TutorChatTurn,
} from '../lib/tutor-history.js';
import { MathText } from '../components/MathText.js';

export interface TutorIntent {
  tab: 'chat' | 'generate';
  sourceMode?: 'curriculum' | 'lks';
  lksMaterialId?: string;
  chapterId?: string;
  subjectId?: string;
  topicTag?: string;
  prompt?: string;
  similarToQuestionIds?: string[];
  nonce: number;
}

interface TutorPageProps {
  intent: TutorIntent | null;
  onConsumeIntent: () => void;
  onLaunchAiQuiz: (record: AiQuizRecord) => void;
  onOpenLksUpload: () => void;
}

const TUTOR_ROLE_OPTIONS: Array<{ id: TutorRole; label: string; shortLabel: string; desc: string }> = [
  { id: 'tutor', label: 'Tutor Konsep', shortLabel: 'Konsep', desc: 'Penjelasan runtut & analogi jelas' },
  { id: 'exam_coach', label: 'Pelatih PSAS & UTBK', shortLabel: 'Pelatih Ujian', desc: 'Trik cepat & jebakan soal' },
  { id: 'socratic', label: 'Diskusi Socratic', shortLabel: 'Socratic', desc: 'Pandu lewat pertanyaan pemantik' },
];

const ROLE_LABEL_MAP: Record<TutorRole, string> = {
  tutor: 'Tutor Konsep',
  exam_coach: 'Pelatih PSAS & UTBK',
  socratic: 'Diskusi Socratic',
};

function getHostnameLabel(uri: string): string {
  try {
    return new URL(uri).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
}

export function TutorPage({
  intent,
  onConsumeIntent,
  onLaunchAiQuiz,
  onOpenLksUpload,
}: TutorPageProps) {
  const { user, signInWithGoogle, getIdToken, saveAiQuiz, state, addToast } = useLearning();
  const uidKey = user?.uid || 'guest';

  const [activeTab, setActiveTab] = useState<'chat' | 'generate'>('chat');

  // Collapsible chat history toggle (open by default on desktop >= 1024px, closed on mobile)
  const [showHistory, setShowHistory] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth >= 1024;
  });
  const [confirmClearAll, setConfirmClearAll] = useState(false);

  // Persistent multi-thread chat history
  const [threads, setThreads] = useState<TutorChatThread[]>(() => loadTutorThreads(uidKey));
  const [activeThreadId, setActiveThreadId] = useState<string | null>(null);

  // Active workspace configuration
  const [chatSourceMode, setChatSourceMode] = useState<'curriculum' | 'lks'>('curriculum');
  const [chatChapterId, setChatChapterId] = useState<string>('');
  const [chatLksId, setChatLksId] = useState<string>('all');
  const [tutorRole, setTutorRole] = useState<TutorRole>('tutor');
  const [useGoogleSearch, setUseGoogleSearch] = useState<boolean>(false);
  const [turns, setTurns] = useState<TutorChatTurn[]>([]);
  const [inputText, setInputText] = useState('');
  const [streaming, setStreaming] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);
  const [copiedTurnId, setCopiedTurnId] = useState<string | null>(null);

  const abortRef = useRef<AbortController | null>(null);
  const chatBottomRef = useRef<HTMLDivElement | null>(null);
  const composerRef = useRef<HTMLTextAreaElement | null>(null);

  // Quiz generator state (Tab 2)
  const [genSubjectId, setGenSubjectId] = useState('mtkl');
  const [genChapterId, setGenChapterId] = useState('');
  const [genTopicTag, setGenTopicTag] = useState('');
  const [genDifficulty, setGenDifficulty] = useState<Difficulty>('sedang');
  const [genCount, setGenCount] = useState<3 | 4 | 5>(3);
  const [similarIds, setSimilarIds] = useState<string[]>([]);
  const [generating, setGenerating] = useState(false);
  const [genError, setGenError] = useState<string | null>(null);
  const [latestGenerated, setLatestGenerated] = useState<AiQuizRecord | null>(null);

  // Reload saved threads when user account changes
  useEffect(() => {
    const loaded = loadTutorThreads(uidKey);
    setThreads(loaded);
    setActiveThreadId(null);
    setTurns([]);
    setConfirmClearAll(false);
  }, [uidKey]);

  // Keep transcript scrolled smoothly during streaming
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: streaming ? 'auto' : 'smooth', block: 'nearest' });
  }, [turns, streaming]);

  // Handle incoming deep-link intents from StudyPage / QuizPage / HomePage
  useEffect(() => {
    if (!intent) return;
    setActiveTab(intent.tab);
    if (intent.tab === 'chat') {
      if (abortRef.current) abortRef.current.abort();
      setActiveThreadId(null);
      setTurns([]);
      setChatError(null);
      if (intent.sourceMode === 'lks') {
        setChatSourceMode('lks');
        setChatLksId(intent.lksMaterialId || 'all');
      } else if (intent.chapterId) {
        setChatSourceMode('curriculum');
        setChatChapterId(intent.chapterId);
      }
      if (intent.prompt) setInputText(intent.prompt);
    } else {
      const resolvedSubj =
        intent.subjectId ||
        (intent.chapterId ? CHAPTER_TO_SUBJECT_ID[intent.chapterId] : undefined) ||
        'mtkl';
      setGenSubjectId(resolvedSubj);
      setGenChapterId(intent.chapterId || '');
      setGenTopicTag(intent.topicTag || '');
      setSimilarIds(intent.similarToQuestionIds || []);
    }
    onConsumeIntent();
  }, [intent, onConsumeIntent]);

  const genChapters = useMemo(
    () => CHAPTER_SUMMARIES_INDEX.filter((c) => c.subjectId === genSubjectId),
    [genSubjectId]
  );

  const selectedChatChapter = useMemo(
    () => CHAPTER_SUMMARIES_INDEX.find((c) => c.id === chatChapterId) ?? null,
    [chatChapterId]
  );

  const selectedLksMaterials = useMemo(() => {
    if (chatLksId === 'all') return state.lksMaterials;
    const found = state.lksMaterials.find((m) => m.materialId === chatLksId);
    return found ? [found] : state.lksMaterials;
  }, [chatLksId, state.lksMaterials]);

  const persistActiveThread = (
    threadId: string,
    updatedTurns: TutorChatTurn[],
    meta: {
      sourceMode: 'curriculum' | 'lks';
      chapterId: string;
      lksId: string;
      tutorRole: TutorRole;
      useGoogleSearch: boolean;
    }
  ) => {
    const firstUser = updatedTurns.find((t) => t.role === 'user')?.text ?? '';
    const now = Date.now();
    setThreads((prev) => {
      const existing = prev.find((t) => t.id === threadId);
      const nextThread: TutorChatThread = {
        id: threadId,
        title: existing?.title || deriveThreadTitle(firstUser),
        sourceMode: meta.sourceMode,
        chapterId: meta.chapterId,
        lksId: meta.lksId,
        tutorRole: meta.tutorRole,
        useGoogleSearch: meta.useGoogleSearch,
        createdAt: existing?.createdAt ?? now,
        updatedAt: now,
        turns: updatedTurns,
      };
      const updatedList = upsertTutorThread(prev, nextThread);
      saveTutorThreads(uidKey, updatedList);
      return updatedList;
    });
  };

  const handleStartNewChat = () => {
    if (abortRef.current) abortRef.current.abort();
    setActiveThreadId(null);
    setTurns([]);
    setChatError(null);
    setConfirmClearAll(false);
    composerRef.current?.focus();
  };

  const handleSelectThread = (thread: TutorChatThread) => {
    if (abortRef.current) abortRef.current.abort();
    setActiveThreadId(thread.id);
    setChatSourceMode(thread.sourceMode);
    setChatChapterId(thread.chapterId);
    setChatLksId(thread.lksId || 'all');
    setTutorRole(thread.tutorRole || 'tutor');
    setUseGoogleSearch(Boolean(thread.useGoogleSearch));
    setTurns(thread.turns);
    setChatError(null);
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setShowHistory(false);
    }
  };

  const handleDeleteThread = (threadId: string) => {
    setThreads((prev) => {
      const next = deleteTutorThread(prev, threadId);
      saveTutorThreads(uidKey, next);
      return next;
    });
    if (activeThreadId === threadId) {
      setActiveThreadId(null);
      setTurns([]);
    }
  };

  const handleClearAllThreads = () => {
    setThreads([]);
    saveTutorThreads(uidKey, []);
    setActiveThreadId(null);
    setTurns([]);
    setConfirmClearAll(false);
    addToast('Semua histori obrolan Tutor AI telah dibersihkan.', 'info');
  };

  const handleCopyReply = async (turn: TutorChatTurn) => {
    try {
      await navigator.clipboard.writeText(turn.text);
      setCopiedTurnId(turn.id);
      setTimeout(() => {
        setCopiedTurnId((curr) => (curr === turn.id ? null : curr));
      }, 1800);
    } catch {
      addToast('Gagal menyalin teks ke clipboard.', 'danger');
    }
  };

  const sendChatMessage = async (
    customText?: string,
    overrides?: { useGoogleSearch?: boolean }
  ) => {
    const text = (customText ?? inputText).trim();
    if (!text || streaming || !user) return;

    const effectiveSearch =
      overrides?.useGoogleSearch !== undefined ? overrides.useGoogleSearch : useGoogleSearch;
    if (overrides?.useGoogleSearch !== undefined && overrides.useGoogleSearch !== useGoogleSearch) {
      setUseGoogleSearch(overrides.useGoogleSearch);
    }

    const isLksMode = chatSourceMode === 'lks';
    const ragChunksPayload = isLksMode
      ? selectedLksMaterials
          .flatMap((m) =>
            m.chunks.map((c) => ({
              id: c.id,
              materialId: m.materialId,
              materialTitle: m.title,
              pageLabel: c.pageLabel,
              heading: c.heading,
              text: c.text,
              embedding: c.embedding,
            }))
          )
          .slice(0, 80)
      : [];

    if (isLksMode && ragChunksPayload.length === 0) {
      setChatError(
        'Belum ada materi foto LKS yang diunggah. Unggah foto LKS terlebih dahulu di menu Materi LKS Saya.'
      );
      return;
    }

    setChatError(null);
    const idToken = await getIdToken();
    if (!idToken) {
      setChatError('Sesi Google belum siap. Silakan masuk ulang.');
      return;
    }

    const resolvedThreadId = activeThreadId ?? createThreadId();
    if (!activeThreadId) {
      setActiveThreadId(resolvedThreadId);
    }

    const now = Date.now();
    const userTurn: TutorChatTurn = { id: `u_${now}`, role: 'user', text, createdAt: now };
    const assistantId = `m_${now + 1}`;
    const historyPayload = turns
      .filter((t) => t.text.trim().length > 0)
      .slice(-16)
      .map((t) => ({ role: t.role, text: t.text }));

    const initialAssistantTurn: TutorChatTurn = {
      id: assistantId,
      role: 'model',
      text: '',
      createdAt: now + 1,
      searchGrounded: !isLksMode && effectiveSearch,
    };

    const nextTurns = [...turns, userTurn, initialAssistantTurn];
    setTurns(nextTurns);
    setInputText('');
    setStreaming(true);

    const threadMeta = {
      sourceMode: chatSourceMode,
      chapterId: chatChapterId,
      lksId: chatLksId,
      tutorRole,
      useGoogleSearch: !isLksMode && effectiveSearch,
    };
    persistActiveThread(resolvedThreadId, [...turns, userTurn], threadMeta);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const endpoint = isLksMode ? '/api/lks/rag-chat' : '/api/tutor/chat';
      const requestBody = isLksMode
        ? {
            message: text,
            chunks: ragChunksPayload,
            history: historyPayload.slice(-8),
          }
        : {
            message: text,
            chapterId: chatChapterId || undefined,
            tutorRole,
            useGoogleSearch: effectiveSearch,
            history: historyPayload,
          };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify(requestBody),
        signal: controller.signal,
      });

      if (!res.ok) {
        const errBody = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(errBody.error || 'Tutor AI sedang sibuk. Coba lagi sebentar.');
      }

      const reader = res.body?.getReader();
      if (!reader) throw new Error('Stream respons tidak tersedia.');

      const decoder = new TextDecoder();
      let buffer = '';
      let accumulated = '';
      let citedSources: RagSourceCitation[] | undefined;
      let webSources: WebSourceCitation[] | undefined;
      let webQueries: string[] | undefined;
      let confirmedSearchGrounded = !isLksMode && effectiveSearch;

      const processFrame = (frame: string) => {
        const lines = frame.split(/\r?\n/);
        let eventType = 'message';
        let dataRaw = '';
        for (const line of lines) {
          if (line.startsWith('event:')) eventType = line.slice(6).trim();
          if (line.startsWith('data:')) dataRaw += line.slice(5).trim();
        }
        if (!dataRaw) return;
        const payload = JSON.parse(dataRaw) as {
          text?: string;
          error?: string;
          searchGrounded?: boolean;
          sources?: RagSourceCitation[] | WebSourceCitation[];
          queries?: string[];
        };

        if (eventType === 'meta') {
          if (typeof payload.searchGrounded === 'boolean') {
            confirmedSearchGrounded = payload.searchGrounded;
            setTurns((prev) =>
              prev.map((t) =>
                t.id === assistantId ? { ...t, searchGrounded: confirmedSearchGrounded } : t
              )
            );
          }
        } else if (eventType === 'sources' && Array.isArray(payload.sources)) {
          citedSources = payload.sources as RagSourceCitation[];
          setTurns((prev) =>
            prev.map((t) => (t.id === assistantId ? { ...t, sources: citedSources } : t))
          );
        } else if (eventType === 'web_sources') {
          if (Array.isArray(payload.sources)) {
            webSources = payload.sources as WebSourceCitation[];
          }
          if (Array.isArray(payload.queries)) {
            webQueries = payload.queries;
          }
          confirmedSearchGrounded = true;
          setTurns((prev) =>
            prev.map((t) =>
              t.id === assistantId
                ? { ...t, webSources, webQueries, searchGrounded: true }
                : t
            )
          );
        } else if (eventType === 'delta' && payload.text) {
          accumulated += payload.text;
          setTurns((prev) =>
            prev.map((t) =>
              t.id === assistantId
                ? {
                    ...t,
                    text: accumulated,
                    sources: citedSources,
                    webSources,
                    webQueries,
                    searchGrounded: confirmedSearchGrounded,
                  }
                : t
            )
          );
        } else if (eventType === 'error') {
          throw new Error(payload.error || 'Respons Tutor terputus.');
        }
      };

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const frames = buffer.split(/\r?\n\r?\n/);
        buffer = frames.pop() ?? '';

        for (const frame of frames) {
          if (frame.trim()) processFrame(frame);
        }
      }

      if (buffer.trim()) {
        processFrame(buffer);
      }

      const finalizedAssistant: TutorChatTurn = {
        id: assistantId,
        role: 'model',
        text: accumulated || 'Maaf, Tutor AI tidak menghasilkan jawaban. Coba tanyakan kembali.',
        createdAt: Date.now(),
        sources: citedSources,
        webSources,
        webQueries,
        searchGrounded: confirmedSearchGrounded,
      };

      setTurns((prev) => {
        const finalized = prev.map((t) => (t.id === assistantId ? finalizedAssistant : t));
        persistActiveThread(resolvedThreadId, finalized, threadMeta);
        return finalized;
      });
    } catch (err) {
      if ((err as Error).name === 'AbortError') {
        setTurns((prev) => {
          const cleaned = prev.filter((t) => t.id !== assistantId || t.text.trim().length > 0);
          persistActiveThread(resolvedThreadId, cleaned, threadMeta);
          return cleaned;
        });
      } else {
        const msg = err instanceof Error ? err.message : 'Gagal menghubungi Tutor AI.';
        setChatError(msg);
        setTurns((prev) => {
          const cleaned = prev.filter((t) => t.id !== assistantId || t.text.trim().length > 0);
          persistActiveThread(resolvedThreadId, cleaned, threadMeta);
          return cleaned;
        });
      }
    } finally {
      setStreaming(false);
      abortRef.current = null;
    }
  };

  const handleGenerateQuiz = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || generating) return;

    setGenError(null);
    setGenerating(true);
    try {
      const idToken = await getIdToken();
      if (!idToken) throw new Error('Sesi Google tidak ditemukan. Silakan masuk ulang.');

      const res = await fetch('/api/tutor/generate-quiz', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
          subjectId: genSubjectId,
          chapterId: genChapterId || undefined,
          topicTag: genTopicTag.trim() || undefined,
          difficulty: genDifficulty,
          count: genCount,
          similarToQuestionIds: similarIds.length > 0 ? similarIds : undefined,
        }),
      });

      const body = (await res.json().catch(() => ({}))) as {
        quizId?: string;
        subjectId?: string;
        chapterId?: string;
        difficulty?: Difficulty;
        questions?: Question[];
        verified?: boolean;
        error?: string;
      };

      if (!res.ok || !body.quizId || !Array.isArray(body.questions)) {
        throw new Error(body.error || 'Gagal menyusun soal latihan AI. Silakan coba lagi.');
      }

      const now = Date.now();
      const record: AiQuizRecord = {
        quizId: body.quizId,
        subjectId: body.subjectId || genSubjectId,
        chapterId: body.chapterId || genChapterId || '',
        difficulty: body.difficulty || genDifficulty,
        questions: body.questions,
        flaggedQuestionIds: [],
        createdAt: now,
        expireAt: now + 90 * 24 * 60 * 60 * 1000,
      };

      await saveAiQuiz(record);
      setLatestGenerated(record);
      setSimilarIds([]);
      addToast(
        `${record.questions.length} soal latihan AI siap dikerjakan${body.verified ? ' (terverifikasi otomatis)' : ''}!`,
        'success'
      );
    } catch (err) {
      setGenError(err instanceof Error ? err.message : 'Gagal membuat soal latihan AI.');
    } finally {
      setGenerating(false);
    }
  };

  const getThreadContextLabel = (thread: TutorChatThread): string => {
    if (thread.sourceMode === 'lks') return 'RAG LKS';
    if (thread.chapterId) {
      const ch = CHAPTER_SUMMARIES_INDEX.find((c) => c.id === thread.chapterId);
      const subj = ch ? SUBJECT_BY_ID[ch.subjectId] : null;
      return subj?.shortName || ch?.title || 'Kurikulum';
    }
    return thread.useGoogleSearch ? 'Google Search' : 'Umum';
  };

  const starterPrompts = useMemo(() => {
    if (chatSourceMode === 'lks') {
      return [
        {
          label: 'Ringkas poin paling penting dan rumus utama dari LKS yang saya unggah.',
          tag: 'Ringkasan RAG',
          enableSearch: false,
        },
        {
          label: 'Jelaskan konsep paling sulit di halaman LKS ini dengan analogi sederhana.',
          tag: 'Bedah Konsep',
          enableSearch: false,
        },
        {
          label: 'Bagian mana dari materi LKS ini yang paling sering jadi jebakan saat PSAS?',
          tag: 'Prediksi Ujian',
          enableSearch: false,
        },
        {
          label: 'Buat 1 contoh soal latihan baru yang mirip dengan isi LKS ini, beri petunjuk dulu.',
          tag: 'Latihan Terpandu',
          enableSearch: false,
        },
      ];
    }

    return [
      {
        label: selectedChatChapter
          ? `Jelaskan inti konsep dan rumus kunci di bab ${selectedChatChapter.title} beserta 1 contoh.`
          : 'Jelaskan Teori Sistem Dunia Immanuel Wallerstein (Inti, Semi-Periferi, Periferi) untuk PSAS Sosiologi XII.',
        tag: selectedChatChapter ? 'Ringkasan Bab' : 'PSAS Sosiologi',
        enableSearch: false,
      },
      {
        label: 'Bagaimana cara cepat menentukan garis singgung elips $7x^2 + 4y^2 = 56$ yang sejajar garis $x + 2y + 4 = 0$?',
        tag: 'PSAS Matlan',
        enableSearch: false,
      },
      {
        label: 'Cari info terbaru situs resmi dan jadwal pendaftaran SNPMB UTBK-SNBT Indonesia.',
        tag: 'Google Search',
        enableSearch: true,
      },
      {
        label: 'Beri 1 soal latihan sedang tentang limit trigonometri lengkap dengan petunjuk awal dulu.',
        tag: 'Latihan Bertahap',
        enableSearch: false,
      },
    ];
  }, [chatSourceMode, selectedChatChapter]);

  // Reusable History List Content (used in desktop rail & mobile drawer)
  const renderHistoryContent = (onCloseMobile?: () => void) => (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] px-4 py-3.5">
        <div className="flex items-center gap-2">
          <History className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
          <h2 className="font-display text-base font-semibold text-[var(--foreground)]">
            Histori Obrolan
          </h2>
        </div>
        <button
          type="button"
          onClick={() => {
            if (onCloseMobile) onCloseMobile();
            else setShowHistory(false);
          }}
          aria-label="Tutup panel histori"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="border-b border-[var(--border)] p-3">
        <button
          type="button"
          onClick={() => {
            handleStartNewChat();
            if (onCloseMobile) onCloseMobile();
          }}
          className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--background)] px-3 text-xs font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
        >
          <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Obrolan Baru
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-2 py-2">
        {threads.length === 0 ? (
          <div className="px-3 py-8 text-center">
            <MessageSquare className="mx-auto h-6 w-6 text-[var(--muted)]/50" aria-hidden="true" />
            <p className="mt-2 text-xs font-medium text-[var(--foreground)]">
              Belum ada histori tersimpan
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-[var(--muted)]">
              Setiap obrolan dengan Tutor AI akan tersimpan otomatis di sini agar mudah dibuka kembali.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-[var(--border)]/70">
            {threads.map((thread) => {
              const isActive = thread.id === activeThreadId;
              const msgCount = thread.turns.length;
              return (
                <li key={thread.id} className="py-1">
                  <div
                    className={`group flex items-start gap-1 rounded-xl transition-colors ${
                      isActive
                        ? 'bg-[var(--surface)] text-[var(--foreground)]'
                        : 'hover:bg-[var(--surface)]/65'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleSelectThread(thread)}
                      className="min-w-0 flex-1 px-2.5 py-2.5 text-left"
                    >
                      <p
                        className={`truncate text-xs leading-snug ${
                          isActive
                            ? 'font-semibold text-[var(--primary)]'
                            : 'font-medium text-[var(--foreground)]'
                        }`}
                      >
                        {thread.title}
                      </p>
                      <p className="mt-1 truncate text-[11px] text-[var(--muted)]">
                        {getThreadContextLabel(thread)} ·{' '}
                        {thread.useGoogleSearch ? 'Web · ' : ''}
                        <span className="font-mono">{msgCount}</span> pesan ·{' '}
                        {formatRelativeThreadTime(thread.updatedAt)}
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteThread(thread.id);
                      }}
                      aria-label={`Hapus obrolan ${thread.title}`}
                      className="mt-2 mr-1.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[var(--muted)] opacity-70 transition-opacity hover:bg-red-50 hover:text-[var(--danger)] sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {threads.length > 0 && (
        <div className="border-t border-[var(--border)] px-3 py-2.5">
          {confirmClearAll ? (
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="text-[var(--danger)] font-medium">Hapus semua?</span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleClearAllThreads}
                  className="rounded-lg bg-[var(--danger)] px-2.5 py-1.5 text-[11px] font-semibold text-white"
                >
                  Ya, Hapus
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClearAll(false)}
                  className="rounded-lg border border-[var(--border)] px-2.5 py-1.5 text-[11px] font-medium text-[var(--muted)]"
                >
                  Batal
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmClearAll(true)}
              className="inline-flex min-h-[36px] w-full items-center justify-center gap-1.5 rounded-lg text-xs font-medium text-[var(--muted)] hover:bg-red-50/70 hover:text-[var(--danger)]"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              Bersihkan Semua Histori
            </button>
          )}
        </div>
      )}
    </div>
  );

  // Guest Gate with clean editorial preview
  if (!user) {
    return (
      <div className="mx-auto max-w-3xl space-y-5 pb-6 sm:space-y-6 sm:pb-12">
        <header className="border-b border-[var(--border)] pb-4 sm:pb-5">
          <h1 className="font-display text-2xl font-semibold text-[var(--foreground)] sm:text-3xl">
            Tutor AI &amp; Generator Soal Latihan
          </h1>
          <p className="mt-1.5 text-sm text-[var(--muted)]">
            Pendamping belajar interaktif dengan streaming cepat, histori obrolan tersimpan, RAG foto LKS, dan dukungan Google Search.
          </p>
        </header>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[var(--primary)] uppercase">
            <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Memerlukan Akun Google</span>
          </div>
          <h2 className="mt-2 font-display text-xl font-semibold text-[var(--foreground)] sm:text-2xl">
            Masuk dengan Google untuk mengaktifkan Tutor AI
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
            Untuk menjaga kualitas layanan, melindungi kuota bersama, dan menyimpan histori belajar serta paket soal latihan AI ke akunmu, fitur Tutor AI aktif setelah kamu masuk dengan akun Google.
          </p>

          <div className="mt-5 grid gap-3.5 sm:grid-cols-2 sm:gap-4">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
              <p className="text-sm font-semibold text-[var(--foreground)]">
                1. Tanya Konsep, RAG LKS &amp; Google Search
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">
                Diskusi rumus &amp; soal dengan notasi KaTeX, pencarian referensi web terverifikasi, serta panel histori obrolan yang bisa dibuka-tutup kapan saja.
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
              <p className="text-sm font-semibold text-[var(--foreground)]">
                2. Buat Soal Latihan Serupa
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">
                Hasilkan 3–5 soal pilihan ganda baru sesuai bab PSAS/UTBK, topik lemah, dan tingkat kesulitan (Mudah, Sedang, HOTS) lengkap dengan verifikasi kunci STEM.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => void signInWithGoogle()}
            className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-5 text-sm font-semibold text-white hover:bg-[var(--primary-hover)] sm:w-auto"
          >
            <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
            Masuk dengan Google Sekarang
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`mx-auto space-y-5 pb-6 sm:pb-10 ${
        activeTab === 'chat' ? 'max-w-6xl' : 'max-w-4xl'
      }`}
    >
      {/* Editorial Workspace Header */}
      <header className="border-b border-[var(--border)] pb-0">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-2xl font-semibold text-[var(--foreground)] sm:text-3xl">
              Tutor AI Learning Web
            </h1>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Diskusikan konsep PSAS &amp; UTBK secara live streaming, telusuri foto LKS, atau verifikasi info terkini lewat Google Search.
            </p>
          </div>

          {/* Top Right Chat Controls: Toggle Histori + Obrolan Baru */}
          {activeTab === 'chat' && (
            <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:items-center">
              <button
                type="button"
                role="switch"
                aria-checked={showHistory}
                onClick={() => setShowHistory((v) => !v)}
                className={`inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-xl border px-3 text-xs font-semibold whitespace-nowrap transition-colors ${
                  showHistory
                    ? 'border-[var(--primary)] bg-[var(--card)] text-[var(--primary)]'
                    : 'border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] hover:border-[var(--border-strong)]'
                }`}
              >
                <PanelLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  Histori{threads.length > 0 ? ` (${threads.length})` : ''}
                </span>
                <span
                  aria-hidden="true"
                  className={`relative inline-flex h-4 w-7 items-center rounded-full transition-colors ${
                    showHistory ? 'bg-[var(--primary)]' : 'bg-stone-300'
                  }`}
                >
                  <span
                    className={`inline-block h-3 w-3 rounded-full bg-white transition-transform ${
                      showHistory ? 'translate-x-3.5' : 'translate-x-0.5'
                    }`}
                  />
                </span>
              </button>

              <button
                type="button"
                onClick={handleStartNewChat}
                className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--card)] px-3.5 text-xs font-semibold whitespace-nowrap text-[var(--foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
              >
                <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Obrolan Baru</span>
              </button>
            </div>
          )}
        </div>

        {/* Mode Tabs */}
        <div className="mt-4 grid grid-cols-2 gap-2 text-xs sm:flex sm:gap-6 sm:text-sm">
          <button
            type="button"
            onClick={() => setActiveTab('chat')}
            className={`inline-flex min-h-[44px] items-center justify-center gap-2 border-b-2 px-1 font-medium whitespace-nowrap sm:justify-start ${
              activeTab === 'chat'
                ? 'border-[var(--primary)] text-[var(--primary)]'
                : 'border-transparent text-[var(--muted)] hover:text-[var(--foreground)]'
            }`}
          >
            <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
            Tanya Konsep
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('generate')}
            className={`inline-flex min-h-[44px] items-center justify-center gap-2 border-b-2 px-1 font-medium whitespace-nowrap sm:justify-start ${
              activeTab === 'generate'
                ? 'border-[var(--primary)] text-[var(--primary)]'
                : 'border-transparent text-[var(--muted)] hover:text-[var(--foreground)]'
            }`}
          >
            <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
            Buat Soal Latihan
          </button>
        </div>
      </header>

      {/* ==================================================
          TAB 1: TANYA KONSEP (TWO-COLUMN EDITORIAL WORKSPACE)
         ================================================== */}
      {activeTab === 'chat' && (
        <section className="relative flex flex-col gap-4 lg:flex-row lg:items-stretch">
          {/* Desktop Collapsible Chat History Rail */}
          {showHistory && (
            <aside
              aria-label="Histori Obrolan Tutor AI"
              className="hidden overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] lg:flex lg:max-h-[720px] lg:w-72 lg:shrink-0 lg:flex-col"
            >
              {renderHistoryContent()}
            </aside>
          )}

          {/* Mobile/Tablet Slide-Over Chat History Drawer */}
          {showHistory && (
            <div
              className="fixed inset-0 z-50 flex lg:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Histori Obrolan Tutor AI"
            >
              <button
                type="button"
                aria-label="Tutup histori"
                onClick={() => setShowHistory(false)}
                className="fixed inset-0 bg-black/35 backdrop-blur-[1px]"
              />
              <div className="relative z-10 flex h-full w-[85vw] max-w-xs flex-col bg-[var(--card)] shadow-xl">
                {renderHistoryContent(() => setShowHistory(false))}
              </div>
            </div>
          )}

          {/* Main Editorial Chat Card */}
          <div className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)]">
            {/* Compact Top Workspace Toolbar */}
            <div className="border-b border-[var(--border)] bg-[var(--surface)]/55 px-3.5 py-3 sm:px-5">
              {/* Row 1: Knowledge Source Switch + Google Search Toggle */}
              <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="grid w-full grid-cols-2 rounded-xl border border-[var(--border)] bg-[var(--background)] p-0.5 sm:inline-flex sm:w-auto">
                    <button
                      type="button"
                      onClick={() => setChatSourceMode('curriculum')}
                      className={`inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg px-3 text-xs font-semibold whitespace-nowrap transition-colors ${
                        chatSourceMode === 'curriculum'
                          ? 'bg-[var(--card)] text-[var(--primary)] shadow-xs'
                          : 'text-[var(--muted)] hover:text-[var(--foreground)]'
                      }`}
                    >
                      <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      Bab Kurikulum
                    </button>
                    <button
                      type="button"
                      onClick={() => setChatSourceMode('lks')}
                      className={`inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg px-3 text-xs font-semibold whitespace-nowrap transition-colors ${
                        chatSourceMode === 'lks'
                          ? 'bg-[var(--card)] text-[var(--primary)] shadow-xs'
                          : 'text-[var(--muted)] hover:text-[var(--foreground)]'
                      }`}
                    >
                      <Database className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>
                        LKS (RAG)
                        {state.lksMaterials.length > 0 && (
                          <span className="ml-1 font-mono text-[11px]">({state.lksMaterials.length})</span>
                        )}
                      </span>
                    </button>
                  </div>

                  {chatSourceMode === 'lks' && (
                    <button
                      type="button"
                      onClick={onOpenLksUpload}
                      className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[var(--primary)] hover:underline"
                    >
                      <Camera className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      Upload Foto LKS
                    </button>
                  )}
                </div>

                {/* Tactile Google Search Grounding Switch */}
                {chatSourceMode === 'curriculum' && (
                  <button
                    type="button"
                    role="switch"
                    aria-checked={useGoogleSearch}
                    onClick={() => setUseGoogleSearch((v) => !v)}
                    className={`inline-flex min-h-[38px] w-full shrink-0 items-center justify-between gap-2 rounded-xl border px-3 text-xs font-semibold whitespace-nowrap transition-colors sm:w-auto sm:justify-start ${
                      useGoogleSearch
                        ? 'border-emerald-700/40 bg-emerald-50/90 text-emerald-900'
                        : 'border-[var(--border)] bg-[var(--card)] text-[var(--muted)] hover:text-[var(--foreground)]'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <Globe
                        className={`h-3.5 w-3.5 shrink-0 ${
                          useGoogleSearch ? 'text-emerald-700' : 'text-[var(--muted)]'
                        }`}
                        aria-hidden="true"
                      />
                      <span>Google Search: {useGoogleSearch ? 'Aktif' : 'Nonaktif'}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`relative inline-flex h-4 w-7 items-center rounded-full transition-colors ${
                        useGoogleSearch ? 'bg-emerald-700' : 'bg-stone-300'
                      }`}
                    >
                      <span
                        className={`inline-block h-3 w-3 rounded-full bg-white transition-transform ${
                          useGoogleSearch ? 'translate-x-3.5' : 'translate-x-0.5'
                        }`}
                      />
                    </span>
                  </button>
                )}
              </div>

              {/* Row 2: Context Selector + Persona Segmented Control */}
              <div className="mt-2.5 flex flex-col gap-2 lg:flex-row lg:items-center">
                {chatSourceMode === 'curriculum' ? (
                  <select
                    id="tutor-chapter-ctx"
                    aria-label="Pilih Konteks Bab Kurikulum"
                    value={chatChapterId}
                    onChange={(e) => setChatChapterId(e.target.value)}
                    className="min-h-[40px] w-full min-w-0 flex-1 rounded-xl border border-[var(--border)] bg-[var(--card)] px-3 text-xs font-medium text-[var(--foreground)] sm:text-sm"
                  >
                    <option value="">Umum (Semua Mapel PSAS XII, SMA &amp; UTBK)</option>
                    {SUBJECTS_META.map((subj) => (
                      <optgroup key={subj.id} label={subj.name}>
                        {CHAPTER_SUMMARIES_INDEX.filter((c) => c.subjectId === subj.id).map((ch) => (
                          <option key={ch.id} value={ch.id}>
                            {ch.title}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                ) : state.lksMaterials.length === 0 ? (
                  <div className="flex flex-1 flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50/80 px-3.5 py-2 text-xs text-[var(--foreground)]">
                    <span>Belum ada foto LKS terindeks. Unggah foto LKS dulu agar mode RAG aktif.</span>
                    <button
                      type="button"
                      onClick={onOpenLksUpload}
                      className="font-semibold text-[var(--primary)] underline"
                    >
                      Unggah Foto LKS
                    </button>
                  </div>
                ) : (
                  <select
                    id="tutor-lks-ctx"
                    aria-label="Pilih Materi LKS"
                    value={chatLksId}
                    onChange={(e) => setChatLksId(e.target.value)}
                    className="min-h-[40px] w-full min-w-0 flex-1 rounded-xl border border-[var(--border)] bg-[var(--card)] px-3 text-xs font-medium text-[var(--foreground)] sm:text-sm"
                  >
                    <option value="all">
                      Semua Materi LKS Saya ({state.lksMaterials.length} dokumen)
                    </option>
                    {state.lksMaterials.map((m) => (
                      <option key={m.materialId} value={m.materialId}>
                        {m.title} ({m.chunks.length} potongan RAG)
                      </option>
                    ))}
                  </select>
                )}

                {chatSourceMode === 'curriculum' && (
                  <div
                    className="grid w-full grid-cols-3 rounded-xl border border-[var(--border)] bg-[var(--card)] p-0.5 sm:flex sm:w-auto sm:shrink-0"
                    role="group"
                    aria-label="Gaya bimbingan Tutor AI"
                  >
                    {TUTOR_ROLE_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setTutorRole(opt.id)}
                        title={opt.desc}
                        className={`min-h-[34px] rounded-lg px-2 text-center text-[11px] font-medium whitespace-nowrap transition-colors sm:px-2.5 sm:text-xs ${
                          tutorRole === opt.id
                            ? 'bg-[var(--surface)] font-semibold text-[var(--primary)]'
                            : 'text-[var(--muted)] hover:text-[var(--foreground)]'
                        }`}
                      >
                        <span className="sm:hidden">{opt.shortLabel}</span>
                        <span className="hidden sm:inline">{opt.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Spacious Chat Transcript Canvas */}
            <div className="min-h-[340px] max-h-[56dvh] flex-1 space-y-5 overflow-y-auto bg-[var(--card)] px-3.5 py-5 sm:min-h-[430px] sm:max-h-[540px] sm:px-6">
              {turns.length === 0 ? (
                <div className="mx-auto flex h-full min-h-[280px] max-w-2xl flex-col items-center justify-center text-center">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--primary)]">
                    {chatSourceMode === 'lks' ? (
                      <Database className="h-5 w-5" aria-hidden="true" />
                    ) : useGoogleSearch ? (
                      <Globe className="h-5 w-5 text-emerald-700" aria-hidden="true" />
                    ) : (
                      <BookOpen className="h-5 w-5" aria-hidden="true" />
                    )}
                  </div>
                  <h2 className="mt-3.5 font-display text-lg font-semibold text-[var(--foreground)] sm:text-xl">
                    {chatSourceMode === 'lks'
                      ? selectedLksMaterials.length === 1
                        ? `Mode RAG Aktif: ${selectedLksMaterials[0]!.title}`
                        : 'Tanya Jawab Berbasis Foto LKS Saya (RAG)'
                      : selectedChatChapter
                        ? `Siap membahas ${selectedChatChapter.title}`
                        : 'Apa yang ingin kamu bedah hari ini?'}
                  </h2>
                  <p className="mt-1.5 max-w-lg text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
                    {chatSourceMode === 'lks'
                      ? 'Tutor AI menelusuri potongan halaman LKS unggahanmu lewat indeks vektor RAG lalu menjawab lengkap dengan rujukan halamannya.'
                      : useGoogleSearch
                        ? 'Mode Google Search aktif — ajukan pertanyaan info terkini (jadwal SNPMB/UTBK, berita kasus Sosiologi, atau data mutakhir) lengkap dengan sumber tautan web.'
                        : 'Tulis pertanyaan konsep, tempel soal PSAS/UTBK untuk petunjuk bertahap, atau aktifkan Google Search di kanan atas untuk riset web langsung.'}
                  </p>

                  <div className="mt-5 grid w-full gap-2.5 text-left sm:grid-cols-2">
                    {starterPrompts.map((item, idx) => (
                      <button
                        key={idx}
                        type="button"
                        disabled={chatSourceMode === 'lks' && state.lksMaterials.length === 0}
                        onClick={() =>
                          void sendChatMessage(
                            item.label,
                            item.enableSearch ? { useGoogleSearch: true } : undefined
                          )
                        }
                        className="group flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--background)] px-3.5 py-3 text-left transition-colors hover:border-[var(--primary)] disabled:opacity-50"
                      >
                        <span className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-[var(--muted)] uppercase group-hover:text-[var(--primary)]">
                          {item.enableSearch && (
                            <Globe className="h-3 w-3 text-emerald-700" aria-hidden="true" />
                          )}
                          {item.tag}
                        </span>
                        <span className="mt-1 text-xs leading-relaxed text-[var(--foreground)]">
                          {item.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                turns.map((turn, idx) => {
                  const isLastAssistant =
                    turn.role === 'model' && idx === turns.length - 1;
                  const isCurrentlyStreaming = streaming && isLastAssistant;

                  if (turn.role === 'user') {
                    return (
                      <div key={turn.id} className="flex justify-end">
                        <div className="min-w-0 max-w-[90%] rounded-2xl rounded-tr-sm bg-[var(--primary)] px-4 py-3 text-sm leading-relaxed text-white sm:max-w-[78%]">
                          <p className="whitespace-pre-wrap break-words">{turn.text}</p>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div key={turn.id} className="flex justify-start">
                      <article className="min-w-0 w-full max-w-[96%] rounded-2xl rounded-tl-sm border border-[var(--border)] bg-[var(--background)] px-4 py-3.5 text-sm leading-relaxed text-[var(--foreground)] sm:max-w-[90%] sm:px-5 sm:py-4">
                        {/* Editorial Speaker Header */}
                        <div className="mb-2.5 flex items-center justify-between gap-2 border-b border-[var(--border)]/70 pb-2">
                          <div className="flex min-w-0 items-center gap-1.5 text-xs">
                            <span className="font-semibold text-[var(--foreground)]">Tutor AI</span>
                            <span className="text-[var(--muted)]" aria-hidden="true">
                              ·
                            </span>
                            {chatSourceMode === 'lks' || (turn.sources && turn.sources.length > 0) ? (
                              <span className="inline-flex items-center gap-1 truncate font-medium text-[var(--primary)]">
                                <Database className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                RAG LKS
                              </span>
                            ) : turn.searchGrounded || (turn.webSources && turn.webSources.length > 0) ? (
                              <span className="inline-flex items-center gap-1 truncate font-medium text-emerald-800">
                                <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                Google Search
                              </span>
                            ) : (
                              <span className="truncate text-[var(--muted)]">
                                {ROLE_LABEL_MAP[tutorRole]}
                              </span>
                            )}
                          </div>

                          {turn.text && !isCurrentlyStreaming && (
                            <button
                              type="button"
                              onClick={() => void handleCopyReply(turn)}
                              className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--card)] px-2.5 py-1 text-[11px] font-medium text-[var(--muted)] hover:border-[var(--border-strong)] hover:text-[var(--foreground)]"
                            >
                              {copiedTurnId === turn.id ? (
                                <>
                                  <Check className="h-3 w-3 text-[var(--success)]" aria-hidden="true" />
                                  Tersalin
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3 w-3" aria-hidden="true" />
                                  Salin
                                </>
                              )}
                            </button>
                          )}
                        </div>

                        {/* Response Body */}
                        {turn.text ? (
                          <div className="min-w-0">
                            <MathText content={turn.text} />
                            {isCurrentlyStreaming && (
                              <span
                                className="tutor-stream-caret"
                                aria-label="Sedang mengetik jawaban"
                              />
                            )}
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 py-1 text-xs text-[var(--muted)]">
                            <Loader2 className="h-3.5 w-3.5 animate-spin text-[var(--primary)]" aria-hidden="true" />
                            <span>
                              {chatSourceMode === 'lks'
                                ? 'Menelusuri potongan LKS relevan (RAG) & menyusun jawaban...'
                                : turn.searchGrounded
                                  ? 'Mencari referensi terkini via Google Search & menyusun jawaban...'
                                  : 'Tutor sedang menyusun penjelasan...'}
                            </span>
                          </div>
                        )}

                        {/* Grounded LKS RAG Citations */}
                        {turn.sources && turn.sources.length > 0 && (
                          <div className="mt-4 border-t border-[var(--border)] pt-3">
                            <p className="text-[11px] font-semibold tracking-wider text-[var(--muted)] uppercase">
                              Sumber LKS yang Dirujuk (RAG)
                            </p>
                            <ul className="mt-2 space-y-1.5">
                              {turn.sources.map((src, sIdx) => (
                                <li
                                  key={`${src.materialId}_${sIdx}`}
                                  className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-xs"
                                >
                                  <p className="font-semibold text-[var(--primary)]">
                                    {src.materialTitle} · {src.pageLabel} ({src.heading})
                                  </p>
                                  <p className="mt-0.5 line-clamp-2 text-[11px] text-[var(--muted)]">
                                    {src.excerpt}
                                  </p>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Verified Google Search Web Citations */}
                        {((turn.webSources && turn.webSources.length > 0) ||
                          (turn.webQueries && turn.webQueries.length > 0)) && (
                          <div className="mt-4 border-t border-[var(--border)] pt-3">
                            <p className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-[var(--muted)] uppercase">
                              <Globe className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                              Sumber Web Terverifikasi (Google Search)
                            </p>

                            {turn.webQueries && turn.webQueries.length > 0 && (
                              <p className="mt-1 text-[11px] text-[var(--muted)]">
                                Penelusuran: {turn.webQueries.join(' · ')}
                              </p>
                            )}

                            {turn.webSources && turn.webSources.length > 0 && (
                              <ul className="mt-2 space-y-1.5">
                                {turn.webSources.map((src, wIdx) => {
                                  const host = getHostnameLabel(src.uri);
                                  return (
                                    <li key={`${src.uri}_${wIdx}`} className="min-w-0">
                                      <a
                                        href={src.uri}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex max-w-full items-center gap-1.5 text-xs font-medium text-[var(--primary)] hover:underline"
                                      >
                                        <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                                        <span className="truncate">{src.title}</span>
                                        {host && (
                                          <span className="shrink-0 font-mono text-[10.5px] font-normal text-[var(--muted)]">
                                            ({host})
                                          </span>
                                        )}
                                      </a>
                                    </li>
                                  );
                                })}
                              </ul>
                            )}
                          </div>
                        )}
                      </article>
                    </div>
                  );
                })
              )}
              <div ref={chatBottomRef} />
            </div>

            {chatError && (
              <div className="mx-4 mb-2 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-[var(--danger)] sm:mx-6">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{chatError}</span>
              </div>
            )}

            {/* Bottom Docked Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendChatMessage();
              }}
              className="border-t border-[var(--border)] bg-[var(--card)] p-3 sm:p-4"
            >
              <div className="flex flex-row items-end gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--background)] p-2 focus-within:border-[var(--primary)]">
                <textarea
                  ref={composerRef}
                  rows={2}
                  maxLength={1000}
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      void sendChatMessage();
                    }
                  }}
                  placeholder={
                    useGoogleSearch && chatSourceMode === 'curriculum'
                      ? 'Tanyakan info terkini atau konsep belajar (Google Search aktif)...'
                      : 'Tulis pertanyaan konsep, rumus, atau tempel soal belajarmu di sini...'
                  }
                  className="max-h-36 min-h-[44px] min-w-0 flex-1 resize-none bg-transparent px-2 py-1.5 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none sm:px-2.5"
                />
                {streaming ? (
                  <button
                    type="button"
                    onClick={() => abortRef.current?.abort()}
                    className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[var(--danger)] bg-red-50 px-3 text-xs font-semibold text-[var(--danger)] hover:bg-red-100 sm:gap-2 sm:px-4"
                  >
                    <Square className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span className="hidden sm:inline">Hentikan</span>
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={!inputText.trim()}
                    className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[var(--primary)] px-3.5 text-xs font-semibold text-white hover:bg-[var(--primary-hover)] disabled:opacity-45 sm:gap-2 sm:px-4"
                  >
                    <Send className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Kirim</span>
                  </button>
                )}
              </div>

              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] text-[var(--muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[var(--success)]" aria-hidden="true" />
                  Jangan kirim data pribadi sensitif · Selalu verifikasi kembali jawaban AI
                </span>
                <span className="font-mono tabular-nums">
                  {inputText.length}/1000
                </span>
              </div>
            </form>
          </div>
        </section>
      )}

      {/* ==================================================
          TAB 2: BUAT SOAL LATIHAN (STRUCTURED AI QUIZ)
         ================================================== */}
      {activeTab === 'generate' && (
        <section className="space-y-6">
          <form
            onSubmit={(e) => void handleGenerateQuiz(e)}
            className="space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4 sm:p-6"
          >
            {similarIds.length > 0 && (
              <div className="flex items-center justify-between gap-2 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs text-[var(--primary)]">
                <span>
                  Mode <strong>Soal Serupa</strong> aktif dari {similarIds.length} soal salah kuis terakhirmu.
                </span>
                <button
                  type="button"
                  onClick={() => setSimilarIds([])}
                  className="font-semibold underline"
                >
                  Reset
                </button>
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="gen-subj" className="block text-xs font-medium text-[var(--muted)]">
                  Mata Pelajaran
                </label>
                <select
                  id="gen-subj"
                  value={genSubjectId}
                  onChange={(e) => {
                    setGenSubjectId(e.target.value);
                    setGenChapterId('');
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

              <div>
                <label htmlFor="gen-chap" className="block text-xs font-medium text-[var(--muted)]">
                  Bab Fokus (Opsional)
                </label>
                <select
                  id="gen-chap"
                  value={genChapterId}
                  onChange={(e) => setGenChapterId(e.target.value)}
                  className="mt-1 min-h-[44px] w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 text-sm text-[var(--foreground)]"
                >
                  <option value="">Campuran seluruh bab mapel ini</option>
                  {genChapters.map((ch) => (
                    <option key={ch.id} value={ch.id}>
                      {ch.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="gen-topic" className="block text-xs font-medium text-[var(--muted)]">
                Topik Spesifik (Opsional)
              </label>
              <input
                id="gen-topic"
                type="text"
                maxLength={80}
                value={genTopicTag}
                onChange={(e) => setGenTopicTag(e.target.value)}
                placeholder="Contoh: Garis singgung elips, Limit trigonometri, atau Teori Sistem Dunia Wallerstein"
                className="mt-1 min-h-[44px] w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 text-sm text-[var(--foreground)]"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <span className="block text-xs font-medium text-[var(--muted)]">Tingkat Kesulitan</span>
                <div className="mt-1.5 grid grid-cols-3 gap-2">
                  {(['mudah', 'sedang', 'hots'] as const).map((diff) => (
                    <button
                      key={diff}
                      type="button"
                      onClick={() => setGenDifficulty(diff)}
                      className={`min-h-[44px] rounded-lg border text-xs font-semibold uppercase ${
                        genDifficulty === diff
                          ? 'border-[var(--primary)] bg-blue-50 text-[var(--primary)]'
                          : 'border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)]'
                      }`}
                    >
                      {diff}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-xs font-medium text-[var(--muted)]">Jumlah Soal</span>
                <div className="mt-1.5 grid grid-cols-3 gap-2">
                  {([3, 4, 5] as const).map((cnt) => (
                    <button
                      key={cnt}
                      type="button"
                      onClick={() => setGenCount(cnt)}
                      className={`min-h-[44px] rounded-lg border font-mono text-xs font-semibold ${
                        genCount === cnt
                          ? 'border-[var(--primary)] bg-blue-50 text-[var(--primary)]'
                          : 'border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)]'
                      }`}
                    >
                      {cnt} soal
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {genError && (
              <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs text-[var(--danger)]">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{genError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={generating}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-5 text-sm font-semibold text-white hover:bg-[var(--primary-hover)] disabled:opacity-50"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              {generating
                ? 'Menyusun & Memverifikasi Soal Latihan...'
                : `Buat ${genCount} Soal Latihan dengan AI`}
            </button>

            <p className="text-xs text-[var(--muted)]">
              Soal latihan AI selalu diberi label <em>&ldquo;Dibuat AI — periksa kembali&rdquo;</em>. Untuk mapel hitungan (Matematika Wajib, Matematika Lanjutan, Fisika, Kimia), server melakukan verifikasi kunci jawaban otomatis sebelum soal ditampilkan.
            </p>
          </form>

          {/* Latest Generated Result */}
          {latestGenerated && (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[var(--success)] uppercase">
                    Paket Soal Baru Siap
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-[var(--foreground)]">
                    {SUBJECT_BY_ID[latestGenerated.subjectId]?.name} · {latestGenerated.questions.length} Soal ({latestGenerated.difficulty.toUpperCase()})
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => onLaunchAiQuiz(latestGenerated)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--primary)] px-4 text-sm font-semibold text-white hover:bg-[var(--primary-hover)]"
                >
                  <Play className="h-4 w-4" aria-hidden="true" />
                  Kerjakan Sekarang
                </button>
              </div>
            </div>
          )}

          {/* Previous AI Quizzes */}
          {state.aiQuizzes.length > 0 && (
            <div className="space-y-3">
              <h2 className="font-display text-lg font-semibold text-[var(--foreground)]">
                Riwayat Paket Soal AI Tersimpan
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {state.aiQuizzes.slice(0, 6).map((qRec) => (
                  <div
                    key={qRec.quizId}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--card)] p-4"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[var(--foreground)]">
                        {SUBJECT_BY_ID[qRec.subjectId]?.name || qRec.subjectId}
                      </p>
                      <p className="text-xs text-[var(--muted)]">
                        <span className="font-mono">{qRec.questions.length}</span> soal ·{' '}
                        <span className="uppercase">{qRec.difficulty}</span>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onLaunchAiQuiz(qRec)}
                      className="inline-flex min-h-[40px] shrink-0 items-center rounded-lg border border-[var(--primary)] px-3 text-xs font-semibold text-[var(--primary)] hover:bg-blue-50"
                    >
                      Kerjakan
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
