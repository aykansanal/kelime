// yap.py çıktısı, elle düzenleme; kaynağı kaynak/ klasöründe.
const PAKETLER = {};
// Kendi çizgi yazımız: her harf bir ya da birkaç kalem hareketi, yazı tipi dosyası yok.
// Ölçü: taban çizgisi y=0, küçük harf boyu 52, büyük harf 74, genişlik kalemin ortasından ölçülür.
// Kenar sınıfı aralığı belirler: s düz sap, r yuvarlak, o açık ya da eğik kenar.
const DAIRE = 'M0-26a26 26 0 1 0 52 0a26 26 0 1 0-52 0';
const HARF = {
  a: ['r', 's', 52, DAIRE + 'M52-52V0'],
  b: ['s', 'r', 52, 'M0-78V0' + DAIRE],
  c: ['r', 'o', 45, 'M44.4-44.4A26 26 0 1 0 44.4-7.6'],
  d: ['r', 's', 52, DAIRE + 'M52-78V0'],
  e: ['r', 'r', 52, 'M1-27H52A26 26 0 1 0 45-8'],
  f: ['o', 'o', 32, 'M33-76C20-80 11-73 11-59V0M0-49H28'],
  g: ['r', 's', 52, DAIRE + 'M52-52V-2C52 16 42 25 27 25C17 25 10 21 5 15'],
  h: ['s', 's', 45, 'M0-78V0M0-28C0-44 10-52 23-52C37-52 45-43 45-28V0'],
  i: ['s', 's', 0, 'M0-52V0M0-74h.01'],
  j: ['o', 's', 11, 'M11-52V8C11 20 3 26-7 23M11-74h.01'],
  k: ['s', 'o', 37, 'M0-78V0M35-52L1-21M13-31L37 0'],
  l: ['s', 's', 0, 'M0-78V0'],
  m: ['s', 's', 74, 'M0-52V0M0-30C0-44 8-52 18.5-52C30-52 37-44 37-30V0M37-30C37-44 45-52 55.5-52C67-52 74-44 74-30V0'],
  n: ['s', 's', 45, 'M0-52V0M0-28C0-44 10-52 23-52C37-52 45-43 45-28V0'],
  o: ['r', 'r', 52, DAIRE],
  p: ['s', 'r', 52, 'M0-52V25' + DAIRE],
  q: ['r', 's', 52, DAIRE + 'M52-52V25'],
  r: ['s', 'o', 25, 'M0-52V0M0-27C0-43 9-53 25-51'],
  s: ['r', 'r', 37, 'M35-44C31-50 26-52 19-52C9-52 2-47 2-39C2-30 10-28 19-26C28-24 37-22 37-13C37-4 29 0 19 0C10 0 3-3 0-10'],
  t: ['o', 'o', 30, 'M11-70V-16C11-4 18 1 30-1M0-50H28'],
  u: ['s', 's', 45, 'M0-52V-24C0-8 8 0 22 0C36 0 45-9 45-24M45-52V0'],
  v: ['o', 'o', 44, 'M0-52L22 0L44-52'],
  w: ['o', 'o', 68, 'M0-52L17 0L34-46L51 0L68-52'],
  x: ['o', 'o', 38, 'M0-52L38 0M38-52L0 0'],
  y: ['o', 'o', 46, 'M0-52L23-3M46-52L21 8C16 20 9 26-2 24'],
  z: ['o', 'o', 40, 'M2-52H38L1 0H40'],
  A: ['o', 'o', 58, 'M0 0L29-74L58 0M11-25H47'],
  B: ['s', 'r', 48, 'M0-74V0H25C39 0 48-8 48-20C48-32 39-39 25-39H0M25-39C35-39 43-46 43-56.5C43-67 36-74 25-74H0'],
  C: ['r', 'o', 62, 'M61-63A37 37 0 1 0 61-11'],
  D: ['s', 'r', 56, 'M0-74V0H19C42 0 56-14 56-37C56-60 42-74 19-74Z'],
  E: ['s', 'o', 42, 'M42-74H0V0H42M0-38H36'],
  F: ['s', 'o', 40, 'M40-74H0V0M0-37H34'],
  G: ['r', 's', 71, 'M61-64A37 37 0 1 0 71-32H46'],
  H: ['s', 's', 52, 'M0-74V0M52-74V0M0-38H52'],
  I: ['s', 's', 0, 'M0-74V0'],
  J: ['o', 's', 34, 'M34-74V-24C34-8 27 0 15 0C7 0 2-4 0-11'],
  K: ['s', 'o', 47, 'M0-74V0M45-74L1-33M16-46L47 0'],
  L: ['s', 'o', 38, 'M0-74V0H38'],
  M: ['s', 's', 66, 'M0 0V-74L33-28L66-74V0'],
  N: ['s', 's', 52, 'M0 0V-74L52 0V-74'],
  O: ['r', 'r', 74, 'M0-37a37 37 0 1 0 74 0a37 37 0 1 0-74 0'],
  P: ['s', 'r', 49, 'M0 0V-74H26C41-74 49-65 49-52C49-38 41-30 26-30H0'],
  R: ['s', 'o', 49, 'M0 0V-74H26C41-74 48-65 48-53C48-40 41-32 26-32H0M24-32L49 0'],
  S: ['r', 'r', 48, 'M45-62C41-70 34-74 24-74C12-74 3-66 3-56C3-44 14-41 24-38C37-35 48-31 48-19C48-7 38 0 25 0C13 0 4-4 0-14'],
  T: ['o', 'o', 54, 'M0-74H54M27-74V0'],
  U: ['s', 's', 54, 'M0-74V-28C0-10 11 0 27 0C43 0 54-10 54-28V-74'],
  V: ['o', 'o', 56, 'M0-74L28 0L56-74'],
  W: ['o', 'o', 84, 'M0-74L20 0L42-64L64 0L84-74'],
  Y: ['o', 'o', 54, 'M0-74L27-36L54-74M27-36V0'],
  Z: ['o', 'o', 50, 'M2-74H48L0 0H50'],
  0: ['r', 'r', 50, 'M0-37C0-60 9-74 25-74C41-74 50-60 50-37C50-14 41 0 25 0C9 0 0-14 0-37Z'],
  1: ['o', 's', 18, 'M0-60L18-74V0'],
  2: ['r', 'o', 47, 'M2-56C3-67 12-74 24-74C37-74 45-66 45-54C45-44 39-37 29-28L0 0H47'],
  3: ['r', 'r', 47, 'M4-63C8-70 15-74 24-74C36-74 44-67 44-57C44-46 36-40 22-40C38-40 47-33 47-20C47-8 37 0 24 0C13 0 4-5 0-14'],
  4: ['o', 'o', 50, 'M37 0V-74L0-21H50'],
  5: ['r', 'r', 47, 'M42-74H8L4-42C10-47 16-49 24-49C38-49 47-39 47-25C47-10 37 0 23 0C13 0 4-4 0-13'],
  6: ['r', 'r', 48, 'M37-74C17-62 0-44 0-24C0-9 10 0 24 0C38 0 48-10 48-24C48-38 38-47 25-47C14-47 5-41 1-31'],
  7: ['o', 'o', 46, 'M0-74H46L16 0'],
  8: ['r', 'r', 50, 'M25-40C12-40 4-47 4-57C4-67 12-74 25-74C38-74 46-67 46-57C46-47 38-40 25-40C10-40 0-32 0-20C0-8 10 0 25 0C40 0 50-8 50-20C50-32 40-40 25-40Z'],
  9: ['r', 'r', 48, 'M11 0C31-12 48-30 48-50C48-65 38-74 24-74C10-74 0-64 0-50C0-36 10-27 23-27C34-27 43-33 47-43'],
  '.': ['r', 'r', 0, 'M0-1h.01'],
  ',': ['r', 'r', 3, 'M3-2L-2 11'],
  '!': ['s', 's', 0, 'M0-74V-24M0-1h.01'],
  '?': ['r', 'r', 42, 'M0-58C2-68 10-74 21-74C34-74 42-66 42-56C42-41 21-42 21-23M21-1h.01'],
  '+': ['o', 'o', 40, 'M0-34H40M20-54V-14'],
  '=': ['o', 'o', 40, 'M0-45H40M0-23H40'],
  '-': ['o', 'o', 24, 'M0-27H24'],
  "'": ['o', 'o', 0, 'M0-76V-62'],
  // Kanji: 100 birimlik kutuda kendi çizimimiz; s.ek kalem inceltir.
  木: ['k', 'k', 92, 'M8 34H92M50 8V96M49 36Q38 64 8 82M51 36Q62 64 93 82', .86],
  林: ['k', 'k', 96, 'M4 34H45M25 8V96M24 36Q18 60 3 76M27 40Q33 50 42 57M55 34H97M76 8V96M75 36Q68 62 51 80M77 38Q84 62 98 80', .7],
  森: ['k', 'k', 98, 'M22 19H78M50 3V47M49 21Q40 36 18 45M51 21Q62 36 83 45M3 62H46M25 49V98M24 64Q18 81 2 92M27 66Q33 75 43 81M54 62H98M76 49V98M75 64Q69 82 52 93M77 64Q85 82 99 92', .6],
  火: ['k', 'k', 90, 'M22 34Q25 47 17 59M80 30Q76 43 66 52M50 6V38Q48 74 12 94M51 44Q59 76 90 94', .86],
  山: ['k', 'k', 84, 'M50 8V86M14 40V86H86M86 38V92', .9],
  花: ['k', 'k', 94, 'M6 20H94M33 6V34M67 6V34M34 40Q26 60 6 74M23 60V97M87 50Q74 62 50 68M50 42V82Q50 94 63 94H78Q92 94 93 78', .72]
};
// Türkçe ve Almanca harfler temel harften türer.
const EKLI = {
  ı: ['i', 'M0-52V0'], İ: ['I', 'M0-74V0M0-96h.01'], ö: ['o', 0, 'M15-75h.01M37-75h.01'], ü: ['u', 0, 'M12-75h.01M33-75h.01'], ä: ['a', 0, 'M15-75h.01M37-75h.01'],
  ç: ['c', 0, 'M27 1C27 7 35 8 35 15C35 22 26 25 19 21'], ş: ['s', 0, 'M19 1C19 7 27 8 27 15C27 22 18 25 11 21'], ğ: ['g', 0, 'M12-78C16-68 36-68 40-78'],
  Ö: ['O', 0, 'M25-96h.01M49-96h.01'], Ü: ['U', 0, 'M16-96h.01M38-96h.01'], Ç: ['C', 0, 'M37 1C37 7 45 8 45 15C45 22 36 25 29 21'], Ş: ['S', 0, 'M25 1C25 7 33 8 33 15C33 22 24 25 17 21']
};
for (const k in EKLI) { const [t, d, ek] = EKLI[k], h = HARF[t]; HARF[k] = [h[0], h[1], h[2], d || h[3] + ek]; }

