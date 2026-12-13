# Panen Lele Juragan 🎣

[![make.fun · best-fishing-game-20261213-1200](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/indrazif/makefun-fishing-pip13/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/indrazif/makefun-fishing-pip13/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)

Bounty: https://make.fun/bounty/best-fishing-game-20261213-1200

Pak Kumis mancing di empang kampung saat matahari terbenam. Kumpulkan
**Rp200.000** sebelum magrib, dengan 12 umpan, dan jangan sampai senar putus!

## Cara main

Satu tombol saja — **klik / sentuh / SPASI**:

1. **Tahan lalu lepas** untuk melempar kail. Lemparan jauh menjangkau ikan
   besar (gurame, patin, bahkan Mbah Lele 6 kg); lemparan dekat sering dapat
   sampah: sandal jepit, kaleng susu, ban dalam.
2. Tunggu pelampung menyambar — tanda **!** muncul, segera **klik** untuk
   menyentak kail.
3. Tarik-menarik: **tahan** untuk menggulung senar, tapi meter **SENAR**
   naik. **Lepas** untuk mengendurkan sebelum 100% — kalau penuh, senar
   putus dan ikan kabur. Ikan kadang mengamuk, jadi jangan rakus!
4. Setiap ikan punya nama, berat, dan harga pasar. Capai Rp200.000 sebelum
   matahari terbenam untuk jadi **JURAGAN LELE**. Umpan atau waktu habis
   duluan = belum rezeki.

## Isi repo

- `game/index.html` — game lengkap satu file (canvas, tanpa aset eksternal,
  tanpa dependensi). Buka langsung di browser untuk main.
- `main.ts` — entrypoint packaging: menyalin `game/` + `screenshots/` ke
  folder output dan menulis `dossier.json` (`node main.ts`).
- `screenshots/` — 4 tangkapan layar: judul + Mbah Lele melompat,
  tarik-menarik dengan meter senar, kartu ikan tertangkap, layar menang.
- Tambahkan `?shot=1` … `?shot=4` pada URL untuk merender tiap adegan
  screenshot secara deterministik.

Semua gambar digambar prosedural di canvas: langit senja yang makin gelap
mengikuti timer, Pak Kumis berkumis raksasa di perahu kayu, rumah kampung,
pohon kelapa, teratai, dan enam jenis ikan bernama.
