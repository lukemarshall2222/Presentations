// Just Wiggly Enough: plot primitives, maths layout and the recurring elements (the twenty points on their cloth,
// the size tag, the tailor's tape) plus the tailoring props. Every number drawn comes from data.json.
import React from 'react';
import {evolvePath} from '@remotion/paths';
import {C, FONT, MONO, rgba, useS, CL, interpolate} from './kit';
import DATA from './data.json';

type K = string | number;
export const D: any = DATA;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const ease3 = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
export const fmt = (v: number, dp = 2) => (v < 0 ? '−' : '') + Math.abs(v).toFixed(dp);
export const npdf = (x: number, m: number, s: number) => Math.exp(-((x - m) ** 2) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI));
export const FM = `${MONO}, ${FONT}`;
export const INK = '#2b241a';        // dark ink on cream props
export const CREAM = '#efe4c8';      // tape and ticket
export const MANILA = '#d9c08a';     // hang tags
export const CHALK = '#f4f1ea';
export const G41 = Array.from({length: 41}, (_, i) => i * 0.125); // the stored curves' grid on [0, 5]

// ---------------------------------------------------------------- text
export const Txt: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; mono?: boolean; o?: number; center?: boolean; right?: boolean; width?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, c = C.text, s = 28, w = 600, mono, o = 1, center, right, width, style, children}) => {
    const W = width || 900;
    const left = center ? x - W / 2 : right ? x - W : x;
    return <div style={{position: 'absolute', left, top: y, width: center || right ? W : width, textAlign: center ? 'center' : right ? 'right' : undefined, opacity: o, color: c, fontFamily: mono ? FM : FONT, fontSize: s, fontWeight: w, whiteSpace: width && !center && !right ? 'normal' : 'nowrap', lineHeight: 1.22, ...style}}>{children}</div>;
  };
/** Text that fades in on a key (and out on another). */
export const Lbl: React.FC<{x: number; y: number; at?: K; d?: number; out?: K; c?: string; s?: number; w?: number; mono?: boolean; center?: boolean; right?: boolean; width?: number; o?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({at = 0, d = 0, out, o = 1, ...p}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    const v = S.lin(at, 10, d) * (out === undefined ? 1 : 1 - S.lin(out, 10)) * o;
    if (v <= 0) return null;
    return <Txt {...p} o={v} />;
  };

// ---------------------------------------------------------------- maths: sub/superscripts, fractions, hats, bars
/** Parses a formula string: x_i, x_{RSE}, x^2, x^{(t)}, r_i^t (stacked). Plain text otherwise. */
export const mx = (src: string, key = 'm'): React.ReactNode[] => {
  const out: React.ReactNode[] = [];
  let i = 0, buf = '', n = 0;
  const grab = (): string => {
    if (src[i] === '{') { const j = src.indexOf('}', i); const t = src.slice(i + 1, j); i = j + 1; return t; }
    const t = src[i]; i += 1; return t;
  };
  const flush = () => { if (buf) { out.push(buf); buf = ''; } };
  while (i < src.length) {
    const ch = src[i];
    if (ch === '_' || ch === '^') {
      i += 1;
      const a = grab();
      let sub = ch === '_' ? a : '', sup = ch === '^' ? a : '';
      if (src[i] === (ch === '_' ? '^' : '_')) { i += 1; const b = grab(); if (ch === '_') sup = b; else sub = b; }
      flush();
      if (sub && sup) out.push(<span key={key + n++} style={{display: 'inline-flex', flexDirection: 'column', verticalAlign: 'middle', fontSize: '0.62em', lineHeight: 1.0, marginLeft: '0.04em', position: 'relative', top: '0.12em'}}><span>{sup}</span><span>{sub}</span></span>);
      else if (sub) out.push(<span key={key + n++} style={{fontSize: '0.66em', position: 'relative', top: '0.34em', marginLeft: '0.02em'}}>{sub}</span>);
      else out.push(<span key={key + n++} style={{fontSize: '0.66em', position: 'relative', top: '-0.52em', marginLeft: '0.02em'}}>{sup}</span>);
    } else { buf += ch; i += 1; }
  }
  flush();
  return out;
};
/** A stacked fraction, inline. */
export const Fr: React.FC<{n: React.ReactNode; d: React.ReactNode; c?: string; s?: number}> = ({n, d, c, s = 0.86}) => (
  <span style={{display: 'inline-flex', flexDirection: 'column', alignItems: 'center', verticalAlign: 'middle', fontSize: `${s}em`, margin: '0 0.12em', lineHeight: 1.15}}>
    <span style={{padding: '0 0.15em'}}>{n}</span>
    <span style={{alignSelf: 'stretch', height: 0, borderTop: `0.07em solid ${c || 'currentColor'}`, margin: '0.08em 0'}} />
    <span style={{padding: '0 0.15em'}}>{d}</span>
  </span>
);
/** A letter with a hat drawn over it (an SVG chevron, not a combining mark). */
export const Hat: React.FC<{children: React.ReactNode}> = ({children}) => (
  <span style={{position: 'relative', display: 'inline-block'}}>
    <svg viewBox="0 0 20 8" style={{position: 'absolute', left: '8%', width: '84%', top: '-0.16em', height: '0.32em', overflow: 'visible'}}><polyline points="2,7 10,1.5 18,7" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" /></svg>
    {children}
  </span>
);
/** A letter with a bar drawn over it. */
export const Ov: React.FC<{children: React.ReactNode}> = ({children}) => (
  <span style={{position: 'relative', display: 'inline-block'}}>
    <span style={{position: 'absolute', left: '12%', right: '12%', top: '0.12em', height: 0, borderTop: '0.07em solid currentColor'}} />
    {children}
  </span>
);
/** A formula block, absolutely placed, mono with a sans fallback for any glyph mono lacks. */
export const Eq: React.FC<{x: number; y: number; s?: number; c?: string; o?: number; w?: number; center?: boolean; width?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, s = 36, c = C.text, o = 1, w = 500, center, width, style, children}) => (
    <div style={{position: 'absolute', left: center ? x - (width || 1200) / 2 : x, top: y, width: center ? width || 1200 : width, textAlign: center ? 'center' : undefined, opacity: o, color: c, fontFamily: FM, fontSize: s, fontWeight: w, whiteSpace: 'nowrap', lineHeight: 1.3, ...style}}>{children}</div>
  );
