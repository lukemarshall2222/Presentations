// Recurring elements (outline R1 to R3; R4 is the kit's Ring), code and formula setting, small timing helpers.
// R1 Reckoning: the strip at the right edge that tallies the operations in the sum on screen.
// R2 Vernier: the brass tolerance vernier, bottom right: the error you can afford (green) and the current error (needle).
// R3 LogColumn: the ruled column of readings in the log book.
import React from 'react';
import {C, FONT, HAND, MONO, SERIF, rgba, useS, In} from './kit';

type S_ = ReturnType<typeof useS>;
type K = string | number;
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const since = (S: S_, k: K, d = 0) => S.f - S.at(k, d);
export const ez = (S: S_, k: K, dur = 20, d = 0) => S.ease(k, dur, d);
export const li = (S: S_, k: K, dur = 15, d = 0) => S.lin(k, dur, d);
/** A smooth 0..1 between two cues (or frame numbers). */
export const span = (S: S_, a: K, b: K, da = 0, db = 0) => { const x = S.at(a, da), y = Math.max(x + 1, S.at(b, db)); return clamp01((S.f - x) / (y - x)); };
export const smooth = (t: number) => t * t * (3 - 2 * t);
export const fmt = (x: number) => x.toLocaleString('en-US');

// ---------------------------------------------------------------- R1 the reckoning strip
export type Tally = {add?: number; mul?: number; div?: number; flt?: number};
const COLS: [keyof Tally, string, string][] = [['add', '+ ≫', C.ink], ['mul', '×', '#8a6a24'], ['div', '÷', C.red], ['flt', 'fl', '#7a1f18']];
/** Tally marks in groups of five, top down. */
const Tallies: React.FC<{n: number; x: number; y: number; c: string; w?: number}> = ({n, x, y, c, w = 26}) => {
  const out: React.ReactNode[] = [];
  const full = Math.floor(n);
  for (let i = 0; i < full; i++) {
    const g = Math.floor(i / 5), k = i % 5, gy = y + g * 30;
    if (k < 4) out.push(<line key={i} x1={x + 3 + k * 6} x2={x + 3 + k * 6} y1={gy} y2={gy + 22} stroke={c} strokeWidth={3} strokeLinecap="round" />);
    else out.push(<line key={i} x1={x - 1} x2={x + w - 1} y1={gy + 19} y2={gy + 3} stroke={c} strokeWidth={3} strokeLinecap="round" />);
  }
  return <>{out}</>;
};
/** R1. counts per column; strike 0..1 draws a line through every tally; o fades the strip. */
export const Reckoning: React.FC<{t: Tally; strike?: number; o?: number; y0?: number; y1?: number; big?: Tally; foot?: string; footC?: string}> = ({t, strike = 0, o = 1, y0 = 120, y1 = 1010, big, foot, footC = C.ink}) => {
  const x0 = 1762, w = 140, cw = w / 4;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: o, pointerEvents: 'none'}}>
      <rect x={x0 + 6} y={y0 + 8} width={w} height={y1 - y0} rx={3} fill="#000" opacity={0.45} />
      <rect x={x0} y={y0} width={w} height={y1 - y0} rx={3} fill={C.paper} />
      <rect x={x0} y={y0} width={w} height={y1 - y0} rx={3} fill="none" stroke={rgba(C.ink, 0.45)} strokeWidth={2} />
      {COLS.map(([, , ], i) => i ? <line key={i} x1={x0 + i * cw} x2={x0 + i * cw} y1={y0 + 6} y2={y1 - 6} stroke={rgba(C.ink, 0.3)} strokeWidth={1.5} /> : null)}
      <line x1={x0 + 4} x2={x0 + w - 4} y1={y0 + 52} y2={y0 + 52} stroke={rgba(C.ink, 0.5)} strokeWidth={2} />
      {COLS.map(([k, sym, c], i) => <text key={k} x={x0 + i * cw + cw / 2} y={y0 + 38} textAnchor="middle" fontFamily={k === 'add' ? MONO : SERIF} fontWeight={700} fontSize={k === 'add' ? 17 : k === 'flt' ? 24 : 32} fill={c}>{sym}</text>)}
      {COLS.map(([k, , c], i) => <Tallies key={k} n={t[k] || 0} x={x0 + i * cw + 4} y={y0 + 66} c={c} />)}
      {COLS.map(([k, , c], i) => big && big[k] !== undefined ? <text key={'b' + k} x={x0 + i * cw + cw / 2} y={y0 + 100} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={36} fill={c}>{big[k]}</text> : null)}
      {foot ? <text x={x0 + w / 2} y={y1 - 22} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={28} fill={footC}>{foot}</text> : null}
      {strike > 0 ? <line x1={x0 + 6} y1={y0 + 60} x2={x0 + 6 + (w - 12) * strike} y2={y0 + 60 + (y1 - y0 - 80) * strike} stroke={C.red} strokeWidth={5} strokeLinecap="round" /> : null}
    </svg>
  );
};

