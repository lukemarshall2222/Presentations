// Found by Search: this video's drawings. Type cards, Pos values as nested rings, method slots, the critters and spiders
// as list cells, a map grid square for the Boolean index, and small helpers. Colour roles as in the series:
// gold values · teal types (Pos lighter, Nat darker) · lilac keywords and constructors · blue functions · rose errors · green checked.
import React from 'react';
import {C, FONT, MONO, rgba} from './kit';
import {paintLean, fixW} from './lean';

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const cl01 = (t: number) => Math.max(0, Math.min(1, t));
export const smooth = (t: number) => { const x = cl01(t); return x * x * (3 - 2 * x); };
export const mix = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * cl01(t)).toString(16).padStart(2, '0')).join('');
};
export const dk = (c: string, t = 0.35) => mix(c, '#000000', t);
export const lt = (c: string, t = 0.2) => mix(c, '#ffffff', t);
/** A frame index that never comes (for "not yet"). */
export const NEVER = 1e9;

/** The two type colours of this video: Pos a light teal, Nat a darker one. */
export const TPOS = C.teal;
export const TNAT = '#3a9d90';
export const WARM = '#f0a35e'; // the output tone (out-params)
export const MAGENTA = '#d6337f'; // orienteering course
export const tyCol = (t: string) => (t === 'Nat' ? TNAT : t === 'Pos' ? TPOS : C.teal);

/** SVG text. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; m?: boolean; a?: 'start' | 'middle' | 'end'; w?: number; o?: number; i?: boolean; ls?: number; children?: React.ReactNode}> = ({x, y, s = 26, c = C.text, m, a = 'middle', w = 700, o = 1, i, ls, children}) => (
  <text x={x} y={y} fontFamily={m ? MONO : FONT} fontSize={s} fontWeight={w} fill={c} textAnchor={a} opacity={o} fontStyle={i ? 'italic' : undefined} letterSpacing={ls} style={{whiteSpace: 'pre'}}>{children}</text>
);

/** A loose line of painted Lean (HTML), optionally on a dark plate. */
export const LnL: React.FC<{x: number; y: number; t: string; s?: number; o?: number; center?: boolean; w?: number; bg?: boolean; c?: string; style?: React.CSSProperties}> = ({x, y, t, s = 30, o = 1, center, w = 500, bg, c, style}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: center ? 'translateX(-50%)' : undefined, opacity: o, fontFamily: MONO, fontSize: s, fontWeight: w, lineHeight: 1.3, whiteSpace: 'pre', color: c ?? C.text,
    ...(bg ? {background: '#111318', border: `2px solid ${C.line}`, borderRadius: 12, padding: '8px 20px'} : {}), ...style}}>{c ? fixW(t) : paintLean(t, 'l')}</div>
);

/** A type card: a solid teal tile with a lit top edge and a shadow. Nat is drawn narrower and taller than Pos,
    so a Nat visibly doesn't fit a slot shaped by a Pos. (cx, cy) is the centre. */
export const TypeCard: React.FC<{t: string; cx: number; cy: number; w?: number; h?: number; c?: string; o?: number; s?: number; glow?: number}> = ({t, cx, cy, w, h, c, o = 1, s = 40, glow = 0}) => {
  const col = c ?? tyCol(t);
  const W = w ?? (t === 'Nat' ? 150 : 210), Hh = h ?? (t === 'Nat' ? 170 : 112);
  const id = `tc${t}${Math.round(cx)}${Math.round(cy)}`;
  return (
    <g opacity={o} transform={`translate(${cx - W / 2},${cy - Hh / 2})`}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={lt(col, 0.12)} /><stop offset="0.55" stopColor={col} /><stop offset="1" stopColor={dk(col, 0.3)} /></linearGradient>
      </defs>
      {glow > 0 ? <rect x={-10} y={-10} width={W + 20} height={Hh + 20} rx={26} fill="none" stroke={col} strokeWidth={6} opacity={glow * 0.6} /> : null}
      <rect x={6} y={12} width={W} height={Hh} rx={18} fill="#000" opacity={0.35} />
      <rect x={0} y={0} width={W} height={Hh} rx={18} fill={`url(#${id})`} stroke={dk(col, 0.45)} strokeWidth={3} />
      <rect x={10} y={6} width={W - 20} height={7} rx={3.5} fill="#fff" opacity={0.28} />
      <rect x={14} y={Hh * 0.22} width={W - 28} height={Hh * 0.6} rx={10} fill={dk(col, 0.55)} opacity={0.55} />
      <Tx x={W / 2} y={Hh * 0.52 + s * 0.36} s={s} m c="#f6fffd" w={700}>{t}</Tx>
    </g>
  );
};

