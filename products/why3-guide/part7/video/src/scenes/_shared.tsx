// Shared helpers for Part 7's scene files (not a scene module).
import React, {useContext} from 'react';
import {C, FONT, MONO, In, rgba, useS, interpolate, CL, SceneCtx} from '../kit';
import {GoalChip, W, Code as SeriesCode, type Status} from '../series';
import {SCENES} from '../script.mjs';
export {Fx, Illus, GoalChip, Verdict, W} from '../series';

/** The series code card; its provenance tag scales with the code (0.72 x), so it is pinned to the 24 px minimum here. */
export const Code: React.FC<React.ComponentProps<typeof SeriesCode>> = ({tag, ...p}) =>
  <SeriesCode {...p} tag={(tag ? <span style={{fontSize: 24}}>{tag}</span> : undefined) as any} />;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
type K = string | number;

/** Floor colours of the three-floor building (fixed from S0502 on). */
export const FLOOR = {prog: C.blue, ghost: '#d6c8ff', logic: C.violet};

/** Positioned text that fades or springs in on a cue. */
export const Lb: React.FC<{x: number; y: number; w?: number; at?: K; d?: number; out?: K; s?: number; c?: string; mono?: boolean; center?: boolean; it?: boolean; wt?: number; from?: any; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, w, at = 0, d = 0, out, s = 28, c = C.text, mono, center, it, wt = 600, from = 'fade', style, children}) => (
    <In at={at} d={d} out={out} x={x} y={y} w={w} from={from}>
      <div style={{fontFamily: mono ? MONO : FONT, fontSize: s, color: c, fontWeight: wt, fontStyle: it ? 'italic' : undefined, textAlign: center ? 'center' : undefined, lineHeight: 1.25, whiteSpace: w ? undefined : 'nowrap', ...style}}>{children}</div>
    </In>
  );

/** A small note at the bottom left. */
export const Note: React.FC<{at?: K; d?: number; y?: number; children?: React.ReactNode}> = ({at = 0, d = 0, y = 968, children}) => (
  <In at={at} d={d} x={100} y={y} from="fade">
    <div style={{fontFamily: FONT, fontSize: 24, fontStyle: 'italic', color: C.dim, whiteSpace: 'nowrap'}}>{children}</div>
  </In>
);

