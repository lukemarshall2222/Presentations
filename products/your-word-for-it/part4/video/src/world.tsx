// Code That Writes Code's world: an engraver's shop. Master plates, a pantograph, blanks, tags, a cabinet, a gauge.
// Drawings only; each takes its state as props computed from the frame. Seen from above unless said otherwise.
import React from 'react';
import {C, FONT, MONO, rgba, rnd} from './kit';
import {R, monoStack} from './palette';
import {paintRust} from './rustkit';

export const mono = monoStack(MONO);
export const NEVER = 1e6;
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
export const useUid = () => 'u' + React.useId().replace(/[^a-z0-9]/gi, '');

// the shop's materials
export const BRASS = '#d6a647', BRASS_D = '#8a6522', BRASS_L = '#f7dc95';
export const NICKEL = '#c3c8d0', NICKEL_D = '#7b818c', NICKEL_L = '#f2f4f7';
export const WOOD = '#6e4a2e', WOOD_D = '#3f2817', WOOD_L = '#9c6d44';
export const STEEL = '#59606d', STEEL_D = '#2b3038', STEEL_L = '#9aa3b2';
export const PAPER = '#efe6cf', PAPER_D = '#cdbf9c', INK = '#2b2723', INK2 = '#7b705c';
export const IN_C = C.slate, OUT_C = C.green, MAC_C = C.blue; // input tokens, generated code, the macro's own code

/** Text in SVG. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; m?: boolean; a?: 'start' | 'middle' | 'end'; w?: number; o?: number; i?: boolean; ls?: number; children?: React.ReactNode}> = ({x, y, s = 26, c = C.text, m, a = 'middle', w = 700, o = 1, i, ls, children}) => (
  <text x={x} y={y} fontFamily={m ? mono : FONT} fontSize={s} fontWeight={w} fill={c} textAnchor={a} opacity={o} fontStyle={i ? 'italic' : undefined} letterSpacing={ls} style={{whiteSpace: 'pre'}}>{children}</text>
);
/** A loose line of painted Rust (HTML), optionally centred on x. */
export const Ln: React.FC<{x: number; y: number; t: string; s?: number; o?: number; center?: boolean; w?: number; bg?: boolean; style?: React.CSSProperties}> = ({x, y, t, s = 30, o = 1, center, w = 700, bg, style}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: center ? 'translateX(-50%)' : undefined, opacity: o, fontFamily: mono, fontSize: s, fontWeight: w, lineHeight: 1.3, whiteSpace: 'pre', color: R.ident, ...(bg ? {background: rgba(C.bg, 0.86), border: `2px solid ${C.line}`, borderRadius: 12, padding: '6px 18px'} : {}), ...style}}>{paintRust(t)}</div>
);

// ---------------------------------------------------------------------------------------- the bench, from above
/** The bench top seen from above: planks with grain, filling a rectangle. */
export const BenchTop: React.FC<{x?: number; y?: number; w?: number; h?: number; o?: number; light?: number}> = ({x = -60, y = -60, w = 2040, h = 1200, o = 1, light = 1}) => {
  const id = useUid();
  const n = Math.ceil(h / 132);
  return (
    <g opacity={o}>
      <defs>
        <linearGradient id={id + 'g'} x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor={mix(WOOD_D, WOOD_L, 0.55 * light)} /><stop offset="0.55" stopColor={mix(WOOD_D, WOOD, light)} /><stop offset="1" stopColor={mix('#120b06', WOOD_D, light)} /></linearGradient>
        <radialGradient id={id + 'l'} cx="0.45" cy="0.35" r="0.75"><stop offset="0" stopColor="#ffe2b0" stopOpacity={0.22 * light} /><stop offset="1" stopColor="#ffe2b0" stopOpacity={0} /></radialGradient>
      </defs>
      <rect x={x} y={y} width={w} height={h} fill={`url(#${id}g)`} />
      {Array.from({length: n}, (_, i) => {
        const py = y + i * 132;
        return <g key={i}>
          {Array.from({length: 7}, (_, k) => { const yy = py + 14 + k * 17 + rnd(`bg${i}${k}`) * 8, a = rnd(`ba${i}${k}`) * 30; return <path key={k} d={`M${x},${yy} C${x + w * 0.3},${yy - a} ${x + w * 0.6},${yy + a} ${x + w},${yy - a * 0.4}`} stroke="#1a0f07" strokeOpacity={0.16 + 0.1 * rnd(`bo${i}${k}`)} strokeWidth={1.6} fill="none" />; })}
          {rnd(`kn${i}`) > 0.4 ? <ellipse cx={x + 200 + rnd(`kx${i}`) * (w - 400)} cy={py + 66} rx={26} ry={9} fill="#2a180c" opacity={0.35} /> : null}
          <rect x={x} y={py + 128} width={w} height={4} fill="#120a05" opacity={0.55} /><rect x={x} y={py + 131} width={w} height={2} fill="#c08a58" opacity={0.18} />
        </g>;
      })}
      <rect x={x} y={y} width={w} height={h} fill={`url(#${id}l)`} />
    </g>
  );
};

