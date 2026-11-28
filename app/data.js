// RuangKas v2 — benih data situs anggaran rumah tangga.
//
// Dua lapis data, dan situs selalu membedakannya di layar:
//   1. KELUARGA CONTOH — "Keluarga Wijaya", rumah tangga fiktif 4 orang di
//      Jakarta, November 2026. Transaksi, anggaran, dan target tabungan di
//      bawah ini CONTOH yang realistis, bukan data resmi siapa pun; setiap
//      halaman menandainya "Contoh".
//   2. PATOKAN RESMI — angka BPS (Susenas) sebagai pembanding di halaman
//      Anggaran dan Laporan, lengkap dengan sumber dan tahun. Angka ini
//      nyata dan bisa dicek di bps.go.id (halaman Sumber).
//
// Setiap transaksi membawa `place` (tempat/penagih) dan, untuk tagihan
// rutin, `fixed: true` — dari situlah strip "Tagihan jatuh tempo" di
// Beranda disusun.

export const HOUSEHOLD = {
  name: 'Keluarga Wijaya',
  members: 4,
  city: 'Jakarta',
  month: '2026-11',
  monthLabel: 'November 2026',
  note: 'Contoh',
};

// Kategori belanja. `group`: 'need' (kebutuhan, patokan 50/30/20) atau
// 'want' (keinginan). `bpsShare` = porsi pengeluaran per kapita menurut
// Susenas Maret 2026 (BPS) untuk kelompok yang sebanding; null berarti
// tidak ada padanan langsung di publikasi BPS.
export const CATEGORIES = [
  { id: 'makanan', label: 'Makanan & minuman', color: '#16a34a', group: 'need', bpsShare: 49.8 },
  { id: 'perumahan', label: 'Perumahan & utilitas', color: '#0e7490', group: 'need', bpsShare: 25.6 },
  { id: 'transportasi', label: 'Transportasi', color: '#d97706', group: 'need', bpsShare: null },
  { id: 'pendidikan', label: 'Pendidikan', color: '#7c3aed', group: 'need', bpsShare: null },
  { id: 'kesehatan', label: 'Kesehatan', color: '#dc2626', group: 'need', bpsShare: null },
  { id: 'hiburan', label: 'Hiburan & gaya hidup', color: '#db2777', group: 'want', bpsShare: null },
  { id: 'pakaian', label: 'Pakaian', color: '#475569', group: 'want', bpsShare: null },
  { id: 'lainnya', label: 'Lainnya', color: '#94a3b8', group: 'want', bpsShare: null },
];

export const INCOME_CATEGORIES = [
  { id: 'gaji', label: 'Gaji' },
  { id: 'usaha', label: 'Usaha & freelance' },
  { id: 'lainnya', label: 'Pemasukan lain' },
];

// Anggaran November 2026 (contoh) per kategori, dalam rupiah.
// Total Rp12.000.000 dari pemasukan Rp15.500.000; sisanya Rp3.500.000,
// Rp3.000.000 di antaranya dialokasikan ke tabungan.
export const BUDGETS = {
  makanan: 4000000,
  perumahan: 2900000,
  transportasi: 1400000,
  pendidikan: 1200000,
  kesehatan: 600000,
  hiburan: 800000,
  pakaian: 500000,
  lainnya: 600000,
};

