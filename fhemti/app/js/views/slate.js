import { h, put, btn, ib, toast, errText } from '../ui.js';
import { t, getLang } from '../i18n.js';
import { native, caps } from '../platform.js';
import { checkWork } from '../ai.js';
let strokes = []; // kept while the app is open
export function slateView(host, app) {
  let k = 'blue', w = 4, cur = null, answer = null; const cv = h('canvas', { 'aria-label': t('nav.slate') }), g = cv.getContext('2d'), inn = h('div.in', cv), aside = h('aside'), bar = h('div.row');
  const col = n => getComputedStyle(document.documentElement).getPropertyValue(n === 'black' ? '--ink' : n === 'sheet' ? '--sheet' : '--' + n).trim();
  function paint(c = g, s = 1) { const r = cv.getBoundingClientRect(), b = 12; c.setTransform(s, 0, 0, s, 0, 0); c.clearRect(0, 0, r.width, r.height); for (const q of strokes) { c.strokeStyle = q.k === 'rub' ? col('sheet') : col(q.k); c.lineWidth = q.k === 'rub' ? 44 : q.w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); q.p.forEach((p, i) => { if (!i) c.moveTo(...p); else { const o = q.p[i - 1]; c.quadraticCurveTo(o[0], o[1], (o[0] + p[0]) / 2, (o[1] + p[1]) / 2); } }); if (q.p.length === 1) c.lineTo(q.p[0][0] + 0.1, q.p[0][1]); c.stroke(); } }
  const fit = () => { const d = devicePixelRatio || 1; cv.width = cv.clientWidth * d; cv.height = cv.clientHeight * d; paint(g, d); };
  const at = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left - cv.clientLeft, e.clientY - r.top - cv.clientTop]; };
  cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); strokes.push(cur = { k, w, p: [at(e)] }); paint(g, devicePixelRatio || 1); };
  cv.onpointermove = e => { if (cur) { for (const q of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) cur.p.push(at(q)); paint(g, devicePixelRatio || 1); } };
  cv.onpointerup = cv.onpointercancel = () => { cur = null; tools(); };
  const undo = () => { strokes.pop(); fit(); tools(); };
  async function check() {
    if (!strokes.length) return; const c = document.createElement('canvas'); c.width = cv.clientWidth; c.height = cv.clientHeight; const x = c.getContext('2d'); paint(x, 1); x.globalCompositeOperation = 'destination-over'; x.fillStyle = col('sheet'); x.fillRect(0, 0, c.width, c.height);
    answer = '…'; side(); try { answer = await checkWork({ dataUrl: c.toDataURL('image/png'), lang: getLang(), onText: s => { answer = s; aside.lastChild.textContent = s; } }); aside.lastChild.textContent = answer; } catch (e) { answer = null; side(); toast(errText(e)); }
  }
  const side = () => { inn.classList.toggle('two', answer !== null); if (answer !== null) { put(aside, ib('cross', '', { 'aria-label': t('close'), onclick: () => { answer = null; side(); } }, 'btn.quiet'), h('div', answer)); inn.append(aside); } else aside.remove(); };
  function tools() {
    put(bar, ...['blue', 'red', 'green', 'black'].map(c => h('button.sw.ink-' + c, { type: 'button', 'aria-label': c, 'aria-pressed': String(k === c), onclick: () => { k = c; tools(); } })), btn(t('s.rub'), () => { k = 'rub'; tools(); }, 'btn', { 'aria-pressed': String(k === 'rub') }),
      h('input', { type: 'range', id: 'pen-w', min: '2', max: '16', value: String(w), 'aria-label': 'px', style: 'width:110px', oninput: e => { w = +e.target.value; } }), ib('undo', t('s.undo'), { onclick: undo, disabled: !strokes.length }), btn(t('s.clear'), () => { strokes = []; fit(); tools(); }, 'btn', { disabled: !strokes.length }),
      caps.ai && caps.images && ib('check', t('s.check'), { onclick: check, disabled: !strokes.length }, 'btn.main'), native && ib('computer', t('s.over'), { onclick: () => native.overlay() }));
  }
  tools(); put(host, h('div.slate', bar, inn)); const ro = new ResizeObserver(fit); ro.observe(cv);
  app.keys = e => { if (e.key === 'z' && (e.ctrlKey || e.metaKey)) { undo(); return true; } return false; }; app.onLang = () => { tools(); side(); }; app.onCaps = tools;
  return () => { ro.disconnect(); app.keys = app.onLang = app.onCaps = null; };
}