export const cs = (c: string, t: React.ReactNode, extra: React.CSSProperties = {}) => <span style={{color: c, ...extra}}>{t}</span>;

// ---------------------------------------------------------------- plots
export type Pl = {x: number; y: number; w: number; h: number; x0: number; x1: number; y0: number; y1: number};
export const PX = (p: Pl, v: number) => p.x + ((v - p.x0) / (p.x1 - p.x0)) * p.w;
export const PY = (p: Pl, v: number) => p.y + p.h - ((v - p.y0) / (p.y1 - p.y0)) * p.h;
/** Path through (xs, ys), drawn up to x = upto (interpolating the last segment). */
export const pathXY = (p: Pl, xs: number[], ys: number[], upto = Infinity, from = -Infinity) => {
  let d = '';
  for (let i = 0; i < xs.length; i++) {
    if (xs[i] < from) continue;
    if (xs[i] > upto) {
      if (i > 0 && xs[i - 1] <= upto && d) {
        const t = (upto - xs[i - 1]) / (xs[i] - xs[i - 1]);
        d += `L${PX(p, upto).toFixed(1)},${PY(p, lerp(ys[i - 1], ys[i], t)).toFixed(1)}`;
      }
      break;
    }
    d += `${d ? 'L' : 'M'}${PX(p, xs[i]).toFixed(1)},${PY(p, ys[i]).toFixed(1)}`;
  }
  return d;
};
export const pathF = (p: Pl, f: (v: number) => number, a: number, b: number, n = 160) => {
  let d = '';
  for (let i = 0; i <= n; i++) { const v = a + ((b - a) * i) / n; d += `${i ? 'L' : 'M'}${PX(p, v).toFixed(1)},${PY(p, f(v)).toFixed(1)}`; }
  return d;
};
/** Value of a gridded curve at x (linear interpolation). */
export const valAt = (xs: number[], ys: number[], x: number) => {
  if (x <= xs[0]) return ys[0];
  for (let i = 1; i < xs.length; i++) if (x <= xs[i]) return lerp(ys[i - 1], ys[i], (x - xs[i - 1]) / (xs[i] - xs[i - 1]));
  return ys[ys.length - 1];
};
/** A path that draws itself with evolvePath (progress 0..1). */
export const Draw: React.FC<{d: string; p: number; c: string; w?: number; o?: number; dash?: string; cap?: 'round' | 'butt'}> = ({d, p, c, w = 5, o = 1, dash, cap = 'round'}) => {
  if (p <= 0 || !d) return null;
  if (dash) return <path d={d} fill="none" stroke={c} strokeWidth={w} opacity={o * clamp01(p * 3)} strokeDasharray={dash} strokeLinecap={cap} />;
  const ev = evolvePath(Math.min(1, p), d);
  return <path d={d} fill="none" stroke={c} strokeWidth={w} opacity={o} strokeDasharray={ev.strokeDasharray} strokeDashoffset={ev.strokeDashoffset} strokeLinecap={cap} strokeLinejoin="round" />;
};
/** Plain axes with an arrow on each, optional labels and ticks. */
export const Axes: React.FC<{p: Pl; xl?: string; yl?: string; o?: number; xt?: number[]; yt?: number[]; dp?: number; zero?: boolean; s?: number}> = ({p, xl, yl, o = 1, xt = [], yt = [], dp = 0, zero, s = 24}) => {
  const by = zero ? PY(p, 0) : p.y + p.h;
  return (
    <g opacity={o}>
      <line x1={p.x} y1={by} x2={p.x + p.w + 14} y2={by} stroke={C.dim} strokeWidth={3} />
      <line x1={p.x} y1={p.y + p.h} x2={p.x} y2={p.y - 14} stroke={C.dim} strokeWidth={3} />
      <polygon points={`${p.x + p.w + 28},${by} ${p.x + p.w + 12},${by - 8} ${p.x + p.w + 12},${by + 8}`} fill={C.dim} />
      <polygon points={`${p.x},${p.y - 28} ${p.x - 8},${p.y - 12} ${p.x + 8},${p.y - 12}`} fill={C.dim} />
      {xt.map(v => <g key={'x' + v}><line x1={PX(p, v)} y1={p.y + p.h} x2={PX(p, v)} y2={p.y + p.h + 9} stroke={C.dim} strokeWidth={2} /><text x={PX(p, v)} y={p.y + p.h + 36} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={s}>{v.toFixed(dp)}</text></g>)}
      {yt.map(v => <g key={'y' + v}><line x1={p.x - 9} y1={PY(p, v)} x2={p.x} y2={PY(p, v)} stroke={C.dim} strokeWidth={2} /><text x={p.x - 16} y={PY(p, v) + 8} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={s}>{v.toFixed(dp)}</text></g>)}
      {xl ? <text x={p.x + p.w + 30} y={by + 44} textAnchor="end" fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={s + 2}>{xl}</text> : null}
      {yl ? <text x={p.x + 18} y={p.y - 18} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={s + 2}>{yl}</text> : null}
    </g>
  );
};

