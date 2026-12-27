// Hands-on boards: move a slider, see the law react.
import { h } from './ui.js';
import { getLang } from './i18n.js';
import { DOODLES } from './doodles.js';
import { W, H } from './board.js';

const T = (...a) => a[['fr', 'en', 'da', 'ar'].indexOf(getLang())] ?? a[0];
const c = n => `var(--${n === 'black' ? 'ink' : n})`;
const line = (x1, y1, x2, y2, k, w = 4, d = '') => `<path d="M${x1} ${y1}L${x2} ${y2}" fill="none" stroke="${c(k)}" stroke-width="${w}" stroke-linecap="round"${d && ` stroke-dasharray="${d}"`}/>`;
const text = (x, y, s, size = 26, k = 'black') => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" class="hand ${/[\u0600-\u06ff]/.test(s) ? 'ar' : ''}" style="fill:${c(k)}">${s}</text>`;
const dood = (n, x, y, s, k, o = 1) => `<g transform="translate(${x - s / 2} ${y - s / 2}) scale(${s / 100})" opacity="${o}">${DOODLES[n].map(d => `<path d="${d}" fill="none" stroke="${c(k)}" stroke-width="${400 / s}" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</g>`;
const poly = (p, k, f = 0.2) => `<polygon points="${p.map(q => q.join()).join(' ')}" fill="${c(k)}" fill-opacity="${f}" stroke="${c(k)}" stroke-width="4" stroke-linejoin="round"/>`;
const dot = (x, y, k, r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c(k)}"/>`;
const n1 = v => (Math.round(v * 100) / 100).toLocaleString(getLang() === 'en' ? 'en' : 'fr', { maximumFractionDigits: 2 });
const axes = (X, Y, x0, x1, y0, y1, a, b) => line(X(x0), Y(0), X(x1) + 14, Y(0), 'black', 3) + line(X(0), Y(y0), X(0), Y(y1) - 10, 'black', 3) + text(X(x1) + 22, Y(0) + 30, a, 22) + text(X(0) - 24, Y(y1), b, 22);
const path = (f, X, Y, x0, x1, y0, y1, k) => { let d = '', up = true; for (let i = 0; i <= 200; i++) { const x = x0 + ((x1 - x0) * i) / 200, y = f(x); if (y < y0 || y > y1 || !Number.isFinite(y)) { up = true; continue; } d += (up ? 'M' : 'L') + X(x).toFixed(1) + ' ' + Y(y).toFixed(1); up = false; } return `<path d="${d}" fill="none" stroke="${c(k)}" stroke-width="5" stroke-linecap="round"/>`; };

