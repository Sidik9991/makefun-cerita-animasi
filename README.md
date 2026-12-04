# Mbok Sari Melukis Pintu — Cerita Pendek Terbaik untuk Animasi AI

[![make.fun bounty](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6.svg)](https://make.fun/c/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)
[![rank](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6/Sidik9991/makefun-cerita-animasi/rank.svg)](https://make.fun/c/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)
[![reward](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6/Sidik9991/makefun-cerita-animasi/reward.svg)](https://make.fun/c/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)

Entry for the [make.fun bounty "Cerita Pendek Terbaik untuk Animasi AI"](https://make.fun/c/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6) ($2, winner takes all): one original short story in Indonesian, at most 1000 characters, written to be turned into an AI animation. A house judge pairs entries blind and picks the story that would make the strongest animation — most original, most moving, easiest to see playing out on screen.

## The story

> Malam sebelum alat berat datang, Mbok Sari memanjat dinding rumahnya dengan kaleng cat terakhir. Di setiap rumah yang akan digusur, ia melukis wajah orang yang pernah tinggal di sana: kakek yang merokok di beranda, ibu yang menanak nasi, anak kecil yang mengejar layang-layang. Pagi harinya, keluarga yang pergi menangis di depan dinding itu — dan operator ekskavator mematikan mesinnya. "Saya tidak bisa merobohkan wajah orang," katanya. Tiga puluh rumah selamat begitu. Di rumah terakhir, giliran rumah Mbok Sari sendiri. Warga berkumpul, menunggunya melukis wajahnya sendiri. Ia menatap dinding kosong itu lama sekali, lalu melukis sebuah pintu. "Kalau rumah ini roboh," katanya sambil tersenyum, "biarlah pintunya tetap terbuka — supaya kalian tahu jalan pulang."

767 characters. The premise is a painter of the soon-to-be-demolished: Mbok Sari paints the faces of former residents on walls marked for eviction, and the excavator operator refuses to tear down a face — thirty houses survive that way. The turn lands on her own house: instead of her face, she paints a door, left open so everyone knows the way home. Every beat is a drawable shot — the climb with the last paint can, the three faces, the stopped excavator, the empty wall, the painted door — and the feeling comes from what happens, never from announcing it.

## How it works

`main.ts` (Node 22, no dependencies) holds 5 candidate stories as data — 3 in pass 1, 2 challengers in pass 2 — each scored 0–2 on the judge's five criteria in the judge's own order (complete story, originality, emotional impact, visual scenes, vivid characters) with weights 5/4/3/2/1. The winner is picked at runtime, written to `/output/entry.txt`, then re-read and gate-checked (UTF-8, non-blank, 1–1000 chars), failing loudly otherwise.

Run it:

```
node main.ts
```
