import type { Chapter, CurriculumTrack, Question, SubjectBundle } from '../types/learning.js';
import { CHAPTER_TO_SUBJECT_ID, SUBJECTS_META } from '../config/examConfig.js';

const bundleCache = new Map<string, SubjectBundle>();

/**
 * Memuat konten satu mata pelajaran secara malas (lazy chunk per mapel)
 * dan menyimpannya di cache memori untuk pembacaan instan berikutnya.
 */
export async function loadSubjectBundle(subjectId: string): Promise<SubjectBundle> {
  const cached = bundleCache.get(subjectId);
  if (cached) return cached;

  let bundle: SubjectBundle;
  switch (subjectId) {
    case 'mat': {
      const mod = await import('./subjects/mat.js');
      bundle = mod.matBundle;
      break;
    }
    case 'lbi': {
      const mod = await import('./subjects/lbi.js');
      bundle = mod.lbiBundle;
      break;
    }
    case 'pu': {
      const mod = await import('./subjects/pu.js');
      bundle = mod.puBundle;
      break;
    }
    case 'fis': {
      const mod = await import('./subjects/fis.js');
      bundle = mod.fisBundle;
      break;
    }
    case 'kim': {
      const mod = await import('./subjects/kim.js');
      bundle = mod.kimBundle;
      break;
    }
    case 'bio': {
      const mod = await import('./subjects/bio.js');
      bundle = mod.bioBundle;
      break;
    }
    case 'mtkw': {
      const mod = await import('./subjects/mtkw.js');
      bundle = mod.mtkwBundle;
      break;
    }
    case 'mtkl': {
      const mod = await import('./subjects/mtkl.js');
      bundle = mod.mtklBundle;
      break;
    }
    case 'pai': {
      const mod = await import('./subjects/pai.js');
      bundle = mod.paiBundle;
      break;
    }
    case 'sos': {
      const mod = await import('./subjects/sos.js');
      bundle = mod.sosBundle;
      break;
    }
    case 'biop': {
      const mod = await import('./subjects/biop.js');
      bundle = mod.biopBundle;
      break;
    }
    case 'inf': {
      const mod = await import('./subjects/inf.js');
      bundle = mod.infBundle;
      break;
    }
    default:
      throw new Error(`Mata pelajaran tidak ditemukan: ${subjectId}`);
  }

  bundleCache.set(subjectId, bundle);
  return bundle;
}

export async function loadAllSubjectBundles(): Promise<SubjectBundle[]> {
  return Promise.all(SUBJECTS_META.map((s) => loadSubjectBundle(s.id)));
}

export async function loadUtbkSubjectBundles(): Promise<SubjectBundle[]> {
  const utbkSubjects = SUBJECTS_META.filter((s) => s.track === 'utbk');
  return Promise.all(utbkSubjects.map((s) => loadSubjectBundle(s.id)));
}

export async function loadChapterById(chapterId: string): Promise<Chapter | null> {
  const subjectId = CHAPTER_TO_SUBJECT_ID[chapterId];
  if (!subjectId) return null;
  const bundle = await loadSubjectBundle(subjectId);
  return bundle.chapters.find((ch) => ch.id === chapterId) ?? null;
}

export async function loadQuestionsByIds(questionIds: readonly string[]): Promise<Question[]> {
  const neededSubjects = new Set<string>();
  for (const qId of questionIds) {
    const prefix = qId.split('-')[0];
    if (prefix) neededSubjects.add(prefix);
  }
  const bundles = await Promise.all(
    Array.from(neededSubjects).map((sid) => loadSubjectBundle(sid).catch(() => null))
  );
  const byId = new Map<string, Question>();
  for (const b of bundles) {
    if (!b) continue;
    for (const q of b.questions) {
      byId.set(q.id, q);
    }
  }
  return questionIds.map((id) => byId.get(id)).filter((q): q is Question => Boolean(q));
}

