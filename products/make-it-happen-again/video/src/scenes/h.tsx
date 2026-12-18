// The flight recorder on the hangar floor (S0701, S0703, S0704, S0705). The roped corner is the last square of the
// RAM bay, V.map.dump.square, so it sits at the true far end of RAM, to the scale of the addresses.
import React from 'react';
import {filmBurn} from '@remotion/effects/film-burn';
import {C, FONT, MONO, H, rgba, useS, Ring, rnd} from '../kit';
import {Illus, Fx} from '../fx';
import {V, CODE, hx} from '../values';
import {mkProj, Floor, FloorPatch, BackWall, Layer, Cam, Proj, Racks, Box, Night, sqXZ, addrX, RAM_X, BARE_X, FLASH_COLS, RAM_COLS, BACK} from '../world';
import {Sweeper, Recorder, Label, TentTag, TagAt} from '../props';
import {Code, Pane, Steps, clamp01, ez, li, since, lerp, along, colour, pop} from '../motifs';

// ---------------------------------------------------------------- the roped corner (R7), built once
const DQ = V.map.dump.square as [number, number];
/** The corner square in world units: x0..x1, z0..z1. */
export const CORNER = {x0: DQ[0], x1: DQ[0] + 1, z0: BACK + DQ[1], z1: BACK + DQ[1] + 1};
const POSTS: [number, number][] = [[CORNER.x0, CORNER.z1], [CORNER.x0, CORNER.z0], [CORNER.x1, CORNER.z0]];
/** Three stanchions and a rope round the inner sides of the corner. p: how much rope is drawn; posts: how far up. */
export const RopedCorner: React.FC<{pr: Proj; p?: number; posts?: number; knot?: number; tint?: string}> = ({pr, p = 1, posts = 1, knot = 0, tint = '#d8c48f'}) => {
  const H0 = 0.62;
  const top = (i: number, u: number): [number, number] => {
    // the rope between post i and i+1 at u (0..1), sagging in the middle
    const [ax, az] = POSTS[i], [bx, bz] = POSTS[i + 1];
    const s = pr.p(lerp(ax, bx, u), H0 - 0.14 * Math.sin(Math.PI * u), lerp(az, bz, u));
    return [s[0], s[1]];
  };
  const pts: string[] = [];
  const total = 2 * p;
  for (let k = 0; k <= 40; k++) { const t = (k / 40) * total; if (t > total) break; const i = Math.min(1, Math.floor(t)), u = t - i; const q = top(i, Math.min(1, u)); pts.push(q.join(',')); }
  return <g>
    {POSTS.map(([x, z], i) => { const b = pr.p(x, 0, z), t = pr.p(x, H0 * posts, z), s = b[2];
      return posts > 0 ? <g key={i}>
        <ellipse cx={b[0]} cy={b[1]} rx={0.16 * s} ry={0.07 * s} fill="#2a2f35" />
        <line x1={b[0]} y1={b[1]} x2={t[0]} y2={t[1]} stroke="#b9c1c8" strokeWidth={Math.max(2.5, 0.06 * s)} strokeLinecap="round" />
        <circle cx={t[0]} cy={t[1]} r={Math.max(3, 0.06 * s)} fill="#dfe4e8" />
      </g> : null; })}
    {p > 0 && posts >= 1 ? <polyline points={pts.join(' ')} fill="none" stroke={tint} strokeWidth={Math.max(3, 0.05 * pr.p(CORNER.x0, 0, CORNER.z0)[2])} strokeLinecap="round" strokeLinejoin="round" /> : null}
    {knot > 0 ? (() => { const q = pr.p(POSTS[2][0], H0, POSTS[2][1]); const s = q[2];
      return <g opacity={knot}><circle cx={q[0] - 0.05 * s} cy={q[1] + 0.03 * s} r={Math.max(5, 0.09 * s)} fill={tint} stroke="#8a7a52" strokeWidth={1.5} />
        <path d={`M ${q[0] - 0.05 * s} ${q[1] + 0.1 * s} q ${0.06 * s} ${0.2 * s} ${-0.02 * s} ${0.34 * s}`} fill="none" stroke={tint} strokeWidth={Math.max(3, 0.05 * s)} strokeLinecap="round" /></g>; })() : null}
  </g>;
};
/** A region of RAM on the floor as an outline (world units): whole columns from org to end, the corner cut out if asked. */
const regionPts = (org: number, end: number, cut = false): string => {
  const a = addrX(org), b = addrX(end);
  if (!cut) return `${a},${BACK} ${b},${BACK} ${b},0 ${a},0`;
  return `${a},${BACK} ${b},${BACK} ${b},${CORNER.z0} ${CORNER.x0},${CORNER.z0} ${CORNER.x0},0 ${a},0`;
};
const REG = Object.fromEntries((V.map.regions as {name: string; org: number; end: number}[]).map(r => [r.name, r]));

