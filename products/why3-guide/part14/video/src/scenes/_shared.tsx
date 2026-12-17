// Shared helpers for Part 14's scene files (not a scene module).
import React from 'react';
import {C, FONT, MONO, In, rgba, useS} from '../kit';
import {Code, GoalChip, W, type Status} from '../series';
export {Fx, Illus, GoalChip, Code, W} from '../series';

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
type K = string | number;

/** Generated (target-language) cards wear a grey rule; proved WhyML wears the series green. */
export const GEN = '#8f9bb8';
export const WAX = {c: '#efe2c0', d: '#cdb98a', ink: '#8d774a'};
export const STEEL = {c: '#aab4c8', d: '#5f6b85', hi: '#e3e9f5', ink: '#2a3348'};

// ---- code cards at a fixed place, with known line positions -------------------------------------
const TITLE_H = 40, PAD_X = 28, PAD_Y = 20;
export const cardH = (code: string, size = 24, titled = true) => 2 * PAD_Y + (titled ? TITLE_H : 0) + code.split('\n').length * size * 1.38;
/** Rectangle of `text` (its nth occurrence) inside a card placed at x, y. */
export const tok = (x: number, y: number, code: string, text: string, o: {size?: number; titled?: boolean; nth?: number} = {}) => {
  const {size = 24, titled = true, nth = 0} = o;
  const lines = code.split('\n');
  let seen = 0;
  for (let i = 0; i < lines.length; i++) {
    let c = lines[i].indexOf(text);
    while (c >= 0) {
      if (seen++ === nth) return {x: x + PAD_X + c * size * 0.6, y: y + PAD_Y + (titled ? TITLE_H : 0) + i * size * 1.38, w: text.length * size * 0.6, h: size * 1.38, line: i + 1};
      c = lines[i].indexOf(text, c + 1);
    }
  }
  throw new Error(`tok: ${text} not found`);
};
type CA = {x: number; y: number; w?: number; code: string; lang?: any; size?: number; title?: string; tag?: string; at?: K; d?: number; out?: K; from?: any; kind?: 'proved' | 'generated' | 'plain'; hl?: number[]; hlColor?: string; dimOthers?: boolean; show?: number; o?: number};
/** A code card placed on the board. The thin rule on top is green (proved WhyML) or grey (generated). */
export const CodeAt: React.FC<CA> = ({x, y, w, code, lang = 'whyml', size = 24, title, tag, at = 0, d = 0, out, from = 'up', kind = 'plain', hl, hlColor, dimOthers, show, o = 1}) => (
  <In at={at} d={d} out={out} x={x} y={y} w={w} from={from}>
    <div style={{opacity: o}}>
      <Code code={code} lang={lang} size={size} title={title} tag={tag} w={w ?? 'max-content'} hl={hl} hlColor={hlColor} dimOthers={dimOthers} show={show} style={{lineHeight: '30px', boxShadow: '0 16px 40px rgba(0,0,0,0.4)'}} />
      {kind === 'plain' ? null : <div style={{position: 'absolute', left: 14, right: 14, top: -3, height: 5, borderRadius: 3, background: kind === 'proved' ? W.proved : GEN}} />}
    </div>
  </In>
);
/** An outline drawn round a token of a card. */
export const Mark: React.FC<{r: {x: number; y: number; w: number; h: number}; at: K; d?: number; out?: K; c?: string; fill?: number}> = ({r, at, d = 0, out, c = W.unknown, fill = 0.16}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.ease(at, 12, d) * (out === undefined ? 1 : 1 - S.lin(out, 8));
  return <div style={{position: 'absolute', left: r.x - 5, top: r.y - 1, width: r.w + 10, height: r.h + 2, boxSizing: 'border-box', borderRadius: 8, border: `3px solid ${c}`, background: rgba(c, fill), opacity: p, transform: `scale(${1.25 - 0.25 * p})`}} />;
};

// ---- positioned bits ----------------------------------------------------------------------------
export const Lb: React.FC<{x: number; y: number; w?: number; at?: K; d?: number; out?: K; s?: number; c?: string; mono?: boolean; center?: boolean; it?: boolean; wt?: number; from?: any; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, w, at = 0, d = 0, out, s = 28, c = C.text, mono, center, it, wt = 600, from = 'fade', style, children}) => (
    <In at={at} d={d} out={out} x={x} y={y} w={w} from={from}>
      <div style={{fontFamily: mono ? MONO : FONT, fontSize: s, color: c, fontWeight: wt, fontStyle: it ? 'italic' : undefined, textAlign: center ? 'center' : undefined, lineHeight: 1.25, whiteSpace: w ? undefined : 'nowrap', ...style}}>{children}</div>
    </In>
  );