// ---------------------------------------------------------------- R2 the tolerance vernier
/** R2. err and budget in the same units, on a scale from 0 to max. */
export const Vernier: React.FC<{err: number; budget: number; max: number; o?: number; x?: number; y?: number; label?: string; unit?: string}> = ({err, budget, max, o = 1, x = 1480, y = 890, label = 'error', unit = ''}) => {
  const w = 380, h = 112, sx = (v: number) => x + 30 + (Math.min(v, max) / max) * (w - 60);
  const inside = err <= budget;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: o, pointerEvents: 'none'}}>
      <rect x={x + 6} y={y + 8} width={w} height={h} rx={12} fill="#000" opacity={0.5} />
      <rect x={x} y={y} width={w} height={h} rx={12} fill="url(#w-brass)" stroke="#6e5018" strokeWidth={3} />
      <rect x={x + 18} y={y + 16} width={w - 36} height={46} rx={4} fill="#e9d9a8" stroke="#8a6a24" strokeWidth={1.5} />
      <rect x={sx(0)} y={y + 18} width={sx(budget) - sx(0)} height={42} fill={rgba(C.green, 0.75)} />
      {Array.from({length: 21}, (_, i) => <line key={i} x1={sx(max * i / 20)} x2={sx(max * i / 20)} y1={y + 18} y2={y + 18 + (i % 5 ? 12 : 22)} stroke={C.ink} strokeWidth={i % 5 ? 1.2 : 2.2} />)}
      <path d={`M ${sx(err)} ${y + 56} l -13 26 h 26 Z`} fill={inside ? C.ink : C.red} stroke="#e9d9a8" strokeWidth={1.5} />
      <line x1={sx(err)} x2={sx(err)} y1={y + 18} y2={y + 58} stroke={inside ? C.ink : C.red} strokeWidth={3} />
      <text x={x + 20} y={y + 100} fontFamily={FONT} fontWeight={800} fontSize={20} letterSpacing={2} fill={C.ink}>{label.toUpperCase()}</text>
      <text x={x + w - 20} y={y + 100} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize={20} letterSpacing={1} fill={inside ? '#2f5a2c' : C.red}>{inside ? 'WITHIN BUDGET' : 'OVER BUDGET'}{unit}</text>
    </svg>
  );
};

// ---------------------------------------------------------------- R3 the log column
/** R3. The ruled column of readings: values written in ink, one per row, an optional index column in pencil.
    first: the index of the top visible row; rows: how many fit; lit: [from, to) of rows to light; scroll may be fractional. */
