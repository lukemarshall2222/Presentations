// The recurring pieces of Two Thirds Sure: the coin, the loss table, the posterior curves, the decision strip,
// and every number the scenes show, computed here and checked with asserts (a failed check stops the build).
import React from 'react';
import {HtmlInCanvas, random} from 'remotion';
import {C, FONT, MONO, rgba, useS} from './kit';

type K = string | number;
const assert = (c: boolean, m: string) => { if (!c) throw new Error('motifs check failed: ' + m); };
const near = (a: number, b: number, e = 1e-9) => Math.abs(a - b) < e;

// ---------------------------------------------------------------- palette
export const P = {
  raw: '#dfe5f5', c1: C.amber, c2: C.teal, c3: C.green, prob: C.violet, loss: C.red, doubt: C.slate, hum: C.blue, grey: '#5d6684',
};
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const rnd = (s: string | number) => random(s);
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const ck = (o: number, c: string = C.green, s = 40) => <span style={{color: c, fontWeight: 800, fontSize: s, opacity: o, fontFamily: FONT}}>✓</span>;
export const xx = (o: number, c: string = C.red, s = 40) => <span style={{color: c, fontWeight: 800, fontSize: s, opacity: o, fontFamily: FONT}}>✗</span>;

export const Fx: React.FC<{x?: number; y?: number; w: number; h: number; effects: any[]; children: React.ReactNode}> = ({x = 0, y = 0, w, h, effects, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
    <HtmlInCanvas width={w} height={h} effects={effects}>
      <div style={{position: 'relative', width: w, height: h}}>{children}</div>
    </HtmlInCanvas>
  </div>
);
/** "Illustration" badge. Never place it at a plot's top-left, where the y-label and arrow sit. */
export const Illus: React.FC<{x: number; y: number; t?: string; o?: number}> = ({x, y, t = 'illustration', o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: FONT, fontSize: 19, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px', whiteSpace: 'nowrap'}}>{t}</div>
);
export const Lbl: React.FC<{x: number; y: number; at?: K; d?: number; c?: string; s?: number; w?: number; center?: boolean; mono?: boolean; o?: number; children?: React.ReactNode}> = ({x, y, at = 0, d = 0, c = C.text, s = 28, w = 700, center, mono, o = 1, children}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.lin(at, 10, d);
  return <div style={{position: 'absolute', left: center ? x - 450 : x, top: y, width: center ? 900 : undefined, textAlign: center ? 'center' : undefined, opacity: p * o, fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, whiteSpace: 'nowrap'}}>{children}</div>;
};
/** Plain text block with an explicit colour (raw divs default to black). */
export const Txt: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; mono?: boolean; o?: number; center?: boolean; width?: number; children?: React.ReactNode}> = ({x, y, c = C.text, s = 28, w = 700, mono, o = 1, center, width, children}) => (
  <div style={{position: 'absolute', left: center ? x - (width || 600) / 2 : x, top: y, width: center ? width || 600 : width, textAlign: center ? 'center' : undefined, opacity: o, color: c, fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, whiteSpace: width ? 'normal' : 'nowrap', lineHeight: 1.2}}>{children}</div>
);

// ---------------------------------------------------------------- the coin (recurring element 1)
/** A coin seen face on. sx squashes its width (the 2D spin); face is H, T or any short text. */
export const Coin: React.FC<{x: number; y: number; r?: number; sx?: number; face?: string; c?: string; fs?: number}> = ({x, y, r = 70, sx = 1, face = '?', c = C.gold, fs}) => {
  const edge = Math.abs(sx) < 0.18;
  return (
    <g transform={`translate(${x} ${y}) scale(${Math.max(0.06, Math.abs(sx))} 1)`}>
      <circle r={r} fill={rgba(c, 0.22)} stroke={c} strokeWidth={6} />
      <circle r={r * 0.8} fill="none" stroke={rgba(c, 0.5)} strokeWidth={2.5} />
      {edge ? null : <text y={(fs || r * 0.8) * 0.36} textAnchor="middle" fill={c} fontFamily={face.length > 2 ? MONO : FONT} fontWeight={800} fontSize={fs || r * 0.8}>{face}</text>}
    </g>
  );
};

// ---------------------------------------------------------------- 1D plots (x in units, y 0..1)
export type Plot = {x: number; y: number; w: number; h: number};
export const sx_ = (p: Plot, v: number, lo = 0, hi = 100) => p.x + ((v - lo) / (hi - lo)) * p.w;
export const sy_ = (p: Plot, v: number, lo = 0, hi = 1) => p.y + p.h - ((v - lo) / (hi - lo)) * p.h;
export const Axes: React.FC<{p: Plot; xl?: string; yl?: string; o?: number; s?: number}> = ({p, xl = '', yl = '', o = 1, s = 26}) => (
  <g opacity={o}>
    <line x1={p.x} y1={p.y + p.h} x2={p.x + p.w + 18} y2={p.y + p.h} stroke={C.dim} strokeWidth={4} />
    <line x1={p.x} y1={p.y + p.h} x2={p.x} y2={p.y - 18} stroke={C.dim} strokeWidth={4} />
    <polygon points={`${p.x + p.w + 32},${p.y + p.h} ${p.x + p.w + 14},${p.y + p.h - 9} ${p.x + p.w + 14},${p.y + p.h + 9}`} fill={C.dim} />
    <polygon points={`${p.x},${p.y - 32} ${p.x - 9},${p.y - 14} ${p.x + 9},${p.y - 14}`} fill={C.dim} />
    {xl ? <text x={p.x + p.w} y={p.y + p.h + 44} textAnchor="end" fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={s}>{xl}</text> : null}
    {yl ? <text x={p.x + 16} y={p.y - 24} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={s}>{yl}</text> : null}
  </g>
);
/** A function drawn as a polyline over [lo, hi] in plot units. */
export const pathOf = (p: Plot, f: (v: number) => number, lo = 0, hi = 100, ylo = 0, yhi = 1, n = 160, xlo = 0, xhi = 100) => {
  let d = '';
  for (let i = 0; i <= n; i++) {
    const v = lo + ((hi - lo) * i) / n;
    d += `${i ? 'L' : 'M'}${sx_(p, v, xlo, xhi).toFixed(1)},${sy_(p, f(v), ylo, yhi).toFixed(1)}`;
  }
  return d;
};

// ---------------------------------------------------------------- Bayes: the loan (S0301–S0303)
export const npdf = (x: number, m: number, s: number) => Math.exp(-((x - m) ** 2) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI));
export const PRIOR1 = 0.2, PRIOR2 = 0.8;           // high-risk / low-risk share, for example
export const HILL1 = {m: 32, s: 11}, HILL2 = {m: 62, s: 14}; // income densities, for example (0..100 units)
export const X0 = 42;                               // this applicant's income
export const LIK1 = npdf(X0, HILL1.m, HILL1.s), LIK2 = npdf(X0, HILL2.m, HILL2.s);
export const EVID = PRIOR1 * LIK1 + PRIOR2 * LIK2;
export const POST1 = (PRIOR1 * LIK1) / EVID, POST2 = (PRIOR2 * LIK2) / EVID;
assert(near(POST1 + POST2, 1), 'posteriors add to 1');
assert(near(PRIOR1 + PRIOR2, 1), 'priors add to 1');
assert(LIK1 > LIK2 && POST1 < 0.5, 'the example shows a likelihood that favours class 1 while the prior keeps it below 1/2');

