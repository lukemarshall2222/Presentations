// Take It Apart's world: a cricket ground (scorebook, pitch map, scorer's table), plus the small machines the
// outline draws (a cabinet, dials, bells, a gate, a wall). Drawings only: each takes its state as props computed
// from the frame by the scene.
import React from 'react';
import {C, FONT, MONO, rgba, useS} from './kit';
import {R, monoStack} from './palette';
import {paintRust, ADV, LH} from './rustkit';

export const mono = monoStack(MONO);
export const PAPER = '#f1e9d6', PAPER2 = '#ddd2b8', INK = '#22283a', INK2 = '#6d6a63', RULE = '#9fb3cf', RED_RULE = '#d0786b';
export const WOOD = '#6b4830', WOOD_D = '#3e2919', WOOD_L = '#946645', BRASS = '#d8a94c', SKIN = '#cfa582', LEATHER = '#8c2f24';
// arm colours (drawings of one match only, never on code cards)
export const ARM = [C.gold, C.violet, C.teal, C.blue];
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
/** A small overshoot settle: 0 → 1 with one soft bounce, over dur frames from f0. */
export const settle = (f: number, f0: number, dur = 18) => {
  const t = (f - f0) / dur;
  if (t <= 0) return 0; if (t >= 1.6) return 1;
  return 1 - Math.exp(-4.2 * t) * Math.cos(5.2 * t);
};

/** Text in SVG. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; m?: boolean; a?: 'start' | 'middle' | 'end'; w?: number; o?: number; i?: boolean; ls?: number; children?: React.ReactNode}> = ({x, y, s = 26, c = C.text, m, a = 'middle', w = 700, o = 1, i, ls, children}) => (
  <text x={x} y={y} fontFamily={m ? mono : FONT} fontSize={s} fontWeight={w} fill={c} textAnchor={a} opacity={o} fontStyle={i ? 'italic' : undefined} letterSpacing={ls} style={{whiteSpace: 'pre'}}>{children}</text>
);
/** A loose line of painted Rust (HTML), optionally centred on x. */
export const Ln: React.FC<{x: number; y: number; t: string; s?: number; o?: number; center?: boolean; w?: number; style?: React.CSSProperties}> = ({x, y, t, s = 30, o = 1, center, w = 700, style}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: center ? 'translateX(-50%)' : undefined, opacity: o, fontFamily: mono, fontSize: s, fontWeight: w, lineHeight: `${s * LH}px`, whiteSpace: 'pre', color: R.ident, ...style}}>{paintRust(t)}</div>
);

// ------------------------------------------------------------------------------------------ a code card with per-line control
export type CLine = {t: string; dy?: number; o?: number; dx?: number};
export type CBox = {line: number; from: number; to: number; o: number; color?: string; fill?: number; dash?: boolean};
/** A code card laid out exactly like RustCard (same padding and line height, so rustGeom aims at it), whose lines
    can move, fade or change text, with boxes drawn round column ranges. o fades the whole card. */
