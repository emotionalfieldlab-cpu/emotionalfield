// EF Brand System · scientific visualization grammar · renderer.
// One figure = statement title + one-line method + plot + provenance tag. SVG for marks and type, canvas for dense rasters.
import * as M from './ef-math.js';

// ---------- data palette (validated: dataviz validate_palette.js, adjacent pairs, see viz/README.md) ----------
export const PAL = {
  dark: { surface: '#111111', ink: '#F5F3EF', ink2: '#B8B5AD', ink3: '#8B8880', grid: 'rgba(245,243,239,.08)', axis: 'rgba(245,243,239,.28)', accent: '#B8D4F0',
    cat: ['#3B91DC', '#E25D06', '#029FA6', '#8FAD06', '#D55B90', '#A488F7'] },
  paper: { surface: '#F5F3EF', ink: '#111111', ink2: '#5E5B55', ink3: '#6B6862', grid: 'rgba(17,17,17,.08)', axis: 'rgba(17,17,17,.35)', accent: '#2E5E8E',
    cat: ['#035590', '#883500', '#0A9298', '#911756', '#667C03', '#5A39A0'] },
};
export const CAT_NAMES = ['blue', 'orange', 'cyan', 'pink', 'lime', 'violet'];
// sequential: one hue (EF Blue, h 248), OKLCH lightness ramp. Diverging: blue ↔ orange through a neutral.
const okl = (L, C, H) => { const a = C * Math.cos(H * Math.PI / 180), b = C * Math.sin(H * Math.PI / 180); const l = (L + .3963377774 * a + .2158037573 * b) ** 3, m = (L - .1055613458 * a - .0638541728 * b) ** 3, s = (L - .0894841775 * a - 1.291485548 * b) ** 3; return [4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s, -.0041960863 * l - .7034186147 * m + 1.707614701 * s].map(v => Math.round(255 * Math.min(1, Math.max(0, v <= .0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - .055)))); };
export function seq(t, mode) { t = Math.min(1, Math.max(0, t)); return mode === 'dark' ? okl(0.19 + 0.74 * t, 0.012 + 0.1 * Math.sin(Math.PI * Math.min(t, .85) / 1.7), 248) : okl(0.96 - 0.62 * t, 0.012 + 0.1 * Math.sin(Math.PI * Math.min(t, .85) / 1.7), 248); }
export function div(t, mode) { // t in [-1, 1]
  t = Math.min(1, Math.max(-1, t)); const a = Math.abs(t) ** 0.8; const H = t < 0 ? 248 : 48;
  return mode === 'dark' ? okl(0.24 + 0.56 * a, 0.16 * a, H) : okl(0.95 - 0.45 * a, 0.16 * a, H);
}

// ---------- primitives ----------
const NS = 'http://www.w3.org/2000/svg';
const f = (v, d = 2) => (+v).toFixed(d);
export function scale(d0, d1, r0, r1) { const s = v => r0 + (v - d0) / (d1 - d0) * (r1 - r0); s.inv = p => d0 + (p - r0) / (r1 - r0) * (d1 - d0); s.d = [d0, d1]; s.r = [r0, r1]; return s; }
function ticks(a, b, n = 5) { const step0 = (b - a) / n, p = 10 ** Math.floor(Math.log10(step0)), e = step0 / p, step = (e >= 5 ? 5 : e >= 2 ? 2 : 1) * p; const out = []; for (let v = Math.ceil(a / step) * step; v <= b + 1e-9; v += step) out.push(+v.toFixed(10)); return out; }
const fmt = v => Math.abs(v) >= 1000 ? v.toLocaleString('en') : (Math.round(v * 1000) / 1000).toString().replace('-', '−');

