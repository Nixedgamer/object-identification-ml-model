// Runs the vision model off the main thread. Photos never leave this device.
importScripts('ort.wasm.min.js');
let session, meta, names;
const DB = () => new Promise((ok, no) => {
  const r = indexedDB.open('object-spotter', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('files');
  r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
});
const cached = async key => { try { const d = await DB(); return await new Promise((ok, no) => { const r = d.transaction('files').objectStore('files').get(key); r.onsuccess = () => ok(r.result); r.onerror = no; }); } catch { return null; } };
const store = async (key, v) => { try { const d = await DB(); const t = d.transaction('files', 'readwrite').objectStore('files'); t.clear(); t.put(v, key); } catch {} };

async function get(url, onBytes) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(url + ' did not load (' + r.status + ')');
  if (!r.body || !onBytes) return new Uint8Array(await r.arrayBuffer());
  const parts = [], rd = r.body.getReader(); let n = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); n += value.length; onBytes(value.length); }
  const out = new Uint8Array(n); let o = 0; for (const p of parts) { out.set(p, o); o += p.length; } return out;
}

async function load() {
  meta = JSON.parse(new TextDecoder().decode(await get('names.json')));
  const raw = new Int8Array((await get('names.bin')).buffer), D = meta.dim;
  names = new Float32Array(raw.length);
  for (let i = 0; i < meta.names.length; i++) {
    let s = 0; for (let j = 0; j < D; j++) s += raw[i * D + j] ** 2; s = Math.sqrt(s);
    for (let j = 0; j < D; j++) names[i * D + j] = raw[i * D + j] / s;
  }
  const key = 'model-' + meta.modelBytes; let model = await cached(key);
  if (!model || model.length !== meta.modelBytes) {
    model = new Uint8Array(meta.modelBytes); let seen = 0, at = 0;
    for (let i = 0; i < meta.parts; i++) {
      const p = await get(`model-${i}.bin`, n => { seen += n; postMessage({ type: 'progress', done: seen, total: meta.modelBytes }); });
      model.set(p, at); at += p.length;
    }
    if (at !== meta.modelBytes) throw new Error('The model download was cut short');
    await store(key, model);
  }
  postMessage({ type: 'starting' });
  ort.env.wasm.numThreads = 1;
  ort.env.wasm.wasmBinary = (await get('ort-wasm-simd-threaded.wasm')).buffer;
  ort.env.wasm.wasmPaths = { mjs: new URL('ort-wasm-simd-threaded.mjs', self.location.href).href };
  session = await ort.InferenceSession.create(model, { executionProviders: ['wasm'] });
  postMessage({ type: 'ready', names: meta.names });
}

async function look({ id, pixels }) {
  const N = 256 * 256, x = new Float32Array(3 * N);
  for (let i = 0; i < N; i++) for (let c = 0; c < 3; c++) x[c * N + i] = pixels[i * 4 + c] / 255;
  const e = (await session.run({ image: new ort.Tensor('float32', x, [1, 3, 256, 256]) })).embedding.data;
  const D = meta.dim, sims = meta.names.map((_, i) => { let s = 0; for (let j = 0; j < D; j++) s += e[j] * names[i * D + j]; return s; });
  const top = Math.max(...sims), ex = sims.map(s => Math.exp(80 * (s - top))), sum = ex.reduce((a, b) => a + b);
  const guesses = ex.map((v, i) => ({ name: meta.names[i], p: v / sum })).sort((a, b) => b.p - a.p).slice(0, 5);
  postMessage({ type: 'seen', id, guesses, embedding: Array.from(e) });
}
onmessage = e => look(e.data).catch(err => postMessage({ type: 'error', id: e.data.id, message: String(err.message || err) }));
load().catch(err => postMessage({ type: 'error', message: String(err.message || err) }));