const ARALIK = { ss: 26, sr: 22, rs: 22, rr: 18, so: 18, os: 18, ro: 14, or: 14, oo: 12, kk: 7 };
const harfAraligi = (a, b) => ARALIK[HARF[a][1] + HARF[b][0]] || 22;

// Yazının genişliği (100'lük ölçüde) ve harflerin yerleri.
function diz(metin) {
  let x = 0, once = ''; const yer = [];
  for (const h of metin) {
    if (h === ' ') { x += 40; once = ''; continue; }
    if (!HARF[h]) continue;
    if (once) x += harfAraligi(once, h); else if (yer.length) x += 8;
    yer.push([h, x]); x += HARF[h][2]; once = h;
  }
  return { en: x, yer };
}
const yaziEni = (metin, boy) => diz(metin).en * boy / 100;

// Ortalanmış yazı. dis: beyaz çıkartma kenarının kalınlığı (0 ise yok). kat: 'dis' yalnız kenarı, 'ic' yalnız harfi çizer.
function yazi(metin, { boy = 40, renk = '#10263a', kalin = 14, dis = 0, kat } = {}) {
  const { en, yer } = diz(metin);
  const cizgi = (stroke, ek) => `<g stroke="${stroke}">` + yer.map(([h, x]) => {
    const g = HARF[h], kj = g[0] === 'k', i = kj ? g[4] : 1;
    return `<path d="${g[3]}" transform="translate(${(x - en / 2).toFixed(1)} ${kj ? '-84)scale(.92' : 0})" stroke-width="${((kalin * i + ek) / (kj ? .92 : 1)).toFixed(1)}"/>`;
  }).join('') + '</g>';
  return `<g fill="none" stroke-linecap="round" stroke-linejoin="round" transform="scale(${(boy / 100).toFixed(3)})">` +
    (dis && kat !== 'ic' ? cizgi('#fff', dis * 2) : '') + (kat !== 'dis' ? cizgi(renk, 0) : '') + '</g>';
}