// ---------------------------------------------------------------- recorder film (R6's memo), drawn on the floor
const FilmArt: React.FC<{x0: number; x1: number; z0: number; z1: number; seed: string}> = ({x0, x1, z0, z1, seed}) => {
  const w = x1 - x0, L = z1 - z0;
  const nS = Math.floor(L / 0.22), fr = 0.5, nF = Math.floor((L - 0.1) / fr);
  return <g>
    <rect x={x0} y={z0} width={w} height={L} rx={0.04} fill="#1d1713" stroke="#4a3626" strokeWidth={0.03} />
    {Array.from({length: nS}, (_, k) => <g key={k}>
      <rect x={x0 + 0.04} y={z0 + 0.08 + k * 0.22} width={w * 0.09} height={0.1} rx={0.015} fill="#cfc6b8" opacity={0.55} />
      <rect x={x1 - 0.04 - w * 0.09} y={z0 + 0.08 + k * 0.22} width={w * 0.09} height={0.1} rx={0.015} fill="#cfc6b8" opacity={0.55} />
    </g>)}
    {Array.from({length: nF}, (_, i) => { const fy = z0 + 0.08 + i * fr;
      const tr = Array.from({length: 7}, (_, j) => `${x0 + w * 0.22 + (j / 6) * w * 0.56},${fy + 0.2 + (rnd(seed + i + '-' + j) - 0.5) * 0.24}`).join(' ');
      return <g key={'f' + i}>
        <rect x={x0 + w * 0.18} y={fy} width={w * 0.64} height={fr - 0.08} fill="#3a2a1c" stroke={rgba(C.orange, 0.55)} strokeWidth={0.02} />
        <polyline points={tr} fill="none" stroke={rgba(C.orange, 0.8)} strokeWidth={0.025} />
      </g>; })}
  </g>;
};

