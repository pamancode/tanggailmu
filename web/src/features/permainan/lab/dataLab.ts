// Data Lab Kimia virtual. Semua angka/rumus sudah dicek; nilai pH adalah perkiraan umum.
// Aman: semua percobaan hanya disimulasikan di layar.

export interface Unsur { simbol: string; nama: string; nomor: number; jenis: 'logam' | 'nonlogam'; warna: string }

export const UNSUR: Unsur[] = [
  { simbol: 'H', nama: 'Hidrogen', nomor: 1, jenis: 'nonlogam', warna: '#e0f2fe' },
  { simbol: 'C', nama: 'Karbon', nomor: 6, jenis: 'nonlogam', warna: '#a8a29e' },
  { simbol: 'N', nama: 'Nitrogen', nomor: 7, jenis: 'nonlogam', warna: '#93c5fd' },
  { simbol: 'O', nama: 'Oksigen', nomor: 8, jenis: 'nonlogam', warna: '#fca5a5' },
  { simbol: 'Na', nama: 'Natrium', nomor: 11, jenis: 'logam', warna: '#c4b5fd' },
  { simbol: 'Mg', nama: 'Magnesium', nomor: 12, jenis: 'logam', warna: '#86efac' },
  { simbol: 'S', nama: 'Belerang', nomor: 16, jenis: 'nonlogam', warna: '#fde047' },
  { simbol: 'Cl', nama: 'Klorin', nomor: 17, jenis: 'nonlogam', warna: '#bef264' },
  { simbol: 'Ca', nama: 'Kalsium', nomor: 20, jenis: 'logam', warna: '#fdba74' },
];

export interface Senyawa { rumus: string; nama: string; atom: Record<string, number>; info: string; ikon: string; bahaya?: string }

