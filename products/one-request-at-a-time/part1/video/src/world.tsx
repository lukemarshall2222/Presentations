// One Request at a Time, part 1: drawings and helpers for this video. The shared shop, browser card and request
// tokens are in shop.tsx (all three parts); this file has what only this video draws.
import React from 'react';
import {C, FONT, MONO, rgba} from './kit';
import {R, monoStack} from './palette';
import {paintRust} from './rustkit';
import {shopMix} from './shop';

export const mono = monoStack(MONO);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const cl01 = (t: number) => Math.max(0, Math.min(1, t));
export const smooth = (t: number) => { const x = cl01(t); return x * x * (3 - 2 * x); };
export const mix = shopMix;
export const dk = (c: string, t = 0.35) => mix(c, '#000000', t);
export const lt = (c: string, t = 0.2) => mix(c, '#ffffff', t);
/** A value that travels through [frame, value] knots with eased moves. */
export const path = (f: number, K: [number, number][]) => {
  if (f <= K[0][0]) return K[0][1];
  for (let i = 0; i < K.length - 1; i++) if (f < K[i + 1][0]) return lerp(K[i][1], K[i + 1][1], smooth((f - K[i][0]) / Math.max(1, K[i + 1][0] - K[i][0])));
  return K[K.length - 1][1];
};
/** Piecewise-linear through [frame, value] knots (no easing). */
export const pw = (f: number, K: [number, number][]) => {
  if (f <= K[0][0]) return K[0][1];
  for (let i = 0; i < K.length - 1; i++) if (f < K[i + 1][0]) return lerp(K[i][1], K[i + 1][1], (f - K[i][0]) / Math.max(1, K[i + 1][0] - K[i][0]));
  return K[K.length - 1][1];
};
export const useUid = () => 'w' + React.useId().replace(/[^a-z0-9]/gi, '');
export const PAPER = '#efe7d4', INK = '#262321', BRASS = '#d4a443';
/** Commands typed at the prompt: inputs, not outputs (check.py ran curl -sS -i --max-time 20 on a free port). */
export const CURL = (p: string) => `curl -i http://127.0.0.1:7878${p}`;

/** Text in SVG. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; m?: boolean; a?: 'start' | 'middle' | 'end'; w?: number; o?: number; i?: boolean; ls?: number; children?: React.ReactNode}> = ({x, y, s = 26, c = C.text, m, a = 'middle', w = 700, o = 1, i, ls, children}) => (
  <text x={x} y={y} fontFamily={m ? mono : FONT} fontSize={s} fontWeight={w} fill={c} textAnchor={a} opacity={o} fontStyle={i ? 'italic' : undefined} letterSpacing={ls} style={{whiteSpace: 'pre'}}>{children}</text>
);
/** A loose line of painted Rust (HTML). */
export const Ln: React.FC<{x: number; y: number; t: string; s?: number; o?: number; center?: boolean; w?: number; style?: React.CSSProperties}> = ({x, y, t, s = 30, o = 1, center, w = 500, style}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: center ? 'translateX(-50%)' : undefined, opacity: o, fontFamily: mono, fontSize: s, fontWeight: w, lineHeight: 1.3, whiteSpace: 'pre', color: R.ident, ...style}}>{paintRust(t)}</div>
);
/** Plain mono text (HTML), no colouring. */
export const Mo: React.FC<{x: number; y: number; t: React.ReactNode; s?: number; c?: string; o?: number; w?: number; style?: React.CSSProperties}> = ({x, y, t, s = 26, c = C.text, o = 1, w = 500, style}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: mono, fontSize: s, fontWeight: w, lineHeight: 1.3, whiteSpace: 'pre', color: c, ...style}}>{t}</div>
);
/** A labelled bracket under (or over) a span of x, drawn in SVG. */
export const Brace: React.FC<{x1: number; x2: number; y: number; p?: number; c?: string; label?: string; up?: boolean; s?: number; h?: number}> = ({x1, x2, y, p = 1, c = C.gold, label, up, s = 26, h = 14}) => {
  if (p <= 0) return null;
  const d = up ? -1 : 1, mx = (x1 + x2) / 2;
  const L = (x2 - x1) * p;
  return (
    <g opacity={Math.min(1, p * 2)}>
      <path d={`M${mx - L / 2},${y} v${d * h} H${mx + L / 2} v${-d * h}`} fill="none" stroke={c} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" />
      <path d={`M${mx},${y + d * h} v${d * 10}`} stroke={c} strokeWidth={4} strokeLinecap="round" />
      {label ? <Tx x={mx} y={y + d * (h + 12) + (up ? -6 : s)} s={s} c={c} o={cl01(p * 1.5 - 0.3)}>{label}</Tx> : null}
    </g>
  );
};
/** A soft rounded highlight box (HTML), for marking a span on a card. */
export const Mark: React.FC<{x: number; y: number; w: number; h: number; p?: number; c?: string; fill?: number}> = ({x, y, w, h, p = 1, c = C.gold, fill = 0.14}) => p <= 0 ? null : (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 8, border: `3px solid ${rgba(c, 0.9 * p)}`, background: rgba(c, fill * p), boxSizing: 'border-box', transform: `scale(${0.92 + 0.08 * p})`}} />
);
