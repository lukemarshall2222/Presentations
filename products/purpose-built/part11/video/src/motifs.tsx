// Wait for the Tick: this video's recurring elements and its fairground ferris-wheel world.
// The board (chip, TIM2 dial, fox button, feeder, chicken, nest), the register row, the main loop ring,
// the wheel (cars, platform, booth, bulbs, ratchet, levers), a C code card, flat icons and small helpers.
// All positions are in the 1920×1080 frame unless a component says "local".
import React from 'react';
import {interpolateColors} from 'remotion';
import {C, FONT, MONO, rgba, useS, In, CL, interpolate} from './kit';
type K = string | number;

export const LAMP = '#f3e3b5'; // lamp cream: the wheel's bulbs only, "the power is on"
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const mix = (a: string, b: string, t: number) => interpolateColors(clamp01(t), [0, 1], [a, b]);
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

/** Inline mono. */
export const mo = (t: React.ReactNode, c: string = C.text) => <span style={{fontFamily: MONO, color: c, fontSize: '0.92em'}}>{t}</span>;

/** A path that draws itself from 0..1. */
export const Draw: React.FC<{d: string; p: number; c?: string; w?: number; len?: number; dash?: string; o?: number; fill?: string; cap?: 'round' | 'butt'}> = ({d, p, c = C.text, w = 4, len = 3000, dash, o = 1, fill = 'none', cap = 'round'}) => {
  if (p <= 0) return null;
  if (dash) return <path d={d} fill={fill} stroke={c} strokeWidth={w} strokeDasharray={dash} opacity={o * clamp01(p * 3)} strokeLinecap={cap} />;
  return <path d={d} fill={fill} stroke={c} strokeWidth={w} strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - clamp01(p))} opacity={o} strokeLinecap={cap} />;
};

/** Sum of short eased clicks, one per key: a value that only ever moves in whole steps. */
export const useClicks = () => {
  const S = useS();
  return (keys: K[], dur = 8) => keys.reduce((a, k) => a + S.ease(k, dur), 0);
};
/** Evenly spaced click frames from a key: n clicks, every `every` frames. */
export const everyF = (S: ReturnType<typeof useS>, k: K, n: number, every: number) => Array.from({length: n}, (_, i) => S.at(k) + i * every);

/** A red ✗ / green ✓ verdict with a word. */
export const Verdict: React.FC<{ok: boolean; s?: number; children?: React.ReactNode}> = ({ok, s = 34, children}) => (
  <span style={{...txt(s, 800, ok ? C.green : C.red), display: 'inline-flex', alignItems: 'center', gap: 12}}>
    <span style={{fontSize: s * 1.15}}>{ok ? '✓' : '✗'}</span>{children}
  </span>
);

// ---------------------------------------------------------------- icons (SVG groups centred on x,y)
type IconP = {x: number; y: number; s?: number; c?: string; o?: number; r?: number};
export const G: React.FC<IconP & {children: React.ReactNode}> = ({x, y, s = 1, o = 1, r = 0, children}) => <g opacity={o} transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>{children}</g>;
const sw = 4;

/** The flat chicken (the source's own character): about 100 px tall at s = 1, feet at y + 50. */
export const Chicken: React.FC<IconP & {peck?: number}> = ({c = C.text, peck = 0, ...p}) => (
  <G {...p}>
    <path d="M-38,10 C-40,-18 -18,-30 6,-26 C22,-24 30,-12 32,2 C34,22 18,34 -6,34 C-26,34 -36,26 -38,10 Z" fill={rgba(c, 0.16)} stroke={c} strokeWidth={sw} strokeLinejoin="round" />
    <path d="M-38,4 L-54,-14 L-46,8 L-58,0 L-42,18" fill={rgba(c, 0.16)} stroke={c} strokeWidth={3} strokeLinejoin="round" />
    <g transform={`rotate(${peck * 30} 24 -20)`}>
      <circle cx={24} cy={-34} r={15} fill={rgba(c, 0.16)} stroke={c} strokeWidth={sw} />
      <path d="M38,-36 L52,-31 L38,-27 Z" fill={C.gold} stroke={C.gold} strokeWidth={2} strokeLinejoin="round" />
      <path d="M16,-48 Q20,-58 24,-50 Q28,-60 32,-48" fill={C.red} stroke={C.red} strokeWidth={2} />
    </g>
    <path d="M-12,34 L-14,50 M-14,50 L-22,52 M-14,50 L-6,52 M8,34 L8,50 M8,50 L0,52 M8,50 L16,52" stroke={C.gold} strokeWidth={3} strokeLinecap="round" fill="none" />
  </G>
);

