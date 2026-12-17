// Winner Takes All: the recurring pieces (the pitch and its 150 points, the gold competitors, the rule card, the
// league table), maths text with real sub/superscripts and stacked fractions, and every computed number the
// scenes show. Numbers come from data.json (the storyboard's DATA block plus build-time runs, tools/mkdata.cjs)
// and are checked here: a failed check stops the bundle.
import React from 'react';
import {C, FONT, MONO, rgba, useS, CL, interpolate} from './kit';
import RAW from './data.json';

type K = string | number;
export type V2 = [number, number];
export const DATA = RAW as any;
const assert = (c: boolean, m: string) => { if (!c) throw new Error('motifs check failed: ' + m); };
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const GROUP = [C.blue, C.violet, C.cyan];
export const MF = `${MONO}, ${FONT}`;
export const dist = (a: V2, b: V2) => Math.hypot(a[0] - b[0], a[1] - b[1]);
export const nearest = (M: V2[], x: V2) => { let b = 0; M.forEach((c, i) => { if (dist(c, x) < dist(M[b], x)) b = i; }); return b; };

// ---------------------------------------------------------------- data and checks
export const X: V2[] = DATA.X;
export const LAB: number[] = DATA.lab;
export const M0: V2[] = DATA.M0;
export const MB: V2[] = DATA.Mb;
export const MK: V2[] = DATA.Mk;
export const TRAJ: V2[][] = DATA.traj;
export const ITERS: V2[][] = DATA.batchIters;
assert(X.length === 150 && [0, 1, 2].every(g => LAB.filter(l => l === g).length === 50), '150 points, 50 per group');
assert(MB.every((m, i) => dist(m, ITERS[ITERS.length - 1][i]) < 0.01), 'batch iterations end at Mb');
assert(MK.every((m, i) => dist(m, TRAJ[TRAJ.length - 1][i]) < 0.01), 'online run ends at Mk');
const E = (Cs: V2[]) => X.reduce((s, x) => s + dist(Cs[nearest(Cs, x)], x) ** 2, 0);
export const E_BATCH = Math.round(E(MB)), E_ONLINE = Math.round(E(MK));
assert(E_BATCH === 77 && E_ONLINE === 83, 'errors 83 and 77');
assert(DATA.winsd.join() === '150,150,150,0', 'dead-unit wins');
assert(DATA.art2.found.length === 3 && DATA.art1.found.length === 13, 'ART 3 and 13 units');
assert(DATA.bell.map((v: number) => v.toFixed(2)).join() === '1.00,0.61,0.14,0.01', 'bell heights');
// S1-2 illustration
export const SK_M: V2[] = [[-1.6, 1.2], [1.4, 1.4], [0.2, -1.6]];
export const SK_X: V2 = [1.0, -0.3];
export const SK_D = SK_M.map(m => dist(m, SK_X));
assert(SK_D.map(d => d.toFixed(2)).join() === '3.00,1.75,1.53', 'S1-2 distances');
export const SK_NEW: V2 = [SK_M[2][0] + 0.4 * (SK_X[0] - SK_M[2][0]), SK_M[2][1] + 0.4 * (SK_X[1] - SK_M[2][1])];
assert(SK_NEW[0].toFixed(2) === '0.52' && SK_NEW[1].toFixed(2) === '-1.08', 'S1-2 step');
// S1-5 chase: share of the distance covered by eta = 0.005
const BM: V2 = [DATA.B.reduce((s: number, p: V2) => s + p[0], 0) / DATA.B.length, DATA.B.reduce((s: number, p: V2) => s + p[1], 0) / DATA.B.length];
export const B_MEAN = BM;
const cs = DATA.chaseSmall as V2[];
export const SMALL_SHARE = Math.round(100 * (dist(cs[0], BM) - dist(cs[cs.length - 1], BM)) / dist(cs[0], BM));
assert(SMALL_SHARE === 46, `eta 0.005 covers 46 % (got ${SMALL_SHARE})`);
// S1-6 knockout rounds
export const ROUNDS: number[][] = (() => {
  const r = [[0.6, 0.9, 0.4]];
  for (let k = 0; k < 3; k++) { const a = r[r.length - 1]; const s = a.reduce((p, q) => p + q, 0); r.push(a.map(v => Math.max(0, 1.2 * v - 0.4 * (s - v)))); }
  return r;
})();
assert(ROUNDS.map(a => a.map(v => v.toFixed(2)).join(' ')).join('|') === '0.60 0.90 0.40|0.20 0.68 0.00|0.00 0.74 0.00|0.00 0.88 0.00', 'knockout rounds');
// S1-6 two centers
export const TWO = (() => {
  const x: V2 = [1, 0], m1: V2 = [0.9, 0.1], m2: V2 = [2, 1];
  const dot = (a: V2, b: V2) => a[0] * b[0] + a[1] * b[1], n = (a: V2): V2 => { const l = Math.hypot(a[0], a[1]); return [a[0] / l, a[1] / l]; };
  return {x, m1, m2, d1: dot(m1, x), d2: dot(m2, x), e1: dist(m1, x), e2: dist(m2, x), n1: dot(n(m1), x), n2: dot(n(m2), x), u1: n(m1), u2: n(m2)};
})();
assert([TWO.d1.toFixed(1), TWO.d2.toFixed(1), TWO.e1.toFixed(2), TWO.e2.toFixed(2), TWO.n1.toFixed(2), TWO.n2.toFixed(2)].join() === '0.9,2.0,0.14,1.41,0.99,0.89', 'two centers');
// S1-7 weight bar
export const HEBB = Array.from({length: 24}, (_, n) => 0.16 * (n + 1));
export const BRAKE = (() => { const o: number[] = []; let m = 0; for (let n = 0; n < 24; n++) { m = m + 0.2 * (0.8 - m); o.push(m); } return o; })();
assert(BRAKE.slice(0, 3).map(v => v.toFixed(2)).join() === '0.16,0.29,0.39', 'brake values');
// pause answers
assert(0.25 * 2 + 2 === 2.5 && 2 + 0.25 * -2 === 1.5, 'pause 1');
assert((Math.exp(-0.5) * 0.5).toFixed(2) === '0.30' && Math.exp(-0.5).toFixed(2) === '0.61', 'pause 3');
// ART runs: unit positions after each point
export const artRun = (rho: number) => {
  const U: V2[] = [], hist: V2[][] = [], born: number[] = [], win: number[] = [];
  X.forEach((x, t) => {
    if (!U.length) { U.push([x[0], x[1]]); born.push(t); win.push(0); }
    else {
      const i = nearest(U, x);
      if (dist(U[i], x) > rho) { U.push([x[0], x[1]]); born.push(t); win.push(U.length - 1); }
      else { U[i] = [U[i][0] + 0.1 * (x[0] - U[i][0]), U[i][1] + 0.1 * (x[1] - U[i][1])]; win.push(-1 - i); }
    }
    hist.push(U.map(p => [p[0], p[1]] as V2));
  });
  return {hist, born, win};
};
export const ART2 = artRun(2), ART1 = artRun(1);
assert(ART2.born.length === 3 && ART1.born.length === 13, 'ART recount');
// SOM data
export const RING: V2[] = DATA.ring;
export const SOM1: Record<string, V2[]> = DATA.som1;
export const NONB: V2[] = DATA.noNb;
export const SQ: V2[] = DATA.U;
export const SOM2: Record<string, V2[]> = DATA.som2;
/** Two nearby points in the square whose winners (after 8,000 updates) are grid neighbours. */
export const PAIR = (() => {
  const net = SOM2['8000'];
  const a: V2 = [0.44, 0.50], b: V2 = [0.51, 0.51];
  const ia = nearest(net, a), ib = nearest(net, b);
  const ga = [Math.floor(ia / 8), ia % 8], gb = [Math.floor(ib / 8), ib % 8];
  assert(Math.abs(ga[0] - gb[0]) + Math.abs(ga[1] - gb[1]) === 1, `pair winners adjacent (${ga} ${gb})`);
  return {a, b, ia, ib};
})();

