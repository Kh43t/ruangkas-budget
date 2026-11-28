// RuangKas v2 — router hash dan semua aksi pengguna.
//   #/            Beranda (dasbor komando bulan berjalan)
//   #/transaksi   daftar + tambah/ubah/hapus transaksi, filter & urutkan
//   #/anggaran    anggaran per kategori (amplop), bisa diubah
//   #/tabungan    target tabungan, tambah dana & target baru
//   #/laporan     ringkasan enam bulan + 50/30/20 + banding BPS
//   #/sumber      sumber data & metode
//
// Keadaan (state) hidup di penyimpanan lokal peramban, jadi perubahan
// pengguna tetap ada saat halaman dimuat ulang; memuat ulang tanpa
// perubahan apa pun tetap menampilkan data contoh awal dari data.js.
//
// Parameter `?scroll=<id>` di URL (mis. ?scroll=daftar) menggulir ke
// bagian itu sekali setelah render pertama — dipakai untuk tangkapan
// layar yang menunjukkan bagian bawah halaman.

import { TRANSACTIONS, BUDGETS, GOALS } from './data.js';
import { dashboardView, transactionsView, budgetView, goalsView, reportView, sourcesView, notFoundView } from './views.js';

const app = document.getElementById('app');

// Rute: hash -> [perender, judul dokumen]. Satu tabel supaya menambah
// halaman baru berarti menambah satu baris, bukan satu cabang if lagi.
const ROUTES = [
  { match: (h) => h === '#/' || h === '', render: (s) => dashboardView(s), title: 'RuangKas — Anggaran Rumah Tangga' },
  { match: (h) => h.startsWith('#/transaksi'), render: (s) => transactionsView(s), title: 'Transaksi | RuangKas' },
  { match: (h) => h.startsWith('#/anggaran'), render: (s) => budgetView(s), title: 'Anggaran | RuangKas' },
  { match: (h) => h.startsWith('#/tabungan'), render: (s) => goalsView(s), title: 'Tabungan & Target | RuangKas' },
  { match: (h) => h.startsWith('#/laporan'), render: (s) => reportView(s), title: 'Laporan | RuangKas' },
  { match: (h) => h.startsWith('#/sumber'), render: () => sourcesView(), title: 'Sumber & Metode | RuangKas' },
];

const LS_KEY = 'ruangkas-v1';

function loadStored() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return null;
    const saved = JSON.parse(raw);
    if (!Array.isArray(saved.transactions) || typeof saved.budgets !== 'object' || !Array.isArray(saved.goals)) return null;
    return saved;
  } catch (err) {
    return null;
  }
}

function saveStored() {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify({
      transactions: state.transactions,
      budgets: state.budgets,
      goals: state.goals,
    }));
  } catch (err) {
    // Penyimpanan lokal penuh atau dimatikan: situs tetap jalan di memori.
  }
}

// Salinan data contoh yang bisa diubah pengguna selama sesi berjalan.
const stored = loadStored();
const state = {
  transactions: stored ? stored.transactions : TRANSACTIONS.map((t) => ({ ...t })),
  budgets: stored ? stored.budgets : { ...BUDGETS },
  goals: stored ? stored.goals : GOALS.map((g) => ({ ...g })),
  txFilter: { month: 'all', type: 'all', cat: 'all', q: '', sort: 'date-desc' },
  editingTx: null,
};

let txSeq = 1000;

function nextTxId() {
  txSeq += 1;
  return 'u' + txSeq;
}

function markNav(hash) {
  document.querySelectorAll('.nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === hash || (hash === '#/' && a.getAttribute('href') === '#/'));
  });
}

let scrolled = false;

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  markNav(hash);
  const route = ROUTES.find((r) => r.match(hash)) || null;
  if (route) {
    document.title = route.title;
    app.innerHTML = route.render(state);
  } else {
    document.title = 'Tidak ditemukan | RuangKas';
    app.innerHTML = notFoundView();
  }
  saveStored();
  if (!scrolled) {
    scrolled = true;
    const target = new URLSearchParams(location.search).get('scroll');
    const el = target ? document.getElementById(target) : null;
    if (el) el.scrollIntoView({ block: 'start' });
    else window.scrollTo(0, 0);
  } else {
    window.scrollTo(0, 0);
  }
  window.__shotReady = true;
}