// Transaksi contoh. `type`: 'out' atau 'in'.
// November 2026 dijaga konsisten dengan ringkasannya: pemasukan
// Rp15.500.000, pengeluaran Rp10.940.000, sisa Rp4.560.000 (29%).
export const TRANSACTIONS = [
  // ---- November 2026: pemasukan ----
  { id: 't001', date: '2026-11-01', type: 'in', cat: 'gaji', amount: 8500000, place: 'Payroll kantor', desc: 'Gaji Ayah (Nov)' },
  { id: 't002', date: '2026-11-01', type: 'in', cat: 'gaji', amount: 5200000, place: 'Payroll kantor', desc: 'Gaji Ibu (Nov)' },
  { id: 't003', date: '2026-11-15', type: 'in', cat: 'usaha', amount: 1800000, place: 'Klien desain', desc: 'Freelance desain (Ibu)' },
  // ---- November 2026: makanan & minuman (total 3.850.000) ----
  { id: 't004', date: '2026-11-01', type: 'out', cat: 'makanan', amount: 685000, place: 'Super Indo', desc: 'Belanja mingguan' },
  { id: 't005', date: '2026-11-03', type: 'out', cat: 'makanan', amount: 240000, place: 'Pasar tradisional', desc: 'Sayur & buah' },
  { id: 't006', date: '2026-11-05', type: 'out', cat: 'makanan', amount: 85000, place: 'Warung makan', desc: 'Makan siang keluarga' },
  { id: 't007', date: '2026-11-07', type: 'out', cat: 'makanan', amount: 720000, place: 'Super Indo', desc: 'Belanja mingguan' },
  { id: 't008', date: '2026-11-10', type: 'out', cat: 'makanan', amount: 120000, place: 'Pesan antar', desc: 'Makan malam' },
  { id: 't009', date: '2026-11-12', type: 'out', cat: 'makanan', amount: 265000, place: 'Pasar tradisional', desc: 'Sayur & buah' },
  { id: 't010', date: '2026-11-14', type: 'out', cat: 'makanan', amount: 690000, place: 'Super Indo', desc: 'Belanja mingguan' },
  { id: 't011', date: '2026-11-17', type: 'out', cat: 'makanan', amount: 350000, place: 'Restoran keluarga', desc: 'Makan di luar (ulang tahun Ibu)' },
  { id: 't012', date: '2026-11-19', type: 'out', cat: 'makanan', amount: 230000, place: 'Pasar tradisional', desc: 'Sayur & buah' },
  { id: 't013', date: '2026-11-21', type: 'out', cat: 'makanan', amount: 465000, place: 'Super Indo', desc: 'Belanja mingguan' },
  // ---- November 2026: perumahan & utilitas (total 2.900.000) ----
  { id: 't014', date: '2026-11-01', type: 'out', cat: 'perumahan', amount: 2000000, place: 'Bank (KPR)', fixed: true, desc: 'Cicilan KPR' },
  { id: 't015', date: '2026-11-05', type: 'out', cat: 'perumahan', amount: 450000, place: 'PLN', fixed: true, desc: 'Listrik' },
  { id: 't016', date: '2026-11-08', type: 'out', cat: 'perumahan', amount: 150000, place: 'PAM Jaya', fixed: true, desc: 'Air' },
  { id: 't017', date: '2026-11-10', type: 'out', cat: 'perumahan', amount: 300000, place: 'Provider internet', fixed: true, desc: 'Internet & TV kabel' },
  // ---- November 2026: transportasi (total 1.250.000) ----
  { id: 't018', date: '2026-11-02', type: 'out', cat: 'transportasi', amount: 150000, place: 'SPBU', desc: 'Bensin motor' },
  { id: 't019', date: '2026-11-06', type: 'out', cat: 'transportasi', amount: 300000, place: 'SPBU', desc: 'Bensin mobil' },
  { id: 't020', date: '2026-11-09', type: 'out', cat: 'transportasi', amount: 180000, place: 'Tol & parkir', desc: 'Tol & parkir' },
  { id: 't021', date: '2026-11-13', type: 'out', cat: 'transportasi', amount: 95000, place: 'Ojek online', desc: 'Ojek online' },
  { id: 't022', date: '2026-11-16', type: 'out', cat: 'transportasi', amount: 150000, place: 'SPBU', desc: 'Bensin motor' },
  { id: 't023', date: '2026-11-20', type: 'out', cat: 'transportasi', amount: 225000, place: 'Bengkel motor', desc: 'Servis motor' },
  { id: 't024', date: '2026-11-24', type: 'out', cat: 'transportasi', amount: 150000, place: 'SPBU', desc: 'Bensin mobil' },
  // ---- November 2026: pendidikan (total 1.100.000) ----
  { id: 't025', date: '2026-11-03', type: 'out', cat: 'pendidikan', amount: 650000, place: 'Sekolah anak pertama', fixed: true, desc: 'SPP anak pertama' },
  { id: 't026', date: '2026-11-03', type: 'out', cat: 'pendidikan', amount: 350000, place: 'Sekolah anak kedua', fixed: true, desc: 'SPP anak kedua' },
  { id: 't027', date: '2026-11-15', type: 'out', cat: 'pendidikan', amount: 100000, place: 'Toko buku', desc: 'Buku & alat tulis' },
  // ---- November 2026: kesehatan (total 450.000) ----
  { id: 't028', date: '2026-11-07', type: 'out', cat: 'kesehatan', amount: 120000, place: 'Apotek', desc: 'Vitamin' },
  { id: 't029', date: '2026-11-18', type: 'out', cat: 'kesehatan', amount: 250000, place: 'Klinik gigi', desc: 'Periksa gigi anak' },
  { id: 't030', date: '2026-11-22', type: 'out', cat: 'kesehatan', amount: 80000, place: 'Apotek', desc: 'Obat flu' },
  // ---- November 2026: hiburan & gaya hidup (total 620.000) ----
  { id: 't031', date: '2026-11-08', type: 'out', cat: 'hiburan', amount: 99000, place: 'Layanan streaming', fixed: true, desc: 'Langganan streaming film' },
  { id: 't032', date: '2026-11-14', type: 'out', cat: 'hiburan', amount: 285000, place: 'Bioskop', desc: 'Bioskop keluarga' },
  { id: 't033', date: '2026-11-21', type: 'out', cat: 'hiburan', amount: 150000, place: 'Toko mainan', desc: 'Mainan anak' },
  { id: 't034', date: '2026-11-25', type: 'out', cat: 'hiburan', amount: 86000, place: 'Layanan musik', fixed: true, desc: 'Langganan musik' },
  // ---- November 2026: pakaian (total 320.000) ----
  { id: 't035', date: '2026-11-11', type: 'out', cat: 'pakaian', amount: 200000, place: 'Toko seragam', desc: 'Seragam sekolah' },
  { id: 't036', date: '2026-11-23', type: 'out', cat: 'pakaian', amount: 120000, place: 'Toko pakaian', desc: 'Kaos & celana anak' },
  // ---- November 2026: lainnya (total 450.000) ----
  { id: 't037', date: '2026-11-05', type: 'out', cat: 'lainnya', amount: 150000, place: 'Operator seluler', fixed: true, desc: 'Pulsa & paket data' },
  { id: 't038', date: '2026-11-12', type: 'out', cat: 'lainnya', amount: 175000, place: 'Toko bangunan', desc: 'Perawatan rumah (ganti lampu)' },
  { id: 't039', date: '2026-11-19', type: 'out', cat: 'lainnya', amount: 125000, place: 'Toko hadiah', desc: 'Hadiah ulang tahun' },
  // ---- Oktober 2026 (ringkas, per kelompok) ----
  { id: 't040', date: '2026-10-01', type: 'in', cat: 'gaji', amount: 8500000, place: 'Payroll kantor', desc: 'Gaji Ayah (Okt)' },
  { id: 't041', date: '2026-10-01', type: 'in', cat: 'gaji', amount: 5200000, place: 'Payroll kantor', desc: 'Gaji Ibu (Okt)' },
  { id: 't042', date: '2026-10-16', type: 'in', cat: 'usaha', amount: 2100000, place: 'Klien desain', desc: 'Freelance desain (Ibu)' },
  { id: 't043', date: '2026-10-04', type: 'out', cat: 'makanan', amount: 2850000, place: 'Super Indo', desc: 'Belanja mingguan (4x sebulan)' },
  { id: 't044', date: '2026-10-11', type: 'out', cat: 'makanan', amount: 730000, place: 'Pasar tradisional', desc: 'Pasar tradisional (3x sebulan)' },
  { id: 't045', date: '2026-10-18', type: 'out', cat: 'makanan', amount: 520000, place: 'Restoran keluarga', desc: 'Makan di luar (2x sebulan)' },
  { id: 't046', date: '2026-10-01', type: 'out', cat: 'perumahan', amount: 2000000, place: 'Bank (KPR)', fixed: true, desc: 'Cicilan KPR' },
  { id: 't047', date: '2026-10-06', type: 'out', cat: 'perumahan', amount: 900000, place: 'PLN, PAM & internet', fixed: true, desc: 'Listrik, air & internet' },
  { id: 't048', date: '2026-10-09', type: 'out', cat: 'transportasi', amount: 950000, place: 'SPBU & tol', desc: 'Bensin & tol (sebulan)' },
  { id: 't049', date: '2026-10-21', type: 'out', cat: 'transportasi', amount: 500000, place: 'Ojek online & bengkel', desc: 'Ojek online & servis motor' },
  { id: 't050', date: '2026-10-03', type: 'out', cat: 'pendidikan', amount: 1000000, place: 'Sekolah', fixed: true, desc: 'SPP dua anak' },
  { id: 't051', date: '2026-10-15', type: 'out', cat: 'pendidikan', amount: 100000, place: 'Toko buku', desc: 'Buku & alat tulis' },
  { id: 't052', date: '2026-10-10', type: 'out', cat: 'kesehatan', amount: 500000, place: 'Klinik anak', desc: 'Periksa dokter anak' },
  { id: 't053', date: '2026-10-20', type: 'out', cat: 'kesehatan', amount: 300000, place: 'Apotek', desc: 'Apotek & vitamin' },
  { id: 't054', date: '2026-10-17', type: 'out', cat: 'hiburan', amount: 700000, place: 'Penginapan', desc: 'Liburan akhir pekan' },
  { id: 't055', date: '2026-10-08', type: 'out', cat: 'hiburan', amount: 185000, place: 'Layanan streaming & musik', fixed: true, desc: 'Langganan streaming & musik' },
  { id: 't056', date: '2026-10-25', type: 'out', cat: 'hiburan', amount: 65000, place: 'Toko mainan', desc: 'Jajan & mainan anak' },
  { id: 't057', date: '2026-10-12', type: 'out', cat: 'pakaian', amount: 600000, place: 'Toko pakaian', desc: 'Baju Ayah & sepatu anak' },
  { id: 't058', date: '2026-10-05', type: 'out', cat: 'lainnya', amount: 150000, place: 'Operator seluler', fixed: true, desc: 'Pulsa & paket data' },
  { id: 't059', date: '2026-10-14', type: 'out', cat: 'lainnya', amount: 450000, place: 'Tukang AC', desc: 'Servis AC' },
  { id: 't060', date: '2026-10-19', type: 'out', cat: 'lainnya', amount: 400000, place: '—', desc: 'Hadiah & donasi' },
  { id: 't061', date: '2026-10-27', type: 'out', cat: 'lainnya', amount: 1000000, place: 'Tukang atap', desc: 'Perbaikan atap bocor' },
];