/** A method slot: a recessed socket, its label above it. (cx, cy) centre; w, h its opening. */
export const Slot: React.FC<{cx: number; cy: number; w: number; h: number; label?: string; lc?: string; c?: string; o?: number; fill?: number; dashed?: boolean}> = ({cx, cy, w, h, label, lc = C.dim, c = C.line, o = 1, fill = 0, dashed}) => (
  <g opacity={o}>
    <rect x={cx - w / 2 - 8} y={cy - h / 2 - 8} width={w + 16} height={h + 16} rx={22} fill="#0e1014" stroke={c} strokeWidth={3} strokeDasharray={dashed ? '10 8' : undefined} />
    <rect x={cx - w / 2 - 8} y={cy - h / 2 - 8} width={w + 16} height={10} rx={5} fill="#000" opacity={0.45} />
    {fill > 0 ? <rect x={cx - w / 2} y={cy - h / 2} width={w} height={h} rx={16} fill={rgba(c, 0.18 * fill)} /> : null}
    {label ? <Tx x={cx} y={cy - h / 2 - 24} s={28} m c={lc} w={700}>{label}</Tx> : null}
  </g>
);

/** A Pos value drawn as Lean builds it: a gold core (Pos.one) inside one lilac ring per Pos.succ.
    n is the number; rings beyond `show` are hidden; `grow` (0..1) brings the newest ring in. */
