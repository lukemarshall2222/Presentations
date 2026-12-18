// The hangar, built once (outline R2 and the world): a perspective camera, the floor as a true perspective surface
// (CSS matrix3d from a homography, so chalk, plates and grid lines on the floor foreshorten correctly), the back wall,
// floodlight banks, and the memory-map floor itself: flash racks, the RAM bay and bare concrete, to the scale of the
// addresses in values.json (see floor.mjs). Standing things are drawn in screen space with the same projection.
import React from 'react';
import {C, FONT, MONO, rgba, rnd} from './kit';
import {V} from './values';
import {SQ, ROWS, COL_BYTES, FLASH_COLS, RAM_COLS, BARE_COLS, RAM_X, BARE_X, END_X, BACK, sqXZ, addrX} from './floor.mjs';
export {SQ, ROWS, COL_BYTES, FLASH_COLS, RAM_COLS, BARE_COLS, RAM_X, BARE_X, END_X, BACK, sqXZ, addrX};
export {square, addrXZ} from './floor.mjs';

export type V3 = [number, number, number];
export type Cam = {tx: number; ty?: number; tz: number; dist: number; pitch: number; yaw?: number; fov?: number; cx?: number; cy?: number};
export type Pt = [number, number, number]; // screen x, screen y, px per world unit at that depth
export type Proj = {p: (x: number, y: number, z: number) => Pt; cam: Cam; pos: V3; f: number; dep: (x: number, y: number, z: number) => number};

const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

/** A camera aimed at a target point: pitch is degrees above the horizon, yaw turns it round the target (0 looks toward -Z). */
export const mkProj = (c: Cam): Proj => {
  const fov = ((c.fov ?? 38) * Math.PI) / 180, f = 540 / Math.tan(fov / 2);
  const yaw = ((c.yaw ?? 0) * Math.PI) / 180, pit = (c.pitch * Math.PI) / 180;
  const T: V3 = [c.tx, c.ty ?? 0, c.tz];
  const pos: V3 = [T[0] + c.dist * Math.sin(yaw) * Math.cos(pit), T[1] + c.dist * Math.sin(pit), T[2] + c.dist * Math.cos(yaw) * Math.cos(pit)];
  const Fw = norm(sub(T, pos)), R = norm(cross(Fw, [0, 1, 0])), U = cross(R, Fw);
  const cx = c.cx ?? 960, cy = c.cy ?? 540;
  const dep = (x: number, y: number, z: number) => dot([x - pos[0], y - pos[1], z - pos[2]], Fw);
  const p = (x: number, y: number, z: number): Pt => {
    const d: V3 = [x - pos[0], y - pos[1], z - pos[2]];
    const s = f / Math.max(dot(d, Fw), 1e-3);
    return [cx + dot(d, R) * s, cy - dot(d, U) * s, s];
  };
  return {p, cam: c, pos, f, dep};
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** Blend two cameras (every field). */
export const camMix = (a: Cam, b: Cam, t: number): Cam => ({
  tx: lerp(a.tx, b.tx, t), ty: lerp(a.ty ?? 0, b.ty ?? 0, t), tz: lerp(a.tz, b.tz, t), dist: lerp(a.dist, b.dist, t), pitch: lerp(a.pitch, b.pitch, t),
  yaw: lerp(a.yaw ?? 0, b.yaw ?? 0, t), fov: lerp(a.fov ?? 38, b.fov ?? 38, t), cx: lerp(a.cx ?? 960, b.cx ?? 960, t), cy: lerp(a.cy ?? 540, b.cy ?? 540, t),
});
/** A camera path through several keys, each reached at a time 0..1 of t (eased between keys). */
export const camPath = (keys: [number, Cam][], t: number): Cam => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) { const u = (t - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0]); const e = u * u * (3 - 2 * u); return camMix(keys[i - 1][1], keys[i][1], e); }
  return keys[keys.length - 1][1];
};

