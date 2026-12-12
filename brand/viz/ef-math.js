// EF Brand System · scientific visualization · computations.
// Every figure in the gallery is computed here from stated equations, in the reader's browser.
// Nothing is drawn by hand. Simulated data use a fixed seed and say so on the figure.

export const SEED = 20261212;
export function rng(seed = SEED) { // mulberry32
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export function gauss(r) { let u = 0; while (u === 0) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r()); }
export const linspace = (a, b, n) => Array.from({ length: n }, (_, i) => a + (b - a) * i / (n - 1));

// 1. Damped harmonic oscillator x'' + 2ζω x' + ω² x = 0, x(0)=1, x'(0)=0. Exact solutions.
export function oscillator(zeta, w = 2 * Math.PI, T = 4, n = 801) {
  const t = linspace(0, T, n);
  let f;
  if (zeta < 1) { const wd = w * Math.sqrt(1 - zeta * zeta); f = s => Math.exp(-zeta * w * s) * (Math.cos(wd * s) + zeta * w / wd * Math.sin(wd * s)); }
  else if (zeta === 1) f = s => (1 + w * s) * Math.exp(-w * s);
  else { const q = Math.sqrt(zeta * zeta - 1), r1 = -w * (zeta - q), r2 = -w * (zeta + q); f = s => (r2 * Math.exp(r1 * s) - r1 * Math.exp(r2 * s)) / (r2 - r1); }
  return t.map(s => [s, f(s)]);
}

// 2. Electric dipole in the plane (2-D form, potential ∝ ln r). Charges ±1 at (∓a, 0).
export function dipole({ a = 0.6, nx = 220, ny = 140, x0 = -2.2, x1 = 2.2, y0 = -1.4, y1 = 1.4 } = {}) {
  const phi = (x, y) => Math.log(Math.hypot(x - a, y)) - Math.log(Math.hypot(x + a, y)); // + charge at (−a,0)
  const E = (x, y) => { const d1 = (x + a) ** 2 + y * y, d2 = (x - a) ** 2 + y * y; return [(x + a) / d1 - (x - a) / d2, y / d1 - y / d2]; };
  const grid = new Float64Array(nx * ny);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) grid[j * nx + i] = phi(x0 + (x1 - x0) * (i + .5) / nx, y1 - (y1 - y0) * (j + .5) / ny);
  const lines = [];
  for (let k = 0; k < 16; k++) { // field lines from the positive charge, RK4 on the unit field direction
    const th = (k + .5) / 16 * 2 * Math.PI; let p = [-a + 0.04 * Math.cos(th), 0.04 * Math.sin(th)]; const pts = [p];
    const dir = q => { const e = E(...q); const m = Math.hypot(...e) || 1; return [e[0] / m, e[1] / m]; };
    for (let s = 0; s < 900; s++) {
      const h = 0.01, k1 = dir(p), k2 = dir([p[0] + h / 2 * k1[0], p[1] + h / 2 * k1[1]]), k3 = dir([p[0] + h / 2 * k2[0], p[1] + h / 2 * k2[1]]), k4 = dir([p[0] + h * k3[0], p[1] + h * k3[1]]);
      p = [p[0] + h / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]), p[1] + h / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1])]; pts.push(p);
      if (Math.hypot(p[0] - a, p[1]) < 0.04 || p[0] < x0 || p[0] > x1 || p[1] < y0 || p[1] > y1) break;
    }
    lines.push(pts);
  }
  return { grid, nx, ny, x0, x1, y0, y1, a, phi, lines };
}
// marching squares: iso-lines of a scalar grid (row 0 = top)
export function contours(grid, nx, ny, level) {
  const segs = []; const v = (i, j) => grid[j * nx + i];
  const lerp = (a, b, va, vb) => a + (b - a) * (level - va) / (vb - va);
  for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const a = v(i, j), b = v(i + 1, j), c = v(i + 1, j + 1), d = v(i, j + 1);
    const e = []; // edges: top (a-b), right (b-c), bottom (d-c), left (a-d)
    if ((a < level) !== (b < level)) e.push([lerp(i, i + 1, a, b), j]);
    if ((b < level) !== (c < level)) e.push([i + 1, lerp(j, j + 1, b, c)]);
    if ((d < level) !== (c < level)) e.push([lerp(i, i + 1, d, c), j + 1]);
    if ((a < level) !== (d < level)) e.push([i, lerp(j, j + 1, a, d)]);
    if (e.length === 2) segs.push(e); else if (e.length === 4) { segs.push([e[0], e[1]]); segs.push([e[2], e[3]]); }
  }
  return segs;
}

// 3. Distributions, all with unit variance.
export const pdf = {
  normal: x => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI),
  laplace: x => { const b = 1 / Math.SQRT2; return Math.exp(-Math.abs(x) / b) / (2 * b); },
  // Student t, ν = 3, scaled to unit variance (variance of t3 is 3): density of X = T/√3
  t3: x => { const nu = 3, s = Math.sqrt(3), u = x * s; const c = 2 / (Math.PI * Math.sqrt(3)); return s * c * Math.pow(1 + u * u / nu, -(nu + 1) / 2); },
};
export function mixtureSample(n = 20000, seed = SEED) {
  const r = rng(seed); const xs = new Float64Array(n);
  for (let i = 0; i < n; i++) xs[i] = r() < 0.6 ? -1 + 0.5 * gauss(r) : 1.5 + 0.8 * gauss(r);
  return xs;
}
export const mixturePdf = x => 0.6 * Math.exp(-((x + 1) ** 2) / (2 * 0.25)) / (0.5 * Math.sqrt(2 * Math.PI)) + 0.4 * Math.exp(-((x - 1.5) ** 2) / (2 * 0.64)) / (0.8 * Math.sqrt(2 * Math.PI));