// ---------------------------------------------------------------- the disease (S0304), from the source's Exercise 1
export const D_PRIOR = 1e-6, D_SENS = 0.99, D_FP = 1e-3;
export const D_PT = D_SENS * D_PRIOR + D_FP * (1 - D_PRIOR);
export const D_POST = (D_SENS * D_PRIOR) / D_PT;
assert(near(D_PT, 0.001000989, 1e-12), 'P(t=1)');
assert(Math.abs(D_POST - 0.00098902) < 1e-7, 'P(d|t) = 0.00098902');
export const FIELD = {n: 1000, ax: 612, ay: 431}; // a 1000 x 1000 field; the amber (sick) person at (ax, ay)
export const FP_DOTS: [number, number][] = (() => {
  const out: [number, number][] = [];
  let i = 0;
  while (out.length < 1000) {
    const x = Math.floor(random('fp-x' + i) * FIELD.n), y = Math.floor(random('fp-y' + i) * FIELD.n); i++;
    if (Math.hypot(x - FIELD.ax, y - FIELD.ay) < 70) continue; // keep the lens area clear of violet
    out.push([x, y]);
  }
  return out;
})();
assert(FP_DOTS.length === 1000, 'exactly 1,000 healthy positives');

// ---------------------------------------------------------------- ten digit classes (S0401), for example
export const DIG_PRIOR = (() => { const r = [98, 112, 99, 102, 97, 90, 99, 104, 97, 102]; const s = r.reduce((a, b) => a + b, 0); return r.map(v => v / s); })();
export const DIG_LIK = [0.02, 0.38, 0.06, 0.02, 0.03, 0.01, 0.02, 0.62, 0.02, 0.14];
export const DIG_JOINT = DIG_PRIOR.map((p, i) => p * DIG_LIK[i]);
export const DIG_POST = (() => { const s = DIG_JOINT.reduce((a, b) => a + b, 0); return DIG_JOINT.map(v => v / s); })();
assert(near(DIG_PRIOR.reduce((a, b) => a + b, 0), 1), 'digit priors add to 1');
assert(near(DIG_POST.reduce((a, b) => a + b, 0), 1), 'digit posteriors add to 1');
assert(DIG_POST.indexOf(Math.max(...DIG_POST)) === 7, 'the 7 wins');