// ---------------------------------------------------------------- perspective surfaces
/** The homography that takes the rectangle (0,0)-(w,h) to four screen points, as a CSS matrix3d. */
const homography = (w: number, h: number, q: [number, number][]) => {
  const src = [[0, 0], [w, 0], [w, h], [0, h]];
  const A: number[][] = [], b: number[] = [];
  for (let i = 0; i < 4; i++) {
    const [u, v] = src[i], [x, y] = q[i];
    A.push([u, v, 1, 0, 0, 0, -u * x, -v * x]); b.push(x);
    A.push([0, 0, 0, u, v, 1, -u * y, -v * y]); b.push(y);
  }
  // Gaussian elimination with partial pivoting
  for (let c = 0; c < 8; c++) {
    let m = c; for (let r = c + 1; r < 8; r++) if (Math.abs(A[r][c]) > Math.abs(A[m][c])) m = r;
    [A[c], A[m]] = [A[m], A[c]]; [b[c], b[m]] = [b[m], b[c]];
    for (let r = 0; r < 8; r++) if (r !== c) { const k = A[r][c] / A[c][c]; for (let j = c; j < 8; j++) A[r][j] -= k * A[c][j]; b[r] -= k * b[c]; }
  }
  const [a, bb, cc, d, e, f, g, hh] = b.map((v, i) => v / A[i][i]);
  return `matrix3d(${[a, d, 0, g, bb, e, 0, hh, 0, 0, 1, 0, cc, f, 0, 1].map(v => +v.toFixed(9)).join(',')})`;
};
/** Content drawn on a flat rectangle in the world, shown in true perspective. `corners` are the world points of the
    viewBox corners (top-left, top-right, bottom-right, bottom-left); children are SVG in viewBox units. */
export const Surface: React.FC<{pr: Proj; corners: [V3, V3, V3, V3]; vb: [number, number, number, number]; ppu?: number; children?: React.ReactNode; o?: number}> = ({pr, corners, vb, ppu = 60, children, o = 1}) => {
  const W = Math.round(vb[2] * ppu), H = Math.round(vb[3] * ppu);
  const q = corners.map(c => { const s = pr.p(...c); return [s[0], s[1]] as [number, number]; });
  // the clipping box keeps the projected layer's bounds finite, so the browser paints later siblings over it
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, transformOrigin: '0 0', transform: homography(W, H, q), opacity: o}}>
        <svg width={W} height={H} viewBox={vb.join(' ')} style={{display: 'block', overflow: 'hidden'}}>{children}</svg>
      </div>
    </div>
  );
};
/** A patch of the floor (y = 0) from x0..x1, z0..z1; children are drawn in world x/z units. */
export const FloorPatch: React.FC<{pr: Proj; x0: number; x1: number; z0: number; z1: number; ppu?: number; y?: number; children?: React.ReactNode; o?: number}> = ({pr, x0, x1, z0, z1: z1In, ppu, y = 0, children, o}) => {
  // the near edge must stay in front of the camera, or the homography folds the patch over the whole frame
  let z1 = z1In;
  while (z1 > z0 + 0.5 && Math.min(pr.dep(x0, y, z1), pr.dep(x1, y, z1)) < 1) z1 -= 0.25;
  return <Surface pr={pr} corners={[[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]]} vb={[x0, z0, x1 - x0, z1 - z0]} ppu={ppu} o={o}>{children}</Surface>;
};
/** A patch of a wall at depth z (x0..x1 wide, y0..y1 high); children in world x units across and (-y) down. */
export const WallPatch: React.FC<{pr: Proj; z: number; x0: number; x1: number; y0: number; y1: number; ppu?: number; children?: React.ReactNode}> = ({pr, z, x0, x1, y0, y1, ppu, children}) =>
  <Surface pr={pr} corners={[[x0, y1, z], [x1, y1, z], [x1, y0, z], [x0, y0, z]]} vb={[x0, -y1, x1 - x0, y1 - y0]} ppu={ppu}>{children}</Surface>;

