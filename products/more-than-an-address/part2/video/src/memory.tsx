// The memory diagram, the same in all three videos. Everything here is SVG: put it inside <Svg>.
// All motion is driven by numbers from 0 to 1 that the scene computes with useS (S.ease, S.lin, smooth…);
// only <Plate> reads cues by itself.
//
//   <Zones stack={{x,y,w,h}} heap={{x,y,w,h}} o />      two quiet panels titled "stack" and "heap"
//
//   <Slot x y w h name val? p? empty? ghost? lit? s? />  a stack variable: its name to the left, its cell at (x,y,w,h)
//       val    text in the cell (gold)      p     0..1 entrance      empty 0..1 wipes the value (default 0)
//       ghost  0..1 turns the cell into a dashed outline (moved or gone)          lit 0..1 a glow round it
//       ptr    draws the round socket a pointer's dot sits in
//   <Block x y w h cells p? ghost? lit? color? s? />     a heap block split into cells, left to right
//       cells  [{t:'5'}, {ptr:true}, {t:'Nil', c:C.dim, w:2}]   t text, ptr a pointer socket, w relative width, c colour
//   slotDot(slot)  blockDot(block, i)                    where a line starts (the socket's centre)
//   port(box, 'l'|'r'|'t'|'b', k=0.5)                    a point on an edge of a slot or block, where a line ends
//
//   <Line from to kind? a? b? kind2? k? from2? to2? swing? c1? c2? color? color2? o? head? />
//       kind   'own' solid and thick, filled dot | 'ref' thin, open dot | 'weak' dashed, open dot
//       b      0..1 how far it has been drawn from its start (draws in)           default 1
//       a      0..1 how far it has been reeled in from its start (retracts)       default 0
//              to pull it back from the far end instead, run b from 1 to 0
//       kind2, k    change kind: k 0..1 goes from kind to kind2 (thickness, dot, dashes, colour)
//       from2, to2, swing    swing 0..1 moves either end, or both, to the second point
//       c1, c2 [dx,dy] offsets of the curve's two control points from `from` and `to`
//              (default: leaves to the right, arrives from the left; for a line up or round, give both)
//   linePoint(from, to, t, c1?, c2?)                     a point on that curve, for a label or something that travels
//
//   <Plate x y strong weak? s? p? />                     the count plate, screwed to a heap block; (x,y) is its centre
//       strong, weak   [{n:1, at:'cue'}, {n:2, at:'cue2', d:10}]   each number turns over on its cue;
//                      nothing is shown before the first one's cue (leave `at` out to start with it)
//       strong is gold, weak (optional) slate beside it. s scales it (1 = 46 px figures), p 0..1 its entrance.
import React from 'react';
import {C, FONT, MONO, rgba, useS} from './kit';
import {R, monoStack} from './palette';

export type P2 = [number, number];
export type Kind = 'own' | 'ref' | 'weak';
export type Box4 = {x: number; y: number; w: number; h: number};
export const OWN = C.teal, REF = C.blue, WEAK = C.slate;

const cl = (t: number) => Math.max(0, Math.min(1, t));
const lp = (a: number, b: number, t: number) => a + (b - a) * t;
const lpt = (a: P2, b: P2, t: number): P2 => [lp(a[0], b[0], t), lp(a[1], b[1], t)];
const mixHex = (a: string, b: string, t: number) => {
  const q = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = q(a), B = q(b);
  return '#' + A.map((v, i) => Math.round(lp(v, B[i], cl(t))).toString(16).padStart(2, '0')).join('');
};
const mono = monoStack(MONO);

export const port = (b: Box4, side: 'l' | 'r' | 't' | 'b', k = 0.5): P2 =>
  side === 'l' ? [b.x, b.y + b.h * k] : side === 'r' ? [b.x + b.w, b.y + b.h * k] : side === 't' ? [b.x + b.w * k, b.y] : [b.x + b.w * k, b.y + b.h];
export const slotDot = (b: Box4): P2 => [b.x + b.w / 2, b.y + b.h / 2];

