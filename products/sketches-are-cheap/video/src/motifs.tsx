// The recurring pieces of Sketches Are Cheap: the palette, the pencil pad and pencil, the example
// device's boxes and their four layouts (block diagram, organigram, layering diagram) with a
// layout morph between them, the owner flag, price tags, sticky notes, stick figures and wrappers
// for effects.
import React from 'react';
import {HtmlInCanvas, interpolate, interpolateColors} from 'remotion';
import {evolvePath} from '@remotion/paths';
import {roughenEdges} from '@remotion/effects/roughen-edges';
import {C, FONT, MONO, T, rgba, useS, CL, In} from './kit';

type K = string | number;

// ---------------------------------------------------------------- palette
/** Colours with a fixed meaning for the whole video (see the outline's visual language). */
export const P = {
  hw: '#8c98b8',        // hardware: chips, boards (slate)
  hwFill: '#2a3352',    // chip body
  cu: '#e0915a',        // copper pins and traces
  ifc: C.teal,          // communication and interfaces
  sw: C.blue,           // software modules
  st: '#c9a7ff',        // state and data (lilac)
  time: C.gold,         // time
  ok: C.green,
  bad: C.red,
  paper: '#e9edf7',     // the pad's pencil lines
  pad: '#161d36',       // the pad's sheet
  amber: C.amber,
};

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

// ---------------------------------------------------------------- effects
/** Wraps HTML so a GPU effect can be applied to it. Pass [] to render it plainly. */
export const Fx: React.FC<{x?: number; y?: number; w: number; h: number; effects: any[]; children: React.ReactNode; style?: React.CSSProperties}> = ({x = 0, y = 0, w, h, effects, children, style}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, ...style}}>
    {effects.length ? (
      <HtmlInCanvas width={w} height={h} effects={effects}>
        <div style={{position: 'relative', width: w, height: h}}>{children}</div>
      </HtmlInCanvas>
    ) : <div style={{position: 'relative', width: w, height: h}}>{children}</div>}
  </div>
);

/** Recurring element 3's settle: rough pencil (amount 1) easing to clean lines (amount 0). */
export const Rough: React.FC<{x?: number; y?: number; w: number; h: number; amount: number; seed?: number; children: React.ReactNode}> = ({x = 0, y = 0, w, h, amount, seed = 7, children}) => (
  <Fx x={x} y={y} w={w} h={h} effects={amount > 0.02 ? [roughenEdges({amount, border: 7 * amount + 1, scale: 0.12, seed})] : []}>{children}</Fx>
);

/** A label marking something drawn for the video rather than taken from the source. */
export const Illus: React.FC<{x: number; y: number; t?: string; at?: K; d?: number}> = ({x, y, t = 'illustration', at, d = 0}) => {
  const S = useS();
  if (at !== undefined && !S.on(at, d)) return null;
  const o = at !== undefined ? S.lin(at, 12, d) : 1;
  return <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: FONT, fontSize: 20, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px', whiteSpace: 'nowrap'}}>{t}</div>;
};

// ---------------------------------------------------------------- the pencil pad (recurring element 3)
/** A sketch pad: a dark sheet with faint squares and a spiral binding along the top. */
export const Pad: React.FC<{x: number; y: number; w: number; h: number; o?: number; tilt?: number; children?: React.ReactNode; style?: React.CSSProperties}> = ({x, y, w, h, o = 1, tilt = 0, children, style}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, transform: tilt ? `rotate(${tilt}deg)` : undefined, ...style}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: P.pad, border: `2px solid ${rgba(P.paper, 0.22)}`, boxShadow: '0 24px 60px rgba(0,0,0,0.5)',
      backgroundImage: `linear-gradient(${rgba(P.paper, 0.045)} 1.5px, transparent 1.5px), linear-gradient(90deg, ${rgba(P.paper, 0.045)} 1.5px, transparent 1.5px)`, backgroundSize: '40px 40px', backgroundPosition: '20px 30px'}} />
    <svg width={w} height={30} style={{position: 'absolute', left: 0, top: -14, overflow: 'visible'}}>
      {Array.from({length: Math.floor((w - 60) / 46)}, (_, i) => <rect key={i} x={40 + i * 46} y={0} width={14} height={30} rx={7} fill="none" stroke={rgba(P.paper, 0.5)} strokeWidth={3} />)}
    </svg>
    {children}
  </div>
);