// ---------------------------------------------------------------------------------------- plates
type PlateTone = 'brass' | 'nickel' | 'dark';
const TONES: Record<PlateTone, [string, string, string]> = {brass: [BRASS_D, BRASS, BRASS_L], nickel: [NICKEL_D, NICKEL, NICKEL_L], dark: ['#15171c', '#2a2e37', '#4b515e']};
/** A metal plate with a bevelled edge, a brushed face and four screws; children are drawn on the face (plate coordinates). */
export const Plate: React.FC<{x: number; y: number; w: number; h: number; tone?: PlateTone; screws?: boolean; shadow?: number; bevel?: number; children?: React.ReactNode; o?: number; r?: number}> = ({x, y, w, h, tone = 'brass', screws = true, shadow = 1, bevel = 12, children, o = 1, r = 10}) => {
  const id = useUid();
  const [d, m, l] = TONES[tone];
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      <defs>
        <linearGradient id={id + 'b'} x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor={l} /><stop offset="0.5" stopColor={m} /><stop offset="1" stopColor={d} /></linearGradient>
        <linearGradient id={id + 'f'} x1="0" x2="0.35" y1="0" y2="1"><stop offset="0" stopColor={mix(m, l, 0.35)} /><stop offset="0.6" stopColor={m} /><stop offset="1" stopColor={mix(m, d, 0.3)} /></linearGradient>
      </defs>
      {shadow > 0 ? <rect x={10} y={14} width={w} height={h} rx={r} fill="#000" opacity={0.42 * shadow} /> : null}
      <rect width={w} height={h} rx={r} fill={`url(#${id}b)`} />
      <rect x={bevel} y={bevel} width={w - 2 * bevel} height={h - 2 * bevel} rx={Math.max(2, r - 4)} fill={`url(#${id}f)`} />
      {Array.from({length: Math.floor((h - 2 * bevel) / 5)}, (_, i) => <line key={i} x1={bevel + 2} x2={w - bevel - 2} y1={bevel + 3 + i * 5} y2={bevel + 3 + i * 5} stroke={i % 3 ? '#ffffff' : '#000000'} strokeOpacity={i % 3 ? 0.05 : 0.05} strokeWidth={1} />)}
      <path d={`M${bevel},${h - bevel} V${bevel} H${w - bevel}`} stroke="#000" strokeOpacity={0.25} strokeWidth={2} fill="none" />
      <path d={`M${bevel},${h - bevel} H${w - bevel} V${bevel}`} stroke="#fff" strokeOpacity={0.25} strokeWidth={2} fill="none" />
      {screws ? [[bevel * 0.5 + 8, bevel * 0.5 + 8], [w - bevel * 0.5 - 8, bevel * 0.5 + 8], [bevel * 0.5 + 8, h - bevel * 0.5 - 8], [w - bevel * 0.5 - 8, h - bevel * 0.5 - 8]].map(([cx, cy], i) => (
        <g key={i}><circle cx={cx} cy={cy} r={7.5} fill={d} /><circle cx={cx - 0.8} cy={cy - 0.8} r={6} fill={mix(m, l, 0.3)} /><path d={`M${cx - 4.5},${cy + 2} l9,-4`} stroke={d} strokeWidth={2.2} strokeLinecap="round" /></g>
      )) : null}
      {children}
    </g>
  );
};
/** Raised lettering on a master plate: lit top-left edge, shadow bottom-right. */
export const Raised: React.FC<{x: number; y: number; s: number; t: string; m?: boolean; a?: 'start' | 'middle' | 'end'; c?: string; w?: number; o?: number; ls?: number}> = ({x, y, s, t, m, a = 'start', c = BRASS, w = 800, o = 1, ls}) => {
  const f = m ? mono : FONT, k = Math.max(1, s / 26);
  return (
    <g opacity={o} style={{whiteSpace: 'pre'}}>
      <text x={x + 1.6 * k} y={y + 2 * k} fontFamily={f} fontSize={s} fontWeight={w} fill="#3a2608" opacity={0.75} textAnchor={a} letterSpacing={ls}>{t}</text>
      <text x={x - 0.8 * k} y={y - 0.8 * k} fontFamily={f} fontSize={s} fontWeight={w} fill="#fff4cf" opacity={0.9} textAnchor={a} letterSpacing={ls}>{t}</text>
      <text x={x} y={y} fontFamily={f} fontSize={s} fontWeight={w} fill={c} textAnchor={a} letterSpacing={ls}>{t}</text>
    </g>
  );
};
/** Lettering cut into a plate: a dark groove with a lit lower edge. */
export const Cut: React.FC<{x: number; y: number; s: number; t: string; m?: boolean; a?: 'start' | 'middle' | 'end'; c?: string; w?: number; o?: number; ls?: number; fresh?: number}> = ({x, y, s, t, m, a = 'start', c = '#262019', w = 800, o = 1, ls, fresh = 0}) => {
  const f = m ? mono : FONT, k = Math.max(1, s / 26);
  return (
    <g opacity={o} style={{whiteSpace: 'pre'}}>
      <text x={x + 1.2 * k} y={y + 1.4 * k} fontFamily={f} fontSize={s} fontWeight={w} fill="#ffffff" opacity={0.55} textAnchor={a} letterSpacing={ls}>{t}</text>
      <text x={x} y={y} fontFamily={f} fontSize={s} fontWeight={w} fill={fresh > 0 ? mix(c, '#ffd27a', fresh) : c} textAnchor={a} letterSpacing={ls}>{t}</text>
    </g>
  );
};