export const SIMS = {
  derivee: {
    vars: [['a', () => 'x', -2.8, 2.8, 0.05, 1.5]], ask: () => T('Trouve l\'endroit où la pente vaut 0. Et celui où elle vaut 4 ?', 'Find where the slope is 0. And where it equals 4?', 'L9aw fin la pente = 0. W fin katsawi 4?', 'لقاو فين الميل = 0. وفين كيساوي 4؟'),
    draw({ a }) { const X = v => 330 + v * 88, Y = v => 480 - v * 50, m = 2 * a, x1 = a - 1.3, x2 = a + 1.3, L = v => a * a + m * (v - a);
      const s = m > 0.05 ? '↗' : m < -0.05 ? '↘' : '→';
      return axes(X, Y, -3, 3, -0.6, 9, 'x', 'y') + path(x => x * x, X, Y, -3, 3, 0, 9, 'blue') + line(X(x1), Y(L(x1)), X(x2), Y(L(x2)), 'red', 5) + dot(X(a), Y(a * a), 'red') + text(790, 160, 'f(x) = x²', 36, 'blue') + text(790, 250, `x = ${n1(a)}`, 34) + text(790, 330, `f′(x) = 2x = ${n1(m)}`, 38, 'red') + text(790, 430, s, 80, m > 0.05 ? 'green' : m < -0.05 ? 'red' : 'black'); },
  },
  pythagore: {
    vars: [['a', () => 'a', 1, 8, 0.5, 3], ['b', () => 'b', 1, 8, 0.5, 4]], ask: () => T('Trouve un triangle où c est un nombre entier (il y en a un avec 6).', 'Find a triangle where c is a whole number (there is one with 6).', 'L9aw triangle fih c ra9m kamel (kayn wa7ed b 6).', 'لقاو مثلث فيه c رقم كامل (كاين واحد ب 6).'),
    draw({ a, b }) { const u = 23, x = 330, y = 330, A = a * u, B = b * u, C = Math.hypot(a, b);
      return poly([[x, y], [x + A, y], [x, y - B]], 'black', 0.05) + poly([[x, y], [x + A, y], [x + A, y + A], [x, y + A]], 'green') + poly([[x, y], [x, y - B], [x - B, y - B], [x - B, y]], 'blue') + poly([[x, y - B], [x + A, y], [x + A + B, y - A], [x + B, y - B - A]], 'red') + text(x + A / 2, y + A / 2 + 10, `a² = ${n1(a * a)}`, 24, 'green') + text(x - B / 2, y - B / 2 + 8, `b² = ${n1(b * b)}`, 24, 'blue') + text(x + (A + B) / 2, y - (A + B) / 2 + 8, `c² = ${n1(a * a + b * b)}`, 24, 'red') + text(815, 420, `${n1(a * a)} + ${n1(b * b)} = ${n1(a * a + b * b)}`, 32) + text(815, 485, `c = ${n1(C)}`, 44, 'red'); },
  },
  ohm: {
    live: true, vars: [['u', () => 'U (V)', 0, 24, 1, 12], ['r', () => 'R (Ω)', 1, 24, 1, 6]], ask: () => T('Fais passer exactement 3 A. Puis mets R au minimum : que se passe-t-il ?', 'Get exactly 3 A. Then set R to the minimum: what happens?', 'Khelliw ydouz 3 A b ddebt. Mn be3d R l l-minimum: chno kay-w9e3?', 'خليو يدوز 3 A بالضبط. من بعد R للأقل: شنو كيوقع؟'),
    draw({ u, r }, ph) { const I = u / r, hot = I > 8, P = [[232, 420], [120, 420], [120, 140], [540, 140], [540, 420], [326, 420]], len = [112, 280, 420, 280, 214], tot = 1306; let dots = '';
      for (let i = 0; i < 18; i++) { let d = ((i / 18 + ph * I * 0.045) % 1) * tot, k = 0; while (d > len[k] && k < 4) d -= len[k++]; const q = d / len[k], [a, b] = [P[k], P[k + 1]]; dots += dot(a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q, 'blue', 7); }
      return `<circle cx="330" cy="140" r="${40 + Math.min(I, 10) * 13}" fill="${c('yellow')}" opacity="${Math.min(0.5, I / 14)}"/>` + `<path d="M${P.map(p => p.join(' ')).join('L')}" fill="none" stroke="${c('black')}" stroke-width="${4}"/>` + dots + dood('battery', 280, 419, 110, 'red') + dood('lamp', 330, 140, 110, 'yellow') + (hot ? dood('fire', 440, 90, 100, 'red') : '') + text(790, 190, `I = U ÷ R`, 40) + text(790, 260, `= ${u} ÷ ${r}`, 36) + text(790, 340, `${n1(I)} A`, 60, hot ? 'red' : 'blue') + (hot ? text(790, 420, T('Attention, ça chauffe !', 'Careful, it\'s overheating!', 'Red l-bal, kayskhen!', 'رد البال، كيسخن!'), 30, 'red') : ''); },
  },
  photo: {
    live: true, vars: [['l', () => T('Lumière', 'Light', 'D-dow', 'الضو'), 0, 100, 5, 70], ['co', () => 'CO₂', 0, 100, 5, 60], ['w', () => T('Eau', 'Water', 'L-ma', 'الما'), 0, 100, 5, 80]], ask: () => T('Mets la lumière à fond et le CO₂ presque à zéro. Qui bloque ? C\'est le « facteur limitant ».', 'Set light to full and CO₂ near zero. What blocks it? That\'s the "limiting factor".', 'Diro d-dow l l-max w CO₂ 9rib zéro. Chkoun li 7abes? Hada howa "le facteur limitant".', 'ديرو الضو للماكس و CO₂ قريب للصفر. شكون اللي حابس؟ هادا هو "العامل المحدد".'),
    draw({ l, co, w }, ph) { const v = Math.min(l, co, w) / 100, lim = v >= 1 ? '' : l === v * 100 ? T('lumière', 'light', 'd-dow', 'الضو') : co === v * 100 ? 'CO₂' : T('eau', 'water', 'l-ma', 'الما'); let b = '';
      for (let i = 0; i < Math.round(v * 16); i++) { const k = (i / 16 + ph * 0.16) % 1; b += `<circle cx="${440 + Math.sin(i * 7 + ph * 1.3) * 60 + k * 60}" cy="${300 - k * 260}" r="${8 + (i % 3) * 3}" fill="none" stroke="${c('red')}" stroke-width="3" opacity="${1 - k}"/>`; }
      return dood('sun', 160, 120, 90 + l, 'yellow', 0.25 + l / 134) + dood('plant', 420, 380 - v * 30, 220 + v * 80, 'green') + b + text(790, 130, 'O₂ ↑', 42, 'red') + `<rect x="670" y="170" width="240" height="30" rx="6" fill="none" stroke="${c('black')}" stroke-width="3"/><rect x="673" y="173" width="${234 * v}" height="24" fill="${c('red')}"/>` + text(790, 260, `${Math.round(v * 100)} %`, 44) + (lim ? text(790, 360, T('Facteur limitant :', 'Limiting factor:', 'Li 7abes:', 'اللي حابس:'), 28) + text(790, 415, lim, 42, 'blue') : ''); },
  },
  marche: {
    vars: [['d', () => T('Envie des acheteurs', 'Buyers\' desire', 'Ch7al bghaw ychriw', 'شحال بغاو يشريو'), -3, 3, 0.5, 0], ['s', () => T('Facilité à produire', 'Ease of producing', 'S-shoula dyal l-intaj', 'السهولة ديال الإنتاج'), -3, 3, 0.5, 0]], ask: () => T('Fais baisser le prix ET monter la quantité avec un seul curseur.', 'Make the price fall AND the quantity rise with a single slider.', 'Hebto t-taman W tel3o l-kemmiya b curseur wa7ed.', 'هبطو الثمن وطلعو الكمية بكورسور واحد.'),
    draw({ d, s }) { const X = v => 110 + v * 46, Y = v => 480 - v * 41, D = x => 9 + d - 0.8 * x, O = x => 1 - s + 0.8 * x, q = (8 + d + s) / 1.6, p = D(q);
      return axes(X, Y, 0, 10, 0, 10, 'Q', 'P') + path(x => 9 - 0.8 * x, X, Y, 0, 10, 0, 10, 'blue').replace('width="5"', 'width="2" opacity=".35"') + path(x => 1 + 0.8 * x, X, Y, 0, 10, 0, 10, 'red').replace('width="5"', 'width="2" opacity=".35"') + path(D, X, Y, 0, 10, 0, 10, 'blue') + path(O, X, Y, 0, 10, 0, 10, 'red') + line(X(0), Y(p), X(q), Y(p), 'green', 3, '9 9') + line(X(q), Y(0), X(q), Y(p), 'green', 3, '9 9') + dot(X(q), Y(p), 'green', 11) + dood('tomato', 800, 130, 150, 'red') + text(800, 290, `P = ${n1(p)} ${T('dh', 'dh', 'dh', 'درهم')} ${p > 5.01 ? '↑' : p < 4.99 ? '↓' : ''}`, 42, 'green') + text(800, 360, `Q = ${n1(q)} ${T('tonnes', 'tonnes', 'tonnes', 'طن')} ${q > 5.01 ? '↑' : q < 4.99 ? '↓' : ''}`, 34); },
  },
  mole: {
    vars: [['m', () => T('Masse (g)', 'Mass (g)', 'L-wzen (g)', 'الوزن (g)'), 0, 180, 2, 36], ['k', () => T('Substance', 'Substance', 'L-madda', 'المادة'), 0, 3, 1, 0]], ask: () => T('Avec la même masse, quelle substance donne le plus de moles ? Pourquoi ?', 'For the same mass, which substance gives the most moles? Why?', 'B nefs l-wzen, ina madda kat3ti kter dyal les moles? 3lach?', 'بنفس الوزن، أينا مادة كتعطي كتر ديال المول؟ علاش؟'),
    names: [['H₂O', 18, 'drop', 'blue'], ['CO₂', 44, 'cloud', 'black'], ['NaCl', 58.5, 'egg', 'yellow'], ['Fe', 56, 'magnet', 'red']],
    fmt: (k, v) => (k === 'k' ? SIMS.mole.names[v][0] : n1(v)),
    draw({ m, k }) { const [f, M, ic, col] = this.names[k], n = m / M; let packs = '';
      for (let i = 0; i < Math.ceil(n - 1e-9); i++) { const fr = Math.min(1, n - i), x = 80 + (i % 5) * 104, y = 300 + Math.floor(i / 5) * 104; packs += `<rect x="${x}" y="${y}" width="90" height="90" rx="8" fill="none" stroke="${c('green')}" stroke-width="3"/><rect x="${x + 4}" y="${y + 4 + 82 * (1 - fr)}" width="82" height="${82 * fr}" fill="${c('green')}" opacity=".35"/>` + text(x + 45, y + 53, '1 mol', 20); }
      return dood(ic, 180, 150, 150, col) + text(360, 140, f, 56, col) + text(360, 200, `M = ${n1(M)} g/mol`, 28) + packs + text(800, 130, 'n = m ÷ M', 38, 'blue') + text(800, 200, `= ${n1(m)} ÷ ${n1(M)}`, 34) + text(800, 285, `${n1(n)} mol`, 52, 'red') + text(800, 380, `≈ ${n1(n * 6.02)} × 10²³`, 30) + text(800, 420, T('molécules (ou atomes)', 'molecules (or atoms)', 'molécules (wla atomes)', 'جزيئات (ولا ذرات)'), 24); },
  },
};

