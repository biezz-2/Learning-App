import type { SubjectMeta } from '../types/learning.js';

/**
 * Konfigurasi format ujian SNBT & kurikulum terpusat.
 * Mengacu pada format SNBT 2026 (total 160 soal, 195 menit).
 * Verifikasi ulang ke snpmb.id untuk pembaruan SNBT 2027.
 */
export const EXAM_CONFIG = {
  referenceYear: 2026,
  totalOfficialQuestions: 160,
  totalOfficialMinutes: 195,
  miniTryoutSecondsPerQuestion: 70,
  miniTryoutSizeOptions: [10, 20, 30] as const,
  defaultMiniTryoutSize: 20,
  disclaimerText:
    'Skor ini adalah persentase jawaban benar pada soal latihan, bukan skor UTBK. UTBK-SNBT resmi memakai penskoran berbasis IRT. Aplikasi ini tidak berafiliasi dengan SNPMB/BPPP.',
  upcomingSnbtSubtests: [
    { name: 'Pengetahuan Kuantitatif', questions: 20, minutes: 20 },
    { name: 'Pemahaman Bacaan dan Menulis', questions: 20, minutes: 25 },
    { name: 'Pengetahuan dan Pemahaman Umum', questions: 20, minutes: 15 },
    { name: 'Literasi Bahasa Inggris', questions: 20, minutes: 30 },
  ],
} as const;