/** A pencil, point at (x, y), lying at angle a (degrees; 0 = pointing left). */
export const Pencil: React.FC<{x: number; y: number; a?: number; s?: number; o?: number}> = ({x, y, a = -35, s = 1, o = 1}) => (
  <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible', opacity: o}} width={1} height={1}>
    <g transform={`rotate(${a}) scale(${s})`}>
      <path d="M0,0 L34,-10 L34,10 Z" fill="#f3d9b1" />
      <path d="M0,0 L12,-3.5 L12,3.5 Z" fill="#3a3f52" />
      <rect x={34} y={-10} width={200} height={20} fill={C.gold} />
      <rect x={34} y={-10} width={200} height={6} fill={rgba('#ffffff', 0.25)} />
      <rect x={234} y={-10} width={18} height={20} fill="#b9bfd0" />
      <rect x={252} y={-10} width={26} height={20} rx={6} fill="#f08ca0" />
    </g>
  </svg>
);

/** A path that draws itself as progress p goes 0 → 1 (pencil strokes). */
export const Stroke: React.FC<{d: string; p: number; c?: string; w?: number; dash?: boolean; o?: number}> = ({d, p, c = P.paper, w = 4, dash, o = 1}) => {
  if (p <= 0) return null;
  if (dash) return <path d={d} fill="none" stroke={c} strokeWidth={w} strokeDasharray="10 9" strokeLinecap="round" opacity={o * p} />;
  const ev = evolvePath(Math.min(1, p), d);
  return <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={ev.strokeDasharray} strokeDashoffset={ev.strokeDashoffset} opacity={o} />;
};
/** A rectangle path, for Stroke. */
export const rectD = (x: number, y: number, w: number, h: number, r = 10) =>
  `M${x + r},${y} H${x + w - r} Q${x + w},${y} ${x + w},${y + r} V${y + h - r} Q${x + w},${y + h} ${x + w - r},${y + h} H${x + r} Q${x},${y + h} ${x},${y + h - r} V${y + r} Q${x},${y} ${x + r},${y} Z`;

// ---------------------------------------------------------------- the example device's boxes (recurring element 1)
export type Kind = 'hw' | 'ifc' | 'sw' | 'st';
export const KC: Record<Kind, string> = {hw: P.hw, ifc: P.ifc, sw: P.sw, st: P.st};
/** One set of boxes, the same names in every diagram (Appendix A.6). */
export const BOX: Record<string, {t: string; k: Kind}> = {
  proc: {t: 'Processor', k: 'hw'},
  flashChip: {t: 'Flash', k: 'hw'},
  lcdChip: {t: 'LCD', k: 'hw'},
  blChip: {t: 'Backlight', k: 'hw'},
  spi: {t: 'SPI', k: 'ifc'},
  par: {t: 'Parallel interface', k: 'ifc'},
  pwm: {t: 'PWM out', k: 'ifc'},
  flash: {t: 'Flash', k: 'sw'},
  images: {t: 'Images', k: 'sw'},
  text: {t: 'Text and fonts', k: 'sw'},
  gen: {t: 'Generated graphics', k: 'sw'},
  render: {t: 'Rendering', k: 'sw'},
  sbuf: {t: 'Screen buffer', k: 'sw'},
  lcd: {t: 'LCD', k: 'sw'},
  bl: {t: 'Backlight', k: 'sw'},
  main: {t: 'Main', k: 'sw'},
  display: {t: 'Display', k: 'sw'},
  sensor: {t: 'Sensor', k: 'sw'},
  logging: {t: 'Logging', k: 'sw'},
  sn: {t: 'Print serial number', k: 'st'},
  snL: {t: 'SN', k: 'st'},
};
export type R = [number, number, number, number];
export type Layout = Record<string, R>;

