// Draw It Four Ways: this video's recorded elements (the board, the box set in its four views, the owner
// flag, the five-line staff) and its orchestra-and-score world (music stand, chair, podium, double barline,
// stave). Flat outlines in the series palette; no new colours. Positions are in the 1920×1080 frame unless a
// component says "local" (then it is drawn inside a <Place>, which scales a local layout into the frame).
import React from 'react';
import {interpolateColors} from 'remotion';
import {C, FONT, MONO, rgba, useS, In, CL, interpolate} from './kit';
type K = string | number;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const mix = (a: string, b: string, t: number) => interpolateColors(clamp01(t), [0, 1], [a, b]);
export {CL, interpolate};

/** Inline text style. */
export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.22, whiteSpace: 'nowrap'});

/** A placed text label that springs in on a key. */
export const Lb: React.FC<{at?: K; d?: number; x: number; y: number; w?: number; s?: number; c?: string; wt?: number; center?: boolean; right?: boolean; from?: any; out?: K; dim?: K; it?: boolean; wrap?: boolean; mono?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({at = 0, d = 0, x, y, w, s = 30, c = C.text, wt = 700, center, right, from = 'up', out, dim, it, wrap, mono, style, children}) => (
    <In at={at} d={d} x={x} y={y} w={w} from={from} out={out} dim={dim}>
      <div style={{...txt(s, wt, c, mono), whiteSpace: wrap ? 'normal' : 'nowrap', textAlign: center ? 'center' : right ? 'right' : 'left', fontStyle: it ? 'italic' : 'normal', ...style}}>{children}</div>
    </In>
  );

/** A rounded tag as a plain inline element. */
export const Pill: React.FC<{c?: string; s?: number; solid?: boolean; mono?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> = ({c = C.teal, s = 28, solid, mono, style, children}) => (
  <span style={{display: 'inline-block', padding: `${s * 0.22}px ${s * 0.55}px`, borderRadius: 12, ...txt(s, 700, solid ? C.bg : c, mono), background: solid ? c : rgba(c, 0.13), border: `2.5px solid ${rgba(c, 0.75)}`, ...style}}>{children}</span>
);

/** A path that draws itself from 0..1. */
export const Draw: React.FC<{d: string; p: number; c?: string; w?: number; len?: number; dash?: string; o?: number; fill?: string; cap?: 'round' | 'butt'; join?: 'round' | 'miter'}> = ({d, p, c = C.text, w = 4, len = 3000, dash, o = 1, fill = 'none', cap = 'round', join = 'round'}) => {
  if (p <= 0) return null;
  if (dash) return <path d={d} fill={fill} stroke={c} strokeWidth={w} strokeDasharray={dash} opacity={o * clamp01(p * 3)} strokeLinecap={cap} strokeLinejoin={join} />;
  return <path d={d} fill={fill} stroke={c} strokeWidth={w} strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - clamp01(p))} opacity={o} strokeLinecap={cap} strokeLinejoin={join} />;
};

/** Scales a local layout into the frame. */
export const Place: React.FC<{x: number; y: number; s?: number; o?: number; w?: number; h?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, s = 1, o = 1, w = 1920, h = 1080, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `scale(${s})`, transformOrigin: '0 0', opacity: o, ...style}}>{children}</div>
);
/** A local SVG layer (inside a Place). */
export const LSvg: React.FC<{w?: number; h?: number; children?: React.ReactNode; style?: React.CSSProperties}> = ({w = 1920, h = 1080, children, style}) => (
  <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', ...style}}>{children}</svg>
);

