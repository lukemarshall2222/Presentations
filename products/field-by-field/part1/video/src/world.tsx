// Field by Field's world: a bird-ringing station. Drawings only; each takes its state as props computed from the frame.
import React from 'react';
import {C, FONT, MONO, rgba} from './kit';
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

// the trait colours, fixed for every drawing (code cards keep traits teal)
export const TC = {Debug: C.slate, PartialEq: C.blue, Eq: C.blue, PartialOrd: C.violet, Ord: C.violet, Clone: C.green, Copy: C.green, Hash: C.gold, Default: C.orange} as Record<string, string>;
// the station's materials
export const ALU = '#c9ced6', ALU2 = '#8d949f', ALU3 = '#eef1f5', SKIN = '#d9a47e', SKIN2 = '#b47c58', PAPER = '#efe7d4', PAPER2 = '#d8ccb0', INK = '#24272e', WOOD = '#7a5434', WOOD2 = '#4e3420', CHALK = '#e9ecef', SLATE = '#2b3a36';

/** Text in SVG. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; m?: boolean; a?: 'start' | 'middle' | 'end'; w?: number; o?: number; i?: boolean; ls?: number; children?: React.ReactNode}> = ({x, y, s = 26, c = C.text, m, a = 'middle', w = 700, o = 1, i, ls, children}) => (
  <text x={x} y={y} fontFamily={m ? mono : FONT} fontSize={s} fontWeight={w} fill={c} textAnchor={a} opacity={o} fontStyle={i ? 'italic' : undefined} letterSpacing={ls} style={{whiteSpace: 'pre'}}>{children}</text>
);
/** A loose line of painted Rust (HTML). */
export const Ln: React.FC<{x: number; y: number; t: string; s?: number; o?: number; center?: boolean; w?: number; bg?: boolean; style?: React.CSSProperties}> = ({x, y, t, s = 30, o = 1, center, w = 700, bg, style}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: center ? 'translateX(-50%)' : undefined, opacity: o, fontFamily: mono, fontSize: s, fontWeight: w, lineHeight: 1.3, whiteSpace: 'pre', color: R.ident, ...(bg ? {background: rgba(C.bg, 0.86), border: `2px solid ${C.line}`, borderRadius: 12, padding: '6px 18px'} : {}), ...style}}>{paintRust(t)}</div>
);
/** Plain output text, as a terminal prints it. */
export const Out: React.FC<{x: number; y: number; t: string; s?: number; o?: number; c?: string; style?: React.CSSProperties}> = ({x, y, t, s = 28, o = 1, c = R.termText, style}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: mono, fontSize: s, fontWeight: 500, lineHeight: 1.5, whiteSpace: 'pre', color: c, ...style}}>{t}</div>
);

// ---------------------------------------------------------------------------------------- the ring band
/** A bird ring seen from the front: a short aluminium cylinder (w wide, h tall) with its engraving.
    turn (0..1) rolls the engraving round to face us; gap (0..1) opens the band as a C before it's closed. */
export const RingBand: React.FC<{x: number; y: number; w?: number; h?: number; text?: string; turn?: number; gap?: number; o?: number; glint?: number; ts?: number}> = ({x, y, w = 110, h = 64, text = 'K 40211', turn = 1, gap = 0, o = 1, glint = 0, ts}) => {
  const id = useUid();
  const ry = w * 0.13, fs = ts ?? h * 0.42;
  // engraving position: off to the right edge at turn 0, centred at turn 1; squeezed by the curve
  const off = (1 - turn) * w * 0.85;
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      <defs>
        <linearGradient id={id + 'b'} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={ALU2} /><stop offset="0.18" stopColor={ALU} /><stop offset="0.42" stopColor={ALU3} /><stop offset="0.62" stopColor={ALU} /><stop offset="1" stopColor="#6d737d" />
        </linearGradient>
        <clipPath id={id + 'c'}><rect x={-w / 2 + 3} y={-h / 2} width={w - 6} height={h} /></clipPath>
      </defs>
      {/* the back rim, seen through the top */}
      <ellipse cx={0} cy={-h / 2} rx={w / 2} ry={ry} fill="#4a4f58" />
      <ellipse cx={0} cy={-h / 2} rx={w / 2 - 5} ry={ry - 3} fill="#262a31" />
      {/* the front of the band */}
      <path d={`M${-w / 2},${-h / 2} L${-w / 2},${h / 2} A${w / 2},${ry} 0 0 0 ${w / 2},${h / 2} L${w / 2},${-h / 2} A${w / 2},${ry} 0 0 1 ${-w / 2},${-h / 2} Z`} fill={`url(#${id}b)`} stroke="#5c626c" strokeWidth={2} />
      <path d={`M${-w / 2},${-h / 2} A${w / 2},${ry} 0 0 0 ${w / 2},${-h / 2}`} fill="none" stroke={ALU3} strokeWidth={3} opacity={0.9} />
      <path d={`M${-w / 2 + 4},${h / 2 - 3} A${w / 2 - 4},${ry - 2} 0 0 0 ${w / 2 - 4},${h / 2 - 3}`} fill="none" stroke="#565b64" strokeWidth={2} />
      <g clipPath={`url(#${id}c)`}>
        <text x={off} y={fs * 0.36} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={fs} fill="#3b4049" transform={`scale(${lerp(0.55, 1, turn)},1)`} style={{whiteSpace: 'pre'}}>{text}</text>
        <text x={off} y={fs * 0.36 + 1.4} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={fs} fill="#ffffff" opacity={0.35} transform={`scale(${lerp(0.55, 1, turn)},1)`} style={{whiteSpace: 'pre'}}>{text}</text>
      </g>
      {/* the open seam of an unclosed ring */}
      {gap > 0 ? <rect x={w * 0.18} y={-h / 2 - ry} width={Math.max(0, gap * w * 0.26)} height={h + 2 * ry} fill="#15171c" /> : null}
      {glint > 0 ? <ellipse cx={-w * 0.12} cy={0} rx={w * 0.08} ry={h * 0.42} fill="#ffffff" opacity={0.55 * glint} /> : null}
    </g>
  );
};

