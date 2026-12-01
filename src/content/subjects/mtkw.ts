import { SUBJECT_BY_ID } from '../../config/examConfig.js';
import type { SubjectBundle } from '../../types/learning.js';

export const mtkwBundle: SubjectBundle = {
  meta: SUBJECT_BY_ID.mtkw!,
  chapters: [
    {
      id: 'mtkw-01-pencacahan-permutasi-kombinasi',
      subjectId: 'mtkw',
      track: 'psas',
      title: 'Kaidah Pencacahan, Permutasi & Kombinasi',
      readMinutes: 10,
      objectives: [
        'Menghitung banyak rute pulang-pergi dengan syarat tidak melewati jalan yang sama menggunakan aturan perkalian.',
        'Menyusun bilangan ratusan genap atau kelipatan 5 dengan batas nilai (< 600 atau > 400) untuk angka berulang maupun berbeda.',
        'Membedakan kasus permutasi (urutan penting: jabatan, foto sejajar berdampingan/terpisah) dan kombinasi (urutan diabaikan: delegasi, paket menu, jabat tangan).',
      ],
      diagramId: 'mtkw-01-pencacahan-pohon',
      diagramCaption:
        'Peta keputusan cepat Kisi-Kisi PSAS 1–3: pilih Aturan Pengisian Slot, Permutasi (AB ≠ BA), atau Kombinasi (AB = BA).',
      sections: [
        {
          heading: '1. Aturan Perkalian & Pengisian Tempat (Filling Slots)',
          body: `Jika suatu peristiwa terdiri atas beberapa tahap berurutan yang saling melengkapi—tahap pertama memiliki $n_1$ cara, tahap kedua $n_2$ cara, hingga tahap ke-$k$ memiliki $n_k$ cara—maka total cara seluruh rangkaian peristiwa adalah hasil kalinya: $n_1 \\times n_2 \\times \\dots \\times n_k$.

Pada soal **rute pulang-pergi tanpa melewati jalan yang sama**, perhatikan jumlah pilihan yang berkurang tepat $1$ pada arah pulang. Misal dari Gudang A ke B ada $3$ jalan dan dari B ke C ada $5$ jalan. Rute berangkat A→B→C memiliki $3 \\times 5$ pilihan. Saat pulang C→B→A, jalan B–C tersisa $5 - 1 = 4$ pilihan dan jalan A–B tersisa $3 - 1 = 2$ pilihan, sehingga total rute adalah $3 \\times 5 \\times 4 \\times 2 = 120$ cara.

Pada soal **penyusunan bilangan ratusan bersyarat** (misalnya genap, kelipatan $5$, lebih kecil dari $600$, atau lebih besar dari $400$ tanpa angka berulang), aturan emasnya adalah **isi slot yang paling ketat syaratnya terlebih dahulu**, biasanya digit **satuan** (menentukan genap/kelipatan $5$) dan digit **ratusan** (menentukan batas nilai dan tidak boleh $0$). Bila digit $0$ ikut dalam himpunan kartu dan angka tidak boleh berulang, **pecah kasus berdasarkan satuannya** (misalnya satuan $= 0$ dipisah dengan satuan $= 5$), karena keberadaan $0$ di satuan tidak mengurangi pilihan angka ratusan sedangkan angka selain $0$ di satuan mengurangi pilihan ratusan.`,
        },
        {
          heading: '2. Permutasi: Jabatan & Posisi Berfoto Sejajar',
          body: `Permutasi digunakan ketika **urutan penempatan membedakan hasil** ($AB \\neq BA$). Memilih $r$ objek dari $n$ objek berbeda untuk mengisi jabatan spesifik (Ketua, Koordinator, Bendahara) menggunakan:
$$P(n, r) = \\frac{n!}{(n - r)!}$$

Bila ada syarat khusus—misalnya Ketua hanya boleh dipilih dari $2$ kandidat kelas XII dari total $7$ orang—isi posisi Ketua dahulu ($2$ cara), lalu sisanya bebas dari $6$ orang tersisa untuk Koordinator ($6$ cara) dan $5$ orang untuk Bendahara ($5$ cara), menghasilkan $2 \\times 6 \\times 5 = 60$ susunan.

Untuk soal **posisi berfoto sejajar** dengan syarat khusus, kuasai tiga teknik utama yang muncul di Kisi-Kisi PSAS:
1. **Selalu berdampingan (Teknik Blok/Ikat):** Ikat $k$ orang yang harus berdekatan menjadi $1$ objek besar. Jika $5$ orang berfoto dan $2$ orang selalu berdampingan, dianggap ada $4$ objek ($4!$ cara), lalu dikali susunan internal di dalam ikatan ($2!$ cara), sehingga hasilnya $4! \\times 2! = 48$ cara.
2. **Syarat posisi ujung atau anggota berhalangan hadir:** Kunci terlebih dahulu orang yang duduk di ujung kiri/kanan ($1$ cara), atau kurangi total anggota bila ada yang tidak hadir, baru terapkan teknik blok pada sisa kursi.
3. **Dua orang TIDAK boleh berdampingan (Teknik Komplemen):** Jangan dihitung manual satu per satu—hitung **Total susunan bebas dikurangi susunan saat keduanya berdampingan**:
$$\\text{Tidak berdampingan} = n! - (n-1)! \\times 2!$$`,
        },
        {
          heading: '3. Kombinasi: Delegasi, Menu Wajib/Terlarang & Setengah Kompetisi',
          body: `Kombinasi digunakan ketika **urutan pemilihan tidak memengaruhi hasil** ($AB = BA$), seperti membentuk tim delegasi, mengambil bola/apel sekaligus, memilih paket menu, atau menghitung banyak jabat tangan dan pertandingan setengah kompetisi. Rumusnya adalah:
$$C(n, r) = \\binom{n}{r} = \\frac{n!}{r!(n - r)!}$$

Perhatikan tiga variasi soal kombinasi khas PSAS Kelas XII:
- **Soal/menu wajib dan terlarang:** Jika harus memilih $5$ dari $9$ menu dengan $1$ menu wajib dan $1$ menu terlarang, langsung keluarkan keduanya dari stok ($9 - 2 = 7$ menu tersisa) dan kurangi jatah pilihan dengan yang wajib ($5 - 1 = 4$ menu lagi), sehingga banyak cara adalah $C(7, 4) = 35$.
- **Pengambilan multi-kategori:** Menggunakan kata hubung **"dan"** berarti dikalikan. Mengambil $3$ apel merah dari $7$ dan $2$ apel hijau dari $4$ menghasilkan $C(7,3) \\times C(4,2) = 35 \\times 6 = 210$ cara. Sebaliknya, syarat **"minimal 1 putri"** paling cepat dihitung memakai komplemen: $\\text{Total bebas} - \\text{Semua putra}$.
- **Jabat tangan & sistem setengah kompetisi:** Setiap pertandingan mempertemukan tepat $2$ peserta tanpa memedulikan urutan, sehingga banyak pertandingan untuk $n$ peserta adalah $C(n, 2) = \\frac{n(n - 1)}{2}$.`,
        },
      ],
      keyFormulas: [
        { label: 'Permutasi r dari n unsur', tex: 'P(n, r) = \\frac{n!}{(n - r)!}' },
        { label: 'Kombinasi r dari n unsur', tex: 'C(n, r) = \\frac{n!}{r!(n - r)!}' },
        { label: 'Dua orang selalu berdampingan', tex: 'N_{\\text{dekat}} = (n - 1)! \\times 2!' },
        { label: 'Dua orang tidak boleh berdampingan', tex: 'N_{\\text{pisah}} = n! - (n - 1)! \\times 2!' },
        { label: 'Jabat tangan / setengah kompetisi', tex: 'C(n, 2) = \\frac{n(n - 1)}{2}' },
        { label: 'Komplemen minimal 1 objek', tex: 'N(\\ge 1\\text{ A}) = C(n, r) - C(n_{\\text{bukan A}}, r)' },
      ],
      insights: [
        {
          title: 'Wajib Pecah Kasus Jika Angka 0 Ikut di Slot Satuan',
          body: 'Pada bilangan ratusan kelipatan $5$ atau genap tanpa pengulangan yang memuat kartu angka $0$, jangan pernah menggabung satuan $0$ dengan satuan bukan $0$ dalam satu perkalian! Saat satuan $= 0$, semua angka bukan nol bebas menempati ratusan; saat satuan $= 5$ (atau $2, 4, 6$), angka $0$ tetap terlarang di ratusan sehingga jumlah pilihan ratusan berkurang.',
        },
        {
          title: 'Lupa Mengalikan 2! pada Soal Berdampingan',
          body: 'Ketika mengikat Caca dan Dira menjadi $1$ blok, masih ada $2! = 2$ posisi internal: (Caca, Dira) dan (Dira, Caca). Kesalahan paling sering di ujian adalah hanya menghitung $4! = 24$ tanpa dikali $2!$, padahal jawaban benarnya $48$.',
        },
        {
          title: 'Bedakan "Gender Sama" dengan "Minimal 1 Putri"',
          body: 'Syarat "gender sama" menggunakan aturan penjumlahan: $C(\\text{putra}, 3) + C(\\text{putri}, 3)$. Sedangkan "minimal 1 putri" mencakup $1$ putri, $2$ putri, atau $3$ putri sehingga jauh lebih aman dihitung dengan $C(\\text{total}, 3) - C(\\text{putra}, 3)$.',
        },
      ],
      examples: [
        {
          id: 'mtkw-01-ex1',
          stem: '**(Latihan Uraian PSAS No. 26)** Enam orang pemain basket (termasuk Bayu dan Dimas) akan berdiri sejajar membentuk satu baris untuk sesi foto tim. Berapa banyak formasi barisan berbeda yang dapat dibentuk jika Bayu dan Dimas **tidak boleh berdiri berdampingan**?',
          hint: 'Gunakan prinsip komplemen: hitung total seluruh formasi bebas untuk 6 orang, lalu kurangi dengan banyak formasi ketika Bayu dan Dimas selalu berdiri berdampingan.',
          steps: [
            'Hitung banyak seluruh formasi bebas dari $6$ pemain basket: $N_{\\text{total}} = 6! = 6 \\times 5 \\times 4 \\times 3 \\times 2 \\times 1 = 720$ formasi.',
            'Hitung banyak formasi jika Bayu dan Dimas **selalu berdampingan**: ikat Bayu dan Dimas menjadi $1$ blok sehingga tersisa $5$ objek untuk disusun ($5!$), lalu kalikan $2!$ karena Bayu–Dimas bisa bertukar posisi: $N_{\\text{dekat}} = 5! \\times 2! = 120 \\times 2 = 240$ formasi.',
            'Kurangkan total formasi bebas dengan formasi berdampingan: $N_{\\text{tidak dekat}} = 720 - 240 = 480$ formasi berbeda.',
          ],
          takeaway: 'Untuk syarat "dua orang tidak boleh berdampingan", metode komplemen $n! - (n-1)!\\cdot 2!$ selalu lebih cepat dan bebas dari salah hitung kasus.',
        },
        {
          id: 'mtkw-01-ex2',
          stem: '**(Latihan Uraian PSAS No. 27)** Dalam sebuah turnamen catur antarkelas terdapat $10$ peserta. Panitia menggunakan sistem **setengah kompetisi**, yaitu setiap peserta bertanding tepat satu kali melawan setiap peserta lainnya. Berapa total pertandingan yang terjadi?',
          hint: 'Satu pertandingan membutuhkan tepat 2 peserta dan urutan "A vs B" sama saja dengan "B vs A". Apakah ini permutasi atau kombinasi?',
          steps: [
            'Karena urutan pasangan pemain tidak membedakan pertandingan ($A$ melawan $B$ sama dengan $B$ melawan $A$), gunakan rumus kombinasi memilih $2$ dari $10$ peserta: $C(10, 2)$.',
            'Substitusikan ke rumus kombinasi: $C(10, 2) = \\frac{10!}{2!(10 - 2)!} = \\frac{10 \\times 9 \\times 8!}{2 \\times 1 \\times 8!}$.',
            'Sederhanakan: $\\frac{10 \\times 9}{2} = 5 \\times 9 = 45$ pertandingan.',
          ],
          takeaway: 'Soal jabat tangan dan setengah kompetisi untuk $n$ orang selalu diselesaikan dengan $C(n, 2) = \\frac{n(n-1)}{2}$.',
        },
        {
          id: 'mtkw-01-ex3',
          stem: 'Dari kartu angka $\\{0, 2, 3, 4, 5, 7, 9\\}$, tentukan banyak bilangan ratusan kelipatan $5$ yang bernilai kurang dari $600$ tanpa ada angka berulang.',
          hint: 'Syarat kelipatan 5 berarti satuan harus 0 atau 5. Pecah menjadi dua kasus terpisah karena angka 0 tidak boleh menempati digit ratusan!',
          steps: [
            '**Kasus 1 (Satuan $= 0$):** Digit satuan ada $1$ cara ($\\{0\\}$). Agar $< 600$, digit ratusan dapat diisi dari $\\{2, 3, 4, 5\\}$ ($4$ cara). Digit puluhan diisi dari sisa $7 - 2 = 5$ kartu. Banyak bilangan $= 4 \\times 5 \\times 1 = 20$.',
            '**Kasus 2 (Satuan $= 5$):** Digit satuan ada $1$ cara ($\\{5\\}$). Agar $< 600$ dan tidak boleh $0$ maupun $5$, digit ratusan hanya boleh $\\{2, 3, 4\\}$ ($3$ cara). Digit puluhan boleh $0$, sehingga tersisa $7 - 2 = 5$ kartu. Banyak bilangan $= 3 \\times 5 \\times 1 = 15$.',
            'Jumlahkan kedua kasus saling lepas tersebut: $20 + 15 = 35$ bilangan.',
          ],
          takeaway: 'Selalu pisahkan kasus satuan $= 0$ dan satuan $\\neq 0$ ketika menyusun bilangan tanpa pengulangan yang melibatkan kartu $0$.',
        },
      ],
      flashcards: [
        {
          id: 'mtkw-01-fc1',
          front: 'Kapan kita menggunakan **Permutasi** vs **Kombinasi**?',
          back: '**Permutasi** dipakai saat urutan membedakan hasil (jabatan Ketua-Bendahara, foto sejajar, kode PIN). **Kombinasi** dipakai saat urutan diabaikan (delegasi, pilih menu, jabat tangan).',
        },
        {
          id: 'mtkw-01-fc2',
          front: 'Bagaimana rumus rute pulang-pergi dari A ke C lewat B (ada $p$ jalan A–B dan $q$ jalan B–C) tanpa melewati jalan yang sama?',
          back: 'Total rute $= p \\times q \\times (q - 1) \\times (p - 1)$.',
        },
        {
          id: 'mtkw-01-fc3',
          front: 'Mengapa soal bilangan ratusan kelipatan $5$ tanpa pengulangan dengan angka $0$ harus dipecah dua kasus?',
          back: 'Karena saat satuan $= 0$, pilihan ratusan tidak berkurang oleh angka $0$; sedangkan saat satuan $= 5$, angka $5$ terpakai dan $0$ tetap dilarang di posisi ratusan.',
        },
        {
          id: 'mtkw-01-fc4',
          front: 'Berapa banyak susunan foto sejajar $n$ orang jika $2$ orang tertentu harus **selalu berdampingan**?',
          back: '$(n - 1)! \\times 2!$. Faktor $2!$ menghitung pertukaran posisi kedua orang di dalam blok.',
        },
        {
          id: 'mtkw-01-fc5',
          front: 'Berapa banyak susunan foto sejajar $n$ orang jika $2$ orang tertentu **tidak boleh berdampingan**?',
          back: 'Gunakan komplemen: $n! - (n - 1)! \\times 2!$.',
        },
        {
          id: 'mtkw-01-fc6',
          front: 'Berapa banyak cara memilih $r$ menu dari $n$ menu jika ada $1$ menu wajib dan $1$ menu terlarang?',
          back: 'Sisa menu yang boleh dipilih adalah $n - 2$ dan sisa jatah pilihan adalah $r - 1$, yaitu $C(n - 2, r - 1)$.',
        },
        {
          id: 'mtkw-01-fc7',
          front: 'Apa rumus cepat menghitung banyak jabat tangan atau pertandingan setengah kompetisi dari $n$ peserta?',
          back: '$C(n, 2) = \\frac{n(n - 1)}{2}$. Untuk $n = 10$, hasilnya $\\frac{10 \\times 9}{2} = 45$.',
        },
        {
          id: 'mtkw-01-fc8',
          front: 'Apa nilai dari $0!$ dan $C(n, 0)$?',
          back: '$0! = 1$ dan $C(n, 0) = 1$. Ingat juga sifat simetri $C(n, r) = C(n, n - r)$.',
        },
        {
          id: 'mtkw-01-fc9',
          front: 'Bagaimana cara tercepat menghitung banyak tim beranggotakan $3$ orang dari $5$ putra dan $4$ putri yang memuat **minimal 1 putri**?',
          back: 'Gunakan komplemen: $C(9, 3) - C(5, 3) = 84 - 10 = 74$ cara.',
        },
        {
          id: 'mtkw-01-fc10',
          front: 'Jika $5$ orang berfoto sejajar, Eka harus di paling ujung kiri, dan Caca–Dira selalu berdampingan, berapa banyak susunannya?',
          back: 'Kunci Eka di ujung kiri ($1$ cara), sisa $4$ orang dengan blok Caca–Dira dianggap $3$ objek: $1 \\times 3! \\times 2! = 12$ susunan.',
        },
      ],
    },
    {
      id: 'mtkw-02-peluang-kejadian',
      subjectId: 'mtkw',
      track: 'psas',
      title: 'Ruang Sampel, Peluang & Frekuensi Harapan',
      readMinutes: 10,
      objectives: [
        'Menentukan banyak titik sampel n(S) untuk percobaan koin, dadu, maupun kombinasi keduanya.',
        'Menghitung peluang kejadian dua dadu (jumlah, selisih, hasil kali kuadrat sempurna) dan pengambilan objek sekaligus menggunakan kombinasi.',
        'Menghitung frekuensi harapan serta membedakan peluang pengambilan satu per satu dengan pengembalian dan tanpa pengembalian.',
      ],
      diagramId: 'mtkw-02-peluang-ruang-sampel',
      diagramCaption:
        'Ringkasan Kisi-Kisi PSAS 4: Ruang sampel standar, peluang kombinasi, frekuensi harapan, dan peluang pengambilan berurutan.',
      sections: [
        {
          heading: '1. Ruang Sampel & Kejadian pada Koin dan Dadu',
          body: `**Ruang sampel ($S$)** adalah himpunan semua hasil yang mungkin terjadi dari suatu percobaan acak, sedangkan $n(S)$ adalah banyak anggotanya.
- Pelemparan $k$ uang logam (koin) memiliki $n(S) = 2^k$.
- Pelemparan $m$ dadu bersisi enam memiliki $n(S) = 6^m$ (untuk $2$ dadu, $n(S) = 36$).
- Pelemparan gabungan $2$ uang logam dan $1$ dadu sekaligus memiliki $n(S) = 2^2 \\times 6 = 24$ titik sampel; sedangkan $1$ koin dan $1$ dadu memiliki $n(S) = 2 \\times 6 = 12$.

Peluang suatu kejadian $A$ dirumuskan sebagai:
$$P(A) = \\frac{n(A)}{n(S)}, \\quad 0 \\le P(A) \\le 1$$

Pada pelemparan **dua buah dadu** ($n(S) = 36$), hafalkan beberapa pola penting yang sering muncul di soal PSAS:
- **Kembar:** $(1,1), (2,2), (3,3), (4,4), (5,5), (6,6)$ ada $6$ titik sampel ($P = \\frac{1}{6}$).
- **Dadu pertama $>$ dadu kedua:** Separuh dari pasangan tidak kembar, yaitu $\\frac{36 - 6}{2} = 15$ titik sampel ($P = \\frac{15}{36} = \\frac{5}{12}$).
- **Selisih tepat $3$:** $(1,4), (2,5), (3,6)$ beserta balikannya $(4,1), (5,2), (6,3)$ — total $6$ titik sampel.
- **Hasil kali bilangan kuadrat sempurna** ($1, 4, 9, 16, 25, 36$): semua $6$ pasangan kembar ditambah $(1,4)$ dan $(4,1)$ — total $8$ titik sampel ($P = \\frac{8}{36} = \\frac{2}{9}$).`,
        },
        {
          heading: '2. Peluang Pengambilan Sekaligus & Frekuensi Harapan',
          body: `Jika dari sebuah wadah berisi beberapa kategori benda diambil $r$ benda **secara acak sekaligus**, urutan pengambilan tidak diperhatikan sehingga baik $n(A)$ maupun $n(S)$ dihitung memakai **kombinasi**:
$$P(A) = \\frac{C(n_1, r_1) \\times C(n_2, r_2)}{C(n_{\\text{total}}, r_{\\text{total}})}$$

Contohnya, dari $6$ lampu baik dan $4$ lampu rusak (total $10$ lampu) diambil $3$ lampu sekaligus. Banyak ruang sampel $n(S) = C(10, 3) = 120$. Kejadian terambil tepat $2$ lampu baik dan $1$ rusak memiliki $n(A) = C(6, 2) \\times C(4, 1) = 15 \\times 4 = 60$, sehingga peluangnya adalah $\\frac{60}{120} = \\frac{1}{2}$.

**Frekuensi harapan ($F_h$)** menyatakan perkiraan banyak kemunculan kejadian $A$ apabila percobaan dilakukan sebanyak $N$ kali secara berulang:
$$F_h(A) = P(A) \\times N$$

Perhatikan kasus gabungan: misalkan $5$ kartu ganjil dan $4$ kartu genap diambil $2$ sekaligus dengan pengembalian sebanyak $72$ kali. Peluang kedua kartu berjenis sama (keduanya ganjil **atau** keduanya genap) adalah:
$$P(A) = \\frac{C(5,2) + C(4,2)}{C(9,2)} = \\frac{10 + 6}{36} = \\frac{16}{36} = \\frac{4}{9}$$
Maka frekuensi harapannya adalah $F_h = \\frac{4}{9} \\times 72 = 32$ kali.`,
        },
        {
          heading: '3. Pengambilan Satu per Satu: Dengan vs Tanpa Pengembalian',
          body: `Ketika soal menyebutkan pengambilan **satu per satu secara berurutan** (misalnya permen pertama rasa jeruk lalu permen kedua rasa stroberi), perhatikan apakah benda pertama dikembalikan atau tidak:

1. **Dengan Pengembalian (Kejadian Saling Bebas):** Setelah benda pertama diambil, ia dimasukkan kembali ke wadah sehingga jumlah total benda di wadah tetap $N$ pada pengambilan kedua:
$$P(A \\text{ lalu } B) = P(A) \\times P(B) = \\frac{n(A)}{N} \\times \\frac{n(B)}{N}$$

2. **Tanpa Pengembalian (Kejadian Bersyarat):** Benda pertama tidak dikembalikan, sehingga total benda tersisa menjadi $N - 1$. Jika kejadian kedua mengambil kategori berbeda ($B \\neq A$), pembilang $n(B)$ tetap tetapi penyebut berkurang $1$:
$$P(A \\text{ lalu } B) = P(A) \\times P(B \\mid A) = \\frac{n(A)}{N} \\times \\frac{n(B)}{N - 1}$$
Jika kategori kedua sama dengan pertama ($A$ lalu $A$), maka pembilang maupun penyebut sama-sama berkurang $1$: $\\frac{n(A)}{N} \\times \\frac{n(A) - 1}{N - 1}$.`,
        },
      ],
      keyFormulas: [
        { label: 'Peluang kejadian A', tex: 'P(A) = \\frac{n(A)}{n(S)}' },
        { label: 'Frekuensi harapan (N kali)', tex: 'F_h(A) = P(A) \\times N' },
        { label: 'Ruang sampel k koin & m dadu', tex: 'n(S) = 2^k \\times 6^m' },
        { label: 'Pengambilan sekaligus', tex: 'P(A) = \\frac{C(n_1, r_1) \\cdot C(n_2, r_2)}{C(N, r)}' },
        { label: 'Dengan pengembalian', tex: 'P(A \\cap B) = P(A) \\times P(B)' },
        { label: 'Tanpa pengembalian (bersyarat)', tex: 'P(A \\cap B) = P(A) \\times P(B \\mid A)' },
      ],
      insights: [
        {
          title: 'Jangan Lupa Pasangan (1, 4) dan (4, 1) pada Kuadrat Sempurna',
          body: 'Banyak siswa hanya menghitung 6 pasangan kembar $(1,1)$ hingga $(6,6)$ ketika ditanya hasil kali dua dadu berupa bilangan kuadrat sempurna. Padahal $1 \\times 4 = 4 = 2^2$ dan $4 \\times 1 = 4 = 2^2$ juga merupakan bilangan kuadrat sempurna sehingga totalnya $8$ titik sampel ($\\frac{2}{9}$).',
        },
        {
          title: 'Angka 1 Bukan Bilangan Prima!',
          body: 'Pada soal mata dadu $\\{1, 2, 3, 4, 5, 6\\}$, bilangan prima hanyalah $\\{2, 3, 5\\}$ ($3$ angka), sedangkan **bukan bilangan prima** adalah $\\{1, 4, 6\\}$ ($3$ angka). Banyak siswa keliru menganggap $1$ sebagai bilangan prima.',
        },
        {
          title: 'Periksa Selalu Kata "Sekaligus" vs "Satu per Satu"',
          body: 'Kata **sekaligus** menggunakan kombinasi $C(n, r)$, sedangkan **satu per satu** menggunakan perkalian pecahan berurutan sesuai syarat dengan/tanpa pengembalian. Jangan mencampur keduanya.',
        },
      ],
      examples: [
        {
          id: 'mtkw-02-ex1',
          stem: '**(Latihan Uraian PSAS No. 28)** Sebuah stoples berisi $9$ permen rasa stroberi, $6$ permen rasa jeruk, dan $5$ permen rasa anggur. Jika diambil $2$ permen satu per satu secara acak, tentukan peluang terambilnya permen pertama rasa jeruk dan kedua rasa stroberi jika pengambilan dilakukan: **(a) dengan pengembalian** dan **(b) tanpa pengembalian**.',
          hint: 'Jumlahkan dulu seluruh permen dalam stoples: 9 + 6 + 5 = 20 permen. Perhatikan perubahan penyebut pada bagian (b).',
          steps: [
            'Total permen dalam stoples adalah $N = 9 + 6 + 5 = 20$ permen. Peluang permen pertama rasa jeruk adalah $P(J_1) = \\frac{6}{20}$.',
            '**(a) Dengan pengembalian:** Permen jeruk dikembalikan sehingga total tetap $20$ dan stroberi tetap $9$. Maka $P(J_1 \\text{ lalu } S_2) = \\frac{6}{20} \\times \\frac{9}{20} = \\frac{54}{400} = \\frac{27}{200}$.',
            '**(b) Tanpa pengembalian:** Permen jeruk tidak dikembalikan sehingga total tersisa $19$, sedangkan jumlah stroberi tetap $9$. Maka $P(J_1 \\text{ lalu } S_2) = \\frac{6}{20} \\times \\frac{9}{19} = \\frac{54}{380} = \\frac{27}{190}$.',
          ],
          takeaway: 'Pada pengambilan tanpa pengembalian untuk dua rasa berbeda, pembilang rasa kedua tidak berubah, hanya penyebutnya yang berkurang satu menjadi $N - 1$.',
        },
        {
          id: 'mtkw-02-ex2',
          stem: 'Sebuah kotak berisi $5$ kartu bernomor ganjil dan $4$ kartu bernomor genap. Dua kartu diambil sekaligus secara acak, dicatat, lalu dikembalikan. Jika percobaan dilakukan $72$ kali, tentukan frekuensi harapan terambilnya kedua kartu berjenis sama.',
          hint: '"Kedua kartu berjenis sama" berarti keduanya ganjil ATAU keduanya genap. Hitung peluangnya dengan kombinasi lalu kalikan 72.',
          steps: [
            'Total kartu $9$, diambil $2$ sekaligus: $n(S) = C(9, 2) = \\frac{9 \\times 8}{2} = 36$.',
            'Kejadian kedua kartu sama jenis: keduanya ganjil $C(5, 2) = 10$ atau keduanya genap $C(4, 2) = 6$, sehingga $n(A) = 10 + 6 = 16$.',
            'Peluang $P(A) = \\frac{16}{36} = \\frac{4}{9}$, sehingga frekuensi harapannya $F_h = \\frac{4}{9} \\times 72 = 32$ kali.',
          ],
          takeaway: 'Kata hubung "sama jenis" pada dua kategori selalu dipecah menjadi penjumlahan dua kombinasi: (keduanya kategori 1) + (keduanya kategori 2).',
        },
        {
          id: 'mtkw-02-ex3',
          stem: 'Pada pelemparan dua buah dadu setimbang sekaligus satu kali, tentukan peluang munculnya jumlah mata dadu yang habis dibagi $3$ dan peluang munculnya kedua mata dadu bukan bilangan prima.',
          hint: 'Jumlah habis dibagi 3 adalah 3, 6, 9, dan 12. Mata dadu bukan prima adalah {1, 4, 6}.',
          steps: [
            'Ruang sampel dua dadu adalah $n(S) = 6 \\times 6 = 36$.',
            'Jumlah habis dibagi $3$: jumlah $3$ ($2$ cara), jumlah $6$ ($5$ cara), jumlah $9$ ($4$ cara), jumlah $12$ ($1$ cara). Total $n(A) = 2 + 5 + 4 + 1 = 12$, sehingga $P(A) = \\frac{12}{36} = \\frac{1}{3}$.',
            'Mata dadu bukan prima adalah $\\{1, 4, 6\\}$ ($3$ pilihan per dadu), sehingga pasangan bukan prima berjumlah $3 \\times 3 = 9$ titik sampel, dan $P(B) = \\frac{9}{36} = \\frac{1}{4}$.',
          ],
          takeaway: 'Hafalkan distribusi jumlah dua dadu (jumlah 2→1 cara, naik sampai jumlah 7→6 cara, lalu turun simetris ke jumlah 12→1 cara) agar menghemat waktu ujian.',
        },
      ],
      flashcards: [
        {
          id: 'mtkw-02-fc1',
          front: 'Berapa banyak titik sampel $n(S)$ pada pelemparan $2$ koin dan $1$ dadu sekaligus?',
          back: '$n(S) = 2^2 \\times 6 = 4 \\times 6 = 24$ titik sampel.',
        },
        {
          id: 'mtkw-02-fc2',
          front: 'Pada pelemparan $2$ dadu, berapa banyak pasangan yang memiliki selisih mata dadu tepat $3$?',
          back: 'Ada $6$ pasangan: $(1,4), (2,5), (3,6), (4,1), (5,2), (6,3)$. Peluangnya $\\frac{6}{36} = \\frac{1}{6}$.',
        },
        {
          id: 'mtkw-02-fc3',
          front: 'Sebutkan seluruh pasangan $2$ dadu yang hasil kalinya merupakan bilangan kuadrat sempurna!',
          back: '$(1,1), (2,2), (3,3), (4,4), (5,5), (6,6), (1,4), (4,1)$ — total $8$ titik sampel ($P = \\frac{8}{36} = \\frac{2}{9}$).',
        },
        {
          id: 'mtkw-02-fc4',
          front: 'Pada $2$ dadu, berapa peluang mata dadu pertama lebih besar daripada mata dadu kedua?',
          back: '$\\frac{36 - 6}{2} = 15$ titik sampel, sehingga $P = \\frac{15}{36} = \\frac{5}{12}$.',
        },
        {
          id: 'mtkw-02-fc5',
          front: 'Apa himpunan mata dadu yang **bukan bilangan prima**?',
          back: '$\\{1, 4, 6\\}$ ($3$ angka). Ingat: $1$ bukan bilangan prima, sedangkan prima adalah $\\{2, 3, 5\\}$.',
        },
        {
          id: 'mtkw-02-fc6',
          front: 'Apa rumus Frekuensi Harapan $F_h(A)$ dari $N$ kali percobaan?',
          back: '$F_h(A) = P(A) \\times N$.',
        },
        {
          id: 'mtkw-02-fc7',
          front: 'Jika dari $6$ lampu baik dan $4$ rusak diambil $3$ sekaligus, bagaimana menghitung peluang tepat $2$ baik dan $1$ rusak?',
          back: '$\\frac{C(6,2) \\times C(4,1)}{C(10,3)} = \\frac{15 \\times 4}{120} = \\frac{60}{120} = \\frac{1}{2}$.',
        },
        {
          id: 'mtkw-02-fc8',
          front: 'Apa perbedaan utama perhitungan peluang **dengan pengembalian** dan **tanpa pengembalian**?',
          back: 'Dengan pengembalian penyebut tetap $N$ (kejadian saling bebas); tanpa pengembalian penyebut berkurang menjadi $N - 1$ pada pengambilan kedua (bersyarat).',
        },
        {
          id: 'mtkw-02-fc9',
          front: 'Pada $1$ koin dan $1$ dadu, berapa banyak titik sampel untuk muncul Angka dan faktor dari $6$?',
          back: 'Faktor dari $6$ adalah $\\{1, 2, 3, 6\\}$ ($4$ angka), jadi ada $4$ titik sampel: $(A,1), (A,2), (A,3), (A,6)$.',
        },
        {
          id: 'mtkw-02-fc10',
          front: 'Pada pelemparan $2$ dadu, berapa peluang munculnya selisih mata dadu tepat $2$?',
          back: 'Pasangannya $(1,3),(2,4),(3,5),(4,6)$ dan balikannya = $8$ titik sampel, sehingga $P = \\frac{8}{36} = \\frac{2}{9}$ (bukan $\\frac{1}{6}$!).',
        },
      ],
    },
    {
      id: 'mtkw-03-bunga-anuitas',
      subjectId: 'mtkw',
      track: 'psas',
      title: 'Bunga Tunggal, Bunga Majemuk & Anuitas',
      readMinutes: 11,
      objectives: [
        'Membedakan karakteristik bunga tunggal (barisan aritmetika, bunga tetap dari modal awal) dan bunga majemuk (barisan geometri, bunga berbunga).',
        'Menghitung modal akhir, modal awal, suku bunga, dan lama periode pada bunga tunggal serta bunga majemuk.',
        'Menganalisis tabel anuitas: hubungan A = a_n + b_n, bunga periode ke-n dari sisa pinjaman, angsuran pokok, sisa pinjaman, dan total bunga.',
      ],
      diagramId: 'mtkw-03-bunga-anuitas',
      diagramCaption:
        'Ringkasan Kisi-Kisi PSAS 5–7: Perbandingan pertumbuhan bunga tunggal vs majemuk dan pergeseran porsi bunga & angsuran pada anuitas.',
      sections: [
        {
          heading: '1. Bunga Tunggal (Simple Interest)',
          body: `Pada **bunga tunggal**, besar bunga setiap periode **selalu tetap** karena selalu dihitung dari **modal awal ($M_0$)**, tidak dipengaruhi oleh bunga yang telah diperoleh pada periode sebelumnya. Oleh karena itu, akumulasi modal bunga tunggal membentuk **barisan aritmetika** (pertumbuhan linear).

Rumus bunga tunggal untuk suku bunga $i$ per periode selama $n$ periode:
$$B_n = n \\cdot i \\cdot M_0, \\qquad M_n = M_0(1 + n \\cdot i)$$

Perhatikan dua sifat kunci yang diuji pada soal PG Kompleks PSAS:
1. Akumulasi total bunga berbanding lurus dengan lama periode ($n$).
2. Pada **akhir periode pertama ($n = 1$)**, nilai akhir bunga tunggal **sama persis** dengan bunga majemuk tahunan: $M_1 = M_0(1 + i)$. Perbedaan keduanya baru muncul mulai periode ke-$2$.
3. Karena bunga tiap periode konstan ($B_1 = B_2 = \\dots$), maka selisih bunga periode ke-$2$ dan ke-$1$ adalah **$0$** (bukan lebih besar dari $0$).`,
        },
        {
          heading: '2. Bunga Majemuk (Compound Interest)',
          body: `Pada **bunga majemuk**, bunga yang diperoleh pada akhir suatu periode **ditambahkan ke modal** sehingga ikut menghasilkan bunga pada periode berikutnya (*bunga berbunga*). Akibatnya, pertumbuhan modal membentuk **barisan geometri** dengan rasio $(1 + i)$:
$$M_n = M_0(1 + i)^n$$

Hal paling krusial dalam soal PSAS adalah **menyelaraskan satuan suku bunga $i$ dan jumlah periode $n$**:
- Jika suku bunga $4\\%$ **per semester** selama $1{,}5$ tahun, maka $n = 1{,}5 \\times 2 = 3$ semester, sehingga $M_3 = M_0(1{,}04)^3$.
- Untuk mencari **modal awal ($M_0$)** dari modal akhir yang diketahui, cukup bagi:
$$M_0 = \\frac{M_n}{(1 + i)^n}$$
- Untuk mencari **suku bunga ($i$)** dari $M_0$ dan $M_2$ ($2$ tahun), hitung $(1 + i)^2 = \\frac{M_2}{M_0}$ lalu tarik akarnya. Misalnya $\\frac{89.888.000}{80.000.000} = 1{,}1236 \\Rightarrow 1 + i = \\sqrt{1{,}1236} = 1{,}06 \\Rightarrow i = 6\\%$.`,
        },
        {
          heading: '3. Anuitas & Analisis Tabel Angsuran',
          body: `**Anuitas ($A$)** adalah sistem pelunasan pinjaman ($M$) melalui pembayaran berkala yang **jumlahnya tetap** setiap periode. Setiap pembayaran anuitas terdiri atas dua komponen: **angsuran pokok ($a_n$)** dan **bunga periode tersebut ($b_n$)**:
$$A = a_n + b_n$$

Pahami dinamika baris demi baris tabel anuitas (sangat sering muncul di soal PG Kompleks & Benar/Salah PSAS):
1. **Bunga periode ke-1:** dihitung dari seluruh pinjaman awal, $b_1 = i \\times M$.
2. **Angsuran pokok periode ke-1:** $a_1 = A - b_1$.
3. **Sisa pinjaman setelah periode ke-$n$:** dikurangi oleh **angsuran pokok ($a_n$)**, BUKAN dikurangi anuitas $A$:
$$S_1 = M - a_1, \\qquad S_n = S_{n-1} - a_n$$
4. **Bunga periode berikutnya:** dihitung dari sisa pinjaman sebelumnya, $b_2 = i \\times S_1$. Karena $S_n$ makin mengecil tiap bulan, maka **bunga ($b_n$) makin kecil** sedangkan **angsuran pokok ($a_n$) makin besar** ($a_1 < a_2 < a_3 < \\dots$).
5. **Total angsuran pokok & total bunga:** Jumlah seluruh angsuran pokok dari awal hingga lunas tepat sama dengan pinjaman awal ($\\sum a_k = M$), sehingga total bunga yang dibayarkan selama $n$ periode adalah:
$$\\text{Total Bunga} = (n \\times A) - M$$`,
        },
      ],
      keyFormulas: [
        { label: 'Modal akhir bunga tunggal', tex: 'M_n = M_0(1 + n \\cdot i)' },
        { label: 'Modal akhir bunga majemuk', tex: 'M_n = M_0(1 + i)^n' },
        { label: 'Modal awal bunga majemuk', tex: 'M_0 = \\frac{M_n}{(1 + i)^n}' },
        { label: 'Komponen anuitas tetap', tex: 'A = a_n + b_n' },
        { label: 'Bunga & sisa pinjaman ke-n', tex: 'b_n = i \\cdot S_{n-1}, \\quad S_n = S_{n-1} - a_n' },
        { label: 'Total bunga seluruh cicilan', tex: '\\text{Total Bunga} = n \\cdot A - M' },
      ],
      insights: [
        {
          title: 'Jebakan Sisa Pinjaman: Kurangi Angsuran Pokok, Bukan Anuitas!',
          body: 'Banyak siswa menulis $S_2 = S_1 - A$ di soal analisis tabel anuitas. Itu **SALAH**! Sebagian dari anuitas $A$ adalah bunga untuk bank; hanya porsi **angsuran pokok ($a_2$)** yang mengurangi utang, jadi rumus benarnya adalah $S_2 = S_1 - a_2$.',
        },
        {
          title: 'Arah Perubahan Komponen Anuitas: bₙ Turun, aₙ Naik',
          body: 'Karena total anuitas $A = a_n + b_n$ selalu tetap sementara sisa utang makin kecil, bunga $b_n$ terus mengecil sehingga porsi angsuran pokok $a_n$ **terus membesar** ($a_3 > a_1$, bukan $a_3 < a_1$).',
        },
        {
          title: 'Cek Pangkat Desimal Populer Sebelum Ujian',
          body: 'Hafalkan pangkat kecil yang sering dipakai guru di soal PSAS: $(1{,}04)^3 = 1{,}124864$, $(1{,}05)^3 = 1{,}157625$, $(1{,}06)^2 = 1{,}1236$, dan $(1{,}1)^3 = 1{,}331$. Ini mempercepat hitungan tanpa kalkulator.',
        },
      ],
      examples: [
        {
          id: 'mtkw-03-ex1',
          stem: '**(Latihan Uraian PSAS No. 29)** Pak Tono mendepositokan uang sebesar $\\text{Rp}15.000.000,00$ di bank dengan sistem **bunga tunggal** sebesar $9\\%$ per tahun. Setelah beberapa waktu, saldo deposito Pak Tono menjadi $\\text{Rp}19.050.000,00$. Berapa lama (dalam tahun) Pak Tono menyimpan uang tersebut?',
          hint: 'Cari dulu total bunga yang diperoleh ($M_n - M_0$), lalu bagi dengan besar bunga per tahun ($9\\% \\times M_0$).',
          steps: [
            'Hitung total bunga yang diterima: $B = M_n - M_0 = 19.050.000 - 15.000.000 = \\text{Rp}4.050.000,00$.',
            'Hitung besar bunga per $1$ tahun: $B_1 = 9\\% \\times 15.000.000 = 0{,}09 \\times 15.000.000 = \\text{Rp}1.350.000,00$.',
            'Tentukan lama penyimpanan: $n = \\frac{B}{B_1} = \\frac{4.050.000}{1.350.000} = 3$ tahun.',
          ],
          takeaway: 'Pada bunga tunggal, lama waktu dapat langsung dicari dengan $n = \\frac{M_n - M_0}{i \\cdot M_0}$.',
        },
        {
          id: 'mtkw-03-ex2',
          stem: '**(Latihan Uraian PSAS No. 30)** Bu Maya menginvestasikan sejumlah modal pada instrumen yang memberikan **bunga majemuk** $5\\%$ per tahun. Setelah $3$ tahun, nilai investasinya berkembang menjadi $\\text{Rp}23.152.500,00$. Hitung besar modal awal yang diinvestasikan Bu Maya!',
          hint: 'Gunakan rumus $M_0 = M_3 / (1 + 0,05)^3$. Hitung $(1,05)^3$ secara bertahap: $(1,05)^2 = 1,1025$, lalu kalikan $1,05$.',
          steps: [
            'Tuliskan rumus bunga majemuk: $M_3 = M_0(1 + i)^3$ dengan $i = 5\\% = 0{,}05$ dan $M_3 = 23.152.500$.',
            'Hitung faktor pertumbuhan: $(1{,}05)^2 = 1{,}1025$, sehingga $(1{,}05)^3 = 1{,}1025 \\times 1{,}05 = 1{,}157625$.',
            'Cari modal awal: $M_0 = \\frac{23.152.500}{1{,}157625} = \\text{Rp}20.000.000,00$.',
          ],
          takeaway: 'Periksa kembali hasil pembagian dengan mengalikan balik: $20.000.000 \\times 1{,}157625 = 23.152.500$ (tepat!).',
        },
        {
          id: 'mtkw-03-ex3',
          stem: 'Mas Kevin meminjam dana $\\text{Rp}12.000.000,00$ yang dicicil sistem anuitas sebesar $\\text{Rp}1.150.000,00$ per bulan selama $12$ bulan dengan suku bunga $2\\%$ per bulan. Hitung bunga bulan ke-1, sisa pinjaman setelah bulan ke-1, dan total bunga selama $12$ bulan.',
          hint: 'Hitung $b_1 = 2\\% \\times M$, lalu $a_1 = A - b_1$, baru $S_1 = M - a_1$. Untuk total bunga, hitung $(12 \\times A) - M$.',
          steps: [
            'Bunga bulan pertama: $b_1 = 2\\% \\times 12.000.000 = \\text{Rp}240.000,00$.',
            'Angsuran pokok bulan pertama: $a_1 = 1.150.000 - 240.000 = \\text{Rp}910.000,00$. Sisa pinjaman setelah bulan ke-1: $S_1 = 12.000.000 - 910.000 = \\text{Rp}11.090.000,00$.',
            'Total pembayaran $12$ bulan $= 12 \\times 1.150.000 = \\text{Rp}13.800.000,00$, sehingga total bunga $= 13.800.000 - 12.000.000 = \\text{Rp}1.800.000,00$.',
          ],
          takeaway: 'Tiga rumus pendek ($b_1 = iM$, $S_1 = M - (A - b_1)$, dan $\\text{Total Bunga} = nA - M$) menjawab seluruh pertanyaan analisis anuitas.',
        },
      ],
      flashcards: [
        {
          id: 'mtkw-03-fc1',
          front: 'Apa ciri utama **bunga tunggal** dibandingkan bunga majemuk?',
          back: 'Bunga setiap periode selalu tetap karena selalu dihitung dari **modal awal ($M_0$)** saja, membentuk barisan aritmetika.',
        },
        {
          id: 'mtkw-03-fc2',
          front: 'Kapan modal akhir bunga tunggal dan bunga majemuk bernilai sama persis?',
          back: 'Pada **akhir periode ke-1 ($n = 1$)** dengan suku bunga per periode yang sama: keduanya bernilai $M_0(1 + i)$.',
        },
        {
          id: 'mtkw-03-fc3',
          front: 'Jika suku bunga majemuk $4\\%$ per semester selama $1{,}5$ tahun, berapa nilai $n$?',
          back: '$n = 1{,}5 \\times 2 = 3$ semester, sehingga $M_3 = M_0(1{,}04)^3$.',
        },
        {
          id: 'mtkw-03-fc4',
          front: 'Berapa nilai eksak dari $(1{,}04)^3$ dan $(1{,}05)^3$?',
          back: '$(1{,}04)^3 = 1{,}124864$ dan $(1{,}05)^3 = 1{,}157625$.',
        },
        {
          id: 'mtkw-03-fc5',
          front: 'Apa hubungan antara Anuitas ($A$), Angsuran Pokok ($a_n$), dan Bunga ($b_n$)?',
          back: '$A = a_n + b_n$ (jumlah $A$ selalu tetap di setiap periode).',
        },
        {
          id: 'mtkw-03-fc6',
          front: 'Pada sistem anuitas, bagaimana tren perubahan angsuran pokok ($a_n$) dan bunga ($b_n$) dari bulan ke bulan?',
          back: 'Bunga ($b_n$) **makin mengecil**, sedangkan angsuran pokok ($a_n$) **makin membesar** ($a_1 < a_2 < a_3$).',
        },
        {
          id: 'mtkw-03-fc7',
          front: 'Bagaimana rumus sisa pinjaman bulan ke-$2$ ($S_2$) pada anuitas?',
          back: '$S_2 = S_1 - a_2$ (dikurangi angsuran pokok, **bukan** dikurangi anuitas $A$).',
        },
        {
          id: 'mtkw-03-fc8',
          front: 'Bagaimana menghitung bunga periode ke-$2$ ($b_2$) pada tabel anuitas?',
          back: '$b_2 = i \\times S_1$, yaitu suku bunga dikalikan sisa pinjaman akhir bulan ke-$1$.',
        },
        {
          id: 'mtkw-03-fc9',
          front: 'Apa jumlah seluruh angsuran pokok ($a_1 + a_2 + \\dots + a_n$) hingga pinjaman lunas?',
          back: 'Tepat sama dengan besar pinjaman awal ($M$).',
        },
        {
          id: 'mtkw-03-fc10',
          front: 'Bagaimana cara cepat menghitung total bunga yang dibayarkan selama $n$ periode anuitas?',
          back: '$\\text{Total Bunga} = (n \\times A) - M$.',
        },
      ],
    },
  ],
  questions: [
    // =========================================================================
    // BAB 1: Kaidah Pencacahan, Permutasi & Kombinasi (11 soal: 3 mudah, 5 sedang, 3 hots)
    // =========================================================================
    {
      id: 'mtkw-01-q001',
      chapterId: 'mtkw-01-pencacahan-permutasi-kombinasi',
      subjectId: 'mtkw',
      topicTag: 'Aturan Perkalian (Rute)',
      difficulty: 'mudah',
      stem: '**(PSAS PG No. 1)** Seorang kurir logistik harus mengantar paket dari Gudang A menuju Gudang C dengan melewati Gudang B. Terdapat $3$ jalur berbeda dari A ke B dan $5$ jalur berbeda dari B ke C. Jika kurir tersebut harus kembali lagi ke Gudang A melewati Gudang B dengan syarat **tidak boleh melewati jalur yang sama** dengan saat berangkat, banyak variasi rute pulang-pergi yang dapat dipilih adalah ...',
      options: ['30 cara', '60 cara', '120 cara', '180 cara', '225 cara'],
      answerIndex: 2,
      explanationSteps: [
        'Rute berangkat: dari A ke B ada $3$ pilihan jalur, dan dari B ke C ada $5$ pilihan jalur.',
        'Rute pulang (tanpa lewat jalur yang sama): dari C ke B tersisa $5 - 1 = 4$ jalur, dan dari B ke A tersisa $3 - 1 = 2$ jalur.',
        'Dengan aturan perkalian, total variasi rute pulang-pergi adalah $3 \\times 5 \\times 4 \\times 2 = 120$ cara.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkw-01-q002',
      chapterId: 'mtkw-01-pencacahan-permutasi-kombinasi',
      subjectId: 'mtkw',
      topicTag: 'Permutasi Pengurus Inti',
      difficulty: 'mudah',
      stem: '**(PSAS PG No. 3)** Sebuah komunitas sekolah memiliki $7$ kandidat untuk mengisi jabatan Ketua Pelaksana, Koordinator Acara, dan Bendahara. Jika posisi **Ketua Pelaksana** hanya boleh diisi oleh salah satu dari $2$ kandidat kelas XII (dan tidak boleh ada jabatan rangkap), banyak susunan panitia yang mungkin terbentuk adalah ...',
      options: ['21 susunan', '30 susunan', '42 susunan', '60 susunan', '210 susunan'],
      answerIndex: 3,
      explanationSteps: [
        'Isi posisi bersyarat terlebih dahulu: Ketua Pelaksana hanya bisa dipilih dari $2$ kandidat kelas XII ($2$ cara).',
        'Dari total $7$ kandidat, tersisa $6$ kandidat untuk posisi Koordinator Acara ($6$ cara), lalu tersisa $5$ kandidat untuk Bendahara ($5$ cara).',
        'Total susunan panitia $= 2 \\times 6 \\times 5 = 60$ susunan.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkw-01-q003',
      chapterId: 'mtkw-01-pencacahan-permutasi-kombinasi',
      subjectId: 'mtkw',
      topicTag: 'Kombinasi Setengah Kompetisi',
      difficulty: 'mudah',
      stem: '**(PSAS Uraian No. 27)** Dalam sebuah turnamen catur antarkelas terdapat $10$ peserta. Panitia menggunakan sistem setengah kompetisi, yakni setiap peserta bertanding tepat satu kali melawan setiap peserta lainnya. Total seluruh pertandingan yang terjadi adalah ...',
      options: ['20 pertandingan', '45 pertandingan', '55 pertandingan', '90 pertandingan', '100 pertandingan'],
      answerIndex: 1,
      explanationSteps: [
        'Setiap pertandingan mempertemukan $2$ peserta tanpa memperhatikan urutan ($A$ vs $B$ sama dengan $B$ vs $A$), sehingga menggunakan kombinasi $C(10, 2)$.',
        'Hitung: $C(10, 2) = \\frac{10!}{2!\\,8!} = \\frac{10 \\times 9}{2} = 45$ pertandingan.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkw-01-q004',
      chapterId: 'mtkw-01-pencacahan-permutasi-kombinasi',
      subjectId: 'mtkw',
      topicTag: 'Bilangan Ratusan Kelipatan 5',
      difficulty: 'sedang',
      stem: '**(PSAS PG No. 2)** Disediakan kartu angka $\\{0, 2, 3, 4, 5, 7, 9\\}$. Banyak bilangan ratusan **kelipatan $5$** yang bernilai **kurang dari $600$** dan dapat dibentuk dari kartu-kartu tersebut tanpa ada angka yang berulang adalah ...',
      options: ['35 bilangan', '40 bilangan', '45 bilangan', '50 bilangan', '60 bilangan'],
      answerIndex: 0,
      explanationSteps: [
        'Bilangan kelipatan $5$ harus berakhiran $0$ atau $5$. Pecah menjadi dua kasus karena angka $0$ tidak boleh menempati posisi ratusan.',
        '**Kasus 1 (Satuan $= 0$):** satuan $= 1$ cara; ratusan $< 600$ dari $\\{2,3,4,5\\}$ ($4$ cara); puluhan sisa $5$ kartu. Hasil $= 4 \\times 5 \\times 1 = 20$.',
        '**Kasus 2 (Satuan $= 5$):** satuan $= 1$ cara; ratusan $< 600$ selain $0$ dan $5$ dari $\\{2,3,4\\}$ ($3$ cara); puluhan sisa $5$ kartu (boleh $0$). Hasil $= 3 \\times 5 \\times 1 = 15$.',
        'Total bilangan $= 20 + 15 = 35$ bilangan.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkw-01-q005',
      chapterId: 'mtkw-01-pencacahan-permutasi-kombinasi',
      subjectId: 'mtkw',
      topicTag: 'Kombinasi Syarat Wajib & Terlarang',
      difficulty: 'sedang',
      stem: '**(PSAS PG No. 4)** Seorang pelanggan di sebuah restoran dapat memilih $5$ jenis lauk dari $9$ menu yang tersedia untuk paket makan siang. Jika **menu nomor 1 wajib dipilih** dan **menu nomor 9 tidak boleh dipilih** karena alergi, banyak pilihan paket lauk yang dapat dibuat adalah ...',
      options: ['21 pilihan', '35 pilihan', '56 pilihan', '70 pilihan', '126 pilihan'],
      answerIndex: 1,
      explanationSteps: [
        'Menu nomor 1 sudah pasti masuk (sisa jatah pilihan $5 - 1 = 4$ lauk) dan menu nomor 9 dikeluarkan dari pilihan (sisa stok menu $9 - 2 = 7$ lauk).',
        'Banyak cara memilih $4$ lauk dari $7$ lauk tersisa adalah $C(7, 4) = \\frac{7 \\times 6 \\times 5}{3 \\times 2 \\times 1} = 35$ pilihan.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkw-01-q006',
      chapterId: 'mtkw-01-pencacahan-permutasi-kombinasi',
      subjectId: 'mtkw',
      topicTag: 'Kombinasi Multi-Kategori',
      difficulty: 'sedang',
      stem: '**(PSAS PG No. 5)** Di dalam sebuah keranjang terdapat $7$ buah apel merah dan $4$ buah apel hijau. Banyak cara mengambil $5$ buah apel sekaligus yang terdiri dari **$3$ apel merah dan $2$ apel hijau** adalah ...',
      options: ['41 cara', '140 cara', '210 cara', '420 cara', '462 cara'],
      answerIndex: 2,
      explanationSteps: [
        'Pilih $3$ apel merah dari $7$: $C(7, 3) = \\frac{7 \\times 6 \\times 5}{3 \\times 2 \\times 1} = 35$ cara.',
        'Pilih $2$ apel hijau dari $4$: $C(4, 2) = \\frac{4 \\times 3}{2 \\times 1} = 6$ cara.',
        'Karena keduanya diambil bersamaan ("dan"), kalikan: $35 \\times 6 = 210$ cara.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkw-01-q007',
      chapterId: 'mtkw-01-pencacahan-permutasi-kombinasi',
      subjectId: 'mtkw',
      topicTag: 'Permutasi Berfoto (B/S)',
      difficulty: 'sedang',
      stem: '**(PSAS Benar/Salah No. 21)** Lima pengurus OSIS (Alif, Bima, Caca, Dira, dan Eka) akan berfoto sejajar dengan syarat **Caca dan Dira selalu berdiri berdampingan**. Tentukan kebenaran tiga pernyataan berikut secara berurutan:\n(1) Banyak total susunan foto yang mungkin adalah $48$ susunan.\n(2) Jika Eka harus berdiri di posisi paling ujung kiri, terdapat $12$ susunan.\n(3) Jika Bima berhalangan hadir sehingga hanya $4$ orang yang berfoto, banyak susunan yang terbentuk adalah $12$ susunan.',
      options: [
        'Benar – Benar – Benar',
        'Benar – Benar – Salah',
        'Benar – Salah – Benar',
        'Salah – Benar – Benar',
        'Salah – Salah – Benar',
      ],
      answerIndex: 0,
      explanationSteps: [
        'Pernyataan (1): Ikat Caca–Dira sebagai $1$ blok → ada $4$ objek, sehingga $4! \\times 2! = 24 \\times 2 = 48$ (**Benar**).',
        'Pernyataan (2): Kunci Eka di ujung kiri ($1$ cara), sisa $4$ orang dengan blok Caca–Dira ($3$ objek) → $1 \\times 3! \\times 2! = 6 \\times 2 = 12$ (**Benar**).',
        'Pernyataan (3): Bima absen sehingga tinggal $4$ orang dengan blok Caca–Dira ($3$ objek) → $3! \\times 2! = 12$ (**Benar**).',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkw-01-q008',
      chapterId: 'mtkw-01-pencacahan-permutasi-kombinasi',
      subjectId: 'mtkw',
      topicTag: 'Kombinasi Jabat Tangan',
      difficulty: 'sedang',
      stem: 'Dalam sebuah rapat koordinasi panitia yang dihadiri oleh $12$ orang siswa, setiap peserta saling berjabat tangan tepat satu kali dengan semua peserta lainnya. Banyak jabat tangan yang terjadi seluruhnya adalah ...',
      options: ['24 jabat tangan', '60 jabat tangan', '66 jabat tangan', '120 jabat tangan', '132 jabat tangan'],
      answerIndex: 2,
      explanationSteps: [
        'Satu jabat tangan terjadi antara $2$ orang tanpa memperhatikan urutan, sehingga banyak jabat tangan adalah $C(12, 2)$.',
        'Hitung: $C(12, 2) = \\frac{12 \\times 11}{2} = 66$ jabat tangan.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkw-01-q009',
      chapterId: 'mtkw-01-pencacahan-permutasi-kombinasi',
      subjectId: 'mtkw',
      topicTag: 'Bilangan Ratusan Genap (PG Kompleks)',
      difficulty: 'hots',
      stem: '**(PSAS PG Kompleks No. 16)** Diberikan angka-angka $1, 2, 3, 4, 5,$ dan $6$. Dari angka-angka tersebut akan dibentuk bilangan ratusan **genap**. Perhatikan lima pernyataan berikut:\nA. Jika angka boleh berulang, terbentuk $108$ bilangan.\nB. Jika semua angka harus berbeda, terbentuk $60$ bilangan.\nC. Jika semua angka harus berbeda dan nilainya $> 400$, terbentuk $32$ bilangan.\nD. Jika semua angka harus berbeda dan nilainya $> 400$, terbentuk $28$ bilangan.\nE. Jika angka boleh berulang dan digit puluhan harus ganjil, terbentuk $54$ bilangan.\n\nKombinasi seluruh pernyataan yang **BENAR** adalah ...',
      options: [
        'A, B, dan C',
        'A, B, D, dan E',
        'A, C, dan E',
        'B, D, dan E',
        'A, B, C, dan E',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Cek A (berulang, genap): satuan $\\in\\{2,4,6\\}$ ($3$ cara), ratusan $6$ cara, puluhan $6$ cara $\\Rightarrow 6 \\times 6 \\times 3 = 108$ (**Benar**).',
        'Cek B (berbeda, genap): satuan $3$ cara, ratusan sisa $5$, puluhan sisa $4$ $\\Rightarrow 5 \\times 4 \\times 3 = 60$ (**Benar**).',
        'Cek C & D (berbeda, genap, $> 400$): satuan $= 2 \\Rightarrow$ ratusan $\\in\\{4,5,6\\}$ ($3$), puluhan $4 \\Rightarrow 12$; satuan $= 4 \\Rightarrow$ ratusan $\\in\\{5,6\\}$ ($2$), puluhan $4 \\Rightarrow 8$; satuan $= 6 \\Rightarrow$ ratusan $\\in\\{4,5\\}$ ($2$), puluhan $4 \\Rightarrow 8$. Total $= 12 + 8 + 8 = 28$ (C **Salah**, D **Benar**).',
        'Cek E (berulang, puluhan ganjil $\\{1,3,5\\}$, satuan genap): $6 \\times 3 \\times 3 = 54$ (**Benar**). Jadi yang benar adalah **A, B, D, dan E**.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkw-01-q010',
      chapterId: 'mtkw-01-pencacahan-permutasi-kombinasi',
      subjectId: 'mtkw',
      topicTag: 'Kombinasi Delegasi (PG Kompleks)',
      difficulty: 'hots',
      stem: '**(PSAS PG Kompleks No. 17)** Dari $5$ siswa putra dan $4$ siswa putri akan dipilih $3$ orang sebagai tim delegasi lomba debat. Perhatikan lima pernyataan berikut:\nA. Banyak cara memilih tim secara bebas adalah $84$ cara.\nB. Banyak cara memilih tim terdiri dari $2$ putra dan $1$ putri adalah $40$ cara.\nC. Banyak cara memilih tim terdiri dari $1$ putra dan $2$ putri adalah $30$ cara.\nD. Banyak cara memilih tim yang seluruh anggotanya berjenis kelamin sama adalah $12$ cara.\nE. Banyak cara memilih tim dengan syarat minimal $1$ siswa putri adalah $70$ cara.\n\nKombinasi seluruh pernyataan yang **BENAR** adalah ...',
      options: [
        'A, B, dan C',
        'A, B, dan D',
        'A, C, dan E',
        'B, C, dan D',
        'A, B, C, dan E',
      ],
      answerIndex: 0,
      explanationSteps: [
        'A: $C(9, 3) = \\frac{9 \\times 8 \\times 7}{6} = 84$ (**Benar**).',
        'B: $C(5, 2) \\times C(4, 1) = 10 \\times 4 = 40$ (**Benar**).',
        'C: $C(5, 1) \\times C(4, 2) = 5 \\times 6 = 30$ (**Benar**).',
        'D: gender sama $= C(5,3) + C(4,3) = 10 + 4 = 14 \\neq 12$ (**Salah**). E: minimal $1$ putri $= 84 - C(5,3) = 84 - 10 = 74 \\neq 70$ (**Salah**).',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkw-01-q011',
      chapterId: 'mtkw-01-pencacahan-permutasi-kombinasi',
      subjectId: 'mtkw',
      topicTag: 'Permutasi Tidak Berdampingan',
      difficulty: 'hots',
      stem: '**(PSAS Uraian No. 26)** Enam orang pemain basket (termasuk Bayu dan Dimas) akan berdiri sejajar membentuk satu baris untuk sesi foto tim. Banyak formasi barisan berbeda yang dapat dibentuk jika Bayu dan Dimas **tidak boleh berdiri berdampingan** adalah ...',
      options: ['120 formasi', '240 formasi', '360 formasi', '480 formasi', '600 formasi'],
      answerIndex: 3,
      explanationSteps: [
        'Total formasi bebas $6$ orang adalah $6! = 720$ formasi.',
        'Formasi ketika Bayu dan Dimas selalu berdampingan adalah $5! \\times 2! = 120 \\times 2 = 240$ formasi.',
        'Dengan prinsip komplemen, banyak formasi saat keduanya tidak berdampingan adalah $720 - 240 = 480$ formasi.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },

    // =========================================================================
    // BAB 2: Ruang Sampel, Peluang & Frekuensi Harapan (11 soal: 3 mudah, 5 sedang, 3 hots)
    // =========================================================================
    {
      id: 'mtkw-02-q001',
      chapterId: 'mtkw-02-peluang-kejadian',
      subjectId: 'mtkw',
      topicTag: 'Ruang Sampel Koin & Dadu',
      difficulty: 'mudah',
      stem: '**(PSAS PG No. 6)** Pada percobaan pelemparan $2$ buah uang logam dan $1$ buah dadu bersisi enam secara bersamaan, banyak titik sampel pada ruang sampel percobaan tersebut adalah ...',
      options: ['8', '12', '18', '24', '36'],
      answerIndex: 3,
      explanationSteps: [
        'Ruang sampel $2$ uang logam adalah $2^2 = 4$, sedangkan $1$ dadu bersisi enam adalah $6$.',
        'Dengan aturan perkalian, $n(S) = 4 \\times 6 = 24$ titik sampel.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkw-02-q002',
      chapterId: 'mtkw-02-peluang-kejadian',
      subjectId: 'mtkw',
      topicTag: 'Kejadian Dua Dadu',
      difficulty: 'mudah',
      stem: '**(PSAS PG No. 7)** Dua buah dadu setimbang dilempar secara bersamaan satu kali. Banyak anggota kejadian munculnya **selisih mata dadu tepat $3$** adalah ...',
      options: ['3', '4', '6', '8', '9'],
      answerIndex: 2,
      explanationSteps: [
        'Daftarkan pasangan $(d_1, d_2)$ dengan $|d_1 - d_2| = 3$: $(1,4), (2,5), (3,6)$ serta kebalikannya $(4,1), (5,2), (6,3)$.',
        'Total anggota kejadian tersebut adalah $6$ titik sampel.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkw-02-q003',
      chapterId: 'mtkw-02-peluang-kejadian',
      subjectId: 'mtkw',
      topicTag: 'Ruang Sampel Koin',
      difficulty: 'mudah',
      stem: 'Empat buah uang logam (koin) setimbang dilempar secara bersamaan satu kali. Banyak seluruh titik sampel yang mungkin muncul adalah ...',
      options: ['8', '12', '16', '24', '32'],
      answerIndex: 2,
      explanationSteps: [
        'Setiap uang logam memiliki $2$ kemungkinan sisi (Angka atau Gambar).',
        'Untuk $4$ uang logam sekaligus, $n(S) = 2^4 = 16$ titik sampel.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkw-02-q004',
      chapterId: 'mtkw-02-peluang-kejadian',
      subjectId: 'mtkw',
      topicTag: 'Peluang Dua Dadu',
      difficulty: 'sedang',
      stem: '**(PSAS PG No. 8)** Dua buah dadu dilempar bersamaan satu kali. Peluang munculnya **hasil kali kedua mata dadu berupa bilangan kuadrat sempurna** adalah ...',
      options: ['$\\frac{1}{6}$', '$\\frac{7}{36}$', '$\\frac{2}{9}$', '$\\frac{1}{4}$', '$\\frac{5}{18}$'],
      answerIndex: 2,
      explanationSteps: [
        'Ruang sampel dua dadu adalah $n(S) = 36$.',
        'Pasangan dengan hasil kali kuadrat sempurna ($1, 4, 9, 16, 25, 36$) adalah $6$ pasangan kembar $(1,1),(2,2),(3,3),(4,4),(5,5),(6,6)$ ditambah $(1,4)$ dan $(4,1)$ — total $8$ titik sampel.',
        'Maka peluangnya adalah $P(A) = \\frac{8}{36} = \\frac{2}{9}$.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkw-02-q005',
      chapterId: 'mtkw-02-peluang-kejadian',
      subjectId: 'mtkw',
      topicTag: 'Peluang Pengambilan Sekaligus',
      difficulty: 'sedang',
      stem: '**(PSAS PG No. 10)** Di dalam sebuah kardus terdapat $6$ lampu LED dalam kondisi baik dan $4$ lampu rusak. Jika petugas gudang mengambil $3$ lampu sekaligus secara acak, peluang terambilnya **tepat $2$ lampu baik dan $1$ lampu rusak** adalah ...',
      options: ['$\\frac{1}{5}$', '$\\frac{3}{10}$', '$\\frac{2}{5}$', '$\\frac{1}{2}$', '$\\frac{3}{5}$'],
      answerIndex: 3,
      explanationSteps: [
        'Total lampu $10$, diambil $3$ sekaligus: $n(S) = C(10, 3) = \\frac{10 \\times 9 \\times 8}{6} = 120$.',
        'Terambil $2$ baik dari $6$ dan $1$ rusak dari $4$: $n(A) = C(6, 2) \\times C(4, 1) = 15 \\times 4 = 60$.',
        'Peluangnya adalah $P(A) = \\frac{60}{120} = \\frac{1}{2}$.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkw-02-q006',
      chapterId: 'mtkw-02-peluang-kejadian',
      subjectId: 'mtkw',
      topicTag: 'Frekuensi Harapan',
      difficulty: 'sedang',
      stem: '**(PSAS PG No. 11)** Sebuah kotak berisi $5$ kartu bernomor ganjil dan $4$ kartu bernomor genap. Dilakukan pengambilan $2$ kartu secara acak sekaligus lalu dikembalikan lagi sebanyak $72$ kali percobaan. Frekuensi harapan terambilnya **kedua kartu berjenis sama** (keduanya ganjil atau keduanya genap) adalah ...',
      options: ['24 kali', '32 kali', '36 kali', '40 kali', '48 kali'],
      answerIndex: 1,
      explanationSteps: [
        'Ruang sampel pengambilan $2$ kartu dari $9$: $n(S) = C(9, 2) = 36$.',
        'Kejadian kedua kartu sama jenis: $n(A) = C(5, 2) + C(4, 2) = 10 + 6 = 16$, sehingga $P(A) = \\frac{16}{36} = \\frac{4}{9}$.',
        'Frekuensi harapan untuk $72$ percobaan: $F_h = \\frac{4}{9} \\times 72 = 32$ kali.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkw-02-q007',
      chapterId: 'mtkw-02-peluang-kejadian',
      subjectId: 'mtkw',
      topicTag: 'Peluang Dengan Pengembalian',
      difficulty: 'sedang',
      stem: '**(PSAS Uraian No. 28a)** Sebuah stoples berisi $9$ permen rasa stroberi, $6$ permen rasa jeruk, dan $5$ permen rasa anggur. Diambil $2$ permen satu per satu secara acak **dengan pengembalian**. Peluang terambilnya permen pertama rasa jeruk dan kedua rasa stroberi adalah ...',
      options: [
        '$\\frac{27}{200}$',
        '$\\frac{27}{190}$',
        '$\\frac{3}{10}$',
        '$\\frac{9}{40}$',
        '$\\frac{54}{380}$',
      ],
      answerIndex: 0,
      explanationSteps: [
        'Total permen $= 9 + 6 + 5 = 20$. Peluang pertama jeruk adalah $\\frac{6}{20}$.',
        'Karena dengan pengembalian, total tetap $20$ sehingga peluang kedua stroberi adalah $\\frac{9}{20}$.',
        'Kalikan: $\\frac{6}{20} \\times \\frac{9}{20} = \\frac{54}{400} = \\frac{27}{200}$.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkw-02-q008',
      chapterId: 'mtkw-02-peluang-kejadian',
      subjectId: 'mtkw',
      topicTag: 'Peluang Jumlah Dadu',
      difficulty: 'sedang',
      stem: 'Dua buah dadu setimbang dilempar bersamaan satu kali. Peluang munculnya **jumlah kedua mata dadu merupakan kelipatan $4$** adalah ...',
      options: ['$\\frac{1}{6}$', '$\\frac{2}{9}$', '$\\frac{1}{4}$', '$\\frac{1}{3}$', '$\\frac{5}{18}$'],
      answerIndex: 2,
      explanationSteps: [
        'Jumlah mata dadu kelipatan $4$ yang mungkin adalah $4$, $8$, dan $12$.',
        'Banyak pasangan: jumlah $4$ ada $3$ cara, jumlah $8$ ada $5$ cara, jumlah $12$ ada $1$ cara → total $n(A) = 3 + 5 + 1 = 9$.',
        'Maka peluangnya adalah $P(A) = \\frac{9}{36} = \\frac{1}{4}$.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkw-02-q009',
      chapterId: 'mtkw-02-peluang-kejadian',
      subjectId: 'mtkw',
      topicTag: 'Analisis Peluang Dua Dadu (PG Kompleks)',
      difficulty: 'hots',
      stem: '**(PSAS PG Kompleks No. 18)** Dua buah dadu setimbang dilempar secara bersamaan satu kali. Perhatikan lima pernyataan berikut:\nA. Peluang munculnya mata dadu pertama lebih besar daripada dadu kedua adalah $\\frac{5}{12}$.\nB. Peluang munculnya mata dadu kembar adalah $\\frac{1}{6}$.\nC. Peluang munculnya jumlah mata dadu habis dibagi $3$ adalah $\\frac{1}{3}$.\nD. Peluang munculnya selisih mata dadu tepat $2$ adalah $\\frac{1}{6}$.\nE. Peluang munculnya kedua mata dadu bukan bilangan prima adalah $\\frac{1}{4}$.\n\nKombinasi seluruh pernyataan yang **BENAR** adalah ...',
      options: [
        'A, B, C, dan E',
        'A, B, C, dan D',
        'A, B, dan D',
        'B, C, D, dan E',
        'A, C, D, dan E',
      ],
      answerIndex: 0,
      explanationSteps: [
        'A: $d_1 > d_2$ ada $\\frac{36-6}{2} = 15$ titik sampel $\\Rightarrow \\frac{15}{36} = \\frac{5}{12}$ (**Benar**). B: kembar $= \\frac{6}{36} = \\frac{1}{6}$ (**Benar**).',
        'C: jumlah $3, 6, 9, 12$ ada $2+5+4+1 = 12$ cara $\\Rightarrow \\frac{12}{36} = \\frac{1}{3}$ (**Benar**).',
        'D: selisih $2$ ada $8$ pasangan: $(1,3),(2,4),(3,5),(4,6)$ & balikannya $\\Rightarrow \\frac{8}{36} = \\frac{2}{9} \\neq \\frac{1}{6}$ (**Salah**).',
        'E: bukan prima $\\{1,4,6\\}$ ($3$ pilihan per dadu) $\\Rightarrow \\frac{3 \\times 3}{36} = \\frac{9}{36} = \\frac{1}{4}$ (**Benar**). Jadi yang benar adalah **A, B, C, dan E**.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkw-02-q010',
      chapterId: 'mtkw-02-peluang-kejadian',
      subjectId: 'mtkw',
      topicTag: 'Ruang Sampel Koin & Dadu (B/S)',
      difficulty: 'hots',
      stem: '**(PSAS Benar/Salah No. 22)** Satu uang logam (Angka/Gambar) dan satu dadu bersisi enam dilempar bersamaan. Tentukan kebenaran tiga pernyataan berikut secara berurutan:\n(1) Jika koin muncul sisi Gambar, banyak kemungkinan mata dadu yang menyertainya adalah $6$.\n(2) Kejadian munculnya sisi Angka dan mata dadu faktor dari $6$ memiliki $4$ titik sampel.\n(3) Peluang munculnya sisi Gambar dan mata dadu bukan bilangan prima adalah $\\frac{1}{3}$.',
      options: [
        'Benar – Benar – Salah',
        'Benar – Benar – Benar',
        'Benar – Salah – Salah',
        'Salah – Benar – Salah',
        'Benar – Salah – Benar',
      ],
      answerIndex: 0,
      explanationSteps: [
        'Total ruang sampel $n(S) = 2 \\times 6 = 12$. Pernyataan (1): untuk Gambar, mata dadu bisa $1,2,3,4,5,6$ ($6$ kemungkinan) → **Benar**.',
        'Pernyataan (2): faktor dari $6$ adalah $\\{1, 2, 3, 6\\}$ sehingga ada $4$ titik sampel $(A,1),(A,2),(A,3),(A,6)$ → **Benar**.',
        'Pernyataan (3): mata dadu bukan prima adalah $\\{1, 4, 6\\}$ ($3$ angka), sehingga peluangnya $\\frac{3}{12} = \\frac{1}{4} \\neq \\frac{1}{3}$ → **Salah**.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkw-02-q011',
      chapterId: 'mtkw-02-peluang-kejadian',
      subjectId: 'mtkw',
      topicTag: 'Peluang Tanpa Pengembalian',
      difficulty: 'hots',
      stem: '**(PSAS Uraian No. 28b)** Sebuah stoples berisi $9$ permen rasa stroberi, $6$ permen rasa jeruk, dan $5$ permen rasa anggur. Jika diambil $2$ permen satu per satu secara acak **tanpa pengembalian**, peluang terambilnya permen pertama rasa jeruk dan kedua rasa stroberi adalah ...',
      options: [
        '$\\frac{27}{200}$',
        '$\\frac{27}{190}$',
        '$\\frac{24}{190}$',
        '$\\frac{9}{95}$',
        '$\\frac{15}{190}$',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Total permen mula-mula $20$. Peluang permen pertama jeruk adalah $P(J_1) = \\frac{6}{20}$.',
        'Tanpa pengembalian: sisa permen di stoples menjadi $19$, sedangkan permen stroberi tetap $9$, sehingga $P(S_2 \\mid J_1) = \\frac{9}{19}$.',
        'Kalikan: $\\frac{6}{20} \\times \\frac{9}{19} = \\frac{54}{380} = \\frac{27}{190}$.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },

    // =========================================================================
    // BAB 3: Bunga Tunggal, Bunga Majemuk & Anuitas (12 soal: 3 mudah, 6 sedang, 3 hots)
    // =========================================================================
    {
      id: 'mtkw-03-q001',
      chapterId: 'mtkw-03-bunga-anuitas',
      subjectId: 'mtkw',
      topicTag: 'Identifikasi Bunga Tunggal',
      difficulty: 'mudah',
      stem: '**(PSAS PG No. 12)** Perhatikan empat produk keuangan berikut:\n- **Tabungan A:** Imbal hasil tetap $\\text{Rp}250.000,00$ per tahun dari setoran awal tanpa memperhitungkan tambahan saldo.\n- **Investasi B:** Keuntungan $8\\%$ per tahun yang langsung diakumulasikan ke pokok untuk perhitungan tahun berikutnya.\n- **Pinjaman C:** Jasa $1{,}5\\%$ per bulan yang selalu dihitung dari nominal pokok awal pinjaman.\n- **Deposito D:** Sistem ARO (*Automatic Roll Over*) di mana bunga tiap bulan digabung menjadi pokok baru.\n\nProduk yang menerapkan sistem **bunga tunggal** adalah ...',
      options: [
        'Tabungan A dan Investasi B',
        'Tabungan A dan Pinjaman C',
        'Investasi B dan Deposito D',
        'Pinjaman C dan Deposito D',
        'Tabungan A dan Deposito D',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Ciri bunga tunggal adalah besar bunga selalu dihitung dari **modal/pokok awal** saja sehingga besar bunganya tetap per periode.',
        'Tabungan A (tetap dari setoran awal) dan Pinjaman C (selalu dari pokok awal) menerapkan bunga tunggal, sedangkan B dan D mengakumulasikan bunga ke pokok (bunga majemuk).',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkw-03-q002',
      chapterId: 'mtkw-03-bunga-anuitas',
      subjectId: 'mtkw',
      topicTag: 'Komponen Anuitas Dasar',
      difficulty: 'mudah',
      stem: '**(PSAS PG No. 15)** Suatu pinjaman dilunasi dengan sistem anuitas sebesar $\\text{Rp}1.850.000,00$ per bulan. Jika besar bunga pada bulan ke-$5$ adalah $\\text{Rp}425.000,00$, besar **angsuran pokok** pada bulan ke-$5$ adalah ...',
      options: [
        '$\\text{Rp}1.225.000,00$',
        '$\\text{Rp}1.325.000,00$',
        '$\\text{Rp}1.425.000,00$',
        '$\\text{Rp}1.525.000,00$',
        '$\\text{Rp}2.275.000,00$',
      ],
      answerIndex: 2,
      explanationSteps: [
        'Gunakan hubungan dasar anuitas: $A = a_n + b_n \\Rightarrow a_5 = A - b_5$.',
        'Substitusikan nilai: $a_5 = 1.850.000 - 425.000 = \\text{Rp}1.425.000,00$.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkw-03-q003',
      chapterId: 'mtkw-03-bunga-anuitas',
      subjectId: 'mtkw',
      topicTag: 'Angsuran Pertama Anuitas',
      difficulty: 'mudah',
      stem: '**(PSAS PG No. 16)** Pak Budi mengambil pinjaman modal usaha sebesar $\\text{Rp}25.000.000,00$ yang akan dilunasi secara anuitas sebesar $\\text{Rp}1.300.000,00$ per bulan dengan suku bunga $1{,}2\\%$ per bulan. Besar **angsuran pokok pada bulan pertama** adalah ...',
      options: [
        '$\\text{Rp}300.000,00$',
        '$\\text{Rp}700.000,00$',
        '$\\text{Rp}950.000,00$',
        '$\\text{Rp}1.000.000,00$',
        '$\\text{Rp}1.150.000,00$',
      ],
      answerIndex: 3,
      explanationSteps: [
        'Hitung bunga bulan pertama dari pinjaman awal: $b_1 = 1{,}2\\% \\times 25.000.000 = \\text{Rp}300.000,00$.',
        'Kurangkan dari anuitas: $a_1 = A - b_1 = 1.300.000 - 300.000 = \\text{Rp}1.000.000,00$.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkw-03-q004',
      chapterId: 'mtkw-03-bunga-anuitas',
      subjectId: 'mtkw',
      topicTag: 'Modal Awal Bunga Tunggal',
      difficulty: 'sedang',
      stem: '**(PSAS PG No. 13)** Raka menabung sejumlah uang di koperasi yang memberikan **bunga tunggal** $6\\%$ per tahun. Setelah $2{,}5$ tahun, total saldo tabungan Raka menjadi $\\text{Rp}13.800.000,00$. Besar modal awal yang ditabung Raka adalah ...',
      options: [
        '$\\text{Rp}11.500.000,00$',
        '$\\text{Rp}12.000.000,00$',
        '$\\text{Rp}12.200.000,00$',
        '$\\text{Rp}12.500.000,00$',
        '$\\text{Rp}13.000.000,00$',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Gunakan rumus bunga tunggal $M_n = M_0(1 + n \\cdot i)$ dengan $n = 2{,}5$ dan $i = 0{,}06$.',
        'Hitung faktornya: $1 + 2{,}5 \\times 0{,}06 = 1 + 0{,}15 = 1{,}15$.',
        'Maka $M_0 = \\frac{13.800.000}{1{,}15} = \\text{Rp}12.000.000,00$.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkw-03-q005',
      chapterId: 'mtkw-03-bunga-anuitas',
      subjectId: 'mtkw',
      topicTag: 'Modal Akhir Bunga Majemuk',
      difficulty: 'sedang',
      stem: '**(PSAS PG No. 14)** Modal sebesar $\\text{Rp}10.000.000,00$ diinvestasikan dengan sistem **bunga majemuk** sebesar $4\\%$ **per semester**. Nilai akhir investasi tersebut setelah berjalan selama $1{,}5$ tahun adalah ...',
      options: [
        '$\\text{Rp}11.200.000,00$',
        '$\\text{Rp}11.248.640,00$',
        '$\\text{Rp}11.400.000,00$',
        '$\\text{Rp}11.698.585,00$',
        '$\\text{Rp}12.166.529,00$',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Samakan satuan periode: $1{,}5$ tahun $= 3$ semester, dengan suku bunga $i = 4\\% = 0{,}04$ per semester.',
        'Hitung $(1{,}04)^3 = 1{,}0816 \\times 1{,}04 = 1{,}124864$.',
        'Modal akhir: $M_3 = 10.000.000 \\times 1{,}124864 = \\text{Rp}11.248.640,00$.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkw-03-q006',
      chapterId: 'mtkw-03-bunga-anuitas',
      subjectId: 'mtkw',
      topicTag: 'Lama Waktu Bunga Tunggal',
      difficulty: 'sedang',
      stem: '**(PSAS Uraian No. 29)** Pak Tono mendepositokan uang sebesar $\\text{Rp}15.000.000,00$ dengan sistem **bunga tunggal** $9\\%$ per tahun. Setelah beberapa waktu, saldo deposito menjadi $\\text{Rp}19.050.000,00$. Lama penyimpanan uang Pak Tono adalah ...',
      options: ['2 tahun', '2,5 tahun', '3 tahun', '3,5 tahun', '4 tahun'],
      answerIndex: 2,
      explanationSteps: [
        'Total bunga $= 19.050.000 - 15.000.000 = \\text{Rp}4.050.000,00$.',
        'Bunga per tahun $= 9\\% \\times 15.000.000 = \\text{Rp}1.350.000,00$.',
        'Lama penyimpanan $= \\frac{4.050.000}{1.350.000} = 3$ tahun.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkw-03-q007',
      chapterId: 'mtkw-03-bunga-anuitas',
      subjectId: 'mtkw',
      topicTag: 'Modal Awal Bunga Majemuk',
      difficulty: 'sedang',
      stem: '**(PSAS Uraian No. 30)** Bu Maya menginvestasikan sejumlah modal pada instrumen **bunga majemuk** $5\\%$ per tahun. Setelah $3$ tahun, nilai investasinya menjadi $\\text{Rp}23.152.500,00$. Besar modal awal yang diinvestasikan Bu Maya adalah ...',
      options: [
        '$\\text{Rp}18.500.000,00$',
        '$\\text{Rp}19.000.000,00$',
        '$\\text{Rp}20.000.000,00$',
        '$\\text{Rp}20.500.000,00$',
        '$\\text{Rp}21.000.000,00$',
      ],
      answerIndex: 2,
      explanationSteps: [
        'Hitung $(1{,}05)^3 = 1{,}1025 \\times 1{,}05 = 1{,}157625$.',
        'Bagi modal akhir dengan faktor tersebut: $M_0 = \\frac{23.152.500}{1{,}157625} = \\text{Rp}20.000.000,00$.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkw-03-q008',
      chapterId: 'mtkw-03-bunga-anuitas',
      subjectId: 'mtkw',
      topicTag: 'Bunga Tunggal (B/S)',
      difficulty: 'sedang',
      stem: '**(PSAS Benar/Salah No. 23–24)** Pak Dani meminjam uang sebesar $\\text{Rp}20.000.000,00$ di koperasi dengan **bunga tunggal** $0{,}75\\%$ per bulan selama $18$ bulan. Tentukan kebenaran tiga pernyataan berikut secara berurutan:\n(1) Besar bunga yang harus ditanggung Pak Dani setiap bulan adalah $\\text{Rp}150.000,00$.\n(2) Total keseluruhan bunga selama $18$ bulan adalah $\\text{Rp}2.700.000,00$.\n(3) Jika Pak Dani melunasi seluruh pinjaman beserta bunganya tepat pada akhir bulan ke-$10$, total yang harus dibayar adalah $\\text{Rp}21.000.000,00$.',
      options: [
        'Benar – Benar – Salah',
        'Benar – Benar – Benar',
        'Benar – Salah – Salah',
        'Salah – Benar – Salah',
        'Benar – Salah – Benar',
      ],
      answerIndex: 0,
      explanationSteps: [
        'Pernyataan (1): $B_1 = 0{,}75\\% \\times 20.000.000 = 0{,}0075 \\times 20.000.000 = \\text{Rp}150.000,00$ (**Benar**).',
        'Pernyataan (2): $B_{18} = 18 \\times 150.000 = \\text{Rp}2.700.000,00$ (**Benar**).',
        'Pernyataan (3): Akhir bulan ke-$10$ total bayar $= 20.000.000 + 10 \\times 150.000 = \\text{Rp}21.500.000,00 \\neq \\text{Rp}21.000.000,00$ (**Salah**).',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkw-03-q009',
      chapterId: 'mtkw-03-bunga-anuitas',
      subjectId: 'mtkw',
      topicTag: 'Anuitas (B/S)',
      difficulty: 'sedang',
      stem: '**(PSAS Benar/Salah No. 26)** Mas Kevin meminjam dana $\\text{Rp}12.000.000,00$ yang dicicil secara anuitas sebesar $\\text{Rp}1.150.000,00$ per bulan selama $12$ bulan dengan suku bunga $2\\%$ per bulan. Tentukan kebenaran tiga pernyataan berikut secara berurutan:\n(1) Bunga pada bulan pertama adalah $\\text{Rp}240.000,00$.\n(2) Sisa pinjaman tepat setelah pembayaran bulan pertama adalah $\\text{Rp}11.090.000,00$.\n(3) Total keseluruhan bunga yang dibayar selama $12$ bulan adalah $\\text{Rp}1.800.000,00$.',
      options: [
        'Benar – Benar – Benar',
        'Benar – Benar – Salah',
        'Benar – Salah – Benar',
        'Salah – Benar – Benar',
        'Salah – Salah – Benar',
      ],
      answerIndex: 0,
      explanationSteps: [
        'Pernyataan (1): $b_1 = 2\\% \\times 12.000.000 = \\text{Rp}240.000,00$ (**Benar**).',
        'Pernyataan (2): $a_1 = 1.150.000 - 240.000 = 910.000$, sehingga $S_1 = 12.000.000 - 910.000 = \\text{Rp}11.090.000,00$ (**Benar**).',
        'Pernyataan (3): Total bayar $= 12 \\times 1.150.000 = 13.800.000$, sehingga total bunga $= 13.800.000 - 12.000.000 = \\text{Rp}1.800.000,00$ (**Benar**).',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkw-03-q010',
      chapterId: 'mtkw-03-bunga-anuitas',
      subjectId: 'mtkw',
      topicTag: 'Karakteristik Bunga Tunggal (PG Kompleks)',
      difficulty: 'hots',
      stem: '**(PSAS PG Kompleks No. 19)** Perhatikan lima pernyataan mengenai karakteristik **bunga tunggal** berikut:\nA. Akumulasi total bunga berbanding lurus dengan lama periode penyimpanan.\nB. Pada akhir tahun pertama, nilai akhir bunga tunggal sama dengan nilai akhir bunga majemuk dengan suku bunga tahunan yang sama.\nC. Pertumbuhan total saldo setiap periode membentuk pola deret geometri.\nD. Besar bunga pada periode tertentu tidak dipengaruhi oleh bunga periode sebelumnya.\nE. Selisih bunga yang diterima pada periode ke-$2$ dan periode ke-$1$ selalu lebih besar dari nol.\n\nKombinasi seluruh pernyataan yang **BENAR** adalah ...',
      options: [
        'A, B, dan D',
        'A, B, dan C',
        'A, D, dan E',
        'B, C, dan D',
        'A, B, D, dan E',
      ],
      answerIndex: 0,
      explanationSteps: [
        'A (**Benar**): $B = n \\cdot i \\cdot M_0$ linear terhadap $n$. B (**Benar**): saat $n = 1$, $M_0(1+i) = M_0(1+i)^1$.',
        'C (**Salah**): bunga tunggal membentuk barisan aritmetika, bukan geometri. D (**Benar**): bunga selalu dihitung dari modal awal.',
        'E (**Salah**): karena bunga tiap periode sama, selisihnya adalah $0$ (bukan $> 0$). Jadi yang benar adalah **A, B, dan D**.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkw-03-q011',
      chapterId: 'mtkw-03-bunga-anuitas',
      subjectId: 'mtkw',
      topicTag: 'Analisis Tabel Anuitas (PG Kompleks)',
      difficulty: 'hots',
      stem: '**(PSAS PG Kompleks No. 20)** Pada tabel rencana pelunasan pinjaman sistem anuitas (pinjaman awal $M$, anuitas tetap $A$, suku bunga $i$, angsuran pokok $a_n$, bunga $b_n$, sisa pinjaman $S_n$), perhatikan lima pernyataan berikut:\nA. Hubungan nilai selalu memenuhi $A = a_n + b_n$ pada setiap baris periode.\nB. Besar bunga pada periode ke-$2$ dihitung dengan rumus $b_2 = i \\times S_1$.\nC. Besar angsuran pokok pada periode ke-$3$ lebih kecil daripada angsuran pokok periode ke-$1$ ($a_3 < a_1$).\nD. Sisa pinjaman pada akhir periode ke-$2$ dirumuskan sebagai $S_2 = S_1 - A$.\nE. Total seluruh angsuran pokok dari periode pertama hingga periode terakhir tepat sama dengan $M$.\n\nKombinasi seluruh pernyataan yang **BENAR** adalah ...',
      options: [
        'A, B, dan E',
        'A, B, dan C',
        'A, B, dan D',
        'B, C, dan E',
        'A, D, dan E',
      ],
      answerIndex: 0,
      explanationSteps: [
        'A (**Benar**): $A = a_n + b_n$ selalu konstan. B (**Benar**): bunga periode berikutnya dihitung dari sisa pinjaman sebelumnya ($S_1$).',
        'C (**Salah**): karena bunga terus mengecil, angsuran pokok justru **makin besar** ($a_3 > a_1$).',
        'D (**Salah**): sisa pinjaman berkurang sebesar angsuran pokok ($S_2 = S_1 - a_2$), bukan anuitas $A$. E (**Benar**): $\\sum a_k = M$. Jadi yang benar adalah **A, B, dan E**.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkw-03-q012',
      chapterId: 'mtkw-03-bunga-anuitas',
      subjectId: 'mtkw',
      topicTag: 'Analisis Bunga Majemuk (B/S)',
      difficulty: 'hots',
      stem: '**(PSAS Benar/Salah No. 25)** Bu Ratna menginvestasikan modal sebesar $\\text{Rp}80.000.000,00$ pada reksa dana dengan sistem **bunga majemuk** tahunan. Setelah tepat $2$ tahun, saldonya menjadi $\\text{Rp}89.888.000,00$. Tentukan kebenaran tiga pernyataan berikut secara berurutan:\n(1) Suku bunga majemuk tahunan yang berlaku adalah $6\\%$ per tahun.\n(2) Besar bunga yang diperoleh khusus pada tahun kedua saja adalah $\\text{Rp}5.088.000,00$.\n(3) Jika diinvestasikan dengan bunga tunggal menggunakan suku bunga yang sama selama $2$ tahun, saldo akhirnya hanya $\\text{Rp}89.600.000,00$.',
      options: [
        'Benar – Benar – Benar',
        'Benar – Benar – Salah',
        'Benar – Salah – Benar',
        'Salah – Benar – Benar',
        'Benar – Salah – Salah',
      ],
      answerIndex: 0,
      explanationSteps: [
        'Pernyataan (1): $(1+i)^2 = \\frac{89.888.000}{80.000.000} = 1{,}1236 \\Rightarrow 1+i = 1{,}06 \\Rightarrow i = 6\\%$ (**Benar**).',
        'Pernyataan (2): Bunga tahun ke-1 $= 6\\% \\times 80.000.000 = 4.800.000$, saldo akhir thn 1 $= 84.800.000$. Bunga tahun ke-2 $= 6\\% \\times 84.800.000 = \\text{Rp}5.088.000,00$ (**Benar**).',
        'Pernyataan (3): Bunga tunggal $2$ tahun $= 80.000.000(1 + 2 \\times 0{,}06) = 80.000.000 \\times 1{,}12 = \\text{Rp}89.600.000,00$ (**Benar**).',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
  ],
};