/** A point a fraction t along a polyline. */
export const polyAt = (pts: number[][], t: number): [number, number] => {
  const seg: number[] = [];
  let L = 0;
  for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L += l; }
  let r = clamp01(t) * L;
  for (let i = 0; i < seg.length; i++) {
    if (r <= seg[i] || i === seg.length - 1) { const k = seg[i] ? r / seg[i] : 0; return [lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)]; }
    r -= seg[i];
  }
  return [pts[0][0], pts[0][1]];
};
export const polyLen = (pts: number[][]) => { let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return L; };
export const polyD = (pts: number[][]) => pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]},${p[1]}`).join(' ');

/** A 0..1 window: ramps up over [a, b], holds, ramps down over [c, d] (scene frames). */
export const win = (f: number, a: number, b: number, c: number, d: number) => f < a || f > d ? 0 : f < b ? (f - a) / Math.max(1, b - a) : f <= c ? 1 : 1 - (f - c) / Math.max(1, d - c);

// ---------------------------------------------------------------- the box set
export type BxP = {x: number; y: number; w: number; h?: number; c?: string; at?: K; d?: number; out?: K; s?: number; o?: number; lit?: number; ring?: string; dash?: boolean; flat?: boolean; mono?: boolean; from?: 'pop' | 'up' | 'down' | 'fade' | 'left' | 'right'; style?: React.CSSProperties; sub?: React.ReactNode; subS?: number; rot?: number; children?: React.ReactNode};
/** One box of the box set: role colour, centred label, optional glow (lit) and ring. */
export const Bx: React.FC<BxP> = ({x, y, w, h = 76, c = C.blue, at, d = 0, out, s = 30, o = 1, lit = 0, ring, dash, flat, mono, from = 'pop', style, sub, subS = 24, rot = 0, children}) => {
  const S = useS();
  if (at !== undefined && !S.on(at, d)) return null;
  const a = at === undefined ? 1 : S.sp(at, d);
  const oo = out === undefined ? 1 : 1 - S.lin(out, 10);
  if (oo <= 0) return null;
  const off = (1 - a) * 30;
  const tr = from === 'pop' ? `scale(${0.75 + 0.25 * a})` : from === 'up' ? `translateY(${off}px)` : from === 'down' ? `translateY(${-off}px)` : from === 'left' ? `translateX(${-off}px)` : from === 'right' ? `translateX(${off}px)` : '';
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', borderRadius: 14, opacity: Math.min(1, a * 1.6) * oo * o,
      transform: `${tr} rotate(${rot}deg)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '4px 10px',
      background: flat ? rgba(c, 0.07) : `linear-gradient(180deg, ${rgba(c, 0.3 + 0.2 * lit)}, ${rgba(c, 0.13 + 0.15 * lit)}), ${C.bg}`,
      border: `${3 + 1.5 * lit}px ${dash ? 'dashed' : 'solid'} ${rgba(c, 0.9)}`,
      boxShadow: `${lit > 0 ? `0 0 ${34 * lit}px ${rgba(c, 0.75 * lit)}, ` : ''}0 10px 26px rgba(0,0,0,0.35)`,
      outline: ring ? `4px solid ${ring}` : undefined, outlineOffset: 6, ...style}}>
      <div style={{fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: 700, color: C.text, lineHeight: 1.1}}>{children}</div>
      {sub ? <div style={{...txt(subS, 500, C.dim), whiteSpace: 'normal', marginTop: 4, lineHeight: 1.15}}>{sub}</div> : null}
    </div>
  );
};

/** Flat slate chip silhouette with copper pins (SVG, centred on x, y). */
export const ChipIcon: React.FC<{x: number; y: number; w?: number; h?: number; c?: string; o?: number; pins?: number; dash?: boolean; fill?: number}> = ({x, y, w = 140, h = 90, c = C.slate, o = 1, pins = 4, dash, fill = 0.16}) => (
  <g opacity={o}>
    {Array.from({length: pins}, (_, i) => {
      const px = x - w / 2 + (w / (pins + 1)) * (i + 1);
      return <g key={i}><line x1={px} y1={y - h / 2 - 14} x2={px} y2={y - h / 2} stroke={dash ? C.slate : C.copper} strokeWidth={5} /><line x1={px} y1={y + h / 2} x2={px} y2={y + h / 2 + 14} stroke={dash ? C.slate : C.copper} strokeWidth={5} /></g>;
    })}
    <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={10} fill={rgba(c, fill)} stroke={c} strokeWidth={4} strokeDasharray={dash ? '12 9' : undefined} />
    <circle cx={x - w / 2 + 14} cy={y - h / 2 + 14} r={5} fill={c} opacity={0.7} />
  </g>
);

