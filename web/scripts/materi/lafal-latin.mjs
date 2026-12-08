// Cara baca bahasa SPANYOL dan JERMAN dengan ejaan gaya Indonesia, dibuat dari aturan ejaan
// (kedua bahasa ini cukup teratur) + daftar pengecualian untuk kata yang tidak ikut aturan.
// Konvensi: é = e seperti "enak", e = e lemah seperti "emas", c = seperti "cari", kh = h di tenggorokan.

const susun = (teks, perKata) =>
  teks
    .split(/(\s+|[¿?¡!,.…/]+)/)
    .map((k) => (/^[\p{L}'-]+$/u.test(k) ? perKata(k) : k))
    .join('')
    .replace(/[¿¡]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

// ---------------------------------------------------------------- SPANYOL (logat Spanyol, sama dengan suara es-ES)
const KECUALI_ES = { y: 'i', hoy: 'oi', muy: 'mui', hay: 'ai', internet: 'intérnét', fútbol: 'futbol', ok: 'okéi' };

function kataSpanyol(asli) {
  const k = asli.toLowerCase();
  if (KECUALI_ES[k]) return KECUALI_ES[k];
  let s = k.normalize('NFC');
  const ganti = [
    [/ch/g, 'ç'], [/h/g, ''], [/ll/g, 'y'], [/ñ/g, 'ny'], [/qu(?=[eéií])/g, 'k'], [/gü/g, 'gw'], [/gu(?=[eéií])/g, 'g'],
    [/g(?=[eéií])/g, 'kh'], [/j/g, 'kh'], [/c(?=[eéií])/g, 'th'], [/z/g, 'th'], [/c/g, 'k'],
    [/v/g, 'b'], [/x/g, 'ks'], [/y$/g, 'i'], [/[áà]/g, 'a'], [/[éè]/g, 'e'], [/[íì]/g, 'i'], [/[óò]/g, 'o'], [/[úùü]/g, 'u'],
    [/e/g, 'é'], [/ç/g, 'c'],
  ];
  for (const [a, b] of ganti) s = s.replace(a, b);
  return s;
}

export const bacaSpanyol = (teks) => ({ baca: susun(teks, kataSpanyol) });

// ---------------------------------------------------------------- JERMAN
const KECUALI_DE = {
  technologie: 'téknologii', technik: 'téknik', ironie: 'ironii', metapher: 'métafa', computer: 'kompyuta', internet: 'intanét', app: 'ép',
  handy: 'héndi', park: 'park', restaurant: 'réstoroŋ', hotel: 'hotél', bus: 'bus', film: 'film', sport: 'syport', musik: 'muziik',
  passwort: 'paswort', budget: 'büjé', labor: 'labor', daten: 'daaten', politik: 'politiik', experiment: 'éksperimént', theorie: 'téorii',
  hypothese: 'hüpotéze', temperatur: 'témperatuur', medikament: 'médikamént', investition: 'invéstitsion', nostalgie: 'nostalgii',
  souveränität: 'suveréniteet', reservierung: 'rézerviiruŋ', der: 'dér', die: 'dii', das: 'das', den: 'dén', dem: 'dém', des: 'dés',
  ich: 'ikh', mit: 'mit', ist: 'ist', es: 'és', in: 'in', im: 'im', und: 'unt', hat: 'hat', ein: 'ain', eine: 'aine', nicht: 'nikht',
  sie: 'zii', wie: 'vii', ihnen: 'iinen', geht: 'géét', danke: 'daŋke', bitte: 'bite', hallo: 'halo', tag: 'taak', guten: 'guuten',
  morgen: 'morgen', abend: 'aabent', auf: 'auf', wiedersehen: 'viidazéén', heiße: 'haise', entschuldigung: 'éntsyuldiguŋ',
  vater: 'faata', mutter: 'muta', bruder: 'bruuda', schwester: 'syvésta', kind: 'kint', freund: 'froint', lehrer: 'lééra', familie: 'familie',
  wirtschaft: 'virtsyaft', weltschmerz: 'véltsymérts', fortschritt: 'fortsyrit', recyceln: 'risaikeln', kaffee: 'kafe',
  orange: 'oransye', geehrte: 'ge-éérte', beeinflussen: 'be-ainflusen', ersparnisse: 'ersyparnise', bleistift: 'blaisytift',
  morgenstund: 'morgensytunt', abstimmung: 'apsytimung', besprechung: 'besyprekhung', vorstellungsgespräch: 'forsytelungsgesyprékh',
  unterstützen: 'untersytütsen', verspätet: 'fersypéétet', kinderspiel: 'kindersypiil', familie: 'famiilie', zinsen: 'tsinzen',
  großvater: 'groosfaata', großmutter: 'groosmuta', meister: 'maista', zweifel: 'tsvaifel', meinung: 'mainuŋ', nach: 'naakh',
  zu: 'tsuu', zusammenfassend: 'tsuzamenfasent', einerseits: 'ainazaits', andererseits: 'andarazaits', erstens: 'éérstens',
  außerdem: 'ausadém', jedoch: 'yédokh', deshalb: 'déshalp', zum: 'tsum', beispiel: 'baisypiil', stimme: 'syime', dagegen: 'dagéégen',
};

// Dibaca dari kiri ke kanan: pola terpanjang dicoba lebih dulu, jadi hasil satu aturan tidak diubah aturan lain.
const POLA_DE = [
  ['tsch', 'c'], ['sch', 'sy'], ['chs', 'ks'], ['ch', 'kh'], ['ck', 'k'], ['tz', 'ts'], ['ph', 'f'], ['th', 't'], ['qu', 'kv'],
  ['ß', 's'], ['ss', 's'], ['ei', 'ai'], ['ey', 'ai'], ['ie', 'ii'], ['eu', 'oi'], ['äu', 'oi'], ['ee', 'éé'], ['eh', 'éé'],
  ['ah', 'aa'], ['oh', 'oo'], ['uh', 'uu'], ['üh', 'üü'], ['öh', 'öö'], ['äh', 'éé'], ['ih', 'ii'], ['aa', 'aa'], ['oo', 'oo'],
  ['ä', 'é'], ['z', 'ts'], ['w', 'v'], ['v', 'f'], ['j', 'y'], ['y', 'ü'], ['nk', 'ngk'],
];
const VOKAL_DE = /[aeiouäöüy]/;

function kataJerman(asli) {
  const k = asli.toLowerCase();
  if (KECUALI_DE[k]) return KECUALI_DE[k].replace(/ŋ/g, 'ng');
  let w = k, awal = '';
  // sp/st di awal kata dibaca "syp/syt"
  if (/^s[pt]/.test(w)) { awal = 'sy' + w[1]; w = w.slice(2); }
  let hasil = awal;
  for (let i = 0; i < w.length; ) {
    // s di depan vokal (awal kata/suku) = "z"
    if (w[i] === 's' && VOKAL_DE.test(w[i + 1] ?? '') && (i === 0 || !VOKAL_DE.test(w[i - 1]) === false)) { hasil += 'z'; i++; continue; }
    const p = POLA_DE.find(([a]) => w.startsWith(a, i));
    if (p) { hasil += p[1]; i += p[0].length; continue; }
    // konsonan ganda dibaca satu
    if (w[i] === w[i + 1] && !VOKAL_DE.test(w[i])) { hasil += w[i]; i += 2; continue; }
    hasil += w[i]; i++;
  }
  return hasil
    .replace(/ig$/, 'ikh')
    .replace(/er$/, 'a')
    .replace(/b$/, 'p').replace(/d$/, 't').replace(/(?<!n)g$/, 'k');
}

export const bacaJerman = (teks) => ({ baca: susun(teks, kataJerman) });
