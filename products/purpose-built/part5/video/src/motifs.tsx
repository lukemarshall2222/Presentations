// Boxes, Beeps and Probes: this video's recurring elements (the site page, the board, the finds tray,
// the scope panel, the meter) and its archaeological-dig world (string grid, soil, find tags, icons).
// Everything is SVG drawn in the 1920×1080 frame unless a component says "local".
import React from 'react';
import {interpolateColors} from 'remotion';
import {C, FONT, MONO, rgba, useS, In, CL, interpolate, rnd} from './kit';
import {Fx} from './fx';
type K = string | number;

// ---------------------------------------------------------------- dig-world colours (no technical role)
export const SOIL = '#8a6f52';
export const STRING = '#d9cfb8';
export const INK = '#2a241d'; // dark text on a string-coloured tag

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const mix = (a: string, b: string, t: number) => interpolateColors(clamp01(t), [0, 1], [a, b]);
export {CL, interpolate};

export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.22, whiteSpace: 'nowrap'});

/** A placed text label that springs in on a key. */
export const Lb: React.FC<{at: K; d?: number; x: number; y: number; w?: number; s?: number; c?: string; wt?: number; center?: boolean; right?: boolean; from?: any; out?: K; dim?: K; it?: boolean; wrap?: boolean; mono?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({at, d = 0, x, y, w, s = 32, c = C.text, wt = 700, center, right, from = 'up', out, dim, it, wrap, mono, style, children}) => (
    <In at={at} d={d} x={x} y={y} w={w} from={from} out={out} dim={dim}>
      <div style={{...txt(s, wt, c, mono), whiteSpace: wrap ? 'normal' : 'nowrap', textAlign: center ? 'center' : right ? 'right' : 'left', fontStyle: it ? 'italic' : 'normal', ...style}}>{children}</div>
    </In>
  );

export const Pill: React.FC<{c?: string; s?: number; solid?: boolean; mono?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> = ({c = C.teal, s = 30, solid, mono, style, children}) => (
  <span style={{display: 'inline-block', padding: `${s * 0.25}px ${s * 0.6}px`, borderRadius: 12, ...txt(s, 700, solid ? C.bg : c, mono), background: solid ? c : rgba(c, 0.13), border: `2.5px solid ${rgba(c, 0.75)}`, ...style}}>{children}</span>
);

/** An SVG path that draws itself 0..1. */
export const Draw: React.FC<{d: string; p: number; c?: string; w?: number; len?: number; dash?: string; o?: number; fill?: string; cap?: 'round' | 'butt'}> = ({d, p, c = C.text, w = 4, len = 3000, dash, o = 1, fill = 'none', cap = 'round'}) => {
  if (p <= 0) return null;
  if (dash) return <path d={d} fill={fill} stroke={c} strokeWidth={w} strokeDasharray={dash} opacity={o * clamp01(p * 3)} strokeLinecap={cap} strokeLinejoin="round" />;
  return <path d={d} fill={fill} stroke={c} strokeWidth={w} strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - clamp01(p))} opacity={o} strokeLinecap={cap} strokeLinejoin="round" />;
};

/** SVG text with explicit colour. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; mono?: boolean; a?: 'start' | 'middle' | 'end'; o?: number; children?: React.ReactNode; ls?: number}> = ({x, y, s = 28, c = C.text, w = 700, mono, a = 'start', o = 1, children, ls}) => (
  <text x={x} y={y} fill={c} fontFamily={mono ? MONO : FONT} fontWeight={w} fontSize={s} textAnchor={a} opacity={o} letterSpacing={ls}>{children}</text>
);

/** ✓ or ✗ with its colour, never colour alone. */
export const Mark: React.FC<{x: number; y: number; ok: boolean; s?: number; o?: number}> = ({x, y, ok, s = 44, o = 1}) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={s * 0.62} fill={rgba(ok ? C.green : C.red, 0.16)} stroke={ok ? C.green : C.red} strokeWidth={3} />
    <text x={x} y={y + s * 0.36} fill={ok ? C.green : C.red} fontFamily={FONT} fontWeight={800} fontSize={s} textAnchor="middle">{ok ? '✓' : '✗'}</text>
  </g>
);

// ---------------------------------------------------------------- find tags (string-coloured paper tags tied with string)
/** A string-coloured paper tag with dark text, tied by a string to (tx, ty). p 0..1 draws it in. */
export const FindTag: React.FC<{x: number; y: number; tx?: number; ty?: number; p?: number; s?: number; mono?: boolean; children: React.ReactNode; w?: number; sw?: number}> = ({x, y, tx, ty, p = 1, s = 28, mono, children, w, sw = 2.5}) => {
  if (p <= 0) return null;
  const chars = typeof children === 'string' ? children.length : 12;
  const W = w ?? Math.max(90, chars * s * (mono ? 0.62 : 0.52) + 54);
  const H = s * 1.5;
  const sc = 0.6 + 0.4 * clamp01(p * 1.5);
  return (
    <g opacity={clamp01(p * 1.6)}>
      {tx !== undefined && ty !== undefined ? <path d={`M${tx},${ty} Q${(tx + x) / 2},${Math.max(ty, y + H / 2) + 30} ${x + 14},${y + H / 2}`} fill="none" stroke={STRING} strokeWidth={sw} /> : null}
      <g transform={`translate(${x},${y}) scale(${sc})`}>
        <path d={`M14,0 L${W},0 L${W},${H} L14,${H} L0,${H / 2} Z`} fill={STRING} stroke={rgba('#000000', 0.25)} strokeWidth={1.5} />
        <circle cx={16} cy={H / 2} r={4.5} fill={C.bg} />
        <text x={30} y={H * 0.68} fill={INK} fontFamily={mono ? MONO : FONT} fontWeight={700} fontSize={s}>{children}</text>
      </g>
    </g>
  );
};

/** A peg driven into the ground (top view: a small square with a cross). */
export const Peg: React.FC<{x: number; y: number; p?: number; s?: number}> = ({x, y, p = 1, s = 1}) => p <= 0 ? null : (
  <g opacity={clamp01(p * 2)} transform={`translate(${x},${y - (1 - clamp01(p)) * 40}) scale(${s})`}>
    <rect x={-8} y={-8} width={16} height={16} rx={2} fill={SOIL} stroke={STRING} strokeWidth={2.5} />
    <line x1={-5} y1={-5} x2={5} y2={5} stroke={STRING} strokeWidth={2} /><line x1={5} y1={-5} x2={-5} y2={5} stroke={STRING} strokeWidth={2} />
  </g>
);

