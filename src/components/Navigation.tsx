import React from 'react';
import {
  BookOpen,
  ClipboardCheck,
  Home,
  Layers,
  Lock,
  Sparkles,
  User as UserIcon,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext.js';

export type AppRoute = 'home' | 'study' | 'quiz' | 'flashcard' | 'tutor';

interface NavigationProps {
  activeRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  isTryoutLocked: boolean;
}

const NAV_ITEMS: Array<{ id: AppRoute; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'home', label: 'Beranda', icon: Home },
  { id: 'study', label: 'Materi', icon: BookOpen },
  { id: 'quiz', label: 'Kuis', icon: ClipboardCheck },
  { id: 'flashcard', label: 'Flashcard', icon: Layers },
  { id: 'tutor', label: 'Tutor AI', icon: Sparkles },
];

export function Navigation({ activeRoute, onNavigate, isTryoutLocked }: NavigationProps) {
  const { user, profile, authLoading, signInWithGoogle, setShowAccountModal, addToast } = useLearning();

  const handleNavClick = (id: AppRoute) => {
    if (id === 'tutor' && isTryoutLocked) {
      addToast('Tutor AI dinonaktifkan sementara selama timer Mini Tryout berlangsung.', 'warning');
      return;
    }
    onNavigate(id);
  };

  const firstName = (profile?.displayName || user?.displayName || 'Akun').split(' ')[0] || 'Akun';

  return (
    <>
      {/* Desktop & Tablet Top Bar (strictly 3 zones: Brand — 5 Nav Links — Account) */}
      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--background)]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-[52px] max-w-6xl items-center justify-between gap-2 px-3.5 sm:px-6 md:h-16">
          {/* Zone 1: Brand */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="min-w-0 truncate font-display text-lg font-semibold tracking-tight text-[var(--foreground)] whitespace-nowrap hover:text-[var(--primary)] sm:text-xl"
          >
            Learning Web
          </button>

          {/* Zone 2: Center Primary Navigation (Desktop) */}
          <nav aria-label="Navigasi utama" className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeRoute === item.id;
              const locked = item.id === 'tutor' && isTryoutLocked;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  aria-disabled={locked || undefined}
                  className={`relative inline-flex min-h-[44px] items-center gap-1.5 px-3.5 text-sm font-medium whitespace-nowrap transition-colors ${
                    locked
                      ? 'cursor-not-allowed text-[var(--muted)]/60'
                      : isActive
                        ? 'text-[var(--primary)]'
                        : 'text-[var(--muted)] hover:text-[var(--foreground)]'
                  }`}
                >
                  {locked && <Lock className="h-3.5 w-3.5" aria-hidden="true" />}
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute right-3 bottom-0 left-3 h-0.5 rounded-full bg-[var(--primary)]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Account / Sign-in */}
          <div className="flex shrink-0 items-center">
            {authLoading ? (
              <div className="h-9 w-20 animate-pulse rounded-lg bg-[var(--surface)]" />
            ) : user ? (
              <button
                type="button"
                onClick={() => setShowAccountModal(true)}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--card)] px-2.5 py-1 text-xs font-medium text-[var(--foreground)] whitespace-nowrap hover:border-[var(--border-strong)] sm:min-h-[44px] sm:px-3 sm:py-1.5 sm:text-sm"
                aria-label="Buka pengaturan akun"
              >
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="h-6 w-6 rounded-full object-cover"
                  />
                ) : (
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--primary)] text-xs font-semibold text-white">
                    {firstName.slice(0, 1).toUpperCase()}
                  </span>
                )}
                <span className="max-w-[78px] truncate sm:max-w-[96px]">{firstName}</span>
              </button>
            ) : (
              <div className="flex items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={() => setShowAccountModal(true)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--foreground)] sm:h-11 sm:w-11"
                  aria-label="Pengaturan & Privasi"
                  title="Pengaturan & Privasi"
                >
                  <UserIcon className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => void signInWithGoogle()}
                  className="inline-flex min-h-[40px] items-center rounded-lg bg-[var(--primary)] px-3.5 py-1.5 text-xs font-medium text-white whitespace-nowrap hover:bg-[var(--primary-hover)] sm:min-h-[44px] sm:px-4 sm:py-2 sm:text-sm"
                >
                  Masuk
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Bottom Tab Bar (< 768px) */}
      <nav
        aria-label="Navigasi seluler"
        className="fixed right-0 bottom-0 left-0 z-30 border-t border-[var(--border)] bg-[var(--card)]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
      >
        <div className="grid grid-cols-5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeRoute === item.id;
            const locked = item.id === 'tutor' && isTryoutLocked;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                aria-disabled={locked || undefined}
                className={`relative flex min-h-[54px] flex-col items-center justify-center gap-0.5 px-1 text-[10px] font-medium whitespace-nowrap transition-colors ${
                  locked
                    ? 'text-[var(--muted)]/50'
                    : isActive
                      ? 'text-[var(--primary)]'
                      : 'text-[var(--muted)] active:text-[var(--foreground)]'
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute top-0 h-0.5 w-7 rounded-full bg-[var(--primary)]"
                  />
                )}
                {locked ? (
                  <Lock className="h-[18px] w-[18px]" aria-hidden="true" />
                ) : (
                  <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                )}
                <span className="max-w-full truncate leading-tight">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