export const CodeLines: React.FC<{x: number; y: number; s?: number; w?: number; lines: (CLine | string)[]; boxes?: CBox[]; border?: string; o?: number; dy?: number; rows?: number; children?: React.ReactNode}> = ({x, y, s = 30, w, lines, boxes = [], border = C.violet, o = 1, dy = 0, rows, children}) => {
  const L = lines.map(l => typeof l === 'string' ? {t: l} : l);
  const n = rows ?? L.length;
  const W = w ?? Math.round(Math.max(...L.map(l => l.t.length)) * s * ADV + 2 * 32 + 8);
  const H = 2 * 22 + n * s * LH;
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: W, height: H, opacity: o, transform: `translateY(${dy}px)`}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: R.code, border: `2px solid ${rgba(border, 0.45)}`, borderTop: `5px solid ${border}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}} />
      {boxes.map((b, k) => b.o > 0 ? <div key={k} style={{position: 'absolute', left: 32 + b.from * s * ADV - 6, top: 22 + b.line * s * LH + 2, width: (b.to - b.from) * s * ADV + 12, height: s * LH - 4,
        background: rgba(b.color ?? C.gold, (b.fill ?? 0.16) * b.o), border: `${b.dash ? 2.5 : 2}px ${b.dash ? 'dashed' : 'solid'} ${rgba(b.color ?? C.gold, 0.9 * b.o)}`, borderRadius: 8}} /> : null)}
      {L.map((l, i) => (l.o ?? 1) > 0 ? (
        <div key={i} style={{position: 'absolute', left: 32 + (l.dx ?? 0), top: 22 + i * s * LH + (l.dy ?? 0), height: s * LH, lineHeight: `${s * LH}px`, fontFamily: mono, fontSize: s, whiteSpace: 'pre', color: R.ident, opacity: l.o ?? 1}}>
          {paintRust(l.t)}
        </div>) : null)}
      {children}
    </div>
  );
};
/** Column c's left edge / line i's centre for a CodeLines or RustCard at (x, y) with size s. */
export const colX = (x: number, s: number, c: number) => x + 32 + c * s * ADV;
export const rowY = (y: number, s: number, i: number) => y + 22 + (i + 0.5) * s * LH;

/** Characters typed so far of text t, typing from frame f0 at cps characters per frame. */
export const typed = (t: string, f: number, f0: number, cpf = 1.6) => t.slice(0, Math.max(0, Math.floor((f - f0) * cpf)));

// ------------------------------------------------------------------------------------------ the scorebook
/** An open scorebook seen from above: two cream pages with a ruled table across both. cols are [label, width];
    rows are the heights of the ruled rows under the header. Children are drawn in page coordinates (0,0 = top-left
    of the spread). */
export const Book: React.FC<{x: number; y: number; w: number; h: number; cols: [string, number][]; tableX: number; tableY: number; rows: number[]; headS?: number; children?: React.ReactNode; o?: number}> = ({x, y, w, h, cols, tableX, tableY, rows, headS = 28, children, o = 1}) => {
  const uid = useUid();
  const tw = cols.reduce((a, c) => a + c[1], 0), headH = headS * 2.1, th = headH + rows.reduce((a, b) => a + b, 0);
  let cx = tableX; const xs = cols.map(c => { const v = cx; cx += c[1]; return v; });
  let ry = tableY + headH; const ys = rows.map(r => { const v = ry; ry += r; return v; });
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} style={{position: 'absolute', left: x, top: y, overflow: 'visible', opacity: o}}>
      <defs>
        <linearGradient id={uid + 'l'} x1="0" x2="1"><stop offset="0" stopColor={PAPER2} /><stop offset="0.12" stopColor={PAPER} /><stop offset="0.9" stopColor={PAPER} /><stop offset="1" stopColor="#cfc3a6" /></linearGradient>
        <linearGradient id={uid + 'r'} x1="0" x2="1"><stop offset="0" stopColor="#cfc3a6" /><stop offset="0.1" stopColor={PAPER} /><stop offset="0.88" stopColor={PAPER} /><stop offset="1" stopColor={PAPER2} /></linearGradient>
      </defs>
      {/* cover edge and page block */}
      <rect x={-18} y={-12} width={w + 36} height={h + 30} rx={14} fill="#2a3a2e" />
      <rect x={-18} y={-12} width={w + 36} height={h + 30} rx={14} fill="none" stroke="#18241b" strokeWidth={4} />
      <rect x={-6} y={h - 2} width={w + 12} height={14} rx={4} fill="#d8ccb0" />
      <rect x={0} y={0} width={w / 2} height={h} fill={`url(#${uid}l)`} />
      <rect x={w / 2} y={0} width={w / 2} height={h} fill={`url(#${uid}r)`} />
      <path d={`M${w / 2},0 V${h}`} stroke="#b9ac8f" strokeWidth={3} />
      <rect x={w / 2 - 26} y={0} width={52} height={h} fill="#000" opacity={0.07} />
      {/* the ruled table */}
      <rect x={tableX} y={tableY} width={tw} height={headH} fill="#e6dcc4" />
      {xs.map((cx0, i) => <path key={'c' + i} d={`M${cx0},${tableY} V${tableY + th}`} stroke={i === 0 ? RED_RULE : RULE} strokeWidth={i === 0 ? 3 : 2} />)}
      <path d={`M${tableX + tw},${tableY} V${tableY + th}`} stroke={RULE} strokeWidth={2} />
      <path d={`M${tableX},${tableY} H${tableX + tw}`} stroke={RULE} strokeWidth={2.5} />
      <path d={`M${tableX},${tableY + headH} H${tableX + tw}`} stroke={RED_RULE} strokeWidth={3} />
      {ys.map((yy, i) => <path key={'r' + i} d={`M${tableX},${yy + rows[i]} H${tableX + tw}`} stroke={RULE} strokeWidth={1.6} />)}
      {cols.map(([t, cw], i) => <text key={'h' + i} x={xs[i] + cw / 2} y={tableY + headH / 2 + headS * 0.36} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={headS} letterSpacing={3} fill="#5b6b86">{t.toUpperCase()}</text>)}
      {children}
    </svg>
  );
};

