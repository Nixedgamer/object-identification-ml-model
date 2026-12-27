// Small safe math parser: "a*x^2 + sin(2x)" -> function. Never evaluates code.
const FN = { sin: Math.sin, cos: Math.cos, tan: Math.tan, exp: Math.exp, ln: Math.log, log: Math.log10, sqrt: Math.sqrt, abs: Math.abs };
const CONST = { pi: Math.PI, e: Math.E };

export function compile(src) {
  const toks = [];
  const re = /\s*(?:(\d+\.?\d*|\.\d+)|([a-z]+)|(.))/gyi;
  let m;
  const s = String(src).trim().replace(/−/g, '-').replace(/·|×/g, '*');
  while (re.lastIndex < s.length && (m = re.exec(s))) {
    if (m[1]) toks.push({ n: +m[1] });
    else if (m[2]) {
      const w = m[2].toLowerCase();
      if (FN[w] || w in CONST) toks.push({ w });
      else for (const c of m[2]) toks.push({ w: c }); // "ax" -> a*x
    } else if (m[3].trim()) toks.push({ o: m[3] });
  }
  let i = 0;
  const peek = o => toks[i] && toks[i].o === o;
  const eat = o => (peek(o) ? (i++, true) : false);
  const startsAtom = () => toks[i] && (toks[i].n !== undefined || toks[i].w || toks[i].o === '(');
  function sum() {
    let a = prod();
    for (;;) {
      if (eat('+')) { const l = a, r = prod(); a = v => l(v) + r(v); }
      else if (eat('-')) { const l = a, r = prod(); a = v => l(v) - r(v); }
      else return a;
    }
  }
  function prod() {
    let a = unary();
    for (;;) {
      if (eat('*')) { const l = a, r = unary(); a = v => l(v) * r(v); }
      else if (eat('/')) { const l = a, r = unary(); a = v => l(v) / r(v); }
      else if (startsAtom()) { const l = a, r = pow(); a = v => l(v) * r(v); }
      else return a;
    }
  }
  function unary() {
    if (eat('-')) { const r = unary(); return v => -r(v); }
    if (eat('+')) return unary();
    return pow();
  }
  function pow() {
    const b = atom();
    if (eat('^')) { const e = unary(); return v => Math.pow(b(v), e(v)); }
    return b;
  }
  function atom() {
    const t = toks[i++];
    if (!t) throw new Error('unexpected end');
    if (t.n !== undefined) return () => t.n;
    if (t.w) {
      if (FN[t.w]) {
        if (!eat('(')) throw new Error('missing ( after ' + t.w);
        const a = sum();
        if (!eat(')')) throw new Error('missing )');
        return v => FN[t.w](a(v));
      }
      if (t.w in CONST) return () => CONST[t.w];
      return v => (t.w in v ? v[t.w] : NaN);
    }
    if (t.o === '(') { const a = sum(); if (!eat(')')) throw new Error('missing )'); return a; }
    throw new Error('unexpected ' + t.o);
  }
  const f = sum();
  if (i < toks.length) throw new Error('unexpected ' + (toks[i].o || toks[i].w || toks[i].n));
  return f;
}