// ================================================================ S0701 A memo that survives
const CAM71: Cam = {tx: 20.6, tz: -7.6, dist: 25, pitch: 56, fov: 40, cx: 1290, cy: 560};
const FILM = {x0: 16.1, x1: 16.9, z0: -14.6, z1: -3.4}; // a global in the first column of RAM, for illustration
const FIRST: Record<number, string> = {3: '1', 9: '50', 13: '7'}; // rows of the second column that get first values, not zeros
const P1 = 72, TURN = 12, P2 = 66; // the sweeper's two passes over the globals, in frames
const NSEG = 6, BURN = 40; // the film burns in six pieces, each over BURN frames
const sweepAt = (t: number) => {
  if (t < P1) return {x: 16.5, z: lerp(-16.4, -0.5, t / P1), h: Math.PI / 2, ph: 1};
  if (t < P1 + TURN) { const a = Math.PI * (1 - (t - P1) / TURN); return {x: 17 + 0.5 * Math.cos(a), z: -0.5 + 0.5 * Math.sin(a), h: Math.atan2(-Math.cos(a), Math.sin(a)), ph: 2}; }
  const u = Math.min(1, (t - P1 - TURN) / P2);
  return {x: 17.5, z: lerp(-0.5, -15.2, u), h: -Math.PI / 2, ph: u >= 1 ? 4 : 3}; // parks on the last row, clear of the painted name
};
export const S0701: React.FC = () => {
  const S = useS();
  const pr = mkProj(CAM71);
  const go = S.at('glob', 12), t = S.f - go;
  const sw = S.f >= go ? sweepAt(t) : null;
  const done = sw ? sw.ph >= 4 : false;
  const zeroed = (col: number, row: number) => {
    if (!sw) return false;
    const zc = BACK + row + 0.5;
    if (col === RAM_X) return sw.ph > 1 || sw.z > zc + 0.3;
    return sw.ph >= 4 || (sw.ph === 3 && sw.z < zc - 0.3);
  };
  // the film in short pieces: each starts to burn, from its edges in, when the sweeper reaches it
  const film = li(S, 'dump', 30), filmEnd = lerp(FILM.z0 + 0.01, FILM.z1, film);
  const dip = S.on('glob') ? Math.max(0, 1 - Math.abs(since(S, 'glob') - 5) / 5) : 0;
  const pieces = Array.from({length: NSEG}, (_, k) => {
    const z0 = lerp(FILM.z0, FILM.z1, k / NSEG), z1 = Math.min(filmEnd, lerp(FILM.z0, FILM.z1, (k + 1) / NSEG));
    if (z1 <= z0) return null;
    const reach = ((z0 + 0.2) + 16.4) / 16 * P1; // pass 1 runs z = -16.4 + 16 t / P1
    const prog = sw ? clamp01((t - reach) / BURN) : 0;
    if (prog >= 1) return null;
    const cs = [pr.p(FILM.x0, 0, z0), pr.p(FILM.x1, 0, z0), pr.p(FILM.x0, 0, z1), pr.p(FILM.x1, 0, z1)];
    const FX = Math.floor(Math.min(...cs.map(c => c[0])) - 16), FY = Math.floor(Math.min(...cs.map(c => c[1])) - 16);
    const FW = Math.ceil(Math.max(...cs.map(c => c[0])) + 16 - FX), FH = Math.ceil(Math.max(...cs.map(c => c[1])) + 16 - FY);
    return <Fx key={k} x={FX} y={FY} w={FW} h={FH} effects={prog > 0 ? [filmBurn({progress: prog, center: [0.5, 0.5], seed: 71 + k})] : []}>
      <div style={{position: 'absolute', left: -FX, top: -FY, width: 1920, height: 1080}}>
        <FloorPatch pr={pr} x0={FILM.x0} x1={FILM.x1} z0={z0} z1={z1} ppu={150}><FilmArt {...FILM} seed="f71" /></FloorPatch>
      </div>
    </Fx>;
  });
  const lp = pr.p(FILM.x1 + 1.7, 0, -10.2);
  const tint = (k: string, name: string, cut: boolean) => S.on(k) ? <polygon points={regionPts(REG[name].org, REG[name].end, cut)} fill={rgba(C.red, 0.16 * li(S, k, 14))} stroke={C.red} strokeWidth={0.1} strokeDasharray="0.35 0.2" opacity={li(S, k, 14)} /> : null;
  return <>
    <BackWall pr={pr} />
    <Floor pr={pr} ppu={60} x0={8} x1={32} z0={-21} z1={1} plates={false} stencils={false}>
      {/* the three regions of RAM, chalked */}
      {(['globals', 'heap', 'stack'] as const).map(n => <g key={n}>
        <polygon points={regionPts(REG[n].org, REG[n].end, n === 'stack')} fill="none" stroke={C.chalk} strokeWidth={0.06} strokeDasharray="0.3 0.2" opacity={0.6} />
        <text x={(addrX(REG[n].org) + addrX(REG[n].end)) / 2} y={BACK - 0.4} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={n === 'globals' ? 0.62 : 0.95} fill={rgba(C.chalk, 0.9)}>{n}</text>
      </g>)}
      {tint('stack', 'stack', true)}
      {tint('heap', 'heap', false)}
      {/* under the film: the blank strip it leaves */}
      {film > 0 ? <rect x={FILM.x0} y={FILM.z0} width={FILM.x1 - FILM.x0} height={FILM.z1 - FILM.z0} rx={0.04} fill="#8e969e" opacity={0.45} /> : null}
      {/* chalk behind the sweeper: zeros, or a few first values */}
      {Array.from({length: 2 * 16}, (_, i) => { const col = RAM_X + Math.floor(i / 16), row = i % 16; if (!zeroed(col, row)) return null;
        const [x, z] = sqXZ(col, row); const v = col === RAM_X ? '0' : FIRST[row] ?? '0';
        return <text key={i} x={x} y={z + 0.22} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={0.55} fill={v === '0' ? C.chalk : C.yellow}>{v}</text>; })}
      {/* the corner's own strip, behind its rope */}
      <g opacity={li(S, 'dump', 20, 20)}><FilmArt x0={CORNER.x0 + 0.3} x1={CORNER.x0 + 0.7} z0={CORNER.z0 + 0.15} z1={CORNER.z1 - 0.12} seed="c71" /></g>
    </Floor>
    <Racks pr={pr} cols={[8, FLASH_COLS]} />
    {/* the film: eaten by the burn as the sweeper passes */}
    {film > 0 ? pieces : null}
    <Layer>
      <RopedCorner pr={pr} p={1} posts={1} />
      {sw ? <Sweeper pr={pr} x={sw.x} z={sw.z} heading={sw.h} lamp={done ? 0 : 1} /> : null}
    </Layer>
    <Night pr={pr} level={0.6 * dip} pools={[]} id="n71" />
    {S.on('dump', 24) ? <Label x={lp[0]} y={lp[1] - 24} o={li(S, 'dump', 14, 24) * (1 - li(S, 'glob', 12))}>the core dump, kept as a global</Label> : null}
    {S.on('glob', 150) ? <Label x={lp[0]} y={lp[1] - 24} o={li(S, 'glob', 14, 150)} c={C.dim}>wiped at start-up</Label> : null}
    <Steps x={90} y={230} w={700} keys={['ram', 'check', 'clear']} items={['write the core dump to RAM', 'after the reboot, look for it', 'then clear it']} />
    <Steps x={90} y={500} w={700} num={false} keys={['glob', 'stack', 'heap']} items={[
      <><span style={{color: C.red}}>not</span> a global (start-up resets them)</>,
      <><span style={{color: C.red}}>not</span> the stack (it may be what broke)</>,
      <><span style={{color: C.red}}>not</span> the heap</>]} />
    <Illus x={90} y={975} />
    <H>A memo that survives</H>
  </>;
};