/** Plain flat figure, no face (SVG, feet at x, y). */
export const Figure: React.FC<{x: number; y: number; s?: number; c?: string; o?: number}> = ({x, y, s = 1, c = C.slate, o = 1}) => (
  <g opacity={o} transform={`translate(${x},${y}) scale(${s})`}>
    <circle cx={0} cy={-112} r={20} fill={rgba(c, 0.25)} stroke={c} strokeWidth={4} />
    <path d="M-30,0 L-24,-62 Q-22,-84 0,-86 Q22,-84 24,-62 L30,0 Z" fill={rgba(c, 0.18)} stroke={c} strokeWidth={4} strokeLinejoin="round" />
  </g>
);

/** The small device with a screen (SVG, centred). */
export const Device: React.FC<{x: number; y: number; s?: number; o?: number; pic?: number; line?: number}> = ({x, y, s = 1, o = 1, pic = 0, line = 0}) => (
  <g opacity={o} transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-120} y={-150} width={240} height={300} rx={28} fill={rgba(C.slate, 0.16)} stroke={C.slate} strokeWidth={5} />
    <rect x={-92} y={-120} width={184} height={150} rx={10} fill={rgba(C.bg, 0.9)} stroke={C.slate} strokeWidth={3} />
    <g opacity={pic}>
      <rect x={-72} y={-104} width={144} height={80} rx={6} fill={rgba(C.blue, 0.22)} stroke={C.blue} strokeWidth={3} />
      <path d="M-66,-30 L-30,-70 L-6,-46 L18,-80 L66,-30 Z" fill={rgba(C.blue, 0.55)} />
      <circle cx={42} cy={-86} r={9} fill={C.gold} />
    </g>
    <rect x={-72} y={-10} width={144 * line} height={14} rx={7} fill={C.text} opacity={0.85} />
    <circle cx={-40} cy={95} r={18} fill="none" stroke={C.slate} strokeWidth={4} />
    <circle cx={40} cy={95} r={18} fill="none" stroke={C.slate} strokeWidth={4} />
  </g>
);

/** A source-file icon with grey code lines (HTML, placed). */
export const FileIcon: React.FC<{x: number; y: number; w?: number; h?: number; seed: number; tint?: string; ta?: number; o?: number}> = ({x, y, w = 150, h = 180, seed, tint = C.rose, ta = 0, o = 1}) => {
  const lens = [0.8, 0.55, 0.7, 0.4, 0.75, 0.6, 0.5].map((v, i) => clamp01(v + (((seed * 7 + i * 13) % 10) - 5) / 30));
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
      <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <path d={`M4,4 L${w - 34},4 L${w - 4},34 L${w - 4},${h - 4} L4,${h - 4} Z`} fill={mix(rgba(C.slate, 0.1), rgba(tint, 0.3), ta)} stroke={mix(C.line, tint, ta)} strokeWidth={3} strokeLinejoin="round" />
        <path d={`M${w - 34},4 L${w - 34},34 L${w - 4},34`} fill="none" stroke={mix(C.line, tint, ta)} strokeWidth={3} />
        {lens.map((l, i) => <rect key={i} x={18 + (i % 3 === 1 ? 14 : 0)} y={44 + i * 18} width={(w - 50) * l} height={7} rx={3.5} fill={rgba(C.dim, 0.45)} />)}
      </svg>
    </div>
  );
};

// ---------------------------------------------------------------- the five-line staff (recurring 4)
export const CALLS = ['open', 'close', 'read', 'write', 'ioctl'];
/** Five thin teal lines, one call per line from the bottom. names: how many are named (0..5) or an array of keys. */
export const Staff: React.FC<{x: number; y: number; w: number; gap?: number; p?: number; names?: number; lit?: number[]; litC?: string; s?: number; o?: number; labelLeft?: boolean; c?: string}> = ({x, y, w, gap = 22, p = 1, names = 0, lit = [], litC = C.gold, s = 24, o = 1, labelLeft = true, c = C.teal}) => (
  <g opacity={o}>
    {[0, 1, 2, 3, 4].map(i => {
      const yy = y - i * gap;
      const pp = clamp01(p * 5 - i * 0.6);
      const L = lit[i] ?? 0;
      return (
        <g key={i}>
          <line x1={x} y1={yy} x2={x + w * pp} y2={yy} stroke={mix(c, litC, L)} strokeWidth={3 + 2 * L} strokeLinecap="round" />
          {i < names ? <text x={labelLeft ? x - 12 : x + w + 12} y={yy + s * 0.34} textAnchor={labelLeft ? 'end' : 'start'} fill={mix(C.teal, litC, L)} fontFamily={MONO} fontWeight={700} fontSize={s}>{CALLS[i]}</text> : null}
        </g>
      );
    })}
  </g>
);

