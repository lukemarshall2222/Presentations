// Recurring pieces of Keep the Spread: the cloud, the Iris flowers, the handwritten three, the eigenvalue bars,
// formula setting (bold vectors, real subscripts, stacked fractions, an SVG hat) and small text helpers.
// Every number comes from data.json (the storyboard DATA block plus tools/extra.py); the asserts stop the build
// if a shown figure drifts from the data.
import React from 'react';
import {C, FONT, MONO, rgba, useS} from './kit';
import data from './data.json';

type K = string | number;
export const D = data as any;
const assert = (c: boolean, m: string) => { if (!c) throw new Error('motifs check failed: ' + m); };

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const smooth = (t: number) => { const u = clamp01(t); return u * u * (3 - 2 * u); };

// ---------------------------------------------------------------- colours
/** Iris species: setosa, versicolor, virginica. */
export const SP = [C.blue, C.gold, C.violet];
export const SPN = ['setosa', 'versicolor', 'virginica'];
export const INPUTS = ['sepal length', 'sepal width', 'petal length', 'petal width'];
/** The ten digit-class colours of the deck (b, a, c, v, l, r, g, #f0845a, s, i). */
export const DIGC = [C.blue, C.gold, C.teal, C.violet, '#e8c35a', C.red, C.green, '#f0845a', C.slate, C.text];
/** Eigenvalue bars, gold to slate. */
export const EIGC = [C.gold, '#d9b97a', '#b8ae98', C.slate];
export const PAPER = '#ece8df';
export const INKD = '#20232a';

// ---------------------------------------------------------------- data checks
export const EIG: number[] = D.irisEig;
assert(EIG.map(v => v.toFixed(2)).join() === '2.92,0.91,0.15,0.02', 'iris eigenvalues');
assert(Math.abs(EIG.reduce((a, b) => a + b, 0) - 4) < 0.01, 'iris eigenvalues sum to 4');
export const TOY: [number, number][] = D.toy;
export const TM: [number, number] = D.toyMean;
export const SIG: [[number, number], [number, number]] = D.toyS;
assert(SIG[0][0].toFixed(2) === '1.66' && SIG[0][1].toFixed(2) === '0.85' && SIG[1][1].toFixed(2) === '0.73', 'cloud covariance');
export const L1 = D.toyEig[0], L2 = D.toyEig[1];
export const A1 = Math.atan2(D.toyV[1][0], D.toyV[0][0]); // first eigenvector angle (rad), 30.7°
assert(Math.round(A1 * 180 / Math.PI) === 31, 'first PC at 31°');
export const U1: [number, number] = [Math.cos(A1), Math.sin(A1)];
export const U2: [number, number] = [-Math.sin(A1), Math.cos(A1)];
export const quad = (u: [number, number]) => u[0] * (SIG[0][0] * u[0] + SIG[0][1] * u[1]) + u[1] * (SIG[1][0] * u[0] + SIG[1][1] * u[1]);
assert(quad(U1).toFixed(2) === '2.16' && quad(U2).toFixed(2) === '0.23', 'variance along the eigenvectors');
assert((4 * quad(U1)).toFixed(2) === '8.65', 'stretched w gives 8.65');
export const varAt = (deg: number) => { const a = deg * Math.PI / 180; return quad([Math.cos(a), Math.sin(a)]); };
export const proj = (p: [number, number], u: [number, number]) => (p[0] - TM[0]) * u[0] + (p[1] - TM[1]) * u[1];

// ---------------------------------------------------------------- a 2-D plane (data units -> px)
export type Plane = {cx: number; cy: number; s: number};
export const px = (P: Plane, x: number) => P.cx + x * P.s;
export const py = (P: Plane, y: number) => P.cy - y * P.s;