/** The block diagram (Figure 2-3's layout, with the source's names unified). */
export const BLOCK: Layout = {
  proc: [380, 300, 1110, 640],
  flashChip: [90, 470, 230, 300],
  lcdChip: [1560, 400, 260, 110],
  blChip: [1560, 720, 260, 100],
  spi: [410, 580, 160, 80],
  flash: [610, 580, 180, 80],
  images: [840, 430, 200, 80],
  text: [840, 580, 200, 80],
  gen: [840, 730, 200, 80],
  render: [1080, 580, 170, 80],
  sbuf: [1080, 430, 170, 80],
  par: [1290, 415, 180, 80],
  bl: [1290, 650, 180, 70],
  pwm: [1290, 750, 180, 70],
};
export const BLOCK_EDGES: [string, string][] = [
  ['flashChip', 'spi'], ['spi', 'flash'], ['flash', 'images'], ['flash', 'text'], ['images', 'render'], ['text', 'render'], ['gen', 'render'],
  ['render', 'sbuf'], ['sbuf', 'par'], ['par', 'lcdChip'], ['render', 'bl'], ['bl', 'pwm'], ['pwm', 'blChip'],
];

/** The organigram (Figures 2-4 and 2-5, with Backlight → PWM out added; Appendix A.7). */
export const ORG: Layout = {
  main: [860, 250, 200, 66],
  display: [480, 370, 200, 66],
  sensor: [860, 370, 200, 66],
  logging: [1240, 370, 200, 66],
  render: [480, 490, 200, 66],
  sbuf: [760, 490, 200, 66],
  text: [110, 620, 200, 76],
  images: [330, 620, 200, 76],
  gen: [550, 620, 200, 76],
  lcd: [770, 620, 200, 76],
  bl: [990, 620, 200, 76],
  sn: [1240, 620, 240, 76],
  flash: [220, 760, 200, 66],
  par: [770, 760, 200, 66],
  pwm: [990, 760, 200, 66],
  spi: [220, 880, 200, 66],
};
export const ORG_EDGES: [string, string][] = [
  ['main', 'display'], ['main', 'sensor'], ['main', 'logging'], ['display', 'render'],
  ['render', 'text'], ['render', 'images'], ['render', 'gen'], ['render', 'lcd'], ['render', 'bl'],
  ['text', 'flash'], ['images', 'flash'], ['lcd', 'par'], ['bl', 'pwm'], ['flash', 'spi'],
];

/** The layering diagram (Figure 2-6, with Generated graphics under Rendering; Appendix A.8). */
export const LAYER: Layout = {
  spi: [260, 830, 470, 76],
  par: [960, 830, 250, 76],
  pwm: [1230, 830, 250, 76],
  flash: [260, 744, 470, 76],
  lcd: [960, 658, 250, 162],
  bl: [1230, 658, 250, 162],
  snL: [260, 658, 120, 76],
  text: [390, 658, 165, 76],
  images: [565, 658, 165, 76],
  gen: [745, 658, 200, 248],
  logging: [260, 572, 120, 76],
  render: [390, 572, 1090, 76],
};

const mixR = (a: R, b: R, t: number): R => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t), lerp(a[3], b[3], t)];
/** The layout morph: each box glides from its place in A to its place in B. Boxes only in one fade. */
export const mixLayout = (A: Layout, B: Layout, t: number): {L: Layout; o: Record<string, number>} => {
  const L: Layout = {}, o: Record<string, number> = {};
  const alias = (id: string, M: Layout) => M[id] ?? (id === 'sn' ? M.snL : id === 'snL' ? M.sn : undefined);
  for (const id of new Set([...Object.keys(A), ...Object.keys(B)])) {
    const a = alias(id, A), b = alias(id, B);
    if (a && b) { L[id] = mixR(a, b, t); o[id] = 1; }
    else if (a) { L[id] = a; o[id] = 1 - clamp01(t * 2.5); }
    else if (b) { L[id] = b!; o[id] = clamp01(t * 2.5 - 1.5); }
  }
  return {L, o};
};

