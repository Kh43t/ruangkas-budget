// RuangKas v2 — program penyerahan entri (Node 22, pustaka standar saja).
//
// Situsnya ada di app/ (file statis, tanpa build step) dan tangkapan
// layarnya di screenshots/. Program ini menyalin keduanya ke direktori
// keluaran dan menulis dossier.json di sana dengan pustaka vendored
// make.fun, persis seperti yang diharapkan pemeriksa gate.
//
// Di luar kontainer grader, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// vendor/makefun-frontend.ts harus dibiarkan apa adanya: pemeriksa
// membangun ulang dossier.json dengan salinannya sendiri dan membandingkan
// byte demi byte.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const shotsDir = join(here, 'screenshots');

// Batas pemeriksa (reference/gate.json): hanya text_max_bytes yang
// membentuk byte dossier; batas lain menolak entri yang memang akan
// ditolak pemeriksa (lebih dari 4 screenshot atau satu di atas 256 KiB;
// lebih dari 993 berkas/direktori di app/ atau 16 MiB berkas app/).
// Set tangkapan layar v2 (4 berkas): 1-dashboard, 2-anggaran,
// 3-laporan, 4-transaksi-phone — semuanya render asli situs ini.
const dossierLimits = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(shotsDir)) {
  cpSync(shotsDir, join(out, 'screenshots'), { recursive: true });
}

writeFileSync(join(out, 'dossier.json'), buildDossier(out, dossierLimits));
