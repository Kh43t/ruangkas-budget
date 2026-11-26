// RuangKas — pembuat grafik SVG tanpa library.
// Semua grafik digambar sebagai SVG murni dari angka di data.js, lengkap
// dengan tabel datanya (ditampilkan lewat <details> di tiap halaman).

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

// Donat: [{label, value, color}]. Mengembalikan string SVG.
export function donutChart(parts, size = 220) {
  const total = parts.reduce((s, p) => s + p.value, 0) || 1;
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const inner = r * 0.62;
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
  return `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Diagram donat pengeluaran per kategori" class="chart-svg">${slices.join('')}<text x="${cx}" y="${cy - 4}" text-anchor="middle" class="donut-total">${rupiah(total)}</text><text x="${cx}" y="${cy + 18}" text-anchor="middle" class="donut-caption">total belanja</text></svg>`;
}

// Batang berkelompok: pemasukan vs pengeluaran per bulan.
// rows: [{label, income, expense}]
export function groupedBarChart(rows, width = 640, height = 260) {
  const padL = 58;
  const padB = 30;
  const padT = 12;
  const max = Math.max(...rows.map((r) => Math.max(r.income, r.expense))) * 1.08;
  const plotW = width - padL - 12;
  const plotH = height - padT - padB;
  const slot = plotW / rows.length;
  const barW = Math.min(34, slot * 0.32);
  const y = (v) => padT + plotH - (v / max) * plotH;
  const grid = [0.25, 0.5, 0.75, 1].map((f) => {
    const gy = padT + plotH * (1 - f);
    return `<line x1="${padL}" y1="${gy.toFixed(1)}" x2="${width - 12}" y2="${gy.toFixed(1)}" class="grid-line"/><text x="${padL - 8}" y="${(gy + 4).toFixed(1)}" text-anchor="end" class="axis-label">${rupiahShort(max * f)}</text>`;
  });
  const bars = rows.map((r, i) => {
    const cx = padL + slot * i + slot / 2;
    return `<rect x="${(cx - barW - 3).toFixed(1)}" y="${y(r.income).toFixed(1)}" width="${barW}" height="${(padT + plotH - y(r.income)).toFixed(1)}" rx="3" fill="#16a34a"><title>${r.label} pemasukan: ${rupiah(r.income)}</title></rect><rect x="${(cx + 3).toFixed(1)}" y="${y(r.expense).toFixed(1)}" width="${barW}" height="${(padT + plotH - y(r.expense)).toFixed(1)}" rx="3" fill="#dc2626"><title>${r.label} pengeluaran: ${rupiah(r.expense)}</title></rect><text x="${cx.toFixed(1)}" y="${height - 10}" text-anchor="middle" class="axis-label">${r.label}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik batang pemasukan dan pengeluaran enam bulan terakhir" class="chart-svg">${grid.join('')}${bars.join('')}</svg>`;
}

// Batang tunggal per kategori dengan garis anggaran (dipakai di Laporan).
// rows: [{label, value, color}]
export function barChart(rows, width = 640, height = 300) {
  const padL = 150;
  const padB = 8;
  const padT = 8;
  const max = Math.max(...rows.map((r) => r.value)) * 1.08;
  const rowH = (height - padT - padB) / rows.length;
  const barH = Math.min(22, rowH * 0.55);
  const bars = rows.map((r, i) => {
    const y = padT + rowH * i + (rowH - barH) / 2;
    const w = (r.value / max) * (width - padL - 90);
    return `<text x="${padL - 10}" y="${(y + barH / 2 + 4).toFixed(1)}" text-anchor="end" class="axis-label">${r.label}</text><rect x="${padL}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${barH}" rx="4" fill="${r.color}"><title>${r.label}: ${rupiah(r.value)}</title></rect><text x="${(padL + w + 8).toFixed(1)}" y="${(y + barH / 2 + 4).toFixed(1)}" class="axis-label">${rupiahShort(r.value)}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik batang pengeluaran per kategori" class="chart-svg">${bars.join('')}</svg>`;
}