export type BoxStyle = {o?: number; c?: string; glow?: number; fill?: number; t?: React.ReactNode; s?: number; dash?: boolean; sub?: React.ReactNode; tx?: number; ty?: number; sc?: number; badge?: React.ReactNode};
/** One diagram box: coloured by kind; hardware gets copper pins on its sides. */
export const DBox: React.FC<{id: string; r: R; st?: BoxStyle}> = ({id, r, st = {}}) => {
  const def = BOX[id] ?? {t: id, k: 'sw' as Kind};
  const c = st.c ?? KC[def.k];
  const [x, y, w, h] = r;
  const o = st.o ?? 1;
  if (o <= 0.01) return null;
  const pins = def.k === 'hw' && id !== 'proc' ? Math.max(2, Math.floor(h / 34)) : 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, transform: st.tx || st.ty || st.sc ? `translate(${st.tx ?? 0}px, ${st.ty ?? 0}px) scale(${st.sc ?? 1})` : undefined}}>
      {pins ? Array.from({length: pins}, (_, i) => (
        <React.Fragment key={i}>
          <div style={{position: 'absolute', left: -12, top: ((i + 1) * h) / (pins + 1) - 3, width: 12, height: 6, background: P.cu}} />
          <div style={{position: 'absolute', right: -12, top: ((i + 1) * h) / (pins + 1) - 3, width: 12, height: 6, background: P.cu}} />
        </React.Fragment>
      )) : null}
      <div style={{position: 'absolute', inset: 0, boxSizing: 'border-box', borderRadius: 14, border: `2.5px ${st.dash ? 'dashed' : 'solid'} ${c}`,
        background: def.k === 'hw' ? `linear-gradient(180deg, ${rgba(P.hwFill, 0.95)}, ${rgba(P.hwFill, 0.75)})` : rgba(c, st.fill ?? 0.14),
        boxShadow: st.glow ? `0 0 ${30 * st.glow}px ${rgba(c, 0.8 * st.glow)}` : '0 10px 26px rgba(0,0,0,0.35)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: id === 'proc' ? 'flex-start' : 'center', padding: id === 'proc' ? '10px 0' : '4px 10px'}}>
        <div style={{fontFamily: FONT, fontWeight: 700, fontSize: st.s ?? (id === 'proc' ? 30 : 25), color: id === 'proc' ? P.hw : C.text, textAlign: 'center', lineHeight: 1.12}}>{st.t ?? def.t}</div>
        {st.sub ? <div style={{fontFamily: FONT, fontWeight: 500, fontSize: 19, color: C.dim, marginTop: 4, textAlign: 'center'}}>{st.sub}</div> : null}
      </div>
      {st.badge}
    </div>
  );
};

/** Path between two boxes: 'v' = parent bottom to child top (an org-chart elbow), 'h' = side to side. */
export const linkD = (a: R, b: R, mode: 'v' | 'h' = 'h') => {
  if (mode === 'v') {
    const x1 = a[0] + a[2] / 2, y1 = a[1] + a[3], x2 = b[0] + b[2] / 2, y2 = b[1];
    const my = y1 + (y2 - y1) / 2;
    return `M${x1},${y1} V${my} H${x2} V${y2}`;
  }
  const right = b[0] >= a[0] + a[2] - 4;
  const left = a[0] >= b[0] + b[2] - 4;
  if (right || left) {
    const x1 = right ? a[0] + a[2] : a[0], x2 = right ? b[0] : b[0] + b[2];
    const y1 = a[1] + a[3] / 2, y2 = b[1] + b[3] / 2;
    const mx = (x1 + x2) / 2;
    return Math.abs(y1 - y2) < 2 ? `M${x1},${y1} H${x2}` : `M${x1},${y1} H${mx} V${y2} H${x2}`;
  }
  const down = b[1] >= a[1] + a[3] - 4;
  const x = (Math.max(a[0], b[0]) + Math.min(a[0] + a[2], b[0] + b[2])) / 2;
  return down ? `M${x},${a[1] + a[3]} V${b[1]}` : `M${x},${a[1]} V${b[1] + b[3]}`;
};

export type EdgeStyle = {p?: number; c?: string; w?: number; o?: number; dash?: boolean};
/** Draws a set of boxes in a layout, plus edges between them (edges hidden while the layout morphs). */
export const Diagram: React.FC<{L: Layout; ids: string[]; edges?: [string, string][]; mode?: 'v' | 'h'; st?: Record<string, BoxStyle>; es?: (a: string, b: string) => EdgeStyle; edgeO?: number; children?: React.ReactNode}> = ({L, ids, edges = [], mode = 'h', st = {}, es, edgeO = 1}) => (
  <>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      {edgeO > 0.01 ? edges.map(([a, b]) => {
        if (!L[a] || !L[b]) return null;
        const e = es ? es(a, b) : {};
        const oa = st[a]?.o ?? 1, ob = st[b]?.o ?? 1;
        const p = e.p ?? 1;
        if (p <= 0) return null;
        const d = linkD(L[a], L[b], mode);
        const ev = evolvePath(Math.min(1, p), d);
        return <path key={a + b} d={d} fill="none" stroke={e.c ?? rgba(C.slate, 0.75)} strokeWidth={e.w ?? 3.5} strokeLinejoin="round" strokeDasharray={e.dash ? '9 8' : ev.strokeDasharray} strokeDashoffset={e.dash ? 0 : ev.strokeDashoffset} opacity={edgeO * Math.min(oa, ob) * (e.o ?? 1)} />;
      }) : null}
    </svg>
    {ids.map(id => L[id] ? <DBox key={id} id={id} r={L[id]} st={st[id]} /> : null)}
  </>
);