// ---------------------------------------------------------------- the owner flag (recurring 3)
/** A small teal flag on a pole (HTML; the pole foot sits at x, y). */
export const Flag: React.FC<{x: number; y: number; at?: K; d?: number; c?: string; s?: number; out?: K; children?: React.ReactNode}> = ({x, y, at = 0, d = 0, c = C.teal, s = 26, out, children}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.sp(at, d);
  const o = out === undefined ? 1 : 1 - S.lin(out, 10);
  return (
    <div style={{position: 'absolute', left: x, top: y - 96, height: 96, opacity: o * Math.min(1, p * 1.5), transformOrigin: '0 100%', transform: `scaleY(${0.3 + 0.7 * p})`}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 5, height: 96, background: C.slate, borderRadius: 3}} />
      <div style={{position: 'absolute', left: 5, top: 2, padding: '6px 14px 6px 12px', background: rgba(c, 0.2), border: `3px solid ${c}`, borderLeft: 'none', borderRadius: '0 10px 10px 0', ...txt(s, 700, C.text)}}>{children}</div>
    </div>
  );
};

// ---------------------------------------------------------------- orchestra props (SVG, flat slate outlines)
/** A music stand with a part on its desk; desk top-centre at x, y. */
export const Stand: React.FC<{x: number; y: number; w?: number; edge?: string; o?: number}> = ({x, y, w = 300, edge = C.slate, o = 1}) => (
  <g opacity={o}>
    <path d={`M${x - w / 2},${y} L${x + w / 2},${y} L${x + w / 2 - 14},${y + 220} L${x - w / 2 + 14},${y + 220} Z`} fill={rgba(C.slate, 0.1)} stroke={edge} strokeWidth={5} strokeLinejoin="round" />
    <line x1={x - w / 2 + 8} y1={y + 224} x2={x + w / 2 - 8} y2={y + 224} stroke={edge} strokeWidth={8} strokeLinecap="round" />
    <line x1={x} y1={y + 228} x2={x} y2={y + 470} stroke={C.slate} strokeWidth={6} />
    <path d={`M${x - 80},${y + 520} L${x},${y + 470} L${x + 80},${y + 520}`} fill="none" stroke={C.slate} strokeWidth={6} strokeLinejoin="round" />
  </g>
);
/** A chair, side view; seat front-centre at x, y. */
export const Chair: React.FC<{x: number; y: number; s?: number; o?: number; c?: string}> = ({x, y, s = 1, o = 1, c = C.slate}) => (
  <g opacity={o} transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-70,0 L70,0" stroke={c} strokeWidth={8} strokeLinecap="round" />
    <path d="M60,0 L66,-150" stroke={c} strokeWidth={7} strokeLinecap="round" />
    <path d="M-60,0 L-66,110 M54,0 L60,110" stroke={c} strokeWidth={6} strokeLinecap="round" />
  </g>
);
/** A double barline from y1 to y2 at x, with an optional gap (centred at gy, height gh). */
export const Barline: React.FC<{x: number; y1: number; y2: number; p?: number; gy?: number; gh?: number; c?: string}> = ({x, y1, y2, p = 1, gy = 0, gh = 0, c = C.dim}) => {
  const yb = y1 + (y2 - y1) * clamp01(p);
  const seg = (xx: number, w: number) => gh > 0 ? (
    <g>
      <line x1={xx} y1={y1} x2={xx} y2={Math.min(yb, gy - gh / 2)} stroke={c} strokeWidth={w} />
      {yb > gy + gh / 2 ? <line x1={xx} y1={gy + gh / 2} x2={xx} y2={yb} stroke={c} strokeWidth={w} /> : null}
    </g>
  ) : <line x1={xx} y1={y1} x2={xx} y2={yb} stroke={c} strokeWidth={w} />;
  return <g>{seg(x - 10, 4)}{seg(x + 8, 12)}</g>;
};
/** A treble-clef-free stave: five hairlines. */
export const Stave: React.FC<{x: number; y: number; w: number; gap?: number; o?: number; c?: string}> = ({x, y, w, gap = 40, o = 1, c = C.line}) => (
  <g opacity={o}>{[0, 1, 2, 3, 4].map(i => <line key={i} x1={x} y1={y + i * gap} x2={x + w} y2={y + i * gap} stroke={c} strokeWidth={3} />)}</g>
);
/** A filled note head with a stem. */
export const Note: React.FC<{x: number; y: number; c?: string; o?: number; r?: number; up?: boolean}> = ({x, y, c = C.blue, o = 1, r = 13, up = true}) => (
  <g opacity={o}>
    <ellipse cx={x} cy={y} rx={r * 1.25} ry={r} fill={c} transform={`rotate(-20 ${x} ${y})`} />
    <line x1={up ? x + r * 1.1 : x - r * 1.1} y1={y} x2={up ? x + r * 1.1 : x - r * 1.1} y2={up ? y - r * 5 : y + r * 5} stroke={c} strokeWidth={3.5} />
  </g>
);
/** A rest sign (quarter-rest zigzag). */
export const Rest: React.FC<{x: number; y: number; c?: string; o?: number}> = ({x, y, c = C.text, o = 1}) => (
  <path opacity={o} d={`M${x - 6},${y - 30} L${x + 8},${y - 14} L${x - 6},${y} L${x + 8},${y + 14} Q${x - 10},${y + 8} ${x + 2},${y + 28}`} fill="none" stroke={c} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
);