/** A bench clamp seen from above, its jaw at (x, y) pressing right (dir 1) or left (dir -1). */
export const Clamp: React.FC<{x: number; y: number; dir?: 1 | -1; s?: number; turn?: number}> = ({x, y, dir = 1, s = 1, turn = 0}) => (
  <g transform={`translate(${x},${y}) scale(${dir * s},${s})`}>
    <rect x={-74} y={-30} width={70} height={60} rx={6} fill="#000" opacity={0.35} transform="translate(6,8)" />
    <rect x={-74} y={-30} width={70} height={60} rx={6} fill={STEEL} /><rect x={-74} y={-30} width={70} height={14} rx={6} fill={STEEL_L} opacity={0.55} /><rect x={-74} y={18} width={70} height={12} rx={4} fill={STEEL_D} />
    <rect x={-12} y={-24} width={12} height={48} rx={3} fill={STEEL_D} />
    <rect x={-140} y={-7} width={72} height={14} rx={6} fill={STEEL_D} /><rect x={-140} y={-7} width={72} height={5} rx={3} fill={STEEL_L} opacity={0.5} />
    <g transform={`translate(-150,0) rotate(${turn * 360})`}><rect x={-6} y={-36} width={12} height={72} rx={6} fill={BRASS_D} /><rect x={-4} y={-34} width={5} height={68} rx={3} fill={BRASS_L} opacity={0.7} /><circle r={9} fill={STEEL} /></g>
  </g>
);