export const LogColumn: React.FC<{x: number; y: number; w?: number; rowH?: number; values: (number | string)[]; first?: number; rows: number; lit?: [number, number]; head?: string; index?: boolean; ink?: (i: number) => number; s?: number; i0?: number}> =
  ({x, y, w = 200, rowH = 54, values, first = 0, rows, lit, head = 'reading', index = true, ink, s = 40, i0 = 0}) => {
    const out: React.ReactNode[] = [];
    const f0 = Math.floor(first), fr = first - f0;
    for (let k = -1; k <= rows; k++) {
      const i = f0 + k; if (i < 0 || i >= values.length) continue;
      const ry = y + 60 + (k - fr) * rowH;
      if (ry < y + 60 - rowH * 0.5 || ry > y + 60 + (rows - 0.5) * rowH) continue;
      const a = ink ? ink(i) : 1;
      const on = lit && i >= lit[0] && i < lit[1];
      out.push(<g key={i}>
        {on ? <rect x={x - (index ? 70 : 0)} y={ry} width={w + (index ? 70 : 0)} height={rowH} fill={rgba(C.lamp, 0.22)} /> : null}
        {index ? <text x={x - 14} y={ry + rowH * 0.7} textAnchor="end" fontFamily={MONO} fontSize={22} fill={rgba(C.ink, 0.5)}>{i + i0}</text> : null}
        <text x={x + w / 2} y={ry + rowH * 0.74} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={s} fill={C.ink} opacity={a}>{values[i]}</text>
      </g>);
    }
    return (
      <g>
        <text x={x + w / 2} y={y + 40} textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontWeight={500} fontSize={30} fill={rgba(C.ink, 0.75)}>{head}</text>
        <line x1={x - (index ? 70 : 0)} x2={x + w} y1={y + 56} y2={y + 56} stroke={rgba(C.ink, 0.6)} strokeWidth={2.5} />
        {Array.from({length: rows + 1}, (_, k) => <line key={k} x1={x - (index ? 70 : 0)} x2={x + w} y1={y + 60 + k * rowH} y2={y + 60 + k * rowH} stroke={rgba(C.blue, 0.3)} strokeWidth={1.5} />)}
        <line x1={x} x2={x} y1={y + 6} y2={y + 60 + rows * rowH} stroke={rgba(C.red, 0.35)} strokeWidth={1.5} />
        {out}
      </g>
    );
  };