/** Faint grid and two axes for a plane, over a data box. */
export const Grid: React.FC<{P: Plane; x0: number; x1: number; y0: number; y1: number; o?: number; labels?: [string, string]; step?: number}> = ({P, x0, x1, y0, y1, o = 1, labels, step = 1}) => {
  const xs: number[] = [], ys: number[] = [];
  for (let v = Math.ceil(x0 / step) * step; v <= x1 + 1e-9; v += step) xs.push(v);
  for (let v = Math.ceil(y0 / step) * step; v <= y1 + 1e-9; v += step) ys.push(v);
  return (
    <g opacity={o}>
      {xs.map(v => <line key={'x' + v} x1={px(P, v)} y1={py(P, y0)} x2={px(P, v)} y2={py(P, y1)} stroke={rgba(C.slate, 0.13)} strokeWidth={1.5} />)}
      {ys.map(v => <line key={'y' + v} x1={px(P, x0)} y1={py(P, v)} x2={px(P, x1)} y2={py(P, v)} stroke={rgba(C.slate, 0.13)} strokeWidth={1.5} />)}
      <line x1={px(P, x0)} y1={py(P, 0)} x2={px(P, x1)} y2={py(P, 0)} stroke={rgba(C.slate, 0.55)} strokeWidth={2.5} />
      <line x1={px(P, 0)} y1={py(P, y0)} x2={px(P, 0)} y2={py(P, y1)} stroke={rgba(C.slate, 0.55)} strokeWidth={2.5} />
      {labels ? <>
        <text x={px(P, x1) + 10} y={py(P, 0) + 9} fill={C.dim} fontFamily={FONT} fontSize={28} fontWeight={700}>{labels[0]}</text>
        <text x={px(P, 0) + 10} y={py(P, y1) - 4} fill={C.dim} fontFamily={FONT} fontSize={28} fontWeight={700}>{labels[1]}</text>
      </> : null}
    </g>
  );
};

/** The cloud: 40 blue points. pts lets a scene move them. */
export const Dots: React.FC<{P: Plane; pts?: [number, number][]; r?: number; c?: string | ((i: number) => string); o?: number | ((i: number) => number)}> = ({P, pts = TOY, r = 8, c = C.blue, o = 1}) => (
  <g>{pts.map((p, i) => <circle key={i} cx={px(P, p[0])} cy={py(P, p[1])} r={r} fill={typeof c === 'function' ? c(i) : c} opacity={typeof o === 'function' ? o(i) : o} stroke={C.bg} strokeWidth={1.5} />)}</g>
);

// ---------------------------------------------------------------- the handwritten three (8 x 8, values 0–16)
export const DIGX: number[] = D.digX;
export const grey = (v: number) => { const g = Math.round(22 + (v / 16) * (236 - 22)); return `rgb(${g},${g},${Math.min(255, g + 2)})`; };
export const Digit: React.FC<{x: number; y: number; cell: number; vals?: number[]; o?: number; grid?: number; num?: (i: number) => number; numS?: number; hi?: number[]; hiO?: number}> =
  ({x, y, cell, vals = DIGX, o = 1, grid = 0, num, numS = 22, hi = [], hiO = 0}) => (
    <g opacity={o}>
      <rect x={x - 3} y={y - 3} width={cell * 8 + 6} height={cell * 8 + 6} fill="#0d0e11" rx={4} />
      {vals.map((v, i) => <rect key={i} x={x + (i % 8) * cell} y={y + Math.floor(i / 8) * cell} width={cell + 0.5} height={cell + 0.5} fill={grey(v)} />)}
      {grid > 0 ? Array.from({length: 9}, (_, k) => <g key={k} opacity={grid}>
        <line x1={x + k * cell} y1={y} x2={x + k * cell} y2={y + 8 * cell} stroke={rgba(C.teal, 0.55)} strokeWidth={1.5} />
        <line x1={x} y1={y + k * cell} x2={x + 8 * cell} y2={y + k * cell} stroke={rgba(C.teal, 0.55)} strokeWidth={1.5} />
      </g>) : null}
      {hi.map(i => <rect key={'h' + i} x={x + (i % 8) * cell + 2} y={y + Math.floor(i / 8) * cell + 2} width={cell - 4} height={cell - 4} fill="none" stroke={C.gold} strokeWidth={4} opacity={hiO} />)}
      {num ? vals.map((v, i) => {
        const a = num(i);
        return a > 0 ? <text key={'n' + i} x={x + (i % 8) * cell + cell / 2} y={y + Math.floor(i / 8) * cell + cell / 2 + numS * 0.36} textAnchor="middle" fontFamily={MONO} fontSize={numS} fontWeight={700} fill={v > 8 ? INKD : C.text} opacity={a}>{Math.round(v)}</text> : null;
      }) : null}
    </g>
  );