// ------------------------------------------------------------------------------------------ zones
export const Zones: React.FC<{stack?: Box4; heap?: Box4; o?: number; s?: number}> = ({stack, heap, o = 1, s = 26}) => (
  <g opacity={o}>
    {([[stack, 'stack'], [heap, 'heap']] as [Box4 | undefined, string][]).map(([b, t]) => b ? (
      <g key={t}>
        <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={22} fill={rgba('#ffffff', 0.028)} stroke={C.line} strokeWidth={2} />
        <text x={b.x + 24} y={b.y + s + 14} fontFamily={FONT} fontSize={s} fontWeight={700} letterSpacing={3} fill={C.dim}>{t.toUpperCase()}</text>
      </g>) : null)}
  </g>
);

// ------------------------------------------------------------------------------------------ slots and blocks
const Socket: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 19}) => <circle cx={x} cy={y} r={r} fill="#11141a" stroke={C.line} strokeWidth={3} />;

export type SlotProps = Box4 & {name?: string; val?: React.ReactNode; ptr?: boolean; p?: number; empty?: number; ghost?: number; lit?: number; litColor?: string; s?: number; valColor?: string; nameColor?: string; o?: number};
export const Slot: React.FC<SlotProps> = ({x, y, w, h, name, val, ptr, p = 1, empty = 0, ghost = 0, lit = 0, litColor = C.gold, s = 40, valColor = R.val, nameColor = C.text, o = 1}) => {
  if (p <= 0 || o <= 0) return null;
  const cx = x + w / 2, cy = y + h / 2;
  return (
    <g opacity={cl(p * 1.5) * o} transform={`translate(${(1 - p) * -26},0)`}>
      {name ? <text x={x - 20} y={cy + s * 0.34} textAnchor="end" fontFamily={mono} fontSize={s} fontWeight={700} fill={nameColor} opacity={1 - 0.55 * ghost}>{name}</text> : null}
      <g opacity={1 - ghost}>
        {lit > 0 ? <rect x={x - 7} y={y - 7} width={w + 14} height={h + 14} rx={18} fill="none" stroke={litColor} strokeWidth={6} opacity={0.65 * lit} /> : null}
        <rect x={x} y={y + 6} width={w} height={h} rx={12} fill="#000" opacity={0.35} />
        <rect x={x} y={y} width={w} height={h} rx={12} fill="#222731" stroke="#566074" strokeWidth={3} />
        <path d={`M${x + 12},${y + 5} H${x + w - 12}`} stroke="#000" strokeWidth={6} opacity={0.28} strokeLinecap="round" />
      </g>
      {ghost > 0 ? <rect x={x} y={y} width={w} height={h} rx={12} fill="none" stroke={C.dim} strokeWidth={3} strokeDasharray="10 9" opacity={ghost * 0.8} /> : null}
      {ptr ? <g opacity={1 - ghost}><Socket x={cx} y={cy} /></g> : null}
      {val !== undefined ? <text x={cx} y={cy + s * 0.36} textAnchor="middle" fontFamily={mono} fontSize={s * 1.08} fontWeight={700} fill={valColor} opacity={(1 - empty) * (1 - ghost)}>{val}</text> : null}
    </g>
  );
};

