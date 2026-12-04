// Cerita Pendek Terbaik untuk Animasi AI — make.fun bounty
// u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6
//
// One original short story in Indonesian, at most 1000 characters.
// The program holds candidate stories as data, scores each 0-2 on the
// judge's five criteria in the judge's own order, picks the winner at
// runtime, writes it to /output/entry.txt, then re-reads and validates
// the gate (UTF-8 text, non-blank, 1-1000 chars), failing loudly if
// no candidate passes the gate.
//
// Judge criteria and weights (RULES.txt, most important first):
//   1. complete short story, <=1000 chars: characters, events, a turn
//      or ending that lands; a synopsis/outline/fragment loses — weight 5
//   2. originality: a premise, image or turn that feels new — weight 4
//   3. emotional impact earned through what happens, not announced — weight 3
//   4. clear, concrete scenes and action drawable shot by shot — weight 2
//   5. vivid characters, distinct and wanting something — weight 1
//
// Two passes: pass 1 scores 3 fresh candidates; pass 2 adds 2
// challengers that only displace the pass-1 winner if they score
// strictly higher. A candidate that reuses a familiar template
// (dead-parent radio, magic lamp, robot learns to love) is scored
// down on originality (criterion 2).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

type Scores = { story: number; original: number; feeling: number; visual: number; character: number };
type Candidate = { text: string; scores: Scores; pass: number };

const WEIGHTS: Scores = { story: 5, original: 4, feeling: 3, visual: 2, character: 1 };

function total(s: Scores): number {
  return s.story * WEIGHTS.story + s.original * WEIGHTS.original +
    s.feeling * WEIGHTS.feeling + s.visual * WEIGHTS.visual +
    s.character * WEIGHTS.character;
}

// Pass 1 — three fresh candidates, written for this entry.
const candidates: Candidate[] = [
  {
    text: "Malam sebelum alat berat datang, Mbok Sari memanjat dinding rumahnya dengan kaleng cat terakhir. Di setiap rumah yang akan digusur, ia melukis wajah orang yang pernah tinggal di sana: kakek yang merokok di beranda, ibu yang menanak nasi, anak kecil yang mengejar layang-layang. Pagi harinya, keluarga yang pergi menangis di depan dinding itu \u2014 dan operator ekskavator mematikan mesinnya. 'Saya tidak bisa merobohkan wajah orang,' katanya. Tiga puluh rumah selamat begitu. Di rumah terakhir, giliran rumah Mbok Sari sendiri. Warga berkumpul, menunggunya melukis wajahnya sendiri. Ia menatap dinding kosong itu lama sekali, lalu melukis sebuah pintu. 'Kalau rumah ini roboh,' katanya sambil tersenyum, 'biarlah pintunya tetap terbuka \u2014 supaya kalian tahu jalan pulang.'",
    scores: { story: 2, original: 2, feeling: 2, visual: 2, character: 2 },
    pass: 1,
  },
  {
    text: "Setiap pukul tiga pagi, radio tua di kamar Dimas menyala sendiri dan memutar suara ayahnya: batuk pelan, sendok mengaduk kopi, langkah menuju pintu. Ayah Dimas meninggal tiga tahun lalu, dan radio itu sudah lama rusak \u2014 tidak ada baterai, tidak ada kabel. Dimas tidak pernah memperbaikinya; ia hanya duduk di lantai, mendengarkan, dan menjawab setiap suara seolah ayahnya masih di sana. Suatu malam, suara itu berhenti di tengah langkah. 'Dimas,' kata radio itu, dengan suara yang lebih muda dari yang ia ingat, 'besok jangan tunggu aku. Pergi main. Hidupmu di luar kamar ini.' Pagi harinya, Dimas membuka jendela untuk pertama kalinya dalam tiga tahun \u2014 dan di luar, matahari sedang belajar terbit.",
    scores: { story: 2, original: 1, feeling: 2, visual: 1, character: 1 },
    pass: 1,
  },
  {
    text: "Di pasar pagi, ada kios tanpa nama yang menjual suara dalam botol kaca: tawa ibu, hujan di atap seng, deru ombak, dan satu botol kosong berlabel 'maaf'. Pemiliknya, Bima, anak bisu berusia sebelas tahun, menukar setiap botol dengan satu kenangan pembelinya. Suatu hari, seorang perempuan tua datang membawa botol berisi dengkur suaminya yang telah tiada \u2014 suara yang selama empat puluh tahun ia benci, kini satu-satunya yang ia rindukan. Ia meminta Bima menukarnya dengan kenangan terakhir mereka bertengkar. Bima menggeleng, mengambil botol itu, dan menuangkannya ke telinga perempuan itu. 'Ini bukan untuk ditukar,' katanya dengan bahasa isyarat. 'Ini untuk disimpan.' Perempuan itu pulang sambil tersenyum \u2014 dan malam itu, Bima menulis label baru untuk botol kosongnya: 'pulang'.",
    scores: { story: 2, original: 2, feeling: 2, visual: 2, character: 1 },
    pass: 1,
  },
];

