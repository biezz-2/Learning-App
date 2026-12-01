import type { RagSourceCitation, TutorRole, WebSourceCitation } from '../types/learning.js';

export interface TutorChatTurn {
  id: string;
  role: 'user' | 'model';
  text: string;
  createdAt?: number;
  sources?: RagSourceCitation[];
  webSources?: WebSourceCitation[];
  webQueries?: string[];
  searchGrounded?: boolean;
}

export interface TutorChatThread {
  id: string;
  title: string;
  sourceMode: 'curriculum' | 'lks';
  chapterId: string;
  lksId: string;
  tutorRole: TutorRole;
  useGoogleSearch: boolean;
  createdAt: number;
  updatedAt: number;
  turns: TutorChatTurn[];
}

export const MAX_TUTOR_THREADS = 25;
export const MAX_TURNS_PER_THREAD = 24;

export function getTutorThreadsStorageKey(uid: string): string {
  return `lw:tutorThreads:${uid || 'guest'}`;
}

export function deriveThreadTitle(firstUserMessage: string, fallback = 'Obrolan Belajar Baru'): string {
  const cleaned = firstUserMessage
    .replace(/\$\$?[^$]+\$\$?/g, (m) => m.replace(/\$/g, ''))
    .replace(/[*_`#>]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (!cleaned) return fallback;
  if (cleaned.length <= 58) return cleaned;
  return `${cleaned.slice(0, 55).trimEnd()}…`;
}

export function createThreadId(): string {
  return `th_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

export function loadTutorThreads(uid: string): TutorChatThread[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(getTutorThreadsStorageKey(uid));
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item): item is TutorChatThread =>
          Boolean(item) &&
          typeof item === 'object' &&
          typeof (item as TutorChatThread).id === 'string' &&
          Array.isArray((item as TutorChatThread).turns)
      )
      .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
      .slice(0, MAX_TUTOR_THREADS);
  } catch {
    return [];
  }
}

export function saveTutorThreads(uid: string, threads: TutorChatThread[]): void {
  if (typeof window === 'undefined') return;
  try {
    const sanitized = threads.slice(0, MAX_TUTOR_THREADS).map((t) => ({
      ...t,
      turns: t.turns.slice(-MAX_TURNS_PER_THREAD),
    }));
    window.localStorage.setItem(getTutorThreadsStorageKey(uid), JSON.stringify(sanitized));
  } catch {
    // Ignore storage quota issues safely
  }
}

export function upsertTutorThread(
  threads: TutorChatThread[],
  incoming: TutorChatThread
): TutorChatThread[] {
  const cappedIncoming: TutorChatThread = {
    ...incoming,
    turns: incoming.turns.slice(-MAX_TURNS_PER_THREAD),
  };
  const rest = threads.filter((t) => t.id !== incoming.id);
  return [cappedIncoming, ...rest]
    .sort((a, b) => b.updatedAt - a.updatedAt)
    .slice(0, MAX_TUTOR_THREADS);
}

export function deleteTutorThread(threads: TutorChatThread[], threadId: string): TutorChatThread[] {
  return threads.filter((t) => t.id !== threadId);
}

export function formatRelativeThreadTime(timestamp: number, now = Date.now()): string {
  const diffSec = Math.max(0, Math.floor((now - timestamp) / 1000));
  if (diffSec < 60) return 'Baru saja';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin} mnt lalu`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr} jam lalu`;
  const diffDay = Math.floor(diffHr / 24);
  if (diffDay === 1) return 'Kemarin';
  if (diffDay < 7) return `${diffDay} hari lalu`;
  return new Date(timestamp).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
  });
}