// ================================================================ the gantry rail with its trolley and plumb bob (the dot)
const RAIL_Y = 3.9, RAIL_Z = BACK + 0.5;
const Gantry: React.FC<{pr: Proj; tx: number; drop: number; land: number; hangers?: number[]}> = ({pr, tx, drop, land, hangers = [-1, 7, 15, 23]}) => {
  const a = pr.p(-1.8, RAIL_Y, RAIL_Z), b = pr.p(27, RAIL_Y, RAIL_Z), s = a[2];
  const a2 = pr.p(-1.8, RAIL_Y + 0.22, RAIL_Z), b2 = pr.p(27, RAIL_Y + 0.22, RAIL_Z);
  // the bob: hangs 1.1 below the rail when up; its tip reaches `land` (the top of what is under it) when dropped
  const up = RAIL_Y - 1.8, tipY = lerp(up, land, drop);
  const t0 = pr.p(tx, RAIL_Y - 0.12, RAIL_Z), tip = pr.p(tx, tipY, RAIL_Z), top = pr.p(tx, tipY + 1.0, RAIL_Z), ts = t0[2];
  const bw = 0.34 * tip[2];
  return <g>
    {hangers.map(x => { const h0 = pr.p(x, RAIL_Y + 0.2, RAIL_Z), h1 = pr.p(x, RAIL_Y + 6, RAIL_Z);
      return <line key={x} x1={h0[0]} y1={h0[1]} x2={h1[0]} y2={h1[1]} stroke="#39414a" strokeWidth={Math.max(2, 0.08 * h0[2])} />; })}
    <polygon points={`${a2[0]},${a2[1]} ${b2[0]},${b2[1]} ${b[0]},${b[1]} ${a[0]},${a[1]}`} fill="#4a535d" stroke="#2c333a" strokeWidth={1.2} />
    <line x1={a[0]} y1={a[1] + 0.03 * s} x2={b[0]} y2={b[1] + 0.03 * s} stroke="#2c333a" strokeWidth={Math.max(2, 0.05 * s)} />
    {/* the trolley */}
    <rect x={t0[0] - 0.5 * ts} y={t0[1] - 0.26 * ts} width={1.0 * ts} height={0.4 * ts} rx={0.06 * ts} fill={C.yellow} stroke="#8a6d12" strokeWidth={1.5} />
    {[-0.3, 0.3].map(dx => <circle key={dx} cx={t0[0] + dx * ts} cy={t0[1] - 0.3 * ts} r={0.09 * ts} fill="#2a3037" />)}
    {/* the line and the bob */}
    <line x1={t0[0]} y1={t0[1] + 0.14 * ts} x2={top[0]} y2={top[1]} stroke="#d9dde0" strokeWidth={Math.max(2, 0.035 * ts)} />
    <path d={`M ${top[0] - bw * 0.45} ${top[1]} L ${top[0] + bw * 0.45} ${top[1]} L ${top[0] + bw * 0.6} ${top[1] + bw * 1.3} L ${tip[0]} ${tip[1]} L ${top[0] - bw * 0.6} ${top[1] + bw * 1.3} Z`} fill="#c99a3b" stroke="#7a5a1c" strokeWidth={1.2} strokeLinejoin="round" />
    <ellipse cx={top[0]} cy={top[1]} rx={bw * 0.45} ry={bw * 0.14} fill="#e2b85a" />
  </g>;
};