// ---------------------------------------------------------------- recurring element 1: the cloth and the points
/** SVG defs for the twill and paper textures; put once inside each <Svg> that uses them. */
export const Defs: React.FC = () => (
  <defs>
    <pattern id="twill" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
      <rect width="12" height="12" fill="#1d2027" />
      <rect width="12" height="4" fill="#23262e" />
      <rect y="6" width="12" height="1.2" fill="#2a2d35" />
    </pattern>
    <pattern id="tissue" width="10" height="10" patternUnits="userSpaceOnUse">
      <rect width="10" height="10" fill="#e9e1cf" />
      <circle cx="3" cy="4" r="0.7" fill="#d8ceb6" />
      <circle cx="8" cy="8" r="0.6" fill="#d8ceb6" />
    </pattern>
  </defs>
);
/** A dark cloth ground under a plot, its stitched edges at the data's range [xa, xb]. */
export const Cloth: React.FC<{p: Pl; xa: number; xb: number; o?: number; ya?: number; yb?: number}> = ({p, xa, xb, o = 1, ya, yb}) => {
  const L = PX(p, xa) - 18, R = PX(p, xb) + 18, T = ya ?? p.y - 10, B = yb ?? p.y + p.h + 10;
  return (
    <g opacity={o}>
      <rect x={L} y={T} width={R - L} height={B - T} rx={10} fill="url(#twill)" stroke={rgba(C.slate, 0.35)} strokeWidth={2} />
      <line x1={L + 9} y1={T + 12} x2={L + 9} y2={B - 12} stroke={rgba(C.slate, 0.5)} strokeWidth={2} strokeDasharray="8 7" />
      <line x1={R - 9} y1={T + 12} x2={R - 9} y2={B - 12} stroke={rgba(C.slate, 0.5)} strokeWidth={2} strokeDasharray="8 7" />
    </g>
  );
};
/** Gold points; per-point opacity, scale and y-offset (px) functions. */
export const Pts: React.FC<{p: Pl; xs: number[]; rs: number[]; r?: number; c?: string; o?: (i: number) => number; sc?: (i: number) => number; dy?: (i: number) => number; hollow?: boolean}> =
  ({p, xs, rs, r = 9, c = C.gold, o = () => 1, sc = () => 1, dy = () => 0, hollow}) => (
    <g>{xs.map((x, i) => {
      const oo = o(i); if (oo <= 0) return null;
      return <circle key={i} cx={PX(p, x)} cy={PY(p, rs[i]) + dy(i)} r={r * sc(i)} fill={hollow ? C.bg : c} stroke={hollow ? c : rgba('#000000', 0.35)} strokeWidth={hollow ? 3 : 1.5} opacity={oo} />;
    })}</g>
  );