// ---------------------------------------------------------------- schematic symbols (local, centred, copper on dark)
export type SymKind = 'cap' | 'res' | 'resh' | 'led' | 'diode' | 'gnd' | 'sw' | 'pwr' | 'ind' | 'inv' | 'opamp' | 'btn' | 'pu' | 'pd' | 'tp' | 'wires' | 'and' | 'or' | 'not' | 'nand' | 'nor';
/** Draws one schematic symbol centred on (0,0), roughly 60 px tall at s = 1. Vertical unless the name says h. */
export const Sym: React.FC<{k: SymKind; x: number; y: number; s?: number; c?: string; b?: string; o?: number; w?: number; lit?: number}> = ({k, x, y, s = 1, c = C.copper, b = C.slate, o = 1, w = 3, lit = 0}) => {
  const L = lit > 0 ? mix(c, C.gold, lit) : c;
  const st = {stroke: L, strokeWidth: w / s * s, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  const zig = 'M0,-30 L0,-18 L-9,-14 L9,-6 L-9,2 L9,10 L-9,18 L0,22 L0,30';
  let g: React.ReactNode = null;
  if (k === 'cap') g = <><path d="M0,-30 L0,-6 M0,6 L0,30" {...st} /><path d="M-16,-6 L16,-6 M-16,6 L16,6" {...st} stroke={b} strokeWidth={w + 1} /></>;
  else if (k === 'res') g = <path d={zig} {...st} />;
  else if (k === 'resh') g = <path d={zig} {...st} transform="rotate(90)" />;
  else if (k === 'ind') g = <path d="M0,-30 L0,-20 C14,-20 14,-8 0,-8 C14,-8 14,4 0,4 C14,4 14,16 0,16 L0,30" {...st} />;
  else if (k === 'diode') g = <><path d="M-30,0 L30,0" {...st} /><path d="M-10,-12 L-10,12 L10,0 Z" {...st} stroke={b} fill={rgba(b, 0.2)} /><path d="M10,-12 L10,12" {...st} stroke={b} /></>;
  else if (k === 'led') g = <><path d="M0,-30 L0,30" {...st} /><path d="M-12,-8 L12,-8 L0,10 Z" {...st} stroke={b} fill={rgba(b, 0.2)} /><path d="M-12,10 L12,10" {...st} stroke={b} /><path d="M14,-4 L24,-12 M18,4 L28,-4" {...st} stroke={b} strokeWidth={2.5} /><path d="M24,-12 L19,-11 M24,-12 L23,-7 M28,-4 L23,-3 M28,-4 L27,1" {...st} stroke={b} strokeWidth={2.5} /></>;
  else if (k === 'gnd') g = <><path d="M0,-20 L0,0" {...st} /><path d="M-16,0 L16,0 M-10,7 L10,7 M-4,14 L4,14" {...st} /></>;
  else if (k === 'pwr') g = <><path d="M0,20 L0,-4" {...st} /><path d="M-10,6 L0,-12 L10,6" {...st} /><path d="M-14,-12 L14,-12" {...st} /></>;
  else if (k === 'sw') g = <><path d="M-30,0 L-12,0 M12,0 L30,0" {...st} /><path d="M-12,0 L12,-14" {...st} stroke={b} /><circle cx={-12} cy={0} r={3} fill={L} /><circle cx={12} cy={0} r={3} fill={L} /></>;
  else if (k === 'btn') g = <><path d="M-30,0 L-14,0 M14,0 L30,0" {...st} /><path d="M-14,-10 L14,-10 M0,-10 L0,-22 M-8,-22 L8,-22" {...st} stroke={b} /><circle cx={-14} cy={0} r={3} fill={L} /><circle cx={14} cy={0} r={3} fill={L} /></>;
  else if (k === 'inv') g = <><path d="M-30,0 L-14,0 M18,0 L30,0" {...st} /><path d="M-14,-14 L-14,14 L10,0 Z" {...st} stroke={b} fill={rgba(b, 0.15)} /><circle cx={14} cy={0} r={4} {...st} stroke={b} /></>;
  else if (k === 'opamp') g = <><path d="M-30,-8 L-16,-8 M-30,8 L-16,8 M16,0 L30,0" {...st} /><path d="M-16,-20 L-16,20 L16,0 Z" {...st} stroke={b} fill={rgba(b, 0.15)} /><path d="M-12,-8 L-6,-8 M-12,8 L-6,8 M-9,5 L-9,11" stroke={b} strokeWidth={2} /></>;
  else if (k === 'pu') g = <><path d="M0,-30 L0,-24" {...st} /><path d="M-10,-24 L10,-24" {...st} /><path d={'M0,-24 L0,-16 L-7,-13 L7,-7 L-7,-1 L7,5 L0,8 L0,14'} {...st} /><circle cx={0} cy={18} r={4} fill={L} /><path d="M0,18 L0,30" {...st} /></>;
  else if (k === 'pd') g = <><path d="M0,-30 L0,-18" {...st} /><circle cx={0} cy={-18} r={4} fill={L} /><path d={'M0,-18 L0,-12 L-7,-9 L7,-3 L-7,3 L7,9 L0,12 L0,18'} {...st} /><path d="M-12,18 L12,18 M-7,24 L7,24 M-2,30 L2,30" {...st} /></>;
  else if (k === 'tp') g = <><path d="M0,30 L0,4" {...st} /><circle cx={0} cy={-6} r={10} {...st} /></>;
  else if (k === 'wires') g = <><path d="M-26,0 L26,0 M0,-26 L0,0" {...st} /><circle cx={0} cy={0} r={5} fill={L} /></>;
  else {
    // logic gates, input lines from the left
    const body = k === 'and' || k === 'nand' ? 'M-14,-16 L2,-16 A16,16 0 0 1 2,16 L-14,16 Z'
      : k === 'or' || k === 'nor' ? 'M-16,-16 Q-4,-16 18,0 Q-4,16 -16,16 Q-8,0 -16,-16 Z'
      : 'M-14,-14 L-14,14 L12,0 Z';
    const bub = k === 'nand' || k === 'nor' || k === 'not';
    const ox = k === 'not' ? 12 : 18;
    g = <>{k === 'not' ? <path d="M-30,0 L-14,0" {...st} /> : <path d="M-30,-8 L-12,-8 M-30,8 L-12,8" {...st} />}<path d={body} {...st} stroke={b} fill={rgba(b, 0.15)} />{bub ? <circle cx={ox + 4} cy={0} r={4} {...st} stroke={b} /> : null}<path d={`M${bub ? ox + 8 : ox},0 L30,0`} {...st} /></>;
  }
  return <g opacity={o} transform={`translate(${x},${y}) scale(${s})`}>{g}</g>;
};

// ---------------------------------------------------------------- the site page (recurring 1), local 1600 × 880
export const PW = 1600, PH = 880;
export const PROC = {x: 600, y: 220, w: 300, h: 440};
export const pinY = (i: number) => 240 + i * 36; // left and right pin rows of the processor
const J1 = {x: 250, y: 280, w: 90, h: 360};
const SER = {x: 1130, y: 40, w: 130, h: 130};
const J5 = {x: 1370, y: 20, w: 70, h: 200};
const REG = {x: 300, y: 722, w: 100, h: 76};
const J3 = {x: 50, y: 718, w: 40, h: 52}, J4 = {x: 50, y: 798, w: 40, h: 52};
const LEDX = [1080, 1210, 1340];
export const R1X = 520;
/** The small symbols of the page, in page coordinates. */
export const SYMS: {k: SymKind; x: number; y: number; r?: number}[] = [
  ...[0, 1, 2, 3, 4, 5].map(i => ({k: 'cap' as SymKind, x: 650 + 60 * i, y: 110})),
  {k: 'cap', x: 1170, y: 236}, {k: 'cap', x: 1230, y: 236},
  ...LEDX.map(x => ({k: 'res' as SymKind, x, y: 756})),
  {k: 'res', x: R1X, y: 668},
  ...LEDX.map(x => ({k: 'led' as SymKind, x, y: 812})),
  {k: 'diode', x: 165, y: 744}, {k: 'diode', x: 165, y: 824},
  {k: 'sw', x: 245, y: 744},
  {k: 'gnd', x: R1X, y: 718}, ...LEDX.map(x => ({k: 'gnd' as SymKind, x, y: 862})), {k: 'gnd', x: 350, y: 838},
];
export const SYM_R1 = 11; // index of R1 in SYMS
/** Page boxes with their wire counts' heat (the survey). */
export const BOXES = {proc: PROC, j1: J1, ser: SER, j5: J5, reg: REG, j3: J3, j4: J4};
export const HEAT: Record<string, number> = {proc: 1, j1: 0.72, ser: 0.58, j5: 0.44, reg: 0.34, j3: 0.18, j4: 0.18};
export const GRID_COLS = 'ABCDEF', GRID_ROWS = 4;
export const sqRect = (sq: string) => {
  const c = GRID_COLS.indexOf(sq[0]), r = +sq.slice(1) - 1;
  return {x: (c * PW) / 6, y: (r * PH) / 4, w: PW / 6, h: PH / 4};
};

type SiteProps = {
  x?: number; y?: number; s?: number; o?: number;
  /** element highlights 0..1: proc text caps j1 jtag r1 power serial j5 serw leds ledw bus */
  lit?: Record<string, number>;
  dim?: number;
  kinds?: {boxes?: number; wires?: number; syms?: number};
  hideSyms?: boolean | number[];
  grid?: number;
  sq?: Record<string, number>; // grid squares brightened
  film?: number; cleared?: Record<string, number>;
  heat?: number; // 0..1 cross-fade into greys by wire count
  labels?: number;
  nets?: number; // net-label glow
  busOut?: number; // bundles running off the page edge
  textSharp?: number;
  litC?: string;
  children?: React.ReactNode; // drawn in page coordinates, above the page, below film
};
export const SitePage: React.FC<SiteProps> = ({x = 0, y = 0, s = 1, o = 1, lit = {}, dim = 0, kinds = {}, hideSyms, grid = 0, sq = {}, film = 0, cleared = {}, heat = 0, labels = 0, nets = 0, busOut = 0, textSharp = 0.5, litC = C.gold, children}) => {
  if (o <= 0) return null;
  const L = (id: string) => lit[id] || 0;
  const op = (id: string) => 1 - dim * 0.82 * (1 - L(id));
  const kb = kinds.boxes ?? 1, kw = kinds.wires ?? 1, ks = kinds.syms ?? 1;
  const wireC = (id: string) => mix(heat > 0 ? mix(C.copper, '#2a2a2a', heat) : C.copper, litC, L(id));
  const grey = (h: number) => { const v = Math.round(lerp(60, 250, h)); return `rgb(${v},${v},${v})`; };
  const boxFill = (id: string) => heat > 0 ? mix(rgba(C.slate, 0.12), grey(HEAT[id]), heat) : rgba(C.slate, 0.12 + 0.2 * L(id));
  const boxStroke = (id: string) => heat > 0 ? mix(C.slate, grey(HEAT[id]), heat) : mix(C.slate, litC, L(id) * 0.6);
  const ww = 3;
  const wire = (d: string, id: string, extra: number = 1) => <path d={d} fill="none" stroke={wireC(id)} strokeWidth={ww + 1.5 * L(id)} strokeLinejoin="round" opacity={op(id) * kw * extra} />;
  const box = (id: string, b: {x: number; y: number; w: number; h: number}, rx = 6) => <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={rx} fill={boxFill(id)} stroke={boxStroke(id)} strokeWidth={4} opacity={op(id) * kb} />;
  const hidden = (i: number) => hideSyms === true || (Array.isArray(hideSyms) && hideSyms.includes(i));
  const symId = (i: number) => i < 6 ? 'caps' : i < 8 ? 'serial' : i < 11 ? 'leds' : i === 11 ? 'r1' : i < 15 ? 'leds' : i < 18 ? 'power' : i === 18 ? 'r1' : i < 22 ? 'leds' : 'power';
  const lab = (t: string, lx: number, ly: number, id: string, a: 'start' | 'middle' | 'end' = 'middle', sz = 26) => labels > 0 ? <Tx x={lx} y={ly} s={sz} mono c={mix(C.dim, C.text, L(id))} a={a} o={labels * op(id)}>{t}</Tx> : null;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      {/* sheet edge */}
      <rect x={-14} y={-14} width={PW + 28} height={PH + 28} rx={10} fill={rgba('#0d0f13', 0.7)} stroke={rgba(C.line, 0.9)} strokeWidth={2} />
      {/* comment block, corner A1 */}
      <g opacity={op('text') * lerp(0.35, 1, textSharp)}>
        <rect x={34} y={30} width={226} height={160} rx={6} fill="none" stroke={mix(C.dim, C.blue, L('text'))} strokeWidth={2} strokeDasharray="6 5" />
        <text x={46} y={64} fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={24}>Processor I/Os</text>
        {[0, 1, 2, 3].map(i => <rect key={i} x={46} y={86 + i * 24} width={[180, 150, 196, 120][i]} height={9} rx={4} fill={rgba(C.dim, 0.5)} />)}
      </g>
      {/* caps row (top) */}
      {wire('M620,70 L1000,70 M620,150 L1000,150', 'caps')}
      {/* JTAG wires J1 → processor */}
      {[0, 1, 2, 3, 4, 5].map(i => <React.Fragment key={i}>{wire(`M340,${298 + 36 * i} L470,${298 + 36 * i} L470,${pinY(i + 2)} L574,${pinY(i + 2)}`, 'jtag')}</React.Fragment>)}
      {/* R1 to ground */}
      {wire(`M574,${pinY(10)} L${R1X},${pinY(10)} L${R1X},638 M${R1X},698 L${R1X},700`, 'r1')}
      {/* power in → processor */}
      {wire(`M90,744 L135,744 M195,744 L215,744 M275,744 L300,744 M90,824 L135,824 M195,824 L230,824 L230,744 M400,760 L440,760 L440,776 L580,776 L580,700 L640,700 L640,686 M350,798 L350,818`, 'power')}
      {/* serial wires */}
      {wire(`M926,${pinY(0)} L1060,${pinY(0)} L1060,90 L1130,90 M926,${pinY(1)} L1090,${pinY(1)} L1090,130 L1130,130`, 'serw')}
      {wire('M1260,80 L1370,80 M1260,120 L1370,120 M1260,160 L1370,160 M1150,206 L1250,206 M1200,170 L1200,206', 'serial')}
      {/* buses: address (upper) and data (lower) bundles running right */}
      {[2, 3, 4, 5, 6].map((pi, k) => <React.Fragment key={'a' + k}>{wire(`M926,${pinY(pi)} L975,${pinY(pi)} L1030,${318 + 9 * k} L${lerp(1560, 2300, busOut)},${318 + 9 * k}`, 'bus')}</React.Fragment>)}
      {[7, 8, 9, 10, 11].map((pi, k) => <React.Fragment key={'d' + k}>{wire(`M926,${pinY(pi)} L975,${pinY(pi)} L1030,${552 + 9 * k} L${lerp(1560, 2300, busOut)},${552 + 9 * k}`, 'bus')}</React.Fragment>)}
      {/* LED wires */}
      {LEDX.map((lx, k) => <React.Fragment key={'l' + k}>{wire(`M${760 + 40 * k},686 L${760 + 40 * k},${704 + 12 * k} L${lx},${704 + 12 * k} L${lx},726 M${lx},786 L${lx},782 M${lx},842 L${lx},842`, 'ledw')}</React.Fragment>)}
      {/* processor */}
      {box('proc', PROC, 8)}
      {Array.from({length: 12}, (_, i) => (
        <g key={i} opacity={op('proc') * kb}>
          <line x1={574} y1={pinY(i)} x2={600} y2={pinY(i)} stroke={wireC('proc')} strokeWidth={4} />
          <line x1={900} y1={pinY(i)} x2={926} y2={pinY(i)} stroke={wireC('proc')} strokeWidth={4} />
        </g>
      ))}
      {Array.from({length: 6}, (_, i) => <line key={'b' + i} x1={640 + 40 * i} y1={660} x2={640 + 40 * i} y2={686} stroke={wireC('proc')} strokeWidth={4} opacity={op('proc') * kb} />)}
      {/* J1 debug header, 2 × 10 */}
      {box('j1', J1, 6)}
      {Array.from({length: 20}, (_, i) => <circle key={i} cx={J1.x + 28 + (i % 2) * 34} cy={J1.y + 18 + Math.floor(i / 2) * 36} r={7} fill="none" stroke={wireC('j1')} strokeWidth={3} opacity={op('j1') * kb} />)}
      {/* Power In area */}
      <rect x={28} y={690} width={432} height={180} rx={8} fill="none" stroke={rgba(C.dim, 0.6)} strokeWidth={2} strokeDasharray="10 7" opacity={op('power') * kb} />
      {box('j3', J3, 4)}{box('j4', J4, 4)}{box('reg', REG, 6)}
      {/* serial chip and J5 (9-pin, D-shaped) */}
      {box('ser', SER, 6)}
      <path d={`M${J5.x},${J5.y} L${J5.x + J5.w},${J5.y + 18} L${J5.x + J5.w},${J5.y + J5.h - 18} L${J5.x},${J5.y + J5.h} Z`} fill={boxFill('j5')} stroke={boxStroke('j5')} strokeWidth={4} strokeLinejoin="round" opacity={op('j5') * kb} />
      {Array.from({length: 9}, (_, i) => <circle key={i} cx={J5.x + (i % 2 ? 46 : 24)} cy={J5.y + 30 + i * 18} r={5} fill={wireC('j5')} opacity={op('j5') * kb} />)}
      {/* the small symbols */}
      {SYMS.map((sy, i) => hidden(i) ? null : <Sym key={i} k={sy.k} x={sy.x} y={sy.y} s={sy.k === 'gnd' ? 0.9 : 1} o={op(symId(i)) * ks} lit={L(symId(i)) * (symId(i) === 'r1' ? 1 : 0)} />)}
      {/* designators and net labels */}
      {lab('J1', J1.x + J1.w / 2, J1.y - 14, 'j1')}
      {lab('J3', J3.x + J3.w / 2, J3.y - 8, 'power', 'middle', 22)}
      {lab('J4', J4.x + J4.w / 2, J4.y + J4.h + 22, 'power', 'middle', 22)}
      {labels > 0 ? <Tx x={244} y={714} s={24} c={mix(C.dim, C.text, L('power'))} o={labels * op('power')} a="middle" w={700}>Power In</Tx> : null}
      {lab('J5', J5.x + J5.w / 2, J5.y + J5.h + 30, 'j5')}
      {lab('R1', R1X + 22, 660, 'r1', 'start')}
      {lab('100K', R1X + 22, 690, 'r1', 'start', 22)}
      {labels > 0 ? <g opacity={labels * op('serial')}>
        <rect x={1278} y={52} width={74} height={24} rx={4} fill={rgba(STRING, 0.85 * nets)} />
        <rect x={1278} y={92} width={74} height={24} rx={4} fill={rgba(STRING, 0.85 * nets)} />
        <Tx x={1315} y={72} s={22} mono a="middle" c={mix(mix(C.dim, C.text, L('serial')), INK, nets)}>TXD</Tx>
        <Tx x={1315} y={112} s={22} mono a="middle" c={mix(mix(C.dim, C.text, L('serial')), INK, nets)}>RXD</Tx>
      </g> : null}
      {children}
      {/* soil film over unread squares */}
      {film > 0 ? Array.from({length: 24}, (_, i) => {
        const sqn = GRID_COLS[i % 6] + (Math.floor(i / 6) + 1);
        const r = sqRect(sqn);
        const a = film * (1 - (cleared[sqn] || 0));
        return a > 0 ? <rect key={i} x={r.x} y={r.y} width={r.w} height={r.h} fill={SOIL} opacity={a * 0.78} /> : null;
      }) : null}
      {/* string grid */}
      {grid > 0 ? (
        <g opacity={grid}>
          {Object.entries(sq).map(([k, v]) => { const r = sqRect(k); return v > 0 ? <rect key={k} x={r.x} y={r.y} width={r.w} height={r.h} fill={rgba(STRING, 0.16 * v)} stroke={STRING} strokeWidth={3 * v} /> : null; })}
          {[1, 2, 3, 4, 5].map(i => <line key={'c' + i} x1={(i * PW) / 6} y1={0} x2={(i * PW) / 6} y2={PH} stroke={STRING} strokeWidth={1.6} opacity={0.55} />)}
          {[1, 2, 3].map(i => <line key={'r' + i} x1={0} y1={(i * PH) / 4} x2={PW} y2={(i * PH) / 4} stroke={STRING} strokeWidth={1.6} opacity={0.55} />)}
          <rect x={0} y={0} width={PW} height={PH} fill="none" stroke={STRING} strokeWidth={2} opacity={0.6} />
          {GRID_COLS.split('').map((ch, i) => <Tx key={ch} x={((i + 0.5) * PW) / 6} y={-24} s={26} c={STRING} a="middle">{ch}</Tx>)}
          {[1, 2, 3, 4].map(r => <Tx key={r} x={-30} y={((r - 0.5) * PH) / 4 + 9} s={26} c={STRING} a="middle">{r}</Tx>)}
        </g>
      ) : null}
    </g>
  );
};
/** Frame coordinates of a page point, for a page placed at (x, y) scale s. */
export const pg = (x: number, y: number, s: number, px: number, py: number) => ({x: x + px * s, y: y + py * s});

