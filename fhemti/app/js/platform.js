// One interface, two homes: the desktop app (Electron bridge) and the web edition (claude.ai page).
import { S } from './store.js';
export const native = window.fhemti || null;
const claude = window.claude || null;
const use = async n => { try { return claude?.use ? await claude.use(n) : null; } catch { return null; } };

export const caps = { ai: false, images: false, pdf: false, mic: false, tts: false, install: null };
const listeners = new Set();
export const onCaps = f => listeners.add(f);
const changed = () => listeners.forEach(f => f());
let sample = null, tts = null, dict = null, desktop = null;

export async function initPlatform({ onRemoteState } = {}) {
  if (native) { const st = await native.ai.status(); caps.ai = st.ready; caps.images = caps.pdf = true; caps.keyHint = st.hint; changed(); return; }
  if (!claude) return;
  use('sample').then(async s => { if (!s) return; sample = s; caps.ai = true; try { caps.images = !!(await s.limits()).images; } catch { /* text only */ } changed(); });
  use('tts').then(v => { if (v) { tts = v; caps.tts = true; changed(); } });
  use('dictation').then(v => { if (v) { dict = v; caps.mic = true; changed(); } });
  use('desktop').then(async v => { if (!v?.install) return; desktop = v; try { caps.install = await v.install.state(); changed(); } catch { /* not offered */ } });
  const [db, user] = await Promise.all([use('db'), use('user')]);
  if (db && user && onRemoteState) {
    try { const id = await user.id(); if (!id) return; const doc = db.doc(`data/users/${id}/progress`), snap = await doc.get();
      onRemoteState(snap.exists ? JSON.parse(snap.data().json) : null, o => doc.set({ json: JSON.stringify(o) }).catch(() => {}));
    } catch { /* stays on this device */ }
  }
}
export const install = () => desktop?.install.request();
export async function refreshAI() { if (native) { const st = await native.ai.status(); caps.ai = st.ready; caps.keyHint = st.hint; changed(); } }

/** Ask Claude. files: [{type, dataUrl, name}]. Returns the whole text; onText gets the text so far. */
export async function askClaude({ system, user, files = [], onText, signal, effort = 'medium' }) {
  if (native) {
    const id = Math.random().toString(36).slice(2);
    const off = native.ai.onText((i, text) => { if (i === id) onText?.(text); });
    const stop = () => native.ai.cancel(id); signal?.addEventListener('abort', stop);
    try { const r = await native.ai.ask({ id, system, user, effort, model: S.model, files: files.map(f => ({ type: f.type, data: f.dataUrl.split(',')[1] })) }); if (r.error) throw Object.assign(new Error(r.error), { code: r.code }); return r.text; }
    finally { off(); signal?.removeEventListener('abort', stop); }
  }
  if (!sample) throw Object.assign(new Error('no ai'), { code: 'none' });
  const blobs = files.filter(f => f.type.startsWith('image/')).map(f => { const [h, b] = f.dataUrl.split(','), bin = atob(b); return new Blob([Uint8Array.from(bin, c => c.charCodeAt(0))], { type: h.slice(5).split(';')[0] }); });
  try {
    const r = await sample(system + '\n\n---\n\n' + user, { cache: false, signal, modelTier: effort === 'low' ? 'default' : 'complex', ...(blobs.length ? { images: blobs } : {}), onText: ({ text }) => onText?.(text) });
    return r.text;
  } catch (e) { throw Object.assign(new Error(e?.message || 'error'), { code: { rate_limited: 'rate', not_granted: 'none' }[e?.code] || e?.code || 'error' }); }
}

// --- voice ---
const synth = window.speechSynthesis;
const voices = () => (synth ? synth.getVoices() : []);
synth?.addEventListener?.('voiceschanged', changed);
const pick = pre => { const v = voices().filter(x => x.lang.toLowerCase().replace('_', '-').startsWith(pre)); return v.find(x => /natural|online|google|siri|premium/i.test(x.name)) || v[0]; };
export const voiceInfo = () => ({ any: caps.tts || voices().length > 0, ar: caps.tts || !!(pick('ar-ma') || pick('ar')) });

/** Darija in Latin letters, respelled so a French voice says it close to right. */
export const frenchify = s => s
  .replace(/(?<=[a-z'])[23795]|[23795](?=[a-z'])/gi, d => ({ 2: "'", 3: 'a', 7: 'h', 9: 'k', 5: 'kh' })[d])
  .replace(/w(?=[aeiou])/gi, 'ou').replace(/gh/gi, 'r');
