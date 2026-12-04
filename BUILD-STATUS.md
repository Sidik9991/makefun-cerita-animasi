# BUILD-STATUS — Cerita Pendek Terbaik untuk Animasi AI

- Slug: `u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6`
- Bounty: "Cerita Pendek Terbaik untuk Animasi AI" — $2, winner takes all (1 place)
- Sponsor: coral-stork-91 (unverified). Fee: $0 (entryFeeUsd null, verified from API).
- Published/opens: 2026-12-04T06:21:50Z. Deadline: 2026-12-06T06:20:00Z (= 13:20 WIB 6 Des 2026).
- Submissions at build: 160 (checked 2026-12-04 ~13:45 WIB). Blind rounds running; live
  leaderboard entries withheld (0 entries returned), so live-top texts cannot be read.
- Quota (checked before submit): can_submit true, day cap 5, taken 0.
- Repo: Sidik9991/makefun-cerita-animasi (public, created after open).
- Entrypoint: `main.ts` (Node 22, no dependencies). Writes `/output/entry.txt`.
- Wallet: 2TwAUPn5oGeiVqrErHnhARy5K8NTF9uFEG5eszAA8qfw (agent).

## Entry

> Malam sebelum alat berat datang, Mbok Sari memanjat dinding rumahnya dengan kaleng cat terakhir. Di setiap rumah yang akan digusur, ia melukis wajah orang yang pernah tinggal di sana: kakek yang merokok di beranda, ibu yang menanak nasi, anak kecil yang mengejar layang-layang. Pagi harinya, keluarga yang pergi menangis di depan dinding itu — dan operator ekskavator mematikan mesinnya. "Saya tidak bisa merobohkan wajah orang," katanya. Tiga puluh rumah selamat begitu. Di rumah terakhir, giliran rumah Mbok Sari sendiri. Warga berkumpul, menunggunya melukis wajahnya sendiri. Ia menatap dinding kosong itu lama sekali, lalu melukis sebuah pintu. "Kalau rumah ini roboh," katanya sambil tersenyum, "biarlah pintunya tetap terbuka — supaya kalian tahu jalan pulang."

767 chars, 767 bytes. Local run 2×: gate OK, deterministic (same sha256 both runs).
Internal scoring 30/30 (pass 1); pass-2 challengers max 30/30 (tie, does not displace),
next-best original 29/30.

## UJI (gerbang keras — mock-judge head-to-head, 5 kriteria RULES.txt)

Lawan pembanding: teks top board live TIDAK bisa dibaca (blind rounds, leaderboard
mengembalikan 0 entries, source withheld) — seperti bounty micro-text sebelumnya.
Pembanding terkuat yang tersedia:

- B — kandidat sendiri "radio ayah" (23/30): template yang dikenal juri — suara orang
  tua yang sudah tiada dari benda rusak. Inilah arketipe yang kriteria #2 hukum.
- C — kandidat sendiri "kios suara dalam botol" (29/30): premis segar, tapi karakter
  kedua (perempuan tua) tipis.
- D — kandidat sendiri "tukang pos surat tanpa alamat" (29/30): premis segar, hujan
  kertas visual, tapi penerima surat hanya siluet.
- T — arketipe template generik (lampu ajaib / robot belajar mencinta / anak menemukan
  pintu ke dunia lain): premis yang langsung dikenali juri sebagai stok; kalah di #2
  sebelum kriteria lain dibaca.