// Ringkasan bulanan Juni–November 2026 (contoh). Oktober dan November
// sama dengan jumlah transaksi di atas; Juni–September adalah catatan
// ringkasan rumah tangga contoh (tanpa rincian transaksi).
export const MONTHLY = [
  { month: '2026-06', label: 'Jun 2026', income: 14900000, expense: 12450000 },
  { month: '2026-07', label: 'Jul 2026', income: 15200000, expense: 13100000 },
  { month: '2026-08', label: 'Agu 2026', income: 15500000, expense: 12800000 },
  { month: '2026-09', label: 'Sep 2026', income: 15100000, expense: 13350000 },
  { month: '2026-10', label: 'Okt 2026', income: 15800000, expense: 13900000 },
  { month: '2026-11', label: 'Nov 2026', income: 15500000, expense: 10940000 },
];

// Target tabungan (contoh), per 28 November 2026. `monthly` = alokasi
// November 2026 ke tiap target (total Rp3.000.000).
export const GOALS = [
  { id: 'g1', name: 'Dana darurat', desc: 'Enam bulan pengeluaran pokok, untuk jaga-jaga bila pemasukan berhenti.', target: 30000000, saved: 18500000, monthly: 1500000, color: '#0e7490' },
  { id: 'g2', name: 'Pendidikan anak', desc: 'Biaya masuk sekolah lanjutan anak pertama tahun depan.', target: 25000000, saved: 9200000, monthly: 800000, color: '#7c3aed' },
  { id: 'g3', name: 'Renovasi dapur', desc: 'Ganti meja dapur dan tambah rak penyimpanan.', target: 12000000, saved: 4750000, monthly: 400000, color: '#d97706' },
  { id: 'g4', name: 'Liburan keluarga', desc: 'Liburan akhir tahun ke Yogyakarta, 4 orang, 3 hari.', target: 6000000, saved: 2350000, monthly: 300000, color: '#16a34a' },
];