// ---------------------------------------------------------------- recurring element 2: the size tag
/** A manila hang-tag tied to a curve at (ax, ay) by a string; the tag's hole sits at (tx, ty) and the tag runs right.
    swing: degrees about the tie point. flip 0..1 turns the tag over to show back (green). */
export const SizeTag: React.FC<{ax: number; ay: number; tx: number; ty: number; t: React.ReactNode; o?: number; swing?: number; w?: number; flip?: number; back?: React.ReactNode; s?: number}> =
  ({ax, ay, tx, ty, t, o = 1, swing = 0, w = 150, flip = 0, back, s = 26}) => {
    if (o <= 0) return null;
    const h = 46;
    const sx = Math.cos(flip * Math.PI);
    const turned = flip > 0.5 && back !== undefined;
    const face = turned ? back : t;
    return (
      <g opacity={o} transform={`rotate(${swing} ${ax} ${ay})`}>
        <circle cx={ax} cy={ay} r={4} fill={CHALK} />
        <line x1={ax} y1={ay} x2={tx} y2={ty} stroke={CHALK} strokeWidth={2} />
        <g transform={`translate(${tx + w / 2 - 8} ${ty}) scale(${Math.max(0.02, Math.abs(sx))} 1)`}>
          <path d={`M${-w / 2 - 8},0 L${-w / 2 + 12},${-h / 2} L${w / 2},${-h / 2} L${w / 2},${h / 2} L${-w / 2 + 12},${h / 2} Z`} fill={turned ? C.green : MANILA} stroke={turned ? '#2f7a55' : '#8c7748'} strokeWidth={1.5} />
          <circle cx={-w / 2 + 8} cy={0} r={4.5} fill={C.bg} />
          <text x={10} y={s * 0.36} textAnchor="middle" fill={INK} fontFamily={FONT} fontWeight={800} fontSize={s}>{face}</text>
        </g>
      </g>
    );
  };

// ---------------------------------------------------------------- recurring element 3: the tailor's tape
/** A cream tape measure as an axis from v0 to v1 (units: thousands, or plain). prog unrolls it from the left. */
export const Tape: React.FC<{x: number; y: number; w: number; v0: number; v1: number; step: number; minor?: number; unit?: string; prog?: number; o?: number; h?: number; lbl?: (v: number) => string}> =
  ({x, y, w, v0, v1, step, minor, unit = 'k', prog = 1, o = 1, h = 40, lbl}) => {
    if (prog <= 0 || o <= 0) return null;
    const sx = (v: number) => x + ((v - v0) / (v1 - v0)) * w;
    const cut = x + w * prog;
    const ticks: React.ReactNode[] = [];
    const mn = minor || step / 2;
    for (let v = Math.ceil(v0 / mn) * mn; v <= v1 + 1e-9; v += mn) {
      const X = sx(v); if (X > cut) break;
      const major = Math.abs(v / step - Math.round(v / step)) < 1e-6;
      ticks.push(<line key={'t' + v} x1={X} y1={y} x2={X} y2={y + (major ? 16 : 9)} stroke={INK} strokeWidth={major ? 2.5 : 1.5} />);
      if (major) ticks.push(<text key={'l' + v} x={X} y={y + h - 4} textAnchor="middle" fill={INK} fontFamily={MONO} fontWeight={700} fontSize={22}>{lbl ? lbl(v) : `${v}${v === 0 ? '' : unit}`}</text>);
    }
    return (
      <g opacity={o}>
        <rect x={x - 34} y={y} width={Math.max(0, cut - x + 34 + (prog >= 1 ? 34 : 0))} height={h} rx={4} fill={CREAM} stroke="#b9a979" strokeWidth={1.5} />
        {ticks}
        {prog < 1 ? <circle cx={cut} cy={y + h / 2} r={h / 2 + 4} fill="#d9cba5" stroke="#b9a979" strokeWidth={2} /> : null}
      </g>
    );
  };