// ---------------------------------------------------------------- the board (recurring 2), local 720 × 460
export const BD = {
  w: 720, h: 460,
  proc: {x: 220, y: 140, w: 180, h: 180},
  chip2: {x: 480, y: 170, w: 110, h: 110},
  hdr: (i: number) => ({x: 150 + i * 40, y: 52}),
  led: {x: 630, y: 390}, btn: {x: 500, y: 392}, pled: {x: 84, y: 400}, tp: {x: 400, y: 396},
  procPwr: {x: 240, y: 130}, chip2Pwr: {x: 500, y: 160}, gnd: {x: 150, y: 52},
};
type BoardP = {x: number; y: number; s?: number; o?: number; procFace?: string; procGlow?: number; pins?: number; led?: number; pwr?: number; traces?: number; dimTraces?: number; hl?: string[]; tp?: number; chip2Off?: number; scorch?: number; children?: React.ReactNode};
const TRACES: Record<string, string> = {
  led: 'M400,300 L460,300 L560,340 L630,340 L630,372',
  btn: 'M400,280 L440,280 L440,392 L476,392',
  chip2a: 'M400,200 L480,200', chip2b: 'M400,230 L480,230', chip2c: 'M400,260 L480,260',
  h1: 'M250,140 L250,100 L190,100 L190,64', h2: 'M290,140 L290,90 L270,90 L270,64', h3: 'M330,140 L330,90 L350,90 L350,64', h4: 'M370,140 L370,100 L430,100 L430,64',
  pled: 'M84,382 L84,300 L220,300', gnd: 'M150,64 L150,120 L120,120 L120,330',
  tp: 'M400,310 L400,380',
};
export const Board: React.FC<BoardP> = ({x, y, s = 1, o = 1, procFace, procGlow = 0, pins = 0, led = 0, pwr = 1, traces = 1, dimTraces = 0, hl = [], tp = 0, chip2Off = 0, scorch = 0, children}) => {
  if (o <= 0) return null;
  const P = BD.proc, Q = BD.chip2;
  const pinC = mix(C.copper, C.gold, pins);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <rect x={0} y={0} width={BD.w} height={BD.h} rx={22} fill="#1d2a26" stroke={C.slate} strokeWidth={4} />
      <rect x={10} y={10} width={BD.w - 20} height={BD.h - 20} rx={16} fill="none" stroke={rgba(C.slate, 0.25)} strokeWidth={2} />
      {[[24, 24], [BD.w - 24, 24], [24, BD.h - 24], [BD.w - 24, BD.h - 24]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={8} fill={C.bg} stroke={C.slate} strokeWidth={2} />)}
      {/* traces */}
      {Object.entries(TRACES).map(([k, d]) => (k === 'tp' && tp <= 0) ? null : <path key={k} d={d} fill="none" stroke={hl.includes(k) ? C.gold : C.copper} strokeWidth={hl.includes(k) ? 6 : 4} strokeLinejoin="round" opacity={(hl.includes(k) ? 1 : traces * (1 - 0.8 * dimTraces)) * (k === 'tp' ? tp : 1)} />)}
      {/* header row */}
      {Array.from({length: 10}, (_, i) => { const h = BD.hdr(i); return <rect key={i} x={h.x - 10} y={h.y - 10} width={20} height={20} rx={3} fill={rgba(C.copper, 0.3)} stroke={pinC} strokeWidth={3} />; })}
      {/* processor */}
      {Array.from({length: 8}, (_, i) => {
        const t = P.y + 14 + i * 22, u = P.x + 14 + i * 22;
        return <g key={i} stroke={pinC} strokeWidth={4}><line x1={P.x - 12} y1={t} x2={P.x} y2={t} /><line x1={P.x + P.w} y1={t} x2={P.x + P.w + 12} y2={t} /><line x1={u} y1={P.y - 12} x2={u} y2={P.y} /><line x1={u} y1={P.y + P.h} x2={u} y2={P.y + P.h + 12} /></g>;
      })}
      <rect x={P.x} y={P.y} width={P.w} height={P.h} rx={8} fill={procFace ? mix('#2b3039', procFace, 0.35 + 0.25 * procGlow) : '#2b3039'} stroke={procFace ? mix(C.slate, procFace, 0.8) : C.slate} strokeWidth={4} />
      <circle cx={P.x + 18} cy={P.y + 18} r={5} fill={rgba(C.slate, 0.6)} />
      {/* second chip */}
      {Array.from({length: 5}, (_, i) => { const t = Q.y + 13 + i * 21; return <g key={i} stroke={pinC} strokeWidth={4}><line x1={Q.x - 10} y1={t} x2={Q.x} y2={t} /><line x1={Q.x + Q.w} y1={t} x2={Q.x + Q.w + 10} y2={t} /></g>; })}
      <line x1={Q.x + 20} y1={Q.y - 10} x2={Q.x + 20} y2={Q.y} stroke={pinC} strokeWidth={4} />
      <rect x={Q.x} y={Q.y} width={Q.w} height={Q.h} rx={6} fill={mix('#2b3039', '#15171b', chip2Off)} stroke={C.slate} strokeWidth={4} />
      {/* LED, button, power LED, test point */}
      <circle cx={BD.led.x} cy={BD.led.y} r={16} fill={mix('#3a3420', C.gold, led)} stroke={C.slate} strokeWidth={3} />
      {led > 0 ? <circle cx={BD.led.x} cy={BD.led.y} r={34} fill={rgba(C.gold, 0.22 * led)} /> : null}
      <rect x={BD.btn.x - 24} y={BD.btn.y - 24} width={48} height={48} rx={6} fill="#2b3039" stroke={C.slate} strokeWidth={3} />
      <circle cx={BD.btn.x} cy={BD.btn.y} r={13} fill={rgba(C.slate, 0.5)} stroke={C.slate} strokeWidth={2} />
      <circle cx={BD.pled.x} cy={BD.pled.y} r={11} fill={mix('#3a3420', C.gold, pwr)} stroke={C.slate} strokeWidth={3} />
      {pwr > 0 ? <circle cx={BD.pled.x} cy={BD.pled.y} r={24} fill={rgba(C.gold, 0.22 * pwr)} /> : null}
      {tp > 0 ? <g opacity={tp}><line x1={BD.tp.x} y1={BD.tp.y} x2={BD.tp.x} y2={BD.tp.y - 16} stroke={C.copper} strokeWidth={4} /><circle cx={BD.tp.x} cy={BD.tp.y - 26} r={11} fill="none" stroke={C.copper} strokeWidth={5} /></g> : null}
      {scorch > 0 ? <g opacity={scorch}><circle cx={BD.hdr(6).x} cy={BD.hdr(6).y} r={22} fill="#0b0b0b" opacity={0.8} /><circle cx={BD.hdr(6).x} cy={BD.hdr(6).y} r={12} fill="#000" /></g> : null}
      {children}
    </g>
  );
};
/** Frame coordinates of a board point. */
export const bp = (x: number, y: number, s: number, p: {x: number; y: number}) => ({x: x + p.x * s, y: y + p.y * s});