// ---------------------------------------------------------------- text
/** Text that fades in on a key (and out on another). Explicit colour always. */
export const Lbl: React.FC<{x: number; y: number; at?: K; d?: number; out?: K; c?: string; s?: number; w?: number; mono?: boolean; o?: number; anchor?: 'l' | 'c' | 'r'; width?: number; lh?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, at = 0, d = 0, out, c = C.text, s = 30, w = 700, mono, o = 1, anchor = 'l', width, lh = 1.2, style, children}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    const p = S.lin(at, 10, d) * (out === undefined ? 1 : 1 - S.lin(out, 10));
    if (p <= 0) return null;
    const W = width || 1000;
    const left = anchor === 'l' ? x : anchor === 'c' ? x - W / 2 : x - W;
    return <div style={{position: 'absolute', left, top: y, width: anchor === 'l' && !width ? undefined : W, textAlign: anchor === 'l' ? 'left' : anchor === 'c' ? 'center' : 'right', opacity: p * o, fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, whiteSpace: width ? 'normal' : 'nowrap', lineHeight: lh, ...style}}>{children}</div>;
  };
export const Txt: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; mono?: boolean; o?: number; anchor?: 'l' | 'c' | 'r'; width?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, c = C.text, s = 30, w = 700, mono, o = 1, anchor = 'l', width, style, children}) => {
    const W = width || 1000;
    const left = anchor === 'l' ? x : anchor === 'c' ? x - W / 2 : x - W;
    return <div style={{position: 'absolute', left, top: y, width: anchor === 'l' && !width ? undefined : W, textAlign: anchor === 'l' ? 'left' : anchor === 'c' ? 'center' : 'right', opacity: o, fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, whiteSpace: width ? 'normal' : 'nowrap', lineHeight: 1.2, ...style}}>{children}</div>;
  };