// ---------------------------------------------------------------- the hangar shell
export const WALL_Z = -21, WALL_H = 14, HX0 = -10, HX1 = 42, HZ1 = 12;
/** The floodlight banks: world positions under the roof. Banks 0..2 light the memory floor, 3..4 the front apron. */
export const BANKS: V3[] = [[5, 11, -8], [16, 11, -9], [27, 11, -8], [2, 10, 5], [30, 10, 5]];
const STAINS = Array.from({length: 70}, (_, i) => ({x: HX0 + rnd('sx' + i) * (HX1 - HX0), z: WALL_Z + rnd('sz' + i) * (HZ1 - WALL_Z), r: 0.4 + rnd('sr' + i) * 2.2, o: 0.05 + rnd('so' + i) * 0.08}));

/** The back wall: corrugated panels, a row of high night windows, and the big door. */
export const BackWall: React.FC<{pr: Proj; lit?: number}> = ({pr, lit = 1}) => (
  <WallPatch pr={pr} z={WALL_Z} x0={HX0} x1={HX1} y0={0} y1={WALL_H} ppu={24}>
    <rect x={HX0} y={-WALL_H} width={HX1 - HX0} height={WALL_H} fill="#20252b" />
    {Array.from({length: Math.round((HX1 - HX0) / 0.5)}, (_, i) => <line key={i} x1={HX0 + i * 0.5} x2={HX0 + i * 0.5} y1={-WALL_H} y2={0} stroke={i % 2 ? '#1a1e23' : '#262c33'} strokeWidth={0.09} />)}
    {Array.from({length: 13}, (_, i) => <rect key={'w' + i} x={HX0 + 1.5 + i * 3.9} y={-12.6} width={3} height={1.5} fill="#0f1a2b" stroke="#353d47" strokeWidth={0.12} />)}
    {Array.from({length: 13}, (_, i) => <rect key={'v' + i} x={HX0 + 1.5 + i * 3.9} y={-12.6} width={3} height={1.5} fill={rgba('#6d8fc4', 0.08)} />)}
    {/* the hangar door, closed, with its rails */}
    <rect x={2} y={-9} width={26} height={9} fill="#232a31" stroke="#39424c" strokeWidth={0.16} />
    {Array.from({length: 8}, (_, i) => <line key={'d' + i} x1={2 + (i + 1) * 3.25} x2={2 + (i + 1) * 3.25} y1={-9} y2={0} stroke="#1b2026" strokeWidth={0.12} />)}
    <rect x={1} y={-9.6} width={28} height={0.5} fill="#3b444e" />
    <rect x={HX0} y={-0.8} width={HX1 - HX0} height={0.8} fill="#1b1f24" />
    <rect x={HX0} y={-WALL_H} width={HX1 - HX0} height={WALL_H} fill="#000" opacity={0.55 * (1 - lit)} />
  </WallPatch>
);
/** Roof trusses across the top of the frame, and the floodlight banks hanging from them. on[i] is bank i's level 0..1. */
export const Roof: React.FC<{pr: Proj; on?: number[]; banks?: number[]}> = ({pr, on = [1, 1, 1, 1, 1], banks = [0, 1, 2, 3, 4]}) => {
  const trussY = 12.5;
  const beams: React.ReactNode[] = [];
  for (const z of [-17, -11, -5, 1, 7]) {
    const a = pr.p(HX0, trussY, z), b = pr.p(HX1, trussY, z);
    if (pr.dep(16, trussY, z) < 0.5) continue;
    beams.push(<line key={'t' + z} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#2d343c" strokeWidth={Math.max(2, 0.35 * a[2])} />);
  }
  return <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
    {beams}
    {banks.map(i => { const b = BANKS[i]; if (pr.dep(...b) < 0.8) return null; return <FloodBank key={i} pr={pr} at={b} on={on[i] ?? 0} />; })}
  </svg>;
};
/** One floodlight bank: a bar with four lamp heads; when on, the heads glow and a faint cone falls. */
const FloodBank: React.FC<{pr: Proj; at: V3; on: number}> = ({pr, at, on}) => {
  const [x, y, z] = at;
  const c = pr.p(x, y, z), s = c[2];
  const heads = [-1.5, -0.5, 0.5, 1.5].map(dx => pr.p(x + dx, y - 0.3, z));
  const hang = pr.p(x, y + 1.6, z);
  const f0 = pr.p(x - 2, y - 0.4, z), f1 = pr.p(x + 2, y - 0.4, z), g0 = pr.p(x - 6, 0, z + 2), g1 = pr.p(x + 6, 0, z + 2);
  return <g>
    {on > 0 ? <polygon points={`${f0[0]},${f0[1]} ${f1[0]},${f1[1]} ${g1[0]},${g1[1]} ${g0[0]},${g0[1]}`} fill={rgba('#e9eef2', 0.035 * on)} /> : null}
    <line x1={hang[0]} y1={hang[1]} x2={c[0]} y2={c[1]} stroke="#30373f" strokeWidth={Math.max(1.5, 0.08 * s)} />
    <rect x={c[0] - 2.1 * s} y={c[1] - 0.18 * s} width={4.2 * s} height={0.36 * s} rx={0.1 * s} fill="#353d46" />
    {heads.map((h, i) => <g key={i}>
      <rect x={h[0] - 0.36 * s} y={h[1] - 0.2 * s} width={0.72 * s} height={0.42 * s} rx={0.08 * s} fill="#2a3037" stroke="#46505a" strokeWidth={Math.max(1, 0.03 * s)} />
      <ellipse cx={h[0]} cy={h[1] + 0.22 * s} rx={0.3 * s} ry={0.09 * s} fill={on > 0 ? rgba('#f4f8fb', 0.35 + 0.65 * on) : '#1c2126'} />
      {on > 0 ? <ellipse cx={h[0]} cy={h[1] + 0.24 * s} rx={0.9 * s} ry={0.35 * s} fill={rgba('#e9eef2', 0.12 * on)} /> : null}
    </g>)}
  </g>;
};

// ---------------------------------------------------------------- the floor
export type FloorOpts = {
  racks?: boolean; regions?: boolean; plates?: boolean; stencils?: boolean; pools?: number[]; corner?: number; nothing?: boolean; nothingX?: number; regionLabels?: boolean;
  x0?: number; x1?: number; z0?: number; z1?: number; ppu?: number; children?: React.ReactNode; ram?: string; grid?: number;
};
/** The hangar floor with the memory map painted on it. Children are drawn on the floor in world x/z units. */
export const Floor: React.FC<FloorOpts & {pr: Proj}> = (props) => {
  const {x0 = HX0, x1 = HX1, z0 = WALL_Z, z1 = HZ1} = props;
  // a close-up patch sits on a coarse copy of the whole floor, so the floor never ends at the patch's edge
  const part = x0 !== HX0 || x1 !== HX1 || z0 !== WALL_Z || z1 !== HZ1;
  return <>
    {part ? <FloorBody {...props} x0={HX0} x1={HX1} z0={WALL_Z} z1={HZ1} ppu={22} children={null} /> : null}
    <FloorBody {...props} />
  </>;
};
const FloorBody: React.FC<FloorOpts & {pr: Proj}> = ({pr, regions = false, plates = true, stencils = true, pools = [1, 1, 1, 1, 1], nothing = true, nothingX, regionLabels = true,
  x0 = HX0, x1 = HX1, z0 = WALL_Z, z1 = HZ1, ppu = 40, children, ram = C.ram, grid = 1}) => (
  <FloorPatch pr={pr} x0={x0} x1={x1} z0={z0} z1={z1} ppu={ppu}>
    <defs>
      <radialGradient id="pool"><stop offset="0" stopColor="#e9eef2" stopOpacity={0.16} /><stop offset="0.6" stopColor="#e9eef2" stopOpacity={0.06} /><stop offset="1" stopColor="#e9eef2" stopOpacity={0} /></radialGradient>
      <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity={0.45} /><stop offset="0.35" stopColor="#000" stopOpacity={0} /></linearGradient>
    </defs>
    <rect x={HX0} y={WALL_Z} width={HX1 - HX0} height={HZ1 - WALL_Z} fill={C.concrete} />
    {STAINS.map((s, i) => <ellipse key={i} cx={s.x} cy={s.z} rx={s.r} ry={s.r * 0.6} fill={i % 3 ? '#2c3035' : '#454b52'} opacity={s.o} />)}
    {/* expansion joints in the apron */}
    {Array.from({length: 14}, (_, i) => <line key={'j' + i} x1={HX0 + i * 4} x2={HX0 + i * 4} y1={WALL_Z} y2={HZ1} stroke="#30353b" strokeWidth={0.05} />)}
    {Array.from({length: 9}, (_, i) => <line key={'k' + i} x1={HX0} x2={HX1} y1={WALL_Z + 1 + i * 4} y2={WALL_Z + 1 + i * 4} stroke="#30353b" strokeWidth={0.05} />)}
    <MemoryFloor regions={regions} ram={ram} grid={grid} nothing={nothing} nothingX={nothingX} regionLabels={regionLabels} />
    {stencils ? <>
      <text x={FLASH_COLS / 2} y={2.5} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={0.9} letterSpacing={0.25} fill={rgba(C.chalk, 0.5)}>FLASH · {V.map.flash.kb} KB</text>
      <text x={RAM_X + RAM_COLS / 2} y={2.5} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={0.9} letterSpacing={0.25} fill={rgba(C.chalk, 0.5)}>RAM · {V.map.ram.kb} KB</text>
    </> : null}
    {plates ? <>
      <Plate x={0.1} z={0.15} t={V.map.flash.orgHex} />
      <Plate x={RAM_X + 0.1} z={0.15} t={V.map.ram.orgHex} />
    </> : null}
    {BANKS.map((b, i) => (pools[i] ?? 0) > 0 ? <circle key={'p' + i} cx={b[0]} cy={b[2] + 1.5} r={i < 3 ? 10 : 7} fill="url(#pool)" opacity={pools[i]} /> : null)}
    {children}
  </FloorPatch>
);
/** A grey steel address plate lying on the floor (addresses are grey). */
export const Plate: React.FC<{x: number; z: number; t: string; w?: number; o?: number}> = ({x, z, t, w = 3.3, o = 1}) => (
  <g opacity={o}>
    <rect x={x} y={z} width={w} height={0.95} rx={0.08} fill="#8f9aa5" stroke="#5b6570" strokeWidth={0.05} />
    <rect x={x + 0.08} y={z + 0.08} width={w - 0.16} height={0.79} rx={0.05} fill="none" stroke="#6a747e" strokeWidth={0.03} />
    <text x={x + w / 2} y={z + 0.66} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={0.56} fill="#1d2228">{t}</text>
  </g>
);
/** The memory map painted on the floor: flash bay (dark steel), RAM bay (painted squares), bare concrete. */
export const MemoryFloor: React.FC<{regions?: boolean; ram?: string; grid?: number; nothing?: boolean; nothingX?: number; regionLabels?: boolean}> = ({regions, ram = C.ram, grid = 1, nothing = true, nothingX = BARE_X + BARE_COLS / 2, regionLabels = true}) => (
  <g>
    {/* flash bay floor */}
    <rect x={0} y={BACK} width={FLASH_COLS} height={ROWS} fill="#2f3943" />
    {/* RAM bay floor */}
    <rect x={RAM_X} y={BACK} width={RAM_COLS} height={ROWS} fill={ram} />
    {/* bare concrete: cracks, no grid */}
    <rect x={BARE_X} y={BACK} width={BARE_COLS} height={ROWS} fill={C.bare} />
    {Array.from({length: 9}, (_, i) => { const x = BARE_X + 0.5 + rnd('cx' + i) * (BARE_COLS - 1), z = BACK + 1 + rnd('cz' + i) * (ROWS - 2);
      return <path key={i} d={`M${x} ${z} l${0.6 + rnd('c1' + i)} ${0.4 - rnd('c2' + i) * 0.8} l${0.5 + rnd('c3' + i)} ${0.6 - rnd('c4' + i)} l${0.4} ${-0.3}`} fill="none" stroke="#1d2024" strokeWidth={0.05} />; })}
    {/* grid lines: one square = 256 bytes */}
    {Array.from({length: FLASH_COLS + RAM_COLS + 1}, (_, i) => <line key={'gx' + i} x1={i} x2={i} y1={BACK} y2={0} stroke={i === RAM_X ? C.yellow : i <= RAM_X ? '#4a5561' : '#6d7a85'} strokeWidth={i % 4 === 0 ? 0.06 : 0.035} opacity={grid} />)}
    {Array.from({length: ROWS + 1}, (_, i) => <line key={'gz' + i} x1={0} x2={BARE_X} y1={BACK + i} y2={BACK + i} stroke="#56616c" strokeWidth={i % 4 === 0 ? 0.06 : 0.035} opacity={grid} />)}
    {/* yellow safety lines round the two bays */}
    <rect x={0} y={BACK} width={BARE_X} height={ROWS} fill="none" stroke={C.yellow} strokeWidth={0.12} opacity={0.75} />
    {regions ? V.map.regions.map((r: any, i: number) => { const a = addrX(r.org), b = addrX(r.end);
      return <g key={r.name}><rect x={a + 0.06} y={BACK + 0.06} width={b - a - 0.12} height={ROWS - 0.12} fill="none" stroke={C.chalk} strokeWidth={0.06} strokeDasharray="0.3 0.2" opacity={0.6} />
        {regionLabels ? <text x={(a + b) / 2} y={BACK - 0.35} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={0.62} fill={rgba(C.chalk, 0.75)}>{r.name}</text> : null}</g>; }) : null}
    {nothing ? <text x={nothingX} y={-6} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={0.95} letterSpacing={0.3} fill={rgba(C.chalk, 0.32)} transform={`rotate(-90 ${nothingX} -6)`}>NOTHING HERE</text> : null}
  </g>
);

// ---------------------------------------------------------------- boxes in perspective
type Face = {pts: [number, number][]; c: string; d: number};
const shade = (hex: string, k: number) => { const n = parseInt(hex.slice(1), 16); const f = (v: number) => Math.max(0, Math.min(255, Math.round(v * k))); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; };
/** The visible faces of a box (centre x,z on the floor, size w,h,d, turned yaw radians), with simple light from above-left. */
export const boxFaces = (pr: Proj, x: number, y: number, z: number, w: number, h: number, d: number, color: string, yaw = 0, roll = 0): Face[] => {
  const cy = Math.cos(yaw), sy = Math.sin(yaw), cr = Math.cos(roll), sr = Math.sin(roll);
  const loc = (u: number, v: number, t: number): V3 => {
    // roll about z (tipping sideways) round the box's bottom centre, then yaw, then place
    const u1 = u * cr - v * sr, v1 = u * sr + v * cr;
    return [x + u1 * cy + t * sy, y + v1, z - u1 * sy + t * cy];
  };
  const hw = w / 2, hd = d / 2;
  const V8 = [loc(-hw, 0, -hd), loc(hw, 0, -hd), loc(hw, 0, hd), loc(-hw, 0, hd), loc(-hw, h, -hd), loc(hw, h, -hd), loc(hw, h, hd), loc(-hw, h, hd)];
  const faces: [number[], number][] = [[[4, 5, 6, 7], 1.0], [[3, 2, 6, 7], 0.72], [[0, 1, 5, 4], 0.6], [[0, 3, 7, 4], 0.82], [[1, 2, 6, 5], 0.55], [[0, 1, 2, 3], 0.4]];
  const out: Face[] = [];
  for (const [ix, k] of faces) {
    const P = ix.map(i => V8[i]);
    const cx = P.reduce((a, p) => a + p[0], 0) / 4, cyy = P.reduce((a, p) => a + p[1], 0) / 4, cz = P.reduce((a, p) => a + p[2], 0) / 4;
    const e1 = sub(P[1], P[0]), e2 = sub(P[3], P[0]);
    let nrm = cross(e1, e2); const toC = sub([x, y + h / 2, z], [cx, cyy, cz]); if (dot(nrm, toC) > 0) nrm = [-nrm[0], -nrm[1], -nrm[2]];
    if (dot(nrm, sub(pr.pos, [cx, cyy, cz])) <= 0) continue;
    out.push({pts: P.map(p => { const s = pr.p(...p); return [s[0], s[1]] as [number, number]; }), c: shade(color, k), d: pr.dep(cx, cyy, cz)});
  }
  return out;
};
/** A box drawn in perspective. */
export const Box: React.FC<{pr: Proj; x: number; y?: number; z: number; w: number; h: number; d: number; c: string; yaw?: number; roll?: number; o?: number; stroke?: string}> = ({pr, x, y = 0, z, w, h, d, c, yaw = 0, roll = 0, o = 1, stroke}) => (
  <g opacity={o}>{boxFaces(pr, x, y, z, w, h, d, c, yaw, roll).sort((a, b) => b.d - a.d).map((f, i) => <polygon key={i} points={f.pts.map(p => p.join(',')).join(' ')} fill={f.c} stroke={stroke ?? shade(c, 0.45)} strokeWidth={1} strokeLinejoin="round" />)}</g>
);
/** The flash racks: one bolted steel cabinet on each flash square, drawn back to front. */
export const Racks: React.FC<{pr: Proj; cols?: [number, number]; h?: number; hl?: [number, number][]; o?: number}> = ({pr, cols = [0, FLASH_COLS], h = 0.55, hl = [], o = 1}) => {
  const items: {d: number; el: React.ReactNode}[] = [];
  for (let c = cols[0]; c < cols[1]; c++) for (let r = 0; r < ROWS; r++) {
    const [x, z] = sqXZ(c, r);
    if (pr.dep(x, 0, z) < 0.6) continue;
    const lit = hl.some(([a, b]) => a === c && b === r);
    const faces = boxFaces(pr, x, 0, z, 0.8, h, 0.8, lit ? '#9fb2c2' : '#5d6b78');
    const bolt = pr.p(x, h * 0.55, z + 0.4), s = bolt[2];
    items.push({d: pr.dep(x, 0, z), el: <g key={c + '-' + r}>
      {faces.sort((a, b) => b.d - a.d).map((f, i) => <polygon key={i} points={f.pts.map(p => p.join(',')).join(' ')} fill={f.c} stroke="#2a3138" strokeWidth={Math.max(0.6, 0.02 * s)} />)}
      {pr.pos[2] > z + 0.4 ? <rect x={bolt[0] - 0.22 * s} y={bolt[1] - 0.05 * s} width={0.44 * s} height={0.1 * s} rx={0.03 * s} fill="#c9d2da" opacity={0.85} /> : null}
    </g>});
  }
  items.sort((a, b) => b.d - a.d);
  return <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, overflow: 'visible', opacity: o}}>{items.map(i => i.el)}</svg>;
};