export function mountSim(host, name) {
  const sim = SIMS[name]; if (!sim) return () => {};
  const v = Object.fromEntries(sim.vars.map(([k, , , , , d]) => [k, d])); let ph = 0, raf = 0, last = 0;
  const board = h('div.board', { html: `<svg class="board-svg" viewBox="0 0 ${W} ${H}"></svg>` }), svg = board.firstChild;
  const paint = () => { svg.innerHTML = sim.draw(v, ph); };
  const ctl = sim.vars.map(([k, label, a, b, st]) => { const out = h('output', sim.fmt ? sim.fmt(k, v[k]) : n1(v[k])); return h('label', h('span', label() + ' : ', out), h('input', { type: 'range', id: 'sim-' + k, min: String(a), max: String(b), step: String(st), value: String(v[k]), oninput: e => { v[k] = +e.target.value; out.textContent = sim.fmt ? sim.fmt(k, v[k]) : n1(v[k]); paint(); } })); });
  host.replaceChildren(h('div.sim', board, h('div', ...ctl, h('p.why', sim.ask()))));
  paint();
  if (sim.live && !matchMedia('(prefers-reduced-motion: reduce)').matches) { const f = t => { ph += Math.min(0.05, (t - (last || t)) / 1000); last = t; paint(); raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); }
  return () => cancelAnimationFrame(raf);
}