// ---------------------------------------------------------------- geometry
export type Pl = {cx: number; cy: number; k: number};
export const toS = (pl: Pl, p: V2): V2 => [pl.cx + pl.k * p[0], pl.cy - pl.k * p[1]];
type Poly = V2[];
const clipHalf = (poly: Poly, a: V2, b: V2): Poly => {
  // keep points nearer to a than to b
  const n: V2 = [b[0] - a[0], b[1] - a[1]], c = (b[0] * b[0] + b[1] * b[1] - a[0] * a[0] - a[1] * a[1]) / 2;
  const f = (p: V2) => c - (n[0] * p[0] + n[1] * p[1]);
  const out: Poly = [];
  for (let i = 0; i < poly.length; i++) {
    const p = poly[i], q = poly[(i + 1) % poly.length], fp = f(p), fq = f(q);
    if (fp >= 0) out.push(p);
    if ((fp >= 0) !== (fq >= 0)) { const t = fp / (fp - fq); out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]); }
  }
  return out;
};
/** Voronoi cells of the centers, clipped to a box [x0, y0, x1, y1] in data units. */
export const cells = (Ms: V2[], box: [number, number, number, number]): Poly[] => Ms.map((m, i) => {
  let poly: Poly = [[box[0], box[1]], [box[2], box[1]], [box[2], box[3]], [box[0], box[3]]];
  Ms.forEach((o, j) => { if (j !== i) poly = clipHalf(poly, m, o); });
  return poly;
});
export const polyD = (pl: Pl, poly: Poly) => poly.map((p, i) => { const s = toS(pl, p); return `${i ? 'L' : 'M'}${s[0].toFixed(1)},${s[1].toFixed(1)}`; }).join('') + 'Z';
export const lineD = (pts: V2[]) => pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join('');
/** The first fraction t (0..1) of a polyline, as screen points. */
export const partial = (pts: V2[], t: number): V2[] => {
  if (t <= 0) return [pts[0]];
  const f = t * (pts.length - 1), n = Math.floor(f), r = f - n;
  const o = pts.slice(0, n + 1);
  if (n < pts.length - 1) o.push([lerp(pts[n][0], pts[n + 1][0], r), lerp(pts[n][1], pts[n + 1][1], r)]);
  return o;
};
export const along = (pts: V2[], t: number): V2 => { const p = partial(pts, clamp01(t)); return p[p.length - 1]; };