export const SENYAWA: Senyawa[] = [
  { rumus: 'H₂', nama: 'Gas hidrogen', atom: { H: 2 }, ikon: '🎈', info: 'Gas paling ringan di alam semesta. Dipakai sebagai bahan bakar roket.', bahaya: 'Sangat mudah terbakar.' },
  { rumus: 'O₂', nama: 'Gas oksigen', atom: { O: 2 }, ikon: '🫁', info: 'Gas yang kita hirup untuk bernapas; juga dibutuhkan agar api menyala.' },
  { rumus: 'N₂', nama: 'Gas nitrogen', atom: { N: 2 }, ikon: '🌫️', info: 'Penyusun terbesar udara (sekitar 78%). Ikatannya rangkap tiga, sangat kuat.' },
  { rumus: 'O₃', nama: 'Ozon', atom: { O: 3 }, ikon: '🛡️', info: 'Lapisan ozon di stratosfer melindungi Bumi dari sinar ultraviolet.' },
  { rumus: 'Cl₂', nama: 'Gas klorin', atom: { Cl: 2 }, ikon: '🏊', info: 'Gas kuning kehijauan. Senyawa klorin dipakai untuk membunuh kuman di air kolam renang.', bahaya: 'Beracun jika terhirup.' },
  { rumus: 'H₂O', nama: 'Air', atom: { H: 2, O: 1 }, ikon: '💧', info: 'Senyawa paling penting bagi kehidupan. Molekulnya berbentuk bengkok (seperti huruf V).' },
  { rumus: 'H₂O₂', nama: 'Hidrogen peroksida', atom: { H: 2, O: 2 }, ikon: '🩹', info: 'Larutan 3%-nya dipakai sebagai antiseptik pembersih luka.' },
  { rumus: 'CO₂', nama: 'Karbon dioksida', atom: { C: 1, O: 2 }, ikon: '🥤', info: 'Dihembuskan saat bernapas, dipakai tumbuhan untuk fotosintesis, dan membuat gelembung minuman bersoda.' },
  { rumus: 'CO', nama: 'Karbon monoksida', atom: { C: 1, O: 1 }, ikon: '☠️', info: 'Gas tidak berwarna dan tidak berbau dari pembakaran tidak sempurna (misalnya knalpot).', bahaya: 'Sangat beracun.' },
  { rumus: 'CH₄', nama: 'Metana', atom: { C: 1, H: 4 }, ikon: '🔥', info: 'Komponen utama gas alam dan biogas.', bahaya: 'Mudah terbakar.' },
  { rumus: 'NH₃', nama: 'Amonia', atom: { N: 1, H: 3 }, ikon: '🌾', info: 'Gas berbau menyengat; bahan baku pupuk urea.', bahaya: 'Mengiritasi mata dan saluran napas.' },
  { rumus: 'NO₂', nama: 'Nitrogen dioksida', atom: { N: 1, O: 2 }, ikon: '🚗', info: 'Gas cokelat kemerahan, polutan dari kendaraan; ikut menyebabkan hujan asam.', bahaya: 'Beracun.' },
  { rumus: 'HNO₃', nama: 'Asam nitrat', atom: { H: 1, N: 1, O: 3 }, ikon: '⚗️', info: 'Asam kuat; dipakai membuat pupuk.', bahaya: 'Sangat korosif.' },
  { rumus: 'HCl', nama: 'Hidrogen klorida (asam klorida)', atom: { H: 1, Cl: 1 }, ikon: '🧪', info: 'Larutannya disebut asam klorida, asam kuat. Lambung kita menghasilkan HCl untuk mencerna makanan.', bahaya: 'Korosif.' },
  { rumus: 'H₂S', nama: 'Hidrogen sulfida', atom: { H: 2, S: 1 }, ikon: '🥚', info: 'Gas berbau telur busuk, ditemukan di sekitar kawah gunung berapi.', bahaya: 'Beracun.' },
  { rumus: 'SO₂', nama: 'Belerang dioksida', atom: { S: 1, O: 2 }, ikon: '🌋', info: 'Gas dari gunung berapi dan pembakaran batu bara; penyebab hujan asam.', bahaya: 'Mengiritasi saluran napas.' },
  { rumus: 'H₂SO₄', nama: 'Asam sulfat', atom: { H: 2, S: 1, O: 4 }, ikon: '🔋', info: 'Asam kuat yang dipakai di aki kendaraan dan industri pupuk.', bahaya: 'Sangat korosif.' },
  { rumus: 'NaCl', nama: 'Natrium klorida (garam dapur)', atom: { Na: 1, Cl: 1 }, ikon: '🧂', info: 'Garam dapur. Terbentuk dari ikatan ion antara Na⁺ dan Cl⁻.' },
  { rumus: 'NaOH', nama: 'Natrium hidroksida (soda api)', atom: { Na: 1, O: 1, H: 1 }, ikon: '🧼', info: 'Basa kuat untuk membuat sabun.', bahaya: 'Sangat korosif bagi kulit.' },
  { rumus: 'NaHCO₃', nama: 'Natrium bikarbonat (soda kue)', atom: { Na: 1, H: 1, C: 1, O: 3 }, ikon: '🧁', info: 'Soda kue. Melepaskan gas CO₂ sehingga adonan kue mengembang.' },
  { rumus: 'Na₂CO₃', nama: 'Natrium karbonat (soda abu)', atom: { Na: 2, C: 1, O: 3 }, ikon: '🫧', info: 'Bahan pembuatan kaca dan deterjen.' },
  { rumus: 'MgO', nama: 'Magnesium oksida', atom: { Mg: 1, O: 1 }, ikon: '✨', info: 'Abu putih yang terbentuk saat pita magnesium dibakar dengan nyala putih sangat terang.' },
  { rumus: 'MgCl₂', nama: 'Magnesium klorida', atom: { Mg: 1, Cl: 2 }, ikon: '🌊', info: 'Garam yang terkandung dalam air laut; bahan pembuatan tahu (nigari).' },
  { rumus: 'CaO', nama: 'Kalsium oksida (kapur tohor)', atom: { Ca: 1, O: 1 }, ikon: '🪨', info: 'Kapur tohor. Bereaksi dengan air sambil melepaskan panas.', bahaya: 'Panas dan korosif saat terkena air.' },
  { rumus: 'Ca(OH)₂', nama: 'Kalsium hidroksida (air kapur)', atom: { Ca: 1, O: 2, H: 2 }, ikon: '🥛', info: 'Larutannya disebut air kapur; menjadi keruh jika ditiup karena bereaksi dengan CO₂.' },
  { rumus: 'CaCO₃', nama: 'Kalsium karbonat', atom: { Ca: 1, C: 1, O: 3 }, ikon: '🐚', info: 'Penyusun batu kapur, marmer, kapur tulis, dan cangkang telur.' },
  { rumus: 'CaCl₂', nama: 'Kalsium klorida', atom: { Ca: 1, Cl: 2 }, ikon: '📦', info: 'Penyerap lembap (sering ada di kemasan penyerap air lemari).' },
];

