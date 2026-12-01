import React, { useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Camera,
  ClipboardCheck,
  Database,
  FileText,
  Loader2,
  Lock,
  MessageSquare,
  Plus,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext.js';
import { SUBJECT_BY_ID, SUBJECTS_META } from '../config/examConfig.js';
import { formatFileSize, prepareUploadedFile, type PreparedUploadFile } from '../lib/image-upload.js';
import type { LksMaterialRecord, Question, UploadedQuizRecord } from '../types/learning.js';
import { FormulaBlock, MathText } from './MathText.js';

interface LksRagPanelProps {
  onAskTutorLks: (materialId: string) => void;
  onStartQuizFromLks: (record: UploadedQuizRecord) => void;
}

export function LksRagPanel({ onAskTutorLks, onStartQuizFromLks }: LksRagPanelProps) {
  const {
    user,
    state,
    signInWithGoogle,
    getIdToken,
    saveLksMaterial,
    deleteLksMaterial,
    saveUploadedQuiz,
    addToast,
  } = useLearning();

  const [subjectId, setSubjectId] = useState('mat');
  const [titleDraft, setTitleDraft] = useState('');
  const [pages, setPages] = useState<PreparedUploadFile[]>([]);
  const [rawText, setRawText] = useState('');
  const [ingesting, setIngesting] = useState(false);
  const [generatingQuizId, setGeneratingQuizId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [selectedMaterialId, setSelectedMaterialId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const activeMaterial: LksMaterialRecord | null = useMemo(() => {
    if (state.lksMaterials.length === 0) return null;
    if (selectedMaterialId) {
      const found = state.lksMaterials.find((m) => m.materialId === selectedMaterialId);
      if (found) return found;
    }
    return state.lksMaterials[0] ?? null;
  }, [selectedMaterialId, state.lksMaterials]);

  const handleFilesSelected = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setErrorMsg(null);
    const slots = Math.max(0, 5 - pages.length);
    const picked = Array.from(fileList).slice(0, slots);
    if (picked.length === 0) {
      setErrorMsg('Maksimal 5 foto halaman LKS per materi.');
      return;
    }

    const prepared: PreparedUploadFile[] = [];
    for (const f of picked) {
      try {
        prepared.push(await prepareUploadedFile(f));
      } catch (err) {
        setErrorMsg(err instanceof Error ? err.message : `Gagal memproses ${f.name}.`);
      }
    }
    if (prepared.length > 0) {
      setPages((prev) => [...prev, ...prepared].slice(0, 5));
    }
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleIngestLks = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || ingesting) return;
    if (pages.length === 0 && rawText.trim().length < 40) {
      setErrorMsg('Unggah minimal 1 foto halaman LKS/PDF atau tempel catatan materi minimal 40 karakter.');
      return;
    }

    setIngesting(true);
    setErrorMsg(null);
    try {
      const token = await getIdToken();
      if (!token) throw new Error('Sesi Google tidak ditemukan. Silakan masuk ulang.');

      const res = await fetch('/api/lks/ingest', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          subjectId,
          title: titleDraft.trim() || undefined,
          pages: pages.map((p) => ({
            name: p.name,
            mimeType: p.mimeType,
            base64: p.base64,
          })),
          rawText: rawText.trim() || undefined,
        }),
      });

      const body = (await res.json().catch(() => ({}))) as Partial<LksMaterialRecord> & {
        error?: string;
      };

      if (!res.ok || !body.materialId || !Array.isArray(body.chunks) || body.chunks.length === 0) {
        throw new Error(body.error || 'Gagal membaca dan mengindeks foto LKS. Coba lagi dengan foto lebih tajam.');
      }

      const now = Date.now();
      const record: LksMaterialRecord = {
        materialId: body.materialId,
        title: body.title || titleDraft.trim() || 'Materi LKS',
        subjectId: body.subjectId || subjectId,
        summary: body.summary || '',
        keyPoints: body.keyPoints || [],
        keyFormulas: body.keyFormulas || [],
        pageCount: body.pageCount || Math.max(1, pages.length),
        chunks: body.chunks,
        embeddingModel: body.embeddingModel || 'gemini-embedding-2',
        createdAt: now,
        updatedAt: now,
      };

      await saveLksMaterial(record);
      setSelectedMaterialId(record.materialId);
      setPages([]);
      setRawText('');
      setTitleDraft('');
      addToast(
        `Materi LKS "${record.title}" berhasil diolah RAG (${record.chunks.length} potongan terindeks)!`,
        'success'
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal memproses foto LKS.');
    } finally {
      setIngesting(false);
    }
  };

  const handleGenerateQuizFromLks = async (material: LksMaterialRecord) => {
    if (!user || generatingQuizId) return;
    setGeneratingQuizId(material.materialId);
    setErrorMsg(null);
    try {
      const token = await getIdToken();
      if (!token) throw new Error('Sesi Google tidak ditemukan.');

      const res = await fetch('/api/lks/generate-quiz', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          materialTitle: material.title,
          subjectId: material.subjectId,
          difficulty: 'sedang',
          count: 4,
          chunks: material.chunks.map((c) => ({
            id: c.id,
            materialId: material.materialId,
            materialTitle: material.title,
            pageLabel: c.pageLabel,
            heading: c.heading,
            text: c.text,
          })),
        }),
      });

      const body = (await res.json().catch(() => ({}))) as {
        quizId?: string;
        title?: string;
        subjectId?: string;
        questions?: Question[];
        error?: string;
      };

      if (!res.ok || !body.quizId || !Array.isArray(body.questions) || body.questions.length === 0) {
        throw new Error(body.error || 'Gagal menyusun soal latihan dari LKS ini.');
      }

      const now = Date.now();
      const quizRecord: UploadedQuizRecord = {
        quizId: body.quizId,
        title: body.title || `Latihan LKS: ${material.title}`,
        subjectId: body.subjectId || material.subjectId,
        sourceType: 'lks',
        questions: body.questions,
        createdAt: now,
        updatedAt: now,
      };

      await saveUploadedQuiz(quizRecord);
      addToast(`${quizRecord.questions.length} soal latihan dari LKS siap dikerjakan!`, 'success');
      onStartQuizFromLks(quizRecord);
    } catch (err) {
      addToast(err instanceof Error ? err.message : 'Gagal membuat soal dari LKS.', 'danger');
    } finally {
      setGeneratingQuizId(null);
    }
  };

  if (!user) {
    return (
      <div className="mx-auto max-w-3xl rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-8">
        <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[var(--primary)] uppercase">
          <Lock className="h-4 w-4" aria-hidden="true" />
          <span>Memerlukan Akun Google</span>
        </div>
        <h2 className="mt-2 font-display text-2xl font-semibold text-[var(--foreground)]">
          Scan Foto LKS &amp; Olah Materi dengan RAG
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
          Masuk dengan Google agar kamu bisa memfoto halaman LKS atau catatan kelasmu, mengekstrak rumus &amp; ringkasan otomatis dengan Vision AI, menyimpannya sebagai indeks vektor RAG pribadi di cloud, lalu bertanya ke Tutor AI yang menjawab langsung merujuk halaman LKS-mu.
        </p>
        <button
          type="button"
          onClick={() => void signInWithGoogle()}
          className="mt-5 inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[var(--primary)] px-5 text-sm font-semibold text-white hover:bg-[var(--primary-hover)]"
        >
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          Masuk dengan Google Sekarang
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* LKS Photo Upload & RAG Ingestion Form */}
      <form
        onSubmit={(e) => void handleIngestLks(e)}
        className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4 sm:p-6"
      >
        <p className="text-xs font-semibold tracking-wider text-[var(--primary)] uppercase">
          Pipeline Foto LKS → Ekstraksi Markdown &amp; KaTeX → Indeks Vektor RAG
        </p>
        <h2 className="mt-1 font-display text-xl font-semibold text-[var(--foreground)] sm:text-2xl">
          Input Materi dari Foto LKS atau Catatan
        </h2>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Foto hingga 5 halaman LKS (JPG/PNG/WebP) atau unggah PDF. AI akan membaca isi materi &amp; rumus, memecahnya menjadi potongan semantik, lalu membuat vektor embedding agar Tutor AI dapat menjawab pertanyaanmu berdasarkan halaman LKS tersebut.
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="min-w-0">
            <label htmlFor="lks-title" className="block text-xs font-medium text-[var(--muted)]">
              Judul Materi LKS (Opsional — diisi otomatis dari isi foto)
            </label>
            <input
              id="lks-title"
              type="text"
              maxLength={120}
              value={titleDraft}
              onChange={(e) => setTitleDraft(e.target.value)}
              placeholder="Contoh: LKS Kimia Bab Larutan Penyangga Hal. 42–45"
              className="mt-1 min-h-[44px] w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 text-sm text-[var(--foreground)] focus:border-[var(--primary)] focus:outline-none"
            />
          </div>
          <div className="min-w-0">
            <label htmlFor="lks-subject" className="block text-xs font-medium text-[var(--muted)]">
              Mata Pelajaran
            </label>
            <select
              id="lks-subject"
              value={subjectId}
              onChange={(e) => setSubjectId(e.target.value)}
              className="mt-1 min-h-[44px] w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 text-sm text-[var(--foreground)]"
            >
              {SUBJECTS_META.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.track === 'psas' ? 'PSAS XII' : s.track === 'utbk' ? 'UTBK' : 'SMA'})
                </option>
              ))}
              <option value="umum">Lainnya / Mapel SMA Umum</option>
            </select>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--surface)]/70 p-6 text-center">
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp,application/pdf"
            onChange={(e) => void handleFilesSelected(e.target.files)}
            className="hidden"
          />
          <Camera className="mx-auto h-7 w-7 text-[var(--primary)]" aria-hidden="true" />
          <p className="mt-2 text-sm font-medium text-[var(--foreground)]">
            Ambil atau pilih foto halaman LKS / buku catatan (maks 5 halaman)
          </p>
          <p className="mt-1 text-xs text-[var(--muted)]">
            Pastikan tulisan &amp; rumus terlihat jelas. Foto hanya diproses untuk ekstraksi teks &amp; vektor RAG — gambar mentah tidak disimpan di database.
          </p>
          <button
            type="button"
            disabled={pages.length >= 5}
            onClick={() => fileInputRef.current?.click()}
            className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--card)] px-4 text-xs font-semibold text-[var(--foreground)] hover:bg-[var(--background)] disabled:opacity-50"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            {pages.length > 0 ? `Tambah Foto LKS (${pages.length}/5)` : 'Pilih Foto LKS / PDF'}
          </button>
        </div>

        {pages.length > 0 && (
          <div className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
            {pages.map((p, idx) => (
              <div
                key={p.id}
                className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--background)] p-2.5"
              >
                {p.previewUrl ? (
                  <img
                    src={p.previewUrl}
                    alt={`Halaman LKS ${idx + 1}`}
                    className="h-14 w-14 shrink-0 rounded-lg border border-[var(--border)] object-cover"
                  />
                ) : (
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--primary)]">
                    <FileText className="h-6 w-6" aria-hidden="true" />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-[var(--foreground)]">
                    Hal. {idx + 1} · {p.name}
                  </p>
                  <p className="text-[11px] text-[var(--muted)]">{formatFileSize(p.sizeBytes)}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setPages((prev) => prev.filter((item) => item.id !== p.id))}
                  aria-label={`Hapus ${p.name}`}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[var(--muted)] hover:bg-red-50 hover:text-[var(--danger)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="mt-4">
          <label htmlFor="lks-extra-notes" className="block text-xs font-medium text-[var(--muted)]">
            Teks Materi / Catatan Tambahan (Opsional — bisa dipakai tanpa foto juga)
          </label>
          <textarea
            id="lks-extra-notes"
            rows={2}
            maxLength={15000}
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
            placeholder="Tempel ringkasan materi kelas atau keterangan tambahan halaman LKS..."
            className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] p-3 text-sm text-[var(--foreground)] focus:border-[var(--primary)] focus:outline-none"
          />
        </div>

        {errorMsg && (
          <div className="mt-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs text-[var(--danger)]">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{errorMsg}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={ingesting || (pages.length === 0 && rawText.trim().length < 40)}
          className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-5 text-sm font-semibold text-white hover:bg-[var(--primary-hover)] disabled:opacity-50"
        >
          {ingesting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Membaca Foto LKS &amp; Membangun Indeks Vektor RAG...
            </>
          ) : (
            <>
              <Database className="h-4 w-4" aria-hidden="true" />
              Olah Foto LKS ke Indeks RAG
            </>
          )}
        </button>
      </form>

      {/* Saved LKS RAG Library + Reader */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold text-[var(--foreground)]">
            Perpustakaan LKS Terindeks RAG
          </h2>
          <span className="font-mono text-xs text-[var(--muted)]">
            {state.lksMaterials.length} materi tersimpan
          </span>
        </div>

        {state.lksMaterials.length === 0 ? (
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 text-center text-sm text-[var(--muted)]">
            Belum ada materi LKS yang diunggah. Foto halaman LKS di atas agar bisa diringkas, dipelajari ulang, dan ditanyakan ke Tutor AI dengan sitasi halaman.
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Sidebar list of LKS materials */}
            <div className="space-y-2.5 lg:col-span-4">
              {state.lksMaterials.map((mat) => {
                const isSelected = activeMaterial?.materialId === mat.materialId;
                const subjName = SUBJECT_BY_ID[mat.subjectId]?.shortName || 'Umum';
                const hasVectors = mat.chunks.some((c) => Array.isArray(c.embedding) && c.embedding.length > 0);
                return (
                  <button
                    key={mat.materialId}
                    type="button"
                    onClick={() => setSelectedMaterialId(mat.materialId)}
                    className={`w-full rounded-xl border p-3.5 text-left transition-colors ${
                      isSelected
                        ? 'border-[var(--primary)] bg-[var(--card)] ring-1 ring-[var(--primary)]/20'
                        : 'border-[var(--border)] bg-[var(--surface)]/70 hover:bg-[var(--card)]'
                    }`}
                  >
                    <p className="text-[11px] font-medium text-[var(--muted)]">
                      {subjName} · <span className="font-mono">{mat.pageCount}</span> hal ·{' '}
                      <span className="font-mono">{mat.chunks.length}</span> potongan RAG
                    </p>
                    <p className="mt-1 line-clamp-2 font-display text-base font-semibold text-[var(--foreground)]">
                      {mat.title}
                    </p>
                    <p className="mt-1 text-[11px] text-[var(--success)]">
                      {hasVectors ? 'Indeks vektor semantik aktif' : 'Indeks pencarian teks aktif'}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active LKS Material Editorial Reader */}
            {activeMaterial && (
              <article className="min-w-0 space-y-6 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4 sm:p-7 lg:col-span-8">
                <header className="border-b border-[var(--border)] pb-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-[var(--muted)]">
                        {SUBJECT_BY_ID[activeMaterial.subjectId]?.name || 'Materi LKS'} ·{' '}
                        <span className="font-mono">{activeMaterial.pageCount}</span> halaman ·{' '}
                        <span className="font-mono">{activeMaterial.chunks.length}</span> potongan RAG (
                        {activeMaterial.embeddingModel || 'RAG'})
                      </p>
                      <h3 className="mt-1 font-display text-xl font-semibold text-[var(--foreground)] sm:text-2xl">
                        {activeMaterial.title}
                      </h3>
                    </div>

                    {confirmDeleteId === activeMaterial.materialId ? (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            void deleteLksMaterial(activeMaterial.materialId);
                            setConfirmDeleteId(null);
                          }}
                          className="min-h-[38px] rounded-lg bg-[var(--danger)] px-3 text-xs font-semibold text-white"
                        >
                          Ya, Hapus
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="min-h-[38px] rounded-lg border border-[var(--border)] px-3 text-xs text-[var(--muted)]"
                        >
                          Batal
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(activeMaterial.materialId)}
                        className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-[var(--border)] px-3 text-xs font-medium text-[var(--muted)] hover:border-red-200 hover:text-[var(--danger)]"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Hapus
                      </button>
                    )}
                  </div>

                  {/* Direct RAG Actions */}
                  <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                    <button
                      type="button"
                      onClick={() => onAskTutorLks(activeMaterial.materialId)}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[var(--primary)] px-4 text-xs font-semibold text-white hover:bg-[var(--primary-hover)] sm:w-auto"
                    >
                      <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
                      Tanya Tutor AI (Mode RAG LKS Ini)
                    </button>
                    <button
                      type="button"
                      disabled={generatingQuizId === activeMaterial.materialId}
                      onClick={() => void handleGenerateQuizFromLks(activeMaterial)}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[var(--primary)] bg-[var(--card)] px-4 text-xs font-semibold text-[var(--primary)] hover:bg-blue-50 disabled:opacity-50 sm:w-auto"
                    >
                      {generatingQuizId === activeMaterial.materialId ? (
                        <>
                          <Loader2 className="h-4 w-4 shrink-0 animate-spin" aria-hidden="true" />
                          Menyusun Latihan dari LKS...
                        </>
                      ) : (
                        <>
                          <ClipboardCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                          Buat 4 Soal Latihan dari LKS Ini
                        </>
                      )}
                    </button>
                  </div>
                </header>

                {/* Summary & Key Points */}
                <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
                  <h4 className="text-xs font-semibold tracking-wider text-[var(--muted)] uppercase">
                    Ringkasan Materi LKS
                  </h4>
                  <div className="mt-2 text-sm leading-relaxed text-[var(--foreground)]">
                    <MathText content={activeMaterial.summary} />
                  </div>
                  {activeMaterial.keyPoints.length > 0 && (
                    <ul className="mt-3 list-disc space-y-1.5 border-t border-[var(--border)] pt-3 pl-5 text-sm text-[var(--foreground)]">
                      {activeMaterial.keyPoints.map((kp, i) => (
                        <li key={i}>
                          <MathText content={kp} inline />
                        </li>
                      ))}
                    </ul>
                  )}
                </section>

                {/* Key Formulas */}
                {activeMaterial.keyFormulas.length > 0 && (
                  <section className="space-y-2.5">
                    <h4 className="font-display text-lg font-semibold text-[var(--foreground)]">
                      Rumus Kunci dari LKS
                    </h4>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {activeMaterial.keyFormulas.map((f, i) => (
                        <FormulaBlock key={i} label={f.label} tex={f.tex} />
                      ))}
                    </div>
                  </section>
                )}

                {/* Indexed RAG Chunks */}
                <section className="space-y-3">
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                    <h4 className="font-display text-lg font-semibold text-[var(--foreground)]">
                      Isi Transkripsi LKS (Terindeks RAG)
                    </h4>
                  </div>
                  <div className="space-y-3">
                    {activeMaterial.chunks.map((chunk) => (
                      <div
                        key={chunk.id}
                        className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-4"
                      >
                        <p className="text-xs font-semibold text-[var(--primary)]">
                          {chunk.pageLabel} · {chunk.heading}
                        </p>
                        <div className="mt-2 text-sm leading-relaxed text-[var(--foreground)]">
                          <MathText content={chunk.text} />
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </article>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