// Resimler: hepsi elle yazılmış SVG, yaklaşık 120x120 kutuda, ortası (0,0). Dış dosya yok.
const KOYU = '#3a2417';
const goz = (x, y, r = 5, c = '#2b2440') => `<g class="goz"><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x + r * .3}" cy="${y - r * .38}" r="${r * .34}" fill="#fff"/></g>`;
const yuz = (x, y, s = 1, c = KOYU, al = '#ff9c8f') => `<g transform="translate(${x} ${y})scale(${s})"><g class="goz"><ellipse cx="-11" rx="3.9" ry="5.3" fill="${c}"/><ellipse cx="11" rx="3.9" ry="5.3" fill="${c}"/><circle cx="-9.8" cy="-2" r="1.5" fill="#fff"/><circle cx="12.2" cy="-2" r="1.5" fill="#fff"/></g><path d="M-6 7.5q6 6.5 12 0" fill="none" stroke="${c}" stroke-width="2.9" stroke-linecap="round"/><ellipse cx="-19" cy="7" rx="4.2" ry="2.8" fill="${al}" opacity=".7"/><ellipse cx="19" cy="7" rx="4.2" ry="2.8" fill="${al}" opacity=".7"/></g>`;
const cizgi = (d, renk, kalin, ek = '') => `<path d="${d}" fill="none" stroke="${renk}" stroke-width="${kalin}" stroke-linecap="round" stroke-linejoin="round" ${ek}/>`;
const dolu = (d, renk, ek = '') => `<path d="${d}" fill="${renk}" ${ek}/>`;
const top_ = (x, y, r, renk) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${renk}"/>`;
const elips = (x, y, a, b, renk, ek = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${renk}" ${ek}/>`;
const halka = (n, f) => Array.from({ length: n }, (_, i) => f(i, i * 360 / n)).join('');

function yildizYolu(R, r) {
  let d = '';
  for (let i = 0; i < 10; i++) { const a = (-90 + i * 36) * Math.PI / 180, q = i % 2 ? r : R; d += (i ? 'L' : 'M') + (Math.cos(a) * q).toFixed(1) + ' ' + (Math.sin(a) * q).toFixed(1); }
  return d + 'Z';
}
const DAMLA = 'M0-58C22-28 38-8 38 16A38 38 0 0 1-38 16C-38-8-22-28 0-58Z';
const damla = (x, y, s, r = '#2f9be8') => `<path d="${DAMLA}" transform="translate(${x} ${y})scale(${s})" fill="${r}"/>`;
const ALEV = 'M-4-60C6-40 41-22 41 14C41 41 22 55 0 55C-22 55-41 41-41 14C-41-4-29-14-25-32C-16-24-12-18-12-9C-2-22-7-44-4-60Z';
const ALEV_IC = 'M3-20C8-8 25 2 25 23C25 39 14 49 0 49C-14 49-25 39-25 23C-25 10-17 6-14-5C-6 2-4 7-4 11C4 3 3-10 3-20Z';
const sap = cizgi('M0 24Q4 52 0 78', '#2f9e5b', 8) + dolu('M2 62Q22 40 34 52 26 68 2 66Z', '#46bd74') + dolu('M0 70Q-20 50-32 60-24 76 0 74Z', '#2f9e5b');
const yapraklar = (n, uz, en, r, renk, kay = 0) => halka(n, (i, a) => elips(0, -r, en, uz, renk, `transform="rotate(${(a + kay).toFixed(1)})"`));
const ELDEKI = 'M-23 6L-32-32M-8 0L-11-45M8 0L12-44M23 6L34-28M-24 30L-49 8';
const kanat = dolu('M-4-6C-22-62-84-60-76-14-72 10-34 14-5 6Z', '#ffd640') + dolu('M-14-10C-26-44-66-46-63-17-60-2-36 2-14-2Z', '#fff3b4') +
  dolu('M-5 8C-40 4-66 30-50 52-34 70-8 42-4 22Z', '#ffb92e') + top_(-36, 38, 8, '#fff3b4') + top_(-50, -22, 7, '#ff8a5c');
const bulut = (x, y, s, a = '#eaf4fb', b = '#c3dcee') => `<g transform="translate(${x} ${y})scale(${s})">${dolu('M-38 22A21 21 0 0 1-40-19A30 30 0 0 1 16-32A25 25 0 0 1 48-8A16 16 0 0 1 42 22Z', b, 'transform="translate(1 5)"')}${dolu('M-38 22A21 21 0 0 1-40-19A30 30 0 0 1 16-32A25 25 0 0 1 48-8A16 16 0 0 1 42 22Z', a)}</g>`;

// Ağaç, 木 karakterinin çizgilerinden yapılır: yaprak silinince geriye karakter kalır.
const DAL = [[['M', 10, 36], ['L', 90, 36]], [['M', 50, 8], ['L', 50, 98]], [['M', 49, 38], ['Q', 38, 66, 8, 86]], [['M', 51, 38], ['Q', 62, 66, 92, 86]]];
function agac(liste) {
  const kalin = [0, 11, 9.5, 7.5][liste.length];
  const X = (a, v) => (a[0] + (v - 50) / 100 * a[2]).toFixed(1), Y = (a, v) => (a[1] + (v - 50) / 100 * a[3]).toFixed(1);
  const yol = (k, a) => k.map(c => c[0] + c.slice(1).map((v, i) => i % 2 ? Y(a, v) : X(a, v)).join(' ')).join('');
  return '<g class="agac">' + liste.map(a => {
    const t = (x, y, r, f) => top_(X(a, x), Y(a, y), (r * a[3] / 100).toFixed(1), f);
    return DAL.map(k => `<path class="dal" d="${yol(k, a)}" stroke-width="${kalin}"/>`).join('') + '<g class="yaprak">' +
      t(26, 44, 22, '#2f9e5b') + t(76, 44, 22, '#2f9e5b') + t(50, 26, 28, '#46bd74') + t(40, 46, 21, '#46bd74') + t(62, 48, 18, '#3bb069') + t(40, 18, 8, '#7ed79c') + '</g>';
  }).join('') + '</g>';
}

const RESIM = {
  butter: () => elips(0, 42, 67, 12, '#fff') + elips(0, 40, 54, 7.5, '#cfe4f0') + dolu('M-48-11-33-34Q-31-37-28-37H50Q55-37 53-33L40-11Z', '#fff3b4') +
    dolu('M40-12 52.5-35Q54-35 54-31V14Q54 17 52 20L40 39Z', '#efb62a') + dolu('M-48-8Q-48-12-44-12H40V39H-43Q-48 39-48 34Z', '#ffd640') + cizgi('M22-12V39M22-12 35-37', '#f0b929', 2.5) + yuz(-14, 10, 1.05),
  fly: () => `<g class="titre">${elips(-34, -24, 33, 17, '#f0faff', 'transform="rotate(28 -34 -24)" stroke="#a9d9ec" stroke-width="2.5"')}${elips(34, -24, 33, 17, '#f0faff', 'transform="rotate(-28 34 -24)" stroke="#a9d9ec" stroke-width="2.5"')}</g>` +
    cizgi('M-20 14-38 6M-21 24-42 26M-18 34-34 46M20 14 38 6M21 24 42 26M18 34 34 46M-8-34Q-12-48-22-50M8-34Q12-48 22-50', '#39426b', 4) + elips(0, 22, 24, 31, '#4b5688') + cizgi('M-22 30Q0 40 22 30M-16 42Q0 50 16 42', '#39426b', 4) +
    top_(0, -14, 24, '#6a77b3') + elips(-14, -18, 13, 15, '#ff5d5d') + elips(14, -18, 13, 15, '#ff5d5d') + top_(-10, -23, 4, '#fff') + top_(18, -23, 4, '#fff') + cizgi('M-6 2q6 6 12 0', '#2a3052', 3),
  butterfly: () => `<g class="cirp">${kanat}</g><g transform="scale(-1 1)"><g class="cirp">${kanat}</g></g>` + cizgi('M-5-40Q-9-58-24-62M5-40Q9-58 24-62', '#39426b', 4) + top_(-24, -62, 4, '#ff5d5d') + top_(24, -62, 4, '#ff5d5d') +
    '<rect x="-8" y="-20" width="16" height="64" rx="8" fill="#4b5688"/>' + top_(0, -28, 17, '#6a77b3') + elips(-8, -31, 7, 8.5, '#ff5d5d') + elips(8, -31, 7, 8.5, '#ff5d5d') + top_(-6, -34, 2.4, '#fff') + top_(10, -34, 2.4, '#fff') + cizgi('M-4-19q4 4 8 0', '#2a3052', 2.6),
  star: () => { const d = yildizYolu(52, 28), k = r => `stroke="${r}" stroke-width="18" stroke-linejoin="round"`; return dolu(d, '#eaa11a', k('#eaa11a') + ' transform="translate(2 6)"') + dolu(d, '#ffd23c', k('#ffd23c')) + yuz(0, 2, 1.15); },
  fish: () => dolu('M32 0 62-28Q70-34 68-22 62 0 68 22 70 34 62 28Z', '#e4572a') + dolu('M-20-26Q4-60 26-24Z', '#e4572a') + elips(-6, 0, 50, 33, '#ff7f45') + dolu('M-51 12Q-34 33-6 33 22 33 37 16 14 26-6 24-34 24-51 12Z', '#ffb591') +
    dolu('M-12-32.6Q2 0-12 32.6L4 32.4Q17 0 4-32.4Z', '#fff') + dolu('M12 4Q32 10 20 22 10 18 12 4Z', '#e4572a') + top_(-33, -7, 10, '#fff') + goz(-35, -7, 5.4) + cizgi('M-50 9q7 6 13 1', '#a83b17', 3),
  starfish: () => {
    const d = yildizYolu(48, 25), k = r => `stroke="${r}" stroke-width="28" stroke-linejoin="round"`; let n = '';
    for (let i = 0; i < 5; i++) { const a = (-90 + i * 72) * Math.PI / 180; for (const q of [34, 46, 56]) n += top_((Math.cos(a) * q).toFixed(1), (Math.sin(a) * q).toFixed(1), (6 - q / 16).toFixed(1), '#ffc9ae'); }
    return dolu(d, '#d94f24', k('#d94f24') + ' transform="translate(2 6)"') + dolu(d, '#ff7f45', k('#ff7f45')) + n + yuz(0, 2, 1.1, '#3a1a10', '#ffd0bd');
  },
  cup: () => elips(0, 48, 56, 10, '#fff') + elips(0, 46, 44, 6, '#cfe4f0') + cizgi('M36-14C68-20 68 24 30 24', '#2f7fd6', 12) + dolu('M-44-28H44C44 14 32 46 0 46C-32 46-44 14-44-28Z', '#4aa3f0') +
    dolu('M44-28C44 14 32 46 0 46C20 36 27 6 27-28Z', '#2f7fd6', 'opacity=".6"') + elips(0, -28, 44, 11, '#e8f5ff') + elips(0, -27, 36, 7.5, '#8a5226') + cizgi('M-12-44Q-20-52-12-60M8-44Q0-52 8-60', '#b4d3e6', 5) + yuz(-5, 5, 1.1, '#12304f', '#ffb3c6'),
  cake: () => elips(0, 46, 64, 11, '#fff') + elips(0, 44, 54, 7, '#cfe4f0') + dolu('M-46-8V32Q-46 45 0 45 46 45 46 32V-8Z', '#f4b768') + dolu('M46-8V32Q46 45 12 45 28 38 28-8Z', '#dd9546', 'opacity=".55"') +
    dolu('M-46-10V4Q-46 11-40 11T-34 4Q-34 0-29 0T-24 5Q-24 13-17 13T-10 5Q-10 1-4 1T2 6Q2 15 9 15T16 6Q16 1 21 1T26 5Q26 12 32 12T38 5V4L46 2V-10Z', '#ff8fb8') + elips(0, -10, 46, 13, '#ffb0cd') +
    '<rect x="-5" y="-42" width="10" height="32" rx="4" fill="#fff"/>' + cizgi('M-4-32L4-36M-4-22L4-26', '#ff5d5d', 3.5) + dolu('M0-66C7-56 8-52 8-49A8 8 0 0 1-8-49C-8-52-6-57 0-66Z', '#ffb92e') + top_(-26, -11, 6, '#e0344c') + top_(26, -11, 6, '#e0344c') + yuz(-3, 27, .95),
  cupcake: () => dolu('M-38 8L-28 50Q0 60 28 50L38 8Z', '#4aa3f0') + cizgi('M-24 12L-18 52M-8 14L-6 56M8 14L6 56M24 12L18 52', '#2f7fd6', 4.5) + dolu('M-46 10Q-58-14-34-20Q-38-40-14-42Q-10-60 6-57Q24-54 19-41Q42-38 35-20Q58-14 46 10Q0 24-46 10Z', '#ff8fb8') +
    cizgi('M-34-20Q0-8 35-20M-14-42Q4-33 19-41', '#ef6a9b', 4.5) + top_(5, -62, 10, '#e0344c') + top_(2, -65, 3, '#ffb3bd') + cizgi('M-30-2l5 3M30-6l-5 3M-16-30l5-2M20-28l3 4', '#fff', 4) + yuz(0, 0, 1.05, '#4a1a2c', '#ffd0df'),
  rain: () => bulut(0, -16, 1.12, '#dcecf8', '#aecde4') + yuz(0, -20, 1.1, '#29445c', '#ffb3c6') + `<g class="yagmur">${damla(-34, 26, .15)}${damla(-12, 34, .17)}${damla(12, 26, .15)}${damla(34, 34, .17)}${damla(-24, 50, .13)}${damla(24, 52, .13)}${damla(0, 54, .13)}</g>`,
  bow: () => dolu('M-8 6L-34 54L-17 48L-8 59L8 12Z', '#d43a7a') + dolu('M8 6L34 54L17 48L8 59L-8 12Z', '#d43a7a') +
    [1, -1].map(y => `<g transform="scale(${y} 1)">${dolu('M-6-4C-20-42-62-46-64-20C-66 2-62 26-46 28C-28 30-14 16-6 8Z', '#ff5fa2')}${dolu('M-12 0C-28-9-44-10-52-3C-42 5-28 8-12 5Z', '#d43a7a')}${cizgi('M-24-26Q-42-34-50-26', '#ff9cc5', 5)}</g>`).join('') +
    '<rect x="-19" y="-18" width="38" height="38" rx="14" fill="#ff86ba"/>' + yuz(0, -1, .78, '#5a1236', '#ff5fa2'),
  rainbow: () => ['#ff5d5d', '#ff9d2e', '#ffd23c', '#46bd74', '#3b9df0', '#8a5fe0'].map((c, i) => cizgi(`M${-58 + i * 8.5} 26A${58 - i * 8.5} ${58 - i * 8.5} 0 0 1 ${58 - i * 8.5} 26`, c, 9.5, 'style="stroke-linecap:butt"')).join('') +
    bulut(-40, 30, .56, '#f3f9fd', '#c3dcee') + bulut(40, 30, .56, '#f3f9fd', '#c3dcee') + yuz(-41, 28, .72, '#29445c', '#ffb3c6') + yuz(39, 28, .72, '#29445c', '#ffb3c6'),
  hand: () => cizgi(ELDEKI, '#ffc933', 19) + '<rect x="-34" y="-6" width="68" height="60" rx="26" fill="#ffc933"/>' + dolu('M34 20Q34 54 8 54H-8Q22 48 34 20Z', '#eaa41c', 'opacity=".55"') + cizgi('M-31-32L-29-24M-11-46L-10-37M12-45L11-36M34-29L31-20', '#ffe28a', 6) + yuz(0, 20, 1.12),
  shoe: () => dolu('M-58 32Q-60 50-46 50H50Q62 50 60 32Z', '#fff') + cizgi('M-52 43H54', '#cfe4f0', 4) + dolu('M-57 36V-12Q-57-26-43-26H-22Q-12-26-7-16Q3 1 24 7Q58 14 60 36Z', '#ff5d5d') + dolu('M-57 36V10Q-20 30 60 30V36Z', '#d93b3b', 'opacity=".6"') +
    dolu('M36 11Q58 17 60 36H31Q28 20 36 11Z', '#fff') + elips(-33, -26, 24, 7, '#a82c2c') + cizgi('M-13-9L1-20M-3 2L12-9M9 9L24-1', '#fff', 5.5) + yuz(-24, 10, 1.02, '#4a1010', '#ffc2b8'),
  glove: () => cizgi(ELDEKI, '#ff5d5d', 23) + '<rect x="-37" y="-10" width="74" height="60" rx="28" fill="#ff5d5d"/>' + dolu('M37 14Q37 42 20 46Q30 30 30-4Z', '#d93b3b', 'opacity=".5"') + '<rect x="-37" y="38" width="74" height="23" rx="10" fill="#fff"/>' +
    cizgi('M-24 44V55M-12 44V55M0 44V55M12 44V55M24 44V55', '#cfe4f0', 4) + cizgi('M-32-31L-31-24M-11-45L-10-37M12-44L11-36M34-27L32-20', '#ff9a94', 7) + yuz(0, 14, 1.15, '#4a1010', '#ffc2b8'),
  shield: () => dolu('M0-60C18-47 38-45 54-45V0C54 36 28 54 0 63C-28 54-54 36-54 0V-45C-38-45-18-47 0-60Z', '#8a5a34') + dolu('M0-48C16-38 30-36 43-35V0C43 28 22 43 0 51C-22 43-43 28-43 0V-35C-30-36-16-38 0-48Z', '#46bd74') +
    dolu('M0-48C16-38 30-36 43-35V0C43 28 22 43 0 51Z', '#2f9e5b') + cizgi('M-43-8L-20-20L0-10L20-20L43-8M0-48V-10M-20-20V-40M20-20V-40M0 51V34', '#ffe08a', 4.5, 'opacity=".85"') + yuz(0, 12, 1.15, '#173a24', '#ffd0a8'),
  toad: () => elips(-46, 38, 21, 13, '#7f9136') + elips(46, 38, 21, 13, '#7f9136') + elips(0, 14, 52, 38, '#a4b84c') + elips(0, 30, 35, 21, '#e6ecb4') + top_(-27, -22, 19, '#a4b84c') + top_(27, -22, 19, '#a4b84c') + top_(-27, -23, 13, '#fff') + top_(27, -23, 13, '#fff') +
    goz(-26, -22, 7) + goz(28, -22, 7) + cizgi('M-30 6Q0 26 30 6', '#55632a', 4.5) + top_(-42, 6, 4, '#83963a') + top_(-36, -3, 3, '#83963a') + top_(43, 4, 4.5, '#83963a') + top_(0, -14, 3.5, '#83963a') + top_(8, -8, 2.5, '#83963a') + elips(-22, 50, 13, 6, '#8fa23f') + elips(22, 50, 13, 6, '#8fa23f'),
  turtle: () => elips(-18, 44, 13, 10, '#8fa23f') + elips(36, 44, 13, 10, '#8fa23f') + dolu('M52 30Q68 30 70 40Q58 44 48 38Z', '#a4b84c') + cizgi('M-30 26Q-44 22-46 0', '#a4b84c', 24) + dolu('M-36 34C-36-16-14-42 14-42C44-42 62-16 62 34Q14 48-36 34Z', '#2f9e5b') +
    dolu('M13-34L31-22L29-2L13 7L-3-2L-5-22Z', '#46bd74') + dolu('M-10-24L-9 0L-26 8Q-24-12-10-24ZM36-24Q52-10 54 8L35 0ZM-7 5L11 14V32Q-16 32-29 26L-26 14ZM33 5L52 14L56 26Q40 32 17 32V14Z', '#46bd74') + cizgi('M-37 35Q14 48 63 35', '#e8c76a', 8) +
    top_(-48, -12, 23, '#a4b84c') + top_(-54, -17, 8.5, '#fff') + goz(-56, -17, 4.6) + top_(-36, -20, 6.5, '#fff') + goz(-38, -20, 3.6) + cizgi('M-62 0Q-52 8-42 1', '#55632a', 3.6) + elips(-37, -6, 4.5, 3, '#ff9c8f', 'opacity=".7"'),
  water: () => dolu(DAMLA, '#1f7fd1', 'transform="translate(2 3)"') + dolu(DAMLA, '#3b9df0') + dolu('M-6-34C-20-14-28 0-28 14A9 6 0 0 0-16 12C-16-4-8-18-6-34Z', '#a9d9ff', 'opacity=".9"') + yuz(3, 18, 1.2, '#0d2f52', '#ffb3c6'),
  rooster: () => cizgi('M-26 4C-52 0-64-20-58-40', '#2f9e5b', 13) + cizgi('M-26 10C-54 12-68 0-68-16', '#1f7fd1', 13) + cizgi('M-24 18C-48 26-64 20-68 8', '#e0344c', 12) + cizgi('M-6 44V58M-14 60H2M12 44V58M4 60H20', '#ffb92e', 5) +
    top_(20, -52, 9, '#e0344c') + top_(32, -57, 10, '#e0344c') + top_(43, -49, 8, '#e0344c') + dolu('M-38 8C-38-10-16-15 4-12C6-36 16-49 31-49C47-49 54-36 52-20C50 20 32 47 2 47C-22 47-38 30-38 8Z', '#fff1d6') + dolu('M52-20C50 20 32 47 2 47C30 38 40 10 42-16Z', '#f0cf98', 'opacity=".7"') +
    dolu('M-26 8C-10 0 12 3 16 12C10 31-12 34-22 24Z', '#f4b768') + dolu('M50-33L70-25L50-17Z', '#ffb92e') + elips(47, -6, 6.5, 10, '#e0344c') + goz(38, -30, 5.4) + elips(29, -19, 4.5, 3, '#ff9c8f', 'opacity=".8"'),
  faucet: () => '<rect x="-64" y="-26" width="15" height="40" rx="6" fill="#8298b3"/>' + cizgi('M-50-6H12Q36-6 36 16V20', '#a9bdd3', 25) + cizgi('M-46-12H10Q26-12 34 0', '#e3edf7', 5) + '<rect x="-19" y="-34" width="22" height="18" rx="5" fill="#8298b3"/>' +
    cizgi('M-28-42H12', '#e0344c', 13) + top_(-26, -48, 10, '#ff5d5d') + top_(-8, -55, 11, '#ff5d5d') + top_(10, -48, 10, '#ff5d5d') + '<rect x="21" y="16" width="30" height="11" rx="5" fill="#8298b3"/>' + `<g class="yagmur">${damla(36, 50, .3)}</g>` + yuz(-14, -5, .82, '#1e3450', '#ffb3c6'),
  flower: () => `<g transform="translate(0 -16)">${sap}${yapraklar(7, 21, 15, 30, '#ff7fb2')}${top_(0, 0, 25, '#ffd23c')}${yuz(0, -2, .98)}</g>`,
  fire: () => `<g class="titresik">${dolu(ALEV, '#ff5a2e')}${dolu(ALEV_IC, '#ffc233')}</g>` + yuz(0, 25, 1.05, '#5a1f0a', '#ff8a5c'),
  mountain: () => dolu('M2 52L32-20Q36-29 40-20L68 52Z', '#5a7cad') + dolu('M-66 52L-16-46Q-9-58-2-46L48 52Z', '#86a8d6') + dolu('M-9-54Q-5-52-2-46L48 52H8Z', '#6488bd', 'opacity=".75"') + dolu('M-31-16L-16-46Q-9-58-2-46L13-16L4-24L-8-10L-19-24Z', '#fff') + yuz(-10, 18, 1.15, '#1f2f4d', '#ffb3c6'),
  volcano: () => `<g class="titresik">${dolu(ALEV, '#ff5a2e', 'transform="translate(0 -38)scale(.5)"')}${dolu(ALEV_IC, '#ffc233', 'transform="translate(0 -38)scale(.5)"')}</g>` + top_(-32, -42, 5, '#ff5a2e') + top_(34, -46, 6, '#ff5a2e') + top_(-22, -58, 3.5, '#ffc233') + top_(25, -62, 3.5, '#ffc233') +
    dolu('M-64 54L-26-14Q0-6 26-14L64 54Z', '#8b6350') + dolu('M10-11Q20-12 26-14L64 54H26Z', '#6d4a3a', 'opacity=".7"') + dolu('M-26-14Q0-6 26-14L31-5Q26 14 20 4T8 8 0 20-10 8-20 6-31-5Z', '#ff5a2e') + cizgi('M-14-6V1M4-7V6', '#ffc233', 5) + yuz(0, 34, 1.05, '#2e1810', '#ffab8a'),
  fireworks: () => top_(0, 0, 62, '#232a5c') + top_(-34, 34, 1.8, '#fff') + top_(38, -30, 1.8, '#fff') + top_(-40, -26, 1.6, '#fff') + top_(30, 40, 1.6, '#fff') +
    `<g class="patla">${halka(12, (i, a) => `<g transform="rotate(${a})">${cizgi('M0-25V-39', i % 2 ? '#ffd23c' : '#ff7fb2', 6)}${top_(0, -49, i % 2 ? 3.4 : 4.6, i % 2 ? '#ff9d2e' : '#ffb7d3')}</g>`)}</g>` + yapraklar(7, 9, 7, 15, '#ff7fb2') + top_(0, 0, 13.5, '#ffd23c') + yuz(0, -1, .55),
  tree: () => agac([[0, 0, 104, 116]]),
  grove: () => agac([[-34, 0, 62, 112], [34, 0, 62, 112]]),
  forest: () => agac([[0, -33, 80, 66], [-35, 31, 70, 68], [35, 31, 70, 68]]),
  soru: () => top_(0, 0, 50, '#fff') + `<g transform="translate(0 30)">${yazi('?', { boy: 82, renk: '#8fb4c8', kalin: 15 })}</g>`
};
// Çıkartma: resmin beyaz kenarı, aynı çizimin kalın beyaz kopyasıdır. Her çizgi kendi kalınlığı kadar pay alır.
const PAY = 13;
const beyaz = s => s.replace(/(fill|stroke)="#\w+"/g, '$1="#fff"').replace(/stroke-width="([\d.]+)"/g, (_, k) => `stroke-width="${+k + PAY}"`).replace(/ ?opacity="[^"]*"/g, '');
const cikartma = ad => { const r = RESIM[ad](); return `<g class="kenar" stroke="#fff" stroke-width="${PAY}" stroke-linejoin="round" stroke-linecap="round">${beyaz(r)}</g>${r}`; };

// Sesler dosyasız, tarayıcıda üretilir. Ses sistemi ilk dokunuşta açılır: ondan önce ses çıkarmak ağlarda yasak.
const Ses = {
  ctx: null, ana: null, duzey: 1, sus: false,
  ac() {
    if (!this.ctx) {
      const A = window.AudioContext || window.webkitAudioContext;
      if (!A) return;
      try { this.ctx = new A(); } catch (e) { return; }
      this.ana = this.ctx.createGain(); this.ana.connect(this.ctx.destination); this.ayarla();
    }
    if (this.ctx.state !== 'running' && !this.sus) this.surdur();
  },
  surdur() { const s = this.ctx.resume(); if (s && s.catch) s.catch(() => {}); },
  ayarla() { if (this.ana) this.ana.gain.value = this.sus ? 0 : this.duzey * .55; },
  ayar(d) { this.duzey = Math.max(0, Math.min(1, d)); this.ayarla(); },
  sustur(v) {
    this.sus = v; this.ayarla();
    if (!this.ctx) return;
    if (v) { const s = this.ctx.suspend(); if (s && s.catch) s.catch(() => {}); } else this.surdur();
  },
  nota(f, { t = 0, sure = .16, tip = 'sine', guc = .3, kay = f } = {}) {
    if (!this.ctx || this.sus) return;
    const b = this.ctx.currentTime + t, o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = tip; o.frequency.setValueAtTime(f, b);
    if (kay !== f) o.frequency.exponentialRampToValueAtTime(kay, b + sure);
    g.gain.setValueAtTime(.0001, b); g.gain.exponentialRampToValueAtTime(guc, b + .012); g.gain.exponentialRampToValueAtTime(.0001, b + sure);
    o.connect(g); g.connect(this.ana); o.start(b); o.stop(b + sure + .03);
  },
  dizi(yarim, kok, ara, o) { yarim.forEach((n, j) => this.nota(kok * Math.pow(2, n / 12), Object.assign({}, o, { t: j * ara }))); },
  al() { this.nota(430, { kay: 620, sure: .08, guc: .16 }); },
  geldi(i) { this.nota(500 + i * 90, { kay: 740 + i * 90, sure: .09, guc: .11 }); },
  carp(i) { this.dizi([0, 4, 7, 12].map(n => n + [0, 2, 4, 5][i % 4]), 523.25, .06, { sure: .34, tip: 'triangle', guc: .26 }); },
  bitis() { this.nota(1318, { sure: .1, guc: .12 }); },
  rafa() { this.nota(880, { kay: 1175, sure: .12, guc: .1 }); },
  yanlis() { this.nota(215, { kay: 150, sure: .16, tip: 'triangle', guc: .3 }); this.nota(180, { t: .13, kay: 118, sure: .2, tip: 'triangle', guc: .3 }); },
  son() { this.dizi([0, 4, 7, 12, 16, 19, 24], 523.25, .075, { sure: .5, tip: 'triangle', guc: .2 }); }
};

// Birleştir, kelime çıksın: oyunun kendisi. Bir kök öğenin içine kurulur, ölçüsünü ondan alır.
// Bütün ölçüler tasarım birimidir: dikeyde genişlik en az 360, yatayda yükseklik en az 340 birim.
const MUREKKEP = '#10263a', PARCA = ['#d9480f', '#1864ab'];
const kis = (v, a, b) => Math.max(a, Math.min(b, v));
const karis = (a, b, t) => a + (b - a) * t;
const yumusak = t => t < .5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t);
const hizlan = t => t * t;
const yayli = t => 1 + 2.4 * Math.pow(t - 1, 3) + 1.4 * Math.pow(t - 1, 2);
const uzak = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const br = v => `calc(${(+v).toFixed(2)}*var(--u))`;
const kutu = (x, y, w, h) => `left:${br(x)};top:${br(y)};width:${br(w)};height:${br(h)}`;
const svgKutu = (x, y, w, h, ic) => `<svg style="${kutu(x, y, w, h)}" viewBox="${[x, y, w, h].map(v => v.toFixed(1)).join(' ')}">${ic}</svg>`;