export const Note: React.FC<{at?: K; d?: number; y?: number; x?: number; w?: number; out?: K; children?: React.ReactNode}> = ({at = 0, d = 0, y = 984, x = 100, w, out, children}) => (
  <Lb at={at} d={d} out={out} x={x} y={y} w={w} s={24} c={C.dim} it wt={500}>{children}</Lb>
);
export const Term: React.FC<{at?: K; d?: number; x: number; y: number; w?: number; word: string; out?: K; c?: string; s?: number; children?: React.ReactNode}> = ({at = 0, d = 0, x, y, w, word, out, c = C.gold, s = 26, children}) => (
  <In at={at} d={d} x={x} y={y} w={w} from="fade" out={out}>
    <div style={{fontFamily: FONT, fontSize: s, lineHeight: 1.3, color: C.slate, whiteSpace: w ? 'normal' : 'nowrap', boxSizing: 'border-box', padding: '8px 16px', borderRadius: 10, background: rgba(C.panel, 0.92), border: `1.5px solid ${rgba(c, 0.45)}`}}>
      <span style={{color: c, fontWeight: 800}}>{word}</span>{': '}{children}
    </div>
  </In>
);
export const ChipAt: React.FC<{x: number; y: number; name?: string; status: Status; from?: Status; flip?: K; at?: K; d?: number; size?: number; out?: K}> =
  ({x, y, name = '', status, from, flip, at = 0, d = 0, size = 26, out}) => (
    <In at={at} d={d} x={x} y={y} from="pop" out={out}><GoalChip name={name} status={status} from={from} at={flip} size={size} /></In>
  );
/** Inline mono. */
export const m = (t: React.ReactNode, c: string = C.text) => <span style={{fontFamily: MONO, color: c, fontSize: '0.94em', whiteSpace: 'pre'}}>{t}</span>;
/** A round yes/no badge. */
export const YN: React.FC<{ok: boolean; s?: number; style?: React.CSSProperties}> = ({ok, s = 34, style}) => (
  <span style={{display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: s, height: s, borderRadius: s, background: ok ? W.proved : W.invalid, color: C.bg, fontFamily: FONT, fontWeight: 800, fontSize: s * 0.68, flexShrink: 0, ...style}}>{ok ? '✓' : '✗'}</span>
);
const hex = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
export const mix = (a: string, b: string, t: number) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * clamp01(t))).join(',')})`; };
/** SVG text in the kit's fonts. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; mono?: boolean; a?: 'start' | 'middle' | 'end'; w?: number; o?: number; children?: React.ReactNode}> = ({x, y, s = 26, c = C.text, mono, a = 'middle', w = 700, o = 1, children}) => (
  <text x={x} y={y} fill={c} fontFamily={mono ? MONO : FONT} fontSize={s} fontWeight={w} textAnchor={a} opacity={o} style={{whiteSpace: 'pre'}}>{children}</text>
);
export const Sparkle: React.FC<{x: number; y: number; r?: number; o?: number}> = ({x, y, r = 16, o = 1}) => (
  <path d={`M${x},${y - r} Q${x},${y} ${x + r},${y} Q${x},${y} ${x},${y + r} Q${x},${y} ${x - r},${y} Q${x},${y} ${x},${y - r}Z`} fill="#fff6d8" opacity={o} />
);

// ---- the lost-wax casting (recurring: S0-1, called back in S5-1) -----------------------------------
export const C_LINES = ['int32_t locate_max(…) {', '  for (j = 1; ; ++j) {', '    if (a[idx] < a[j]) …', '  }', '  return idx;', '}'];
export const J_LINES = ['class Directory {', '  void addEmployee(…) {', '    this.employees', '      .put(name, …);', '  }', '}'];
/** A slab with raised lettering: wax (the model) or steel (a casting). */
export const Slab: React.FC<{x: number; y: number; w?: number; h?: number; lines: string[]; steel?: boolean; letter?: string; o?: number; s?: number; children?: React.ReactNode}> = ({x, y, w = 500, h = 300, lines, steel, letter, o = 1, s = 25, children}) => {
  const P = steel ? {a: STEEL.hi, b: STEEL.c, c: STEEL.d, ink: STEEL.ink, up: 'rgba(255,255,255,0.75)'} : {a: '#fbf2da', b: WAX.c, c: WAX.d, ink: WAX.ink, up: 'rgba(255,255,255,0.9)'};
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: steel ? 14 : 26, background: `linear-gradient(155deg, ${P.a}, ${P.b} 45%, ${P.c})`, border: `3px solid ${P.c}`, boxShadow: `inset 0 3px 0 ${P.up}, 0 18px 40px rgba(0,0,0,0.5)`, color: P.ink}}>
      {letter ? <div style={{position: 'absolute', right: 22, bottom: 4, fontFamily: FONT, fontWeight: 800, fontSize: 92, color: P.b, textShadow: `0 2px 0 ${P.ink}, 0 -2px 0 #fff`}}>{letter}</div> : null}
      <div style={{position: 'absolute', left: 26, top: 22, fontFamily: MONO, fontWeight: 700, fontSize: s, lineHeight: 1.5, whiteSpace: 'pre', color: P.ink, textShadow: `0 2px 0 ${P.up}`}}>{lines.map((l, i) => <div key={i} style={{color: P.ink}}>{l}</div>)}</div>
      {children}
    </div>
  );
};
export const DRIPS = ['requires', 'ensures', 'invariant', 'ghost'];
/** A puddle of cooled wax with its label. */
export const Drip: React.FC<{x: number; y: number; t: string; o?: number; s?: number; w?: number; falling?: boolean}> = ({x, y, t, o = 1, s = 26, w = 170, falling}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, height: 58, opacity: o, color: WAX.ink, background: `radial-gradient(ellipse at 40% 25%, #fff6de, ${WAX.c} 45%, ${WAX.d})`, borderRadius: falling ? '46% 46% 50% 50% / 70% 70% 40% 40%' : '50% 46% 52% 48% / 58% 52% 50% 48%', fontFamily: MONO, fontWeight: 700, fontSize: s, lineHeight: '56px', textAlign: 'center', boxShadow: '0 8px 18px rgba(0,0,0,0.35)'}}>{t}</div>
);