/** Centre of a box. */
export const mid = (r: R) => [r[0] + r[2] / 2, r[1] + r[3] / 2] as const;

// ---------------------------------------------------------------- the owner flag (recurring element 2)
/** A small flag on a pole; its base sits at (x, y). wave animates the cloth; tw makes it twitch. */
export const Flag: React.FC<{x: number; y: number; c?: string; label?: string; s?: number; o?: number; rise?: number; tw?: number; f?: number; ls?: number}> = ({x, y, c = C.amber, label, s = 1, o = 1, rise = 1, tw = 0, f = 0, ls}) => {
  const k = Math.sin(f / 3) * tw * 10;
  const wv = Math.sin(f / 7) * 4;
  return (
    <div style={{position: 'absolute', left: x, top: y - 90 * s, width: 160 * s, height: 90 * s, opacity: o, transform: `rotate(${k}deg)`, transformOrigin: 'left bottom'}}>
      <svg width={160 * s} height={90 * s} viewBox="0 0 160 90" style={{overflow: 'visible'}}>
        <line x1={3} y1={90} x2={3} y2={90 - 88 * rise} stroke={C.text} strokeWidth={4} strokeLinecap="round" />
        <path d={`M5,${90 - 88 * rise} Q24,${90 - 88 * rise - 6 + wv} 46,${90 - 88 * rise + 2} L46,${90 - 88 * rise + 30} Q24,${90 - 88 * rise + 24 - wv} 5,${90 - 88 * rise + 30} Z`} fill={c} />
      </svg>
      {label ? <div style={{position: 'absolute', left: 54 * s, top: (90 - 88 * rise) * s - 2, fontFamily: FONT, fontWeight: 800, fontSize: ls ?? 22 * s, color: c, whiteSpace: 'nowrap', textShadow: '0 2px 6px #000'}}>{label}</div> : null}
    </div>
  );
};

// ---------------------------------------------------------------- small props
/** A paper price tag on a string, swinging by angle a. */
export const PriceTag: React.FC<{x: number; y: number; t: React.ReactNode; a?: number; o?: number; c?: string; s?: number; w?: number}> = ({x, y, t, a = 0, o = 1, c = '#f3e7c9', s = 24, w}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, transform: `rotate(${a}deg)`, transformOrigin: '0 0'}}>
    <svg width={60} height={40} style={{position: 'absolute', left: -2, top: -36, overflow: 'visible'}}><path d="M2,36 Q10,6 30,0" fill="none" stroke={rgba(P.paper, 0.7)} strokeWidth={2} /></svg>
    <div style={{position: 'relative', background: c, color: '#2b2418', fontFamily: FONT, fontWeight: 700, fontSize: s, padding: '6px 16px 6px 26px', clipPath: 'polygon(14px 0, 100% 0, 100% 100%, 14px 100%, 0 50%)', whiteSpace: 'nowrap', width: w, boxSizing: 'border-box'}}>
      <div style={{position: 'absolute', left: 12, top: '50%', width: 8, height: 8, marginTop: -4, borderRadius: 4, background: rgba('#000', 0.35)}} />
      {t}
    </div>
  </div>
);

/** A sticky note. */
export const Sticky: React.FC<{x: number; y: number; w?: number; t: React.ReactNode; a?: number; o?: number; c?: string; s?: number}> = ({x, y, w = 230, t, a = 0, o = 1, c = '#ffe08a', s = 24}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, transform: `rotate(${a}deg)`, background: c, color: '#2b2418', fontFamily: FONT, fontWeight: 700, fontSize: s, padding: '14px 16px', boxSizing: 'border-box', boxShadow: '0 10px 22px rgba(0,0,0,0.45)', lineHeight: 1.2}}>{t}</div>
);

