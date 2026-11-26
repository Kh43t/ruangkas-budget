// RuangKas — data benih situs anggaran rumah tangga.
//
// Dua lapis data di sini, dan situs selalu membedakan keduanya:
//   1. KELUARGA CONTOH — "Keluarga Wijaya", rumah tangga fiktif beranggotakan
//      4 orang di Jakarta, November 2026. Semua transaksi, anggaran, dan
//      target tabungan di bawah ini adalah CONTOH yang realistis, bukan data
//      resmi siapa pun. Situs menandainya "Contoh" di setiap halaman.
//   2. PATOKAN RESMI — angka BPS (Susenas) yang dipakai sebagai pembanding
//      di halaman Anggaran dan Laporan, lengkap dengan sumber dan tahun.
//      Angka-angka ini nyata dan bisa dicek di bps.go.id (halaman Sumber).

export const HOUSEHOLD = {
  name: 'Keluarga Wijaya',
  members: 4,
  city: 'Jakarta',
  month: '2026-11',
  monthLabel: 'November 2026',
  note: 'Contoh',
};

// Kategori pengeluaran. `bpsShare` = porsi pengeluaran per kapita menurut
// Susenas Maret 2026 (BPS) untuk kelompok yang sebanding, dipakai sebagai
// pembanding di halaman Anggaran. Nilai null berarti tidak ada padanan
// langsung di publikasi BPS.
export const CATEGORIES = [
  { id: 'makanan', label: 'Makanan & minuman', color: '#16a34a', bpsShare: 49.8 },
  { id: 'perumahan', label: 'Perumahan & utilitas', color: '#0e7490', bpsShare: 25.6 },
  { id: 'transportasi', label: 'Transportasi', color: '#d97706', bpsShare: null },
  { id: 'pendidikan', label: 'Pendidikan', color: '#7c3aed', bpsShare: null },
  { id: 'kesehatan', label: 'Kesehatan', color: '#dc2626', bpsShare: null },
  { id: 'hiburan', label: 'Hiburan & gaya hidup', color: '#db2777', bpsShare: null },
  { id: 'pakaian', label: 'Pakaian', color: '#475569', bpsShare: null },
  { id: 'lainnya', label: 'Lainnya', color: '#94a3b8', bpsShare: null },
];

export const INCOME_CATEGORIES = [
  { id: 'gaji', label: 'Gaji' },
  { id: 'usaha', label: 'Usaha & freelance' },
  { id: 'lainnya', label: 'Pemasukan lain' },
];

// Anggaran bulanan November 2026 (contoh) per kategori, dalam rupiah.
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

