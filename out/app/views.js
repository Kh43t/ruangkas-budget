// RuangKas — perender halaman (hash routes).
// Setiap halaman mengembalikan string HTML; main.js yang memasangnya ke
// #app dan menangani semua aksi lewat delegasi klik/submit.

import { CATEGORIES, INCOME_CATEGORIES, HOUSEHOLD, MONTHLY, BPS, TIPS, DATE_CHECK } from './data.js';
import { rupiah, donutChart, groupedBarChart, barChart } from './charts.js';

export function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

export function monthOf(date) {
  return date.slice(0, 7);
}

export function catLabel(id) {
  const c = CATEGORIES.find((x) => x.id === id) || INCOME_CATEGORIES.find((x) => x.id === id);
  return c ? c.label : id;
}

export function catColor(id) {
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? c.color : '#475569';
}

// Jumlah transaksi per jenis dan per kategori dalam satu bulan.
export function monthTotals(transactions, month) {
  const list = transactions.filter((t) => monthOf(t.date) === month);
  const income = list.filter((t) => t.type === 'in').reduce((s, t) => s + t.amount, 0);
  const expense = list.filter((t) => t.type === 'out').reduce((s, t) => s + t.amount, 0);
  const byCat = {};
  for (const t of list.filter((t) => t.type === 'out')) byCat[t.cat] = (byCat[t.cat] || 0) + t.amount;
  return { list, income, expense, left: income - expense, byCat };
}

// Strip DATE CHECK — ada di tiap halaman, sesuai pola situs data yang baik:
// apa yang segar, dan apa yang sengaja tidak ada.
export function dateCheckStrip() {
  return `<aside class="datecheck" aria-label="Pemeriksaan tanggal data">
    <strong>DATE CHECK</strong>
    <span>Diperiksa ${esc(DATE_CHECK.checked)}</span>
    <span class="dc-sep">·</span>
    <span>Segar: ${esc(DATE_CHECK.fresh)}</span>
    <span class="dc-sep">·</span>
    <span>Sengaja tidak ada: ${esc(DATE_CHECK.missing)}</span>
  </aside>`;
}

function statCard(label, value, sub, tone) {
  return `<div class="stat ${tone || ''}"><p class="stat-label">${label}</p><p class="stat-value">${value}</p><p class="stat-sub">${sub}</p></div>`;
}

function txRow(t) {
  const sign = t.type === 'in' ? '+' : '−';
  const cls = t.type === 'in' ? 'amt-in' : 'amt-out';
  return `<tr>
    <td>${esc(t.date)}</td>
    <td>${esc(t.desc)}</td>
    <td><span class="cat-chip" style="--chip:${catColor(t.cat)}">${esc(catLabel(t.cat))}</span></td>
    <td class="num ${cls}">${sign} ${rupiah(t.amount)}</td>
    <td class="row-actions">
      <button type="button" class="btn-mini" data-action="edit-tx" data-id="${t.id}">Ubah</button>
      <button type="button" class="btn-mini danger" data-action="del-tx" data-id="${t.id}">Hapus</button>
    </td>
  </tr>`;
}

