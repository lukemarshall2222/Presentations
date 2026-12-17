// Save, Look Up, Call, Restore: this video's recurring elements and its telephone-switchboard world.
// The board and its loop, the chicken / fox / feeder icons, the switchboard pieces (lamps, jacks, cords,
// keys, dials), the stack column, the code card and the register row. Positions are in the 1920×1080 frame
// unless a component says "local". No colours are added: the switchboard is slate, lamps rose, cords teal,
// the hold lamp gold.
import React from 'react';
import {interpolateColors} from 'remotion';
import {C, FONT, MONO, rgba, useS, In, CL, interpolate} from './kit';
type K = string | number;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const mix = (a: string, b: string, t: number) => interpolateColors(clamp01(t), [0, 1], [a, b]);
export const bump = (p: number) => Math.sin(Math.PI * clamp01(p));
export {CL, interpolate};

/** Inline text style. */
export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.22, whiteSpace: 'nowrap'});

/** A placed text label that springs in on a key. */
export const Lb: React.FC<{at: K; d?: number; x: number; y: number; w?: number; s?: number; c?: string; wt?: number; center?: boolean; right?: boolean; from?: any; out?: K; dim?: K; it?: boolean; wrap?: boolean; mono?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({at, d = 0, x, y, w, s = 32, c = C.text, wt = 700, center, right, from = 'up', out, dim, it, wrap, mono, style, children}) => (
    <In at={at} d={d} x={x} y={y} w={w} from={from} out={out} dim={dim}>
      <div style={{...txt(s, wt, c, mono), whiteSpace: wrap ? 'normal' : 'nowrap', textAlign: center ? 'center' : right ? 'right' : 'left', fontStyle: it ? 'italic' : 'normal', ...style}}>{children}</div>
    </In>
  );

/** A rounded tag as a plain element. */
export const Pill: React.FC<{c?: string; s?: number; solid?: boolean; mono?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> = ({c = C.teal, s = 30, solid, mono, style, children}) => (
  <span style={{display: 'inline-block', padding: `${s * 0.25}px ${s * 0.6}px`, borderRadius: 12, ...txt(s, 700, solid ? C.bg : c, mono), background: solid ? c : rgba(c, 0.13), border: `2.5px solid ${rgba(c, 0.75)}`, ...style}}>{children}</span>
);

/** A placed pill that springs in on a key. */
export const PillAt: React.FC<{at: K; d?: number; x: number; y: number; c?: string; s?: number; solid?: boolean; mono?: boolean; out?: K; dim?: K; from?: any; children?: React.ReactNode}> =
  ({at, d = 0, x, y, c = C.teal, s = 30, solid, mono, out, dim, from = 'pop', children}) => (
    <In at={at} d={d} x={x} y={y} from={from} out={out} dim={dim}><Pill c={c} s={s} solid={solid} mono={mono}>{children}</Pill></In>
  );

/** An SVG path that draws itself from 0..1. */
export const Draw: React.FC<{d: string; p: number; c?: string; w?: number; len?: number; dash?: string; o?: number; fill?: string; cap?: 'round' | 'butt'}> = ({d, p, c = C.text, w = 4, len = 3000, dash, o = 1, fill = 'none', cap = 'round'}) => {
  if (p <= 0) return null;
  if (dash) return <path d={d} fill={fill} stroke={c} strokeWidth={w} strokeDasharray={dash} opacity={o * clamp01(p * 3)} strokeLinecap={cap} />;
  return <path d={d} fill={fill} stroke={c} strokeWidth={w} strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - clamp01(p))} opacity={o} strokeLinecap={cap} />;
};