// ---------------------------------------------------------------- losses (S0502–S0504, S0602)
// Example for S0502 (not the pause's numbers): lambda12 = 4, lambda21 = 2, posteriors 0.4 / 0.6.
export const EX = {l12: 4, l21: 2, p1: 0.4};
export const EX_R1 = EX.l12 * (1 - EX.p1), EX_R2 = EX.l21 * EX.p1; // 2.4, 0.8
assert(near(EX_R1, 2.4) && near(EX_R2, 0.8) && EX_R2 < EX_R1, 'S0502 example: action 2 has the least risk');
// The source's Exercise 4: lambda12 = 10, lambda21 = 5; reject costs 1.
export const R1 = (p: number) => 10 * (1 - p), R2 = (p: number) => 5 * p, RREJ = 1;
export const T_23 = 2 / 3, T_HI = 9 / 10, T_LO = 1 / 5;
assert(near(R1(T_23), R2(T_23)), 'the lines cross at 2/3');
assert(near(R1(T_HI), RREJ) && near(R2(T_LO), RREJ), 'reject band edges at 1/5 and 9/10');
for (const p of [0.1, 0.19, 0.21, 0.5, 0.66, 0.68, 0.89, 0.91, 0.99]) {
  const two = p > T_23 ? 'a1' : 'a2';
  assert((R1(p) < R2(p) ? 'a1' : 'a2') === two, 'two-action rule at ' + p);
  const three = p > T_HI ? 'a1' : p < T_LO ? 'a2' : 'rej';
  const m = Math.min(R1(p), R2(p), RREJ);
  assert((m === R1(p) ? 'a1' : m === R2(p) ? 'a2' : 'rej') === three, 'three-action rule at ' + p);
}
// Posterior curves along an input x in [-3, 3], class 1 on the left (the source's two-class picture).
export const SIG = (x: number) => 1 / (1 + Math.exp(x / 0.5)); // P(C1|x)
export const XB_HALF = 0, XB_23 = 0.5 * Math.log(1 / 2), XB_HI = 0.5 * Math.log(1 / 9), XB_LO = 0.5 * Math.log(4);
assert(near(SIG(XB_23), 2 / 3) && near(SIG(XB_HI), 0.9) && near(SIG(XB_LO), 0.2), 'boundary positions');
assert(XB_23 < XB_HALF, 'the 2/3 boundary moves into class 1 (left)');