// ---------------------------------------------------------------- the finds tray (recurring 3)
export const Tray: React.FC<{x: number; y: number; w: number; h: number; n: number; o?: number}> = ({x, y, w, h, n, o = 1}) => o <= 0 ? null : (
  <g opacity={o}>
    <rect x={x} y={y} width={w} height={h} rx={14} fill={rgba(SOIL, 0.32)} stroke={SOIL} strokeWidth={5} />
    {Array.from({length: n - 1}, (_, i) => <line key={i} x1={x + ((i + 1) * w) / n} y1={y + 8} x2={x + ((i + 1) * w) / n} y2={y + h - 8} stroke={SOIL} strokeWidth={4} />)}
  </g>
);
export const trayCell = (x: number, y: number, w: number, h: number, n: number, i: number) => ({x: x + ((i + 0.5) * w) / n, y: y + h / 2});

// ---------------------------------------------------------------- the scope panel (recurring 4)
/** Screen W × H (10 × 8 divisions) inside a slate instrument; children are SVG in screen-local coordinates. */
export const Scope: React.FC<{x: number; y: number; W?: number; H?: number; o?: number; fx?: any[]; buttons?: string[]; lit?: Record<string, number>; red?: Record<string, number>; knobs?: {t?: number; v?: number; p?: number}; ring?: string; knobLabels?: boolean; grid?: number; screenStyle?: React.CSSProperties; children?: React.ReactNode; over?: React.ReactNode; leads?: boolean}> =
  ({x, y, W = 1000, H = 640, o = 1, fx = [], buttons = [], lit = {}, red = {}, knobs = {}, ring, knobLabels = true, grid = 1, screenStyle, children, over, leads}) => {
    if (o <= 0) return null;
    const pad = 28, ctl = 120;
    const BW = W + 2 * pad, BH = H + pad + ctl;
    const kn = [['t', 'time/div'], ['v', 'volts/div'], ['p', 'position']] as const;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: BW, height: BH, opacity: o}}>
        <svg width={BW} height={BH} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <rect x={0} y={0} width={BW} height={BH} rx={26} fill="#2a2f39" stroke={C.slate} strokeWidth={4} />
          <rect x={pad - 6} y={pad - 6} width={W + 12} height={H + 12} rx={12} fill="#05070a" stroke={rgba(C.slate, 0.5)} strokeWidth={2} />
          {kn.map(([k, label], i) => {
            const cx = pad + 70 + i * 150, cy = H + pad + 58;
            const a = (knobs[k] ?? 0) - 90;
            return (
              <g key={k}>
                {ring === k ? <circle cx={cx} cy={cy} r={44} fill="none" stroke={C.gold} strokeWidth={4} /> : null}
                <circle cx={cx} cy={cy} r={30} fill="#3a404d" stroke={C.slate} strokeWidth={3} />
                <line x1={cx} y1={cy} x2={cx + 24 * Math.cos((a * Math.PI) / 180)} y2={cy + 24 * Math.sin((a * Math.PI) / 180)} stroke={C.text} strokeWidth={4} strokeLinecap="round" />
                {knobLabels ? <text x={cx + 44} y={cy + 8} fill={C.dim} fontFamily={FONT} fontSize={0.1} /> : null}
              </g>
            );
          })}
          {buttons.map((b, i) => {
            const bw = 132, bx = BW - pad - (buttons.length - i) * (bw + 16), by = H + pad + 30;
            const l = lit[b] || 0, r = red[b] || 0;
            const col = r > 0 ? C.red : C.gold;
            return (
              <g key={b}>
                <rect x={bx} y={by} width={bw} height={58} rx={12} fill={mix('#3a404d', rgba(col, 0.35), Math.max(l, r))} stroke={mix(C.slate, col, Math.max(l, r))} strokeWidth={r > 0 ? 5 : 3} />
                <text x={bx + bw / 2} y={by + 39} fill={mix(C.dim, C.text, Math.max(l, r))} fontFamily={MONO} fontWeight={700} fontSize={26} textAnchor="middle">{b}</text>
              </g>
            );
          })}
          {leads ? <path d={`M${BW - 60},${BH} q0,40 -60,50`} fill="none" stroke={C.slate} strokeWidth={6} /> : null}
        </svg>
        <Fx x={pad} y={pad} w={W} h={H} effects={fx} style={screenStyle}>
          <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
            <rect x={0} y={0} width={W} height={H} fill="#05070a" />
            <ScreenGrid W={W} H={H} o={grid} />
            {children}
          </svg>
        </Fx>
        {over ? <svg width={W} height={H} style={{position: 'absolute', left: pad, top: pad, overflow: 'visible'}}>{over}</svg> : null}
      </div>
    );
  };
