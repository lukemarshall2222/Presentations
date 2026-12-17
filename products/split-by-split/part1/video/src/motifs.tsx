// The recurring pieces of Ask, Split, Repeat: maths text with real sub/superscripts, class marks
// (● circles, ■ squares), the x₁–x₂ plane and its seventeen letters, tree glyphs (oval node, square leaf,
// Yes/No edges) and the two-question tree, impurity curves, the regression strip and its staircases,
// and the pause ticks. Every number comes from data.json (tools/data.mjs).
import React from 'react';
import {Audio, Sequence, staticFile, interpolate, Easing} from 'remotion';
import {evolvePath} from '@remotion/paths';
import {C, FONT, MONO, rgba, useS, CL} from './kit';
import data from './data.json';

type K = string | number;
export const D: any = data;
export const X: any = D.X;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
/** Keyframes: value at frame f, from frames fs and values vs (eased between, clamped). */
export const kf = (f: number, fs: number[], vs: number[], ease = true) =>
  interpolate(f, fs, vs, {...CL, easing: ease ? Easing.inOut(Easing.cubic) : undefined});
export const H2 = (p: number) => (p <= 0 || p >= 1) ? 0 : -(p * Math.log2(p) + (1 - p) * Math.log2(1 - p));
export const fx3 = (v: number) => v.toFixed(3);
export const INK = '#2a2520';      // ink on buff paper
export const PAPER = '#e9dfc6';    // buff paper (slips, envelopes, bands)
export const PAPER2 = '#d8cba9';

// ---------------------------------------------------------------- maths text
const script = (sub: string, sup: string, k: number) => {
  if (sub && sup) return (
    <span key={k} style={{display: 'inline-flex', flexDirection: 'column', fontSize: '0.66em', lineHeight: 0.98, verticalAlign: '0.42em', marginLeft: '0.04em'}}>
      <span>{sup}</span><span>{sub}</span>
    </span>
  );
  if (sub) return <span key={k} style={{fontSize: '0.7em', verticalAlign: '-0.3em', lineHeight: 0, marginLeft: '0.03em'}}>{sub}</span>;
  return <span key={k} style={{fontSize: '0.7em', verticalAlign: '0.55em', lineHeight: 0, marginLeft: '0.03em'}}>{sup}</span>;
};
/** Maths in one string: x_1, p_m^i, N_{mj}, θ_r, w_m^T. A script is a {group} or a run of letters and digits. */
export const Mx: React.FC<{t: string}> = ({t}) => {
  const out: React.ReactNode[] = [];
  let i = 0, buf = '', k = 0;
  const grab = () => {
    if (t[i] === '{') { const j = t.indexOf('}', i); const g = t.slice(i + 1, j); i = j + 1; return g; }
    let j = i; while (j < t.length && /[A-Za-z0-9′●■]/.test(t[j])) j++;
    const g = t.slice(i, j); i = j; return g;
  };
  while (i < t.length) {
    const ch = t[i];
    if (ch === '_' || ch === '^') {
      i++;
      let sub = '', sup = '';
      if (ch === '_') sub = grab(); else sup = grab();
      if (t[i] === '^' && !sup) { i++; sup = grab(); } else if (t[i] === '_' && !sub) { i++; sub = grab(); }
      if (buf) { out.push(<span key={k++}>{buf}</span>); buf = ''; }
      out.push(script(sub, sup, k++));
    } else { buf += ch; i++; }
  }
  if (buf) out.push(<span key={k++}>{buf}</span>);
  return <span style={{whiteSpace: 'nowrap'}}>{out}</span>;
};
/** A stacked fraction, inline. */
export const Frac: React.FC<{n: React.ReactNode; d: React.ReactNode; s?: number}> = ({n, d, s = 0.86}) => (
  <span style={{display: 'inline-flex', flexDirection: 'column', alignItems: 'center', verticalAlign: 'middle', fontSize: `${s}em`, margin: '0 0.12em', lineHeight: 1.12}}>
    <span style={{borderBottom: '0.07em solid currentColor', padding: '0 0.12em 0.04em'}}>{n}</span>
    <span style={{paddingTop: '0.04em'}}>{d}</span>
  </span>
);
/** A class mark inline in text: k 0 = blue circle, 1 = gold square (others for the K = 4 example). */
export const Ic: React.FC<{k: number; s?: number; c?: string; fill?: number}> = ({k, s = 0.8, c, fill = 0.9}) => {
  const col = c || [C.blue, C.gold, C.green, C.red][k];
  return (
    <svg width={`${s}em`} height={`${s}em`} viewBox="0 0 20 20" style={{verticalAlign: '-0.08em', display: 'inline-block'}}>
      {k === 0 ? <circle cx={10} cy={10} r={8} fill={rgba(col, fill)} stroke={col} strokeWidth={2} />
        : k === 1 ? <rect x={2.5} y={2.5} width={15} height={15} fill={rgba(col, fill)} stroke={col} strokeWidth={2} />
          : k === 2 ? <polygon points="10,1.5 18.5,18 1.5,18" fill={rgba(col, fill)} stroke={col} strokeWidth={2} />
            : <polygon points="10,1 19,10 10,19 1,10" fill={rgba(col, fill)} stroke={col} strokeWidth={2} />}
    </svg>
  );
};

