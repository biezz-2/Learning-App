import React from 'react';

interface ConceptDiagramProps {
  diagramId: string;
  caption: string;
}

/**
 * Ilustrasi vektor editorial ringan (inline SVG <= 20 KB) untuk ke-18 bab kurikulum.
 * Menggunakan palet buku catatan hangat dengan kontras tinggi.
 */
function renderDiagramSvg(diagramId: string): React.ReactNode {
  switch (diagramId) {
    case 'mat-01-fungsi-parabola':
      return (
        <svg viewBox="0 0 560 220" className="h-auto w-full" role="img" aria-label="Grafik fungsi linear dan parabola kuadrat dengan titik puncak">
          <rect x="0" y="0" width="560" height="220" rx="8" fill="#FFFFFF" />
          <g stroke="#E6E2D8" strokeWidth="1">
            <line x1="60" y1="30" x2="60" y2="190" />
            <line x1="160" y1="30" x2="160" y2="190" />
            <line x1="260" y1="30" x2="260" y2="190" />
            <line x1="360" y1="30" x2="360" y2="190" />
            <line x1="460" y1="30" x2="460" y2="190" />
            <line x1="40" y1="60" x2="520" y2="60" />
            <line x1="40" y1="115" x2="520" y2="115" />
            <line x1="40" y1="170" x2="520" y2="170" />
          </g>
          {/* Sumbu */}
          <line x1="50" y1="170" x2="515" y2="170" stroke="#18181B" strokeWidth="1.5" />
          <line x1="80" y1="25" x2="80" y2="190" stroke="#18181B" strokeWidth="1.5" />
          {/* Kurva parabola */}
          <path d="M 100 170 Q 260 -15 420 170" fill="none" stroke="#1D4ED8" strokeWidth="2.5" />
          {/* Garis linear */}
          <line x1="80" y1="150" x2="470" y2="55" stroke="#047857" strokeWidth="2" strokeDasharray="6 4" />
          {/* Titik puncak */}
          <line x1="260" y1="77" x2="260" y2="170" stroke="#9A4307" strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="260" cy="77" r="5" fill="#9A4307" />
          <text x="272" y="72" fontSize="12" fill="#18181B" fontWeight="600">Titik Puncak (xₚ, yₚ)</text>
          <text x="266" y="186" fontSize="11" fill="#57534E">xₚ = -b / 2a</text>
          <text x="430" y="50" fontSize="11" fill="#047857" fontWeight="600">f(x) = mx + c</text>
          <text x="382" y="128" fontSize="11" fill="#1D4ED8" fontWeight="600">g(x) = ax² + bx + c</text>
        </svg>
      );

    case 'mat-02-geometri-segitiga':
      return (
        <svg viewBox="0 0 560 220" className="h-auto w-full" role="img" aria-label="Diagram segitiga siku-siku Pythagoras dan lingkaran bersudut pusat">
          <rect x="0" y="0" width="560" height="220" rx="8" fill="#FFFFFF" />
          {/* Segitiga siku-siku */}
          <polygon points="70,175 230,175 230,55" fill="#F4F2EC" stroke="#1D4ED8" strokeWidth="2.2" />
          <rect x="216" y="161" width="14" height="14" fill="none" stroke="#18181B" strokeWidth="1.5" />
          <text x="145" y="194" fontSize="12" fill="#18181B" fontWeight="600">a</text>
          <text x="240" y="120" fontSize="12" fill="#18181B" fontWeight="600">b</text>
          <text x="128" y="108" fontSize="12" fill="#1D4ED8" fontWeight="700">c = √(a²+b²)</text>
          <text x="95" y="166" fontSize="11" fill="#9A4307" fontWeight="600">θ</text>
          {/* Lingkaran & juring */}
          <circle cx="415" cy="115" r="70" fill="#F4F2EC" stroke="#18181B" strokeWidth="1.8" />
          <path d="M 415 115 L 485 115 A 70 70 0 0 0 450 54 Z" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="2" />
          <circle cx="415" cy="115" r="3.5" fill="#18181B" />
          <text x="435" y="106" fontSize="11" fill="#1D4ED8" fontWeight="600">α</text>
          <text x="445" y="132" fontSize="11" fill="#18181B">r</text>
          <text x="355" y="205" fontSize="11" fill="#57534E">Luas Juring = (α/360°) · πr²</text>
        </svg>
      );

    case 'mat-03-distribusi-peluang':
      return (
        <svg viewBox="0 0 560 220" className="h-auto w-full" role="img" aria-label="Diagram batang distribusi data, mean, median, dan ruang sampel peluang">
          <rect x="0" y="0" width="560" height="220" rx="8" fill="#FFFFFF" />
          <line x1="55" y1="175" x2="310" y2="175" stroke="#18181B" strokeWidth="1.5" />
          <rect x="75" y="135" width="32" height="40" fill="#E6E2D8" stroke="#857F72" />
          <rect x="120" y="95" width="32" height="80" fill="#BFDBFE" stroke="#1D4ED8" />
          <rect x="165" y="55" width="32" height="120" fill="#1D4ED8" />
          <rect x="210" y="85" width="32" height="90" fill="#BFDBFE" stroke="#1D4ED8" />
          <rect x="255" y="125" width="32" height="50" fill="#E6E2D8" stroke="#857F72" />
          <line x1="181" y1="40" x2="181" y2="175" stroke="#9A4307" strokeWidth="1.8" strokeDasharray="4 3" />
          <text x="150" y="32" fontSize="11" fill="#9A4307" fontWeight="600">Median / Modus</text>
          <text x="115" y="198" fontSize="11" fill="#57534E">Distribusi Frekuensi Data</text>
          {/* Diagram Venn Peluang */}
          <circle cx="410" cy="115" r="52" fill="#DBEAFE" fillOpacity="0.65" stroke="#1D4ED8" strokeWidth="1.8" />
          <circle cx="465" cy="115" r="52" fill="#D1FAE5" fillOpacity="0.65" stroke="#047857" strokeWidth="1.8" />
          <text x="385" y="118" fontSize="12" fill="#1D4ED8" fontWeight="700">A</text>
          <text x="482" y="118" fontSize="12" fill="#047857" fontWeight="700">B</text>
          <text x="424" y="118" fontSize="11" fill="#18181B" fontWeight="600">A∩B</text>
          <text x="368" y="198" fontSize="11" fill="#57534E">P(A∪B) = P(A) + P(B) - P(A∩B)</text>
        </svg>
      );

    case 'lbi-01-struktur-paragraf':
      return (
        <svg viewBox="0 0 560 200" className="h-auto w-full" role="img" aria-label="Peta struktur paragraf deduktif, induktif, dan kalimat penjelas">
          <rect x="0" y="0" width="560" height="200" rx="8" fill="#FFFFFF" />
          {/* Deduktif */}
          <rect x="35" y="30" width="220" height="42" rx="6" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.6" />
          <text x="145" y="55" textAnchor="middle" fontSize="12" fill="#18181B" fontWeight="700">Kalimat Utama (Umum)</text>
          <rect x="35" y="84" width="220" height="28" rx="4" fill="#F4F2EC" stroke="#E6E2D8" />
          <text x="145" y="102" textAnchor="middle" fontSize="11" fill="#57534E">Bukti / Data Penjelas 1</text>
          <rect x="35" y="120" width="220" height="28" rx="4" fill="#F4F2EC" stroke="#E6E2D8" />
          <text x="145" y="138" textAnchor="middle" fontSize="11" fill="#57534E">Contoh / Fakta Penjelas 2</text>
          <text x="145" y="174" textAnchor="middle" fontSize="12" fill="#1D4ED8" fontWeight="600">Paragraf Deduktif</text>
          {/* Induktif */}
          <rect x="305" y="30" width="220" height="28" rx="4" fill="#F4F2EC" stroke="#E6E2D8" />
          <text x="415" y="48" textAnchor="middle" fontSize="11" fill="#57534E">Fakta Khusus 1</text>
          <rect x="305" y="66" width="220" height="28" rx="4" fill="#F4F2EC" stroke="#E6E2D8" />
          <text x="415" y="84" textAnchor="middle" fontSize="11" fill="#57534E">Fakta Khusus 2</text>
          <rect x="305" y="106" width="220" height="42" rx="6" fill="#D1FAE5" stroke="#047857" strokeWidth="1.6" />
          <text x="415" y="131" textAnchor="middle" fontSize="12" fill="#18181B" fontWeight="700">Simpulan / Ide Pokok</text>
          <text x="415" y="174" textAnchor="middle" fontSize="12" fill="#047857" fontWeight="600">Paragraf Induktif</text>
        </svg>
      );

    case 'lbi-02-tangga-inferensi':
      return (
        <svg viewBox="0 0 560 200" className="h-auto w-full" role="img" aria-label="Diagram alur menyusun inferensi sahih dari bukti teks">
          <rect x="0" y="0" width="560" height="200" rx="8" fill="#FFFFFF" />
          <rect x="30" y="66" width="145" height="68" rx="6" fill="#F4F2EC" stroke="#857F72" strokeWidth="1.5" />
          <text x="102" y="96" textAnchor="middle" fontSize="12" fill="#18181B" fontWeight="700">1. Bukti Tersurat</text>
          <text x="102" y="114" textAnchor="middle" fontSize="10.5" fill="#57534E">Fakta, diksi, & data teks</text>
          <path d="M 182 100 L 208 100" stroke="#18181B" strokeWidth="2" />
          <polygon points="208,95 218,100 208,105" fill="#18181B" />
          <rect x="220" y="66" width="145" height="68" rx="6" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.6" />
          <text x="292" y="96" textAnchor="middle" fontSize="12" fill="#18181B" fontWeight="700">2. Hubungan Logis</text>
          <text x="292" y="114" textAnchor="middle" fontSize="10.5" fill="#1D4ED8">Sebab-akibat & kontras</text>
          <path d="M 372 100 L 398 100" stroke="#18181B" strokeWidth="2" />
          <polygon points="398,95 408,100 398,105" fill="#18181B" />
          <rect x="410" y="66" width="125" height="68" rx="6" fill="#D1FAE5" stroke="#047857" strokeWidth="1.6" />
          <text x="472" y="96" textAnchor="middle" fontSize="12" fill="#18181B" fontWeight="700">3. Inferensi</text>
          <text x="472" y="114" textAnchor="middle" fontSize="10.5" fill="#047857">Sahih, bukan asumsi</text>
          <text x="280" y="172" textAnchor="middle" fontSize="11" fill="#9A4307">Hindari melompat jauh melampaui batas bukti bacaan</text>
        </svg>
      );

    case 'lbi-03-evaluasi-argumen':
      return (
        <svg viewBox="0 0 560 200" className="h-auto w-full" role="img" aria-label="Kerangka evaluasi argumen: Klaim, Bukti, dan Asumsi">
          <rect x="0" y="0" width="560" height="200" rx="8" fill="#FFFFFF" />
          <rect x="190" y="24" width="180" height="44" rx="6" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.8" />
          <text x="280" y="50" textAnchor="middle" fontSize="13" fill="#18181B" fontWeight="700">Klaim Utama Penulis</text>
          <line x1="230" y1="68" x2="145" y2="112" stroke="#857F72" strokeWidth="1.6" />
          <line x1="330" y1="68" x2="415" y2="112" stroke="#857F72" strokeWidth="1.6" />
          <rect x="45" y="112" width="200" height="58" rx="6" fill="#D1FAE5" stroke="#047857" strokeWidth="1.5" />
          <text x="145" y="136" textAnchor="middle" fontSize="12" fill="#18181B" fontWeight="700">Memperkuat Argumen</text>
          <text x="145" y="154" textAnchor="middle" fontSize="10.5" fill="#047857">Data relevan + kelompok pembanding</text>
          <rect x="315" y="112" width="200" height="58" rx="6" fill="#FEE2E2" stroke="#B91C1C" strokeWidth="1.5" />
          <text x="415" y="136" textAnchor="middle" fontSize="12" fill="#18181B" fontWeight="700">Memperlemah Argumen</text>
          <text x="415" y="154" textAnchor="middle" fontSize="10.5" fill="#B91C1C">Sebab alternatif + sampel bias</text>
        </svg>
      );

    case 'pu-01-logika-deduktif':
      return (
        <svg viewBox="0 0 560 200" className="h-auto w-full" role="img" aria-label="Peta kaidah Modus Ponens, Modus Tollens, dan jebakan Konvers">
          <rect x="0" y="0" width="560" height="200" rx="8" fill="#FFFFFF" />
          <rect x="30" y="28" width="155" height="140" rx="6" fill="#D1FAE5" stroke="#047857" strokeWidth="1.5" />
          <text x="107" y="54" textAnchor="middle" fontSize="12" fill="#047857" fontWeight="700">SAHIH: Ponens</text>
          <text x="107" y="88" textAnchor="middle" fontSize="12" fill="#18181B">p → q</text>
          <text x="107" y="110" textAnchor="middle" fontSize="12" fill="#18181B">p terjadi</text>
          <line x1="65" y1="122" x2="150" y2="122" stroke="#047857" strokeWidth="1.5" />
          <text x="107" y="144" textAnchor="middle" fontSize="13" fill="#18181B" fontWeight="700">∴ q pasti benar</text>

          <rect x="202" y="28" width="155" height="140" rx="6" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.5" />
          <text x="279" y="54" textAnchor="middle" fontSize="12" fill="#1D4ED8" fontWeight="700">SAHIH: Tollens</text>
          <text x="279" y="88" textAnchor="middle" fontSize="12" fill="#18181B">p → q</text>
          <text x="279" y="110" textAnchor="middle" fontSize="12" fill="#18181B">¬q terjadi</text>
          <line x1="237" y1="122" x2="322" y2="122" stroke="#1D4ED8" strokeWidth="1.5" />
          <text x="279" y="144" textAnchor="middle" fontSize="13" fill="#18181B" fontWeight="700">∴ ¬p pasti benar</text>

          <rect x="374" y="28" width="156" height="140" rx="6" fill="#FEE2E2" stroke="#B91C1C" strokeWidth="1.5" />
          <text x="452" y="54" textAnchor="middle" fontSize="12" fill="#B91C1C" fontWeight="700">JEBAKAN: Konvers</text>
          <text x="452" y="88" textAnchor="middle" fontSize="12" fill="#18181B">p → q</text>
          <text x="452" y="110" textAnchor="middle" fontSize="12" fill="#18181B">q terjadi</text>
          <line x1="410" y1="122" x2="495" y2="122" stroke="#B91C1C" strokeWidth="1.5" />
          <text x="452" y="144" textAnchor="middle" fontSize="12" fill="#B91C1C" fontWeight="700">✗ Tidak bisa simp. p</text>
        </svg>
      );

    case 'pu-02-generalisasi-induktif':
      return (
        <svg viewBox="0 0 560 200" className="h-auto w-full" role="img" aria-label="Spektrum penilaian simpulan induktif dari Pasti Salah hingga Pasti Benar">
          <rect x="0" y="0" width="560" height="200" rx="8" fill="#FFFFFF" />
          <line x1="50" y1="100" x2="510" y2="100" stroke="#857F72" strokeWidth="3" />
          <circle cx="85" cy="100" r="10" fill="#B91C1C" />
          <circle cx="215" cy="100" r="10" fill="#857F72" />
          <circle cx="345" cy="100" r="10" fill="#9A4307" />
          <circle cx="475" cy="100" r="10" fill="#047857" />
          <text x="85" y="132" textAnchor="middle" fontSize="11.5" fill="#B91C1C" fontWeight="700">Pasti Salah</text>
          <text x="85" y="148" textAnchor="middle" fontSize="10" fill="#57534E">Kontradiksi teks</text>
          <text x="215" y="132" textAnchor="middle" fontSize="11.5" fill="#57534E" fontWeight="700">Tidak Relevan</text>
          <text x="215" y="148" textAnchor="middle" fontSize="10" fill="#57534E">Di luar bahasan</text>
          <text x="345" y="132" textAnchor="middle" fontSize="11.5" fill="#9A4307" fontWeight="700">Mungkin Benar</text>
          <text x="345" y="148" textAnchor="middle" fontSize="10" fill="#57534E">Selaras tren data</text>
          <text x="475" y="132" textAnchor="middle" fontSize="11.5" fill="#047857" fontWeight="700">Pasti Benar</text>
          <text x="475" y="148" textAnchor="middle" fontSize="10" fill="#57534E">Tercakup penuh</text>
          <text x="280" y="54" textAnchor="middle" fontSize="12" fill="#18181B" fontWeight="600">Spektrum Kualitas Simpulan Penalaran Induktif</text>
        </svg>
      );

    case 'pu-03-deret-rasio':
      return (
        <svg viewBox="0 0 560 200" className="h-auto w-full" role="img" aria-label="Pola selisih bertingkat pada barisan bilangan">
          <rect x="0" y="0" width="560" height="200" rx="8" fill="#FFFFFF" />
          {[3, 5, 9, 15, 23, 33].map((val, idx) => {
            const x = 65 + idx * 82;
            return (
              <g key={val}>
                <circle cx={x} cy="62" r="22" fill={idx === 5 ? '#DBEAFE' : '#F4F2EC'} stroke={idx === 5 ? '#1D4ED8' : '#18181B'} strokeWidth="1.8" />
                <text x={x} y="67" textAnchor="middle" fontSize="14" fontWeight="700" fill="#18181B">{val}</text>
              </g>
            );
          })}
          {['+2', '+4', '+6', '+8', '+10'].map((diff, idx) => {
            const x1 = 78 + idx * 82;
            const x2 = 134 + idx * 82;
            const xm = (x1 + x2) / 2;
            return (
              <g key={diff}>
                <path d={`M ${x1} 88 Q ${xm} 122 ${x2} 88`} fill="none" stroke="#1D4ED8" strokeWidth="1.6" />
                <text x={xm} y="128" textAnchor="middle" fontSize="11.5" fill="#1D4ED8" fontWeight="700">{diff}</text>
              </g>
            );
          })}
          <text x="280" y="166" textAnchor="middle" fontSize="11.5" fill="#9A4307" fontWeight="600">Selisih tingkat kedua konstan (+2 setiap langkah)</text>
        </svg>
      );

    case 'fis-01-grafik-vt':
      return (
        <svg viewBox="0 0 560 210" className="h-auto w-full" role="img" aria-label="Grafik kecepatan terhadap waktu v-t dan lintasan gerak parabola">
          <rect x="0" y="0" width="560" height="210" rx="8" fill="#FFFFFF" />
          {/* Grafik v-t */}
          <line x1="55" y1="170" x2="255" y2="170" stroke="#18181B" strokeWidth="1.6" />
          <line x1="55" y1="35" x2="55" y2="170" stroke="#18181B" strokeWidth="1.6" />
          <polygon points="55,170 55,120 225,55 225,170" fill="#DBEAFE" fillOpacity="0.7" />
          <line x1="55" y1="120" x2="225" y2="55" stroke="#1D4ED8" strokeWidth="2.5" />
          <text x="145" y="132" textAnchor="middle" fontSize="11.5" fill="#1D4ED8" fontWeight="700">Luas = Jarak (s)</text>
          <text x="145" y="74" fontSize="11" fill="#9A4307" fontWeight="600">Gradien = a</text>
          <text x="40" y="42" fontSize="11" fill="#18181B" fontWeight="600">v</text>
          <text x="252" y="184" fontSize="11" fill="#18181B" fontWeight="600">t</text>
          {/* Gerak Parabola */}
          <line x1="305" y1="170" x2="520" y2="170" stroke="#18181B" strokeWidth="1.6" />
          <path d="M 320 170 Q 415 20 510 170" fill="none" stroke="#047857" strokeWidth="2.4" />
          <circle cx="415" cy="95" r="4.5" fill="#9A4307" />
          <text x="415" y="82" textAnchor="middle" fontSize="11" fill="#9A4307" fontWeight="600">Puncak (vᵧ = 0)</text>
          <text x="415" y="190" textAnchor="middle" fontSize="11" fill="#57534E">Jarak mendatar R = (v₀² sin 2θ)/g</text>
        </svg>
      );

    case 'fis-02-gaya-energi':
      return (
        <svg viewBox="0 0 560 210" className="h-auto w-full" role="img" aria-label="Diagram benda bebas pada bidang miring dengan vektor gaya normal, berat, dan gesek">
          <rect x="0" y="0" width="560" height="210" rx="8" fill="#FFFFFF" />
          <polygon points="80,175 460,175 460,65" fill="#F4F2EC" stroke="#857F72" strokeWidth="1.8" />
          {/* Balok */}
          <g transform="translate(275,118) rotate(-16)">
            <rect x="-28" y="-22" width="56" height="36" rx="4" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="2" />
            <text x="0" y="2" textAnchor="middle" fontSize="12" fill="#18181B" fontWeight="700">m</text>
            {/* Normal */}
            <line x1="0" y1="-22" x2="0" y2="-65" stroke="#047857" strokeWidth="2.2" />
            <text x="8" y="-56" fontSize="11.5" fill="#047857" fontWeight="700">N = mg cos θ</text>
            {/* Gesek */}
            <line x1="28" y1="-4" x2="80" y2="-4" stroke="#9A4307" strokeWidth="2.2" />
            <text x="86" y="0" fontSize="11" fill="#9A4307" fontWeight="700">fₖ</text>
            {/* mg sin */}
            <line x1="-28" y1="-4" x2="-92" y2="-4" stroke="#B91C1C" strokeWidth="2.2" />
            <text x="-152" y="0" fontSize="11" fill="#B91C1C" fontWeight="700">mg sin θ</text>
          </g>
          <text x="155" y="167" fontSize="12" fill="#18181B" fontWeight="600">θ</text>
          <text x="280" y="198" textAnchor="middle" fontSize="11" fill="#57534E">ΣF = m · a  |  EM₁ = EM₂ (tanpa gesekan)</text>
        </svg>
      );

    case 'fis-03-rangkaian-listrik':
      return (
        <svg viewBox="0 0 560 210" className="h-auto w-full" role="img" aria-label="Skema perbandingan rangkaian resistor seri dan paralel">
          <rect x="0" y="0" width="560" height="210" rx="8" fill="#FFFFFF" />
          {/* Seri */}
          <rect x="35" y="35" width="220" height="125" rx="6" fill="none" stroke="#18181B" strokeWidth="1.8" />
          <rect x="80" y="23" width="52" height="24" rx="3" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.8" />
          <text x="106" y="39" textAnchor="middle" fontSize="11" fontWeight="700" fill="#18181B">R₁</text>
          <rect x="160" y="23" width="52" height="24" rx="3" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.8" />
          <text x="186" y="39" textAnchor="middle" fontSize="11" fontWeight="700" fill="#18181B">R₂</text>
          <text x="145" y="184" textAnchor="middle" fontSize="11.5" fill="#1D4ED8" fontWeight="700">Seri: Rₛ = R₁ + R₂ (I sama)</text>
          {/* Paralel */}
          <line x1="315" y1="95" x2="350" y2="95" stroke="#18181B" strokeWidth="1.8" />
          <line x1="485" y1="95" x2="520" y2="95" stroke="#18181B" strokeWidth="1.8" />
          <rect x="350" y="45" width="135" height="100" fill="none" stroke="#18181B" strokeWidth="1.8" />
          <rect x="392" y="33" width="52" height="24" rx="3" fill="#D1FAE5" stroke="#047857" strokeWidth="1.8" />
          <text x="418" y="49" textAnchor="middle" fontSize="11" fontWeight="700" fill="#18181B">R₁</text>
          <rect x="392" y="133" width="52" height="24" rx="3" fill="#D1FAE5" stroke="#047857" strokeWidth="1.8" />
          <text x="418" y="149" textAnchor="middle" fontSize="11" fontWeight="700" fill="#18181B">R₂</text>
          <text x="418" y="184" textAnchor="middle" fontSize="11.5" fill="#047857" fontWeight="700">Paralel: 1/Rₚ = 1/R₁ + 1/R₂ (V sama)</text>
        </svg>
      );

    case 'kim-01-jembatan-mol':
      return (
        <svg viewBox="0 0 560 210" className="h-auto w-full" role="img" aria-label="Diagram jembatan mol menghubungkan massa, partikel, volume STP, dan molaritas">
          <rect x="0" y="0" width="560" height="210" rx="8" fill="#FFFFFF" />
          <circle cx="280" cy="105" r="38" fill="#1D4ED8" />
          <text x="280" y="102" textAnchor="middle" fontSize="14" fill="#FFFFFF" fontWeight="700">MOL (n)</text>
          <text x="280" y="119" textAnchor="middle" fontSize="10" fill="#DBEAFE">Pusat Konversi</text>
          {/* 4 cabang */}
          <line x1="150" y1="50" x2="246" y2="88" stroke="#857F72" strokeWidth="1.8" />
          <line x1="410" y1="50" x2="314" y2="88" stroke="#857F72" strokeWidth="1.8" />
          <line x1="150" y1="160" x2="246" y2="122" stroke="#857F72" strokeWidth="1.8" />
          <line x1="410" y1="160" x2="314" y2="122" stroke="#857F72" strokeWidth="1.8" />
          <rect x="35" y="26" width="130" height="44" rx="6" fill="#F4F2EC" stroke="#18181B" />
          <text x="100" y="45" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#18181B">Massa (gram)</text>
          <text x="100" y="61" textAnchor="middle" fontSize="10.5" fill="#57534E">n = m / Mr</text>
          <rect x="395" y="26" width="130" height="44" rx="6" fill="#F4F2EC" stroke="#18181B" />
          <text x="460" y="45" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#18181B">Volume Gas STP</text>
          <text x="460" y="61" textAnchor="middle" fontSize="10.5" fill="#57534E">n = V / 22,4 L</text>
          <rect x="35" y="140" width="130" height="44" rx="6" fill="#F4F2EC" stroke="#18181B" />
          <text x="100" y="159" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#18181B">Jumlah Partikel</text>
          <text x="100" y="175" textAnchor="middle" fontSize="10.5" fill="#57534E">n = N / 6,02×10²³</text>
          <rect x="395" y="140" width="130" height="44" rx="6" fill="#F4F2EC" stroke="#18181B" />
          <text x="460" y="159" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#18181B">Larutan (Molar)</text>
          <text x="460" y="175" textAnchor="middle" fontSize="10.5" fill="#57534E">n = M × V(L)</text>
        </svg>
      );

    case 'kim-02-koligatif-diagram':
      return (
        <svg viewBox="0 0 560 210" className="h-auto w-full" role="img" aria-label="Diagram fase pelarut murni dan larutan menunjukkan ΔTf dan ΔTb">
          <rect x="0" y="0" width="560" height="210" rx="8" fill="#FFFFFF" />
          <line x1="70" y1="175" x2="500" y2="175" stroke="#18181B" strokeWidth="1.6" />
          <line x1="70" y1="30" x2="70" y2="175" stroke="#18181B" strokeWidth="1.6" />
          {/* Garis 1 atm */}
          <line x1="70" y1="88" x2="480" y2="88" stroke="#9A4307" strokeWidth="1.4" strokeDasharray="5 4" />
          <text x="485" y="92" fontSize="10.5" fill="#9A4307" fontWeight="600">1 atm</text>
          {/* Kurva pelarut murni */}
          <path d="M 150 160 Q 220 120 230 35" fill="none" stroke="#18181B" strokeWidth="2" />
          <path d="M 218 122 Q 330 105 405 42" fill="none" stroke="#18181B" strokeWidth="2" />
          {/* Kurva larutan */}
          <path d="M 125 162 Q 195 125 205 42" fill="none" stroke="#1D4ED8" strokeWidth="2" strokeDasharray="6 3" />
          <path d="M 193 130 Q 350 116 445 50" fill="none" stroke="#1D4ED8" strokeWidth="2" strokeDasharray="6 3" />
          <text x="155" y="194" fontSize="11" fill="#1D4ED8" fontWeight="700">← ΔTf (Titik beku turun)</text>
          <text x="340" y="194" fontSize="11" fill="#047857" fontWeight="700">ΔTb (Titik didih naik) →</text>
          <text x="45" y="40" fontSize="11" fill="#18181B" fontWeight="600">P</text>
        </svg>
      );

    case 'kim-03-skala-ph':
      return (
        <svg viewBox="0 0 560 190" className="h-auto w-full" role="img" aria-label="Skala pH 0 sampai 14 untuk asam, netral, dan basa">
          <rect x="0" y="0" width="560" height="190" rx="8" fill="#FFFFFF" />
          <rect x="40" y="70" width="225" height="32" rx="4" fill="#FEE2E2" stroke="#B91C1C" />
          <rect x="265" y="70" width="30" height="32" fill="#F4F2EC" stroke="#18181B" />
          <rect x="295" y="70" width="225" height="32" rx="4" fill="#DBEAFE" stroke="#1D4ED8" />
          <text x="150" y="90" textAnchor="middle" fontSize="12" fill="#B91C1C" fontWeight="700">ASAM (pH &lt; 7)</text>
          <text x="280" y="90" textAnchor="middle" fontSize="12" fill="#18181B" fontWeight="700">7</text>
          <text x="408" y="90" textAnchor="middle" fontSize="12" fill="#1D4ED8" fontWeight="700">BASA (pH &gt; 7)</text>
          <text x="45" y="122" fontSize="11" fill="#57534E">pH 0 ([H⁺] tinggi)</text>
          <text x="280" y="122" textAnchor="middle" fontSize="11" fill="#18181B">Netral</text>
          <text x="515" y="122" textAnchor="end" fontSize="11" fill="#57534E">pH 14 ([OH⁻] tinggi)</text>
          <text x="280" y="160" textAnchor="middle" fontSize="11.5" fill="#047857" fontWeight="600">Penyangga menjaga pH tetap stabil di sekitar pKa ± 1</text>
        </svg>
      );

    case 'bio-01-struktur-sel':
      return (
        <svg viewBox="0 0 560 210" className="h-auto w-full" role="img" aria-label="Diagram skematis organel sel eukariotik">
          <rect x="0" y="0" width="560" height="210" rx="8" fill="#FFFFFF" />
          <ellipse cx="280" cy="105" rx="190" ry="82" fill="#F4F2EC" stroke="#047857" strokeWidth="2.5" />
          <circle cx="220" cy="100" r="34" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="2" />
          <text x="220" y="104" textAnchor="middle" fontSize="11.5" fill="#18181B" fontWeight="700">Nukleus</text>
          {/* Mitokondria */}
          <ellipse cx="365" cy="78" rx="34" ry="16" fill="#FEF3C7" stroke="#9A4307" strokeWidth="1.8" />
          <text x="365" y="82" textAnchor="middle" fontSize="10.5" fill="#9A4307" fontWeight="700">Mitokondria</text>
          {/* Golgi */}
          <rect x="320" y="120" width="70" height="26" rx="10" fill="#D1FAE5" stroke="#047857" strokeWidth="1.6" />
          <text x="355" y="137" textAnchor="middle" fontSize="10.5" fill="#047857" fontWeight="700">Golgi</text>
          {/* RE */}
          <path d="M 140 85 Q 160 115 140 142" fill="none" stroke="#1D4ED8" strokeWidth="3" />
          <text x="128" y="160" fontSize="10.5" fill="#1D4ED8" fontWeight="600">RE Kasar</text>
          <text x="280" y="202" textAnchor="middle" fontSize="11" fill="#57534E">Membran plasma selektif permeabel mengatur osmosis &amp; transpor aktif</text>
        </svg>
      );

    case 'bio-02-mitosis-meiosis':
      return (
        <svg viewBox="0 0 560 205" className="h-auto w-full" role="img" aria-label="Perbandingan pembelahan Mitosis (2 sel 2n) dan Meiosis (4 sel n)">
          <rect x="0" y="0" width="560" height="205" rx="8" fill="#FFFFFF" />
          {/* Mitosis */}
          <text x="140" y="28" textAnchor="middle" fontSize="12.5" fill="#1D4ED8" fontWeight="700">Mitosis (Sel Somatis)</text>
          <circle cx="140" cy="64" r="22" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.8" />
          <text x="140" y="69" textAnchor="middle" fontSize="12" fontWeight="700" fill="#18181B">2n</text>
          <line x1="126" y1="84" x2="95" y2="122" stroke="#857F72" strokeWidth="1.8" />
          <line x1="154" y1="84" x2="185" y2="122" stroke="#857F72" strokeWidth="1.8" />
          <circle cx="95" cy="146" r="20" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.8" />
          <text x="95" y="151" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#18181B">2n</text>
          <circle cx="185" cy="146" r="20" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.8" />
          <text x="185" y="151" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#18181B">2n</text>
          <text x="140" y="188" textAnchor="middle" fontSize="11" fill="#57534E">2 sel identik</text>
          {/* Meiosis */}
          <text x="415" y="28" textAnchor="middle" fontSize="12.5" fill="#047857" fontWeight="700">Meiosis (Gamet)</text>
          <circle cx="415" cy="58" r="20" fill="#D1FAE5" stroke="#047857" strokeWidth="1.8" />
          <text x="415" y="63" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#18181B">2n</text>
          <line x1="400" y1="76" x2="355" y2="104" stroke="#857F72" strokeWidth="1.5" />
          <line x1="430" y1="76" x2="475" y2="104" stroke="#857F72" strokeWidth="1.5" />
          {[320, 385, 445, 510].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy="148" r="17" fill="#D1FAE5" stroke="#047857" strokeWidth="1.6" />
              <text x={cx} y="152" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#18181B">n</text>
            </g>
          ))}
          <text x="415" y="188" textAnchor="middle" fontSize="11" fill="#57534E">4 gamet haploid bervariasi</text>
        </svg>
      );

    case 'mtkw-01-pencacahan-pohon':
      return (
        <svg viewBox="0 0 560 215" className="h-auto w-full" role="img" aria-label="Perbandingan Aturan Perkalian, Permutasi (urutan penting), dan Kombinasi (urutan diabaikan)">
          <rect x="0" y="0" width="560" height="215" rx="8" fill="#FFFFFF" />
          <rect x="24" y="24" width="160" height="162" rx="8" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.6" />
          <text x="104" y="48" textAnchor="middle" fontSize="12" fill="#92400E" fontWeight="700">Aturan Pengisian</text>
          <text x="104" y="74" textAnchor="middle" fontSize="11" fill="#18181B">n₁ × n₂ × ... × nₖ</text>
          <text x="104" y="100" textAnchor="middle" fontSize="10.5" fill="#57534E">Rute pulang-pergi,</text>
          <text x="104" y="116" textAnchor="middle" fontSize="10.5" fill="#57534E">bilangan ratusan genap/</text>
          <text x="104" y="132" textAnchor="middle" fontSize="10.5" fill="#57534E">kelipatan 5</text>
          <text x="104" y="164" textAnchor="middle" fontSize="10.5" fill="#B45309" fontWeight="600">Isi slot bersyarat dulu!</text>

          <rect x="200" y="24" width="160" height="162" rx="8" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.6" />
          <text x="280" y="48" textAnchor="middle" fontSize="12" fill="#1D4ED8" fontWeight="700">Permutasi P(n, r)</text>
          <text x="280" y="74" textAnchor="middle" fontSize="12" fill="#18181B" fontWeight="700">Urutan PENTING</text>
          <text x="280" y="100" textAnchor="middle" fontSize="10.5" fill="#57534E">AB ≠ BA</text>
          <text x="280" y="118" textAnchor="middle" fontSize="10.5" fill="#57534E">Ketua-Bendahara,</text>
          <text x="280" y="134" textAnchor="middle" fontSize="10.5" fill="#57534E">barisan foto sejajar</text>
          <text x="280" y="164" textAnchor="middle" fontSize="10.5" fill="#1D4ED8" fontWeight="600">n! / (n - r)!</text>

          <rect x="376" y="24" width="160" height="162" rx="8" fill="#D1FAE5" stroke="#047857" strokeWidth="1.6" />
          <text x="456" y="48" textAnchor="middle" fontSize="12" fill="#047857" fontWeight="700">Kombinasi C(n, r)</text>
          <text x="456" y="74" textAnchor="middle" fontSize="12" fill="#18181B" fontWeight="700">Urutan DIABAIKAN</text>
          <text x="456" y="100" textAnchor="middle" fontSize="10.5" fill="#57534E">AB = BA</text>
          <text x="456" y="118" textAnchor="middle" fontSize="10.5" fill="#57534E">Pilih delegasi, apel,</text>
          <text x="456" y="134" textAnchor="middle" fontSize="10.5" fill="#57534E">jabat tangan C(n,2)</text>
          <text x="456" y="164" textAnchor="middle" fontSize="10.5" fill="#047857" fontWeight="600">n! / [r!(n - r)!]</text>
        </svg>
      );

    case 'mtkw-02-peluang-ruang-sampel':
      return (
        <svg viewBox="0 0 560 215" className="h-auto w-full" role="img" aria-label="Peta ruang sampel koin, dua dadu, peluang pengambilan sekaligus, dan dengan atau tanpa pengembalian">
          <rect x="0" y="0" width="560" height="215" rx="8" fill="#FFFFFF" />
          <rect x="28" y="24" width="235" height="74" rx="6" fill="#F4F2EC" stroke="#857F72" strokeWidth="1.4" />
          <text x="145" y="48" textAnchor="middle" fontSize="12" fill="#18181B" fontWeight="700">Ruang Sampel Standar n(S)</text>
          <text x="145" y="68" textAnchor="middle" fontSize="11" fill="#57534E">k koin = 2ᵏ  |  2 dadu = 36</text>
          <text x="145" y="85" textAnchor="middle" fontSize="11" fill="#57534E">2 koin + 1 dadu = 4 × 6 = 24</text>

          <rect x="295" y="24" width="235" height="74" rx="6" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.4" />
          <text x="412" y="48" textAnchor="middle" fontSize="12" fill="#1D4ED8" fontWeight="700">Peluang &amp; Frekuensi Harapan</text>
          <text x="412" y="68" textAnchor="middle" fontSize="11" fill="#18181B">P(A) = n(A) / n(S)</text>
          <text x="412" y="85" textAnchor="middle" fontSize="11" fill="#1D4ED8" fontWeight="600">Fh(A) = P(A) × N percobaan</text>

          <rect x="28" y="116" width="235" height="76" rx="6" fill="#D1FAE5" stroke="#047857" strokeWidth="1.4" />
          <text x="145" y="140" textAnchor="middle" fontSize="11.5" fill="#047857" fontWeight="700">Dengan Pengembalian (Bebas)</text>
          <text x="145" y="160" textAnchor="middle" fontSize="11" fill="#18181B">Penyebut tetap N</text>
          <text x="145" y="177" textAnchor="middle" fontSize="10.5" fill="#57534E">P(A lalu B) = (a/N) × (b/N)</text>

          <rect x="295" y="116" width="235" height="76" rx="6" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.4" />
          <text x="412" y="140" textAnchor="middle" fontSize="11.5" fill="#92400E" fontWeight="700">Tanpa Pengembalian (Bersyarat)</text>
          <text x="412" y="160" textAnchor="middle" fontSize="11" fill="#18181B">Penyebut berkurang 1 → (N − 1)</text>
          <text x="412" y="177" textAnchor="middle" fontSize="10.5" fill="#57534E">P(A lalu B) = (a/N) × (b/(N−1))</text>
        </svg>
      );

    case 'mtkw-03-bunga-anuitas':
      return (
        <svg viewBox="0 0 560 215" className="h-auto w-full" role="img" aria-label="Perbandingan pertumbuhan linear Bunga Tunggal, pertumbuhan eksponensial Bunga Majemuk, dan struktur cicilan Anuitas">
          <rect x="0" y="0" width="560" height="215" rx="8" fill="#FFFFFF" />
          {/* Grafik Bunga Tunggal vs Majemuk */}
          <line x1="48" y1="170" x2="265" y2="170" stroke="#18181B" strokeWidth="1.5" />
          <line x1="48" y1="30" x2="48" y2="170" stroke="#18181B" strokeWidth="1.5" />
          <line x1="48" y1="145" x2="250" y2="85" stroke="#047857" strokeWidth="2.2" strokeDasharray="5 3" />
          <path d="M 48 145 Q 165 130 250 40" fill="none" stroke="#1D4ED8" strokeWidth="2.5" />
          <text x="165" y="50" fontSize="11" fill="#1D4ED8" fontWeight="700">Majemuk M₀(1+i)ⁿ</text>
          <text x="155" y="108" fontSize="11" fill="#047857" fontWeight="700">Tunggal M₀(1+n·i)</text>
          <text x="155" y="192" textAnchor="middle" fontSize="10.5" fill="#57534E">Tahun ke-1 nilainya SAMA; tahun ke-2+ majemuk lebih tinggi</text>

          {/* Diagram Batang Anuitas */}
          <text x="415" y="34" textAnchor="middle" fontSize="12" fill="#18181B" fontWeight="700">Anuitas Tetap: A = aₙ + bₙ</text>
          {[
            { x: 320, b: 64, a: 46, label: 'Bln 1' },
            { x: 385, b: 46, a: 64, label: 'Bln 2' },
            { x: 450, b: 26, a: 84, label: 'Bln 3' },
          ].map((col) => (
            <g key={col.label}>
              <rect x={col.x} y={160 - col.a - col.b} width="44" height={col.b} fill="#FEF3C7" stroke="#B45309" />
              <rect x={col.x} y={160 - col.a} width="44" height={col.a} fill="#DBEAFE" stroke="#1D4ED8" />
              <text x={col.x + 22} y="176" textAnchor="middle" fontSize="10.5" fill="#57534E">{col.label}</text>
            </g>
          ))}
          <text x="415" y="196" textAnchor="middle" fontSize="10.5" fill="#B45309" fontWeight="600">Bunga (bₙ) makin kecil · Angsuran (aₙ) makin besar</text>
        </svg>
      );

    case 'pai-01-trilogi-iman-islam-ihsan':
      return (
        <svg viewBox="0 0 560 210" className="h-auto w-full" role="img" aria-label="Diagram keterkaitan Iman (akidah), Islam (amal syariat), Ihsan (kesadaran pengawasan Allah), dan 3 bentuk Sabar">
          <rect x="0" y="0" width="560" height="210" rx="8" fill="#FFFFFF" />
          <circle cx="155" cy="105" r="76" fill="#D1FAE5" stroke="#0F766E" strokeWidth="1.8" />
          <circle cx="155" cy="105" r="50" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.8" />
          <circle cx="155" cy="105" r="24" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.8" />
          <text x="155" y="109" textAnchor="middle" fontSize="11" fill="#92400E" fontWeight="700">IHSAN</text>
          <text x="155" y="72" textAnchor="middle" fontSize="11" fill="#1D4ED8" fontWeight="700">IMAN</text>
          <text x="155" y="45" textAnchor="middle" fontSize="11" fill="#0F766E" fontWeight="700">ISLAM</text>

          <rect x="260" y="26" width="272" height="46" rx="6" fill="#F4F2EC" stroke="#E6E2D8" />
          <text x="274" y="46" fontSize="11.5" fill="#0F766E" fontWeight="700">1. Iman (Keyakinan Hati — 6 Rukun)</text>
          <text x="274" y="62" fontSize="10.5" fill="#57534E">Fondasi akidah yang meluruskan niat beramal</text>

          <rect x="260" y="82" width="272" height="46" rx="6" fill="#F4F2EC" stroke="#E6E2D8" />
          <text x="274" y="102" fontSize="11.5" fill="#1D4ED8" fontWeight="700">2. Islam (Amal Nyata — 5 Rukun)</text>
          <text x="274" y="118" fontSize="10.5" fill="#57534E">Wujud ketaatan lahiriah &amp; sabar dalam syariat</text>

          <rect x="260" y="138" width="272" height="46" rx="6" fill="#F4F2EC" stroke="#E6E2D8" />
          <text x="274" y="158" fontSize="11.5" fill="#B45309" fontWeight="700">3. Ihsan (Muraqabah / Diawasi Allah)</text>
          <text x="274" y="174" fontSize="10.5" fill="#57534E">Menyempurnakan amal &amp; mencegah sifat munafik</text>
        </svg>
      );

    case 'pai-peta-ashabul-furud':
      return (
        <div className="bg-[var(--surface)] p-2 sm:p-3">
          <img
            src="/assets/aistudio/WhatsApp_Image_2026-11-29_at_1.16.12_PM_7e42759f.jpeg"
            alt="Peta Ashabul Furud — Ahli waris dengan bagian tetap dalam hukum waris Islam (Faraid, mengacu KHI), Ashabah 2:1, dan tabel Hijab ringkas"
            className="mx-auto max-h-[760px] w-full rounded-lg border border-[var(--border)] object-contain bg-white"
            loading="lazy"
          />
        </div>
      );

    case 'sos-01-evolusi-globalisasi':
      return (
        <svg viewBox="0 0 560 215" className="h-auto w-full" role="img" aria-label="Tahap perkembangan globalisasi: Pramodern (Jalur Sutra), Modern Awal (Penjelajahan Samudra), dan Modern (Revolusi Industri)">
          <rect x="0" y="0" width="560" height="215" rx="8" fill="#FFFFFF" />
          <line x1="80" y1="108" x2="480" y2="108" stroke="#CBD5E1" strokeWidth="3" />
          <rect x="24" y="28" width="156" height="148" rx="8" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.6" />
          <text x="102" y="52" textAnchor="middle" fontSize="12" fill="#92400E" fontWeight="700">1. Pramodern</text>
          <text x="102" y="76" textAnchor="middle" fontSize="11" fill="#18181B" fontWeight="600">Jalur Sutra</text>
          <text x="102" y="96" textAnchor="middle" fontSize="10.5" fill="#57534E">Perdagangan Asia–Eropa,</text>
          <text x="102" y="112" textAnchor="middle" fontSize="10.5" fill="#57534E">pertukaran budaya awal</text>
          <text x="102" y="138" textAnchor="middle" fontSize="10" fill="#B45309">Transportasi masih terbatas</text>

          <polygon points="184,102 196,108 184,114" fill="#0369A1" />

          <rect x="202" y="28" width="156" height="148" rx="8" fill="#E0F2FE" stroke="#0369A1" strokeWidth="1.6" />
          <text x="280" y="52" textAnchor="middle" fontSize="12" fill="#0369A1" fontWeight="700">2. Modern Awal</text>
          <text x="280" y="76" textAnchor="middle" fontSize="11" fill="#18181B" fontWeight="600">Penjelajahan Samudra</text>
          <text x="280" y="96" textAnchor="middle" fontSize="10.5" fill="#57534E">Portugis, Spanyol, Belanda,</text>
          <text x="280" y="112" textAnchor="middle" fontSize="10.5" fill="#57534E">Inggris cari rempah &amp; SDA</text>
          <text x="280" y="138" textAnchor="middle" fontSize="10" fill="#0369A1">Perdagangan maritim luas</text>

          <polygon points="362,102 374,108 362,114" fill="#047857" />

          <rect x="380" y="28" width="156" height="148" rx="8" fill="#D1FAE5" stroke="#047857" strokeWidth="1.6" />
          <text x="458" y="52" textAnchor="middle" fontSize="12" fill="#047857" fontWeight="700">3. Era Modern</text>
          <text x="458" y="76" textAnchor="middle" fontSize="11" fill="#18181B" fontWeight="600">Revolusi Industri (Abad 18)</text>
          <text x="458" y="96" textAnchor="middle" fontSize="10.5" fill="#57534E">Mesin produksi massal,</text>
          <text x="458" y="112" textAnchor="middle" fontSize="10.5" fill="#57534E">internet &amp; media global</text>
          <text x="458" y="138" textAnchor="middle" fontSize="10" fill="#047857">Batas negara kian terbuka</text>

          <text x="280" y="198" textAnchor="middle" fontSize="11" fill="#57534E">7 Faktor Percepatan: Teknologi · Transportasi · Perdagangan · IPTEK · Kerja Sama · Media Massa · Keterbukaan</text>
        </svg>
      );

    case 'sos-02-dampak-globalisasi-4-bidang':
      return (
        <svg viewBox="0 0 560 220" className="h-auto w-full" role="img" aria-label="Peta dampak positif dan negatif globalisasi di bidang Ekonomi, Sosial Budaya, Politik, dan Lingkungan">
          <rect x="0" y="0" width="560" height="220" rx="8" fill="#FFFFFF" />
          <rect x="24" y="20" width="248" height="82" rx="8" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.5" />
          <text x="38" y="42" fontSize="12" fill="#1D4ED8" fontWeight="700">1. Ekonomi</text>
          <text x="38" y="61" fontSize="10.5" fill="#047857">+ Devisa, inovasi, pasar produk lokal</text>
          <text x="38" y="79" fontSize="10.5" fill="#B91C1C">− Ketergantungan impor, UMKM tertekan</text>

          <rect x="288" y="20" width="248" height="82" rx="8" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.5" />
          <text x="302" y="42" fontSize="12" fill="#92400E" fontWeight="700">2. Sosial Budaya</text>
          <text x="302" y="61" fontSize="10.5" fill="#047857">+ Toleransi, promosi budaya Indonesia</text>
          <text x="302" y="79" fontSize="10.5" fill="#B91C1C">− Konsumtif, bahasa daerah memudar</text>

          <rect x="24" y="118" width="248" height="82" rx="8" fill="#E0F2FE" stroke="#0369A1" strokeWidth="1.5" />
          <text x="38" y="140" fontSize="12" fill="#0369A1" fontWeight="700">3. Politik</text>
          <text x="38" y="159" fontSize="10.5" fill="#047857">+ Transparansi, ekstradisi, anti-teror</text>
          <text x="38" y="177" fontSize="10.5" fill="#B91C1C">− Intervensi asing, radikalisme global</text>

          <rect x="288" y="118" width="248" height="82" rx="8" fill="#D1FAE5" stroke="#047857" strokeWidth="1.5" />
          <text x="302" y="140" fontSize="12" fill="#047857" fontWeight="700">4. Lingkungan</text>
          <text x="302" y="159" fontSize="10.5" fill="#047857">+ Olah limbah modern, teknologi hijau</text>
          <text x="302" y="177" fontSize="10.5" fill="#B91C1C">− Emisi gas rumah kaca, eksploitasi SDA</text>
        </svg>
      );

    case 'sos-03-pilar-masyarakat-digital':
      return (
        <svg viewBox="0 0 560 220" className="h-auto w-full" role="img" aria-label="Diagram tiga pilar kehidupan masyarakat digital dan prinsip etika penggunaan AI">
          <rect x="0" y="0" width="560" height="220" rx="8" fill="#FFFFFF" />
          <rect x="24" y="20" width="160" height="108" rx="8" fill="#E0F2FE" stroke="#0369A1" strokeWidth="1.6" />
          <text x="104" y="44" textAnchor="middle" fontSize="11.5" fill="#0369A1" fontWeight="700">Digital Citizenship</text>
          <text x="104" y="66" textAnchor="middle" fontSize="10.5" fill="#18181B">Etika (Netiquette)</text>
          <text x="104" y="84" textAnchor="middle" fontSize="10.5" fill="#57534E">Keamanan data pribadi</text>
          <text x="104" y="102" textAnchor="middle" fontSize="10.5" fill="#57534E">Hormati hak cipta</text>

          <rect x="200" y="20" width="160" height="108" rx="8" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.6" />
          <text x="280" y="44" textAnchor="middle" fontSize="11.5" fill="#1D4ED8" fontWeight="700">Digital Lifestyle</text>
          <text x="280" y="66" textAnchor="middle" fontSize="10.5" fill="#18181B">Belajar &amp; Hiburan</text>
          <text x="280" y="84" textAnchor="middle" fontSize="10.5" fill="#57534E">Streaming &amp; kelas daring</text>
          <text x="280" y="102" textAnchor="middle" fontSize="10.5" fill="#57534E">Komunikasi instan</text>

          <rect x="376" y="20" width="160" height="108" rx="8" fill="#D1FAE5" stroke="#047857" strokeWidth="1.6" />
          <text x="456" y="44" textAnchor="middle" fontSize="11.5" fill="#047857" fontWeight="700">Digital Commerce</text>
          <text x="456" y="66" textAnchor="middle" fontSize="10.5" fill="#18181B">Transaksi Digital</text>
          <text x="456" y="84" textAnchor="middle" fontSize="10.5" fill="#57534E">Belanja e-commerce</text>
          <text x="456" y="102" textAnchor="middle" fontSize="10.5" fill="#57534E">E-wallet &amp; QRIS</text>

          <rect x="24" y="144" width="512" height="56" rx="8" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.5" />
          <text x="280" y="166" textAnchor="middle" fontSize="11.5" fill="#92400E" fontWeight="700">5 Prinsip Menggunakan AI Secara Bertanggung Jawab</text>
          <text x="280" y="186" textAnchor="middle" fontSize="10.5" fill="#57534E">Lindungi Privasi · Verifikasi Fakta (Anti-Halusinasi) · Tanggung Jawab Akhir · Transparansi/Hak Cipta · Patuhi UU PDP</text>
        </svg>
      );

    case 'mtkl-01-lingkaran-elips':
      return (
        <svg viewBox="0 0 560 225" className="h-auto w-full" role="img" aria-label="Diagram lingkaran dengan garis singgung tegak lurus jari-jari serta elips dengan fokus F1 dan F2">
          <rect x="0" y="0" width="560" height="225" rx="8" fill="#FFFFFF" />
          {/* Lingkaran & Garis Singgung */}
          <circle cx="130" cy="112" r="62" fill="#F4F2EC" stroke="#1D4ED8" strokeWidth="2.2" />
          <circle cx="130" cy="112" r="3.5" fill="#18181B" />
          <line x1="130" y1="112" x2="174" y2="68" stroke="#9A4307" strokeWidth="1.8" strokeDasharray="4 3" />
          <circle cx="174" cy="68" r="4.5" fill="#047857" />
          <line x1="126" y1="20" x2="226" y2="120" stroke="#047857" strokeWidth="2.2" />
          <text x="96" y="128" fontSize="11" fill="#18181B" fontWeight="600">P(a,b)</text>
          <text x="155" y="96" fontSize="11" fill="#9A4307" fontWeight="700">r</text>
          <text x="180" y="62" fontSize="11" fill="#047857" fontWeight="700">(x₁, y₁)</text>
          <text x="130" y="202" textAnchor="middle" fontSize="11" fill="#57534E">Lingkaran: (x-a)² + (y-b)² = r²</text>

          {/* Elips Horizontal */}
          <line x1="275" y1="112" x2="535" y2="112" stroke="#D6D3CD" strokeWidth="1.2" />
          <line x1="405" y1="36" x2="405" y2="188" stroke="#D6D3CD" strokeWidth="1.2" />
          <ellipse cx="405" cy="112" rx="108" ry="56" fill="#EEF2FF" fillOpacity="0.65" stroke="#7C3AED" strokeWidth="2.2" />
          <circle cx="324" cy="112" r="4" fill="#B91C1C" />
          <circle cx="486" cy="112" r="4" fill="#B91C1C" />
          <circle cx="405" cy="112" r="3.5" fill="#18181B" />
          <text x="314" y="130" fontSize="11" fill="#B91C1C" fontWeight="700">F₁(-c,0)</text>
          <text x="466" y="130" fontSize="11" fill="#B91C1C" fontWeight="700">F₂(c,0)</text>
          <text x="412" y="72" fontSize="11" fill="#7C3AED" fontWeight="600">b</text>
          <text x="456" y="104" fontSize="11" fill="#7C3AED" fontWeight="600">a</text>
          <text x="405" y="202" textAnchor="middle" fontSize="11" fill="#57534E">Elips: c² = a² - b² · Garis singgung: y = mx ± √(Am²+B)</text>
        </svg>
      );

    case 'mtkl-02-turunan-aplikasi':
      return (
        <svg viewBox="0 0 560 220" className="h-auto w-full" role="img" aria-label="Kurva kubik menunjukkan interval fungsi naik f'(x) positif, titik stasioner f'(x) nol, dan interval turun f'(x) negatif">
          <rect x="0" y="0" width="560" height="220" rx="8" fill="#FFFFFF" />
          <line x1="45" y1="175" x2="520" y2="175" stroke="#18181B" strokeWidth="1.4" />
          <line x1="75" y1="25" x2="75" y2="195" stroke="#18181B" strokeWidth="1.4" />
          {/* Kurva kubik */}
          <path d="M 95 170 C 155 15, 225 15, 285 110 C 345 205, 420 195, 490 42" fill="none" stroke="#1D4ED8" strokeWidth="2.6" />
          {/* Garis singgung horizontal di titik stasioner */}
          <line x1="138" y1="62" x2="238" y2="62" stroke="#047857" strokeWidth="1.8" strokeDasharray="5 3" />
          <circle cx="188" cy="62" r="5" fill="#047857" />
          <text x="188" y="45" textAnchor="middle" fontSize="11" fill="#047857" fontWeight="700">Maks Lokal (f&apos;=0, f&apos;&apos;&lt;0)</text>

          <line x1="336" y1="166" x2="436" y2="166" stroke="#9A4307" strokeWidth="1.8" strokeDasharray="5 3" />
          <circle cx="386" cy="166" r="5" fill="#9A4307" />
          <text x="386" y="196" textAnchor="middle" fontSize="11" fill="#9A4307" fontWeight="700">Min Lokal (f&apos;=0, f&apos;&apos;&gt;0)</text>

          <text x="112" y="114" fontSize="11" fill="#1D4ED8" fontWeight="600">Naik (f&apos;&gt;0)</text>
          <text x="275" y="96" fontSize="11" fill="#B91C1C" fontWeight="600">Turun (f&apos;&lt;0)</text>
          <text x="448" y="92" fontSize="11" fill="#1D4ED8" fontWeight="600">Naik (f&apos;&gt;0)</text>
        </svg>
      );

    case 'mtkl-03-limit-grafik-uh13':
      return (
        <svg viewBox="0 0 560 230" className="h-auto w-full" role="img" aria-label="Grafik fungsi sepotong-sepotong sesuai soal UH Hal. 70 No. 13 untuk membaca limit kiri dan kanan">
          <rect x="0" y="0" width="560" height="230" rx="8" fill="#FFFFFF" />
          {/* Grid tipis */}
          <g stroke="#EFECE4" strokeWidth="1">
            <line x1="120" y1="24" x2="120" y2="205" />
            <line x1="190" y1="24" x2="190" y2="205" />
            <line x1="260" y1="24" x2="260" y2="205" />
            <line x1="330" y1="24" x2="330" y2="205" />
            <line x1="400" y1="24" x2="400" y2="205" />
            <line x1="470" y1="24" x2="470" y2="205" />
            <line x1="55" y1="45" x2="520" y2="45" />
            <line x1="55" y1="85" x2="520" y2="85" />
            <line x1="55" y1="125" x2="520" y2="125" />
            <line x1="55" y1="165" x2="520" y2="165" />
            <line x1="55" y1="205" x2="520" y2="205" />
          </g>
          {/* Sumbu X (y=0 di y=165) dan Sumbu Y (x=0 di x=190) */}
          <line x1="55" y1="165" x2="525" y2="165" stroke="#18181B" strokeWidth="1.6" />
          <line x1="190" y1="20" x2="190" y2="215" stroke="#18181B" strokeWidth="1.6" />
          <text x="518" y="158" fontSize="11" fill="#18181B" fontWeight="700">X</text>
          <text x="197" y="30" fontSize="11" fill="#18181B" fontWeight="700">Y</text>

          {/* Label sumbu */}
          <text x="116" y="180" fontSize="10.5" fill="#57534E">-1</text>
          <text x="176" y="180" fontSize="10.5" fill="#57534E">0</text>
          <text x="256" y="180" fontSize="10.5" fill="#57534E">1</text>
          <text x="326" y="180" fontSize="10.5" fill="#57534E">2</text>
          <text x="396" y="180" fontSize="10.5" fill="#57534E">3</text>
          <text x="466" y="180" fontSize="10.5" fill="#57534E">4</text>
          <text x="174" y="209" fontSize="10.5" fill="#57534E">-1</text>
          <text x="177" y="129" fontSize="10.5" fill="#57534E">1</text>
          <text x="177" y="89" fontSize="10.5" fill="#57534E">2</text>
          <text x="177" y="49" fontSize="10.5" fill="#57534E">3</text>

          {/* Garis bantu putus-putus vertikal */}
          <line x1="120" y1="165" x2="120" y2="205" stroke="#857F72" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="330" y1="85" x2="330" y2="165" stroke="#857F72" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="470" y1="45" x2="470" y2="165" stroke="#857F72" strokeWidth="1" strokeDasharray="3 3" />

          {/* Kurva sepotong-sepotong UH No. 13 */}
          {/* x <= -1 -> y = -1 (205) */}
          <line x1="65" y1="205" x2="120" y2="205" stroke="#1D4ED8" strokeWidth="2.8" />
          <circle cx="120" cy="205" r="4.5" fill="#1D4ED8" />

          {/* -1 < x <= 2 -> y = 0 (165) */}
          <line x1="120" y1="165" x2="330" y2="165" stroke="#1D4ED8" strokeWidth="2.8" />
          <circle cx="120" cy="165" r="4.5" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2.2" />
          <circle cx="330" cy="165" r="4.5" fill="#1D4ED8" />

          {/* 2 < x <= 4 -> y = 2 (85) */}
          <line x1="330" y1="85" x2="470" y2="85" stroke="#1D4ED8" strokeWidth="2.8" />
          <circle cx="330" cy="85" r="4.5" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2.2" />
          <circle cx="470" cy="85" r="4.5" fill="#1D4ED8" />

          {/* x > 4 -> y = 3 (45) */}
          <line x1="470" y1="45" x2="520" y2="45" stroke="#1D4ED8" strokeWidth="2.8" />
          <circle cx="470" cy="45" r="4.5" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2.2" />
        </svg>
      );

    case 'biop-01-pertumbuhan':
      return (
        <svg viewBox="0 0 560 220" className="h-auto w-full" role="img" aria-label="Kurva Sigmoid pertumbuhan tumbuhan serta perbandingan perkecambahan epigeal dan hipogeal">
          <rect x="0" y="0" width="560" height="220" rx="8" fill="#FFFFFF" />
          {/* Kurva Sigmoid */}
          <text x="145" y="26" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#15803D">Kurva Sigmoid Pertumbuhan</text>
          <line x1="36" y1="184" x2="262" y2="184" stroke="#18181B" strokeWidth="1.4" />
          <line x1="36" y1="42" x2="36" y2="184" stroke="#18181B" strokeWidth="1.4" />
          <path d="M 42 180 C 80 178, 96 168, 126 112 C 154 62, 178 58, 224 58 C 240 58, 250 66, 258 84" fill="none" stroke="#15803D" strokeWidth="2.6" />
          <text x="64" y="168" fontSize="9.5" fill="#57534E">Lag</text>
          <text x="96" y="106" fontSize="9.5" fill="#15803D" fontWeight="700">Eksponensial</text>
          <text x="182" y="50" fontSize="9.5" fill="#1D4ED8" fontWeight="700">Stasioner</text>
          <text x="234" y="96" fontSize="9.5" fill="#B91C1C">Kematian</text>
          <text x="148" y="202" textAnchor="middle" fontSize="10" fill="#57534E">Waktu → (diukur Auxanometer)</text>

          {/* Pemisah */}
          <line x1="286" y1="24" x2="286" y2="200" stroke="#E6E2D8" strokeWidth="1.2" strokeDasharray="4 3" />

          {/* Epigeal vs Hipogeal */}
          <text x="424" y="26" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#18181B">Tipe Perkecambahan</text>
          <rect x="304" y="42" width="112" height="148" rx="8" fill="#ECFDF5" stroke="#15803D" strokeWidth="1.4" />
          <text x="360" y="62" textAnchor="middle" fontSize="11" fontWeight="700" fill="#15803D">Epigeal</text>
          <line x1="316" y1="128" x2="404" y2="128" stroke="#9A4307" strokeWidth="1.8" strokeDasharray="3 2" />
          <ellipse cx="360" cy="94" rx="16" ry="9" fill="#86EFAC" stroke="#15803D" strokeWidth="1.4" />
          <line x1="360" y1="103" x2="360" y2="148" stroke="#15803D" strokeWidth="2" />
          <text x="360" y="144" textAnchor="middle" fontSize="9.5" fill="#57534E">Hipokotil memanjang</text>
          <text x="360" y="160" textAnchor="middle" fontSize="9.5" fill="#18181B" fontWeight="600">Kotiledon di atas tanah</text>
          <text x="360" y="176" textAnchor="middle" fontSize="9" fill="#57534E">(kacang hijau, jarak)</text>

          <rect x="430" y="42" width="112" height="148" rx="8" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.4" />
          <text x="486" y="62" textAnchor="middle" fontSize="11" fontWeight="700" fill="#92400E">Hipogeal</text>
          <line x1="442" y1="112" x2="530" y2="112" stroke="#9A4307" strokeWidth="1.8" strokeDasharray="3 2" />
          <line x1="486" y1="80" x2="486" y2="128" stroke="#15803D" strokeWidth="2" />
          <ellipse cx="486" cy="134" rx="16" ry="9" fill="#FDE68A" stroke="#B45309" strokeWidth="1.4" />
          <text x="486" y="156" textAnchor="middle" fontSize="9.5" fill="#57534E">Epikotil memanjang</text>
          <text x="486" y="170" textAnchor="middle" fontSize="9.5" fill="#18181B" fontWeight="600">Kotiledon di dalam tanah</text>
          <text x="486" y="183" textAnchor="middle" fontSize="9" fill="#57534E">(jagung, kacang kapri)</text>
        </svg>
      );

    case 'biop-02-katabolisme':
      return (
        <svg viewBox="0 0 560 220" className="h-auto w-full" role="img" aria-label="Peta 4 tahap respirasi sel aerob dari glikolisis hingga sistem transpor elektron menghasilkan 38 ATP">
          <rect x="0" y="0" width="560" height="220" rx="8" fill="#FFFFFF" />
          <text x="280" y="24" textAnchor="middle" fontSize="12" fontWeight="700" fill="#18181B">Peta 4 Tahap Respirasi Aerob (C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + 38 ATP)</text>

          <rect x="16" y="42" width="118" height="122" rx="8" fill="#ECFDF5" stroke="#15803D" strokeWidth="1.5" />
          <text x="75" y="62" textAnchor="middle" fontSize="11" fontWeight="700" fill="#15803D">1. Glikolisis</text>
          <text x="75" y="79" textAnchor="middle" fontSize="9.5" fill="#57534E">Lokasi: Sitosol</text>
          <text x="75" y="100" textAnchor="middle" fontSize="9.5" fill="#18181B">Glukosa (6C) →</text>
          <text x="75" y="114" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#18181B">2 As. Piruvat (3C)</text>
          <text x="75" y="135" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#15803D">2 ATP · 2 NADH</text>

          <path d="M 136 102 L 152 102" stroke="#18181B" strokeWidth="1.8" />
          <polygon points="150,97 158,102 150,107" fill="#18181B" />

          <rect x="158" y="42" width="118" height="122" rx="8" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.5" />
          <text x="217" y="62" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#92400E">2. Dekarboksilasi</text>
          <text x="217" y="79" textAnchor="middle" fontSize="9.5" fill="#57534E">Matriks Mitokondria</text>
          <text x="217" y="100" textAnchor="middle" fontSize="9.5" fill="#18181B">2 Piruvat →</text>
          <text x="217" y="114" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#18181B">2 Asetil KoA (2C)</text>
          <text x="217" y="135" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#92400E">2 CO₂ · 2 NADH</text>

          <path d="M 278 102 L 294 102" stroke="#18181B" strokeWidth="1.8" />
          <polygon points="292,97 300,102 292,107" fill="#18181B" />

          <rect x="300" y="42" width="118" height="122" rx="8" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.5" />
          <text x="359" y="62" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1D4ED8">3. Siklus Krebs</text>
          <text x="359" y="79" textAnchor="middle" fontSize="9.5" fill="#57534E">Matriks Mitokondria</text>
          <text x="359" y="100" textAnchor="middle" fontSize="9.5" fill="#18181B">Si-Iso-Ke-Su-Nat</text>
          <text x="359" y="114" textAnchor="middle" fontSize="9.5" fill="#18181B">Fu-Ma-Ok (2 putaran)</text>
          <text x="359" y="134" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#1D4ED8">4 CO₂ · 2 ATP</text>
          <text x="359" y="148" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#1D4ED8">6 NADH · 2 FADH₂</text>

          <path d="M 420 102 L 436 102" stroke="#18181B" strokeWidth="1.8" />
          <polygon points="434,97 442,102 434,107" fill="#18181B" />

          <rect x="442" y="42" width="104" height="122" rx="8" fill="#FCE7F3" stroke="#BE185D" strokeWidth="1.5" />
          <text x="494" y="62" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#BE185D">4. Transpor e⁻</text>
          <text x="494" y="79" textAnchor="middle" fontSize="9.5" fill="#57534E">Krista Mitokondria</text>
          <text x="494" y="100" textAnchor="middle" fontSize="9.2" fill="#18181B">10 NADH → 30 ATP</text>
          <text x="494" y="114" textAnchor="middle" fontSize="9.2" fill="#18181B">2 FADH₂ → 4 ATP</text>
          <text x="494" y="135" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#BE185D">34 ATP + 6 H₂O</text>

          <rect x="16" y="176" width="530" height="32" rx="6" fill="#F4F2EC" stroke="#E6E2D8" />
          <text x="280" y="196" textAnchor="middle" fontSize="10.5" fill="#18181B">
            Total Aerob: 38 ATP (prokariot) / 36 ATP (eukariot bersih) · Anaerob (Fermentasi Laktat/Alkohol): hanya 2 ATP di sitosol
          </text>
        </svg>
      );

    case 'biop-03-fotosintesis':
      return (
        <svg viewBox="0 0 560 220" className="h-auto w-full" role="img" aria-label="Diagram fotosintesis di kloroplas menghubungkan reaksi terang di tilakoid dan siklus Calvin di stroma">
          <rect x="0" y="0" width="560" height="220" rx="8" fill="#FFFFFF" />
          <rect x="20" y="18" width="520" height="184" rx="18" fill="#F0FDF4" stroke="#15803D" strokeWidth="2" />
          <text x="280" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#15803D">Kloroplas — Reaksi Terang (Tilakoid) &amp; Reaksi Gelap (Stroma)</text>

          {/* Reaksi Terang */}
          <rect x="44" y="54" width="192" height="126" rx="10" fill="#DCFCE7" stroke="#15803D" strokeWidth="1.5" />
          <text x="140" y="74" textAnchor="middle" fontSize="11" fontWeight="700" fill="#15803D">Reaksi Terang (Membran Tilakoid)</text>
          <text x="140" y="94" textAnchor="middle" fontSize="10" fill="#18181B">Input: Cahaya + H₂O (Fotolisis)</text>
          <text x="140" y="112" textAnchor="middle" fontSize="10" fill="#57534E">PS II (P680) → PS I (P700)</text>
          <text x="140" y="130" textAnchor="middle" fontSize="10" fill="#57534E">Non-siklik: ATP + NADPH + O₂</text>
          <text x="140" y="148" textAnchor="middle" fontSize="10" fill="#57534E">Siklik (PS I): ATP saja</text>
          <text x="140" y="168" textAnchor="middle" fontSize="10" fontWeight="700" fill="#047857">Output Gas: O₂ dilepas</text>

          {/* Panah ATP & NADPH */}
          <path d="M 240 94 L 312 94" stroke="#B45309" strokeWidth="2" />
          <polygon points="310,89 319,94 310,99" fill="#B45309" />
          <text x="278" y="86" textAnchor="middle" fontSize="10" fontWeight="700" fill="#B45309">ATP &amp; NADPH</text>

          <path d="M 318 142 L 246 142" stroke="#57534E" strokeWidth="1.6" strokeDasharray="4 3" />
          <polygon points="248,137 239,142 248,147" fill="#57534E" />
          <text x="278" y="158" textAnchor="middle" fontSize="9.5" fill="#57534E">ADP + NADP⁺</text>

          {/* Reaksi Gelap */}
          <rect x="322" y="54" width="194" height="126" rx="10" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.5" />
          <text x="419" y="74" textAnchor="middle" fontSize="11" fontWeight="700" fill="#92400E">Siklus Calvin (Stroma)</text>
          <text x="419" y="94" textAnchor="middle" fontSize="10" fill="#18181B">1. Fiksasi: CO₂ + RuBP (RuBisCO)</text>
          <text x="419" y="112" textAnchor="middle" fontSize="10" fill="#18181B">2. Reduksi: PGA → G3P (PGAL)</text>
          <text x="419" y="130" textAnchor="middle" fontSize="10" fill="#18181B">3. Regenerasi: G3P → RuBP</text>
          <text x="419" y="150" textAnchor="middle" fontSize="10" fontWeight="700" fill="#92400E">Output: 2 G3P → 1 Glukosa</text>
          <text x="419" y="168" textAnchor="middle" fontSize="9.5" fill="#57534E">Adaptasi panas: C4 (spasial) · CAM (temporal)</text>
        </svg>
      );

    case 'biop-04-sintesis-protein':
      return (
        <svg viewBox="0 0 560 215" className="h-auto w-full" role="img" aria-label="Alur dogma sentral sintesis protein dari DNA template di nukleus menjadi mRNA dan asam amino di ribosom">
          <rect x="0" y="0" width="560" height="215" rx="8" fill="#FFFFFF" />
          {/* Nukleus */}
          <rect x="20" y="24" width="230" height="148" rx="12" fill="#EEF2FF" stroke="#4338CA" strokeWidth="1.6" />
          <text x="135" y="44" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4338CA">NUKLEUS (Transkripsi)</text>
          <rect x="38" y="58" width="194" height="36" rx="6" fill="#FFFFFF" stroke="#4338CA" strokeWidth="1.2" />
          <text x="135" y="74" textAnchor="middle" fontSize="10" fontWeight="700" fill="#18181B">DNA Template (Antisense 3&apos;→5&apos;)</text>
          <text x="135" y="88" textAnchor="middle" fontSize="9.5" fill="#57534E">Contoh: T A C – G G C – A T T</text>
          <path d="M 135 96 L 135 112" stroke="#4338CA" strokeWidth="1.8" />
          <polygon points="130,110 135,118 140,110" fill="#4338CA" />
          <rect x="38" y="120" width="194" height="38" rx="6" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.3" />
          <text x="135" y="137" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1D4ED8">mRNA / RNAd (Kodon 5&apos;→3&apos;)</text>
          <text x="135" y="151" textAnchor="middle" fontSize="9.5" fill="#18181B">A U G – C C G – U A A (Stop)</text>

          {/* Panah ke Sitoplasma */}
          <path d="M 254 138 L 292 138" stroke="#18181B" strokeWidth="2" />
          <polygon points="290,133 299,138 290,143" fill="#18181B" />
          <text x="276" y="128" textAnchor="middle" fontSize="9" fill="#57534E">Pori inti</text>

          {/* Ribosom */}
          <rect x="302" y="24" width="238" height="148" rx="12" fill="#ECFDF5" stroke="#047857" strokeWidth="1.6" />
          <text x="421" y="44" textAnchor="middle" fontSize="11" fontWeight="700" fill="#047857">SITOPLASMA / RIBOSOM (Translasi)</text>
          <rect x="320" y="58" width="202" height="40" rx="6" fill="#FFFFFF" stroke="#047857" strokeWidth="1.2" />
          <text x="421" y="75" textAnchor="middle" fontSize="10" fontWeight="700" fill="#18181B">tRNA / RNAt (Antikodon)</text>
          <text x="421" y="90" textAnchor="middle" fontSize="9.5" fill="#57534E">U A C (bawa Metionin) · G G C (Prolin)</text>
          <path d="M 421 100 L 421 116" stroke="#047857" strokeWidth="1.8" />
          <polygon points="416,114 421,122 426,114" fill="#047857" />
          <rect x="320" y="124" width="202" height="34" rx="6" fill="#D1FAE5" stroke="#047857" strokeWidth="1.3" />
          <text x="421" y="145" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#047857">Rantai Polipeptida (Protein)</text>

          <text x="280" y="196" textAnchor="middle" fontSize="10.5" fill="#57534E">
            Aturan Kunci: Tabel kode genetik SELALU dibaca dari mRNA (Kodon), Start = AUG (Met), Stop = UAA · UAG · UGA
          </text>
        </svg>
      );

    case 'biop-05-pembelahan-sel':
      return (
        <svg viewBox="0 0 560 218" className="h-auto w-full" role="img" aria-label="Perbandingan siklus sel interfase dengan pembelahan mitosis dan meiosis serta gametogenesis">
          <rect x="0" y="0" width="560" height="218" rx="8" fill="#FFFFFF" />
          {/* Mitosis */}
          <rect x="20" y="20" width="248" height="176" rx="10" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.6" />
          <text x="144" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1D4ED8">Mitosis (Sel Tubuh / Somatis)</text>
          <circle cx="144" cy="76" r="18" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.8" />
          <text x="144" y="80" textAnchor="middle" fontSize="11" fontWeight="700" fill="#18181B">2n</text>
          <path d="M 134 94 L 98 124" stroke="#1D4ED8" strokeWidth="1.8" />
          <path d="M 154 94 L 190 124" stroke="#1D4ED8" strokeWidth="1.8" />
          <circle cx="92" cy="140" r="16" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.6" />
          <text x="92" y="144" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1D4ED8">2n</text>
          <circle cx="196" cy="140" r="16" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.6" />
          <text x="196" y="144" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1D4ED8">2n</text>
          <text x="144" y="176" textAnchor="middle" fontSize="10" fill="#57534E">1× pembelahan (PMAT) → 2 sel identik</text>
          <text x="144" y="190" textAnchor="middle" fontSize="9.5" fill="#57534E">Pertumbuhan &amp; regenerasi jaringan</text>

          {/* Meiosis */}
          <rect x="292" y="20" width="248" height="176" rx="10" fill="#F0FDF4" stroke="#15803D" strokeWidth="1.6" />
          <text x="416" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="#15803D">Meiosis (Sel Kelamin / Gamet)</text>
          <circle cx="416" cy="68" r="15" fill="#FFFFFF" stroke="#15803D" strokeWidth="1.8" />
          <text x="416" y="72" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#18181B">2n</text>
          <path d="M 406 82 L 366 102" stroke="#15803D" strokeWidth="1.6" />
          <path d="M 426 82 L 466 102" stroke="#15803D" strokeWidth="1.6" />
          <circle cx="362" cy="110" r="12" fill="#DCFCE7" stroke="#15803D" strokeWidth="1.4" />
          <text x="362" y="114" textAnchor="middle" fontSize="10" fontWeight="700" fill="#15803D">n</text>
          <circle cx="470" cy="110" r="12" fill="#DCFCE7" stroke="#15803D" strokeWidth="1.4" />
          <text x="470" y="114" textAnchor="middle" fontSize="10" fontWeight="700" fill="#15803D">n</text>
          <path d="M 355 121 L 332 138" stroke="#15803D" strokeWidth="1.4" />
          <path d="M 369 121 L 392 138" stroke="#15803D" strokeWidth="1.4" />
          <path d="M 463 121 L 440 138" stroke="#15803D" strokeWidth="1.4" />
          <path d="M 477 121 L 500 138" stroke="#15803D" strokeWidth="1.4" />
          <circle cx="328" cy="148" r="11" fill="#BBF7D0" stroke="#15803D" strokeWidth="1.4" />
          <text x="328" y="152" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#15803D">n</text>
          <circle cx="394" cy="148" r="11" fill="#BBF7D0" stroke="#15803D" strokeWidth="1.4" />
          <text x="394" y="152" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#15803D">n</text>
          <circle cx="438" cy="148" r="11" fill="#BBF7D0" stroke="#15803D" strokeWidth="1.4" />
          <text x="438" y="152" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#15803D">n</text>
          <circle cx="504" cy="148" r="11" fill="#BBF7D0" stroke="#15803D" strokeWidth="1.4" />
          <text x="504" y="152" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#15803D">n</text>
          <text x="416" y="176" textAnchor="middle" fontSize="10" fill="#57534E">Profase I: Le–Zi–Pa–Di–Di (pindah silang)</text>
          <text x="416" y="190" textAnchor="middle" fontSize="9.5" fill="#57534E">Sperma: 4 fungsional · Ovum: 1 ovum + 3 polar</text>
        </svg>
      );

    case 'inf-01-arsitektur-web':
      return (
        <svg viewBox="0 0 560 215" className="h-auto w-full" role="img" aria-label="Arsitektur permintaan dan respons HTTP atau HTTPS antara Web Browser dan Web Server serta anatomi URL">
          <rect x="0" y="0" width="560" height="215" rx="8" fill="#FFFFFF" />
          {/* Browser */}
          <rect x="24" y="28" width="144" height="96" rx="10" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="1.8" />
          <text x="96" y="54" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#4F46E5">Web Browser (Klien)</text>
          <text x="96" y="74" textAnchor="middle" fontSize="9.8" fill="#18181B">Kirim Request URL</text>
          <text x="96" y="90" textAnchor="middle" fontSize="9.8" fill="#57534E">Render HTML + CSS + JS</text>
          <text x="96" y="106" textAnchor="middle" fontSize="9.8" fill="#57534E">Cache &amp; Cookies</text>

          {/* Panah Request/Response */}
          <path d="M 174 58 L 380 58" stroke="#047857" strokeWidth="2.2" />
          <polygon points="378,53 388,58 378,63" fill="#047857" />
          <text x="280" y="48" textAnchor="middle" fontSize="10" fontWeight="700" fill="#047857">HTTP / HTTPS Request (Enkripsi SSL/TLS)</text>

          <path d="M 386 96 L 180 96" stroke="#1D4ED8" strokeWidth="2.2" />
          <polygon points="182,91 172,96 182,101" fill="#1D4ED8" />
          <text x="280" y="114" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1D4ED8">Response: HTML, CSS, JS, Gambar / JSON</text>

          {/* Server */}
          <rect x="392" y="28" width="144" height="96" rx="10" fill="#ECFDF5" stroke="#047857" strokeWidth="1.8" />
          <text x="464" y="54" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#047857">Web Server</text>
          <text x="464" y="74" textAnchor="middle" fontSize="9.8" fill="#18181B">Statis: file HTML tetap</text>
          <text x="464" y="90" textAnchor="middle" fontSize="9.8" fill="#57534E">Dinamis: olah Database</text>
          <text x="464" y="106" textAnchor="middle" fontSize="9.8" fill="#57534E">Kirim kode status 200/404</text>

          {/* Anatomi URL */}
          <rect x="24" y="142" width="512" height="54" rx="8" fill="#F4F2EC" stroke="#E6E2D8" />
          <text x="280" y="162" textAnchor="middle" fontSize="11" fontWeight="700" fill="#18181B">
            https://  ·  sekolah.sch.id  ·  /materi/web.html  ·  ?bab=1  ·  #url
          </text>
          <text x="280" y="182" textAnchor="middle" fontSize="9.8" fill="#57534E">
            Protokol · Nama Domain · Path Halaman · Query String · Fragmen (Anchor)
          </text>
        </svg>
      );

    case 'inf-02-css-box-model':
      return (
        <svg viewBox="0 0 560 220" className="h-auto w-full" role="img" aria-label="Diagram CSS Box Model yang memperlihatkan lapisan margin, border, padding, dan content beserta layout semantik HTML5">
          <rect x="0" y="0" width="560" height="220" rx="8" fill="#FFFFFF" />
          {/* Box Model */}
          <text x="152" y="22" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#4F46E5">CSS Box Model</text>
          <rect x="24" y="32" width="256" height="170" rx="8" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.5" strokeDasharray="5 3" />
          <text x="36" y="48" fontSize="10" fontWeight="700" fill="#92400E">Margin (jarak luar)</text>
          <rect x="48" y="56" width="208" height="128" rx="6" fill="#E0E7FF" stroke="#4F46E5" strokeWidth="2.4" />
          <text x="60" y="72" fontSize="10" fontWeight="700" fill="#4338CA">Border (garis tepi)</text>
          <rect x="72" y="80" width="160" height="84" rx="5" fill="#DCFCE7" stroke="#15803D" strokeWidth="1.4" />
          <text x="84" y="96" fontSize="10" fontWeight="700" fill="#15803D">Padding (ruang dalam)</text>
          <rect x="96" y="106" width="112" height="40" rx="4" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.3" />
          <text x="152" y="130" textAnchor="middle" fontSize="11" fontWeight="700" fill="#18181B">Content (Teks/Img)</text>

          {/* HTML5 Semantik */}
          <text x="424" y="22" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#18181B">Kerangka Semantik HTML5</text>
          <rect x="312" y="32" width="224" height="28" rx="5" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.3" />
          <text x="424" y="50" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1D4ED8">&lt;header&gt; &amp; &lt;nav&gt;</text>

          <rect x="312" y="66" width="144" height="96" rx="5" fill="#ECFDF5" stroke="#047857" strokeWidth="1.3" />
          <text x="384" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fill="#047857">&lt;main&gt;</text>
          <rect x="322" y="92" width="124" height="28" rx="4" fill="#FFFFFF" stroke="#047857" strokeWidth="1" />
          <text x="384" y="110" textAnchor="middle" fontSize="9.5" fill="#18181B">&lt;section&gt;</text>
          <rect x="322" y="126" width="124" height="28" rx="4" fill="#FFFFFF" stroke="#047857" strokeWidth="1" />
          <text x="384" y="144" textAnchor="middle" fontSize="9.5" fill="#18181B">&lt;article&gt;</text>

          <rect x="464" y="66" width="72" height="96" rx="5" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.3" />
          <text x="500" y="118" textAnchor="middle" fontSize="10" fontWeight="700" fill="#92400E">&lt;aside&gt;</text>

          <rect x="312" y="168" width="224" height="34" rx="5" fill="#F4F2EC" stroke="#57534E" strokeWidth="1.3" />
          <text x="424" y="189" textAnchor="middle" fontSize="10" fontWeight="700" fill="#18181B">&lt;footer&gt; (Hak cipta &amp; kontak)</text>
        </svg>
      );

    case 'inf-03-domain-hosting-dns':
      return (
        <svg viewBox="0 0 560 218" className="h-auto w-full" role="img" aria-label="Alur resolusi DNS menghubungkan nama domain ke alamat IP server web hosting beserta lima jenis layanan hosting">
          <rect x="0" y="0" width="560" height="218" rx="8" fill="#FFFFFF" />
          {/* Alur DNS */}
          <rect x="20" y="22" width="136" height="68" rx="8" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="1.6" />
          <text x="88" y="46" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4F46E5">Nama Domain</text>
          <text x="88" y="64" textAnchor="middle" fontSize="10" fill="#18181B">namasekolah.sch.id</text>
          <text x="88" y="80" textAnchor="middle" fontSize="9" fill="#57534E">(Alamat yang diingat)</text>

          <path d="M 160 56 L 198 56" stroke="#18181B" strokeWidth="1.8" />
          <polygon points="196,51 204,56 196,61" fill="#18181B" />

          <rect x="208" y="22" width="144" height="68" rx="8" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.6" />
          <text x="280" y="46" textAnchor="middle" fontSize="11" fontWeight="700" fill="#92400E">DNS &amp; Nameserver</text>
          <text x="280" y="64" textAnchor="middle" fontSize="10" fill="#18181B">Terjemah → IP Address</text>
          <text x="280" y="80" textAnchor="middle" fontSize="9" fill="#57534E">(Propagasi DNS global)</text>

          <path d="M 356 56 L 394 56" stroke="#18181B" strokeWidth="1.8" />
          <polygon points="392,51 400,56 392,61" fill="#18181B" />

          <rect x="404" y="22" width="136" height="68" rx="8" fill="#ECFDF5" stroke="#047857" strokeWidth="1.6" />
          <text x="472" y="46" textAnchor="middle" fontSize="11" fontWeight="700" fill="#047857">Web Hosting</text>
          <text x="472" y="64" textAnchor="middle" fontSize="10" fill="#18181B">Simpan file &amp; DB</text>
          <text x="472" y="80" textAnchor="middle" fontSize="9" fill="#57534E">(Storage · Bandwidth · Uptime)</text>

          {/* 5 Jenis Hosting */}
          <rect x="20" y="108" width="520" height="90" rx="8" fill="#F4F2EC" stroke="#E6E2D8" />
          <text x="280" y="128" textAnchor="middle" fontSize="11" fontWeight="700" fill="#18181B">5 Jenis Hosting &amp; Pilihan Tepat</text>
          <text x="280" y="148" textAnchor="middle" fontSize="10" fill="#57534E">Shared (hemat, berbagi resource) · VPS (virtual terisolasi) · Dedicated (1 server penuh)</text>
          <text x="280" y="166" textAnchor="middle" fontSize="10" fill="#57534E">Cloud (multi-server, auto-scaling trafik lonjakan) · Hosting Statis (file HTML/CSS/JS, index.html)</text>
          <text x="280" y="186" textAnchor="middle" fontSize="10" fontWeight="700" fill="#B91C1C">Keamanan Klien: Jangan pernah simpan password/rahasia di HTML/CSS (tetap terbaca via Inspect!)</text>
        </svg>
      );

    case 'bio-03-punnett-mendel':
    default:
      return (
        <svg viewBox="0 0 560 205" className="h-auto w-full" role="img" aria-label="Diagram kotak Punnett persilangan monohibrid Aa kali Aa">
          <rect x="0" y="0" width="560" height="205" rx="8" fill="#FFFFFF" />
          <text x="165" y="34" textAnchor="middle" fontSize="12.5" fill="#18181B" fontWeight="700">Kotak Punnett (Aa × Aa)</text>
          <text x="135" y="60" textAnchor="middle" fontSize="12" fill="#1D4ED8" fontWeight="700">A</text>
          <text x="205" y="60" textAnchor="middle" fontSize="12" fill="#1D4ED8" fontWeight="700">a</text>
          <text x="86" y="98" textAnchor="middle" fontSize="12" fill="#047857" fontWeight="700">A</text>
          <text x="86" y="148" textAnchor="middle" fontSize="12" fill="#047857" fontWeight="700">a</text>
          <rect x="100" y="70" width="70" height="50" fill="#DBEAFE" stroke="#18181B" />
          <text x="135" y="100" textAnchor="middle" fontSize="13" fontWeight="700" fill="#18181B">AA</text>
          <rect x="170" y="70" width="70" height="50" fill="#DBEAFE" stroke="#18181B" />
          <text x="205" y="100" textAnchor="middle" fontSize="13" fontWeight="700" fill="#18181B">Aa</text>
          <rect x="100" y="120" width="70" height="50" fill="#DBEAFE" stroke="#18181B" />
          <text x="135" y="150" textAnchor="middle" fontSize="13" fontWeight="700" fill="#18181B">Aa</text>
          <rect x="170" y="120" width="70" height="50" fill="#F4F2EC" stroke="#18181B" />
          <text x="205" y="150" textAnchor="middle" fontSize="13" fontWeight="700" fill="#57534E">aa</text>
          {/* Ringkasan */}
          <rect x="285" y="62" width="240" height="106" rx="6" fill="#F4F2EC" stroke="#E6E2D8" />
          <text x="305" y="90" fontSize="12" fontWeight="700" fill="#18181B">Rasio Genotipe: 1 : 2 : 1</text>
          <text x="305" y="114" fontSize="12" fontWeight="700" fill="#1D4ED8">Rasio Fenotipe: 3 Dominan : 1 Resesif</text>
          <text x="305" y="142" fontSize="11" fill="#57534E">Dihibrid: kalikan peluang per sifat</text>
          <text x="305" y="158" fontSize="11" fill="#57534E">P(A_B_) = 3/4 × 3/4 = 9/16</text>
        </svg>
      );
  }
}

export function ConceptDiagram({ diagramId, caption }: ConceptDiagramProps) {
  return (
    <figure className="my-5 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2.5 sm:my-6 sm:p-4">
      <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-white">
        {renderDiagramSvg(diagramId)}
      </div>
      <figcaption className="mt-2.5 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
        {caption}
      </figcaption>
    </figure>
  );
}