// ---------------------------------------------------------------- text and maths
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; mono?: boolean; o?: number; center?: boolean; right?: boolean; width?: number; lh?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, s = 30, c = C.text, w = 600, mono, o = 1, center, right, width, lh = 1.2, style, children}) => {
    const W = width ?? 900;
    const left = center ? x - W / 2 : right ? x - W : x;
    return <div style={{position: 'absolute', left, top: y, width: center || right || width ? W : undefined, textAlign: center ? 'center' : right ? 'right' : undefined, opacity: o, color: c, fontFamily: mono ? MF : FONT, fontSize: s, fontWeight: w, lineHeight: lh, whiteSpace: width ? 'normal' : 'nowrap', ...style}}>{children}</div>;
  };

/** Maths with real scripts: 'm_i', 'b_i^t', 'x_{j}', 'm_{ij}'. Superscript digits may be written as ² directly. */
export const mx = (str: string, key: string | number = 0): React.ReactNode[] => {
  const out: React.ReactNode[] = [];
  let buf = '', i = 0, k = 0;
  const arg = () => {
    if (str[i] === '{') { const j = str.indexOf('}', i); const a = str.slice(i + 1, j); i = j + 1; return a; }
    const cp = str.codePointAt(i)!; const ch = String.fromCodePoint(cp); i += ch.length; return ch;
  };
  while (i < str.length) {
    const ch = str[i];
    if (ch === '_' || ch === '^') {
      if (buf) { out.push(buf); buf = ''; }
      i++;
      let sub: string | null = null, sup: string | null = null;
      if (ch === '_') sub = arg(); else sup = arg();
      if (str[i] === '_' && sub === null) { i++; sub = arg(); } else if (str[i] === '^' && sup === null) { i++; sup = arg(); }
      const kk = `${key}-${k++}`;
      if (sub !== null && sup !== null) {
        out.push(<span key={kk} style={{display: 'inline-flex', flexDirection: 'column', verticalAlign: 'baseline', position: 'relative', top: '-0.42em', fontSize: '0.62em', lineHeight: 1.0, marginLeft: '0.04em', marginRight: '0.04em'}}><span>{sup}</span><span>{sub}</span></span>);
      } else if (sub !== null) {
        out.push(<span key={kk} style={{fontSize: '0.64em', position: 'relative', top: '0.34em', marginLeft: '0.02em', marginRight: '0.03em'}}>{sub}</span>);
      } else {
        out.push(<span key={kk} style={{fontSize: '0.64em', position: 'relative', top: '-0.5em', marginLeft: '0.02em'}}>{sup}</span>);
      }
    } else if (ch === '‖') {
      if (buf) { out.push(buf); buf = ''; }
      out.push(<span key={`${key}-n${k++}`} style={{fontFamily: FONT, fontWeight: 500, letterSpacing: '-0.06em', marginRight: '0.08em'}}>||</span>);
      i++;
    } else { buf += ch; i++; }
  }
  if (buf) out.push(buf);
  return out;
};
export type MPart = string | React.ReactElement | {t: string | React.ReactElement; c?: string; o?: number; box?: string; w?: number; bg?: string};
/** A line of maths. Parts can be coloured, dimmed or boxed separately. */
export const Mx: React.FC<{parts: MPart[] | string; s?: number; c?: string; w?: number; style?: React.CSSProperties}> = ({parts, s = 40, c = C.text, w = 600, style}) => {
  const ps = typeof parts === 'string' ? [parts] : parts;
  return (
    <span style={{fontFamily: MF, fontSize: s, fontWeight: w, color: c, whiteSpace: 'nowrap', lineHeight: 1.3, ...style}}>
      {ps.map((p, i) => {
        if (typeof p === 'string') return <React.Fragment key={i}>{mx(p, i)}</React.Fragment>;
        if (React.isValidElement(p)) return <React.Fragment key={i}>{p}</React.Fragment>;
        const q = p as any;
        const inner = typeof q.t === 'string' ? mx(q.t, i) : q.t;
        return <span key={i} style={{color: q.c ?? c, opacity: q.o ?? 1, fontWeight: q.w ?? w, background: q.bg, outline: q.box ? `3px solid ${q.box}` : undefined, outlineOffset: q.box ? 4 : undefined, borderRadius: 6}}>{inner}</span>;
      })}
    </span>
  );
};
/** A stacked fraction, inline. */
export const Fr: React.FC<{n: React.ReactNode; d: React.ReactNode; c?: string; o?: number; s?: number}> = ({n, d, c, o = 1, s = 0.78}) => (
  <span style={{display: 'inline-flex', flexDirection: 'column', alignItems: 'center', verticalAlign: '0.42em', fontSize: `${s}em`, lineHeight: 1.08, margin: '0 0.12em', color: c, opacity: o}}>
    <span style={{padding: '0 0.12em'}}>{n}</span>
    <span style={{alignSelf: 'stretch', height: 0, borderTop: `0.07em solid currentColor`}} />
    <span style={{padding: '0 0.12em'}}>{d}</span>
  </span>
);