export const SUBJECTS_META: SubjectMeta[] = [
  {
    id: 'mat',
    name: 'Penalaran Matematika',
    shortName: 'Matematika',
    track: 'utbk',
    tagline: 'Pemodelan aljabar, geometri terapan, dan analisis data kontekstual',
    description:
      'Melatih kemampuan memecahkan persoalan kehidupan nyata menggunakan konsep fungsi, geometri, statistika, dan peluang sesuai kompetensi Tes Literasi SNBT.',
    snbtQuestionCount: 20,
    snbtDurationMinutes: 30,
    accentHex: '#1D4ED8',
    chapterIds: [
      'mat-01-aljabar-kontekstual',
      'mat-02-geometri-pengukuran',
      'mat-03-statistika-peluang',
    ],
  },
  {
    id: 'lbi',
    name: 'Literasi Bahasa Indonesia',
    shortName: 'Literasi BI',
    track: 'utbk',
    tagline: 'Memahami teks panjang, inferensi tersirat, dan evaluasi argumen',
    description:
      'Mengasah ketelitian menemukan informasi tersurat, menyimpulkan makna tersirat, serta menilai koherensi dan validitas argumen dalam bacaan akademik maupun populer.',
    snbtQuestionCount: 30,
    snbtDurationMinutes: 45,
    accentHex: '#0F766E',
    chapterIds: [
      'lbi-01-informasi-tersurat',
      'lbi-02-inferensi',
      'lbi-03-evaluasi-refleksi',
    ],
  },
  {
    id: 'pu',
    name: 'Penalaran Umum',
    shortName: 'Penalaran',
    track: 'utbk',
    tagline: 'Logika deduktif, pola induktif, dan penalaran kuantitatif cepat',
    description:
      'Membangun ketepatan menarik simpulan sahih dari premis silogisme, mengenali pola data induktif, serta berhitung taktis tanpa terjebak informasi pengecoh.',
    snbtQuestionCount: 30,
    snbtDurationMinutes: 30,
    accentHex: '#4338CA',
    chapterIds: ['pu-01-deduktif', 'pu-02-induktif', 'pu-03-kuantitatif'],
  },
  {
    id: 'fis',
    name: 'Fisika SMA',
    shortName: 'Fisika',
    track: 'mapel',
    tagline: 'Kinematika gerak, dinamika Newton, energi, dan rangkaian listrik',
    description:
      'Penguatan konsep inti Fisika SMA untuk ujian sekolah dan TKA: menganalisis gerak benda, hukum kekekalan energi mekanik, serta rangkaian arus searah.',
    accentHex: '#9A4307',
    chapterIds: ['fis-01-kinematika', 'fis-02-newton-energi', 'fis-03-listrik-dinamis'],
  },
  {
    id: 'kim',
    name: 'Kimia SMA',
    shortName: 'Kimia',
    track: 'mapel',
    tagline: 'Konsep mol, stoikiometri reaksi, sifat koligatif, dan pH larutan',
    description:
      'Penguatan materi Kimia SMA untuk ujian sekolah dan TKA: perhitungan stoikiometri pereaksi pembatas, konsentrasi larutan, serta keseimbangan asam-basa dan penyangga.',
    accentHex: '#047857',
    chapterIds: ['kim-01-mol-stoikiometri', 'kim-02-larutan', 'kim-03-asam-basa'],
  },
  {
    id: 'bio',
    name: 'Biologi SMA',
    shortName: 'Biologi',
    track: 'mapel',
    tagline: 'Organel sel, pembelahan mitosis-meiosis, dan pola pewarisan sifat',
    description:
      'Penguatan Biologi SMA untuk ujian sekolah dan TKA: memahami struktur dan transpor sel, siklus pembelahan sel, hingga analisis persilangan genetika Mendel.',
    accentHex: '#6D28D9',
    chapterIds: ['bio-01-sel', 'bio-02-pembelahan', 'bio-03-pewarisan'],
  },
  {
    id: 'mtkw',
    name: 'Matematika Wajib XII (PSAS)',
    shortName: 'Mat. Wajib XII',
    track: 'psas',
    tagline: 'Kaidah pencacahan, permutasi-kombinasi, peluang, bunga majemuk, dan anuitas',
    description:
      'Materi & latihan lengkap sesuai Kisi-Kisi PSAS Matematika Wajib Kelas XII (34 soal: PG, PG Kompleks, Benar/Salah, dan Uraian) lengkap dengan pembahasan langkah demi langkah.',
    accentHex: '#B45309',
    chapterIds: [
      'mtkw-01-pencacahan-permutasi-kombinasi',
      'mtkw-02-peluang-kejadian',
      'mtkw-03-bunga-anuitas',
    ],
  },
  {
    id: 'mtkl',
    name: 'Matematika Lanjutan XII (PSAS)',
    shortName: 'Mat. Lanjutan XII',
    track: 'psas',
    tagline: 'Irisan kerucut (lingkaran & elips), turunan aljabar-trigonometri, serta limit fungsi & soal UH',
    description:
      'Materi & 36 soal latihan PSAS Matematika Lanjutan (Matlan) Kelas XII mencakup Lingkaran, Elips, Turunan Aljabar & Trigonometri, Limit Fungsi, serta seluruh soal UH Hal. 70–71.',
    accentHex: '#7C3AED',
    chapterIds: [
      'mtkl-01-irisan-kerucut',
      'mtkl-02-turunan-fungsi',
      'mtkl-03-limit-fungsi',
    ],
  },
  {
    id: 'pai',
    name: 'PAI Kelas XII (PSAS)',
    shortName: 'PAI XII',
    track: 'psas',
    tagline: 'Sabar dalam ujian, Iman-Islam-Ihsan, menjauhi munafik/keras hati, dan Hukum Waris Islam',
    description:
      'Materi & 35 soal latihan PSAS Pendidikan Agama Islam Kelas XII Semester 1 lengkap dengan dalil Al-Qur\'an & Hadis serta Peta Ashabul Furud Faraid.',
    accentHex: '#0F766E',
    chapterIds: [
      'pai-01-sabar-iman-akhlak',
      'pai-02-hukum-waris-faraid',
    ],
  },
  {
    id: 'sos',
    name: 'Sosiologi Kelas XII (PSAS)',
    shortName: 'Sosiologi XII',
    track: 'psas',
    tagline: 'Globalisasi, Teori Sistem Dunia Wallerstein, dampak 4 bidang, masyarakat digital & etika AI',
    description:
      'Materi & 42 soal latihan sesuai Kisi-Kisi PSAS Sosiologi XII 2026/2027 mencakup Globalisasi, Teori Sistem Dunia Wallerstein, MNC, Dampak Lintas Bidang, Culture Shock, dan Masyarakat Digital.',
    accentHex: '#0369A1',
    chapterIds: [
      'sos-01-globalisasi-perkembangan',
      'sos-02-dampak-globalisasi',
      'sos-03-masyarakat-era-digital',
    ],
  },
  {
    id: 'biop',
    name: 'Biologi Kelas XII (PSAS)',
    shortName: 'Biologi XII',
    track: 'psas',
    tagline: 'Pertumbuhan tumbuhan, enzim & katabolisme, fotosintesis C3-C4-CAM, materi genetik & pembelahan sel',
    description:
      'Materi lengkap PSAS Biologi Kelas XII dengan 47 gambar diagram slide & 2 video lagu hafalan (Glikolisis & Siklus Krebs), 50 flashcard, dan 60 soal latihan.',
    accentHex: '#15803D',
    chapterIds: [
      'biop-01-pertumbuhan-perkembangan',
      'biop-02-enzim-katabolisme',
      'biop-03-anabolisme-fotosintesis',
      'biop-04-substansi-genetik',
      'biop-05-pembelahan-sel',
    ],
  },
  {
    id: 'inf',
    name: 'Informatika Kelas XII (PSAS)',
    shortName: 'Informatika XII',
    track: 'psas',
    tagline: 'Arsitektur web, HTTP/HTTPS, HTML5 semantik, CSS Box Model & responsif, domain, hosting & keamanan',
    description:
      'Materi & 36 soal latihan PSAS Informatika Kelas XII Semester 1 mencakup konsep web, protokol & URL, HTML5, CSS (Cascade, Box Model, Flexbox/Grid, Media Queries), serta Domain, Hosting, DNS & keamanan klien.',
    accentHex: '#4F46E5',
    chapterIds: [
      'inf-01-konsep-web-protokol',
      'inf-02-html-css-responsif',
      'inf-03-domain-hosting-keamanan',
    ],
  },
];

export const SUBJECT_BY_ID: Record<string, SubjectMeta> = Object.fromEntries(
  SUBJECTS_META.map((subject) => [subject.id, subject])
);

export const CHAPTER_TO_SUBJECT_ID: Record<string, string> = Object.fromEntries(
  SUBJECTS_META.flatMap((s) => s.chapterIds.map((chId) => [chId, s.id]))
);

export const ALL_MVP_CHAPTER_IDS: string[] = SUBJECTS_META.flatMap((s) => s.chapterIds);