// ---------------------------------------------------------------------------------------- the pantograph, from above
export type Pt = [number, number];
const Bar: React.FC<{a: Pt; b: Pt; w?: number; c?: string; lift?: number}> = ({a, b, w = 16, c = STEEL, lift = 1}) => (
  <g>
    <line x1={a[0] + 14 * lift} y1={a[1] + 18 * lift} x2={b[0] + 14 * lift} y2={b[1] + 18 * lift} stroke="#000" strokeOpacity={0.32} strokeWidth={w} strokeLinecap="round" />
    <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={dk(c, 0.35)} strokeWidth={w} strokeLinecap="round" />
    <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={c} strokeWidth={w - 5} strokeLinecap="round" />
    <line x1={a[0] - 1.5} y1={a[1] - 2.5} x2={b[0] - 1.5} y2={b[1] - 2.5} stroke={lt(c, 0.5)} strokeOpacity={0.7} strokeWidth={3} strokeLinecap="round" />
  </g>
);
const Joint: React.FC<{p: Pt; r?: number}> = ({p, r = 11}) => <g><circle cx={p[0]} cy={p[1]} r={r} fill={STEEL_D} /><circle cx={p[0] - 1.5} cy={p[1] - 1.5} r={r - 4} fill={BRASS} /><circle cx={p[0] - 2.5} cy={p[1] - 2.5} r={2.5} fill={BRASS_L} /></g>;
/** Where the cutter is when the stylus is at S: C = P + k(S - P). */
export const cutterAt = (P: Pt, S: Pt, k: number): Pt => [P[0] + k * (S[0] - P[0]), P[1] + k * (S[1] - P[1])];
export const stylusAt = (P: Pt, Cc: Pt, k: number): Pt => [P[0] + (Cc[0] - P[0]) / k, P[1] + (Cc[1] - P[1]) / k];
/** A pantograph engraver seen from above: a beam pivoted at P (off the bench), the stylus at S on the master and the cutting
    head at C = P + k(S - P) on the blank, with a parallel bar and links under it. cutters: offsets of a gang of heads from C. */
