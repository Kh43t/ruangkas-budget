# RuangKas — Anggaran Rumah Tangga

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Kh43t/ruangkas-budget/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Kh43t/ruangkas-budget/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![make.fun](https://img.shields.io/badge/make.fun-best--household--budget--site--20261126--1457-16a34a)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

Situs anggaran rumah tangga statis (tanpa build step, tanpa jaringan) untuk
lomba make.fun **"Make the best household budget site"**
(`best-household-budget-site-20261126-1457`).

## Yang bisa dilakukan situs ini

- **Beranda** — ringkasan bulan berjalan (pemasukan, pengeluaran, sisa,
  tingkat tabungan), donat belanja per kategori, grafik enam bulan,
  peringatan anggaran, transaksi terbaru, tips hemat.
- **Transaksi** — tambah, ubah, dan hapus pemasukan/pengeluaran; filter
  bulan, jenis, kategori, dan pencarian teks; urutkan tanggal/jumlah.
- **Anggaran** — anggaran per kategori yang bisa diubah, bilah kemajuan,
  perbandingan porsi dengan patokan BPS (Susenas).
- **Tabungan** — target tabungan dengan progres, tambah dana, dan buat
  target baru.
- **Laporan** — pemasukan vs pengeluaran enam bulan, temuan dari angka,
  perbandingan kategori dengan BPS.
- **Sumber & Metode** — data contoh vs data resmi BPS, lengkap dengan
  sumber, tahun, dan batasan.

## Data

- Keluarga contoh "Keluarga Wijaya" (4 orang, Jakarta, November 2026):
  pemasukan Rp15.500.000, pengeluaran Rp10.940.000 — **diberi label
  "Contoh" di setiap halaman**.
- Patokan resmi BPS: Susenas 2024 (pengeluaran per kapita
  Rp1.500.556/bln, makanan 50,1%) dan Susenas Maret 2026
  (Rp1.657.281/bln, rilis 5 Oktober 2026).

## Menjalankan

```sh
node serve.ts   # http://localhost:8080
```

atau buka `app/index.html` langsung — situs ini tidak memuat apa pun dari
internet. Perubahan (tambah/ubah transaksi, anggaran, tabungan) tersimpan
di penyimpanan lokal peramban; tombol "Pulihkan data contoh" di halaman
Transaksi mengembalikan data contoh awal.

## Menyerahkan (program/v1)

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` menyalin `app/` dan `screenshots/` ke direktori keluaran dan
menulis `dossier.json` dengan `vendor/makefun-frontend.ts` (salinan kit,
tidak diubah).

## Lisensi

MIT — lihat [LICENSE](LICENSE).
