import { SUBJECT_BY_ID } from '../../config/examConfig.js';
import type { SubjectBundle } from '../../types/learning.js';

export const mtklBundle: SubjectBundle = {
  meta: SUBJECT_BY_ID.mtkl!,
  chapters: [
    // =========================================================================
    // BAB 1: IRISAN KERUCUT (LINGKARAN & ELIPS)
    // =========================================================================
    {
      id: 'mtkl-01-irisan-kerucut',
      subjectId: 'mtkl',
      track: 'psas',
      title: 'Irisan Kerucut: Lingkaran & Elips',
      readMinutes: 11,
      objectives: [
        'Menentukan persamaan lingkaran berpusat di $O(0,0)$ maupun di $P(a,b)$ serta mengubah bentuk umum menjadi bentuk baku.',
        'Menyusun persamaan garis singgung lingkaran pusat $O(0,0)$ dan $P(a,b)$ jika diketahui titik singgung atau gradien garis singgung.',
        'Menentukan persamaan, unsur-unsur utama (pusat, puncak, fokus, sumbu mayor/minor, eksentrisitas), dan persamaan garis singgung elips berpusat di $O(0,0)$ maupun $P(a,b)$.',
      ],
      diagramId: 'mtkl-01-lingkaran-elips',
      diagramCaption:
        'Perbandingan unsur geometris lingkaran pusat $P(a,b)$ dengan garis singgung serta elips horizontal dengan fokus $F_1, F_2$ dan relasi $c^2 = a^2 - b^2$.',
      sections: [
        {
          heading: '1. Persamaan Lingkaran Pusat $O(0,0)$ dan Pusat $P(a,b)$',
          body: `**Lingkaran** adalah tempat kedudukan titik-titik pada bidang datar yang berjarak sama (jari-jari $r$) terhadap sebuah titik tetap (pusat lingkaran).

1. **Lingkaran berpusat di titik asal $O(0,0)$ dengan jari-jari $r$:**
   $$x^2 + y^2 = r^2$$
   Jika lingkaran melalui sebuah titik $(x_1, y_1)$, maka jari-jari kuadratnya langsung diperoleh dari $r^2 = x_1^2 + y_1^2$.

2. **Lingkaran berpusat di $P(a,b)$ dengan jari-jari $r$:**
   $$(x - a)^2 + (y - b)^2 = r^2$$
   Apabila dijabarkan, diperoleh **bentuk umum persamaan lingkaran**:
   $$x^2 + y^2 + Ax + By + C = 0$$
   Dari bentuk umum tersebut, pusat dan jari-jari lingkaran dihitung dengan:
   - Pusat: $P\\left(-\\frac{A}{2}, -\\frac{B}{2}\\right)$
   - Jari-jari: $r = \\sqrt{\\frac{A^2}{4} + \\frac{B^2}{4} - C}$

Untuk mengecek kedudukan titik $T(x_1, y_1)$ terhadap lingkaran $L(x,y) = 0$: substitusi $(x_1, y_1)$ ke ruas kiri. Jika nilainya $< 0$ titik berada di dalam lingkaran, $= 0$ titik berada **pada** lingkaran, dan $> 0$ titik berada di luar lingkaran.`,
        },
        {
          heading: '2. Persamaan Garis Singgung Lingkaran (Titik Singgung & Gradien)',
          body: `Garis singgung lingkaran memotong lingkaran tepat di satu titik dan selalu **tegak lurus terhadap jari-jari** di titik singgung tersebut.

**A. Garis Singgung Lingkaran Pusat $O(0,0)$ ($x^2 + y^2 = r^2$):**
- **Jika titik singgung $(x_1, y_1)$ pada lingkaran diketahui** (aturan bagi adil):
  $$x_1 x + y_1 y = r^2$$
- **Jika gradien garis singgung $m$ diketahui:**
  $$y = mx \\pm r\\sqrt{m^2 + 1}$$

**B. Garis Singgung Lingkaran Pusat $P(a,b)$ ($(x-a)^2 + (y-b)^2 = r^2$):**
- **Jika titik singgung $(x_1, y_1)$ pada lingkaran diketahui:**
  $$(x_1 - a)(x - a) + (y_1 - b)(y - b) = r^2$$
  Untuk bentuk umum $x^2 + y^2 + Ax + By + C = 0$, aturan bagi adilnya adalah:
  $$x_1 x + y_1 y + \\frac{A}{2}(x + x_1) + \\frac{B}{2}(y + y_1) + C = 0$$
- **Jika gradien $m$ diketahui:**
  $$y - b = m(x - a) \\pm r\\sqrt{m^2 + 1}$$

Ingat relasi gradien pada soal ujian: dua garis **sejajar** memiliki gradien sama ($m_2 = m_1$), sedangkan dua garis **tegak lurus** memenuhi $m_1 \\cdot m_2 = -1$.`,
        },
        {
          heading: '3. Persamaan, Unsur-Unsur, dan Garis Singgung Elips',
          body: `**Elips** adalah tempat kedudukan titik-titik yang jumlah jaraknya terhadap dua titik tetap (fokus $F_1$ dan $F_2$) selalu konstan sebesar $2a$. Pada elips selalu berlaku $a > b > 0$ dengan relasi fokus:
$$c^2 = a^2 - b^2 \\quad (\\text{eksentrisitas } e = \\frac{c}{a}, \\ 0 < e < 1)$$

1. **Elips Berpusat di $O(0,0)$:**
   - **Horizontal (sumbu mayor sejajar sumbu-$X$):** $\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1$, puncak $(\\pm a, 0)$, ujung sumbu minor $(0, \\pm b)$, fokus $(\\pm c, 0)$.
   - **Vertikal (sumbu mayor sejajar sumbu-$Y$):** $\\dfrac{x^2}{b^2} + \\dfrac{y^2}{a^2} = 1$, puncak $(0, \\pm a)$, ujung sumbu minor $(\\pm b, 0)$, fokus $(0, \\pm c)$.

2. **Elips Berpusat di $P(p,q)$ (atau $P(a_0, b_0)$):**
   - **Horizontal:** $\\dfrac{(x - p)^2}{a^2} + \\dfrac{(y - q)^2}{b^2} = 1$, fokus $(p \\pm c, q)$, puncak $(p \\pm a, q)$.
   - **Vertikal:** $\\dfrac{(x - p)^2}{b^2} + \\dfrac{(y - q)^2}{a^2} = 1$, fokus $(p, q \\pm c)$, puncak $(p, q \\pm a)$.
   - Panjang sumbu mayor $= 2a$, sumbu minor $= 2b$, dan panjang *latus rectum* $= \\dfrac{2b^2}{a}$.

3. **Persamaan Garis Singgung Elips:**
   Cara paling aman agar tidak tertukar antara elips horizontal dan vertikal adalah menulis persamaan baku sebagai $\\dfrac{(x-p)^2}{A} + \\dfrac{(y-q)^2}{B} = 1$ (di mana $A$ penyebut bagian $x$ dan $B$ penyebut bagian $y$):
   - **Diketahui titik singgung $(x_1, y_1)$ pada elips:**
     $$\\frac{(x_1 - p)(x - p)}{A} + \\frac{(y_1 - q)(y - q)}{B} = 1$$
   - **Diketahui gradien $m$:**
     $$y - q = m(x - p) \\pm \\sqrt{A m^2 + B}$$
   Perhatikan bahwa dengan rumus universal $A m^2 + B$, kamu tidak pernah salah menukar $a^2$ dan $b^2$ untuk elips vertikal!`,
        },
      ],
      keyFormulas: [
        { label: 'Lingkaran Pusat P(a,b)', tex: '(x - a)^2 + (y - b)^2 = r^2' },
        { label: 'Garis Singgung Lingkaran (Gradien m)', tex: 'y - b = m(x - a) \\pm r\\sqrt{m^2 + 1}' },
        { label: 'Elips & Relasi Fokus', tex: '\\frac{(x-p)^2}{a^2} + \\frac{(y-q)^2}{b^2} = 1, \\quad c^2 = a^2 - b^2' },
        { label: 'Garis Singgung Elips (Gradien m)', tex: 'y - q = m(x - p) \\pm \\sqrt{Am^2 + B}' },
      ],
      insights: [
        {
          title: 'Cek Posisi Titik Sebelum Memakai Rumus Bagi Adil',
          body: 'Rumus $x_1 x + y_1 y = r^2$ hanya berlaku jika $(x_1, y_1)$ benar-benar **terletak pada lingkaran** ($x_1^2 + y_1^2 = r^2$). Selalu substitusi titik terlebih dahulu sebelum memilih rumus.',
        },
        {
          title: 'Trik Anti-Tertukar Sumbu Mayor Elips',
          body: 'Angka penyebut yang **lebih besar** selalu menunjukkan arah sumbu mayor ($a^2$). Jika penyebut besar ada di bawah $y^2$, elips berbentuk vertikal sehingga fokusnya berada pada garis vertikal melalui pusat.',
        },
        {
          title: 'Rumus Universal Garis Singgung Elips Bergradien m',
          body: 'Untuk $\\frac{(x-p)^2}{A} + \\frac{(y-q)^2}{B} = 1$, rumus $y - q = m(x - p) \\pm \\sqrt{Am^2 + B}$ berlaku baik untuk elips horizontal ($A > B$) maupun vertikal ($B > A$).',
        },
        {
          title: 'Lengkapi Kuadrat Sempurna dari Bentuk Umum Elips',
          body: 'Saat diberikan $Ax^2 + By^2 + Cx + Dy + E = 0$, kelompokkan suku $x$ dan $y$, faktorkan koefisien kuadratnya, lengkapi kuadrat sempurna, lalu bagi kedua ruas agar ruas kanan bernilai $1$.',
        },
      ],
      examples: [
        {
          id: 'mtkl-01-ex1',
          stem: 'Tentukan persamaan garis singgung lingkaran $(x - 2)^2 + (y + 1)^2 = 25$ yang tegak lurus terhadap garis $3x - 4y + 7 = 0$.',
          hint: 'Cari gradien garis acuan terlebih dahulu, ubah ke gradien tegak lurus ($m_2 = -1/m_1$), lalu substitusi ke rumus garis singgung bergradien $m$.',
          steps: [
            'Dari persamaan lingkaran diperoleh pusat $P(a, b) = (2, -1)$ dan jari-jari $r = \\sqrt{25} = 5$.',
            'Garis $3x - 4y + 7 = 0 \\iff y = \\frac{3}{4}x + \\frac{7}{4}$ memiliki gradien $m_1 = \\frac{3}{4}$. Karena tegak lurus, gradien garis singgung adalah $m = -\\frac{4}{3}$.',
            'Substitusi ke $y - b = m(x - a) \\pm r\\sqrt{m^2 + 1}$: $y + 1 = -\\frac{4}{3}(x - 2) \\pm 5\\sqrt{\\frac{16}{9} + 1} = -\\frac{4}{3}(x - 2) \\pm 5 \\cdot \\frac{5}{3}$.',
            'Kalikan kedua ruas dengan $3$: $3y + 3 = -4x + 8 \\pm 25 \\implies 4x + 3y - 5 \\pm 25 = 0$, sehingga diperoleh $4x + 3y + 20 = 0$ dan $4x + 3y - 30 = 0$.',
          ],
          takeaway: 'Pasangan bilangan Pythagoras $(3, 4, 5)$ sering muncul pada soal gradien garis singgung agar $\\sqrt{m^2 + 1}$ menjadi pecahan rapi.',
        },
        {
          id: 'mtkl-01-ex2',
          stem: 'Tentukan persamaan garis singgung elips $7x^2 + 4y^2 = 56$ yang sejajar dengan garis $x + 2y + 4 = 0$ (Soal LKS No. 10).',
          hint: 'Bagi kedua ruas persamaan elips dengan $56$ untuk menemukan penyebut $A$ dan $B$, lalu gunakan rumus $y = mx \\pm \\sqrt{Am^2 + B}$.',
          steps: [
            'Ubah ke bentuk baku dengan membagi kedua ruas dengan $56$: $\\frac{7x^2}{56} + \\frac{4y^2}{56} = 1 \\iff \\frac{x^2}{8} + \\frac{y^2}{14} = 1$. Maka $A = 8$ dan $B = 14$ (elips vertikal pusat $O(0,0)$).',
            'Garis $x + 2y + 4 = 0 \\iff y = -\\frac{1}{2}x - 2$, sehingga garis singgung yang sejajar memiliki gradien $m = -\\frac{1}{2}$.',
            'Substitusi ke rumus garis singgung elips bergradien $m$: $y = mx \\pm \\sqrt{Am^2 + B} = -\\frac{1}{2}x \\pm \\sqrt{8\\left(-\\frac{1}{2}\\right)^2 + 14} = -\\frac{1}{2}x \\pm \\sqrt{2 + 14} = -\\frac{1}{2}x \\pm 4$.',
          ],
          takeaway: 'Menggunakan notasi $A$ (penyebut $x^2$) dan $B$ (penyebut $y^2$) langsung mencegah kesalahan tertukar saat elips berbentuk vertikal.',
        },
        {
          id: 'mtkl-01-ex3',
          stem: 'Diketahui elips $\\frac{(x - 3)^2}{25} + \\frac{(y + 2)^2}{9} = 1$. Tentukan pusat, koordinat puncak, koordinat fokus, dan eksentrisitasnya!',
          hint: 'Identifikasi pusat $(p,q)$, lalu tentukan $a = \\sqrt{25}$, $b = \\sqrt{9}$, dan $c = \\sqrt{a^2 - b^2}$.',
          steps: [
            'Pusat elips adalah $P(3, -2)$. Karena penyebut terbesar $25$ berada di bawah $(x - 3)^2$, elips berbentuk horizontal dengan $a = 5$ dan $b = 3$.',
            'Hitung jarak fokus $c = \\sqrt{a^2 - b^2} = \\sqrt{25 - 9} = \\sqrt{16} = 4$.',
            'Koordinat puncak: $(3 \\pm 5, -2) \\implies (8, -2)$ dan $(-2, -2)$. Koordinat fokus: $(3 \\pm 4, -2) \\implies (7, -2)$ dan $(-1, -2)$.',
            'Eksentrisitas elips adalah $e = \\frac{c}{a} = \\frac{4}{5} = 0{,}8$.',
          ],
          takeaway: 'Pada elips horizontal berpusat di $(p,q)$, perubahan koordinat puncak dan fokus terjadi pada absis $x$, sedangkan ordinat $q$ tetap.',
        },
      ],
      flashcards: [
        { id: 'mtkl-01-fc1', front: 'Persamaan lingkaran berpusat di $O(0,0)$ dengan jari-jari $r$?', back: '$x^2 + y^2 = r^2$' },
        { id: 'mtkl-01-fc2', front: 'Persamaan lingkaran berpusat di $P(a,b)$ dengan jari-jari $r$?', back: '$(x - a)^2 + (y - b)^2 = r^2$' },
        { id: 'mtkl-01-fc3', front: 'Pusat dan jari-jari dari $x^2 + y^2 + Ax + By + C = 0$?', back: 'Pusat $\\left(-\\frac{A}{2}, -\\frac{B}{2}\\right)$ dan $r = \\sqrt{\\frac{A^2}{4} + \\frac{B^2}{4} - C}$.' },
        { id: 'mtkl-01-fc4', front: 'Rumus garis singgung $x^2 + y^2 = r^2$ di titik singgung $(x_1, y_1)$?', back: '$x_1 x + y_1 y = r^2$' },
        { id: 'mtkl-01-fc5', front: 'Rumus garis singgung $x^2 + y^2 = r^2$ dengan gradien $m$?', back: '$y = mx \\pm r\\sqrt{m^2 + 1}$' },
        { id: 'mtkl-01-fc6', front: 'Rumus garis singgung $(x-a)^2 + (y-b)^2 = r^2$ di titik $(x_1, y_1)$?', back: '$(x_1 - a)(x - a) + (y_1 - b)(y - b) = r^2$' },
        { id: 'mtkl-01-fc7', front: 'Rumus garis singgung $(x-a)^2 + (y-b)^2 = r^2$ dengan gradien $m$?', back: '$y - b = m(x - a) \\pm r\\sqrt{m^2 + 1}$' },
        { id: 'mtkl-01-fc8', front: 'Hubungan antara $a$, $b$, dan $c$ pada elips?', back: '$c^2 = a^2 - b^2$ (dengan $a > b > 0$, sumbu mayor $= 2a$, sumbu minor $= 2b$).' },
        { id: 'mtkl-01-fc9', front: 'Rumus garis singgung elips $\\frac{x^2}{A} + \\frac{y^2}{B} = 1$ dengan gradien $m$?', back: '$y = mx \\pm \\sqrt{Am^2 + B}$ (berlaku untuk elips horizontal maupun vertikal).' },
        { id: 'mtkl-01-fc10', front: 'Rumus eksentrisitas dan panjang *latus rectum* elips?', back: 'Eksentrisitas $e = \\frac{c}{a}$ ($0 < e < 1$) dan *latus rectum* $= \\frac{2b^2}{a}$.' },
      ],
    },

    // =========================================================================
    // BAB 2: TURUNAN FUNGSI ALJABAR & TRIGONOMETRI
    // =========================================================================
    {
      id: 'mtkl-02-turunan-fungsi',
      subjectId: 'mtkl',
      track: 'psas',
      title: 'Turunan Fungsi Aljabar & Trigonometri',
      readMinutes: 11,
      objectives: [
        'Menerapkan sifat-sifat turunan fungsi aljabar (aturan pangkat, hasil kali, hasil bagi) serta aturan rantai (turunan berantai).',
        'Menghitung turunan fungsi trigonometri dasar maupun komposisi fungsi trigonometri berpangkat menggunakan aturan rantai.',
        'Menyelesaikan aplikasi turunan aljabar dan trigonometri: garis singgung kurva, interval naik/turun, nilai stasioner/ekstrem, serta kecepatan sesaat.',
      ],
      diagramId: 'mtkl-02-turunan-aplikasi',
      diagramCaption:
        'Hubungan tanda turunan pertama $f\'(x)$ terhadap kemiringan garis singgung: naik ($f\' > 0$), titik stasioner ($f\' = 0$), dan turun ($f\' < 0$).',
      sections: [
        {
          heading: '1. Sifat Turunan Fungsi Aljabar & Turunan Berantai (Aturan Rantai)',
          body: `Turunan pertama fungsi $f(x)$ didefinisikan sebagai limit laju perubahan sesaat:
$$f'(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h}$$

**Sifat-sifat dasar turunan aljabar:**
1. Konstanta: jika $f(x) = k$, maka $f'(x) = 0$.
2. Aturan pangkat: jika $f(x) = a x^n$, maka $f'(x) = a n x^{n-1}$.
3. Penjumlahan/pengurangan: $(u \\pm v)' = u' \\pm v'$.
4. **Aturan hasil kali:** $(u \\cdot v)' = u' v + u v'$.
5. **Aturan hasil bagi:** $\\left(\\dfrac{u}{v}\\right)' = \\dfrac{u' v - u v'}{v^2}$ dengan $v \\neq 0$.

**Turunan Berantai (Aturan Rantai):**
Jika $y = f(u)$ dan $u = g(x)$, maka:
$$\\frac{dy}{dx} = \\frac{dy}{du} \\cdot \\frac{du}{dx}$$
Khusus untuk fungsi berpangkat $y = [g(x)]^n$, turunannya adalah $y' = n [g(x)]^{n-1} \\cdot g'(x)$. Jangan pernah lupa mengalikan dengan turunan fungsi di dalam kurung ($g'(x)$)!`,
        },
        {
          heading: '2. Turunan Fungsi Trigonometri',
          body: `Enam rumus pokok turunan fungsi trigonometri (dengan sudut $x$ dalam radian):
- $(\\sin x)' = \\cos x$
- $(\\cos x)' = -\\sin x$
- $(\\tan x)' = \\sec^2 x$
- $(\\cot x)' = -\\csc^2 x$
- $(\\sec x)' = \\sec x \\tan x$
- $(\\csc x)' = -\\csc x \\cot x$

Perhatikan pola tanda negatif: semua fungsi berawalan huruf **"c"** (*cos, cot, csc*) memiliki turunan **bertanda negatif**.

**Aturan Rantai pada Trigonometri:**
- Jika $y = \\sin(ax + b)$, maka $y' = a \\cos(ax + b)$.
- Jika $y = \\cos(ax + b)$, maka $y' = -a \\sin(ax + b)$.
- Jika $y = \\sin^n(u)$, maka turunkan bertingkat **pangkat → fungsi trig → sudut dalam**:
  $$y' = n \\sin^{n-1}(u) \\cdot \\cos(u) \\cdot u'$$
Sering kali hasil akhir disederhanakan memakai identitas sudut rangkap $\\sin 2\\alpha = 2 \\sin \\alpha \\cos \\alpha$ dan $\\cos 2\\alpha = \\cos^2 \\alpha - \\sin^2 \\alpha$.`,
        },
        {
          heading: '3. Aplikasi Turunan Fungsi Aljabar & Trigonometri',
          body: `Turunan pertama dan kedua digunakan secara luas pada soal aplikasi PSAS:

1. **Gradien & Persamaan Garis Singgung Kurva:**
   Gradien garis singgung kurva $y = f(x)$ di titik $(x_1, y_1)$ adalah $m = f'(x_1)$, sehingga persamaan garis singgungnya $y - y_1 = m(x - x_1)$.

2. **Fungsi Naik, Fungsi Turun, dan Nilai Stasioner:**
   - Fungsi **naik** pada interval saat $f'(x) > 0$.
   - Fungsi **turun** pada interval saat $f'(x) < 0$.
   - **Titik stasioner** terjadi saat $f'(x) = 0$.
   - **Uji turunan kedua** di titik stasioner $x = c$: jika $f''(c) < 0$ maka maksimum lokal; jika $f''(c) > 0$ maka minimum lokal.

3. **Kecepatan & Percepatan Sesaat (Kinematika):**
   Jika posisi/perpindahan benda dinyatakan oleh $s(t)$, maka kecepatan sesaatnya adalah $v(t) = s'(t)$ dan percepatan sesaatnya $a(t) = v'(t) = s''(t)$.`,
        },
      ],
      keyFormulas: [
        { label: 'Aturan Kali & Bagi', tex: "(uv)' = u'v + uv', \\quad \\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}" },
        { label: 'Aturan Rantai', tex: '\\frac{dy}{dx} = \\frac{dy}{du} \\cdot \\frac{du}{dx}' },
        { label: 'Turunan Trigonometri Inti', tex: "(\\sin u)' = u'\\cos u, \\quad (\\cos u)' = -u'\\sin u, \\quad (\\tan u)' = u'\\sec^2 u" },
        { label: 'Aplikasi Stasioner & Gerak', tex: "f'(x) = 0 \\text{ (stasioner)}, \\quad v(t) = s'(t)" },
      ],
      insights: [
        {
          title: 'Urutan "Pangkat → Fungsi → Sudut" pada Turunan Berantai Trig',
          body: 'Untuk menurunkan $y = \\cos^3(2x - 1)$, turunkan pangkat 3 terlebih dahulu ($3\\cos^2(2x-1)$), kalikan turunan $\\cos$ ($-\\sin(2x-1)$), lalu kalikan turunan sudut $2x-1$ ($2$).',
        },
        {
          title: 'Ubah Bentuk Akar & Pecahan Sebelum Menurunkan',
          body: 'Tuliskan $\\sqrt{x}$ sebagai $x^{1/2}$ dan $\\frac{1}{x^n}$ sebagai $x^{-n}$ agar kamu bisa langsung memakai aturan pangkat tanpa rumus hasil bagi yang panjang.',
        },
        {
          title: 'Sudut dalam Turunan Trigonometri Wajib Radian',
          body: 'Saat menyusun persamaan garis singgung fungsi trigonometri di $x = \\frac{\\pi}{3}$, biarkan $x_1 = \\frac{\\pi}{3}$ dalam radian, bukan $60^\\circ$.',
        },
        {
          title: 'Hubungan Maksimum/Minimum dengan Interval Tertutup',
          body: 'Jika soal meminta nilai maksimum/minimum fungsi pada interval tertutup $[a, b]$, selalu bandingkan nilai $f(x)$ pada titik stasioner **dan** kedua ujung interval $x = a$ serta $x = b$.',
        },
      ],
      examples: [
        {
          id: 'mtkl-02-ex1',
          stem: 'Tentukan turunan pertama dari $f(x) = (3x^2 - 4x + 1)^4$ menggunakan aturan rantai!',
          hint: 'Misalkan $u = 3x^2 - 4x + 1$, lalu terapkan $f\'(x) = 4u^3 \\cdot u\'$.',
          steps: [
            'Misalkan fungsi dalam $u = 3x^2 - 4x + 1$, sehingga turunannya adalah $u\' = 6x - 4$.',
            'Terapkan aturan rantai untuk $f(x) = u^4$: $f\'(x) = 4 u^3 \\cdot u\' = 4(3x^2 - 4x + 1)^3 (6x - 4)$.',
            'Kalikan faktor konstanta $4$ dengan $(6x - 4)$ untuk menyederhanakan: $f\'(x) = (24x - 16)(3x^2 - 4x + 1)^3$.',
          ],
          takeaway: 'Aturan rantai jauh lebih cepat dan minim kesalahan dibanding menjabarkan pangkat 4 secara manual.',
        },
        {
          id: 'mtkl-02-ex2',
          stem: 'Tentukan turunan pertama dari $y = \\sin^2(3x + \\frac{\\pi}{6})$ dalam bentuk sudut rangkap yang sederhana!',
          hint: 'Turunkan berantai: pangkat 2, lalu $\\sin$, lalu sudut $3x + \\frac{\\pi}{6}$, kemudian ingat $2\\sin A \\cos A = \\sin 2A$.',
          steps: [
            'Gunakan aturan rantai tiga lapis: $y\' = 2\\sin\\left(3x + \\frac{\\pi}{6}\\right) \\cdot \\cos\\left(3x + \\frac{\\pi}{6}\\right) \\cdot 3$.',
            'Susun faktor $2\\sin A \\cos A = \\sin(2A)$ dengan $A = 3x + \\frac{\\pi}{6}$.',
            'Diperoleh $y\' = 3\\sin\\left(6x + \\frac{\\pi}{3}\\right)$.',
          ],
          takeaway: 'Pada soal pilihan ganda PSAS, bentuk $2\\sin u \\cos u$ hampir selalu disederhanakan menjadi $\\sin(2u)$.',
        },
        {
          id: 'mtkl-02-ex3',
          stem: 'Sebuah benda bergerak sepanjang sumbu $x$ positif dengan perpindahan $s(t) = t^3 - 5t^2 - 9t$ (cm). Tentukan kecepatan sesaat benda pada $t = 5$ detik (Soal LKS No. 23)!',
          hint: 'Kecepatan sesaat adalah turunan pertama perpindahan terhadap waktu, $v(t) = s\'(t)$.',
          steps: [
            'Turunkan fungsi perpindahan $s(t) = t^3 - 5t^2 - 9t$ terhadap $t$: $v(t) = s\'(t) = 3t^2 - 10t - 9$.',
            'Substitusi $t = 5$ ke $v(t)$: $v(5) = 3(5)^2 - 10(5) - 9 = 3(25) - 50 - 9$.',
            'Hitung hasil akhir: $v(5) = 75 - 59 = 16\\text{ cm/detik}$.',
          ],
          takeaway: 'Kecepatan sesaat $v(t) = s\'(t)$ merupakan salah satu aplikasi turunan aljabar paling sering muncul di PSAS.',
        },
      ],
      flashcards: [
        { id: 'mtkl-02-fc1', front: 'Rumus turunan hasil kali $(u \\cdot v)\'$?', back: '$u\'v + uv\'$' },
        { id: 'mtkl-02-fc2', front: 'Rumus turunan hasil bagi $\\left(\\frac{u}{v}\\right)\'$?', back: '$\\dfrac{u\'v - uv\'}{v^2}$' },
        { id: 'mtkl-02-fc3', front: 'Rumus aturan rantai untuk $y = [g(x)]^n$?', back: '$y\' = n[g(x)]^{n-1} \\cdot g\'(x)$' },
        { id: 'mtkl-02-fc4', front: 'Turunan dari $f(x) = \\sin(ax + b)$?', back: '$f\'(x) = a\\cos(ax + b)$' },
        { id: 'mtkl-02-fc5', front: 'Turunan dari $f(x) = \\cos(ax + b)$?', back: '$f\'(x) = -a\\sin(ax + b)$' },
        { id: 'mtkl-02-fc6', front: 'Turunan dari $f(x) = \\tan(ax + b)$?', back: '$f\'(x) = a\\sec^2(ax + b)$' },
        { id: 'mtkl-02-fc7', front: 'Turunan dari $f(x) = \\sec x$ dan $g(x) = \\csc x$?', back: '$(\\sec x)\' = \\sec x \\tan x$ dan $(\\csc x)\' = -\\csc x \\cot x$.' },
        { id: 'mtkl-02-fc8', front: 'Syarat fungsi $f(x)$ naik, turun, dan stasioner?', back: 'Naik: $f\'(x) > 0$; Turun: $f\'(x) < 0$; Stasioner: $f\'(x) = 0$.' },
        { id: 'mtkl-02-fc9', front: 'Uji turunan kedua untuk titik maksimum vs minimum lokal saat $f\'(c) = 0$?', back: '$f\'\'(c) < 0 \\implies$ maksimum lokal; $f\'\'(c) > 0 \\implies$ minimum lokal.' },
        { id: 'mtkl-02-fc10', front: 'Hubungan perpindahan $s(t)$, kecepatan $v(t)$, dan percepatan $a(t)$?', back: '$v(t) = s\'(t)$ dan $a(t) = v\'(t) = s\'\'(t)$.' },
      ],
    },

    // =========================================================================
    // BAB 3: LIMIT FUNGSI (ALJABAR, TRIGONOMETRI, TAK HINGGA & APLIKASI + UH HAL 70-71)
    // =========================================================================
    {
      id: 'mtkl-03-limit-fungsi',
      subjectId: 'mtkl',
      track: 'psas',
      title: 'Limit Fungsi Aljabar, Trigonometri, Tak Hingga & Aplikasinya (Plus UH Hal. 70–71)',
      readMinutes: 12,
      objectives: [
        'Menentukan nilai limit kiri/kanan dari grafik fungsi serta menyelesaikan limit fungsi aljabar bentuk tak tentu $\\frac{0}{0}$ lewat pemfaktoran dan perkalian sekawan.',
        'Menghitung limit fungsi trigonometri menggunakan teorema dasar $\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$, $\\lim_{x \\to 0} \\frac{\\tan x}{x} = 1$, dan identitas trigonometri.',
        'Menentukan limit tak hingga bentuk rasional $\\frac{\\infty}{\\infty}$ dan selisih akar $\\infty - \\infty$, serta menyelesaikan aplikasi limit pada laju perubahan dan pertumbuhan.',
      ],
      diagramId: 'mtkl-03-limit-grafik-uh13',
      diagramCaption:
        'Grafik fungsi tangga sepotong-sepotong (mengacu soal UH Hal. 70 No. 13) untuk membaca limit kiri $\\lim_{x \\to c^-} f(x)$ dan limit kanan $\\lim_{x \\to c^+} f(x)$.',
      sections: [
        {
          heading: '1. Konsep Limit Kiri-Kanan & Limit Fungsi Aljabar',
          body: `Limit $\\lim_{x \\to c} f(x) = L$ ada **jika dan hanya jika** limit kiri sama dengan limit kanan:
$$\\lim_{x \\to c^-} f(x) = \\lim_{x \\to c^+} f(x) = L$$
Pada grafik fungsi sepotong-sepotong (seperti **UH Hal. 70 No. 13**), titik berlubang (*open circle*) tidak menghalangi keberadaan limit, karena limit melihat **nilai yang didekati** kurva dari kiri ($c^-$) dan dari kanan ($c^+$), bukan nilai fungsi tepat di $x = c$.

**Strategi Limit Aljabar ($x \\to c$):**
1. **Substitusi langsung** terlebih dahulu. Jika menghasilkan bilangan riil terdefinisi, itulah jawabannya.
2. Jika muncul bentuk tak tentu $\\dfrac{0}{0}$:
   - **Pemfaktoran** (untuk polinomial/pecahan rasional atau substitusi $u = \\sqrt{x}$ seperti UH No. 14, 15, 16).
   - **Kalikan bentuk sekawan** jika terdapat selisih akar $\\sqrt{A} - \\sqrt{B}$.`,
        },
        {
          heading: '2. Limit Fungsi Trigonometri',
          body: `Untuk sudut $x$ dalam radian, sifat pokok limit trigonometri saat $x \\to 0$:
$$\\lim_{x \\to 0} \\frac{\\sin(ax)}{bx} = \\frac{a}{b}, \\qquad \\lim_{x \\to 0} \\frac{\\tan(ax)}{bx} = \\frac{a}{b}, \\qquad \\lim_{x \\to 0} \\frac{\\sin(ax)}{\\tan(bx)} = \\frac{a}{b}$$
Sifat ini berlaku pula bila ekspresi di dalam $\\sin$ atau $\\tan$ menuju $0$ (misalnya $u = x - 1 \\to 0$ atau $u = 1 - \\sqrt{x} \\to 0$ seperti pada **UH No. 22**).

Jika muncul bentuk $\\cos$ yang menyebabkan $\\frac{0}{0}$:
- Gunakan $1 - \\cos(ax) = 2\\sin^2\\left(\\frac{a}{2}x\\right)$.
- Gunakan identitas $\\cos^2(2x) = 1 - \\sin^2(2x) = (1 - \\sin 2x)(1 + \\sin 2x)$ (sangat penting untuk **UH No. 20**!).`,
        },
        {
          heading: '3. Limit Tak Hingga & Aplikasi Limit',
          body: `**A. Bentuk Rasional $\\lim_{x \\to \\infty} \\dfrac{a_m x^m + \\dots}{b_n x^n + \\dots}$:**
Bagi pembilang dan penyebut dengan pangkat tertinggi $x$:
- Jika $m < n$, hasilnya $0$.
- Jika $m = n$, hasilnya rasio koefisien pangkat tertinggi $\\dfrac{a_m}{b_n}$ (seperti **UH No. 18**).
- Jika $m > n$, hasilnya $+\\infty$ atau $-\\infty$ tergantung tanda koefisien.

**B. Bentuk Selisih Akar $\\lim_{x \\to \\infty} \\left(\\sqrt{ax^2 + bx + c} - \\sqrt{px^2 + qx + r}\\right)$:**
- Jika $a = p$, gunakan rumus cepat:
  $$L = \\frac{b - q}{2\\sqrt{a}}$$
- Jika ada suku tanpa akar seperti $(4x - 3) - \\sqrt{16x^2 - 12x + 7}$ (**UH No. 19**), ubah dulu $4x - 3 = \\sqrt{(4x - 3)^2} = \\sqrt{16x^2 - 24x + 9}$ lalu terapkan $\\dfrac{b - q}{2\\sqrt{a}}$!

**C. Aplikasi Limit:**
Limit digunakan untuk menentukan **kecepatan sesaat** $v(t) = \\lim_{h \\to 0} \\frac{s(t+h)-s(t)}{h}$, **asimtot datar** suatu model populasi/konsentrasi obat saat $t \\to \\infty$, serta **kekontinuan fungsi** pada batas dua aturan.`,
        },
      ],
      keyFormulas: [
        { label: 'Limit Trig Dasar', tex: '\\lim_{x \\to 0} \\frac{\\sin ax}{bx} = \\lim_{x \\to 0} \\frac{\\tan ax}{bx} = \\frac{a}{b}' },
        { label: 'Konversi 1 - cos ax', tex: '1 - \\cos(ax) = 2\\sin^2\\left(\\frac{a}{2}x\\right)' },
        { label: 'Limit Tak Hingga Akar (a=p)', tex: '\\lim_{x \\to \\infty} (\\sqrt{ax^2+bx+c} - \\sqrt{ax^2+qx+r}) = \\frac{b - q}{2\\sqrt{a}}' },
        { label: 'Aplikasi Asimtot & Kecepatan', tex: 'v(t) = \\lim_{h \\to 0} \\frac{s(t+h) - s(t)}{h}' },
      ],
      insights: [
        {
          title: 'Bedakan Nilai Fungsi f(c) dengan Limit di x → c',
          body: 'Pada grafik soal UH No. 13, titik tertutup menunjukkan nilai $f(c)$, sedangkan limit kiri/kanan dibaca dari garis kurva tepat sebelum atau sesudah $x = c$ meskipun ujungnya berupa lingkaran kosong.',
        },
        {
          title: 'Hati-Hati Tanda Negatif pada Limit Bentuk (1 - √x)',
          body: 'Karena $x - 1 = (\\sqrt{x} - 1)(\\sqrt{x} + 1) = -(1 - \\sqrt{x})(\\sqrt{x} + 1)$, selalu keluarkan tanda minus saat mencoret faktor $(1 - \\sqrt{x})$ seperti di soal UH No. 22.',
        },
        {
          title: 'Kuadratkan Suku Linear Sebelum Memakai Rumus (b - q) / (2√a)',
          body: 'Untuk $\\lim_{x \\to \\infty} (px + q - \\sqrt{\\dots})$ dengan $p > 0$, tulis $px + q = \\sqrt{p^2 x^2 + 2pq x + q^2}$. Ingat $b = 2pq$, bukan $q$!',
        },
        {
          title: 'Cek Faktor (1 - sin 2x) pada Limit x → π/4',
          body: 'Jika $x \\to \\frac{\\pi}{4}$ maka $2x \\to \\frac{\\pi}{2}$ sehingga $\\sin 2x \\to 1$ dan $\\cos 2x \\to 0$. Ubah $\\cos^2 2x = (1 - \\sin 2x)(1 + \\sin 2x)$ agar pembuat nol langsung tercoret.',
        },
      ],
      examples: [
        {
          id: 'mtkl-03-ex1',
          stem: 'Hitunglah nilai $\\lim_{x \\to 25} \\dfrac{x - 2\\sqrt{x} - 15}{x - 25}$ (Soal UH Hal. 71 No. 16)!',
          hint: 'Anggap $u = \\sqrt{x}$ sehingga $x = u^2$, lalu faktorkan pembilang dan penyebutnya.',
          steps: [
            'Substitusi $x = 25$ menghasilkan $\\frac{25 - 10 - 15}{25 - 25} = \\frac{0}{0}$ (bentuk tak tentu).',
            'Faktorkan dalam bentuk $\\sqrt{x}$: pembilang $x - 2\\sqrt{x} - 15 = (\\sqrt{x} - 5)(\\sqrt{x} + 3)$ dan penyebut $x - 25 = (\\sqrt{x} - 5)(\\sqrt{x} + 5)$.',
            'Coret faktor pembuat nol $(\\sqrt{x} - 5)$ lalu substitusi $x = 25$: $\\lim_{x \\to 25} \\frac{\\sqrt{x} + 3}{\\sqrt{x} + 5} = \\frac{5 + 3}{5 + 5} = \\frac{8}{10} = \\frac{4}{5}$.',
          ],
          takeaway: 'Memfaktorkan langsung dalam $\\sqrt{x}$ jauh lebih ringkas daripada mengalikan sekawan berulang.',
        },
        {
          id: 'mtkl-03-ex2',
          stem: 'Tentukan nilai $\\lim_{x \\to \\infty} \\left(4x - 3 - \\sqrt{16x^2 - 12x + 7}\\right)$ (Soal UH Hal. 71 No. 19)!',
          hint: 'Ubah $4x - 3$ menjadi $\\sqrt{(4x - 3)^2}$, lalu pakai rumus $\\frac{b - q}{2\\sqrt{a}}$.',
          steps: [
            'Untuk $x \\to \\infty$, $4x - 3 > 0$, sehingga $4x - 3 = \\sqrt{(4x - 3)^2} = \\sqrt{16x^2 - 24x + 9}$.',
            'Bentuk limit menjadi $\\lim_{x \\to \\infty} \\left(\\sqrt{16x^2 - 24x + 9} - \\sqrt{16x^2 - 12x + 7}\\right)$ dengan $a = 16$, $b = -24$, dan $q = -12$.',
            'Terapkan rumus $\\frac{b - q}{2\\sqrt{a}} = \\frac{-24 - (-12)}{2\\sqrt{16}} = \\frac{-12}{8} = -\\frac{3}{2}$.',
          ],
          takeaway: 'Perhatikan tanda negatif pada $q = -12$: $-24 - (-12) = -24 + 12 = -12$.',
        },
        {
          id: 'mtkl-03-ex3',
          stem: 'Tentukan nilai $\\lim_{x \\to \\frac{\\pi}{4}} \\dfrac{\\cos x - \\sin 2x \\cos x}{\\cos^2 2x}$ (Soal UH Hal. 71 No. 20)!',
          hint: 'Keluarkan $\\cos x$ di pembilang dan ubah $\\cos^2 2x = 1 - \\sin^2 2x$ di penyebut.',
          steps: [
            'Faktorkan pembilang: $\\cos x - \\sin 2x \\cos x = \\cos x (1 - \\sin 2x)$.',
            'Ubah penyebut dengan identitas Pythagoras: $\\cos^2 2x = 1 - \\sin^2 2x = (1 - \\sin 2x)(1 + \\sin 2x)$.',
            'Coret $(1 - \\sin 2x)$, lalu substitusi $x = \\frac{\\pi}{4}$: $\\frac{\\cos(\\pi/4)}{1 + \\sin(\\pi/2)} = \\frac{\\frac{1}{2}\\sqrt{2}}{1 + 1} = \\frac{1}{4}\\sqrt{2}$.',
          ],
          takeaway: 'Identitas $\\cos^2 \\theta = (1 - \\sin \\theta)(1 + \\sin \\theta)$ adalah kunci untuk mencoret faktor nol pada limit $x \\to \\frac{\\pi}{4}$.',
        },
      ],
      flashcards: [
        { id: 'mtkl-03-fc1', front: 'Syarat agar $\\lim_{x \\to c} f(x)$ ada?', back: 'Limit kiri sama dengan limit kanan: $\\lim_{x \\to c^-} f(x) = \\lim_{x \\to c^+} f(x)$.' },
        { id: 'mtkl-03-fc2', front: 'Apa yang dilakukan jika substitusi limit menghasilkan $\\frac{0}{0}$?', back: 'Sederhanakan pembuat nol lewat pemfaktoran, perkalian sekawan akar, atau identitas trigonometri.' },
        { id: 'mtkl-03-fc3', front: 'Nilai $\\lim_{x \\to 0} \\frac{\\sin(ax)}{bx}$ dan $\\lim_{x \\to 0} \\frac{\\tan(ax)}{bx}$?', back: 'Keduanya bernilai $\\dfrac{a}{b}$.' },
        { id: 'mtkl-03-fc4', front: 'Identitas untuk mengubah $1 - \\cos(ax)$ pada soal limit?', back: '$1 - \\cos(ax) = 2\\sin^2\\left(\\frac{a}{2}x\\right)$.' },
        { id: 'mtkl-03-fc5', front: 'Nilai $\\lim_{x \\to \\infty} \\frac{a_m x^m + \\dots}{b_n x^n + \\dots}$ jika $m = n$?', back: '$\\dfrac{a_m}{b_n}$ (rasio koefisien pangkat tertinggi).' },
        { id: 'mtkl-03-fc6', front: 'Nilai $\\lim_{x \\to \\infty} \\frac{a_m x^m + \\dots}{b_n x^n + \\dots}$ jika $m < n$?', back: '$0$' },
        { id: 'mtkl-03-fc7', front: 'Rumus cepat $\\lim_{x \\to \\infty} (\\sqrt{ax^2+bx+c} - \\sqrt{ax^2+qx+r})$?', back: '$\\dfrac{b - q}{2\\sqrt{a}}$' },
        { id: 'mtkl-03-fc8', front: 'Cara mengubah $4x - 3$ menjadi bentuk akar untuk limit $x \\to \\infty$?', back: '$4x - 3 = \\sqrt{(4x - 3)^2} = \\sqrt{16x^2 - 24x + 9}$.' },
        { id: 'mtkl-03-fc9', front: 'Cara memfaktorkan $x - 1$ dalam bentuk $\\sqrt{x}$?', back: '$x - 1 = (\\sqrt{x} - 1)(\\sqrt{x} + 1) = -(1 - \\sqrt{x})(\\sqrt{x} + 1)$.' },
        { id: 'mtkl-03-fc10', front: 'Apa makna $\\lim_{t \\to \\infty} N(t)$ pada soal aplikasi pertumbuhan populasi/kadar obat?', back: 'Nilai batas maksimum/keseimbangan (asimtot datar) dalam jangka waktu sangat panjang.' },
      ],
    },
  ],

  // ===========================================================================
  // BANK SOAL PSAS MATEMATIKA LANJUTAN XII (36 SOAL — TERMASUK SELURUH UH HAL. 70-71)
  // ===========================================================================
  questions: [
    // --- BAB 1: IRISAN KERUCUT (12 SOAL: 3 mudah, 6 sedang, 3 hots) ---
    {
      id: 'mtkl-01-q001',
      chapterId: 'mtkl-01-irisan-kerucut',
      subjectId: 'mtkl',
      topicTag: 'Persamaan Lingkaran TP O(0,0)',
      difficulty: 'mudah',
      stem: 'Persamaan lingkaran yang berpusat di titik $O(0,0)$ dan melalui titik $(-3, 4)$ adalah...',
      options: [
        '$x^2 + y^2 = 5$',
        '$x^2 + y^2 = 7$',
        '$x^2 + y^2 = 16$',
        '$x^2 + y^2 = 25$',
        '$x^2 + y^2 = 49$',
      ],
      answerIndex: 3,
      explanationSteps: [
        'Lingkaran berpusat di $O(0,0)$ memiliki persamaan $x^2 + y^2 = r^2$.',
        'Karena melalui $(-3, 4)$, maka $r^2 = (-3)^2 + 4^2 = 9 + 16 = 25$. Jadi persamaannya $x^2 + y^2 = 25$.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkl-01-q002',
      chapterId: 'mtkl-01-irisan-kerucut',
      subjectId: 'mtkl',
      topicTag: 'Persamaan Lingkaran TP P(a,b)',
      difficulty: 'mudah',
      stem: 'Pusat dan jari-jari lingkaran $x^2 + y^2 - 6x + 8y - 11 = 0$ berturut-turut adalah...',
      options: [
        '$(-3, 4)$ dan $r = 6$',
        '$(3, -4)$ dan $r = 6$',
        '$(3, -4)$ dan $r = 14$',
        '$(6, -8)$ dan $r = 6$',
        '$(3, 4)$ dan $r = 4$',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Dari $A = -6, B = 8, C = -11$, pusat lingkaran adalah $\\left(-\\frac{-6}{2}, -\\frac{8}{2}\\right) = (3, -4)$.',
        'Jari-jari $r = \\sqrt{3^2 + (-4)^2 - (-11)} = \\sqrt{9 + 16 + 11} = \\sqrt{36} = 6$.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkl-01-q003',
      chapterId: 'mtkl-01-irisan-kerucut',
      subjectId: 'mtkl',
      topicTag: 'Garis Singgung Lingkaran TP O(0,0) Titik Singgung',
      difficulty: 'mudah',
      stem: 'Persamaan garis singgung lingkaran $x^2 + y^2 = 25$ di titik $(3, -4)$ adalah...',
      options: [
        '$3x + 4y = 25$',
        '$3x - 4y = 25$',
        '$4x - 3y = 25$',
        '$3x - 4y = -25$',
        '$4x + 3y = 25$',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Cek posisi titik: $3^2 + (-4)^2 = 9 + 16 = 25$ (titik tepat pada lingkaran).',
        'Gunakan rumus bagi adil $x_1 x + y_1 y = r^2$: $3x + (-4)y = 25 \\iff 3x - 4y = 25$.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkl-01-q004',
      chapterId: 'mtkl-01-irisan-kerucut',
      subjectId: 'mtkl',
      topicTag: 'Garis Singgung Lingkaran TP O(0,0) Gradien',
      difficulty: 'sedang',
      stem: 'Salah satu persamaan garis singgung lingkaran $x^2 + y^2 = 20$ yang bergradien $m = 2$ adalah...',
      options: [
        '$y = 2x + 5$',
        '$y = 2x + 10$',
        '$y = 2x + 4\\sqrt{5}$',
        '$y = 2x - 20$',
        '$y = -2x + 10$',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Dari $x^2 + y^2 = 20$ diperoleh $r = \\sqrt{20} = 2\\sqrt{5}$.',
        'Substitusi ke $y = mx \\pm r\\sqrt{m^2 + 1}$: $y = 2x \\pm 2\\sqrt{5}\\sqrt{2^2 + 1} = 2x \\pm 2\\sqrt{5} \\cdot \\sqrt{5} = 2x \\pm 10$.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkl-01-q005',
      chapterId: 'mtkl-01-irisan-kerucut',
      subjectId: 'mtkl',
      topicTag: 'Garis Singgung Lingkaran TP P(a,b) Titik Singgung',
      difficulty: 'sedang',
      stem: 'Persamaan garis singgung lingkaran $(x - 1)^2 + (y + 2)^2 = 13$ di titik $(3, 1)$ adalah...',
      options: [
        '$2x + 3y - 9 = 0$',
        '$2x + 3y + 9 = 0$',
        '$3x + 2y - 11 = 0$',
        '$2x - 3y - 3 = 0$',
        '$2x + 3y - 13 = 0$',
      ],
      answerIndex: 0,
      explanationSteps: [
        'Cek titik $(3,1)$: $(3-1)^2 + (1+2)^2 = 4 + 9 = 13$ (pada lingkaran).',
        'Gunakan $(x_1 - a)(x - a) + (y_1 - b)(y - b) = r^2$: $(3 - 1)(x - 1) + (1 + 2)(y + 2) = 13$.',
        'Sederhanakan: $2x - 2 + 3y + 6 = 13 \\iff 2x + 3y - 9 = 0$.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkl-01-q006',
      chapterId: 'mtkl-01-irisan-kerucut',
      subjectId: 'mtkl',
      topicTag: 'Garis Singgung Lingkaran TP P(a,b) Gradien',
      difficulty: 'sedang',
      stem: 'Persamaan garis singgung lingkaran $(x + 2)^2 + (y - 3)^2 = 10$ yang sejajar dengan garis $y = 3x - 5$ adalah...',
      options: [
        '$y = 3x + 9 \\pm 10$',
        '$y = 3x + 3 \\pm 10$',
        '$y = 3x + 9 \\pm \\sqrt{10}$',
        '$y = -3x + 9 \\pm 10$',
        '$y = 3x - 3 \\pm 10$',
      ],
      answerIndex: 0,
      explanationSteps: [
        'Pusat $P(-2, 3)$, $r = \\sqrt{10}$, dan gradien garis sejajar $m = 3$.',
        'Rumus $y - b = m(x - a) \\pm r\\sqrt{m^2 + 1}$: $y - 3 = 3(x + 2) \\pm \\sqrt{10}\\sqrt{9 + 1} = 3x + 6 \\pm 10$.',
        'Pindahkan $-3$ ke kanan: $y = 3x + 9 \\pm 10$.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkl-01-q007',
      chapterId: 'mtkl-01-irisan-kerucut',
      subjectId: 'mtkl',
      topicTag: 'Unsur-Unsur Elips TP O(0,0)',
      difficulty: 'sedang',
      stem: 'Koordinat fokus dan panjang sumbu mayor dari elips $9x^2 + 25y^2 = 225$ berturut-turut adalah...',
      options: [
        '$(0, \\pm 4)$ dan $10$',
        '$(\\pm 4, 0)$ dan $10$',
        '$(\\pm 3, 0)$ dan $6$',
        '$(\\pm 4, 0)$ dan $5$',
        '$(\\pm 5, 0)$ dan $10$',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Bagi kedua ruas dengan $225$: $\\frac{x^2}{25} + \\frac{y^2}{9} = 1$. Elips horizontal dengan $a^2 = 25 \\implies a = 5$ dan $b^2 = 9 \\implies b = 3$.',
        'Hitung $c = \\sqrt{a^2 - b^2} = \\sqrt{25 - 9} = 4$. Maka fokusnya $(\\pm 4, 0)$ dan panjang sumbu mayor $2a = 10$.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkl-01-q008',
      chapterId: 'mtkl-01-irisan-kerucut',
      subjectId: 'mtkl',
      topicTag: 'Unsur-Unsur Elips TP P(a,b)',
      difficulty: 'sedang',
      stem: 'Diketahui elips $\\dfrac{(x - 2)^2}{9} + \\dfrac{(y + 1)^2}{25} = 1$. Koordinat kedua fokus elips tersebut adalah...',
      options: [
        '$(6, -1)$ dan $(-2, -1)$',
        '$(2, 3)$ dan $(2, -5)$',
        '$(2, 4)$ dan $(2, -6)$',
        '$(5, -1)$ dan $(-1, -1)$',
        '$(-2, 5)$ dan $(-2, -3)$',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Pusat $P(2, -1)$. Penyebut terbesar $25$ berada di bawah $(y+1)^2$, sehingga elips vertikal dengan $a = 5$, $b = 3$, dan $c = \\sqrt{25 - 9} = 4$.',
        'Koordinat fokus elips vertikal adalah $(p, q \\pm c) = (2, -1 \\pm 4)$, yaitu $(2, 3)$ dan $(2, -5)$.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkl-01-q009',
      chapterId: 'mtkl-01-irisan-kerucut',
      subjectId: 'mtkl',
      topicTag: 'Garis Singgung Elips (Titik Singgung)',
      difficulty: 'sedang',
      stem: 'Persamaan garis singgung elips $\\dfrac{x^2}{16} + \\dfrac{y^2}{9} = 1$ di titik $\\left(2, \\dfrac{3\\sqrt{3}}{2}\\right)$ adalah...',
      options: [
        '$3x + 4\\sqrt{3}y = 24$',
        '$3x + 4\\sqrt{3}y = 12$',
        '$4x + 3\\sqrt{3}y = 24$',
        '$3x - 4\\sqrt{3}y = 24$',
        '$2x + 3\\sqrt{3}y = 16$',
      ],
      answerIndex: 0,
      explanationSteps: [
        'Gunakan aturan bagi adil $\\frac{x_1 x}{16} + \\frac{y_1 y}{9} = 1$: $\\frac{2x}{16} + \\frac{\\frac{3\\sqrt{3}}{2}y}{9} = 1 \\iff \\frac{x}{8} + \\frac{\\sqrt{3}y}{6} = 1$.',
        'Kalikan kedua ruas dengan KPK$(8, 6) = 24$: $3x + 4\\sqrt{3}y = 24$.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkl-01-q010',
      chapterId: 'mtkl-01-irisan-kerucut',
      subjectId: 'mtkl',
      topicTag: 'Garis Singgung Elips (Soal LKS No. 10)',
      difficulty: 'hots',
      stem: 'Persamaan garis singgung elips $7x^2 + 4y^2 = 56$ yang sejajar dengan garis $x + 2y + 4 = 0$ adalah...',
      options: [
        '$y = \\dfrac{1}{2}x \\pm 4$',
        '$y = \\dfrac{1}{2}x \\pm 8$',
        '$y = -\\dfrac{1}{2}x \\pm 2$',
        '$y = -\\dfrac{1}{2}x \\pm 4$',
        '$y = -\\dfrac{1}{2}x \\pm 8$',
      ],
      answerIndex: 3,
      explanationSteps: [
        'Bagi $7x^2 + 4y^2 = 56$ dengan $56$ sehingga menjadi $\\frac{x^2}{8} + \\frac{y^2}{14} = 1$ ($A = 8, B = 14$).',
        'Gradien garis $x + 2y + 4 = 0$ adalah $m = -\\frac{1}{2}$.',
        'Substitusi ke $y = mx \\pm \\sqrt{Am^2 + B}$: $y = -\\frac{1}{2}x \\pm \\sqrt{8\\left(-\\frac{1}{2}\\right)^2 + 14} = -\\frac{1}{2}x \\pm \\sqrt{2 + 14} = -\\frac{1}{2}x \\pm 4$.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkl-01-q011',
      chapterId: 'mtkl-01-irisan-kerucut',
      subjectId: 'mtkl',
      topicTag: 'Garis Singgung Lingkaran Tegak Lurus',
      difficulty: 'hots',
      stem: 'Salah satu persamaan garis singgung lingkaran $x^2 + y^2 - 4x + 2y - 20 = 0$ yang tegak lurus garis $3x - 4y + 12 = 0$ adalah...',
      options: [
        '$4x + 3y - 30 = 0$',
        '$4x + 3y - 10 = 0$',
        '$3x + 4y - 30 = 0$',
        '$4x - 3y - 30 = 0$',
        '$4x + 3y + 30 = 0$',
      ],
      answerIndex: 0,
      explanationSteps: [
        'Lingkaran memiliki pusat $P(2, -1)$ dan $r = \\sqrt{4 + 1 - (-20)} = 5$.',
        'Gradien garis acuan $m_1 = \\frac{3}{4}$, sehingga gradien garis tegak lurus $m = -\\frac{4}{3}$.',
        '$y + 1 = -\\frac{4}{3}(x - 2) \\pm 5\\sqrt{\\frac{16}{9}+1} \\iff 3y + 3 = -4x + 8 \\pm 25 \\implies 4x + 3y - 30 = 0$ atau $4x + 3y + 20 = 0$.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkl-01-q012',
      chapterId: 'mtkl-01-irisan-kerucut',
      subjectId: 'mtkl',
      topicTag: 'Persamaan Elips dari Unsur-Unsur',
      difficulty: 'hots',
      stem: 'Sebuah elips berpusat di $P(1, -2)$ memiliki salah satu fokus di $(4, -2)$ dan panjang sumbu mayor $10$. Persamaan elips tersebut adalah...',
      options: [
        '$\\dfrac{(x - 1)^2}{25} + \\dfrac{(y + 2)^2}{16} = 1$',
        '$\\dfrac{(x - 1)^2}{16} + \\dfrac{(y + 2)^2}{25} = 1$',
        '$\\dfrac{(x + 1)^2}{25} + \\dfrac{(y - 2)^2}{16} = 1$',
        '$\\dfrac{(x - 1)^2}{25} + \\dfrac{(y + 2)^2}{9} = 1$',
        '$\\dfrac{(x - 1)^2}{100} + \\dfrac{(y + 2)^2}{91} = 1$',
      ],
      answerIndex: 0,
      explanationSteps: [
        'Pusat $(1, -2)$ dan fokus $(4, -2)$ memiliki ordinat sama ($y = -2$), artinya elips horizontal dengan $c = 4 - 1 = 3$.',
        'Panjang sumbu mayor $2a = 10 \\implies a = 5$, maka $b^2 = a^2 - c^2 = 25 - 9 = 16$.',
        'Persamaan bakunya adalah $\\dfrac{(x - 1)^2}{25} + \\dfrac{(y + 2)^2}{16} = 1$.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },

    // --- BAB 2: TURUNAN FUNGSI ALJABAR & TRIGONOMETRI (12 SOAL: 3 mudah, 6 sedang, 3 hots) ---
    {
      id: 'mtkl-02-q001',
      chapterId: 'mtkl-02-turunan-fungsi',
      subjectId: 'mtkl',
      topicTag: 'Sifat Turunan Aljabar',
      difficulty: 'mudah',
      stem: 'Turunan pertama dari $f(x) = 4x^3 - 6x^2 + 5x - 9$ adalah...',
      options: [
        '$12x^2 - 12x + 5$',
        '$12x^2 - 6x + 5$',
        '$4x^2 - 12x + 5$',
        '$12x^2 - 12x - 9$',
        '$12x^3 - 12x^2 + 5$',
      ],
      answerIndex: 0,
      explanationSteps: [
        'Gunakan aturan pangkat $(ax^n)\' = anx^{n-1}$ untuk setiap suku.',
        '$f\'(x) = 4(3x^2) - 6(2x) + 5(1) - 0 = 12x^2 - 12x + 5$.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkl-02-q002',
      chapterId: 'mtkl-02-turunan-fungsi',
      subjectId: 'mtkl',
      topicTag: 'Turunan Berantai (Aturan Rantai)',
      difficulty: 'mudah',
      stem: 'Jika $f(x) = (2x - 5)^4$, maka nilai $f\'(3)$ adalah...',
      options: ['$4$', '$8$', '$16$', '$24$', '$32$'],
      answerIndex: 1,
      explanationSteps: [
        'Terapkan aturan rantai: $f\'(x) = 4(2x - 5)^3 \\cdot 2 = 8(2x - 5)^3$.',
        'Substitusi $x = 3$: $f\'(3) = 8(6 - 5)^3 = 8(1)^3 = 8$.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkl-02-q003',
      chapterId: 'mtkl-02-turunan-fungsi',
      subjectId: 'mtkl',
      topicTag: 'Sifat Turunan Trigonometri',
      difficulty: 'mudah',
      stem: 'Turunan pertama dari $f(x) = 3\\sin(2x) - 4\\cos(x)$ adalah...',
      options: [
        '$6\\cos(2x) + 4\\sin(x)$',
        '$6\\cos(2x) - 4\\sin(x)$',
        '$3\\cos(2x) + 4\\sin(x)$',
        '$-6\\cos(2x) + 4\\sin(x)$',
        '$6\\sin(2x) + 4\\cos(x)$',
      ],
      answerIndex: 0,
      explanationSteps: [
        'Turunan $3\\sin(2x)$ adalah $3 \\cdot 2\\cos(2x) = 6\\cos(2x)$.',
        'Turunan $-4\\cos(x)$ adalah $-4(-\\sin x) = +4\\sin x$. Jadi $f\'(x) = 6\\cos(2x) + 4\\sin(x)$.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkl-02-q004',
      chapterId: 'mtkl-02-turunan-fungsi',
      subjectId: 'mtkl',
      topicTag: 'Turunan Hasil Bagi Aljabar',
      difficulty: 'sedang',
      stem: 'Jika $f(x) = \\dfrac{2x + 1}{x - 3}$ untuk $x \\neq 3$, maka $f\'(x)$ adalah...',
      options: [
        '$\\dfrac{-7}{(x - 3)^2}$',
        '$\\dfrac{7}{(x - 3)^2}$',
        '$\\dfrac{-5}{(x - 3)^2}$',
        '$\\dfrac{4x - 5}{(x - 3)^2}$',
        '$\\dfrac{-7}{x - 3}$',
      ],
      answerIndex: 0,
      explanationSteps: [
        'Misalkan $u = 2x + 1 \\implies u\' = 2$ dan $v = x - 3 \\implies v\' = 1$.',
        '$f\'(x) = \\frac{u\'v - uv\'}{v^2} = \\frac{2(x - 3) - (2x + 1)(1)}{(x - 3)^2} = \\frac{2x - 6 - 2x - 1}{(x - 3)^2} = \\frac{-7}{(x - 3)^2}$.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkl-02-q005',
      chapterId: 'mtkl-02-turunan-fungsi',
      subjectId: 'mtkl',
      topicTag: 'Aplikasi Turunan Aljabar (Soal LKS No. 23)',
      difficulty: 'sedang',
      stem: 'Sebuah benda bergerak sepanjang sumbu $x$ positif. Perpindahan (dalam cm) dirumuskan $s(t) = t^3 - 5t^2 - 9t$. Kecepatan sesaat benda tersebut pada saat $t = 5$ detik adalah...',
      options: [
        '$15\\text{ cm/detik}$',
        '$16\\text{ cm/detik}$',
        '$17\\text{ cm/detik}$',
        '$18\\text{ cm/detik}$',
        '$20\\text{ cm/detik}$',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Kecepatan sesaat adalah turunan pertama dari perpindahan: $v(t) = s\'(t) = 3t^2 - 10t - 9$.',
        'Substitusi $t = 5$: $v(5) = 3(5^2) - 10(5) - 9 = 75 - 50 - 9 = 16\\text{ cm/detik}$.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkl-02-q006',
      chapterId: 'mtkl-02-turunan-fungsi',
      subjectId: 'mtkl',
      topicTag: 'Interval Fungsi Naik Aljabar',
      difficulty: 'sedang',
      stem: 'Fungsi $f(x) = x^3 - 3x^2 - 9x + 7$ naik pada interval...',
      options: [
        '$-1 < x < 3$',
        '$x < -1$ atau $x > 3$',
        '$x < -3$ atau $x > 1$',
        '$-3 < x < 1$',
        '$x > 3$ saja',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Syarat fungsi naik adalah $f\'(x) > 0$. Hitung $f\'(x) = 3x^2 - 6x - 9 = 3(x - 3)(x + 1)$.',
        'Pembuat nol di $x = -1$ dan $x = 3$. Karena koefisien $x^2$ positif, $f\'(x) > 0$ pada $x < -1$ atau $x > 3$.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkl-02-q007',
      chapterId: 'mtkl-02-turunan-fungsi',
      subjectId: 'mtkl',
      topicTag: 'Turunan Berantai Trigonometri',
      difficulty: 'sedang',
      stem: 'Turunan pertama dari $y = \\cos^3(2x)$ adalah...',
      options: [
        '$-6\\cos^2(2x)\\sin(2x)$',
        '$6\\cos^2(2x)\\sin(2x)$',
        '$-3\\cos^2(2x)\\sin(2x)$',
        '$-6\\sin^2(2x)\\cos(2x)$',
        '$-2\\cos^2(2x)\\sin(2x)$',
      ],
      answerIndex: 0,
      explanationSteps: [
        'Gunakan aturan rantai tiga tahap (pangkat → fungsi cos → sudut $2x$).',
        '$y\' = 3\\cos^2(2x) \\cdot (-\\sin(2x)) \\cdot 2 = -6\\cos^2(2x)\\sin(2x)$.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkl-02-q008',
      chapterId: 'mtkl-02-turunan-fungsi',
      subjectId: 'mtkl',
      topicTag: 'Turunan Hasil Kali Trigonometri',
      difficulty: 'sedang',
      stem: 'Jika $f(x) = x^2 \\sin x$, maka nilai $f\'\\left(\\dfrac{\\pi}{2}\\right)$ adalah...',
      options: ['$\\pi$', '$\\dfrac{\\pi}{2}$', '$\\dfrac{\\pi^2}{4}$', '$0$', '$2\\pi$'],
      answerIndex: 0,
      explanationSteps: [
        'Gunakan aturan hasil kali: $f\'(x) = 2x\\sin x + x^2\\cos x$.',
        'Substitusi $x = \\frac{\\pi}{2}$ (ingat $\\sin\\frac{\\pi}{2} = 1$ dan $\\cos\\frac{\\pi}{2} = 0$): $f\'(\\frac{\\pi}{2}) = 2(\\frac{\\pi}{2})(1) + (\\frac{\\pi}{2})^2(0) = \\pi$.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkl-02-q009',
      chapterId: 'mtkl-02-turunan-fungsi',
      subjectId: 'mtkl',
      topicTag: 'Aplikasi Garis Singgung Trigonometri',
      difficulty: 'sedang',
      stem: 'Gradien garis singgung kurva $y = 2\\sin x + \\cos 2x$ di titik yang berabsis $x = \\dfrac{\\pi}{6}$ adalah...',
      options: ['$0$', '$\\sqrt{3}$', '$\\dfrac{1}{2}\\sqrt{3}$', '$2\\sqrt{3}$', '$-\\sqrt{3}$'],
      answerIndex: 0,
      explanationSteps: [
        'Hitung turunan: $y\' = 2\\cos x - 2\\sin 2x$.',
        'Substitusi $x = \\frac{\\pi}{6}$: $m = 2\\cos\\frac{\\pi}{6} - 2\\sin\\frac{\\pi}{3} = 2\\left(\\frac{\\sqrt{3}}{2}\\right) - 2\\left(\\frac{\\sqrt{3}}{2}\\right) = 0$.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkl-02-q010',
      chapterId: 'mtkl-02-turunan-fungsi',
      subjectId: 'mtkl',
      topicTag: 'Optimasi Aljabar (Aplikasi Turunan)',
      difficulty: 'hots',
      stem: 'Sebuah taman berbentuk persegi panjang akan dipagari di tiga sisinya (satu sisi menempel tembok). Jika panjang kawat pagar yang tersedia $60\\text{ m}$, luas maksimum taman yang dapat dibuat adalah...',
      options: ['$225\\text{ m}^2$', '$400\\text{ m}^2$', '$450\\text{ m}^2$', '$600\\text{ m}^2$', '$900\\text{ m}^2$'],
      answerIndex: 2,
      explanationSteps: [
        'Misalkan lebar tegak lurus tembok $x$ dan panjang sejajar tembok $y$. Maka $2x + y = 60 \\implies y = 60 - 2x$.',
        'Luas $L(x) = x(60 - 2x) = 60x - 2x^2$. Syarat maksimum $L\'(x) = 60 - 4x = 0 \\implies x = 15\\text{ m}$ dan $y = 30\\text{ m}$.',
        'Luas maksimum $= 15 \\times 30 = 450\\text{ m}^2$.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkl-02-q011',
      chapterId: 'mtkl-02-turunan-fungsi',
      subjectId: 'mtkl',
      topicTag: 'Nilai Stasioner Fungsi Trigonometri',
      difficulty: 'hots',
      stem: 'Nilai maksimum fungsi $f(x) = \\sin x + \\cos x$ pada interval $0 \\le x \\le \\pi$ dicapai pada $x = ...$ dengan nilai maksimum sebesar...',
      options: [
        '$x = \\dfrac{\\pi}{4}$ dan nilai maksimum $\\sqrt{2}$',
        '$x = \\dfrac{\\pi}{2}$ dan nilai maksimum $1$',
        '$x = \\dfrac{\\pi}{3}$ dan nilai maksimum $\\dfrac{1 + \\sqrt{3}}{2}$',
        '$x = \\dfrac{3\\pi}{4}$ dan nilai maksimum $\\sqrt{2}$',
        '$x = \\dfrac{\\pi}{6}$ dan nilai maksimum $2$',
      ],
      answerIndex: 0,
      explanationSteps: [
        'Syarat stasioner: $f\'(x) = \\cos x - \\sin x = 0 \\implies \\tan x = 1 \\implies x = \\frac{\\pi}{4}$ pada $[0, \\pi]$.',
        'Cek uji turunan kedua: $f\'\'(\\frac{\\pi}{4}) = -\\sin\\frac{\\pi}{4} - \\cos\\frac{\\pi}{4} = -\\sqrt{2} < 0$ (maksimum lokal).',
        'Nilai maksimumnya $f(\\frac{\\pi}{4}) = \\frac{\\sqrt{2}}{2} + \\frac{\\sqrt{2}}{2} = \\sqrt{2}$ (lebih besar dari ujung $f(0) = 1$ dan $f(\\pi) = -1$).',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkl-02-q012',
      chapterId: 'mtkl-02-turunan-fungsi',
      subjectId: 'mtkl',
      topicTag: 'Turunan Berantai Akar & Trigonometri',
      difficulty: 'hots',
      stem: 'Turunan pertama dari $g(x) = \\sqrt{1 + \\tan(2x)}$ adalah...',
      options: [
        '$\\dfrac{\\sec^2(2x)}{\\sqrt{1 + \\tan(2x)}}$',
        '$\\dfrac{2\\sec^2(2x)}{\\sqrt{1 + \\tan(2x)}}$',
        '$\\dfrac{\\sec^2(2x)}{2\\sqrt{1 + \\tan(2x)}}$',
        '$\\dfrac{\\sec(2x)\\tan(2x)}{\\sqrt{1 + \\tan(2x)}}$',
        '$\\dfrac{1}{2\\sqrt{1 + \\tan(2x)}}$',
      ],
      answerIndex: 0,
      explanationSteps: [
        'Tulis $g(x) = (1 + \\tan 2x)^{1/2}$.',
        'Terapkan aturan rantai: $g\'(x) = \\frac{1}{2}(1 + \\tan 2x)^{-1/2} \\cdot (2\\sec^2 2x)$.',
        'Faktor $\\frac{1}{2} \\cdot 2 = 1$ saling meniadakan, sehingga $g\'(x) = \\dfrac{\\sec^2(2x)}{\\sqrt{1 + \\tan(2x)}}$.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },

    // --- BAB 3: LIMIT FUNGSI — SELURUH SOAL UH HAL. 70-71 + APLIKASI (12 SOAL: 3 mudah, 6 sedang, 3 hots) ---
    {
      id: 'mtkl-03-q001',
      chapterId: 'mtkl-03-limit-fungsi',
      subjectId: 'mtkl',
      topicTag: 'Limit Aljabar Pemfaktoran (UH Hal. 70 No. 14)',
      difficulty: 'mudah',
      stem: 'Nilai $\\lim_{x \\to -7} \\dfrac{x^2 + 6x - 7}{x^2 + 8x + 7}$ adalah...',
      options: [
        '$-\\dfrac{4}{3}$',
        '$-\\dfrac{3}{4}$',
        '$0$',
        '$\\dfrac{3}{4}$',
        '$\\dfrac{4}{3}$',
      ],
      answerIndex: 4,
      explanationSteps: [
        'Faktorkan pembilang dan penyebut: $\\frac{(x + 7)(x - 1)}{(x + 7)(x + 1)}$.',
        'Coret $(x + 7)$ lalu substitusi $x = -7$: $\\frac{-7 - 1}{-7 + 1} = \\frac{-8}{-6} = \\frac{4}{3}$.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkl-03-q002',
      chapterId: 'mtkl-03-limit-fungsi',
      subjectId: 'mtkl',
      topicTag: 'Limit Aljabar Pemfaktoran (UH Hal. 70 No. 15)',
      difficulty: 'mudah',
      stem: 'Nilai $\\lim_{x \\to -\\frac{2}{3}} \\dfrac{3x^2 - 4x - 4}{6x^2 + 7x + 2}$ adalah...',
      options: [
        '$-\\dfrac{25}{3}$',
        '$-8$',
        '$\\dfrac{8}{3}$',
        '$8$',
        '$\\dfrac{25}{3}$',
      ],
      answerIndex: 3,
      explanationSteps: [
        'Faktorkan pembilang $3x^2 - 4x - 4 = (3x + 2)(x - 2)$ dan penyebut $6x^2 + 7x + 2 = (3x + 2)(2x + 1)$.',
        'Coret $(3x + 2)$ lalu substitusi $x = -\\frac{2}{3}$: $\\frac{-\\frac{2}{3} - 2}{2(-\\frac{2}{3}) + 1} = \\frac{-\\frac{8}{3}}{-\\frac{1}{3}} = 8$.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkl-03-q003',
      chapterId: 'mtkl-03-limit-fungsi',
      subjectId: 'mtkl',
      topicTag: 'Limit Tak Hingga Rasional (UH Hal. 71 No. 18)',
      difficulty: 'mudah',
      stem: 'Nilai $\\lim_{x \\to \\infty} \\dfrac{(2x - 1)(2x + 3)}{2 - 3x(2x - 1)}$ adalah...',
      options: [
        '$-\\dfrac{4}{7}$',
        '$-\\dfrac{1}{2}$',
        '$-\\dfrac{2}{3}$',
        '$\\dfrac{1}{2}$',
        '$\\dfrac{4}{7}$',
      ],
      answerIndex: 2,
      explanationSteps: [
        'Jabarkan pangkat tertinggi: pembilang $(2x - 1)(2x + 3) = 4x^2 + 4x - 3$ dan penyebut $2 - 3x(2x - 1) = -6x^2 + 3x + 2$.',
        'Karena derajat pembilang dan penyebut sama ($2$), nilai limit adalah rasio koefisien $x^2$: $\\frac{4}{-6} = -\\frac{2}{3}$.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkl-03-q004',
      chapterId: 'mtkl-03-limit-fungsi',
      subjectId: 'mtkl',
      topicTag: 'Limit Kiri & Kanan Grafik (UH Hal. 70 No. 13)',
      difficulty: 'sedang',
      stem: 'Diketahui grafik fungsi sepotong-sepotong $f(x)$ sebagai berikut: $f(x) = -1$ untuk $x \\le -1$; $f(x) = 0$ untuk $-1 < x \\le 2$; $f(x) = 2$ untuk $2 < x \\le 4$; dan $f(x) = 3$ untuk $x > 4$. Perhatikan pernyataan berikut:\ni) $\\lim_{x \\to -1^-} f(x) = 0$\nii) $\\lim_{x \\to -1^+} f(x) = 0$\niii) $\\lim_{x \\to 2^+} f(x) = 2$\niv) $\\lim_{x \\to 2^-} f(x) = 0$\nv) $\\lim_{x \\to 3^-} f(x) = 2$\nvi) $\\lim_{x \\to 4^+} f(x) = 4$\nvii) $\\lim_{x \\to 4^-} f(x) = 4$\nPernyataan yang benar adalah...',
      options: [
        'i), ii), iii), dan iv)',
        'i), ii), iii), dan v)',
        'ii), iii), iv), dan v)',
        'ii), iv), v), dan vi)',
        'iv), v), vi), dan vii)',
      ],
      answerIndex: 2,
      explanationSteps: [
        'Cek satu per satu: i) salah (dari kiri $-1$ nilainya $-1$); ii) benar (dari kanan $-1$ nilainya $0$); iii) benar (dari kanan $2$ nilainya $2$); iv) benar (dari kiri $2$ nilainya $0$).',
        'Lanjutkan: v) benar (di sekitar $x = 3$ nilainya $2$); vi) salah (dari kanan $4$ nilainya $3$); vii) salah (dari kiri $4$ nilainya $2$). Jadi yang benar adalah ii), iii), iv), dan v).',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkl-03-q005',
      chapterId: 'mtkl-03-limit-fungsi',
      subjectId: 'mtkl',
      topicTag: 'Limit Aljabar Bentuk Akar (UH Hal. 71 No. 16)',
      difficulty: 'sedang',
      stem: 'Nilai $\\lim_{x \\to 25} \\dfrac{x - 2\\sqrt{x} - 15}{x - 25}$ adalah...',
      options: [
        '$\\dfrac{2}{5}$',
        '$\\dfrac{4}{5}$',
        '$1$',
        '$\\dfrac{5}{4}$',
        '$\\dfrac{5}{2}$',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Faktorkan pembilang dan penyebut dalam $\\sqrt{x}$: $\\frac{(\\sqrt{x} - 5)(\\sqrt{x} + 3)}{(\\sqrt{x} - 5)(\\sqrt{x} + 5)}$.',
        'Coret $(\\sqrt{x} - 5)$ lalu substitusi $x = 25$: $\\frac{5 + 3}{5 + 5} = \\frac{8}{10} = \\frac{4}{5}$.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkl-03-q006',
      chapterId: 'mtkl-03-limit-fungsi',
      subjectId: 'mtkl',
      topicTag: 'Limit Aljabar Sekawan Akar (LKS Hal. 71 No. 17)',
      difficulty: 'sedang',
      stem: 'Nilai $\\lim_{x \\to 3} \\dfrac{x^2 - 7x + 12}{\\sqrt{2x + 2} - \\sqrt{3x - 1}}$ adalah...',
      options: [
        '$8\\sqrt{2}$',
        '$6\\sqrt{2}$',
        '$4\\sqrt{2}$',
        '$-4\\sqrt{2}$',
        '$-6\\sqrt{2}$',
      ],
      answerIndex: 2,
      explanationSteps: [
        'Faktorkan pembilang $(x - 3)(x - 4)$ dan kalikan sekawan penyebut $(\\sqrt{2x+2} + \\sqrt{3x-1})$.',
        'Penyebut menjadi $(2x + 2) - (3x - 1) = 3 - x = -(x - 3)$. Coret $(x - 3)$ sehingga tersisa $-(x - 4)(\\sqrt{2x+2} + \\sqrt{3x-1})$.',
        'Substitusi $x = 3$: $-(-1)(\\sqrt{8} + \\sqrt{8}) = 1 \\cdot (2\\sqrt{2} + 2\\sqrt{2}) = 4\\sqrt{2}$.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkl-03-q007',
      chapterId: 'mtkl-03-limit-fungsi',
      subjectId: 'mtkl',
      topicTag: 'Limit Tak Hingga Bentuk Akar (UH Hal. 71 No. 19)',
      difficulty: 'sedang',
      stem: 'Nilai $\\lim_{x \\to \\infty} \\left(4x - 3 - \\sqrt{16x^2 - 12x + 7}\\right)$ adalah...',
      options: [
        '$-\\dfrac{9}{2}$',
        '$-\\dfrac{3}{2}$',
        '$\\dfrac{3}{2}$',
        '$\\dfrac{3}{4}$',
        '$\\dfrac{9}{2}$',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Tulis $4x - 3 = \\sqrt{(4x - 3)^2} = \\sqrt{16x^2 - 24x + 9}$.',
        'Gunakan $\\frac{b - q}{2\\sqrt{a}}$ dengan $a = 16, b = -24, q = -12$: $\\frac{-24 - (-12)}{2\\sqrt{16}} = \\frac{-12}{8} = -\\frac{3}{2}$.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkl-03-q008',
      chapterId: 'mtkl-03-limit-fungsi',
      subjectId: 'mtkl',
      topicTag: 'Limit Trigonometri x → 0 (UH Hal. 71 No. 21)',
      difficulty: 'sedang',
      stem: 'Nilai $\\lim_{x \\to 0} \\dfrac{36\\tan^3 \\frac{2}{3}x}{x\\sin^2 6x}$ adalah...',
      options: [
        '$\\dfrac{1}{9}$',
        '$\\dfrac{5}{27}$',
        '$\\dfrac{8}{27}$',
        '$\\dfrac{1}{3}$',
        '$\\dfrac{2}{5}$',
      ],
      answerIndex: 2,
      explanationSteps: [
        'Pisahkan faktor: $36 \\cdot \\left(\\frac{\\tan \\frac{2}{3}x}{x}\\right) \\cdot \\left(\\frac{\\tan \\frac{2}{3}x}{\\sin 6x}\\right)^2$.',
        'Substitusi koefisien limit trigonometri: $36 \\cdot \\frac{2}{3} \\cdot \\left(\\frac{2/3}{6}\\right)^2 = 36 \\cdot \\frac{8/27}{36} = \\frac{8}{27}$.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkl-03-q009',
      chapterId: 'mtkl-03-limit-fungsi',
      subjectId: 'mtkl',
      topicTag: 'Limit Trigonometri Sudut Istimewa (UH Hal. 71 No. 20)',
      difficulty: 'sedang',
      stem: 'Nilai $\\lim_{x \\to \\frac{\\pi}{4}} \\dfrac{\\cos x - \\sin 2x \\cos x}{\\cos^2 2x}$ adalah...',
      options: [
        '$2\\sqrt{2}$',
        '$\\sqrt{2}$',
        '$\\dfrac{1}{2}\\sqrt{2}$',
        '$\\dfrac{1}{4}\\sqrt{2}$',
        '$\\dfrac{1}{8}\\sqrt{2}$',
      ],
      answerIndex: 3,
      explanationSteps: [
        'Ubah pembilang menjadi $\\cos x(1 - \\sin 2x)$ dan penyebut $\\cos^2 2x = 1 - \\sin^2 2x = (1 - \\sin 2x)(1 + \\sin 2x)$.',
        'Coret $(1 - \\sin 2x)$ lalu substitusi $x = \\frac{\\pi}{4}$: $\\frac{\\cos\\frac{\\pi}{4}}{1 + \\sin\\frac{\\pi}{2}} = \\frac{\\frac{1}{2}\\sqrt{2}}{1 + 1} = \\frac{1}{4}\\sqrt{2}$.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkl-03-q010',
      chapterId: 'mtkl-03-limit-fungsi',
      subjectId: 'mtkl',
      topicTag: 'Limit Trigonometri Campuran Akar (UH Hal. 71 No. 22)',
      difficulty: 'hots',
      stem: 'Nilai $\\lim_{x \\to 1} \\dfrac{\\tan(x - 1)\\sin(1 - \\sqrt{x})}{x^2 - 2x + 1}$ adalah...',
      options: [
        '$-1$',
        '$-\\dfrac{1}{2}$',
        '$0$',
        '$\\dfrac{1}{2}$',
        '$1$',
      ],
      answerIndex: 1,
      explanationSteps: [
        'Faktorkan penyebut $x^2 - 2x + 1 = (x - 1)^2 = (x - 1)(\\sqrt{x} - 1)(\\sqrt{x} + 1) = -(x - 1)(1 - \\sqrt{x})(\\sqrt{x} + 1)$.',
        'Pisahkan limit: $\\lim_{x \\to 1} \\frac{\\tan(x-1)}{x-1} \\cdot \\frac{\\sin(1 - \\sqrt{x})}{-(1 - \\sqrt{x})} \\cdot \\frac{1}{\\sqrt{x} + 1}$.',
        'Hitung hasil perkaliannya: $1 \\cdot (-1) \\cdot \\frac{1}{1 + 1} = -\\frac{1}{2}$.',
      ],
      shuffleOptions: false,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkl-03-q011',
      chapterId: 'mtkl-03-limit-fungsi',
      subjectId: 'mtkl',
      topicTag: 'Aplikasi Limit Tak Hingga (Model Populasi)',
      difficulty: 'hots',
      stem: 'Jumlah bakteri (dalam ribuan) pada suatu kultur setelah $t$ jam dimodelkan oleh $P(t) = \\dfrac{120t^2 + 40t}{3t^2 + 5t + 8}$. Batas maksimum jumlah bakteri dalam jangka waktu yang sangat lama ($t \\to \\infty$) adalah...',
      options: [
        '$15\\text{ ribu}$',
        '$24\\text{ ribu}$',
        '$40\\text{ ribu}$',
        '$60\\text{ ribu}$',
        '$120\\text{ ribu}$',
      ],
      answerIndex: 2,
      explanationSteps: [
        'Batas jangka panjang dihitung dengan limit tak hingga: $\\lim_{t \\to \\infty} \\frac{120t^2 + 40t}{3t^2 + 5t + 8}$.',
        'Karena derajat pembilang dan penyebut sama ($t^2$), hasilnya adalah $\\frac{120}{3} = 40$ (ribu bakteri).',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
    {
      id: 'mtkl-03-q012',
      chapterId: 'mtkl-03-limit-fungsi',
      subjectId: 'mtkl',
      topicTag: 'Limit Trigonometri (1 - cos)',
      difficulty: 'hots',
      stem: 'Nilai $\\lim_{x \\to 0} \\dfrac{1 - \\cos 4x}{x \\tan 2x}$ adalah...',
      options: ['$1$', '$2$', '$4$', '$8$', '$16$'],
      answerIndex: 2,
      explanationSteps: [
        'Ubah pembilang dengan identitas $1 - \\cos 4x = 2\\sin^2(2x) = 2\\sin(2x)\\sin(2x)$.',
        'Substitusi ke limit: $\\lim_{x \\to 0} 2 \\cdot \\frac{\\sin 2x}{x} \\cdot \\frac{\\sin 2x}{\\tan 2x} = 2 \\cdot 2 \\cdot \\frac{2}{2} = 4$.',
      ],
      shuffleOptions: true,
      tryoutEligible: false,
      source: 'curated',
    },
  ],
};
