// Made for One Job: this video's recorded elements (the board, the two panels, the comb, the scope panel)
// and its beehive world (bees, hive bodies, frames, wax caps, the smoker, flowers, the mite).
// Icons are flat SVG groups drawn round their centre, about 100 px wide at s = 1. Positions are in the 1920×1080 frame.
import React from 'react';
import {interpolateColors} from 'remotion';
import timingJson from './timing.json';
import {C, FONT, MONO, rgba, useS, In, CL, interpolate} from './kit';
type K = string | number;

// hive colours, used only for the hive's own parts
export const WAX = '#e9d8a6';
export const HONEY = '#d9a441';
export const INK = '#0f1217';

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const mix = (a: string, b: string, t: number) => interpolateColors(clamp01(t), [0, 1], [a, b]);
export const bump = (p: number) => Math.sin(Math.PI * clamp01(p));
export {CL, interpolate};

/** The recorded words of a scene, for word-by-word builds. */
export const words = (id: string): {w: string; s: number}[] => ((timingJson as any)[id]?.words || []);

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
  <span style={{display: 'inline-block', padding: `${s * 0.22}px ${s * 0.55}px`, borderRadius: 12, ...txt(s, 700, solid ? C.bg : c, mono), background: solid ? c : rgba(c, 0.13), border: `2.5px solid ${rgba(c, 0.75)}`, ...style}}>{children}</span>
);

/** SVG text with an explicit fill. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; mono?: boolean; a?: 'start' | 'middle' | 'end'; o?: number; it?: boolean; children?: React.ReactNode}> = ({x, y, s = 28, c = C.text, w = 700, mono, a = 'middle', o = 1, it, children}) => (
  <text x={x} y={y} fill={c} fontFamily={mono ? MONO : FONT} fontSize={s} fontWeight={w} textAnchor={a} opacity={o} fontStyle={it ? 'italic' : 'normal'}>{children}</text>
);

/** A path that draws itself from 0..1. */
export const Draw: React.FC<{d: string; p: number; c?: string; w?: number; len?: number; dash?: string; o?: number; fill?: string}> = ({d, p, c = C.text, w = 4, len = 3000, dash, o = 1, fill = 'none'}) => {
  if (p <= 0) return null;
  if (dash) return <path d={d} fill={fill} stroke={c} strokeWidth={w} strokeDasharray={dash} opacity={o * clamp01(p * 3)} strokeLinecap="round" />;
  return <path d={d} fill={fill} stroke={c} strokeWidth={w} strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - clamp01(p))} opacity={o} strokeLinecap="round" strokeLinejoin="round" />;
};