// 4. Lotka–Volterra: x' = αx − βxy, y' = δxy − γy. RK4; the conserved V is reported as a check.
export const LV = { alpha: 1, beta: 0.5, delta: 0.2, gamma: 0.6 };
export function lotka(x, y, T = 30, dt = 0.005) {
  const { alpha, beta, delta, gamma } = LV; const f = (x, y) => [alpha * x - beta * x * y, delta * x * y - gamma * y];
  const V = (x, y) => delta * x - gamma * Math.log(x) + beta * y - alpha * Math.log(y);
  const out = [[0, x, y]]; const V0 = V(x, y); let drift = 0;
  for (let i = 1, t = 0; t < T; i++) {
    const k1 = f(x, y), k2 = f(x + dt / 2 * k1[0], y + dt / 2 * k1[1]), k3 = f(x + dt / 2 * k2[0], y + dt / 2 * k2[1]), k4 = f(x + dt * k3[0], y + dt * k3[1]);
    x += dt / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]); y += dt / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]); t += dt;
    if (i % 4 === 0) out.push([t, x, y]); drift = Math.max(drift, Math.abs(V(x, y) - V0) / Math.abs(V0));
  }
  return { pts: out, drift };
}

// 5. Gray–Scott reaction–diffusion on a periodic grid (explicit Euler, 5-point Laplacian, dt = 1).
export function grayScott({ n = 160, F = 0.035, k = 0.060, Du = 0.16, Dv = 0.08, snaps = [400, 2000, 8000], seed = SEED } = {}) {
  let U = new Float32Array(n * n).fill(1), V = new Float32Array(n * n), U2 = new Float32Array(n * n), V2 = new Float32Array(n * n);
  const r = rng(seed);
  for (let s = 0; s < 6; s++) { // six seeded squares of v = 0.25
    const cx = 20 + Math.floor(r() * (n - 40)), cy = 20 + Math.floor(r() * (n - 40));
    for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) { const p = (cy + j) * n + cx + i; U[p] = 0.5; V[p] = 0.25 + 0.02 * (r() - .5); }
  }
  const out = []; const last = snaps[snaps.length - 1];
  for (let t = 1; t <= last; t++) {
    for (let y = 0; y < n; y++) { const ym = ((y - 1 + n) % n) * n, yp = ((y + 1) % n) * n, yo = y * n;
      for (let x = 0; x < n; x++) { const xm = (x - 1 + n) % n, xp = (x + 1) % n, p = yo + x, u = U[p], v = V[p];
        const lu = U[yo + xm] + U[yo + xp] + U[ym + x] + U[yp + x] - 4 * u, lv = V[yo + xm] + V[yo + xp] + V[ym + x] + V[yp + x] - 4 * v, uvv = u * v * v;
        U2[p] = u + Du * lu - uvv + F * (1 - u); V2[p] = v + Dv * lv + uvv - (F + k) * v; } }
    [U, U2] = [U2, U]; [V, V2] = [V2, V];
    if (snaps.includes(t)) out.push({ t, v: V.slice() });
  }
  return { n, F, k, Du, Dv, out };
}

// 6. Logistic map x → r x (1 − x): attractor and Lyapunov exponent.
export function logistic({ r0 = 2.8, r1 = 4, nr = 1100, transient = 1000, keep = 240 } = {}) {
  const pts = [], lyap = [];
  for (let i = 0; i < nr; i++) {
    const r = r0 + (r1 - r0) * i / (nr - 1); let x = 0.5, L = 0;
    for (let k = 0; k < transient; k++) x = r * x * (1 - x);
    for (let k = 0; k < keep * 4; k++) { x = r * x * (1 - x); L += Math.log(Math.abs(r * (1 - 2 * x)) || 1e-12); if (k < keep) pts.push(r, x); }
    lyap.push([r, L / (keep * 4)]);
  }
  return { pts: Float64Array.from(pts), lyap, r0, r1 };
}

// 7. Kuramoto model, mean-field form: θ_i' = ω_i + K r sin(ψ − θ_i), ω ~ N(0, 1).
export function kuramoto({ N = 500, Ks = linspace(0, 4, 33), dt = 0.05, steps = 1600, avg = 600, seed = SEED } = {}) {
  const r = rng(seed); const w = Float64Array.from({ length: N }, () => gauss(r)); const th0 = Float64Array.from({ length: N }, () => 2 * Math.PI * r());
  const res = [];
  for (const K of Ks) {
    const th = th0.slice(); let acc = 0;
    for (let s = 0; s < steps; s++) {
      let C = 0, S = 0; for (let i = 0; i < N; i++) { C += Math.cos(th[i]); S += Math.sin(th[i]); }
      C /= N; S /= N; const R = Math.hypot(C, S), psi = Math.atan2(S, C);
      for (let i = 0; i < N; i++) th[i] += dt * (w[i] + K * R * Math.sin(psi - th[i]));
      if (s >= steps - avg) acc += R;
    }
    res.push([K, acc / avg]);
  }
  return { res, N, Kc: 2 / (Math.PI * (1 / Math.sqrt(2 * Math.PI))) };
}
