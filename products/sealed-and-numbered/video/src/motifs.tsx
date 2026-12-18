// The recurring elements (outline R1 to R4) and text panels.
// R1 Order: a folded order with its version on the corner (from S3.2) and a wax seal over a knot cord (from S5.1).
// R2 HarbourChart: the small chart at the bottom right; the part being discussed lights up.
// R3 Cutaway: one ship in cutaway, chart room (program flash) above, bootloader room at the bow, chest (spare flash) in the hold,
//    and from S7.4 the lifeboat below it. R4 is the kit's countdown Ring.
import React from 'react';
import {C, FONT, MONO, HAND, rgba, useS, In} from './kit';
import {Lamp, Blocks, lerp, clamp01, smooth} from './world';

type K = string | number;
export {lerp, clamp01, smooth};
export const ez = (S: ReturnType<typeof useS>, k: K, dur = 20, d = 0) => S.ease(k, dur, d);
export const li = (S: ReturnType<typeof useS>, k: K, dur = 15, d = 0) => S.lin(k, dur, d);
/** 0..1 between two cues (or frames). */
export const span = (S: ReturnType<typeof useS>, a: K, b: K, da = 0, db = 0) => { const x = S.at(a, da), y = Math.max(x + 1, S.at(b, db)); return clamp01((S.f - x) / (y - x)); };

// ---------------------------------------------------------------- knots (a digest tied as a lanyard)
/** One knot for a hex digit: a wrap always; bit 0 a loop above, bit 1 a loop below, bit 2 a second wrap, bit 3 a bead. */
export const Knot: React.FC<{x: number; y: number; d: number; s?: number; color?: string; o?: number}> = ({x, y, d, s = 1, color = '#e9dcc0', o = 1}) => {
  const st = '#3a2e1c';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      {d & 1 ? <path d="M -6 -8 C -16 -40 16 -40 6 -8" fill="none" stroke={color} strokeWidth={6} /> : null}
      {d & 2 ? <path d="M -6 8 C -16 40 16 40 6 8" fill="none" stroke={color} strokeWidth={6} /> : null}
      <ellipse cx={d & 4 ? -8 : 0} cy={0} rx={9} ry={15} fill={color} stroke={st} strokeWidth={2} />
      {d & 4 ? <ellipse cx={8} cy={0} rx={9} ry={15} fill={color} stroke={st} strokeWidth={2} /> : null}
      {d & 8 ? <circle cx={d & 4 ? 22 : 16} cy={0} r={7} fill={C.brass} stroke={st} strokeWidth={2} /> : null}
    </g>
  );
};
/** A cord with one knot per hex digit; the first `show` digits are tied and the cord trails off after them.
    retie 0..1: the knots shrink into the cord and come back as `to` (a digest after one character changed). */
export const KnotCord: React.FC<{x: number; y: number; hex: string; show?: number; gap?: number; s?: number; retie?: number; to?: string; labels?: boolean; color?: string; o?: number; diffColor?: string}> = ({x, y, hex, show = 16, gap = 88, s = 1, retie = 0, to, labels = true, color = '#e9dcc0', o = 1, diffColor}) => {
  const L = (show - 1) * gap;
  const shrink = retie <= 0 ? 1 : retie < 0.5 ? 1 - retie * 2 : (retie - 0.5) * 2;
  const cur = retie >= 0.5 && to ? to : hex;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <path d={`M -60 0 C -30 -6 -20 6 0 0 L ${L} 0 C ${L + 60} -8 ${L + 120} 10 ${L + 200} 2`} fill="none" stroke={color} strokeWidth={5} strokeDasharray={`${L + 60} 0 4 10 3 12 2 14`} />
      <path d={`M -60 0 C -30 -6 -20 6 0 0 L ${L} 0`} fill="none" stroke="#3a2e1c" strokeWidth={1.2} strokeDasharray="6 6" opacity={0.6} />
      {Array.from({length: show}, (_, i) => {
        const dgt = parseInt(cur[i], 16), changed = to && retie >= 0.5 && to[i] !== hex[i];
        return <g key={i}>
          <Knot x={i * gap} y={0} d={dgt} s={0.25 + 0.75 * shrink} color={changed && diffColor ? diffColor : color} />
          {labels ? <text x={i * gap} y={64} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26} fill={changed && diffColor ? diffColor : C.dim} opacity={shrink}>{cur[i]}</text> : null}
        </g>;
      })}
    </g>
  );
};