/** SVG text with an explicit fill. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; mono?: boolean; a?: 'start' | 'middle' | 'end'; o?: number; children?: React.ReactNode}> = ({x, y, s = 28, c = C.text, w = 700, mono, a = 'middle', o = 1, children}) => (
  <text x={x} y={y} fill={c} fontFamily={mono ? MONO : FONT} fontSize={s} fontWeight={w} textAnchor={a} opacity={o}>{children}</text>
);

/** A point along a quadratic curve, for tokens running along arrows. */
export const qpt = (x1: number, y1: number, x2: number, y2: number, bend: number, t: number) => {
  const L = Math.hypot(x2 - x1, y2 - y1) || 1;
  const cx = (x1 + x2) / 2 - ((y2 - y1) / L) * bend, cy = (y1 + y2) / 2 + ((x2 - x1) / L) * bend;
  return [(1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * cx + t * t * x2, (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * cy + t * t * y2];
};
export const qpath = (x1: number, y1: number, x2: number, y2: number, bend: number) => {
  const L = Math.hypot(x2 - x1, y2 - y1) || 1;
  const cx = (x1 + x2) / 2 - ((y2 - y1) / L) * bend, cy = (y1 + y2) / 2 + ((x2 - x1) / L) * bend;
  return `M${x1},${y1} Q${cx},${cy} ${x2},${y2}`;
};

/** The loop token's angle (degrees, 0 = right, clockwise): laps from frame f0, one lap per `period` frames,
    standing still through each [from, to) hold (absolute frames). */
export const lapAng = (f: number, f0: number, period: number, holds: [number, number][] = [], start = -90) => {
  let t = Math.max(0, f - f0);
  for (const [a, b] of holds) if (f > a) t -= Math.min(f, b) - a;
  return start + (360 * Math.max(0, t)) / period;
};
const rad = (d: number) => (d * Math.PI) / 180;

// ================================================================ the board and its loop (recurring 1)
/** The microcontroller: a slate body with copper pins. flash: rose edge flash 0..1. Pins at local
    y = h * (i + 1) / (n + 1) on the left and right edges. */
export const Mcu: React.FC<{x: number; y: number; w: number; h: number; n?: number; flash?: number; o?: number; dark?: number; children?: React.ReactNode}> = ({x, y, w, h, n = 6, flash = 0, o = 1, dark = 0, children}) => (
  <g opacity={o}>
    {Array.from({length: n}, (_, i) => {
      const py = y + (h * (i + 1)) / (n + 1);
      return (
        <g key={i}>
          <rect x={x - 26} y={py - 7} width={26} height={14} rx={3} fill={rgba(C.copper, 0.85)} />
          <rect x={x + w} y={py - 7} width={26} height={14} rx={3} fill={rgba(C.copper, 0.85)} />
        </g>
      );
    })}
    {Array.from({length: Math.max(2, n - 1)}, (_, i) => {
      const px = x + (w * (i + 1)) / n;
      return (
        <g key={'t' + i}>
          <rect x={px - 7} y={y - 22} width={14} height={22} rx={3} fill={rgba(C.copper, 0.85)} />
          <rect x={px - 7} y={y + h} width={14} height={22} rx={3} fill={rgba(C.copper, 0.85)} />
        </g>
      );
    })}
    <rect x={x} y={y} width={w} height={h} rx={22} fill={mix(rgba(C.slate, 0.14), rgba(C.bg, 0.95), dark)} stroke={mix(C.slate, C.rose, flash)} strokeWidth={4 + 6 * flash} />
    {flash > 0 ? <rect x={x - 8} y={y - 8} width={w + 16} height={h + 16} rx={28} fill="none" stroke={rgba(C.rose, 0.5 * flash)} strokeWidth={10} /> : null}
    <circle cx={x + 26} cy={y + 26} r={7} fill={rgba(C.slate, 0.6)} />
    {children}
  </g>
);
export const pinY = (y: number, h: number, i: number, n = 6) => y + (h * (i + 1)) / (n + 1);

/** The blue while (1) ring with its lapping token. ang: token angle; notch: gold notch angle (or null);
    tick: a small "work?" tick at the top, 0..1 blink. */
export const LoopRing: React.FC<{cx: number; cy: number; r: number; ang?: number; notch?: number | null; notchP?: number; label?: boolean; s?: number; tick?: number; o?: number; token?: boolean; hitch?: number; red?: number}> =
  ({cx, cy, r, ang = -90, notch = null, notchP = 1, label = true, s = 1, tick = 0, o = 1, token = true, hitch = 0, red = 0}) => {
    const tx = cx + r * Math.cos(rad(ang)), ty = cy + r * Math.sin(rad(ang));
    const col = mix(C.blue, C.red, red);
    return (
      <g opacity={o}>
        <circle cx={cx} cy={cy} r={r} fill={rgba(C.blue, 0.06)} stroke={col} strokeWidth={7 * s} />
        {label ? <Tx x={cx} y={cy + 12 * s} s={34 * s} c={col} mono>while (1)</Tx> : null}
        {tick > 0 ? (
          <g opacity={tick}>
            <line x1={cx} y1={cy - r - 14 * s} x2={cx} y2={cy - r + 14 * s} stroke={C.text} strokeWidth={4 * s} />
            <Tx x={cx} y={cy - r - 24 * s} s={26 * s} c={C.text} w={700}>work?</Tx>
          </g>
        ) : null}
        {notch !== null && notchP > 0 ? (() => {
          const nx = cx + r * Math.cos(rad(notch)), ny = cy + r * Math.sin(rad(notch));
          const ix = cx + (r - 22 * s) * Math.cos(rad(notch)), iy = cy + (r - 22 * s) * Math.sin(rad(notch));
          const ox = cx + (r + 22 * s) * Math.cos(rad(notch)), oy = cy + (r + 22 * s) * Math.sin(rad(notch));
          return <line x1={lerp(nx, ix, notchP)} y1={lerp(ny, iy, notchP)} x2={lerp(nx, ox, notchP)} y2={lerp(ny, oy, notchP)} stroke={C.gold} strokeWidth={9 * s} strokeLinecap="round" />;
        })() : null}
        {token ? <circle cx={tx} cy={ty + hitch * 6} r={16 * s} fill={C.blue} stroke={C.text} strokeWidth={4 * s} /> : null}
      </g>
    );
  };
export const ringPt = (cx: number, cy: number, r: number, ang: number) => [cx + r * Math.cos(rad(ang)), cy + r * Math.sin(rad(ang))];

// ================================================================ flat icons (centred, ~100 px at s = 1)
type IconP = {x: number; y: number; s?: number; o?: number; r?: number};
const G: React.FC<IconP & {children: React.ReactNode}> = ({x, y, s = 1, o = 1, r = 0, children}) => <g opacity={o} transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>{children}</g>;
const INK = C.text, BODY = rgba(C.slate, 0.3);

/** The chicken: a flat ink-and-slate icon, facing right. peck 0..1 tips the head down; foot 0..1 lifts the
    right foot forward (pressing a button at local (52, 46)). */
export const Chicken: React.FC<IconP & {peck?: number; foot?: number; flip?: boolean}> = ({peck = 0, foot = 0, flip, ...p}) => (
  <G {...p}>
    <g transform={flip ? 'scale(-1,1)' : undefined}>
      <path d="M-46,-4 L-62,-26 L-50,-8 L-66,-12 L-48,4 Z" fill={BODY} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <ellipse cx={-6} cy={6} rx={42} ry={30} fill={BODY} stroke={INK} strokeWidth={4} />
      <path d="M-20,2 C-8,14 10,14 18,2" fill="none" stroke={INK} strokeWidth={3} />
      <g transform={`rotate(${peck * 38} 22 -10)`}>
        <path d="M14,-8 L20,-30" stroke={INK} strokeWidth={4} />
        <circle cx={26} cy={-34} r={15} fill={BODY} stroke={INK} strokeWidth={4} />
        <path d="M16,-48 Q19,-58 23,-49 Q27,-60 30,-49 Q35,-56 35,-45" fill={rgba(C.slate, 0.55)} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        <path d="M40,-38 L54,-32 L40,-27 Z" fill={C.dim} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
        <circle cx={30} cy={-37} r={3} fill={INK} />
      </g>
      <path d="M-14,34 L-16,52 M-24,52 L-8,52" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <g transform={`rotate(${-foot * 34} 6 34)`}>
        <path d="M6,34 L8,52 M0,52 L18,52" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      </g>
    </g>
  </G>
);

/** The fox: flat ink-and-slate icon, facing left. */
export const Fox: React.FC<IconP> = (p) => (
  <G {...p}>
    <path d="M30,6 C70,-4 84,30 62,40 C52,44 40,36 36,28" fill={BODY} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
    <path d="M70,30 C74,36 70,42 62,40" fill={rgba(C.text, 0.7)} stroke="none" />
    <ellipse cx={4} cy={14} rx={36} ry={20} fill={BODY} stroke={INK} strokeWidth={4} />
    <path d="M-26,4 L-40,-30 L-30,-14 L-18,-34 L-14,-6 Z" fill={BODY} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
    <path d="M-30,-8 L-62,8 L-26,14 Z" fill={BODY} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
    <circle cx={-62} cy={8} r={3.5} fill={INK} />
    <circle cx={-30} cy={-2} r={3} fill={INK} />
    <path d="M-16,30 L-18,50 M20,30 L22,50" stroke={INK} strokeWidth={4} strokeLinecap="round" />
  </G>
);

/** The chicken's button: a slate base with a red cap. dip 0..1 presses it. */
export const Button: React.FC<IconP & {dip?: number; c?: string}> = ({dip = 0, c = C.red, ...p}) => (
  <G {...p}>
    <rect x={-34} y={0} width={68} height={22} rx={6} fill={rgba(C.slate, 0.35)} stroke={C.slate} strokeWidth={3} />
    <rect x={-22} y={-18 + 12 * dip} width={44} height={20 - 12 * dip} rx={8} fill={c} stroke={rgba(C.text, 0.6)} strokeWidth={2} />
  </G>
);

/** A feeder: a hopper with a turning crank. turn: crank angle in degrees; grain 0..1 shows falling grain. */
export const Feeder: React.FC<IconP & {turn?: number; grain?: number}> = ({turn = 0, grain = 0, ...p}) => (
  <G {...p}>
    <path d="M-34,-44 L34,-44 L18,6 L-18,6 Z" fill={BODY} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
    <rect x={-10} y={6} width={20} height={16} fill={BODY} stroke={INK} strokeWidth={3} />
    <g transform={`translate(34,-20) rotate(${turn})`}>
      <circle r={12} fill="none" stroke={INK} strokeWidth={3} />
      <line x1={0} y1={0} x2={0} y2={-20} stroke={INK} strokeWidth={4} strokeLinecap="round" />
    </g>
    {grain > 0 ? [0, 1, 2, 3].map(i => <circle key={i} cx={-4 + (i % 2) * 8} cy={28 + ((i * 9 + grain * 40) % 30)} r={3} fill={C.gold} opacity={grain} />) : null}
  </G>
);

/** A small processor glyph: a slate square with copper legs. */
export const ChipG: React.FC<IconP & {c?: string; label?: string}> = ({c = C.slate, label, ...p}) => (
  <G {...p}>
    {[-18, 0, 18].map(k => (
      <g key={k}>
        <rect x={-42} y={k - 4} width={10} height={8} fill={C.copper} /><rect x={32} y={k - 4} width={10} height={8} fill={C.copper} />
        <rect x={k - 4} y={-42} width={8} height={10} fill={C.copper} /><rect x={k - 4} y={32} width={8} height={10} fill={C.copper} />
      </g>
    ))}
    <rect x={-32} y={-32} width={64} height={64} rx={8} fill={rgba(c, 0.22)} stroke={c} strokeWidth={4} />
    {label ? <Tx x={0} y={9} s={22} c={C.text} w={800}>{label}</Tx> : null}
  </G>
);

// ================================================================ the switchboard (recurring 2)
/** The switchboard's slate panel (with corner screws). */
export const Panel: React.FC<{x: number; y: number; w: number; h: number; o?: number; dark?: number}> = ({x, y, w, h, o = 1, dark = 0}) => (
  <g opacity={o}>
    <rect x={x} y={y} width={w} height={h} rx={20} fill={mix(rgba(C.slate, 0.12), rgba('#0d0f13', 0.9), dark)} stroke={C.slate} strokeWidth={4} />
    <rect x={x + 12} y={y + 12} width={w - 24} height={h - 24} rx={12} fill="none" stroke={rgba(C.slate, 0.35)} strokeWidth={2} />
    {[[x + 26, y + 26], [x + w - 26, y + 26], [x + 26, y + h - 26], [x + w - 26, y + h - 26]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={5} fill={rgba(C.slate, 0.7)} />)}
  </g>
);
/** A line lamp. lit 0..1 lights it rose; c overrides the colour (the hold lamp is gold). */
export const Lamp: React.FC<{x: number; y: number; r?: number; lit?: number; c?: string; o?: number}> = ({x, y, r = 24, lit = 0, c = C.rose, o = 1}) => (
  <g opacity={o}>
    {lit > 0 ? <circle cx={x} cy={y} r={r * 1.9} fill={rgba(c, 0.18 * lit)} /> : null}
    <circle cx={x} cy={y} r={r + 6} fill={rgba(C.slate, 0.2)} stroke={C.slate} strokeWidth={3} />
    <circle cx={x} cy={y} r={r} fill={mix('#2a2f39', c, lit)} stroke={mix(rgba(c, 0.35), C.text, lit * 0.6)} strokeWidth={2.5} />
    {lit > 0 ? <circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.28} fill={rgba('#ffffff', 0.5 * lit)} /> : null}
  </g>
);
/** A jack socket. */
export const Jack: React.FC<{x: number; y: number; r?: number; c?: string; o?: number}> = ({x, y, r = 15, c = C.slate, o = 1}) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={r + 7} fill={rgba(C.slate, 0.16)} stroke={c} strokeWidth={3} />
    <circle cx={x} cy={y} r={r * 0.55} fill="#0b0d11" stroke={rgba(C.slate, 0.7)} strokeWidth={2} />
  </g>
);
/** A teal cord with a plug on each end, sagging between (x1,y1) and (x2,y2); p 0..1 draws it from the first end. */
export const Cord: React.FC<{x1: number; y1: number; x2: number; y2: number; p?: number; sag?: number; c?: string; w?: number; o?: number; plugs?: boolean}> = ({x1, y1, x2, y2, p = 1, sag = 80, c = C.teal, w = 7, o = 1, plugs = true}) => {
  if (p <= 0) return null;
  const mx = (x1 + x2) / 2, my = Math.max(y1, y2) + sag;
  const d = `M${x1},${y1} Q${mx},${my} ${x2},${y2}`;
  const len = Math.hypot(x2 - x1, y2 - y1) + sag * 1.6 + 60;
  const [ex, ey] = [(1 - p) * (1 - p) * x1 + 2 * (1 - p) * p * mx + p * p * x2, (1 - p) * (1 - p) * y1 + 2 * (1 - p) * p * my + p * p * y2];
  return (
    <g opacity={o}>
      <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - p)} />
      {plugs ? <circle cx={x1} cy={y1} r={w * 1.5} fill={c} stroke={C.text} strokeWidth={2} /> : null}
      {plugs ? <circle cx={ex} cy={ey} r={w * 1.5} fill={c} stroke={C.text} strokeWidth={2} /> : null}
    </g>
  );
};
/** A lever key (the hold key, a line's mute key): a slate base and a lever; down 0..1 throws it. */
export const LeverKey: React.FC<{x: number; y: number; down?: number; label?: string; s?: number; c?: string; o?: number}> = ({x, y, down = 0, label, s = 1, c = C.slate, o = 1}) => (
  <g opacity={o} transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-22} y={-10} width={44} height={20} rx={6} fill={rgba(c, 0.25)} stroke={c} strokeWidth={3} />
    <g transform={`rotate(${lerp(-28, 28, down)})`}>
      <line x1={0} y1={0} x2={0} y2={-46} stroke={c} strokeWidth={8} strokeLinecap="round" />
      <circle cx={0} cy={-50} r={10} fill={mix(C.slate, C.text, 0.3)} stroke={C.text} strokeWidth={2} />
    </g>
    {label ? <Tx x={0} y={44} s={24} c={C.text} w={700}>{label}</Tx> : null}
  </g>
);
/** The master key: a round slate key that turns from "on" (upright) to "off" (a quarter turn). */
export const MasterKey: React.FC<{x: number; y: number; off?: number; r?: number; label?: string; o?: number; marks?: boolean}> = ({x, y, off = 0, r = 54, label, o = 1, marks = true}) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={r + 10} fill={rgba(C.slate, 0.16)} stroke={C.slate} strokeWidth={3} />
    {marks ? <>
      <Tx x={x} y={y - r - 20} s={24} c={off < 0.5 ? C.text : C.dim} w={800}>on</Tx>
      <Tx x={x + r + 28} y={y + 9} s={24} c={off >= 0.5 ? C.text : C.dim} w={800} a="start">off</Tx>
    </> : null}
    <g transform={`translate(${x},${y}) rotate(${90 * off})`}>
      <rect x={-r * 0.22} y={-r * 0.95} width={r * 0.44} height={r * 1.9} rx={r * 0.2} fill={mix(C.slate, C.text, 0.15)} stroke={C.text} strokeWidth={2.5} />
      <circle r={r * 0.18} fill={C.bg} />
    </g>
    {label ? <Tx x={x} y={y + r + 46} s={26} c={C.text} w={800}>{label}</Tx> : null}
  </g>
);
/** A rotary dial: a ring of finger holes and a number in the middle; turn spins the ring. */
export const Dial: React.FC<{x: number; y: number; r?: number; turn?: number; n?: string; o?: number; c?: string}> = ({x, y, r = 34, turn = 0, n, o = 1, c = C.slate}) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={r} fill={rgba(c, 0.18)} stroke={c} strokeWidth={3} />
    <g transform={`translate(${x},${y}) rotate(${turn})`}>
      {Array.from({length: 8}, (_, i) => {
        const a = rad(-60 + i * 34);
        return <circle key={i} cx={r * 0.68 * Math.cos(a)} cy={r * 0.68 * Math.sin(a)} r={r * 0.14} fill="#0b0d11" stroke={rgba(c, 0.8)} strokeWidth={1.5} />;
      })}
    </g>
    {n ? <Tx x={x} y={y + r * 0.3} s={r * 0.8} c={C.text} w={800} mono>{n}</Tx> : null}
  </g>
);