/** A flat fox head (no face): ears, cheeks, snout. ~70 px. */
export const Fox: React.FC<IconP> = ({c = C.copper, ...p}) => (
  <G {...p}>
    <path d="M-30,-30 L-18,-6 L18,-6 L30,-30 L34,4 L0,32 L-34,4 Z" fill={rgba(c, 0.3)} stroke={c} strokeWidth={sw} strokeLinejoin="round" />
    <path d="M-16,8 L0,32 L16,8 Z" fill={rgba(C.text, 0.5)} stroke="none" />
  </G>
);

/** A bell (rings when `ring` > 0: sways and sends arcs). */
export const Bell: React.FC<IconP & {ring?: number}> = ({c = C.rose, ring = 0, ...p}) => {
  const sway = Math.sin(ring * Math.PI * 6) * 14 * (ring > 0 && ring < 1 ? 1 : 0);
  return (
    <G {...p}>
      <g transform={`rotate(${sway})`}>
        <path d="M-24,14 C-24,-10 -16,-26 0,-26 C16,-26 24,-10 24,14 L30,20 L-30,20 Z" fill={rgba(c, 0.2)} stroke={c} strokeWidth={sw} strokeLinejoin="round" />
        <circle cx={0} cy={26} r={6} fill={c} />
        <line x1={0} y1={-26} x2={0} y2={-34} stroke={c} strokeWidth={sw} strokeLinecap="round" />
      </g>
      {ring > 0 && ring < 1 ? [1, 2].map(k => <path key={k} d={`M${36 + k * 10},-16 Q${44 + k * 12},0 ${36 + k * 10},16 M${-36 - k * 10},-16 Q${-44 - k * 12},0 ${-36 - k * 10},16`} stroke={c} strokeWidth={3} fill="none" opacity={0.8 - k * 0.25} strokeLinecap="round" />) : null}
    </G>
  );
};

/** A stopwatch, hand at angle a (0..1 of a turn). */
export const Stopwatch: React.FC<IconP & {a?: number}> = ({c = C.gold, a = 0, ...p}) => (
  <G {...p}>
    <circle cx={0} cy={4} r={30} fill={rgba(c, 0.12)} stroke={c} strokeWidth={sw} />
    <rect x={-7} y={-36} width={14} height={8} rx={3} fill={c} />
    <line x1={0} y1={4} x2={Math.sin(a * 2 * Math.PI) * 22} y2={4 - Math.cos(a * 2 * Math.PI) * 22} stroke={c} strokeWidth={4} strokeLinecap="round" />
  </G>
);

/** An hourglass; t = 0 full top, 1 run out. */
export const Hourglass: React.FC<IconP & {t?: number}> = ({c = C.gold, t = 0, ...p}) => (
  <G {...p}>
    <path d="M-20,-30 L20,-30 L4,0 L20,30 L-20,30 L-4,0 Z" fill="none" stroke={c} strokeWidth={sw} strokeLinejoin="round" />
    <path d={`M${-16 * (1 - t)},${-26 + 22 * t} L${16 * (1 - t)},${-26 + 22 * t} L0,-2 Z`} fill={c} opacity={1 - t * 0.9} />
    <path d={`M${-16 * t},${26 - 22 * t} L${16 * t},${26 - 22 * t} L16,26 L-16,26 Z`} fill={c} opacity={t > 0 ? 1 : 0} />
  </G>
);

/** A plain flat stick figure (S4-1 only). */
export const Stick: React.FC<IconP> = ({c = C.slate, ...p}) => (
  <G {...p}>
    <circle cx={0} cy={-58} r={20} fill="none" stroke={c} strokeWidth={5} />
    <path d="M0,-38 L0,20 M-32,-14 L0,-26 L32,-14 M0,20 L-22,62 M0,20 L22,62" stroke={c} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </G>
);

/** A slate chip with copper pins: w × h body centred on x,y. */
export const ChipIc: React.FC<IconP & {w?: number; h?: number; pins?: number; label?: string}> = ({c = C.slate, w = 120, h = 120, pins = 5, label, ...p}) => (
  <G {...p}>
    {Array.from({length: pins}, (_, i) => {
      const t = (i + 0.5) / pins;
      return (
        <g key={i}>
          <line x1={-w / 2 + t * w} y1={-h / 2} x2={-w / 2 + t * w} y2={-h / 2 - 14} stroke={C.copper} strokeWidth={4} />
          <line x1={-w / 2 + t * w} y1={h / 2} x2={-w / 2 + t * w} y2={h / 2 + 14} stroke={C.copper} strokeWidth={4} />
          <line x1={-w / 2} y1={-h / 2 + t * h} x2={-w / 2 - 14} y2={-h / 2 + t * h} stroke={C.copper} strokeWidth={4} />
          <line x1={w / 2} y1={-h / 2 + t * h} x2={w / 2 + 14} y2={-h / 2 + t * h} stroke={C.copper} strokeWidth={4} />
        </g>
      );
    })}
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill={mix(C.bg, c, 0.22)} stroke={c} strokeWidth={sw} />
    {label ? <text x={0} y={10} textAnchor="middle" fill={c} fontFamily={MONO} fontWeight={700} fontSize={26}>{label}</text> : null}
  </G>
);

