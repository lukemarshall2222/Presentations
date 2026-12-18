// Next, Please's own drawings and helpers. The barber's shop, the browser card and the request tokens are shared
// (shop.tsx, built by Part 1); everything here is this video's. Drawings take their state as props computed from the frame.
import React from 'react';
import {C, FONT, MONO, rgba, useS, interpolate, CL} from './kit';
import {R, monoStack} from './palette';
import {paintRust} from './rustkit';

export const mono = monoStack(MONO);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const cl01 = (t: number) => Math.max(0, Math.min(1, t));
export const smooth = (t: number) => { const x = cl01(t); return x * x * (3 - 2 * x); };
/** A value that travels through [frame, value] knots with eased moves. */
export const path = (f: number, K: [number, number][]) => {
  if (f <= K[0][0]) return K[0][1];
  for (let i = 0; i < K.length - 1; i++) if (f < K[i + 1][0]) return lerp(K[i][1], K[i + 1][1], smooth((f - K[i][0]) / Math.max(1, K[i + 1][0] - K[i][0])));
  return K[K.length - 1][1];
};
export const mix = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * cl01(t)).toString(16).padStart(2, '0')).join('');
};
export const dk = (c: string, t = 0.35) => mix(c, '#000000', t);
export const lt = (c: string, t = 0.2) => mix(c, '#ffffff', t);
/** An id for gradients and clips that stays unique when several frames share a page. */
export const useUid = () => 'u' + React.useId().replace(/[^a-z0-9]/gi, '');

/** shop.tsx names its gradients 's' + useId(), some plain (Mirror, Door glass, Person) and some with a one-letter
    suffix (Lamp k/p/g, Chair c/b, Interior w/f/p). React's ids count up in base 32 across the whole tab, so in a fresh
    tab a plain id such as 's«r1k»' can equal another component's 's«r1»' + 'k', and a mirror's glass gets painted with
    a lamp's light cone. Mounting this first in a scene uses up the low ids, so the shop's own ids start high enough
    that no such pair can be on screen together. (shop.tsx is shared and stays unchanged.) */
const ID_BURN = 320;
export const IdGuard: React.FC = () => { for (let i = 0; i < ID_BURN; i++) React.useId(); return null; };

/** The fixed worker colours (outline: worker 0 blue, 1 teal, 2 gold, 3 violet), and the main thread's cream. */
export const WK = [C.blue, C.teal, C.gold, C.violet];
export const CREAM = '#f3efe6';
export const SPAWNED = C.orange; // a thread made by thread::spawn for one request
export const BRASS = '#d8a94c';

/** Text in SVG. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; m?: boolean; a?: 'start' | 'middle' | 'end'; w?: number; o?: number; i?: boolean; children?: React.ReactNode}> = ({x, y, s = 26, c = C.text, m, a = 'middle', w = 700, o = 1, i, children}) => (
  <text x={x} y={y} fontFamily={m ? mono : FONT} fontSize={s} fontWeight={w} fill={c} textAnchor={a} opacity={o} fontStyle={i ? 'italic' : undefined} style={{whiteSpace: 'pre'}}>{children}</text>
);
/** A loose line of painted Rust (HTML), optionally centred on x. */
export const Ln: React.FC<{x: number; y: number; t: string; s?: number; o?: number; center?: boolean; w?: number; bg?: boolean; style?: React.CSSProperties}> = ({x, y, t, s = 30, o = 1, center, w = 500, bg, style}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: center ? 'translateX(-50%)' : undefined, opacity: o, fontFamily: mono, fontSize: s, fontWeight: w, lineHeight: 1.3, whiteSpace: 'pre', color: R.ident, ...(bg ? {background: rgba(C.bg, 0.86), border: `2px solid ${C.line}`, borderRadius: 12, padding: '6px 18px'} : {}), ...style}}>{paintRust(t)}</div>
);
/** A short caption line with an arrow-free emphasis bar (the outline's "on screen" lines). */
export const Say: React.FC<{x: number; y: number; at: string | number; d?: number; c?: string; s?: number; w?: number; center?: boolean; o?: number; children?: React.ReactNode}> = ({x, y, at, d = 0, c = C.text, s = 34, w, center, o = 1, children}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.ease(at, 16, d);
  return <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: center ? 'center' : undefined, fontFamily: FONT, fontSize: s, fontWeight: 700, color: c, opacity: p * o, transform: `translateY(${(1 - p) * 18}px)`, whiteSpace: w ? undefined : 'nowrap', lineHeight: 1.25}}>{children}</div>;
};
/** A line highlight drawn over a card (RustCard's own hl leaves its left border behind after `out`). */
export const Hl: React.FC<{x: number; y: number; w: number; h: number; at: string | number; d?: number; out?: string | number; od?: number; color?: string}> = ({x, y, w, h, at, d = 0, out, od = 0, color = C.gold}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.ease(at, 10, d) * (out === undefined ? 1 : 1 - S.lin(out, 8, od));
  if (p <= 0.001) return null;
  return <div style={{position: 'absolute', left: x, top: y, width: w * Math.min(1, p * 1.2), height: h, opacity: Math.min(1, p * 1.5), background: rgba(color, 0.16), borderLeft: `5px solid ${color}`, borderRadius: 6}} />;
};
export {interpolate, CL};

/** A worker's badge (SVG): a disc in its fixed colour with its id. */
export const WBadge: React.FC<{x: number; y: number; k: number; r?: number; o?: number; ring?: number}> = ({x, y, k, r = 40, o = 1, ring = 0}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    {ring > 0 ? <circle r={r + 12} fill="none" stroke={WK[k]} strokeWidth={4} opacity={ring} /> : null}
    <circle r={r} fill={WK[k]} />
    <circle r={r - 6} fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={3} />
    <text y={r * 0.36} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={r} fill="#10131a">{k}</text>
  </g>
);
/** A job card (SVG): a small cream ticket with a number, centred at (x, y), in the units it's drawn in. */
export const JobCard: React.FC<{x: number; y: number; n?: number | string; w?: number; h?: number; o?: number; c?: string}> = ({x, y, n, w = 74, h = 54, o = 1, c = CREAM}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={9} fill={c} stroke="#7d7461" strokeWidth={3} />
    <path d={`M${-w / 2 + 10},${-h / 2 + 12} L${w / 2 - 10},${-h / 2 + 12}`} stroke="#b9ae97" strokeWidth={3} />
    {n !== undefined ? <text y={h * 0.32} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={h * 0.62} fill="#2a2418">{n}</text> : null}
  </g>
);

/** Clips a Shop to its own room. shop.tsx's Interior draws its wainscot panels every 160 units up to the next
    multiple of 160, so a room whose width isn't one has a panel poking out past its right wall. (x, y, s, w) are the
    Shop's own props; the room runs from 780 above its floor line to 120 below it. */
export const RoomClip: React.FC<{x: number; y: number; s: number; w: number; children: React.ReactNode}> = ({x, y, s, w, children}) => {
  const id = useUid();
  return (<g>
    <defs><clipPath id={id}><rect x={x} y={y - 780 * s} width={w * s} height={900 * s} /></clipPath></defs>
    <g clipPath={`url(#${id})`}>{children}</g>
  </g>);
};
