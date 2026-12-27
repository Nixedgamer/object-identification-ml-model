// The board: draws lesson operations stroke by stroke with a moving pen.
// Coordinates are a 1000 x 560 sheet, whatever the size on screen.
import { DOODLES } from './doodles.js';
import { compile } from './mathx.js';
import { L, iso } from './format.js';

const NS = 'http://www.w3.org/2000/svg';
export const W = 1000, H = 560;
const el = (tag, attrs = {}, parent) => {
  const n = document.createElementNS(NS, tag);
  for (const k in attrs) n.setAttribute(k, attrs[k]);
  if (parent) parent.append(n);
  return n;
};
const isAr = s => /[\u0600-\u06ff]/.test(s);
const ease = t => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function rng(seed) { let s = 0; for (const c of String(seed)) s = (s * 31 + c.charCodeAt(0)) >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296 - 0.5; }; }

// --- hand-drawn geometry ---
function roughLine([x1, y1, x2, y2]) {
  const r = rng(x1 + ',' + y1 + ',' + x2 + ',' + y2), d = Math.hypot(x2 - x1, y2 - y1), j = Math.min(4, 1 + d * 0.008);
  const p = t => [x1 + (x2 - x1) * t + r() * j, y1 + (y2 - y1) * t + r() * j];
  const a = p(0.33), b = p(0.67);
  return `M${x1} ${y1}C${a} ${b} ${x2} ${y2}`;
}
const roughCurve = ([x1, y1, cx, cy, x2, y2]) => `M${x1} ${y1}Q${cx} ${cy} ${x2} ${y2}`;
function smooth(pts, closed) {
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    d += `C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d + (closed ? 'Z' : '');
}
function roughEllipse([cx, cy, rx, ry]) {
  const r = rng(cx + ',' + cy + ',' + rx), n = 14, pts = [];
  for (let i = 0; i <= n; i++) { const a = -1.9 + (i / n) * (Math.PI * 2 + 0.12), j = 1 + r() * 0.035; pts.push([cx + Math.cos(a) * rx * j, cy + Math.sin(a) * ry * j]); }
  return smooth(pts);
}
function roughPoly(pts, open) {
  const p = open ? pts : [...pts, pts[0]];
  return p.slice(1).map((q, i) => { const s = roughLine([...p[i], ...q]); return i ? s.replace(/^M[^C]+/, '') : s; }).join('');
}
const head = (x, y, ang, s = 15) => `M${x - s * Math.cos(ang - 0.45)} ${y - s * Math.sin(ang - 0.45)}L${x} ${y}L${x - s * Math.cos(ang + 0.45)} ${y - s * Math.sin(ang + 0.45)}`;

export class Board {
  constructor(host, { lang = 'fr', katex = null, pen = true } = {}) {
    this.lang = lang; this.katex = katex;
    this.svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'board-svg', role: 'img' }, host);
    this.main = el('g', {}, this.svg);
    this.penG = el('g', { class: 'pen', opacity: 0 }, this.svg);
    if (pen) this.penG.innerHTML = '<g transform="rotate(38)"><path class="pen-tip" d="M0 0L-4 -13H4Z"/><path class="pen-cone" d="M-4 -13L-8 -30H8L4 -13Z"/><rect class="pen-body" x="-8" y="-112" width="16" height="82" rx="3"/><rect class="pen-top" x="-8" y="-150" width="16" height="42" rx="4"/><path class="pen-shine" d="M-4 -106V-34"/></g>';
    this.penOn = pen; this.pen = [W + 60, H + 60];
    this.reset();
  }
  reset() { this.main.replaceChildren(); this.items = {}; this.ax = null; this.flows = []; this.queue = []; this.n = 0; this.auto = 0; }

  /** Queue ops for animated drawing. Returns natural duration in seconds. */
  play(ops, speed = 1) {
    this.finish();
    this.queue = ops.map(op => ({ op, a: null, t: 0 }));
    this.speed = speed; this.n = 0;
    return this.queue.length;
  }
  static duration(ops, lang) {
    return ops.reduce((s, o) => s + opDur(o, lang), 0);
  }
  /** Draw ops at once, with no animation. */
  stamp(ops) { this.finish(); for (const op of ops) this.make(op)?.set(1); }
  finish() { while (this.n < this.queue.length) { const q = this.queue[this.n]; if (!q.a) q.a = this.make(q.op); q.a?.set(1); this.n++; } this.penG.setAttribute('opacity', 0); }
  get busy() { return this.n < this.queue.length; }

  update(dt) {
    for (const f of this.flows) f(dt);
    if (!this.busy) { if (this.penOn) this.penG.setAttribute('opacity', 0); return; }
    let left = dt * this.speed;
    if (reduced()) left = 1e6;
    while (left > 0 && this.busy) {
      const q = this.queue[this.n];
      if (!q.a) { try { q.a = this.make(q.op); } catch (e) { console.warn('op skipped', q.op, e); } if (!q.a) { this.n++; continue; } }
      const need = q.a.dur - q.t, use = Math.min(need, left);
      q.t += use; left -= use;
      const k = q.a.dur ? Math.min(1, q.t / q.a.dur) : 1;
      q.a.set(k);
      const p = this.penOn && q.a.pen ? q.a.pen(k) : null;
      if (p) {
        this.pen = [this.pen[0] + (p[0] - this.pen[0]) * 0.45, this.pen[1] + (p[1] - this.pen[1]) * 0.45];
        this.penG.setAttribute('transform', `translate(${this.pen[0].toFixed(1)} ${this.pen[1].toFixed(1)})`);
        this.penG.setAttribute('opacity', 1); this.penG.setAttribute('data-ink', q.op.ink || 'black');
      } else this.penG.setAttribute('opacity', 0);
      if (k >= 1) this.n++;
    }
  }

  group(op) {
    const g = el('g', { class: 'ink-' + (op.ink || 'black') }, this.main), id = op.id || '_' + this.auto++;
    this.items[id] = { g, dx: 0, dy: 0 };
    return { g, id };
  }
  strokes(op, list, { width = 4, fill = null, dashed = false } = {}) {
    const { g, id } = this.group(op);
    const f = fill && el('path', { d: fill, class: 'fill', opacity: 0 }, g);
    const paths = list.map(d => el('path', { d, class: 'stroke', 'stroke-width': width }, g));
    const lens = paths.map(p => p.getTotalLength() || 1), total = lens.reduce((a, b) => a + b, 0);
    this.items[id].path = paths[0];
    paths.forEach((p, i) => { p.style.strokeDasharray = `0 ${lens[i] + 20}`; });
    const at = k => { let d = ease(k) * total, i = 0; while (i < lens.length - 1 && d > lens[i]) d -= lens[i++]; return [i, d]; };
    return {
      dur: opDur(op, this.lang),
      set: k => {
        const [i, d] = at(k);
        paths.forEach((p, j) => {
          const vis = j < i || k >= 1 ? lens[j] : j === i ? d : 0;
          p.style.visibility = vis > 0 ? '' : 'hidden';
          if (k >= 1) p.style.strokeDasharray = dashed && j === 0 ? '10 10' : 'none';
          else if (dashed && j === 0) { const n = Math.floor(vis / 20); p.style.strokeDasharray = '10 10 '.repeat(n) + `${Math.min(10, vis - n * 20)} ${lens[j]}`; }
          else p.style.strokeDasharray = `${vis} ${lens[j] + 20}`;
        });
        if (f) f.setAttribute('opacity', Math.max(0, (k - 0.7) / 0.3));
      },
      pen: k => { const [i, d] = at(k), p = paths[i].getPointAtLength(d), m = g.transform.baseVal.consolidate()?.matrix; return m ? [p.x * m.a + m.e, p.y * m.d + m.f] : [p.x, p.y]; },
    };
  }

  make(op) {
    const lang = this.lang;
    switch (op.op) {
      case 'text': {
        const s = L(op.label, lang); if (!s) return null;
        const { g } = this.group(op), ar = isAr(s), lines = s.split('|').map(t => t.trim());
        const nodes = lines.map((ln, i) => {
          const t = el('text', { x: op.x, y: op.y + (i - (lines.length - 1) / 2) * op.size * 1.25 + op.size * 0.34, 'font-size': ar ? op.size * 1.04 : op.size, 'text-anchor': 'middle', class: 'hand' + (ar ? ' ar' : ''), direction: ar ? 'rtl' : 'ltr' }, g);
          t.textContent = ar ? iso(ln) : ln;
          const over = t.getComputedTextLength() / (Math.min(op.x, W - op.x) * 2 - 12);
          if (over > 1) t.setAttribute('font-size', op.size / over);
          return t;
        });
        const boxes = nodes.map(n => n.getBBox());
        const tot = boxes.reduce((a, b) => a + b.width, 0) || 1;
        const cut = k => { let d = k * tot, i = 0; while (i < boxes.length - 1 && d > boxes[i].width) d -= boxes[i++].width; return [i, d]; };
        return {
          dur: opDur(op, lang),
          set: k => { const [i, d] = cut(k); nodes.forEach((n, j) => { const f = j < i || k >= 1 ? 0 : j > i ? 100 : 100 - (d / boxes[j].width) * 100; n.style.clipPath = f ? (ar ? `inset(-20% -5% -30% ${f}%)` : `inset(-20% ${f}% -30% -5%)`) : ''; }); },
          pen: k => { const [i, d] = cut(k), b = boxes[i]; return [ar ? b.x + b.width - d : b.x + d, b.y + b.height * (0.62 + 0.16 * Math.sin(d * 0.35))]; },
        };
      }
      case 'formula': {
        const { g, id } = this.group(op), w = Math.max(80, Math.min(op.x, W - op.x) * 2), h = op.size * 4;
        const fo = el('foreignObject', { x: op.x - w / 2, y: op.y - h / 2, width: w, height: h }, g);
        const d = document.createElement('div'); d.className = 'tex'; d.style.fontSize = op.size + 'px';
        try { if (!this.katex) throw 0; this.katex.render(op.tex, d, { throwOnError: true, displayMode: true, strict: 'ignore' }); } catch { d.textContent = op.tex; }
        fo.append(d);
        const inner = d.querySelector('.katex-html') || d;
        const size = () => { // measured when needed: the maths font may still have been loading when this was drawn
          const scale = this.svg.getBoundingClientRect().width / W || 1, r = [...inner.querySelectorAll('.katex-base,.base')].map(n => n.getBoundingClientRect());
          return [r.length ? (Math.max(...r.map(q => q.right)) - Math.min(...r.map(q => q.left))) / scale : op.tex.length * op.size * 0.3, Math.max(op.size * 1.1, ...r.map(q => q.height / scale))];
        };
        let half = 0; const fit = () => { d.style.fontSize = op.size + 'px'; const over = size()[0] / (w - 16); if (over > 1) d.style.fontSize = op.size / over + 'px'; half = Math.min(size()[0], w - 16) / 2; };
        fit(); document.fonts.ready.then(() => d.isConnected && fit());
        Object.defineProperty(this.items[id], 'bbox', { get: () => { const [bw, bh] = size(); return { x: op.x - bw / 2, y: op.y - bh / 2, width: bw, height: bh }; } });
        return { dur: opDur(op, lang), set: k => { const f = 50 - (half / w) * 100 * (2 * k - 1); d.style.clipPath = k >= 1 ? '' : `inset(0 ${f}% 0 0)`; }, pen: k => [op.x - half + 2 * half * k, op.y + Math.sin(k * 40) * op.size * 0.3] };
      }
      case 'line': return this.strokes(op, [roughLine(op.a)], op);
      case 'arrow': { const [x1, y1, x2, y2] = op.a; return this.strokes(op, [roughLine(op.a), head(x2, y2, Math.atan2(y2 - y1, x2 - x1))], op); }
      case 'curve': return this.strokes(op, [roughCurve(op.a)], op);
      case 'carrow': { const [, , cx, cy, x2, y2] = op.a; return this.strokes(op, [roughCurve(op.a), head(x2, y2, Math.atan2(y2 - cy, x2 - cx))], op); }
      case 'rect': { const [x, y, w, h] = op.a, d = roughPoly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]); return this.strokes(op, [d], { fill: op.fill && d }); }
      case 'ellipse': { const d = roughEllipse(op.a); return this.strokes(op, [d], { fill: op.fill && d }); }
      case 'poly': { const d = roughPoly(op.pts, op.open); return this.strokes(op, [d], { fill: op.fill && d }); }
      case 'doodle': {
        const d = DOODLES[op.name] || DOODLES.star, s = op.size / 100;
        const a = this.strokes(op, d, { width: 4 / s }), g = this.main.lastChild;
        const inner = el('g', { transform: `translate(${op.x - op.size / 2} ${op.y - op.size / 2}) scale(${s})` }); inner.append(...g.childNodes); g.append(inner);
        const pen = a.pen; a.pen = k => { const p = pen(k); return [op.x - op.size / 2 + p[0] * s, op.y - op.size / 2 + p[1] * s]; };
        return a;
      }
      case 'axes': {
        const [x, y, w, h, x0, x1, y0, y1] = op.a;
        const X = v => x + ((v - x0) / (x1 - x0)) * w, Y = v => y + h - ((v - y0) / (y1 - y0)) * h;
        const ox = X(Math.min(x1, Math.max(x0, 0))), oy = Y(Math.min(y1, Math.max(y0, 0)));
        const a = this.strokes({ ...op, ink: 'black' }, [roughLine([x, oy, x + w + 14, oy]), head(x + w + 14, oy, 0, 12), roughLine([ox, y + h, ox, y - 14]), head(ox, y - 14, -Math.PI / 2, 12)], { width: 3 });
        const g = this.main.lastChild;
        const t = (px, py, s) => { const n = el('text', { x: px, y: py, 'font-size': 22, 'text-anchor': 'middle', class: 'hand' }, g); n.textContent = s.replace(/_/g, ' '); };
        t(x + w + 20, oy + 30, op.xl); t(ox - 24, y - 4, op.yl);
        this.ax = this.items[op.id || 'axes'] = { ...this.items[op.id || '_' + (this.auto - 1)], g, X, Y, range: [x0, x1, y0, y1] };
        return a;
      }
      case 'plot': {
        const ax = this.ax; if (!ax?.X) return null;
        const f = compile(op.expr), [x0, x1, y0, y1] = ax.range, segs = []; let cur = [];
        for (let i = 0; i <= 160; i++) { const x = x0 + ((x1 - x0) * i) / 160, y = f({ x }); if (Number.isFinite(y) && y >= y0 - 1e-6 && y <= y1 + 1e-6) cur.push([ax.X(x), ax.Y(y)]); else if (cur.length) { segs.push(cur); cur = []; } }
        if (cur.length) segs.push(cur);
        const ds = segs.filter(s => s.length > 1).map(s => 'M' + s.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L'));
        return ds.length ? this.strokes(op, ds, { width: 5 }) : null;
      }
      case 'point': {
        const ax = this.ax; if (!ax?.X) return null;
        const cx = ax.X(op.x), cy = ax.Y(op.y), { g } = this.group(op), c = el('circle', { cx, cy, r: 8, class: 'solid' }, g);
        const s = L(op.label, lang); let t;
        if (s) { t = el('text', { x: cx, y: cy - 18, 'font-size': 24, 'text-anchor': 'middle', class: 'hand' + (isAr(s) ? ' ar' : '') }, g); t.textContent = s; }
        return { dur: 0.5, set: k => { c.setAttribute('r', 8 * Math.min(1, k * 2)); if (t) t.setAttribute('opacity', k); }, pen: () => [cx, cy] };
      }
      case 'tangent': {
        const ax = this.ax; if (!ax?.X) return null;
        const f = compile(op.expr), { g } = this.group(op), ln = el('line', { class: 'stroke', 'stroke-width': 4 }, g), c = el('circle', { r: 9, class: 'solid' }, g);
        const t = el('text', { 'font-size': 24, 'text-anchor': 'start', class: 'hand' }, g);
        return { dur: 3.2, set: k => {
          const x = op.from + (op.to - op.from) * ease(k), y = f({ x }), m = (f({ x: x + 1e-4 }) - f({ x: x - 1e-4 })) / 2e-4;
          const px = ax.X(x), py = ax.Y(y), sx = ax.X(1) - ax.X(0), sy = ax.Y(0) - ax.Y(1), a = Math.atan2(-m * sy, sx), r = 130;
          for (const [n, v] of [['x1', px - r * Math.cos(a)], ['y1', py - r * Math.sin(a)], ['x2', px + r * Math.cos(a)], ['y2', py + r * Math.sin(a)]]) ln.setAttribute(n, v);
          c.setAttribute('cx', px); c.setAttribute('cy', py); t.setAttribute('x', px + 16); t.setAttribute('y', py + 32); t.textContent = "f′ = " + (Math.abs(m) < 0.05 ? 0 : m.toFixed(1));
        } };
      }
      case 'flow': {
        const it = this.items[op.target]; if (!it?.path) return null;
        const { g } = this.group(op), len = it.path.getTotalLength(), dots = Array.from({ length: op.n }, () => el('circle', { r: 7, class: 'solid', opacity: 0 }, g));
        let ph = 0; const place = () => dots.forEach((d, i) => { const p = it.path.getPointAtLength((((i / op.n + ph) % 1) + 1) % 1 * len); d.setAttribute('cx', p.x + it.dx); d.setAttribute('cy', p.y + it.dy); });
        place(); this.flows.push(dt => { if (reduced() || !g.isConnected) return; ph += (dt * op.speed * 90) / len; place(); });
        return { dur: 0.6, set: k => dots.forEach(d => d.setAttribute('opacity', k)) };
      }
      case 'move': {
        const it = this.items[op.target]; if (!it) return null; const { dx, dy } = it;
        return { dur: 1.1, set: k => { it.dx = dx + op.dx * ease(k); it.dy = dy + op.dy * ease(k); it.g.setAttribute('transform', `translate(${it.dx} ${it.dy})`); } };
      }
      case 'pulse': {
        const it = this.items[op.target]; if (!it) return null; const b = it.bbox || it.g.getBBox(), cx = b.x + b.width / 2, cy = b.y + b.height / 2;
        return { dur: 1.1, set: k => { const s = k >= 1 ? 1 : 1 + 0.16 * Math.abs(Math.sin(k * Math.PI * 2)); it.g.setAttribute('transform', `translate(${it.dx + cx * (1 - s)} ${it.dy + cy * (1 - s)}) scale(${s})`); } };
      }
      case 'underline': case 'ring': {
        const it = this.items[op.target]; if (!it) return null; const g0 = it.bbox || it.g.getBBox(), b = { x: g0.x + it.dx, y: g0.y + it.dy, width: g0.width, height: g0.height };
        const y = b.y + b.height + 4;
        return this.strokes(op, op.op === 'ring' ? [roughEllipse([b.x + b.width / 2, b.y + b.height / 2, b.width * 0.55 + 20, b.height * 0.56 + 12])] : [`M${b.x - 4} ${y}Q${b.x + b.width / 2} ${y + 7} ${b.x + b.width + 6} ${y - 1}`], { width: 5 });
      }
      case 'erase': { const it = this.items[op.target]; if (!it) return null; return { dur: 0.5, set: k => { it.g.setAttribute('opacity', 1 - k); if (k >= 1) it.g.remove(); } }; }
      case 'wait': return { dur: op.s, set() {} };
    }
    return null;
  }
}

function opDur(o, lang) {
  switch (o.op) {
    case 'text': return 0.25 + Math.min(2.2, L(o.label, lang).length * 0.045);
    case 'formula': return 0.5 + Math.min(1.8, o.tex.length * 0.035);
    case 'line': case 'arrow': return 0.35 + Math.hypot(o.a[2] - o.a[0], o.a[3] - o.a[1]) / 900;
    case 'curve': case 'carrow': case 'rect': case 'ellipse': return 0.8;
    case 'poly': return 0.4 + o.pts.length * 0.2;
    case 'doodle': return 0.5 + (DOODLES[o.name] || []).length * 0.16;
    case 'axes': return 1; case 'plot': return 1.5; case 'tangent': return 3.2;
    case 'move': case 'pulse': return 1.1; case 'wait': return o.s; case 'point': case 'erase': return 0.5; case 'flow': return 0.6;
    case 'underline': return 0.5; case 'ring': return 0.7;
  }
  return 0.5;
}