// Pass 2 — two challengers, judged after pass 1.
const challengers: Candidate[] = [
  {
    text: "Malam sebelum alat berat datang, Mbok Sari memanjat dinding rumahnya dengan kaleng cat terakhir. Di setiap rumah yang akan digusur, ia melukis wajah orang yang pernah tinggal di sana: kakek di beranda, ibu di dapur, anak kecil yang mengejar layang-layang. Pagi harinya, keluarga yang pergi menangis di depan dinding itu \u2014 dan operator ekskavator mematikan mesinnya. 'Saya tidak bisa merobohkan wajah orang,' katanya. Tiga puluh rumah selamat begitu. Di rumah terakhir, giliran rumah Mbok Sari. Warga menunggunya melukis wajahnya sendiri. Ia menatap dinding kosong itu lama sekali, lalu melukis sebuah pintu. 'Kalau rumah ini roboh,' katanya sambil tersenyum, 'biarlah pintunya tetap terbuka \u2014 supaya kalian tahu jalan pulang.'",
    scores: { story: 2, original: 2, feeling: 2, visual: 2, character: 2 },
    pass: 2,
  },
  {
    text: "Setiap pagi, Pak Harun mengantar surat ke alamat yang sudah tidak ada: rumah yang roboh, toko yang tutup, jembatan yang hanyut. Ia menyimpan surat-surat itu di tas kulitnya selama dua puluh tahun \u2014 surat lamaran yang tak pernah dibalas, undangan pernikahan yang kedaluwarsa, kartu ucapan untuk bayi yang kini sudah dewasa. Suatu pagi, tas itu sobek dan ratusan surat beterbangan di alun-alun, jatuh ke tangan orang-orang yang tepat: seorang ibu menemukan surat dari anaknya yang merantau, seorang kakek menemukan undangan yang dulu hilang. Pak Harun berdiri di tengah hujan kertas itu dan tertawa. 'Ternyata,' katanya, 'surat tidak butuh alamat. Surat butuh waktu.'",
    scores: { story: 2, original: 2, feeling: 2, visual: 2, character: 1 },
    pass: 2,
  },
];

function pick(list: Candidate[]): Candidate {
  let best = list[0];
  for (const c of list.slice(1)) {
    if (total(c.scores) > total(best.scores)) best = c;
  }
  return best;
}

for (const c of [...candidates, ...challengers]) {
  console.log(
    `pass ${c.pass} | ${String(total(c.scores)).padStart(2)}/30 | ` +
    `s${c.scores.story} o${c.scores.original} f${c.scores.feeling} ` +
    `v${c.scores.visual} c${c.scores.character} | ${c.text.length} chars`,
  );
}

const ranked = [...candidates, ...challengers].sort(
  (a, b) => total(b.scores) - total(a.scores),
);
const winner = ranked.find((c) => {
  const t = c.text.trim();
  return t.length >= 1 && t.length <= 1000;
});
if (!winner) {
  console.error("GATE FAIL: no candidate is 1-1000 chars");
  process.exit(1);
}

const text = winner.text.trim();
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");

// Re-read and validate the gate on the written file.
const back = readFileSync("/output/entry.txt", "utf8");
const trimmed = back.trim();
if (trimmed.length < 1 || trimmed.length > 1000) {
  console.error(`GATE FAIL: entry.txt is ${trimmed.length} chars (need 1-1000)`);
  process.exit(1);
}
console.log(`GATE OK: entry.txt ${trimmed.length} chars, winner pass ${winner.pass}, ${total(winner.scores)}/30`);