// ---------------------------------------------------------------- placed text
type TxP = {x: number; y: number; s?: number; c?: string; w?: number; mono?: boolean; a?: 'l' | 'c' | 'r'; mid?: boolean; at?: K; d?: number; out?: K; o?: number; style?: React.CSSProperties; children?: React.ReactNode};
/** Absolutely placed text that fades in on a key (a = anchor: left, centre, right; mid centres vertically on y). */
export const Tx: React.FC<TxP> = ({x, y, s = 30, c = C.text, w = 600, mono, a = 'l', mid, at, d = 0, out, o = 1, style, children}) => {
  const S = useS();
  if (at !== undefined && !S.on(at, d)) return null;
  const op = (at !== undefined ? S.lin(at, 10, d) : 1) * (out !== undefined ? 1 - S.lin(out, 10) : 1) * o;
  if (op <= 0.001) return null;
  const tx = a === 'c' ? '-50%' : a === 'r' ? '-100%' : '0';
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(${tx}, ${mid ? '-50%' : '0'})`, opacity: op, color: c, fontFamily: mono ? MONO : FONT,
      fontSize: s, fontWeight: w, lineHeight: 1.2, whiteSpace: 'nowrap', ...style}}>{children}</div>
  );
};
/** A small pill label (chip) placed absolutely. */
export const Pill: React.FC<TxP & {bg?: number}> = ({bg = 0.14, c = C.green, s = 28, mono = true, ...p}) => (
  <Tx {...p} c={c} s={s} mono={mono} w={700} style={{background: rgba(C.bg, 0.9), boxShadow: `inset 0 0 0 2px ${rgba(c, 0.75)}`, backgroundImage: `linear-gradient(${rgba(c, bg)}, ${rgba(c, bg)})`, padding: `${s * 0.22}px ${s * 0.55}px`, borderRadius: 999, ...p.style}} />
);

// ---------------------------------------------------------------- class marks (SVG)
export const Mark: React.FC<{x: number; y: number; k: number; r?: number; o?: number; fill?: number; c?: string; sw?: number}> = ({x, y, k, r = 13, o = 1, fill = 0.35, c, sw = 3}) => {
  const col = c || (k ? C.gold : C.blue);
  return k ? <rect x={x - r * 0.92} y={y - r * 0.92} width={r * 1.84} height={r * 1.84} fill={rgba(col, fill)} stroke={col} strokeWidth={sw} opacity={o} />
    : <circle cx={x} cy={y} r={r} fill={rgba(col, fill)} stroke={col} strokeWidth={sw} opacity={o} />;
};

// ---------------------------------------------------------------- the x₁–x₂ plane (recurring element 1)
export const PL = {x: 170, y: 232, s: 720, max: 9.2};
export type PlaneBox = {x: number; y: number; s: number; max: number};
export const pmap = (P: PlaneBox = PL) => (a: number, b: number): [number, number] => [P.x + (a / P.max) * P.s, P.y + P.s - (b / P.max) * P.s];
export const CLS: [number, number, number][] = D.cls;
/** The plane's frame, faint grid and ticks (SVG part). */
export const PlaneSvg: React.FC<{P?: PlaneBox; o?: number; lit?: number}> = ({P = PL, o = 1, lit = 0}) => {
  const M = pmap(P);
  return (
    <g opacity={o}>
      <rect x={P.x} y={P.y} width={P.s} height={P.s} rx={6} fill={rgba(C.panel, 0.55)} stroke={C.line} strokeWidth={2} />
      {[2, 4, 6, 8].map(v => <g key={v}>
        <line x1={M(v, 0)[0]} y1={P.y} x2={M(v, 0)[0]} y2={P.y + P.s} stroke={rgba(C.slate, 0.1)} strokeWidth={1.5} />
        <line x1={P.x} y1={M(0, v)[1]} x2={P.x + P.s} y2={M(0, v)[1]} stroke={rgba(C.slate, 0.1)} strokeWidth={1.5} />
      </g>)}
      <line x1={P.x} y1={P.y + P.s} x2={P.x + P.s} y2={P.y + P.s} stroke={lit ? rgba(C.text, 0.4 + 0.5 * lit) : C.slate} strokeWidth={3} />
      <line x1={P.x} y1={P.y} x2={P.x} y2={P.y + P.s} stroke={lit ? rgba(C.text, 0.4 + 0.5 * lit) : C.slate} strokeWidth={3} />
    </g>
  );
};
/** The plane's tick numbers and axis names (HTML, so x₁ and x₂ get real subscripts). */
export const PlaneLabels: React.FC<{P?: PlaneBox; o?: number; lit?: number; ticks?: boolean}> = ({P = PL, o = 1, lit = 0, ticks = true}) => {
  const M = pmap(P);
  const ac = lit ? interpolate(lit, [0, 1], [0, 1]) : 0;
  const col = ac > 0 ? (ac > 0.5 ? C.text : C.dim) : C.dim;
  return (
    <>
      {ticks ? [0, 2, 4, 6, 8].map(v => <Tx key={'x' + v} x={M(v, 0)[0]} y={P.y + P.s + 6} s={22} mono c={C.dim} a="c" o={o}>{v}</Tx>) : null}
      {ticks ? [2, 4, 6, 8].map(v => <Tx key={'y' + v} x={P.x - 10} y={M(0, v)[1]} s={22} mono c={C.dim} a="r" mid o={o}>{v}</Tx>) : null}
      <Tx x={P.x + P.s + 14} y={P.y + P.s} s={34} w={700} c={col} mid o={o} style={{fontStyle: 'italic'}}><Mx t="x_1" /></Tx>
      <Tx x={P.x + 14} y={P.y - 4} s={34} w={700} c={col} mid o={o} style={{fontStyle: 'italic', transform: 'translate(-50%, -100%)'}}><Mx t="x_2" /></Tx>
    </>
  );
};

// ---------------------------------------------------------------- tree glyphs (HTML)
/** Oval decision node holding its test, centred on (x, y). */
export const Oval: React.FC<{x: number; y: number; w?: number; h?: number; c?: string; o?: number; s?: number; sc?: number; glow?: number; children?: React.ReactNode; style?: React.CSSProperties}> = ({x, y, w = 290, h = 88, c = C.violet, o = 1, s = 34, sc = 1, glow = 0, children, style}) => (
  o <= 0.001 ? null : <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, borderRadius: '50%', opacity: o, transform: `scale(${sc})`,
    background: `linear-gradient(180deg, ${rgba(c, 0.26 + 0.2 * glow)}, ${rgba(c, 0.12 + 0.2 * glow)})`, border: `3px solid ${c}`, boxShadow: '0 12px 30px rgba(0,0,0,0.4)',
    display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.text, fontFamily: MONO, fontSize: s, fontWeight: 700, whiteSpace: 'nowrap', ...style}}>{children}</div>
);
/** Square leaf holding its answer, centred on (x, y). */
export const Leaf: React.FC<{x: number; y: number; z?: number; w?: number; c?: string; o?: number; s?: number; sc?: number; children?: React.ReactNode; style?: React.CSSProperties}> = ({x, y, z = 92, w, c = C.green, o = 1, s = 44, sc = 1, children, style}) => {
  const ww = w ?? z;
  return o <= 0.001 ? null : <div style={{position: 'absolute', left: x - ww / 2, top: y - z / 2, width: ww, height: z, borderRadius: 12, opacity: o, transform: `scale(${sc})`,
    background: `linear-gradient(180deg, ${rgba(c, 0.2)}, ${rgba(c, 0.08)})`, border: `3px solid ${c}`, boxShadow: '0 12px 30px rgba(0,0,0,0.4)',
    display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.text, fontFamily: MONO, fontSize: s, fontWeight: 700, whiteSpace: 'nowrap', ...style}}>{children}</div>;
};
/** A tree edge (SVG) that draws on p (0..1). */
export const Edge: React.FC<{x1: number; y1: number; x2: number; y2: number; p?: number; c?: string; w?: number; dash?: boolean; o?: number}> = ({x1, y1, x2, y2, p = 1, c = C.slate, w = 3.5, dash, o = 1}) =>
  p <= 0 ? null : <line x1={x1} y1={y1} x2={lerp(x1, x2, p)} y2={lerp(y1, y2, p)} stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash ? '10 9' : undefined} opacity={o} />;
/** Dim italic Yes / No edge label. */
export const YN: React.FC<{x: number; y: number; t: string; o?: number; s?: number; a?: 'l' | 'c' | 'r'}> = ({x, y, t, o = 1, s = 26, a = 'c'}) => (
  <Tx x={x} y={y} s={s} c={C.dim} w={600} a={a} mid o={o} style={{fontStyle: 'italic'}}>{t}</Tx>
);

// ---------------------------------------------------------------- the two-question tree (recurring element 2)
/** Layout in its own 820 × 520 box. */
export const TQ = {root: [410, 50], a: [110, 270], n2: [600, 270], b: [450, 470], c: [750, 470]} as const;
export type TQState = {root?: number; ea?: number; a?: number; en2?: number; n2?: number; eb?: number; b?: number; ec?: number; c?: number; lit?: {root?: number; ea?: number; a?: number; n2?: number}; dimOthers?: number};
/** The two-question tree drawn at (x, y) with scale sc; each part has its own 0..1 progress. */
export const TwoQ: React.FC<{x: number; y: number; sc?: number; st: TQState; o?: number; n2t?: React.ReactNode; extra?: React.ReactNode}> = ({x, y, sc = 1, st, o = 1, n2t, extra}) => {
  const {root = 1, ea = 1, a = 1, en2 = 1, n2 = 1, eb = 1, b = 1, ec = 1, c = 1, lit = {}, dimOthers = 0} = st;
  const dm = 1 - 0.7 * dimOthers;
  const L = TQ;
  const lc = (v?: number) => v ? interpolate(v, [0, 1], [0, 1]) : 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 820, height: 520, transform: `scale(${sc})`, transformOrigin: '0 0', opacity: o}}>
      <svg width={820} height={520} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <Edge x1={L.root[0] - 60} y1={L.root[1] + 40} x2={L.a[0]} y2={L.a[1] - 46} p={ea} c={lit.ea ? C.green : C.slate} w={lit.ea ? 6 : 3.5} />
        <Edge x1={L.root[0] + 60} y1={L.root[1] + 40} x2={L.n2[0]} y2={L.n2[1] - 44} p={en2} o={dm} />
        <Edge x1={L.n2[0] - 50} y1={L.n2[1] + 40} x2={L.b[0]} y2={L.b[1] - 46} p={eb} o={dm} />
        <Edge x1={L.n2[0] + 50} y1={L.n2[1] + 40} x2={L.c[0]} y2={L.c[1] - 46} p={ec} o={dm} />
      </svg>
      <YN x={(L.root[0] - 60 + L.a[0]) / 2 - 34} y={(L.root[1] + 40 + L.a[1] - 46) / 2 - 8} t="Yes" o={ea >= 1 ? 1 : 0} />
      <YN x={(L.root[0] + 60 + L.n2[0]) / 2 + 30} y={(L.root[1] + 40 + L.n2[1] - 44) / 2 - 8} t="No" o={en2 >= 1 ? dm : 0} />
      <YN x={(L.n2[0] - 50 + L.b[0]) / 2 - 34} y={(L.n2[1] + 40 + L.b[1] - 46) / 2 - 6} t="Yes" o={eb >= 1 ? dm : 0} />
      <YN x={(L.n2[0] + 50 + L.c[0]) / 2 + 30} y={(L.n2[1] + 40 + L.c[1] - 46) / 2 - 6} t="No" o={ec >= 1 ? dm : 0} />
      <Oval x={L.root[0]} y={L.root[1]} o={root} sc={0.7 + 0.3 * root} glow={lc(lit.root)}><Mx t="x_1 ≤ 4.2" /></Oval>
      <Leaf x={L.a[0]} y={L.a[1]} o={a} sc={0.6 + 0.4 * a} style={lit.a ? {boxShadow: `0 0 0 6px ${rgba(C.green, 0.35 * lit.a)}`} : undefined}><Ic k={0} s={0.9} /></Leaf>
      <Oval x={L.n2[0]} y={L.n2[1]} o={n2 * dm} sc={0.7 + 0.3 * n2}>{n2t ?? <Mx t="x_2 ≤ 4.55" />}</Oval>
      <Leaf x={L.b[0]} y={L.b[1]} o={b * dm} sc={0.6 + 0.4 * b}><Ic k={0} s={0.9} /></Leaf>
      <Leaf x={L.c[0]} y={L.c[1]} o={c * dm} sc={0.6 + 0.4 * c}><Ic k={1} s={0.9} /></Leaf>
      {extra}
    </div>
  );
};

// ---------------------------------------------------------------- impurity curves (p from 0 to 1)
export type Box = {x: number; y: number; w: number; h: number; ymax?: number};
export const cpt = (B: Box, p: number, v: number): [number, number] => [B.x + p * B.w, B.y + B.h - (v / (B.ymax ?? 1)) * B.h];
export const CURVE: Record<string, number[]> = D.curves;
export const curvePath = (B: Box, name: string, scale = 1) => CURVE[name].map((v, i) => { const [a, b] = cpt(B, i / 60, v * scale); return `${i ? 'L' : 'M'}${a.toFixed(1)},${b.toFixed(1)}`; }).join(' ');
export const fnOf = (name: string) => (p: number) => name === 'ent' ? H2(p) : name === 'gini' ? 2 * p * (1 - p) : 1 - Math.max(p, 1 - p);
export const CCOL: Record<string, string> = {ent: C.violet, gini: C.teal, mis: C.gold};
/** A path that draws itself over p (0..1). */
export const DrawPath: React.FC<{d: string; p: number; c: string; w?: number; o?: number; dash?: string; fill?: string}> = ({d, p, c, w = 5, o = 1, dash, fill = 'none'}) => {
  if (p <= 0) return null;
  const ev = p >= 1 ? null : evolvePath(p, d);
  return <path d={d} fill={fill} stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o}
    strokeDasharray={ev ? ev.strokeDasharray : dash} strokeDashoffset={ev ? ev.strokeDashoffset : undefined} />;
};
/** Axes for a curve plot: p along the bottom, impurity up the side. */
export const CurveAxes: React.FC<{B: Box; o?: number; yt?: number[]}> = ({B, o = 1, yt = [0.5, 1]}) => (
  <g opacity={o}>
    <line x1={B.x} y1={B.y + B.h} x2={B.x + B.w + 10} y2={B.y + B.h} stroke={C.slate} strokeWidth={3} />
    <line x1={B.x} y1={B.y + B.h} x2={B.x} y2={B.y - 10} stroke={C.slate} strokeWidth={3} />
    {yt.map(v => <line key={v} x1={B.x} y1={cpt(B, 0, v)[1]} x2={B.x + B.w} y2={cpt(B, 0, v)[1]} stroke={rgba(C.slate, 0.13)} strokeWidth={1.5} />)}
    <line x1={B.x + B.w / 2} y1={B.y + B.h} x2={B.x + B.w / 2} y2={B.y + B.h + 8} stroke={C.slate} strokeWidth={3} />
  </g>
);
export const CurveLabels: React.FC<{B: Box; o?: number; yt?: number[]; s?: number; half?: string}> = ({B, o = 1, yt = [0.5, 1], s = 24, half = '1/2'}) => (
  <>
    <Tx x={B.x} y={B.y + B.h + 8} s={s} mono c={C.dim} a="c" o={o}>0</Tx>
    <Tx x={B.x + B.w / 2} y={B.y + B.h + 8} s={s} mono c={C.dim} a="c" o={o}>{half}</Tx>
    <Tx x={B.x + B.w} y={B.y + B.h + 8} s={s} mono c={C.dim} a="c" o={o}>1</Tx>
    <Tx x={B.x + B.w + 22} y={B.y + B.h} s={s + 4} c={C.dim} w={700} mid o={o} style={{fontStyle: 'italic'}}>p</Tx>
    {yt.map(v => <Tx key={v} x={B.x - 12} y={cpt(B, 0, v)[1]} s={s} mono c={C.dim} a="r" mid o={o}>{v}</Tx>)}
  </>
);

// ---------------------------------------------------------------- the regression strip (recurring element 3)
export const REG: [number, number][] = D.reg;
export const REGP: [number, number][] = D.regP;
export type RBox = {x: number; y: number; w: number; h: number};
export const rmap = (B: RBox) => (x: number, r: number): [number, number] => [B.x + (x / 8) * B.w, B.y + B.h - ((r + 2.5) / 6) * B.h];
export const RegAxes: React.FC<{B: RBox; o?: number}> = ({B, o = 1}) => {
  const M = rmap(B);
  return (
    <g opacity={o}>
      <rect x={B.x} y={B.y} width={B.w} height={B.h} rx={6} fill={rgba(C.panel, 0.5)} stroke={C.line} strokeWidth={2} />
      {[-2, 0, 2].map(v => <line key={v} x1={B.x} y1={M(0, v)[1]} x2={B.x + B.w} y2={M(0, v)[1]} stroke={rgba(C.slate, v === 0 ? 0.28 : 0.12)} strokeWidth={v === 0 ? 2 : 1.5} />)}
      {[2, 4, 6].map(v => <line key={'x' + v} x1={M(v, 0)[0]} y1={B.y} x2={M(v, 0)[0]} y2={B.y + B.h} stroke={rgba(C.slate, 0.08)} strokeWidth={1.5} />)}
    </g>
  );
};
export const RegLabels: React.FC<{B: RBox; o?: number}> = ({B, o = 1}) => {
  const M = rmap(B);
  return (
    <>
      {[0, 2, 4, 6, 8].map(v => <Tx key={v} x={M(v, 0)[0]} y={B.y + B.h + 6} s={22} mono c={C.dim} a="c" o={o}>{v}</Tx>)}
      {[-2, 0, 2].map(v => <Tx key={'r' + v} x={B.x - 10} y={M(0, v)[1]} s={22} mono c={C.dim} a="r" mid o={o}>{v}</Tx>)}
      <Tx x={B.x + B.w + 12} y={B.y + B.h - 6} s={30} c={C.dim} w={700} mid o={o} style={{fontStyle: 'italic'}}>x</Tx>
      <Tx x={B.x + 12} y={B.y - 22} s={30} c={C.dim} w={700} mid o={o} style={{fontStyle: 'italic'}}>r</Tx>
    </>
  );
};
export const RegDots: React.FC<{B: RBox; pts?: [number, number][]; o?: number; hollow?: boolean; r?: number; c?: string; lit?: (i: number) => number}> = ({B, pts = REG, o = 1, hollow, r = 9, c, lit}) => {
  const M = rmap(B);
  return <g opacity={o}>{pts.map((p, i) => { const [a, b] = M(p[0], p[1]); const l = lit ? lit(i) : 0; return <circle key={i} cx={a} cy={b} r={r + 3 * l} fill={hollow ? rgba(C.bg, 0.6) : rgba(c || C.blue, 0.85)} stroke={c || (hollow ? C.teal : C.blue)} strokeWidth={hollow ? 3.5 : 2} />; })}</g>;
};
type TNode = {w?: number; leaf?: number; lo: number; hi: number; n: number; E: number; L?: TNode; R?: TNode};
export const leavesOf = (T: TNode): TNode[] => 'leaf' in T && T.leaf !== undefined ? [T] : leavesOf(T.L!).concat(leavesOf(T.R!));
/** Mean of the training outputs in (lo, hi]: a leaf's value, unrounded. */
export const meanIn = (lo: number, hi: number) => { const r = REG.filter(([x]) => x > lo + 1e-9 && x <= hi + 1e-9).map(p => p[1]); return r.reduce((a, b) => a + b, 0) / Math.max(1, r.length); };
export type Seg = {lo: number; hi: number; v: number};
/** A staircase as segments; vertical joins dashed. */
export const Stairs: React.FC<{B: RBox; segs: Seg[]; c?: string; w?: number; o?: number; joins?: boolean; p?: number}> = ({B, segs, c = C.green, w = 5, o = 1, joins = true, p = 1}) => {
  const M = rmap(B);
  const xEnd = B.x + B.w * p;
  return (
    <g opacity={o}>
      {segs.map((s, i) => {
        const [a, y] = M(s.lo, s.v), [b] = M(s.hi, s.v);
        if (a >= xEnd) return null;
        return <line key={i} x1={a} y1={y} x2={Math.min(b, xEnd)} y2={y} stroke={c} strokeWidth={w} strokeLinecap="round" />;
      })}
      {joins ? segs.slice(1).map((s, i) => { const [x, y1] = M(s.lo, segs[i].v), [, y2] = M(s.lo, s.v); return x < xEnd ? <line key={'j' + i} x1={x} y1={y1} x2={x} y2={y2} stroke={c} strokeWidth={2} strokeDasharray="5 6" opacity={0.6} /> : null; }) : null}
    </g>
  );
};
export const segsOf = (T: TNode): Seg[] => leavesOf(T).map(l => ({lo: l.lo, hi: l.hi, v: l.leaf!}));

// ---------------------------------------------------------------- pause ticks
/** A tick on each second of the scene's recorded gap (the ring counts it down). */
export const PauseTicks: React.FC = () => {
  const S = useS();
  const g = S.gaps[0];
  if (!g) return null;
  const f0 = Math.round((g.at + 0.2) * 30);
  const n = Math.max(1, Math.round(g.d));
  return <>{Array.from({length: n}, (_, i) => <Sequence key={i} from={f0 + i * 30} durationInFrames={20}><Audio src={staticFile('sfx/tick.mp3')} volume={0.25} /></Sequence>)}</>;
};
/** True while the scene's pause gap runs (in scene frames), with a small margin. */
export const inGap = (S: ReturnType<typeof useS>) => {
  const g = S.gaps[0];
  if (!g) return false;
  const f0 = Math.round((g.at + 0.2) * 30), f1 = f0 + Math.round(g.d * 30);
  return S.f >= f0 && S.f <= f1;
};

// ---------------------------------------------------------------- paper pieces
/** A buff paper band wrapped round a bundle (SVG), drawn on p. */
export const Band: React.FC<{x: number; y: number; w: number; h?: number; p: number; t?: string}> = ({x, y, w, h = 30, p, t}) =>
  p <= 0 ? null : (
    <g>
      <rect x={x - (w / 2) * p} y={y - h / 2} width={w * p} height={h} rx={4} fill={PAPER} stroke={PAPER2} strokeWidth={2} />
      {t && p > 0.9 ? <text x={x} y={y + 7} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={20} fill={INK} letterSpacing={2}>{t}</text> : null}
    </g>
  );
/** An envelope glyph (HTML), with an optional open flap (0 closed, 1 open). */
export const Envelope: React.FC<{x: number; y: number; w: number; h: number; open?: number; o?: number; children?: React.ReactNode; label?: string; ls?: number}> = ({x, y, w, h, open = 0, o = 1, children, label, ls = 24}) => (
  o <= 0.001 ? null : <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
    <div style={{position: 'absolute', inset: 0, background: PAPER, borderRadius: 8, border: `2px solid ${PAPER2}`, boxShadow: '0 12px 28px rgba(0,0,0,0.45)'}} />
    <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <polygon points={`0,0 ${w / 2},${lerp(h * 0.42, -h * 0.42, open)} ${w},0`} fill={open > 0.5 ? PAPER2 : '#e1d5b6'} stroke={'#bfb08a'} strokeWidth={2} />
    </svg>
    {label ? <div style={{position: 'absolute', left: 0, right: 0, bottom: 10, textAlign: 'center', color: INK, fontFamily: FONT, fontWeight: 700, fontSize: ls}}>{label}</div> : null}
    {children}
  </div>
);