// ---------------------------------------------------------------- props
export const Car: React.FC<{x: number; y: number; c: string; s?: number; o?: number}> = ({x, y, c, s = 1, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M0,34 L6,20 L30,16 L46,2 L92,2 L112,18 L136,22 L140,34 Z" fill={rgba(c, 0.9)} stroke={c} strokeWidth={2} />
    <path d="M50,6 L88,6 L102,18 L40,18 Z" fill={C.bg} opacity={0.55} />
    <circle cx={32} cy={36} r={11} fill={C.bg} stroke={c} strokeWidth={4} />
    <circle cx={110} cy={36} r={11} fill={C.bg} stroke={c} strokeWidth={4} />
  </g>
);
/** A coat hanger whose hook sits at (x, y). */
export const Hanger: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = C.slate}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0,0 C0,-14 14,-14 14,-4 C14,4 0,6 0,14 L-62,44 L62,44 Z" fill="none" stroke={c} strokeWidth={4} strokeLinejoin="round" />
  </g>
);
/** A jacket on a hanger, hook at (x, y). kind: boxy (rigid), tailored (just enough), tight (moulded round the keys). */
export const Jacket: React.FC<{x: number; y: number; kind: 'boxy' | 'tailored' | 'tight'; s?: number; o?: number; keys?: number; mark?: number}> = ({x, y, kind, s = 1, o = 1, keys = 1, mark = 0}) => {
  if (o <= 0) return null;
  const col = kind === 'boxy' ? '#6c7a96' : kind === 'tailored' ? '#5f8f7a' : '#8a6a9c';
  const body = kind === 'boxy'
    ? 'M-70,44 L-86,52 L-96,200 L96,200 L86,52 L70,44 L22,44 L0,70 L-22,44 Z'
    : kind === 'tailored'
      ? 'M-64,44 L-80,54 L-74,120 L-80,200 L80,200 L74,120 L80,54 L64,44 L22,44 L0,84 L-22,44 Z'
      : 'M-58,44 L-70,54 L-52,118 L-60,200 L60,200 L52,118 L70,54 L58,44 L20,44 L0,90 L-20,44 Z';
  const sleeveL = kind === 'boxy' ? 'M-86,52 L-122,64 L-128,188 L-100,188 L-96,92' : kind === 'tailored' ? 'M-80,54 L-108,70 L-118,184 L-94,186 L-84,100' : 'M-70,54 L-92,72 L-98,180 L-80,182 L-66,104';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <Hanger x={0} y={0} />
      <path d={sleeveL} fill={col} stroke="#1b1e24" strokeWidth={2} />
      <path d={sleeveL} transform="scale(-1 1)" fill={col} stroke="#1b1e24" strokeWidth={2} />
      <path d={body} fill={col} stroke="#1b1e24" strokeWidth={2.5} strokeLinejoin="round" />
      <line x1={0} y1={kind === 'boxy' ? 70 : kind === 'tailored' ? 84 : 90} x2={0} y2={200} stroke="#1b1e24" strokeWidth={2} />
      {[0, 1, 2].map(i => <circle key={i} cx={6} cy={(kind === 'boxy' ? 100 : 112) + i * 28} r={4} fill="#1b1e24" />)}
      {kind === 'tight' ? (
        <g opacity={keys}>
          <path d="M18,150 C24,134 46,132 50,150 C52,162 46,170 34,170 C24,170 16,162 18,150 Z" fill={rgba('#000000', 0.25)} stroke="#1b1e24" strokeWidth={2} />
          <circle cx={28} cy={150} r={6} fill="none" stroke="#d6dbe5" strokeWidth={2.5} />
          <path d="M33,153 L44,162 M38,157 L41,153 M42,160 L45,157" stroke="#d6dbe5" strokeWidth={2.5} strokeLinecap="round" />
          <path d="M24,154 L22,166" stroke="#d6dbe5" strokeWidth={2.5} strokeLinecap="round" />
        </g>
      ) : <path d="M14,150 L50,146" stroke="#1b1e24" strokeWidth={2} />}
      {mark > 0 ? <path d={`M-40,-34 L-26,-20 L10,-56`} fill="none" stroke={C.green} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="80" strokeDashoffset={80 * (1 - mark)} /> : null}
    </g>
  );
};
/** A tailor's pin standing in the tape at (x, y): head colour, depth 0 (hovering high) .. 1 (pushed in). */
export const Pin: React.FC<{x: number; y: number; head: string; lift?: number; o?: number}> = ({x, y, head, lift = 0, o = 1}) => (
  <g transform={`translate(${x} ${y - lift})`} opacity={o}>
    <line x1={0} y1={-70} x2={0} y2={10} stroke="#d6dbe5" strokeWidth={3.5} strokeLinecap="round" />
    <circle cx={0} cy={-78} r={14} fill={head} stroke="#1b1e24" strokeWidth={2} />
    <circle cx={-4} cy={-82} r={4} fill="#ffffff" opacity={0.5} />
  </g>
);
/** A pressing iron (illustration), sole plate at (x, y), with a dial. */
export const Iron: React.FC<{x: number; y: number; dial: React.ReactNode; o?: number}> = ({x, y, dial, o = 1}) => (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <path d="M-80,0 L70,0 C70,-40 40,-70 -20,-70 L-60,-70 C-74,-70 -80,-50 -80,-30 Z" fill="#c9ced8" stroke="#1b1e24" strokeWidth={3} />
    <path d="M-60,-70 C-60,-100 40,-100 40,-70" fill="none" stroke="#1b1e24" strokeWidth={10} strokeLinecap="round" />
    <path d="M-60,-70 C-60,-100 40,-100 40,-70" fill="none" stroke="#7d8696" strokeWidth={6} strokeLinecap="round" />
    <rect x={-84} y={-4} width={158} height={8} rx={3} fill="#8c93a0" />
    <circle cx={-10} cy={-36} r={22} fill={C.bg} stroke="#1b1e24" strokeWidth={2} />
    <text x={-10} y={-120} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={26}>{dial}</text>
    <line x1={-10} y1={-36} x2={-2} y2={-52} stroke={C.gold} strokeWidth={3} />
  </g>
);
/** A curly brace (horizontal, opening down) from x1 to x2 at y. */
export const BraceH: React.FC<{x1: number; x2: number; y: number; c: string; p?: number; up?: boolean; w?: number}> = ({x1, x2, y, c, p = 1, up, w = 3}) => {
  if (p <= 0) return null;
  const m = (x1 + x2) / 2, d = up ? -18 : 18;
  const path = `M${x1},${y} Q${x1},${y + d} ${x1 + 18},${y + d} L${m - 16},${y + d} Q${m},${y + d} ${m},${y + 2 * d} Q${m},${y + d} ${m + 16},${y + d} L${x2 - 18},${y + d} Q${x2},${y + d} ${x2},${y}`;
  return <Draw d={path} p={p} c={c} w={w} />;
};
/** Vertical bracket (gauge) from y1 to y2 at x, with end caps. */
export const Gauge: React.FC<{x: number; y1: number; y2: number; c: string; p?: number; w?: number}> = ({x, y1, y2, c, p = 1, w = 3}) => {
  if (p <= 0) return null;
  const m = (y1 + y2) / 2, a = lerp(m, y1, p), b = lerp(m, y2, p);
  return <g opacity={clamp01(p * 2)}><line x1={x} y1={a} x2={x} y2={b} stroke={c} strokeWidth={w} /><line x1={x - 10} y1={a} x2={x + 10} y2={a} stroke={c} strokeWidth={w} /><line x1={x - 10} y1={b} x2={x + 10} y2={b} stroke={c} strokeWidth={w} /></g>;
};
/** A chalk puff: a ring that grows and fades over n frames from frame f0. */
export const Puff: React.FC<{x: number; y: number; f: number; f0: number; n?: number}> = ({x, y, f, f0, n = 14}) => {
  const t = (f - f0) / n;
  if (t <= 0 || t >= 1) return null;
  return <g opacity={0.6 * (1 - t)}>{[0, 1, 2, 3, 4].map(k => { const a = k * 1.256 + 0.4; return <circle key={k} cx={x + Math.cos(a) * 18 * t} cy={y + Math.sin(a) * 18 * t} r={3 + 3 * t} fill={CHALK} />; })}</g>;
};
export {interpolate, CL};