/** A fountain pen seen from above, nib at (x, y), lying at angle a (degrees, 0 = pointing down-left). */
export const Pen: React.FC<{x: number; y: number; a?: number; s?: number; o?: number}> = ({x, y, a = 0, s = 1, o = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${a}) scale(${s})`} opacity={o}>
    <path d="M6,10 L150,-130" stroke="#000" strokeOpacity={0.16} strokeWidth={22} strokeLinecap="round" />
    <g transform="rotate(-45)">
      <path d="M0,0 L-9,-34 L9,-34 Z" fill="#c9a24a" stroke="#6a5220" strokeWidth={1.5} />
      <path d="M0,-4 V-30" stroke="#6a5220" strokeWidth={1.4} />
      <rect x={-12} y={-64} width={24} height={32} rx={5} fill="#1d2230" />
      <rect x={-14} y={-232} width={28} height={172} rx={12} fill="#24324f" />
      <rect x={-14} y={-232} width={9} height={172} rx={4} fill="#3d5482" opacity={0.8} />
      <rect x={-15} y={-150} width={30} height={10} fill={BRASS} />
      <rect x={10} y={-226} width={6} height={80} rx={3} fill={BRASS} />
    </g>
  </g>
);

// ------------------------------------------------------------------------------------------ a cricket ball
export const Ball: React.FC<{x: number; y: number; r?: number; rot?: number; o?: number}> = ({x, y, r = 22, rot = 0, o = 1}) => {
  const uid = useUid();
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      <defs><radialGradient id={uid} cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#e0675a" /><stop offset="0.55" stopColor="#a8342a" /><stop offset="1" stopColor="#5e1812" /></radialGradient></defs>
      <circle r={r} fill={`url(#${uid})`} />
      <g transform={`rotate(${rot})`}>
        <path d={`M${-r * 0.2},${-r * 0.98} C${r * 0.25},${-r * 0.4} ${r * 0.25},${r * 0.4} ${-r * 0.2},${r * 0.98}`} fill="none" stroke="#f3e6cf" strokeWidth={r * 0.09} />
        {Array.from({length: 7}, (_, i) => { const t = (i + 1) / 8, yy = -r * 0.98 + t * r * 1.96, xx = -r * 0.2 + Math.sin(t * Math.PI) * r * 0.33; return <path key={i} d={`M${xx - r * 0.12},${yy} h${r * 0.24}`} stroke="#f3e6cf" strokeWidth={r * 0.05} />; })}
      </g>
      <ellipse cx={-r * 0.35} cy={-r * 0.4} rx={r * 0.28} ry={r * 0.16} fill="#fff" opacity={0.35} transform={`rotate(-30 ${-r * 0.35} ${-r * 0.4})`} />
    </g>
  );
};