export const ScreenGrid: React.FC<{W: number; H: number; o?: number}> = ({W, H, o = 1}) => (
  <g opacity={o}>
    {Array.from({length: 11}, (_, i) => <line key={'v' + i} x1={(i * W) / 10} y1={0} x2={(i * W) / 10} y2={H} stroke={rgba(C.slate, i === 5 ? 0.38 : 0.18)} strokeWidth={i === 5 ? 2 : 1.5} />)}
    {Array.from({length: 9}, (_, i) => <line key={'h' + i} x1={0} y1={(i * H) / 8} x2={W} y2={(i * H) / 8} stroke={rgba(C.slate, i === 4 ? 0.38 : 0.18)} strokeWidth={i === 4 ? 2 : 1.5} />)}
  </g>
);
/** A polyline path from a function over 0..1 of screen width. */
export const tracePath = (W: number, f: (u: number) => number, n = 400, u0 = 0, u1 = 1) => {
  let d = '';
  for (let i = 0; i <= n; i++) { const u = u0 + ((u1 - u0) * i) / n; d += (i ? 'L' : 'M') + (u * W).toFixed(1) + ',' + f(u).toFixed(1); }
  return d;
};
/** A square pulse train: high when frac(u * n + ph) < duty. */
export const sq = (u: number, n: number, duty = 0.5, ph = 0) => (((u * n + ph) % 1) + 1) % 1 < duty ? 1 : 0;

