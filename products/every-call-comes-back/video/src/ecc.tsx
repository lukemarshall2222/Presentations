// This video's own pieces: the boomerang (a call; it comes back = it terminates), throwers, error cards
// with their test file named underneath, and a few shared code listings (real, from the page or the tests).
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, T} from './kit';
import {Pane, Txt, Note} from './pat';
type K = string | number;

// ---------------------------------------------------------------- the boomerang
/** A boomerang glyph centred on (x, y), rotated rot degrees, scaled by s. */
export const BoomGlyph: React.FC<{x: number; y: number; rot?: number; s?: number; c?: string; o?: number}> = ({x, y, rot = 0, s = 1, c = C.gold, o = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <path d="M -34 10 Q -2 -40 34 10 Q 30 18 22 15 Q -2 -18 -24 15 Q -31 18 -34 10 Z" fill={c} stroke={rgba('#000000', 0.35)} strokeWidth={2} />
  </g>
);

/** Point on the throw loop: an ellipse starting and ending at the hand (hx, hy), reaching out L to the right
    (dir = 1) or left (dir = -1), rising h above the line on the way out and h below on the way back. */
const loopPt = (hx: number, hy: number, L: number, h: number, t: number, dir = 1) => {
  const a = 2 * Math.PI * t;
  return [hx + dir * (L / 2) * (1 - Math.cos(a)), hy - h * Math.sin(a)] as const;
};

export type ThrowKind = 'returns' | 'if' | 'lost' | 'broken';
/** A thrown boomerang and its trail. p runs 0..1 (out and back). kind:
    returns: green solid trail, comes back; if: dotted trail, comes back (partial correctness);
    lost: never turns, keeps going and fades; broken: rose trail that stops halfway, boomerang drops. */
export const Throw: React.FC<{hx: number; hy: number; L?: number; h?: number; p: number; kind?: ThrowKind; dir?: number; s?: number; trail?: boolean; label?: string}> =
  ({hx, hy, L = 360, h = 90, p, kind = 'returns', dir = 1, s = 0.9, trail = true, label}) => {
    if (p <= 0) return null;
    const N = 60;
    const lim = kind === 'broken' ? Math.min(p, 0.42) : kind === 'lost' ? Math.min(p, 0.5) : p;
    const pts: string[] = [];
    for (let i = 0; i <= N; i++) {
      const t = (lim * i) / N;
      const [x, y] = loopPt(hx, hy, L, h, t, dir);
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    const col = kind === 'returns' ? C.green : kind === 'if' ? C.teal : kind === 'broken' ? C.red : C.gold;
    let bx: number, by: number, rot = 720 * p, op = 1;
    if (kind === 'lost' && p > 0.5) {
      // keeps flying away, out of reach
      const [x0, y0] = loopPt(hx, hy, L, h, 0.5, dir);
      bx = x0 + dir * (p - 0.5) * L * 1.6; by = y0 - (p - 0.5) * 40; op = Math.max(0, 1 - (p - 0.5) * 1.6);
    } else if (kind === 'broken' && p > 0.42) {
      const [x0, y0] = loopPt(hx, hy, L, h, 0.42, dir);
      bx = x0 + dir * (p - 0.42) * 40; by = y0 + (p - 0.42) * 260; rot = 720 * 0.42 + (p - 0.42) * 200; op = Math.max(0.35, 1 - (p - 0.42));
    } else {
      [bx, by] = loopPt(hx, hy, L, h, p >= 1 ? 1 : p, dir);
    }
    return (
      <g>
        {trail ? <polyline points={pts.join(' ')} fill="none" stroke={col} strokeWidth={4} strokeLinecap="round"
          strokeDasharray={kind === 'if' ? '10 10' : kind === 'broken' ? '22 8 10 8' : undefined} opacity={0.85} /> : null}
        {kind === 'broken' && p > 0.42 ? (() => { const [x0, y0] = loopPt(hx, hy, L, h, 0.42, dir); return (
          <g stroke={C.red} strokeWidth={5} strokeLinecap="round"><line x1={x0 - 12} y1={y0 - 12} x2={x0 + 12} y2={y0 + 12} /><line x1={x0 + 12} y1={y0 - 12} x2={x0 - 12} y2={y0 + 12} /></g>
        ); })() : null}
        <BoomGlyph x={bx} y={by} rot={rot} s={s} o={op} />
        {label ? <text x={hx + dir * L / 2} y={hy - h - 18} textAnchor="middle" fill={col} fontFamily={MONO} fontWeight={700} fontSize={24}>{label}</text> : null}
      </g>
    );
  };

/** The thrower: a round "hand" badge with a label under it. Drawn in SVG. */
export const Hand: React.FC<{x: number; y: number; label?: string; c?: string; o?: number; s?: number}> = ({x, y, label, c = C.blue, o = 1, s = 1}) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={26 * s} fill={rgba(c, 0.18)} stroke={c} strokeWidth={4} />
    <circle cx={x} cy={y} r={8 * s} fill={c} />
    {label ? <text x={x} y={y + 58 * s} textAnchor="middle" fill={C.text} fontFamily={FONT} fontWeight={700} fontSize={26 * s}>{label}</text> : null}
  </g>
);

// ---------------------------------------------------------------- error cards
/** A compiler-error pane (real .stderr lines) with its test file named underneath, outside the panel. */
export const Err: React.FC<{x: number; y: number; w: number; lines: (string | {t: string; c?: string})[]; file?: string; at?: K; d?: number; s?: number; out?: K}> = ({x, y, w, lines, file, at = 0, d = 0, s = 22, out}) => {
  const rows = lines.map(l => (typeof l === 'string' ? {t: l, c: l.startsWith('error') ? C.red : l.startsWith('note') || l.startsWith('help') ? '#c9ced8' : C.dim} : l));
  const h = Math.round(s * 1.5) + rows.length * s * 1.45 + s * 0.9 + 6;
  return (
    <>
      <Pane x={x} y={y} w={w} title="cargo creusot" term at={at} d={d} s={s} out={out} border={rgba(C.red, 0.7)}>
        <Txt s={s} lines={rows} />
      </Pane>
      {file ? <Note x={x + 4} y={y + h + 10} at={at} d={d + 6}>{file}</Note> : null}
    </>
  );
};
/** Height of an Err panel with n lines at size s (for placing things under it). */
export const errH = (n: number, s = 22) => Math.round(s * 1.5) + n * s * 1.45 + s * 0.9 + 6;

// ---------------------------------------------------------------- real listings
export const FALSO = [
  {t: '#[logic]', spec: true},
  {t: '#[ensures(false)]', spec: true},
  {t: 'fn falso() {'},
  {t: '    falso()'},
  {t: '}'},
];
export const NONSENSE = [
  {t: '#[ensures(result@ == 42)]', spec: true},
  {t: 'fn nonsense() -> u64 {'},
  {t: '    while true {}'},
  {t: '    1'},
  {t: '}'},
];
export const F_VARIANT = [
  {t: '#[check(terminates)]'},
  {t: '#[variant(x)]', spec: true},
  {t: 'fn f(x: u32) -> bool {'},
  {t: '    if x == 0 { false } else { f(x - 1) }'},
  {t: '}'},
];

/** A boxed topic label ("logic", "ghost", …) used by several scenes. */
export const Lbl: React.FC<{x: number; y: number; at?: K; d?: number; c?: string; s?: number; children?: React.ReactNode}> = ({x, y, at = 0, d = 0, c = C.text, s = 28, children}) => (
  <In at={at} d={d} x={x} y={y} from="fade"><T s={s} w={700} c={c}>{children}</T></In>
);

// ---------------------------------------------------------------- a small dot-and-arrow graph
export type GNode = {id: string; x: number; y: number; label?: string};
/** Draws node dots; arrows are drawn by the caller. */
export const Dots: React.FC<{nodes: GNode[]; c?: string; r?: number; o?: number}> = ({nodes, c = C.slate, r = 18, o = 1}) => (
  <g opacity={o}>
    {nodes.map(n => (
      <g key={n.id}>
        <circle cx={n.x} cy={n.y} r={r} fill={rgba(c, 0.25)} stroke={c} strokeWidth={4} />
        {n.label ? <text x={n.x} y={n.y + r + 28} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={20}>{n.label}</text> : null}
      </g>
    ))}
  </g>
);
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