/** Cari senyawa yang susunan atomnya sama persis. */
export function cariSenyawa(atom: Record<string, number>): Senyawa | undefined {
  const kunci = (a: Record<string, number>) => Object.entries(a).filter(([, n]) => n > 0).sort(([x], [y]) => x.localeCompare(y)).map(([s, n]) => `${s}${n}`).join('');
  const k = kunci(atom);
  return SENYAWA.find((s) => kunci(s.atom) === k);
}

export interface Larutan { nama: string; ikon: string; ph: number; ket: string }
export const LARUTAN: Larutan[] = [
  { nama: 'Asam klorida 0,1 M', ikon: '🧪', ph: 1, ket: 'Asam kuat (seperti asam lambung).' },
  { nama: 'Air jeruk nipis', ikon: '🍋', ph: 2, ket: 'Mengandung asam sitrat.' },
  { nama: 'Cuka dapur', ikon: '🫙', ph: 3, ket: 'Mengandung asam asetat.' },
  { nama: 'Jus tomat', ikon: '🍅', ph: 4, ket: 'Sedikit asam.' },
  { nama: 'Kopi hitam', ikon: '☕', ph: 5, ket: 'Asam lemah.' },
  { nama: 'Air murni', ikon: '💧', ph: 7, ket: 'Netral.' },
  { nama: 'Air laut', ikon: '🌊', ph: 8, ket: 'Sedikit basa.' },
  { nama: 'Larutan soda kue', ikon: '🧁', ph: 8.5, ket: 'Basa lemah.' },
  { nama: 'Air sabun', ikon: '🧼', ph: 10, ket: 'Basa; terasa licin.' },
  { nama: 'Cairan pembersih amonia', ikon: '🧴', ph: 11, ket: 'Basa.' },
  { nama: 'Pemutih pakaian', ikon: '🫗', ph: 12.5, ket: 'Basa kuat.' },
  { nama: 'Natrium hidroksida 0,1 M', ikon: '⚗️', ph: 13, ket: 'Basa kuat.' },
];
export const sifatPh = (ph: number) => (ph < 7 ? 'asam' : ph > 7 ? 'basa' : 'netral');

/** Warna kertas indikator universal (perkiraan) untuk nilai pH. */
export function warnaIndikator(ph: number): string {
  const W = ['#dc2626', '#e11d48', '#ef4444', '#f97316', '#f59e0b', '#eab308', '#a3e635', '#22c55e', '#14b8a6', '#06b6d4', '#3b82f6', '#4f46e5', '#6d28d9', '#7c3aed', '#581c87'];
  return W[Math.max(0, Math.min(14, Math.round(ph)))];
}

export interface Percobaan {
  id: string;
  judul: string;
  bahan: [string, string];
  ikon: [string, string];
  tanya: string;
  pilihan: [string, string, string]; // pilihan[0] = benar (diacak saat tampil)
  hasil: string;
  persamaan?: string;
  efek: 'gelembung' | 'warna' | 'keruh' | 'panas' | 'cahaya' | 'karat';
  warnaAwal: string;
  warnaAkhir: string;
  bahaya?: string;
}

