// Never Late: this video's recorded elements and its space-station world.
// Recurring: the timetable (lanes, amber ↑ Releases, amber ▼ deadlines, Job blocks, split brackets), the priority
// ladder (rungs 1–7, copper Kernel rung, NVIC chip, pending lamps, the copper ceiling bar), the station plan
// (flash and RAM rows of modules joined by hatches), the downlink (debug letters coloured per Task) and a Rust card.
// World pieces: module hulls (hull #c9ced6 rims), hatches, portholes. Positions are in the 1920×1080 frame.
import React from 'react';
import {interpolateColors} from 'remotion';
import timingJson from './timing.json';
import {C, FONT, MONO, rgba, useS, In, CL, interpolate} from './kit';
type K = string | number;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const mix = (a: string, b: string, t: number) => interpolateColors(clamp01(t), [0, 1], [a, b]);
export const bump = (p: number) => Math.sin(Math.PI * clamp01(p));
export const range = (a: number, b: number) => Array.from({length: Math.max(0, b - a)}, (_, i) => a + i);
export {CL, interpolate};
export const words = (id: string): {w: string; s: number}[] => ((timingJson as any)[id]?.words || []);

export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.22, whiteSpace: 'nowrap'});

/** A placed text label that springs in on a key. */
export const Lb: React.FC<{at: K; d?: number; x: number; y: number; w?: number; s?: number; c?: string; wt?: number; center?: boolean; right?: boolean; from?: any; out?: K; dim?: K; it?: boolean; wrap?: boolean; mono?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({at, d = 0, x, y, w, s = 32, c = C.text, wt = 700, center, right, from = 'up', out, dim, it, wrap, mono, style, children}) => (
    <In at={at} d={d} x={center && w ? x - w / 2 : right && w ? x - w : x} y={y} w={w} from={from} out={out} dim={dim}>
      <div style={{...txt(s, wt, c, mono), whiteSpace: wrap ? 'normal' : 'nowrap', textAlign: center ? 'center' : right ? 'right' : 'left', fontStyle: it ? 'italic' : 'normal', ...style}}>{children}</div>
    </In>
  );

/** A rounded tag as a plain element. */
export const Pill: React.FC<{c?: string; s?: number; solid?: boolean; mono?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> = ({c = C.slate, s = 30, solid, mono, style, children}) => (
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

/** A struck-out line over x1..x2 at y. */
export const Strike: React.FC<{x1: number; x2: number; y: number; p: number; c?: string}> = ({x1, x2, y, p, c = C.red}) => p > 0 ? <line x1={x1} y1={y} x2={lerp(x1, x2, clamp01(p))} y2={y} stroke={c} strokeWidth={5} strokeLinecap="round" /> : null;

// ---------------------------------------------------------------- Task colours (a Partition's hue, a shade per Task)
export const TASK: Record<string, string> = {
  control: '#6aa9ff', echo: '#8fc0ff', sensor: '#4d8fe6',
  pulse: '#cdb98f', log: '#e2d3ad',
  filter: '#ee8fd8', sampler: '#f5b5e6',
};
export const LETTER: Record<string, string> = {A: TASK.control, E: TASK.echo, B: TASK.sensor, D: TASK.pulse, C: TASK.log, F: TASK.filter, G: TASK.sampler, T: C.sand, s: C.sand, S: C.sand};
/** The QEMU log of 2026-12-03. */
export const RUN = 'AFCGABDAEABFDACAEBFDAABDFAECABDAFGAEBDACABDFAEDABFADCAEBFAA';

// ---------------------------------------------------------------- the timetable (recurring 1)
/** An axis: maps a time t (ms) to an x. */
export const axis = (x0: number, x1: number, t0: number, t1: number) => (t: number) => x0 + ((t - t0) / (t1 - t0)) * (x1 - x0);

/** One lane: a baseline at y from x0 to x1 with a label at the left. */
export const Lane: React.FC<{x0: number; x1: number; y: number; label?: React.ReactNode; sub?: string; c?: string; p?: number; o?: number; s?: number; mono?: boolean}> = ({x0, x1, y, label, sub, c = C.text, p = 1, o = 1, s = 30, mono}) => p > 0 ? (
  <g opacity={o}>
    <line x1={x0} y1={y} x2={lerp(x0, x1, clamp01(p))} y2={y} stroke={C.line} strokeWidth={3} />
    {label ? <text x={x0 - 18} y={y - 14} textAnchor="end" fill={c} fontFamily={mono ? MONO : FONT} fontWeight={700} fontSize={s} opacity={clamp01(p * 2)}>{label}</text> : null}
    {sub ? <text x={x0 - 18} y={y + 16} textAnchor="end" fill={C.dim} fontFamily={FONT} fontWeight={600} fontSize={22} opacity={clamp01(p * 2)}>{sub}</text> : null}
  </g>
) : null;

/** Tick labels under an axis. */
export const Ticks: React.FC<{px: (t: number) => number; y: number; ts: number[]; unit?: string; o?: number; s?: number}> = ({px, y, ts, unit = 'ms', o = 1, s = 24}) => (
  <g opacity={o}>
    {ts.map((t, i) => (
      <g key={t}>
        <line x1={px(t)} y1={y - 6} x2={px(t)} y2={y + 6} stroke={C.dim} strokeWidth={2.5} />
        <text x={px(t)} y={y + 34} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={s}>{t}{i === ts.length - 1 && unit ? ` ${unit}` : ''}</text>
      </g>
    ))}
  </g>
);

/** An amber Release arrow ↑ standing on the baseline y. */
export const Up: React.FC<{x: number; y: number; h?: number; c?: string; o?: number; w?: number}> = ({x, y, h = 70, c = C.amber, o = 1, w = 4}) => o > 0 ? (
  <g opacity={o}>
    <line x1={x} y1={y} x2={x} y2={y - h + 10} stroke={c} strokeWidth={w} />
    <polygon points={`${x},${y - h - 4} ${x - 10},${y - h + 14} ${x + 10},${y - h + 14}`} fill={c} />
  </g>
) : null;

/** An amber deadline flag ▼ above the baseline y (the docking window closing). miss turns it red. */
export const Dl: React.FC<{x: number; y: number; h?: number; c?: string; o?: number; miss?: number; ok?: number}> = ({x, y, h = 70, c = C.amber, o = 1, miss = 0, ok = 0}) => {
  if (o <= 0) return null;
  const col = miss > 0 ? mix(c, C.red, miss) : ok > 0 ? mix(c, C.green, ok) : c;
  return (
    <g opacity={o}>
      <line x1={x} y1={y} x2={x} y2={y - h + 8} stroke={col} strokeWidth={3} strokeDasharray="6 5" />
      <polygon points={`${x},${y - h + 14} ${x - 12},${y - h - 6} ${x + 12},${y - h - 6}`} fill={col} />
    </g>
  );
};

/** A Job block standing on the baseline y, from x1 to x2; p grows it from the left. */
export const Blk: React.FC<{x1: number; x2: number; y: number; h?: number; c?: string; p?: number; o?: number; ghost?: boolean; label?: string; lc?: string}> = ({x1, x2, y, h = 44, c = C.sky, p = 1, o = 1, ghost, label, lc}) => {
  if (p <= 0 || o <= 0) return null;
  const xb = lerp(x1, x2, clamp01(p));
  return (
    <g opacity={o}>
      <rect x={x1} y={y - h} width={Math.max(0, xb - x1)} height={h} rx={7} fill={ghost ? rgba(c, 0.1) : rgba(c, 0.85)} stroke={c} strokeWidth={ghost ? 2.5 : 0} strokeDasharray={ghost ? '9 7' : undefined} />
      {label && p > 0.8 ? <text x={(x1 + x2) / 2} y={y - h / 2 + 9} textAnchor="middle" fill={lc || (ghost ? c : C.bg)} fontFamily={FONT} fontWeight={800} fontSize={24}>{label}</text> : null}
    </g>
  );
};

/** The thin dashed bracket joining the two halves of a preempted Job (drawn above them). */
export const Brk: React.FC<{xa: number; xb: number; y: number; c?: string; o?: number}> = ({xa, xb, y, c = C.dim, o = 1}) => o > 0 ? (
  <path d={`M${xa},${y + 10} L${xa},${y} L${xb},${y} L${xb},${y + 10}`} fill="none" stroke={c} strokeWidth={2.5} strokeDasharray="7 6" opacity={o} />
) : null;

/** A horizontal bracket with a label (above when up). */
export const Span: React.FC<{xa: number; xb: number; y: number; c?: string; o?: number; label?: React.ReactNode; up?: boolean; s?: number}> = ({xa, xb, y, c = C.amber, o = 1, label, up = true, s = 26}) => o > 0 ? (
  <g opacity={o}>
    <path d={`M${xa},${y + (up ? 10 : -10)} L${xa},${y} L${xb},${y} L${xb},${y + (up ? 10 : -10)}`} fill="none" stroke={c} strokeWidth={3.5} />
    {label ? <text x={(xa + xb) / 2} y={up ? y - 12 : y + s + 8} textAnchor="middle" fill={c} fontFamily={FONT} fontWeight={700} fontSize={s}>{label}</text> : null}
  </g>
) : null;

// ---------------------------------------------------------------- the priority ladder (recurring 2)
/** Rungs 1–7 (7 on top), a copper Kernel rung above 7, a slate NVIC chip at the left. y is rung 7's height.
    lamps: rung → 0..1; names: rung → label at the right; bar: ceiling level (0 at the foot, 7 = rung 7); dimTo: dims rungs at or below the bar. */
export type LadderP = {x: number; y: number; w?: number; gap?: number; o?: number; rungs?: number; kernel?: number; nvic?: number; lamps?: Record<number, number>; names?: Record<number, React.ReactNode>; nameC?: Record<number, string>; bar?: number; barO?: number; dim?: number; s?: number; only?: number[]; press?: Record<number, number>; noKernel?: boolean};
export const rungY = (y: number, gap: number, n: number) => y + (7 - n) * gap;
export const Ladder: React.FC<LadderP> = ({x, y, w = 300, gap = 70, o = 1, rungs = 1, kernel = 0, nvic = 0, lamps = {}, names = {}, nameC = {}, bar = 0, barO = 0, dim = 0, s = 28, only, press = {}}) => {
  if (o <= 0) return null;
  const list = only || [1, 2, 3, 4, 5, 6, 7];
  const top = rungY(y, gap, 8), foot = rungY(y, gap, 0) + 10;
  const barY = rungY(y, gap, bar) - 38;
  return (
    <g opacity={o}>
      <line x1={x} y1={top - 20} x2={x} y2={foot} stroke={C.line} strokeWidth={6} />
      <line x1={x + w} y1={top - 20} x2={x + w} y2={foot} stroke={C.line} strokeWidth={6} />
      {list.map((n, i) => {
        const p = clamp01(rungs * list.length - i);
        if (p <= 0) return null;
        const ry = rungY(y, gap, n);
        const dm = dim > 0 && n <= bar + 0.01 ? 1 - 0.65 * dim : 1;
        const lp = lamps[n] || 0;
        const pr = press[n] || 0;
        return (
          <g key={n} opacity={p * dm}>
            <line x1={x} y1={ry} x2={x + w} y2={ry} stroke={C.slate} strokeWidth={6} strokeLinecap="round" />
            <text x={x + 26} y={ry - 12} fill={C.dim} fontFamily={MONO} fontWeight={700} fontSize={24}>{n}</text>
            <circle cx={x + w - 30} cy={ry - 18 - pr * (ry - barY - 34)} r={13} fill={lp > 0 ? rgba(C.amber, 0.3 + 0.7 * lp) : rgba(C.panel2, 1)} stroke={lp > 0 ? C.amber : C.line} strokeWidth={3} />
            {names[n] ? <text x={x + w + 24} y={ry + 10} fill={nameC[n] || C.text} fontFamily={FONT} fontWeight={700} fontSize={s}>{names[n]}</text> : null}
          </g>
        );
      })}
      {kernel > 0 ? (
        <g opacity={clamp01(kernel)}>
          <rect x={x - 8} y={top - 11} width={w + 16} height={22} rx={11} fill={C.copper} />
          <text x={x + w + 24} y={top + 10} fill={C.copper} fontFamily={FONT} fontWeight={800} fontSize={s}>Kernel</text>
        </g>
      ) : null}
      {barO > 0 ? (
        <g opacity={barO}>
          <rect x={x + 6} y={barY} width={w - 12} height={foot - barY} rx={8} fill={rgba(C.copper, 0.22)} stroke={rgba(C.copper, 0.85)} strokeWidth={3} />
          <line x1={x - 14} y1={barY} x2={x + w + 14} y2={barY} stroke={C.copper} strokeWidth={6} strokeLinecap="round" />
        </g>
      ) : null}
      {nvic > 0 ? (
        <g opacity={clamp01(nvic)}>
          <rect x={x - 170} y={rungY(y, gap, 4) - 50} width={120} height={100} rx={12} fill={rgba(C.slate, 0.16)} stroke={C.slate} strokeWidth={3} />
          {range(0, 5).map(k => <line key={k} x1={x - 160 + k * 25} y1={rungY(y, gap, 4) + 50} x2={x - 160 + k * 25} y2={rungY(y, gap, 4) + 64} stroke={C.slate} strokeWidth={3} />)}
          <text x={x - 110} y={rungY(y, gap, 4) + 9} textAnchor="middle" fill={C.slate} fontFamily={MONO} fontWeight={700} fontSize={26}>NVIC</text>
        </g>
      ) : null}
    </g>
  );
};

// ---------------------------------------------------------------- station world: hulls, hatches, portholes
/** A module: a rounded hull with a hull-coloured rim and an interior in its hue. thick: extra rim layers. */
export const Hull: React.FC<{x: number; y: number; w: number; h: number; c?: string; o?: number; fill?: number; thick?: number; rim?: string; r?: number; dash?: boolean}> = ({x, y, w, h, c = C.sky, o = 1, fill = 0.14, thick = 0, rim = C.hull, r = 22, dash}) => o > 0 ? (
  <g opacity={o}>
    {range(0, Math.ceil(thick)).map(k => <rect key={k} x={x - 8 * (k + 1)} y={y - 8 * (k + 1)} width={w + 16 * (k + 1)} height={h + 16 * (k + 1)} rx={r + 8 * (k + 1)} fill="none" stroke={rgba(rim, 0.55 * clamp01(thick - k))} strokeWidth={3} />)}
    <rect x={x} y={y} width={w} height={h} rx={r} fill={rgba(c, fill)} stroke={rim} strokeWidth={4} strokeDasharray={dash ? '12 8' : undefined} />
    <rect x={x + 7} y={y + 7} width={w - 14} height={h - 14} rx={r - 6} fill="none" stroke={rgba(c, 0.55)} strokeWidth={2} />
  </g>
) : null;

/** A hatch in a vertical wall at (x, y): open 0 (sealed) .. 1 (swung open). */
export const Hatch: React.FC<{x: number; y: number; h?: number; open?: number; o?: number; c?: string; lock?: number}> = ({x, y, h = 60, open = 0, o = 1, c = C.hull, lock = 0}) => o > 0 ? (
  <g opacity={o}>
    <rect x={x - 9} y={y - h / 2} width={18} height={h} rx={6} fill={C.bg} stroke={c} strokeWidth={3} />
    <rect x={x - 6} y={y - h / 2 + 4} width={12} height={(h - 8) * (1 - clamp01(open))} rx={4} fill={rgba(c, 0.75)} />
    {lock > 0 ? <rect x={x - 16} y={y - 8} width={32} height={16} rx={5} fill={C.slate} opacity={clamp01(lock)} /> : null}
  </g>
) : null;

/** A round porthole: a window onto a peripheral. */
export const Porthole: React.FC<{x: number; y: number; r?: number; open?: number; o?: number; c?: string}> = ({x, y, r = 24, open = 1, o = 1, c = C.slate}) => o > 0 ? (
  <g opacity={o}>
    <circle cx={x} cy={y} r={r} fill={rgba(c, 0.12 + 0.25 * open)} stroke={C.hull} strokeWidth={5} />
    <circle cx={x} cy={y} r={r * 0.62 * (1 - open)} fill={rgba(C.hull, 0.6)} />
  </g>
) : null;

// ---------------------------------------------------------------- the station plan (recurring 3)
/** The memory map as a station: a flash row and a RAM row of modules joined by hatches.
    Rooms: shared (core + rsk, flash only), kernel (copper), part0 sky, part2 rose, part1 sand.
    lit: room id → 0..1 (0 = unlit/dark); open: hatch opening 0..1; all in a local box of 1000 × 420 scaled by s. */
export type RoomId = 'fshared' | 'fkern' | 'fp0' | 'fp2' | 'fp1' | 'rkern' | 'rp0' | 'rp2' | 'rp1';
export const PLAN_ROOMS: {id: RoomId; row: 0 | 1; x: number; w: number; c: string; t: string}[] = [
  {id: 'fshared', row: 0, x: 0, w: 170, c: C.slate, t: 'core + rsk'},
  {id: 'fkern', row: 0, x: 186, w: 180, c: C.copper, t: 'Kernel'},
  {id: 'fp0', row: 0, x: 382, w: 210, c: C.sky, t: 'part0'},
  {id: 'fp2', row: 0, x: 608, w: 180, c: C.rose, t: 'part2'},
  {id: 'fp1', row: 0, x: 804, w: 196, c: C.sand, t: 'part1'},
  {id: 'rkern', row: 1, x: 0, w: 260, c: C.copper, t: 'Kernel'},
  {id: 'rp0', row: 1, x: 276, w: 290, c: C.sky, t: 'part0'},
  {id: 'rp2', row: 1, x: 582, w: 200, c: C.rose, t: 'part2'},
  {id: 'rp1', row: 1, x: 798, w: 202, c: C.sand, t: 'part1'},
];
export const PLAN_ROW_Y = [40, 250];
export const PLAN_ROOM_H = 150;
/** The frame position of a room's centre, for a plan placed at (x, y) with scale s. */
export const roomC = (id: RoomId, x: number, y: number, s = 1) => {
  const r = PLAN_ROOMS.find(q => q.id === id)!;
  return [x + (r.x + r.w / 2) * s, y + (PLAN_ROW_Y[r.row] + PLAN_ROOM_H / 2) * s];
};
export const Plan: React.FC<{x: number; y: number; s?: number; o?: number; p?: number; lit?: Partial<Record<RoomId, number>>; base?: number; open?: number; labels?: boolean; rowLabels?: boolean; seal?: number; flash?: Partial<Record<RoomId, number>>; ts?: number}> = ({x, y, s = 1, o = 1, p = 1, lit = {}, base = 1, open = 0, labels = true, rowLabels = true, seal = 0, flash = {}, ts = 26}) => {
  if (o <= 0 || p <= 0) return null;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      {rowLabels ? <>
        <text x={-20} y={PLAN_ROW_Y[0] + 84} textAnchor="end" fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={ts}>flash</text>
        <text x={-20} y={PLAN_ROW_Y[1] + 84} textAnchor="end" fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={ts}>RAM</text>
      </> : null}
      {/* the spine of each row */}
      {[0, 1].map(rw => <line key={rw} x1={0} y1={PLAN_ROW_Y[rw] + PLAN_ROOM_H / 2} x2={1000 * clamp01(p * 1.3)} y2={PLAN_ROW_Y[rw] + PLAN_ROOM_H / 2} stroke={rgba(C.hull, 0.35)} strokeWidth={10} />)}
      {PLAN_ROOMS.map((r, i) => {
        const q = clamp01(p * 9 - i);
        if (q <= 0) return null;
        const l = lit[r.id] ?? base;
        const fl = flash[r.id] || 0;
        const ry = PLAN_ROW_Y[r.row];
        return (
          <g key={r.id} opacity={q}>
            <rect x={r.x} y={ry} width={r.w} height={PLAN_ROOM_H} rx={18} fill={fl > 0 ? mix(rgba(r.c, 0.06 + 0.3 * l), rgba(C.red, 0.5), fl) : rgba(r.c, 0.05 + 0.3 * l)} stroke={fl > 0 ? mix(C.hull, C.red, fl) : mix('#4a505c', C.hull, 0.35 + 0.65 * l)} strokeWidth={4} />
            {labels ? <text x={r.x + r.w / 2} y={ry + PLAN_ROOM_H / 2 + 10} textAnchor="middle" fill={mix(C.dim, r.c, 0.3 + 0.7 * l)} fontFamily={FONT} fontWeight={800} fontSize={ts}>{r.t}</text> : null}
          </g>
        );
      })}
      {/* hatches between neighbouring rooms */}
      {PLAN_ROOMS.map((r, i) => {
        const nx = PLAN_ROOMS[i + 1];
        if (!nx || nx.row !== r.row) return null;
        const hx = (r.x + r.w + nx.x) / 2;
        return <Hatch key={'h' + i} x={hx} y={PLAN_ROW_Y[r.row] + PLAN_ROOM_H / 2} h={50} open={open} lock={seal} o={clamp01(p * 9 - i - 1)} />;
      })}
    </g>
  );
};

// ---------------------------------------------------------------- the downlink (recurring 4)
/** A slate console panel; letters stream in, each in its Task's colour. n: how many characters of text show. */
export const Downlink: React.FC<{x: number; y: number; w: number; h: number; text: string; n?: number; s?: number; o?: number; title?: string; lines?: {t: string; c?: string}[]; grey?: Record<number, number>; colors?: Record<string, string>}> = ({x, y, w, h, text, n, s = 34, o = 1, title = 'downlink', lines = [], grey = {}, colors = LETTER}) => {
  if (o <= 0) return null;
  const shown = text.slice(0, n === undefined ? text.length : Math.max(0, Math.floor(n)));
  const per = Math.max(1, Math.floor((w - 52) / (s * 0.6 + 2)));
  const rows: string[] = [];
  for (let i = 0; i < shown.length; i += per) rows.push(shown.slice(i, i + per));
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 18, background: '#0c0f14', border: `3px solid ${rgba(C.slate, 0.8)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', overflow: 'hidden'}}>
      <div style={{...txt(24, 700, C.slate), letterSpacing: 3, textTransform: 'uppercase', padding: '10px 20px', borderBottom: `2px solid ${rgba(C.slate, 0.35)}`, display: 'flex', alignItems: 'center', gap: 12}}>
        <span style={{width: 12, height: 12, borderRadius: 6, background: C.green, display: 'inline-block'}} />{title}
      </div>
      <div style={{padding: '12px 22px'}}>
        {rows.map((r, i) => (
          <div key={i} style={{...txt(s, 700, C.text, true), letterSpacing: 2}}>
            {r.split('').map((ch, k) => {
              const idx = i * per + k;
              const g = grey[idx] || 0;
              return <span key={k} style={{color: g > 0 ? mix(colors[ch] || C.text, '#4a505c', g) : colors[ch] || C.text}}>{ch}</span>;
            })}
          </div>
        ))}
        {lines.map((l, i) => <div key={'l' + i} style={{...txt(s * 0.78, 700, l.c || C.text, true), marginTop: 6}}>{l.t}</div>)}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- the Rust code card
const RKW = /\b(pub|fn|let|mut|match|if|else|use|as|static|loop|while|return|move|const|struct|impl|mod|true|false)\b/;
/** Colours one line of Rust: keywords blue-grey, macros lilac, strings/chars sand-pink, units amber, comments dim. */
export const paintRust = (line: string, key: string | number): React.ReactNode[] => {
  const out: React.ReactNode[] = [];
  const re = /(\/\/.*$)|("(?:[^"\\]|\\.)*")|(b?'(?:[^'\\]|\\.)')|(\.(?:ms|us|ns|s|min|h|KiB|MiB|B|cycles|ticks)\(\))|([A-Za-z_][A-Za-z0-9_]*!)|(\b[A-Za-z_][A-Za-z0-9_]*\b)/g;
  let last = 0; let m: RegExpExecArray | null; let k = 0;
  while ((m = re.exec(line))) {
    if (m.index > last) out.push(line.slice(last, m.index));
    const t = m[0];
    let col: string | null = null;
    if (m[1]) col = C.dim; else if (m[2] || m[3]) col = C.str; else if (m[4]) col = C.amber; else if (m[5]) col = C.lilac; else if (m[6] && RKW.test(t) && t.match(RKW)![0] === t) col = C.kw;
    out.push(col ? <span key={`${key}_${k++}`} style={{color: col}}>{t}</span> : t);
    last = m.index + t.length;
  }
  if (last < line.length) out.push(line.slice(last));
  return out;
};
/** A Rust card. vis(i) gives line i's opacity (0 hides it); hl: highlighted lines (amber band); title: a file caption. */
export const Rust: React.FC<{x: number; y: number; w: number; lines: string[]; s?: number; vis?: (i: number) => number; hl?: number[]; hlc?: string; title?: string; o?: number; border?: string; lh?: number; dimOthers?: number; h?: number}> = ({x, y, w, lines, s = 26, vis, hl = [], hlc = C.amber, title, o = 1, border = C.lilac, lh = 1.5, dimOthers = 0, h}) => {
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 18, background: '#0d1117', border: `2.5px solid ${rgba(border, 0.55)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', overflow: 'hidden'}}>
      {title ? <div style={{...txt(24, 700, C.dim, true), padding: '10px 22px', borderBottom: `1.5px solid ${rgba(C.line, 0.9)}`, background: rgba(C.panel2, 0.9)}}>{title}</div> : null}
      <div style={{padding: '12px 0'}}>
        {lines.map((ln, i) => {
          const v = vis ? vis(i) : 1;
          const on = hl.includes(i);
          return (
            <div key={i} style={{...txt(s, 500, C.text, true), lineHeight: lh, whiteSpace: 'pre', padding: '0 22px', opacity: clamp01(v) * (dimOthers > 0 && hl.length && !on ? 1 - 0.55 * dimOthers : 1), borderLeft: `6px solid ${on ? hlc : 'transparent'}`, background: on ? rgba(hlc, 0.12) : undefined, transform: `translateX(${(1 - clamp01(v)) * -14}px)`}}>
              {paintRust(ln || ' ', i)}
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** A terminal command line. */
export const Cmd: React.FC<{x: number; y: number; t: string; at: K; d?: number; s?: number; w?: number; c?: string; out?: K; dim?: K}> = ({x, y, t, at, d = 0, s = 28, w, c = C.text, out, dim}) => {
  const S = useS();
  const n = Math.floor(clamp01((S.f - S.at(at, d)) / Math.max(8, t.length * 0.6)) * t.length);
  return (
    <In at={at} d={d} x={x} y={y} w={w} from="fade" out={out} dim={dim}>
      <div style={{display: 'inline-block', boxSizing: 'border-box', width: w, padding: '10px 20px', borderRadius: 12, background: '#0c0f14', border: `2px solid ${rgba(C.slate, 0.7)}`, ...txt(s, 600, c, true)}}>
        <span style={{color: C.green}}>$ </span>{t.slice(0, n)}
      </div>
    </In>
  );
};

/** A label with a short leader line to a point, drawn in SVG. */
export const Leader: React.FC<{x1: number; y1: number; x2: number; y2: number; p: number; c?: string}> = ({x1, y1, x2, y2, p, c = C.dim}) => p > 0 ? <line x1={x1} y1={y1} x2={lerp(x1, x2, clamp01(p))} y2={lerp(y1, y2, clamp01(p))} stroke={c} strokeWidth={2.5} /> : null;
