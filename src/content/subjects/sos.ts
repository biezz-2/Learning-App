import { SUBJECT_BY_ID } from '../../config/examConfig.js';
import type { SubjectBundle } from '../../types/learning.js';

export const sosBundle: SubjectBundle = {
  meta: SUBJECT_BY_ID.sos!,
  chapters: [
    {
      id: 'sos-01-globalisasi-perkembangan',
      subjectId: 'sos',
      track: 'psas',
      title: 'Globalisasi: Pengertian, Ciri, Perkembangan & Faktor Pendorong',
      readMinutes: 9,
      objectives: [
        'Menjelaskan pengertian globalisasi, 6 ciri utama, dan 4 tahap perkembangannya (pramodern, modern awal, modern, dan kontemporer).',
        'Menganalisis peran perusahaan multinasional (MNC) dan Teori Sistem Dunia Immanuel Wallerstein (negara inti, semi-periferi, dan periferi).',
        'Mengidentifikasi 7 faktor penyebab percepatan globalisasi, gegar budaya (culture shock), serta sikap kritis-selektif pelajar.',
      ],
      diagramId: 'sos-01-evolusi-globalisasi',
      diagramCaption:
        'Evolusi globalisasi dari era pramodern (Jalur Sutra), era modern awal (penjelajahan samudra), era modern (Revolusi Industri), hingga era kontemporer (digital & jaringan global).',
      sections: [
        {
          heading: '1. Pengertian dan Enam Ciri Utama Globalisasi',
          body: `**Globalisasi** adalah proses perubahan, integrasi, keterhubungan, dan interaksi antarindividu, kelompok, perusahaan, serta negara di seluruh dunia tanpa batas ruang, waktu, dan wilayah sehingga batas-batas geografis menjadi semakin kabur atau transparan.

Dalam kehidupan masyarakat dunia, globalisasi ditandai oleh **enam ciri utama**:
1. **Perkembangan ilmu pengetahuan dan teknologi (IPTEK):** masyarakat semakin mudah memperoleh informasi, berkomunikasi jarak jauh, dan menjalankan aktivitas harian secara cepat.
2. **Terjadinya pertukaran budaya:** unsur budaya dari berbagai negara—seperti musik, makanan, pakaian, film, dan gaya hidup—masuk dan dikenal luas oleh masyarakat negara lain.
3. **Meningkatnya perdagangan internasional:** kegiatan jual beli barang dan jasa tidak lagi terbatas di pasar domestik, melainkan melibatkan ekspor dan impor antarnegara.
4. **Munculnya persaingan secara global:** masyarakat, pekerja, dan perusahaan dituntut terus meningkatkan kualitas dan kompetensi agar mampu bersaing di tingkat internasional.
5. **Munculnya masalah yang bersifat global:** persoalan seperti perubahan iklim, pencemaran lingkungan, dan pandemi tidak hanya dialami satu negara, tetapi menjadi perhatian bersama dunia.
6. **Batas antarnegara semakin terbuka:** kemajuan transportasi dan teknologi mempermudah mobilitas manusia, arus barang, modal, serta informasi lintas negara.`,
        },
        {
          heading: '2. Empat Tahap Perkembangan Globalisasi (Pramodern hingga Kontemporer)',
          body: `Globalisasi bukanlah fenomena yang muncul secara tiba-tiba, melainkan berkembang melalui **empat periode sejarah** utama:
- **Masa Pramodern:** hubungan antarwilayah sudah mulai terjalin melalui perdagangan jarak jauh seperti **Jalur Sutra** yang menghubungkan Asia dan Eropa, perjalanan ekspedisi, serta pertukaran kebudayaan. Walaupun teknologi komunikasi dan transportasi masih sangat terbatas, masyarakat antarwilayah sudah mulai saling berinteraksi.
- **Masa Modern Awal:** globalisasi meluas pesat melalui **penjelajahan samudra** dan perdagangan internasional. Bangsa-bangsa Eropa seperti Portugis, Spanyol, Belanda, dan Inggris berlayar ke berbagai belahan dunia untuk mencari sumber daya alam, rempah-rempah, serta jalur perdagangan baru.
- **Masa Modern:** globalisasi mengalami akselerasi besar sejak terjadinya **Revolusi Industri di Inggris pada abad ke-18**. Penggunaan mesin menggantikan sebagian tenaga manusia sehingga produksi menjadi jauh lebih cepat dan massal, sekaligus mendorong kemajuan transportasi (kereta api, kapal uap) dan komunikasi yang mempererat perdagangan antarnegara.
- **Masa Kontemporer (Pasca-Perang Dingin – Sekarang):** ditandai oleh revolusi **internet, komunikasi digital waktu nyata, integrasi pasar keuangan global, menguatnya institusi transnasional, dan dominasi perusahaan multinasional (MNC)**. Arus modal, data, budaya populer, dan rantai pasok berlangsung seketika melintasi benua.`,
        },
        {
          heading: '3. Faktor Pendorong, Gegar Budaya (Culture Shock) & Keseharian Siswa',
          body: `Terdapat **tujuh faktor utama** yang menyebabkan globalisasi berkembang sangat cepat:
1. **Kemajuan teknologi** (internet, komputer, dan *smartphone* yang mempercepat komunikasi dan arus informasi).
2. **Kemajuan transportasi** (mempermudah perpindahan manusia dan distribusi barang antarnegara).
3. **Perdagangan internasional** (meningkatnya intensitas ekspor dan impor global).
4. **Perkembangan ilmu pengetahuan** (penemuan ilmiah baru yang mendorong inovasi).
5. **Kerja sama antarnegara** (hubungan diplomatik dan kesepakatan bilateral maupun multilateral).
6. **Pengaruh media massa** (televisi dan media sosial yang menyebarkan tren serta informasi secara instan).
7. **Keterbukaan negara** (sikap terbuka suatu negara terhadap budaya, teknologi, dan produk asing).

Masuknya budaya asing yang sangat cepat dapat memicu **gegar budaya (*culture shock*)**, yaitu kondisi kebingungan, kecemasan, atau disorientasi psikologis dan sosial ketika individu/masyarakat berhadapan langsung dengan nilai, norma, dan gaya hidup budaya asing yang sangat berbeda dari kebiasaan lokalnya. Dalam keseharian siswa SMA—mulai dari penggunaan media sosial global, akses jurnal internasional & AI, K-Pop/anime, hingga *e-commerce*—pelajar perlu bersikap **kritis, selektif, kreatif, dan bertanggung jawab** agar dapat memetik manfaat globalisasi tanpa kehilangan jati diri bangsa.`,
        },
        {
          heading: '4. Perusahaan Multinasional (MNC) & Teori Sistem Dunia Immanuel Wallerstein',
          body: `Dalam ekonomi global kontemporer, **Perusahaan Multinasional (*Multinational Corporation* / MNC)** adalah perusahaan berskala besar yang berkantor pusat di satu negara tetapi memiliki cabang produksi, distribusi, dan pemasaran di banyak negara. MNC berperan memperluas investasi asing langsung, alih teknologi, lapangan kerja, serta mengintegrasikan rantai pasok global—namun juga berpotensi menekan UMKM lokal jika tidak diimbangi regulasi yang adil.

Untuk menjelaskan ketimpangan ekonomi global, sosiolog **Immanuel Wallerstein** merumuskan **Teori Sistem Dunia (*World-Systems Theory*)** yang membagi negara-negara di dunia ke dalam tiga posisi struktural:
1. **Negara Inti (*Core*):** negara maju dengan modal kuat, teknologi mutakhir, industri padat modal bernilai tambah tinggi, dan dominasi dalam perdagangan serta lembaga keuangan internasional (misalnya AS, Jerman, Jepang).
2. **Negara Semi-Periferi (*Semi-Periphery*):** negara berposisi perantara atau industri baru yang mengekspor sebagian komoditas mentah sekaligus mulai mengembangkan industri manufaktur dan jasa (misalnya Indonesia, Brasil, India, Meksiko). Negara semi-periferi menjadi penyangga stabilitas sistem ekonomi global.
3. **Negara Periferi (*Periphery*):** negara berkembang berpendapatan rendah yang ekonominya sangat bergantung pada ekspor bahan mentah/sumber daya alam serta tenaga kerja murah, dan mengimpor produk berteknologi tinggi dari negara inti. Pola pertukaran tidak setara inilah yang memicu **ketergantungan ekonomi global** negara berkembang terhadap negara inti.`,
        },
      ],
      keyFormulas: [
        { label: 'Tahap Sejarah', tex: '\\text{Pramodern (Jalur Sutra)} \\to \\text{Modern Awal} \\to \\text{Modern (Rev. Industri)} \\to \\text{Kontemporer (Digital)}' },
        { label: 'Teori Sistem Dunia (Wallerstein)', tex: '\\text{Core (Inti: Teknologi/Modal)} \\leftrightarrow \\text{Semi-Periferi} \\leftrightarrow \\text{Periferi (Bahan Mentah)}' },
        { label: 'Sikap Pelajar', tex: '\\text{Kritis} + \\text{Selektif} + \\text{Kreatif} + \\text{Bertanggung Jawab}' },
      ],
      insights: [
        {
          title: 'Bedakan Tiga Tahap Sejarah Globalisasi Lewat Kata Kuncinya',
          body: 'Jika soal menyebut **Jalur Sutra** antara Asia–Eropa, jawabannya **masa pramodern**. Jika menyebut **penjelajahan samudra & pencarian rempah-rempah** oleh bangsa Eropa, itu **masa modern awal**. Jika menyebut **Revolusi Industri Inggris abad ke-18 & mekanisasi produksi**, itu **masa modern**.',
        },
        {
          title: 'Masalah Global adalah Ciri Globalisasi',
          body: 'Banyak siswa mengira globalisasi hanya soal teknologi dan budaya. Padahal **masalah lintas negara** seperti perubahan iklim, pencemaran, dan pandemi yang memerlukan solusi bersama dunia juga merupakan ciri penting globalisasi.',
        },
        {
          title: 'Keterbukaan Negara Mempercepat Arus Global',
          body: 'Tanpa keterbukaan negara terhadap kerja sama internasional dan perdagangan lintas batas, kemajuan teknologi saja tidak akan serta-merta menciptakan integrasi ekonomi dan budaya seluas sekarang.',
        },
        {
          title: 'Menyikapi Globalisasi Tanpa Menutup Diri',
          body: 'Sikap sosiologis yang tepat bukanlah menolak seluruh unsur asing secara kaku, melainkan **memanfaatkan peluang belajar dan inovasi** sambil menyaring budaya luar sesuai nilai dan norma bangsa.',
        },
      ],
      examples: [
        {
          id: 'sos-01-ex1',
          stem: 'Seorang siswa kelas XII mengakses jurnal internasional berbahasa Inggris lewat internet untuk tugas riset, sambil mendengarkan lagu K-Pop dan memesan makanan cepat saji melalui aplikasi daring. Jelaskan ciri dan faktor pendorong globalisasi yang tercermin dari aktivitas tersebut!',
          hint: 'Petakan setiap aktivitas siswa ke ciri-ciri globalisasi (IPTEK, pertukaran budaya, batas terbuka) dan faktor pendorongnya.',
          steps: [
            'Mengakses jurnal internasional melalui internet mencerminkan ciri **perkembangan IPTEK** yang memudahkan pencarian informasi tanpa batas geografis.',
            'Mendengarkan K-Pop dan mengonsumsi makanan cepat saji merek global menunjukkan ciri **pertukaran budaya** dan gaya hidup lintas negara.',
            'Faktor pendorong utamanya adalah **kemajuan teknologi digital/internet**, **pengaruh media massa/platform global**, serta **keterbukaan negara** terhadap produk dan informasi asing.',
          ],
          takeaway: 'Satu rangkaian aktivitas harian pelajar sering kali menggabungkan beberapa ciri globalisasi sekaligus (IPTEK, pertukaran budaya, dan ekonomi digital).',
        },
        {
          id: 'sos-01-ex2',
          stem: 'Bandingkan pendorong utama konektivitas dunia pada masa **pramodern**, **modern awal**, dan **modern** dalam sejarah globalisasi!',
          hint: 'Fokus pada medium utama perpindahan barang, manusia, dan teknologi produksi di tiap periode.',
          steps: [
            'Pada masa **pramodern**, konektivitas bertumpu pada jalur perdagangan darat tradisional seperti **Jalur Sutra** yang menghubungkan Asia dan Eropa meski transportasi masih terbatas.',
            'Pada masa **modern awal**, pendorong utamanya adalah **penjelajahan samudra** oleh bangsa Eropa (Portugis, Spanyol, Belanda, Inggris) untuk mencari rempah-rempah dan wilayah perdagangan baru.',
            'Pada masa **modern**, **Revolusi Industri di Inggris (abad ke-18)** menghadirkan mesin produksi massal dan revolusi transportasi-komunikasi sehingga arus perdagangan global melesat jauh lebih cepat.',
          ],
          takeaway: 'Semakin maju teknologi produksi dan transportasi, semakin cepat dan intens pula proses integrasi global.',
        },
        {
          id: 'sos-01-ex3',
          stem: 'Mengapa pandemi global dan perubahan iklim dimasukkan sebagai salah satu ciri globalisasi dalam kajian Sosiologi?',
          hint: 'Hubungkan sifat "batas antarnegara semakin terbuka" dengan dampak masalah yang tidak berhenti di perbatasan geografis.',
          steps: [
            'Globalisasi membuat batas antarnegara semakin terbuka dan mobilitas manusia serta aktivitas industri lintas negara sangat tinggi.',
            'Akibatnya, ancaman seperti penyebaran virus pandemi atau emisi karbon penyebab perubahan iklim tidak lagi bersifat lokal di satu negara saja.',
            'Oleh karena itu, munculnya **masalah yang bersifat global** yang membutuhkan kerja sama dan perhatian dunia internasional menjadi ciri khas era globalisasi.',
          ],
          takeaway: 'Globalisasi menyatukan bukan hanya peluang ekonomi-budaya, melainkan juga kerentanan dan tanggung jawab atas masalah bersama dunia.',
        },
      ],
      flashcards: [
        {
          id: 'sos-01-fc1',
          front: 'Apa pengertian **globalisasi** dalam Sosiologi?',
          back: 'Proses integrasi, keterhubungan, dan interaksi antarindividu, kelompok, perusahaan, serta negara di seluruh dunia tanpa batas ruang, waktu, dan wilayah geografis.',
        },
        {
          id: 'sos-01-fc2',
          front: 'Sebutkan **6 ciri utama** globalisasi!',
          back: '1) Perkembangan IPTEK, 2) Pertukaran budaya, 3) Meningkatnya perdagangan internasional, 4) Persaingan global, 5) Munculnya masalah bersifat global, 6) Batas antarnegara semakin terbuka.',
        },
        {
          id: 'sos-01-fc3',
          front: 'Apa contoh bentuk globalisasi pada masa **pramodern**?',
          back: 'Hubungan perdagangan dan pertukaran budaya antarwilayah melalui **Jalur Sutra** yang menghubungkan Asia dan Eropa.',
        },
        {
          id: 'sos-01-fc4',
          front: 'Apa pendorong utama globalisasi pada masa **modern awal**?',
          back: 'Penjelajahan samudra dan perdagangan internasional oleh bangsa Eropa (Portugis, Spanyol, Belanda, Inggris) untuk mencari rempah-rempah dan sumber daya alam.',
        },
        {
          id: 'sos-01-fc5',
          front: 'Peristiwa bersejarah apa yang memicu lonjakan globalisasi pada masa **modern**?',
          back: '**Revolusi Industri** yang dimulai di Inggris pada abad ke-18, dengan penggunaan mesin produksi massal serta kemajuan transportasi dan komunikasi.',
        },
        {
          id: 'sos-01-fc6',
          front: 'Sebutkan minimal **4 faktor penyebab** globalisasi berkembang cepat!',
          back: 'Kemajuan teknologi (internet/smartphone), kemajuan transportasi, perdagangan internasional, perkembangan ilmu pengetahuan, kerja sama antarnegara, pengaruh media massa, dan keterbukaan negara.',
        },
        {
          id: 'sos-01-fc7',
          front: 'Berikan 3 contoh nyata globalisasi dalam **kehidupan sehari-hari siswa**!',
          back: 'Menggunakan media sosial global (TikTok/YouTube/WhatsApp), mengakses sumber belajar digital/AI/jurnal internasional, menggemari K-Pop/anime, belanja daring, dan memakai istilah bahasa Inggris.',
        },
        {
          id: 'sos-01-fc8',
          front: 'Mengapa **media massa dan media sosial** mempercepat globalisasi?',
          back: 'Karena mampu menyebarkan informasi, tren gaya hidup, dan budaya dari satu negara ke seluruh dunia secara instan tanpa terhalang jarak.',
        },
        {
          id: 'sos-01-fc9',
          front: 'Apa contoh **masalah yang bersifat global** sebagai ciri globalisasi?',
          back: 'Perubahan iklim, pencemaran lingkungan lintas batas, dan pandemi global yang menjadi perhatian dunia internasional.',
        },
        {
          id: 'sos-01-fc10',
          front: 'Bagaimana sikap ideal seorang pelajar dalam menghadapi arus globalisasi?',
          back: 'Bersikap bijak dan selektif: memanfaatkan kemudahan belajar dan konektivitas global sambil tetap menjaga jati diri serta nilai budaya bangsa.',
        },
      ],
    },
    {
      id: 'sos-02-dampak-globalisasi',
      subjectId: 'sos',
      track: 'psas',
      title: 'Dampak Globalisasi di Bidang Ekonomi, Sosial Budaya, Politik & Lingkungan',
      readMinutes: 11,
      objectives: [
        'Menganalisis dampak positif dan negatif globalisasi di bidang ekonomi (perdagangan internasional, persaingan ekonomi, produk lokal).',
        'Mengevaluasi dampak globalisasi di bidang sosial budaya (pertukaran budaya, gaya hidup, identitas budaya).',
        'Menguraikan dampak globalisasi di bidang politik (nilai demokrasi & HAM, kerja sama keamanan lintas batas) serta lingkungan (industrialisasi, pencemaran, kerja sama lingkungan).',
      ],
      diagramId: 'sos-02-dampak-globalisasi-4-bidang',
      diagramCaption:
        'Peta dampak positif dan negatif globalisasi pada empat bidang utama: Ekonomi, Sosial Budaya, Politik, dan Lingkungan.',
      sections: [
        {
          heading: '1. Dampak Globalisasi di Bidang Ekonomi',
          body: `Di bidang **ekonomi**, globalisasi memengaruhi tiga aspek utama yang selalu memiliki sisi peluang sekaligus risiko:
- **A. Perdagangan Internasional** (jual beli barang/jasa antarnegara melalui ekspor dan impor):
  - *Positif:* memperluas pasar produk dalam negeri, menambah devisa negara, dan memudahkan masyarakat memperoleh barang dari luar negeri.
  - *Negatif:* meningkatkan ketergantungan terhadap barang impor, produk dalam negeri sulit bersaing dengan produk asing, dan berpotensi menyebabkan **defisit perdagangan**.
- **B. Persaingan Ekonomi** (persaingan antarperusahaan dalam menawarkan produk/jasa untuk menarik konsumen):
  - *Positif:* mendorong perusahaan meningkatkan kualitas produk, memacu inovasi dan adopsi teknologi, serta memberi konsumen lebih banyak pilihan dengan harga bersaing.
  - *Negatif:* **UMKM sulit bersaing** dengan perusahaan besar/multinasional, perusahaan kecil berisiko bangkrut, dan dapat memicu pengurangan tenaga kerja (PHK).
- **C. Produk Lokal** (barang/jasa hasil masyarakat atau perusahaan dalam negeri):
  - *Positif:* berpeluang dikenal hingga mancanegara, memacu peningkatan mutu dan daya saing, serta membuka lapangan kerja dan menaikkan pendapatan masyarakat.
  - *Negatif:* dapat kalah bersaing dengan produk asing, masyarakat cenderung lebih memilih merek luar negeri, sehingga penjualan produk lokal menurun.`,
        },
        {
          heading: '2. Dampak Globalisasi di Bidang Sosial Budaya',
          body: `Globalisasi menyentuh pola hidup dan jati diri masyarakat pada tiga dimensi **sosial budaya**:
- **A. Pertukaran Budaya** (masuk dan dikenalnya budaya suatu negara ke negara lain melalui internet, media sosial, pariwisata, dan pendidikan):
  - *Positif:* memperluas wawasan masyarakat terhadap budaya dunia, menumbuhkan sikap toleransi dan menghargai perbedaan, serta memperkenalkan budaya Indonesia ke kancah internasional.
  - *Negatif:* masuknya budaya asing secara berlebihan memengaruhi kebiasaan lokal, masyarakat lebih tertarik mempelajari budaya asing daripada budaya sendiri, dan terjadi **pergeseran nilai dan norma** yang tidak selaras dengan kebudayaan setempat.
- **B. Gaya Hidup** (pola kebiasaan sehari-hari dalam berpakaian, konsumsi, makanan, hiburan, dan interaksi):
  - *Positif:* mempermudah akses informasi gaya hidup sehat dan modern, memudahkan aktivitas lewat teknologi, serta mendorong keterbukaan terhadap perkembangan zaman.
  - *Negatif:* munculnya **perilaku konsumtif** akibat mengikuti tren (membeli barang yang tidak dibutuhkan), kecenderungan meniru gaya hidup mewah luar negeri, dan berkurangnya interaksi sosial tatap muka karena ketergantungan pada teknologi.
- **C. Identitas Budaya** (ciri khas bangsa seperti bahasa daerah, pakaian adat, makanan tradisional, kesenian, adat istiadat):
  - *Positif:* mendorong promosi budaya bangsa ke dunia internasional, menumbuhkan rasa bangga dan cinta terhadap budaya Indonesia, serta memotivasi generasi muda melestarikan budaya daerah.
  - *Negatif:* identitas budaya lokal memudar, penggunaan **bahasa daerah berkurang** karena lebih sering memakai bahasa asing, serta tradisi dan adat istiadat mulai ditinggalkan generasi muda.`,
        },
        {
          heading: '3. Dampak Globalisasi di Bidang Politik',
          body: `Dalam bidang **politik**, batas kedaulatan dan tata kelola pemerintahan ikut dipengaruhi arus global melalui dua dimensi utama:
- **A. Penyebaran Nilai Demokrasi dan HAM:** masuk dan meluasnya paham kebebasan berpendapat, pemerintahan transparan, serta perlindungan hak asasi manusia sebagai standar pergaulan politik dunia.
  - *Positif:* mendorong pemerintahan yang lebih terbuka dan akuntabel, serta meningkatkan kesadaran masyarakat mengawasi kinerja pejabat publik.
  - *Negatif:* negara-negara maju kerap menggunakan isu HAM atau demokrasi sebagai alat menekan dan **mengintervensi urusan politik dalam negeri** negara berkembang.
- **B. Kerja Sama Keamanan dan Politik Lintas Batas:** kesepakatan antarnegara untuk menangani ancaman bersama yang melintasi perbatasan—seperti pemulangan buronan (**ekstradisi**), pemberantasan terorisme, peredaran narkoba, dan kejahatan siber—karena satu negara tidak mampu menanganinya sendirian.
  - *Positif:* mempermudah pengejaran buronan koruptor lintas negara serta memperkuat pertahanan bersama dalam menangkal terorisme global.
  - *Negatif:* memunculkan risiko ketergantungan teknologi intelijen/pertahanan pada negara asing serta masuknya paham **radikalisme transnasional** lewat arus informasi bebas.`,
        },
        {
          heading: '4. Dampak Globalisasi di Bidang Lingkungan',
          body: `Ekspansi ekonomi global juga membawa konsekuensi besar pada **lingkungan hidup**:
- **A. Industrialisasi** (peralihan kegiatan ekonomi dari pertanian/cara tradisional menuju industri bermesin dan berteknologi modern untuk produksi massal):
  - *Positif:* membuka lapangan kerja sehingga mengurangi pengangguran serta meningkatkan perekonomian melalui produksi dan perdagangan barang.
  - *Negatif:* pencemaran lingkungan akibat limbah pabrik dan asap industri, serta **eksploitasi sumber daya alam secara berlebihan**.
- **B. Pencemaran Lingkungan** (masuknya zat, energi, atau bahan berbahaya yang menurunkan kualitas udara, air, dan tanah serta mengganggu ekosistem):
  - *Positif (respons global):* mendorong negara-negara bekerja sama mengatasi pencemaran dan perubahan iklim, serta mendorong pemanfaatan teknologi modern untuk mengolah limbah sebelum dibuang.
  - *Negatif:* peningkatan **emisi gas rumah kaca** dari industri mempercepat perubahan iklim, sedangkan limbah industri dan bahan kimia mencemari sungai, laut, dan sumber air bersih.
- **C. Kerja Sama Lingkungan** (hubungan dua negara atau lebih untuk menjaga kelestarian lingkungan dan mengatasi perubahan iklim):
  - *Positif:* mempermudah pertukaran teknologi ramah lingkungan, mempererat hubungan diplomatik, dan menumbuhkan rasa tanggung jawab bersama.
  - *Negatif:* dapat menimbulkan ketergantungan negara berkembang terhadap negara maju, dan perbedaan kepentingan ekonomi-politik sering menghambat implementasi kerja sama.`,
        },
      ],
      keyFormulas: [
        { label: 'Ekonomi Global', tex: '\\text{Ekspor/Inovasi} \\;\\leftrightarrow\\; \\text{Risiko Defisit \\& Tekanan UMKM}' },
        { label: 'Sosial Budaya', tex: '\\text{Toleransi \\& Promosi Budaya} \\;\\leftrightarrow\\; \\text{Konsumerisme \\& Pudarnya Bahasa Daerah}' },
        { label: 'Politik Lintas Batas', tex: '\\text{Transparansi \\& Ekstradisi} \\;\\leftrightarrow\\; \\text{Intervensi \\& Radikalisme Transnasional}' },
        { label: 'Lingkungan Global', tex: '\\text{Teknologi Ramah Lingkungan} \\;\\leftrightarrow\\; \\text{Emisi Gas Rumah Kaca \\& Limbah}' },
      ],
      insights: [
        {
          title: 'Bedakan Konsumtif vs Produktif pada Gaya Hidup Global',
          body: 'Dampak negatif gaya hidup global yang paling sering diuji adalah **perilaku konsumtif** (membeli barang demi mengikuti tren, bukan kebutuhan) serta menurunnya interaksi sosial langsung akibat ketergantungan gawai.',
        },
        {
          title: 'Jangan Tertukar Dua Dimensi Politik Global',
          body: '**Penyebaran Demokrasi & HAM** berfokus pada transparansi pemerintahan, akuntabilitas, dan risiko intervensi negara maju. Sementara **Kerja Sama Keamanan Lintas Batas** berfokus pada **ekstradisi** koruptor, pemberantasan terorisme/narkoba/siber, dan risiko ketergantungan teknologi intelijen.',
        },
        {
          title: 'Industrialisasi Selalu Bermuka Dua',
          body: 'Dalam soal analisis HOTS, industrialisasi jangan dinilai hitam-putih: ia memang menyerap tenaga kerja dan memacu pertumbuhan ekonomi, tetapi tanpa pengelolaan limbah modern akan memperparah polusi dan eksploitasi SDA.',
        },
        {
          title: 'Solusi Penguatan Produk Lokal di Era Global',
          body: 'Agar produk lokal tidak tergusur produk asing, UMKM perlu meningkatkan kualitas, kemasan, inovasi teknologi, serta memanfaatkan pasar digital untuk menembus ekspor internasional.',
        },
      ],
      examples: [
        {
          id: 'sos-02-ex1',
          stem: 'Masuknya berbagai merek pakaian impor murah lewat pasar bebas membuat konsumen memiliki lebih banyak pilihan harga, tetapi di sisi lain banyak penjahit dan UMKM konveksi lokal mengalami penurunan penjualan drastis. Analisislah fenomena ini dari sudut pandang dampak globalisasi ekonomi!',
          hint: 'Identifikasi sisi positif (bagi konsumen/persaingan) dan sisi negatif (bagi UMKM, produk lokal, dan neraca perdagangan).',
          steps: [
            'Dari sisi **dampak positif persaingan ekonomi dan perdagangan internasional**, konsumen mendapat lebih banyak variasi produk dengan harga bersaing serta kemudahan akses barang impor.',
            'Dari sisi **dampak negatif terhadap produk lokal dan persaingan ekonomi**, UMKM kesulitan bersaing dengan produsen besar asing, penjualan produk lokal menurun, dan perusahaan kecil berisiko bangkrut atau mengurangi tenaga kerja.',
            'Dalam skala makro, dominasi impor tanpa diimbangi ekspor juga berpotensi memicu ketergantungan impor dan **defisit perdagangan**.',
          ],
          takeaway: 'Globalisasi ekonomi memberi keuntungan akses bagi konsumen, namun menuntut proteksi cerdas dan peningkatan daya saing UMKM lokal.',
        },
        {
          id: 'sos-02-ex2',
          stem: 'Pemerintah Indonesia menjalin perjanjian ekstradisi dengan negara lain untuk memulangkan buronan kasus korupsi sekaligus melakukan pertukaran data guna menangkal serangan siber. Termasuk bidang dan subtopik dampak globalisasi apakah upaya ini, dan apa potensi risikonya?',
          hint: 'Cocokkan kata kunci "ekstradisi", "buronan koruptor", dan "kejahatan siber" pada bidang politik.',
          steps: [
            'Upaya tersebut termasuk dampak globalisasi di bidang **politik**, khususnya pada aspek **kerja sama keamanan dan politik lintas batas**.',
            'Dampak positifnya adalah mempermudah pengejaran buronan lintas negara serta memperkuat pertahanan bersama menghadapi kejahatan transnasional.',
            'Dampak negatif atau risikonya adalah potensi **ketergantungan teknologi intelijen dan pertahanan** terhadap negara asing serta kerentanan masuknya paham radikalisme transnasional melalui arus informasi bebas.',
          ],
          takeaway: 'Kejahatan lintas batas (korupsi lintas negara, terorisme, narkoba, siber) tidak bisa diselesaikan sendiri, tetapi kerja sama keamanan tetap harus menjaga kemandirian nasional.',
        },
        {
          id: 'sos-02-ex3',
          stem: 'Mengapa kerja sama lingkungan antarnegara dalam menghadapi perubahan iklim sering kali berjalan lambat meskipun negara-negara sepakat bahwa pencemaran merupakan ancaman global?',
          hint: 'Ingat dua dampak negatif/hambatan dalam subtopik Kerja Sama Lingkungan.',
          steps: [
            'Secara ideal, kerja sama lingkungan memudahkan pertukaran teknologi ramah lingkungan dan membangun tanggung jawab diplomatik bersama.',
            'Namun dalam praktiknya, **perbedaan kepentingan** (misalnya antara target pertumbuhan industri dan pengurangan emisi karbon) sering menghambat kesepakatan konkret.',
            'Selain itu, terdapat risiko **ketergantungan negara berkembang terhadap teknologi dan pendanaan negara maju** dalam transisi menuju industri hijau.',
          ],
          takeaway: 'Hambatan utama kerja sama lingkungan global terletak pada tarik-menarik kepentingan ekonomi-politik dan ketimpangan teknologi antarnegara.',
        },
      ],
      flashcards: [
        {
          id: 'sos-02-fc1',
          front: 'Sebutkan **2 dampak positif** dan **2 dampak negatif** perdagangan internasional!',
          back: 'Positif: memperluas pasar produk dalam negeri, menambah devisa negara, memudahkan akses barang luar negeri. Negatif: ketergantungan impor, produk lokal sulit bersaing, risiko defisit perdagangan.',
        },
        {
          id: 'sos-02-fc2',
          front: 'Apa risiko utama **persaingan ekonomi global** bagi UMKM?',
          back: 'UMKM sulit bersaing dengan perusahaan besar/multinasional, perusahaan kecil berisiko bangkrut, dan dapat memicu pengurangan tenaga kerja.',
        },
        {
          id: 'sos-02-fc3',
          front: 'Bagaimana globalisasi dapat berdampak **positif** bagi **produk lokal**?',
          back: 'Produk lokal berpeluang dikenal hingga luar negeri, terdorong meningkatkan mutu/daya saing, serta membuka lapangan kerja dan menaikkan pendapatan masyarakat.',
        },
        {
          id: 'sos-02-fc4',
          front: 'Apa dampak negatif **pertukaran budaya** yang berlebihan?',
          back: 'Memengaruhi kebiasaan lokal, membuat masyarakat lebih tertarik pada budaya asing dibanding budaya sendiri, serta menimbulkan pergeseran nilai dan norma setempat.',
        },
        {
          id: 'sos-02-fc5',
          front: 'Apa contoh dampak negatif globalisasi pada **gaya hidup**?',
          back: 'Munculnya perilaku konsumtif demi mengikuti tren, meniru gaya hidup mewah luar negeri, dan berkurangnya interaksi sosial secara langsung.',
        },
        {
          id: 'sos-02-fc6',
          front: 'Apa ancaman globalisasi terhadap **identitas budaya** bangsa?',
          back: 'Identitas budaya lokal memudar, penggunaan bahasa daerah berkurang karena kalah oleh bahasa asing, serta tradisi dan adat istiadat mulai ditinggalkan generasi muda.',
        },
        {
          id: 'sos-02-fc7',
          front: 'Apa dampak positif dan negatif **penyebaran nilai demokrasi & HAM** di bidang politik?',
          back: 'Positif: mendorong pemerintahan terbuka, akuntabel, dan pengawasan publik. Negatif: negara maju kerap memakai isu HAM/demokrasi untuk menekan dan mengintervensi politik dalam negeri negara berkembang.',
        },
        {
          id: 'sos-02-fc8',
          front: 'Apa tujuan utama **kerja sama keamanan dan politik lintas batas**?',
          back: 'Menangani ancaman lintas wilayah bersama seperti ekstradisi buronan koruptor, pemberantasan terorisme, narkoba, dan kejahatan siber.',
        },
        {
          id: 'sos-02-fc9',
          front: 'Apa dampak positif dan negatif **industrialisasi** terhadap masyarakat dan lingkungan?',
          back: 'Positif: membuka lapangan kerja dan meningkatkan perekonomian. Negatif: pencemaran akibat limbah pabrik/asap industri serta eksploitasi sumber daya alam secara berlebihan.',
        },
        {
          id: 'sos-02-fc10',
          front: 'Apa manfaat dan kendala utama **kerja sama lingkungan** antarnegara?',
          back: 'Manfaat: pertukaran teknologi ramah lingkungan dan mempererat diplomasi/tanggung jawab bersama. Kendala: perbedaan kepentingan antarnegara dan ketergantungan negara berkembang pada negara maju.',
        },
      ],
    },
    {
      id: 'sos-03-masyarakat-era-digital',
      subjectId: 'sos',
      track: 'psas',
      title: 'Kehidupan Masyarakat Digital, Peluang, Tantangan & Etika AI',
      readMinutes: 12,
      objectives: [
        'Membedakan era konvensional (analog) dengan era digital (kode biner 0 dan 1) serta menjelaskan 3 faktor perkembangan teknologi digital.',
        'Mengidentifikasi 4 karakteristik masyarakat digital, 3 pilar kehidupannya, serta dampaknya bagi siswa di sekolah.',
        'Menganalisis peluang dan tantangan era digital, manfaat serta risiko Artificial Intelligence (AI), dan 5 prinsip penggunaan AI secara bertanggung jawab.',
      ],
      diagramId: 'sos-03-pilar-masyarakat-digital',
      diagramCaption:
        'Tiga pilar masyarakat digital (Digital Citizenship, Digital Lifestyle, Digital Commerce) serta keseimbangan peluang, risiko, dan etika penggunaan AI.',
      sections: [
        {
          heading: '1. Teknologi Digital: Dari Era Konvensional (Analog) ke Era Digital',
          body: `**Teknologi digital** adalah sistem pengoperasian otomatis berbasis komputerisasi yang memproses informasi dalam format **kode biner (0 dan 1)**. Fungsi utamanya adalah mengubah teks, gambar, suara, dan video menjadi data digital agar cepat diproses, disimpan, dan dikirimkan.

Perbedaan mendasar antara **Era Konvensional (Analog)** dan **Era Digital**:
- **Sistem sinyal:** era konvensional memakai gelombang kontinu yang rentan gangguan (*noise*), sedangkan era digital memakai kode biner $0$ dan $1$ yang lebih akurat, cepat, dan stabil.
- **Penyimpanan:** era konvensional terbatas pada media fisik (kertas, kaset, CD), sedangkan era digital berkapasitas sangat besar melalui penyimpanan awan (*cloud*) dan memori digital.
- **Contoh alat:** era konvensional meliputi surat fisik, mesin tik, telepon kabel, radio/TV analog; era digital meliputi *smartphone*, laptop, kecerdasan buatan (AI), dan layanan berbasis internet.

Perkembangan teknologi digital dipicu oleh **tiga faktor utama**:
1. **Konvergensi jaringan:** penggabungan layanan suara, teks, dan video ke dalam satu jaringan internet (satu perangkat untuk berbagai fungsi).
2. **Transisi digital:** peralihan sistem manual ke digital di sektor pendidikan, perbankan, dan pemerintahan demi efisiensi.
3. **Infrastruktur jaringan:** pembangunan kabel serat optik (*fiber optic*), jaringan 4G/5G, satelit, dan pusat data (*data center*).`,
        },
        {
          heading: '2. Karakteristik, Pilar Masyarakat Digital & Pengaruhnya di Sekolah',
          body: `Masyarakat yang hidup dalam ekosistem teknologi informasi memiliki **empat karakteristik utama**:
1. **Konektivitas tinggi:** terhubung tanpa batas ruang dan waktu melalui media sosial dan internet.
2. **Berbasis data & informasi:** sangat bergantung pada akses informasi yang cepat dan *real-time*.
3. **Literasi digital:** mampu mengoperasikan perangkat sekaligus menyaring informasi secara kritis.
4. **Budaya partisipatif:** tidak hanya menjadi konsumen pasif, tetapi aktif membuat, membagikan, dan berkolaborasi menciptakan konten.

Kehidupan masyarakat digital berdiri di atas **tiga pilar utama**:
- **Digital Citizenship (Kewargaan Digital):** menerapkan etika berinternet (*netiquette*), menjaga keamanan data pribadi, dan menghormati hak cipta.
- **Digital Lifestyle (Gaya Hidup Digital):** hiburan *streaming*, belajar daring, dan komunikasi instan.
- **Digital Commerce (Perdagangan Digital):** transaksi jual beli melalui *e-commerce* dan pembayaran nontunai (*e-wallet*, QRIS).

Di lingkungan **sekolah**, teknologi digital membawa perubahan nyata: siswa lebih mudah mencari materi pelajaran dan mengerjakan tugas, komunikasi guru–siswa menjadi lebih cepat, serta pembelajaran lebih menarik melalui video atau presentasi interaktif. Namun, dampak negatifnya juga nyata: siswa mudah **terdistraksi media sosial atau gim**, kurang fokus belajar, dan terlalu bergantung pada internet.`,
        },
        {
          heading: '3. Peluang & Tantangan Era Digital serta Mengenal Artificial Intelligence (AI)',
          body: `Era digital menghadirkan **enam peluang utama**: (1) konektivitas semakin luas tanpa batas jarak dan waktu; (2) munculnya **lapangan pekerjaan baru** di bidang teknologi seperti *programmer*, analis data, pengembang AI, dan *digital marketer*; (3) kreativitas dan inovasi produk/layanan baru; (4) kemudahan akses informasi dan pengetahuan; (5) efisiensi dan produktivitas kerja; serta (6) perkembangan **Artificial Intelligence (AI)**.

Di balik peluang tersebut, ada **lima tantangan serius**: (1) **persaingan kerja semakin ketat** yang menuntut keterampilan digital; (2) **kejahatan dunia maya (*cybercrime*)** seperti penipuan daring, peretasan, pencurian identitas, dan penyalahgunaan data pribadi; (3) **kesenjangan digital** karena belum semua masyarakat memiliki akses internet, perangkat, dan kemampuan teknologi yang setara; (4) **kecanduan teknologi** yang mengganggu kesehatan, aktivitas, dan hubungan sosial; serta (5) **penyalahgunaan teknologi AI** untuk membuat informasi palsu, manipulasi gambar/video, dan menyebarkan hoaks.

**Artificial Intelligence (AI)** atau kecerdasan buatan adalah teknologi yang dirancang agar komputer/mesin mampu meniru kemampuan kecerdasan manusia—seperti memahami bahasa, menganalisis data, mengenali gambar, dan membantu memecahkan masalah. Contoh AI dalam keseharian antara lain **ChatGPT**, **Google Translate**, **Google Assistant**, **sistem rekomendasi YouTube dan TikTok**, serta **teknologi pengenalan wajah** pada *smartphone*.`,
        },
        {
          heading: '4. Manfaat, Risiko, dan Cara Menggunakan AI Secara Bertanggung Jawab',
          body: `AI memberi **manfaat luas di enam bidang**: **Pendidikan** (membantu memahami pelajaran dan mencari referensi), **Kesehatan** (membantu tenaga medis menganalisis data kesehatan), **Ekonomi** (analisis pasar dan produktivitas bisnis), **Industri** (otomatisasi proses produksi), **Komunikasi** (penerjemahan berbagai bahasa), dan **Pekerjaan** (menyelesaikan tugas lebih efisien).

Namun, AI juga membawa **enam risiko dan dampak negatif**:
1. Masalah **privasi** yang rentan disalahgunakan.
2. **Berkurangnya kesempatan kerja** pada tugas rutin yang dapat diotomatisasi AI.
3. **Ketergantungan manusia** pada AI sehingga melemahkan daya pikir kritis.
4. Konten misinformasi seperti **hoaks dan *deepfake***.
5. **Menurunnya interaksi sosial** antarmanusia.
6. **Konsumsi energi dan air yang besar** untuk operasional pusat data (*data center*) tenaga AI.

Oleh sebab itu, kita wajib menerapkan **lima prinsip penggunaan AI secara bertanggung jawab**:
1. **Lindungi data pribadi dan rahasia:** jangan memasukkan NIK, alamat, tanggal lahir, data keuangan, atau dokumen rahasia ke dalam AI.
2. **Verifikasi fakta dan waspadai halusinasi:** AI dapat keliru, menyajikan informasi usang, atau bias—bandingkan selalu dengan buku, jurnal, situs resmi, atau pakar.
3. **Tetap bertanggung jawab atas hasil akhir:** jadikan AI alat bantu berpikir/menyusun draf, bukan pengganti pertimbangan manusia; pengguna memikul tanggung jawab penuh atas karya yang dipublikasikan.
4. **Jaga transparansi dan hak cipta:** nyatakan penggunaan AI bila diwajibkan aturan sekolah/kampus/kantor dan hormati kekayaan intelektual pihak lain.
5. **Patuhi aturan dan kebijakan yang berlaku:** ikuti pedoman institusi serta regulasi setempat seperti **UU Perlindungan Data Pribadi (UU PDP)** dan etika kecerdasan artifisial di Indonesia.`,
        },
      ],
      keyFormulas: [
        { label: 'Kode Digital', tex: '\\text{Analog (Gelombang Kontinu)} \\to \\text{Digital (Kode Biner } 0 \\text{ \\& } 1\\text{)}' },
        { label: '3 Pilar Masyarakat Digital', tex: '\\text{Digital Citizenship} + \\text{Digital Lifestyle} + \\text{Digital Commerce}' },
        { label: 'Etika AI Bertanggung Jawab', tex: '\\text{Privasi} + \\text{Verifikasi Fakta} + \\text{Akuntabilitas} + \\text{Hak Cipta} + \\text{UU PDP}' },
      ],
      insights: [
        {
          title: 'Bedakan Konvergensi Jaringan vs Transisi Digital',
          body: '**Konvergensi jaringan** berarti penggabungan layanan suara, teks, dan video dalam satu jaringan/perangkat (misalnya *smartphone* bisa menelepon, berkirim pesan, sekaligus *streaming*). **Transisi digital** adalah peralihan sistem manual ke digital di sektor publik/bisnis seperti perbankan dan pendidikan.',
        },
        {
          title: 'Kesenjangan Digital Bukan Sekadar Tidak Punya Internet',
          body: 'Dalam Sosiologi, **kesenjangan digital (*digital divide*)** mencakup tiga hal sekaligus: ketimpangan akses internet, kepemilikan perangkat, dan kemampuan/literasi menggunakan teknologi.',
        },
        {
          title: 'Risiko Lingkungan dari AI Sering Terlewat',
          body: 'Selain hoaks, *deepfake*, dan privasi, perlu diingat bahwa melatih dan menjalankan model AI membutuhkan **konsumsi energi listrik dan air yang besar** untuk pendinginan *data center*.',
        },
        {
          title: 'Waspadai Halusinasi AI dan Jaga Data Pribadi',
          body: 'Aturan emas penggunaan AI di sekolah maupun dunia kerja: **jangan pernah menempel data sensitif (NIK, alamat, data keuangan)** dan **selalu cek ulang fakta AI** dengan sumber terpercaya seperti buku teks, jurnal, atau guru.',
        },
      ],
      examples: [
        {
          id: 'sos-03-ex1',
          stem: 'Sebuah sekolah beralih dari absensi kertas ke aplikasi daring, sementara para siswa menggunakan *smartphone* untuk belajar video, berdiskusi di grup kelas, dan membayar jajanan kantin memakai QRIS. Petakan fenomena tersebut ke dalam **faktor perkembangan teknologi digital** dan **pilar kehidupan masyarakat digital**!',
          hint: 'Cocokkan peralihan absensi kertas → Transisi Digital; satu perangkat untuk banyak layanan → Konvergensi Jaringan; QRIS → Digital Commerce.',
          steps: [
            'Peralihan absensi kertas ke aplikasi daring menunjukkan faktor **Transisi Digital** (manual ke digital demi efisiensi), sedangkan penggunaan satu *smartphone* untuk video, pesan, dan suara mencerminkan **Konvergensi Jaringan**.',
            'Belajar lewat video dan berdiskusi daring di grup kelas merupakan wujud pilar **Digital Lifestyle** (gaya hidup digital).',
            'Pembayaran jajanan kantin memakai QRIS adalah contoh konkret pilar **Digital Commerce** (perdagangan dan transaksi nontunai digital).',
          ],
          takeaway: 'Ketiga pilar masyarakat digital (Citizenship, Lifestyle, Commerce) hadir beriringan dalam aktivitas sekolah sehari-hari.',
        },
        {
          id: 'sos-03-ex2',
          stem: 'Seorang siswa menyalin langsung jawaban AI untuk tugas makalah tanpa mengecek kebenaran datanya, bahkan sempat mengunggah foto kartu pelajar lengkap dengan NIK dan alamat rumah ke obrolan AI. Sebutkan minimal tiga pelanggaran prinsip penggunaan AI secara bertanggung jawab pada kasus ini!',
          hint: 'Bandingkan tindakan siswa dengan 5 prinsip penggunaan AI secara bertanggung jawab.',
          steps: [
            'Mengunggah foto kartu pelajar beserta NIK dan alamat melanggar prinsip **melindungi data pribadi dan rahasia** (serta prinsip kepatuhan terhadap UU Perlindungan Data Pribadi).',
            'Menyalin langsung jawaban AI tanpa memeriksa sumber melanggar prinsip **verifikasi fakta dan mewaspadai halusinasi AI**.',
            'Mengakui seluruh keluaran AI sebagai karya sendiri tanpa pertimbangan kritis melanggar prinsip **tanggung jawab atas hasil akhir** serta **transparansi dan hak cipta**.',
          ],
          takeaway: 'AI adalah alat bantu berpikir dan menyusun draf—bukan tempat menaruh data pribadi rahasia dan bukan pengganti verifikasi manusia.',
        },
        {
          id: 'sos-03-ex3',
          stem: 'Di sebuah kabupaten terpencil, banyak siswa tidak dapat mengikuti kelas daring dengan lancar karena sinyal seluler lemah dan tidak memiliki laptop, sementara siswa di kota besar sudah menggunakan AI untuk persiapan ujian. Tantangan era digital apakah yang tampak dan mengapa hal ini penting dikaji secara sosiologis?',
          hint: 'Identifikasi tantangan ketimpangan akses, perangkat, dan keterampilan digital.',
          steps: [
            'Fenomena tersebut merupakan contoh nyata **kesenjangan digital (*digital divide*)**, yakni ketidaksamaan akses internet, perangkat, dan kemampuan memanfaatkan teknologi di masyarakat.',
            'Secara sosiologis, kesenjangan digital dapat memperlebar ketimpangan pendidikan dan membuat kelompok yang tertinggal semakin sulit menghadapi **persaingan kerja yang semakin ketat**.',
            'Solusinya memerlukan pemerataan **infrastruktur jaringan** (*fiber optic*, 4G/5G, satelit) disertai peningkatan **literasi digital** di semua lapisan masyarakat.',
          ],
          takeaway: 'Tanpa pemerataan infrastruktur dan literasi, percepatan teknologi digital justru dapat memperdalam kesenjangan sosial.',
        },
      ],
      flashcards: [
        {
          id: 'sos-03-fc1',
          front: 'Apa pengertian **teknologi digital**?',
          back: 'Sistem pengoperasian otomatis berbasis komputerisasi yang memproses informasi dalam format kode biner (0 dan 1) menjadi data digital yang cepat diproses, disimpan, dan dikirim.',
        },
        {
          id: 'sos-03-fc2',
          front: 'Apa perbedaan utama **era konvensional (analog)** dan **era digital**?',
          back: 'Analog memakai sinyal gelombang kontinu (rentan *noise*) & penyimpanan fisik terbatas (kertas/kaset/CD); Digital memakai kode biner 0 & 1 (akurat/stabil) & penyimpanan awan (*cloud*) berkapasitas besar.',
        },
        {
          id: 'sos-03-fc3',
          front: 'Sebutkan **3 faktor perkembangan** teknologi digital!',
          back: '1) Konvergensi jaringan, 2) Transisi digital, dan 3) Infrastruktur jaringan (*fiber optic*, 4G/5G, satelit, *data center*).',
        },
        {
          id: 'sos-03-fc4',
          front: 'Sebutkan **4 karakteristik masyarakat digital**!',
          back: '1) Konektivitas tinggi, 2) Berbasis data & informasi (*real-time*), 3) Literasi digital, dan 4) Budaya partisipatif.',
        },
        {
          id: 'sos-03-fc5',
          front: 'Sebutkan **3 pilar kehidupan masyarakat digital** beserta maknanya!',
          back: '1) *Digital Citizenship* (etika/*netiquette*, privasi, hak cipta), 2) *Digital Lifestyle* (*streaming*, belajar daring, komunikasi instan), 3) *Digital Commerce* (*e-commerce*, *e-wallet*, QRIS).',
        },
        {
          id: 'sos-03-fc6',
          front: 'Sebutkan contoh **lapangan pekerjaan baru** yang muncul di era digital!',
          back: '*Programmer*, analis data, pengembang AI, dan *digital marketer*.',
        },
        {
          id: 'sos-03-fc7',
          front: 'Sebutkan **5 tantangan utama** teknologi digital!',
          back: '1) Persaingan kerja makin ketat, 2) Kejahatan dunia maya (*cybercrime*), 3) Kesenjangan digital, 4) Kecanduan teknologi, 5) Penyalahgunaan teknologi AI (hoaks/manipulasi).',
        },
        {
          id: 'sos-03-fc8',
          front: 'Apa pengertian **Artificial Intelligence (AI)** dan contohnya dalam keseharian?',
          back: 'Kecerdasan buatan yang dirancang agar mesin/komputer meniru kecerdasan manusia. Contoh: ChatGPT, Google Translate, Google Assistant, sistem rekomendasi YouTube/TikTok, dan pengenalan wajah smartphone.',
        },
        {
          id: 'sos-03-fc9',
          front: 'Sebutkan minimal **4 risiko atau dampak negatif AI**!',
          back: 'Penyalahgunaan privasi, berkurangnya lapangan kerja tertentu, ketergantungan manusia pada AI, misinformasi (hoaks & *deepfake*), menurunnya interaksi sosial, dan konsumsi energi serta air yang besar.',
        },
        {
          id: 'sos-03-fc10',
          front: 'Sebutkan **5 prinsip menggunakan AI secara bertanggung jawab**!',
          back: '1) Lindungi data pribadi/rahasia, 2) Verifikasi fakta & waspadai halusinasi, 3) Bertanggung jawab atas hasil akhir, 4) Jaga transparansi & hak cipta, 5) Patuhi aturan & regulasi (seperti UU PDP & etika AI).',
        },
      ],
    },
  ],
  questions: [
    // =========================================================================
    // BAB 1: Globalisasi — Pengertian, Ciri, Perkembangan & Faktor Pendorong (12 soal)
    // =========================================================================
    {
      id: 'sos-01-q001',
      chapterId: 'sos-01-globalisasi-perkembangan',
      subjectId: 'sos',
      topicTag: 'Pengertian Globalisasi',
      difficulty: 'mudah',
      stem: 'Secara sosiologis, globalisasi paling tepat didefinisikan sebagai...',
      options: [
        'Proses penutupan batas wilayah suatu negara demi melindungi tradisi lokal dari budaya luar',
        'Proses integrasi, keterhubungan, dan interaksi antarindividu, kelompok, perusahaan, serta negara di seluruh dunia sehingga batas geografis semakin kabur',
        'Perubahan sistem pemerintahan monarki menjadi demokrasi parlementer di negara Eropa',
        'Perpindahan penduduk desa ke kota besar untuk mencari pekerjaan di sektor industri manufaktur',
        'Kesepakatan dagang khusus antarprovinsi di dalam satu negara berdaulat',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Globalisasi berasal dari kata *global* yang menekankan keterhubungan lintas dunia tanpa sekat ruang dan waktu yang kaku.',
        'Inti definisinya adalah proses integrasi, keterhubungan, dan interaksi antarindividu, kelompok, perusahaan, serta negara sehingga batas geografis semakin kabur atau transparan.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'sos-01-q002',
      chapterId: 'sos-01-globalisasi-perkembangan',
      subjectId: 'sos',
      topicTag: 'Tahap Perkembangan Globalisasi',
      difficulty: 'mudah',
      stem: 'Hubungan perdagangan lintas wilayah melalui Jalur Sutra yang menghubungkan Asia dan Eropa serta pertukaran budaya meski teknologi transportasi masih terbatas merupakan ciri perkembangan globalisasi pada masa...',
      options: [
        'Pramodern',
        'Modern awal',
        'Modern',
        'Pascaindustri digital',
        'Revolusi Industri 4.0',
      ],
      answerIndex: 0,
      explanationSteps: [
        'Dalam periodisasi sejarah globalisasi, masa **pramodern** ditandai terbentuknya jejaring perdagangan awal seperti **Jalur Sutra** (Asia–Eropa) meski alat transportasi dan komunikasi masih terbatas.',
        'Masa modern awal ditandai penjelajahan samudra oleh bangsa Eropa, sedangkan masa modern dipicu oleh Revolusi Industri Inggris abad ke-18.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'sos-01-q003',
      chapterId: 'sos-01-globalisasi-perkembangan',
      subjectId: 'sos',
      topicTag: 'Tahap Perkembangan Globalisasi',
      difficulty: 'mudah',
      stem: 'Peristiwa besar yang dimulai di Inggris pada abad ke-18 dan membuat perkembangan globalisasi pada masa modern melesat pesat karena mekanisasi produksi, transportasi, dan komunikasi adalah...',
      options: [
        'Pembukaan Jalur Sutra',
        'Perjanjian Westphalia',
        'Revolusi Industri',
        'Konferensi Asia-Afrika',
        'Perang Dingin',
      ],
      answerIndex: 2,
      explanationSteps: [
        'Pada masa **modern**, globalisasi melonjak tajam karena terjadinya **Revolusi Industri di Inggris pada abad ke-18**.',
        'Penggunaan mesin menggantikan sebagian kerja manusia sehingga produksi menjadi massal, cepat, dan memperluas perdagangan antarnegara.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'sos-01-q004',
      chapterId: 'sos-01-globalisasi-perkembangan',
      subjectId: 'sos',
      topicTag: 'Contoh Globalisasi Siswa',
      difficulty: 'mudah',
      stem: 'Berikut ini yang merupakan contoh nyata globalisasi dalam kehidupan sehari-hari siswa SMA adalah...',
      options: [
        'Menghindari seluruh informasi dari internet agar tidak terpengaruh budaya luar',
        'Mengakses jurnal internasional dan aplikasi belajar daring/AI untuk mengerjakan tugas sekolah',
        'Hanya menggunakan surat pos kertas untuk menghubungi teman di luar kota',
        'Menolak mempelajari bahasa asing di sekolah',
        'Membatasi transaksi jual beli hanya dengan sistem barter tradisional',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Salah satu wujud nyata globalisasi dalam keseharian pelajar adalah **akses sumber belajar digital** melalui Google, jurnal internasional, aplikasi belajar online, maupun AI.',
        'Pilihan lain justru bertentangan dengan fenomena keterhubungan global.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'sos-01-q005',
      chapterId: 'sos-01-globalisasi-perkembangan',
      subjectId: 'sos',
      topicTag: 'Tahap Perkembangan Globalisasi',
      difficulty: 'sedang',
      stem: 'Pelayaran bangsa Portugis, Spanyol, Belanda, dan Inggris ke berbagai belahan dunia untuk mencari rempah-rempah, sumber daya alam, dan jalur perdagangan baru menandai tahap globalisasi masa...',
      options: [
        'Pramodern',
        'Modern awal',
        'Modern',
        'Digitalisasi penuh',
        'Kontemporer',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Kata kunci **penjelajahan samudra** oleh bangsa Eropa (Portugis, Spanyol, Belanda, Inggris) untuk mencari rempah-rempah dan daerah perdagangan baru merupakan ciri khas masa **modern awal**.',
        'Tahap ini menjembatani perdagangan jalur darat pramodern menuju mekanisasi Revolusi Industri pada masa modern.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'sos-01-q006',
      chapterId: 'sos-01-globalisasi-perkembangan',
      subjectId: 'sos',
      topicTag: 'Ciri-Ciri Globalisasi',
      difficulty: 'sedang',
      stem: 'Perubahan iklim, pencemaran laut lintas batas, dan penyebaran pandemi yang menjadi perhatian bersama berbagai negara menunjukkan ciri globalisasi berupa...',
      options: [
        'Homogenisasi bahasa tunggal dunia',
        'Munculnya masalah yang bersifat global',
        'Hilangnya kedaulatan hukum seluruh negara',
        'Menurunnya aktivitas perdagangan internasional',
        'Terhentinya perkembangan ilmu pengetahuan',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Salah satu dari enam ciri globalisasi adalah **munculnya masalah yang bersifat global**—persoalan yang tidak hanya dialami satu negara, melainkan menjadi perhatian dan tanggung jawab bersama dunia.',
        'Contoh klasiknya adalah perubahan iklim, pencemaran lingkungan, dan pandemi.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'sos-01-q007',
      chapterId: 'sos-01-globalisasi-perkembangan',
      subjectId: 'sos',
      topicTag: 'Faktor Pendorong Globalisasi',
      difficulty: 'sedang',
      stem: 'Sebuah merek kuliner lokal Indonesia tiba-tiba viral di berbagai negara setelah diulas oleh kreator konten di media sosial dan langsung menerima pesanan ekspor melalui toko daring. Faktor pendorong globalisasi yang paling dominan pada kasus tersebut adalah...',
      options: [
        'Penutupan arus modal asing dan isolasi media',
        'Pengaruh media massa/media sosial, kemajuan teknologi internet, dan perdagangan internasional',
        'Keterbatasan transportasi laut dan udara',
        'Penurunan kerja sama diplomatik antarnegara',
        'Penghapusan sistem pendidikan formal',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Viralnya konten lintas negara didorong oleh **pengaruh media massa/media sosial** dan **kemajuan teknologi internet**.',
        'Sementara realisasi pesanan lintas negara melalui toko daring mencerminkan faktor **perdagangan internasional** (ekspor-impor).',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'sos-01-q008',
      chapterId: 'sos-01-globalisasi-perkembangan',
      subjectId: 'sos',
      topicTag: 'Ciri-Ciri Globalisasi',
      difficulty: 'sedang',
      stem: 'Perusahaan rintisan di Indonesia kini merekrut desainer dari Filipina dan menjual jasanya ke pelanggan di Eropa, sehingga pekerja lokal dituntut terus meningkatkan kompetensinya. Ciri globalisasi yang paling menonjol dari situasi tersebut adalah...',
      options: [
        'Munculnya persaingan secara global dan batas antarnegara semakin terbuka',
        'Berkurangnya kebutuhan terhadap penguasaan teknologi informasi',
        'Kembali dominannya sistem ekonomi agraris tradisional',
        'Terputusnya pertukaran budaya antarbangsa',
        'Menurunnya mobilitas informasi internasional',
      ],
      answerIndex: 0,
      explanationSteps: [
        'Perekrutan tenaga kerja lintas negara dan penjualan jasa ke luar negeri menunjukkan **batas antarnegara semakin terbuka**.',
        'Tuntutan peningkatan mutu agar mampu bersaing dengan tenaga kerja/perusahaan dari negara lain mencerminkan ciri **munculnya persaingan secara global**.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'sos-01-q009',
      chapterId: 'sos-01-globalisasi-perkembangan',
      subjectId: 'sos',
      topicTag: 'Faktor Pendorong Globalisasi',
      difficulty: 'sedang',
      stem: 'Manakah kombinasi berikut yang seluruhnya merupakan faktor penyebab berkembang cepatnya globalisasi?',
      options: [
        'Kemajuan transportasi, keterbukaan negara, dan kerja sama antarnegara',
        'Isolasi ekonomi, pembatasan internet, dan larangan ekspor',
        'Kemajuan teknologi, penolakan ilmu pengetahuan, dan penutupan bandara',
        'Pengaruh media massa, penghapusan perdagangan internasional, dan anti-budaya asing',
        'Keterbukaan negara, penghapusan transportasi modern, dan sistem barter',
      ],
      answerIndex: 0,
      explanationSteps: [
        'Tujuh faktor pendorong globalisasi meliputi: kemajuan teknologi, kemajuan transportasi, perdagangan internasional, perkembangan ilmu pengetahuan, kerja sama antarnegara, pengaruh media massa, dan keterbukaan negara.',
        'Hanya opsi A yang seluruh unsurnya benar-benar termasuk faktor pendorong percepatan globalisasi.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'sos-01-q010',
      chapterId: 'sos-01-globalisasi-perkembangan',
      subjectId: 'sos',
      topicTag: 'Analisis Sejarah Globalisasi',
      difficulty: 'hots',
      stem: 'Mengapa Revolusi Industri pada abad ke-18 dianggap sebagai titik balik yang membedakan globalisasi masa modern dari masa pramodern dan modern awal?',
      options: [
        'Karena pada masa pramodern sama sekali belum ada perdagangan antarwilayah di dunia',
        'Karena mekanisasi produksi massal yang dipadukan dengan kemajuan transportasi dan komunikasi mempercepat volume serta jangkauan perdagangan antarnegara secara drastis',
        'Karena Revolusi Industri menghapus seluruh perdagangan rempah-rempah dari Asia',
        'Karena pada masa modern awal internet dan satelit komunikasi sudah digunakan oleh bangsa Eropa',
        'Karena Revolusi Industri menghentikan pertukaran kebudayaan antarbangsa',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Pada masa pramodern (Jalur Sutra) dan modern awal (penjelajahan samudra), interaksi antarwilayah sudah terjadi, tetapi kapasitas produksi dan kecepatan angkutnya masih terbatas.',
        'Revolusi Industri menghadirkan mesin produksi massal serta lonjakan teknologi transportasi dan komunikasi sehingga arus barang dan keterhubungan antarnegara meningkat dalam skala dan kecepatan yang belum pernah terjadi sebelumnya.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'sos-01-q011',
      chapterId: 'sos-01-globalisasi-perkembangan',
      subjectId: 'sos',
      topicTag: 'Sikap Kritis Pelajar',
      difficulty: 'hots',
      stem: 'Remaja di perkotaan sangat fasih menggunakan istilah bahasa Inggris, gemar mengonsumsi kuliner cepat saji global, dan aktif mengikuti tren musik luar negeri. Dari perspektif sosiologis, respons paling bijak yang seharusnya dikembangkan pelajar adalah...',
      options: [
        'Memblokir seluruh media sosial dan aplikasi global agar jati diri lokal tetap utuh',
        'Meniru sepenuhnya gaya hidup negara maju agar dianggap modern dan tidak tertinggal',
        'Memanfaatkan kemudahan akses informasi dan belajar global secara produktif sambil tetap menyaring tren asing serta melestarikan jati diri budaya sendiri',
        'Meninggalkan bahasa daerah karena tidak lagi dibutuhkan dalam pergaulan internasional',
        'Menolak segala bentuk kerja sama belajar dengan pelajar dari negara lain',
      ],
      answerIndex: 2,
      explanationSteps: [
        'Globalisasi tidak mungkin dihindari dengan menutup diri secara total, tetapi penerimaan tanpa filter juga berisiko menggerus jati diri budaya.',
        'Sikap sosiologis yang paling adaptif adalah bersikap **bijak dan selektif**: memanfaatkan peluang belajar/teknologi global sembari menjaga identitas dan nilai luhur bangsa.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'sos-01-q012',
      chapterId: 'sos-01-globalisasi-perkembangan',
      subjectId: 'sos',
      topicTag: 'Keterkaitan Faktor Globalisasi',
      difficulty: 'hots',
      stem: 'Sebuah negara memiliki infrastruktur internet super cepat, tetapi pemerintahnya menutup akses perdagangan luar negeri dan melarang masuknya media serta kerja sama diplomatik asing. Berdasarkan materi faktor penyebab globalisasi, hal ini membuktikan bahwa...',
      options: [
        'Teknologi internet otomatis memicu globalisasi penuh tanpa syarat lain',
        'Globalisasi memerlukan sinergi antar-faktor, termasuk keterbukaan negara dan kerja sama antarnegara, bukan sekadar teknologi semata',
        'Kemajuan transportasi tidak relevan lagi di era modern',
        'Pertukaran budaya hanya bisa terjadi melalui penjelajahan samudra',
        'Ilmu pengetahuan hanya berkembang di negara yang tertutup',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Tujuh faktor penyebab globalisasi saling melengkapi: teknologi dan transportasi membangun sarana fisik/digital, sedangkan **keterbukaan negara**, **perdagangan internasional**, dan **kerja sama antarnegara** membuka ruang integrasinya.',
        'Jika suatu negara menutup diri secara politik dan ekonomi, arus globalisasi tetap terhambat meskipun teknologinya maju.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },

    // =========================================================================
    // BAB 2: Dampak Globalisasi di Berbagai Bidang (12 soal)
    // =========================================================================
    {
      id: 'sos-02-q001',
      chapterId: 'sos-02-dampak-globalisasi',
      subjectId: 'sos',
      topicTag: 'Dampak Ekonomi',
      difficulty: 'mudah',
      stem: 'Manakah berikut ini yang merupakan **dampak positif** perdagangan internasional akibat globalisasi?',
      options: [
        'Meningkatnya ketergantungan masyarakat terhadap barang impor',
        'Memperluas pasar produk dalam negeri dan menambah devisa negara',
        'Terjadinya defisit perdagangan akibat impor jauh melebihi ekspor',
        'Produk dalam negeri sulit bersaing dengan barang luar negeri',
        'Menurunnya pendapatan pengrajin lokal secara terus-menerus',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Perdagangan internasional (ekspor-impor) memberi dampak positif berupa perluasan pasar produk dalam negeri, penambahan devisa negara, serta kemudahan memperoleh barang dari luar negeri.',
        'Sementara ketergantungan impor dan defisit perdagangan merupakan dampak negatifnya.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'sos-02-q002',
      chapterId: 'sos-02-dampak-globalisasi',
      subjectId: 'sos',
      topicTag: 'Dampak Sosial Budaya',
      difficulty: 'mudah',
      stem: 'Munculnya kebiasaan membeli barang hanya demi mengikuti tren media sosial meskipun sebenarnya tidak dibutuhkan merupakan dampak negatif globalisasi pada aspek...',
      options: [
        'Kerja sama lingkungan',
        'Gaya hidup (perilaku konsumtif)',
        'Ekstradisi lintas batas',
        'Devisa negara',
        'Industrialisasi hijau',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Dalam bidang sosial budaya, aspek **gaya hidup** memiliki dampak negatif berupa **perilaku konsumtif** akibat mengikuti tren, meniru gaya hidup mewah luar negeri, serta berkurangnya interaksi tatap muka.',
        'Pilihan lain tidak berkaitan langsung dengan perilaku belanja konsumtif.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'sos-02-q003',
      chapterId: 'sos-02-dampak-globalisasi',
      subjectId: 'sos',
      topicTag: 'Dampak Politik',
      difficulty: 'mudah',
      stem: 'Kesepakatan antarnegara untuk memulangkan buronan koruptor (ekstradisi) serta memberantas terorisme, narkoba, dan kejahatan siber merupakan wujud dampak globalisasi di bidang politik, khususnya...',
      options: [
        'Pertukaran budaya populer',
        'Persaingan UMKM lokal',
        'Kerja sama keamanan dan politik lintas batas',
        'Industrialisasi manufaktur',
        'Pergeseran bahasa daerah',
      ],
      answerIndex: 2,
      explanationSteps: [
        'Ancaman lintas wilayah seperti buronan koruptor (ekstradisi), terorisme, narkoba, dan kejahatan siber ditangani melalui **kerja sama keamanan dan politik lintas batas**.',
        'Satu negara tidak dapat mengatasi kejahatan transnasional sendirian sehingga membutuhkan kesepakatan antarnegara.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'sos-02-q004',
      chapterId: 'sos-02-dampak-globalisasi',
      subjectId: 'sos',
      topicTag: 'Dampak Lingkungan',
      difficulty: 'mudah',
      stem: 'Proses perubahan kegiatan ekonomi dari yang semula bergantung pada pertanian atau cara tradisional menjadi kegiatan industri bermesin dan berteknologi modern untuk menghasilkan barang dalam jumlah besar disebut...',
      options: [
        'Westernisasi',
        'Industrialisasi',
        'Ekstradisi',
        'Asimilasi budaya',
        'Demokratisasi',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Definisi **industrialisasi** adalah peralihan kegiatan ekonomi dari pertanian/cara tradisional menuju industri menggunakan mesin dan teknologi modern untuk produksi skala besar.',
        'Dampak positifnya adalah terbukanya lapangan kerja dan pertumbuhan ekonomi, sedangkan dampak negatifnya meliputi limbah/asap pabrik serta eksploitasi SDA berlebihan.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'sos-02-q005',
      chapterId: 'sos-02-dampak-globalisasi',
      subjectId: 'sos',
      topicTag: 'Dampak Ekonomi',
      difficulty: 'sedang',
      stem: 'Di satu sisi, persaingan ekonomi global mendorong perusahaan melakukan inovasi teknologi dan menghadirkan harga kompetitif bagi konsumen. Namun di sisi lain, dampak negatif yang paling rentan dialami pelaku usaha kecil adalah...',
      options: [
        'Meningkatnya devisa negara dari pajak ekspor UMKM',
        'UMKM sulit bersaing dengan perusahaan besar sehingga berisiko bangkrut dan mengurangi tenaga kerja',
        'Bertambahnya pilihan barang berkualitas bagi pembeli',
        'Semakin mudahnya produk lokal menembus pasar Eropa tanpa hambatan',
        'Meningkatnya jumlah tenaga kerja di seluruh perusahaan kecil',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Pada subtopik **Persaingan Ekonomi**, dampak negatif utamanya adalah **UMKM sulit bersaing dengan perusahaan besar**, perusahaan kecil berisiko bangkrut, dan dapat menyebabkan **pengurangan tenaga kerja**.',
        'Sementara inovasi dan pilihan harga kompetitif tergolong dampak positif.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'sos-02-q006',
      chapterId: 'sos-02-dampak-globalisasi',
      subjectId: 'sos',
      topicTag: 'Dampak Sosial Budaya',
      difficulty: 'sedang',
      stem: 'Generasi muda di suatu daerah semakin jarang menuturkan bahasa daerah dan kurang mengenal upacara adat setempat karena lebih sering berinteraksi menggunakan bahasa dan tren asing. Fenomena ini menunjukkan dampak negatif globalisasi terhadap...',
      options: [
        'Identitas budaya',
        'Kerja sama keamanan lintas batas',
        'Perdagangan internasional',
        'Teknologi pengolahan limbah',
        'Transparansi pejabat publik',
      ],
      answerIndex: 0,
      explanationSteps: [
        '**Identitas budaya** mencakup ciri khas bangsa/kelompok seperti bahasa daerah, pakaian adat, makanan tradisional, kesenian, dan adat istiadat.',
        'Berkurangnya penggunaan bahasa daerah dan mulai ditinggalkannya tradisi oleh generasi muda merupakan dampak negatif langsung terhadap identitas budaya.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'sos-02-q007',
      chapterId: 'sos-02-dampak-globalisasi',
      subjectId: 'sos',
      topicTag: 'Dampak Politik',
      difficulty: 'sedang',
      stem: 'Masuknya paham kebebasan berpendapat dan transparansi mendorong pemerintahan lebih akuntabel, tetapi di sisi lain menyimpan dampak negatif di bidang politik, yaitu...',
      options: [
        'Masyarakat menjadi pasif dan enggan mengawasi kinerja pejabat publik',
        'Negara-negara maju kerap memakai isu HAM atau demokrasi untuk menekan dan mengintervensi urusan politik dalam negeri negara berkembang',
        'Buronan koruptor lintas negara menjadi mustahil dilacak',
        'Berkurangnya penggunaan bahasa daerah di parlemen',
        'Hilangnya seluruh lembaga peradilan nasional',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Pada aspek **penyebaran nilai demokrasi dan HAM**, dampak positifnya adalah pemerintahan lebih terbuka/akuntabel dan pengawasan publik meningkat.',
        'Adapun dampak negatifnya adalah negara-negara maju kerap menggunakan isu HAM atau demokrasi sebagai alat menekan dan mengintervensi politik dalam negeri negara berkembang.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'sos-02-q008',
      chapterId: 'sos-02-dampak-globalisasi',
      subjectId: 'sos',
      topicTag: 'Dampak Lingkungan',
      difficulty: 'sedang',
      stem: 'Meskipun aktivitas industri global dapat memicu pencemaran dan kenaikan emisi gas rumah kaca, keberadaan teknologi modern dan kolaborasi global juga memberikan dampak positif dalam penanganan pencemaran lingkungan, yaitu...',
      options: [
        'Menghapus seluruh kebutuhan penggunaan sumber daya alam',
        'Membantu industri mengolah limbah sebelum dibuang serta mendorong kerja sama antarnegara mengatasi perubahan iklim',
        'Membuat negara berkembang tidak perlu memiliki aturan lingkungan hidup',
        'Menghilangkan seluruh limbah pabrik secara alami tanpa pengolahan',
        'Menghentikan seluruh kegiatan perdagangan barang antarnegara',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Pada aspek **pencemaran lingkungan**, sisi positif di era globalisasi adalah negara-negara dapat bekerja sama mengatasi pencemaran dan perubahan iklim, serta **teknologi modern membantu industri mengolah limbah sebelum dibuang**.',
        'Sisi negatifnya tetap berupa emisi gas rumah kaca dan pencemaran sungai, laut, serta sumber air bersih.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'sos-02-q009',
      chapterId: 'sos-02-dampak-globalisasi',
      subjectId: 'sos',
      topicTag: 'Dampak Sosial Budaya',
      difficulty: 'sedang',
      stem: 'Festival angklung dan batik Indonesia yang dipromosikan melalui media digital hingga mendapat apresiasi luas di luar negeri mencerminkan dampak positif globalisasi pada aspek...',
      options: [
        'Pertukaran budaya dan penguatan identitas budaya',
        'Defisit perdagangan internasional',
        'Eksploitasi sumber daya alam',
        'Intervensi politik negara maju',
        'Ketergantungan teknologi intelijen',
      ],
      answerIndex: 0,
      explanationSteps: [
        'Promosi kesenian dan warisan tradisi Indonesia ke dunia internasional merupakan dampak positif dari **pertukaran budaya** sekaligus **identitas budaya**.',
        'Hal ini menumbuhkan rasa bangga, cinta budaya Indonesia, serta memotivasi generasi muda melestarikannya.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'sos-02-q010',
      chapterId: 'sos-02-dampak-globalisasi',
      subjectId: 'sos',
      topicTag: 'Analisis Dampak Ekonomi',
      difficulty: 'hots',
      stem: 'Sebuah daerah sentra tenun tradisional mengalami penurunan omzet karena banjir kain cetak impor berharga jauh lebih murah. Strategi paling relevan untuk mengubah ancaman globalisasi ekonomi ini menjadi peluang bagi produk lokal adalah...',
      options: [
        'Menutup total akses internet agar warga tidak mengenal produk impor',
        'Menurunkan mutu bahan tenun agar harganya sama murah dengan kain pabrik',
        'Meningkatkan kualitas desain, inovasi kemasan, dan pemasaran digital agar tenun lokal memiliki daya saing unik sekaligus menembus pasar ekspor',
        'Menghentikan produksi tenun tradisional dan beralih menjual kain impor saja',
        'Melarang seluruh transaksi jual beli daring di daerah tersebut',
      ],
      answerIndex: 2,
      explanationSteps: [
        'Dampak negatif globalisasi pada produk lokal terjadi ketika produk lokal kalah daya saing atau kurang dikenal di tengah gempuran produk asing.',
        'Sebaliknya, peluang positif globalisasi adalah memperluas pasar produk lokal hingga mancanegara melalui peningkatan kualitas, daya saing, dan inovasi teknologi pemasaran.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'sos-02-q011',
      chapterId: 'sos-02-dampak-globalisasi',
      subjectId: 'sos',
      topicTag: 'Analisis Politik Lintas Batas',
      difficulty: 'hots',
      stem: 'Negara X aktif mengikuti kerja sama keamanan siber dan pertukaran data intelijen internasional untuk menangkal terorisme global, tetapi seluruh perangkat pemantau dan sistem enkripsinya dibeli tanpa alih teknologi dari negara asing. Risiko politik jangka panjang yang paling sesuai dengan analisis dampak globalisasi adalah...',
      options: [
        'Meningkatnya penggunaan bahasa daerah di institusi pertahanan',
        'Ketergantungan teknologi intelijen dan pertahanan pada negara asing yang dapat mengurangi kemandirian keamanan nasional',
        'Menurunnya kemampuan melakukan ekstradisi koruptor',
        'Hilangnya seluruh perdagangan ekspor produk lokal',
        'Berhentinya perkembangan nilai demokrasi di masyarakat',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Kerja sama keamanan lintas batas memang memperkuat pertahanan bersama terhadap terorisme dan kejahatan siber.',
        'Namun tanpa kemandirian dan alih teknologi, muncul dampak negatif berupa **ketergantungan teknologi intelijen/pertahanan pada negara asing**.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'sos-02-q012',
      chapterId: 'sos-02-dampak-globalisasi',
      subjectId: 'sos',
      topicTag: 'Analisis Lingkungan Global',
      difficulty: 'hots',
      stem: 'Dalam perundingan iklim internasional, negara berkembang membutuhkan bantuan teknologi ramah lingkungan untuk menekan emisi, sedangkan sebagian negara industri besar enggan memangkas target produksinya. Hambatan kerja sama lingkungan yang tampak pada ilustrasi tersebut adalah...',
      options: [
        'Kurangnya kesadaran akan bahaya limbah plastik di laut',
        'Perbedaan kepentingan antarnegara dan risiko ketergantungan negara berkembang terhadap teknologi negara maju',
        'Tidak tersedianya jalur transportasi udara untuk diplomasi',
        'Meningkatnya perilaku konsumtif generasi muda',
        'Hilangnya hubungan diplomatik antarnegara anggota PBB',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Pada aspek **Kerja Sama Lingkungan**, dua kendala/dampak negatif utama adalah **perbedaan kepentingan yang menghambat kerja sama** serta **ketergantungan negara berkembang terhadap negara maju**.',
        'Ilustrasi di soal menggambarkan kedua faktor penghambat tersebut secara tepat.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },

    // =========================================================================
    // BAB 3: Kehidupan Masyarakat Digital, Peluang, Tantangan & Etika AI (12 soal)
    // =========================================================================
    {
      id: 'sos-03-q001',
      chapterId: 'sos-03-masyarakat-era-digital',
      subjectId: 'sos',
      topicTag: 'Teknologi Digital',
      difficulty: 'mudah',
      stem: 'Perbedaan mendasar sistem sinyal dan penyimpanan pada era digital dibandingkan era konvensional (analog) adalah...',
      options: [
        'Era digital memakai gelombang kontinu dan kertas, sedangkan era analog memakai kode biner dan cloud',
        'Era digital memakai kode biner (0 dan 1) yang stabil serta penyimpanan awan (cloud), sedangkan era analog memakai gelombang kontinu yang rentan gangguan (noise) dan media fisik terbatas',
        'Era digital hanya mampu memproses teks, sedangkan era analog mampu memproses video cloud',
        'Era analog tidak membutuhkan media fisik sama sekali',
        'Keduanya sama-sama menggunakan kode biner dan penyimpanan awan',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Era konvensional (analog) menggunakan **gelombang kontinu** (rentan *noise*) dengan penyimpanan fisik terbatas seperti kertas, kaset, atau CD.',
        'Era digital menggunakan **kode biner ($0$ dan $1$)** yang lebih cepat, akurat, dan stabil dengan kapasitas penyimpanan besar di memori digital dan *cloud*.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'sos-03-q002',
      chapterId: 'sos-03-masyarakat-era-digital',
      subjectId: 'sos',
      topicTag: 'Pilar Masyarakat Digital',
      difficulty: 'mudah',
      stem: 'Kegiatan transaksi jual beli melalui *e-commerce* dan pembayaran nontunai memakai *e-wallet* atau QRIS termasuk ke dalam pilar kehidupan masyarakat digital yang disebut...',
      options: [
        'Digital Citizenship',
        'Digital Lifestyle',
        'Digital Commerce',
        'Digital Divide',
        'Digital Footprint',
      ],
      answerIndex: 2,
      explanationSteps: [
        'Tiga pilar masyarakat digital terdiri dari: *Digital Citizenship* (etika/privasi/hak cipta), *Digital Lifestyle* (*streaming*, belajar daring, komunikasi instan), dan ***Digital Commerce*** (jual beli *e-commerce* dan pembayaran nontunai seperti *e-wallet* dan QRIS).',
        'Maka transaksi *e-commerce* dan QRIS termasuk **Digital Commerce**.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'sos-03-q003',
      chapterId: 'sos-03-masyarakat-era-digital',
      subjectId: 'sos',
      topicTag: 'Mengenal AI',
      difficulty: 'mudah',
      stem: 'Berikut ini yang merupakan contoh penerapan *Artificial Intelligence* (AI) dalam kehidupan sehari-hari adalah...',
      options: [
        'Mesin tik manual dan surat kertas biasa',
        'Sistem rekomendasi YouTube/TikTok, Google Translate, Google Assistant, dan pengenalan wajah pada smartphone',
        'Papan tulis kapur dan buku catatan cetak',
        'Radio analog dan kaset pita magnetik',
        'Jam pasir dan kalkulator abakus kayu',
      ],
      answerIndex: 1,
      explanationSteps: [
        'AI adalah kecerdasan buatan yang memungkinkan mesin meniru kemampuan kecerdasan manusia seperti memahami bahasa, mengenali gambar, dan menganalisis pola data.',
        'Contoh kesehariannya meliputi ChatGPT, Google Translate, Google Assistant, sistem rekomendasi YouTube/TikTok, dan pengenalan wajah (*face recognition*) di *smartphone*.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'sos-03-q004',
      chapterId: 'sos-03-masyarakat-era-digital',
      subjectId: 'sos',
      topicTag: 'Peluang Era Digital',
      difficulty: 'mudah',
      stem: 'Munculnya profesi seperti *programmer*, analis data, pengembang AI, dan *digital marketer* menunjukkan salah satu peluang teknologi digital berupa...',
      options: [
        'Kesenjangan digital',
        'Munculnya lapangan pekerjaan baru',
        'Kecanduan teknologi',
        'Kejahatan dunia maya (cybercrime)',
        'Menurunnya interaksi sosial',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Perkembangan teknologi digital membuka **lapangan pekerjaan baru** berbasis keterampilan digital dan data seperti *programmer*, analis data, pengembang AI, dan *digital marketer*.',
        'Opsi lain merupakan tantangan atau risiko era digital.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'sos-03-q005',
      chapterId: 'sos-03-masyarakat-era-digital',
      subjectId: 'sos',
      topicTag: 'Faktor Teknologi Digital',
      difficulty: 'sedang',
      stem: 'Penggabungan layanan suara, teks, dan video ke dalam satu jaringan internet sehingga satu perangkat *smartphone* dapat menjalankan berbagai fungsi sekaligus disebut...',
      options: [
        'Transisi analog',
        'Konvergensi jaringan',
        'Kesenjangan digital',
        'Disrupsi budaya',
        'Otomatisasi pabrik',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Tiga faktor perkembangan teknologi digital adalah: **Konvergensi Jaringan** (penggabungan suara, teks, dan video dalam satu jaringan/perangkat), **Transisi Digital** (manual ke digital di sektor pendidikan/perbankan/pemerintahan), dan **Infrastruktur Jaringan** (*fiber optic*, 4G/5G, satelit, *data center*).',
        'Definisi pada soal tepat merujuk pada **konvergensi jaringan**.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'sos-03-q006',
      chapterId: 'sos-03-masyarakat-era-digital',
      subjectId: 'sos',
      topicTag: 'Karakteristik Masyarakat Digital',
      difficulty: 'sedang',
      stem: 'Warga digital tidak hanya menonton video atau membaca berita, tetapi juga aktif membuat ulasan, mengunggah karya edukasi, dan berkolaborasi menciptakan konten bersama pengguna lain. Karakteristik masyarakat digital yang tampak adalah...',
      options: [
        'Budaya partisipatif',
        'Kesenjangan digital',
        'Konsumsi pasif',
        'Ketergantungan analog',
        'Isolasi informasi',
      ],
      answerIndex: 0,
      explanationSteps: [
        'Empat karakteristik masyarakat digital meliputi: konektivitas tinggi, berbasis data & informasi, literasi digital, dan **budaya partisipatif**.',
        '**Budaya partisipatif** ditandai peran aktif pengguna dalam membuat, membagikan, dan berkolaborasi menciptakan konten.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'sos-03-q007',
      chapterId: 'sos-03-masyarakat-era-digital',
      subjectId: 'sos',
      topicTag: 'Pilar Masyarakat Digital',
      difficulty: 'sedang',
      stem: 'Menerapkan sopan santun berinternet (*netiquette*), menjaga kerahasiaan data pribadi, serta tidak membajak karya orang lain merupakan perwujudan pilar masyarakat digital yaitu...',
      options: [
        'Digital Commerce',
        'Digital Citizenship (Kewargaan Digital)',
        'Digital Lifestyle',
        'Konvergensi Jaringan',
        'Infrastruktur Fiber Optic',
      ],
      answerIndex: 1,
      explanationSteps: [
        '***Digital Citizenship* (Kewargaan Digital)** berfokus pada etika berinternet (*netiquette*), keamanan data pribadi, dan penghormatan terhadap hak cipta.',
        'Pilar ini menjadi fondasi agar aktivitas *Digital Lifestyle* dan *Digital Commerce* berlangsung aman serta beretika.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'sos-03-q008',
      chapterId: 'sos-03-masyarakat-era-digital',
      subjectId: 'sos',
      topicTag: 'Risiko & Dampak Negatif AI',
      difficulty: 'sedang',
      stem: 'Selain potensi hoaks, *deepfake*, dan pelanggaran privasi, dampak lingkungan yang menjadi salah satu risiko nyata dari pesatnya penggunaan teknologi AI adalah...',
      options: [
        'Konsumsi energi listrik dan air yang besar untuk mengoperasikan tenaga dan pusat data AI',
        'Menghilangnya jaringan kabel serat optik bawah laut',
        'Menurunnya seluruh produksi perangkat smartphone global',
        'Berhentinya seluruh aktivitas komunikasi lintas bahasa',
        'Hilangnya kemampuan komputer membaca kode biner',
      ],
      answerIndex: 0,
      explanationSteps: [
        'Enam risiko/dampak negatif AI mencakup: masalah privasi, berkurangnya lapangan kerja tertentu, ketergantungan manusia pada AI, misinformasi (hoaks & *deepfake*), menurunnya interaksi sosial antarmanusia, serta **konsumsi energi dan air yang besar untuk tenaga AI**.',
        'Pusat data (*data center*) yang melatih dan menjalankan AI memerlukan listrik serta air pendingin dalam jumlah sangat besar.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'sos-03-q009',
      chapterId: 'sos-03-masyarakat-era-digital',
      subjectId: 'sos',
      topicTag: 'Etika Penggunaan AI',
      difficulty: 'sedang',
      stem: 'Mengapa pengguna dilarang memasukkan NIK, alamat lengkap, tanggal lahir, data keuangan, atau dokumen rahasia ke dalam layanan AI publik?',
      options: [
        'Karena AI tidak dapat membaca angka dan huruf pada dokumen resmi',
        'Untuk melindungi data pribadi dan rahasia agar tidak disalahgunakan serta mematuhi prinsip UU Perlindungan Data Pribadi',
        'Karena semua aplikasi AI otomatis menghapus koneksi internet pengguna',
        'Agar sistem rekomendasi media sosial menjadi lebih cepat',
        'Supaya kuota penyimpanan cloud perangkat tidak penuh',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Prinsip pertama penggunaan AI secara bertanggung jawab adalah **melindungi data pribadi dan rahasia** (jangan memasukkan NIK, alamat, tanggal lahir, data keuangan, atau dokumen rahasia).',
        'Hal ini mencegah penyalahgunaan data pribadi sekaligus mematuhi regulasi seperti **UU Perlindungan Data Pribadi (UU PDP)**.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'sos-03-q010',
      chapterId: 'sos-03-masyarakat-era-digital',
      subjectId: 'sos',
      topicTag: 'Analisis Tantangan Era Digital',
      difficulty: 'hots',
      stem: 'Seorang siswa menerima tautan undian berhadiah di media sosial yang menampilkan video wajah tokoh terkenal hasil manipulasi AI (*deepfake*), lalu diminta mengisi data pribadi dan kode OTP. Kasus tersebut memadukan dua tantangan era digital sekaligus, yaitu...',
      options: [
        'Konvergensi jaringan dan budaya partisipatif',
        'Kejahatan dunia maya (cybercrime) dan penyalahgunaan teknologi AI',
        'Transisi digital dan efisiensi produktivitas',
        'Kewargaan digital dan perdagangan digital',
        'Literasi digital dan konektivitas tinggi',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Penipuan daring untuk mencuri data pribadi/OTP merupakan bentuk **kejahatan dunia maya (*cybercrime*)**.',
        'Penggunaan video manipulasi wajah (*deepfake*) untuk menipu korban merupakan bentuk **penyalahgunaan teknologi AI** dalam menyebarkan konten palsu/misinformasi.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'sos-03-q011',
      chapterId: 'sos-03-masyarakat-era-digital',
      subjectId: 'sos',
      topicTag: 'Etika & Akuntabilitas AI',
      difficulty: 'hots',
      stem: 'Ketika menyusun karya tulis ilmiah sekolah menggunakan bantuan AI, sebuah artikel yang dihasilkan AI mencantumkan nama buku dan statistik tahun 2024 yang ternyata fiktif (*halusinasi AI*). Langkah paling bertanggung jawab yang wajib dilakukan siswa adalah...',
      options: [
        'Tetap mengumpulkan tulisan tersebut dan menyalahkan AI jika guru menemukan kesalahan',
        'Memverifikasi seluruh fakta dan referensi ke jurnal/buku/situs resmi, merevisi isi secara mandiri, serta bersikap transparan sesuai aturan sekolah',
        'Menghapus seluruh daftar pustaka agar guru tidak bisa memeriksa kebenaran datanya',
        'Mengganti nama penulis buku fiktif dengan nama teman sekelas',
        'Berhenti menggunakan perpustakaan dan buku cetak selamanya',
      ],
      answerIndex: 1,
      explanationSteps: [
        'AI dapat mengalami **halusinasi**, menyajikan informasi usang, atau memuat bias sehingga pengguna wajib **memverifikasi fakta** dengan sumber tepercaya (buku, jurnal, situs resmi, pakar).',
        'Selain itu, pengguna **tetap bertanggung jawab penuh atas hasil akhir** yang dikumpulkan atau dipublikasikan, serta wajib menjaga **transparansi dan hak cipta**.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'sos-03-q012',
      chapterId: 'sos-03-masyarakat-era-digital',
      subjectId: 'sos',
      topicTag: 'Dampak Digital di Sekolah',
      difficulty: 'hots',
      stem: 'Hasil pengamatan di sekolah menunjukkan bahwa gawai mempercepat komunikasi guru–siswa dan mempermudah pencarian materi, tetapi sebagian siswa kehilangan fokus karena terus membuka gim dan media sosial saat jam belajar. Kesimpulan sosiologis yang paling tepat adalah...',
      options: [
        'Teknologi digital hanya membawa dampak negatif bagi pendidikan sehingga harus dilarang total',
        'Teknologi digital bersifat netral dan mempermudah aktivitas belajar, namun manfaatnya hanya optimal bila diimbangi literasi digital, etika, dan pengendalian diri yang bijak',
        'Kecanduan teknologi tidak memengaruhi prestasi dan hubungan sosial siswa',
        'Komunikasi tatap muka di kelas sudah tidak diperlukan lagi di era digital',
        'Penggunaan aplikasi digital otomatis meningkatkan fokus belajar seluruh siswa',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Pengamatan di sekolah menunjukkan dua sisi sekaligus: kemudahan akses materi/tugas dan risiko distraksi media sosial atau ketergantungan internet.',
        'Oleh karena itu, kemajuan teknologi digital harus selalu diimbangi dengan **literasi digital, disiplin diri, dan etika digital** agar sisi positifnya maksimal tanpa mengorbankan fokus dan kesehatan sosial.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    // --- TAMBAHAN KISI-KISI PSAS SOSIOLOGI XII 2026/2027 (WALLERSTEIN, MNC, KONTEMPORER, CULTURE SHOCK) ---
    {
      id: 'sos-01-q013',
      chapterId: 'sos-01-globalisasi-perkembangan',
      subjectId: 'sos',
      topicTag: 'Periode Globalisasi (Modern vs Kontemporer)',
      difficulty: 'mudah',
      stem: 'Perbedaan utama antara periode **globalisasi modern** dan **globalisasi kontemporer** adalah...',
      options: [
        'Globalisasi modern ditandai oleh Jalur Sutra, sedangkan kontemporer oleh penjelajahan samudra',
        'Globalisasi modern dipicu oleh Revolusi Industri dan mekanisasi pabrik, sedangkan kontemporer ditandai oleh internet, komunikasi digital instan, dan integrasi keuangan global',
        'Globalisasi modern tidak mengenal perdagangan internasional, sedangkan kontemporer hanya terjadi di Eropa',
        'Globalisasi kontemporer menghentikan kerja sama antarnegara dan menutup batas wilayah',
        'Globalisasi modern hanya berlangsung di bidang seni, sedangkan kontemporer hanya di bidang pertanian',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Periode **modern** (sejak abad ke-18) digerakkan oleh Revolusi Industri, mesin produksi massal, kereta api, dan kapal uap.',
        'Periode **kontemporer** ditandai oleh revolusi internet, teknologi digital waktu nyata, dominasi MNC, dan integrasi pasar keuangan global.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'sos-01-q014',
      chapterId: 'sos-01-globalisasi-perkembangan',
      subjectId: 'sos',
      topicTag: 'Perusahaan Multinasional (MNC)',
      difficulty: 'sedang',
      stem: 'Sebuah perusahaan elektronik asal Korea Selatan membuka pabrik perakitan di Indonesia, pusat riset di Jerman, dan jaringan pemasaran di 80 negara. Peran utama **Perusahaan Multinasional (MNC)** tersebut dalam ekonomi global adalah...',
      options: [
        'Menutup akses perdagangan ekspor-impor di seluruh negara berkembang',
        'Mengintegrasikan investasi asing, alih teknologi, dan rantai pasok produksi lintas negara',
        'Menggantikan seluruh peran kedaulatan politik pemerintah negara tuan rumah',
        'Menghapus kebutuhan tenaga kerja lokal di semua negara cabang',
        'Membatasi distribusi barang hanya di negara kantor pusatnya',
      ],
      answerIndex: 1,
      explanationSteps: [
        'MNC beroperasi lintas negara dengan membagi pusat riset, produksi, dan pemasaran di berbagai wilayah dunia.',
        'Perannya meliputi aliran investasi asing langsung (FDI), alih teknologi, penciptaan lapangan kerja, dan pengintegrasian rantai pasok global.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'sos-01-q015',
      chapterId: 'sos-01-globalisasi-perkembangan',
      subjectId: 'sos',
      topicTag: 'Teori Sistem Dunia (Immanuel Wallerstein)',
      difficulty: 'sedang',
      stem: 'Menurut **Teori Sistem Dunia Immanuel Wallerstein**, karakteristik utama kelompok **negara inti (*core*)** adalah...',
      options: [
        'Bergantung penuh pada ekspor bahan mentah pertanian dan tenaga kerja berupah murah',
        'Memiliki modal besar, teknologi mutakhir, industri padat modal bernilai tambah tinggi, dan mendominasi perdagangan global',
        'Tidak terlibat dalam perdagangan internasional maupun kerja sama organisasi dunia',
        'Berfungsi semata-mata sebagai negara transisi tanpa industri berteknologi tinggi',
        'Selalu mengalami defisit teknologi dan bergantung pada impor mesin dari negara periferi',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Immanuel Wallerstein membagi dunia ke dalam tiga posisi: **core (inti)**, **semi-periphery (semi-periferi)**, dan **periphery (periferi)**.',
        'Negara **inti (*core*)** menguasai modal, teknologi canggih, dan produksi barang manufaktur/jasa bernilai tambah tinggi.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'sos-01-q016',
      chapterId: 'sos-01-globalisasi-perkembangan',
      subjectId: 'sos',
      topicTag: 'Ketergantungan Ekonomi Global (Wallerstein)',
      difficulty: 'hots',
      stem: 'Sebuah negara berkembang terus mengekspor bijih mineral mentah berharga murah ke negara maju, lalu harus mengimpor kembali produk baterai dan elektronik jadi dari negara maju dengan harga berkali-kali lipat. Dalam perspektif **Teori Sistem Dunia Wallerstein**, fenomena ini menggambarkan...',
      options: [
        'Pemerataan mutlak kesejahteraan antara negara inti dan negara periferi',
        'Ketergantungan ekonomi global negara periferi terhadap negara inti akibat pertukaran nilai tambah yang tidak setara',
        'Hilangnya peran teknologi dan modal dalam perdagangan internasional',
        'Transformasi langsung negara periferi menjadi pusat keuangan dunia tanpa industrialisasi',
        'Keberhasilan isolasi ekonomi untuk melindungi pasar domestik',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Dalam Teori Sistem Dunia Wallerstein, negara **periferi** cenderung mengekspor komoditas mentah bernilai tambah rendah dan mengimpor barang manufaktur berteknologi tinggi dari negara **inti**.',
        'Pola pertukaran tidak setara (*unequal exchange*) ini melanggengkan **ketergantungan ekonomi global** dan ketimpangan antarnegara; solusinya adalah hilirisasi industri dan penguasaan teknologi.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'sos-02-q013',
      chapterId: 'sos-02-dampak-globalisasi',
      subjectId: 'sos',
      topicTag: 'Gegar Budaya (Culture Shock)',
      difficulty: 'sedang',
      stem: 'Seorang pelajar daerah yang baru pertama kali tinggal di kota metropolitan internasional merasa cemas, bingung, dan sulit beradaptasi karena norma pergaulan, bahasa, serta gaya hidup setempat sangat berbeda dengan tradisi asalnya. Dalam Sosiologi, kondisi tersebut disebut...',
      options: [
        'Asimilasi budaya',
        'Gegar budaya (culture shock)',
        'Integrasi sosial',
        'Kesenjangan digital',
        'Akulturasi seimbang',
      ],
      answerIndex: 1,
      explanationSteps: [
        '**Gegar budaya (*culture shock*)** adalah disorientasi atau keguncangan psikologis dan sosial ketika individu berhadapan langsung dengan nilai, norma, dan budaya baru yang berbeda jauh dari budaya asalnya.',
        'Globalisasi budaya mempercepat pertemuan lintas budaya sehingga literasi budaya dan sikap adaptif-selektif sangat diperlukan.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'sos-03-q013',
      chapterId: 'sos-03-masyarakat-era-digital',
      subjectId: 'sos',
      topicTag: 'Sikap Menghadapi Globalisasi & Literasi Digital',
      difficulty: 'hots',
      stem: 'Perhatikan pernyataan mengenai sikap pelajar menghadapi globalisasi dan masyarakat digital berikut:\n(1) Memeriksa sumber resmi sebelum membagikan berita viral di media sosial.\n(2) Menolak seluruh teknologi asing demi mempertahankan budaya lokal.\n(3) Memanfaatkan platform digital untuk mempromosikan batik dan UMKM daerah ke pasar global.\n(4) Menyalin penuh jawaban AI tanpa verifikasi fakta untuk tugas sekolah.\nKombinasi sikap **kritis, selektif, kreatif, dan bertanggung jawab** ditunjukkan oleh nomor...',
      options: [
        '(1) dan (2)',
        '(1) dan (3)',
        '(2) dan (3)',
        '(2) dan (4)',
        '(3) dan (4)',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Pernyataan (1) menunjukkan sikap **kritis & literasi digital** dalam memerangi hoaks; pernyataan (3) menunjukkan sikap **kreatif & selektif** memanfaatkan ekonomi digital untuk produk lokal.',
        'Pernyataan (2) terlalu tertutup/anti-kemajuan, sedangkan (4) melanggar etika penggunaan AI dan tanggung jawab akademik.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
  ],
};