// ---------------------------------------------------------------- R1 the sealed order
export type SealState = 'none' | 'ok' | 'cracked' | 'smudge';
/** The order: folded chart paper, its version inked on the folded corner, a knot cord across it and a wax seal over the cord.
    Origin at its centre. lines: written text. seal 0..1 presses the seal in. */
export const Order: React.FC<{x: number; y: number; w?: number; h?: number; rot?: number; s?: number; o?: number; version?: string; lines?: string[]; seal?: number; sealState?: SealState; cord?: boolean; mono?: boolean; size?: number; children?: React.ReactNode; flap?: boolean}> =
  ({x, y, w = 360, h = 230, rot = 0, s = 1, o = 1, version, lines = [], seal = 0, sealState = 'ok', cord = false, mono = false, size = 30, children, flap = true}) => {
    const fx = w / 2 - 70;
    return (
      <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
        <rect x={-w / 2 + 6} y={-h / 2 + 10} width={w} height={h} rx={6} fill="#000" opacity={0.35} />
        <path d={`M ${-w / 2} ${-h / 2} L ${fx} ${-h / 2} L ${w / 2} ${-h / 2 + 70} L ${w / 2} ${h / 2} L ${-w / 2} ${h / 2} Z`} fill="url(#wPaper)" stroke="#8d8574" strokeWidth={2} />
        <line x1={-w / 2} y1={0} x2={w / 2} y2={0} stroke="#b9ad92" strokeWidth={1.5} opacity={0.7} />
        {flap ? <path d={`M ${fx} ${-h / 2} L ${fx} ${-h / 2 + 70} L ${w / 2} ${-h / 2 + 70} Z`} fill="#d8ccb0" stroke="#8d8574" strokeWidth={2} /> : null}
        {version ? <text x={fx + 18} y={-h / 2 + 56} fontFamily={HAND} fontWeight={700} fontSize={30} fill={C.blueInk} transform={`rotate(-8 ${fx + 30} ${-h / 2 + 46})`}>{version}</text> : null}
        {lines.map((l, i) => <text key={i} x={-w / 2 + 26} y={-h / 2 + 50 + i * size * 1.3} fontFamily={mono ? MONO : HAND} fontWeight={700} fontSize={size} fill={C.ink}>{l}</text>)}
        {cord ? <path d={`M ${-w / 2 - 10} ${h / 2 - 40} Q 0 ${h / 2 - 52} ${w / 2 + 14} ${h / 2 - 34}`} fill="none" stroke="#c9b48a" strokeWidth={5} /> : null}
        {children}
        {seal > 0 ? <WaxSeal x={0} y={h / 2 - 42} r={36} p={seal} state={sealState} /> : null}
      </g>
    );
  };