/** Absolutely placed maths line. */
export const Eq: React.FC<{x: number; y: number; at?: K; d?: number; out?: K; parts: MPart[] | string; s?: number; c?: string; center?: boolean; o?: number}> = ({x, y, at = 0, d = 0, out, parts, s = 40, c, center, o = 1}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.ease(at, 14, d) * (out === undefined ? 1 : 1 - S.lin(out, 10));
  return <div style={{position: 'absolute', left: center ? x - 800 : x, top: y, width: center ? 1600 : undefined, textAlign: center ? 'center' : undefined, opacity: p * o, transform: `translateY(${(1 - p) * 16}px)`}}><Mx parts={parts} s={s} c={c} /></div>;
};

/** A caption that fades in on a key (and out on another). */
export const Cap: React.FC<{x: number; y: number; at?: K; d?: number; out?: K; s?: number; c?: string; w?: number; mono?: boolean; center?: boolean; right?: boolean; width?: number; o?: number; children?: React.ReactNode}> = ({at = 0, d = 0, out, o = 1, ...r}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.lin(at, 12, d) * (out === undefined ? 1 : 1 - S.lin(out, 10));
  return <Tx {...r} o={p * o} />;
};

// ---------------------------------------------------------------- the pitch, points and competitors
/** The plane: a rounded card with a faint unit grid. box in data units [x0, y0, x1, y1]. */
export const Pitch: React.FC<{pl: Pl; box: [number, number, number, number]; o?: number; grid?: boolean}> = ({pl, box, o = 1, grid = true}) => {
  const a = toS(pl, [box[0], box[3]]), b = toS(pl, [box[2], box[1]]);
  const xs: number[] = [], ys: number[] = [];
  for (let v = Math.ceil(box[0]); v <= box[2]; v++) xs.push(v);
  for (let v = Math.ceil(box[1]); v <= box[3]; v++) ys.push(v);
  return (
    <g opacity={o}>
      <rect x={a[0]} y={a[1]} width={b[0] - a[0]} height={b[1] - a[1]} rx={22} fill={rgba('#ffffff', 0.025)} stroke={C.line} strokeWidth={2.5} />
      {grid ? xs.map(v => { const p = toS(pl, [v, 0]); return <line key={'x' + v} x1={p[0]} y1={a[1] + 4} x2={p[0]} y2={b[1] - 4} stroke={rgba('#ffffff', v === 0 ? 0.07 : 0.035)} strokeWidth={1.5} />; }) : null}
      {grid ? ys.map(v => { const p = toS(pl, [0, v]); return <line key={'y' + v} x1={a[0] + 4} y1={p[1]} x2={b[0] - 4} y2={p[1]} stroke={rgba('#ffffff', v === 0 ? 0.07 : 0.035)} strokeWidth={1.5} />; }) : null}
    </g>
  );
};
/** A gold center with a jersey number. ring: an outline colour (green for the winner). */
export const Ctr: React.FC<{p: V2; n?: React.ReactNode; r?: number; o?: number; ring?: string; fill?: string; hollow?: boolean; s?: number}> = ({p, n, r = 22, o = 1, ring, fill = C.gold, hollow, s = 1}) => (
  <g opacity={o} transform={`translate(${p[0]},${p[1]}) scale(${s})`}>
    {ring ? <circle r={r + 7} fill="none" stroke={ring} strokeWidth={5} /> : null}
    <circle r={r} fill={hollow ? rgba(fill, 0.12) : fill} stroke={hollow ? fill : C.bg} strokeWidth={hollow ? 4 : 3} />
    {n !== undefined ? <text y={r * 0.38} textAnchor="middle" fill={hollow ? fill : C.bg} fontFamily={MONO} fontWeight={800} fontSize={Math.max(22, r * 1.05)}>{n}</text> : null}
  </g>
);
/** A hollow point x. */
export const XPt: React.FC<{p: V2; o?: number; r?: number; c?: string; label?: string; lx?: number; ly?: number; ls?: number}> = ({p, o = 1, r = 12, c = C.text, label, lx = 18, ly = -16, ls = 32}) => (
  <g opacity={o}>
    <circle cx={p[0]} cy={p[1]} r={r} fill={rgba(c, 0.1)} stroke={c} strokeWidth={4} />
    {label ? <text x={p[0] + lx} y={p[1] + ly} fill={c} fontFamily={MONO} fontWeight={700} fontSize={ls}>{label}</text> : null}
  </g>
);