// ---------------------------------------------------------------------------------------- the robin in the hand
/** A robin held in the ringer's grip, close up: body in the palm, the leg held out between two fingers.
    The leg's middle sits at (LEGX, LEGY) in local units; ring (0..1) closes a band there.
    release (0..1): the hand opens and the bird leaves in two wingbeats. */
export const LEGX = 108, LEGY = 236;
export const RobinInHand: React.FC<{x: number; y: number; s?: number; o?: number; ring?: number; turn?: number; release?: number; click?: number; band?: boolean}> = ({x, y, s = 1, o = 1, ring = 0, turn = 0, release = 0, click = 0, band = true}) => {
  const id = useUid();
  const fly = cl01((release - 0.25) / 0.75);                        // the bird's departure
  const open = smooth(release / 0.35);                                // fingers unclench
  const beat = Math.sin(fly * Math.PI * 4);                           // two wingbeats
  const bx = lerp(0, -900, fly * fly), by = lerp(0, -620, fly) - 60 * Math.sin(fly * Math.PI);
  const wingUp = fly > 0 ? 0.5 + 0.5 * beat : 0;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <defs>
        <radialGradient id={id + 'br'} cx="0.38" cy="0.4" r="0.7"><stop offset="0" stopColor="#f08a4b" /><stop offset="0.7" stopColor="#d4602c" /><stop offset="1" stopColor="#a8461f" /></radialGradient>
        <linearGradient id={id + 'bk'} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#8a6a48" /><stop offset="1" stopColor="#5e4630" /></linearGradient>
        <radialGradient id={id + 'bl'} cx="0.5" cy="0.3" r="0.8"><stop offset="0" stopColor="#f7f3ea" /><stop offset="1" stopColor="#d9d1c2" /></radialGradient>
        <linearGradient id={id + 'sk'} x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#e7b791" /><stop offset="1" stopColor={SKIN2} /></linearGradient>
        <linearGradient id={id + 'lg'} x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#6b4c3f" /><stop offset="0.45" stopColor="#a07a66" /><stop offset="1" stopColor="#5a3e33" /></linearGradient>
      </defs>
      {/* the hand, behind the bird: forearm from the lower right, palm under the belly, two fingers either side of the leg */}
      <path d="M330,190 C420,210 520,300 600,420 L600,560 L470,560 C430,450 370,360 300,330 Z" fill="#2c3240" />
      <path d="M330,190 C420,210 520,300 600,420 L600,440 C520,320 420,230 326,212 Z" fill="#3a4254" />
      <path d="M150,150 C170,110 260,110 320,160 C350,190 350,300 320,340 C280,370 200,360 170,330 Z" fill={`url(#${id}sk)`} stroke={SKIN2} strokeWidth={3} />
      <g transform={`rotate(${26 * open} 260 200)`}>
        <path d={`M240,158 L${LEGX - 30},162 C${LEGX - 64},164 ${LEGX - 64},208 ${LEGX - 30},210 L240,214 Z`} fill={`url(#${id}sk)`} stroke={SKIN2} strokeWidth={3} />
        <path d={`M${LEGX - 36},172 C${LEGX - 50},176 ${LEGX - 50},196 ${LEGX - 36},200`} fill="none" stroke="#f3d6c1" strokeWidth={6} strokeLinecap="round" opacity={0.85} />
        <path d={`M${LEGX + 50},168 C${LEGX + 56},184 ${LEGX + 56},192 ${LEGX + 50},206`} fill="none" stroke={SKIN2} strokeWidth={3} opacity={0.7} />
      </g>
      <g transform={`rotate(${34 * open} 260 300)`}>
        <path d={`M250,276 L${LEGX - 24},282 C${LEGX - 62},284 ${LEGX - 62},332 ${LEGX - 24},334 L250,338 Z`} fill={`url(#${id}sk)`} stroke={SKIN2} strokeWidth={3} />
        <path d={`M${LEGX - 30},294 C${LEGX - 46},298 ${LEGX - 46},318 ${LEGX - 30},322`} fill="none" stroke="#f3d6c1" strokeWidth={6} strokeLinecap="round" opacity={0.85} />
        <path d={`M${LEGX + 56},288 C${LEGX + 62},304 ${LEGX + 62},314 ${LEGX + 56},330`} fill="none" stroke={SKIN2} strokeWidth={3} opacity={0.7} />
      </g>
      {/* the bird */}
      <g transform={`translate(${bx},${by}) rotate(${-14 * fly})`}>
        {/* tail */}
        <path d="M170,-6 L330,-58 L338,-30 L190,30 Z" fill="#5a4230" />
        <path d="M176,0 L320,-46" stroke="#7d5f44" strokeWidth={4} />
        {/* body: back, breast, belly */}
        <ellipse cx={20} cy={20} rx={190} ry={130} fill={`url(#${id}bk)`} />
        <path d="M-150,-40 C-180,40 -120,140 -10,150 C80,156 150,120 170,60 C110,110 0,120 -60,80 C-110,50 -130,0 -150,-40 Z" fill={`url(#${id}bl)`} />
        <path d="M-160,-70 C-200,10 -150,100 -50,112 C-10,116 20,100 30,80 C-20,70 -70,30 -90,-20 C-100,-50 -120,-80 -160,-70 Z" fill={`url(#${id}br)`} />
        <path d="M-158,-72 C-130,-86 -100,-60 -92,-24" fill="none" stroke="#9aa7b4" strokeWidth={9} opacity={0.75} />
        {/* the wing, folded or beating */}
        <g transform={`translate(10,-10) rotate(${-70 * wingUp}) scale(1,${1 - 0.35 * Math.abs(beat) * (fly > 0 ? 1 : 0)})`}>
          <path d="M-40,-40 C30,-80 160,-60 210,0 C150,40 40,50 -30,20 C-60,6 -64,-24 -40,-40 Z" fill="#6e5238" stroke="#4a3624" strokeWidth={3} />
          {[0, 1, 2, 3].map(i => <path key={i} d={`M${20 + i * 40},${-34 + i * 6} C${60 + i * 40},${-10 + i * 4} ${90 + i * 36},${10} ${120 + i * 30},${16}`} fill="none" stroke="#4a3624" strokeWidth={3} opacity={0.7} />)}
          <path d="M-30,-30 C20,-60 90,-56 130,-36" fill="none" stroke="#a5865f" strokeWidth={5} opacity={0.6} />
        </g>
        {/* head */}
        <circle cx={-170} cy={-110} r={86} fill={`url(#${id}bk)`} />
        <path d="M-250,-110 C-250,-40 -200,-20 -150,-24 C-120,-30 -100,-60 -110,-90 C-150,-80 -200,-90 -250,-110 Z" fill={`url(#${id}br)`} />
        <path d="M-254,-118 L-308,-104 L-252,-92 Z" fill="#2a2420" />
        <path d="M-254,-106 L-300,-104" stroke="#55493f" strokeWidth={2} />
        <circle cx={-205} cy={-128} r={15} fill="#121212" /><circle cx={-209} cy={-133} r={5} fill="#ffffff" />
        <path d="M-226,-150 C-210,-160 -190,-158 -180,-148" fill="none" stroke="#a88a66" strokeWidth={4} opacity={0.6} />
        {/* the leg, held out, with its toes */}
        <g opacity={fly > 0 ? 1 - fly * 3 : 1}>
          <path d={`M${LEGX - 22},140 L${LEGX - 18},${LEGY + 90} L${LEGX + 18},${LEGY + 90} L${LEGX + 22},140 Z`} fill={`url(#${id}lg)`} />
          <path d={`M${LEGX - 14},${LEGY + 88} C${LEGX - 50},${LEGY + 120} ${LEGX - 80},${LEGY + 122} ${LEGX - 96},${LEGY + 112}`} fill="none" stroke="#6b4c3f" strokeWidth={13} strokeLinecap="round" />
          <path d={`M${LEGX},${LEGY + 90} C${LEGX},${LEGY + 124} ${LEGX - 10},${LEGY + 146} ${LEGX - 22},${LEGY + 156}`} fill="none" stroke="#6b4c3f" strokeWidth={13} strokeLinecap="round" />
          <path d={`M${LEGX + 14},${LEGY + 88} C${LEGX + 40},${LEGY + 116} ${LEGX + 56},${LEGY + 118} ${LEGX + 70},${LEGY + 110}`} fill="none" stroke="#6b4c3f" strokeWidth={13} strokeLinecap="round" />
          {[0, 1, 2, 3, 4].map(i => <path key={i} d={`M${LEGX - 19},${168 + i * 26} H${LEGX + 19}`} stroke="#4a3329" strokeWidth={2} opacity={0.5} />)}
          {band && ring > 0 ? <RingBand x={LEGX} y={LEGY} w={102 + 40 * (1 - smooth(ring))} h={62} turn={turn} gap={1 - smooth(ring)} o={cl01(ring * 3)} glint={click} ts={19} /> : null}
        </g>
      </g>
    </g>
  );
};

