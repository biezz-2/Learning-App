import React, { useState } from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  ExternalLink,
  LogOut,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext.js';
import { EXAM_CONFIG } from '../config/examConfig.js';
import { mapAuthErrorIndonesian } from '../lib/firebase.js';

export function AccountModal() {
  const {
    user,
    profile,
    state,
    timezone,
    showAccountModal,
    setShowAccountModal,
    signInWithGoogle,
    signOutUser,
    updateDailyGoal,
    deleteAccountAndData,
    addToast,
  } = useLearning();

  const [activeTab, setActiveTab] = useState<'profile' | 'privacy' | 'danger'>('profile');
  const [confirmWord, setConfirmWord] = useState('');
  const [deleting, setDeleting] = useState(false);

  if (!showAccountModal) return null;

  const handleDeleteAccount = async () => {
    if (confirmWord.trim().toUpperCase() !== 'HAPUS') {
      addToast('Ketik kata HAPUS untuk mengonfirmasi penghapusan akun.', 'warning');
      return;
    }
    setDeleting(true);
    try {
      await deleteAccountAndData();
      setConfirmWord('');
    } catch (err) {
      addToast(mapAuthErrorIndonesian(err), 'danger');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-modal-title"
    >
      <div className="max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4 shadow-lg sm:p-6">
        <div className="flex items-start justify-between gap-3 border-b border-[var(--border)] pb-3.5 sm:pb-4">
          <div className="min-w-0">
            <h2 id="account-modal-title" className="font-display text-lg font-semibold text-[var(--foreground)] sm:text-xl">
              {user ? 'Pengaturan Akun & Privasi' : 'Mode Tamu & Privasi'}
            </h2>
            <p className="mt-1 text-xs text-[var(--muted)] sm:text-sm">
              {user
                ? `${profile?.displayName || user.displayName} · Zona waktu ${timezone}`
                : 'Progres saat ini tersimpan di perangkat ini.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowAccountModal(false)}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
            aria-label="Tutup dialog"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Tabs */}
        <div className="scrollbar-none mt-4 flex gap-4 overflow-x-auto border-b border-[var(--border)] text-sm">
          <button
            type="button"
            onClick={() => setActiveTab('profile')}
            className={`shrink-0 pb-2.5 font-medium whitespace-nowrap ${
              activeTab === 'profile'
                ? 'border-b-2 border-[var(--primary)] text-[var(--primary)]'
                : 'text-[var(--muted)] hover:text-[var(--foreground)]'
            }`}
          >
            Target Belajar
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('privacy')}
            className={`shrink-0 pb-2.5 font-medium whitespace-nowrap ${
              activeTab === 'privacy'
                ? 'border-b-2 border-[var(--primary)] text-[var(--primary)]'
                : 'text-[var(--muted)] hover:text-[var(--foreground)]'
            }`}
          >
            Privasi & Ketentuan
          </button>
          {user && (
            <button
              type="button"
              onClick={() => setActiveTab('danger')}
              className={`shrink-0 pb-2.5 font-medium whitespace-nowrap ${
                activeTab === 'danger'
                  ? 'border-b-2 border-[var(--danger)] text-[var(--danger)]'
                  : 'text-[var(--muted)] hover:text-[var(--foreground)]'
              }`}
            >
              Hapus Akun
            </button>
          )}
        </div>

        {/* Tab 1: Target Belajar */}
        {activeTab === 'profile' && (
          <div className="mt-5 space-y-5">
            <div>
              <label className="block text-sm font-medium text-[var(--foreground)]">
                Target Sesi Belajar Harian
              </label>
              <p className="mt-1 text-xs text-[var(--muted)]">
                1 sesi tercatat saat menyelesaikan 1 bab materi, 1 kuis (≥ 5 soal terjawab), atau menilai 10 kartu flashcard.
              </p>
              <div className="mt-3 grid grid-cols-5 gap-1.5 sm:gap-2">
                {[1, 2, 3, 4, 5].map((num) => {
                  const selected = state.dailyGoalSessions === num;
                  return (
                    <button
                      key={num}
                      type="button"
                      onClick={() => void updateDailyGoal(num)}
                      className={`flex min-h-[48px] flex-col items-center justify-center rounded-lg border transition-colors ${
                        selected
                          ? 'border-[var(--primary)] bg-[var(--primary)] text-white'
                          : 'border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <span className="font-mono text-sm font-bold leading-none">{num}</span>
                      <span className={`mt-0.5 text-[10px] ${selected ? 'text-white/90' : 'text-[var(--muted)]'}`}>
                        sesi
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {!user ? (
              <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4">
                <p className="text-sm font-medium text-[var(--foreground)]">
                  Sinkronkan progres ke cloud & aktifkan Tutor AI
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">
                  Saat kamu masuk dengan Google, seluruh bab selesai, catatan, flashcard, dan riwayat kuis dari mode tamu akan digabungkan otomatis tanpa hilang.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setShowAccountModal(false);
                    void signInWithGoogle();
                  }}
                  className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[var(--primary)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--primary-hover)] sm:w-auto"
                >
                  Masuk dengan Google
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-3 border-t border-[var(--border)] pt-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0 text-xs text-[var(--muted)]">
                  Masuk sebagai <strong className="text-[var(--foreground)]">{profile?.displayName}</strong>
                </div>
                <button
                  type="button"
                  onClick={() => void signOutUser()}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[var(--border)] px-3.5 py-2 text-sm font-medium text-[var(--foreground)] hover:bg-[var(--surface)] sm:w-auto"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  Keluar
                </button>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Privasi & Ketentuan */}
        {activeTab === 'privacy' && (
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-[var(--muted)]">
            <div className="flex items-start gap-2.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3.5 text-[var(--foreground)]">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[var(--success)]" aria-hidden="true" />
              <div>
                <p className="font-medium">Ringkasan Privasi & Penyimpanan Data</p>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  Learning Web menerapkan prinsip minimalisasi data (UU PDP Indonesia). Kami tidak menyimpan alamat email kamu di database Firestore dan tidak menggunakan pelacak iklan pihak ketiga.
                </p>
              </div>
            </div>
            <ul className="list-disc space-y-2 pl-5 text-xs">
              <li>
                <strong className="text-[var(--foreground)]">Data yang disimpan:</strong> Nama tampilan, foto profil Google, target sesi harian, progres bab, catatan pribadi bab, penguasaan flashcard, riwayat kuis, dan paket latihan AI (dihapus otomatis setelah 90 hari).
              </li>
              <li>
                <strong className="text-[var(--foreground)]">Pemrosesan Tutor AI:</strong> Pertanyaan yang kamu kirim ke Tutor AI diproses melalui Google Gemini API melalui server aman. Jangan kirimkan data sensitif seperti NIK, nomor telepon, atau alamat rumah ke kolom percakapan AI.
              </li>
              <li>
                <strong className="text-[var(--foreground)]">Penyangkalan Ujian:</strong> {EXAM_CONFIG.disclaimerText}
              </li>
              <li>
                <strong className="text-[var(--foreground)]">Kendali Penuh:</strong> Kamu dapat menghapus akun dan seluruh data cloud kapan saja melalui tab <em>Hapus Akun</em>.
              </li>
            </ul>
          </div>
        )}

        {/* Tab 3: Hapus Akun */}
        {activeTab === 'danger' && user && (
          <div className="mt-5 space-y-4">
            <div className="rounded-lg border border-red-200 bg-red-50/70 p-4">
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--danger)]" aria-hidden="true" />
                <div className="text-sm text-[var(--foreground)]">
                  <p className="font-semibold text-[var(--danger)]">Hapus Akun & Seluruh Data Permanen</p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">
                    Tindakan ini akan meminta verifikasi ulang Google lalu menghapus seluruh progres bab, catatan, flashcard, riwayat kuis, paket soal AI, serta akun kamu secara permanen.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="delete-confirm-input" className="block text-xs font-medium text-[var(--foreground)]">
                Ketik <span className="font-mono font-bold text-[var(--danger)]">HAPUS</span> untuk melanjutkan:
              </label>
              <input
                id="delete-confirm-input"
                type="text"
                value={confirmWord}
                onChange={(e) => setConfirmWord(e.target.value)}
                placeholder="HAPUS"
                className="mt-1.5 w-full rounded-lg border border-[var(--border-strong)] bg-[var(--background)] px-3 py-2.5 font-mono text-sm text-[var(--foreground)]"
              />
            </div>

            <button
              type="button"
              disabled={deleting || confirmWord.trim().toUpperCase() !== 'HAPUS'}
              onClick={() => void handleDeleteAccount()}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[var(--danger)] px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              {deleting ? 'Menghapus akun & data...' : 'Verifikasi Google & Hapus Permanen'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function InAppBrowserModal() {
  const { showInAppBrowserModal, setShowInAppBrowserModal, addToast } = useLearning();
  const [copied, setCopied] = useState(false);

  if (!showInAppBrowserModal) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      addToast('Tautan disalin. Tempel di Chrome atau Safari untuk masuk Google.', 'success');
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      addToast('Salin tautan secara manual dari bilah alamat browser.', 'warning');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inapp-modal-title"
    >
      <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-lg sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2 text-[var(--warning)]">
            <ExternalLink className="h-5 w-5 shrink-0" aria-hidden="true" />
            <h2 id="inapp-modal-title" className="font-display text-lg font-semibold text-[var(--foreground)]">
              Buka di Chrome atau Safari
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setShowInAppBrowserModal(false)}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[var(--muted)] hover:bg-[var(--surface)]"
            aria-label="Tutup"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
          Browser bawaan aplikasi (seperti WhatsApp, Instagram, atau TikTok) memblokir jendela login Google demi keamanan. Salin tautan berikut lalu buka di <strong>Google Chrome</strong> atau <strong>Safari</strong>.
        </p>

        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={() => void handleCopy()}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[var(--primary)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--primary-hover)]"
          >
            {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
            {copied ? 'Tautan Tersalin' : 'Salin Tautan Halaman'}
          </button>
          <button
            type="button"
            onClick={() => setShowInAppBrowserModal(false)}
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[var(--border)] px-4 py-2 text-sm font-medium text-[var(--foreground)] hover:bg-[var(--surface)]"
          >
            Lanjut Mode Tamu
          </button>
        </div>
      </div>
    </div>
  );
}

export function ToastViewport() {
  const { toasts, dismissToast } = useLearning();
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-3.5 bottom-[calc(4.25rem+env(safe-area-inset-bottom))] z-50 mx-auto flex max-w-sm flex-col gap-2 md:inset-x-auto md:right-5 md:bottom-5 md:w-full"
    >
      {toasts.map((toast) => {
        const toneStyles =
          toast.tone === 'success'
            ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
            : toast.tone === 'warning'
              ? 'border-amber-200 bg-amber-50 text-amber-950'
              : toast.tone === 'danger'
                ? 'border-red-200 bg-red-50 text-red-950'
                : 'border-[var(--border)] bg-[var(--card)] text-[var(--foreground)]';

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start justify-between gap-3 rounded-lg border px-4 py-3 text-sm shadow-sm ${toneStyles}`}
          >
            <span>{toast.message}</span>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="shrink-0 opacity-70 hover:opacity-100"
              aria-label="Tutup notifikasi"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