// ================================================================ the stack column (recurring 3)
/** The slate RAM column, high addresses at the top. Label opacities: lab (call stack), hl (high/low). */
export const StackCol: React.FC<{x: number; y: number; w: number; h: number; lab?: number; hl?: number; title?: string; o?: number}> = ({x, y, w, h, lab = 1, hl = 1, title = 'call stack', o = 1}) => (
  <g opacity={o}>
    <rect x={x} y={y} width={w} height={h} rx={14} fill={rgba(C.slate, 0.08)} stroke={C.slate} strokeWidth={4} />
    {Array.from({length: Math.floor(h / 60) - 1}, (_, i) => <line key={i} x1={x + 8} y1={y + 60 * (i + 1)} x2={x + w - 8} y2={y + 60 * (i + 1)} stroke={rgba(C.slate, 0.14)} strokeWidth={1.5} />)}
    {title ? <Tx x={x + w / 2} y={y - 18} s={30} c={C.slate} w={800} o={lab}>{title}</Tx> : null}
    <Tx x={x - 16} y={y + 30} s={24} c={C.dim} w={700} a="end" o={hl}>high addresses</Tx>
    <Tx x={x - 16} y={y + h - 12} s={24} c={C.dim} w={700} a="end" o={hl}>low</Tx>
  </g>
);
/** The gold stack-pointer arrow pointing left at the column's right edge (x) at height y. */
export const SP: React.FC<{x: number; y: number; o?: number; label?: string}> = ({x, y, o = 1, label = 'stack pointer'}) => (
  <g opacity={o}>
    <line x1={x + 110} y1={y} x2={x + 22} y2={y} stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
    <polygon points={`${x + 6},${y} ${x + 30},${y - 13} ${x + 30},${y + 13}`} fill={C.gold} />
    {label ? <Tx x={x + 122} y={y + 9} s={26} c={C.gold} w={700} a="start">{label}</Tx> : null}
  </g>
);
/** A stack frame block (HTML) inside the column. */
export const Frame: React.FC<{x: number; y: number; w: number; h: number; c?: string; title?: string; rows?: string[]; rowsO?: number[]; o?: number; dy?: number; edge?: string; children?: React.ReactNode}> = ({x, y, w, h, c = C.blue, title, rows = [], rowsO = [], o = 1, dy = 0, edge, children}) => (
  <div style={{position: 'absolute', left: x, top: y + dy, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 10, border: `3px solid ${edge || c}`, background: rgba(c, 0.18), padding: '6px 14px', overflow: 'hidden'}}>
    {title ? <div style={{...txt(26, 800, c, true)}}>{title}</div> : null}
    {rows.map((r, i) => <div key={i} style={{...txt(24, 600, C.text), opacity: rowsO[i] ?? 1, marginTop: 2}}>{r}</div>)}
    {children}
  </div>
);