// ---------------------------------------------------------------------------------------- the field strip
export type Cell = {name: string; v?: string; w: number; sub?: Cell[]; heap?: string; vc?: string};
export const CELL_H = 122, HEAD_H = 36, CELL_GAP = 12;
/** Lays out a strip's cells from x; returns each cell's x and the total width. */
export const layStrip = (cells: Cell[], x: number, s = 1) => {
  const xs: number[] = []; let cx = x;
  for (const c of cells) { xs.push(cx); cx += (c.w + CELL_GAP) * s; }
  return {xs, w: cx - x - CELL_GAP * s};
};
type CellState = {o?: number; fill?: string; edge?: string; dash?: boolean; vo?: number; lit?: number; red?: number; hide?: boolean};
/** One cell: a solid tile with a header carrying its field name, and the value (or a smaller strip, or a cord's socket). */
export const CellBox: React.FC<{c: Cell; x: number; y: number; s?: number; st?: CellState; subSt?: CellState[]}> = ({c, x, y, s = 1, st = {}, subSt = []}) => {
  if (st.hide) return null;
  const w = c.w * s, h = CELL_H * s, hh = HEAD_H * s;
  const edge = st.red ? mix(st.edge ?? '#4b5262', C.red, st.red) : st.lit ? mix(st.edge ?? '#4b5262', C.gold, st.lit) : st.edge ?? '#4b5262';
  if (st.dash) return (
    <g opacity={st.o ?? 1}>
      <rect x={x} y={y} width={w} height={h} rx={12 * s} fill="none" stroke={edge} strokeWidth={4} strokeDasharray="12 9" />
      <Tx x={x + 14 * s} y={y + 26 * s} s={21 * s} c={C.dim} a="start" w={600}>{c.name}</Tx>
    </g>
  );
  return (
    <g opacity={st.o ?? 1}>
      <rect x={x + 3} y={y + 7} width={w} height={h} rx={12 * s} fill="#000" opacity={0.35} />
      <rect x={x} y={y} width={w} height={h} rx={12 * s} fill={st.fill ?? '#2a303b'} stroke={edge} strokeWidth={3} />
      <rect x={x} y={y} width={w} height={hh} rx={12 * s} fill="#353c49" />
      <rect x={x} y={y + hh - 10 * s} width={w} height={10 * s} fill="#353c49" />
      <rect x={x + 6} y={y + 4} width={w - 12} height={3} rx={1.5} fill="#ffffff" opacity={0.12} />
      <line x1={x} y1={y + hh} x2={x + w} y2={y + hh} stroke="#1c2027" strokeWidth={2} />
      <Tx x={x + 14 * s} y={y + 26 * s} s={21 * s} c={C.dim} a="start" w={600}>{c.name}</Tx>
      {c.sub ? (() => {
        const L = layStrip(c.sub!, 0, s * 0.62);
        const sx = x + (w - L.w) / 2;
        return c.sub!.map((k, i) => <CellBox key={i} c={k} x={sx + L.xs[i]} y={y + hh + 6 * s} s={s * 0.62} st={subSt[i]} />);
      })() : c.heap !== undefined ? (
        <g opacity={st.vo ?? 1}>
          <circle cx={x + w / 2} cy={y + hh + (h - hh) / 2} r={10 * s} fill={C.gold} />
          <circle cx={x + w / 2} cy={y + hh + (h - hh) / 2} r={18 * s} fill="none" stroke={rgba(C.gold, 0.45)} strokeWidth={3} />
        </g>
      ) : c.v !== undefined ? (
        <Tx x={x + w / 2} y={y + hh + (h - hh) / 2 + 11 * s} s={31 * s} c={c.vc ?? C.gold} m o={st.vo ?? 1}>{c.v}</Tx>
      ) : null}
    </g>
  );
};
/** The heap text a String cell's cord runs to: a small slab below the strip. */
export const HeapText: React.FC<{x: number; y: number; t: string; s?: number; o?: number; w?: number}> = ({x, y, t, s = 1, o = 1, w}) => {
  const W = w ?? (t.length * 0.6 * 30 + 44) * s;
  return (
    <g opacity={o}>
      <rect x={x - W / 2 + 3} y={y + 6} width={W} height={56 * s} rx={10} fill="#000" opacity={0.3} />
      <rect x={x - W / 2} y={y} width={W} height={56 * s} rx={10} fill="#3a3227" stroke="#8f7a52" strokeWidth={2.5} />
      <Tx x={x} y={y + 38 * s} s={30 * s} c={R.str} m>{t}</Tx>
    </g>
  );
};
/** A cord from a String cell's socket down to its heap text, drawn on as p goes 0..1. */
export const Cord: React.FC<{x1: number; y1: number; x2: number; y2: number; p?: number; c?: string; o?: number}> = ({x1, y1, x2, y2, p = 1, c = C.gold, o = 1}) => {
  const d = `M${x1},${y1} C${x1},${(y1 + y2) / 2} ${x2},${(y1 + y2) / 2} ${x2},${y2}`;
  const L = Math.hypot(x2 - x1, y2 - y1) * 1.2 + 10;
  return p > 0 ? <path d={d} fill="none" stroke={c} strokeWidth={4} strokeLinecap="round" strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - p)} opacity={o} /> : null;
};
export const RING_CELLS: Cell[] = [{name: 'series', v: "'K'", w: 130}, {name: 'number', v: '40211', w: 170}];
export const catchCells = (wing = '72.5', ring = RING_CELLS): Cell[] => [{name: 'ring', w: 340, sub: ring}, {name: 'species', w: 200, heap: 'robin'}, {name: 'wing_mm', v: wing, w: 190}];
/** A whole strip, cells only (cords and heap are drawn by the scene, which knows where they go). */
export const Strip: React.FC<{cells: Cell[]; x: number; y: number; s?: number; st?: CellState[]; subSt?: CellState[][]; o?: number; label?: string; lc?: string}> = ({cells, x, y, s = 1, st = [], subSt = [], o = 1, label, lc = C.dim}) => {
  const L = layStrip(cells, x, s);
  return (
    <g opacity={o}>
      {label ? <Tx x={x} y={y - 16} s={24} c={lc} a="start" w={700}>{label}</Tx> : null}
      {cells.map((c, i) => <CellBox key={i} c={c} x={L.xs[i]} y={y} s={s} st={st[i]} subSt={subSt[i]} />)}
    </g>
  );
};