/** A flat stick figure (no face). */
export const Figure: React.FC<{x: number; y: number; s?: number; c?: string; o?: number; arm?: number; children?: React.ReactNode}> = ({x, y, s = 1, c = C.blue, o = 1, arm = 0, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 100 * s, height: 170 * s, opacity: o}}>
    <svg width={100 * s} height={170 * s} viewBox="0 0 100 170" style={{overflow: 'visible'}}>
      <circle cx={50} cy={28} r={22} fill={rgba(c, 0.25)} stroke={c} strokeWidth={5} />
      <path d={`M50,50 V112 M50,70 L18,96 M50,70 L${82 + arm * 8},${96 - arm * 50} M50,112 L26,162 M50,112 L74,162`} fill="none" stroke={c} strokeWidth={6} strokeLinecap="round" />
    </svg>
    {children}
  </div>
);

/** A gold tick or rose cross that pops in. */
export const Mark: React.FC<{x: number; y: number; ok?: boolean; at: K; d?: number; s?: number}> = ({x, y, ok = true, at, d = 0, s = 56}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.sp(at, d);
  return <div style={{position: 'absolute', left: x, top: y, fontFamily: FONT, fontWeight: 800, fontSize: s, color: ok ? P.ok : P.bad, transform: `scale(${0.5 + 0.5 * p})`, opacity: Math.min(1, p * 1.6), lineHeight: 1}}>{ok ? '✓' : '✗'}</div>;
};

/** A padlock. */
export const Lock: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = P.hw}) => (
  <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible'}} width={60 * s} height={70 * s} viewBox="0 0 60 70">
    <path d="M15,32 V20 a15,15 0 0 1 30,0 V32" fill="none" stroke={c} strokeWidth={6} />
    <rect x={6} y={30} width={48} height={36} rx={8} fill={c} />
    <circle cx={30} cy={46} r={5} fill={C.bg} />
  </svg>
);

/** A chip seen from above: slate body, copper pins on all four sides. */
export const Chip: React.FC<{x: number; y: number; s?: number; label?: string; pins?: number; c?: string}> = ({x, y, s = 80, label, pins = 5, c = P.hw}) => {
  const p = s / (pins + 1), pl = s * 0.16, pw = Math.max(3, s * 0.06);
  const els: React.ReactNode[] = [];
  for (let i = 1; i <= pins; i++) {
    const o = i * p;
    els.push(<rect key={'t' + i} x={o - pw / 2} y={-pl} width={pw} height={pl} fill={P.cu} />);
    els.push(<rect key={'b' + i} x={o - pw / 2} y={s} width={pw} height={pl} fill={P.cu} />);
    els.push(<rect key={'l' + i} x={-pl} y={o - pw / 2} width={pl} height={pw} fill={P.cu} />);
    els.push(<rect key={'r' + i} x={s} y={o - pw / 2} width={pl} height={pw} fill={P.cu} />);
  }
  return (
    <svg style={{position: 'absolute', left: x - pl, top: y - pl, overflow: 'visible'}} width={s + 2 * pl} height={s + 2 * pl}>
      <g transform={`translate(${pl},${pl})`}>
        {els}
        <rect x={0} y={0} width={s} height={s} rx={s * 0.08} fill={P.hwFill} stroke={c} strokeWidth={Math.max(2, s * 0.035)} />
        <circle cx={s * 0.2} cy={s * 0.2} r={s * 0.05} fill={rgba(c, 0.6)} />
        {label ? <text x={s / 2} y={s / 2 + s * 0.09} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={s * 0.2}>{label}</text> : null}
      </g>
    </svg>
  );
};

/** A small caption in a pill. */
export const Pill: React.FC<{x: number; y: number; c?: string; s?: number; o?: number; solid?: boolean; mono?: boolean; children: React.ReactNode; center?: boolean}> = ({x, y, c = C.teal, s = 24, o = 1, solid, mono, children, center}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, transform: center ? 'translateX(-50%)' : undefined, fontFamily: mono ? MONO : FONT, fontWeight: 700, fontSize: s, color: solid ? C.bg : c, background: solid ? c : rgba(c, 0.14), border: `2px solid ${rgba(c, 0.7)}`, borderRadius: 999, padding: `${s * 0.22}px ${s * 0.65}px`, whiteSpace: 'nowrap'}}>{children}</div>
);

/** Ease helper used across scenes. */
export const colorMix = (t: number, a: string, b: string) => interpolateColors(t, [0, 1], [a, b]);
export {interpolate, CL, useS, T, In};
export type {K};