export const Pantograph: React.FC<{P: Pt; S: Pt; k: number; glow?: number; cutters?: Pt[]; f?: number; o?: number; gap?: number}> = ({P, S, k, glow = 0, cutters = [[0, 0]], f = 0, o = 1, gap = 46}) => {
  const Cc = cutterAt(P, S, k);
  const dx = Cc[0] - P[0], dy = Cc[1] - P[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
  let nx = -uy, ny = ux; if (ny < 0) { nx = -nx; ny = -ny; }
  const off = (p: Pt, d: number): Pt => [p[0] + nx * d, p[1] + ny * d];
  const along = (p: Pt, d: number): Pt => [p[0] + ux * d, p[1] + uy * d];
  const S2 = off(S, gap), P2 = off(along(P, 120), gap), M = along(P, 120);
  const tip = along(Cc, 30);
  return (
    <g opacity={o}>
      <Bar a={P2} b={S2} w={13} c={STEEL_L} />
      <Bar a={M} b={P2} w={10} c={STEEL_L} /><Bar a={S} b={S2} w={10} c={STEEL_L} />
      <Bar a={P} b={tip} w={22} />
      <Joint p={M} r={9} /><Joint p={P2} r={9} /><Joint p={S2} r={9} />
      {cutters.length > 1 ? <Bar a={[Cc[0] + cutters[0][0], Cc[1] + cutters[0][1]]} b={[Cc[0] + cutters[cutters.length - 1][0], Cc[1] + cutters[cutters.length - 1][1]]} w={24} c={BRASS_D} /> : null}
      {/* the stylus: a knurled knob with its point on the master */}
      <g transform={`translate(${S[0]},${S[1]})`}><circle cx={8} cy={10} r={19} fill="#000" opacity={0.35} /><circle r={19} fill={STEEL_D} />{Array.from({length: 12}, (_, i) => <line key={i} x1={Math.cos(i * 0.5236) * 13} y1={Math.sin(i * 0.5236) * 13} x2={Math.cos(i * 0.5236) * 19} y2={Math.sin(i * 0.5236) * 19} stroke={STEEL_L} strokeWidth={2} />)}<circle r={10} fill={BRASS} /><circle r={3.5} fill="#fff6d8" /></g>
      {/* a motor housing over each cutter */}
      {cutters.map(([ox, oy], i) => {
        const cx = Cc[0] + ox, cy = Cc[1] + oy;
        return (
          <g key={i} transform={`translate(${cx},${cy})`}>
            {glow > 0 ? <circle r={40} fill="#ffd27a" opacity={0.28 * glow} /> : null}
            <circle cx={14} cy={18} r={34} fill="#000" opacity={0.38} />
            <circle r={34} fill={STEEL_D} /><circle r={30} fill={mix(STEEL, '#3e5a7a', 0.25)} />
            {Array.from({length: 8}, (_, j) => { const a = j * Math.PI / 4 + f * 0.9; return <line key={j} x1={Math.cos(a) * 12} y1={Math.sin(a) * 12} x2={Math.cos(a) * 26} y2={Math.sin(a) * 26} stroke={STEEL_D} strokeWidth={4} strokeLinecap="round" />; })}
            <circle cx={-8} cy={-9} r={9} fill="#fff" opacity={0.16} />
            <circle r={8} fill={STEEL_L} /><circle r={3} fill={glow > 0 ? '#fff1c0' : STEEL_D} />
          </g>
        );
      })}
    </g>
  );
};
/** Metal chips thrown off a cut at (x, y); t is the scene frame. */
export const Chips: React.FC<{x: number; y: number; t: number; n?: number; on?: number; seed?: string}> = ({x, y, t, n = 9, on = 1, seed = 'ch'}) => on <= 0 ? null : (
  <g opacity={on}>
    {Array.from({length: n}, (_, i) => {
      const life = 14, ph = (t + i * (life / n)) % life, a = rnd(seed + i + Math.floor((t + i * (life / n)) / life)) * Math.PI * 2, r = 10 + ph * 4.4;
      return <path key={i} d={`M${x + Math.cos(a) * r},${y + Math.sin(a) * r} q4,-5 8,0`} stroke={BRASS_L} strokeWidth={2.4} fill="none" opacity={1 - ph / life} strokeLinecap="round" />;
    })}
  </g>
);

// ---------------------------------------------------------------------------------------- tags and paper
/** A brass tag on a cord, hung from (x, y0); the tag's top at y. */
export const BrassTag: React.FC<{x: number; y0: number; y: number; t: string; w?: number; s?: number; swing?: number; o?: number; c?: string}> = ({x, y0, y, t, w = 190, s = 30, swing = 0, o = 1, c = BRASS}) => (
  <g opacity={o} transform={`rotate(${swing},${x},${y0})`}>
    <path d={`M${x},${y0} L${x},${y + 14}`} stroke="#c9b48a" strokeWidth={3} />
    <g transform={`translate(${x - w / 2},${y})`}>
      <path d={`M10,6 H${w - 10} L${w},22 V58 Q${w},68 ${w - 10},68 H10 Q0,68 0,58 V22 Z`} transform="translate(5,7)" fill="#000" opacity={0.35} />
      <path d={`M10,6 H${w - 10} L${w},22 V58 Q${w},68 ${w - 10},68 H10 Q0,68 0,58 V22 Z`} fill={c} stroke={dk(c, 0.4)} strokeWidth={2.5} />
      <path d={`M12,10 H${w - 12} L${w - 4},23`} stroke={lt(c, 0.5)} strokeWidth={2.5} fill="none" opacity={0.8} />
      <circle cx={w / 2} cy={17} r={6} fill={dk(c, 0.55)} /><circle cx={w / 2} cy={16} r={3} fill="#1a1308" />
      <text x={w / 2} y={52} textAnchor="middle" fontFamily={mono} fontSize={s * 0.8} fontWeight={700} fill="#2a1c06" style={{whiteSpace: 'pre'}}>{t}</text>
    </g>
  </g>
);
/** A manila order tag with an eyelet and string, top-left at (x, y), w x h; rotated about its eyelet. */
export const OrderTag: React.FC<{x: number; y: number; w: number; h: number; rot?: number; o?: number; children?: React.ReactNode}> = ({x, y, w, h, rot = 0, o = 1, children}) => (
  <g transform={`translate(${x},${y}) rotate(${rot},0,${h / 2})`} opacity={o}>
    <path d={`M18,0 H${w} V${h} H18 L0,${h - 18} V18 Z`} transform="translate(6,8)" fill="#000" opacity={0.35} />
    <path d={`M18,0 H${w} V${h} H18 L0,${h - 18} V18 Z`} fill="#e6cf98" stroke="#a88b4f" strokeWidth={2} />
    <path d={`M18,0 H${w} V10 H18 L4,14 Z`} fill="#fff" opacity={0.18} />
    <circle cx={22} cy={h / 2} r={11} fill="#c9a24c" stroke="#7a5d22" strokeWidth={2} /><circle cx={22} cy={h / 2} r={5} fill={C.bg} />
    {children}
  </g>
);
