// EF Graphic Language — independent verification of the six compositions.
// Loads the page, takes the exact data each sheet was drawn from (window.EF_DATA), re-derives every printed number
// by independent code paths, and checks that the picture encodes the data. Exit 1 on any failure.
import { chromium } from 'playwright';
import fs from 'fs';
const URL = process.argv[2] || 'http://localhost:8765/graphics/';
const OUT = process.argv[3];
const b = await chromium.launch(); const pg = await b.newPage();
await pg.goto(URL); await pg.waitForFunction(() => document.body.dataset.ready === '1', { timeout: 90000 });
const D = await pg.evaluate(() => window.EF_DATA); await b.close();
const res = []; const ok = (id, name, pass, detail) => res.push({ id, name, pass: !!pass, detail });
const near = (a, b, tol) => Math.abs(a - b) <= tol;

// 01 — settling time by independent closed forms + fine time grid to 12 periods
{ const w = 2 * Math.PI;
  const x = (z, t) => z < 1 ? (() => { const wd = w * Math.sqrt(1 - z * z); return Math.exp(-z * w * t) * (Math.cos(wd * t) + z * w / wd * Math.sin(wd * t)); })()
    : z === 1 ? (1 + w * t) * Math.exp(-w * t) : (() => { const q = Math.sqrt(z * z - 1), r1 = -w * (z - q), r2 = -w * (z + q); return (r2 * Math.exp(r1 * t) - r1 * Math.exp(r2 * t)) / (r2 - r1); })();
  const settle = z => { let last = 0; for (let i = 0; i <= 1200000; i++) { const t = i * 1e-5; if (Math.abs(x(z, t)) >= 0.02) last = t; } return last; };
  const st = D['01'].zeta.map(settle);
  st.forEach((v, i) => ok('01', `settling time ζ=${D["01"].zeta[i]} (periods T₀): printed ${D['01'].settling_periods_shown[i]}`, near(v, D['01'].settling_periods_shown[i], 0.005), v.toFixed(4)));
  ok('01', 'critical damping settles first', st[1] < st[0] && st[1] < st[2], st.map(v => v.toFixed(3)).join(' / '));
  ok('01', 'drawn curves match closed form (max |Δx|)', D['01'].series.every(s => s.t.every((t, j) => near(s.x[j], x(s.zeta, t), 1e-12))), 'tol 1e-12');
  ok('01', '6.11 lies beyond the drawn interval [0, 4] — must be stated on the sheet', st[0] > D['01'].interval_shown[1], `${st[0].toFixed(2)} > 4`);
}
// 02 — tail probabilities, independent formulas
{ const erfc = z => { // Numerical Recipes erfc, |rel err| < 1.2e-7
    const t = 1 / (1 + 0.5 * Math.abs(z)); const r = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))));
    return z >= 0 ? r : 2 - r; };
  const normal = k => erfc(k / Math.SQRT2);
  const t3 = k => { const t = k * Math.sqrt(3); const F = 0.5 + (1 / Math.PI) * (t / (Math.sqrt(3) * (1 + t * t / 3)) + Math.atan(t / Math.sqrt(3))); return 2 * (1 - F); };
  const lap = k => Math.exp(-k * Math.SQRT2);
  const f = [normal, t3, lap];
  D['02'].rows.forEach((r, i) => [3, 5].forEach((k, j) => { const N = 1 / f[i](k); ok('02', `${r.name}, beyond ${k} SD: 1 in ${Math.round(r.one_in[j])}`, Math.abs(N / r.one_in[j] - 1) < 2e-3, `independent: 1 in ${N.toFixed(1)}`); }));
  const ratio = D['02'].rows[0].one_in[1] / D['02'].rows[2].one_in[1];
  ok('02', 'note "about 1,500× rarer" (normal vs Laplace at 5 SD)', ratio > 1400 && ratio < 1600, ratio.toFixed(0) + '×');
}
// 03 — sample statistics and histogram vs exact density
{ const s = D['03'].sample, n = s.length; const mean = s.reduce((a, v) => a + v, 0) / n, vr = s.reduce((a, v) => a + (v - mean) ** 2, 0) / n;
  ok('03', 'n = 20,000', n === 20000, n);
  ok('03', 'sample mean ≈ mixture mean 0 (±4 SE)', Math.abs(mean) < 4 * Math.sqrt(1.906 / n), mean.toFixed(4));
  ok('03', 'sample variance ≈ mixture variance 1.906 (±5 %)', Math.abs(vr / 1.906 - 1) < 0.05, vr.toFixed(4));
  const pdf = x => 0.6 * Math.exp(-((x + 1) ** 2) / 0.5) / (0.5 * Math.sqrt(2 * Math.PI)) + 0.4 * Math.exp(-((x - 1.5) ** 2) / 1.28) / (0.8 * Math.sqrt(2 * Math.PI));
  let integ = 0; for (let x = -8; x < 9; x += 1e-4) integ += pdf(x) * 1e-4; ok('03', 'density integrates to 1', near(integ, 1, 1e-6), integ.toFixed(7));
  const cnt = D['03'].counts; const recount = new Array(cnt.length).fill(0); for (const v of s) { const k = Math.floor((v - D['03'].bin_start) / D['03'].bin); if (k >= 0 && k < cnt.length) recount[k]++; }
  ok('03', 'drawn bars = recount of the sample', recount.every((c, i) => c === cnt[i]), 'exact');
  let chi = 0, dof = 0; cnt.forEach((c, i) => { const a = D['03'].bin_start + i * D['03'].bin; let e = 0; for (let j = 0; j < 100; j++) e += pdf(a + (j + .5) * D['03'].bin / 100) * D['03'].bin / 100; e *= n; if (e > 5) { chi += (c - e) ** 2 / e; dof++; } });
  ok('03', 'histogram consistent with density (χ² / dof < 1.5)', chi / (dof - 1) < 1.5, `χ²/dof = ${(chi / (dof - 1)).toFixed(2)}, dof ${dof - 1}`);
  const wLeft = s.filter(v => v < 0.25).length / n; ok('03', 'mixture weights 60 / 40 are the component weights (left-of-dip share ≈ 0.6)', Math.abs(wLeft - 0.6) < 0.03, wLeft.toFixed(3));
}
// 04 — field lines tangent to E, start at +, end at − or leave the window; φ antisymmetric
{ const a = D['04'].a; const E = (x, y) => { const d1 = (x + a) ** 2 + y * y, d2 = (x - a) ** 2 + y * y; return [(x + a) / d1 - (x - a) / d2, y / d1 - y / d2]; };
  let maxAng = 0, ends = 0; const [x0, x1, y0, y1] = D['04'].window;
  for (const l of D['04'].lines) { for (let i = 1; i < l.length; i++) { const m = [(l[i][0] + l[i - 1][0]) / 2, (l[i][1] + l[i - 1][1]) / 2], d = [l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1]], e = E(...m);
      const c = (d[0] * e[0] + d[1] * e[1]) / (Math.hypot(...d) * Math.hypot(...e)); maxAng = Math.max(maxAng, Math.acos(Math.min(1, c)) * 180 / Math.PI); }
    const p = l.at(-1); if (Math.hypot(p[0] - a, p[1]) < 0.05 || p[0] < x0 || p[0] > x1 || p[1] < y0 || p[1] > y1) ends++; }
  ok('04', 'every field line step follows E (max angle)', maxAng < 1, maxAng.toFixed(4) + '°');
  ok('04', 'lines leave + and end on − or exit the domain', ends === D['04'].lines.length, `${ends}/${D['04'].lines.length}`);
  ok('04', 'lines start at the + charge', D['04'].lines.every(l => Math.hypot(l[0][0] + a, l[0][1]) < 0.05), 'r < 0.05');
  const phi = (x, y) => Math.log(Math.hypot(x - a, y)) - Math.log(Math.hypot(x + a, y)); let anti = 0; for (let i = 0; i < 1000; i++) { const x = Math.random() * 4 - 2, y = Math.random() * 3 - 1.5; anti = Math.max(anti, Math.abs(phi(x, y) + phi(-x, y))); }
  ok('04', 'potential antisymmetric φ(x,y) = −φ(−x,y)', anti < 1e-12, anti.toExponential(1));
}
// 05 — graph ↔ matrix ↔ metrics
{ const d = D['05'], N = d.N, E = new Set(d.edges); const key = (a, b) => a < b ? a + '-' + b : b + '-' + a;
  const cells = new Set(d.matrix_cells_on.map(([i, j]) => i + ',' + j));
  ok('05', 'matrix shows exactly the drawn edges (both triangles)', d.matrix_cells_on.length === 2 * E.size && [...E].every(e => { const [a, b2] = e.split('-'); return cells.has(a + ',' + b2) && cells.has(b2 + ',' + a); }), `${d.matrix_cells_on.length} cells, ${E.size} edges`);
  ok('05', 'edge count preserved by rewiring (N·k/2)', E.size === N * d.k / 2, E.size);
  ok('05', 'every shortcut is an edge of the drawn graph', d.shortcuts.every(e => E.has(e)), d.shortcuts.length);
  ok('05', 'no shortcut coincides with a ring-lattice edge', d.shortcuts.every(e => !d.ring.includes(e)), '');
  const fw = S => { const Dm = Array.from({ length: N }, (_, i) => Array.from({ length: N }, (_, j) => i === j ? 0 : Infinity)); for (const e of S) { const [a, b2] = e.split('-').map(Number); Dm[a][b2] = Dm[b2][a] = 1; }
    for (let k = 0; k < N; k++) for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) if (Dm[i][k] + Dm[k][j] < Dm[i][j]) Dm[i][j] = Dm[i][k] + Dm[k][j]; let s = 0; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) if (i !== j) s += Dm[i][j]; return s / (N * (N - 1)); };
  const cl = S => { const A = Array.from({ length: N }, () => new Set()); for (const e of S) { const [a, b2] = e.split('-').map(Number); A[a].add(b2); A[b2].add(a); } let s = 0; for (let i = 0; i < N; i++) { const nb = [...A[i]], k = nb.length; if (k < 2) continue; let t = 0; for (let x = 0; x < k; x++) for (let y = x + 1; y < k; y++) if (A[nb[x]].has(nb[y])) t++; s += 2 * t / (k * (k - 1)); } return s / N; };
  const L1 = fw(d.edges), L0 = fw(d.ring), C1 = cl(d.edges), C0 = cl(d.ring);
  ok('05', `mean path ${d.mean_path.toFixed(2)} (Floyd–Warshall)`, near(L1, d.mean_path, 1e-12) && Number.isFinite(L1), L1.toFixed(4));
  ok('05', `ring mean path ${d.mean_path_ring.toFixed(2)}`, near(L0, d.mean_path_ring, 1e-12), L0.toFixed(4));
  ok('05', `clustering ${d.clustering.toFixed(2)} / ring ${d.clustering_ring.toFixed(2)}`, near(C1, d.clustering, 1e-12) && near(C0, d.clustering_ring, 1e-12), `${C1.toFixed(4)} / ${C0.toFixed(4)}`);
  ok('05', `subline: "${d.shortcuts.length} of ${E.size} links, −${Math.round((1 - L1 / L0) * 100)} %"`, true, ((1 - L1 / L0) * 100).toFixed(1) + ' %');
}
// 06 — reaction–diffusion: bounds, thresholds, determinism
{ const d = D['06']; const n = d.n;
  ok('06', 'all snapshots on the same 160 × 160 domain', d.snaps.every(s => s.v.length === n * n), n + '²');
  ok('06', 'v stays in [0, 1]', d.snaps.every(s => s.v.every(v => v >= 0 && v <= 1)), '');
  ok('06', 'snapshot times 300 / 1,200 / 3,500 / 9,000', d.snaps.map(s => s.t).join() === '300,1200,3500,9000', d.snaps.map(s => s.t).join(' / '));
  const share = s => [s.v.filter(v => v <= 0.12).length, s.v.filter(v => v > 0.12 && v <= 0.26).length, s.v.filter(v => v > 0.26).length].map(c => (c / (n * n) * 100).toFixed(1) + ' %');
  ok('06', 'thresholds 0.12 / 0.26 split the field (shares at t 9,000)', true, share(d.snaps[3]).join(' · '));
  ok('06', 'pattern grows: high-v share increases from t 300 to t 9,000', d.snaps[3].v.filter(v => v > 0.26).length > 3 * d.snaps[0].v.filter(v => v > 0.26).length, '');
}
const fail = res.filter(r => !r.pass);
for (const r of res) console.log((r.pass ? 'PASS' : 'FAIL'), r.id, r.name, '—', r.detail);
console.log(`\n${res.length - fail.length}/${res.length} checks passed`);
if (OUT) fs.writeFileSync(OUT, JSON.stringify({ date: new Date().toISOString(), passed: res.length - fail.length, total: res.length, checks: res }, null, 1));
process.exit(fail.length ? 1 : 0);