export type Cell = {t?: React.ReactNode; ptr?: boolean; w?: number; c?: string; o?: number};
export type BlockProps = Box4 & {cells: Cell[]; p?: number; ghost?: number; lit?: number; litColor?: string; color?: string; s?: number; o?: number};
const cellBoxes = (b: Box4 & {cells: Cell[]}) => {
  const tot = b.cells.reduce((a, c) => a + (c.w ?? 1), 0); let x = b.x;
  return b.cells.map(c => { const w = b.w * (c.w ?? 1) / tot; const r = {x, w}; x += w; return r; });
};
/** The centre of cell i of a block: where a pointer held in that cell starts. */
export const blockDot = (b: Box4 & {cells: Cell[]}, i: number): P2 => { const c = cellBoxes(b)[i]; return [c.x + c.w / 2, b.y + b.h / 2]; };
export const Block: React.FC<BlockProps> = ({x, y, w, h, cells, p = 1, ghost = 0, lit = 0, litColor = C.gold, color = '#7b88a3', s = 40, o = 1}) => {
  if (p <= 0 || o <= 0) return null;
  const cb = cellBoxes({x, y, w, h, cells}), cy = y + h / 2;
  return (
    <g opacity={cl(p * 1.5) * o} transform={`translate(${x + w / 2},${cy}) scale(${0.8 + 0.2 * p}) translate(${-x - w / 2},${-cy})`}>
      <g opacity={1 - ghost}>
        {lit > 0 ? <rect x={x - 7} y={y - 7} width={w + 14} height={h + 14} rx={20} fill="none" stroke={litColor} strokeWidth={6} opacity={0.65 * lit} /> : null}
        <rect x={x} y={y + 9} width={w} height={h} rx={14} fill="#000" opacity={0.4} />
        <rect x={x} y={y} width={w} height={h} rx={14} fill="#2b3240" stroke={color} strokeWidth={3.5} />
        <path d={`M${x + 14},${y + 5} H${x + w - 14}`} stroke="#fff" strokeWidth={3} opacity={0.13} strokeLinecap="round" />
        {cells.map((c, i) => (
          <g key={i} opacity={c.o ?? 1}>
            {i ? <line x1={cb[i].x} x2={cb[i].x} y1={y + 2} y2={y + h - 2} stroke={color} strokeWidth={2.5} opacity={0.7} /> : null}
            {c.ptr ? <Socket x={cb[i].x + cb[i].w / 2} y={cy} /> : null}
            {c.t !== undefined ? <text x={cb[i].x + cb[i].w / 2} y={cy + s * 0.36} textAnchor="middle" fontFamily={mono} fontSize={s} fontWeight={700} fill={c.c ?? R.val}>{c.t}</text> : null}
          </g>
        ))}
      </g>
      {ghost > 0 ? <rect x={x} y={y} width={w} height={h} rx={14} fill="none" stroke={C.dim} strokeWidth={3} strokeDasharray="11 10" opacity={0.8 * ghost} /> : null}
    </g>
  );
};

// ------------------------------------------------------------------------------------------ lines
const KIND = {own: {w: 9, dot: 13, fill: 1, dash: 0, c: OWN}, ref: {w: 4, dot: 11, fill: 0, dash: 0, c: REF}, weak: {w: 5, dot: 11, fill: 0, dash: 1, c: WEAK}};
type Cub = [P2, P2, P2, P2];
const curve = (f: P2, t: P2, c1?: P2, c2?: P2): Cub => {
  const k = Math.max(50, Math.abs(t[0] - f[0]) * 0.45);
  const a = c1 ?? [k, 0], b = c2 ?? [-k, 0];
  return [f, [f[0] + a[0], f[1] + a[1]], [t[0] + b[0], t[1] + b[1]], t];
};
const split = (q: Cub, t: number): [Cub, Cub] => {
  const ab = lpt(q[0], q[1], t), bc = lpt(q[1], q[2], t), cd = lpt(q[2], q[3], t), abc = lpt(ab, bc, t), bcd = lpt(bc, cd, t), m = lpt(abc, bcd, t);
  return [[q[0], ab, abc, m], [m, bcd, cd, q[3]]];
};
export const linePoint = (f: P2, t: P2, k: number, c1?: P2, c2?: P2): P2 => split(curve(f, t, c1, c2), cl(k))[0][3];