// Ortası x=0, ilk taban çizgisi y=0 olan yazı; \n satır böler.
function yaziKutu(metin, o) {
  const satir = metin.split('\n'), boy = o.boy, en = Math.max.apply(0, satir.map(s => yaziEni(s, boy))) + boy * .7, aralik = boy * 1.22;
  return svgKutu(-en / 2, -boy * 1.15, en, boy * 1.6 + aralik * (satir.length - 1), satir.map((s, i) => `<g transform="translate(0 ${(i * aralik).toFixed(1)})">${yazi(s, o)}</g>`).join(''));
}
const sigdir = (metin, boy, enCok) => Math.min(boy, boy * enCok / Math.max.apply(0, metin.split('\n').map(s => yaziEni(s, boy))));
const resimKutu = ad => svgKutu(-80, -80, 160, 160, cikartma(ad));
const oge = (sinif, ic, ust) => { const e = document.createElement('div'); e.className = sinif; e.innerHTML = ic || ''; if (ust) ust.appendChild(e); return e; };

const PARMAK = svgKutu(-34, -6, 78, 92, `<path d="M-7 8Q-7 0 0 0 7 0 7 8V30Q30 30 31 44L29 62Q26 76 12 76H-2Q-12 74-18 60L-26 46Q-26 36-16 40L-7 48Z" fill="#fff" stroke="${MUREKKEP}" stroke-width="3.5" stroke-linejoin="round" transform="rotate(-16)"/>`);
const ISIN = svgKutu(-150, -150, 300, 300, halka(12, (i, a) => `<path d="M0 0L-15-150H15Z" fill="#fff" transform="rotate(${a})"/>`));
// Uydurma uygulamanın simgesi: iki daire üst üste gelince ortada yeni bir şey çıkar.
const SIMGE = svgKutu(-24, -24, 48, 48, `<rect x="-24" y="-24" width="48" height="48" rx="13" fill="#fff"/><circle cx="-7" r="12" fill="#ff7f45"/><circle cx="7" r="12" fill="#3b9df0"/><path d="M0-9.7A12 12 0 0 1 0 9.7A12 12 0 0 1 0-9.7Z" fill="#ffd640"/>`);
const UYGULAMA = 'Bitişik';
const KONFETI = ['#ff5d5d', '#ffd640', '#46bd74', '#ff8fb8', '#8a5fe0', '#fff'];

