import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Download,
  Edit3,
  FileSpreadsheet,
  FileText,
  Image as ImageIcon,
  Loader2,
  Lock,
  Play,
  Plus,
  Sparkles,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext.js';
import { SUBJECT_BY_ID, SUBJECTS_META } from '../config/examConfig.js';
import { formatFileSize, prepareUploadedFile, type PreparedUploadFile } from '../lib/image-upload.js';
import { generateSampleCsvTemplate, parseCsvOrTextQuestions } from '../lib/rag-utils.js';
import type { Question, UploadedQuizRecord, UploadedQuizSourceType } from '../types/learning.js';
import { MathText } from './MathText.js';

interface UploadQuizPanelProps {
  onStartUploadedQuiz: (record: UploadedQuizRecord, timed: boolean) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

export function UploadQuizPanel({ onStartUploadedQuiz }: UploadQuizPanelProps) {
  const {
    user,
    state,
    signInWithGoogle,
    getIdToken,
    saveUploadedQuiz,
    deleteUploadedQuiz,
    addToast,
  } = useLearning();

  const [inputMode, setInputMode] = useState<'vision' | 'text'>('vision');
  const [subjectId, setSubjectId] = useState<string>('mat');
  const [titleDraft, setTitleDraft] = useState('');
  const [files, setFiles] = useState<PreparedUploadFile[]>([]);
  const [rawText, setRawText] = useState('');
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Staged preview before saving
  const [stagedTitle, setStagedTitle] = useState('');
  const [stagedSourceType, setStagedSourceType] = useState<UploadedQuizSourceType>('image');
  const [stagedQuestions, setStagedQuestions] = useState<Question[]>([]);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const binaryInputRef = useRef<HTMLInputElement | null>(null);
  const textFileInputRef = useRef<HTMLInputElement | null>(null);

  const handleBinaryFilesSelected = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setErrorMsg(null);
    const remainingSlots = Math.max(0, 5 - files.length);
    const picked = Array.from(fileList).slice(0, remainingSlots);
    if (picked.length === 0) {
      setErrorMsg('Maksimal 5 foto/PDF per unggahan soal.');
      return;
    }

    const prepared: PreparedUploadFile[] = [];
    for (const f of picked) {
      try {
        const item = await prepareUploadedFile(f);
        prepared.push(item);
      } catch (err) {
        setErrorMsg(err instanceof Error ? err.message : `Gagal memproses ${f.name}.`);
      }
    }
    if (prepared.length > 0) {
      setFiles((prev) => [...prev, ...prepared].slice(0, 5));
    }
    if (binaryInputRef.current) binaryInputRef.current.value = '';
  };

  const handleTextFileSelected = async (fileList: FileList | null) => {
    const file = fileList?.[0];
    if (!file) return;
    setErrorMsg(null);
    if (file.size > 512 * 1024) {
      setErrorMsg('Ukuran berkas CSV/teks maksimal 512 KB.');
      return;
    }
    try {
      const content = await file.text();
      setRawText(content);
      if (!titleDraft.trim()) {
        setTitleDraft(file.name.replace(/\.(csv|txt)$/i, '').slice(0, 80));
      }
      addToast(`Berkas "${file.name}" berhasil dimuat.`, 'info');
    } catch {
      setErrorMsg('Gagal membaca berkas teks/CSV.');
    }
    if (textFileInputRef.current) textFileInputRef.current.value = '';
  };