// Tagihan rutin Desember 2026 yang jatuh tempo — disusun dari transaksi
// `fixed` November di atas; jumlahnya perkiraan dari bulan lalu, tanggal
// dari pola tiap bulan. Ditampilkan di Beranda supaya keluarga bisa
// menyisihkan dananya di awal bulan.
export const BILLS = [
  { due: '1 Des', name: 'Cicilan KPR', amount: 2000000, place: 'Bank (KPR)' },
  { due: '3 Des', name: 'SPP dua anak', amount: 1000000, place: 'Sekolah' },
  { due: '5 Des', name: 'Listrik PLN', amount: 450000, place: 'PLN' },
  { due: '8 Des', name: 'Air PAM + streaming', amount: 249000, place: 'PAM Jaya & streaming' },
  { due: '10 Des', name: 'Internet & TV kabel', amount: 300000, place: 'Provider internet' },
];

// Patokan resmi BPS — angka NYATA, diratakan jadi satu objek ringkas.
// Tabel lengkap dengan sumber ada di halaman Sumber & Metode.
export const BPS_NATIONAL = {
  perCapita2024: 1500556,
  foodShare2024: 50.1,
  foodPerCapita2024: 751789,
  nonFoodPerCapita2024: 748767,
  perCapitaMar2026: 1657281,
  foodShareMar2026: 49.8,
  foodPerCapitaMar2026: 825308,
  housingPerCapitaMar2026: 424251,
  housingShareMar2026: 25.6,
  readyFoodPerCapitaMar2026: 277302,
  cigarettePerCapitaMar2026: 94180,
  povertyLineMar2025: 609160,
  jakartaFoodShare2024: 39.66,
};