const SAY = {
  fr: [[/f′/g, 'f prime '], [/²/g, ' au carré'], [/³/g, ' au cube'], [/×/g, ' fois '], [/÷/g, ' divisé par '], [/=/g, ' égale '], [/→/g, ' donne '], [/Ω/g, ' ohms'], [/₂/g, ' 2'], [/₆/g, ' 6'], [/₁₂/g, ' 12'], [/10²³/g, '10 puissance 23']],
  en: [[/f′/g, 'f prime '], [/10²³/g, '10 to the 23'], [/²/g, ' squared'], [/³/g, ' cubed'], [/×/g, ' times '], [/÷/g, ' divided by '], [/=/g, ' equals '], [/→/g, ' gives '], [/Ω/g, ' ohms'], [/₁₂/g, ' 12'], [/₂/g, ' 2'], [/₆/g, ' 6']],
  ar: [[/f′/g, ' f prime '], [/²/g, ' أس 2 '], [/³/g, ' أس 3 '], [/×/g, ' ضرب '], [/÷/g, ' على '], [/=/g, ' كتساوي '], [/→|←/g, '، '], [/Ω/g, ' أوم'], [/₁₂/g, ' 12'], [/₂/g, ' 2'], [/₆/g, ' 6']],
};
let token = 0;
/** Speak; resolves true when finished, false if nothing could be said or it was stopped. */
export function speak(text, lang, { rate = 1, onProgress } = {}) {
  const me = ++token, arabic = /[\u0600-\u06ff]/.test(text), base = arabic ? 'ar' : lang === 'en' ? 'en' : 'fr';
  let s = text; for (const [a, b] of [...SAY[base]].sort((x, y) => y[0].source.length - x[0].source.length)) s = s.replace(a, b);
  if (caps.tts) return tts.speak(s.slice(0, 2000), { rate: Math.min(1.5, Math.max(0.7, rate)), language: base }).then(() => me === token, () => false);
  if (!synth || !voices().length) return Promise.resolve(false);
  const v = arabic ? pick('ar-ma') || pick('ar') : pick(base);
  if (!v) return Promise.resolve(false);
  if (lang === 'da' && !arabic) s = frenchify(s);
  synth.cancel();
  return new Promise(res => {
    const u = new SpeechSynthesisUtterance(s); u.voice = v; u.lang = v.lang; u.rate = rate;
    u.onboundary = e => me === token && onProgress?.(e.charIndex / s.length);
    u.onend = () => res(me === token); u.onerror = () => res(false);
    window.__utter = u; // keeps Chrome from collecting it mid-sentence
    synth.speak(u);
  });
}
export function hush() { token++; if (caps.tts) try { tts.stop(); } catch { /* idle */ } synth?.cancel(); }

// --- dictation (web edition) ---
export function dictate(onText, onState) {
  if (!dict) return null; let done = '';
  const offs = [dict.onPartial(({ text }) => onText(done + text)), dict.onFinal(({ text }) => { done += text + ' '; onText(done); }), dict.onState(({ state }) => onState(state === 'listening'))];
  dict.start().catch(() => onState(false));
  return () => { dict.stop().catch(() => {}); offs.forEach(o => typeof o === 'function' && o()); };
}

// --- sounds, synthesised so nothing has to be downloaded ---
let ac; const ctx = () => (ac ??= new AudioContext());
export function beep(kind) {
  try {
    const c = ctx(), now = c.currentTime, note = (f, t, d, type = 'sine', g = 0.12) => { const o = c.createOscillator(), a = c.createGain(); o.type = type; o.frequency.value = f; a.gain.setValueAtTime(g, now + t); a.gain.exponentialRampToValueAtTime(0.0001, now + t + d); o.connect(a).connect(c.destination); o.start(now + t); o.stop(now + t + d); };
    if (kind === 'click') { note(1900, 0, 0.025, 'square', 0.05); note(900, 0.03, 0.03, 'square', 0.04); }
    if (kind === 'ok') { note(660, 0, 0.14); note(990, 0.1, 0.24); }
    if (kind === 'ko') note(170, 0, 0.28, 'triangle', 0.16);
    if (kind === 'horn') { note(415, 0, 0.16, 'sawtooth', 0.05); note(523, 0, 0.16, 'sawtooth', 0.05); }
    if (kind === 'end') [523, 659, 784, 1047].forEach((f, i) => note(f, i * 0.16, 0.5));
  } catch { /* no audio device */ }
}
let amb = null;
export function ambience(kind) {
  try {
    amb?.stop(); amb = null; if (!kind) return;
    const c = ctx(), len = c.sampleRate * 8, buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0); let last = 0;
    for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = kind === 'rain' ? w * 0.35 + last * 1.5 + (Math.random() < 0.0004 ? w * 1.2 : 0) : last * 3.4; }
    for (let i = 0; i < 4000; i++) { const k = i / 4000; d[i] = d[i] * k + d[len - 4000 + i] * (1 - k); }
    const src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); src.buffer = buf; src.loop = true; src.loopEnd = (len - 4000) / c.sampleRate;
    f.type = 'lowpass'; f.frequency.value = kind === 'rain' ? 5200 : kind === 'sea' ? 900 : 480; g.gain.value = kind === 'rain' ? 0.12 : 0.3;
    src.connect(f).connect(g).connect(c.destination); let lfo;
    if (kind === 'sea') { lfo = c.createOscillator(); const lg = c.createGain(); lfo.frequency.value = 0.11; lg.gain.value = 0.2; lfo.connect(lg).connect(g.gain); lfo.start(); }
    src.start(); amb = { stop() { src.stop(); lfo?.stop(); } };
  } catch { /* no audio device */ }
}

export const openVideos = q => (native ? native.videos(q) : null);
export const videoUrl = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