// ---------------------------------------------------------------------------------------- trait tiles
/** A trait as a solid tile: a slab with a lit top face and a shaded front, its name on the front. */
export const Tile: React.FC<{x: number; y: number; w?: number; h?: number; name: string; c?: string; o?: number; ts?: number; dash?: boolean}> = ({x, y, w = 220, h = 86, name, c, o = 1, ts = 30, dash}) => {
  const col = c ?? TC[name] ?? C.slate, d = 16;
  if (dash) return (
    <g opacity={o}>
      <rect x={x} y={y} width={w} height={h} rx={10} fill="none" stroke={C.dim} strokeWidth={3} strokeDasharray="12 9" />
    </g>
  );
  return (
    <g opacity={o}>
      <rect x={x + 4} y={y + 10} width={w} height={h} rx={10} fill="#000" opacity={0.35} />
      <path d={`M${x + 6},${y} L${x + d + 6},${y - d} L${x + w + d - 6},${y - d} L${x + w - 6},${y} Z`} fill={lt(col, 0.35)} />
      <path d={`M${x + w - 2},${y + 6} L${x + w + d - 4},${y - d + 4} L${x + w + d - 4},${y + h - d - 4} L${x + w - 2},${y + h - 6} Z`} fill={dk(col, 0.45)} />
      <rect x={x} y={y} width={w} height={h} rx={10} fill={col} />
      <rect x={x} y={y} width={w} height={h * 0.45} rx={10} fill="#ffffff" opacity={0.12} />
      <Tx x={x + w / 2} y={y + h / 2 + ts * 0.36} s={ts} c="#14161b" m w={700}>{name}</Tx>
    </g>
  );
};

