import type { SubjectBundle } from '../../types/learning.js';
import { SUBJECT_BY_ID } from '../../config/examConfig.js';

export const infBundle: SubjectBundle = {
  meta: SUBJECT_BY_ID.inf!,
  chapters: [
    {
      id: 'inf-01-konsep-web-protokol',
      subjectId: 'inf',
      track: 'psas',
      title: 'Konsep Dasar Website, Peran Browser, HTTP vs HTTPS & Struktur URL',
      readMinutes: 10,
      objectives: [
        'Membedakan karakteristik, cara kerja, dan contoh penggunaan website statis dengan website dinamis.',
        'Menjelaskan peran Web Browser dalam mengirim permintaan, merender HTML/CSS/JS, serta mengelola cache dan cookies.',
        'Membandingkan HTTP dan HTTPS (enkripsi SSL/TLS) beserta batasan keamanan protokol HTTPS.',
        'Menganalisis komponen struktur URL (protokol, nama domain, path, query string, dan fragmen).',
      ],
      diagramId: 'inf-01-arsitektur-web',
      diagramCaption:
        'Alur komunikasi klien-server: Web Browser mengirim permintaan URL via HTTP/HTTPS, server mengembalikan berkas HTML/CSS/JS atau data dinamis, lalu browser merendernya menjadi tampilan halaman.',
      sections: [
        {
          heading: '1. Konsep Dasar Website: Statis vs Dinamis',
          body: `Website adalah kumpulan halaman digital yang saling terhubung melalui hyperlink, disimpan di server, dan diakses menggunakan web browser lewat jaringan internet. Berdasarkan cara penyajian kontennya, website dibagi menjadi dua jenis utama:

- **Website Statis**: Berkas halaman (umumnya HTML, CSS, dan sedikit JavaScript) sudah tersedia tetap di server dan dikirim apa adanya kepada setiap pengunjung. Kontennya sama untuk semua pengguna dan hanya berubah jika pengelola menyunting kode sumbernya secara langsung. Keunggulannya adalah cepat dimuat, hemat sumber daya server, mudah di-hosting, dan permukaan serangannya kecil. Contohnya: halaman profil sekolah, portofolio pribadi, dokumentasi proyek, dan *landing page* acara.
- **Website Dinamis**: Kontennya dibangkitkan secara otomatis oleh program sisi server (seperti PHP, Node.js, atau Python) yang berinteraksi dengan basis data (*database*). Tampilan halaman dapat berubah sesuai identitas pengguna yang login, input pencarian, atau data terbaru. Contohnya: e-commerce, media sosial, portal berita, dan sistem informasi akademik (SIAKAD) sekolah.`,
        },
        {
          heading: '2. Peran Web Browser: Request, Rendering, Cache & Cookies',
          body: `**Web Browser** (seperti Chrome, Firefox, Edge, dan Safari) berperan sebagai perangkat lunak klien (*client*) yang menjembatani pengguna dengan *web server*. Alur kerjanya meliputi empat fungsi inti:

1. **Mengirim Permintaan (*Request*) dan Menerima Respons (*Response*)**: Saat pengguna mengetik alamat URL, browser mencari alamat IP server lewat DNS lalu mengirim permintaan HTTP/HTTPS. Server membalas dengan kode status (misalnya \`200 OK\` atau \`404 Not Found\`) beserta dokumen HTML.
2. **Merender Dokumen Web**: Browser mem-parsing HTML menjadi struktur DOM (*Document Object Model*), menggabungkannya dengan aturan gaya CSS (*CSSOM*), lalu mengeksekusi JavaScript agar halaman tampil rapi dan interaktif di layar.
3. **Cache**: Penyimpanan sementara salinan aset web (gambar, file CSS, skrip JS) di perangkat lokal agar kunjungan berikutnya jauh lebih cepat dan hemat kuota internet.
4. **Cookies**: Berkas teks kecil yang disimpan browser atas instruksi server untuk mengingat status pengguna—misalnya sesi login, pilihan bahasa, tema tampilan, atau isi keranjang belanja.`,
        },
        {
          heading: '3. HTTP vs HTTPS dan Batasan Enkripsi SSL/TLS',
          body: `**HTTP (*Hypertext Transfer Protocol*)** adalah protokol standar untuk bertukar data antara browser dan server. Kelemahan HTTP murni adalah data dikirim dalam bentuk teks biasa (*plaintext*), sehingga rentan disadap (*eavesdropping*) atau diubah di tengah jalan (*Man-in-the-Middle Attack*), terutama pada jaringan Wi-Fi publik.

**HTTPS (*Hypertext Transfer Protocol Secure*)** menambahkan lapisan enkripsi **SSL/TLS (*Secure Sockets Layer / Transport Layer Security*)** di atas HTTP. Manfaat HTTPS meliputi:
- **Kerahasiaan (*Confidentiality*)**: Data login, formulir, dan transaksi diacak selama perjalanan.
- **Integritas Data**: Mencegah pihak ketiga memodifikasi isi halaman saat transit.
- **Autentikasi Server**: Sertifikat digital memverifikasi bahwa pengguna benar-benar terhubung ke server asli, bukan situs tiruan.

**Penting untuk Ujian**: HTTPS hanya mengamankan **jalur transmisi data** antara klien dan server. HTTPS **bukan** jaminan otomatis bahwa isi situs web aman dari *phishing*, *malware*, atau celah keamanan kode aplikasi (seperti *SQL Injection* maupun kebocoran basis data di server).`,
        },
        {
          heading: '4. Anatomi dan Struktur URL',
          body: `**URL (*Uniform Resource Locator*)** adalah alamat lengkap sebuah sumber daya di internet. Perhatikan contoh berikut:

\`https://smait.sch.id/materi/informatika.html?bab=1&topik=url#ringkasan\`

Setiap bagian memiliki peran spesifik:
- **Protokol / Skema** (\`https://\`): Menentukan aturan komunikasi yang digunakan browser dan server.
- **Nama Domain / Host** (\`smait.sch.id\`): Identitas unik server tujuan yang mudah dibaca manusia (diwakili ekstensi seperti \`.com\`, \`.org\`, \`.sch.id\`, \`.go.id\`).
- **Path** (\`/materi/informatika.html\`): Lokasi spesifik direktori dan berkas halaman di dalam server.
- **Query String** (\`?bab=1&topik=url\`): Diawali tanda \`?\`, membawa pasangan \`kunci=nilai\` yang dipisahkan \`&\` untuk mengirim parameter pencarian atau filter ke server.
- **Fragmen / Anchor** (\`#ringkasan\`): Diawali tanda \`#\`, mengarahkan browser melompat langsung ke bagian tertentu (elemen dengan \`id="ringkasan"\`) di dalam halaman yang sama tanpa memuat ulang dari server.`,
        },
      ],
      keyFormulas: [
        {
          label: 'Anatomi Standar URL',
          tex: '\\text{protokol}://\\text{domain}/\\text{path}?\\text{query}\\#\\text{fragmen}',
        },
        {
          label: 'Lapisan Keamanan HTTPS',
          tex: '\\text{HTTPS} = \\text{HTTP} + \\text{Enkripsi SSL/TLS}',
        },
      ],
      insights: [
        {
          title: 'Jebakan HTTPS = Bebas Phishing',
          body: 'Banyak siswa mengira ikon gembok HTTPS berarti situs pasti terpercaya. Faktanya, pelaku phishing juga bisa memasang sertifikat SSL gratis. Selalu periksa ejaan nama domain, bukan hanya simbol gembok.',
        },
        {
          title: 'Bedakan Cache dan Cookies',
          body: 'Cache menyimpan salinan aset statis (gambar, CSS, JS) demi kecepatan muat ulang. Cookies menyimpan informasi status/sesi pengguna (login, preferensi, keranjang belanja).',
        },
        {
          title: 'Fragmen (#) Tidak Dikirim ke Server',
          body: 'Bagian setelah tanda pagar (#) pada URL hanya diproses oleh browser untuk menggulir layar ke elemen dengan atribut id yang sesuai, berbeda dengan query string (?) yang dikirim ke server.',
        },
      ],
      examples: [
        {
          id: 'inf-01-ex-1',
          stem: 'Sebuah sekolah ingin membuat situs profil berisi visi-misi, struktur guru, dan kontak sekolah yang jarang berubah, sekaligus berencana membuat portal rapor online berbasis akun siswa. Tentukan jenis website yang paling tepat untuk masing-masing kebutuhan tersebut!',
          hint: 'Cek apakah konten perlu berubah sesuai pengguna yang login dan membutuhkan interaksi basis data secara waktu nyata.',
          steps: [
            'Analisis situs profil sekolah: kontennya seragam bagi semua pengunjung, jarang diperbarui, dan tidak memerlukan login maupun query basis data. Jenis paling efisien adalah Website Statis.',
            'Analisis portal rapor online: nilai setiap siswa berbeda, memerlukan autentikasi akun, serta penyimpanan dan pembaruan data nilai secara terpusat di basis data. Jenis yang wajib digunakan adalah Website Dinamis.',
            'Kesimpulan: Profil sekolah cocok memakai website statis (cepat dan hemat biaya hosting), sedangkan portal rapor harus memakai website dinamis.',
          ],
          takeaway:
            'Pilih website statis untuk informasi tetap berkecepatan tinggi, dan website dinamis saat konten bergantung pada basis data dan interaksi pengguna.',
        },
        {
          id: 'inf-01-ex-2',
          stem: 'Uraikan komponen URL berikut: `https://perpustakaan.sekolah.sch.id/katalog/buku.php?kategori=sains&hal=2#daftar-baru`.',
          hint: 'Pecah dari kiri ke kanan dengan memperhatikan pemisah `://`, `/`, `?`, `&`, dan `#`.',
          steps: [
            'Protokol: `https` (menunjukkan komunikasi terenkripsi menggunakan SSL/TLS).',
            'Nama Domain / Host: `perpustakaan.sekolah.sch.id` (subdomain `perpustakaan` pada domain `sekolah.sch.id`).',
            'Path: `/katalog/buku.php` (menunjuk berkas program di folder katalog).',
            'Query String: `kategori=sains&hal=2` (parameter filter kategori sains pada halaman ke-2). Fragmen: `#daftar-baru` (melompat ke elemen ber-id `daftar-baru`).',
          ],
          takeaway:
            'Tanda `?` selalu menandai awal query string, sedangkan `#` menandai fragmen/anchor di akhir URL.',
        },
      ],
      flashcards: [
        { id: 'inf-01-fc-01', front: 'Apa perbedaan utama website statis dan website dinamis?', back: 'Website statis menyajikan file HTML tetap yang sama bagi semua pengunjung; website dinamis membangkitkan konten sesuai basis data dan interaksi pengguna.' },
        { id: 'inf-01-fc-02', front: 'Sebutkan 3 contoh website dinamis!', back: 'E-commerce (toko daring), media sosial, portal nilai/SIAKAD, dan aplikasi perbankan daring.' },
        { id: 'inf-01-fc-03', front: 'Apa fungsi rendering pada Web Browser?', back: 'Menerjemahkan kode HTML, CSS, dan JavaScript yang diterima dari server menjadi tampilan visual dan antarmuka interaktif.' },
        { id: 'inf-01-fc-04', front: 'Apa fungsi Cache pada Web Browser?', back: 'Menyimpan salinan sementara aset web (gambar, CSS, JS) di perangkat pengguna agar halaman dimuat lebih cepat saat kunjungan ulang.' },
        { id: 'inf-01-fc-05', front: 'Apa fungsi Cookies pada Web Browser?', back: 'Menyimpan data kecil terkait status sesi pengguna seperti status login, preferensi bahasa, dan isi keranjang belanja.' },
        { id: 'inf-01-fc-06', front: 'Teknologi apa yang membedakan HTTPS dari HTTP?', back: 'Lapisan enkripsi SSL/TLS (Secure Sockets Layer / Transport Layer Security) yang mengacak data selama transit.' },
        { id: 'inf-01-fc-07', front: 'Mengapa HTTPS bukan pengganti keamanan aplikasi secara keseluruhan?', back: 'HTTPS hanya melindungi jalur pengiriman data dari penyadapan, tidak mencegah celah kode server, malware, atau situs phishing.' },
        { id: 'inf-01-fc-08', front: 'Apa peran bagian Path dalam sebuah URL?', back: 'Menunjukkan lokasi spesifik folder dan berkas halaman atau sumber daya di dalam server web.' },
        { id: 'inf-01-fc-09', front: 'Tanda apa yang mengawali Query String dalam URL?', back: 'Tanda tanya (`?`), berisi pasangan kunci=nilai yang dipisahkan tanda `&` untuk mengirim parameter ke server.' },
        { id: 'inf-01-fc-10', front: 'Apa fungsi Fragmen (`#bagian`) di akhir sebuah URL?', back: 'Mengarahkan browser menggulir langsung ke elemen tertentu (berdasarkan atribut `id`) pada halaman yang sama.' },
      ],
    },
    {
      id: 'inf-02-html-css-responsif',
      subjectId: 'inf',
      track: 'psas',
      title: 'Struktur HTML5 Semantik, CSS Box Model & Tata Letak Responsif',
      readMinutes: 12,
      objectives: [
        'Menyusun kerangka dasar dokumen HTML5 dan memilih tag semantik yang tepat untuk SEO dan aksesibilitas.',
        'Menerapkan elemen penting HTML: tautan (`<a>`), gambar (`<img>` dengan `alt`), formulir (`<form>`/`<input>`/`<label>`), dan tabel (`<table>`).',
        'Membedakan cara penulisan CSS (inline, internal, external), selektor, cascade, dan aturan spesifisitas.',
        'Menganalisis CSS Box Model (content, padding, border, margin), `border-radius`, Flexbox/Grid, serta Media Queries untuk desain responsif.',
      ],
      diagramId: 'inf-02-css-box-model',
      diagramCaption:
        'Ilustrasi lapisan CSS Box Model dari dalam ke luar (Content → Padding → Border → Margin) berdampingan dengan struktur semantik HTML5.',
      sections: [
        {
          heading: '1. Kerangka Dasar HTML5 dan Tag Semantik',
          body: `**HTML (*HyperText Markup Language*)** menyusun struktur dan makna konten halaman web. Dokumen HTML5 standar selalu diawali deklarasi \`<!DOCTYPE html>\` agar browser beroperasi dalam *standards mode*, diikuti elemen akar \`<html>\`, bagian metadata \`<head>\` (berisi \`<title>\`, \`<meta charset="UTF-8">\`, \`<meta name="viewport">\`, dan tautan CSS), serta bagian isi tampilan \`<body>\`.

HTML5 menyediakan **tag semantik** yang menjelaskan makna bagian halaman bagi mesin pencari (SEO) dan pembaca layar (*screen reader*):
- \`<header>\`: Kepala halaman atau bagian (logo, judul utama).
- \`<nav>\`: Kumpulan tautan navigasi utama.
- \`<main>\`: Konten inti halaman (hanya satu per halaman).
- \`<section>\`: Pengelompokan konten bertema tertentu.
- \`<article>\`: Konten mandiri yang utuh (berita, postingan blog).
- \`<aside>\`: Informasi pendukung di samping konten utama (sidebar, tautan terkait).
- \`<footer>\`: Kaki halaman (hak cipta, alamat kontak).`,
        },
        {
          heading: '2. Elemen Penting HTML: Tautan, Gambar, Formulir & Tabel',
          body: `Empat kelompok elemen yang paling sering diuji dalam praktik HTML:

- **Tautan (\`<a>\`)**: Menggunakan atribut \`href\` untuk alamat tujuan. Alamat bisa berupa *absolute URL* (\`https://contoh.id\`) maupun *relative path* (\`halaman/kontak.html\` atau \`../index.html\`). Penambahan \`target="_blank"\` membuka tautan di tab baru (praktik aman: sertakan \`rel="noopener noreferrer"\`).
- **Gambar (\`<img>\`)**: Tag kosong (*void element*) dengan atribut wajib \`src\` (sumber berkas) dan \`alt\` (teks alternatif). Atribut \`alt\` krusial untuk aksesibilitas tunanetra dan ditampilkan bila gambar gagal dimuat.
- **Formulir (\`<form>\`)**: Mengumpulkan masukan pengguna memakai \`<input>\` (tipe \`text\`, \`email\`, \`password\`, \`radio\`, \`checkbox\`, \`submit\`), \`<textarea>\`, dan \`<button>\`. Elemen \`<label for="id_input">\` menghubungkan teks label dengan kolom input, sementara atribut \`required\` mewajibkan pengisian sebelum formulir dikirim.
- **Tabel (\`<table>\`)**: Menyajikan data terstruktur berbasis baris \`<tr>\`, sel judul \`<th>\` (tebal & terpusat secara baku), dan sel data \`<td>\`.`,
        },
        {
          heading: '3. Cara Penulisan CSS, Selektor & Spesifisitas (Cascade)',
          body: `**CSS (*Cascading Style Sheets*)** mengatur presentasi visual halaman web. Ada tiga cara menerapkannya:
1. **Inline CSS**: Ditulis langsung di atribut \`style="..."\` pada tag HTML. Sulit dirawat untuk banyak elemen, namun memiliki prioritas sangat tinggi.
2. **Internal CSS**: Ditulis di dalam tag \`<style>\` pada bagian \`<head>\`. Hanya berlaku untuk satu halaman HTML tersebut.
3. **External CSS**: Disimpan pada berkas terpisah (misalnya \`style.css\`) lalu dihubungkan melalui \`<link rel="stylesheet" href="style.css">\` di \`<head>\`. **Paling direkomendasikan** untuk proyek multi-halaman karena rapi, konsisten, dan dapat di-*cache* browser.

**Selektor & Aturan Spesifisitas**: Jika beberapa aturan CSS menargetkan elemen yang sama, browser memilih gaya berdasarkan urutan prioritas (*specificity*) dari tertinggi ke terendah:
**Inline style > Selektor ID (\`#header\`) > Selektor Class (\`.kartu\`) / atribut > Selektor Tag (\`p\`, \`div\`)**. Jika spesifisitasnya sama persis, aturan yang ditulis **paling akhir** (bawah) yang menang (*cascade*).`,
        },
        {
          heading: '4. CSS Box Model, Border-Radius, Flexbox/Grid & Media Queries',
          body: `Setiap elemen HTML diperlakukan browser sebagai kotak persegi panjang yang terdiri dari 4 lapisan **CSS Box Model** (dari dalam ke luar):
- **Content**: Area isi teks atau gambar (\`width\` dan \`height\`).
- **Padding**: Ruang jarak di **dalam** kotak antara konten dan garis tepi (ikut terkena warna latar elemen).
- **Border**: Garis tepi yang membungkus padding dan konten (sudutnya dapat dibulatkan dengan \`border-radius\`, misalnya \`border-radius: 50%\` untuk membuat lingkaran dari kotak persegi).
- **Margin**: Ruang jarak di **luar** border untuk memisahkan satu elemen dengan elemen lain di sekitarnya.

Untuk menyusun tata letak modern yang **responsif** (nyaman dilihat di HP, tablet, hingga PC), pengembang memadukan:
- **Flexbox (\`display: flex\`)**: Tata letak 1 dimensi (baris atau kolom), ideal untuk bilah navigasi dan perataan tombol.
- **CSS Grid (\`display: grid\`)**: Tata letak 2 dimensi (baris sekaligus kolom), ideal untuk galeri kartu dan kerangka halaman.
- **Media Queries (\`@media\`)**: Menerapkan gaya berbeda sesuai lebar layar perangkat, misalnya \`@media (max-width: 768px) { ... }\` untuk mengubah susunan 3 kolom desktop menjadi 1 kolom di ponsel.`,
        },
      ],
      keyFormulas: [
        {
          label: 'Urutan Spesifisitas CSS (Tertinggi → Terendah)',
          tex: '\\text{Inline} > \\text{ID (\\#)} > \\text{Class (.)} > \\text{Tag}',
        },
        {
          label: 'Lebar Total Box Model (content-box)',
          tex: 'W_{\\text{total}} = W_{\\text{content}} + 2\\cdot\\text{padding} + 2\\cdot\\text{border} + 2\\cdot\\text{margin}',
        },
      ],
      insights: [
        {
          title: 'Padding vs Margin Sering Tertukar',
          body: 'Ingat patokan garis border: Padding berada di DALAM border (memperluas ruang napas isi kotak), sedangkan Margin berada di LUAR border (mendorong kotak lain agar tidak menempel).',
        },
        {
          title: 'Atribut alt Bukan Sekadar Hiasan',
          body: 'Jika gambar gagal dimuat karena jalur src salah atau koneksi lambat, teks pada alt muncul menggantikan gambar sekaligus dibacakan oleh screen reader bagi pengguna disabilitas netra.',
        },
        {
          title: 'Mengapa External CSS Lebih Unggul untuk Situs Besar',
          body: 'Mengubah warna tema pada 50 halaman web cukup dilakukan sekali di satu berkas style.css jika memakai External CSS, tanpa harus mengedit tiap file HTML satu per satu.',
        },
      ],
      examples: [
        {
          id: 'inf-02-ex-1',
          stem: 'Sebuah paragraf ditulis `<p id="utama" class="teks">Halo</p>`. Pada berkas CSS terdapat tiga aturan: `p { color: black; }`, `.teks { color: blue; }`, dan `#utama { color: green; }` (ditulis berurutan, lalu `p { color: red; }` di paling bawah). Warna teks apakah yang tampil di browser?',
          hint: 'Bandingkan tingkat spesifisitas selektor tag, class, dan ID terlebih dahulu sebelum melihat urutan baris.',
          steps: [
            'Identifikasi tingkat spesifisitas tiap selektor: `p` adalah selektor tag (terendah), `.teks` adalah selektor class (menengah), dan `#utama` adalah selektor ID (tertinggi di antara ketiganya).',
            'Walaupun aturan `p { color: red; }` ditulis paling akhir, urutan penulisan (cascade) hanya berlaku jika tingkat spesifisitasnya sama.',
            'Karena selektor ID `#utama` memiliki spesifisitas lebih tinggi daripada class maupun tag, warna teks yang tampil di browser adalah hijau (`green`).',
          ],
          takeaway:
            'Spesifisitas mengalahkan urutan baris: ID selalu menang melawan class dan tag, kecuali ada inline style atau `!important`.',
        },
        {
          id: 'inf-02-ex-2',
          stem: 'Sebuah kartu memiliki `width: 200px`, `padding: 15px` di semua sisi, dan `border: 5px solid` di semua sisi (menggunakan `box-sizing: content-box` baku). Berapa lebar total kotak yang tampak dari tepi border kiri ke border kanan?',
          hint: 'Tambahkan lebar konten dengan padding kiri-kanan dan border kiri-kanan.',
          steps: [
            'Lebar konten (`width`) = 200 px.',
            'Total padding horizontal (kiri + kanan) = 15 px + 15 px = 30 px.',
            'Total border horizontal (kiri + kanan) = 5 px + 5 px = 10 px.',
            'Lebar total kotak (border-box terlihat) = 200 + 30 + 10 = 240 px.',
          ],
          takeaway:
            'Pada `content-box`, padding dan border menambah ukuran luar kotak; gunakan `box-sizing: border-box` bila ingin lebar total tetap 200 px.',
        },
      ],
      flashcards: [
        { id: 'inf-02-fc-01', front: 'Apa fungsi deklarasi `<!DOCTYPE html>` di baris pertama HTML5?', back: 'Memberi tahu web browser bahwa dokumen mengikuti standar HTML5 agar dirender dalam standards mode.' },
        { id: 'inf-02-fc-02', front: 'Sebutkan 5 contoh tag semantik HTML5!', back: '`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, dan `<footer>`.' },
        { id: 'inf-02-fc-03', front: 'Apa perbedaan fungsi atribut `href` dan `target="_blank"` pada tag `<a>`?', back: '`href` menentukan alamat URL tujuan, sedangkan `target="_blank"` memerintahkan browser membuka tautan di tab baru.' },
        { id: 'inf-02-fc-04', front: 'Mengapa atribut `alt` sangat penting pada elemen `<img>`?', back: 'Menampilkan deskripsi pengganti saat gambar gagal dimuat, membantu SEO, dan mendukung pembaca layar (aksesibilitas).' },
        { id: 'inf-02-fc-05', front: 'Apa perbedaan `<th>` dan `<td>` di dalam `<table>`?', back: '`<th>` digunakan untuk sel kepala/judul kolom atau baris, sedangkan `<td>` untuk sel isi data biasa.' },
        { id: 'inf-02-fc-06', front: 'Tag apa yang menghubungkan berkas External CSS ke dokumen HTML?', back: '`<link rel="stylesheet" href="style.css">` yang ditempatkan di dalam elemen `<head>`.' },
        { id: 'inf-02-fc-07', front: 'Urutkan spesifisitas CSS dari paling kuat ke paling lemah: class, inline, tag, ID!', back: 'Inline style > ID (`#`) > Class (`.`) > Tag elemen.' },
        { id: 'inf-02-fc-08', front: 'Apa perbedaan Padding dan Margin dalam CSS Box Model?', back: 'Padding adalah ruang jarak di dalam border (antara isi dan garis tepi); Margin adalah jarak di luar border (antar-elemen).' },
        { id: 'inf-02-fc-09', front: 'Kapan lebih tepat memilih Flexbox dibanding CSS Grid?', back: 'Flexbox ideal untuk tata letak 1 dimensi (baris ATAU kolom seperti navbar); Grid ideal untuk tata letak 2 dimensi (baris DAN kolom).' },
        { id: 'inf-02-fc-10', front: 'Apa fungsi Media Queries (`@media`) dalam desain web?', back: 'Menyesuaikan aturan CSS berdasarkan ukuran layar atau jenis perangkat agar tampilan website responsif di HP, tablet, dan PC.' },
      ],
    },
    {
      id: 'inf-03-domain-hosting-keamanan',
      subjectId: 'inf',
      track: 'psas',
      title: 'Nama Domain, Jenis Web Hosting, DNS & Praktik Keamanan Web',
      readMinutes: 10,
      objectives: [
        'Membedakan fungsi Nama Domain dan Web Hosting serta peran Nameserver/DNS dalam menghubungkan keduanya.',
        'Memilih jenis hosting yang tepat (Shared, VPS, Dedicated, Cloud, Hosting Statis) sesuai kebutuhan trafik dan anggaran.',
        'Menjelaskan konsep propagasi DNS, penyimpanan (storage), bandwidth, uptime, serta berkas indeks bawaan (`index.html`).',
        'Menerapkan prinsip dasar keamanan sisi klien, termasuk larangan menyimpan kata sandi atau data rahasia pada kode HTML/CSS.',
      ],
      diagramId: 'inf-03-domain-hosting-dns',
      diagramCaption:
        'Alur penerjemahan Nama Domain melalui DNS/Nameserver menuju server Web Hosting beserta perbandingan lima kategori layanan hosting.',
      sections: [
        {
          heading: '1. Nama Domain, Web Hosting & Peran DNS/Nameserver',
          body: `Agar sebuah website dapat diakses publik dari seluruh dunia, dibutuhkan dua komponen yang saling melengkapi:
- **Nama Domain**: Alamat teks yang mudah diingat manusia (contoh: \`sman1.sch.id\`), ibarat **alamat rumah** pada papan nama jalan. Domain didaftarkan melalui *registrar* dengan perpanjangan tahunan.
- **Web Hosting**: Layanan penyewaan ruang penyimpanan dan daya komputasi pada komputer server yang selalu menyala 24 jam untuk menyimpan berkas HTML, CSS, gambar, skrip, serta basis data—ibarat **lahan dan bangunan rumah** tempat seluruh barang disimpan.

Penghubung keduanya adalah **DNS (*Domain Name System*)** yang dikelola melalui **Nameserver**. Saat pengguna mengetik nama domain di browser, DNS menerjemahkannya menjadi alamat **IP (*Internet Protocol*)** server hosting tujuan. Jika pengaturan nameserver atau *DNS record* baru saja diubah, perubahan tersebut memerlukan waktu penyebaran ke seluruh server DNS dunia yang disebut **propagasi DNS** (umumnya beberapa menit hingga 24–48 jam).`,
        },
        {
          heading: '2. Lima Jenis Layanan Web Hosting',
          body: `Memilih jenis hosting harus disesuaikan dengan kompleksitas website, lonjakan pengunjung, dan anggaran:

1. **Shared Hosting**: Banyak website berbagi satu server fisik beserta CPU dan RAM yang sama. Harganya paling terjangkau dan cocok untuk blog pribadi atau web sekolah bertrafik ringan, tetapi kinerja dapat terpengaruh bila situs tetangga menyedot sumber daya berlebih.
2. **VPS (*Virtual Private Server*)**: Satu server fisik dibagi secara virtual menjadi beberapa server terisolasi dengan jatah CPU/RAM khusus dan akses konfigurasi (*root*). Cocok untuk toko daring berkembang atau aplikasi kustom.
3. **Dedicated Hosting**: Satu unit server fisik penuh disewa eksklusif oleh satu organisasi. Memberikan performa dan kendali maksimal, tetapi biaya sewa dan perawatannya paling tinggi.
4. **Cloud Hosting**: Website dijalankan di atas jaringan beberapa server (*cluster*) yang saling menopang. Keunggulan utamanya adalah **auto-scaling** (kapasitas otomatis membesar saat trafik melonjak, misalnya saat pengumuman kelulusan atau PPDB) dan ketahanan tinggi terhadap kegagalan satu perangkat keras.
5. **Hosting Statis (*Static Site Hosting*)**: Khusus menyajikan berkas statis (HTML, CSS, JS, gambar) tanpa pemrosesan bahasa server/database (contoh: GitHub Pages, Netlify, Cloudflare Pages). Sangat cepat, aman, dan berbiaya murah/gratis. Secara baku, server hosting akan langsung mencari berkas bernama **\`index.html\`** sebagai halaman utama saat folder atau domain utama diakses.`,
        },
        {
          heading: '3. Parameter Kualitas Hosting: Storage, Bandwidth & Uptime',
          body: `Saat membandingkan paket web hosting, perhatikan tiga ukuran teknis utama:
- **Penyimpanan (*Storage*)**: Kapasitas ruang disk (HDD/SSD/NVMe) di server untuk menyimpan seluruh berkas kode, foto, video, dan basis data website.
- **Bandwidth**: Batas volume transfer data yang terjadi antara server dan seluruh pengunjung dalam periode tertentu (biasanya per bulan). Semakin banyak pengunjung dan semakin besar ukuran gambar/video, semakin cepat *bandwidth* terpakai.
- **Uptime**: Persentase waktu aktif server dapat diakses secara normal tanpa gangguan (*downtime*). Standar layanan profesional umumnya menjanjikan *uptime* minimal **99,9%** per tahun (sekitar 8,76 jam maksimal gangguan dalam setahun).`,
        },
        {
          heading: '4. Praktik Dasar Keamanan Web Sisi Klien',
          body: `Salah satu kesalahan paling fatal bagi pemula pembuat web adalah menganggap kode HTML, CSS, dan JavaScript di sisi klien bersifat rahasia. Faktanya, **seluruh kode HTML, CSS, dan JS dikirim langsung ke browser pengguna** dan dapat dilihat siapa saja hanya dengan klik kanan → *View Page Source* atau *Inspect Element* (*DevTools*).

Oleh karena itu:
- **Jangan pernah** menuliskan *password* admin, kunci API rahasia (*API key/secret*), token akses, atau jawaban ujian langsung di dalam kode HTML, komentar \`<!-- ... -->\`, CSS, maupun JavaScript klien.
- Menyembunyikan teks rahasia menggunakan CSS seperti \`display: none;\`, \`visibility: hidden;\`, atau \`opacity: 0;\` **sama sekali tidak aman**, karena isi elemen tetap ada utuh di dalam dokumen HTML dan mudah dibaca lewat *Inspect Element*.
- Proses autentikasi login, pengecekan hak akses, dan penyimpanan rahasia **wajib** dilakukan di **sisi server (*backend*)** melalui komunikasi HTTPS yang terenkripsi.`,
        },
      ],
      keyFormulas: [
        {
          label: 'Hubungan Domain, DNS & Server',
          tex: '\\text{Domain} \\xrightarrow{\\text{DNS / Nameserver}} \\text{Alamat IP} \\rightarrow \\text{Web Hosting}',
        },
        {
          label: 'Estimasi Uptime 99,9% per Tahun',
          tex: '\\text{Downtime Maksimal} = 0{,}1\\% \\times 8.760\\text{ jam} \\approx 8{,}76\\text{ jam/tahun}',
        },
      ],
      insights: [
        {
          title: 'display: none Bukan Fitur Keamanan',
          body: 'Properti CSS display: none hanya menyembunyikan elemen dari layar visual. Siapa pun dapat membuka Inspect Element dan membaca teks, tautan tersembunyi, atau password yang diletakkan di HTML.',
        },
        {
          title: 'Bedakan Storage dan Bandwidth',
          body: 'Storage ibarat luas gudang penyimpanan berkas di server; Bandwidth ibarat lebar jalan tol lalu-lintas data yang dikirim ke pengunjung setiap bulan.',
        },
        {
          title: 'Mengapa Halaman Utama Harus Bernama index.html',
          body: 'Ketika pengunjung mengetik `https://namasitus.id/` tanpa nama file, web server secara baku mencari `index.html` sebagai pintu masuk utama. Jika namanya `beranda.html`, pengunjung bisa melihat error 403/404.',
        },
      ],
      examples: [
        {
          id: 'inf-03-ex-1',
          stem: 'Panitia PPDB SMA memperkirakan trafik situs pendaftaran biasa hanya 200 pengunjung/hari, tetapi pada hari pengumuman kelulusan akan melonjak mendadak hingga 40.000 pengunjung bersamaan. Layanan hosting apa yang paling tepat dipilih agar situs tidak tumbang?',
          hint: 'Cari jenis hosting yang mampu menambah sumber daya secara elastis saat terjadi lonjakan trafik ekstrem.',
          steps: [
            'Evaluasi Shared Hosting: sumber daya terbatas dan berbagi dengan pengguna lain, sehingga hampir pasti tumbang saat lonjakan 40.000 pengunjung.',
            'Evaluasi Dedicated Hosting: kuat tetapi kaku dan boros biaya karena kapasitas besar dibayar sepanjang tahun meski lonjakan hanya beberapa hari.',
            'Evaluasi Cloud Hosting: berjalan di banyak server dengan fitur auto-scaling sehingga sumber daya otomatis meningkat saat pengumuman dan kembali hemat saat hari biasa.',
            'Kesimpulan: Cloud Hosting adalah pilihan paling tepat dan efisien untuk pola trafik dengan lonjakan tajam.',
          ],
          takeaway:
            'Gunakan Cloud Hosting untuk kebutuhan elastisitas/auto-scaling, dan Hosting Statis jika hanya menyajikan berkas HTML/CSS/JS tanpa database.',
        },
        {
          id: 'inf-03-ex-2',
          stem: 'Seorang siswa baru mengganti Nameserver domainnya ke penyedia hosting baru. Di laptopnya situs sudah tampil versi baru, tetapi di ponsel temannya masih muncul halaman lama. Jelaskan penyebab dan solusinya!',
          hint: 'Ingat proses pembaruan catatan DNS di berbagai penyedia layanan internet di seluruh dunia.',
          steps: [
            'Identifikasi fenomena: perbedaan tampilan antar perangkat setelah pemindahan Nameserver disebabkan oleh proses **propagasi DNS** yang belum selesai merata di semua server DNS ISP.',
            'Setiap penyedia internet menyimpan *DNS cache* dengan masa berlaku (*TTL*) berbeda, sehingga satu jaringan bisa sudah memperbarui IP sementara jaringan lain masih memakai IP lama.',
            'Solusi: tunggu proses propagasi DNS selesai (umumnya beberapa menit hingga 24–48 jam) dan hindari mengubah nameserver berulang-ulang selama proses berlangsung.',
          ],
          takeaway:
            'Propagasi DNS adalah hal normal saat memindahkan domain ke hosting baru dan bukan tanda kerusakan kode website.',
        },
      ],
      flashcards: [
        { id: 'inf-03-fc-01', front: 'Apa perbedaan Nama Domain dan Web Hosting?', back: 'Nama Domain adalah alamat teks website yang mudah diingat; Web Hosting adalah ruang server tempat menyimpan file dan database website.' },
        { id: 'inf-03-fc-02', front: 'Apa peran DNS dan Nameserver?', back: 'Menerjemahkan nama domain yang dibaca manusia menjadi alamat IP server hosting tempat website disimpan.' },
        { id: 'inf-03-fc-03', front: 'Apa yang dimaksud dengan Propagasi DNS?', back: 'Waktu yang dibutuhkan agar perubahan pengaturan DNS/nameserver tersebar merata ke seluruh server DNS di internet (bisa sampai 24–48 jam).' },
        { id: 'inf-03-fc-04', front: 'Apa kelebihan dan kekurangan Shared Hosting?', back: 'Kelebihan: murah dan mudah dikelola; kekurangan: sumber daya CPU/RAM dibagi bersama banyak situs lain sehingga rentan lambat saat ramai.' },
        { id: 'inf-03-fc-05', front: 'Apa keunggulan utama Cloud Hosting dibanding Shared Hosting?', back: 'Menggunakan banyak server sekaligus dengan fitur auto-scaling (tahan lonjakan trafik) dan uptime sangat tinggi.' },
        { id: 'inf-03-fc-06', front: 'Kapan Hosting Statis menjadi pilihan terbaik?', back: 'Saat website hanya terdiri atas berkas HTML, CSS, JS, dan media tanpa kebutuhan pemrosesan backend/database (misalnya portofolio atau dokumentasi).' },
        { id: 'inf-03-fc-07', front: 'Mengapa file halaman utama situs statis umumnya diberi nama `index.html`?', back: 'Karena web server secara baku menjadikan `index.html` sebagai dokumen indeks pertama yang dikirim saat alamat domain dibuka.' },
        { id: 'inf-03-fc-08', front: 'Bedakan Storage, Bandwidth, dan Uptime pada paket hosting!', back: 'Storage = kapasitas penyimpanan file; Bandwidth = kuota transfer data pengunjung; Uptime = persentase waktu server aktif tanpa gangguan.' },
        { id: 'inf-03-fc-09', front: 'Mengapa password admin tidak boleh disimpan di kode HTML atau JavaScript klien?', back: 'Karena seluruh kode sisi klien diunduh ke browser pengguna dan mudah dibaca melalui View Source atau Inspect Element.' },
        { id: 'inf-03-fc-10', front: 'Apakah menyembunyikan teks rahasia dengan `display: none` di CSS aman?', back: 'Tidak aman; elemen tetap ada dalam sumber HTML dan dapat langsung terlihat melalui DevTools/Inspect Element.' },
      ],
    },
  ],
  questions: [
    // ==================== BAB 1: KONSEP WEB, BROWSER, HTTP/HTTPS, URL (12 Soal: 4 mudah, 5 sedang, 3 hots) ====================
    {
      id: 'inf-01-q01',
      chapterId: 'inf-01-konsep-web-protokol',
      subjectId: 'inf',
      topicTag: 'Website Statis vs Dinamis',
      difficulty: 'mudah',
      stem: 'Ciri utama dari sebuah website statis adalah ....',
      options: [
        'isi halamannya tetap sama untuk semua pengunjung hingga kode sumbernya diubah pengelola',
        'selalu membutuhkan basis data relasional untuk menampilkan teks',
        'hanya dapat dibuka menggunakan protokol HTTP tanpa enkripsi',
        'tampilannya otomatis berubah setiap kali pengunjung login dengan akun berbeda',
      ],
      answerIndex: 0,
      explanationSteps: [
        'Website statis menyajikan berkas HTML/CSS/JS yang sudah jadi dan sama bagi seluruh pengunjung.',
        'Perubahan konten dilakukan secara manual oleh pengembang pada berkas kode, berbeda dari website dinamis yang mengolah basis data.',
      ],
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'inf-01-q02',
      chapterId: 'inf-01-konsep-web-protokol',
      subjectId: 'inf',
      topicTag: 'Peran Web Browser',
      difficulty: 'mudah',
      stem: 'Fungsi utama fitur **cache** pada web browser adalah ....',
      options: [
        'mengenkripsi kata sandi yang dikirim ke server web',
        'menyimpan salinan sementara aset web agar pemuatan ulang halaman lebih cepat',
        'menerjemahkan nama domain menjadi alamat IP server',
        'mengganti kode HTML halaman menjadi bahasa pemrograman server',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Cache menyimpan sementara aset statis (gambar, CSS, JS) di perangkat lokal pengguna.',
        'Saat pengguna membuka situs yang sama kembali, browser tidak perlu mengunduh ulang seluruh aset sehingga halaman tampil jauh lebih cepat.',
      ],
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'inf-01-q03',
      chapterId: 'inf-01-konsep-web-protokol',
      subjectId: 'inf',
      topicTag: 'HTTP vs HTTPS',
      difficulty: 'mudah',
      stem: 'Protokol HTTPS lebih aman dibandingkan HTTP saat mengirim data melalui jaringan internet karena menggunakan lapisan enkripsi ....',
      options: ['DNS/TCP', 'SSL/TLS', 'HTML/CSS', 'FTP/SMTP'],
      answerIndex: 1,
      explanationSteps: [
        'HTTPS menambahkan lapisan enkripsi SSL/TLS (Secure Sockets Layer / Transport Layer Security) di atas HTTP.',
        'Enkripsi ini melindungi kerahasiaan dan integritas data selama perjalanan antara browser dan server.',
      ],
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'inf-01-q04',
      chapterId: 'inf-01-konsep-web-protokol',
      subjectId: 'inf',
      topicTag: 'Struktur URL',
      difficulty: 'mudah',
      stem: 'Pada alamat `https://belajar.sma.sch.id/artikel/web.html`, bagian `/artikel/web.html` disebut ....',
      options: ['protokol', 'nama domain', 'path', 'fragmen'],
      answerIndex: 2,
      explanationSteps: [
        '`https://` adalah protokol, `belajar.sma.sch.id` adalah nama domain/host.',
        '`/artikel/web.html` adalah path yang menunjukkan lokasi folder dan berkas halaman di server.',
      ],
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'inf-01-q05',
      chapterId: 'inf-01-konsep-web-protokol',
      subjectId: 'inf',
      topicTag: 'Peran Web Browser',
      difficulty: 'sedang',
      stem: 'Ketika seorang siswa membuka toko daring, barang yang kemarin ia masukkan ke keranjang belanja masih tersimpan dan akunnya tetap dalam keadaan login. Fitur browser yang berperan utama menyimpan status sesi tersebut adalah ....',
      options: ['cache gambar', 'cookies', 'rendering engine', 'bookmark bar'],
      answerIndex: 1,
      explanationSteps: [
        'Cookies adalah berkas kecil yang disimpan browser untuk mengingat informasi status pengguna seperti sesi login, bahasa pilihan, dan keranjang belanja.',
        'Berbeda dari cache yang fokus mempercepat pemuatan aset visual.',
      ],
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'inf-01-q06',
      chapterId: 'inf-01-konsep-web-protokol',
      subjectId: 'inf',
      topicTag: 'Website Statis vs Dinamis',
      difficulty: 'sedang',
      stem: 'Manakah pasangan contoh website yang KEDUANYA termasuk **website dinamis**?',
      options: [
        'Portofolio fotografi sederhana dan halaman profil ekstrakurikuler',
        'Sistem informasi nilai rapor daring dan marketplace e-commerce',
        'Brochure acara pensi satu halaman dan dokumentasi HTML statis',
        'Daftar kontak sekolah statis dan media sosial',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Sistem rapor daring dan marketplace e-commerce sama-sama memerlukan interaksi basis data, autentikasi akun, dan konten yang berubah sesuai pengguna.',
        'Portofolio sederhana, brosur acara, dan halaman profil tetap merupakan contoh website statis.',
      ],
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'inf-01-q07',
      chapterId: 'inf-01-konsep-web-protokol',
      subjectId: 'inf',
      topicTag: 'Struktur URL',
      difficulty: 'sedang',
      stem: 'Perhatikan URL: `https://toko.id/cari?produk=buku&urut=termurah#hasil`. Bagian yang mengirim parameter pencarian ke server adalah ....',
      options: ['`https://`', '`toko.id`', '`?produk=buku&urut=termurah`', '`#hasil`'],
      answerIndex: 2,
      explanationSteps: [
        'Query string diawali tanda `?` dan berisi pasangan kunci=nilai (`produk=buku&urut=termurah`) yang dikirim ke server untuk memfilter hasil.',
        'Sementara `#hasil` adalah fragmen yang hanya dipakai browser untuk menggulir ke bagian halaman tertentu.',
      ],
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'inf-01-q08',
      chapterId: 'inf-01-konsep-web-protokol',
      subjectId: 'inf',
      topicTag: 'Peran Web Browser',
      difficulty: 'sedang',
      stem: 'Urutan alur kerja Web Browser yang tepat sejak pengguna menekan Enter pada sebuah URL hingga halaman tampil di layar adalah ....',
      options: [
        'Render CSS → Kirim Request → Cari DNS → Terima HTML',
        'Kirim Request ke server → Terima Response (HTML/CSS/JS) → Render menjadi tampilan visual',
        'Simpan Cookies → Hapus Cache → Kompilasi Basis Data → Tampilkan Gambar',
        'Terima Response → Enkripsi HTML → Kirim Request → Tutup Koneksi',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Browser memulai dengan mengirim permintaan (Request) menuju server yang dituju oleh URL.',
        'Server mengirim balasan (Response) berupa kode HTML, CSS, dan JS, lalu browser merender seluruh dokumen menjadi tampilan halaman web.',
      ],
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'inf-01-q09',
      chapterId: 'inf-01-konsep-web-protokol',
      subjectId: 'inf',
      topicTag: 'Struktur URL',
      difficulty: 'sedang',
      stem: 'Apa yang terjadi pada browser saat pengguna mengklik tautan berakhiran `#bab-3` pada halaman dokumentasi panjang yang sedang dibuka?',
      options: [
        'Browser mengirim permintaan login ulang ke server basis data',
        'Browser langsung menggulir halaman menuju elemen yang memiliki atribut `id="bab-3"`',
        'Browser menghapus seluruh cache dan cookies situs tersebut',
        'Browser mengubah protokol koneksi dari HTTP menjadi HTTPS',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Fragmen (`#bab-3`) berfungsi sebagai penanda lokasi (anchor) internal halaman.',
        'Browser mencari elemen HTML dengan `id="bab-3"` dan menggulir tampilan langsung ke sana tanpa memuat ulang dokumen dari server.',
      ],
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'inf-01-q10',
      chapterId: 'inf-01-konsep-web-protokol',
      subjectId: 'inf',
      topicTag: 'HTTP vs HTTPS',
      difficulty: 'hots',
      stem: 'Dina menerima tautan undian berhadiah dengan alamat `https://bank-resmi-hadiah.xyz/login` yang memiliki ikon gembok HTTPS di browsernya. Ia menyimpulkan situs tersebut 100% aman dan resmi dari bank. Evaluasi pernyataan Dina yang paling tepat adalah ....',
      options: [
        'Tepat, karena sertifikat SSL/TLS hanya diberikan kepada lembaga perbankan resmi',
        'Tepat, karena protokol HTTPS secara otomatis memblokir semua situs phishing',
        'Keliru, karena HTTPS hanya mengenkripsi jalur transmisi data dan tidak menjamin situs bukan phishing atau bebas celah aplikasi',
        'Keliru, karena ikon gembok hanya menandakan situs tersebut bersifat statis',
      ],
      answerIndex: 2,
      explanationSteps: [
        'HTTPS mengenkripsi data selama transit antara browser dan server, sehingga tidak mudah disadap di jaringan.',
        'Namun pelaku phishing juga dapat mendaftarkan sertifikat SSL/TLS pada domain palsu. Pengguna tetap wajib memeriksa keaslian nama domain.',
      ],
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'inf-01-q11',
      chapterId: 'inf-01-konsep-web-protokol',
      subjectId: 'inf',
      topicTag: 'Peran Web Browser',
      difficulty: 'hots',
      stem: 'Setelah pengembang memperbarui file `style.css` di server, seorang pengguna melapor bahwa warna tampilan situs di komputernya masih versi lama meskipun ia sudah memuat ulang biasa. Penyebab paling mungkin dan solusi cepat di sisi pengguna adalah ....',
      options: [
        'Sertifikat SSL kadaluarsa; solusi mengganti nama domain',
        'Browser masih menampilkan salinan `style.css` lama dari cache lokal; solusi melakukan hard refresh atau membersihkan cache',
        'Cookies pengguna penuh; solusi mengganti protokol menjadi HTTP',
        'Server berubah menjadi website dinamis; solusi menghapus fragmen URL',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Browser menyimpan salinan aset statis seperti `style.css` di dalam cache agar pemuatan lebih cepat.',
        'Jika file di server diperbarui tanpa nama versi baru, browser dapat tetap memakai cache lama hingga dilakukan hard refresh (Ctrl+Shift+R) atau pembersihan cache.',
      ],
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'inf-01-q12',
      chapterId: 'inf-01-konsep-web-protokol',
      subjectId: 'inf',
      topicTag: 'Website Statis vs Dinamis',
      difficulty: 'hots',
      stem: 'OSIS ingin membuat halaman informasi jadwal lomba 17 Agustus yang dibagikan ke 1.000 siswa sekaligus tanpa fitur login, komentar, ataupun unggah berkas. Mengapa arsitektur **website statis** lebih disarankan daripada website dinamis untuk kasus ini?',
      options: [
        'Website statis lebih cepat dimuat, hemat sumber daya server, dan minim risiko celah serangan basis data',
        'Website statis secara otomatis menghasilkan basis data peserta tanpa perlu kode',
        'Website statis adalah satu-satunya jenis web yang mendukung protokol HTTPS',
        'Website statis dapat menampilkan jadwal berbeda secara otomatis untuk tiap akun siswa',
      ],
      answerIndex: 0,
      explanationSteps: [
        'Karena konten seragam untuk seluruh siswa dan tidak membutuhkan login/database, website statis tidak membebani server dengan pemrosesan skrip berulang.',
        'Hasilnya situs jauh lebih cepat saat diakses serentak dan permukaan serangannya lebih kecil (tidak rentan SQL Injection).',
      ],
      tryoutEligible: false,
      source: 'curated',
    },

    // ==================== BAB 2: HTML5 SEMANTIK, CSS BOX MODEL & RESPONSIF (12 Soal: 4 mudah, 5 sedang, 3 hots) ====================
    {
      id: 'inf-02-q01',
      chapterId: 'inf-02-html-css-responsif',
      subjectId: 'inf',
      topicTag: 'Struktur HTML5',
      difficulty: 'mudah',
      stem: 'Deklarasi yang wajib ditulis di baris pertama dokumen HTML5 agar browser merender halaman dalam mode standar adalah ....',
      options: ['`<html>`', '`<!DOCTYPE html>`', '`<head>`', '`<meta charset="UTF-8">`'],
      answerIndex: 1,
      explanationSteps: [
        '`<!DOCTYPE html>` memberi tahu browser bahwa dokumen ditulis mengikuti standar HTML5.',
        'Tanpa deklarasi ini, browser dapat masuk ke quirks mode yang menimbulkan perbedaan tata letak.',
      ],
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'inf-02-q02',
      chapterId: 'inf-02-html-css-responsif',
      subjectId: 'inf',
      topicTag: 'Tag Semantik HTML5',
      difficulty: 'mudah',
      stem: 'Tag semantik HTML5 yang paling tepat digunakan untuk membungkus kumpulan tautan menu navigasi utama sebuah website adalah ....',
      options: ['`<aside>`', '`<footer>`', '`<nav>`', '`<article>`'],
      answerIndex: 2,
      explanationSteps: [
        'Elemen `<nav>` secara semantik menandai blok tautan navigasi utama situs.',
        '`<aside>` dipakai untuk konten sampingan, `<footer>` untuk kaki halaman, dan `<article>` untuk konten artikel mandiri.',
      ],
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'inf-02-q03',
      chapterId: 'inf-02-html-css-responsif',
      subjectId: 'inf',
      topicTag: 'Elemen Penting HTML',
      difficulty: 'mudah',
      stem: 'Atribut pada elemen `<img>` yang berfungsi menampilkan teks deskripsi pengganti saat gambar gagal dimuat sekaligus membantu pembaca layar adalah ....',
      options: ['`src`', '`href`', '`alt`', '`target`'],
      answerIndex: 2,
      explanationSteps: [
        '`src` menunjukkan sumber gambar, sedangkan `alt` (alternative text) menyediakan teks deskriptif jika gambar tidak muncul atau dibaca oleh screen reader.',
        'Atribut `href` dan `target` milik elemen tautan `<a>`.',
      ],
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'inf-02-q04',
      chapterId: 'inf-02-html-css-responsif',
      subjectId: 'inf',
      topicTag: 'CSS Box Model',
      difficulty: 'mudah',
      stem: 'Dalam CSS Box Model, ruang jarak yang terletak di **dalam** garis border (antara konten dan border) disebut ....',
      options: ['margin', 'padding', 'border-radius', 'outline'],
      answerIndex: 1,
      explanationSteps: [
        'Urutan CSS Box Model dari dalam ke luar adalah: Content → Padding → Border → Margin.',
        'Padding memberi jarak di dalam border, sedangkan margin memberi jarak di luar border.',
      ],
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'inf-02-q05',
      chapterId: 'inf-02-html-css-responsif',
      subjectId: 'inf',
      topicTag: 'Elemen Penting HTML',
      difficulty: 'sedang',
      stem: 'Pada sebuah formulir pendaftaran, pengembang ingin memastikan pengguna tidak bisa mengirim formulir jika kolom email masih kosong, serta ingin label teks terhubung ke kolom input saat diklik. Kombinasi elemen dan atribut yang tepat adalah ....',
      options: [
        '`<label for="email">` dengan `<input id="email" type="email" required>`',
        '`<th for="email">` dengan `<input class="email" alt="required">`',
        '`<a href="#email">` dengan `<input type="text" target="_blank">`',
        '`<aside id="email">` dengan `<form type="email" hidden>`',
      ],
      answerIndex: 0,
      explanationSteps: [
        'Atribut `for` pada `<label>` harus cocok dengan `id` pada `<input>` agar mengklik teks label langsung memfokuskan kolom input.',
        'Atribut `type="email"` memvalidasi format email dan `required` mewajibkan kolom diisi sebelum submit.',
      ],
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'inf-02-q06',
      chapterId: 'inf-02-html-css-responsif',
      subjectId: 'inf',
      topicTag: 'Cara Penulisan CSS',
      difficulty: 'sedang',
      stem: 'Sebuah website sekolah memiliki 30 halaman HTML yang semuanya memakai gaya warna dan tipografi seragam. Cara penerapan CSS yang paling mudah dirawat dan paling efisien adalah ....',
      options: [
        'menulis inline CSS di setiap tag paragraf pada 30 halaman',
        'menulis internal CSS di setiap `<head>` pada 30 halaman secara terpisah',
        'menggunakan External CSS satu berkas yang ditautkan dengan `<link rel="stylesheet" href="style.css">`',
        'menuliskan aturan warna langsung pada atribut `alt` setiap elemen',
      ],
      answerIndex: 2,
      explanationSteps: [
        'External CSS memisahkan file gaya (`style.css`) dari struktur HTML sehingga satu perubahan langsung berlaku ke seluruh 30 halaman.',
        'Selain rapi, berkas CSS eksternal juga dapat di-cache oleh browser sehingga pemuatan antarhalaman lebih cepat.',
      ],
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'inf-02-q07',
      chapterId: 'inf-02-html-css-responsif',
      subjectId: 'inf',
      topicTag: 'Elemen Penting HTML',
      difficulty: 'sedang',
      stem: 'Berkas `profil.html` berada di dalam folder `halaman/`, sedangkan berkas `logo.png` berada di folder `gambar/` yang sejajar dengan folder `halaman/`. Penulisan *relative path* yang benar di dalam `profil.html` untuk menampilkan `logo.png` adalah ....',
      options: [
        '`gambar/logo.png`',
        '`../gambar/logo.png`',
        '`halaman/gambar/logo.png`',
        '`./logo.png`',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Karena `profil.html` berada di dalam folder `halaman/`, kita perlu naik satu tingkat folder terlebih dahulu menggunakan `../`.',
        'Setelah berada di folder induk, barulah masuk ke folder `gambar/logo.png`, sehingga jalurnya `../gambar/logo.png`.',
      ],
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'inf-02-q08',
      chapterId: 'inf-02-html-css-responsif',
      subjectId: 'inf',
      topicTag: 'CSS Responsif & Layout',
      difficulty: 'sedang',
      stem: 'Untuk membuat foto profil berbentuk persegi (`width: 120px; height: 120px`) tampil bulat sempurna menjadi lingkaran di CSS, properti yang tepat ditambahkan adalah ....',
      options: [
        '`margin: 50%;`',
        '`padding: 50%;`',
        '`border-radius: 50%;`',
        '`display: flex;`',
      ],
      answerIndex: 2,
      explanationSteps: [
        'Properti `border-radius` melengkungkan sudut garis tepi kotak.',
        'Pada elemen dengan lebar dan tinggi sama (persegi), `border-radius: 50%` mengubah bentuknya menjadi lingkaran penuh.',
      ],
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'inf-02-q09',
      chapterId: 'inf-02-html-css-responsif',
      subjectId: 'inf',
      topicTag: 'CSS Responsif & Layout',
      difficulty: 'sedang',
      stem: 'Perbedaan utama antara **Flexbox** dan **CSS Grid** dalam penyusunan tata letak modern adalah ....',
      options: [
        'Flexbox hanya untuk teks, sedangkan Grid hanya untuk gambar',
        'Flexbox dirancang untuk tata letak 1 dimensi (baris atau kolom), sedangkan CSS Grid untuk tata letak 2 dimensi (baris dan kolom bersamaan)',
        'Flexbox tidak dapat dipakai bersama Media Queries, sedangkan Grid selalu otomatis responsif tanpa CSS lain',
        'CSS Grid hanya bekerja pada website statis, sedangkan Flexbox khusus website dinamis',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Flexbox sangat kuat untuk menyusun dan meratakan item dalam satu sumbu (baris horizontal atau kolom vertikal).',
        'CSS Grid unggul untuk membagi area halaman ke dalam matriks baris dan kolom sekaligus (2 dimensi).',
      ],
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'inf-02-q10',
      chapterId: 'inf-02-html-css-responsif',
      subjectId: 'inf',
      topicTag: 'Spesifisitas & Cascade CSS',
      difficulty: 'hots',
      stem: 'Diberikan elemen `<h2 id="judul" class="sorot" style="color: purple;">PSAS</h2>` dengan aturan pada file CSS eksternal:\n`#judul { color: green; }`\n`.sorot { color: blue; }`\n`h2 { color: red; }`\nWarna teks yang akan dirender browser adalah ....',
      options: ['merah (`red`)', 'biru (`blue`)', 'hijau (`green`)', 'ungu (`purple`)'],
      answerIndex: 3,
      explanationSteps: [
        'Urutan kekuatan spesifisitas CSS dari tertinggi ke terendah adalah: Inline style > ID (`#`) > Class (`.`) > Tag.',
        'Atribut `style="color: purple;"` merupakan inline CSS yang mengalahkan selektor ID `#judul`, class `.sorot`, dan tag `h2`.',
      ],
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'inf-02-q11',
      chapterId: 'inf-02-html-css-responsif',
      subjectId: 'inf',
      topicTag: 'CSS Box Model',
      difficulty: 'hots',
      stem: 'Sebuah kotak berita memakai `box-sizing: content-box` dengan `width: 300px`, `padding: 20px`, `border: 4px solid #ccc`, dan `margin: 10px`. Berapa total ruang horizontal yang ditempati kotak tersebut termasuk margin kiri dan kanannya?',
      options: ['334 px', '348 px', '368 px', '324 px'],
      answerIndex: 2,
      explanationSteps: [
        'Hitung masing-masing sisi kiri dan kanan: content = 300 px; padding kiri+kanan = 2 × 20 = 40 px; border kiri+kanan = 2 × 4 = 8 px; margin kiri+kanan = 2 × 10 = 20 px.',
        'Jumlahkan seluruhnya: 300 + 40 + 8 + 20 = 368 px.',
      ],
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'inf-02-q12',
      chapterId: 'inf-02-html-css-responsif',
      subjectId: 'inf',
      topicTag: 'CSS Responsif & Layout',
      difficulty: 'hots',
      stem: 'Pada layar PC, galeri ekstrakurikuler disusun 3 kolom dengan `grid-template-columns: repeat(3, 1fr);`. Agar saat dibuka di HP berlebar maksimal 600 px galeri otomatis berubah menjadi 1 kolom supaya kartu tidak terjepit, aturan CSS yang tepat adalah ....',
      options: [
        '`@media (max-width: 600px) { .galeri { grid-template-columns: 1fr; } }`',
        '`@media (min-width: 600px) { .galeri { display: none; } }`',
        '`.galeri { margin: 600px; }`',
        '`@media (max-width: 600px) { .galeri { border-radius: 1fr; } }`',
      ],
      answerIndex: 0,
      explanationSteps: [
        'Media query `@media (max-width: 600px)` hanya aktif ketika lebar viewport perangkat 600 px atau lebih kecil (layar ponsel).',
        'Mengubah `grid-template-columns: 1fr` menumpuk kartu menjadi 1 kolom penuh yang nyaman dibaca di layar HP.',
      ],
      tryoutEligible: false,
      source: 'curated',
    },

    // ==================== BAB 3: DOMAIN, HOSTING, DNS & KEAMANAN WEB (12 Soal: 4 mudah, 5 sedang, 3 hots) ====================
    {
      id: 'inf-03-q01',
      chapterId: 'inf-03-domain-hosting-keamanan',
      subjectId: 'inf',
      topicTag: 'Domain vs Hosting',
      difficulty: 'mudah',
      stem: 'Perbedaan fungsi antara **Nama Domain** dan **Web Hosting** adalah ....',
      options: [
        'Domain adalah alamat teks website, sedangkan Hosting adalah ruang server tempat menyimpan berkas dan data website',
        'Domain menyimpan gambar dan database, sedangkan Hosting adalah nama URL di browser',
        'Domain hanya dipakai website dinamis, sedangkan Hosting hanya untuk website statis',
        'Domain dan Hosting adalah istilah berbeda untuk perangkat keras yang sama persis',
      ],
      answerIndex: 0,
      explanationSteps: [
        'Nama domain berfungsi sebagai alamat unik yang mudah diingat manusia (contoh: `sekolah.sch.id`).',
        'Web hosting adalah layanan ruang server untuk menyimpan file HTML, CSS, gambar, skrip, dan basis data agar dapat diakses 24 jam.',
      ],
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'inf-03-q02',
      chapterId: 'inf-03-domain-hosting-keamanan',
      subjectId: 'inf',
      topicTag: 'DNS & Nameserver',
      difficulty: 'mudah',
      stem: 'Fungsi utama **DNS (*Domain Name System*)** saat pengguna mengakses sebuah situs web adalah ....',
      options: [
        'memperbesar ukuran font di layar ponsel',
        'menerjemahkan nama domain menjadi alamat IP server tujuan',
        'mengompresi ukuran file video di server hosting',
        'mengganti kode CSS menjadi bahasa JavaScript',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Komputer berkomunikasi menggunakan alamat IP numerik, sementara manusia lebih mudah menghafal nama domain.',
        'DNS dan nameserver bertindak seperti buku telepon internet yang menerjemahkan nama domain ke alamat IP server hosting.',
      ],
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'inf-03-q03',
      chapterId: 'inf-03-domain-hosting-keamanan',
      subjectId: 'inf',
      topicTag: 'Hosting Statis',
      difficulty: 'mudah',
      stem: 'Saat mengunggah situs HTML statis ke penyedia hosting statis, nama berkas halaman utama standar agar langsung terbuka ketika domain dikunjungi adalah ....',
      options: ['`home.css`', '`utama.txt`', '`index.html`', '`server.doc`'],
      answerIndex: 2,
      explanationSteps: [
        'Secara konvensi baku, web server mencari berkas `index.html` sebagai dokumen indeks default pada direktori akar.',
        'Dengan menamainya `index.html`, pengunjung cukup mengetik alamat domain tanpa perlu menulis nama file secara manual.',
      ],
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'inf-03-q04',
      chapterId: 'inf-03-domain-hosting-keamanan',
      subjectId: 'inf',
      topicTag: 'Parameter Hosting',
      difficulty: 'mudah',
      stem: 'Persentase waktu aktif sebuah server hosting yang dapat diakses secara normal tanpa gangguan (*downtime*) dalam periode tertentu disebut ....',
      options: ['storage', 'bandwidth', 'uptime', 'propagasi'],
      answerIndex: 2,
      explanationSteps: [
        'Uptime mengukur keandalan ketersediaan server (misalnya 99,9% per tahun).',
        'Storage adalah kapasitas penyimpanan berkas, sedangkan bandwidth adalah volume lalu-lintas data.',
      ],
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'inf-03-q05',
      chapterId: 'inf-03-domain-hosting-keamanan',
      subjectId: 'inf',
      topicTag: 'Jenis Web Hosting',
      difficulty: 'sedang',
      stem: 'Jenis layanan hosting di mana banyak website milik berbagai pelanggan menempati satu server fisik yang sama dan berbagi CPU serta RAM sehingga biayanya paling ekonomis disebut ....',
      options: ['Dedicated Hosting', 'Shared Hosting', 'Cloud Hosting', 'Colocation Server'],
      answerIndex: 1,
      explanationSteps: [
        'Shared Hosting membagi sumber daya satu server fisik kepada banyak pengguna sekaligus sehingga biaya sewa sangat terjangkau.',
        'Cocok untuk situs skala kecil/pemula, meski kinerjanya bisa terpengaruh situs tetangga.',
      ],
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'inf-03-q06',
      chapterId: 'inf-03-domain-hosting-keamanan',
      subjectId: 'inf',
      topicTag: 'Jenis Web Hosting',
      difficulty: 'sedang',
      stem: 'Sebuah startup membutuhkan kendali konfigurasi server (*root access*) dan sumber daya CPU/RAM yang terisolasi dari pengguna lain tanpa harus membayar semahal menyewa satu mesin fisik utuh. Jenis hosting yang paling sesuai adalah ....',
      options: ['Shared Hosting', 'VPS (Virtual Private Server)', 'Hosting Statis', 'Free Subdomain'],
      answerIndex: 1,
      explanationSteps: [
        'VPS membagi satu server fisik menjadi beberapa mesin virtual independen yang masing-masing memiliki jatah CPU/RAM terisolasi dan akses konfigurasi sistem operasi.',
        'Harganya jauh lebih terjangkau dibanding Dedicated Server fisik penuh.',
      ],
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'inf-03-q07',
      chapterId: 'inf-03-domain-hosting-keamanan',
      subjectId: 'inf',
      topicTag: 'DNS & Nameserver',
      difficulty: 'sedang',
      stem: 'Proses pembaruan dan penyebaran catatan perubahan Nameserver atau alamat IP domain ke seluruh server DNS di berbagai penjuru dunia disebut ....',
      options: ['enkripsi SSL', 'propagasi DNS', 'rendering DOM', 'caching browser'],
      answerIndex: 1,
      explanationSteps: [
        'Propagasi DNS adalah rentang waktu penyebaran perubahan pengaturan DNS/nameserver ke server DNS ISP di seluruh dunia.',
        'Proses ini wajar memakan waktu beberapa menit hingga 24–48 jam tergantung nilai TTL.',
      ],
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'inf-03-q08',
      chapterId: 'inf-03-domain-hosting-keamanan',
      subjectId: 'inf',
      topicTag: 'Parameter Hosting',
      difficulty: 'sedang',
      stem: 'Sebuah website majalah sekolah hanya berisi 15 halaman ringan (total ukuran file 20 MB), tetapi tiba-tiba dikunjungi puluhan ribu orang yang mengunduh majalah PDF sehingga kuota transfer data bulanannya habis. Sumber daya hosting yang habis dalam kasus tersebut adalah ....',
      options: ['storage', 'bandwidth', 'uptime', 'nameserver'],
      answerIndex: 1,
      explanationSteps: [
        'Ukuran file di server hanya 20 MB sehingga kapasitas penyimpanan (storage) masih sangat lega.',
        'Namun lalu-lintas pengunduhan berulang oleh puluhan ribu pengunjung menghabiskan kuota transfer data bulanan, yaitu bandwidth.',
      ],
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'inf-03-q09',
      chapterId: 'inf-03-domain-hosting-keamanan',
      subjectId: 'inf',
      topicTag: 'Keamanan Sisi Klien',
      difficulty: 'sedang',
      stem: 'Mengapa menuliskan kata sandi admin di dalam komentar HTML `<!-- admin: rahasia123 -->` merupakan pelanggaran keamanan serius?',
      options: [
        'Komentar HTML menyebabkan halaman web gagal dibuka di browser ponsel',
        'Komentar HTML tetap dikirim bersama dokumen ke browser dan dapat dilihat siapa saja lewat View Page Source atau Inspect Element',
        'Komentar HTML secara otomatis membatalkan enkripsi HTTPS',
        'Komentar HTML hanya bisa dibaca jika website memakai Shared Hosting',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Meskipun tidak ditampilkan di layar visual browser, komentar HTML tetap dikirim utuh ke perangkat klien.',
        'Siapa pun cukup menekan Ctrl+U (View Source) atau Inspect Element untuk membaca rahasia di dalamnya.',
      ],
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'inf-03-q10',
      chapterId: 'inf-03-domain-hosting-keamanan',
      subjectId: 'inf',
      topicTag: 'Jenis Web Hosting',
      difficulty: 'hots',
      stem: 'Sebuah portal pendaftaran olimpiade nasional biasanya sepi (300 pengunjung/hari), namun pada dua hari terakhir penutupan melonjak menjadi 80.000 pengunjung serentak. Pilihan hosting yang paling tangguh dengan fitur **auto-scaling** dan ketahanan kegagalan server tunggal adalah ....',
      options: [
        'Shared Hosting paket pemula',
        'Hosting Statis lokal tanpa DNS',
        'Cloud Hosting berbasis klaster multi-server',
        'Satu komputer pribadi di ruang kelas tanpa cadangan listrik',
      ],
      answerIndex: 2,
      explanationSteps: [
        'Cloud Hosting mendistribusikan beban kerja di atas beberapa server sekaligus dan mampu melakukan auto-scaling otomatis saat trafik melonjak tajam.',
        'Jika salah satu node server bermasalah, server lain dalam klaster mengambil alih sehingga uptime tetap terjaga.',
      ],
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'inf-03-q11',
      chapterId: 'inf-03-domain-hosting-keamanan',
      subjectId: 'inf',
      topicTag: 'Keamanan Sisi Klien',
      difficulty: 'hots',
      stem: 'Untuk menyembunyikan kunci jawaban kuis di halaman web statis, seorang siswa membungkus teks jawaban di dalam `<div style="display: none;">Kunci: B, C, A</div>`. Ia mengira peserta kuis tidak akan bisa mengetahuinya. Analisis keamanan yang paling benar adalah ....',
      options: [
        'Aman, karena `display: none` menghapus elemen dari server sebelum dikirim ke browser',
        'Aman, selama website sudah memakai protokol HTTPS',
        'Tidak aman, karena CSS `display: none` hanya menyembunyikan tampilan visual sementara teks tetap ada di kode HTML klien dan mudah dibaca via Inspect Element',
        'Tidak aman hanya jika pengguna memakai HP, tetapi aman di komputer PC',
      ],
      answerIndex: 2,
      explanationSteps: [
        'Aturan CSS `display: none` bekerja di browser setelah dokumen HTML diterima secara utuh.',
        'Peserta kuis cukup membuka DevTools (Inspect Element) atau View Source untuk membaca kunci jawaban. Validasi jawaban dan data rahasia wajib disimpan serta diperiksa di sisi server.',
      ],
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'inf-03-q12',
      chapterId: 'inf-03-domain-hosting-keamanan',
      subjectId: 'inf',
      topicTag: 'Jenis Web Hosting',
      difficulty: 'hots',
      stem: 'Raka membuat situs portofolio berisi 5 halaman HTML5, 1 file CSS, dan beberapa gambar WebP ringan tanpa fitur login ataupun basis data. Ia ingin biaya paling hemat (atau gratis), kecepatan tinggi, dan keamanan optimal. Solusi penerapan terbaik adalah ....',
      options: [
        'Menyewa Dedicated Server fisik khusus dengan biaya bulanan tinggi',
        'Menempatkan berkasnya di Hosting Statis (seperti GitHub Pages / Netlify / Cloudflare Pages) dengan halaman utama bernama `index.html`',
        'Mengubah seluruh portofolio menjadi aplikasi basis data di Shared Hosting',
        'Menyimpan seluruh file di folder lokal laptop tanpa mendaftarkan domain maupun hosting',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Situs portofolio murni HTML/CSS/gambar tanpa backend sangat ideal menggunakan Hosting Statis yang cepat, aman, dan berbiaya sangat rendah atau gratis.',
        'Memastikan halaman beranda dinamai `index.html` membuat situs langsung tampil saat alamat domain atau URL hosting diakses.',
      ],
      tryoutEligible: false,
      source: 'curated',
    },
  ],
};