/** Darkness over the whole frame with soft holes where lights shine (projected pools). level 0 = lit, 1 = dark. */
export const Night: React.FC<{pr: Proj; level: number; pools: {at: V3; r: number; o: number}[]; id?: string}> = ({pr, level, pools, id = 'night'}) => {
  if (level <= 0) return null;
  return <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
    <defs>
      <radialGradient id={id + 'g'}><stop offset="0" stopColor="#000" /><stop offset="0.55" stopColor="#000" stopOpacity={0.7} /><stop offset="1" stopColor="#000" stopOpacity={0} /></radialGradient>
      <mask id={id + 'm'}>
        <rect width={1920} height={1080} fill="#fff" />
        {pools.map((p, i) => { if (p.o <= 0 || pr.dep(...p.at) < 0.5) return null; const c = pr.p(...p.at), a = pr.p(p.at[0] + p.r, p.at[1], p.at[2]), b = pr.p(p.at[0], p.at[1], p.at[2] + p.r * 0.9);
          return <ellipse key={i} cx={c[0]} cy={c[1]} rx={Math.abs(a[0] - c[0])} ry={Math.max(20, Math.abs(b[1] - c[1]))} fill={`url(#${id}g)`} opacity={p.o} />; })}
      </mask>
    </defs>
    <rect width={1920} height={1080} fill="#07090b" opacity={level} mask={`url(#${id}m)`} />
  </svg>;
};
/** Screen-space SVG layer over the hangar. */
export const Layer: React.FC<{children?: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, overflow: 'visible', ...style}}>{children}</svg>;