// ================================================================ S0703 Read the script, check the address
const CAM73: Cam = {tx: 13.2, ty: 1.6, tz: -12.5, dist: 21, pitch: 32, fov: 42, cx: 960, cy: 470};
const RACK_H = 0.55;
const SQ0 = sqXZ(0, 0), SQW = sqXZ(...(V.map.wrongSquare as [number, number])), SQR = sqXZ(...(V.map.ramSquare as [number, number]));
const SIMPLE = CODE.ld_simple.split('\n');
const DOTL = SIMPLE.findIndex(l => l.includes(V.map.wrongDotHex + ';'));
const ZEROL = SIMPLE.findIndex(l => l.includes(V.map.flash.orgHex + ';'));
const FIXED = SIMPLE[DOTL].replace(V.map.wrongDotHex, V.map.ram.orgHex).trim();
const MEM = CODE.ld_memory.split('\n');
const LONG = {cols: RAM_COLS + 2, z: BACK + 2.5}; // the pallet that doesn't fit: two columns longer than the RAM bay (illustration)
export const S0703: React.FC = () => {
  const S = useS();
  const pr = mkProj(CAM73);
  // the trolley's stops, and the bob's drops
  const legs: [string, number, number, number][] = [['dot', 0, -0.9, SQ0[0]], ['move', 0, SQ0[0], SQW[0]], ['ram', 14, SQW[0], SQR[0]]];
  let tx = -0.9;
  for (const [k, d, a, b] of legs) if (S.on(k, d)) tx = lerp(a, b, ez(S, k, 40, d + 12));
  const dropAt = (k: string, d: number, upK: string, upD: number) => (S.on(k, d) ? ez(S, k, 22, d) : 0) * (S.on(upK, upD) ? 1 - ez(S, upK, 12, upD) : 1);
  const drop = Math.max(dropAt('zero', 0, 'move', 0), dropAt('data', 0, 'ram', 0), S.on('ram', 66) ? ez(S, 'ram', 22, 66) : 0);
  const land = tx > RAM_X ? 0.02 : RACK_H + 0.02;
  const cross = li(S, 'in', 16);
  // the code: which line is being read
  const hl = S.on('ram') ? [DOTL] : S.on('check') ? [DOTL] : S.on('data') ? [DOTL + 1] : S.on('move') ? [DOTL] : S.on('code') ? [ZEROL + 1] : S.on('zero') ? [ZEROL] : [];
  const memOn = S.on('better');
  const paint = ez(S, 'better', 40, 10), perm = li(S, 'perm', 16);
  // the pallet that's too long, pushed in from the bare floor
  const push = ez(S, 'fit', 40);
  const px0 = lerp(BARE_X + 9, RAM_X, push);
  const over = S.on('fit', 40) ? (Math.floor(since(S, 'fit', 40) / 8) % 2 === 0 ? 1 : 0.25) : 0;
  const tag = (k: string, d: number, sq: number[], t: string) => S.on(k, d) ? <TagAt pr={pr} x={sq[0] + 1.75} z={sq[1] + 0.2} t={t} tone="addr" min={44} size={0.62} w={2.9} o={li(S, k, 10, d)} /> : null;
  const dim = (x0: number, x1: number, z: number, t: string, o: number) => { const a = pr.p(x0, 0, z), b = pr.p(x1, 0, z);
    return o > 0 ? <g opacity={o}><line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={C.chalk} strokeWidth={3} /><line x1={a[0]} y1={a[1] - 10} x2={a[0]} y2={a[1] + 10} stroke={C.chalk} strokeWidth={3} /><line x1={b[0]} y1={b[1] - 10} x2={b[0]} y2={b[1] + 10} stroke={C.chalk} strokeWidth={3} />
      <rect x={(a[0] + b[0]) / 2 - 62} y={a[1] - 2} width={124} height={34} rx={8} fill="rgba(12,14,17,0.85)" /><text x={(a[0] + b[0]) / 2} y={a[1] + 24} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill={C.chalk}>{t}</text></g> : null; };
  const crossP = pr.p(SQW[0], RACK_H + 0.01, SQW[1]), cs = crossP[2] * 0.3;
  return <>
    <BackWall pr={pr} />
    <Floor pr={pr} ppu={50} x0={-4} x1={34} z0={-21} z1={-3} plates={false} stencils={false}>
      {/* painted boundaries, names and letters (the MEMORY block) */}
      {[[0, FLASH_COLS, 'Flash', 'r x'], [RAM_X, BARE_X, 'Ram', 'r w x']].map(([a, b, n, l], i) => { const x0 = (a as number) + 0.15, x1 = (b as number) - 0.15, L = 2 * ((x1 - x0) + (16 - 0.3));
        return memOn ? <g key={i}>
          <rect x={x0} y={BACK + 0.15} width={x1 - x0} height={16 - 0.3} fill="none" stroke={i === 1 && over ? C.red : '#f3f5f6'} strokeWidth={0.13} strokeDasharray={`${L * paint} ${L}`} opacity={i === 1 && over ? 1 : 0.9} />
          <text x={(x0 + x1) / 2 - 0.4} y={BACK - 1.3} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize={1.3} letterSpacing={0.12} fill="#f3f5f6" opacity={li(S, 'better', 14, 30)}>{n as string}</text>
          <text x={(x0 + x1) / 2 + 0.4} y={BACK - 1.3} textAnchor="start" fontFamily={MONO} fontWeight={800} fontSize={1.3} fill={C.yellow} opacity={perm}>{l as string}</text>
        </g> : null; })}
      {/* where the overhang crosses the RAM bay's edge */}
      {over ? <line x1={BARE_X - 0.15} x2={BARE_X - 0.15} y1={LONG.z - 1} y2={LONG.z + 1} stroke={C.red} strokeWidth={0.3} opacity={over} /> : null}
    </Floor>
    <Racks pr={pr} />
    <Layer>
      {/* chalked red cross on the rack top under the bob */}
      {cross > 0 ? <g opacity={cross}><line x1={crossP[0] - cs} y1={crossP[1] - cs * 0.35} x2={crossP[0] + cs} y2={crossP[1] + cs * 0.35} stroke={C.red} strokeWidth={5} strokeLinecap="round" /><line x1={crossP[0] + cs} y1={crossP[1] - cs * 0.35} x2={crossP[0] - cs} y2={crossP[1] + cs * 0.35} stroke={C.red} strokeWidth={5} strokeLinecap="round" /></g> : null}
      {tag('zero', 20, SQ0, V.map.flash.orgHex)}
      {tag('check', 0, SQW, V.map.wrongDotHex)}
      {tag('ram', 88, SQR, V.map.ram.orgHex)}
      {dim(0, SQW[0] - 0.5, BACK + 3.6, `${V.map.wrongDotKb} KB`, li(S, 'in', 14, 10))}
      {S.on('fit') ? <Box pr={pr} x={px0 + LONG.cols / 2} y={0} z={LONG.z} w={LONG.cols - 0.1} h={0.35} d={1.6} c="#9a7a4f" /> : null}
      {over ? (() => { const a = pr.p(BARE_X - 0.15, 0.36, LONG.z - 0.8), b = pr.p(BARE_X - 0.15, 0.36, LONG.z + 0.8); return <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={C.red} strokeWidth={7} strokeLinecap="round" opacity={over} />; })() : null}
      <Gantry pr={pr} tx={tx} drop={drop} land={land} />
    </Layer>
    {S.on('dot', 20) ? (() => { const q = pr.p(tx, RAIL_Y - 1.2, RAIL_Z); return <Label x={q[0] + 34} y={q[1] - 18} s={26} o={li(S, 'dot', 12, 20) * (1 - li(S, 'zero', 10))}>the dot: the next thing goes here</Label>; })() : null}
    {S.on('fit', 40) ? (() => { const q = pr.p(BARE_X - 1.5, 0.4, LONG.z); return <Label x={q[0]} y={q[1] - 96} s={26} c={C.red} anchor="middle" o={li(S, 'fit', 10, 40)}>doesn't fit in Ram</Label>; })() : null}
    <Code x={90} y={640} text={CODE.ld_simple} lang="ld" s={26} out="better" hl={hl} strike={S.on('ram') ? [DOTL] : []}
      extra={{[DOTL]: S.on('ram', 6) ? <span style={{position: 'absolute', left: `${SIMPLE[DOTL].length + 2}ch`, top: 0, opacity: li(S, 'ram', 10, 6), background: rgba(C.green, 0.16), borderRadius: 6, padding: '0 8px'}}>{colour(FIXED, 'ld')}</span> : null}} />
    <Code x={90} y={640} text={CODE.ld_memory} lang="ld" s={26} at="better" hl={S.on('fit') ? [MEM.findIndex(l => l.includes('> Ram'))] : S.on('better') ? [2, 3] : []} />
    <Pane at="in" x={1060} y={660} w={760} s={30}><span style={{fontFamily: MONO}}>{V.map.wrongDotHex}</span> is {V.map.wrongDotKb} KB in: still flash</Pane>
    <Illus x={1640} y={975} t="illustration" />
    <H>Read the script, check the address</H>
  </>;
};

// ================================================================ S0704 / S0705 the corner, close up
const CAM74: Cam = {tx: 21.2, tz: -3.6, dist: 16, pitch: 52, fov: 40, cx: 1280, cy: 520};
const CC = [CORNER.x0 + 0.5, CORNER.z0 + 0.5];
const CornerFloor: React.FC<{pr: Proj; ramPaint?: 'full' | 'cut'; glow?: number; children?: React.ReactNode}> = ({pr, ramPaint = 'full', glow = 0, children}) => {
  const x0 = RAM_X + 0.15, x1 = BARE_X - 0.15, z0 = BACK + 0.15, z1 = -0.15;
  const pts = ramPaint === 'full' ? `${x0},${z0} ${x1},${z0} ${x1},${z1} ${x0},${z1}`
    : `${x0},${z0} ${x1},${z0} ${x1},${CORNER.z0 - 0.15} ${CORNER.x0 - 0.15},${CORNER.z0 - 0.15} ${CORNER.x0 - 0.15},${z1} ${x0},${z1}`;
  return <Floor pr={pr} ppu={70} x0={8} x1={34} z0={-21} z1={4} plates={false} stencils={false} nothingX={BARE_X + 1.6}>
    <polygon points={pts} fill={glow > 0 ? rgba('#f3f5f6', 0.08 * glow) : 'none'} stroke="#f3f5f6" strokeWidth={0.1} opacity={0.85} />
    <text x={RAM_X + 4.6} y={-8.4} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={1.2} letterSpacing={0.12} fill="#f3f5f6" opacity={0.85}>Ram</text>
    {children}
  </Floor>;
};
export const S0704: React.FC = () => {
  const S = useS();
  const pr = mkProj(CAM74);
  const rope = ez(S, 'shrink', 30, 14), posts = ez(S, 'shrink', 14);
  const plate = S.on('put', 10) ? pop(S, 'put', 10) : 0;
  const cp = pr.p(CC[0], 0, CC[1] + 0.3);
  const L2 = CODE.ld_carve.split('\n');
  return <>
    <BackWall pr={pr} />
    <CornerFloor pr={pr} ramPaint={S.on('shrink', 30) ? 'cut' : 'full'} />
    <Layer>
      {S.on('shrink') ? <RopedCorner pr={pr} p={rope} posts={posts} /> : null}
      {plate > 0 ? <TentTag x={cp[0]} y={cp[1]} h={58 * plate} w={170 * plate} t="0x?????" tone="addr" /> : null}
    </Layer>
    {S.on('put', 20) ? <Label x={cp[0]} y={cp[1] - 150} anchor="middle" o={li(S, 'put', 12, 20)}>DumpRAM</Label> : null}
    <Code x={90} y={240} text={CODE.ld_carve} lang="ld" s={26} at="shrink" hl={S.on('put') ? [1] : [0]}
      replace={{1: S.on('put') ? <span style={{opacity: li(S, 'put', 12)}}>{colour(L2[1], 'ld')}</span> : <span style={{opacity: 0}}>{L2[1]}</span>}} />
    <Pane at="where" x={90} y={420} s={34}>Where does <span style={{fontFamily: MONO}}>DumpRAM</span> start?</Pane>
    <Ring x={360} y={630} />
    <Illus x={1640} y={975} t="illustration" />
    <H>Pause: carve off a corner</H>
  </>;
};

// ================================================================ S0705 Answer: 0x17F00
const SWEEP: number[][] = [[16.5, -0.5], [19.5, -0.5], [22.35, -0.5], [22.4, -1.0], [22.45, -1.55], [23.0, -1.6], [23.55, -1.6]];
export const S0705: React.FC = () => {
  const S = useS();
  const pr = mkProj(CAM74);
  const cp = pr.p(CC[0], 0, CC[1] + 0.3);
  const fill = li(S, 'ans', 10, 12);
  // the sweeper: along the front row to the rope, then round the corner
  const st = clamp01(since(S, 'noload', 10) / 120);
  const sw = S.on('noload', 10) ? along(SWEEP, st) : null;
  const sw2 = S.on('noload', 10) ? along(SWEEP, Math.min(1, st + 0.01)) : null;
  const head = sw && sw2 ? Math.atan2(sw2[1] - sw[1], sw2[0] - sw[0]) : 0;
  // the recorder comes down on the gantry's cable
  const low = ez(S, 'c', 40, 10), ry = lerp(3.4, 0, low);
  const hook = S.on('c', 10) ? (S.on('c', 56) ? 1 - ez(S, 'c', 24, 56) : 1) : 0;
  const rt = pr.p(CC[0], ry + 0.56 * 0.85 + 0.14, CC[1]), rc = pr.p(CC[0], lerp(ry + 0.7, 9, 1 - hook), CC[1]), top = pr.p(CC[0], 9, CC[1]);
  return <>
    <BackWall pr={pr} />
    <CornerFloor pr={pr} ramPaint="cut" glow={S.on('own') ? li(S, 'own', 16) : 0} />
    <Layer>
      <RopedCorner pr={pr} knot={li(S, 'end', 12, 10)} />
      {S.on('c', 10) ? <Recorder pr={pr} x={CC[0]} y={ry} z={CC[1]} k={0.85} /> : null}
      {hook > 0 ? <line x1={top[0]} y1={top[1]} x2={S.on('c', 56) ? rc[0] : rt[0]} y2={S.on('c', 56) ? rc[1] : rt[1]} stroke="#9aa3ab" strokeWidth={3} /> : null}
      <TentTag x={cp[0]} y={cp[1]} h={58} w={170} t={fill > 0 ? <tspan opacity={fill}>{V.map.dump.orgHex}</tspan> : '0x?????'} tone="addr" o={S.on('c', 10) ? 1 - li(S, 'c', 12, 10) : 1} />
      {sw ? <Sweeper pr={pr} x={sw[0]} z={sw[1]} heading={head} lamp={st < 1 ? 1 : 0} /> : null}
    </Layer>
    {S.on('c', 40) ? <Label x={cp[0]} y={cp[1] - 150} anchor="middle" mono o={li(S, 'c', 12, 40)}>{V.map.dump.orgHex}</Label> : null}
    <Pane at="ans" d={12} x={90} y={240} s={30}><span style={{fontFamily: MONO}}>{hx(V.map.ram.org)} + {V.map.newRamLenHex} = {V.map.dump.orgHex}</span></Pane>
    <Pane at="end" x={90} y={322} s={30}><span style={{fontFamily: MONO}}>{V.map.dump.orgHex} + {V.map.dump.lenHex} = {V.map.dump.endHex}</span>: the end of RAM, nothing stranded</Pane>
    <Code x={90} y={430} text={CODE.ld_dump} lang="ld" s={26} at="noload" hl={S.on('name') ? [0] : []} />
    <Code x={90} y={548} text={CODE.c_dump} s={26} at="c" />
    <Illus x={1640} y={975} t="illustration" />
    <H>Answer: {V.map.dump.orgHex}</H>
  </>;
};