// ---------------------------------------------------------------- the rule card and the league table
export const RuleCard: React.FC<{x: number; y: number; at?: K; d?: number; parts: MPart[]; s?: number; o?: number; c?: string; pad?: string; children?: React.ReactNode}> = ({x, y, at = 0, d = 0, parts, s = 44, o = 1, c = C.green, pad = '16px 28px', children}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.sp(at, d);
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: Math.min(1, p * 1.5) * o, transform: `scale(${0.85 + 0.15 * p})`, transformOrigin: 'left center'}}>
      <div style={{display: 'inline-block', padding: pad, borderRadius: 18, background: rgba(c, 0.1), border: `3px solid ${c}`, boxShadow: '0 16px 40px rgba(0,0,0,0.4)'}}>
        <Mx parts={parts} s={s} c={C.text} />
        {children}
      </div>
    </div>
  );
};
export const RULE: MPart[] = ['Δm_i = η b_i (x − m_i)'];

export type LRow = {n: React.ReactNode; v: React.ReactNode; c?: string; o?: number; bg?: string; extra?: React.ReactNode};
/** The league table: one row per unit, a value column. */
export const League: React.FC<{x: number; y: number; w?: number; head?: [string, string]; rows: LRow[]; s?: number; rh?: number; o?: number; title?: string}> = ({x, y, w = 420, head = ['unit', 'wins'], rows, s = 30, rh = 54, o = 1, title}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, borderRadius: 16, overflow: 'hidden', border: `2px solid ${rgba(C.slate, 0.6)}`, background: C.panel, boxShadow: '0 14px 36px rgba(0,0,0,0.4)', fontFamily: FONT}}>
    {title ? <div style={{padding: '8px 18px', fontSize: 26, fontWeight: 800, color: C.slate, letterSpacing: 1.5, textTransform: 'uppercase', borderBottom: `2px solid ${C.line}`}}>{title}</div> : null}
    <div style={{display: 'flex', height: rh * 0.8, alignItems: 'center', padding: '0 18px', fontSize: 24, fontWeight: 700, color: C.dim, borderBottom: `2px solid ${C.line}`}}>
      <div style={{flex: 1}}>{head[0]}</div><div>{head[1]}</div>
    </div>
    {rows.map((r, i) => (
      <div key={i} style={{display: 'flex', height: rh, alignItems: 'center', padding: '0 18px', fontSize: s, fontWeight: 700, color: r.c ?? C.text, opacity: r.o ?? 1, background: r.bg, borderTop: i ? `1px solid ${C.line}` : undefined, position: 'relative'}}>
        <div style={{flex: 1, display: 'flex', alignItems: 'center', gap: 12}}>{r.n}</div>
        <div style={{fontFamily: MF}}>{r.v}</div>
        {r.extra}
      </div>
    ))}
  </div>
);
/** A little gold disc with a number, for tables and captions (HTML). */
export const Jersey: React.FC<{n: React.ReactNode; c?: string; size?: number; hollow?: boolean}> = ({n, c = C.gold, size = 36, hollow}) => (
  <span style={{display: 'inline-flex', width: size, height: size, borderRadius: '50%', alignItems: 'center', justifyContent: 'center', background: hollow ? 'transparent' : c, border: hollow ? `3px dashed ${c}` : undefined, color: hollow ? c : C.bg, fontFamily: MONO, fontWeight: 800, fontSize: Math.max(22, size * 0.62), boxSizing: 'border-box'}}>{n}</span>
);

/** Keyed opacity in and out. */
export const useFade = () => {
  const S = useS();
  return (at: K, out?: K, dur = 12, d = 0) => (S.on(at, d) ? S.lin(at, dur, d) : 0) * (out === undefined ? 1 : 1 - S.lin(out, 10));
};
export const mix = (a: string, b: string, t: number) => {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const ch = (s: number) => Math.round(lerp((pa >> s) & 255, (pb >> s) & 255, clamp01(t)));
  return `#${((ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).padStart(6, '0')}`;
};
export {interpolate, CL};