// ---------------------------------------------------------------- the meter
/** Digital multimeter: readout, dial with V, Ω (beep) and mA. pos 0..2 (fractions turn the knob). Jacks at local (-50, 190) and (50, 190). */
export const Meter: React.FC<{x: number; y: number; s?: number; o?: number; pos?: number; read?: string; unit?: string; lit?: number[]; dimOthers?: number; beep?: number; c?: string; nano?: boolean}> =
  ({x, y, s = 1, o = 1, pos = -1, read = '', unit = '', lit = [], dimOthers = 0, beep = 0, nano}) => {
    if (o <= 0) return null;
    const marks = nano ? [['nA', -40]] as [string, number][] : [['V', -50], ['Ω', 0], ['mA', 50]] as [string, number][];
    const ang = pos < 0 ? 180 : lerp(-50, 50, pos / 2);
    return (
      <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
        <rect x={-130} y={-210} width={260} height={430} rx={30} fill="#2a2f39" stroke={C.slate} strokeWidth={4} />
        <rect x={-104} y={-186} width={208} height={92} rx={10} fill="#0d0f0a" stroke={rgba(C.slate, 0.5)} strokeWidth={2} />
        <text x={read.length > 6 ? 0 : 30} y={-122} fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={read.length > 8 ? 30 : read.length > 6 ? 36 : 50} textAnchor={read.length > 6 ? 'middle' : 'end'}>{read}</text>
        {read.length <= 6 ? <text x={44} y={-124} fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={30}>{unit}</text> : null}
        {/* other markings, dim */}
        <g opacity={1 - 0.75 * dimOthers}>
          {[-150, -120, 120, 150, 180, 90, -90].map(a => <line key={a} x1={62 * Math.sin((a * Math.PI) / 180)} y1={30 - 62 * Math.cos((a * Math.PI) / 180)} x2={72 * Math.sin((a * Math.PI) / 180)} y2={30 - 72 * Math.cos((a * Math.PI) / 180)} stroke={C.dim} strokeWidth={3} />)}
          <text x={0} y={140} fill={C.dim} fontFamily={MONO} fontWeight={700} fontSize={24} textAnchor="middle">OFF</text>
        </g>
        <circle cx={0} cy={30} r={54} fill="#3a404d" stroke={C.slate} strokeWidth={4} />
        <line x1={0} y1={30} x2={46 * Math.sin((ang * Math.PI) / 180)} y2={30 - 46 * Math.cos((ang * Math.PI) / 180)} stroke={C.text} strokeWidth={7} strokeLinecap="round" />
        {marks.map(([m, a], i) => {
          const l = lit.includes(i) ? 1 : 0;
          const rx = 92 * Math.sin((a * Math.PI) / 180), ry = 30 - 92 * Math.cos((a * Math.PI) / 180);
          return (
            <g key={m}>
              <text x={rx} y={ry + 10} fill={l ? C.gold : C.dim} fontFamily={MONO} fontWeight={700} fontSize={30} textAnchor="middle">{m}</text>
              {m === 'Ω' ? <g opacity={0.4 + 0.6 * Math.max(l * 0.6, beep)}>{[0, 1].map(k => <path key={k} d={`M${rx + 22 + k * 8},${ry - 14} q8,10 0,20`} fill="none" stroke={beep > 0 ? C.gold : l ? C.gold : C.dim} strokeWidth={3} />)}</g> : null}
            </g>
          );
        })}
        <circle cx={-50} cy={190} r={14} fill="#111" stroke={C.slate} strokeWidth={3} />
        <circle cx={50} cy={190} r={14} fill="#3a1414" stroke={C.slate} strokeWidth={3} />
      </g>
    );
  };