/** A nest with an egg. */
export const Nest: React.FC<IconP & {egg?: number}> = ({c = C.copper, egg = 1, ...p}) => (
  <G {...p}>
    <ellipse cx={0} cy={-12} rx={18} ry={24} fill={rgba(C.text, 0.85)} stroke={C.text} strokeWidth={3} opacity={egg} />
    <path d="M-46,0 Q0,30 46,0 L40,12 Q0,40 -40,12 Z" fill={rgba(c, 0.35)} stroke={c} strokeWidth={sw} strokeLinejoin="round" />
    <path d="M-38,8 L38,8 M-30,18 L30,16" stroke={c} strokeWidth={2} opacity={0.7} />
  </G>
);

/** A red LED; lit 0..1. */
export const Led: React.FC<IconP & {lit?: number}> = ({lit = 0, ...p}) => (
  <G {...p}>
    {lit > 0 ? <circle cx={0} cy={-6} r={30} fill={rgba(C.red, 0.25 * lit)} /> : null}
    <path d="M-14,10 L-14,-8 A14,14 0 0 1 14,-8 L14,10 Z" fill={mix(rgba(C.red, 0.18), C.red, lit)} stroke={C.red} strokeWidth={3} />
    <line x1={-6} y1={10} x2={-6} y2={26} stroke={C.copper} strokeWidth={3} /><line x1={6} y1={10} x2={6} y2={22} stroke={C.copper} strokeWidth={3} />
  </G>
);

/** An egg icon. */
export const Egg: React.FC<IconP> = ({c = C.text, ...p}) => (
  <G {...p}><ellipse cx={0} cy={0} rx={14} ry={19} fill={rgba(c, 0.85)} stroke={c} strokeWidth={2} /></G>
);

// ---------------------------------------------------------------- the board (recurring 1)
export type BoardP = {
  x: number; y: number; s?: number;
  o?: Partial<Record<'chip' | 'chicken' | 'button' | 'fox' | 'feeder' | 'dial' | 'label' | 'nest' | 'led', number>>;
  dial?: number; rose?: number; roseC?: string; pressed?: number; hatch?: number; grain?: number; led?: number; dimAll?: number;
  children?: React.ReactNode;
};
/** The chicken-feeder board, drawn in local coordinates 0..900 × 0..560 and placed at x,y with scale s.
    Local landmarks: chip body 250..610 × 110..430; dial centre (110, 270); button (770, 150); feeder (770, 330);
    chicken (850, 500); nest (120, 500); LED (230, 490); chip core (430, 270). */