/** The series status chip placed on the board, appearing on a cue (optionally flipping status later). */
export const ChipAt: React.FC<{x: number; y: number; name?: string; status: Status; from?: Status; flip?: K; at?: K; d?: number; size?: number; out?: K}> =
  ({x, y, name = '', status, from, flip, at = 0, d = 0, size = 26, out}) => (
    <In at={at} d={d} x={x} y={y} from="pop" out={out}>
      {name ? <GoalChip name={name} status={status} from={from} at={flip} size={size} />
        : <div style={{width: size * 1.7, height: size * 1.7, borderRadius: '50%', background: status === 'proved' ? W.proved : W.invalid, color: C.bg, fontFamily: FONT, fontWeight: 800, fontSize: size * 1.1, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{status === 'proved' ? '✓' : '✗'}</div>}
    </In>
  );

/** Inline mono span. */
export const M: React.FC<{c?: string; children?: React.ReactNode}> = ({c = C.text, children}) => <span style={{fontFamily: MONO, color: c}}>{children}</span>;

/** A bump that rises on a cue and settles part-way: 0 -> 1 -> rest. */
export const useBump = () => {
  const S = useS();
  return (k: K, rest = 0.35, d = 0) => {
    if (!S.on(k, d)) return 0;
    const t = S.f - S.at(k, d);
    return interpolate(t, [0, 8, 22], [0, 1, rest], CL);
  };
};

const hx = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
export const mix = (a: string, b: string, t: number) => {
  const A = hx(a), B = hx(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * clamp01(t))).join(',')})`;
};

// ---- the declaration honeycomb (recurring element) --------------------------------------------
export const HR = 76;                        // hex radius at full size
const HW = Math.sqrt(3) * HR, HDY = 1.5 * HR;
export type Fam = 'types' | 'logic' | 'progs' | 'mods';
export const FAM: Record<Fam, {c: string; name: string}> = {
  types: {c: C.teal, name: 'types'}, logic: {c: C.violet, name: 'logic'}, progs: {c: C.blue, name: 'programs'}, mods: {c: C.slate, name: 'modules'},
};
export type Cell = {k: string; t: string; fam: Fam; x: number; y: number; small?: boolean; kw?: boolean};
const TX = 60 + 1.5 * HW, LX = TX + 3 * HW + 74, PX = LX + 3.5 * HW + 74, MX = PX + 1.5 * HW + 74;
const CY = 620;
/** Every cell of the map, at full size. kw: shown as a keyword (mono); otherwise a kind of type. */
export const CELLS: Cell[] = [
  {k: 'type', t: 'type', fam: 'types', x: TX, y: CY, kw: true},
  {k: 'abstract', t: 'abstract', fam: 'types', x: TX - HW / 2, y: CY - HDY},
  {k: 'alias', t: 'alias', fam: 'types', x: TX + HW / 2, y: CY - HDY},
  {k: 'record', t: 'record', fam: 'types', x: TX - HW, y: CY},
  {k: 'algebraic', t: 'algebraic', fam: 'types', x: TX + HW, y: CY},
  {k: 'range', t: 'range', fam: 'types', x: TX - HW / 2, y: CY + HDY},
  {k: 'float', t: 'float', fam: 'types', x: TX + HW / 2, y: CY + HDY},
  {k: 'function', t: 'function', fam: 'logic', x: LX, y: CY, kw: true},
  {k: 'constant', t: 'constant', fam: 'logic', x: LX - HW, y: CY, kw: true},
  {k: 'axiom', t: 'axiom', fam: 'logic', x: LX - HW / 2, y: CY - HDY, kw: true},
  {k: 'lemma', t: 'lemma', fam: 'logic', x: LX + HW / 2, y: CY - HDY, kw: true},
  {k: 'predicate', t: 'predicate', fam: 'logic', x: LX + HW, y: CY, kw: true},
  {k: 'inductive', t: 'inductive', fam: 'logic', x: LX - HW / 2, y: CY + HDY, kw: true},
  {k: 'coinductive', t: 'co-\ninductive', fam: 'logic', x: LX + HW / 2, y: CY + HDY, kw: true},
  {k: 'goal', t: 'goal', fam: 'logic', x: LX + 1.5 * HW, y: CY - HDY, kw: true},
  {k: 'let', t: 'let', fam: 'progs', x: PX, y: CY, kw: true},
  {k: 'val', t: 'val', fam: 'progs', x: PX - HW, y: CY, kw: true},
  {k: 'letrec', t: 'let rec', fam: 'progs', x: PX + HW, y: CY, kw: true},
  {k: 'exception', t: 'exception', fam: 'progs', x: PX + HW / 2, y: CY - HDY, kw: true},
  {k: 'ghost', t: 'ghost', fam: 'progs', x: PX - HW / 2, y: CY + HDY, small: true, kw: true},
  {k: 'partial', t: 'partial', fam: 'progs', x: PX + HW / 2, y: CY + HDY, small: true, kw: true},
  {k: 'use', t: 'use', fam: 'mods', x: MX + HW / 2, y: CY - HDY / 2, kw: true},
  {k: 'clone', t: 'clone', fam: 'mods', x: MX + 1.5 * HW, y: CY - HDY / 2, kw: true},
  {k: 'scope', t: 'scope', fam: 'mods', x: MX + HW, y: CY + HDY / 2, kw: true},
  {k: 'import', t: 'import', fam: 'mods', x: MX + 2 * HW, y: CY + HDY / 2, kw: true},
];
export const FAM_LABEL: Record<Fam, {x: number; y: number}> = {
  types: {x: TX, y: CY - HDY - HR - 58}, logic: {x: LX + HW / 4, y: CY - HDY - HR - 58}, progs: {x: PX, y: CY - HDY - HR - 58}, mods: {x: MX + 1.25 * HW, y: CY - HDY - HR - 58},
};
export const hexPts = (x: number, y: number, r: number) =>
  Array.from({length: 6}, (_, i) => { const a = (Math.PI / 180) * (60 * i - 90); return `${(x + r * Math.cos(a)).toFixed(1)},${(y + r * Math.sin(a)).toFixed(1)}`; }).join(' ');

/** Where and when each covered cell lights: [scene id, cue]. */
export const LIGHT: Record<string, [string, string]> = {
  type: ['S0101', 'decl'], record: ['S0101', 'decl'], abstract: ['S0202', 'abstract'], algebraic: ['S0301', 'decl'],
  range: ['S0401', 'decl'], float: ['S0403', 'decl'], let: ['S0501', 'let'], val: ['S0501', 'val'],
  function: ['S0503', 'card'], predicate: ['S0503', 'card'], lemma: ['S0504', 'card'], ghost: ['S0505', 'ghost'], partial: ['S0505', 'partial'],
  letrec: ['S0509', 'code'],
};
/** Cells named in the video but not taught: lit at half strength at the close. */
export const HALF = ['inductive', 'coinductive', 'axiom', 'goal', 'constant', 'exception', 'alias'];

/** Cell state: l = lit (0..1), mod = module cell (outline only), pulse = a ring as it lights. */
export type CellState = {l: number; out?: number; pulse?: number; show?: number; dx?: number; dy?: number};

/** The honeycomb drawn as SVG at full-size coordinates. `st` gives each cell's state. */
export const CombSvg: React.FC<{st: (c: Cell) => CellState; labels?: number; famLabels?: Record<Fam, number>; r?: number}> = ({st, labels = 1, famLabels, r = HR}) => (
  <g>
    {famLabels ? (Object.keys(FAM) as Fam[]).map(f => (
      <text key={f} x={FAM_LABEL[f].x} y={FAM_LABEL[f].y} textAnchor="middle" fill={FAM[f].c} fontFamily={FONT} fontWeight={800} fontSize={32} letterSpacing={2} opacity={famLabels[f]}>{FAM[f].name.toUpperCase()}</text>
    )) : null}
    {CELLS.map(c => {
      const s = st(c);
      const show = s.show ?? 1;
      if (show <= 0) return null;
      const col = FAM[c.fam].c;
      const rr = (c.small ? r * 0.74 : r) - 4;
      const x = c.x + (s.dx ?? 0), y = c.y + (s.dy ?? 0);
      const outl = s.out ?? 0;
      const fill = outl > 0 ? rgba(col, 0.04 * (1 - outl)) : s.l > 0 ? rgba(col, 0.12 + 0.6 * s.l) : '#111830';
      const lines = c.t.split('\n');
      return (
        <g key={c.k} opacity={show}>
          <polygon points={hexPts(x, y, rr)} fill={fill} stroke={rgba(col, outl > 0 ? 0.85 : 0.35 + 0.65 * s.l)} strokeWidth={outl > 0 ? 3 : 3} strokeDasharray={outl > 0.5 ? '10 7' : undefined} />
          {s.l <= 0 && outl <= 0 ? <polygon points={hexPts(x, y, rr - 9)} fill="none" stroke={rgba(col, 0.16)} strokeWidth={2} /> : null}
          {s.pulse && s.pulse > 0 ? <polygon points={hexPts(x, y, rr + 26 * s.pulse)} fill="none" stroke={col} strokeWidth={5} opacity={1 - s.pulse} /> : null}
          {labels > 0 ? lines.map((ln, i) => (
            <text key={i} x={x} y={y + 9 + (i - (lines.length - 1) / 2) * 27} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={c.small || ln.length > 8 ? 24 : 26}
              fill={s.l > 0.5 ? C.bg : outl > 0 ? rgba(col, 0.9) : rgba(C.text, 0.55 + 0.45 * s.l)} opacity={labels}>{ln}</text>
          )) : null}
        </g>
      );
    })}
  </g>
);

/** Mini honeycomb geometry: full map scaled into the top-right corner. */
export const MINI = {s: 0.17, cx: 1640, cy: 92};
export const FULLC = {x: 960, y: 620};
export const miniTf = (p: number) => {
  const s = lerp(1, MINI.s, p), tx = lerp(FULLC.x, MINI.cx, p), ty = lerp(FULLC.y, MINI.cy, p);
  return `translate(${tx} ${ty}) scale(${s}) translate(${-FULLC.x} ${-FULLC.y})`;
};
const order = (id: string) => SCENES.findIndex((s: any) => s.id === id);

/** The progress map in the top-right corner: cells covered in earlier scenes are lit; this scene's cells light on their cue. */
export const MiniComb: React.FC = () => {
  const S = useS();
  const {id} = useContext(SceneCtx);
  const me = order(id);
  const st = (c: Cell): CellState => {
    if (c.fam === 'mods') return {l: 0, out: 1};
    const L = LIGHT[c.k];
    if (!L) return {l: 0};
    const o = order(L[0]);
    if (o < me) return {l: 1};
    if (o > me) return {l: 0};
    const p = S.lin(L[1], 12);
    const t = S.on(L[1]) ? clamp01((S.f - S.at(L[1])) / 24) : 0;
    return {l: p, pulse: t > 0 && t < 1 ? t : 0};
  };
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none'}}>
      <g transform={miniTf(1)}><CombSvg st={st} labels={0} r={HR} /></g>
    </svg>
  );
};

// ---- the chandelier: a tree of 4 nodes (root with children A and B, and C under A) -----------
export type Drop = {k: string; x: number; y: number};
/** Geometry relative to the hook at (hx, hy). Each drop is a Node; each brass arm is a forest; a knob is Empty. */
export const chandelier = (hx: number, hy: number) => {
  const root = {k: 'root', x: hx, y: hy + 120};
  const a = {k: 'a', x: hx - 150, y: hy + 300};
  const b = {k: 'b', x: hx + 150, y: hy + 300};
  const c = {k: 'c', x: hx - 150, y: hy + 480};
  const arms = [
    {k: 'froot', y: hy + 210, x0: hx - 210, x1: hx + 250, from: root, holds: [a, b]},
    {k: 'fa', y: hy + 390, x0: hx - 210, x1: hx - 60, from: a, holds: [c]},
    {k: 'fb', y: hy + 390, x0: hx + 110, x1: hx + 190, from: b, holds: []},
    {k: 'fc', y: hy + 570, x0: hx - 190, x1: hx - 110, from: c, holds: []},
  ];
  return {root, drops: [root, a, b, c], arms};
};
const GLASS = '#bfe9ff', BRASS = '#d9a441';
/** Draws the chandelier. glow[k] (0..1) lights a drop; label[k] puts a number on a drop. tint: 0 = plain, 1 = two materials. */
export const DEPTH: Record<string, number> = {root: 0, froot: 1, a: 2, b: 2, fa: 3, fb: 3, c: 4, fc: 5};
/** level: materials colour in from the ceiling down (an element at depth d is coloured by level - d). */
export const Chandelier: React.FC<{hx: number; hy: number; level?: number; glow?: Record<string, number>; label?: Record<string, React.ReactNode>; show?: number}> = ({hx, hy, level = 9, glow = {}, label = {}, show = 1}) => {
  const g = chandelier(hx, hy);
  const glassOf = (k: string) => mix('#8a93ad', GLASS, clamp01(level - DEPTH[k])), brassOf = (k: string) => mix('#8a93ad', BRASS, clamp01(level - DEPTH[k]));
  return (
    <g opacity={show}>
      <rect x={hx - 60} y={hy - 18} width={120} height={14} rx={6} fill="#4a5578" />
      <path d={`M${hx},${hy - 4} q 14,10 0,22 q -14,10 0,22`} stroke="#b9c2da" strokeWidth={5} fill="none" />
      <line x1={hx} y1={hy + 40} x2={hx} y2={g.root.y - 34} stroke="#b9c2da" strokeWidth={4} />
      {g.arms.map(a => { const brassC = brassOf(a.k); return (
        <g key={a.k}>
          <line x1={a.from.x} y1={a.from.y + 40} x2={a.from.x} y2={a.y} stroke={brassC} strokeWidth={6} />
          <line x1={a.x0} y1={a.y} x2={a.x1} y2={a.y} stroke={brassC} strokeWidth={12} strokeLinecap="round" />
          <circle cx={a.x1 + 6} cy={a.y} r={13} fill={brassC} stroke="#7a5a1c" strokeWidth={3} />
          {a.holds.map(h => <line key={h.k} x1={h.x} y1={a.y} x2={h.x} y2={h.y - 34} stroke={brassC} strokeWidth={4} />)}
        </g>
      ); })}
      {g.drops.map(d => {
        const gl = glow[d.k] ?? 0;
        const glassC = glassOf(d.k);
        return (
          <g key={d.k}>
            {gl > 0 ? <circle cx={d.x} cy={d.y + 4} r={58} fill={rgba(C.gold, 0.3 * gl)} /> : null}
            <path d={`M${d.x},${d.y - 38} C ${d.x + 34},${d.y - 4} ${d.x + 30},${d.y + 38} ${d.x},${d.y + 40} C ${d.x - 30},${d.y + 38} ${d.x - 34},${d.y - 4} ${d.x},${d.y - 38} Z`}
              fill={gl > 0 ? mix(GLASS, '#fff3c4', gl) : glassC} fillOpacity={gl > 0 ? 1 : 0.55} stroke={glassC} strokeWidth={3} />
            <path d={`M${d.x - 10},${d.y - 14} q -8,16 -2,32`} stroke="#ffffff" strokeOpacity={0.6} strokeWidth={3} fill="none" />
            {label[d.k] !== undefined ? <text x={d.x} y={d.y + 16} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={36} fill={C.bg}>{label[d.k]}</text> : null}
          </g>
        );
      })}
    </g>
  );
};
export const CH = {GLASS, BRASS};

// ---- the three-floor building (S0502 to S0506) -------------------------------------------------
export const BLD = {x0: 760, x1: 1820, floors: [
  {k: 'logic', name: 'logic', c: FLOOR.logic, y0: 262, y1: 452},
  {k: 'ghost', name: 'ghost code', c: FLOOR.ghost, y0: 462, y1: 652},
  {k: 'prog', name: 'programs', c: FLOOR.prog, y0: 662, y1: 852},
], well: {x0: 1180, x1: 1420}};
/** The building in section. doors[k] opens the stairwell door on floor k (0..1); well shows the central stairwell. */
export const Building: React.FC<{show?: number; doors?: Record<string, number>; well?: number; dimFloor?: Record<string, number>}> = ({show = 1, doors = {}, well = 1, dimFloor = {}}) => {
  const {x0, x1, floors} = BLD;
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} opacity={show}>
      <polygon points={`${x0 - 20},${floors[0].y0 - 4} ${(x0 + x1) / 2},${floors[0].y0 - 44} ${x1 + 20},${floors[0].y0 - 4}`} fill="#1a2242" stroke={C.line} strokeWidth={4} />
      {floors.map(f => (
        <g key={f.k} opacity={1 - 0.6 * (dimFloor[f.k] ?? 0)}>
          <rect x={x0} y={f.y0} width={x1 - x0} height={f.y1 - f.y0} fill={rgba(f.c, 0.1)} stroke={rgba(f.c, 0.75)} strokeWidth={3} />
          <rect x={x0} y={f.y1 - 8} width={x1 - x0} height={10} fill={rgba(f.c, 0.6)} />
          <text x={x0 + 20} y={f.y0 + 40} fontFamily={FONT} fontWeight={800} fontSize={28} fill={f.c}>{f.name}</text>
        </g>
      ))}
      <line x1={x0 - 40} y1={floors[2].y1 + 2} x2={x1 + 40} y2={floors[2].y1 + 2} stroke={C.slate} strokeWidth={5} />
      {well > 0 ? (
        <g opacity={well}>
          <rect x={BLD.well.x0} y={floors[0].y0} width={BLD.well.x1 - BLD.well.x0} height={floors[2].y1 - floors[0].y0} fill="#0d1328" stroke={C.slate} strokeWidth={3} />
          {Array.from({length: 18}, (_, i) => {
            const y = floors[0].y0 + 20 + i * 32;
            return <line key={i} x1={BLD.well.x0 + 12} y1={y} x2={BLD.well.x1 - 12} y2={y + 14} stroke={rgba(C.slate, 0.45)} strokeWidth={3} />;
          })}
          {floors.map(f => {
            const p = doors[f.k] ?? 0;
            const dy0 = f.y1 - 128, dx = BLD.well.x1;
            return (
              <g key={f.k}>
                {p > 0 ? <polygon points={`${dx},${dy0} ${dx + 260 * p},${dy0 - 20} ${dx + 260 * p},${f.y1 + 6} ${dx},${f.y1 - 8}`} fill={rgba('#fff2c0', 0.22 * p)} /> : null}
                <rect x={dx} y={dy0} width={10} height={120} fill={C.slate} />
                <rect x={dx} y={dy0} width={Math.max(6, 70 * (1 - p))} height={120} fill={p > 0 ? '#3a4568' : '#2a3352'} stroke={C.slate} strokeWidth={2.5} />
              </g>
            );
          })}
        </g>
      ) : null}
    </svg>
  );
};