/** Nested value frames for ChangeColor(Hsv(0, 160, 255)): three frames, one inside another, numbers innermost.
    Positions are returned so other drawings can lay along them. */
export const nestGeom = (x: number, y: number, s = 1) => {
  const pad = 26 * s, lab = 42 * s;
  const nums = ['0', '160', '255'], nw = 120 * s, gap = 22 * s;
  const innerW = 3 * nw + 2 * gap + 2 * pad, innerH = 96 * s + lab + pad;
  const midW = innerW + 2 * pad, midH = innerH + lab + 2 * pad;
  const outW = midW + 2 * pad, outH = midH + lab + 2 * pad;
  const ox = x, oy = y, mx = ox + pad, my = oy + lab + pad, ix = mx + pad, iy = my + lab + pad;
  const numX = nums.map((_, i) => ix + pad + i * (nw + gap) + nw / 2), numY = iy + lab + 48 * s;
  return {out: {x: ox, y: oy, w: outW, h: outH}, mid: {x: mx, y: my, w: midW, h: midH}, inn: {x: ix, y: iy, w: innerW, h: innerH}, nums, numX, numY, nw, lab};
};

// ------------------------------------------------------------------------------------------ the cabinet (a struct's fields)
export type Drawer = {label: string; value: string; open: number; lit?: number; dim?: number};
/** A small wooden cabinet with drawers side by side, centred at cx[i] each; top at y. Each drawer has a brass label
    holder with the field's name and a glass window showing the value inside; open (0..1) slides it out and down,
    showing the tray and the value tile in it. */