  const handleDownloadCsvTemplate = () => {
    const csv = generateSampleCsvTemplate();
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'template-soal-learning-web.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleExtractWithAi = async () => {
    if (!user) {
      setErrorMsg('Masuk dengan akun Google untuk menggunakan ekstraksi AI dari foto/PDF/teks.');
      return;
    }
    if (files.length === 0 && rawText.trim().length < 20) {
      setErrorMsg('Unggah minimal 1 foto/PDF lembar soal atau tempel teks soal minimal 20 karakter.');
      return;
    }

    setBusy(true);
    setErrorMsg(null);
    try {
      const token = await getIdToken();
      if (!token) throw new Error('Sesi Google belum siap. Silakan masuk ulang.');

      const res = await fetch('/api/upload/extract-questions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          subjectId,
          title: titleDraft.trim() || undefined,
          files: files.map((f) => ({
            name: f.name,
            mimeType: f.mimeType,
            base64: f.base64,
          })),
          rawText: rawText.trim() || undefined,
        }),
      });

      const body = (await res.json().catch(() => ({}))) as {
        title?: string;
        sourceType?: UploadedQuizSourceType;
        questions?: Question[];
        error?: string;
      };

      if (!res.ok || !Array.isArray(body.questions) || body.questions.length === 0) {
        throw new Error(body.error || 'Soal belum berhasil diekstrak. Pastikan foto jelas dan tidak terpotong.');
      }

      setStagedTitle(body.title || titleDraft.trim() || 'Latihan Soal Unggahan');
      setStagedSourceType(body.sourceType || (files.length > 0 ? 'image' : 'text'));
      setStagedQuestions(body.questions);
      setEditingIndex(null);
      addToast(`${body.questions.length} soal berhasil dibaca! Periksa lalu simpan untuk latihan.`, 'success');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal mengekstrak soal.');
    } finally {
      setBusy(false);
    }
  };

  const handleParseTextLocally = () => {
    setErrorMsg(null);
    const parsed = parseCsvOrTextQuestions(rawText, subjectId);
    if (parsed.length === 0) {
      setErrorMsg(
        'Format teks/CSV belum dikenali. Gunakan template CSV atau format bernomor (1. Soal, A. ..., B. ..., C. ..., D. ..., Kunci: B), atau klik "Ekstrak & Lengkapi dengan AI".'
      );
      return;
    }
    const isCsv = rawText.includes(',') && rawText.split('\n')[0]!.toLowerCase().includes('soal');
    setStagedTitle(titleDraft.trim() || `Latihan Impor (${parsed.length} Soal)`);
    setStagedSourceType(isCsv ? 'csv' : 'text');
    setStagedQuestions(parsed);
    setEditingIndex(null);
    addToast(`${parsed.length} soal berhasil diimpor langsung!`, 'success');
  };

  const handleUpdateStagedQuestion = (idx: number, updater: (q: Question) => Question) => {
    setStagedQuestions((prev) => prev.map((q, i) => (i === idx ? updater(q) : q)));
  };

  const handleRemoveStagedQuestion = (idx: number) => {
    setStagedQuestions((prev) => prev.filter((_, i) => i !== idx));
    if (editingIndex === idx) setEditingIndex(null);
  };

  const handleSaveStagedQuiz = async (startImmediately: boolean) => {
    if (stagedQuestions.length === 0) return;
    const now = Date.now();
    const quizId = `upq_${now.toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
    const record: UploadedQuizRecord = {
      quizId,
      title: stagedTitle.trim().slice(0, 120) || 'Latihan Soal Unggahan',
      subjectId,
      sourceType: stagedSourceType,
      questions: stagedQuestions.map((q, i) => ({
        ...q,
        id: `${quizId}_q${i + 1}`,
        subjectId,
      })),
      createdAt: now,
      updatedAt: now,
    };

    await saveUploadedQuiz(record);
    setFiles([]);
    setRawText('');
    setTitleDraft('');
    setStagedQuestions([]);
    setEditingIndex(null);
    addToast(`Paket "${record.title}" tersimpan (${record.questions.length} soal).`, 'success');

    if (startImmediately) {
      onStartUploadedQuiz(record, false);
    }
  };

  const sourceLabel = (src: UploadedQuizSourceType) => {
    switch (src) {
      case 'image':
        return 'Foto Soal';
      case 'pdf':
        return 'Dokumen PDF';
      case 'csv':
        return 'Impor CSV';
      case 'lks':
        return 'Dari LKS RAG';
      default:
        return 'Teks Soal';
    }
  };

  return (
    <div className="space-y-8">
      {/* Upload & Extraction Workspace */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4 sm:p-6">
        <div className="flex flex-col gap-4 border-b border-[var(--border)] pb-4 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold tracking-wider text-[var(--primary)] uppercase">
              Upload Soal Sendiri → Latihan Interaktif
            </p>
            <h2 className="mt-1 font-display text-xl font-semibold text-[var(--foreground)] sm:text-2xl">
              Ubah Foto Soal, PDF, atau CSV Jadi Latihan
            </h2>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Unggah foto lembar soal dari buku/LKS, dokumen PDF, atau tempel teks/CSV. Sistem akan mengekstrak soal lengkap dengan kunci &amp; pembahasan KaTeX agar bisa langsung kamu kerjakan di platform.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:flex sm:shrink-0">
            <button
              type="button"
              onClick={() => {
                setInputMode('vision');
                setErrorMsg(null);
              }}
              className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border px-3 text-xs font-semibold whitespace-nowrap sm:px-3.5 ${
                inputMode === 'vision'
                  ? 'border-[var(--primary)] bg-blue-50 text-[var(--primary)]'
                  : 'border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)]'
              }`}
            >
              <ImageIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
              Foto / PDF (AI)
            </button>
            <button
              type="button"
              onClick={() => {
                setInputMode('text');
                setErrorMsg(null);
              }}
              className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border px-3 text-xs font-semibold whitespace-nowrap sm:px-3.5 ${
                inputMode === 'text'
                  ? 'border-[var(--primary)] bg-blue-50 text-[var(--primary)]'
                  : 'border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)]'
              }`}
            >
              <FileSpreadsheet className="h-4 w-4 shrink-0" aria-hidden="true" />
              Teks / CSV
            </button>
          </div>
        </div>

        {/* Metadata row */}
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="min-w-0">
            <label htmlFor="upq-title" className="block text-xs font-medium text-[var(--muted)]">
              Judul Paket Latihan (Opsional — diisi otomatis jika kosong)
            </label>
            <input
              id="upq-title"
              type="text"
              maxLength={120}
              value={titleDraft}
              onChange={(e) => setTitleDraft(e.target.value)}
              placeholder="Contoh: Latihan UTS Fisika Bab Dinamika"
              className="mt-1 min-h-[44px] w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 text-sm text-[var(--foreground)] focus:border-[var(--primary)] focus:outline-none"
            />
          </div>
          <div className="min-w-0">
            <label htmlFor="upq-subject" className="block text-xs font-medium text-[var(--muted)]">
              Mata Pelajaran
            </label>
            <select
              id="upq-subject"
              value={subjectId}
              onChange={(e) => setSubjectId(e.target.value)}
              className="mt-1 min-h-[44px] w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 text-sm text-[var(--foreground)]"
            >
              {SUBJECTS_META.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.track === 'psas' ? 'PSAS XII' : s.track === 'utbk' ? 'UTBK' : 'SMA'})
                </option>
              ))}
              <option value="umum">Lainnya / Campuran SMA</option>
            </select>
          </div>
        </div>

        {/* Mode 1: Photo / PDF Vision AI */}
        {inputMode === 'vision' ? (
          <div className="mt-5 space-y-4">
            {!user && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-xs text-[var(--foreground)]">
                <div className="flex items-start gap-2">
                  <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--warning)]" aria-hidden="true" />
                  <span>
                    Pembacaan foto soal &amp; PDF memakai Vision AI memerlukan akun Google. Untuk impor CSV/teks instan tanpa login, pilih tab <strong>Teks / CSV</strong>.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => void signInWithGoogle()}
                  className="inline-flex min-h-[40px] items-center rounded-lg bg-[var(--primary)] px-3.5 text-xs font-semibold text-white"
                >
                  Masuk Google
                </button>
              </div>
            )}

            <div className="rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--surface)]/70 p-6 text-center">
              <input
                ref={binaryInputRef}
                type="file"
                multiple
                accept="image/jpeg,image/png,image/webp,application/pdf"
                onChange={(e) => void handleBinaryFilesSelected(e.target.files)}
                className="hidden"
                id="upload-soal-binary"
              />
              <Upload className="mx-auto h-7 w-7 text-[var(--primary)]" aria-hidden="true" />
              <p className="mt-2 text-sm font-medium text-[var(--foreground)]">
                Pilih foto lembar soal (JPG, PNG, WebP) atau berkas PDF
              </p>
              <p className="mt-1 text-xs text-[var(--muted)]">
                Maksimal 5 halaman · Foto dikompresi otomatis di perangkat &amp; tidak disimpan sebagai gambar mentah di database.
              </p>
              <button
                type="button"
                onClick={() => binaryInputRef.current?.click()}
                disabled={files.length >= 5}
                className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--card)] px-4 text-xs font-semibold text-[var(--foreground)] hover:bg-[var(--background)] disabled:opacity-50"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                {files.length > 0 ? `Tambah Halaman (${files.length}/5)` : 'Pilih Foto atau PDF'}
              </button>
            </div>

            {files.length > 0 && (
              <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
                {files.map((f, idx) => (
                  <div
                    key={f.id}
                    className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--background)] p-2.5"
                  >
                    {f.previewUrl ? (
                      <img
                        src={f.previewUrl}
                        alt={`Pratinjau ${f.name}`}
                        className="h-14 w-14 shrink-0 rounded-lg border border-[var(--border)] object-cover"
                      />
                    ) : (
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--primary)]">
                        <FileText className="h-6 w-6" aria-hidden="true" />
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold text-[var(--foreground)]">
                        Halaman {idx + 1}: {f.name}
                      </p>
                      <p className="text-[11px] text-[var(--muted)]">{formatFileSize(f.sizeBytes)}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setFiles((prev) => prev.filter((item) => item.id !== f.id))}
                      aria-label={`Hapus ${f.name}`}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[var(--muted)] hover:bg-red-50 hover:text-[var(--danger)]"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div>
              <label htmlFor="upq-extra-text" className="block text-xs font-medium text-[var(--muted)]">
                Catatan / Teks Soal Tambahan (Opsional)
              </label>
              <textarea
                id="upq-extra-text"
                rows={2}
                maxLength={10000}
                value={rawText}
                onChange={(e) => setRawText(e.target.value)}
                placeholder="Misalnya: Fokus ekstrak soal nomor 1 sampai 10 saja, atau tempel teks soal tambahan..."
                className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] p-3 text-sm text-[var(--foreground)] focus:border-[var(--primary)] focus:outline-none"
              />
            </div>

            <button
              type="button"
              disabled={busy || !user || (files.length === 0 && rawText.trim().length < 20)}
              onClick={() => void handleExtractWithAi()}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-5 text-sm font-semibold text-white hover:bg-[var(--primary-hover)] disabled:opacity-50"
            >
              {busy ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Membaca Soal &amp; Menyusun Pembahasan dengan AI...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  Ekstrak Soal Menjadi Latihan
                </>
              )}
            </button>
          </div>
        ) : (
          /* Mode 2: CSV / Plaintext Import */
          <div className="mt-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-xs text-[var(--muted)]">
              <span>
                Unggah berkas <strong>.csv</strong> / <strong>.txt</strong> atau tempel soal bernomor (A–E + Kunci). Impor langsung bekerja instan tanpa kuota AI.
              </span>
              <div className="flex flex-wrap gap-2">
                <input
                  ref={textFileInputRef}
                  type="file"
                  accept=".csv,.txt,text/csv,text/plain"
                  onChange={(e) => void handleTextFileSelected(e.target.files)}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => textFileInputRef.current?.click()}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--card)] px-3 font-semibold text-[var(--foreground)]"
                >
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  Muat .CSV / .TXT
                </button>
                <button
                  type="button"
                  onClick={handleDownloadCsvTemplate}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 font-medium text-[var(--primary)] hover:underline"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Unduh Contoh CSV
                </button>
              </div>
            </div>

            <textarea
              rows={7}
              maxLength={25000}
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              placeholder={`Contoh tempel soal:\n1. Jika $2x + 5 = 17$, berapakah nilai $3x - 4$?\nA. 10\nB. 12\nC. 14\nD. 16\nE. 18\nKunci: C\nPembahasan: Dari $2x = 12$ didapat $x = 6$, sehingga $3(6) - 4 = 14$.`}
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] p-3.5 font-mono text-xs leading-relaxed text-[var(--foreground)] focus:border-[var(--primary)] focus:outline-none"
            />

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                disabled={!rawText.trim()}
                onClick={handleParseTextLocally}
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-4 text-sm font-semibold text-white hover:bg-[var(--primary-hover)] disabled:opacity-50"
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                Impor Instan (Teks / CSV)
              </button>
              {user && (
                <button
                  type="button"
                  disabled={busy || rawText.trim().length < 20}
                  onClick={() => void handleExtractWithAi()}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[var(--primary)] bg-[var(--card)] px-4 text-sm font-semibold text-[var(--primary)] hover:bg-blue-50 disabled:opacity-50"
                >
                  {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Sparkles className="h-4 w-4" aria-hidden="true" />}
                  Rapikan &amp; Buat Pembahasan AI
                </button>
              )}
            </div>
          </div>
        )}

        {errorMsg && (
          <div className="mt-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs text-[var(--danger)]">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{errorMsg}</span>
          </div>
        )}
      </section>

      {/* Staged Preview & Editor Before Saving */}
      {stagedQuestions.length > 0 && (
        <section className="space-y-4 rounded-2xl border border-emerald-300 bg-emerald-50/40 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-emerald-200 pb-4">
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold tracking-wider text-[var(--success)] uppercase">
                Pratinjau &amp; Sunting Sebelum Disimpan · {stagedQuestions.length} Soal Siap
              </p>
              <input
                type="text"
                maxLength={120}
                value={stagedTitle}
                onChange={(e) => setStagedTitle(e.target.value)}
                aria-label="Judul paket soal"
                className="mt-1.5 w-full max-w-lg rounded-lg border border-emerald-300 bg-white px-3 py-1.5 font-display text-lg font-semibold text-[var(--foreground)] focus:border-[var(--primary)] focus:outline-none"
              />
            </div>

            <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={() => void handleSaveStagedQuiz(true)}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[var(--primary)] px-4 text-xs font-semibold text-white hover:bg-[var(--primary-hover)] sm:w-auto"
              >
                <Play className="h-4 w-4 shrink-0" aria-hidden="true" />
                Simpan &amp; Mulai Latihan
              </button>
              <button
                type="button"
                onClick={() => void handleSaveStagedQuiz(false)}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-white px-4 text-xs font-semibold text-[var(--foreground)] hover:bg-[var(--surface)] sm:w-auto"
              >
                Simpan ke Bank Soal
              </button>
              <button
                type="button"
                onClick={() => setStagedQuestions([])}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg px-3 text-xs font-medium text-[var(--muted)] hover:text-[var(--danger)]"
              >
                Batal
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {stagedQuestions.map((q, idx) => {
              const isEditing = editingIndex === idx;
              return (
                <article
                  key={q.id}
                  className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted)]">
                    <span className="font-semibold text-[var(--foreground)]">
                      Soal {idx + 1} · {q.topicTag} · Kunci:{' '}
                      <strong className="font-mono text-[var(--success)]">
                        {OPTION_LETTERS[q.answerIndex]}
                      </strong>
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingIndex(isEditing ? null : idx)}
                        className="inline-flex items-center gap-1 font-medium text-[var(--primary)] hover:underline"
                      >
                        <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                        {isEditing ? 'Selesai Sunting' : 'Sunting'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemoveStagedQuestion(idx)}
                        className="inline-flex items-center gap-1 font-medium text-[var(--danger)] hover:underline"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Hapus
                      </button>
                    </div>
                  </div>

                  {isEditing ? (
                    <div className="mt-3 space-y-3">
                      <div>
                        <label className="block text-[11px] font-medium text-[var(--muted)]">
                          Pertanyaan (mendukung rumus $...$)
                        </label>
                        <textarea
                          rows={3}
                          value={q.stem}
                          onChange={(e) =>
                            handleUpdateStagedQuestion(idx, (cur) => ({ ...cur, stem: e.target.value }))
                          }
                          className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] p-2.5 text-sm text-[var(--foreground)]"
                        />
                      </div>
                      <div className="grid gap-2 sm:grid-cols-2">
                        {q.options.map((opt, optIdx) => (
                          <div key={optIdx} className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                handleUpdateStagedQuestion(idx, (cur) => ({ ...cur, answerIndex: optIdx }))
                              }
                              title="Jadikan kunci jawaban"
                              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-bold ${
                                q.answerIndex === optIdx
                                  ? 'border-emerald-500 bg-emerald-50 text-[var(--success)]'
                                  : 'border-[var(--border)] bg-[var(--surface)] text-[var(--muted)]'
                              }`}
                            >
                              {OPTION_LETTERS[optIdx]}
                            </button>
                            <input
                              type="text"
                              value={opt}
                              onChange={(e) =>
                                handleUpdateStagedQuestion(idx, (cur) => ({
                                  ...cur,
                                  options: cur.options.map((o, i) => (i === optIdx ? e.target.value : o)),
                                }))
                              }
                              className="min-h-[38px] flex-1 rounded-lg border border-[var(--border)] bg-[var(--background)] px-2.5 text-xs text-[var(--foreground)]"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="mt-2 text-sm leading-relaxed text-[var(--foreground)]">
                        <MathText content={q.stem} />
                      </div>
                      <div className="mt-2.5 grid gap-1.5 sm:grid-cols-2">
                        {q.options.map((opt, optIdx) => (
                          <div
                            key={optIdx}
                            className={`rounded-lg border px-3 py-1.5 text-xs ${
                              optIdx === q.answerIndex
                                ? 'border-emerald-300 bg-emerald-50 font-medium text-emerald-950'
                                : 'border-[var(--border)] bg-[var(--surface)]/50 text-[var(--muted)]'
                            }`}
                          >
                            <span className="mr-1.5 font-mono font-bold">{OPTION_LETTERS[optIdx]}.</span>
                            <MathText content={opt} inline />
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Saved Uploaded Question Decks */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold text-[var(--foreground)]">
            Bank Soal Unggahan Saya
          </h2>
          <span className="font-mono text-xs text-[var(--muted)]">
            {state.uploadedQuizzes.length} paket tersimpan
          </span>
        </div>

        {state.uploadedQuizzes.length === 0 ? (
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 text-center text-sm text-[var(--muted)]">
            Belum ada paket soal unggahan. Unggah foto lembar soal, PDF, atau CSV di atas untuk mulai berlatih dengan soalmu sendiri.
          </div>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {state.uploadedQuizzes.map((deck) => {
              const subjName = SUBJECT_BY_ID[deck.subjectId]?.shortName || 'Umum';
              const isConfirming = confirmDeleteId === deck.quizId;
              return (
                <article
                  key={deck.quizId}
                  className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--card)] p-4"
                >
                  <div>
                    <p className="text-xs text-[var(--muted)]">
                      {subjName} · {sourceLabel(deck.sourceType)} ·{' '}
                      <span className="font-mono font-semibold text-[var(--foreground)]">
                        {deck.questions.length} soal
                      </span>
                    </p>
                    <h3 className="mt-1 font-display text-lg font-semibold text-[var(--foreground)]">
                      {deck.title}
                    </h3>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => onStartUploadedQuiz(deck, false)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[var(--primary)] px-3.5 text-xs font-semibold text-white hover:bg-[var(--primary-hover)]"
                      >
                        <Play className="h-3.5 w-3.5" aria-hidden="true" />
                        Latihan
                      </button>
                      <button
                        type="button"
                        onClick={() => onStartUploadedQuiz(deck, true)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 text-xs font-semibold text-[var(--foreground)] hover:bg-[var(--border)]/40"
                      >
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        Simulasi Timer
                      </button>
                    </div>

                    {isConfirming ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            void deleteUploadedQuiz(deck.quizId);
                            setConfirmDeleteId(null);
                          }}
                          className="min-h-[36px] rounded-lg bg-[var(--danger)] px-2.5 text-xs font-semibold text-white"
                        >
                          Hapus
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="min-h-[36px] rounded-lg border border-[var(--border)] px-2.5 text-xs text-[var(--muted)]"
                        >
                          Batal
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(deck.quizId)}
                        aria-label={`Hapus paket ${deck.title}`}
                        className="flex h-9 w-9 items-center justify-center rounded-lg text-[var(--muted)] hover:bg-red-50 hover:text-[var(--danger)]"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