export const Board: React.FC<BoardP> = ({x, y, s = 1, o = {}, dial = 0, rose = 0, roseC = C.rose, pressed = 0, hatch = 0, grain = 0, led = 0, dimAll = 0, children}) => {
  const ov = (k: keyof NonNullable<BoardP['o']>, def = 1) => (o[k] ?? def);
  const dimO = 1 - 0.6 * dimAll;
  const sector = (cx: number, cy: number, r: number, f: number) => {
    if (f <= 0.001) return '';
    if (f >= 0.999) return `M${cx - r},${cy} A${r},${r} 0 1 1 ${cx + r},${cy} A${r},${r} 0 1 1 ${cx - r},${cy} Z`;
    const a = f * 2 * Math.PI;
    const ex = cx + Math.sin(a) * r, ey = cy - Math.cos(a) * r;
    return `M${cx},${cy} L${cx},${cy - r} A${r},${r} 0 ${f > 0.5 ? 1 : 0} 1 ${ex},${ey} Z`;
  };
  const traceDial = 'M180,270 L250,270';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <g opacity={ov('chip') * dimO}>
        {Array.from({length: 7}, (_, i) => {
          const px = 280 + i * 50, py = 140 + i * 43;
          return (
            <g key={i}>
              <line x1={px} y1={110} x2={px} y2={88} stroke={C.copper} strokeWidth={6} />
              <line x1={px} y1={430} x2={px} y2={452} stroke={C.copper} strokeWidth={6} />
              <line x1={250} y1={py} x2={228} y2={py} stroke={C.copper} strokeWidth={6} />
              <line x1={610} y1={py} x2={632} y2={py} stroke={C.copper} strokeWidth={6} />
            </g>
          );
        })}
        <rect x={250} y={110} width={360} height={320} rx={18} fill={mix(C.bg, C.slate, 0.2)} stroke={C.slate} strokeWidth={5} />
        <circle cx={430} cy={200} r={8} fill={rgba(C.slate, 0.6)} />
      </g>
      {/* timer 2's dial on a pin at the left */}
      <g opacity={ov('dial') * dimO}>
        <path d={traceDial} stroke={C.copper} strokeWidth={7} />
        <circle cx={110} cy={270} r={72} fill={rgba(C.gold, 0.08)} stroke={C.gold} strokeWidth={5} />
        <path d={sector(110, 270, 60, dial)} fill={rgba(C.gold, 0.75)} />
        <circle cx={110} cy={270} r={6} fill={C.gold} />
      </g>
      {ov('label') > 0 ? <text x={110} y={384} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={34} opacity={ov('label') * dimO}>TIM2</text> : null}
      {rose > 0 ? <path d={traceDial} stroke={roseC} strokeWidth={9} strokeLinecap="round" opacity={rose} /> : null}
      {/* fox button */}
      <g opacity={ov('button') * dimO}>
        <path d="M632,183 L700,183 L700,150 L730,150" stroke={C.copper} strokeWidth={6} fill="none" />
        <rect x={730} y={118} width={80} height={64} rx={12} fill={mix(C.bg, C.slate, 0.25)} stroke={C.slate} strokeWidth={4} />
        <ellipse cx={770} cy={150 + pressed * 6} rx={26} ry={14} fill={C.rose} opacity={0.9} />
      </g>
      {ov('fox') > 0 ? <g opacity={ov('fox') * dimO}><Fox x={862} y={150} s={0.85} /></g> : null}
      {/* feeder with hatch over the chicken */}
      <g opacity={ov('feeder') * dimO}>
        <path d="M632,355 L720,355" stroke={C.copper} strokeWidth={6} />
        <path d="M720,260 L820,260 L800,380 L740,380 Z" fill={mix(C.bg, C.slate, 0.25)} stroke={C.slate} strokeWidth={4} strokeLinejoin="round" />
        <line x1={740} y1={380} x2={740 + 60 * Math.cos(hatch * 1.3)} y2={380 + 60 * Math.sin(hatch * 1.3)} stroke={C.slate} strokeWidth={6} strokeLinecap="round" />
        {grain > 0 && grain < 1.2 ? Array.from({length: 14}, (_, i) => {
          const r0 = (i * 37) % 11 / 11;
          const t = clamp01(grain * 1.6 - r0 * 0.6);
          if (t <= 0) return null;
          return <circle key={i} cx={752 + ((i * 53) % 36)} cy={392 + t * 120} r={5} fill={C.gold} opacity={grain > 1 ? 1.2 - grain : 1} />;
        }) : null}
        {grain >= 0.6 ? <ellipse cx={772} cy={530} rx={44} ry={8} fill={rgba(C.gold, 0.7)} opacity={clamp01((grain - 0.6) * 3)} /> : null}
      </g>
      {ov('chicken') > 0 ? <g opacity={ov('chicken') * dimO}><Chicken x={862} y={470} s={1.15} /></g> : null}
      {ov('nest', 0) > 0 ? <g opacity={ov('nest', 0) * dimO}><Nest x={120} y={505} /></g> : null}
      {ov('led', 0) > 0 ? <g opacity={ov('led', 0) * dimO}><path d="M290,452 L290,490 L250,490" stroke={C.copper} strokeWidth={5} fill="none" /><Led x={230} y={490} lit={led} /></g> : null}
      {children}
    </g>
  );
};

// ---------------------------------------------------------------- the register row (recurring 2)
/** A row of lilac bit cells numbered from the right (bit 0 first). set: filled bits; vals: text per bit;
    nibble: 0..1 opens gaps every 4 bits; nums: which bit numbers to print under the row. */