export const PosRings: React.FC<{cx: number; cy: number; n: number; r0?: number; gap?: number; show?: number; peel?: number; o?: number; core?: string}> = ({cx, cy, n, r0 = 26, gap = 15, show, peel = 0, o = 1, core = 'one'}) => {
  const k = n - 1; // rings
  const vis = show ?? k;
  const id = `pr${Math.round(cx)}${Math.round(cy)}`;
  return (
    <g opacity={o}>
      <defs>
        <radialGradient id={id + 'c'} cx="0.38" cy="0.32" r="0.8"><stop offset="0" stopColor="#ffe3a8" /><stop offset="0.5" stopColor={C.gold} /><stop offset="1" stopColor="#b9822f" /></radialGradient>
        <linearGradient id={id + 'r'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9ccff" /><stop offset="0.5" stopColor={C.violet} /><stop offset="1" stopColor="#6e58b8" /></linearGradient>
      </defs>
      {Array.from({length: k}, (_, i) => {
        const j = k - 1 - i; // draw outermost first
        const a = cl01(vis - j);
        if (a <= 0) return null;
        const r = r0 + gap * (j + 1) + (1 - a) * 30;
        return <g key={j} opacity={a}>
          <circle cx={cx + 2} cy={cy + 5} r={r} fill="none" stroke="#000" strokeWidth={10} opacity={0.3} />
          <circle cx={cx} cy={cy} r={r} fill="none" stroke={`url(#${id}r)`} strokeWidth={9} />
          <path d={`M${cx - r * 0.7},${cy - r * 0.7} A${r},${r} 0 0 1 ${cx + r * 0.7},${cy - r * 0.7}`} fill="none" stroke="#fff" strokeWidth={2.5} opacity={0.45} />
        </g>;
      })}
      <circle cx={cx + 2} cy={cy + 5} r={r0} fill="#000" opacity={0.35} />
      <circle cx={cx} cy={cy} r={r0} fill={`url(#${id}c)`} stroke="#8a5d1c" strokeWidth={2} />
      <Tx x={cx} y={cy + 8} s={22} m c="#3b2a0e" w={700}>{core}</Tx>
      {peel ? null : null}
    </g>
  );
};

/** A list cell: a rounded box with a picture area and a label; index number above. */
export const Cell: React.FC<{x: number; y: number; w: number; h: number; label?: string; idx?: string | number; c?: string; o?: number; lit?: number; dim?: number; children?: React.ReactNode; ls?: number}> = ({x, y, w, h, label, idx, c = C.gold, o = 1, lit = 0, dim = 0, children, ls = 24}) => (
  <g opacity={o * (1 - 0.65 * dim)}>
    <rect x={x + 5} y={y + 10} width={w} height={h} rx={16} fill="#000" opacity={0.35} />
    <rect x={x} y={y} width={w} height={h} rx={16} fill={mix('#232833', '#3a3220', lit)} stroke={mix(C.line, c, 0.35 + 0.65 * lit)} strokeWidth={3} />
    <rect x={x + 10} y={y + 6} width={w - 20} height={6} rx={3} fill="#fff" opacity={0.1} />
    {children}
    {label ? <Tx x={x + w / 2} y={y + h - 18} s={ls} m c={C.gold} w={600}>{label}</Tx> : null}
    {idx !== undefined ? <Tx x={x + w / 2} y={y - 18} s={26} m c={C.dim} w={700}>{String(idx)}</Tx> : null}
  </g>
);

/** Woodland critters, side views with light from the upper left. Each fits a box about 150 x 100 centred on (cx, cy). */
export const Hedgehog: React.FC<{cx: number; cy: number; s?: number}> = ({cx, cy, s = 1}) => (
  <g transform={`translate(${cx},${cy}) scale(${s})`}>
    <ellipse cx={0} cy={44} rx={62} ry={8} fill="#000" opacity={0.3} />
    {/* spines: a fan of short strokes over the back */}
    {Array.from({length: 22}, (_, i) => {
      const a = Math.PI * (1.02 + (i / 21) * 0.92);
      const x0 = -6 + Math.cos(a) * 42, y0 = 10 + Math.sin(a) * 32;
      const x1 = -6 + Math.cos(a) * 64, y1 = 10 + Math.sin(a) * 52;
      return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={i % 2 ? '#5a4632' : '#8a6d4c'} strokeWidth={6} strokeLinecap="round" />;
    })}
    <path d="M-58,30 C-62,-10 -30,-36 2,-34 C32,-32 52,-12 50,18 C48,34 30,40 0,40 C-30,40 -56,40 -58,30 Z" fill="#6e5639" />
    <path d="M-50,22 C-50,-6 -24,-26 2,-26 C24,-26 40,-10 40,10" fill="none" stroke="#a88a62" strokeWidth={5} opacity={0.6} />
    {/* face */}
    <path d="M38,6 C52,4 70,16 78,26 C70,34 52,38 40,36 Z" fill="#d6b88d" />
    <circle cx={78} cy={26} r={5} fill="#2a1f16" />
    <circle cx={54} cy={16} r={3.6} fill="#1b130c" /><circle cx={55} cy={15} r={1.2} fill="#fff" />
    <ellipse cx={-30} cy={40} rx={9} ry={5} fill="#3d2e1f" /><ellipse cx={22} cy={40} rx={9} ry={5} fill="#3d2e1f" />
  </g>
);
export const Deer: React.FC<{cx: number; cy: number; s?: number}> = ({cx, cy, s = 1}) => (
  <g transform={`translate(${cx},${cy}) scale(${s})`}>
    <ellipse cx={0} cy={52} rx={58} ry={7} fill="#000" opacity={0.3} />
    {/* legs */}
    {[-34, -22, 22, 34].map((x, i) => <path key={i} d={`M${x},10 L${x + (i % 2 ? 2 : -2)},50`} stroke={i < 2 ? '#7a4f2a' : '#8d5d33'} strokeWidth={7} strokeLinecap="round" />)}
    <path d="M-48,0 C-50,-20 -20,-26 10,-24 C34,-22 46,-16 48,-4 C50,10 40,18 10,18 C-20,18 -46,16 -48,0 Z" fill="#a8703d" />
    <path d="M-40,-8 C-30,-20 10,-22 40,-12" fill="none" stroke="#d29a5e" strokeWidth={5} opacity={0.7} />
    {/* white tail */}
    <ellipse cx={-50} cy={-8} rx={7} ry={9} fill="#f1e4cc" />
    {/* neck and head */}
    <path d="M34,-14 C40,-34 46,-48 56,-56 L66,-50 C60,-38 54,-22 48,-6 Z" fill="#a8703d" />
    <path d="M52,-60 C60,-66 74,-64 82,-56 C80,-50 70,-48 60,-48 Z" fill="#b57a44" />
    <circle cx={82} cy={-56} r={3.5} fill="#1d130b" />
    <circle cx={66} cy={-58} r={3} fill="#1d130b" /><circle cx={66.8} cy={-58.8} r={1} fill="#fff" />
    <path d="M56,-62 L50,-74 L60,-66 Z" fill="#8d5d33" />
    {/* antlers */}
    <path d="M60,-64 C58,-80 52,-90 44,-96 M57,-80 C50,-82 46,-86 44,-90 M62,-64 C66,-80 72,-90 80,-94 M66,-80 C72,-80 76,-84 78,-88" fill="none" stroke="#e7d3ad" strokeWidth={4} strokeLinecap="round" />
  </g>
);
export const Snail: React.FC<{cx: number; cy: number; s?: number}> = ({cx, cy, s = 1}) => (
  <g transform={`translate(${cx},${cy}) scale(${s})`}>
    <ellipse cx={0} cy={40} rx={66} ry={7} fill="#000" opacity={0.3} />
    <path d="M-62,38 C-50,26 30,26 48,22 C58,18 64,8 66,-6 L72,-6 C72,12 66,30 50,38 Z" fill="#c7b38f" />
    <path d="M60,-4 L56,-28 M68,-4 L72,-30" stroke="#c7b38f" strokeWidth={4} strokeLinecap="round" />
    <circle cx={56} cy={-30} r={4} fill="#3a2e1d" /><circle cx={72} cy={-32} r={4} fill="#3a2e1d" />
    <circle cx={-8} cy={2} r={36} fill="#b8743e" stroke="#7a4a22" strokeWidth={3} />
    <path d="M-8,2 m0,-28 a28,28 0 1,1 -1,0 m1,8 a20,20 0 1,0 1,0 m-1,8 a12,12 0 1,1 -1,0" fill="none" stroke="#7a4a22" strokeWidth={3} opacity={0.8} />
    <path d="M-34,-14 C-26,-30 -6,-36 10,-30" fill="none" stroke="#e5ad73" strokeWidth={5} opacity={0.6} />
  </g>
);

/** A spider seen from above (the Idaho spiders' cells): body, head and eight jointed legs. */
export const Spider: React.FC<{cx: number; cy: number; s?: number; c?: string}> = ({cx, cy, s = 1, c = '#8a7356'}) => (
  <g transform={`translate(${cx},${cy}) scale(${s})`}>
    {[-1, 1].map(side => [0, 1, 2, 3].map(i => {
      const a0 = (-60 + i * 36) * Math.PI / 180;
      const kx = side * (16 + Math.cos(a0) * 18), ky = Math.sin(a0) * 18 - 2;
      const ex = side * (30 + Math.cos(a0) * 22), ey = Math.sin(a0) * 30 + (i - 1.5) * 4;
      return <path key={`${side}${i}`} d={`M${side * 6},${-2 + (i - 1.5) * 3} L${kx},${ky - 8} L${ex},${ey}`} fill="none" stroke={dk(c, 0.4)} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" />;
    }))}
    <ellipse cx={0} cy={12} rx={11} ry={15} fill={c} stroke={dk(c, 0.45)} strokeWidth={2} />
    <ellipse cx={-3} cy={6} rx={4} ry={6} fill="#fff" opacity={0.2} />
    <circle cx={0} cy={-8} r={8} fill={dk(c, 0.15)} stroke={dk(c, 0.45)} strokeWidth={2} />
  </g>
);

/** A small caption line. */
export const Cap: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; center?: boolean; o?: number; children?: React.ReactNode; style?: React.CSSProperties}> = ({x, y, c = C.dim, s = 28, w, center, o = 1, children, style}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: center ? 'center' : undefined, fontFamily: FONT, fontSize: s, fontWeight: 600, color: c, lineHeight: 1.3, opacity: o, whiteSpace: w ? undefined : 'nowrap', ...style}}>{children}</div>
);
