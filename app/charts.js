// RuangKas v2 — pembuat grafik SVG tanpa library.
// Semua grafik digambar sebagai SVG murni dari angka di data.js, lengkap
// dengan tabel datanya (ditampilkan lewat <details> di tiap halaman).
// Ukuran default dipilih supaya grafik muat di kartu dasbor 1280×800
// tanpa membuat halaman meluber.

// Format angka rupiah tanpa desimal, mis. "Rp15.500.000".
export function rupiah(n) {
  return 'Rp' + Math.round(n).toLocaleString('id-ID');
}

// Format rupiah ringkas untuk label sumbu, mis. "15,5 jt".
export function rupiahShort(n) {
  if (n >= 1000000) return (n / 1000000).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + ' jt';
  if (n >= 1000) return Math.round(n / 1000) + ' rb';
  return String(Math.round(n));
}

function polar(cx, cy, r, deg) {
  const rad = ((deg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
}

// Donat: [{label, value, color}]. Tengahnya menampilkan total belanja
// bulan berjalan supaya grafik bisa dibaca tanpa legendanya.
export function donutChart(parts, size = 200) {
  const total = parts.reduce((s, p) => s + p.value, 0) || 1;
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 12;
  const inner = r * 0.64;
  let angle = 0;
  const slices = parts.map((p) => {
    const frac = p.value / total;
    const sweep = frac * 360;
    const [x1, y1] = polar(cx, cy, r, angle);
    const [x2, y2] = polar(cx, cy, r, angle + sweep);
    const [ix1, iy1] = polar(cx, cy, inner, angle + sweep);
    const [ix2, iy2] = polar(cx, cy, inner, angle);
    const large = sweep > 180 ? 1 : 0;
    const d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} L ${ix1.toFixed(1)} ${iy1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${ix2.toFixed(1)} ${iy2.toFixed(1)} Z`;
    angle += sweep;
    return `<path d="${d}" fill="${p.color}"><title>${p.label}: ${rupiah(p.value)} (${(frac * 100).toFixed(1)}%)</title></path>`;
  });
  return `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Diagram donat pengeluaran per kategori" class="chart-svg">${slices.join('')}<text x="${cx}" y="${cy - 2}" text-anchor="middle" class="donut-total">${rupiahShort(total)}</text><text x="${cx}" y="${cy + 18}" text-anchor="middle" class="donut-caption">total belanja</text></svg>`;
}

// Batang berkelompok: pemasukan vs pengeluaran per bulan.
// rows: [{label, income, expense}]. Bulan terakhir diberi label nilai
// di atas batangnya supaya tren terbaca tanpa tabel.
export function groupedBarChart(rows, width = 620, height = 240) {
  const padL = 52;
  const padB = 28;
  const padT = 22;
  const max = Math.max(...rows.map((r) => Math.max(r.income, r.expense))) * 1.08;
  const plotW = width - padL - 12;
  const plotH = height - padT - padB;
  const slot = plotW / rows.length;
  const barW = Math.min(30, slot * 0.3);
  const y = (v) => padT + plotH - (v / max) * plotH;
  const grid = [0.25, 0.5, 0.75, 1].map((f) => {
    const gy = padT + plotH * (1 - f);
    return `<line x1="${padL}" y1="${gy.toFixed(1)}" x2="${width - 12}" y2="${gy.toFixed(1)}" class="grid-line"/><text x="${padL - 8}" y="${(gy + 4).toFixed(1)}" text-anchor="end" class="axis-label">${rupiahShort(max * f)}</text>`;
  });
  const bars = rows.map((r, i) => {
    const cx = padL + slot * i + slot / 2;
    const last = i === rows.length - 1;
    const valueTags = last
      ? `<text x="${(cx - barW / 2 - 3).toFixed(1)}" y="${(y(r.income) - 5).toFixed(1)}" text-anchor="middle" class="value-label">${rupiahShort(r.income)}</text><text x="${(cx + barW / 2 + 3).toFixed(1)}" y="${(y(r.expense) - 5).toFixed(1)}" text-anchor="middle" class="value-label">${rupiahShort(r.expense)}</text>`
      : '';
    return `<rect x="${(cx - barW - 3).toFixed(1)}" y="${y(r.income).toFixed(1)}" width="${barW}" height="${(padT + plotH - y(r.income)).toFixed(1)}" rx="3" fill="#16a34a"><title>${r.label} pemasukan: ${rupiah(r.income)}</title></rect><rect x="${(cx + 3).toFixed(1)}" y="${y(r.expense).toFixed(1)}" width="${barW}" height="${(padT + plotH - y(r.expense)).toFixed(1)}" rx="3" fill="#dc2626"><title>${r.label} pengeluaran: ${rupiah(r.expense)}</title></rect>${valueTags}<text x="${cx.toFixed(1)}" y="${height - 8}" text-anchor="middle" class="axis-label">${r.label}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik batang pemasukan dan pengeluaran enam bulan terakhir" class="chart-svg">${grid.join('')}${bars.join('')}</svg>`;
}

// Batang horizontal per kategori (dipakai di Laporan).
// rows: [{label, value, color}]
export function barChart(rows, width = 620, height = 280) {
  const padL = 150;
  const padB = 8;
  const padT = 8;
  const max = Math.max(...rows.map((r) => r.value)) * 1.08;
  const rowH = (height - padT - padB) / rows.length;
  const barH = Math.min(20, rowH * 0.55);
  const bars = rows.map((r, i) => {
    const y = padT + rowH * i + (rowH - barH) / 2;
    const w = (r.value / max) * (width - padL - 90);
    return `<text x="${padL - 10}" y="${(y + barH / 2 + 4).toFixed(1)}" text-anchor="end" class="axis-label">${r.label}</text><rect x="${padL}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${barH}" rx="4" fill="${r.color}"><title>${r.label}: ${rupiah(r.value)}</title></rect><text x="${(padL + w + 8).toFixed(1)}" y="${(y + barH / 2 + 4).toFixed(1)}" class="axis-label">${rupiahShort(r.value)}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik batang pengeluaran per kategori" class="chart-svg">${bars.join('')}</svg>`;
}

// Meter 50/30/20: satu batang bertumpuk tiga segmen (kebutuhan,
// keinginan, tabungan) dengan persen ditulis di dalam tiap segmen.
// segments: [{label, pct, color}]
export function ruleMeter(segments, width = 620, height = 44) {
  const barY = 8;
  const barH = 24;
  let x = 0;
  const rects = segments.map((s) => {
    const w = (s.pct / 100) * width;
    const el = `<rect x="${x.toFixed(1)}" y="${barY}" width="${Math.max(w - 2, 0).toFixed(1)}" height="${barH}" rx="5" fill="${s.color}"><title>${s.label}: ${s.pct}%</title></rect><text x="${(x + w / 2).toFixed(1)}" y="${barY + 16}" text-anchor="middle" class="meter-pct">${s.pct}%</text>`;
    x += w;
    return el;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Pembagian pemasukan menurut aturan 50 30 20" class="chart-svg">${rects.join('')}</svg>`;
}

// Cincin kecil untuk satu target tabungan: persen di tengah, warna
// target sebagai busur. Dipakai di kartu ringkas Beranda dan Tabungan.
export function goalRing(pct, color, size = 64) {
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 6;
  const circ = 2 * Math.PI * r;
  const filled = (Math.min(pct, 100) / 100) * circ;
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="${pct}% tercapai" class="ring-svg"><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#efe9dc" stroke-width="8"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${filled.toFixed(1)} ${circ.toFixed(1)}" transform="rotate(-90 ${cx} ${cy})"/><text x="${cx}" y="${cy + 4}" text-anchor="middle" class="ring-pct">${pct}%</text></svg>`;
}