export type LineProps = {
  from: P2; to: P2; kind?: Kind; a?: number; b?: number; kind2?: Kind; k?: number; from2?: P2; to2?: P2; swing?: number;
  c1?: P2; c2?: P2; color?: string; color2?: string; o?: number; head?: boolean; dot?: boolean;
};
export const Line: React.FC<LineProps> = ({from, to, kind = 'own', a = 0, b = 1, kind2, k = 0, from2, to2, swing = 0, c1, c2, color, color2, o = 1, head = true, dot = true}) => {
  a = cl(a); b = cl(b);
  if (b <= 0.001 || a >= 0.999 || o <= 0) return null;
  const A = KIND[kind], B = KIND[kind2 ?? kind], t = kind2 ? cl(k) : 0;
  const col = mixHex(color ?? A.c, color2 ?? (kind2 ? B.c : color ?? A.c), t), w = lp(A.w, B.w, t), dash = lp(A.dash, B.dash, t), r = lp(A.dot, B.dot, t), fill = lp(A.fill, B.fill, t);
  const F = from2 ? lpt(from, from2, swing) : from, T = to2 ? lpt(to, to2, swing) : to;
  let q = curve(F, T, c1, c2);
  if (b < 1) q = split(q, b)[0];
  if (a > 0) q = split(q, Math.min(0.999, a / b))[1];
  const back = split(q, 0.94)[0][3], ang = Math.atan2(q[3][1] - back[1], q[3][0] - back[0]), hs = w * 1.4 + 9;
  const tip = q[3], len = Math.hypot(tip[0] - q[0][0], tip[1] - q[0][1]);
  const e: P2 = head ? [tip[0] - Math.cos(ang) * hs * 0.9, tip[1] - Math.sin(ang) * hs * 0.9] : tip;
  const d = `M${q[0]} C${q[1]} ${[q[2][0] + (e[0] - tip[0]), q[2][1] + (e[1] - tip[1])]} ${e}`;
  return (
    <g opacity={o}>
      {dash < 1 && len > 4 ? <path d={d} fill="none" stroke={col} strokeWidth={w} strokeLinecap="round" opacity={1 - dash} /> : null}
      {dash > 0 && len > 4 ? <path d={d} fill="none" stroke={col} strokeWidth={w} strokeDasharray="17 13" opacity={dash} /> : null}
      {head && len > 14 ? <polygon points={`0,0 ${-hs * 1.35},${-hs * 0.72} ${-hs * 1.35},${hs * 0.72}`} fill={col} transform={`translate(${tip[0]},${tip[1]}) rotate(${ang * 180 / Math.PI})`} /> : null}
      {dot ? <g opacity={1 - cl(a * 6)}>
        <circle cx={F[0]} cy={F[1]} r={r} fill="#16181d" stroke={col} strokeWidth={4} />
        {fill > 0 ? <circle cx={F[0]} cy={F[1]} r={r * fill} fill={col} /> : null}
      </g> : null}
    </g>
  );
};

// ------------------------------------------------------------------------------------------ the count plate
export type Step = {n: number; at?: string | number; d?: number};
const Figure: React.FC<{x: number; y: number; steps: Step[]; s: number; color: string}> = ({x, y, steps, s, color}) => {
  const S = useS();
  const fr = steps.map(st => st.at === undefined ? -1e6 : S.at(st.at, st.d ?? 0));
  let i = -1; fr.forEach((f, k) => { if (S.f >= f) i = k; });
  if (i < 0) return null;
  const t = fr[i] < 0 ? 1 : cl((S.f - fr[i]) / 12), half = t < 0.5, shown = half ? steps[i - 1]?.n : steps[i].n;
  const sy = half ? 1 - t * 2 : t * 2 - 1, flash = fr[i] < 0 ? 0 : cl(1 - (S.f - fr[i] - 6) / 24) * (half ? 0 : 1);
  return (
    <g>
      {flash > 0 ? <rect x={x - s * 0.48} y={y - s * 0.66} width={s * 0.96} height={s * 1.32} rx={s * 0.14} fill={rgba(color, 0.35 * flash)} /> : null}
      {shown === undefined ? null : <text transform={`translate(${x},${y}) scale(1,${Math.max(0.02, sy)})`} y={s * 0.36} textAnchor="middle" fontFamily={mono} fontSize={s} fontWeight={700} fill={color}>{shown}</text>}
    </g>
  );
};
export const Plate: React.FC<{x: number; y: number; strong: Step[]; weak?: Step[]; s?: number; p?: number; o?: number}> = ({x, y, strong, weak, s = 1, p = 1, o = 1}) => {
  if (p <= 0 || o <= 0) return null;
  const w = weak ? 132 : 84, h = 70;
  return (
    <g transform={`translate(${x},${y}) scale(${s * (0.6 + 0.4 * p)})`} opacity={cl(p * 1.6) * o}>
      <rect x={-w / 2} y={-h / 2 + 5} width={w} height={h} rx={10} fill="#000" opacity={0.45} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill="#4b3d25" stroke="#c99a4c" strokeWidth={3} />
      <rect x={-w / 2 + 7} y={-h / 2 + 7} width={w - 14} height={h - 14} rx={6} fill="#1c1812" />
      {[-1, 1].map(i => <circle key={i} cx={i * (w / 2 - 3.5)} cy={0} r={2.6} fill="#f0d49a" />)}
      {weak ? <line x1={0} x2={0} y1={-h / 2 + 13} y2={h / 2 - 13} stroke="#6d5c3c" strokeWidth={3} /> : null}
      <Figure x={weak ? -29 : 0} y={0} steps={strong} s={46} color={C.gold} />
      {weak ? <Figure x={29} y={0} steps={weak} s={46} color={C.slate} /> : null}
    </g>
  );
};