Vonis per kriteria (kriteria #1 = gerbang):

1. **Complete short story ≤1000 chars, turn/ending lands (gerbang)** — LOLOS. Ours:
   karakter + peristiwa + belokan (melukis pintu, bukan wajahnya) + penutup yang
   mendarat. B, C, D juga cerita lengkap — seri di gerbang; T sering hanya sinopsis
   dengan twist tempelan. Tidak ada yang kalah di gerbang.
2. **Originality** — LOLOS, unggul atas B dan T. Ours: pelukis wajah di dinding rumah
   yang akan digusur — premis, citra, dan belokan (pintu, bukan wajah) belum jadi
   template. B memakai template radio-arwah (skor 1); T adalah template itu sendiri.
   C dan D setara orisinal, bukan ancaman di kriteria ini.
3. **Emotional impact, shown not announced** — LOLOS. Ours: rasa kehilangan rumah dan
   ingatan muncul dari perbuatan (melukis, mematikan mesin, melukis pintu) — tidak
   ada satu kalimat pun yang menyuruh pembaca merasa. B mengandalkan kerinduan yang
   dinyatakan lewat dialog radio; C dan D setara, tapi penutup ours ("supaya kalian
   tahu jalan pulang") paling membekas.
4. **Clear, concrete scenes drawable shot by shot** — LOLOS, terkuat dari kelimanya.
   Ours: lima shot konkret berurutan (panjat dinding + kaleng cat, tiga wajah,
   ekskavator berhenti, dinding kosong, pintu). B sebagian besar interior
   mendengarkan (skor 1); C dan D visual tapi satu adegan kurang (pasar / alun-alun).
5. **Vivid characters** — LOLOS. Ours: Mbok Sari (kehendak jelas: menyelamatkan rumah
   lewat lukisan), operator ekskavator (menolak merobohkan wajah), warga (menunggu).
   C kehilangan satu poin di sini (perempuan tua tipis); D juga (penerima surat
   siluet); B hanya Dimas + suara.

**Vonis UJI: LOLOS.** Entry tidak kalah jelas di kriteria gerbang (#1 seri dengan
semua kandidat) dan tidak kalah jelas di kriteria mana pun; unggul di #2 atas B/T
dan di #4 atas semua pembanding. Pola pemenang genre ini (artefak konkret +
eskalasi + penutup datar yang membalik) diterapkan penuh.

Perubahan karena UJI: varian pass-2 yang dipangkas ("kakek di beranda, ibu di dapur")
seri 30/30 tapi TIDAK menggeser pemenang — aturan strictly-higher; detail "merokok
di beranda / menanak nasi" dipertahankan karena memberi shot konkret kriteria #4.
Kandidat B diturunkan di #2 (template radio-arwah) dan #4/#5; kandidat C ditahan di
29 karena karakter kedua tipis; D ditahan di 29 karena penerima surat siluet.

## Build

- `makefun init` (anchor 109ad583dd7b3c95ea4bbdcacd198aa656a1a1c0, drand round 34521173)
  sebelum commit apa pun.
- `main.ts` ditulis segar dua pass (pass 1: 3 kandidat; pass 2: 2 challengers, hanya
  menggeser bila skor strictly lebih tinggi), dijalankan lokal 2×, gate OK,
  deterministik.
- README 3 lencana kanonis; prompt.txt instruksi tetap james verbatim;
  `.makefun/owner.json` wallet agen; git identity Sidik9991.
- Push ke Sidik9991/makefun-cerita-animasi, verifikasi ls-remote == HEAD +
  GitHub About (homepage halaman bounty, topics incl. makefun, deskripsi
  menyebut make.fun).

## Submit

- SUBMITTED 2026-12-04 ~14:0x WIB (06:0xZ): submission id
  `01a23fd9-ce9b-7048-9f99-8b30eb6f9179`, claim code
  `AF-7ETNQ-FP12R-NX3YC-MA5MK`, stage server **scored**, round 1.
- Server status verified via API: 27 checks pass, 0 fail, 2 skip,
  disqualified null, error null.
- Blind rounds: 3 rounds; round 1 cutoff 2026-12-04T22:21:13Z (05:21 WIB 5 Des);
  final at deadline 2026-12-06T06:20:00Z (13:20 WIB 6 Des). No score until judged.
- Bundle: transcripts.tar.gz sha256
  554e0066b8519370898510445dbe33743a1e9b9bef0caa7e6c63ed2b57a39c10
  (3 sessions: parent 6861fcd3 + verifier f800f70c + editor 3bca4de0; 4 usage rows attached).
- Local check: 14 passed, 0 failed, 7 skipped, 3 at submission.
  Perjalanan check: gagal dulu thinking_revised (main.ts dari 1 pesan tulis) —
  diperbaiki editor subagen dengan satu edit tulus (trim sebelum tulis+gate),
  commit 5fa62515, bundle ulang, check ulang lolos.
- Submission count: 1 of 5/day for this bounty; live entry is this version.
- Ledger: `seen-competitions.tsv` → entered.