/** A probe on a lead: the lead curves from (ax, ay) to the probe's handle; the tip is at (tx, ty). */
export const Probe: React.FC<{ax: number; ay: number; tx: number; ty: number; c: string; sag?: number; o?: number; ang?: number}> = ({ax, ay, tx, ty, c, sag = 120, o = 1, ang = 0}) => {
  if (o <= 0) return null;
  const r = (ang * Math.PI) / 180;
  const hx = tx - 90 * Math.sin(r), hy = ty - 90 * Math.cos(r);
  return (
    <g opacity={o}>
      <path d={`M${ax},${ay} C${ax},${ay + sag} ${hx},${hy - sag} ${hx},${hy}`} fill="none" stroke={c} strokeWidth={6} strokeLinecap="round" />
      <g transform={`translate(${tx},${ty}) rotate(${-ang})`}>
        <rect x={-9} y={-92} width={18} height={66} rx={8} fill={c} stroke="#000" strokeWidth={1.5} />
        <rect x={-12} y={-30} width={24} height={8} rx={3} fill={c} />
        <line x1={0} y1={-22} x2={0} y2={0} stroke="#cfd3da" strokeWidth={4} strokeLinecap="round" />
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- flat icons (SVG, centred, ~100 px at s = 1, thin outlines)
type IP = {x: number; y: number; s?: number; c?: string; o?: number; r?: number};
const G: React.FC<IP & {children: React.ReactNode}> = ({x, y, s = 1, o = 1, r = 0, children}) => o <= 0 ? null : <g opacity={o} transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>{children}</g>;
const sw = 4;
export const IconLunch: React.FC<IP> = ({c = C.slate, ...p}) => <G {...p}><path d="M-34,-20 L34,-20 L30,44 L-30,44 Z" fill={rgba(c, 0.15)} stroke={c} strokeWidth={sw} strokeLinejoin="round" /><path d="M-34,-20 L-24,-40 L24,-40 L34,-20" fill="none" stroke={c} strokeWidth={sw} strokeLinejoin="round" /><path d="M-12,-30 Q0,-52 12,-30" fill="none" stroke={c} strokeWidth={3} /></G>;
export const IconPlate: React.FC<IP> = ({c = C.slate, ...p}) => <G {...p}><ellipse cx={0} cy={0} rx={44} ry={20} fill={rgba(c, 0.12)} stroke={c} strokeWidth={sw} /><ellipse cx={0} cy={-2} rx={26} ry={10} fill="none" stroke={c} strokeWidth={2.5} /><path d="M-62,-10 L-62,18 M-68,-10 L-68,2 M-56,-10 L-56,2 M62,-10 L62,18" stroke={c} strokeWidth={3} strokeLinecap="round" /></G>;
export const IconFleece: React.FC<IP> = ({c = C.slate, ...p}) => <G {...p}><path d="M-22,-50 L-60,-36 L-80,30 L-58,38 L-44,-6 L-44,56 L44,56 L44,-6 L58,38 L80,30 L60,-36 L22,-50 Q0,-34 -22,-50 Z" fill={rgba(c, 0.18)} stroke={c} strokeWidth={sw} strokeLinejoin="round" /><line x1={0} y1={-38} x2={0} y2={56} stroke={c} strokeWidth={3} /></G>;
export const IconBag: React.FC<IP> = ({c = C.slate, ...p}) => <G {...p}><rect x={-46} y={-56} width={92} height={112} rx={6} fill={rgba(c, 0.22)} stroke={c} strokeWidth={sw} /><line x1={-46} y1={-36} x2={46} y2={-36} stroke={c} strokeWidth={3} strokeDasharray="6 5" /></G>;
export const IconBook: React.FC<IP> = ({c = C.slate, ...p}) => <G {...p}><rect x={-50} y={-14} width={100} height={28} rx={4} fill={rgba(c, 0.25)} stroke={c} strokeWidth={sw} /><line x1={-40} y1={-4} x2={40} y2={-4} stroke={c} strokeWidth={2} /><line x1={-40} y1={5} x2={40} y2={5} stroke={c} strokeWidth={2} /></G>;
export const IconCup: React.FC<IP> = ({c = C.slate, ...p}) => <G {...p}><path d="M-24,-30 L24,-30 L18,30 L-18,30 Z" fill={rgba(c, 0.15)} stroke={c} strokeWidth={sw} strokeLinejoin="round" /><path d="M24,-16 Q42,-16 38,2 Q34,14 20,12" fill="none" stroke={c} strokeWidth={sw} /></G>;
export const IconExt: React.FC<IP> = ({c = C.red, ...p}) => <G {...p}><rect x={-20} y={-30} width={40} height={84} rx={14} fill={rgba(c, 0.2)} stroke={c} strokeWidth={sw} /><path d="M-8,-30 L-8,-44 L12,-44 L30,-54 M12,-44 L12,-30" fill="none" stroke={c} strokeWidth={sw} strokeLinejoin="round" /><rect x={-14} y={0} width={28} height={22} rx={3} fill="none" stroke={c} strokeWidth={2.5} /></G>;
export const IconFlame: React.FC<IP> = ({c = C.dim, ...p}) => <G {...p}><path d="M0,40 C-30,40 -34,10 -18,-10 C-14,4 -6,6 -4,-4 C-6,-24 6,-36 10,-44 C14,-20 34,-6 30,16 C28,32 16,40 0,40 Z" fill={rgba(c, 0.18)} stroke={c} strokeWidth={sw} strokeLinejoin="round" /></G>;
export const IconLaptop: React.FC<IP & {screen?: number}> = ({c = C.slate, screen = 1, ...p}) => <G {...p}><rect x={-50} y={-44} width={100} height={64} rx={6} fill={mix('#111', rgba(C.blue, 0.4), screen)} stroke={c} strokeWidth={sw} /><path d="M-64,26 L64,26 L56,38 L-56,38 Z" fill={rgba(c, 0.25)} stroke={c} strokeWidth={3} strokeLinejoin="round" /></G>;
export const IconStrip: React.FC<IP & {on?: number}> = ({c = C.slate, on = 1, ...p}) => <G {...p}><rect x={-130} y={-22} width={260} height={44} rx={10} fill={rgba(c, 0.18)} stroke={c} strokeWidth={sw} />{[-80, -30, 20, 70].map(xx => <g key={xx}><circle cx={xx} cy={0} r={12} fill="#15171b" stroke={c} strokeWidth={2} /><line x1={xx - 4} y1={-4} x2={xx - 4} y2={4} stroke={c} strokeWidth={2} /><line x1={xx + 4} y1={-4} x2={xx + 4} y2={4} stroke={c} strokeWidth={2} /></g>)}<rect x={-120} y={-12} width={26} height={24} rx={4} fill={mix('#3a1a1a', C.gold, on)} stroke={c} strokeWidth={2} /></G>;
export const IconBug: React.FC<IP> = ({c = C.red, ...p}) => <G {...p}><ellipse cx={0} cy={4} rx={14} ry={18} fill={rgba(c, 0.3)} stroke={c} strokeWidth={3} /><circle cx={0} cy={-18} r={8} fill={rgba(c, 0.3)} stroke={c} strokeWidth={3} />{[-6, 4, 14].map(yy => <g key={yy}><line x1={-14} y1={yy} x2={-26} y2={yy - 6} stroke={c} strokeWidth={3} /><line x1={14} y1={yy} x2={26} y2={yy - 6} stroke={c} strokeWidth={3} /></g>)}<line x1={-4} y1={-24} x2={-10} y2={-34} stroke={c} strokeWidth={2.5} /><line x1={4} y1={-24} x2={10} y2={-34} stroke={c} strokeWidth={2.5} /></G>;
export const IconBrush: React.FC<IP> = ({c = C.slate, ...p}) => <G {...p}><rect x={-8} y={-70} width={16} height={60} rx={6} fill={rgba(SOIL, 0.6)} stroke={SOIL} strokeWidth={3} /><rect x={-14} y={-12} width={28} height={12} rx={2} fill={rgba(c, 0.4)} stroke={c} strokeWidth={2.5} />{Array.from({length: 7}, (_, i) => <line key={i} x1={-12 + i * 4} y1={0} x2={-14 + i * 4.6} y2={30} stroke={STRING} strokeWidth={2.5} />)}</G>;
export const IconSmoke: React.FC<IP> = ({c = C.dim, ...p}) => <G {...p}>{[[0, 0, 18], [-14, -22, 14], [10, -38, 16], [-4, -60, 12]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} fill={rgba(c, 0.35)} stroke={c} strokeWidth={2} />)}</G>;
export const IconIron: React.FC<IP> = ({c = C.dim, ...p}) => <G {...p}><rect x={-60} y={-9} width={60} height={18} rx={8} fill={rgba(c, 0.25)} stroke={c} strokeWidth={3} /><path d="M0,-6 L40,-3 L60,0 L40,3 L0,6 Z" fill={rgba(c, 0.2)} stroke={c} strokeWidth={3} strokeLinejoin="round" /><path d="M-60,0 Q-80,0 -80,30" fill="none" stroke={c} strokeWidth={3} /></G>;
export const IconTag: React.FC<IP & {h?: number}> = ({c = C.slate, h = 60, ...p}) => <G {...p}><path d={`M0,0 L-30,20 L-30,${h} L30,${h} L30,20 Z`} fill={rgba(c, 0.16)} stroke={c} strokeWidth={3} strokeLinejoin="round" /><circle cx={0} cy={16} r={5} fill={C.bg} stroke={c} strokeWidth={2} /></G>;
export const IconPencil: React.FC<IP> = ({c = C.blue, ...p}) => <G {...p}><rect x={-80} y={-9} width={140} height={18} rx={3} fill={rgba(c, 0.55)} stroke={c} strokeWidth={2.5} /><path d="M60,-9 L84,0 L60,9 Z" fill={STRING} stroke={c} strokeWidth={2} /><path d="M78,-2 L84,0 L78,2 Z" fill={c} /></G>;
export const IconFlag: React.FC<IP> = ({c = STRING, ...p}) => <G {...p}><line x1={0} y1={0} x2={0} y2={-80} stroke={c} strokeWidth={4} /><path d="M0,-80 L46,-66 L0,-52 Z" fill={rgba(c, 0.85)} stroke={c} strokeWidth={2} /></G>;
export const IconSieve: React.FC<IP & {w?: number}> = ({w = 300, ...p}) => <G {...p}><ellipse cx={0} cy={0} rx={w / 2} ry={w * 0.16} fill={rgba(SOIL, 0.18)} stroke={SOIL} strokeWidth={10} />{Array.from({length: 13}, (_, i) => { const xx = -w / 2 + ((i + 1) * w) / 14; const yy = w * 0.16 * Math.sqrt(Math.max(0, 1 - (xx / (w / 2)) ** 2)); return <line key={i} x1={xx} y1={-yy} x2={xx} y2={yy} stroke={rgba(STRING, 0.5)} strokeWidth={1.5} />; })}{Array.from({length: 5}, (_, i) => { const yy = -w * 0.16 + ((i + 1) * w * 0.32) / 6; const xx = (w / 2) * Math.sqrt(Math.max(0, 1 - (yy / (w * 0.16)) ** 2)); return <line key={'h' + i} x1={-xx} y1={yy} x2={xx} y2={yy} stroke={rgba(STRING, 0.5)} strokeWidth={1.5} />; })}</G>;
export const IconMenu: React.FC<IP> = ({c = C.slate, ...p}) => <G {...p}><rect x={-30} y={-26} width={60} height={52} rx={6} fill={rgba(c, 0.15)} stroke={c} strokeWidth={3} />{[-12, 0, 12].map(yy => <line key={yy} x1={-18} y1={yy} x2={18} y2={yy} stroke={c} strokeWidth={3} />)}</G>;
export const IconUsbPlug: React.FC<IP> = ({c = C.slate, ...p}) => <G {...p}><rect x={-30} y={-16} width={40} height={32} rx={4} fill={rgba(c, 0.25)} stroke={c} strokeWidth={3} /><rect x={10} y={-10} width={24} height={20} fill={rgba(c, 0.4)} stroke={c} strokeWidth={2.5} /><line x1={-30} y1={0} x2={-90} y2={0} stroke={c} strokeWidth={6} /></G>;
export const IconBarrel: React.FC<IP> = ({c = C.slate, ...p}) => <G {...p}><rect x={-30} y={-14} width={34} height={28} rx={6} fill={rgba(c, 0.25)} stroke={c} strokeWidth={3} /><rect x={4} y={-8} width={26} height={16} rx={3} fill={rgba(c, 0.4)} stroke={c} strokeWidth={2.5} /><line x1={-30} y1={0} x2={-90} y2={0} stroke={c} strokeWidth={6} /></G>;
export const IconCard: React.FC<IP & {lines?: number}> = ({c = C.slate, lines = 3, ...p}) => <G {...p}><rect x={-40} y={-50} width={80} height={100} rx={6} fill={rgba(c, 0.12)} stroke={c} strokeWidth={3} />{Array.from({length: lines}, (_, i) => <line key={i} x1={-28} y1={-20 + i * 24} x2={28} y2={-20 + i * 24} stroke={c} strokeWidth={2} />)}<rect x={-14} y={-58} width={28} height={14} rx={3} fill={C.slate} /></G>;
export const IconFindBag: React.FC<IP> = ({c = C.slate, ...p}) => <G {...p}><path d="M-34,-40 L34,-40 L34,40 L-34,40 Z" fill={rgba('#ffffff', 0.06)} stroke={c} strokeWidth={3} /><line x1={-34} y1={-28} x2={34} y2={-28} stroke={c} strokeWidth={3} /><rect x={-24} y={-16} width={48} height={20} rx={3} fill={rgba(STRING, 0.6)} /></G>;
// tools of the roll (flat slate icons)
export const ToolIcon: React.FC<IP & {k: string}> = ({k, c = C.slate, ...p}) => {
  const st = {fill: rgba(c, 0.2), stroke: c, strokeWidth: 3.5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  const ln = {fill: 'none', stroke: c, strokeWidth: 3.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  let g: React.ReactNode;
  switch (k) {
    case 'pliers': g = <><path d="M-4,-50 L-2,0 M4,-50 L2,0" {...ln} /><path d="M-2,0 Q-24,30 -20,56 M2,0 Q24,30 20,56" {...ln} strokeWidth={8} /><circle cx={0} cy={0} r={5} fill={c} /></>; break;
    case 'tweezers': g = <><path d="M-3,-54 L-14,50 M3,-54 L14,50" {...ln} strokeWidth={5} /><path d="M-6,-54 L6,-54" {...ln} /></>; break;
    case 'cutter': g = <><rect x={-12} y={-20} width={24} height={74} rx={6} {...st} /><path d="M-10,-20 L-10,-52 L10,-36 L10,-20" {...st} fill={rgba('#cfd3da', 0.4)} /></>; break;
    case 'meter': g = <><rect x={-28} y={-50} width={56} height={100} rx={10} {...st} /><rect x={-18} y={-40} width={36} height={18} rx={3} fill="#111" stroke={c} strokeWidth={2} /><circle cx={0} cy={10} r={14} {...st} /></>; break;
    case 'tape': g = <><circle cx={0} cy={0} r={34} {...st} /><circle cx={0} cy={0} r={14} fill={C.bg} stroke={c} strokeWidth={3} /><path d="M34,0 L54,22" {...ln} strokeWidth={6} /></>; break;
    case 'stripper': g = <><path d="M-6,-50 L-6,-10 L-20,54 M6,-50 L6,-10 L20,54" {...ln} strokeWidth={6} /><circle cx={0} cy={-26} r={4} fill={c} /><path d="M-6,-40 L6,-40" {...ln} /></>; break;
    case 'marker': g = <><rect x={-10} y={-40} width={20} height={80} rx={6} {...st} /><path d="M-10,-40 L-6,-54 L6,-54 L10,-40" {...st} /><rect x={-10} y={10} width={20} height={30} rx={4} fill={rgba(c, 0.5)} /></>; break;
    case 'screwdriver': g = <><rect x={-12} y={8} width={24} height={46} rx={8} {...st} /><line x1={0} y1={8} x2={0} y2={-46} {...ln} strokeWidth={5} /><line x1={-6} y1={-50} x2={6} y2={-50} {...ln} /></>; break;
    case 'flashlight': g = <><rect x={-10} y={-20} width={20} height={72} rx={5} {...st} /><path d="M-10,-20 L-18,-48 L18,-48 L10,-20 Z" {...st} /></>; break;
    case 'magnifier': g = <><circle cx={-6} cy={-16} r={26} {...st} fill={rgba(C.blue, 0.12)} /><line x1={12} y1={4} x2={30} y2={50} {...ln} strokeWidth={8} /></>; break;
    case 'glasses': g = <><rect x={-48} y={-14} width={40} height={28} rx={10} {...st} /><rect x={8} y={-14} width={40} height={28} rx={10} {...st} /><path d="M-8,-4 Q0,-12 8,-4" {...ln} /></>; break;
    case 'ties': g = <><path d="M-40,-20 Q0,-50 40,-20 Q50,10 20,30" {...ln} strokeWidth={5} /><path d="M-30,10 Q0,-14 34,8" {...ln} strokeWidth={5} /><rect x={14} y={22} width={14} height={14} rx={2} {...st} /></>; break;
    case 'jumper': g = <><path d="M-40,20 Q-10,-50 40,10" fill="none" stroke={C.copper} strokeWidth={5} /><rect x={-48} y={18} width={16} height={22} rx={2} {...st} /><rect x={32} y={8} width={16} height={22} rx={2} {...st} /></>; break;
    case 'adapter': g = <><rect x={-30} y={-20} width={60} height={40} rx={6} {...st} /><path d="M-20,-20 L-20,-36 M20,-20 L20,-36" {...ln} /><path d="M30,0 L54,0" {...ln} strokeWidth={6} /></>; break;
    case 'battery': g = <><rect x={-40} y={-18} width={78} height={36} rx={5} {...st} /><rect x={38} y={-8} width={8} height={16} rx={2} fill={c} /></>; break;
    default: g = null;
  }
  return <G {...p}>{g}</G>;
};