// ---------------------------------------------------------------------------------------- the visitor board and the ringer's form
export const Board: React.FC<{x: number; y: number; w: number; h: number; o?: number; legs?: number; children?: React.ReactNode}> = ({x, y, w, h, o = 1, legs = 70, children}) => (
  <g opacity={o}>
    <rect x={x + 30} y={y + h - 10} width={16} height={legs} fill={WOOD2} /><rect x={x + w - 46} y={y + h - 10} width={16} height={legs} fill={WOOD2} />
    <rect x={x + 6} y={y + 12} width={w} height={h} rx={8} fill="#000" opacity={0.35} />
    <rect x={x} y={y} width={w} height={h} rx={8} fill={WOOD} />
    <rect x={x + 6} y={y + 4} width={w - 12} height={4} fill="#a57a52" opacity={0.7} />
    <rect x={x + 16} y={y + 16} width={w - 32} height={h - 32} rx={4} fill={SLATE} />
    <rect x={x + 16} y={y + 16} width={w - 32} height={h - 32} rx={4} fill="url(#none)" stroke="#1d2825" strokeWidth={3} />
    {[0.2, 0.55, 0.8].map((f, i) => <ellipse key={i} cx={x + w * f} cy={y + h * (0.3 + 0.2 * i)} rx={w * 0.16} ry={h * 0.06} fill="#ffffff" opacity={0.025} />)}
    <rect x={x + 30} y={y + h - 18} width={w - 60} height={10} rx={4} fill="#5c3f27" />
    <rect x={x + 60} y={y + h - 24} width={50} height={8} rx={3} fill={CHALK} opacity={0.9} />
    {children}
  </g>
);
/** The ringer's record form: a sheet of paper on a clipboard. */
export const Form: React.FC<{x: number; y: number; w: number; h: number; o?: number; title?: string; children?: React.ReactNode}> = ({x, y, w, h, o = 1, title, children}) => (
  <g opacity={o}>
    <rect x={x - 14} y={y - 14} width={w + 28} height={h + 28} rx={14} fill="#5b4330" />
    <rect x={x + 5} y={y + 9} width={w} height={h} rx={4} fill="#000" opacity={0.3} />
    <rect x={x} y={y} width={w} height={h} rx={4} fill={PAPER} />
    <rect x={x} y={y} width={w} height={6} fill={PAPER2} />
    <rect x={x + w / 2 - 70} y={y - 26} width={140} height={34} rx={8} fill="#9aa0a8" stroke="#6a7079" strokeWidth={3} />
    {title ? <Tx x={x + 24} y={y + 40} s={22} c="#6d6450" a="start" w={700} ls={2}>{title}</Tx> : null}
    {children}
  </g>
);