class Oyun {
  constructor(kok, paket, { dil = 'en', ag = {} } = {}) {
    this.kok = kok; this.p = paket; this.dil = dil; this.ag = ag;
    this.esya = []; this.bulunan = []; this.anim = []; this.zerre = [];
    this.saat = 0; this.ilk = null; this.sure = 0; this.bos = 0; this.yanlis = 0;
    this.kilit = true; this.tut = this.secili = this.parmak = null; this.sozNo = 0; this.asama = 'oyun';
    this.w = 360; this.h = 640; this.u = 1;
    kok.classList.add('oyun'); kok.classList.remove('bitti', 'duruyor');
    paket.zemin.forEach((r, i) => kok.style.setProperty('--z' + i, r));
    kok.setAttribute('aria-label', paket.soz[dil][0].replace('\n', ' '));
    kok.innerHTML = '<div class="zemin"><i></i><i></i></div>';
    const $ = this.$ = {};
    for (const [ad, ic] of [['isin', ISIN], ['raf'], ['masa'], ['soz'], ['kelime'], ['efekt'], ['el', `<div class="hayalet"></div>${PARMAK}`]]) $[ad] = oge(ad, ic, kok);
    $.hayalet = $.el.firstChild; $.zemin = kok.firstChild;
    $.son = oge('son', '<div class="baslik"></div><div class="isaret"></div><div class="marka"></div>', kok);
    $.mini = this.dugme('mini', kok); $.dugme = this.dugme('dugme', $.son);
    for (const k of ['baslik', 'isaret', 'marka']) $[k] = $.son.querySelector('.' + k);
    this.yuva = paket.tarif.map(() => oge('yuva', '<b></b>' + svgKutu(-20, -20, 40, 40, `<g transform="translate(0 13)" opacity=".35">${yazi('?', { boy: 36, kalin: 15 })}</g>`), $.raf));
    this.olc();
    this.dinle();
  }

  dugme(sinif, ust) {
    const b = document.createElement('button'), metin = this.p.dugme[this.dil][sinif === 'mini' ? 1 : 0];
    b.type = 'button'; b.className = sinif; b.setAttribute('aria-label', metin); ust.appendChild(b);
    b.addEventListener('click', () => { this.olay('tik'); if (this.ag.magaza) this.ag.magaza(); });
    b.metin = metin;
    return b;
  }
  olay(ad, deger) { if (this.ag.olay) this.ag.olay(ad, deger); }

  // ——— Zaman: bütün beklemeler oyunun kendi saatine bağlı, reklam görünmezken hepsi durur.
  canlandir(sure, f, { egri = yumusak, gecik = 0 } = {}) { return new Promise(bitti => this.anim.push({ t: -gecik, sure, f, egri, bitti })); }
  bekle(sn) { return this.canlandir(sn, () => {}); }
  basla() {
    let once = performance.now();
    const don = t => {
      if (this.kapandi) return;
      requestAnimationFrame(don);
      const dt = Math.min(.1, (t - once) / 1000); once = t;
      if (!this.duruyor && dt > 0) this.kare(dt);
    };
    requestAnimationFrame(don);
    this.olay('basladi');
    this.akis();
  }
  dur() { this.duruyor = true; this.kok.classList.add('duruyor'); Ses.sustur(true); }
  devam() { this.duruyor = false; this.kok.classList.remove('duruyor'); Ses.sustur(false); }
  kapat() { this.kapandi = true; this.birakDinle(); this.kok.innerHTML = ''; }

  // ——— Akış
  async akis() {
    const { masa, tarif } = this.p, n = tarif.length;
    this.soz(0);
    await this.getir(masa[0]);
    for (let i = 0; i < n; i++) {
      this.kilit = false; this.bos = 0; this.yanlis = 0;
      const [a, b, t] = await new Promise(r => { this.birlesti = r; });
      if (i === n - 1) this.sure = this.saat - this.ilk;
      this.olay('ilerleme', (i + 1) / n);
      const e = await this.kutla(a, b, t, i);
      await this.bekle(.62);
      this.rafa(e, i);
      if (i < n - 1) { this.soz(i + 1); await this.getir(masa[i + 1]); }
    }
    await this.bekle(.3);
    this.sonKart();
  }

  // Sıradaki masayı kurar: masada kalan resim yerini bulur, eksikler gelir. '*' o an masada ne kaldıysa odur.
  async getir(liste) {
    const eski = this.esya.slice(), n = liste.length;
    const sira = liste.map(ad => { const j = eski.findIndex(e => ad === '*' || e.ad === ad); return j < 0 ? null : eski.splice(j, 1)[0]; });
    let yeni = 0;
    this.esya = sira.map((e, i) => {
      const [x, y] = this.evYeri(i, n);
      if (!e) {
        e = this.ekle(liste[i], x, y - 26, 0); e.hs = 0;
        const no = yeni++;
        this.canlandir(.01, () => {}, { gecik: .05 + no * .1 }).then(() => { e.hs = 1; e.hy = this.evYeri(i, n)[1]; Ses.geldi(no); });
      } else e.hs = 1;
      e.hx = x; e.hy = y; e.sonuk = 0; e.sira = i;
      return e;
    });
    await this.bekle(.12 + yeni * .1);
  }

  // Öğe yaratıldığı anda yerine konur: kare işlevinden sonra eklenen öğe, bir sonraki kareyi beklerse sol üst köşede bir an parlar.
  ekle(ad, x, y, s, etiketli = true) {
    const el = oge('esya', '<div class="golge"></div>', this.$.masa), ciz = oge('ciz', resimKutu(ad), el);
    el.setAttribute('data-ad', ad);
    const e = { ad, el, ciz, golge: el.firstChild, x, y, hx: x, hy: y, vx: 0, vy: 0, s, hs: 1, vs: 0, r: 0, sars: 0, sonuk: 0, son: 0, faz: Math.random() * 6 };
    if (etiketli) this.etiketle(e); else this.ciz(e, 0);
    return e;
  }
  etiketle(e, boy) {
    const metin = this.p.ad && this.p.ad[e.ad] || e.ad, kanji = HARF[metin[0]][0] === 'k';
    if (e.etiket) e.el.removeChild(e.etiket);
    e.etiket = oge('etiket', yaziKutu(metin, { boy: boy || (kanji ? 36 : 28), dis: 8 }), e.el);
    this.ciz(e, 0);
  }
  sil(e) { if (e.el.parentNode) e.el.parentNode.removeChild(e.el); const i = this.esya.indexOf(e); if (i >= 0) this.esya.splice(i, 1); }