// ---------------------------------------------------------------- the organigram (local, 1300 × 780)
type ON = {x: number; y: number; w: number; h: number; t: string; c: string};
export const ORG: Record<string, ON> = {
  main: {x: 600, y: 0, w: 200, h: 70, t: 'Main', c: C.blue},
  display: {x: 418, y: 130, w: 200, h: 70, t: 'Display', c: C.blue},
  sensor: {x: 760, y: 130, w: 180, h: 70, t: 'Sensor', c: C.blue},
  logging: {x: 1010, y: 130, w: 190, h: 70, t: 'Logging', c: C.blue},
  rendering: {x: 418, y: 260, w: 200, h: 70, t: 'Rendering', c: C.blue},
  sensorK: {x: 790, y: 262, w: 120, h: 60, t: '…', c: C.blue},
  loggingK: {x: 950, y: 262, w: 110, h: 60, t: '…', c: C.blue},
  psn: {x: 1086, y: 250, w: 190, h: 84, t: 'Print serial number', c: C.blue},
  text: {x: 0, y: 400, w: 196, h: 84, t: 'Text and fonts', c: C.blue},
  images: {x: 210, y: 400, w: 196, h: 84, t: 'Images', c: C.blue},
  gen: {x: 420, y: 400, w: 196, h: 84, t: 'Generated graphics', c: C.blue},
  lcd: {x: 630, y: 400, w: 196, h: 84, t: 'LCD', c: C.blue},
  back: {x: 840, y: 400, w: 196, h: 84, t: 'Backlight', c: C.blue},
  flash: {x: 93, y: 560, w: 220, h: 70, t: 'Flash', c: C.teal},
  par: {x: 630, y: 560, w: 196, h: 84, t: 'Parallel interface', c: C.teal},
  pwm: {x: 840, y: 560, w: 196, h: 70, t: 'PWM out', c: C.teal},
  spi: {x: 93, y: 700, w: 220, h: 64, t: 'SPI', c: C.teal},
};
const bc = (n: ON) => [n.x + n.w / 2, n.y + n.h];
const tc = (n: ON) => [n.x + n.w / 2, n.y];
const tree = (a: string, b: string) => {
  const A = ORG[a], B = ORG[b];
  const [x1, y1] = bc(A), [x2, y2] = tc(B);
  const my = (y1 + y2) / 2;
  return x1 === x2 ? [[x1, y1], [x2, y2]] : [[x1, y1], [x1, my], [x2, my], [x2, y2]];
};
/** Edge polylines (local), parent first. */
export const ORG_E: Record<string, number[][]> = {
  'main-display': tree('main', 'display'), 'main-sensor': tree('main', 'sensor'), 'main-logging': tree('main', 'logging'),
  'display-rendering': tree('display', 'rendering'), 'sensor-sensorK': tree('sensor', 'sensorK'), 'logging-loggingK': tree('logging', 'loggingK'), 'logging-psn': tree('logging', 'psn'),
  'rendering-text': tree('rendering', 'text'), 'rendering-images': tree('rendering', 'images'), 'rendering-gen': tree('rendering', 'gen'), 'rendering-lcd': tree('rendering', 'lcd'), 'rendering-back': tree('rendering', 'back'),
  'text-flash': [[98, 484], [98, 522], [163, 522], [163, 560]],
  'images-flash': [[308, 484], [308, 522], [243, 522], [243, 560]],
  'flash-spi1': [[163, 630], [163, 700]], 'flash-spi2': [[243, 630], [243, 700]], 'flash-spi3': [[203, 630], [203, 700]],
  'lcd-par': tree('lcd', 'par'), 'back-pwm': tree('back', 'pwm'),
  'psn-flash': [[1181, 334], [1181, 674], [360, 674], [360, 595], [313, 595]],
};
const EDGE_NODES = (e: string) => e === 'psn-flash' ? ['psn', 'flash'] : e.startsWith('flash-spi') ? ['flash', 'spi'] : e.split('-');
export type OrgLook = {lit?: number; ring?: string; o?: number; c?: string; rim?: string};
/** The organigram, drawn in local coordinates (wrap it in a Place). Boxes appear on at[id] (absent: shown from 0);
    edges appear when their later end appears, unless eat[id] says otherwise. */