/** The wax seal: red wax with an anchor pressed into it. p 0..1 presses it; cracked splits it red; smudge has no anchor. */
export const WaxSeal: React.FC<{x: number; y: number; r?: number; p?: number; state?: SealState}> = ({x, y, r = 36, p = 1, state = 'ok'}) => {
  const k = 0.6 + 0.4 * smooth(p);
  const blob = `M ${-r} 0 C ${-r} ${-r * 0.7} ${-r * 0.6} ${-r * 1.05} 0 ${-r} C ${r * 0.7} ${-r * 1.02} ${r * 1.04} ${-r * 0.6} ${r} 0 C ${r * 1.05} ${r * 0.7} ${r * 0.5} ${r * 1.04} 0 ${r} C ${-r * 0.7} ${r} ${-r * 1.04} ${r * 0.6} ${-r} 0 Z`;
  return (
    <g transform={`translate(${x},${y}) scale(${k})`} opacity={clamp01(p * 2)}>
      <path d={blob} fill={state === 'smudge' ? '#8f3a3f' : '#a3242f'} stroke="#5a0f16" strokeWidth={2.5} transform="translate(3,4)" opacity={0.4} />
      <path d={blob} fill={state === 'smudge' ? '#9a4a4f' : '#b3262f'} stroke="#5a0f16" strokeWidth={2.5} />
      {state !== 'smudge' ? <>
        <circle cx={0} cy={0} r={r * 0.68} fill="none" stroke="#7d1620" strokeWidth={2.5} />
        <g stroke="#e58a8f" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.9}>
          <path d={`M 0 ${-r * 0.45} L 0 ${r * 0.42} M ${-r * 0.3} ${-r * 0.2} L ${r * 0.3} ${-r * 0.2} M ${-r * 0.4} ${r * 0.1} Q ${-r * 0.3} ${r * 0.45} 0 ${r * 0.42} Q ${r * 0.3} ${r * 0.45} ${r * 0.4} ${r * 0.1}`} />
          <circle cx={0} cy={-r * 0.52} r={r * 0.1} />
        </g>
      </> : <path d={`M ${-r * 0.4} ${-r * 0.1} q ${r * 0.3} ${-r * 0.3} ${r * 0.6} 0 q ${r * 0.2} ${r * 0.3} ${-r * 0.1} ${r * 0.4}`} stroke="#6a1b22" strokeWidth={5} fill="none" opacity={0.7} />}
      {state === 'cracked' ? <path d={`M ${-r * 0.9} ${-r * 0.2} L ${-r * 0.3} ${r * 0.05} L ${-r * 0.05} ${-r * 0.35} L ${r * 0.35} ${r * 0.15} L ${r * 0.95} ${-r * 0.05}`} stroke="#ffdfe2" strokeWidth={4} fill="none" strokeLinejoin="round" /> : null}
    </g>
  );
};