export class Plot {
  constructor(host, { w = 960, h = 520, m = { t: 24, r: 120, b: 56, l: 64 }, x, y, mode, xlabel = '', ylabel = '', xt, yt, grid = true, raster = false }) {
    Object.assign(this, { host, w, h, m, mode, P: PAL[mode] });
    this.x = scale(x[0], x[1], m.l, w - m.r); this.y = scale(y[0], y[1], h - m.b, m.t);
    host.classList.add('plot'); host.innerHTML = '';
    if (raster) { this.cv = document.createElement('canvas'); host.append(this.cv); }
    this.svg = document.createElementNS(NS, 'svg'); this.svg.setAttribute('viewBox', `0 0 ${w} ${h}`); this.svg.setAttribute('role', 'img'); host.append(this.svg);
    this.g = this.el('g'); this.marks = this.el('g'); this.top = this.el('g');
    const P = this.P;
    if (grid) for (const v of (yt || ticks(...y))) this.line(this.g, m.l, this.y(v), w - m.r, this.y(v), P.grid, 1);
    for (const v of (xt || ticks(...x))) this.text(this.g, this.x(v), h - m.b + 22, fmt(v), { anchor: 'middle', cls: 'tk' });
    for (const v of (yt || ticks(...y))) this.text(this.g, m.l - 12, this.y(v) + 4, fmt(v), { anchor: 'end', cls: 'tk' });
    this.line(this.g, m.l, h - m.b, w - m.r, h - m.b, P.axis, 1);
    if (xlabel) this.text(this.g, w - m.r, h - 10, xlabel, { anchor: 'end', cls: 'al' });
    if (ylabel) this.text(this.g, m.l - 12, m.t - 10, ylabel, { anchor: 'start', cls: 'al', x0: 0 });
    this.hover = [];
  }
  el(tag, parent = this.svg, attrs = {}) { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); parent.append(e); return e; }
  line(p, x1, y1, x2, y2, stroke, sw = 1, dash) { return this.el('line', p, { x1: f(x1), y1: f(y1), x2: f(x2), y2: f(y2), stroke, 'stroke-width': sw, ...(dash ? { 'stroke-dasharray': dash } : {}) }); }
  text(p, x, y, s, { anchor = 'start', cls = '', fill } = {}) { const t = this.el('text', p, { x: f(x), y: f(y), 'text-anchor': anchor, class: cls, ...(fill ? { fill } : {}) }); t.textContent = s; return t; }
  path(pts, { stroke, sw = 2, fill = 'none', dash, op = 1, parent = this.marks, close = false } = {}) {
    const d = pts.map((p, i) => (i ? 'L' : 'M') + f(this.x(p[0])) + ' ' + f(this.y(p[1]))).join('') + (close ? 'Z' : '');
    return this.el('path', parent, { d, stroke: stroke || 'none', 'stroke-width': sw, fill, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', opacity: op, ...(dash ? { 'stroke-dasharray': dash } : {}) });
  }
  dot(x, y, r, fill, ring = true, parent = this.marks) { return this.el('circle', parent, { cx: f(this.x(x)), cy: f(this.y(y)), r, fill, ...(ring ? { stroke: this.P.surface, 'stroke-width': 2 } : {}) }); }
  endLabel(x, y, s, color, dy = 0) { // dot at the line end; if the label must move, a hairline leader keeps identity
    const g = this.el('g', this.top), X = this.x(x), Y = this.y(y);
    this.el('circle', g, { cx: f(X), cy: f(Y), r: 4, fill: color, stroke: this.P.surface, 'stroke-width': 2 });
    if (Math.abs(dy) > 2) { this.el('path', g, { d: `M${f(X + 6)} ${f(Y)}L${f(X + 14)} ${f(Y + dy)}L${f(X + 26)} ${f(Y + dy)}`, stroke: color, 'stroke-width': 1.5, fill: 'none' }); this.text(g, X + 32, Y + dy + 5, s, { cls: 'dl' }); }
    else this.text(g, X + 12, Y + 5, s, { cls: 'dl' }); }
  canvas(draw, sx = 2) { // raster layer aligned to the plot area
    const { m, w, h } = this; const cw = w - m.l - m.r, ch = h - m.t - m.b;
    this.cv.width = cw * sx; this.cv.height = ch * sx; Object.assign(this.cv.style, { left: (m.l / w * 100) + '%', top: (m.t / h * 100) + '%', width: (cw / w * 100) + '%', height: (ch / h * 100) + '%' });
    const c = this.cv.getContext('2d'); draw(c, cw * sx, ch * sx); return c;
  }
  // hover: crosshair + tooltip. finder(dataX, dataY) → { x, y, html } | null
  onHover(finder) {
    const P = this.P, cross = this.el('g', this.top, { opacity: 0 }); const vl = this.line(cross, 0, this.m.t, 0, this.h - this.m.b, P.axis, 1, '3 3'); const pt = this.el('circle', cross, { r: 5, fill: P.ink, stroke: P.surface, 'stroke-width': 2 });
    const tip = document.getElementById('tip');
    const hit = this.el('rect', this.svg, { x: this.m.l, y: this.m.t, width: this.w - this.m.l - this.m.r, height: this.h - this.m.t - this.m.b, fill: 'transparent' });
    const move = e => { const b = this.svg.getBoundingClientRect(); const px = (e.clientX - b.left) / b.width * this.w, py = (e.clientY - b.top) / b.height * this.h;
      const r = finder(this.x.inv(px), this.y.inv(py)); if (!r) return leave();
      cross.setAttribute('opacity', 1); vl.setAttribute('x1', this.x(r.x)); vl.setAttribute('x2', this.x(r.x)); pt.setAttribute('cx', this.x(r.x)); pt.setAttribute('cy', this.y(r.y));
      tip.innerHTML = r.html; tip.hidden = false; const tx = e.clientX + 16, ty = e.clientY + 16; tip.style.left = Math.min(tx, innerWidth - tip.offsetWidth - 8) + 'px'; tip.style.top = ty + 'px'; };
    const leave = () => { cross.setAttribute('opacity', 0); tip.hidden = true; };
    hit.addEventListener('pointermove', move); hit.addEventListener('pointerleave', leave);
  }
}
export const sw = c => `<i class="sw" style="background:${c}"></i>`;