export const Org: React.FC<{ids: string[]; extra?: string[]; at?: Record<string, K>; look?: Record<string, OrgLook>; edges?: string[]; eat?: Record<string, K>; ec?: Record<string, string>; eo?: Record<string, number>; ep?: Record<string, number>; s?: number; under?: React.ReactNode; children?: React.ReactNode}> =
  ({ids, extra = [], at = {}, look = {}, edges, eat = {}, ec = {}, eo = {}, ep = {}, s = 31, under, children}) => {
    const S = useS();
    const es = edges ?? [...Object.keys(ORG_E).filter(e => !['flash-spi3', 'psn-flash', 'logging-psn'].includes(e) && EDGE_NODES(e).every(n => ids.includes(n))), ...extra];
    return (
      <>
        <LSvg>
          {under}
          {es.map(e => {
            const [a, b] = EDGE_NODES(e);
            const k = eat[e] ?? (S.at(at[a] ?? 0) > S.at(at[b] ?? 0) ? at[a] : at[b]) ?? 0;
            const p = (ep[e] ?? 1) * S.ease(k, 14);
            if (p <= 0) return null;
            const pts = ORG_E[e];
            const L = polyLen(pts);
            const lo = Math.min(look[a]?.o ?? 1, look[b]?.o ?? 1);
            return <path key={e} d={polyD(pts)} fill="none" stroke={ec[e] ?? rgba(C.dim, 0.7)} strokeWidth={ec[e] ? 5 : 3.5} strokeLinejoin="round" strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - p)} opacity={(eo[e] ?? 1) * lo} />;
          })}
        </LSvg>
        {ids.map(id => {
          const n = ORG[id], l = look[id] || {};
          return <Bx key={id} x={n.x} y={n.y} w={n.w} h={n.h} c={l.c ?? n.c} at={at[id]} s={id.endsWith('K') ? 34 : s} lit={l.lit ?? 0} ring={l.ring} o={l.o ?? 1} style={l.rim ? {borderColor: l.rim} : undefined}>{n.t}</Bx>;
        })}
        {children}
      </>
    );
  };