// ---------------------------------------------------------------- discriminants (S0701–S0703), for example
export const G3 = [{m: 24, s: 10, p: 0.35}, {m: 52, s: 9, p: 0.3}, {m: 78, s: 11, p: 0.35}];
export const g3 = (k: number, x: number) => G3[k].p * npdf(x, G3[k].m, G3[k].s) * 30; // scaled into 0..1
export const g3post = (k: number, x: number) => { const s = g3(0, x) + g3(1, x) + g3(2, x); return g3(k, x) / s; };
export const argmax3 = (x: number) => { const v = [0, 1, 2].map(k => g3(k, x)); return v.indexOf(Math.max(...v)); };
assert(argmax3(10) === 0 && argmax3(52) === 1 && argmax3(90) === 2, 'three regions along x');
// 2D, three classes: Gaussian blobs; a cell is rejected when its top posterior is below REJ2.
export const BLOBS = [{x: 30, y: 70, s: 13, c: P.c1}, {x: 70, y: 66, s: 13, c: P.c3}, {x: 46, y: 26, s: 13, c: P.c2}];
export const REJ2 = 0.62, GRID = 64;
export const CELLS: {i: number; j: number; k: number; rej: boolean; d: number}[] = (() => {
  const out = [];
  for (let i = 0; i < GRID; i++) for (let j = 0; j < GRID; j++) {
    const x = ((i + 0.5) / GRID) * 100, y = ((j + 0.5) / GRID) * 100;
    const v = BLOBS.map(b => Math.exp(-((x - b.x) ** 2 + (y - b.y) ** 2) / (2 * b.s * b.s)));
    const s = v[0] + v[1] + v[2];
    const k = v.indexOf(Math.max(...v));
    const d = Math.hypot(x - BLOBS[k].x, y - BLOBS[k].y);
    out.push({i, j, k, rej: v[k] / s < REJ2, d});
  }
  return out;
})();
assert(CELLS.some(c => c.rej) && CELLS.filter(c => c.rej).length < CELLS.length / 3, 'some, not most, cells are rejected');
// Two classes for S0703
export const gA = (x: number) => 0.55 * Math.exp(-((x - 35) ** 2) / (2 * 14 * 14)) + 0.08, gB = (x: number) => 0.6 * Math.exp(-((x - 68) ** 2) / (2 * 15 * 15)) + 0.06;
export const XZERO = (() => { let lo = 35, hi = 68; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (gA(m) - gB(m) > 0) lo = m; else hi = m; } return (lo + hi) / 2; })();

// ---------------------------------------------------------------- six baskets (S0801–S0902), from the source's Exercise 7
export const ITEMS = ['milk', 'bananas', 'chocolate'] as const;
export type Item = typeof ITEMS[number];
export const BASKETS: Item[][] = [['milk', 'bananas', 'chocolate'], ['milk', 'chocolate'], ['milk', 'bananas'], ['chocolate'], ['chocolate'], ['milk', 'chocolate']];
export const has = (b: Item[], s: Item[]) => s.every(i => b.includes(i));
export const count = (s: Item[]) => BASKETS.filter(b => has(b, s)).length;
export const support = (x: Item, y: Item) => count([x, y]) / 6;
export const confidence = (x: Item, y: Item) => count([x, y]) / count([x]);
export const lift = (x: Item, y: Item) => confidence(x, y) / (count([y]) / 6);
assert(count(['milk', 'bananas']) === 2 && count(['milk']) === 4 && count(['bananas']) === 2, 'milk/bananas counts');
assert(near(confidence('milk', 'bananas'), 2 / 4) && near(confidence('bananas', 'milk'), 1), 'confidences (source)');
assert(near(confidence('milk', 'chocolate'), 3 / 4) && near(confidence('chocolate', 'milk'), 3 / 5), 'confidences (source)');
assert(near(lift('milk', 'bananas'), 1.5) && near(lift('bananas', 'milk'), 1.5), 'lift 1.5');
assert(near(lift('milk', 'chocolate'), 0.9) && near(lift('chocolate', 'milk'), 0.9), 'lift 0.9');
assert(count(['chocolate']) === 5, '5 of 6 buy chocolate');
// Apriori with a minimum support of 2 baskets
export const MINSUP = 2, MINCONF = 0.7;
export const PAIRS: Item[][] = [['milk', 'bananas'], ['milk', 'chocolate'], ['bananas', 'chocolate']];
assert(ITEMS.every(i => count([i]) >= MINSUP), 'pass 1: all singles frequent');
assert(count(PAIRS[0]) === 2 && count(PAIRS[1]) === 3 && count(PAIRS[2]) === 1, 'pass 2 counts');
assert(count(['milk', 'bananas', 'chocolate']) === 1, 'the triple (pruned, never counted) would have support 1');
assert(confidence('milk', 'chocolate') >= MINCONF && confidence('chocolate', 'milk') < MINCONF, 'milk/chocolate rules');
assert(confidence('bananas', 'milk') >= MINCONF && confidence('milk', 'bananas') < MINCONF, 'milk/bananas rules');