// ---------------------------------------------------------------- R2 the harbour chart
export type ChartPart = 'harbour' | 'relay' | 'fleet' | 'mesh' | 'buoy' | 'shipyard' | 'sea' | null;
const CHART_FLEET = [[268, 64], [300, 104], [252, 132], [318, 150], [286, 178], [338, 86], [236, 92]];
/** The small chart, bottom right (x 1500 to 1880, y 780 to 1010). The part under discussion is ringed and lit. */
export const HarbourChart: React.FC<{hi?: ChartPart; o?: number; lamps?: ('lamp' | 'green' | 'red' | 'off')[]; x?: number; y?: number; s?: number; buoyOut?: boolean}> = ({hi = null, o = 1, lamps, x = 1500, y = 780, s = 1, buoyOut}) => {
  const ring = (cx: number, cy: number, r: number) => <g><circle cx={cx} cy={cy} r={r + 10} fill={rgba(C.brass, 0.18)} /><circle cx={cx} cy={cy} r={r} fill="none" stroke={C.brass} strokeWidth={3.5} strokeDasharray="7 5" /></g>;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <rect x={4} y={8} width={380} height={230} rx={8} fill="#000" opacity={0.4} />
      <rect x={0} y={0} width={380} height={230} rx={8} fill="url(#wPaper)" stroke="#8d8574" strokeWidth={2} />
      {[1, 2, 3].map(i => <line key={'v' + i} x1={i * 95} y1={8} x2={i * 95} y2={222} stroke="#c9bb9a" strokeWidth={1} />)}
      {[1, 2].map(i => <line key={'h' + i} x1={8} y1={i * 77} x2={372} y2={i * 77} stroke="#c9bb9a" strokeWidth={1} />)}
      {/* land on the left, with the harbour mouth */}
      <path d="M 0 0 L 92 0 Q 70 40 86 70 Q 104 96 80 120 Q 64 150 92 186 Q 106 210 80 230 L 0 230 Z" fill="#cdbf9c" stroke="#8d7b56" strokeWidth={2} />
      <path d="M 86 96 L 112 96 M 86 124 L 112 124" stroke="#6b5c3e" strokeWidth={3} />
      {/* soundings */}
      {[[150, 40], [200, 200], [340, 200], [150, 170], [240, 30]].map(([sx, sy]) => <path key={sx + '-' + sy} d={`M ${sx - 4} ${sy} h 8 M ${sx} ${sy - 4} v 8`} stroke="#a8977a" strokeWidth={1.5} />)}
      {hi === 'harbour' ? ring(96, 110, 26) : null}
      {/* anchor symbol at the harbour */}
      <g transform="translate(96,110)" stroke={C.ink} strokeWidth={2.5} fill="none" strokeLinecap="round"><path d="M 0 -12 L 0 12 M -7 -5 L 7 -5 M -10 4 Q -8 13 0 12 Q 8 13 10 4" /><circle cx={0} cy={-15} r={3} /></g>
      {/* relay rock */}
      {hi === 'relay' ? ring(172, 112, 18) : null}
      <path d="M 160 120 L 166 106 L 176 102 L 184 120 Z" fill="#6b5c3e" />
      <line x1={174} y1={104} x2={174} y2={88} stroke={C.ink} strokeWidth={2} />
      {/* the fleet */}
      {hi === 'fleet' || hi === 'mesh' ? ring(286, 120, 74) : null}
      {hi === 'mesh' ? CHART_FLEET.slice(1).map(([fx, fy], i) => <line key={i} x1={CHART_FLEET[i][0]} y1={CHART_FLEET[i][1]} x2={fx} y2={fy} stroke={C.ink} strokeWidth={1.2} opacity={0.6} />) : null}
      {CHART_FLEET.map(([fx, fy], i) => {
        const k = lamps ? lamps[i % lamps.length] : 'lamp';
        return <g key={i} transform={`translate(${fx},${fy})`}>
          <path d="M -9 0 Q -8 -4 -3 -4 L 5 -3 Q 10 -1 10 0 Q 10 1 5 3 L -3 4 Q -8 4 -9 0 Z" fill="#3a5571" />
          {k !== 'off' ? <circle cx={0} cy={0} r={k === 'lamp' ? 2.5 : 4} fill={k === 'lamp' ? '#b8861b' : k === 'green' ? C.green : C.red} /> : null}
        </g>;
      })}
      {buoyOut ? <g><path d="M 372 40 L 392 40" stroke={C.ink} strokeWidth={2} strokeDasharray="4 4" /><path d="M 388 34 L 398 40 L 388 46" fill="none" stroke={C.ink} strokeWidth={2} /></g> : null}
      {/* compass rose */}
      <g transform="translate(346,36)"><circle r={18} fill="none" stroke="#8d7b56" strokeWidth={1.5} /><path d="M 0 -20 L 5 0 L 0 20 L -5 0 Z" fill="#8d7b56" /><path d="M 0 -20 L 5 0 L -5 0 Z" fill={C.red} opacity={0.7} /></g>
    </g>
  );
};