/** Formula markup: [w] sets a bold vector or matrix, _d a real subscript (one character). Mono by default. */
export const fm = (s: string, sans = false): React.ReactNode[] => {
  const out: React.ReactNode[] = [];
  let i = 0, buf = '', k = 0;
  const flush = () => { if (buf) { out.push(buf); buf = ''; } };
  while (i < s.length) {
    const ch = s[i];
    if (ch === '[') {
      const j = s.indexOf(']', i);
      flush(); out.push(<b key={k++} style={{fontWeight: 800}}>{s.slice(i + 1, j)}</b>); i = j + 1; continue;
    }
    if (ch === '_' && i + 1 < s.length) {
      flush(); out.push(<sub key={k++} style={{fontSize: '0.66em', verticalAlign: '-0.3em', lineHeight: 0, fontFamily: sans ? FONT : MONO}}>{s[i + 1]}</sub>); i += 2; continue;
    }
    buf += ch; i++;
  }
  flush();
  return out;
};
/** A formula line: mono, weight 500, vectors bold. */
export const Fm: React.FC<{t: string; s?: number; c?: string; style?: React.CSSProperties}> = ({t, s = 36, c = C.text, style}) => (
  <span style={{fontFamily: MONO, fontSize: s, fontWeight: 500, color: c, whiteSpace: 'nowrap', ...style}}>{fm(t)}</span>
);
/** x with a hat drawn as a small chevron (no combining hats in mono). */
export const Hat: React.FC<{ch?: string; bold?: boolean}> = ({ch = 'x', bold = true}) => (
  <span style={{position: 'relative', display: 'inline-block', fontWeight: bold ? 800 : undefined}}>
    {ch}
    <svg viewBox="0 0 20 10" style={{position: 'absolute', left: '8%', top: '-0.08em', width: '0.62em', height: '0.32em', overflow: 'visible'}}>
      <polyline points="1,9 10,1 19,9" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  </span>
);
/** A stacked fraction (HTML). */
export const Frac: React.FC<{n: React.ReactNode; d: React.ReactNode; nO?: number; dO?: number; nc?: string; dc?: string; s?: number}> = ({n, d, nO = 1, dO = 1, nc = C.text, dc = C.text, s = 40}) => (
  <span style={{display: 'inline-flex', flexDirection: 'column', alignItems: 'center', verticalAlign: 'middle', fontFamily: MONO, fontSize: s, fontWeight: 500}}>
    <span style={{padding: '0 10px 6px', color: nc, opacity: nO, whiteSpace: 'nowrap'}}>{n}</span>
    <span style={{alignSelf: 'stretch', height: 3, background: C.text, borderRadius: 2}} />
    <span style={{padding: '6px 10px 0', color: dc, opacity: dO, whiteSpace: 'nowrap'}}>{d}</span>
  </span>
);

/** Verdict marks, small, beside a number. */
export const Ck: React.FC<{o?: number; s?: number}> = ({o = 1, s = 36}) => <span style={{color: C.green, fontWeight: 800, fontSize: s, opacity: o, fontFamily: FONT, marginLeft: 10}}>✓</span>;
export const Xx: React.FC<{o?: number; s?: number}> = ({o = 1, s = 36}) => <span style={{color: C.red, fontWeight: 800, fontSize: s, opacity: o, fontFamily: FONT, marginLeft: 10}}>✗</span>;

/** A small boxed note card at an absolute position, fading in on a key. */
export const Note: React.FC<{x: number; y: number; w: number; at?: K; d?: number; out?: K; c?: string; s?: number; k?: string; o?: number; children?: React.ReactNode}> = ({x, y, w, at = 0, d = 0, out, c = C.gold, s = 32, k, o = 1, children}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.sp(at, d), q = out === undefined ? 1 : 1 - S.lin(out, 10);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: Math.min(1, p * 1.5) * q * o, transform: `translateY(${(1 - p) * 26}px)`, boxSizing: 'border-box',
      background: rgba(c, 0.1), border: `2px solid ${rgba(c, 0.6)}`, borderLeft: `8px solid ${c}`, borderRadius: 14, padding: '14px 22px', fontFamily: FONT, color: C.text}}>
      {k ? <div style={{fontSize: 22, fontWeight: 800, letterSpacing: 2.5, textTransform: 'uppercase', color: c, marginBottom: 6}}>{k}</div> : null}
      <div style={{fontSize: s, fontWeight: 650, lineHeight: 1.25, color: C.text}}>{children}</div>
    </div>
  );
};

/** A small rounded chip drawn in SVG. */
export const SChip: React.FC<{x: number; y: number; w?: number; h?: number; c?: string; t: React.ReactNode; o?: number; fill?: number; s?: number; dash?: boolean}> = ({x, y, w = 100, h = 56, c = C.blue, t, o = 1, fill = 0.18, s = 30, dash}) => (
  <g opacity={o}>
    <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={h / 2} fill={rgba(c, fill)} stroke={c} strokeWidth={2.5} strokeDasharray={dash ? '7 6' : undefined} />
    <text x={x} y={y + s * 0.36} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={s}>{t}</text>
  </g>
);