// ---------------------------------------------------------------------------------------- mirrors
/** A narrow standing mirror, seen at an angle: a framed glass slab on a small foot. */
export const Mirror: React.FC<{x: number; y: number; h?: number; o?: number}> = ({x, y, h = 230, o = 1}) => {
  const id = useUid();
  return (
    <g opacity={o}>
      <defs><linearGradient id={id} x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#5d6a7e" /><stop offset="0.5" stopColor="#8ea0b8" /><stop offset="1" stopColor="#3d4757" /></linearGradient></defs>
      <rect x={x - 30} y={y + h - 6} width={60} height={14} rx={6} fill="#3c3128" />
      <rect x={x - 9} y={y - 4} width={18} height={h + 4} rx={4} fill="#8a6a46" />
      <rect x={x - 6} y={y} width={12} height={h - 4} rx={3} fill={`url(#${id})`} />
      <path d={`M${x - 3},${y + 20} L${x + 3},${y + 8} L${x + 3},${y + 60} L${x - 3},${y + 74} Z`} fill="#ffffff" opacity={0.35} />
    </g>
  );
};

// ---------------------------------------------------------------------------------------- the ringer's rod
/** A horizontal rod that rings are kept on, with stops along it. */
export const Rod: React.FC<{x: number; y: number; w: number; stops?: number[]; o?: number}> = ({x, y, w, stops = [], o = 1}) => (
  <g opacity={o}>
    <rect x={x - 26} y={y - 70} width={22} height={150} rx={6} fill={WOOD2} />
    <rect x={x - 40} y={y + 70} width={50} height={18} rx={5} fill={WOOD2} />
    <rect x={x} y={y - 9} width={w} height={18} rx={9} fill="#8b929c" />
    <rect x={x} y={y - 7} width={w} height={6} rx={3} fill="#e4e8ee" opacity={0.7} />
    <rect x={x} y={y + 4} width={w} height={5} rx={2} fill="#555b64" opacity={0.7} />
    <circle cx={x + w} cy={y} r={11} fill="#a3aab4" stroke="#5c626b" strokeWidth={2} />
    {stops.map((s, i) => <g key={i}><rect x={x + s - 3} y={y - 16} width={6} height={32} rx={2} fill="#6b7280" /></g>)}
  </g>
);

// ---------------------------------------------------------------------------------------- the hashing funnel
/** A narrow funnel with a dial on its neck; dial is the needle's angle in degrees. */
export const Funnel: React.FC<{x: number; y: number; dial?: number; o?: number; glow?: number}> = ({x, y, dial = 0, o = 1, glow = 0}) => {
  const id = useUid();
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      <defs><linearGradient id={id} x1="0" x2="1"><stop offset="0" stopColor="#5f6672" /><stop offset="0.35" stopColor="#c5ccd6" /><stop offset="0.6" stopColor="#9099a6" /><stop offset="1" stopColor="#4c525c" /></linearGradient></defs>
      <path d="M-210,0 L210,0 L40,170 L40,250 L-40,250 L-40,170 Z" fill={`url(#${id})`} stroke="#3b4048" strokeWidth={3} />
      <ellipse cx={0} cy={0} rx={210} ry={26} fill="#2a2e35" stroke="#7b838f" strokeWidth={4} />
      <ellipse cx={0} cy={2} rx={190} ry={18} fill="#14161a" />
      <rect x={-44} y={244} width={88} height={14} rx={4} fill="#3b4048" />
      {/* the dial */}
      <circle cx={0} cy={200} r={36} fill="#f1ede2" stroke="#3b4048" strokeWidth={4} />
      {Array.from({length: 12}, (_, i) => { const a = (i * 30) * Math.PI / 180; return <line key={i} x1={Math.sin(a) * 26} y1={200 - Math.cos(a) * 26} x2={Math.sin(a) * 32} y2={200 - Math.cos(a) * 32} stroke="#3b4048" strokeWidth={2} />; })}
      <line x1={0} y1={200} x2={Math.sin(dial * Math.PI / 180) * 24} y2={200 - Math.cos(dial * Math.PI / 180) * 24} stroke={C.red} strokeWidth={4} strokeLinecap="round" />
      <circle cx={0} cy={200} r={5} fill="#3b4048" />
      {glow > 0 ? <circle cx={0} cy={200} r={44} fill="none" stroke={C.gold} strokeWidth={4} opacity={glow} /> : null}
    </g>
  );
};
/** A hash tag: a small paper tag with sixteen hex digits. */
export const HashTag: React.FC<{x: number; y: number; t: string; o?: number; c?: string; s?: number}> = ({x, y, t, o = 1, c = C.gold, s = 28}) => {
  const W = t.length * 0.6 * s + 56;
  return (
    <g opacity={o}>
      <path d={`M${x},${y} L${x + 26},${y - 26} L${x + W},${y - 26} L${x + W},${y + 26} L${x + 26},${y + 26} Z`} fill="#2d2a22" stroke={c} strokeWidth={3} />
      <circle cx={x + 22} cy={y} r={6} fill={C.bg} stroke={c} strokeWidth={2} />
      <Tx x={x + 40} y={y + s * 0.36} s={s} c={c} m a="start">{t}</Tx>
    </g>
  );
};
export const tagW = (t: string, s = 28) => t.length * 0.6 * s + 56;