// ---------------------------------------------------------------- R3 the ship in cutaway
export type Panel = {v: string | null; o?: number; cipher?: number; dy?: number; color?: string; half?: boolean};
export type CutawayProps = {
  x: number; y: number; s?: number;
  boot?: number; chest?: number; chestDrop?: number; chestOpen?: number; chestSeal?: SealState | null; chestTip?: number; chestCharts?: number; chestLabel?: string;
  lifeboat?: number; lifeboatOut?: number; panels?: Panel[]; lamps?: number; dark?: boolean; shutter?: number; labels?: boolean;
  settings?: string; copyPct?: number | null; t?: number; sail?: number; gap?: number; gapX?: number; gapW?: number; water?: number; children?: React.ReactNode; appLabel?: string;
};
export const PANEL_X = (i: number) => -300 + i * 74;
/** One ship in cutaway, origin on the waterline at midships, about 1140 by 840 at s = 1 (x -560..580, y -580..260). */
export const Cutaway: React.FC<CutawayProps> = ({x, y, s = 1, boot = 0, chest = 0, chestDrop = 0, chestOpen = 0, chestSeal = null, chestTip = 0, chestCharts = 0, chestLabel = 'spare flash',
  lifeboat = 0, lifeboatOut = 0, panels = [], lamps = 1, dark, shutter = 0, labels = true, settings, copyPct = null, t = 0, sail = 0, gap = 0, gapX = 0, gapW = 120, water = 1, children, appLabel = 'application'}) => {
  const lampOn = (i: number, n: number) => !dark && lamps * n > i + 0.01;
  const deckLamps = [-480, -380, 200, 330, 470];
  const ink = dark ? '#566270' : '#9fb0bf';
  return (
    <g transform={`translate(${x + sail},${y}) scale(${s})`}>
      {/* water behind */}
      <rect x={-640} y={0} width={1280} height={260} fill="#0f2a40" opacity={0.75 * water} />
      {/* mast */}
      <line x1={-90} y1={-410} x2={-90} y2={-560} stroke={ink} strokeWidth={7} />
      <line x1={-150} y1={-520} x2={-30} y2={-520} stroke={ink} strokeWidth={4} />
      <path d="M -90 -556 L 520 -186 M -90 -556 L -540 -176" stroke="#5d6f80" strokeWidth={2} fill="none" />
      {/* hull: shell and the open interior */}
      <path d="M -560 -176 L 520 -176 L 580 -206 Q 560 40 430 210 L -470 210 Q -540 150 -560 -40 Z" fill={dark ? '#0c141c' : '#13212f'} stroke="#0b1118" strokeWidth={4} strokeLinejoin="round" />
      <path d="M -560 -176 L 520 -176 L 580 -206 Q 560 40 430 210 L -470 210 Q -540 150 -560 -40 Z" fill="none" stroke={dark ? '#2a3440' : '#46627e'} strokeWidth={14} strokeLinejoin="round" opacity={0.85} />
      {Array.from({length: 13}, (_, i) => <line key={i} x1={-500 + i * 80} y1={-160} x2={-500 + i * 80} y2={196} stroke={dark ? '#141d27' : '#1b2c3d'} strokeWidth={4} />)}
      <line x1={-548} y1={-176} x2={560} y2={-176} stroke={C.brass} strokeWidth={4} opacity={dark ? 0.3 : 0.9} />
      <line x1={-540} y1={40} x2={548} y2={40} stroke={dark ? '#1a242e' : '#2a4058'} strokeWidth={6} />
      {/* deck gap (S6-1: a plank lifted and the sea let in) */}
      {gap > 0 ? <g><rect x={gapX - gapW / 2} y={-182} width={gapW} height={14} fill="#0b1118" /><path d={`M ${gapX - gapW / 2 + 8} -168 Q ${gapX} ${-168 + 330 * gap} ${gapX + gapW / 2 - 8} -168`} fill={rgba('#3c7fae', 0.7)} /><rect x={-460} y={190 - 330 * gap * 0.9} width={880} height={330 * gap * 0.9} fill={rgba('#3c7fae', 0.55)} /></g> : null}
      {/* chart room (program flash / application) */}
      <rect x={-340} y={-410} width={480} height={234} fill={dark ? '#141b22' : '#2a3a4a'} stroke="#0b1118" strokeWidth={4} />
      <path d="M -356 -408 L 156 -408 L 156 -424 L -356 -424 Z" fill="#202b36" stroke="#0b1118" strokeWidth={3} />
      <rect x={-326} y={-396} width={452} height={206} fill={dark ? '#0f151b' : '#33475b'} />
      {panels.map((p, i) => {
        if (!p.v || (p.o ?? 1) <= 0) return null;
        const px = PANEL_X(i), py = -380 + (p.dy ?? 0);
        const col = p.color || (p.v === 'v1.7' ? '#d3e2ee' : p.v === 'v1.0' ? '#d8e6d4' : '#d9cfb6');
        return <g key={i} opacity={p.o ?? 1}>
          <rect x={px} y={py} width={64} height={128} rx={3} fill={dark ? (p.v === 'v1.7' ? '#3e4852' : '#4a4436') : col} stroke="#6b604a" strokeWidth={2} />
          <path d={`M ${px + 8} ${py + 30} q 12 -14 22 0 t 26 4 M ${px + 10} ${py + 62} q 14 10 26 -2 t 22 6 M ${px + 8} ${py + 92} q 18 -10 30 4`} stroke={p.v === 'v1.7' ? '#2f6f9a' : p.v === 'v1.0' ? '#2f7a4a' : '#8a6a3a'} strokeWidth={2.5} fill="none" opacity={dark ? 0.4 : 0.9} />
          {(p.cipher ?? 0) > 0 ? <g opacity={p.cipher}>{Array.from({length: 8}, (_, k) => <rect key={k} x={px + 6 + (k % 2) * 28} y={py + 8 + Math.floor(k / 2) * 28} width={24} height={22} rx={2} fill={k % 3 ? '#2b2f3a' : '#3f4656'} />)}</g> : null}
          {/* the version, at 20 px or more on screen; too small a ship leaves it to the colours */}
          {s >= 0.8 ? <text x={px + 32} y={py + 120} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={Math.max(20, 20.5 / s)} fill={dark ? '#a29c8c' : C.ink}>{p.v}</text> : null}
        </g>;
      })}
      {copyPct !== null ? <g transform="translate(-326,-176)">
        <rect x={0} y={-14} width={452} height={10} rx={3} fill="#0b1118" />
        <rect x={0} y={-14} width={452 * copyPct / 100} height={10} rx={3} fill={dark ? '#5a4a2a' : C.brass} />
      </g> : null}
      {/* shutter: read protection */}
      {shutter > 0 ? <g>
        <rect x={-340} y={-410} width={480} height={234 * shutter} fill="#3b434c" stroke="#0b1118" strokeWidth={4} />
        {Array.from({length: Math.floor(234 * shutter / 18)}, (_, k) => <line key={k} x1={-340} y1={-410 + (k + 1) * 18} x2={140} y2={-410 + (k + 1) * 18} stroke="#2a3038" strokeWidth={3} />)}
        <rect x={-340} y={-410 + 234 * shutter - 14} width={480} height={14} fill="#565f69" stroke="#0b1118" strokeWidth={2} />
      </g> : null}
      {/* bootloader room at the bow */}
      {boot > 0 ? <g opacity={boot}>
        <rect x={190} y={-330} width={200} height={154} fill={dark ? '#141b22' : '#3a2f26'} stroke="#0b1118" strokeWidth={4} />
        <path d="M 180 -330 L 400 -330 L 400 -344 L 180 -344 Z" fill="#202b36" stroke="#0b1118" strokeWidth={3} />
        <rect x={252} y={-300} width={76} height={124} rx={4} fill={dark ? '#1e252d' : '#5b4634'} stroke="#0b1118" strokeWidth={3} />
        <g transform="translate(290,-238)"><path d="M -12 -8 L -12 -20 Q -12 -32 0 -32 Q 12 -32 12 -20 L 12 -8" fill="none" stroke={dark ? '#5a4a2a' : C.brass} strokeWidth={5} /><rect x={-18} y={-10} width={36} height={30} rx={4} fill={dark ? '#5a4a2a' : 'url(#wBrass)'} stroke="#3b2c10" strokeWidth={2} /><circle cx={0} cy={3} r={4} fill="#3b2c10" /></g>
      </g> : null}
      {/* the chest in the hold (spare flash) */}
      {chest > 0 ? <g transform={`translate(0,${-300 * (1 - chestDrop)}) rotate(${chestTip * -70} 140 60)`} opacity={chest}>
        {chestDrop < 1 ? <line x1={0} y1={-60} x2={0} y2={-60 - 400} stroke="#8a97a3" strokeWidth={3} /> : null}
        <rect x={-130} y={-60} width={260} height={120} rx={8} fill="#5b4126" stroke="#2a1d10" strokeWidth={4} />
        <rect x={-130} y={-60} width={260} height={120} rx={8} fill="none" stroke={C.brass} strokeWidth={3} opacity={0.6} />
        {[-80, 80].map(bx => <rect key={bx} x={bx - 8} y={-60} width={16} height={120} fill="url(#wBrass)" opacity={0.85} />)}
        <g transform={`translate(0,-60) rotate(${-chestOpen * 100} -130 0)`}>
          <path d="M -130 0 Q -130 -40 0 -40 Q 130 -40 130 0 Z" fill="#6b4c2c" stroke="#2a1d10" strokeWidth={4} />
        </g>
        {chestCharts > 0 ? Array.from({length: 4}, (_, k) => <rect key={k} x={-104 + k * 54} y={-46 - 20 * chestCharts} width={44} height={70} rx={3} fill="#e9e0c8" stroke="#6b604a" strokeWidth={2} opacity={chestCharts} />) : null}
        {chestSeal ? <WaxSealSmall x={0} y={10} state={chestSeal} /> : null}
      </g> : null}
      {/* the lifeboat below the chest, stowed since the shipyard */}
      {lifeboat > 0 ? <g opacity={lifeboat}>
        <rect x={-460} y={60} width={300} height={130} fill={dark ? '#0e151c' : '#18283a'} stroke="#0b1118" strokeWidth={3} />
        <g transform={`translate(${-310 + 0 * lifeboatOut},${150 - 70 * lifeboatOut})`}>
          <path d="M -110 -8 L 110 -8 Q 104 26 70 32 L -76 32 Q -108 24 -110 -8 Z" fill="#d6d0c0" stroke="#0b1118" strokeWidth={3} />
          <path d="M -110 -8 L 110 -8" stroke={C.red} strokeWidth={6} />
          <text x={0} y={22} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={Math.max(22, 21 / s)} fill={C.ink}>v1.0</text>
          <Lamp x={96} y={-18} r={5} kind={lifeboatOut > 0 ? 'lamp' : 'off'} />
        </g>
        {[-430, -190].map(dx => <path key={dx} d={`M ${dx} 60 L ${dx} ${80 + 40 * lifeboatOut} Q ${dx} ${70 + 40 * lifeboatOut} ${dx + (dx < -300 ? 30 : -30)} ${100 + 40 * lifeboatOut}`} fill="none" stroke="#8a97a3" strokeWidth={5} />)}
      </g> : null}
      {/* settings log on deck */}
      {settings ? <g transform="translate(-520,-250)">
        <rect x={0} y={0} width={150} height={68} rx={4} fill={C.paper} stroke="#8d8574" strokeWidth={2} />
        {settings === 'full' ? [0, 1, 2].map(k => <line key={k} x1={12} y1={18 + k * 18} x2={120 - k * 20} y2={18 + k * 18} stroke={C.blueInk} strokeWidth={3} />) : null}
      </g> : null}
      {/* lamps: masthead and along the rail */}
      <Lamp x={-90} y={-566} r={10} kind={lampOn(0, 6) ? 'lamp' : 'off'} glow={1.2} />
      {deckLamps.map((lx, i) => <g key={lx}><line x1={lx} y1={-176} x2={lx} y2={-206} stroke={ink} strokeWidth={3} /><Lamp x={lx} y={-212} r={7} kind={lampOn(i + 1, 6) ? 'lamp' : 'off'} /></g>)}
      {children}
      {/* water in front of the hull */}
      <path d={`M -640 ${4 + Math.sin(t / 14) * 3} Q -320 ${-6 + Math.sin(t / 11) * 3} 0 ${4} T 640 ${2 + Math.sin(t / 13) * 3} L 640 260 L -640 260 Z`} fill={rgba('#1d4f72', 0.5 * water)} />
      <path d={`M -640 ${4 + Math.sin(t / 14) * 3} Q -320 ${-6 + Math.sin(t / 11) * 3} 0 ${4} T 640 ${2 + Math.sin(t / 13) * 3}`} fill="none" stroke="#5f8fb8" strokeWidth={3} opacity={0.7 * water} />
      {labels ? <g>
        <CutLabel x={-100} y={-446} t={appLabel} s={s} />
        {boot > 0.5 ? <CutLabel x={290} y={-366} t="bootloader" s={s} /> : null}
        {chest > 0.5 && chestDrop > 0.95 && chestTip < 0.1 ? <CutLabel x={0} y={104} t={chestLabel} s={s} /> : null}
        {lifeboat > 0.5 ? <CutLabel x={-310} y={232} t="lifeboat, from the shipyard" s={s} /> : null}
      </g> : null}
    </g>
  );
};
const CutLabel: React.FC<{x: number; y: number; t: string; s?: number}> = ({x, y, t, s = 1}) => {
  // 21 px or more on screen, whatever the ship's scale
  const f = Math.max(24, 21 / s), k = f / 24;
  const w = t.length * 14.5 * k + 30 * k;
  return <g><rect x={x - w / 2} y={y - 24 * k} width={w} height={36 * k} rx={8 * k} fill={C.paper} stroke="#8d8574" strokeWidth={1.5} /><text x={x} y={y + 3 * k} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={f} fill={C.ink}>{t}</text></g>;
};
export const WaxSealSmall: React.FC<{x: number; y: number; state: SealState}> = ({x, y, state}) => <WaxSeal x={x} y={y} r={24} p={1} state={state} />;