// Transaksi contoh. `type`: 'out' (pengeluaran) atau 'in' (pemasukan).
// Jumlah November 2026 dijaga konsisten dengan ringkasan bulanan di bawah:
// pemasukan Rp15.500.000, pengeluaran Rp10.940.000.
export const TRANSACTIONS = [
  // ---- November 2026: pemasukan ----
  { id: 't001', date: '2026-11-01', desc: 'Gaji Ayah (Nov)', cat: 'gaji', type: 'in', amount: 8500000 },
  { id: 't002', date: '2026-11-01', desc: 'Gaji Ibu (Nov)', cat: 'gaji', type: 'in', amount: 5200000 },
  { id: 't003', date: '2026-11-15', desc: 'Freelance desain (Ibu)', cat: 'usaha', type: 'in', amount: 1800000 },
  // ---- November 2026: makanan & minuman (total 3.850.000) ----
  { id: 't004', date: '2026-11-01', desc: 'Belanja mingguan Super Indo', cat: 'makanan', type: 'out', amount: 685000 },
  { id: 't005', date: '2026-11-03', desc: 'Pasar tradisional (sayur & buah)', cat: 'makanan', type: 'out', amount: 240000 },
  { id: 't006', date: '2026-11-05', desc: 'Makan siang keluarga', cat: 'makanan', type: 'out', amount: 85000 },
  { id: 't007', date: '2026-11-07', desc: 'Belanja mingguan Super Indo', cat: 'makanan', type: 'out', amount: 720000 },
  { id: 't008', date: '2026-11-10', desc: 'Pesan antar makan malam', cat: 'makanan', type: 'out', amount: 120000 },
  { id: 't009', date: '2026-11-12', desc: 'Pasar tradisional (sayur & buah)', cat: 'makanan', type: 'out', amount: 265000 },
  { id: 't010', date: '2026-11-14', desc: 'Belanja mingguan Super Indo', cat: 'makanan', type: 'out', amount: 690000 },
  { id: 't011', date: '2026-11-17', desc: 'Makan di luar (ulang tahun Ibu)', cat: 'makanan', type: 'out', amount: 350000 },
  { id: 't012', date: '2026-11-19', desc: 'Pasar tradisional (sayur & buah)', cat: 'makanan', type: 'out', amount: 230000 },
  { id: 't013', date: '2026-11-21', desc: 'Belanja mingguan Super Indo', cat: 'makanan', type: 'out', amount: 465000 },
  // ---- November 2026: perumahan & utilitas (total 2.900.000) ----
  { id: 't014', date: '2026-11-01', desc: 'Cicilan KPR', cat: 'perumahan', type: 'out', amount: 2000000 },
  { id: 't015', date: '2026-11-05', desc: 'Listrik PLN', cat: 'perumahan', type: 'out', amount: 450000 },
  { id: 't016', date: '2026-11-08', desc: 'Air PAM', cat: 'perumahan', type: 'out', amount: 150000 },
  { id: 't017', date: '2026-11-10', desc: 'Internet & TV kabel', cat: 'perumahan', type: 'out', amount: 300000 },
  // ---- November 2026: transportasi (total 1.250.000) ----
  { id: 't018', date: '2026-11-02', desc: 'Bensin motor', cat: 'transportasi', type: 'out', amount: 150000 },
  { id: 't019', date: '2026-11-06', desc: 'Bensin mobil', cat: 'transportasi', type: 'out', amount: 300000 },
  { id: 't020', date: '2026-11-09', desc: 'Tol & parkir', cat: 'transportasi', type: 'out', amount: 180000 },
  { id: 't021', date: '2026-11-13', desc: 'Ojek online', cat: 'transportasi', type: 'out', amount: 95000 },
  { id: 't022', date: '2026-11-16', desc: 'Bensin motor', cat: 'transportasi', type: 'out', amount: 150000 },
  { id: 't023', date: '2026-11-20', desc: 'Servis motor', cat: 'transportasi', type: 'out', amount: 225000 },
  { id: 't024', date: '2026-11-24', desc: 'Bensin mobil', cat: 'transportasi', type: 'out', amount: 150000 },
  // ---- November 2026: pendidikan (total 1.100.000) ----
  { id: 't025', date: '2026-11-03', desc: 'SPP anak pertama', cat: 'pendidikan', type: 'out', amount: 650000 },
  { id: 't026', date: '2026-11-03', desc: 'SPP anak kedua', cat: 'pendidikan', type: 'out', amount: 350000 },
  { id: 't027', date: '2026-11-15', desc: 'Buku & alat tulis', cat: 'pendidikan', type: 'out', amount: 100000 },
  // ---- November 2026: kesehatan (total 450.000) ----
  { id: 't028', date: '2026-11-07', desc: 'Apotek (vitamin)', cat: 'kesehatan', type: 'out', amount: 120000 },
  { id: 't029', date: '2026-11-18', desc: 'Periksa gigi anak', cat: 'kesehatan', type: 'out', amount: 250000 },
  { id: 't030', date: '2026-11-22', desc: 'Obat flu', cat: 'kesehatan', type: 'out', amount: 80000 },
  // ---- November 2026: hiburan & gaya hidup (total 620.000) ----
  { id: 't031', date: '2026-11-08', desc: 'Langganan streaming film', cat: 'hiburan', type: 'out', amount: 99000 },
  { id: 't032', date: '2026-11-14', desc: 'Bioskop keluarga', cat: 'hiburan', type: 'out', amount: 285000 },
  { id: 't033', date: '2026-11-21', desc: 'Mainan anak', cat: 'hiburan', type: 'out', amount: 150000 },
  { id: 't034', date: '2026-11-25', desc: 'Langganan musik', cat: 'hiburan', type: 'out', amount: 86000 },
  // ---- November 2026: pakaian (total 320.000) ----
  { id: 't035', date: '2026-11-11', desc: 'Seragam sekolah', cat: 'pakaian', type: 'out', amount: 200000 },
  { id: 't036', date: '2026-11-23', desc: 'Kaos & celana anak', cat: 'pakaian', type: 'out', amount: 120000 },
  // ---- November 2026: lainnya (total 450.000) ----
  { id: 't037', date: '2026-11-05', desc: 'Pulsa & paket data', cat: 'lainnya', type: 'out', amount: 150000 },
  { id: 't038', date: '2026-11-12', desc: 'Perawatan rumah (ganti lampu)', cat: 'lainnya', type: 'out', amount: 175000 },
  { id: 't039', date: '2026-11-19', desc: 'Hadiah ulang tahun', cat: 'lainnya', type: 'out', amount: 125000 },
  // ---- Oktober 2026 (ringkas, per kategori) ----
  { id: 't040', date: '2026-10-01', desc: 'Gaji Ayah (Okt)', cat: 'gaji', type: 'in', amount: 8500000 },
  { id: 't041', date: '2026-10-01', desc: 'Gaji Ibu (Okt)', cat: 'gaji', type: 'in', amount: 5200000 },
  { id: 't042', date: '2026-10-16', desc: 'Freelance desain (Ibu)', cat: 'usaha', type: 'in', amount: 2100000 },
  { id: 't043', date: '2026-10-04', desc: 'Belanja mingguan (4x sebulan)', cat: 'makanan', type: 'out', amount: 2850000 },
  { id: 't044', date: '2026-10-11', desc: 'Pasar tradisional (3x sebulan)', cat: 'makanan', type: 'out', amount: 730000 },
  { id: 't045', date: '2026-10-18', desc: 'Makan di luar (2x sebulan)', cat: 'makanan', type: 'out', amount: 520000 },
  { id: 't046', date: '2026-10-01', desc: 'Cicilan KPR', cat: 'perumahan', type: 'out', amount: 2000000 },
  { id: 't047', date: '2026-10-06', desc: 'Listrik, air & internet', cat: 'perumahan', type: 'out', amount: 900000 },
  { id: 't048', date: '2026-10-09', desc: 'Bensin & tol (sebulan)', cat: 'transportasi', type: 'out', amount: 950000 },
  { id: 't049', date: '2026-10-21', desc: 'Ojek online & servis motor', cat: 'transportasi', type: 'out', amount: 500000 },
  { id: 't050', date: '2026-10-03', desc: 'SPP dua anak', cat: 'pendidikan', type: 'out', amount: 1000000 },
  { id: 't051', date: '2026-10-15', desc: 'Buku & alat tulis', cat: 'pendidikan', type: 'out', amount: 100000 },
  { id: 't052', date: '2026-10-10', desc: 'Periksa dokter anak', cat: 'kesehatan', type: 'out', amount: 500000 },
  { id: 't053', date: '2026-10-20', desc: 'Apotek & vitamin', cat: 'kesehatan', type: 'out', amount: 300000 },
  { id: 't054', date: '2026-10-17', desc: 'Liburan akhir pekan', cat: 'hiburan', type: 'out', amount: 700000 },
  { id: 't055', date: '2026-10-08', desc: 'Langganan streaming & musik', cat: 'hiburan', type: 'out', amount: 185000 },
  { id: 't056', date: '2026-10-25', desc: 'Jajan & mainan anak', cat: 'hiburan', type: 'out', amount: 65000 },
  { id: 't057', date: '2026-10-12', desc: 'Baju Ayah & sepatu anak', cat: 'pakaian', type: 'out', amount: 600000 },
  { id: 't058', date: '2026-10-05', desc: 'Pulsa & paket data', cat: 'lainnya', type: 'out', amount: 150000 },
  { id: 't059', date: '2026-10-14', desc: 'Servis AC', cat: 'lainnya', type: 'out', amount: 450000 },
  { id: 't060', date: '2026-10-19', desc: 'Hadiah & donasi', cat: 'lainnya', type: 'out', amount: 400000 },
  { id: 't061', date: '2026-10-27', desc: 'Perbaikan atap bocor', cat: 'lainnya', type: 'out', amount: 1000000 },
];

