// RuangKas — router hash dan semua aksi pengguna.
//   #/            Beranda (ringkasan bulan berjalan)
//   #/transaksi   daftar + tambah/ubah/hapus transaksi, filter & urutkan
//   #/anggaran    anggaran per kategori, bisa diubah
//   #/tabungan    target tabungan, tambah dana & target baru
//   #/laporan     ringkasan enam bulan + banding BPS
//   #/sumber      sumber data & metode
//
// Keadaan (state) hidup di memori selama halaman dibuka; memuat ulang
// halaman mengembalikan data contoh awal dari data.js.

import { TRANSACTIONS, BUDGETS, GOALS, HOUSEHOLD } from './data.js';
import { dashboardView, transactionsView, budgetView, goalsView, reportView, sourcesView, notFoundView } from './views.js';

const app = document.getElementById('app');

// Keadaan (state) hidup di penyimpanan lokal peramban, jadi perubahan
// pengguna tetap ada saat halaman dimuat ulang; memuat ulang tanpa
// perubahan apa pun tetap menampilkan data contoh awal dari data.js.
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

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const navLinks = document.querySelectorAll('.nav a');
  navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === hash || (hash === '#/' && a.getAttribute('href') === '#/')));
  let html;
  let title;
  if (hash === '#/' || hash === '') {
    html = dashboardView(state);
    title = 'RuangKas — Anggaran Rumah Tangga';
  } else if (hash.startsWith('#/transaksi')) {
    html = transactionsView(state);
    title = 'Transaksi | RuangKas';
  } else if (hash.startsWith('#/anggaran')) {
    html = budgetView(state);
    title = 'Anggaran | RuangKas';
  } else if (hash.startsWith('#/tabungan')) {
    html = goalsView(state);
    title = 'Tabungan & Target | RuangKas';
  } else if (hash.startsWith('#/laporan')) {
    html = reportView(state);
    title = 'Laporan | RuangKas';
  } else if (hash.startsWith('#/sumber')) {
    html = sourcesView();
    title = 'Sumber & Metode | RuangKas';
  } else {
    html = notFoundView();
    title = 'Tidak ditemukan | RuangKas';
  }
  document.title = title;
  app.innerHTML = html;
  saveStored();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

// ---- Aksi transaksi ----
function submitTxForm(form) {
  const data = new FormData(form);
  const amount = Math.round(Number(data.get('amount')));
  const date = String(data.get('date'));
  const desc = String(data.get('desc')).trim();
  const cat = String(data.get('cat'));
  const type = String(data.get('type'));
  if (!date || !desc || !amount || amount <= 0) return;
  if (state.editingTx) {
    const tx = state.transactions.find((t) => t.id === state.editingTx);
    if (tx) {
      tx.date = date;
      tx.desc = desc;
      tx.cat = cat;
      tx.type = type;
      tx.amount = amount;
    }
    state.editingTx = null;
  } else {
    state.transactions.push({ id: nextTxId(), date, desc, cat, type, amount });
  }
  render();
}

function applyTxFilter(form) {
  const data = new FormData(form);
  state.txFilter = {
    month: String(data.get('month')),
    type: String(data.get('type')),
    cat: String(data.get('cat')),
    q: String(data.get('q') || ''),
    sort: String(data.get('sort')),
  };
  render();
  const q = document.querySelector('#tx-filter input[name="q"]');
  if (q) {
    q.focus();
    q.setSelectionRange(q.value.length, q.value.length);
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
        color: '#0e7490',
      });
      render();
    }
  }
});

// Filter transaksi berubah -> terapkan langsung (tanpa tombol).
app.addEventListener('change', (event) => {
  if (event.target.closest('#tx-filter')) applyTxFilter(document.getElementById('tx-filter'));
});
app.addEventListener('input', (event) => {
  if (event.target.closest('#tx-filter') && event.target.name === 'q') {
    state.txFilter.q = event.target.value;
    const pos = event.target.selectionStart;
    render();
    const q = document.querySelector('#tx-filter input[name="q"]');
    if (q) {
      q.focus();
      q.setSelectionRange(pos, pos);
    }
  }
});

window.addEventListener('hashchange', render);
render();