export const CHAPTER_SUMMARIES_INDEX: Array<{
  id: string;
  subjectId: string;
  track: CurriculumTrack;
  title: string;
}> = [
  { id: 'mtkw-01-pencacahan-permutasi-kombinasi', subjectId: 'mtkw', track: 'psas', title: 'Kaidah Pencacahan, Permutasi & Kombinasi' },
  { id: 'mtkw-02-peluang-kejadian', subjectId: 'mtkw', track: 'psas', title: 'Ruang Sampel, Peluang & Frekuensi Harapan' },
  { id: 'mtkw-03-bunga-anuitas', subjectId: 'mtkw', track: 'psas', title: 'Bunga Tunggal, Bunga Majemuk & Anuitas' },
  { id: 'mtkl-01-irisan-kerucut', subjectId: 'mtkl', track: 'psas', title: 'Irisan Kerucut: Lingkaran & Elips' },
  { id: 'mtkl-02-turunan-fungsi', subjectId: 'mtkl', track: 'psas', title: 'Turunan Fungsi Aljabar & Trigonometri' },
  { id: 'mtkl-03-limit-fungsi', subjectId: 'mtkl', track: 'psas', title: 'Limit Fungsi Aljabar, Trigonometri, Tak Hingga & Aplikasinya (Plus UH Hal. 70–71)' },
  { id: 'pai-01-sabar-iman-akhlak', subjectId: 'pai', track: 'psas', title: 'Sabar dalam Ujian, Iman–Islam–Ihsan & Menjauhi Munafik/Keras Hati' },
  { id: 'pai-02-hukum-waris-faraid', subjectId: 'pai', track: 'psas', title: 'Hukum Waris Islam (Faraid) & Peta Ashabul Furud' },
  { id: 'sos-01-globalisasi-perkembangan', subjectId: 'sos', track: 'psas', title: 'Globalisasi: Pengertian, Ciri, Perkembangan & Faktor Pendorong' },
  { id: 'sos-02-dampak-globalisasi', subjectId: 'sos', track: 'psas', title: 'Dampak Globalisasi di Bidang Ekonomi, Sosial Budaya, Politik & Lingkungan' },
  { id: 'sos-03-masyarakat-era-digital', subjectId: 'sos', track: 'psas', title: 'Kehidupan Masyarakat Digital, Peluang, Tantangan & Etika AI' },
  { id: 'biop-01-pertumbuhan-perkembangan', subjectId: 'biop', track: 'psas', title: 'Pertumbuhan & Perkembangan Tumbuhan (Perkecambahan, Meristem & Hormon)' },
  { id: 'biop-02-enzim-katabolisme', subjectId: 'biop', track: 'psas', title: 'Enzim & Katabolisme: Respirasi Aerob, Anaerob & Video Hafalan' },
  { id: 'biop-03-anabolisme-fotosintesis', subjectId: 'biop', track: 'psas', title: 'Anabolisme: Fotosintesis (C3, C4, CAM) & Kemosintesis' },
  { id: 'biop-04-substansi-genetik', subjectId: 'biop', track: 'psas', title: 'Substansi Materi Genetik (Kromosom, DNA, RNA) & Sintesis Protein' },
  { id: 'biop-05-pembelahan-sel', subjectId: 'biop', track: 'psas', title: 'Pembelahan Sel (Amitosis, Mitosis, Meiosis) & Gametogenesis' },
  { id: 'inf-01-konsep-web-protokol', subjectId: 'inf', track: 'psas', title: 'Konsep Dasar Website, Peran Browser, HTTP vs HTTPS & Struktur URL' },
  { id: 'inf-02-html-css-responsif', subjectId: 'inf', track: 'psas', title: 'Struktur HTML5 Semantik, CSS Box Model & Tata Letak Responsif' },
  { id: 'inf-03-domain-hosting-keamanan', subjectId: 'inf', track: 'psas', title: 'Nama Domain, Jenis Web Hosting, DNS & Praktik Keamanan Web' },
  { id: 'mat-01-aljabar-kontekstual', subjectId: 'mat', track: 'utbk', title: 'Aljabar & Fungsi dalam Konteks' },
  { id: 'mat-02-geometri-pengukuran', subjectId: 'mat', track: 'utbk', title: 'Geometri & Pengukuran' },
  { id: 'mat-03-statistika-peluang', subjectId: 'mat', track: 'utbk', title: 'Statistika & Peluang' },
  { id: 'lbi-01-informasi-tersurat', subjectId: 'lbi', track: 'utbk', title: 'Informasi Tersurat & Ide Pokok' },
  { id: 'lbi-02-inferensi', subjectId: 'lbi', track: 'utbk', title: 'Inferensi & Makna Tersirat' },
  { id: 'lbi-03-evaluasi-refleksi', subjectId: 'lbi', track: 'utbk', title: 'Evaluasi & Refleksi Teks' },
  { id: 'pu-01-deduktif', subjectId: 'pu', track: 'utbk', title: 'Penalaran Deduktif' },
  { id: 'pu-02-induktif', subjectId: 'pu', track: 'utbk', title: 'Penalaran Induktif' },
  { id: 'pu-03-kuantitatif', subjectId: 'pu', track: 'utbk', title: 'Penalaran Kuantitatif' },
  { id: 'fis-01-kinematika', subjectId: 'fis', track: 'mapel', title: 'Kinematika Gerak Lurus & Parabola' },
  { id: 'fis-02-newton-energi', subjectId: 'fis', track: 'mapel', title: 'Hukum Newton, Usaha & Energi' },
  { id: 'fis-03-listrik-dinamis', subjectId: 'fis', track: 'mapel', title: 'Listrik Dinamis' },
  { id: 'kim-01-mol-stoikiometri', subjectId: 'kim', track: 'mapel', title: 'Konsep Mol & Stoikiometri' },
  { id: 'kim-02-larutan', subjectId: 'kim', track: 'mapel', title: 'Konsentrasi Larutan & Sifat Koligatif' },
  { id: 'kim-03-asam-basa', subjectId: 'kim', track: 'mapel', title: 'Asam-Basa, pH & Larutan Penyangga' },
  { id: 'bio-01-sel', subjectId: 'bio', track: 'mapel', title: 'Struktur & Fungsi Sel' },
  { id: 'bio-02-pembelahan', subjectId: 'bio', track: 'mapel', title: 'Pembelahan Sel (Mitosis & Meiosis)' },
  { id: 'bio-03-pewarisan', subjectId: 'bio', track: 'mapel', title: 'Pewarisan Sifat & Variasi' },
];