// Ringkasan bulanan Juni–November 2026 (contoh). Nilai Oktober dan November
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

// Target tabungan (contoh), per 26 November 2026. `saved` sudah termasuk
// alokasi November 2026 sebesar Rp3.000.000 (dana darurat 1,5 jt,
// pendidikan 0,8 jt, renovasi 0,4 jt, liburan 0,3 jt).
export const GOALS = [
  { id: 'g1', name: 'Dana darurat', desc: 'Enam bulan pengeluaran pokok, untuk jaga-jaga bila pemasukan berhenti.', target: 30000000, saved: 18500000, color: '#0e7490' },
  { id: 'g2', name: 'Pendidikan anak', desc: 'Biaya masuk sekolah lanjutan anak pertama tahun depan.', target: 25000000, saved: 9200000, color: '#7c3aed' },
  { id: 'g3', name: 'Renovasi dapur', desc: 'Ganti meja dapur dan tambah rak penyimpanan.', target: 12000000, saved: 4750000, color: '#d97706' },
  { id: 'g4', name: 'Liburan keluarga', desc: 'Liburan akhir tahun ke Yogyakarta, 4 orang, 3 hari.', target: 6000000, saved: 2350000, color: '#16a34a' },
];

// Patokan resmi BPS — angka NYATA, dipakai sebagai pembanding di halaman
// Anggaran dan Laporan. Sumber lengkap ada di halaman Sumber & Metode.
export const BPS = {
  susenas2024: {
    title: 'Susenas 2024 (tahunan)',
    perCapita: 1500556,
    foodShare: 50.1,
    foodPerCapita: 751789,
    nonFoodPerCapita: 748767,
    source: 'BPS, Pengeluaran untuk Konsumsi Penduduk Indonesia, September 2024',
  },
  susenasMar2026: {
    title: 'Susenas Maret 2026',
    perCapita: 1657281,
    foodShare: 49.8,
    foodPerCapita: 825308,
    nonFoodPerCapita: 831974,
    housingPerCapita: 424251,
    readyFoodPerCapita: 277302,
    cigarettePerCapita: 94180,
    source: 'BPS, Pengeluaran untuk Konsumsi Penduduk Indonesia Maret 2026 (rilis 5 Okt 2026)',
  },
  povertyLineMar2025: {
    title: 'Garis kemiskinan, Maret 2025',
    perCapita: 609160,
    source: 'BPS, Susenas Maret 2025',
  },
  jakartaFoodShare: 39.66,
};

// Tips hemat yang ditampilkan di Beranda — saran umum, bukan nasihat
// keuangan berlisensi.
export const TIPS = [
  { title: 'Aturan 50/30/20', body: 'Coba patok 50% pemasukan untuk kebutuhan, 30% untuk keinginan, 20% untuk tabungan. Keluarga Wijaya menabung 29% di November — di atas patokan itu.' },
  { title: 'Belanja mingguan, bukan harian', body: 'Satu kali belanja besar per minggu mengurangi jajan impulsif. Di contoh ini, belanja mingguan makan 2,56 juta dari 3,85 juta pos makanan.' },
  { title: 'Pisahkan dana darurat', body: 'Dana darurat sebaiknya 3–6 bulan pengeluaran. Target keluarga contoh: Rp30 juta, sudah 62% tercapai.' },
];

export const DATE_CHECK = {
  checked: '26 November 2026',
  fresh: 'Benchmark BPS Susenas Maret 2026 (rilis 5 Oktober 2026); transaksi contoh November 2026',
  missing: 'Data Desember 2026 (bulan belum selesai) dan Susenas 2026 penuh (belum terbit) sengaja tidak ada',
};