// Baris tabel sumber — dipakai halaman Sumber & Metode. `value` adalah
// teks yang ditampilkan apa adanya (angka + satuan sudah dibulatkan).
export const BENCHMARKS = [
  { label: 'Pengeluaran per kapita/bulan, 2024', value: 'Rp1.500.556', source: 'BPS, Pengeluaran untuk Konsumsi Penduduk Indonesia, September 2024' },
  { label: 'Porsi makanan, 2024', value: '50,1% (Rp751.789)', source: 'BPS, Pengeluaran untuk Konsumsi Penduduk Indonesia, September 2024' },
  { label: 'Porsi bukan makanan, 2024', value: '49,9% (Rp748.767)', source: 'BPS, Pengeluaran untuk Konsumsi Penduduk Indonesia, September 2024' },
  { label: 'Pengeluaran per kapita/bulan, Maret 2026', value: 'Rp1.657.281', source: 'BPS, Pengeluaran untuk Konsumsi Penduduk Indonesia Maret 2026 (rilis 5 Okt 2026)' },
  { label: 'Porsi makanan, Maret 2026', value: '49,80% (Rp825.308)', source: 'BPS, Pengeluaran untuk Konsumsi Penduduk Indonesia Maret 2026 (rilis 5 Okt 2026)' },
  { label: 'Perumahan & fasilitas rumah tangga, Maret 2026', value: 'Rp424.251 (25,6%)', source: 'BPS, Pengeluaran untuk Konsumsi Penduduk Indonesia Maret 2026 (rilis 5 Okt 2026)' },
  { label: 'Makanan & minuman jadi, Maret 2026', value: 'Rp277.302 (16,7%)', source: 'BPS, Pengeluaran untuk Konsumsi Penduduk Indonesia Maret 2026 (rilis 5 Okt 2026)' },
  { label: 'Rokok & tembakau, Maret 2026', value: 'Rp94.180 (5,7%)', source: 'BPS, Pengeluaran untuk Konsumsi Penduduk Indonesia Maret 2026 (rilis 5 Okt 2026)' },
  { label: 'Garis kemiskinan, Maret 2025', value: 'Rp609.160/kapita/bulan', source: 'BPS, Susenas Maret 2025' },
  { label: 'Porsi makanan DKI Jakarta, 2024', value: '39,66%', source: 'BPS, Susenas 2024 (dikutip dari publikasi daerah)' },
];

// Tiga wawasan hemat dari angka keluarga contoh — saran umum, bukan
// nasihat keuangan berlisensi.
export const TIPS = [
  { title: 'Cek 50/30/20 bulan ini', body: 'Kebutuhan keluarga contoh 62% dari pemasukan — di atas patokan 50%. Yang menahan justru keinginan yang kecil (9%), sehingga tabungan tetap 29%. Kalau kebutuhan sulit ditekan, jaga keinginan tetap kecil.' },
  { title: 'Sisihkan tagihan di awal bulan', body: 'Lima tagihan Desember jatuh tempo sebelum tanggal 10 — total sekitar Rp4 juta. Memindahkan dananya ke amplop terpisah di tanggal 1 mencegah uangnya terpakai belanja mingguan.' },
  { title: 'November hemat karena tanpa kejutan', body: 'Pengeluaran November turun 21% dari Oktober, bukan karena belanja harian ditekan, melainkan karena tidak ada perbaikan rumah dan liburan. Dana darurat (62% dari target Rp30 juta) ada untuk bulan yang tidak seberuntung itu.' },
];

export const DATE_CHECK = {
  checked: '28 November 2026',
  fresh: 'Benchmark BPS Susenas Maret 2026 (rilis 5 Oktober 2026); transaksi contoh November 2026',
  missing: 'Data Desember 2026 (bulan belum selesai) dan Susenas 2026 penuh (belum terbit) sengaja tidak ada',
};