// ---------------------------------------------------------------------------------------- the pigeonhole wall
export const HOLE_W = 170, HOLE_H = 150;
/** A wall of pigeonholes, n across; lit is the index of a lit hole (or -1). */
export const Pigeonholes: React.FC<{x: number; y: number; n?: number; lit?: number; litP?: number; o?: number; labels?: boolean}> = ({x, y, n = 8, lit = -1, litP = 0, o = 1, labels = true}) => (
  <g opacity={o}>
    <rect x={x - 18} y={y - 18} width={n * HOLE_W + 36} height={HOLE_H + 36} rx={10} fill={WOOD2} />
    <rect x={x - 18} y={y - 18} width={n * HOLE_W + 36} height={8} fill="#8a6440" opacity={0.6} />
    {Array.from({length: n}, (_, i) => (
      <g key={i}>
        <rect x={x + i * HOLE_W + 6} y={y} width={HOLE_W - 12} height={HOLE_H} rx={4} fill={i === lit ? mix('#1b1510', '#5a4422', litP) : '#1b1510'} />
        <rect x={x + i * HOLE_W + 6} y={y} width={HOLE_W - 12} height={14} fill="#000" opacity={0.35} />
        {i === lit && litP > 0 ? <rect x={x + i * HOLE_W + 4} y={y - 2} width={HOLE_W - 8} height={HOLE_H + 4} rx={6} fill="none" stroke={C.gold} strokeWidth={5} opacity={litP} /> : null}
        {labels ? <Tx x={x + i * HOLE_W + HOLE_W / 2} y={y + HOLE_H + 56} s={22} c={C.dim} m w={500}>{i}</Tx> : null}
      </g>
    ))}
  </g>
);
/** A small index card standing in a pigeonhole: a ring's number and the species written on it. */
export const RingCard: React.FC<{x: number; y: number; ring: string; sp?: string; o?: number; edge?: string; spO?: number; spDx?: number}> = ({x, y, ring, sp, o = 1, edge = PAPER2, spO = 1, spDx = 0}) => (
  <g opacity={o}>
    {sp ? <g transform={`translate(${spDx},0)`} opacity={spO}><rect x={x + 20} y={y + 56} width={150} height={44} rx={6} fill={C.green} /><Tx x={x + 95} y={y + 87} s={24} c="#10241a" m>{`"${sp}"`}</Tx></g> : null}
    <rect x={x + 3} y={y + 6} width={136} height={84} rx={6} fill="#000" opacity={0.3} />
    <rect x={x} y={y} width={136} height={84} rx={6} fill={PAPER} stroke={edge} strokeWidth={3} />
    <rect x={x} y={y} width={136} height={14} rx={6} fill={C.gold} opacity={0.75} />
    <Tx x={x + 68} y={y + 60} s={24} c={INK} m>{ring}</Tx>
  </g>
);

// ---------------------------------------------------------------------------------------- the lidded tin
/** An Option drawn as a small round tin; open (0..1) lifts and tips the lid; inside is a value or nothing. */
export const Tin: React.FC<{x: number; y: number; open?: number; label?: string; floor?: string; o?: number; children?: React.ReactNode}> = ({x, y, open = 0, label, floor, o = 1, children}) => {
  const id = useUid();
  const W = 240, H = 150;
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      <defs><linearGradient id={id} x1="0" x2="1"><stop offset="0" stopColor="#5f6b74" /><stop offset="0.3" stopColor="#c9d2d8" /><stop offset="0.55" stopColor="#9aa6ae" /><stop offset="1" stopColor="#4d575e" /></linearGradient></defs>
      <ellipse cx={0} cy={H + 6} rx={W / 2 + 10} ry={22} fill="#000" opacity={0.35} />
      <path d={`M${-W / 2},0 L${-W / 2},${H} A${W / 2},26 0 0 0 ${W / 2},${H} L${W / 2},0 Z`} fill={`url(#${id})`} stroke="#3b444b" strokeWidth={3} />
      <ellipse cx={0} cy={0} rx={W / 2} ry={26} fill="#2b3136" stroke="#8a959d" strokeWidth={3} />
      {floor ? <Tx x={0} y={9} s={22} c="#8f9aa2" m w={700} o={open}>{floor}</Tx> : null}
      {children}
      {label ? <Tx x={0} y={H * 0.62} s={24} c="#2a3036" m>{label}</Tx> : null}
      {/* the lid: lifts, then tips back on its far edge */}
      <g transform={`translate(${30 * open},${-90 * Math.sin(Math.min(1, open) * Math.PI / 2)}) rotate(${-28 * open})`}>
        <path d={`M${-W / 2 - 8},0 L${-W / 2 - 8},-18 A${W / 2 + 8},28 0 0 1 ${W / 2 + 8},-18 L${W / 2 + 8},0 A${W / 2 + 8},28 0 0 1 ${-W / 2 - 8},0 Z`} fill={`url(#${id})`} stroke="#3b444b" strokeWidth={3} />
        <ellipse cx={0} cy={-18} rx={W / 2 + 8} ry={28} fill="#b9c3ca" stroke="#5d686f" strokeWidth={3} />
        <ellipse cx={-30} cy={-24} rx={60} ry={9} fill="#ffffff" opacity={0.35} />
      </g>
    </g>
  );
};