/** A check or a cross, drawn round x,y. */
export const Mark: React.FC<{x: number; y: number; ok?: boolean; s?: number; c?: string; o?: number}> = ({x, y, ok, s = 1, c, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    {ok ? <path d="M-16,0 L-5,12 L18,-14" fill="none" stroke={c || C.green} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
      : <path d="M-13,-13 L13,13 M13,-13 L-13,13" fill="none" stroke={c || C.red} strokeWidth={7} strokeLinecap="round" />}
  </g>
);

// ---------------------------------------------------------------- the comb (recurring 3)
/** A pointy-top hexagon path round cx, cy. */
export const hexD = (cx: number, cy: number, r: number) => {
  const p = [0, 1, 2, 3, 4, 5].map(k => {
    const a = (Math.PI / 180) * (60 * k - 90);
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  });
  return `M${p.join(' L')} Z`;
};
export const HEXW = (r: number) => Math.sqrt(3) * r;
/** One comb cell. fill: a colour or null; o: opacity; cap: 0..1 wax cap. */
export const Hex: React.FC<{x: number; y: number; r: number; fill?: string | null; fo?: number; stroke?: string; sw?: number; o?: number; cap?: number; dash?: boolean}> = ({x, y, r, fill = null, fo = 0.85, stroke = WAX, sw = 3, o = 1, cap = 0, dash}) => (
  <g opacity={o}>
    <path d={hexD(x, y, r - sw / 2)} fill={fill ? fill : rgba(WAX, 0.04)} fillOpacity={fill ? fo : 1} stroke={stroke} strokeWidth={sw} strokeDasharray={dash ? '6 6' : undefined} strokeLinejoin="round" />
    {cap > 0 ? <path d={hexD(x, y, (r - sw) * 0.86)} fill={rgba(WAX, 0.9 * clamp01(cap))} stroke={rgba('#b9a674', clamp01(cap))} strokeWidth={2} /> : null}
  </g>
);
/** An elongated cell that can hold one line of code: pointed at both ends. open: a gap in its top edge. */
export const LongCell: React.FC<{x: number; y: number; w: number; h: number; stroke?: string; fill?: string; open?: number; cap?: number; sw?: number; o?: number}> = ({x, y, w, h, stroke = WAX, fill = rgba(WAX, 0.04), open = 0, cap = 0, sw = 3, o = 1}) => {
  const e = h / 2;
  const d = `M${x},${y + e} L${x + e},${y} L${x + w - e},${y} L${x + w},${y + e} L${x + w - e},${y + h} L${x + e},${y + h} Z`;
  const gw = (w - 2 * e) * 0.5 * open;
  const cx = x + w / 2;
  return (
    <g opacity={o}>
      <path d={d} fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
      {open > 0 ? <line x1={cx - gw} y1={y} x2={cx + gw} y2={y} stroke={C.bg} strokeWidth={sw + 3} /> : null}
      {cap > 0 ? (() => {
        const ins = 6; const k = clamp01(cap);
        const cw = (w - 2 * ins) * k;
        const dd = `M${x + ins},${y + e} L${x + ins + e - 3},${y + ins} L${x + ins + Math.max(e, cw) - e + 3},${y + ins} L${x + ins + Math.max(e, cw)},${y + e} L${x + ins + Math.max(e, cw) - e + 3},${y + h - ins} L${x + ins + e - 3},${y + h - ins} Z`;
        return <path d={dd} fill={rgba(WAX, 0.82)} stroke="#b9a674" strokeWidth={2} />;
      })() : null}
    </g>
  );
};

/** A wax wall: a hard vertical bar. */
export const WaxWall: React.FC<{x: number; y0: number; y1: number; o?: number; dark?: number; w?: number}> = ({x, y0, y1, o = 1, dark = 0, w = 16}) => (
  <g opacity={o}>
    <rect x={x - w / 2} y={y0} width={w} height={y1 - y0} rx={4} fill={mix(WAX, '#8a7a4e', dark)} />
    {Array.from({length: Math.floor((y1 - y0) / 34)}, (_, i) => <line key={i} x1={x - w / 2} y1={y0 + 17 + i * 34} x2={x + w / 2} y2={y0 + 17 + i * 34} stroke={rgba('#7d6c40', 0.5)} strokeWidth={2} />)}
  </g>
);

// ---------------------------------------------------------------- bees
/** A worker bee facing right: honey body, two slate wings, no face. fold 0 open .. 1 folded; buzz: wing blur 0..1; flap: phase. */
export const Bee: React.FC<{x: number; y: number; s?: number; r?: number; fold?: number; buzz?: number; flap?: number; o?: number; flip?: boolean; c?: string}> = ({x, y, s = 1, r = 0, fold = 0, buzz = 0, flap = 0, o = 1, flip, c = HONEY}) => {
  const wa = lerp(-38, -8, fold) + Math.sin(flap) * 22 * buzz;
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${flip ? -s : s},${s})`} opacity={o}>
      <ellipse cx={-6} cy={-12} rx={15} ry={8} fill={rgba(C.slate, 0.35 + 0.25 * buzz)} stroke={C.slate} strokeWidth={2} transform={`rotate(${wa} 4 -4)`} />
      <ellipse cx={4} cy={-13} rx={13} ry={7} fill={rgba(C.slate, 0.3 + 0.25 * buzz)} stroke={C.slate} strokeWidth={2} transform={`rotate(${wa + 18} 4 -4)`} />
      <ellipse cx={0} cy={0} rx={20} ry={12} fill={c} stroke="#8a6420" strokeWidth={2} />
      <path d="M-8,-11 Q-10,0 -8,11 M2,-12 Q0,0 2,12" fill="none" stroke="#3b2a10" strokeWidth={4} />
      <circle cx={22} cy={-1} r={8} fill={mix(c, '#3b2a10', 0.35)} stroke="#8a6420" strokeWidth={2} />
      <path d="M-20,0 L-27,0" stroke="#3b2a10" strokeWidth={3} strokeLinecap="round" />
    </g>
  );
};

/** A mite: a small red oval with legs. */
export const Mite: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    {[-1, 1].map(k => [-6, 0, 6].map(dy => <line key={`${k}${dy}`} x1={0} y1={dy} x2={k * 14} y2={dy + k * 3} stroke={C.red} strokeWidth={2.5} strokeLinecap="round" />))}
    <ellipse cx={0} cy={0} rx={9} ry={11} fill={C.red} stroke="#7a1f1f" strokeWidth={2} />
  </g>
);

/** A hive body (a stacked box) with an entrance slit on its right side, bottom-left at x, y. lid 0..1 lifts the lid. */
export const HiveBody: React.FC<{x: number; y: number; w: number; h: number; lid?: number; slit?: number; o?: number; window?: number}> = ({x, y, w, h, lid = 0, slit = 1, o = 1, window: win = 0}) => (
  <g opacity={o}>
    <rect x={x} y={y - h} width={w} height={h} rx={8} fill={rgba(WAX, 0.12)} stroke={WAX} strokeWidth={4} />
    {[1, 2].map(i => <line key={i} x1={x} y1={y - (h * i) / 3} x2={x + w} y2={y - (h * i) / 3} stroke={rgba(WAX, 0.5)} strokeWidth={3} />)}
    <rect x={x + w - 10} y={y - 46 - 26 * slit / 2} width={14} height={Math.max(4, 26 * slit)} rx={4} fill={INK} stroke={WAX} strokeWidth={2} />
    <g transform={`translate(${x + w / 2},${y - h - 2}) rotate(${-8 * lid}) translate(${-(x + w / 2)},${-(y - h - 2)}) translate(0,${-26 * lid})`}>
      <rect x={x - 16} y={y - h - 26} width={w + 32} height={24} rx={6} fill={rgba(WAX, 0.3)} stroke={WAX} strokeWidth={4} />
    </g>
    {win > 0 ? <rect x={x + 28} y={y - h + 40} width={w * 0.42} height={h * 0.38} rx={8} fill={rgba(C.blue, 0.08)} stroke={C.blue} strokeWidth={4} strokeDasharray="12 8" opacity={win} /> : null}
  </g>
);

// ---------------------------------------------------------------- the board (recurring 1)
/** A microcontroller: slate body with copper pins on all four sides. pins: per side. */
export const Mcu: React.FC<{x: number; y: number; w: number; h: number; pins?: number; label?: string; ls?: number; o?: number; c?: string; pinC?: (side: number, i: number) => string; hot?: number}> = ({x, y, w, h, pins = 8, label, ls = 30, o = 1, c = C.slate, pinC}) => {
  const pl = 22;
  const items: React.ReactNode[] = [];
  for (let side = 0; side < 4; side++) {
    for (let i = 0; i < pins; i++) {
      const horiz = side === 0 || side === 2;
      const L = horiz ? w : h;
      const t = (i + 1) / (pins + 1);
      const col = pinC ? pinC(side, i) : C.copper;
      if (horiz) items.push(<rect key={`${side}-${i}`} x={x + L * t - 6} y={side === 0 ? y - pl : y + h} width={12} height={pl} rx={2} fill={col} />);
      else items.push(<rect key={`${side}-${i}`} x={side === 3 ? x - pl : x + w} y={y + L * t - 6} width={pl} height={12} rx={2} fill={col} />);
    }
  }
  return (
    <g opacity={o}>
      {items}
      <rect x={x} y={y} width={w} height={h} rx={14} fill={rgba(c, 0.16)} stroke={c} strokeWidth={4} />
      <circle cx={x + 22} cy={y + 22} r={6} fill={rgba(c, 0.6)} />
      {label ? <Tx x={x + w / 2} y={y + h - 18} s={ls} c={C.dim} w={600}>{label}</Tx> : null}
    </g>
  );
};
/** A small chip icon (slate with copper pins), centred; light 0..1 blinks its lamp. */
export const MiniChip: React.FC<{x: number; y: number; s?: number; light?: number; o?: number; bits?: string}> = ({x, y, s = 1, light = 0, o = 1, bits}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    {[-12, 0, 12].map(d => <g key={d}>
      <rect x={-26} y={d - 3} width={8} height={6} fill={C.copper} /><rect x={18} y={d - 3} width={8} height={6} fill={C.copper} />
    </g>)}
    <rect x={-18} y={-20} width={36} height={40} rx={5} fill={mix(rgba(C.slate, 0.3), C.slate, 0)} stroke={C.slate} strokeWidth={3} />
    <circle cx={0} cy={0} r={6} fill={mix('#3a404d', C.gold, light)} />
    {bits ? <Tx x={0} y={36} s={16} c={C.dim} w={700}>{bits}</Tx> : null}
  </g>
);

// ---------------------------------------------------------------- the two panels (recurring 2)
export const PL = {x: 80, y: 250, w: 700, h: 740};
export const PR = {x: 1240, y: 250, w: 600, h: 740};
export const Panels: React.FC<{o?: number; dimL?: number}> = ({o = 1}) => (
  <g opacity={o}>
    <rect x={PL.x} y={PL.y} width={PL.w} height={PL.h} rx={24} fill={rgba(C.text, 0.03)} stroke={rgba(C.text, 0.8)} strokeWidth={3} />
    <Tx x={PL.x + 28} y={PL.y + 46} s={30} c={C.text} a="start" w={800}>your computer</Tx>
    {/* the embedded processor: slate body with copper pins */}
    {Array.from({length: 9}, (_, i) => <g key={i}>
      <rect x={PR.x - 18} y={PR.y + 60 + i * 78} width={18} height={12} rx={2} fill={C.copper} />
      <rect x={PR.x + PR.w} y={PR.y + 60 + i * 78} width={18} height={12} rx={2} fill={C.copper} />
    </g>)}
    <rect x={PR.x} y={PR.y} width={PR.w} height={PR.h} rx={24} fill={rgba(C.slate, 0.1)} stroke={C.slate} strokeWidth={4} />
    <Tx x={PR.x + 28} y={PR.y + 46} s={30} c={C.slate} a="start" w={800}>embedded processor</Tx>
  </g>
);

// ---------------------------------------------------------------- the scope panel (recurring 4)
export const Scope: React.FC<{x: number; y: number; w: number; h: number; o?: number; grid?: number}> = ({x, y, w, h, o = 1, grid = 60}) => (
  <g opacity={o}>
    <rect x={x} y={y} width={w} height={h} rx={18} fill="#0d1016" stroke={C.line} strokeWidth={3} />
    {Array.from({length: Math.floor(w / grid) - 1}, (_, i) => <line key={'v' + i} x1={x + (i + 1) * grid} y1={y + 6} x2={x + (i + 1) * grid} y2={y + h - 6} stroke={rgba(C.text, 0.05)} strokeWidth={1.5} />)}
    {Array.from({length: Math.floor(h / grid) - 1}, (_, i) => <line key={'h' + i} x1={x + 6} y1={y + (i + 1) * grid} x2={x + w - 6} y2={y + (i + 1) * grid} stroke={rgba(C.text, 0.05)} strokeWidth={1.5} />)}
  </g>
);
/** A polyline path from points. */
export const poly = (pts: [number, number][]) => 'M' + pts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' L');
/** A square wave from x0 to x1: bits high/low, base y, amplitude a. */
export const squareD = (x0: number, x1: number, y: number, a: number, bits: number[]) => {
  const n = bits.length, step = (x1 - x0) / n;
  const pts: [number, number][] = [];
  bits.forEach((b, i) => { const yy = b ? y - a : y; pts.push([x0 + i * step, yy], [x0 + (i + 1) * step, yy]); });
  return poly(pts);
};

// ---------------------------------------------------------------- icons
type IconP = {x: number; y: number; s?: number; c?: string; o?: number; r?: number};
export const G: React.FC<IconP & {children: React.ReactNode}> = ({x, y, s = 1, o = 1, r = 0, children}) => <g opacity={o} transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>{children}</g>;
const sw = 4;
const F = (c: string, f = 0.14) => rgba(c, f);

export const Microwave: React.FC<IconP> = ({c = C.slate, ...p}) => (
  <G {...p}>
    <rect x={-50} y={-32} width={100} height={64} rx={8} fill={F(c)} stroke={c} strokeWidth={sw} />
    <rect x={-40} y={-22} width={56} height={44} rx={5} fill={rgba(C.bg, 0.6)} stroke={c} strokeWidth={3} />
    {[-14, 0, 14].map(d => <circle key={d} cx={32} cy={d} r={4} fill={c} />)}
  </G>
);
export const CarI: React.FC<IconP> = ({c = C.slate, ...p}) => (
  <G {...p}>
    <path d="M-56,10 L-56,-8 L-34,-12 L-18,-32 L22,-32 L38,-12 L56,-8 L56,10 Z" fill={F(c)} stroke={c} strokeWidth={sw} strokeLinejoin="round" />
    <path d="M-14,-27 L-2,-27 L-2,-13 L-28,-13 Z M4,-27 L18,-27 L30,-13 L4,-13 Z" fill={rgba(c, 0.35)} />
    <circle cx={-32} cy={12} r={11} fill={C.bg} stroke={c} strokeWidth={sw} /><circle cx={32} cy={12} r={11} fill={C.bg} stroke={c} strokeWidth={sw} />
  </G>
);
export const PhoneI: React.FC<IconP & {h?: number}> = ({c = C.slate, h = 84, ...p}) => (
  <G {...p}>
    <rect x={-h * 0.27} y={-h / 2} width={h * 0.54} height={h} rx={h * 0.09} fill={F(c)} stroke={c} strokeWidth={sw} />
    <rect x={-h * 0.2} y={-h * 0.4} width={h * 0.4} height={h * 0.72} rx={3} fill={rgba(C.bg, 0.6)} />
    <circle cx={0} cy={h * 0.42} r={3} fill={c} />
  </G>
);
export const Whale: React.FC<IconP> = ({c = C.slate, ...p}) => (
  <G {...p}>
    <path d="M-50,6 C-50,-22 -10,-30 18,-22 C38,-16 48,-4 50,10 C42,22 10,26 -18,22 C-36,20 -50,16 -50,6 Z" fill={F(c)} stroke={c} strokeWidth={sw} strokeLinejoin="round" />
    <path d="M48,4 L64,-12 L62,6 L66,22 Z" fill={F(c)} stroke={c} strokeWidth={3} strokeLinejoin="round" transform="translate(-4,0)" />
    <circle cx={-30} cy={-2} r={3} fill={c} />
    <rect x={2} y={-34} width={14} height={10} rx={3} fill={C.gold} />
  </G>
);
export const SatI: React.FC<IconP> = ({c = C.slate, ...p}) => (
  <G {...p}>
    <rect x={-16} y={-18} width={32} height={36} rx={4} fill={F(c, 0.3)} stroke={c} strokeWidth={sw} />
    {[-1, 1].map(k => (
      <g key={k}>
        <line x1={16 * k} y1={0} x2={24 * k} y2={0} stroke={c} strokeWidth={3} />
        <rect x={k > 0 ? 24 : -62} y={-14} width={38} height={28} fill={F(c)} stroke={c} strokeWidth={3} />
        <line x1={k > 0 ? 43 : -43} y1={-14} x2={k > 0 ? 43 : -43} y2={14} stroke={c} strokeWidth={2} />
      </g>
    ))}
    <line x1={0} y1={-18} x2={0} y2={-30} stroke={c} strokeWidth={3} /><circle cx={0} cy={-33} r={4} fill={c} />
  </G>
);
/** A heart monitor: screen with a trace; frozen: flat line from fx onward. */
export const HeartMon: React.FC<IconP & {trace?: string; flat?: boolean}> = ({c = C.slate, flat, ...p}) => (
  <G {...p}>
    <rect x={-50} y={-36} width={100} height={72} rx={8} fill={F(c)} stroke={c} strokeWidth={sw} />
    <rect x={-42} y={-28} width={84} height={46} rx={4} fill={rgba(C.bg, 0.7)} />
    <path d={flat ? 'M-38,-4 L38,-4' : 'M-38,-4 L-16,-4 L-10,-18 L-4,10 L2,-4 L38,-4'} fill="none" stroke={C.green} strokeWidth={3} strokeLinejoin="round" />
    <rect x={-20} y={36} width={40} height={6} rx={2} fill={c} />
  </G>
);
export const Rack: React.FC<IconP> = ({c = C.slate, ...p}) => (
  <G {...p}>
    <rect x={-34} y={-50} width={68} height={100} rx={6} fill={F(c)} stroke={c} strokeWidth={sw} />
    {[-34, -12, 10, 32].map(d => <g key={d}><rect x={-26} y={d - 6} width={52} height={14} rx={3} fill={rgba(c, 0.25)} stroke={c} strokeWidth={2} /><circle cx={18} cy={d + 1} r={3} fill={C.green} /></g>)}
  </G>
);
export const TvI: React.FC<IconP & {w?: number; h?: number}> = ({c = C.slate, w = 300, h = 190, ...p}) => (
  <G {...p}>
    <rect x={-w / 2 - 12} y={-h / 2 - 12} width={w + 24} height={h + 24} rx={12} fill={F(c, 0.1)} stroke={c} strokeWidth={sw} />
    <line x1={-40} y1={h / 2 + 30} x2={40} y2={h / 2 + 30} stroke={c} strokeWidth={6} strokeLinecap="round" />
    <line x1={0} y1={h / 2 + 12} x2={0} y2={h / 2 + 30} stroke={c} strokeWidth={6} />
  </G>
);
export const RemoteI: React.FC<IconP> = ({c = C.blue, ...p}) => (
  <G {...p}>
    <rect x={-22} y={-58} width={44} height={116} rx={14} fill={F(c, 0.2)} stroke={c} strokeWidth={sw} />
    <circle cx={0} cy={-36} r={8} fill={C.red} />
    {[-10, 6, 22, 38].map(d => <g key={d}><circle cx={-9} cy={d} r={4} fill={c} /><circle cx={9} cy={d} r={4} fill={c} /></g>)}
  </G>
);
export const House: React.FC<IconP> = ({c = C.slate, ...p}) => (
  <G {...p}>
    <path d="M-40,-4 L0,-38 L40,-4 L40,36 L-40,36 Z" fill={F(c, 0.08)} stroke={c} strokeWidth={3} strokeLinejoin="round" />
    <rect x={-10} y={12} width={20} height={24} fill="none" stroke={c} strokeWidth={2.5} />
  </G>
);
export const Hospital: React.FC<IconP> = ({c = C.slate, ...p}) => (
  <G {...p}>
    <rect x={-56} y={-50} width={112} height={100} rx={4} fill={F(c, 0.08)} stroke={c} strokeWidth={3} />
    <path d="M-8,-34 L8,-34 L8,-22 L20,-22 L20,-6 L8,-6 L8,6 L-8,6 L-8,-6 L-20,-6 L-20,-22 L-8,-22 Z" fill={rgba(C.text, 0.15)} stroke={c} strokeWidth={2.5} />
    <rect x={-12} y={24} width={24} height={26} fill="none" stroke={c} strokeWidth={2.5} />
  </G>
);
export const Plane: React.FC<IconP> = ({c = C.slate, ...p}) => (
  <G {...p}>
    <path d="M-70,0 C-70,-8 -60,-10 -40,-10 L50,-10 C64,-10 72,-4 72,0 C72,4 64,10 50,10 L-40,10 C-60,10 -70,8 -70,0 Z" fill={F(c, 0.1)} stroke={c} strokeWidth={3} />
    <path d="M-6,-10 L-30,-48 L-14,-48 L22,-10 M-6,10 L-30,48 L-14,48 L22,10 M-58,-8 L-70,-30 L-60,-30 L-44,-10" fill={F(c, 0.1)} stroke={c} strokeWidth={3} strokeLinejoin="round" />
  </G>
);
export const Volcano: React.FC<IconP> = ({c = C.slate, ...p}) => (
  <G {...p}>
    <path d="M-90,50 L-26,-36 L-14,-26 L-2,-38 L12,-28 L26,-36 L90,50 Z" fill={F(c, 0.08)} stroke={c} strokeWidth={3} strokeLinejoin="round" />
    <path d="M-26,-36 C-14,-46 14,-46 26,-36" fill="none" stroke={C.red} strokeWidth={3} />
  </G>
);
export const Battery: React.FC<IconP & {level?: number; bars?: number}> = ({c = C.slate, level = 0.5, bars = 4, ...p}) => (
  <G {...p}>
    <rect x={-40} y={-20} width={80} height={40} rx={6} fill={F(c, 0.08)} stroke={c} strokeWidth={sw} />
    <rect x={40} y={-8} width={8} height={16} rx={2} fill={c} />
    {Array.from({length: bars}, (_, i) => {
      const on = clamp01(level * bars - i);
      return <rect key={i} x={-34 + i * (68 / bars)} y={-14} width={68 / bars - 4} height={28} rx={2} fill={rgba(C.green, 0.85 * on)} />;
    })}
  </G>
);
export const Coin: React.FC<IconP> = ({c = C.gold, ...p}) => (
  <G {...p}>
    <ellipse cx={0} cy={4} rx={26} ry={9} fill={mix(c, '#000', 0.4)} />
    <ellipse cx={0} cy={0} rx={26} ry={9} fill={rgba(c, 0.85)} stroke={mix(c, '#000', 0.3)} strokeWidth={2} />
  </G>
);
export const Stopwatch: React.FC<IconP & {ang?: number}> = ({c = C.gold, ang = 0, ...p}) => (
  <G {...p}>
    <rect x={-8} y={-50} width={16} height={10} rx={2} fill={c} />
    <circle cx={0} cy={0} r={40} fill={F(c, 0.1)} stroke={c} strokeWidth={sw} />
    <line x1={0} y1={0} x2={30 * Math.sin(ang)} y2={-30 * Math.cos(ang)} stroke={c} strokeWidth={4} strokeLinecap="round" />
    <circle cx={0} cy={0} r={4} fill={c} />
  </G>
);
export const Switch: React.FC<IconP & {on?: number}> = ({c = C.slate, on = 0, ...p}) => (
  <G {...p}>
    <rect x={-30} y={-46} width={60} height={92} rx={10} fill={F(c, 0.12)} stroke={c} strokeWidth={sw} />
    <rect x={-16} y={-34} width={32} height={68} rx={6} fill={rgba(C.bg, 0.8)} stroke={rgba(c, 0.6)} strokeWidth={2} />
    <rect x={-13} y={lerp(4, -30, on)} width={26} height={26} rx={5} fill={mix(C.slate, C.gold, on)} />
    <Tx x={0} y={-56} s={22} c={C.dim} w={700}>{on > 0.5 ? 'ON' : 'OFF'}</Tx>
  </G>
);
export const Thermo: React.FC<IconP & {level?: number; tc?: string}> = ({c = C.slate, level = 0.3, tc = C.red, ...p}) => (
  <G {...p}>
    <rect x={-9} y={-46} width={18} height={70} rx={9} fill={F(c, 0.1)} stroke={c} strokeWidth={3} />
    <circle cx={0} cy={32} r={14} fill={tc} stroke={c} strokeWidth={3} />
    <rect x={-4} y={24 - 64 * clamp01(level)} width={8} height={64 * clamp01(level) + 4} rx={4} fill={tc} />
  </G>
);
export const Drop: React.FC<IconP> = ({c = C.blue, ...p}) => (
  <G {...p}><path d="M0,-34 C14,-12 24,0 24,12 C24,26 13,34 0,34 C-13,34 -24,26 -24,12 C-24,0 -14,-12 0,-34 Z" fill={F(c, 0.3)} stroke={c} strokeWidth={sw} /></G>
);
export const Rocket: React.FC<IconP> = ({c = C.slate, ...p}) => (
  <G {...p}>
    <path d="M0,-50 C16,-34 18,-10 16,20 L-16,20 C-18,-10 -16,-34 0,-50 Z" fill={F(c, 0.12)} stroke={c} strokeWidth={sw} strokeLinejoin="round" />
    <path d="M-16,6 L-30,30 L-14,24 M16,6 L30,30 L14,24" fill="none" stroke={c} strokeWidth={3} strokeLinejoin="round" />
    <circle cx={0} cy={-16} r={7} fill="none" stroke={c} strokeWidth={3} />
  </G>
);
export const Monitor: React.FC<IconP & {w?: number; h?: number}> = ({c = C.text, w = 120, h = 80, ...p}) => (
  <G {...p}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill={F(c, 0.06)} stroke={c} strokeWidth={sw} />
    <line x1={0} y1={h / 2} x2={0} y2={h / 2 + 16} stroke={c} strokeWidth={4} />
    <line x1={-26} y1={h / 2 + 18} x2={26} y2={h / 2 + 18} stroke={c} strokeWidth={5} strokeLinecap="round" />
  </G>
);
export const Pencil: React.FC<IconP> = ({c = C.text, ...p}) => (
  <G {...p}>
    <path d="M-36,30 L-30,10 L20,-40 L34,-26 L-16,24 Z" fill={F(c, 0.08)} stroke={c} strokeWidth={sw} strokeLinejoin="round" />
    <line x1={-30} y1={10} x2={-16} y2={24} stroke={c} strokeWidth={3} />
  </G>
);
export const Gear: React.FC<IconP> = ({c = C.text, ...p}) => (
  <G {...p}>
    {Array.from({length: 8}, (_, i) => <rect key={i} x={-7} y={-40} width={14} height={16} rx={3} fill={c} transform={`rotate(${i * 45})`} />)}
    <circle cx={0} cy={0} r={28} fill={F(c, 0.08)} stroke={c} strokeWidth={sw} />
    <circle cx={0} cy={0} r={10} fill="none" stroke={c} strokeWidth={sw} />
  </G>
);
/** A file outline with a folded corner and a name. */
export const FileI: React.FC<IconP & {w?: number; h?: number; name?: string; ns?: number; mono?: boolean; fill?: number}> = ({c = C.blue, w = 120, h = 150, name, ns = 26, mono = true, fill = 0.12, ...p}) => (
  <G {...p}>
    <path d={`M${-w / 2},${-h / 2} L${w / 2 - 28},${-h / 2} L${w / 2},${-h / 2 + 28} L${w / 2},${h / 2} L${-w / 2},${h / 2} Z`} fill={F(c, fill)} stroke={c} strokeWidth={sw} strokeLinejoin="round" />
    <path d={`M${w / 2 - 28},${-h / 2} L${w / 2 - 28},${-h / 2 + 28} L${w / 2},${-h / 2 + 28}`} fill="none" stroke={c} strokeWidth={3} />
    {name ? <Tx x={0} y={ns * 0.35} s={ns} c={c} w={700} mono={mono}>{name}</Tx> : null}
  </G>
);
/** A flower patch: a cluster of five blooms; bloom 0..1. */
export const Flowers: React.FC<IconP & {bloom?: number; glow?: number}> = ({bloom = 0, glow = 0, ...p}) => (
  <G {...p}>
    <ellipse cx={0} cy={22} rx={70} ry={16} fill={rgba(C.green, 0.08 + 0.1 * bloom)} />
    {[[-40, 6], [-14, -6], [12, 8], [38, -2], [0, 22]].map(([dx, dy], i) => {
      const r = lerp(5, 14, bloom);
      const col = mix('#4a505c', i % 2 ? C.rose : C.gold, Math.max(bloom, glow * 0.5));
      return (
        <g key={i} transform={`translate(${dx},${dy})`}>
          <line x1={0} y1={0} x2={0} y2={18} stroke={rgba(C.green, 0.6)} strokeWidth={3} />
          {[0, 72, 144, 216, 288].map(a => <circle key={a} cx={r * 0.8 * Math.cos(a * Math.PI / 180)} cy={r * 0.8 * Math.sin(a * Math.PI / 180)} r={r * 0.55} fill={col} opacity={0.85} />)}
          <circle cx={0} cy={0} r={r * 0.4} fill={mix('#3a404d', HONEY, Math.max(bloom, glow * 0.5))} />
        </g>
      );
    })}
    {glow > 0 ? <ellipse cx={0} cy={8} rx={84} ry={44} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="8 8" opacity={glow} /> : null}
  </G>
);
/** A small board unit (the shipped device) with its bug. */
export const Unit: React.FC<IconP & {bug?: number; bigX?: number}> = ({bug = 1, bigX = 0, ...p}) => (
  <G {...p}>
    {[-12, 0, 12].map(d => <g key={d}><rect x={-30} y={d - 2.5} width={6} height={5} fill={C.copper} /><rect x={24} y={d - 2.5} width={6} height={5} fill={C.copper} /></g>)}
    <rect x={-24} y={-20} width={48} height={40} rx={6} fill={rgba(C.slate, 0.22)} stroke={C.slate} strokeWidth={3} />
    {bug > 0 ? <circle cx={8} cy={6} r={5} fill={C.red} opacity={bug} /> : null}
    {bigX > 0 ? <Mark x={0} y={0} s={1.3 * bigX} o={bigX} /> : null}
  </G>
);

/** A code-tile glyph (two short lines) for comb cells that hold code. */
export const CodeGlyph: React.FC<{x: number; y: number; s?: number; c?: string; o?: number}> = ({x, y, s = 1, c = C.blue, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect x={-12} y={-8} width={18} height={5} rx={2} fill={c} />
    <rect x={-8} y={2} width={20} height={5} rx={2} fill={c} />
  </g>
);
/** A tiny copper-pinned block (a peripheral) with a short label. */
export const Periph: React.FC<{x: number; y: number; w?: number; label: string; s?: number; c?: string; o?: number; dash?: boolean; grey?: number}> = ({x, y, w = 110, label, s = 22, c = C.slate, o = 1, dash, grey = 0}) => {
  const col = mix(c, '#4a505c', grey);
  return (
    <g opacity={o}>
      {!dash ? [0.25, 0.5, 0.75].map(t => <rect key={t} x={x + w * t - 4} y={y + 40} width={8} height={10} fill={mix(C.copper, '#4a505c', grey)} />) : null}
      <rect x={x} y={y} width={w} height={40} rx={7} fill={dash ? 'none' : col} fillOpacity={0.18} stroke={dash ? C.red : col} strokeWidth={3} strokeDasharray={dash ? '7 6' : undefined} />
      <Tx x={x + w / 2} y={y + 28} s={s} c={dash ? C.red : mix(C.text, C.dim, grey)} w={700}>{label}</Tx>
    </g>
  );
};

/** Five resource rows of comb against a wax wall (S4-1 and its callbacks). n: cells built per row. */
export const RES = ['memory (RAM)', 'code space (ROM or flash)', 'processor cycles', 'power', 'peripherals'];
export const MiniRows: React.FC<{x: number; y: number; s?: number; rows?: number[]; n?: number[]; wall?: number; labels?: boolean; o?: number; fill?: (row: number, i: number) => string | null; dark?: number}> = ({x, y, s = 1, rows = [0, 1, 2, 3, 4], n = [4, 4, 3, 4, 3], wall = 6, labels = false, o = 1, fill, dark = 0}) => {
  const r = 22;
  const fills = [HONEY, C.blue, C.gold, HONEY, C.copper];
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      {rows.map((ri, k) => {
        const yy = k * 52;
        const ox = labels ? 170 : 0;
        return (
          <g key={ri}>
            {labels ? <Tx x={0} y={yy + 8} s={22} c={C.dim} a="start" w={600}>{RES[ri].split(' (')[0]}</Tx> : null}
            {Array.from({length: n[ri]}, (_, i) => {
              const f = fill ? fill(ri, i) : fills[ri];
              return <Hex key={i} x={ox + 20 + i * HEXW(r)} y={yy} r={r} fill={f} fo={0.6} sw={2.5} />;
            })}
            <WaxWall x={ox + 20 + (wall - 0.5) * HEXW(r) + 4} y0={yy - 22} y1={yy + 22} w={10} dark={dark} />
          </g>
        );
      })}
    </g>
  );
};