export const RegRow: React.FC<{x: number; y: number; bits?: number; cw?: number; ch?: number; set?: number[]; hi?: number[]; vals?: Record<number, string>; nibble?: number; nums?: number[]; label?: React.ReactNode; note?: React.ReactNode; o?: number; hiC?: string; numS?: number}> =
  ({x, y, bits = 32, cw = 40, ch = 54, set = [], hi = [], vals = {}, nibble = 0, nums = [], label, note, o = 1, hiC = C.lilac, numS = 22}) => {
    const gap = 3, ng = 14 * nibble;
    const cx = (b: number) => { const i = bits - 1 - b; return x + i * (cw + gap) + Math.floor(i / 4) * ng; };
    const W = bits * (cw + gap) + Math.floor((bits - 1) / 4) * ng;
    return (
      <g opacity={o}>
        {label ? <text x={x - 20} y={y + ch * 0.66} textAnchor="end" fill={C.lilac} fontFamily={MONO} fontWeight={700} fontSize={30}>{label}</text> : null}
        {Array.from({length: bits}, (_, b) => {
          const on = set.includes(b), h = hi.includes(b);
          return (
            <g key={b}>
              <rect x={cx(b)} y={y} width={cw} height={ch} rx={6} fill={on ? (h ? hiC : rgba(C.lilac, 0.7)) : rgba(C.lilac, 0.07)} stroke={h ? hiC : rgba(C.lilac, 0.55)} strokeWidth={h ? 3.5 : 2} />
              {vals[b] !== undefined ? <text x={cx(b) + cw / 2} y={y + ch * 0.68} textAnchor="middle" fill={on ? C.bg : C.lilac} fontFamily={MONO} fontWeight={700} fontSize={Math.min(30, cw * 0.7)}>{vals[b]}</text> : null}
              {nums.includes(b) ? <text x={cx(b) + cw / 2} y={y + ch + numS + 6} textAnchor="middle" fill={h ? hiC : C.dim} fontFamily={MONO} fontWeight={h ? 700 : 500} fontSize={numS}>{b}</text> : null}
            </g>
          );
        })}
        {note ? <text x={x + W + 22} y={y + ch * 0.66} fill={C.dim} fontFamily={FONT} fontWeight={600} fontSize={26}>{note}</text> : null}
      </g>
    );
  };
/** Left edge of bit b in a RegRow (same arguments). */
export const regX = (x: number, b: number, bits = 32, cw = 40, nibble = 0) => { const i = bits - 1 - b; return x + i * (cw + 3) + Math.floor(i / 4) * 14 * nibble; };

// ---------------------------------------------------------------- the main loop ring (recurring 3)
export type Station = {a: number; t?: React.ReactNode; c?: string; lit?: number; o?: number; lx?: number; ly?: number; w?: number};
/** A blue oval ring with a token going round (ang in turns, 0 = top, clockwise) and check stations on it. */
export const LoopRing: React.FC<{cx: number; cy: number; rx: number; ry?: number; tok?: number; tokO?: number; grey?: number; stations?: Station[]; o?: number; w?: number}> =
  ({cx, cy, rx, ry, tok = 0, tokO = 1, grey = 0, stations = [], o = 1, w = 10}) => {
    const R = ry ?? rx;
    const col = mix(C.blue, C.dim, grey);
    const pt = (a: number) => [cx + Math.sin(a * 2 * Math.PI) * rx, cy - Math.cos(a * 2 * Math.PI) * R];
    const [tx, ty] = pt(tok);
    return (
      <g opacity={o}>
        <ellipse cx={cx} cy={cy} rx={rx} ry={R} fill="none" stroke={col} strokeOpacity={0.85} strokeWidth={w} />
        {stations.map((s, i) => {
          const [sx, sy] = pt(s.a);
          const c = s.c || C.blue;
          return (
            <g key={i} opacity={s.o ?? 1}>
              <circle cx={sx} cy={sy} r={20} fill={mix(C.bg, c, 0.2 + 0.6 * (s.lit || 0))} stroke={c} strokeWidth={4} />
            </g>
          );
        })}
        {tokO > 0 ? <circle cx={tx} cy={ty} r={16} fill={col} stroke={C.text} strokeWidth={3} opacity={tokO} /> : null}
      </g>
    );
  };
export const ringPt = (cx: number, cy: number, rx: number, ry: number, a: number) => [cx + Math.sin(a * 2 * Math.PI) * rx, cy - Math.cos(a * 2 * Math.PI) * ry];

// ---------------------------------------------------------------- the wheel (recurring 4, illustration)
export type CarP = {lab?: React.ReactNode; c?: string; fill?: number; chained?: boolean; tag?: React.ReactNode; tagC?: string; o?: number; icon?: React.ReactNode; ring?: string};
/** The ferris wheel: gold rim and spokes, n slate cars, platform at the bottom, a booth with a lilac counter.
    step: how many cars have passed the platform (whole numbers between clicks); car i is at the platform when
    step ≡ i (mod n). bulbs 0..1 on the rim (lamp cream). */