export const PERCOBAAN: Percobaan[] = [
  { id: 'cuka-soda', judul: 'Gunung Berapi Mini', bahan: ['Cuka dapur', 'Soda kue'], ikon: ['🫙', '🧁'], tanya: 'Apa yang terjadi saat cuka dituang ke soda kue?',
    pilihan: ['Muncul banyak busa dan gelembung gas', 'Campuran berubah menjadi batu', 'Tidak terjadi apa-apa'],
    hasil: 'Asam asetat dalam cuka bereaksi dengan soda kue menghasilkan gas karbon dioksida (CO₂) yang membentuk busa.', persamaan: 'NaHCO₃ + CH₃COOH → CH₃COONa + H₂O + CO₂↑', efek: 'gelembung', warnaAwal: '#f8fafc', warnaAkhir: '#f1f5f9' },
  { id: 'kanji-iodin', judul: 'Uji Amilum', bahan: ['Larutan tepung kanji', 'Larutan iodin (povidon iodin)'], ikon: ['🥣', '🟤'], tanya: 'Warna apa yang muncul saat iodin diteteskan ke larutan kanji?',
    pilihan: ['Biru kehitaman', 'Merah muda', 'Tetap bening'],
    hasil: 'Iodin membentuk kompleks berwarna biru kehitaman dengan amilum (pati). Ini cara menguji adanya karbohidrat pati dalam makanan.', efek: 'warna', warnaAwal: '#f5f5f4', warnaAkhir: '#1e1b4b' },
  { id: 'kunyit-sabun', judul: 'Indikator Kunyit', bahan: ['Air kunyit', 'Air sabun'], ikon: ['🟡', '🧼'], tanya: 'Air kunyit berwarna kuning. Jika dicampur air sabun (basa), warnanya menjadi…',
    pilihan: ['Merah kecokelatan', 'Biru', 'Tetap kuning cerah'],
    hasil: 'Kunyit adalah indikator alami: kuning dalam suasana asam/netral dan berubah merah kecokelatan dalam suasana basa.', efek: 'warna', warnaAwal: '#facc15', warnaAkhir: '#9a3412' },
  { id: 'kubis-cuka', judul: 'Kubis Ungu + Asam', bahan: ['Air rebusan kubis ungu', 'Cuka dapur'], ikon: ['🥬', '🫙'], tanya: 'Air kubis ungu dicampur cuka (asam). Warnanya menjadi…',
    pilihan: ['Merah muda kemerahan', 'Hijau', 'Kuning'],
    hasil: 'Antosianin dalam kubis ungu berubah merah/merah muda dalam suasana asam.', efek: 'warna', warnaAwal: '#7c3aed', warnaAkhir: '#ec4899' },
  { id: 'kubis-sabun', judul: 'Kubis Ungu + Basa', bahan: ['Air rebusan kubis ungu', 'Air sabun'], ikon: ['🥬', '🧼'], tanya: 'Air kubis ungu dicampur air sabun (basa). Warnanya menjadi…',
    pilihan: ['Hijau', 'Merah', 'Bening'],
    hasil: 'Dalam suasana basa, antosianin kubis ungu berubah menjadi hijau kebiruan hingga hijau.', efek: 'warna', warnaAwal: '#7c3aed', warnaAkhir: '#16a34a' },
  { id: 'netralisasi', judul: 'Netralisasi', bahan: ['Asam klorida (HCl)', 'Natrium hidroksida (NaOH)'], ikon: ['🧪', '⚗️'], tanya: 'Jika asam kuat dan basa kuat dicampur dalam jumlah setara, hasilnya…',
    pilihan: ['Garam dan air yang bersifat netral, campuran terasa hangat', 'Asam yang lebih kuat', 'Gas oksigen'],
    hasil: 'Reaksi penetralan menghasilkan garam dapur dan air (pH 7) serta melepaskan panas (eksoterm).', persamaan: 'HCl + NaOH → NaCl + H₂O', efek: 'panas', warnaAwal: '#fecaca', warnaAkhir: '#bbf7d0', bahaya: 'HCl dan NaOH korosif. Di lab sungguhan wajib kacamata, sarung tangan, dan pengawasan guru.' },
  { id: 'mg-hcl', judul: 'Logam + Asam', bahan: ['Pita magnesium (Mg)', 'Asam klorida (HCl)'], ikon: ['🎗️', '🧪'], tanya: 'Pita magnesium dimasukkan ke asam klorida. Yang terlihat adalah…',
    pilihan: ['Gelembung gas hidrogen dan pita perlahan habis', 'Pita berubah menjadi emas', 'Larutan membeku'],
    hasil: 'Magnesium bereaksi dengan asam menghasilkan garam magnesium klorida dan gas hidrogen.', persamaan: 'Mg + 2HCl → MgCl₂ + H₂↑', efek: 'gelembung', warnaAwal: '#f1f5f9', warnaAkhir: '#e2e8f0', bahaya: 'Gas hidrogen mudah terbakar; asam korosif. Hanya dengan pengawasan guru.' },
  { id: 'peroksida-ragi', judul: 'Pasta Gigi Gajah Mini', bahan: ['Hidrogen peroksida 3%', 'Ragi roti'], ikon: ['🩹', '🍞'], tanya: 'Ragi dicampurkan ke hidrogen peroksida. Apa yang terjadi?',
    pilihan: ['Muncul busa dari gas oksigen', 'Larutan berubah menjadi minyak', 'Larutan menjadi dingin membeku'],
    hasil: 'Enzim katalase dalam ragi mempercepat penguraian hidrogen peroksida menjadi air dan gas oksigen.', persamaan: '2H₂O₂ → 2H₂O + O₂↑', efek: 'gelembung', warnaAwal: '#f8fafc', warnaAkhir: '#fef9c3' },
  { id: 'air-kapur', judul: 'Uji Napas', bahan: ['Air kapur (Ca(OH)₂)', 'Embusan napas (CO₂)'], ikon: ['🥛', '😮‍💨'], tanya: 'Air kapur yang bening ditiup dengan sedotan. Air kapur menjadi…',
    pilihan: ['Keruh keputihan', 'Merah', 'Tetap bening selamanya'],
    hasil: 'Karbon dioksida dari napas bereaksi dengan air kapur membentuk endapan kalsium karbonat yang membuat larutan keruh. Ini bukti kita menghembuskan CO₂.', persamaan: 'Ca(OH)₂ + CO₂ → CaCO₃↓ + H₂O', efek: 'keruh', warnaAwal: '#f8fafc', warnaAkhir: '#e7e5e4' },
  { id: 'karat', judul: 'Perkaratan', bahan: ['Paku besi', 'Air + udara (beberapa hari)'], ikon: ['🔩', '💧'], tanya: 'Paku besi dibiarkan di air terbuka selama beberapa hari. Paku menjadi…',
    pilihan: ['Berkarat cokelat kemerahan', 'Mengilap seperti baru', 'Berubah menjadi kayu'],
    hasil: 'Besi bereaksi dengan oksigen dan air membentuk karat (besi oksida terhidrasi). Mencegahnya: dicat, dilumuri oli, atau dilapisi seng.', persamaan: '4Fe + 3O₂ + xH₂O → 2Fe₂O₃·xH₂O', efek: 'karat', warnaAwal: '#cbd5e1', warnaAkhir: '#9a3412' },
  { id: 'bakar-mg', judul: 'Membakar Magnesium', bahan: ['Pita magnesium (Mg)', 'Api / oksigen'], ikon: ['🎗️', '🔥'], tanya: 'Pita magnesium dibakar. Yang terlihat adalah…',
    pilihan: ['Nyala putih sangat terang, menyisakan abu putih', 'Asap hitam pekat tanpa cahaya', 'Pita meleleh menjadi cairan biru'],
    hasil: 'Magnesium terbakar dengan oksigen menghasilkan magnesium oksida (abu putih) dan cahaya putih yang sangat terang.', persamaan: '2Mg + O₂ → 2MgO', efek: 'cahaya', warnaAwal: '#e2e8f0', warnaAkhir: '#ffffff', bahaya: 'Jangan menatap nyala magnesium secara langsung.' },
  { id: 'cangkang-cuka', judul: 'Telur Tanpa Cangkang', bahan: ['Telur mentah', 'Cuka dapur'], ikon: ['🥚', '🫙'], tanya: 'Telur direndam dalam cuka. Apa yang terjadi pada cangkangnya?',
    pilihan: ['Muncul gelembung dan cangkang perlahan larut', 'Cangkang menjadi lebih tebal', 'Telur langsung matang'],
    hasil: 'Cangkang telur tersusun atas kalsium karbonat yang bereaksi dengan asam asetat menghasilkan gas CO₂, sehingga cangkang larut.', persamaan: 'CaCO₃ + 2CH₃COOH → Ca(CH₃COO)₂ + H₂O + CO₂↑', efek: 'gelembung', warnaAwal: '#fef3c7', warnaAkhir: '#fefce8' },
];