// ---- Formulir transaksi: baca, validasi, simpan ----
function readTxForm(form) {
  const data = new FormData(form);
  const amount = Math.round(Number(data.get('amount')));
  const tx = {
    date: String(data.get('date')),
    desc: String(data.get('desc')).trim(),
    place: String(data.get('place') || '').trim(),
    cat: String(data.get('cat')),
    type: String(data.get('type')),
    amount,
  };
  if (!tx.date || !tx.desc || !amount || amount <= 0) return null;
  return tx;
}

function submitTxForm(form) {
  const tx = readTxForm(form);
  if (!tx) return;
  if (state.editingTx) {
    const old = state.transactions.find((t) => t.id === state.editingTx);
    if (old) Object.assign(old, tx);
    state.editingTx = null;
  } else {
    state.transactions.push({ id: nextTxId(), ...tx });
  }
  render();
}

function readTxFilter(form) {
  const data = new FormData(form);
  return {
    month: String(data.get('month')),
    type: String(data.get('type')),
    cat: String(data.get('cat')),
    q: String(data.get('q') || ''),
    sort: String(data.get('sort')),
  };
}

function refocusSearch(pos) {
  const q = document.querySelector('#tx-filter input[name="q"]');
  if (q) {
    q.focus();
    q.setSelectionRange(pos, pos);
  }
}

// ---- Delegasi: satu pendengar untuk semua klik & submit di #app ----
app.addEventListener('click', (event) => {
  const btn = event.target.closest('[data-action]');
  if (!btn) return;
  const action = btn.dataset.action;
  const id = btn.dataset.id;
  if (action === 'del-tx') {
    state.transactions = state.transactions.filter((t) => t.id !== id);
    if (state.editingTx === id) state.editingTx = null;
    render();
  } else if (action === 'edit-tx') {
    state.editingTx = id;
    render();
    const form = document.getElementById('tx-form');
    if (form) form.scrollIntoView({ block: 'start' });
  } else if (action === 'cancel-edit') {
    state.editingTx = null;
    render();
  } else if (action === 'reset-data') {
    state.transactions = TRANSACTIONS.map((t) => ({ ...t }));
    state.budgets = { ...BUDGETS };
    state.goals = GOALS.map((g) => ({ ...g }));
    state.editingTx = null;
    state.txFilter = { month: 'all', type: 'all', cat: 'all', q: '', sort: 'date-desc' };
    render();
  }
});

app.addEventListener('submit', (event) => {
  const form = event.target;
  if (form.id === 'tx-form') {
    event.preventDefault();
    submitTxForm(form);
  } else if (form.classList.contains('budget-edit')) {
    event.preventDefault();
    const cat = form.dataset.cat;
    const value = Math.round(Number(new FormData(form).get('budget')));
    if (cat && Number.isFinite(value) && value >= 0) {
      state.budgets[cat] = value;
      render();
    }
  } else if (form.classList.contains('goal-add')) {
    event.preventDefault();
    const goal = state.goals.find((g) => g.id === form.dataset.goal);
    const value = Math.round(Number(new FormData(form).get('amount')));
    if (goal && Number.isFinite(value) && value > 0) {
      goal.saved += value;
      render();
    }
  } else if (form.id === 'goal-form') {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name')).trim();
    const target = Math.round(Number(data.get('target')));
    const saved = Math.round(Number(data.get('saved') || 0));
    if (name && Number.isFinite(target) && target > 0) {
      state.goals.push({
        id: 'g' + Date.now(),
        name,
        desc: String(data.get('desc') || '').trim() || 'Target tabungan baru.',
        target,
        saved: Number.isFinite(saved) && saved >= 0 ? saved : 0,
        monthly: 0,
        color: '#0e7490',
      });
      render();
    }
  }
});

// Filter transaksi berubah -> terapkan langsung (tanpa tombol).
app.addEventListener('change', (event) => {
  if (event.target.closest('#tx-filter')) {
    state.txFilter = readTxFilter(document.getElementById('tx-filter'));
    render();
    refocusSearch(state.txFilter.q.length);
  }
});
app.addEventListener('input', (event) => {
  if (event.target.closest('#tx-filter') && event.target.name === 'q') {
    const pos = event.target.selectionStart;
    state.txFilter.q = event.target.value;
    render();
    refocusSearch(pos);
  }
});

window.addEventListener('hashchange', render);
render();