export const Wheel: React.FC<{cx: number; cy: number; R?: number; n?: number; step?: number; cars?: CarP[]; bulbs?: number; booth?: boolean; counter?: React.ReactNode; boothX?: number; carS?: number; platform?: boolean; o?: number; ratchet?: number; levers?: React.ReactNode[]; leversO?: number; arc?: {from: number; to: number; c?: string; o?: number}; spokesO?: number; numS?: number}> =
  ({cx, cy, R = 260, n = 12, step = 0, cars = [], bulbs = 1, booth = true, counter, boothX, carS, platform = true, o = 1, ratchet = 0, levers = [], leversO = 1, arc, spokesO = 1, numS}) => {
    const cs = carS ?? R / 260;
    const ang = (i: number) => Math.PI / 2 + ((i - step) * 2 * Math.PI) / n; // π/2 = bottom
    const pos = (i: number) => [cx + Math.cos(ang(i)) * R, cy + Math.sin(ang(i)) * R];
    const bx = boothX ?? cx + R * 0.62;
    const by = cy + R + 40 * cs;
    return (
      <g opacity={o}>
        {/* legs */}
        <path d={`M${cx},${cy} L${cx - R * 0.55},${cy + R + 60 * cs} M${cx},${cy} L${cx + R * 0.55},${cy + R + 60 * cs}`} stroke={C.slate} strokeWidth={8 * cs} strokeLinecap="round" opacity={0.7} />
        {Array.from({length: n}, (_, i) => {
          const a = Math.PI / 2 + ((i - step) * 2 * Math.PI) / n;
          return <line key={i} x1={cx} y1={cy} x2={cx + Math.cos(a) * R} y2={cy + Math.sin(a) * R} stroke={rgba(C.gold, 0.6)} strokeWidth={3.5 * cs} opacity={spokesO} />;
        })}
        <circle cx={cx} cy={cy} r={R} fill="none" stroke={C.gold} strokeWidth={7 * cs} />
        <circle cx={cx} cy={cy} r={R * 0.86} fill="none" stroke={rgba(C.gold, 0.45)} strokeWidth={3 * cs} />
        {arc && arc.to > arc.from ? (() => {
          // shade the run of cars from..to (car indices, through the platform)
          const pts: React.ReactNode[] = [];
          for (let k = arc.from; k <= arc.to; k++) {
            const [px, py] = pos(k);
            pts.push(<circle key={k} cx={px} cy={py + 30 * cs} r={34 * cs} fill={rgba(arc.c || C.gold, 0.32)} opacity={arc.o ?? 1} />);
          }
          return pts;
        })() : null}
        {/* bulbs between the cars */}
        {Array.from({length: n * 2}, (_, i) => {
          const a = Math.PI / 2 + ((i / 2 + 0.25 - step) * 2 * Math.PI) / n;
          return <circle key={i} cx={cx + Math.cos(a) * R} cy={cy + Math.sin(a) * R} r={6 * cs} fill={mix('#3a3a36', LAMP, bulbs)} stroke={bulbs > 0.5 ? rgba(LAMP, 0.5) : 'none'} strokeWidth={4 * cs} />;
        })}
        {ratchet > 0 ? (
          <g opacity={ratchet}>
            {Array.from({length: n}, (_, i) => {
              const a = ((i - step) * 2 * Math.PI) / n;
              const r1 = 30 * cs, r2 = 46 * cs;
              return <path key={i} d={`M${cx + Math.cos(a) * r1},${cy + Math.sin(a) * r1} L${cx + Math.cos(a + 0.35) * r2},${cy + Math.sin(a + 0.35) * r2} L${cx + Math.cos(a + 2 * Math.PI / n) * r1},${cy + Math.sin(a + 2 * Math.PI / n) * r1}`} fill={rgba(C.gold, 0.35)} stroke={C.gold} strokeWidth={3} strokeLinejoin="round" />;
            })}
            <path d={`M${cx + 80 * cs},${cy - 60 * cs} L${cx + 40 * cs},${cy - 30 * cs}`} stroke={C.gold} strokeWidth={6 * cs} strokeLinecap="round" />
            <circle cx={cx + 80 * cs} cy={cy - 60 * cs} r={7 * cs} fill={C.gold} />
          </g>
        ) : null}
        <circle cx={cx} cy={cy} r={18 * cs} fill={C.bg} stroke={C.gold} strokeWidth={5 * cs} />
        {/* cars hang below their rim point */}
        {Array.from({length: n}, (_, i) => {
          const [px, py] = pos(i);
          const car = cars[i] || {};
          const col = car.c || C.slate;
          const w = 64 * cs, h = 46 * cs;
          return (
            <g key={i} opacity={car.o ?? 1}>
              <line x1={px} y1={py} x2={px} y2={py + 12 * cs} stroke={C.slate} strokeWidth={3 * cs} />
              <rect x={px - w / 2} y={py + 12 * cs} width={w} height={h} rx={10 * cs} fill={mix(C.bg, col, car.fill ?? 0.22)} stroke={car.ring || col} strokeWidth={(car.ring ? 5 : 3.5) * cs} />
              {car.lab !== undefined ? <text x={px} y={py + 12 * cs + h * 0.68} textAnchor="middle" fill={(car.fill ?? 0) > 0.6 ? C.bg : C.text} fontFamily={MONO} fontWeight={700} fontSize={numS ?? 20 * cs}>{car.lab}</text> : null}
              {car.icon ? <g transform={`translate(${px},${py + 12 * cs + h / 2})`}>{car.icon}</g> : null}
              {car.chained ? <path d={`M${px - w / 2 - 4},${py + 14 * cs} L${px + w / 2 + 4},${py + 12 * cs + h} M${px + w / 2 + 4},${py + 14 * cs} L${px - w / 2 - 4},${py + 12 * cs + h}`} stroke={C.dim} strokeWidth={4 * cs} strokeDasharray={`${6 * cs} ${4 * cs}`} /> : null}
              {car.tag ? <g><line x1={px} y1={py + 12 * cs + h} x2={px} y2={py + 12 * cs + h + 16 * cs} stroke={car.tagC || C.blue} strokeWidth={3} /><rect x={px - 18 * cs} y={py + 12 * cs + h + 16 * cs} width={36 * cs} height={22 * cs} rx={4} fill={car.tagC || C.blue} /></g> : null}
            </g>
          );
        })}
        {platform ? <rect x={cx - 80 * cs} y={cy + R + 64 * cs} width={160 * cs} height={14 * cs} rx={4} fill={C.slate} /> : null}
        {booth ? (
          <g>
            <rect x={bx} y={by} width={150 * cs} height={110 * cs} rx={10 * cs} fill={mix(C.bg, C.slate, 0.25)} stroke={C.slate} strokeWidth={4 * cs} />
            <path d={`M${bx - 10 * cs},${by} L${bx + 75 * cs},${by - 34 * cs} L${bx + 160 * cs},${by} Z`} fill={mix(C.bg, C.slate, 0.35)} stroke={C.slate} strokeWidth={4 * cs} strokeLinejoin="round" />
            <rect x={bx + 14 * cs} y={by + 18 * cs} width={122 * cs} height={42 * cs} rx={6 * cs} fill="#0d0f14" stroke={C.lilac} strokeWidth={3 * cs} />
            {counter !== undefined ? <text x={bx + 75 * cs} y={by + 50 * cs} textAnchor="middle" fill={C.lilac} fontFamily={MONO} fontWeight={700} fontSize={28 * cs}>{counter}</text> : null}
            {levers.map((_, k) => <g key={k} opacity={leversO}><line x1={bx + (34 + k * 42) * cs} y1={by + 104 * cs} x2={bx + (34 + k * 42) * cs} y2={by + 72 * cs} stroke={C.teal} strokeWidth={6 * cs} strokeLinecap="round" /><circle cx={bx + (34 + k * 42) * cs} cy={by + 70 * cs} r={8 * cs} fill={C.teal} /></g>)}
          </g>
        ) : null}
      </g>
    );
  };
