import { SUBJECT_BY_ID } from '../../config/examConfig.js';
import type { SubjectBundle } from '../../types/learning.js';

export const paiBundle: SubjectBundle = {
  meta: SUBJECT_BY_ID.pai!,
  chapters: [
    {
      id: 'pai-01-sabar-iman-akhlak',
      subjectId: 'pai',
      track: 'psas',
      title: 'Sabar dalam Ujian, Iman–Islam–Ihsan & Menjauhi Munafik/Keras Hati',
      readMinutes: 10,
      objectives: [
        'Memahami kandungan QS. Al-Baqarah: 155–156, arti mufradat penting, kalimat istirja\', serta 3 bentuk sabar dalam Islam.',
        'Menjelaskan keterkaitan Iman, Islam, dan Ihsan serta kandungan QS. Ali Imran: 85.',
        'Mengidentifikasi tanda-tanda munafik, ciri dan cara melunakkan keras hati, serta 3 jenis hati menurut Ibnu Qayyim al-Jauziyah.',
      ],
      diagramId: 'pai-01-trilogi-iman-islam-ihsan',
      diagramCaption:
        'Keterkaitan Iman (keyakinan), Islam (amal syariat), dan Ihsan (kesadaran muraqabah) yang melahirkan kesabaran serta menjaga hati dari sifat munafik.',
      sections: [
        {
          heading: '1. Sabar Menghadapi Ujian (QS. Al-Baqarah: 155–156)',
          body: `Allah swt. menegaskan dalam **QS. Al-Baqarah ayat 155–156** bahwa setiap manusia pasti diuji dengan sedikit rasa takut, kelaparan, kekurangan harta (**وَنَقْصٍ مِّنَ الْأَمْوَالِ** = *dan kekurangan harta*), jiwa, dan buah-buahan, serta memberi kabar gembira bagi orang-orang yang sabar, yaitu mereka yang apabila ditimpa musibah mengucapkan kalimat **istirja'**:
> **إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ**
> *"Sesungguhnya kami milik Allah dan kepada-Nyalah kami kembali."*

Dalam Islam, **sabar** bukan berarti pasrah tanpa usaha, melainkan sikap tabah, menahan diri dari keluh kesah yang menyalahkan takdir, tetap berikhtiar mencari solusi, dan terus berdoa. Para ulama membagi sabar menjadi **tiga macam**:
1. **Sabar dalam menjalankan ketaatan** (*as-shabru 'ala tha'atillah*): konsisten menjaga salat, puasa, belajar, dan amanah meski lelah.
2. **Sabar dalam menjauhi maksiat** (*as-shabru 'anil ma'ashi*): menahan diri menolak godaan menyontek, bergunjing, atau melanggar aturan walau ada kesempatan.
3. **Sabar dalam menghadapi ujian dan musibah** (*as-shabru 'alal mushibah*): tenang, berprasangka baik kepada Allah, dan mengucapkan istirja' saat mendapat cobaan.

Hikmah utama menghadapi ujian dengan sabar adalah **menghapus dosa-dosa dan meninggikan derajat** seorang mukmin di sisi Allah swt.`,
        },
        {
          heading: '2. Keterkaitan Iman, Islam, dan Ihsan',
          body: `Ajaran Islam berdiri di atas tiga pilar yang tidak dapat dipisahkan:
- **Iman (Akidah):** keyakinan kokoh dalam hati yang diikrarkan dengan lisan dan dibuktikan dengan amal, mencakup $6$ Rukun Iman.
- **Islam (Syariat/Amal):** ketundukan lahiriah melalui $5$ Rukun Islam dan ketaatan dalam muamalah. Dalam **QS. Ali Imran ayat 85**, Allah berfirman: **وَمَنْ يَبْتَغِ غَيْرَ الْإِسْلَامِ دِينًا فَلَنْ يُقْبَلَ مِنْهُ** (*"Barang siapa mencari agama selain Islam, tidak akan diterima darinya"*).
- **Ihsan (Akhlak/Kesadaran Muraqabah):** sebagaimana sabda Nabi saw. dalam Hadis Jibril, ihsan adalah **"beribadah kepada Allah seakan-akan engkau melihat-Nya; jika engkau tidak mampu melihat-Nya, yakinlah bahwa Allah senantiasa melihatmu."**

Ketiganya merupakan satu kesatuan: **Iman menjadi landasan keyakinan, diwujudkan secara nyata dalam amal (Islam), dan disempurnakan kualitas serta keikhlasannya oleh Ihsan**. Orang yang rajin beribadah namun masih berbohong atau menyakiti orang lain berarti belum menyeimbangkan iman, Islam, dan ihsan. Sebaliknya, ihsan melahirkan kejujuran bahkan saat tidak ada manusia yang mengawasi.`,
        },
        {
          heading: '3. Menghindari Sifat Munafik, Keras Hati & Jenis Hati',
          body: `Rasulullah saw. menyebutkan **tiga tanda orang munafik** dalam hadis mutawatir:
1. Apabila berbicara ia berdusta (*idza haddatsa kadzaba*).
2. Apabila berjanji ia mengingkari (**وَإِذَا وَعَدَ أَخْلَفَ**).
3. Apabila dipercaya ia berkhianat (*idza'tumina khana*).

Selain munafik, penyakit hati yang berbahaya adalah **keras hati (*qaswatul qalb*)** dan **keras kepala**. Ciri utama keras hati adalah **hati tidak tersentuh ketika mendengar ayat Al-Qur'an dan nasihat kebaikan**, sulit menerima kritik yang benar, serta mudah meremehkan orang lain. Cara melunakkan hati antara lain dengan **memperbanyak zikir, membaca dan merenungi Al-Qur'an, mengingat kematian**, serta menyantuni anak yatim—yang menjadikan hati kembali tenang dan lembut.

**Ibnu Qayyim al-Jauziyah** membagi kondisi hati manusia menjadi **tiga jenis**:
- **Qalbun Salim (Hati yang Sehat):** bersih dari syirik, dengki, dan maksiat; tunduk sepenuhnya kepada kebenaran Allah.
- **Qalbun Marid (Hati yang Sakit):** masih memiliki iman, tetapi tercampur hawa nafsu, riya', dan sifat tercela sehingga mudah goyah—contohnya tetap salat namun sering iri hati dan sulit menerima nasihat.
- **Qalbun Mayit (Hati yang Mati):** tertutup total dari hidayah dan menolak kebenaran sepenuhnya.`,
        },
      ],
      keyFormulas: [
        { label: 'Pilar Ajaran Islam', tex: '\\text{Iman (Hati)} + \\text{Islam (Amal)} + \\text{Ihsan (Muraqabah)}' },
        { label: '3 Bentuk Sabar', tex: '\\text{Taat} \\;\\mid\\; \\text{Jauhi Maksiat} \\;\\mid\\; \\text{Hadapi Musibah}' },
        { label: '3 Tanda Munafik', tex: '\\text{Dusta} \\;\\mid\\; \\text{Ingkar Janji} \\;\\mid\\; \\text{Khianat}' },
        { label: '3 Jenis Hati (Ibnu Qayyim)', tex: '\\text{Qalbun Salim} \\;\\mid\\; \\text{Qalbun Marid} \\;\\mid\\; \\text{Qalbun Mayit}' },
      ],
      insights: [
        {
          title: 'Hafalkan Potongan Mufradat Arab Kunci PSAS',
          body: 'Tiga potongan teks Arab yang keluar langsung di soal PSAS: (1) **وَنَقْصٍ مِّنَ الْأَمْوَالِ** = *dan kekurangan harta* (QS. Al-Baqarah: 155), (2) **وَمَنْ يَبْتَغِ غَيْرَ الْإِسْلَامِ دِينًا** = *barang siapa mencari agama selain Islam* (QS. Ali Imran: 85), dan (3) **وَإِذَا وَعَدَ أَخْلَفَ** = *apabila berjanji, ia mengingkari*.',
        },
        {
          title: 'Sabar Bukan Pasrah Tanpa Ikhtiar',
          body: 'Pada soal Benar/Salah dan PG Kompleks, pernyataan bahwa "sabar berarti menerima musibah begitu saja tanpa perlu berusaha mencari solusi" adalah **SALAH**. Sabar sejati selalu menggabungkan ketenangan hati, doa, dan ikhtiar maksimal.',
        },
        {
          title: 'Ihsan Berlaku di Seluruh Aktivitas, Bukan Hanya Saat Salat',
          body: 'Jangan terkecoh pernyataan bahwa "ihsan hanya berlaku saat ibadah ritual seperti salat". Ihsan mencakup seluruh aspek kehidupan: jujur saat ujian, amanah dalam tugas kelompok, dan tulus membantu sesama karena yakin Allah selalu mengawasi.',
        },
        {
          title: 'Bedakan Qalbun Marid dengan Qalbun Mayit',
          body: 'Jika seseorang masih beribadah tetapi masih menyimpan rasa iri hati, riya\', dan berat menerima nasihat, itu tergolong **qalbun marid** (hati yang sakit—masih bisa disembuhkan dengan taubat dan zikir), bukan qalbun mayit.',
        },
      ],
      examples: [
        {
          id: 'pai-01-ex1',
          stem: 'Seorang siswa tetap tenang saat gagal lolos seleksi lomba, mengucapkan *inna lillahi wa inna ilaihi raji\'un*, lalu mengevaluasi kesalahannya dan berlatih lebih giat. Di sisi lain, saat ujian berlangsung ia menolak ajakan teman untuk menyontek. Tentukan jenis sabar pada masing-masing perilaku tersebut!',
          hint: 'Cocokkan kedua perilaku dengan 3 pembagian sabar: ketaatan, menjauhi maksiat, dan menghadapi musibah.',
          steps: [
            'Perilaku pertama (tenang menghadapi kegagalan, beristirja\', lalu tetap berikhtiar) termasuk **sabar dalam menghadapi ujian atau musibah**.',
            'Perilaku kedua (menahan diri dari ajakan menyontek meski ada kesempatan) termasuk **sabar dalam menjauhi maksiat**.',
            'Kesimpulannya, sabar yang sejati bersifat aktif: menjaga akhlak mulia sekaligus terus berusaha di jalan yang diridai Allah.',
          ],
          takeaway: 'Menolak menyontek di saat ada peluang adalah contoh klasik sabar dalam menjauhi maksiat sekaligus cerminan sifat Ihsan.',
        },
        {
          id: 'pai-01-ex2',
          stem: 'Dimas sering berjanji akan menyelesaikan tugas kelompok tepat waktu, tetapi berulang kali mengingkarinya dengan berbagai alasan. Ia juga kerap marah dan menolak mentah-mentah ketika diingatkan teman. Sifat tercela apa yang tampak pada Dimas dan bagaimana solusi Islami untuk memperbaikinya?',
          hint: 'Hubungkan "ingkar janji" dengan hadis tanda munafik dan "menolak nasihat" dengan sifat keras hati/keras kepala.',
          steps: [
            'Kebiasaan mengingkari janji merupakan salah satu dari tiga tanda **sifat munafik** (*wa idza wa\'ada akhlafa*).',
            'Sikap menolak nasihat baik dan merasa paling benar mencerminkan **keras hati dan keras kepala** yang merusak kepercayaan tim.',
            'Solusi Islami: bertaubat, melatih amanah dengan menepati janji kecil, membuka diri terhadap masukan, serta melembutkan hati dengan zikir dan membaca Al-Qur\'an.',
          ],
          takeaway: 'Ingkar janji langsung mengarah ke tanda munafik, sementara kebal dari nasihat kebaikan merupakan gejala keras hati.',
        },
        {
          id: 'pai-01-ex3',
          stem: 'Mengapa seseorang yang masih menunaikan salat tetapi sering iri hati, sulit menerima nasihat, dan mudah meremehkan orang lain dikelompokkan oleh Ibnu Qayyim al-Jauziyah ke dalam **qalbun marid**?',
          hint: 'Bandingkan definisi qalbun salim, qalbun marid, dan qalbun mayit.',
          steps: [
            'Ia belum termasuk *qalbun salim* (hati sehat) karena hatinya masih dikotori sifat iri, sombong, dan sulit menerima kebenaran.',
            'Ia juga belum termasuk *qalbun mayit* (hati mati) karena masih ada unsur iman dan ketaatan berupa ibadah salat.',
            'Kondisi tarik-menarik antara iman dan penyakit hati inilah yang disebut **qalbun marid** (hati yang sakit), yang harus segera diobati sebelum mati.',
          ],
          takeaway: 'Kunci membedakan 3 jenis hati: Salim = bersih & tunduk; Marid = masih ada iman tapi bercampur penyakit hati; Mayit = mati total dari hidayah.',
        },
      ],
      flashcards: [
        {
          id: 'pai-01-fc1',
          front: 'Apa arti potongan ayat **وَنَقْصٍ مِّنَ الْأَمْوَالِ** dalam QS. Al-Baqarah: 155?',
          back: '**Dan kekurangan harta** (salah satu bentuk ujian yang Allah sebutkan dalam QS. Al-Baqarah: 155).',
        },
        {
          id: 'pai-01-fc2',
          front: 'Apa bacaan kalimat **istirja\'** yang dianjurkan saat tertimpa musibah (QS. Al-Baqarah: 156)?',
          back: '*Inna lillahi wa inna ilaihi raji\'un* (Sesungguhnya kami milik Allah dan kepada-Nyalah kami kembali).',
        },
        {
          id: 'pai-01-fc3',
          front: 'Sebutkan **3 bentuk sabar** dalam ajaran Islam!',
          back: '1) Sabar dalam menjalankan ketaatan, 2) Sabar dalam menjauhi maksiat, 3) Sabar dalam menghadapi ujian/musibah.',
        },
        {
          id: 'pai-01-fc4',
          front: 'Apa hikmah utama bagi seorang mukmin yang sabar menghadapi ujian?',
          back: 'Allah swt. akan **menghapus dosa-dosanya dan meningkatkan derajatnya**.',
        },
        {
          id: 'pai-01-fc5',
          front: 'Apa arti potongan ayat **وَمَنْ يَبْتَغِ غَيْرَ الْإِسْلَامِ دِينًا** (QS. Ali Imran: 85)?',
          back: '**Barang siapa mencari agama selain Islam** (maka sekali-kali tidak akan diterima darinya).',
        },
        {
          id: 'pai-01-fc6',
          front: 'Apa pengertian **Ihsan** menurut Hadis Nabi Muhammad saw.?',
          back: 'Beribadah kepada Allah seakan-akan melihat-Nya; jika tidak mampu, yakin bahwa Allah swt. senantiasa melihat kita.',
        },
        {
          id: 'pai-01-fc7',
          front: 'Bagaimana hubungan ideal antara **Iman, Islam, dan Ihsan**?',
          back: 'Iman (keyakinan hati) diwujudkan dalam amal nyata (Islam) dan disempurnakan kualitas serta keikhlasannya oleh Ihsan.',
        },
        {
          id: 'pai-01-fc8',
          front: 'Apa arti potongan hadis **وَإِذَا وَعَدَ أَخْلَفَ**?',
          back: '**Apabila berjanji, ia mengingkari** — salah satu dari 3 tanda orang munafik.',
        },
        {
          id: 'pai-01-fc9',
          front: 'Sebutkan ciri utama **keras hati** dan cara melunakkannya!',
          back: 'Ciri: hati tidak tersentuh saat mendengar ayat Al-Qur\'an & nasihat baik. Cara melunakkan: zikir, tadabbur Al-Qur\'an, ingat kematian, dan menyantuni yatim.',
        },
        {
          id: 'pai-01-fc10',
          front: 'Apa yang dimaksud **Qalbun Marid** menurut Ibnu Qayyim al-Jauziyah?',
          back: 'Hati yang sakit: masih memiliki iman/ibadah, tetapi tercampur penyakit hati seperti iri, riya\', dan sulit menerima nasihat.',
        },
      ],
    },
    {
      id: 'pai-02-hukum-waris-faraid',
      subjectId: 'pai',
      track: 'psas',
      title: 'Hukum Waris Islam (Faraid) & Peta Ashabul Furud',
      readMinutes: 12,
      objectives: [
        'Menguasai istilah dasar faraid (muwaris, waris, mauruts, ashobah, hijab), sebab waris, dan urutan kewajiban sebelum pembagian harta.',
        'Menghafal Peta Ashabul Furud (6 bagian tetap: 1/2, 1/4, 1/8, 2/3, 1/3, 1/6) beserta syarat masing-masing ahli waris dan aturan Hijab.',
        'Menghitung pembagian harta warisan secara tepat termasuk pengurangan utang/biaya jenazah dan pembagian Ashobah (laki-laki : perempuan = 2 : 1).',
      ],
      diagramId: 'pai-peta-ashabul-furud',
      diagramCaption:
        'Peta Ashabul Furud — ringkasan lengkap 6 bagian tetap (Faraid/KHI), syarat per ahli waris, Ashabah 2:1, tabel Hijab ringkas, dan Catatan Penting.',
      sections: [
        {
          heading: '1. Istilah Inti, Sebab Waris & Urutan Kewajiban Sebelum Membagi',
          body: `Ilmu yang mempelajari tata cara pembagian harta peninggalan menurut hukum Islam disebut **Ilmu Faraid** (*mawarits*), yang ditetapkan langsung oleh Allah swt. dalam **QS. An-Nisa' ayat 11–13** sebagai batas-batas hukum Allah (*hududullah*) yang wajib ditaati dengan jujur dan amanah.

Kenali istilah-istilah penting berikut:
- **Muwaris (Pewaris):** orang yang meninggal dunia dan meninggalkan harta warisan.
- **Waris (Ahli Waris):** orang yang berhak menerima harta peninggalan karena hubungan sah.
- **Mauruts (Tirkah):** harta bersih peninggalan yang siap dibagikan.
- **Ashabul Furud:** ahli waris yang menerima bagian pecahan tetap (*furudul muqaddarah*).
- **Ashobah:** ahli waris yang menerima **sisa harta** setelah bagian Ashabul Furud dibagikan (seperti anak laki-laki, cucu laki-laki, saudara laki-laki, paman).
- **Hijab (Hajib):** penghalangan sebagian atau seluruh hak waris karena adanya ahli waris yang lebih dekat.

**Sebab-sebab seseorang berhak mewarisi** hanya ada tiga: (1) **nasab** (hubungan darah/kekerabatan), (2) **pernikahan yang sah**, dan (3) ***wala'*** (memerdekakan budak). **Persahabatan yang akrab bukan sebab mewarisi!**

**Urutan kewajiban sebelum membagi waris (Catatan Penting Peta Ashabul Furud):**
Harta yang dibagi adalah **harta bersih**, yaitu harta peninggalan setelah dikurangi secara berurutan:
$$\\text{Harta Bersih} = \\text{Harta Total} - \\text{Biaya Pemakaman} - \\text{Pelunasan Utang} - \\text{Wasiat (maks } \\tfrac{1}{3}\\text{)}$$
(dan memisahkan bagian harta bersama/gono-gini pasangan bila ada).`,
        },
        {
          heading: '2. Peta Enam Bagian Tetap (Furudul Muqaddarah)',
          body: `Terdapat tepat **enam pecahan bagian tetap** dalam hukum waris Islam: $\\frac{1}{2}, \\frac{1}{4}, \\frac{1}{8}, \\frac{2}{3}, \\frac{1}{3},$ dan $\\frac{1}{6}$. Berikut ringkasan syarat per ahli waris utama sesuai Peta Ashabul Furud:

- **Suami:** mendapat $\\mathbf{\\frac{1}{2}}$ jika pewaris **tidak ada anak/cucu**, dan mendapat $\\mathbf{\\frac{1}{4}}$ jika **ada anak/cucu**.
- **Istri:** mendapat $\\mathbf{\\frac{1}{4}}$ jika pewaris **tidak ada anak/cucu**, dan mendapat $\\mathbf{\\frac{1}{8}}$ jika **ada anak/cucu**.
- **Anak Perempuan:** mendapat $\\mathbf{\\frac{1}{2}}$ jika tunggal (tanpa anak laki-laki); $\\mathbf{\\frac{2}{3}}$ jika $2$ orang atau lebih (tanpa anak laki-laki); atau menjadi **Ashabah bersama anak laki-laki** dengan rasio **laki-laki : perempuan $= 2 : 1$**.
- **Ayah:** mendapat $\\mathbf{\\frac{1}{6}}$ jika ada anak laki-laki; $\\mathbf{\\frac{1}{6} + \\text{sisa}}$ jika hanya ada anak perempuan; atau **Ashabah (sisa)** jika tidak ada anak.
- **Ibu:** mendapat $\\mathbf{\\frac{1}{6}}$ jika ada anak/cucu atau ada $2+$ saudara; $\\mathbf{\\frac{1}{3}}$ jika tidak ada anak dan saudara kurang dari $2$; atau $\\mathbf{\\frac{1}{3}}$ **dari sisa** (kasus *Gharawain*) jika bersama ayah dan suami/istri.
- **Nenek:** $\\mathbf{\\frac{1}{6}}$ (jika ibu tidak ada). **Kakek:** seperti ayah (jika ayah tidak ada).
- **Saudara Seibu:** $\\mathbf{\\frac{1}{6}}$ (tunggal) atau $\\mathbf{\\frac{1}{3}}$ ($2+$ orang dibagi rata), bila tidak ada anak dan ayah.
- **Saudara Perempuan Kandung:** $\\mathbf{\\frac{1}{2}}$ (tunggal) atau $\\mathbf{\\frac{2}{3}}$ ($2+$ orang), bila tanpa anak, ayah, dan saudara laki-laki. **Saudara Perempuan Seayah:** sama bila tidak ada saudara kandung.`,
        },
        {
          heading: '3. Ashobah (2 : 1), Hijab Ringkas & Amanah Harta Yatim',
          body: `Setelah seluruh Ashabul Furud mengambil bagian tetapnya, **sisa harta** diserahkan kepada **Ashobah**. Jika terdapat anak laki-laki bersama anak perempuan, keduanya berbagi sisa dengan perbandingan **laki-laki : perempuan $= 2 : 1$**. Misalnya, sisa harta $\\text{Rp}84.000.000$ untuk $1$ anak laki-laki dan $1$ anak perempuan dibagi menjadi $2 + 1 = 3$ bagian: anak laki-laki memperoleh $\\frac{2}{3} \\times 84\\text{ jt} = \\text{Rp}56.000.000$ dan anak perempuan $\\frac{1}{3} \\times 84\\text{ jt} = \\text{Rp}28.000.000$.

**Tabel Hijab (Penghalang) Ringkas yang Wajib Dihafal:**
- **Anak laki-laki** menghalangi: *saudara, cucu, dan paman*.
- **Ayah** menghalangi: *kakek serta saudara kandung/seayah*.
- **Ibu** menghalangi: *nenek*.
- **Anak atau ayah** menghalangi: *saudara seibu*.
- *Catatan penting:* **Suami atau istri TIDAK pernah menghalangi anak laki-laki!**

Sebagai catatan lanjutan dari Peta Ashabul Furud: apabila jumlah pecahan bagian melebihi $1$ disebut ***'aul***, dan bila kurang dari $1$ tanpa ada ashabah disebut ***radd*** sehingga pembagian disesuaikan secara proporsional. Terakhir, wali yang mengelola harta warisan anak yatim yang masih kecil wajib **menjaga dan memakainya secara jujur hanya untuk kebutuhan anak tersebut, lalu menyerahkannya secara utuh ketika anak telah dewasa**.`,
        },
      ],
      keyFormulas: [
        { label: 'Harta Bersih (Tirkah)', tex: 'H_{\\text{bersih}} = H_{\\text{total}} - \\text{Jenazah} - \\text{Utang} - \\text{Wasiat}' },
        { label: 'Enam Bagian Tetap', tex: '\\frac{1}{2},\\; \\frac{1}{4},\\; \\frac{1}{8},\\; \\frac{2}{3},\\; \\frac{1}{3},\\; \\frac{1}{6}' },
        { label: 'Bagian Suami / Istri (ada anak)', tex: '\\text{Suami} = \\frac{1}{4}, \\qquad \\text{Istri} = \\frac{1}{8}' },
        { label: 'Bagian Suami / Istri (tanpa anak)', tex: '\\text{Suami} = \\frac{1}{2}, \\qquad \\text{Istri} = \\frac{1}{4}' },
        { label: 'Rasio Ashobah Anak', tex: '\\text{Anak Laki-laki} : \\text{Anak Perempuan} = 2 : 1' },
      ],
      insights: [
        {
          title: 'JANGAN Lupa Kurangi Utang & Biaya Jenazah Dulu!',
          body: 'Pada soal hitungan bertingkat (seperti PSAS PG No. 25), harta total $\\text{Rp}110\\text{ jt}$ harus dikurangi utang $\\text{Rp}10\\text{ jt}$ dan biaya pemakaman $\\text{Rp}4\\text{ jt}$ terlebih dahulu menjadi $\\text{Rp}96\\text{ jt}$. Jika lupa mengurangi, semua pecahan di belakang ikut salah!',
        },
        {
          title: 'Hafalkan Pasangan Suami–Istri dengan Trik "Dibagi 2 Saat Ada Anak"',
          body: 'Tanpa anak: Suami $\\frac{1}{2}$, Istri $\\frac{1}{4}$. Begitu ada anak/cucu, masing-masing turun setengahnya: Suami $\\frac{1}{4}$, Istri $\\frac{1}{8}$. Mudah diingat dan anti tertukar!',
        },
        {
          title: 'Suami/Istri Tidak Pernah Menjadi Hajib bagi Anak',
          body: 'Pada soal Benar/Salah PSAS No. 34, jebakannya adalah pernyataan "anak laki-laki terhalang oleh keberadaan suami". Itu **SALAH**! Anak laki-laki justru ahli waris paling kuat yang tidak terhalang siapa pun.',
        },
        {
          title: 'Perbedaan Muwaris, Waris, dan Mauruts',
          body: '**Muwaris** = orang yang wafat (pewaris); **Waris** = ahli waris yang menerima; **Mauruts** = harta yang diwariskan. Jangan sampai tertukar antara *muwaris* dan *waris*.',
        },
      ],
      examples: [
        {
          id: 'pai-02-ex1',
          stem: '**(Latihan PSAS PAI No. 25)** Seorang ayah wafat meninggalkan harta sebesar $\\text{Rp}110.000.000$. Ia memiliki utang $\\text{Rp}10.000.000$ dan biaya pemakaman $\\text{Rp}4.000.000$. Ahli warisnya adalah seorang istri, seorang anak laki-laki, dan seorang anak perempuan. Hitung bagian masing-masing ahli waris!',
          hint: 'Langkah 1 wajib: hitung harta bersih setelah utang dan pemakaman. Langkah 2: bagian istri 1/8 (karena ada anak). Langkah 3: bagi sisa dengan rasio 2 : 1.',
          steps: [
            'Hitung **harta bersih**: $110.000.000 - 10.000.000 - 4.000.000 = \\text{Rp}96.000.000$.',
            'Bagian **istri** (ada anak) $= \\frac{1}{8} \\times 96.000.000 = \\text{Rp}12.000.000$. Sisa harta untuk ashobah $= 96.000.000 - 12.000.000 = \\text{Rp}84.000.000$.',
            'Bagi sisa $\\text{Rp}84.000.000$ antara anak laki-laki dan anak perempuan dengan rasio $2 : 1$ (total $3$ porsi): anak laki-laki $= \\frac{2}{3} \\times 84.000.000 = \\mathbf{\\text{Rp}56.000.000}$, anak perempuan $= \\frac{1}{3} \\times 84.000.000 = \\mathbf{\\text{Rp}28.000.000}$.',
          ],
          takeaway: 'Cek jumlah akhir: $12\\text{ jt} + 56\\text{ jt} + 28\\text{ jt} = 96\\text{ jt}$ (tepat sama dengan harta bersih!).',
        },
        {
          id: 'pai-02-ex2',
          stem: '**(Latihan PSAS PAI No. 17)** Seseorang wafat meninggalkan harta bersih $\\text{Rp}120.000.000$. Ahli waris yang ada hanyalah seorang istri dan seorang anak laki-laki. Berapa rupiah bagian anak laki-laki?',
          hint: 'Istri mengambil bagian tetap 1/8 karena ada anak; anak laki-laki menerima seluruh sisa harta sebagai ashobah.',
          steps: [
            'Karena pewaris meninggalkan anak, bagian tetap **istri** adalah $\\frac{1}{8}$.',
            'Hitung bagian istri: $\\frac{1}{8} \\times 120.000.000 = \\text{Rp}15.000.000$.',
            'Anak laki-laki menjadi **ashobah** penerima seluruh sisa harta: $120.000.000 - 15.000.000 = \\mathbf{\\text{Rp}105.000.000}$ (atau $\\frac{7}{8} \\times 120\\text{ jt}$).',
          ],
          takeaway: 'Ketika hanya ada 1 penerima ashobah (anak laki-laki tunggal), ia langsung menerima seluruh sisa setelah bagian Ashabul Furud diambil.',
        },
        {
          id: 'pai-02-ex3',
          stem: 'Seorang istri wafat meninggalkan harta bersih $\\text{Rp}80.000.000$ dengan ahli waris: suami, ayah, kakek, ibu, nenek, dan satu anak laki-laki. Siapa saja yang terhalang (*mahjub*) dan berapa bagian suami?',
          hint: 'Cek Tabel Hijab Ringkas di Peta Ashabul Furud: Ayah menghalangi kakek, Ibu menghalangi nenek.',
          steps: [
            'Berdasarkan aturan **Hijab**, **kakek terhalang oleh ayah** dan **nenek terhalang oleh ibu**. Jadi ahli waris yang berhak menerima adalah suami, ayah, ibu, dan anak laki-laki.',
            'Karena ada anak, bagian tetap **suami** adalah $\\frac{1}{4} \\times 80.000.000 = \\mathbf{\\text{Rp}20.000.000}$.',
            'Sementara itu ayah mendapat $\\frac{1}{6}$, ibu mendapat $\\frac{1}{6}$, dan anak laki-laki menerima sisa sebagai ashobah.',
          ],
          takeaway: 'Selalu lakukan penyaringan **Hijab** sebelum menghitung pecahan agar ahli waris yang terhalang tidak ikut dibagi.',
        },
      ],
      flashcards: [
        {
          id: 'pai-02-fc1',
          front: 'Apa istilah untuk orang yang meninggal dunia dan meninggalkan harta warisan?',
          back: '**Muwaris** (pewaris). Sedangkan penerima warisan disebut *waris*, dan hartanya disebut *mauruts*.',
        },
        {
          id: 'pai-02-fc2',
          front: 'Sebutkan **enam bagian tetap (*furudul muqaddarah*)** dalam hukum waris Islam!',
          back: '$\\frac{1}{2},\\; \\frac{1}{4},\\; \\frac{1}{8},\\; \\frac{2}{3},\\; \\frac{1}{3},$ dan $\\frac{1}{6}$.',
        },
        {
          id: 'pai-02-fc3',
          front: 'Kapan **suami** mendapat $\\frac{1}{2}$ dan kapan mendapat $\\frac{1}{4}$?',
          back: 'Mendapat $\\frac{1}{2}$ jika pewaris **tidak meninggalkan anak/cucu**; mendapat $\\frac{1}{4}$ jika **ada anak/cucu**.',
        },
        {
          id: 'pai-02-fc4',
          front: 'Kapan **istri** mendapat $\\frac{1}{4}$ dan kapan mendapat $\\frac{1}{8}$?',
          back: 'Mendapat $\\frac{1}{4}$ jika pewaris **tidak ada anak/cucu**; mendapat $\\frac{1}{8}$ jika **ada anak/cucu**.',
        },
        {
          id: 'pai-02-fc5',
          front: 'Apa yang dimaksud dengan **Ashobah** dalam ilmu faraid?',
          back: 'Ahli waris yang menerima **sisa harta** setelah bagian tetap (*Ashabul Furud*) dibagikan (contoh: anak laki-laki).',
        },
        {
          id: 'pai-02-fc6',
          front: 'Berapa perbandingan bagian anak laki-laki dan anak perempuan ketika menjadi ashobah bersama?',
          back: '**Laki-laki : Perempuan $= 2 : 1$** (bagian anak laki-laki dua kali bagian anak perempuan).',
        },
        {
          id: 'pai-02-fc7',
          front: 'Sebutkan $4$ aturan utama **Hijab (Penghalang)** di Peta Ashabul Furud!',
          back: '1) Anak laki-laki menghalangi saudara/cucu/paman; 2) Ayah menghalangi kakek & saudara kandung/seayah; 3) Ibu menghalangi nenek; 4) Anak/ayah menghalangi saudara seibu.',
        },
        {
          id: 'pai-02-fc8',
          front: 'Apa saja yang wajib dikeluarkan dari harta peninggalan **sebelum** dibagi kepada ahli waris?',
          back: '1) Biaya pemakaman/jenazah, 2) Pelunasan utang pewaris, 3) Wasiat (maksimal $\\frac{1}{3}$ harta), serta pemisahan harta gono-gini pasangan.',
        },
        {
          id: 'pai-02-fc9',
          front: 'Sebutkan $3$ sebab seseorang berhak mendapat warisan dalam Islam!',
          back: '1) Nasab (hubungan darah), 2) Pernikahan sah, 3) *Wala\'*. (Persahabatan akrab **bukan** sebab waris!).',
        },
        {
          id: 'pai-02-fc10',
          front: 'Apa perbedaan singkat antara **\'Aul** dan **Radd** dalam faraid?',
          back: '**\'Aul** terjadi saat jumlah bagian melebihi $1$; **Radd** terjadi saat jumlah bagian kurang dari $1$ tanpa ada ashobah, sehingga bagian disesuaikan.',
        },
      ],
    },
  ],
  questions: [
    // =========================================================================
    // BAB 1 PAI: Sabar, Iman-Islam-Ihsan, Munafik & Keras Hati (21 soal: 6 mudah, 10 sedang, 5 hots)
    // =========================================================================
    {
      id: 'pai-01-q001',
      chapterId: 'pai-01-sabar-iman-akhlak',
      subjectId: 'pai',
      topicTag: 'QS. Al-Baqarah 155 (Mufradat)',
      difficulty: 'mudah',
      stem: '**(PSAS PAI PG No. 1)** Perhatikan potongan QS. Al-Baqarah ayat 155 berikut:\n**وَنَقْصٍ مِّنَ الْأَمْوَالِ**\nArti yang tepat dari potongan ayat tersebut adalah ...',
      options: [
        'dan kekurangan harta',
        'dan rasa takut yang besar',
        'dan kekurangan buah-buahan',
        'dan kesabaran dalam ujian',
        'dan cobaan bagi manusia',
      ],
      answerIndex: 0,
      explanationSteps: [
        'Kata *naqshin* (**نَقْصٍ**) berarti kekurangan, dan *al-amwali* (**الْأَمْوَالِ**) adalah bentuk jamak dari *mal* yang berarti harta.',
        'Jadi arti potongan ayat tersebut adalah **"dan kekurangan harta"**.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'pai-01-q002',
      chapterId: 'pai-01-sabar-iman-akhlak',
      subjectId: 'pai',
      topicTag: 'Hikmah Ujian & Sabar',
      difficulty: 'mudah',
      stem: '**(PSAS PAI PG No. 3)** Allah swt. menguji manusia dengan berbagai cobaan agar diketahui siapa yang benar-benar beriman dan sabar. Hikmah yang diperoleh seseorang apabila menghadapi ujian dengan sabar adalah ...',
      options: [
        'terhindar dari semua kesulitan hidup di dunia',
        'menghapus dosa dan meningkatkan derajatnya',
        'menjadikan hidup selalu penuh kemewahan',
        'membuat orang lain takut kepadanya',
        'tidak lagi mendapatkan ujian di masa depan',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Dalam ajaran Islam, ujian yang disikapi dengan sabar dan rida menjadi sarana penggugur dosa (kafarat) dan peninggi derajat di sisi Allah swt.',
        'Sabar tidak menghilangkan ujian hidup sepenuhnya, melainkan menguatkan iman dan menambah pahala.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'pai-01-q003',
      chapterId: 'pai-01-sabar-iman-akhlak',
      subjectId: 'pai',
      topicTag: 'QS. Al-Baqarah 156 (Istirja)',
      difficulty: 'mudah',
      stem: '**(PSAS PAI PG No. 4)** Dalam QS. Al-Baqarah ayat 156, ciri orang yang sabar ketika tertimpa musibah adalah ...',
      options: [
        'mencari siapa yang bersalah atas musibah tersebut',
        'mengeluh kepada orang-orang terdekatnya',
        'menyesali takdir yang menimpa dirinya',
        'mengucapkan kalimat istirja\' dengan penuh keyakinan bahwa semua milik Allah swt.',
        'diam dan tidak mau berusaha lagi',
      ],
      answerIndex: 3,
      explanationSteps: [
        'QS. Al-Baqarah: 156 menjelaskan ciri orang sabar saat ditimpa musibah yaitu mengucapkan *inna lillahi wa inna ilaihi raji\'un* (kalimat istirja\').',
        'Kalimat ini menumbuhkan kesadaran bahwa segala sesuatu milik Allah dan akan kembali kepada-Nya.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'pai-01-q004',
      chapterId: 'pai-01-sabar-iman-akhlak',
      subjectId: 'pai',
      topicTag: 'Macam-Macam Sabar',
      difficulty: 'mudah',
      stem: '**(PSAS PAI PG No. 5)** Seorang siswa menahan diri untuk tidak menyontek saat ujian meskipun memiliki kesempatan melakukannya. Sikap tersebut termasuk bentuk sabar dalam ...',
      options: [
        'menghadapi musibah',
        'menjauhi maksiat',
        'menerima kekurangan harta',
        'menghadapi bencana alam',
        'menerima kekalahan',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Menyontek adalah perbuatan curang/maksiat. Menahan diri untuk tidak melakukannya padahal ada peluang merupakan wujud nyata **sabar dalam menjauhi maksiat**.',
        'Ini berbeda dengan sabar menghadapi musibah (cobaan tak diinginkan) maupun sabar dalam ketaatan.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'pai-01-q005',
      chapterId: 'pai-01-sabar-iman-akhlak',
      subjectId: 'pai',
      topicTag: 'QS. Ali Imran 85',
      difficulty: 'mudah',
      stem: '**(PSAS PAI PG No. 7)** Perhatikan potongan QS. Ali Imran ayat 85 berikut:\n**وَمَنْ يَبْتَغِ غَيْرَ الْإِسْلَامِ دِينًا**\nMakna potongan ayat tersebut adalah ...',
      options: [
        'barang siapa mencari agama selain Islam',
        'barang siapa menjaga iman dalam hatinya',
        'barang siapa berbuat baik kepada sesama',
        'barang siapa sabar menghadapi ujian',
        'barang siapa melaksanakan rukun Islam',
      ],
      answerIndex: 0,
      explanationSteps: [
        '*Wa man yabtaghi* berarti "dan barang siapa mencari", *ghairal islami* berarti "selain Islam", dan *dinan* berarti "sebagai agama".',
        'Jadi artinya adalah **"barang siapa mencari agama selain Islam"**.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'pai-01-q006',
      chapterId: 'pai-01-sabar-iman-akhlak',
      subjectId: 'pai',
      topicTag: 'Tanda Munafik (Hadis)',
      difficulty: 'mudah',
      stem: '**(PSAS PAI PG No. 11)** Perhatikan potongan hadis tentang tanda orang munafik berikut:\n**وَإِذَا وَعَدَ أَخْلَفَ**\nArti yang tepat dari potongan hadis tersebut adalah ...',
      options: [
        'apabila berbicara, ia berdusta',
        'apabila berjanji, ia mengingkari',
        'apabila dipercaya, ia berkhianat',
        'apabila marah, ia melampaui batas',
        'apabila dinasihati, ia menolak',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Kata *wa\'ada* (**وَعَدَ**) berarti berjanji, dan *akhlafa* (**أَخْلَفَ**) berarti menyelisihi/mengingkari.',
        'Maka artinya adalah **"apabila berjanji, ia mengingkari"**.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'pai-01-q007',
      chapterId: 'pai-01-sabar-iman-akhlak',
      subjectId: 'pai',
      topicTag: 'Penerapan Sabar',
      difficulty: 'sedang',
      stem: '**(PSAS PAI PG No. 2)** Perhatikan perilaku berikut:\n1) Tetap tenang dan berdoa ketika usaha mengalami kerugian.\n2) Menyalahkan keadaan dan berhenti berusaha ketika gagal.\n3) Terus belajar dengan tekun meskipun hasil ujian sebelumnya belum memuaskan.\n4) Mengungkapkan kekecewaan dengan marah di media sosial.\n\nPerilaku yang mencerminkan sikap sabar sesuai QS. Al-Baqarah: 155–156 ditunjukkan oleh nomor ...',
      options: ['1 dan 2', '2 dan 3', '1 dan 3', '2 dan 4', '3 dan 4'],
      answerIndex: 2,
      explanationSteps: [
        'Nomor 1 (tenang & berdoa saat rugi) dan nomor 3 (terus belajar tekun saat hasil belum memuaskan) mencerminkan sabar aktif disertai ikhtiar.',
        'Nomor 2 (menyalahkan keadaan & putus asa) serta nomor 4 (marah di media sosial) bertentangan dengan akhlak sabar.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'pai-01-q008',
      chapterId: 'pai-01-sabar-iman-akhlak',
      subjectId: 'pai',
      topicTag: 'Hubungan Iman, Islam & Ihsan',
      difficulty: 'sedang',
      stem: '**(PSAS PAI PG No. 6)** Hubungan antara iman, Islam, dan ihsan dalam kehidupan seorang muslim yang paling tepat adalah ...',
      options: [
        'ketiganya berdiri sendiri dan tidak saling berkaitan',
        'iman cukup diyakini di hati tanpa perlu diwujudkan dalam amal',
        'Islam hanya berkaitan dengan ibadah ritual tanpa akhlak',
        'ihsan hanya berlaku bagi orang yang sudah berusia lanjut',
        'iman diwujudkan dalam amal (Islam) dan disempurnakan dengan ihsan',
      ],
      answerIndex: 4,
      explanationSteps: [
        'Iman, Islam, dan Ihsan merupakan satu kesatuan utuh dalam ajaran Islam.',
        'Iman sebagai akidah hati harus dibuktikan dalam amal syariat (Islam) dan disempurnakan kualitas keikhlasannya oleh Ihsan.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'pai-01-q009',
      chapterId: 'pai-01-sabar-iman-akhlak',
      subjectId: 'pai',
      topicTag: 'Pengertian Ihsan',
      difficulty: 'sedang',
      stem: '**(PSAS PAI PG No. 8)** Menurut hadis Nabi Muhammad saw., pengertian **ihsan** adalah ...',
      options: [
        'meyakini enam rukun iman dengan sungguh-sungguh',
        'melaksanakan lima rukun Islam secara teratur',
        'beribadah seakan-akan melihat Allah swt.; jika tidak mampu, yakin bahwa Allah swt. melihat kita',
        'berbuat baik hanya kepada keluarga dekat saja',
        'memperbanyak sedekah agar dipuji oleh masyarakat',
      ],
      answerIndex: 2,
      explanationSteps: [
        'Dalam Hadis Jibril riwayat Muslim, Rasulullah saw. mendefinisikan ihsan: *"Engkau menyembah Allah seolah-olah engkau melihat-Nya; jika engkau tidak melihat-Nya, sesungguhnya Dia melihatmu."*',
        'Kesadaran pengawasan Allah (*muraqabah*) inilah inti dari ihsan.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'pai-01-q010',
      chapterId: 'pai-01-sabar-iman-akhlak',
      subjectId: 'pai',
      topicTag: 'Keseimbangan Iman, Islam & Ihsan',
      difficulty: 'sedang',
      stem: '**(PSAS PAI PG No. 9)** Raka rajin melaksanakan salat lima waktu, namun masih sering berkata bohong dan menyakiti perasaan temannya. Berdasarkan kasus tersebut, dapat disimpulkan bahwa Raka ...',
      options: [
        'telah mencapai derajat ihsan yang sempurna',
        'sudah mengamalkan seluruh ajaran Islam secara utuh',
        'memiliki iman yang sempurna tanpa kekurangan',
        'belum menyeimbangkan iman, Islam, dan ihsan dalam hidupnya',
        'tidak perlu lagi memperbaiki akhlaknya',
      ],
      answerIndex: 3,
      explanationSteps: [
        'Salat lima waktu merupakan wujud rukun Islam, namun jujur dan menjaga lisan merupakan buah dari iman dan ihsan.',
        'Jika ibadah ritual belum mencegah perbuatan dusta dan menyakiti sesama, berarti Raka belum menyeimbangkan iman, Islam, dan ihsan.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'pai-01-q011',
      chapterId: 'pai-01-sabar-iman-akhlak',
      subjectId: 'pai',
      topicTag: 'Perilaku Ihsan Sehari-hari',
      difficulty: 'sedang',
      stem: '**(PSAS PAI PG No. 10)** Perhatikan pernyataan berikut:\n1) Melaksanakan salat hanya ketika dilihat guru atau orang tua.\n2) Jujur saat mengerjakan tugas meskipun tidak ada pengawas.\n3) Membantu teman yang kesulitan dengan tulus tanpa mengharap imbalan.\n4) Menunda kewajiban ibadah karena sibuk bermain.\n\nPerilaku yang mencerminkan sikap **ihsan** ditunjukkan oleh nomor ...',
      options: ['1 dan 2', '1 dan 4', '2 dan 3', '2 dan 4', '3 dan 4'],
      answerIndex: 2,
      explanationSteps: [
        'Nomor 2 (jujur walau tanpa pengawas) dan nomor 3 (membantu tulus) lahir dari keyakinan bahwa Allah selalu mengawasi dan menilai niat.',
        'Nomor 1 merupakan bentuk riya\' dan nomor 4 merupakan kelalaian ibadah.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'pai-01-q012',
      chapterId: 'pai-01-sabar-iman-akhlak',
      subjectId: 'pai',
      topicTag: 'Ciri Keras Hati',
      difficulty: 'sedang',
      stem: '**(PSAS PAI PG No. 12)** Salah satu ciri orang yang memiliki sifat **keras hati** adalah ...',
      options: [
        'mudah tersentuh ketika mendengar nasihat kebaikan',
        'segera meminta maaf ketika menyadari kesalahan',
        'suka bermusyawarah dan menghargai pendapat teman',
        'merasa tenang saat memperbanyak zikir dan membaca Al-Qur\'an',
        'hati tidak tersentuh ketika mendengar ayat Al-Qur\'an dan nasihat kebaikan',
      ],
      answerIndex: 4,
      explanationSteps: [
        'Keras hati (*qaswatul qalb*) ditandai dengan tumpulnya kepekaan rohani sehingga ayat Al-Qur\'an maupun nasihat kebaikan tidak menggetarkan hatinya.',
        'Opsi A–D justru merupakan ciri hati yang lembut dan sehat (*qalbun salim*).',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'pai-01-q013',
      chapterId: 'pai-01-sabar-iman-akhlak',
      subjectId: 'pai',
      topicTag: 'Cara Melunakkan Hati',
      difficulty: 'sedang',
      stem: '**(PSAS PAI PG No. 13)** Cara yang tepat untuk melembutkan hati yang keras menurut ajaran Islam adalah memperbanyak zikir, membaca Al-Qur\'an, dan mengingat kematian. Dampak positif dari kebiasaan tersebut adalah ...',
      options: [
        'hati semakin sombong terhadap orang lain',
        'menjadi sulit menerima saran dan kritik',
        'mudah meremehkan nasihat kebaikan',
        'hati menjadi tenang dan lembut',
        'semakin gemar mengingkari janji',
      ],
      answerIndex: 3,
      explanationSteps: [
        'Allah swt. menegaskan bahwa hanya dengan mengingat Allah (zikir) hati menjadi tenteram (QS. Ar-Ra\'d: 28).',
        'Zikir, tilawah Al-Qur\'an, dan mengingat kematian mengikis kesombongan sehingga hati menjadi tenang dan lembut.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'pai-01-q014',
      chapterId: 'pai-01-sabar-iman-akhlak',
      subjectId: 'pai',
      topicTag: 'Pembagian Sabar',
      difficulty: 'sedang',
      stem: '**(PSAS PAI PG No. 21)** Pembagian bentuk sabar dalam Islam yang tepat adalah ...',
      options: [
        'sabar dalam harta, sabar dalam jabatan, dan sabar dalam kekuasaan',
        'sabar dalam marah, sabar dalam iri hati, dan sabar dalam dendam',
        'sabar dalam menjalankan ketaatan, menjauhi maksiat, dan menghadapi ujian atau musibah',
        'sabar dalam mengeluh, sabar dalam menunda amal, dan sabar dalam pasrah',
        'sabar dalam berbicara, sabar dalam tidur, dan sabar dalam bermain',
      ],
      answerIndex: 2,
      explanationSteps: [
        'Para ulama merumuskan tiga kategori utama sabar: sabar dalam ketaatan, sabar menjauhi maksiat, dan sabar menghadapi ujian/musibah.',
        'Ketiga dimensi ini mencakup seluruh amal dan ujian hidup manusia.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'pai-01-q015',
      chapterId: 'pai-01-sabar-iman-akhlak',
      subjectId: 'pai',
      topicTag: 'Jenis Hati (Ibnu Qayyim)',
      difficulty: 'sedang',
      stem: '**(PSAS PAI PG No. 22)** Menurut pembagian jenis hati oleh **Ibnu Qayyim al-Jauziyah**, seseorang yang masih melaksanakan salat tetapi masih sering menyimpan iri hati, sulit menerima nasihat, dan mudah meremehkan orang lain termasuk memiliki ...',
      options: [
        'qalbun salim',
        'qalbun marid',
        'qalbun mayit',
        'qalbun mutma\'innah',
        'qalbun khasyi\'',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Ibnu Qayyim membagi hati menjadi tiga: *qalbun salim* (sehat), *qalbun marid* (sakit), dan *qalbun mayit* (mati).',
        'Karena orang tersebut masih memiliki iman/ibadah namun masih bercampur penyakit hati (iri & sulit dinasihati), hatinya termasuk **qalbun marid** (hati yang sakit).',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'pai-01-q016',
      chapterId: 'pai-01-sabar-iman-akhlak',
      subjectId: 'pai',
      topicTag: 'Analisis Sabar (B/S)',
      difficulty: 'sedang',
      stem: '**(PSAS PAI Benar/Salah No. 31)** Tentukan kebenaran tiga pernyataan berikut tentang sikap **sabar** secara berurutan:\n(1) Sabar berarti menerima musibah begitu saja tanpa perlu berusaha mencari solusi.\n(2) Mengucapkan kalimat istirja\' saat tertimpa musibah merupakan salah satu ciri orang yang sabar.\n(3) Menahan diri agar tidak melakukan perbuatan maksiat juga termasuk bagian dari sabar.',
      options: [
        'Salah – Benar – Benar',
        'Benar – Benar – Benar',
        'Salah – Benar – Salah',
        'Benar – Salah – Benar',
        'Salah – Salah – Benar',
      ],
      answerIndex: 0,
      explanationSteps: [
        'Pernyataan (1) **Salah**: sabar dalam Islam harus diiringi ikhtiar mencari solusi, bukan pasrah pasif.',
        'Pernyataan (2) **Benar** (sesuai QS. Al-Baqarah: 156) dan Pernyataan (3) **Benar** (salah satu dari 3 macam sabar adalah sabar menjauhi maksiat).',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'pai-01-q017',
      chapterId: 'pai-01-sabar-iman-akhlak',
      subjectId: 'pai',
      topicTag: 'PG Kompleks: Sabar dalam Ujian',
      difficulty: 'hots',
      stem: '**(PSAS PAI PG Kompleks No. 26)** Perhatikan lima pernyataan tentang perilaku **sabar dalam menghadapi ujian**:\nA. Tetap berprasangka baik kepada Allah swt. ketika mengalami kegagalan.\nB. Berhenti berusaha karena merasa takdir tidak bisa diubah.\nC. Berdoa dan terus berikhtiar mencari solusi atas masalah yang dihadapi.\nD. Melampiaskan kekecewaan dengan menyakiti orang di sekitar.\nE. Menahan diri untuk tidak mengeluh secara berlebihan saat tertimpa musibah.\n\nTiga pernyataan yang **BENAR** adalah ...',
      options: [
        'A, C, dan E',
        'A, B, dan C',
        'A, D, dan E',
        'B, C, dan E',
        'C, D, dan E',
      ],
      answerIndex: 0,
      explanationSteps: [
        'A (husnuzan kepada Allah), C (berdoa & berikhtiar), dan E (menahan diri dari keluh kesah berlebihan) adalah cerminan sabar sejati.',
        'B (berhenti berusaha/putus asa) dan D (melampiaskan emosi dengan menyakiti orang lain) bertentangan dengan ajaran sabar.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'pai-01-q018',
      chapterId: 'pai-01-sabar-iman-akhlak',
      subjectId: 'pai',
      topicTag: 'PG Kompleks: Iman, Islam & Ihsan',
      difficulty: 'hots',
      stem: '**(PSAS PAI PG Kompleks No. 27)** Perhatikan lima pernyataan mengenai **Iman, Islam, dan Ihsan**:\nA. Iman tidak perlu dibuktikan dengan amal perbuatan.\nB. Iman menjadi dasar keyakinan seorang muslim.\nC. Islam merupakan wujud ketaatan lahiriah melalui pelaksanaan ajaran agama.\nD. Ihsan hanya diperlukan ketika beribadah di masjid.\nE. Ihsan mendorong seseorang berbuat baik dan jujur karena merasa selalu diawasi Allah swt.\n\nTiga pernyataan yang **BENAR** adalah ...',
      options: [
        'B, C, dan E',
        'A, B, dan C',
        'B, D, dan E',
        'A, C, dan E',
        'C, D, dan E',
      ],
      answerIndex: 0,
      explanationSteps: [
        'B (iman sebagai dasar keyakinan), C (Islam wujud ketaatan lahiriah), dan E (ihsan menumbuhkan kejujuran karena merasa diawasi Allah) adalah pernyataan benar.',
        'A salah karena iman wajib dibuktikan dengan amal; D salah karena ihsan berlaku di semua tempat dan aktivitas.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'pai-01-q019',
      chapterId: 'pai-01-sabar-iman-akhlak',
      subjectId: 'pai',
      topicTag: 'PG Kompleks: Munafik & Keras Hati',
      difficulty: 'hots',
      stem: '**(PSAS PAI PG Kompleks No. 28)** Perhatikan lima pernyataan berikut terkait **sifat munafik dan keras hati**:\nA. Mengingkari janji termasuk salah satu tanda sifat munafik.\nB. Menolak semua kritik meskipun benar merupakan tanda keteguhan iman.\nC. Sifat munafik dapat meningkatkan kepercayaan orang lain.\nD. Orang yang keras hati sulit menerima nasihat kebaikan.\nE. Memperbanyak zikir dan membaca Al-Qur\'an dapat membantu melembutkan hati.\n\nTiga pernyataan yang **BENAR** adalah ...',
      options: [
        'A, D, dan E',
        'A, B, dan D',
        'A, C, dan E',
        'B, D, dan E',
        'C, D, dan E',
      ],
      answerIndex: 0,
      explanationSteps: [
        'A (ingkar janji = tanda munafik), D (keras hati sulit terima nasihat), dan E (zikir & Al-Qur\'an melembutkan hati) adalah tiga pernyataan benar.',
        'B keliru karena menolak kritik yang benar adalah tanda keras kepala/sombong; C keliru karena munafik menghancurkan kepercayaan.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'pai-01-q020',
      chapterId: 'pai-01-sabar-iman-akhlak',
      subjectId: 'pai',
      topicTag: 'Analisis Ihsan (B/S)',
      difficulty: 'hots',
      stem: '**(PSAS PAI Benar/Salah No. 32)** Tentukan kebenaran tiga pernyataan berikut tentang **Ihsan** secara berurutan:\n(1) Seseorang yang memiliki sifat ihsan akan tetap jujur meskipun tidak ada orang lain yang melihatnya.\n(2) Ihsan hanya berlaku dalam ibadah salat dan tidak berlaku dalam pergaulan sehari-hari.\n(3) Iman, Islam, dan ihsan dapat dipisahkan sehingga cukup mengamalkan salah satunya saja.',
      options: [
        'Benar – Salah – Salah',
        'Benar – Benar – Salah',
        'Benar – Salah – Benar',
        'Salah – Salah – Benar',
        'Salah – Benar – Salah',
      ],
      answerIndex: 0,
      explanationSteps: [
        'Pernyataan (1) **Benar**: kesadaran diawasi Allah membuat muslim bersikap jujur kapan pun.',
        'Pernyataan (2) **Salah** (ihsan mencakup seluruh ibadah dan muamalah/pergaulan) dan Pernyataan (3) **Salah** (ketiganya satu kesatuan tak terpisahkan).',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'pai-01-q021',
      chapterId: 'pai-01-sabar-iman-akhlak',
      subjectId: 'pai',
      topicTag: 'Studi Kasus Munafik & Keras Kepala (B/S)',
      difficulty: 'hots',
      stem: '**(PSAS PAI Benar/Salah No. 33)** Dimas sering berjanji akan menyelesaikan tugas kelompok tepat waktu, tetapi berulang kali mengingkarinya dengan berbagai alasan. Ia juga marah dan menolak ketika diingatkan temannya. Tentukan kebenaran tiga pernyataan berikut secara berurutan:\n(1) Perilaku Dimas yang sering mengingkari janji mencerminkan salah satu tanda sifat munafik.\n(2) Sikap Dimas yang menolak nasihat teman menunjukkan ketegasan yang terpuji.\n(3) Jika dibiarkan, perilaku tersebut dapat merusak kepercayaan teman-teman terhadap Dimas.',
      options: [
        'Benar – Salah – Benar',
        'Benar – Benar – Benar',
        'Benar – Salah – Salah',
        'Salah – Salah – Benar',
        'Salah – Benar – Benar',
      ],
      answerIndex: 0,
      explanationSteps: [
        'Pernyataan (1) **Benar**: ingkar janji adalah salah satu dari 3 tanda munafik.',
        'Pernyataan (2) **Salah**: menolak nasihat baik dengan marah adalah sifat keras kepala/keras hati, bukan ketegasan terpuji.',
        'Pernyataan (3) **Benar**: kebiasaan munafik dan keras kepala meruntuhkan kepercayaan sosial.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },

    // =========================================================================
    // BAB 2 PAI: Hukum Waris Islam (Faraid) & Peta Ashabul Furud (14 soal: 4 mudah, 6 sedang, 4 hots)
    // =========================================================================
    {
      id: 'pai-02-q001',
      chapterId: 'pai-02-hukum-waris-faraid',
      subjectId: 'pai',
      topicTag: 'Istilah Hukum Waris',
      difficulty: 'mudah',
      stem: '**(PSAS PAI PG No. 14)** Dalam hukum waris Islam, orang yang meninggal dunia dan meninggalkan harta warisan disebut ...',
      options: ['muwaris', 'waris', 'mauruts', 'ashobah', 'hajib'],
      answerIndex: 0,
      explanationSteps: [
        '**Muwaris** adalah pewaris (orang yang wafat dan meninggalkan harta).',
        '*Waris* adalah ahli waris penerima, *mauruts* adalah harta warisannya, *ashobah* penerima sisa, dan *hajib* adalah penghalang.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'pai-02-q002',
      chapterId: 'pai-02-hukum-waris-faraid',
      subjectId: 'pai',
      topicTag: 'Furudul Muqaddarah',
      difficulty: 'mudah',
      stem: '**(PSAS PAI PG No. 15)** Bagian tetap (*furudul muqaddarah*) yang ditetapkan dalam hukum waris Islam adalah ...',
      options: [
        '$\\frac{1}{2}, \\frac{1}{3}, \\frac{1}{5}, \\frac{1}{6}, \\frac{1}{7}, \\frac{1}{8}$',
        '$\\frac{1}{2}, \\frac{1}{4}, \\frac{1}{8}, \\frac{2}{3}, \\frac{1}{3}, \\frac{1}{6}$',
        '$\\frac{1}{2}, \\frac{1}{4}, \\frac{1}{5}, \\frac{2}{3}, \\frac{1}{3}, \\frac{1}{8}$',
        '$\\frac{1}{3}, \\frac{1}{4}, \\frac{1}{6}, \\frac{1}{8}, \\frac{1}{9}, \\frac{1}{10}$',
        '$\\frac{1}{2}, \\frac{2}{5}, \\frac{1}{4}, \\frac{1}{6}, \\frac{1}{8}, \\frac{2}{3}$',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Sesuai Peta Ashabul Furud (QS. An-Nisa\': 11–12), terdapat tepat $6$ pecahan bagian tetap: $\\frac{1}{2}, \\frac{1}{4}, \\frac{1}{8}, \\frac{2}{3}, \\frac{1}{3},$ dan $\\frac{1}{6}$.',
        'Pecahan seperti $\\frac{1}{5}, \\frac{1}{7}, \\frac{1}{9}$ tidak termasuk *furudul muqaddarah*.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'pai-02-q003',
      chapterId: 'pai-02-hukum-waris-faraid',
      subjectId: 'pai',
      topicTag: 'Istilah Ashobah',
      difficulty: 'mudah',
      stem: '**(PSAS PAI PG No. 23)** Dalam pembagian waris Islam, ahli waris yang menerima **sisa harta** setelah bagian tetap (*ashabul furud*) dibagikan disebut ...',
      options: ['mahjub', 'muwaris', 'mauruts', 'dzawil arham', 'ashobah'],
      answerIndex: 4,
      explanationSteps: [
        '**Ashobah** adalah ahli waris yang memperoleh sisa harta setelah seluruh bagian tetap *Ashabul Furud* diberikan.',
        'Contoh utamanya adalah anak laki-laki, cucu laki-laki, saudara laki-laki, dan paman (sesuai urutan kedekatan).',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'pai-02-q004',
      chapterId: 'pai-02-hukum-waris-faraid',
      subjectId: 'pai',
      topicTag: 'Sebab Mewarisi',
      difficulty: 'mudah',
      stem: '**(PSAS PAI PG No. 24)** Seseorang dapat menerima warisan karena beberapa sebab yang ditetapkan syariat. Berikut ini yang **BUKAN** merupakan sebab seseorang berhak menerima warisan dalam Islam adalah ...',
      options: [
        'hubungan darah (nasab)',
        'pernikahan yang sah',
        'hubungan kekerabatan',
        'persahabatan yang akrab',
        'memerdekakan budak (wala\')',
      ],
      answerIndex: 3,
      explanationSteps: [
        'Tiga sebab mewarisi dalam Islam adalah nasab (hubungan darah/kekerabatan), pernikahan sah, dan *wala\'*.',
        '**Persahabatan yang akrab** tidak menjadi sebab waris (sahabat hanya bisa menerima hibah atau wasiat maksimal $1/3$).',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'pai-02-q005',
      chapterId: 'pai-02-hukum-waris-faraid',
      subjectId: 'pai',
      topicTag: 'Syarat Bagian Suami',
      difficulty: 'sedang',
      stem: '**(PSAS PAI PG No. 16)** Seorang **suami** mendapatkan bagian warisan sebesar $\\frac{1}{2}$ dari harta peninggalan istrinya apabila istrinya ...',
      options: [
        'meninggalkan satu anak laki-laki',
        'meninggalkan dua anak perempuan',
        'tidak meninggalkan anak',
        'meninggalkan cucu laki-laki',
        'meninggalkan anak dan cucu',
      ],
      answerIndex: 2,
      explanationSteps: [
        'Berdasarkan Peta Ashabul Furud, suami mendapat $\\frac{1}{2}$ bila pewaris **tidak memiliki anak atau cucu**.',
        'Apabila istri meninggalkan anak atau cucu, bagian suami turun menjadi $\\frac{1}{4}$.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'pai-02-q006',
      chapterId: 'pai-02-hukum-waris-faraid',
      subjectId: 'pai',
      topicTag: 'Hitung Waris (Istri & Anak Laki-laki)',
      difficulty: 'sedang',
      stem: '**(PSAS PAI PG No. 17)** Seseorang wafat meninggalkan harta bersih sebesar $\\text{Rp}120.000.000$. Ahli waris yang ada adalah **seorang istri dan seorang anak laki-laki**. Besar bagian yang diterima oleh **anak laki-laki** adalah ...',
      options: [
        '$\\text{Rp}15.000.000$',
        '$\\text{Rp}30.000.000$',
        '$\\text{Rp}60.000.000$',
        '$\\text{Rp}90.000.000$',
        '$\\text{Rp}105.000.000$',
      ],
      answerIndex: 4,
      explanationSteps: [
        'Karena ada anak, bagian tetap **istri** adalah $\\frac{1}{8} \\times 120.000.000 = \\text{Rp}15.000.000$.',
        'Anak laki-laki menjadi **ashobah** penerima sisa harta: $120.000.000 - 15.000.000 = \\text{Rp}105.000.000$.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'pai-02-q007',
      chapterId: 'pai-02-hukum-waris-faraid',
      subjectId: 'pai',
      topicTag: 'Hitung Waris (Suami Ada Anak)',
      difficulty: 'sedang',
      stem: '**(PSAS PAI PG No. 18)** Seorang istri wafat meninggalkan harta bersih sebesar $\\text{Rp}80.000.000$. Ahli warisnya adalah **suami dan seorang anak laki-laki**. Besar bagian yang diterima oleh **suami** adalah ...',
      options: [
        '$\\text{Rp}10.000.000$',
        '$\\text{Rp}20.000.000$',
        '$\\text{Rp}30.000.000$',
        '$\\text{Rp}40.000.000$',
        '$\\text{Rp}60.000.000$',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Karena istri meninggalkan anak, bagian tetap **suami** adalah $\\frac{1}{4}$.',
        'Hitung bagian suami: $\\frac{1}{4} \\times 80.000.000 = \\text{Rp}20.000.000$ (sedangkan sisa $\\text{Rp}60.000.000$ untuk anak laki-laki).',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'pai-02-q008',
      chapterId: 'pai-02-hukum-waris-faraid',
      subjectId: 'pai',
      topicTag: 'Aturan Hijab',
      difficulty: 'sedang',
      stem: '**(PSAS PAI PG No. 19)** Dalam hukum waris Islam terdapat konsep **hijab**, yaitu terhalangnya ahli waris tertentu karena adanya ahli waris yang lebih dekat. Contoh yang tepat dari konsep hijab adalah ...',
      options: [
        'kakek terhalang oleh ayah',
        'anak laki-laki terhalang oleh saudara',
        'istri terhalang oleh anak perempuan',
        'suami terhalang oleh ibu',
        'ibu terhalang oleh paman',
      ],
      answerIndex: 0,
      explanationSteps: [
        'Sesuai tabel Hijab Ringkas pada Peta Ashabul Furud, **ayah menghalangi kakek** serta saudara kandung/seayah.',
        'Anak laki-laki, istri, suami, dan ibu tidak pernah terhalang total (*hijab hirman*) oleh ahli waris lain.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'pai-02-q009',
      chapterId: 'pai-02-hukum-waris-faraid',
      subjectId: 'pai',
      topicTag: 'Amanah Harta Anak Yatim',
      difficulty: 'sedang',
      stem: '**(PSAS PAI PG No. 20)** Pak Hasan dipercaya mengelola harta warisan milik keponakannya yang masih kecil karena kedua orang tuanya wafat. Sikap yang paling sesuai dengan ajaran Islam adalah ...',
      options: [
        'menggunakan harta tersebut untuk kebutuhan pribadinya',
        'menjual seluruh harta warisan tanpa pencatatan yang jelas',
        'membagi harta tersebut kepada orang lain yang tidak berhak',
        'menjaga dan menggunakan harta untuk kebutuhan anak secara jujur, lalu menyerahkannya ketika anak telah dewasa',
        'menyembunyikan jumlah harta warisan agar tidak diketahui siapa pun',
      ],
      answerIndex: 3,
      explanationSteps: [
        'Islam melarang keras memakan harta anak yatim secara batil (QS. An-Nisa\': 6 & 10).',
        'Wali wajib memelihara harta dengan jujur demi kepentingan sang anak dan menyerahkannya secara utuh setelah ia dewasa dan cakap mengelola.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'pai-02-q010',
      chapterId: 'pai-02-hukum-waris-faraid',
      subjectId: 'pai',
      topicTag: 'Urutan Pembagian Waris (B/S)',
      difficulty: 'sedang',
      stem: '**(PSAS PAI Benar/Salah No. 35)** Tentukan kebenaran tiga pernyataan berikut tentang pelaksanaan pembagian waris secara berurutan:\n(1) Harta peninggalan langsung dibagi kepada ahli waris meskipun pewaris masih memiliki utang yang belum dilunasi.\n(2) Biaya pengurusan jenazah diambil terlebih dahulu dari harta peninggalan sebelum pembagian warisan.\n(3) Pembagian warisan hendaknya dilakukan dengan jujur, adil, dan amanah agar tidak menimbulkan perselisihan keluarga.',
      options: [
        'Salah – Benar – Benar',
        'Benar – Benar – Benar',
        'Salah – Salah – Benar',
        'Benar – Salah – Benar',
        'Salah – Benar – Salah',
      ],
      answerIndex: 0,
      explanationSteps: [
        'Pernyataan (1) **Salah**: utang pewaris wajib dilunasi terlebih dahulu sebelum warisan dibagikan.',
        'Pernyataan (2) **Benar** (biaya jenazah prioritas pertama) dan Pernyataan (3) **Benar** (tujuan syariat faraid adalah keadilan dan menjaga silaturahmi).',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'pai-02-q011',
      chapterId: 'pai-02-hukum-waris-faraid',
      subjectId: 'pai',
      topicTag: 'Hitung Waris Bertingkat (Ashobah 2:1)',
      difficulty: 'hots',
      stem: '**(PSAS PAI PG No. 25)** Seorang ayah wafat meninggalkan harta sebesar $\\text{Rp}110.000.000$. Ia memiliki utang $\\text{Rp}10.000.000$ dan biaya pemakaman $\\text{Rp}4.000.000$. Ahli warisnya adalah **seorang istri, seorang anak laki-laki, dan seorang anak perempuan**. Besar bagian yang diterima **anak laki-laki** adalah ...',
      options: [
        '$\\text{Rp}28.000.000$',
        '$\\text{Rp}42.000.000$',
        '$\\text{Rp}56.000.000$',
        '$\\text{Rp}64.000.000$',
        '$\\text{Rp}84.000.000$',
      ],
      answerIndex: 2,
      explanationSteps: [
        'Hitung harta bersih terlebih dahulu: $110.000.000 - 10.000.000 - 4.000.000 = \\text{Rp}96.000.000$.',
        'Bagian istri (ada anak) $= \\frac{1}{8} \\times 96.000.000 = \\text{Rp}12.000.000$. Sisa harta $= 96.000.000 - 12.000.000 = \\text{Rp}84.000.000$.',
        'Sisa dibagi untuk anak laki-laki dan anak perempuan dengan rasio $2 : 1$ (total $3$ porsi): anak laki-laki $= \\frac{2}{3} \\times 84.000.000 = \\text{Rp}56.000.000$.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'pai-02-q012',
      chapterId: 'pai-02-hukum-waris-faraid',
      subjectId: 'pai',
      topicTag: 'PG Kompleks: Prinsip Faraid',
      difficulty: 'hots',
      stem: '**(PSAS PAI PG Kompleks No. 29)** Perhatikan lima pernyataan berikut terkait **hukum waris Islam**:\nA. Sebelum harta warisan dibagi, biaya pemakaman dan utang pewaris harus diselesaikan terlebih dahulu.\nB. Bagian istri adalah $\\frac{1}{4}$ jika suami meninggalkan anak.\nC. Ilmu yang mempelajari pembagian harta warisan dalam Islam disebut ilmu faraid.\nD. Pembagian waris Islam bertujuan menciptakan keadilan dan mencegah perselisihan keluarga.\nE. Harta warisan hanya boleh diberikan kepada anak tertua.\n\nTiga pernyataan yang **BENAR** adalah ...',
      options: [
        'A, C, dan D',
        'A, B, dan C',
        'A, B, dan D',
        'B, C, dan D',
        'C, D, dan E',
      ],
      answerIndex: 0,
      explanationSteps: [
        'A (biaya pemakaman & utang didahulukan), C (ilmu faraid), dan D (tujuan keadilan & cegah konflik) adalah tiga pernyataan benar.',
        'B salah karena jika ada anak bagian istri adalah $\\frac{1}{8}$ (bukan $\\frac{1}{4}$); E salah karena seluruh ahli waris berhak sesuai ketetapan syariat.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'pai-02-q013',
      chapterId: 'pai-02-hukum-waris-faraid',
      subjectId: 'pai',
      topicTag: 'PG Kompleks: QS. An-Nisa 13',
      difficulty: 'hots',
      stem: '**(PSAS PAI PG Kompleks No. 30)** Dalam QS. An-Nisa\' ayat 13 disebutkan bahwa ketentuan pembagian warisan merupakan batas-batas hukum Allah swt. Perhatikan lima sikap berikut:\nA. Mengubah pembagian warisan secara sepihak demi keuntungan pribadi.\nB. Mempelajari aturan waris Islam agar tidak salah dalam membagi harta.\nC. Menyembunyikan sebagian harta peninggalan agar tidak dibagi.\nD. Bermusyawarah dengan keluarga berpedoman pada hukum Islam.\nE. Menjaga amanah dan kejujuran ketika mengelola harta peninggalan orang tua.\n\nTiga sikap yang **TEPAT** adalah ...',
      options: [
        'B, D, dan E',
        'A, B, dan D',
        'B, C, dan E',
        'A, D, dan E',
        'C, D, dan E',
      ],
      answerIndex: 0,
      explanationSteps: [
        'B (mempelajari faraid), D (bermusyawarah sesuai hukum Islam), dan E (menjaga amanah & kejujuran) selaras dengan ketaatan pada *hududullah* dalam QS. An-Nisa\': 13.',
        'A (mengubah sepihak demi pribadi) dan C (menyembunyikan harta) adalah pelanggaran berat terhadap amanah waris.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'pai-02-q014',
      chapterId: 'pai-02-hukum-waris-faraid',
      subjectId: 'pai',
      topicTag: 'Analisis Suami & Anak Laki-laki (B/S)',
      difficulty: 'hots',
      stem: '**(PSAS PAI Benar/Salah No. 34)** Seorang istri wafat meninggalkan harta warisan dengan ahli waris **suami dan seorang anak laki-laki**. Tentukan kebenaran tiga pernyataan berikut secara berurutan:\n(1) Bagian suami adalah $\\frac{1}{4}$ karena istri meninggalkan anak.\n(2) Anak laki-laki terhalang menerima warisan karena ada suami.\n(3) Setelah bagian suami diberikan, sisa harta menjadi bagian anak laki-laki sebagai ashobah.',
      options: [
        'Benar – Salah – Benar',
        'Benar – Benar – Benar',
        'Benar – Salah – Salah',
        'Salah – Salah – Benar',
        'Salah – Benar – Benar',
      ],
      answerIndex: 0,
      explanationSteps: [
        'Pernyataan (1) **Benar**: keberadaan anak membuat bagian suami menjadi $\\frac{1}{4}$.',
        'Pernyataan (2) **Salah**: suami tidak pernah menghalangi anak laki-laki.',
        'Pernyataan (3) **Benar**: anak laki-laki menerima seluruh sisa ($\\frac{3}{4}$) sebagai ashobah.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
  ],
};