// ---------------------------------------------------------------- the recommendation table (S0903), illustration
export const NC = 14, NI = 12;
export const U = Array.from({length: NC}, (_, i) => [i < 6 ? 0.8 + 0.2 * random('u0' + i) : 0.15 * random('u0' + i), i >= 5 ? 0.7 + 0.3 * random('u1' + i) : 0.1 * random('u1' + i)]);
export const V = [Array.from({length: NI}, (_, j) => (j < 4 ? 0.9 : 0.05)), Array.from({length: NI}, (_, j) => (j >= 6 && j < 10 ? 0.85 : 0.05))];
export const BOUGHT = U.map((u, i) => V[0].map((_, j) => u[0] * V[0][j] + u[1] * V[1][j] > 0.62 && random('b' + i + '_' + j) < 0.45));
assert(BOUGHT.flat().filter(Boolean).length < (NC * NI) / 3, 'the table is mostly empty');

// ---------------------------------------------------------------- small icons (illustration)
export const ItemIcon: React.FC<{k: Item | 'baby food' | 'diapers'; x: number; y: number; s?: number; o?: number}> = ({k, x, y, s = 1, o = 1}) => {
  const g = (children: React.ReactNode) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>{children}</g>;
  if (k === 'milk') return g(<><path d="M-14,-6 L-14,26 L14,26 L14,-6 L6,-18 L-6,-18 Z" fill="#eef2ff" stroke="#9fb3e8" strokeWidth={3} /><rect x={-10} y={2} width={20} height={12} rx={2} fill={C.blue} /><rect x={-6} y={-26} width={12} height={8} fill="#9fb3e8" /></>);
  if (k === 'bananas') return g(<><path d="M-22,-4 Q-6,26 22,-14 Q20,-4 14,4 Q-2,22 -22,-4 Z" fill="#ffd84d" stroke="#c9a227" strokeWidth={3} /><path d="M-18,-12 Q-2,16 24,-22 Q22,-12 16,-6 Q0,10 -18,-12 Z" fill="#ffe680" stroke="#c9a227" strokeWidth={3} /></>);
  if (k === 'chocolate') return g(<><rect x={-20} y={-16} width={40} height={34} rx={4} fill="#7b4a2e" stroke="#4d2c19" strokeWidth={3} /><line x1={-20} y1={0} x2={20} y2={0} stroke="#4d2c19" strokeWidth={2.5} /><line x1={-6} y1={-16} x2={-6} y2={18} stroke="#4d2c19" strokeWidth={2.5} /><line x1={8} y1={-16} x2={8} y2={18} stroke="#4d2c19" strokeWidth={2.5} /><rect x={-22} y={6} width={44} height={14} fill="#d33f49" /></>);
  if (k === 'baby food') return g(<><rect x={-16} y={-10} width={32} height={34} rx={6} fill="#ffe2b8" stroke="#d6a76b" strokeWidth={3} /><rect x={-18} y={-20} width={36} height={12} rx={3} fill="#5fe08a" /></>);
  return g(<><path d="M-24,-14 L24,-14 L18,14 Q0,26 -18,14 Z" fill="#e9f3ff" stroke="#8fb3e0" strokeWidth={3} /><circle cx={-12} cy={-4} r={3} fill="#8fb3e0" /><circle cx={12} cy={-4} r={3} fill="#8fb3e0" /></>);
};
/** A wicker basket drawn in SVG, with its items standing in it. */
export const Basket: React.FC<{x: number; y: number; items: string[]; n?: number; o?: number; lit?: boolean; s?: number}> = ({x, y, items, n, o = 1, lit, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {items.map((it, i) => <ItemIcon key={it} k={it as any} x={[[0], [-26, 26], [-44, 0, 44]][items.length - 1][i]} y={-30} s={1.05} />)}
    <path d="M-70,-12 L70,-12 L56,52 L-56,52 Z" fill={lit ? rgba(C.gold, 0.28) : rgba('#c59a5b', 0.22)} stroke={lit ? C.gold : '#c59a5b'} strokeWidth={4} strokeLinejoin="round" />
    {[0, 1, 2].map(r => <line key={r} x1={-66 + r * 3} y1={6 + r * 16} x2={66 - r * 3} y2={6 + r * 16} stroke={rgba('#c59a5b', 0.6)} strokeWidth={2.5} />)}
    <path d="M-52,-12 Q0,-78 52,-12" fill="none" stroke="#c59a5b" strokeWidth={5} />
    {n !== undefined ? <text x={0} y={86} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontWeight={700} fontSize={24}>{n}</text> : null}
  </g>
);