/** Where car i hangs (centre of its body) for the same wheel arguments. */
export const carPos = (cx: number, cy: number, R: number, n: number, step: number, i: number, cs = R / 260) => {
  const a = Math.PI / 2 + ((i - step) * 2 * Math.PI) / n;
  return [cx + Math.cos(a) * R, cy + Math.sin(a) * R + 12 * cs + 23 * cs];
};
/** The booth's counter display centre. */
export const boothPos = (cx: number, cy: number, R: number, boothX?: number, cs = R / 260) => [(boothX ?? cx + R * 0.62) + 75 * cs, cy + R + 40 * cs + 39 * cs];

// ---------------------------------------------------------------- code card
export type Seg = string | {s: string; c?: string; u?: K; uc?: string; hl?: K; hlOut?: K; hc?: string; strike?: K; b?: boolean};
export type CL_ = {t: Seg[] | string; at?: K; type?: number; c?: string; hl?: K; hlOut?: K; hc?: string; o?: number; out?: K; dim?: number};
/** A C code card with a role gutter. Lines arrive (typed over `type` frames) on their keys; a line can
    highlight (hl … hlOut), and segments can underline (u), highlight or strike on their own keys. */
export const Code: React.FC<{x: number; y: number; w: number; lines: CL_[]; s?: number; gutter?: string; at?: K; title?: React.ReactNode; pad?: number; o?: number; lh?: number; from?: any; out?: K}> =
  ({x, y, w, lines, s = 28, gutter = C.blue, at = 0, title, pad = 22, o = 1, lh = 1.5, from = 'up', out}) => {
    const S = useS();
    return (
      <In at={at} x={x} y={y} w={w} from={from} out={out}>
        <div style={{boxSizing: 'border-box', width: '100%', borderRadius: 16, background: '#0f1218', border: `2px solid ${rgba(C.line, 1)}`, borderLeft: `8px solid ${gutter}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', padding: `${pad * 0.7}px ${pad}px`, opacity: o}}>
          {title ? <div style={{...txt(s * 0.8, 700, C.dim), marginBottom: 8}}>{title}</div> : null}
          {lines.map((ln, i) => {
            const vis = ln.at === undefined || S.on(ln.at);
            const segs: Seg[] = typeof ln.t === 'string' ? [ln.t] : ln.t;
            const total = segs.reduce((a: number, g) => a + (typeof g === 'string' ? g.length : g.s.length), 0);
            const tp = ln.at === undefined ? 1 : S.lin(ln.at, ln.type ?? Math.min(24, Math.max(8, total * 0.6)));
            let left = Math.round(total * tp);
            const hlOn = ln.hl !== undefined && S.on(ln.hl) && !(ln.hlOut !== undefined && S.on(ln.hlOut));
            const hp = hlOn ? S.lin(ln.hl!, 8) : 0;
            const lo = ln.out !== undefined ? 1 - S.lin(ln.out, 8) : 1;
            return (
              <div key={i} style={{fontFamily: MONO, fontSize: s, lineHeight: lh, whiteSpace: 'pre', color: ln.c || C.text, minHeight: s * lh, opacity: (vis ? 1 : 0) * (ln.o ?? 1) * lo * (1 - (ln.dim ?? 0) * 0.6), background: hp ? rgba(ln.hc || C.gold, 0.16 * hp) : undefined, boxShadow: hp ? `inset 4px 0 0 ${rgba(ln.hc || C.gold, hp)}` : undefined, borderRadius: 6, margin: '0 -10px', padding: '0 10px'}}>
                {segs.map((g, k) => {
                  const str = typeof g === 'string' ? g : g.s;
                  const shown = str.slice(0, Math.max(0, left));
                  left -= str.length;
                  if (typeof g === 'string') {
                    const ci = shown.indexOf('//');
                    return ci >= 0 ? <span key={k}>{shown.slice(0, ci)}<span style={{color: C.dim}}>{shown.slice(ci)}</span></span> : <span key={k}>{shown}</span>;
                  }
                  const u = g.u !== undefined && S.on(g.u) ? S.ease(g.u, 10) : 0;
                  const h = g.hl !== undefined && S.on(g.hl) && !(g.hlOut !== undefined && S.on(g.hlOut)) ? S.lin(g.hl, 8) : 0;
                  const st = g.strike !== undefined && S.on(g.strike) ? S.ease(g.strike, 10) : 0;
                  return (
                    <span key={k} style={{position: 'relative', color: g.c || (ln.c || C.text), fontWeight: g.b ? 700 : undefined, background: h ? rgba(g.hc || C.gold, 0.28 * h) : undefined, borderRadius: 4}}>
                      {shown}
                      {u > 0 ? <span style={{position: 'absolute', left: 0, bottom: 2, height: 4, width: `${u * 100}%`, background: g.uc || C.gold, borderRadius: 2}} /> : null}
                      {st > 0 ? <span style={{position: 'absolute', left: -2, top: '52%', height: 4, width: `calc(${st * 100}% + 4px)`, background: C.red, borderRadius: 2}} /> : null}
                    </span>
                  );
                })}
              </div>
            );
          })}
        </div>
      </In>
    );
  };

/** A grey correction / side-note tag. */
export const Note: React.FC<{at: K; x: number; y: number; s?: number; w?: number; children?: React.ReactNode; c?: string; out?: K}> = ({at, x, y, s = 26, w, children, c = C.dim, out}) => (
  <In at={at} x={x} y={y} w={w} from="fade" out={out}>
    <span style={{display: 'inline-block', ...txt(s, 600, c), whiteSpace: w ? 'normal' : 'nowrap', border: `2px solid ${rgba(c, 0.5)}`, background: rgba(C.bg, 0.85), borderRadius: 10, padding: '4px 12px'}}>{children}</span>
  </In>
);

/** A newspaper (flat): w × h centred. */
export const Paper: React.FC<IconP & {w?: number; h?: number; fillC?: string}> = ({c = C.gold, w = 64, h = 46, fillC, ...p}) => (
  <G {...p}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={4} fill={fillC || c} stroke={mix(fillC || c, '#000', 0.35)} strokeWidth={2} />
    <rect x={-w / 2 + 7} y={-h / 2 + 7} width={w * 0.5} height={6} rx={2} fill={rgba('#000', 0.45)} />
    {[0, 1, 2].map(k => <rect key={k} x={-w / 2 + 7} y={-h / 2 + 18 + k * 8} width={w - 14} height={3} rx={1} fill={rgba('#000', 0.3)} />)}
  </G>
);