// ---------------------------------------------------------------- text panels (HTML)
/** A line of text on chart paper (HTML). */
export const Paper: React.FC<{x: number; y: number; w?: number; at?: K; d?: number; out?: K; s?: number; c?: string; center?: boolean; children?: React.ReactNode; style?: React.CSSProperties; nowrap?: boolean; from?: any}> = ({x, y, w, at = 0, d = 0, out, s = 30, c = C.ink, center, children, style, nowrap = true, from = 'up'}) => (
  <In at={at} d={d} out={out} x={x} y={y} w={w} from={from}>
    <div style={{display: 'inline-block', width: w ? '100%' : undefined, boxSizing: 'border-box', background: C.paper, border: '1.5px solid #8d8574', borderRadius: 10, padding: '8px 18px', fontFamily: FONT, fontSize: s, fontWeight: 600, color: c, lineHeight: 1.3, textAlign: center ? 'center' : undefined, whiteSpace: nowrap ? 'nowrap' : undefined, boxShadow: '0 10px 26px rgba(0,0,0,0.4)', ...style}}>{children}</div>
  </In>
);
/** A line of text on a dark glass panel (HTML). */
export const Pane: React.FC<{x: number; y: number; w?: number; at?: K; d?: number; out?: K; s?: number; c?: string; center?: boolean; children?: React.ReactNode; style?: React.CSSProperties; nowrap?: boolean; from?: any; border?: string}> = ({x, y, w, at = 0, d = 0, out, s = 30, c = C.text, center, children, style, nowrap = true, from = 'up', border}) => (
  <In at={at} d={d} out={out} x={x} y={y} w={w} from={from}>
    <div style={{display: 'inline-block', width: w ? '100%' : undefined, boxSizing: 'border-box', background: 'rgba(8,16,26,0.86)', border: `2px solid ${border || rgba(C.dim, 0.35)}`, borderRadius: 12, padding: '9px 20px', fontFamily: FONT, fontSize: s, fontWeight: 600, color: c, lineHeight: 1.3, textAlign: center ? 'center' : undefined, whiteSpace: nowrap ? 'nowrap' : undefined, ...style}}>{children}</div>
  </In>
);
/** A word in mono with a tinted background. */
export const M: React.FC<{c?: string; children?: React.ReactNode}> = ({c = C.brass, children}) => <span style={{fontFamily: MONO, color: c, background: rgba(c, 0.14), borderRadius: 6, padding: '0 6px'}}>{children}</span>;
/** The small "hex" tag. */
export const HexTag: React.FC = () => <span style={{fontFamily: FONT, fontSize: 18, fontWeight: 800, letterSpacing: 2, color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.6)}`, borderRadius: 6, padding: '1px 6px', marginLeft: 10, verticalAlign: 'middle'}}>HEX</span>;
