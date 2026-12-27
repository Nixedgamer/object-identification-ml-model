import { DOODLES } from './doodles.js';
import { t } from './i18n.js';
import { iso } from './format.js';
const clean = kids => kids.flat(9).filter(k => k != null && k !== false).map(k => typeof k === 'string' && document.documentElement.dir === 'rtl' ? iso(k, true) : k);
const ICONS = {
  play: ['M30 16L82 50L30 84Z'], pause: ['M34 18V82', 'M66 18V82'], prev: ['M66 18L30 50L66 82'], next: ['M34 18L70 50L34 82'],
  window: ['M34 14H88V62H34Z', 'M22 34H12V86H70V74'], video: ['M10 26H90V76H10Z', 'M42 38L62 51L42 64Z'], full: ['M14 36V14H36', 'M64 14H86V36', 'M86 64V86H64', 'M36 86H14V64'],
  camera: ['M12 30H32L38 18H62L68 30H88V82H12Z', 'M50 40A15 15 0 1 1 49.9 40'], clip: ['M72 40L42 70C30 82 14 66 26 54L58 22C74 8 94 28 80 44L46 78'],
  mic: ['M38 14H62V52H38Z', 'M24 46C24 78 76 78 76 46', 'M50 70V88'], tunnel: ['M12 86V52C12 6 88 6 88 52V86Z', 'M34 86V60C34 40 66 40 66 60V86'], trash: ['M20 26H80', 'M40 26V14H60V26', 'M28 26L34 88H66L72 26'], undo: ['M34 20L14 40L34 60', 'M14 40H62C92 40 92 82 62 82H40'],
};
export const icon = n => `<svg class="ic${['prev', 'next'].includes(n) ? ' flip' : ''}" viewBox="0 0 100 100" aria-hidden="true">${(ICONS[n] || DOODLES[n] || []).map(d => `<path d="${d}"/>`).join('')}</svg>`;
/** h('div.cls', {onclick, ...attrs}, ...children). Strings become text, never markup; {html} is only used with our own icons. */
export function h(sel, props, ...kids) {
  const [tag, ...cls] = sel.split('.'), n = document.createElement(tag || 'div'); if (cls.length) n.className = cls.join(' ');
  if (props && (props.nodeType || typeof props !== 'object' || Array.isArray(props))) { kids.unshift(props); props = null; }
  for (const k in props) { const v = props[k]; if (v == null || v === false) continue; if (k === 'html') n.innerHTML = v; else if (k.startsWith('on')) n[k] = v; else if (k in n && !['list', 'form'].includes(k) && typeof v !== 'string') n[k] = v; else if (k === 'value') n.value = v; else n.setAttribute(k, v === true ? '' : v); }
  n.append(...clean(kids)); return n;
}
/** replaceChildren that skips empty values instead of printing "null". */
export const put = (n, ...kids) => n.replaceChildren(...clean(kids));
export const ib = (ic, label, props = {}, cls = 'btn') => { const b = h('button.' + cls, { type: 'button', ...props }); b.innerHTML = icon(ic); if (label) b.append(h('span', label)); return b; };
export const btn = (label, onclick, cls = 'btn', p = {}) => h('button.' + cls, { type: 'button', onclick, ...p }, label);
export function toast(msg, ms = 3200) { const n = h('div', msg); document.getElementById('toast').append(n); setTimeout(() => n.remove(), ms); }
export function dialog(...kids) { const d = h('dialog', ...kids); document.body.append(d); d.onclose = () => d.remove(); d.onclick = e => e.target === d && d.close(); d.showModal(); return d; }
export const confirmBox = (msg, yes) => { const d = dialog(h('p', msg), h('div.row', { style: 'margin-top:18px' }, btn(t('yes'), () => { d.close(); yes(); }, 'btn.red'), btn(t('no'), () => d.close()))); };
export const errText = e => t({ badkey: 'a.badkey', credit: 'a.credit', rate: 'a.rate', net: 'a.net', refuse: 'a.refuse', none: window.fhemti ? 'a.need' : 'a.needweb' }[e.code] || 'a.err');
export const COVER = { maths: '#c8243b', physique: '#1f62c9', chimie: '#7440a8', svt: '#1b8a50', eco: '#c9620c', francais: '#c43d80', anglais: '#0b7f8c', histoire: '#8a5a2b', philo: '#4c4f8f', info: '#37474f', autre: '#3f5d6b' };
export const SUBJ = { maths: ['Maths', 'Maths', 'Maths', 'رياضيات'], physique: ['Physique', 'Physics', 'Physique', 'فيزياء'], chimie: ['Chimie', 'Chemistry', 'Chimie', 'كيمياء'], svt: ['SVT', 'Biology', 'SVT', 'علوم الحياة'], eco: ['Économie', 'Economics', 'Économie', 'اقتصاد'], francais: ['Français', 'French', 'Français', 'فرنسية'], anglais: ['Anglais', 'English', 'Anglais', 'إنجليزية'], histoire: ['Histoire-géo', 'History', 'Histoire-géo', 'تاريخ وجغرافيا'], philo: ['Philo', 'Philosophy', 'Philo', 'فلسفة'], info: ['Informatique', 'Computing', 'Info', 'معلوميات'], autre: ['Sur mesure', 'Custom', 'Sur mesure', 'على القياس'] };
export const subj = (s, lang) => (SUBJ[s] || SUBJ.autre)[['fr', 'en', 'da', 'ar'].indexOf(lang)];
export const SUBJ_ICON = { maths: 'chart', physique: 'bolt', chimie: 'flask', svt: 'leaf', eco: 'basket', francais: 'pen', anglais: 'chat', histoire: 'earth', philo: 'brain', info: 'computer', autre: 'star' };