// ---------------------------------------------------------------- the layering diagram (local, full frame)
type LN = {x: number; y: number; w: number; h: number; t: string; c: string};
const RA = 812, RB = 694, RC = 576, RD = 458, RH = 104;
export const LAY_Y = {A: RA, B: RB, C: RC, D: RD, H: RH, floor: 930};
export const LAY: Record<string, LN> = {
  spi: {x: 160, y: RA, w: 220, h: RH, t: 'SPI', c: C.teal},
  par: {x: 1130, y: RA, w: 220, h: RH, t: 'Parallel I/O', c: C.teal},
  pwm: {x: 1370, y: RA, w: 220, h: RH, t: 'PWM out', c: C.teal},
  flash: {x: 160, y: RB, w: 700, h: RH, t: 'Flash', c: C.teal},
  lcd: {x: 1130, y: RC, w: 220, h: RB + RH - RC, t: 'LCD', c: C.blue},
  back: {x: 1370, y: RC, w: 220, h: RB + RH - RC, t: 'Backlight', c: C.blue},
  sn: {x: 160, y: RC, w: 220, h: RH, t: 'Serial number', c: C.blue},
  text: {x: 400, y: RC, w: 230, h: RH, t: 'Text and fonts', c: C.blue},
  images: {x: 650, y: RC, w: 210, h: RH, t: 'Images', c: C.blue},
  gen: {x: 880, y: RC, w: 230, h: RH, t: 'Generated graphics', c: C.blue},
  logging: {x: 160, y: RD, w: 220, h: RH, t: 'Logging', c: C.blue},
  rendering: {x: 400, y: RD, w: 1190, h: RH, t: 'Rendering', c: C.blue},
};
export type LayLook = {lit?: number; ring?: string; o?: number; c?: string; x?: number; y?: number; w?: number; h?: number; rot?: number; t?: React.ReactNode; dash?: boolean; style?: React.CSSProperties};
/** The layering diagram in local coordinates. at: appear keys; look: per-box overrides (geometry too). */
export const Lay: React.FC<{ids: string[]; at?: Record<string, K>; look?: Record<string, LayLook>; s?: number; floor?: boolean; floorAt?: K; children?: React.ReactNode}> = ({ids, at = {}, look = {}, s = 30, floor = true, floorAt, children}) => {
  const S = useS();
  const fp = floorAt === undefined ? 1 : S.ease(floorAt, 18);
  return (
    <>
      {floor && fp > 0 ? (
        <LSvg>
          <line x1={120} y1={LAY_Y.floor} x2={120 + 1510 * fp} y2={LAY_Y.floor} stroke={C.slate} strokeWidth={4} strokeDasharray="16 12" />
          {[270, 1240, 1480].map(x => <line key={x} x1={x} y1={LAY_Y.floor + 4} x2={x} y2={LAY_Y.floor + 4 + 60 * fp} stroke={C.copper} strokeWidth={5} opacity={0.8} />)}
        </LSvg>
      ) : null}
      {ids.map(id => {
        const n = LAY[id], l = look[id] || {};
        return <Bx key={id} x={l.x ?? n.x} y={l.y ?? n.y} w={l.w ?? n.w} h={l.h ?? n.h} c={l.c ?? n.c} at={at[id]} s={s} lit={l.lit ?? 0} ring={l.ring} o={l.o ?? 1} rot={l.rot ?? 0} dash={l.dash} from="down" style={l.style}>{l.t ?? n.t}</Bx>;
      })}
      {children}
    </>
  );
};

/** A small chevron at a fraction t along a local polyline, pointing along it (or back, if back). */
export const Chev: React.FC<{pts: number[][]; t: number; c: string; back?: boolean; s?: number; o?: number}> = ({pts, t, c, back, s = 1, o = 1}) => {
  const tt = clamp01(t);
  const [x, y] = polyAt(pts, tt);
  const [x2, y2] = polyAt(pts, clamp01(tt + (back ? -0.02 : 0.02)));
  const a = Math.atan2(y2 - y, x2 - x) * 180 / Math.PI;
  return <path d="M-9,-11 L5,0 L-9,11" transform={`translate(${x},${y}) rotate(${a}) scale(${s})`} fill="none" stroke={c} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" opacity={o} />;
};
export const rev = (pts: number[][]) => [...pts].reverse();
/** Joins polylines end to end. */
export const chain = (...ps: number[][][]) => ps.reduce((a, p) => a.concat(a.length ? p.slice(1) : p), [] as number[][]);