// ---------------- Beranda ----------------
export function dashboardView(state) {
  const m = monthTotals(state.transactions, HOUSEHOLD.month);
  const saveRate = m.income ? Math.round((m.left / m.income) * 100) : 0;
  const parts = CATEGORIES.map((c) => ({ label: c.label, value: m.byCat[c.id] || 0, color: c.color })).filter((p) => p.value > 0);
  const over = CATEGORIES.filter((c) => {
    const spent = m.byCat[c.id] || 0;
    return state.budgets[c.id] && spent / state.budgets[c.id] >= 0.9;
  });
  const recent = [...state.transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
  const perCapita = Math.round(m.expense / HOUSEHOLD.members);
  const legend = parts.map((p) => {
    const pct = ((p.value / m.expense) * 100).toFixed(1);
    return `<li><span class="dot" style="background:${p.color}"></span>${esc(p.label)} <strong>${pct}%</strong> · ${rupiah(p.value)}</li>`;
  }).join('');
  const alerts = over.length
    ? over.map((c) => {
        const spent = m.byCat[c.id] || 0;
        const pct = Math.round((spent / state.budgets[c.id]) * 100);
        return `<li><strong>${esc(c.label)}</strong> sudah ${pct}% dari anggaran (${rupiah(spent)} dari ${rupiah(state.budgets[c.id])}).</li>`;
      }).join('')
    : '<li>Semua kategori masih di bawah 90% anggaran. Bagus.</li>';
  return `
  ${dateCheckStrip()}
  <section class="hero">
    <div>
      <p class="eyebrow">Anggaran rumah tangga · ${esc(HOUSEHOLD.name)} · ${esc(HOUSEHOLD.city)} · <span class="tag-contoh">Data contoh</span></p>
      <h1>Uang keluarga, terlihat semua.</h1>
      <p class="lede">RuangKas mencatat pemasukan dan pengeluaran ${esc(HOUSEHOLD.name)} (${HOUSEHOLD.members} orang) bulan ${esc(HOUSEHOLD.monthLabel)}, membandingkannya dengan anggaran, dan menunjukkan berapa yang bisa ditabung — tanpa aplikasi, tanpa akun, semua tersimpan di halaman ini.</p>
      <p class="hero-actions"><a class="btn" href="#/transaksi">+ Catat transaksi</a> <a class="btn ghost" href="#/anggaran">Lihat anggaran</a></p>
    </div>
    <div class="hero-card">
      <p class="hero-card-label">Sisa bulan ini</p>
      <p class="hero-card-value">${rupiah(m.left)}</p>
      <p class="hero-card-sub">dari pemasukan ${rupiah(m.income)} dikurangi belanja ${rupiah(m.expense)}</p>
      <p class="hero-card-sub">Per orang: ${rupiah(perCapita)} belanja/bulan — bandingkan dengan rata-rata nasional BPS Rp1.500.556 (Susenas 2024).</p>
    </div>
  </section>

  <section class="stats" aria-label="Ringkasan bulan ini">
    ${statCard('Pemasukan ' + esc(HOUSEHOLD.monthLabel), rupiah(m.income), 'Gaji + freelance', 'in')}
    ${statCard('Pengeluaran ' + esc(HOUSEHOLD.monthLabel), rupiah(m.expense), 'Dari ' + m.list.filter((t) => t.type === 'out').length + ' transaksi', 'out')}
    ${statCard('Sisa untuk ditabung', rupiah(m.left), saveRate + '% dari pemasukan', 'save')}
    ${statCard('Target tabungan Nov', rupiah(3000000), 'Rp3.000.000 dialokasikan ke 4 target', '')}
  </section>

  <section class="grid-2">
    <article class="card">
      <h2>Belanja per kategori</h2>
      <p class="card-sub">November 2026 · klik tabel di bawah grafik untuk angka pastinya.</p>
      <div class="donut-wrap">${donutChart(parts)}<ul class="legend">${legend}</ul></div>
      <details class="data-table"><summary>Lihat tabel data grafik ini</summary>
        <table><thead><tr><th>Kategori</th><th class="num">Jumlah</th><th class="num">Porsi</th></tr></thead><tbody>
        ${parts.map((p) => `<tr><td>${esc(p.label)}</td><td class="num">${rupiah(p.value)}</td><td class="num">${((p.value / m.expense) * 100).toFixed(1)}%</td></tr>`).join('')}
        </tbody></table>
      </details>
    </article>
    <article class="card">
      <h2>Enam bulan terakhir</h2>
      <p class="card-sub">Pemasukan (hijau) vs pengeluaran (merah). November paling hemat: tidak ada perbaikan rumah besar.</p>
      ${groupedBarChart(MONTHLY)}
      <p class="legend-inline"><span class="dot" style="background:#16a34a"></span> Pemasukan &nbsp; <span class="dot" style="background:#dc2626"></span> Pengeluaran</p>
      <details class="data-table"><summary>Lihat tabel data grafik ini</summary>
        <table><thead><tr><th>Bulan</th><th class="num">Pemasukan</th><th class="num">Pengeluaran</th><th class="num">Sisa</th></tr></thead><tbody>
        ${MONTHLY.map((r) => `<tr><td>${esc(r.label)}</td><td class="num">${rupiah(r.income)}</td><td class="num">${rupiah(r.expense)}</td><td class="num">${rupiah(r.income - r.expense)}</td></tr>`).join('')}
        </tbody></table>
      </details>
    </article>
  </section>

  <section class="grid-2">
    <article class="card">
      <h2>Perhatian anggaran</h2>
      <p class="card-sub">Kategori yang sudah memakai ≥90% anggarannya bulan ini.</p>
      <ul class="alerts">${alerts}</ul>
      <p><a href="#/anggaran">Atur anggaran tiap kategori →</a></p>
    </article>
    <article class="card">
      <h2>Transaksi terbaru</h2>
      <table class="compact"><thead><tr><th>Tanggal</th><th>Uraian</th><th class="num">Jumlah</th></tr></thead><tbody>
      ${recent.map((t) => `<tr><td>${esc(t.date)}</td><td>${esc(t.desc)}</td><td class="num ${t.type === 'in' ? 'amt-in' : 'amt-out'}">${t.type === 'in' ? '+' : '−'} ${rupiah(t.amount)}</td></tr>`).join('')}
      </tbody></table>
      <p><a href="#/transaksi">Semua transaksi (${state.transactions.length}) →</a></p>
    </article>
  </section>

  <section class="card">
    <h2>Tiga cara cepat menghemat — dari angka keluarga ini</h2>
    <div class="tips">${TIPS.map((t) => `<article><h3>${esc(t.title)}</h3><p>${esc(t.body)}</p></article>`).join('')}</div>
  </section>`;
}

// ---------------- Transaksi ----------------
export function transactionsView(state) {
  const f = state.txFilter;
  let list = [...state.transactions];
  if (f.month !== 'all') list = list.filter((t) => monthOf(t.date) === f.month);
  if (f.type !== 'all') list = list.filter((t) => t.type === f.type);
  if (f.cat !== 'all') list = list.filter((t) => t.cat === f.cat);
  if (f.q) list = list.filter((t) => t.desc.toLowerCase().includes(f.q.toLowerCase()));
  if (f.sort === 'amount-desc') list.sort((a, b) => b.amount - a.amount);
  else if (f.sort === 'amount-asc') list.sort((a, b) => a.amount - b.amount);
  else list.sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  const income = list.filter((t) => t.type === 'in').reduce((s, t) => s + t.amount, 0);
  const expense = list.filter((t) => t.type === 'out').reduce((s, t) => s + t.amount, 0);
  const months = [...new Set(state.transactions.map((t) => monthOf(t.date)))].sort().reverse();
  const monthLabel = (m) => (MONTHLY.find((x) => x.month === m) || { label: m }).label;
  const catOptions = [...CATEGORIES, ...INCOME_CATEGORIES].map((c) => `<option value="${c.id}" ${f.cat === c.id ? 'selected' : ''}>${esc(c.label)}</option>`).join('');
  const edit = state.editingTx ? state.transactions.find((t) => t.id === state.editingTx) : null;
  return `
  ${dateCheckStrip()}
  <header class="page-head"><h1>Transaksi</h1><p class="lede">Semua pemasukan dan pengeluaran ${esc(HOUSEHOLD.name)}. Tambah, ubah, atau hapus — angka di Beranda, Anggaran, dan Laporan ikut berubah.</p></header>

  <section class="card">
    <h2>${edit ? 'Ubah transaksi' : 'Catat transaksi baru'}</h2>
    <form id="tx-form" class="form-grid">
      <label>Tanggal<input type="date" name="date" value="${edit ? esc(edit.date) : '2026-11-26'}" required></label>
      <label>Uraian<input type="text" name="desc" value="${edit ? esc(edit.desc) : ''}" placeholder="mis. Belanja mingguan" required maxlength="80"></label>
      <label>Jenis<select name="type" id="tx-type">
        <option value="out" ${edit && edit.type === 'out' ? 'selected' : ''}>Pengeluaran</option>
        <option value="in" ${edit && edit.type === 'in' ? 'selected' : ''}>Pemasukan</option>
      </select></label>
      <label>Kategori<select name="cat">
        ${[...CATEGORIES, ...INCOME_CATEGORIES].map((c) => `<option value="${c.id}" ${edit && edit.cat === c.id ? 'selected' : ''}>${esc(c.label)}</option>`).join('')}
      </select></label>
      <label>Jumlah (Rp)<input type="number" name="amount" min="1000" step="1000" value="${edit ? edit.amount : ''}" placeholder="150000" required></label>
      <div class="form-actions">
        <button class="btn" type="submit">${edit ? 'Simpan perubahan' : 'Tambah transaksi'}</button>
        ${edit ? '<button class="btn ghost" type="button" data-action="cancel-edit">Batal</button>' : ''}
      </div>
    </form>
    <p class="hint">Perubahan tersimpan di peramban ini (penyimpanan lokal), jadi tetap ada saat halaman dimuat ulang. <button type="button" class="btn-mini" data-action="reset-data">Pulihkan data contoh</button></p>
  </section>

  <section class="card">
    <h2>Daftar transaksi <span class="count">${list.length} baris</span></h2>
    <form id="tx-filter" class="filter-row">
      <label>Bulan<select name="month">
        <option value="all" ${f.month === 'all' ? 'selected' : ''}>Semua bulan</option>
        ${months.map((m) => `<option value="${m}" ${f.month === m ? 'selected' : ''}>${esc(monthLabel(m))}</option>`).join('')}
      </select></label>
      <label>Jenis<select name="type">
        <option value="all" ${f.type === 'all' ? 'selected' : ''}>Semua</option>
        <option value="in" ${f.type === 'in' ? 'selected' : ''}>Pemasukan</option>
        <option value="out" ${f.type === 'out' ? 'selected' : ''}>Pengeluaran</option>
      </select></label>
      <label>Kategori<select name="cat">
        <option value="all" ${f.cat === 'all' ? 'selected' : ''}>Semua kategori</option>
        ${catOptions}
      </select></label>
      <label>Cari<input type="search" name="q" value="${esc(f.q)}" placeholder="mis. pasar, gaji"></label>
      <label>Urutkan<select name="sort">
        <option value="date-desc" ${f.sort === 'date-desc' ? 'selected' : ''}>Tanggal terbaru</option>
        <option value="amount-desc" ${f.sort === 'amount-desc' ? 'selected' : ''}>Jumlah terbesar</option>
        <option value="amount-asc" ${f.sort === 'amount-asc' ? 'selected' : ''}>Jumlah terkecil</option>
      </select></label>
    </form>
    <p class="filter-total">Hasil filter — pemasukan <strong class="amt-in">${rupiah(income)}</strong> · pengeluaran <strong class="amt-out">${rupiah(expense)}</strong> · sisa <strong>${rupiah(income - expense)}</strong></p>
    <div class="table-wrap"><table>
      <thead><tr><th>Tanggal</th><th>Uraian</th><th>Kategori</th><th class="num">Jumlah</th><th>Aksi</th></tr></thead>
      <tbody>${list.length ? list.map(txRow).join('') : '<tr><td colspan="5">Tidak ada transaksi yang cocok dengan filter. Ubah filter atau catat transaksi baru.</td></tr>'}</tbody>
    </table></div>
  </section>`;
}

// ---------------- Anggaran ----------------
export function budgetView(state) {
  const m = monthTotals(state.transactions, HOUSEHOLD.month);
  const totalBudget = Object.values(state.budgets).reduce((s, v) => s + v, 0);
  const totalSpent = m.expense;
  const rows = CATEGORIES.map((c) => {
    const spent = m.byCat[c.id] || 0;
    const budget = state.budgets[c.id] || 0;
    const pct = budget ? Math.round((spent / budget) * 100) : 0;
    const share = m.expense ? ((spent / m.expense) * 100).toFixed(1) : '0.0';
    const tone = pct >= 100 ? 'over' : pct >= 90 ? 'warn' : 'ok';
    return `<article class="budget-card ${tone}">
      <div class="budget-head"><span class="dot" style="background:${c.color}"></span><h3>${esc(c.label)}</h3><span class="budget-pct">${pct}%</span></div>
      <div class="bar"><span style="width:${Math.min(pct, 100)}%"></span></div>
      <p class="budget-nums">${rupiah(spent)} dari ${rupiah(budget)} · sisa ${rupiah(Math.max(budget - spent, 0))}</p>
      <p class="budget-sub">Porsi belanja keluarga: ${share}%${c.bpsShare ? ` · patokan BPS (Susenas Mar 2026): ${c.bpsShare}%` : ''}</p>
      <form class="budget-edit" data-cat="${c.id}">
        <label>Ubah anggaran <input type="number" name="budget" min="0" step="50000" value="${budget}" aria-label="Anggaran ${esc(c.label)}"></label>
        <button class="btn-mini" type="submit">Simpan</button>
      </form>
    </article>`;
  }).join('');
  return `
  ${dateCheckStrip()}
  <header class="page-head"><h1>Anggaran ${esc(HOUSEHOLD.monthLabel)}</h1><p class="lede">Anggaran per kategori untuk ${esc(HOUSEHOLD.name)}. Ubah angkanya dan bilah kemajuan langsung menyesuaikan. Total anggaran ${rupiah(totalBudget)} dari pemasukan ${rupiah(m.income)} — sisanya ${rupiah(m.income - totalBudget)}, Rp3.000.000 di antaranya dialokasikan ke tabungan.</p></header>
  <section class="stats">
    ${statCard('Total anggaran', rupiah(totalBudget), '8 kategori', '')}
    ${statCard('Terpakai', rupiah(totalSpent), Math.round((totalSpent / totalBudget) * 100) + '% dari anggaran', totalSpent > totalBudget ? 'out' : 'save')}
    ${statCard('Sisa anggaran', rupiah(Math.max(totalBudget - totalSpent, 0)), 'Belum terpakai bulan ini', 'in')}
    ${statCard('Patokan BPS', '50,1%', 'Porsi makanan nasional, Susenas 2024 — keluarga ini 35,2%', '')}
  </section>
  <section class="budget-grid">${rows}</section>
  <section class="card">
    <h2>Bagaimana membaca angka ini?</h2>
    <p>Keluarga contoh ini memakai <strong>35,2%</strong> belanjanya untuk makanan — jauh di bawah rata-rata nasional <strong>50,1%</strong> (BPS, Susenas 2024) karena tinggal di Jakarta, tempat porsi bukan-makanan lebih besar (DKI Jakarta: makanan 39,66%). Perumahan &amp; utilitas keluarga ini 26,5%, hampir sama dengan patokan nasional 25,6% (Susenas Maret 2026). Anggaran bukan vonis: kalau satu kategori jebol, lihat dulu apakah kategori lain masih longgar sebelum memotong.</p>
    <p><a href="#/sumber">Sumber angka BPS →</a></p>
  </section>`;
}

// ---------------- Tabungan ----------------
export function goalsView(state) {
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  const cards = state.goals.map((g) => {
    const pct = Math.round((g.saved / g.target) * 100);
    const remain = g.target - g.saved;
    return `<article class="card goal-card">
      <div class="goal-head"><span class="dot" style="background:${g.color}"></span><h3>${esc(g.name)}</h3><span class="goal-pct">${pct}%</span></div>
      <p>${esc(g.desc)}</p>
      <div class="bar big"><span style="width:${Math.min(pct, 100)}%;background:${g.color}"></span></div>
      <p class="goal-nums">${rupiah(g.saved)} dari ${rupiah(g.target)} · kurang ${rupiah(Math.max(remain, 0))}</p>
      <form class="goal-add" data-goal="${g.id}">
        <label>Tambah dana (Rp)<input type="number" name="amount" min="1000" step="1000" placeholder="100000" required></label>
        <button class="btn-mini" type="submit">Tambah</button>
      </form>
    </article>`;
  }).join('');
  return `
  ${dateCheckStrip()}
  <header class="page-head"><h1>Tabungan &amp; target</h1><p class="lede">Empat target ${esc(HOUSEHOLD.name)} per 26 November 2026. Tambah dana ke salah satu target dan bilahnya langsung bergerak — dananya diambil dari sisa anggaran bulan ini (${rupiah(monthTotals(state.transactions, HOUSEHOLD.month).left)}).</p></header>
  <section class="stats">
    ${statCard('Total terkumpul', rupiah(totalSaved), Math.round((totalSaved / totalTarget) * 100) + '% dari semua target', 'save')}
    ${statCard('Total target', rupiah(totalTarget), '4 target', '')}
    ${statCard('Alokasi November', rupiah(3000000), 'Dana darurat 1,5 jt · pendidikan 0,8 jt · renovasi 0,4 jt · liburan 0,3 jt', 'in')}
    ${statCard('Dana darurat', '62%', 'Target 6 bulan pengeluaran pokok', '')}
  </section>
  <section class="grid-2">${cards}</section>
  <section class="card">
    <h2>Buat target baru</h2>
    <form id="goal-form" class="form-grid">
      <label>Nama target<input type="text" name="name" placeholder="mis. Ganti motor" required maxlength="60"></label>
      <label>Deskripsi<input type="text" name="desc" placeholder="Untuk apa tabungan ini" maxlength="120"></label>
      <label>Target (Rp)<input type="number" name="target" min="100000" step="50000" placeholder="5000000" required></label>
      <label>Sudah terkumpul (Rp)<input type="number" name="saved" min="0" step="50000" value="0"></label>
      <div class="form-actions"><button class="btn" type="submit">Tambah target</button></div>
    </form>
  </section>`;
}

// ---------------- Laporan ----------------
export function reportView(state) {
  const m = monthTotals(state.transactions, HOUSEHOLD.month);
  const parts = CATEGORIES.map((c) => ({ label: c.label, value: m.byCat[c.id] || 0, color: c.color, bps: c.bpsShare })).filter((p) => p.value > 0);
  const best = MONTHLY.reduce((a, b) => (a.income - a.expense > b.income - b.expense ? a : b));
  const worst = MONTHLY.reduce((a, b) => (a.income - a.expense < b.income - b.expense ? a : b));
  const avgSave = Math.round(MONTHLY.reduce((s, r) => s + (r.income - r.expense), 0) / MONTHLY.length);
  const rows = parts.map((p) => {
    const share = ((p.value / m.expense) * 100).toFixed(1);
    return `<tr><td>${esc(p.label)}</td><td class="num">${rupiah(p.value)}</td><td class="num">${share}%</td><td class="num">${p.bps ? p.bps + '%' : '—'}</td></tr>`;
  }).join('');
  return `
  ${dateCheckStrip()}
  <header class="page-head"><h1>Laporan ${esc(HOUSEHOLD.monthLabel)}</h1><p class="lede">Ringkasan enam bulan ${esc(HOUSEHOLD.name)} (Juni–November 2026) dan perbandingan kategori dengan patokan BPS. Semua angka dihitung dari transaksi yang tercatat di halaman Transaksi.</p></header>
  <section class="card">
    <h2>Pemasukan vs pengeluaran, Juni–November 2026</h2>
    ${groupedBarChart(MONTHLY)}
    <p class="legend-inline"><span class="dot" style="background:#16a34a"></span> Pemasukan &nbsp; <span class="dot" style="background:#dc2626"></span> Pengeluaran</p>
    <details class="data-table"><summary>Lihat tabel data grafik ini</summary>
      <table><thead><tr><th>Bulan</th><th class="num">Pemasukan</th><th class="num">Pengeluaran</th><th class="num">Sisa</th></tr></thead><tbody>
      ${MONTHLY.map((r) => `<tr><td>${esc(r.label)}</td><td class="num">${rupiah(r.income)}</td><td class="num">${rupiah(r.expense)}</td><td class="num">${rupiah(r.income - r.expense)}</td></tr>`).join('')}
      </tbody></table>
    </details>
  </section>
  <section class="grid-2">
    <article class="card">
      <h2>Tiga temuan dari angka ini</h2>
      <ol class="findings">
        <li><strong>Bulan paling hemat: ${esc(best.label)}.</strong> Sisa ${rupiah(best.income - best.expense)} — selisih pemasukan dan pengeluaran terbesar dalam enam bulan; tidak ada perbaikan rumah besar dan tidak ada liburan di bulan itu.</li>
        <li><strong>Bulan paling boros: ${esc(worst.label)}.</strong> Sisa hanya ${rupiah(worst.income - worst.expense)} — pengeluaran Rp13.350.000 hampir menyamai pemasukan Rp15.100.000.</li>
        <li><strong>Biaya tak terduga itu nyata:</strong> Oktober menelan perbaikan atap Rp1.000.000 dan liburan Rp700.000 dalam satu bulan — alasan kenapa dana darurat (target Rp30.000.000, sudah 62%) penting.</li>
        <li><strong>Rata-rata sisa ${rupiah(avgSave)} per bulan</strong> selama enam bulan — cukup untuk alokasi tabungan Rp3.000.000 di November dan tetap menyisakan cadangan.</li>
      </ol>
    </article>
    <article class="card">
      <h2>Pengeluaran per kategori, November 2026</h2>
      ${barChart(parts)}
      <details class="data-table"><summary>Lihat tabel data grafik ini</summary>
        <table><thead><tr><th>Kategori</th><th class="num">Jumlah</th></tr></thead><tbody>
        ${parts.map((p) => `<tr><td>${esc(p.label)}</td><td class="num">${rupiah(p.value)}</td></tr>`).join('')}
        </tbody></table>
      </details>
    </article>
  </section>
  <section class="card">
    <h2>Perbandingan dengan patokan nasional (BPS)</h2>
    <p class="card-sub">Porsi tiap kategori dari total belanja keluarga contoh vs porsi pengeluaran per kapita nasional (Susenas Maret 2026). Tanda "—" berarti BPS tidak mempublikasikan porsi yang sebanding untuk kelompok itu.</p>
    <div class="table-wrap"><table>
      <thead><tr><th>Kategori</th><th class="num">Jumlah (Nov 2026)</th><th class="num">Porsi keluarga</th><th class="num">Porsi BPS</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
    <p>Pengeluaran per kapita keluarga contoh: <strong>${rupiah(Math.round(m.expense / HOUSEHOLD.members))}</strong> per bulan — di atas rata-rata nasional Rp1.500.556 (Susenas 2024), wajar untuk rumah tangga 4 orang di Jakarta. <a href="#/sumber">Lihat sumber lengkap →</a></p>
  </section>`;
}

// ---------------- Sumber & Metode ----------------
export function sourcesView() {
  return `
  ${dateCheckStrip()}
  <header class="page-head"><h1>Sumber &amp; metode</h1><p class="lede">Situs ini memakai dua lapis data. Yang pertama contoh, yang kedua resmi — dan keduanya diberi label yang jelas supaya tidak tertukar.</p></header>
  <section class="card">
    <h2>1. Data contoh: Keluarga Wijaya</h2>
    <p>Rumah tangga fiktif beranggotakan 4 orang di Jakarta. Semua transaksi, anggaran, dan target tabungan adalah <strong>contoh yang realistis</strong>, dibuat untuk menunjukkan cara kerja situs ini — bukan data survei, bukan data siapa pun. Jumlah tiap bulan dijaga konsisten: total transaksi sama dengan ringkasan bulanannya (mis. November 2026: pemasukan Rp15.500.000, pengeluaran Rp10.940.000).</p>
    <p>Angka-angka contoh boleh diubah: tambah, ubah, atau hapus transaksi di halaman Transaksi, ubah anggaran di halaman Anggaran, dan tambah dana ke target di halaman Tabungan. Perubahan tersimpan di penyimpanan lokal peramban ini; tombol "Pulihkan data contoh" di halaman Transaksi mengembalikan angka awal.</p>
  </section>
  <section class="card">
    <h2>2. Data resmi: BPS (Badan Pusat Statistik)</h2>
    <p>Angka pembanding nasional berasal dari Survei Sosial Ekonomi Nasional (Susenas) yang diterbitkan BPS. Semua angka di bawah ini nyata dan dikutip dari publikasi BPS.</p>
    <div class="table-wrap"><table>
      <thead><tr><th>Angka</th><th class="num">Nilai</th><th>Sumber</th></tr></thead>
      <tbody>
        <tr><td>Pengeluaran per kapita/bulan, 2024</td><td class="num">Rp1.500.556</td><td>${esc(BPS.susenas2024.source)}</td></tr>
        <tr><td>Porsi makanan, 2024</td><td class="num">50,1% (Rp751.789)</td><td>${esc(BPS.susenas2024.source)}</td></tr>
        <tr><td>Porsi bukan makanan, 2024</td><td class="num">49,9% (Rp748.767)</td><td>${esc(BPS.susenas2024.source)}</td></tr>
        <tr><td>Pengeluaran per kapita/bulan, Maret 2026</td><td class="num">Rp1.657.281</td><td>${esc(BPS.susenasMar2026.source)}</td></tr>
        <tr><td>Porsi makanan, Maret 2026</td><td class="num">49,80% (Rp825.308)</td><td>${esc(BPS.susenasMar2026.source)}</td></tr>
        <tr><td>Perumahan &amp; fasilitas rumah tangga, Maret 2026</td><td class="num">Rp424.251 (25,6%)</td><td>${esc(BPS.susenasMar2026.source)}</td></tr>
        <tr><td>Makanan &amp; minuman jadi, Maret 2026</td><td class="num">Rp277.302 (16,7%)</td><td>${esc(BPS.susenasMar2026.source)}</td></tr>
        <tr><td>Rokok &amp; tembakau, Maret 2026</td><td class="num">Rp94.180 (5,7%)</td><td>${esc(BPS.susenasMar2026.source)}</td></tr>
        <tr><td>Garis kemiskinan, Maret 2025</td><td class="num">Rp609.160/kapita/bulan</td><td>${esc(BPS.povertyLineMar2025.source)}</td></tr>
        <tr><td>Porsi makanan DKI Jakarta, 2024</td><td class="num">39,66%</td><td>BPS, Susenas 2024 (dikutip dari publikasi daerah)</td></tr>
      </tbody>
    </table></div>
    <p>Tautan: <a href="https://www.bps.go.id/id/publication/2024/09/30/penduduk-indonesia.html">bps.go.id — publikasi BPS</a> (tautan luar; situs ini sendiri tidak memuat apa pun dari internet). Cari publikasi "Pengeluaran untuk Konsumsi Penduduk Indonesia" untuk angka lengkapnya.</p>
  </section>
  <section class="card">
    <h2>3. Metode &amp; batasan</h2>
    <ul class="methods">
      <li>Semua grafik digambar sebagai SVG dari angka di atas — tidak ada library grafik.</li>
      <li>Persentase dihitung dari angka yang ditampilkan; pembulatan bisa membuat jumlahnya 99,9% atau 100,1%.</li>
      <li>Situs ini bukan penasihat keuangan berlisensi. Tips hemat di Beranda adalah saran umum.</li>
      <li>Tidak ada data yang dikirim ke mana pun: situs ini statis, tanpa jaringan; perubahan tersimpan di penyimpanan lokal peramban ini dan tidak pernah meninggalkan perangkat.</li>
    </ul>
  </section>`;
}

export function notFoundView() {
  return `${dateCheckStrip()}<header class="page-head"><h1>Halaman tidak ditemukan</h1><p class="lede">Tautan itu tidak mengarah ke halaman mana pun di RuangKas. Coba salah satu halaman di navigasi atas.</p><p><a class="btn" href="#/">Kembali ke Beranda</a></p></header>`;
}