export const Cabinet: React.FC<{y: number; cx: number[]; dw?: number; drawers: Drawer[]; o?: number}> = ({y, cx, dw = 190, drawers, o = 1}) => {
  const uid = useUid();
  const x0 = Math.min(...cx) - dw / 2 - 26, x1 = Math.max(...cx) + dw / 2 + 26, H = 214;
  const dy = y + 62, dh = 124;
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o}}>
      <defs>
        <linearGradient id={uid + 'b'} x1="0" x2="1"><stop offset="0" stopColor={WOOD_D} /><stop offset="0.08" stopColor={WOOD} /><stop offset="0.92" stopColor={WOOD} /><stop offset="1" stopColor={WOOD_D} /></linearGradient>
        <linearGradient id={uid + 'd'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={WOOD_L} /><stop offset="1" stopColor={WOOD} /></linearGradient>
        <linearGradient id={uid + 't'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a120c" /><stop offset="1" stopColor="#3a271a" /></linearGradient>
      </defs>
      <ellipse cx={(x0 + x1) / 2} cy={y + H + 24} rx={(x1 - x0) / 2 + 30} ry={16} fill="#000" opacity={0.35} />
      {/* top, body, plinth */}
      <path d={`M${x0 - 14},${y + 16} L${x0 + 6},${y - 6} H${x1 - 6} L${x1 + 14},${y + 16} Z`} fill={WOOD_L} />
      <rect x={x0 - 14} y={y + 14} width={x1 - x0 + 28} height={16} rx={4} fill="#a5764f" />
      <rect x={x0} y={y + 30} width={x1 - x0} height={H - 30} fill={`url(#${uid}b)`} />
      <rect x={x0 - 6} y={y + H - 4} width={x1 - x0 + 12} height={18} rx={3} fill={WOOD_D} />
      <rect x={x0 + 10} y={y + H + 14} width={26} height={14} fill={WOOD_D} /><rect x={x1 - 36} y={y + H + 14} width={26} height={14} fill={WOOD_D} />
      {drawers.map((d, i) => {
        const x = cx[i] - dw / 2, op = cl01(d.open), slide = op * 86, grow = 1 + op * 0.06;
        return (
          <g key={i}>
            {/* the dark opening the drawer slides out of */}
            <rect x={x - 4} y={dy - 4} width={dw + 8} height={dh + 8} rx={6} fill="#140d08" />
            {op > 0 ? <g>
              {/* the tray, seen from above as it comes out */}
              <path d={`M${x + 8},${dy + 6} L${x - 6},${dy + slide + 4} H${x + dw + 6} L${x + dw - 8},${dy + 6} Z`} fill={`url(#${uid}t)`} />
              <path d={`M${x - 6},${dy + slide + 4} H${x + dw + 6}`} stroke="#5a3d28" strokeWidth={4} />
            </g> : null}
            <g transform={`translate(${cx[i]},${dy + slide}) scale(${grow}) translate(${-cx[i]},${-dy})`}>
              <rect x={x} y={dy} width={dw} height={dh} rx={8} fill={`url(#${uid}d)`} stroke={WOOD_D} strokeWidth={3} />
              <rect x={x + 10} y={dy + 10} width={dw - 20} height={dh - 20} rx={5} fill="none" stroke="#000" strokeOpacity={0.25} strokeWidth={3} />
              <path d={`M${x + 12},${dy + 9} H${x + dw - 12}`} stroke="#fff" strokeOpacity={0.18} strokeWidth={3} />
              {/* label holder */}
              <rect x={cx[i] - 44} y={dy + 16} width={88} height={44} rx={5} fill={mix('#f0e6cc', C.gold, 0.6 * (d.lit ?? 0))} stroke={BRASS} strokeWidth={4} opacity={1 - 0.5 * (d.dim ?? 0)} />
              <text x={cx[i]} y={dy + 49} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={32} fill="#2a2116" opacity={1 - 0.5 * (d.dim ?? 0)}>{d.label}</text>
              {/* window onto the value */}
              <rect x={cx[i] - 36} y={dy + 68} width={72} height={36} rx={6} fill="#24170e" stroke="#2c1d12" strokeWidth={2} />
              <text x={cx[i]} y={dy + 96} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={28} fill={C.gold}>{d.value}</text>
              <path d={`M${cx[i] - 30},${dy + 72} l14,0 l-20,28 l-10,0 Z`} fill="#fff" opacity={0.12} />
              {/* handles */}
              <rect x={x + 16} y={dy + 74} width={30} height={10} rx={5} fill={BRASS} /><rect x={x + dw - 46} y={dy + 74} width={30} height={10} rx={5} fill={BRASS} />
            </g>
          </g>
        );
      })}
    </svg>
  );
};

/** A row of mono text (painted Rust, no card) with glowing boxes behind chosen columns. Columns are counted from x. */
export const GlowRow: React.FC<{x: number; y: number; s: number; t: string; glows?: {from: number; to: number; o: number; c?: string; fill?: number}[]; o?: number; dy?: number}> = ({x, y, s, t, glows = [], o = 1, dy = 0}) => (
  <div style={{position: 'absolute', left: x, top: y + dy, opacity: o}}>
    {glows.map((g, k) => g.o > 0 ? <div key={k} style={{position: 'absolute', left: g.from * s * ADV - 5, top: 4, width: (g.to - g.from) * s * ADV + 10, height: s * LH - 8, borderRadius: 10,
      background: rgba(g.c ?? C.gold, (g.fill ?? 0.22) * g.o), border: `2.5px solid ${rgba(g.c ?? C.gold, 0.9 * g.o)}`, boxShadow: `0 0 ${18 * g.o}px ${rgba(g.c ?? C.gold, 0.5 * g.o)}`}} /> : null)}
    <div style={{position: 'relative', height: s * LH, lineHeight: `${s * LH}px`, fontFamily: mono, fontSize: s, fontWeight: 700, whiteSpace: 'pre', color: R.ident}}>{paintRust(t)}</div>
  </div>
);