// ---------------------------------------------------------------------------------------- small props
/** A name tag on the table: a folded card with a variable's name. */
export const NameTag: React.FC<{x: number; y: number; t: string; lit?: number; o?: number; w?: number}> = ({x, y, t, lit = 0, o = 1, w = 230}) => (
  <g opacity={o}>
    <path d={`M${x + 10},${y + 66} L${x + w - 10},${y + 66} L${x + w},${y + 78} L${x},${y + 78} Z`} fill="#000" opacity={0.3} />
    <rect x={x} y={y} width={w} height={66} rx={6} fill={mix(PAPER2, PAPER, 0.5 + 0.5 * lit)} stroke={lit > 0 ? mix(PAPER2, C.green, lit) : '#a89a7c'} strokeWidth={4} />
    <rect x={x} y={y} width={w} height={10} rx={4} fill="#000" opacity={0.08} />
    <Tx x={x + w / 2} y={y + 44} s={30} c={INK} m>{t}</Tx>
  </g>
);
/** A screwdriver, tip at (x, y), pointing along angle a (degrees). */
export const Screwdriver: React.FC<{x: number; y: number; a?: number; o?: number}> = ({x, y, a = 0, o = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${a})`} opacity={o}>
    <path d="M0,-4 L14,-7 L14,7 L0,4 Z" fill="#c4cbd4" />
    <rect x={14} y={-5} width={170} height={10} fill="#aeb6c0" /><rect x={14} y={-5} width={170} height={3} fill="#eef2f6" />
    <rect x={180} y={-18} width={30} height={36} rx={6} fill="#3a2c22" />
    <path d={`M206,-24 L330,-26 C350,-26 352,26 330,26 L206,24 Z`} fill="#c8482f" />
    <path d={`M210,-16 L330,-18`} stroke="#f08a6c" strokeWidth={5} opacity={0.7} />
    {[0, 1, 2].map(i => <line key={i} x1={240 + i * 30} y1={-22} x2={240 + i * 30} y2={22} stroke="#8f2e1e" strokeWidth={4} />)}
  </g>
);
/** A sketched socket for a verb, in one of five shapes; fill (0..1) floods it with colour from the bottom. */
export type SocketShape = 'bubble' | 'bars' | 'stairs' | 'keyhole' | 'double';
export const Socket: React.FC<{x: number; y: number; shape: SocketShape; fill?: number; c?: string; o?: number; s?: number}> = ({x, y, shape, fill = 0, c = C.gold, o = 1, s = 1}) => {
  const id = useUid();
  const d = shape === 'bubble' ? 'M-56,-40 H56 Q72,-40 72,-24 V18 Q72,34 56,34 H-8 L-34,58 L-30,34 H-56 Q-72,34 -72,18 V-24 Q-72,-40 -56,-40 Z'
    : shape === 'bars' ? 'M-62,-34 H62 V-10 H-62 Z M-62,12 H62 V36 H-62 Z'
    : shape === 'stairs' ? 'M-66,40 V12 H-22 V-12 H22 V-40 H66 V40 Z'
    : shape === 'keyhole' ? 'M0,-48 A30,30 0 0 1 18,6 L30,50 H-30 L-18,6 A30,30 0 0 1 0,-48 Z'
    : 'M-56,-44 H44 V30 H-56 Z M-44,-32 H56 V42 H-44 Z';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <defs><clipPath id={id}><path d={d} fillRule="nonzero" /></clipPath></defs>
      <path d={d} fill="#0f1115" stroke="#4b5262" strokeWidth={4} strokeLinejoin="round" fillRule="nonzero" />
      <g clipPath={`url(#${id})`}>
        <rect x={-80} y={60 - 120 * fill} width={160} height={130} fill={c} />
        <rect x={-80} y={60 - 120 * fill} width={160} height={8} fill="#ffffff" opacity={0.35 * (fill > 0 && fill < 1 ? 1 : 0)} />
      </g>
      <path d={d} fill="none" stroke={fill > 0.5 ? lt(c, 0.3) : '#4b5262'} strokeWidth={4} strokeLinejoin="round" />
    </g>
  );
};
/** A bulb at the end of a wire: lit (0..1). */
export const Bulb: React.FC<{x: number; y: number; lit?: number; o?: number}> = ({x, y, lit = 0, o = 1}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    {lit > 0 ? <circle cx={0} cy={-12} r={70} fill={C.gold} opacity={0.18 * lit} /> : null}
    <path d="M-30,-14 A34,34 0 1 1 30,-14 C22,0 16,8 16,22 H-16 C-16,8 -22,0 -30,-14 Z" fill={mix('#3b3f48', '#ffe9a8', lit)} stroke={mix('#666c78', '#ffbf5e', lit)} strokeWidth={4} />
    <path d="M-10,8 L-4,-14 L4,-6 L10,-16" fill="none" stroke={mix('#7b818c', '#c06d10', lit)} strokeWidth={3} />
    <rect x={-17} y={22} width={34} height={22} rx={4} fill="#9aa1ac" /><path d="M-17,30 H17 M-17,38 H17" stroke="#5a606a" strokeWidth={3} />
  </g>
);
/** A knife switch on a wire: closed (0..1), colour by state. */
export const Switch: React.FC<{x: number; y: number; closed?: number; c?: string; o?: number}> = ({x, y, closed = 0, c = C.dim, o = 1}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    <circle cx={-26} cy={0} r={8} fill="#2a2e36" stroke={c} strokeWidth={4} />
    <circle cx={26} cy={0} r={8} fill="#2a2e36" stroke={c} strokeWidth={4} />
    <line x1={-26} y1={0} x2={-26 + 52 * Math.cos(-0.75 * (1 - closed))} y2={52 * Math.sin(-0.75 * (1 - closed))} stroke={c} strokeWidth={7} strokeLinecap="round" />
  </g>
);