// ---------------------------------------------------------------- code and formulas
const KW = new Set(['if', 'else', 'while', 'for', 'return', 'struct', 'int', 'unsigned', 'const', 'enum', 'sizeof', 'void', 'long']);
/** One line of C, coloured for a parchment ground. Characters are kept exactly as given. */
export const CLine: React.FC<{text: string}> = ({text}) => {
  const parts: React.ReactNode[] = [];
  const re = /(#define|#include)|(0x[0-9A-Fa-f]+|\d[\d,]*(?:\.\d+)?)|([A-Za-z_][A-Za-z_0-9]*)|(\s+)|(.)/g;
  let m: RegExpExecArray | null, k = 0;
  while ((m = re.exec(text))) {
    const [t, pre, num, id] = m;
    const c = pre ? '#8a6a24' : num ? C.blue : id ? (KW.has(id) ? '#8c3a22' : C.ink) : m[5] ? '#5b4a3a' : C.ink;
    parts.push(<span key={k++} style={{color: c, fontWeight: pre || (id && KW.has(id)) ? 700 : 500}}>{t}</span>);
  }
  return <>{parts}</>;
};
/** A code card: C on parchment, mono, at least 26 px. */
export const Code: React.FC<{x: number; y: number; w?: number; text: string; s?: number; at?: K; d?: number; out?: K; hl?: number[]; title?: string; tag?: string; style?: React.CSSProperties; from?: any}> = ({x, y, w, text, s = 34, at = 0, d = 0, out, hl = [], title, tag, style, from = 'up'}) => (
  <In at={at} d={d} out={out} x={x} y={y} w={w} from={from}>
    <div style={{position: 'relative', background: `linear-gradient(180deg, #f4ead0, ${C.paper2})`, borderRadius: 6, padding: '14px 24px', boxShadow: '0 14px 34px rgba(0,0,0,0.55)', borderLeft: `6px solid ${C.brass}`, ...style}}>
      {title ? <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, color: rgba(C.ink, 0.6), marginBottom: 6, letterSpacing: 1.5, textTransform: 'uppercase', whiteSpace: 'nowrap'}}>{title}</div> : null}
      {text.split('\n').map((l, i) => <div key={i} style={{fontFamily: MONO, fontSize: s, lineHeight: 1.38, whiteSpace: 'pre', background: hl.includes(i) ? rgba(C.lamp, 0.25) : undefined, borderRadius: 4, padding: '0 6px', margin: '0 -6px'}}><CLine text={l} /></div>)}
      {tag ? <div style={{position: 'absolute', right: 12, top: -16, fontFamily: FONT, fontSize: 20, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: C.night, background: C.dim, borderRadius: 6, padding: '1px 10px', whiteSpace: 'nowrap'}}>{tag}</div> : null}
    </div>
  </In>
);
/** Typeset formula text: single letters italic, the rest upright, in the serif. */
export const Fm: React.FC<{children: string; s?: number; c?: string; w?: number; plain?: boolean; style?: React.CSSProperties}> = ({children, s = 48, c = C.text, w = 500, plain, style}) => {
  const parts: React.ReactNode[] = [];
  const re = /([A-Za-z]+)|([^A-Za-z]+)/g;
  let m: RegExpExecArray | null, k = 0;
  while ((m = re.exec(children))) {
    if (m[1]) parts.push(<span key={k++} style={{fontStyle: m[1].length === 1 && !plain ? 'italic' : 'normal'}}>{m[1]}</span>);
    else parts.push(<span key={k++}>{m[2]}</span>);
  }
  return <span style={{fontFamily: SERIF, fontSize: s, color: c, fontWeight: w, whiteSpace: 'nowrap', ...style}}>{parts}</span>;
};
/** A label on the dark table: parchment text, with a soft backing so it reads over anything. */
export const Lbl: React.FC<{x: number; y: number; at?: K; d?: number; out?: K; s?: number; c?: string; w?: number; back?: boolean; center?: boolean; children?: React.ReactNode; style?: React.CSSProperties; from?: any}> = ({x, y, at = 0, d = 0, out, s = 30, c = C.text, w = 600, back = true, center, children, style, from = 'fade'}) => (
  <In at={at} d={d} out={out} x={x} y={y} from={from}>
    <div style={{transform: center ? 'translateX(-50%)' : undefined, display: 'inline-block', whiteSpace: 'nowrap', fontFamily: FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.3,
      background: back ? 'rgba(16,12,10,0.72)' : undefined, borderRadius: 10, padding: back ? '6px 16px' : 0, ...style}}>{children}</div>
  </In>
);
/** A parchment note (ink on paper) that springs in on a cue. */
export const Note: React.FC<{x: number; y: number; at?: K; d?: number; out?: K; s?: number; w?: number; center?: boolean; children?: React.ReactNode; style?: React.CSSProperties; from?: any}> = ({x, y, at = 0, d = 0, out, s = 30, w, center, children, style, from = 'up'}) => (
  <In at={at} d={d} out={out} x={x} y={y} w={w} from={from}>
    <div style={{transform: center ? 'translateX(-50%)' : undefined, display: w ? 'block' : 'inline-block', whiteSpace: w ? undefined : 'nowrap', boxSizing: 'border-box',
      background: `linear-gradient(180deg, #f4ead0, ${C.paper2})`, color: C.ink, fontFamily: FONT, fontSize: s, fontWeight: 600, lineHeight: 1.3, borderRadius: 6, padding: '10px 20px', boxShadow: '0 12px 28px rgba(0,0,0,0.5)', ...style}}>{children}</div>
  </In>
);

// ---------------------------------------------------------------- Rough.js pencil
import rough from 'roughjs';
export const gen = rough.generator();
type RD = ReturnType<typeof gen.line>;
/** Draws a Rough.js drawable; t 0..1 draws it on (pencil), o fades it. */
export const R: React.FC<{d: RD; t?: number; o?: number}> = ({d, t = 1, o = 1}) => {
  const ps = gen.toPaths(d);
  if (t <= 0) return null;
  return <g opacity={o}>{ps.map((p, i) => <path key={i} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill={p.fill && p.fill !== 'none' ? p.fill : 'none'} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - t} strokeLinecap="round" />)}</g>;
};