  tarif(a, b) { return this.p.tarif.find(t => t[0] === a.ad && t[1] === b.ad || t[0] === b.ad && t[1] === a.ad); }
  dene(a, b) {
    const t = this.tarif(a, b);
    if (!t) { this.uymadi(a, b); return; }
    this.kilit = true; this.tut = this.secili = null;
    this.birlesti(a.ad === t[0] ? [a, b, t] : [b, a, t]);
  }

  async kutla(a, b, t, i) {
    const ad = t[2], A = { x: a.x, y: a.y }, B = { x: b.x, y: b.y }, M = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };
    const orta = () => ({ x: this.orta.x, y: this.orta.y - (this.yatay && this.p.alt ? 50 : 16) });   // yatayda anlam satırına mağaza düğmesinin üstünde yer açılır
    a.oto = b.oto = true;
    for (const o of this.esya) if (o !== a && o !== b) { o.sonuk = 1; o.hs = .72; }
    a.el.removeChild(a.etiket); b.el.removeChild(b.etiket); a.etiket = b.etiket = null;
    const sozcuk = this.kelimeKur(ad, A, B, orta);
    sozcuk(0); this.$.soz.style.opacity = 0;
    await this.canlandir(.13, k => { a.x = karis(A.x, M.x, k); a.y = karis(A.y, M.y, k); b.x = karis(B.x, M.x, k); b.y = karis(B.y, M.y, k); a.s = b.s = karis(1.08, .7, k); }, { egri: hizlan });
    this.sil(a); this.sil(b);
    Ses.carp(i);
    this.patlat(M.x, M.y, 20);
    const e = this.ekle(ad, M.x, M.y, .2, false); e.oto = true; e.golge.style.display = 'none'; this.esya.push(e);
    this.canlandir(.7, (k, ham) => { const o = orta(); this.koy(this.$.isin, o.x, o.y, .3 + k * .95, ham * 26); this.$.isin.style.opacity = (.75 * Math.sin(Math.min(1, ham * 1.15) * Math.PI)).toFixed(3); });
    this.canlandir(.44, k => { const o = orta(); e.x = karis(M.x, o.x, k); e.y = karis(M.y, o.y, k); e.s = karis(.2, 1.3, k); }, { egri: yayli });
    await this.canlandir(.42, sozcuk, { egri: yayli });
    Ses.bitis();
    const alt = this.$.kelime.querySelector('.alt'); if (alt) alt.classList.add('acik');
    if (this.p.harf && this.p.harf.includes(ad)) { await this.bekle(.28); e.el.classList.add('harf'); await this.bekle(.62); }
    else if (alt) await this.bekle(.45);
    return e;
  }

  // İki yarı etiketlerin yerinden gelip tek kelime olur. Dönen işlev 0-1 arası ilerletir.
  kelimeKur(ad, A, B, orta) {
    const parca = this.p.kelime[ad], tam = parca.join(''), kanji = HARF[tam[0]][0] === 'k', iki = parca.length > 1;
    const boy = sigdir(tam, kanji ? 60 : 50, this.w - (this.yatay ? 190 : 44)), en = yaziEni(tam, boy), alt = this.p.alt && this.p.alt[this.dil][ad];
    const yer = iki ? [(yaziEni(parca[0], boy) - en) / 2, (en - yaziEni(parca[1], boy)) / 2] : [0];
    const kat = k => parca.map((m, i) => `<g data-i="${i}">${yazi(m, { boy, kat: k, dis: 9, renk: iki ? PARCA[i] : MUREKKEP })}</g>`).join('');
    const el = this.$.kelime, D = 119;
    el.innerHTML = (this.p.harf && this.p.harf.includes(ad) ? '' : svgKutu(-en / 2 - 20, -boy * 1.15, en + 40, boy * 1.6, kat('dis') + kat('ic'))) + (alt ? `<div class="alt">${yaziKutu(alt, { boy: sigdir(alt, 21, this.w - 40), dis: 9 })}</div>` : '');
    el.style.opacity = 1;
    const g = Array.from(el.querySelectorAll('g[data-i]')), cik = [A, B];
    return k => {
      const o = orta(); this.koy(el, o.x, o.y + D);
      for (const q of g) {
        const i = +q.getAttribute('data-i'), c = cik[i], s = karis(iki ? .56 : .3, 1, k);
        const x = iki ? karis(c.x - o.x, yer[i], k) : 0, y = iki ? karis(c.y + 96 - o.y - D, 0, k) : 0;
        q.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})scale(${s.toFixed(3)})`);
      }
    };
  }

  // Bulunan resim rafa uçar. Masada kalması gerekenin rafa kopyası gider.
  async rafa(e, i) {
    let u = e;
    if (this.p.kalan && this.p.kalan.includes(e.ad)) {
      u = this.ekle(e.ad, e.x, e.y, e.s, false);
      e.el.classList.remove('harf'); e.oto = false; e.hs = 1; e.golge.style.display = ''; this.etiketle(e);
    } else { const j = this.esya.indexOf(e); if (j >= 0) this.esya.splice(j, 1); }
    u.oto = true; u.no = i; u.golge.style.display = 'none'; u.el.classList.remove('harf'); this.bulunan.push(u);
    const x = u.x, y = u.y, s = u.s, kel = this.$.kelime;
    this.canlandir(.18, k => { kel.style.opacity = 1 - k; });
    await this.canlandir(.46, k => {
      const [hx, hy] = this.rafYeri(i);
      u.x = karis(x, hx, k); u.y = karis(y, hy, k) - Math.sin(k * Math.PI) * 34; u.s = karis(s, .35, k);
    });
    if (this.asama !== 'oyun') return;
    u.oto = false; Ses.rafa();
    this.yuva[i].classList.add('dolu');
    if (i === 0) this.$.mini.classList.add('acik');
  }

  uymadi(a, b) {
    this.yanlis++; this.bos = 0; a.sars = b.sars = .45; a.hs = 1; Ses.yanlis();
    const q = oge('', svgKutu(-52, -52, 104, 104, RESIM.soru()), this.$.efekt), x = (b.x + a.x) / 2, y = Math.min(a.y, b.y) - 30;
    this.koy(q, x, y, .001);
    this.canlandir(.75, (k, h) => { this.koy(q, x, y - h * 16, h < .25 ? yayli(h * 4) * .8 : h > .8 ? (1 - h) * 4 : .8); }).then(() => { if (q.parentNode) q.parentNode.removeChild(q); });
  }

  sonKart() {
    this.asama = 'son'; this.kok.classList.add('bitti'); this.$.isin.style.opacity = 0;
    const s = this.p.sonda;
    if (s) {   // yarım kalan soru: iki resim ve cevabı uygulamada
      for (const e of this.bulunan) this.sil(e);
      this.bulunan = s.map((ad, i) => {
        const j = this.esya.findIndex(e => e.ad === ad);
        let e; if (j >= 0) e = this.esya.splice(j, 1)[0]; else { const [x, y] = this.sonYeri(i); e = this.ekle(ad, x, y, 0, ad !== 'soru'); }
        return e;
      });
    }
    for (const e of this.esya.slice()) this.sil(e);
    this.yerles();
    this.bulunan.forEach((e, i) => {
      const x = e.x, y = e.y, s0 = e.s; e.oto = true; e.no = i; e.sonuk = 0; e.sars = 0; e.golge.style.display = '';
      if (!s) this.etiketle(e, HARF[(this.p.ad && this.p.ad[e.ad] || e.ad)[0]][0] === 'k' ? 32 : 23);
      this.canlandir(.6, k => { const [hx, hy, hs] = this.sonYeri(i); e.x = karis(x, hx, k); e.y = karis(y, hy, k); e.s = karis(s0, hs, k); }, { egri: yayli, gecik: i * .08 }).then(() => { e.oto = false; });
    });
    Ses.son();
    this.canlandir(.01, () => {}, { gecik: .3 }).then(() => { this.patlat(this.w * .12, this.h * .5, 16, 1.25); this.patlat(this.w * .88, this.h * .5, 16, 1.25); });
    this.olay('kart');
  }
  cagir() { const d = this.$.dugme; d.classList.remove('cagir'); void d.offsetWidth; d.classList.add('cagir'); setTimeout(() => d.classList.remove('cagir'), 520); }

  // ——— Yerleşim
  olc() {
    const W = this.kok.clientWidth, H = this.kok.clientHeight;
    if (!W || !H) return;
    this.yatay = W > H;
    this.u = this.yatay ? Math.min(W / 600, H / 340) : Math.min(W / 360, H / 600);
    this.w = W / this.u; this.h = H / this.u;
    this.kok.style.setProperty('--u', this.u.toFixed(4) + 'px');
    this.yerles();
  }
  koy(el, x, y, s = 1, r = 0) { el.style.transform = `translate3d(${(x * this.u).toFixed(2)}px,${(y * this.u).toFixed(2)}px,0)` + (r ? ` rotate(${r.toFixed(2)}deg)` : '') + (s !== 1 ? ` scale(${s.toFixed(3)})` : ''); }
  evYeri(i, n) {
    const { x, y } = this.orta;
    if (n === 3 && this.w < 430) return [[x - 84, y - 94], [x + 84, y - 94], [x, y + 80]][i];
    return [x + (i - (n - 1) / 2) * (n === 3 ? 142 : 176), y];
  }
  rafYeri(i) {
    const j = i - (this.p.tarif.length - 1) / 2;
    return this.yatay ? [this.w - 46, this.h / 2 + 8 + j * 62] : [this.w / 2 + j * 66, this.h - 112];
  }
  sonYeri(i) {
    const { w, h, yatay } = this;
    if (this.p.sonda) {
      const s = yatay ? .68 : .95;
      return yatay ? [w * .3 + (i - 1) * 122, h * .5 - 14, i === 2 ? s * .85 : s] : i < 2 ? [w / 2 + (i ? 88 : -88), h * .36, s] : [w / 2 + 26, h * .36 + 150, s * .85];
    }
    const n = this.bulunan.length, satir = Math.ceil(n / 2), tek = i === n - 1 && n % 2, ust = yatay ? 26 : 146, alt = yatay ? h - 12 : h - 188;
    const sh = Math.min(168, (alt - ust) / satir), s = kis(sh / 192, .45, .86);
    return [(yatay ? w * .285 : w / 2) + (tek ? 0 : (i % 2 ? 1 : -1) * (yatay ? 76 : 82)), (ust + alt) / 2 + ((i >> 1) - (satir - 1) / 2) * sh - 14, s];
  }
  yerles() {
    const { w, h, yatay, $ } = this;
    this.orta = yatay ? { x: (w - 76) / 2, y: h / 2 + 2 } : { x: w / 2, y: (h - 40) / 2 };
    this.koy($.zemin, this.orta.x - w / 2, this.orta.y - h * .47);
    this.esya.forEach((e, i) => { [e.hx, e.hy] = this.evYeri(e.sira == null ? i : e.sira, this.esya.length); });
    this.yuva.forEach((y, i) => { const [a, b] = this.rafYeri(i); this.koy(y, a, b); });
    this.sozYaz();
    this.dugmeKoy($.mini, yatay ? this.orta.x : w / 2, h - (yatay ? 27 : 42), 34, 19, MUREKKEP);
    // Bitiş kartı
    const X = yatay ? w * .745 : w / 2, baslik = this.p.son[this.dil](Math.max(1, Math.round(this.sure))), boy = sigdir(baslik, yatay ? 32 : 38, yatay ? w * .42 : w - 44);
    $.baslik.innerHTML = yaziKutu(baslik, { boy, dis: 9 }); this.koy($.baslik, X, yatay ? h * .5 - 100 : 72);
    const adEn = yaziEni(UYGULAMA, 28);
    $.marka.innerHTML = SIMGE + `<div style="left:${br(36 + adEn / 2)};top:${br(10)}">${yaziKutu(UYGULAMA, { boy: 28, dis: 8 })}</div>`;
    this.koy($.marka, X - (adEn + 14) / 2, yatay ? h * .5 + 16 : h - 152);
    this.dugmeKoy($.dugme, X, yatay ? h * .5 + 92 : h - 78, 64, 28, '#fff', yatay ? w * .44 : w - 48);
    $.isaret.innerHTML = '';
    if (this.p.sonda) {
      const [[x0, y0], [x1], [x2, y2]] = [0, 1, 2].map(i => this.sonYeri(i)), im = (m, x, y) => `<div style="left:${br(x)};top:${br(y + 14)}">${yaziKutu(m, { boy: 42, dis: 9 })}</div>`;
      $.isaret.innerHTML = im('+', (x0 + x1) / 2, y0) + im('=', yatay ? (x1 + x2) / 2 : x2 - 78, y2);
    }
  }
  dugmeKoy(b, x, y, boy, yaziBoy, renk, enCok = 300) {
    const p = boy * .5, s = sigdir(b.metin, yaziBoy, enCok - p * 2), en = yaziEni(b.metin, s) + p * 2;
    b.innerHTML = `<span style="margin-top:${br(s * .37)}">${yaziKutu(b.metin, { boy: s, renk })}</span>`;
    b.style.cssText = kutu(x - en / 2, y - boy / 2, en, boy);
  }
  soz(i) { this.sozNo = i; this.sozYaz(); this.$.soz.style.opacity = 1; }
  sozYaz() {
    const { w, yatay, $ } = this, m = this.p.soz[this.dil][this.sozNo] || '', metin = yatay ? m.replace('\n', ' ') : m;
    $.soz.innerHTML = metin ? yaziKutu(metin, { boy: sigdir(metin, yatay ? 27 : 33, w - (yatay ? 130 : 40)), dis: 9 }) : '';
    this.koy($.soz, yatay ? this.orta.x : w / 2, yatay ? 46 : Math.max(74, this.orta.y - (metin.includes('\n') ? 222 : 204)));
  }

  // ——— Her kare
  kare(dt) {
    this.saat += dt;
    const liste = this.anim; this.anim = [];
    for (const a of liste) {
      a.t += dt;
      if (a.t < 0) { this.anim.push(a); continue; }
      const k = Math.min(1, a.t / a.sure);
      a.f(a.egri(k), k);
      if (k < 1) this.anim.push(a); else a.bitti();
    }
    for (const e of this.esya) {
      if (e === this.tut) {
        const k = 1 - Math.exp(-32 * dt), x = e.x;
        e.x += (this.px - e.x) * k; e.y += (this.py - e.y) * k; e.vx = e.vy = 0;
        e.r = karis(e.r, kis((e.x - x) / dt * .035, -16, 16), 1 - Math.exp(-14 * dt));
      } else if (!e.oto) { this.yay(e, 'x', 'vx', e.hx, dt); this.yay(e, 'y', 'vy', e.hy, dt); e.r = karis(e.r, 0, 1 - Math.exp(-10 * dt)); }
      if (!e.oto) this.yay(e, 's', 'vs', e.hs * (e === this.secili ? 1.14 : 1), dt);
      this.ciz(e, dt);
    }
    for (const e of this.bulunan) {
      if (!e.oto) { const [x, y, s] = this.asama === 'son' ? this.sonYeri(e.no) : this.rafYeri(e.no); e.x = x; e.y = y; e.s = s || .35; }
      this.ciz(e, dt);
    }
    const t = this.tut;
    if (t && !this.kilit) for (const o of this.esya) if (o !== t && uzak(t, o) < 66 && this.tarif(t, o)) { this.dene(t, o); break; }
    this.ipucu(dt);
    this.zerreler(dt);
  }
  yay(e, k, v, hedef, dt) { for (let n = Math.ceil(dt / .01), h = dt / n; n--;) { e[v] += (190 * (hedef - e[k]) - 17 * e[v]) * h; e[k] += e[v] * h; } }
  ciz(e, dt) {
    const tutuk = e === this.tut, sal = tutuk || e.oto ? 0 : Math.sin(this.saat * 2.3 + e.faz);
    let x = e.x;
    if (e.sars > 0) { e.sars -= dt; x += Math.sin(e.sars * 46) * 9 * Math.max(0, e.sars) * 2; }
    this.koy(e.el, x, e.y);
    e.son = karis(e.son, e.sonuk, 1 - Math.exp(-12 * dt)); e.el.style.opacity = (1 - e.son).toFixed(2);
    e.el.style.zIndex = tutuk ? 5 : e.oto ? 4 : '';
    const s = Math.max(.001, e.s);
    e.ciz.style.transform = `translateY(${(sal * 2.4 * s * this.u).toFixed(2)}px) rotate(${(e.r + sal * 1.7).toFixed(2)}deg) scale(${s.toFixed(3)})`;
    e.golge.style.transform = `translateY(${((s - 1) * 66 * this.u).toFixed(1)}px) scale(${(s * (tutuk ? .7 : 1 - sal * .05)).toFixed(3)})`;
    if (e.etiket) this.koy(e.etiket, 0, 64 * Math.min(s, 1.02) + 34 * Math.min(1, s * 1.2), Math.min(1, s * 1.3));
  }

  // El, doğru ikiliyi gösterir: ilk açılışta hemen, sonra oyuncu durakladığında.
  ipucu(dt) {
    const el = this.$.el;
    if (this.kilit || this.tut || this.asama !== 'oyun') { if (this.elAcik) { this.elAcik = 0; el.style.opacity = 0; } return; }
    this.bos += dt;
    const uc = this.esya.length > 2, esik = this.ilk === null ? .55 : this.yanlis > 1 ? 1 : uc ? 5 : 2.8;
    if (this.bos < esik) { if (this.elAcik) { this.elAcik = 0; el.style.opacity = 0; } return; }
    const k = ((this.bos - esik) % 2) / 2;
    if (!this.elAcik || k < this.elK) {
      this.elAcik = 1;
      for (const t of this.p.tarif) { const a = this.esya.find(e => e.ad === t[0]), b = this.esya.find(e => e.ad === t[1] && e !== a); if (a && b) { this.elCift = [a, b]; break; } }
      this.$.hayalet.innerHTML = resimKutu(this.elCift[0].ad);
    }
    this.elK = k;
    const [a, b] = this.elCift, g = yumusak(kis((k - .24) / .42, 0, 1)), x = karis(a.hx, b.hx, g), y = karis(a.hy, b.hy, g);
    el.style.opacity = kis(Math.min(k / .1, (.88 - k) / .1), 0, 1).toFixed(2);
    this.koy(el, x + 6, y + 12, k < .14 ? 1.18 : k < .72 ? 1 : 1.12);
    this.$.hayalet.style.opacity = k > .22 && k < .8 ? .55 : 0;
    this.koy(this.$.hayalet, -6, -12, .96);
  }

  patlat(x, y, n, guc = 1) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, v = (130 + Math.random() * 250) * guc, b = 6 + Math.random() * 7, e = document.createElement('i');
      e.style.cssText = `width:${br(b)};height:${br(b * (i % 3 ? .55 : 1))};border-radius:${i % 3 ? br(2) : '50%'};background:${KONFETI[i % KONFETI.length]}`;
      this.$.efekt.appendChild(e); this.koy(e, x, y, 1, a * 60);
      this.zerre.push({ e, x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 150 * guc, r: a * 60, vr: (Math.random() - .5) * 900, t: 0, omur: .7 + Math.random() * .5 });
    }
  }
  zerreler(dt) {
    this.zerre = this.zerre.filter(z => {
      z.t += dt;
      if (z.t > z.omur) { z.e.parentNode.removeChild(z.e); return false; }
      z.vy += 620 * dt; z.vx *= 1 - 1.4 * dt; z.x += z.vx * dt; z.y += z.vy * dt; z.r += z.vr * dt;
      this.koy(z.e, z.x, z.y, kis((z.omur - z.t) * 5, .01, 1), z.r);
      return true;
    });
  }

  // ——— Dokunma: sürükleyip bırakmak da, iki resme sırayla dokunmak da çalışır.
  dinle() {
    const k = this.kok, bag = [[k, 'pointerdown', e => this.bas(e)], [k, 'pointermove', e => this.surukle(e)], [k, 'pointerup', e => this.birak(e)], [k, 'pointercancel', e => this.birak(e, true)],
      [k, 'touchmove', e => e.preventDefault()], [k, 'contextmenu', e => e.preventDefault()], [window, 'resize', () => this.olc()]];
    for (const [o, ad, f] of bag) o.addEventListener(ad, f, { passive: false });
    let goz; if (window.ResizeObserver) { goz = new ResizeObserver(() => this.olc()); goz.observe(k); }
    this.birakDinle = () => { for (const [o, ad, f] of bag) o.removeEventListener(ad, f, { passive: false }); if (goz) goz.disconnect(); };
  }
  nokta(e) { const r = this.kok.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * this.w, y: (e.clientY - r.top) / r.height * this.h }; }
  bas(ev) {
    Ses.ac();
    if (this.parmak !== null || ev.button > 0 || ev.target.closest('button')) return;
    if (this.asama === 'son') { this.cagir(); return; }
    if (this.ilk === null) { this.ilk = this.saat; this.olay('ilk'); }
    this.bos = 0;
    if (this.kilit) return;
    const n = this.nokta(ev); let e = null, d = 90;
    for (const o of this.esya) { const q = uzak(n, { x: o.x, y: o.y + 12 }); if (q < d) { d = q; e = o; } }
    if (!e) return;
    this.parmak = ev.pointerId; this.tut = e; this.yol = 0; this.ilkNokta = n;
    this.kx = e.x - n.x; this.ky = e.y - n.y; this.px = e.x; this.py = e.y; e.hs = 1.1;
    try { this.kok.setPointerCapture(ev.pointerId); } catch (x) { /* yakalanamazsa da sürükleme sürer */ }
    Ses.al();
  }
  surukle(ev) {
    if (ev.pointerId !== this.parmak) return;
    const n = this.nokta(ev); this.yol = Math.max(this.yol, uzak(n, this.ilkNokta));
    this.px = n.x + this.kx; this.py = n.y + this.ky - (ev.pointerType === 'touch' ? Math.min(18, this.yol) : 0);   // parmak resmi örtmesin
  }
  birak(ev, iptal) {
    Ses.ac();
    if (ev.pointerId !== this.parmak) return;
    const e = this.tut; this.parmak = this.tut = null; this.bos = 0;
    if (!e) return;
    e.hs = 1;
    if (this.kilit || iptal) return;
    if (this.yol < 9) {
      const s = this.secili; this.secili = null;
      if (!s || s === e || this.esya.indexOf(s) < 0) { if (s !== e) this.secili = e; return; }
      this.kilit = true; s.oto = true; const x = s.x, y = s.y;
      this.canlandir(.24, k => { s.x = karis(x, e.x, k * .72); s.y = karis(y, e.y, k * .72); }).then(() => { s.oto = false; this.kilit = false; this.dene(s, e); });
      return;
    }
    this.secili = null;
    const p = { x: this.px, y: this.py }; let o = null, d = 92;   // hızlı bırakışta resim parmağın gerisinde kalabilir
    for (const q of this.esya) if (q !== e) { const m = uzak(p, q); if (m < d) { d = m; o = q; } }
    if (o) this.dene(e, o);
  }
}

// Ana sürüm: dört İngilizce birleşik kelime. masa: her adımda ekrandaki resimler, tarif: hangi ikisi neyi verir.
PAKETLER.en = {
  zemin: ['#7ed3f4', '#98defa', '#bdebfb'],
  masa: [['butter', 'fly'], ['star', 'cup', 'fish'], ['rain', 'cup', 'cake'], ['rain', 'bow']],
  tarif: [['butter', 'fly', 'butterfly'], ['star', 'fish', 'starfish'], ['cup', 'cake', 'cupcake'], ['rain', 'bow', 'rainbow']],
  kelime: { butterfly: ['butter', 'fly'], starfish: ['star', 'fish'], cupcake: ['cup', 'cake'], rainbow: ['rain', 'bow'] },
  soz: { tr: ['Birleştir,\nkelime çıksın', 'Hangi ikisi?', 'Şimdi hangi ikisi?', 'Son bir tane'], en: ['Put them together,\nget a new word', 'Which two?', 'Which two now?', 'One last word'] },
  son: { tr: s => s + ' saniyede\n4 kelime', en: s => '4 words in\n' + s + ' seconds' },
  dugme: { tr: ['Öğrenmeye devam et', 'Ücretsiz dene'], en: ['Keep learning', 'Try it free'] }
};

// Almanca: birleşik kelimenin sözcük sözcük karşılığı şaşırtıyor (el + ayakkabı = eldiven).
PAKETLER.de = {
  zemin: ['#ffcf5c', '#ffda80', '#ffe7ac'],
  masa: [['hand', 'shoe'], ['shield', 'water', 'toad'], ['water', 'rooster']],
  tarif: [['hand', 'shoe', 'glove'], ['shield', 'toad', 'turtle'], ['water', 'rooster', 'faucet']],
  ad: { hand: 'Hand', shoe: 'Schuh', glove: 'Handschuh', shield: 'Schild', toad: 'Kröte', turtle: 'Schildkröte', water: 'Wasser', rooster: 'Hahn', faucet: 'Wasserhahn' },
  kelime: { glove: ['Hand', 'schuh'], turtle: ['Schild', 'kröte'], faucet: ['Wasser', 'hahn'] },
  alt: {
    tr: { glove: 'el + ayakkabı = eldiven', turtle: 'kalkan + kurbağa = kaplumbağa', faucet: 'su + horoz = musluk' },
    en: { glove: 'hand + shoe = glove', turtle: 'shield + toad = turtle', faucet: 'water + rooster = tap' }
  },
  soz: { tr: ['Almancada\nel + ayakkabı = ?', 'Hangi ikisi?', 'Son bir tane'], en: ['In German,\nhand + shoe = ?', 'Which two?', 'One last word'] },
  son: { tr: s => s + ' saniyede\n3 Almanca kelime', en: s => '3 German words\nin ' + s + ' seconds' },
  dugme: { tr: ['Öğrenmeye devam et', 'Ücretsiz dene'], en: ['Keep learning', 'Try it free'] }
};

// Japonca: resim karakterin kendisine dönüşür. Koru masada kalır, bir ağaç daha gelince orman olur.
// Üçüncü masada iki doğru var (yanardağ ya da havai fişek), dördüncüde kalan resme ('*') ateş eklenir.
PAKETLER.ja = {
  zemin: ['#ffb9c8', '#ffcad6', '#ffdfe6'],
  masa: [['tree', 'tree'], ['grove', 'tree'], ['flower', 'fire', 'mountain'], ['*', 'fire']],
  tarif: [['tree', 'tree', 'grove'], ['grove', 'tree', 'forest'], ['fire', 'mountain', 'volcano'], ['flower', 'fire', 'fireworks']],
  ad: { tree: '木', grove: '林', forest: '森', flower: '花', fire: '火', mountain: '山', volcano: '火山', fireworks: '花火' },
  kelime: { grove: ['林'], forest: ['森'], volcano: ['火', '山'], fireworks: ['花', '火'] },
  alt: {
    tr: { grove: 'hayashi = koru', forest: 'mori = orman', volcano: 'kazan = yanardağ', fireworks: 'hanabi = havai fişek' },
    en: { grove: 'hayashi = grove', forest: 'mori = forest', volcano: 'kazan = volcano', fireworks: 'hanabi = fireworks' }
  },
  harf: ['grove', 'forest'], kalan: ['grove'],
  soz: { tr: ['İki ağacı\nyan yana getir', 'Bir ağaç daha', 'Hangi ikisi?', 'Son bir tane'], en: ['Put two trees\ntogether', 'One more tree', 'Which two?', 'One last word'] },
  son: { tr: () => 'Az önce\nJaponca okudun', en: () => 'You just read\nJapanese' },
  dugme: { tr: ['Okumaya devam et', 'Ücretsiz dene'], en: ['Keep reading', 'Try it free'] }
};

// Kısa sürüm: iki kelime, sonra cevabı uygulamada kalan üçüncü soru. Ana sürümle aynı görünür, yalnız uzunluk ve bitiş değişir.
PAKETLER.kisa = {
  zemin: ['#7ed3f4', '#98defa', '#bdebfb'],
  masa: [['butter', 'fly'], ['star', 'cup', 'fish']],
  tarif: [['butter', 'fly', 'butterfly'], ['star', 'fish', 'starfish']],
  kelime: { butterfly: ['butter', 'fly'], starfish: ['star', 'fish'] },
  sonda: ['cup', 'cake', 'soru'],
  soz: { tr: ['Birleştir,\nkelime çıksın', 'Hangi ikisi?'], en: ['Put them together,\nget a new word', 'Which two?'] },
  son: { tr: () => 'Peki bu ikisi?', en: () => 'What about these?' },
  dugme: { tr: ['Devamı uygulamada', 'Ücretsiz dene'], en: ['Continue in the app', 'Try it free'] }
};

// Bütün ağlarda ortak: oyun sekme ya da uygulama arkaya geçince durur.
const Ag = {
  gorunur(f) { this.g = f; document.addEventListener('visibilitychange', () => this.bildir()); },
  ses(f) { this.s = f; },
  ekranda: true,
  bildir() { this.g(this.ekranda && !document.hidden); },
  basla(f) { f(); },
  olay() {}
};

// MRAID, AppLovin ile Unity'nin reklam penceresi. Pencere hazır olup ekranda görünmeden oyun başlamaz.
// mraid.js etiketi konmaz, pencere kendisi getirir. 3 saniyede gelmezse düz tarayıcıdayız demektir, oyun yine açılır.
const Mraid = Object.assign({}, Ag, {
  basla(f) {
    let bitti = false, deneme = 0;
    const git = () => { if (!bitti) { bitti = true; f(); } };
    const dinle = (ad, d) => { try { window.mraid.addEventListener(ad, d); } catch (e) { /* eski pencere bu olayı bilmiyor */ } };
    const hazir = () => {
      const bak = v => { this.ekranda = v; if (v) git(); this.bildir(); };
      dinle('viewableChange', v => bak(v === true || v === 'true'));
      dinle('audioVolumeChange', v => this.s(v == null ? 1 : v / 100));
      bak(!window.mraid.isViewable || window.mraid.isViewable());
    };
    const ara = () => {
      if (window.mraid) { if (window.mraid.getState() === 'loading') dinle('ready', hazir); else hazir(); }
      else if (++deneme < 60) setTimeout(ara, 50); else git();
    };
    ara();
  }
});

// AppLovin: mağaza mraid.open() ile açılır, ölçüm olaylarının adları ağın kendi listesinden.
const AG = Object.assign({}, Mraid, {
  magaza() { if (window.mraid) window.mraid.open(); },
  olay(ad, d) {
    if (this.adim < 3 || typeof window.ALPlayableAnalytics === 'undefined') return;   // üçten az adımda ölçüm istenmiyor
    const gonder = o => { this.giden = this.giden || {}; if (!this.giden[o]) { this.giden[o] = 1; window.ALPlayableAnalytics.trackEvent(o); } };
    if (ad === 'ilerleme') { for (const y of [25, 50, 75]) if (d * 100 >= y) gonder('CHALLENGE_PASS_' + y); if (d >= 1) gonder('CHALLENGE_SOLVED'); }
    else gonder({ basladi: 'DISPLAYED', ilk: 'CHALLENGE_STARTED', kart: 'ENDCARD_SHOWN', tik: 'CTA_CLICKED' }[ad]);
  }
});