// ================================================================ the code card (recurring 4)
export type CL4 = {t: string; g?: string; hl?: number; hc?: string; o?: number; c?: string; strike?: number; dx?: number};
/** A dark code card with a coloured gutter per line (blue application, teal interface, lilac register access,
    rose ISR). Lines take a highlight 0..1 (hl, colour hc) and an opacity. Line i's centre is at
    y + pad + lh * (i + 0.5) where lh = s * 1.45 and pad = s * 0.6. */
export const CodeCard: React.FC<{x: number; y: number; w: number; s?: number; lines: CL4[]; o?: number; show?: number; title?: string; h?: number; mono?: boolean; style?: React.CSSProperties}> = ({x, y, w, s = 26, lines, o = 1, show, title, h, mono = true, style}) => {
  const lh = s * 1.45, pad = s * 0.6;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 18, background: '#0f1218', border: `2px solid ${rgba(C.slate, 0.4)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', padding: `${pad}px 0`, ...style}}>
      {title ? <div style={{position: 'absolute', left: 18, top: -s * 1.4, ...txt(s * 0.85, 700, C.dim)}}>{title}</div> : null}
      {lines.map((l, i) => {
        const vis = show === undefined ? 1 : clamp01(show - i);
        const hl = l.hl || 0, hc = l.hc || C.gold;
        const ci = l.t.indexOf('//');
        const code = ci >= 0 ? l.t.slice(0, ci) : l.t, com = ci >= 0 ? l.t.slice(ci) : '';
        return (
          <div key={i} style={{position: 'relative', height: lh, display: 'flex', alignItems: 'center', opacity: vis * (l.o ?? 1), background: hl > 0 ? rgba(hc, 0.16 * hl) : undefined}}>
            <div style={{position: 'absolute', left: 0, top: 2, bottom: 2, width: 8, background: l.g ? l.g : 'transparent', borderRadius: 3}} />
            {hl > 0 ? <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 8, background: rgba(hc, hl)}} /> : null}
            <div style={{paddingLeft: s * 1.1, ...txt(s, 500, l.c || C.text, mono), whiteSpace: 'pre', position: 'relative', transform: l.dx ? `translateX(${l.dx}px)` : undefined}}>
              {code}<span style={{color: C.dim}}>{com}</span>
              {l.strike ? <div style={{position: 'absolute', left: s * 1.1, top: '52%', height: 3, width: `${100 * clamp01(l.strike)}%`, background: C.red}} /> : null}
            </div>
          </div>
        );
      })}
    </div>
  );
};
export const codeLineY = (y: number, i: number, s = 26) => y + s * 0.6 + s * 1.45 * (i + 0.5);

// ================================================================ the register row
/** A row of 8 lilac cells numbered 7…0 from the left. bits: fill 0..1 per cell (index 0 = bit 7). lit: extra
    highlight per cell. */
export const RegRow: React.FC<{x: number; y: number; cell?: number; bits: number[]; lit?: number[]; nums?: boolean; c?: string; o?: number; dashed?: boolean; label?: string; labelC?: string; red?: number[]; numS?: number}> =
  ({x, y, cell = 64, bits, lit = [], nums = true, c = C.lilac, o = 1, dashed, label, labelC, red = [], numS = 22}) => (
    <div style={{position: 'absolute', left: x, top: y, opacity: o}}>
      {label ? <div style={{position: 'absolute', right: '100%', marginRight: 22, top: cell / 2 - 20, ...txt(30, 800, labelC || c, true)}}>{label}</div> : null}
      {bits.map((b, i) => (
        <div key={i} style={{position: 'absolute', left: i * cell, top: 0, width: cell - 6, height: cell - 6, boxSizing: 'border-box', borderRadius: 8,
          border: `3px ${dashed ? 'dashed' : 'solid'} ${red[i] ? mix(c, C.red, red[i]) : rgba(c, dashed ? 0.6 : 0.9)}`, background: red[i] ? rgba(C.red, 0.5 * red[i] * b) : rgba(c, 0.08 + 0.72 * b),
          boxShadow: lit[i] ? `0 0 ${18 * lit[i]}px ${rgba(c, 0.8 * lit[i])}` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(cell * 0.42, 800, b > 0.5 ? C.bg : rgba(C.text, dashed ? 0.4 : 0.85), true)}}>
          {b > 0.5 ? '1' : '0'}
        </div>
      ))}
      {nums ? bits.map((_, i) => <div key={'n' + i} style={{position: 'absolute', left: i * cell, top: -numS - 10, width: cell - 6, textAlign: 'center', ...txt(numS, 600, C.dim, true)}}>{7 - i}</div>) : null}
    </div>
  );
/** A bit list for a byte value, index 0 = bit 7. */
export const bitsOf = (v: number) => Array.from({length: 8}, (_, i) => (v >> (7 - i)) & 1);

// ================================================================ cards
/** A rose ISR / handler card (HTML). */
export const Isr: React.FC<{x: number; y: number; w: number; h?: number; t?: React.ReactNode; s?: number; c?: string; o?: number; sub?: React.ReactNode; style?: React.CSSProperties}> = ({x, y, w, h, t, s = 28, c = C.rose, o = 1, sub, style}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${c}`, background: rgba(c, 0.13), padding: '10px 16px', display: 'flex', flexDirection: 'column', justifyContent: 'center', ...style}}>
    <div style={{...txt(s, 700, C.text, true), whiteSpace: 'pre'}}>{t}</div>
    {sub ? <div style={{...txt(s * 0.8, 600, C.dim), marginTop: 4}}>{sub}</div> : null}
  </div>
);
/** A plain placed box with coloured border and centred text. */
export const Bx: React.FC<{x: number; y: number; w: number; h: number; c?: string; s?: number; mono?: boolean; o?: number; fill?: number; dash?: boolean; tc?: string; wt?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, h, c = C.blue, s = 30, mono, o = 1, fill = 0.14, dash, tc, wt = 700, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 14, border: `3px ${dash ? 'dashed' : 'solid'} ${c}`, background: rgba(c, fill), display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', ...txt(s, wt, tc || C.text, mono), whiteSpace: 'pre', lineHeight: 1.2, ...style}}>{children}</div>
);
/** A tick mark ✓ or cross ✗ with its word. */
export const Mark: React.FC<{ok?: boolean; s?: number; children?: React.ReactNode}> = ({ok, s = 32, children}) => (
  <span style={{...txt(s, 800, ok ? C.green : C.red)}}>{ok ? '✓' : '✗'}{children ? <span style={{marginLeft: 10}}>{children}</span> : null}</span>
);
