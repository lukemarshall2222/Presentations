// The hangar's recurring things (outline R1 to R6), drawn once and placed with the world's projection.
// R1 Drone (the investigator's attention; there is only ever one). R3 TentTag and PtrString (values on tags, pointers as strings).
// R2 Cone (something landed on bare concrete: a fault). R4 Rig (failure made on purpose). R5 Sweeper (start-up code).
// R6 Recorder (the core dump). Plus Bench, CaseBoard, Beacon, Crate and small set pieces.
import React from 'react';
import {C, FONT, MONO, HAND, rgba} from './kit';
import {Proj, V3, Box, boxFaces} from './world';

const S_ = (v: number) => +v.toFixed(2);

// ---------------------------------------------------------------- R1 the drone
/** The inspection drone at world (x, y, z). lamp: its spotlight 0..1; spot: where on the floor the light falls (defaults to below). */
export const Drone: React.FC<{pr: Proj; x: number; y?: number; z: number; lamp?: number; spot?: [number, number]; tilt?: number; k?: number; dim?: number}> = ({pr, x, y = 2.2, z, lamp = 1, spot, tilt = 0, k = 1, dim = 0}) => {
  const c = pr.p(x, y, z), s = c[2] * k;
  const sh = pr.p(x, 0, z), shx = pr.p(x + 0.55 * k, 0, z), shz = pr.p(x, 0, z + 0.4 * k);
  const [fx, fz] = spot ?? [x, z + 0.15];
  const pc = pr.p(fx, 0, fz), pa = pr.p(fx + 0.85, 0, fz), pb = pr.p(fx, 0, fz + 0.85);
  const prx = Math.abs(pa[0] - pc[0]), pry = Math.max(6, Math.abs(pb[1] - pc[1]));
  const lampP = pr.p(x, y - 0.12 * k, z + 0.12 * k);
  const body = '#3b434c', hi = '#5c6772';
  return <g>
    <ellipse cx={sh[0]} cy={sh[1]} rx={Math.abs(shx[0] - sh[0])} ry={Math.max(3, Math.abs(shz[1] - sh[1]))} fill="#000" opacity={0.35} />
    {lamp > 0 ? <g opacity={lamp}>
      <defs><radialGradient id={`sp${S_(x)}${S_(z)}`}><stop offset="0" stopColor="#f6fbff" stopOpacity={0.55} /><stop offset="1" stopColor="#f6fbff" stopOpacity={0} /></radialGradient></defs>
      <polygon points={`${lampP[0] - 0.08 * s},${lampP[1]} ${lampP[0] + 0.08 * s},${lampP[1]} ${pc[0] + prx * 0.9},${pc[1]} ${pc[0] - prx * 0.9},${pc[1]}`} fill="#eef6ff" opacity={0.09} />
      <ellipse cx={pc[0]} cy={pc[1]} rx={prx} ry={pry} fill={`url(#sp${S_(x)}${S_(z)})`} />
    </g> : null}
    <g transform={`translate(${c[0]},${c[1]}) rotate(${tilt}) scale(${s})`} opacity={1 - dim * 0.5}>
      {/* back arms and rotors */}
      <line x1={-0.5} y1={-0.17} x2={0.5} y2={-0.17} stroke="#2a3037" strokeWidth={0.07} />
      <ellipse cx={-0.5} cy={-0.22} rx={0.26} ry={0.05} fill={rgba('#cfd8e0', 0.22)} stroke={rgba('#cfd8e0', 0.4)} strokeWidth={0.012} />
      <ellipse cx={0.5} cy={-0.22} rx={0.26} ry={0.05} fill={rgba('#cfd8e0', 0.22)} stroke={rgba('#cfd8e0', 0.4)} strokeWidth={0.012} />
      {/* body */}
      <rect x={-0.36} y={-0.16} width={0.72} height={0.26} rx={0.1} fill={body} stroke="#22272d" strokeWidth={0.02} />
      <path d="M -0.24 -0.16 Q 0 -0.3 0.24 -0.16 Z" fill={hi} />
      <rect x={-0.3} y={-0.12} width={0.6} height={0.05} rx={0.025} fill={hi} opacity={0.6} />
      <circle cx={0.2} cy={-0.02} r={0.03} fill={C.teal} />
      {/* the lamp underneath */}
      <rect x={-0.1} y={0.08} width={0.2} height={0.08} rx={0.03} fill="#1f2429" />
      <ellipse cx={0} cy={0.15} rx={0.07} ry={0.03} fill={lamp > 0 ? '#ffffff' : '#555d66'} />
      {/* front arms and rotors */}
      <line x1={-0.66} y1={-0.06} x2={0.66} y2={-0.06} stroke="#2a3037" strokeWidth={0.08} />
      <rect x={-0.7} y={-0.1} width={0.08} height={0.08} rx={0.02} fill="#2a3037" /><rect x={0.62} y={-0.1} width={0.08} height={0.08} rx={0.02} fill="#2a3037" />
      <ellipse cx={-0.66} cy={-0.12} rx={0.32} ry={0.06} fill={rgba('#cfd8e0', 0.25)} stroke={rgba('#cfd8e0', 0.5)} strokeWidth={0.012} />
      <ellipse cx={0.66} cy={-0.12} rx={0.32} ry={0.06} fill={rgba('#cfd8e0', 0.25)} stroke={rgba('#cfd8e0', 0.5)} strokeWidth={0.012} />
    </g>
  </g>;
};

// ---------------------------------------------------------------- R3 tags and strings
/** A yellow evidence tent tag standing at a screen point (its bottom centre). h is its height in px.
    tone: 'value' (yellow) or 'addr' (grey: addresses are never yellow). */
export const TentTag: React.FC<{x: number; y: number; h?: number; t: React.ReactNode; tone?: 'value' | 'addr' | 'found' | 'red'; mono?: boolean; o?: number; w?: number; rot?: number; sub?: string}> = ({x, y, h = 44, t, tone = 'value', mono = true, o = 1, w, rot = 0, sub}) => {
  const face = tone === 'addr' ? '#b9c3cc' : tone === 'found' ? C.teal : tone === 'red' ? C.red : C.yellow;
  const side = tone === 'addr' ? '#7f8a95' : tone === 'found' ? '#2a7f75' : tone === 'red' ? '#9b2a25' : '#b48d1c';
  const ww = w ?? h * 1.5;
  return <g opacity={o} transform={`rotate(${rot} ${x} ${y})`}>
    <ellipse cx={x + ww * 0.05} cy={y + 2} rx={ww * 0.6} ry={h * 0.12} fill="#000" opacity={0.3} />
    <polygon points={`${x + ww / 2},${y} ${x + ww / 2 + h * 0.22},${y - h * 0.06} ${x + ww / 2 + h * 0.12},${y - h * 0.94} ${x + ww / 2 - h * 0.04},${y - h}`} fill={side} />
    <polygon points={`${x - ww / 2},${y} ${x + ww / 2},${y} ${x + ww / 2 - h * 0.04},${y - h} ${x - ww / 2 + h * 0.04},${y - h}`} fill={face} stroke={side} strokeWidth={1.2} />
    <text x={x} y={y - h * (sub ? 0.52 : 0.3)} textAnchor="middle" fontFamily={mono ? MONO : FONT} fontWeight={800} fontSize={h * (sub ? 0.36 : 0.52)} fill="#1b1d20">{t}</text>
    {sub ? <text x={x} y={y - h * 0.16} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={h * 0.24} fill="#1b1d20" opacity={0.8}>{sub}</text> : null}
  </g>;
};
/** A tag standing on the floor at world (x, z): sized by the projection, but never smaller than min px. */
export const TagAt: React.FC<{pr: Proj; x: number; z: number; t: React.ReactNode; size?: number; min?: number; tone?: 'value' | 'addr' | 'found' | 'red'; o?: number; mono?: boolean; w?: number; lift?: number; rot?: number; sub?: string}> = ({pr, x, z, t, size = 0.5, min = 30, tone, o, mono, w, lift = 0, rot, sub}) => {
  const p = pr.p(x, 0, z), h = Math.max(min, size * p[2]);
  return <TentTag x={p[0]} y={p[1] - lift} h={h} t={t} tone={tone} o={o} mono={mono} w={w ? w * h : undefined} rot={rot} sub={sub} />;
};
/** A pointer: a string from one world point to another, lying on the floor between them. p is how much is drawn (0..1). */
export const PtrString: React.FC<{pr: Proj; a: V3; b: V3; p?: number; c?: string; w?: number; o?: number; knot?: boolean}> = ({pr, a, b, p = 1, c = '#e8dcc0', w = 0.04, o = 1, knot = true}) => {
  if (p <= 0) return null;
  const N = 40, pts: string[] = [];
  let last = pr.p(...a);
  for (let i = 0; i <= N * p; i++) {
    const t = i / N;
    const x = a[0] + (b[0] - a[0]) * t, z = a[2] + (b[2] - a[2]) * t;
    const lift = Math.max(0.02, Math.max(a[1] * Math.pow(1 - t, 6), b[1] * Math.pow(t, 6)));
    const s = pr.p(x, lift, z); pts.push(`${s[0].toFixed(1)},${s[1].toFixed(1)}`); last = s;
  }
  const mid = pr.p((a[0] + b[0]) / 2, 0, (a[2] + b[2]) / 2);
  const sw = Math.max(2.2, w * mid[2]);
  return <g opacity={o}>
    <polyline points={pts.join(' ')} fill="none" stroke="#000" strokeOpacity={0.35} strokeWidth={sw + 2} strokeLinecap="round" strokeLinejoin="round" transform="translate(1.5,2)" />
    <polyline points={pts.join(' ')} fill="none" stroke={c} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
    {knot && p >= 1 ? <circle cx={last[0]} cy={last[1]} r={sw * 1.6} fill={c} /> : null}
  </g>;
};

// ---------------------------------------------------------------- R2 the cone: something landed where there is no memory
export const Cone: React.FC<{pr: Proj; x: number; z: number; k?: number; size?: number}> = ({pr, x, z, k = 1, size = 1}) => {
  if (k <= 0) return null;
  const p = pr.p(x, 0, z), s = p[2] * size * Math.min(1, k);
  const over = k > 1 ? 1 : 1 + 0.15 * Math.sin(Math.PI * k);
  return <g transform={`translate(${p[0]},${p[1]}) scale(${s}, ${s * over})`}>
    <ellipse cx={0} cy={0.02} rx={0.42} ry={0.12} fill="#000" opacity={0.35} />
    <path d="M -0.38 0 L 0.38 0 L 0.38 -0.07 L -0.38 -0.07 Z" fill="#7a1f1b" />
    <path d="M -0.28 -0.07 L -0.07 -0.78 Q 0 -0.84 0.07 -0.78 L 0.28 -0.07 Z" fill={C.red} />
    <path d="M -0.2 -0.33 L -0.12 -0.55 L 0.12 -0.55 L 0.2 -0.33 Z" fill="#f3f3f3" />
    <path d="M -0.07 -0.78 Q 0 -0.84 0.07 -0.78 L 0.04 -0.68 L -0.04 -0.68 Z" fill="#ff8a80" opacity={0.6} />
  </g>;
};

// ---------------------------------------------------------------- R5 the sweeper: start-up code crossing the RAM bay
export const Sweeper: React.FC<{pr: Proj; x: number; z: number; heading?: number; lamp?: number}> = ({pr, x, z, heading = 0, lamp = 1}) => {
  const r = 0.42, h = 0.16;
  const c = pr.p(x, 0, z), t = pr.p(x, h, z), ex = pr.p(x + r, 0, z), ez = pr.p(x, 0, z + r);
  const rx = Math.abs(ex[0] - c[0]), ry = Math.max(4, Math.abs(ez[1] - c[1])), lift = c[1] - t[1];
  const hx = Math.cos(heading), hz = Math.sin(heading);
  const front = pr.p(x + hx * r * 0.8, h, z + hz * r * 0.8);
  const brush = pr.p(x + hx * r * 0.95 - hz * r * 0.6, 0.02, z + hz * r * 0.95 + hx * r * 0.6);
  return <g>
    <ellipse cx={c[0] + 3} cy={c[1] + 4} rx={rx * 1.05} ry={ry * 1.05} fill="#000" opacity={0.35} />
    <circle cx={brush[0]} cy={brush[1]} r={rx * 0.28} fill="none" stroke="#c9a640" strokeWidth={Math.max(1, rx * 0.05)} strokeDasharray={`${rx * 0.06} ${rx * 0.05}`} />
    <path d={`M ${c[0] - rx} ${c[1]} A ${rx} ${ry} 0 0 0 ${c[0] + rx} ${c[1]} L ${c[0] + rx} ${c[1] - lift} A ${rx} ${ry} 0 0 1 ${c[0] - rx} ${c[1] - lift} Z`} fill="#2b3036" />
    <ellipse cx={t[0]} cy={t[1]} rx={rx} ry={ry} fill="#4a525b" stroke="#2b3036" strokeWidth={1.5} />
    <ellipse cx={t[0]} cy={t[1]} rx={rx * 0.78} ry={ry * 0.78} fill="none" stroke={C.yellow} strokeWidth={Math.max(1.5, rx * 0.08)} />
    <ellipse cx={t[0]} cy={t[1]} rx={rx * 0.3} ry={ry * 0.3} fill="#5d6772" />
    <circle cx={front[0]} cy={front[1]} r={Math.max(2.5, rx * 0.09)} fill={lamp > 0 ? '#ffd36b' : '#555'} />
  </g>;
};

// ---------------------------------------------------------------- R6 the flight recorder
export const Recorder: React.FC<{pr: Proj; x: number; y?: number; z: number; k?: number; lamp?: number; yaw?: number; o?: number}> = ({pr, x, y = 0, z, k = 1, lamp = 0, yaw = 0, o = 1}) => {
  const w = 0.92 * k, h = 0.56 * k, d = 0.62 * k;
  const top = pr.p(x, y + h, z), s = top[2];
  const hl = pr.p(x - 0.25 * k, y + h + 0.16 * k, z), hr = pr.p(x + 0.25 * k, y + h + 0.16 * k, z);
  const hl0 = pr.p(x - 0.25 * k, y + h, z), hr0 = pr.p(x + 0.25 * k, y + h, z);
  const lp = pr.p(x - 0.33 * k, y + h + 0.02, z + 0.2 * k);
  return <g opacity={o}>
    <Box pr={pr} x={x} y={y} z={z} w={w} h={h} d={d} c={C.orange} yaw={yaw} />
    <Box pr={pr} x={x} y={y + h * 0.3} z={z} w={w + 0.012} h={h * 0.09} d={d + 0.012} c="#e9eef2" yaw={yaw} stroke="#9aa3ab" />
    <Box pr={pr} x={x} y={y + h * 0.62} z={z} w={w + 0.012} h={h * 0.09} d={d + 0.012} c="#e9eef2" yaw={yaw} stroke="#9aa3ab" />
    <path d={`M ${hl0[0]} ${hl0[1]} L ${hl[0]} ${hl[1]} L ${hr[0]} ${hr[1]} L ${hr0[0]} ${hr0[1]}`} fill="none" stroke="#2a2f35" strokeWidth={Math.max(2, 0.05 * s)} strokeLinejoin="round" />
    {lamp > 0 ? <><circle cx={lp[0]} cy={lp[1]} r={Math.max(6, 0.22 * s) * lamp} fill={rgba(C.orange, 0.25)} /><circle cx={lp[0]} cy={lp[1]} r={Math.max(2.5, 0.05 * s)} fill="#fff4e0" /></> : null}
  </g>;
};

// ---------------------------------------------------------------- R4 the test rig (front view, standing at a screen point)
/** The clamp-and-gimbal rig with a board in it and a red fault lamp. Drawn in units of s px; (x, y) is its foot. */
export const Rig: React.FC<{x: number; y: number; s: number; lamp?: number; tilt?: number; board?: number; children?: React.ReactNode; power?: number}> = ({x, y, s, lamp = 0, tilt = 0, board = 1, children, power = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={0.02} rx={1.7} ry={0.12} fill="#000" opacity={0.35} />
    {/* base on casters */}
    {[-1.25, 1.25].map(cx => <g key={cx}><circle cx={cx} cy={-0.08} r={0.08} fill="#1b1f24" /><circle cx={cx} cy={-0.08} r={0.03} fill="#5d6772" /></g>)}
    <rect x={-1.45} y={-0.38} width={2.9} height={0.26} rx={0.05} fill="#4b5560" stroke="#2a3037" strokeWidth={0.02} />
    <rect x={-1.45} y={-0.38} width={2.9} height={0.06} fill="#6a7682" />
    {/* uprights */}
    {[-1.2, 1.2].map(ux => <g key={ux}><rect x={ux - 0.09} y={-2.35} width={0.18} height={1.98} fill="#56616c" stroke="#2a3037" strokeWidth={0.02} /><rect x={ux - 0.09} y={-2.35} width={0.05} height={1.98} fill="#76828e" /></g>)}
    <rect x={-1.32} y={-2.45} width={2.64} height={0.14} rx={0.04} fill="#4b5560" />
    {/* gimbal ring and the board, which can tilt */}
    <line x1={-1.11} y1={-1.38} x2={-0.82} y2={-1.38} stroke="#8a96a2" strokeWidth={0.08} />
    <line x1={1.11} y1={-1.38} x2={0.82} y2={-1.38} stroke="#8a96a2" strokeWidth={0.08} />
    <ellipse cx={0} cy={-1.38} rx={0.82} ry={0.82} fill="none" stroke="#7d8995" strokeWidth={0.07} />
    <ellipse cx={0} cy={-1.38} rx={0.82 * Math.cos(tilt * 0.8)} ry={0.82} fill="none" stroke="#a0abb6" strokeWidth={0.05} />
    {board > 0 ? <g transform={`translate(0,-1.38) rotate(${tilt * 40})`} opacity={board}>
      <rect x={-0.55} y={-0.36} width={1.1} height={0.72} rx={0.04} fill={C.board} stroke="#1d4a32" strokeWidth={0.025} />
      <rect x={-0.18} y={-0.16} width={0.36} height={0.32} rx={0.02} fill="#1b1f24" />
      {[-0.12, -0.04, 0.04, 0.12].map(px => <g key={px}><line x1={px} y1={-0.16} x2={px} y2={-0.21} stroke="#c9d2da" strokeWidth={0.015} /><line x1={px} y1={0.16} x2={px} y2={0.21} stroke="#c9d2da" strokeWidth={0.015} /></g>)}
      {[[-0.42, -0.24], [0.4, 0.22], [-0.4, 0.22]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={0.035} fill="#c9a640" />)}
      <path d="M -0.45 0 H -0.2 M 0.2 0.05 H 0.45 M 0 0.16 V 0.3" stroke="#6fbf8f" strokeWidth={0.015} />
      <circle cx={0.36} cy={-0.25} r={0.03} fill={power > 0 ? '#7cff9a' : '#29402f'} />
    </g> : null}
    {/* clamp jaws */}
    <rect x={-0.9} y={-1.48} width={0.14} height={0.2} fill="#c9a640" /><rect x={0.76} y={-1.48} width={0.14} height={0.2} fill="#c9a640" />
    {/* the fault lamp on its mast */}
    <rect x={1.17} y={-3.0} width={0.06} height={0.65} fill="#56616c" />
    {lamp > 0 ? <circle cx={1.2} cy={-3.16} r={0.5} fill={rgba(C.red, 0.28 * lamp)} /> : null}
    <path d="M 1.04 -3.0 L 1.36 -3.0 L 1.32 -3.1 Q 1.2 -3.36 1.08 -3.1 Z" fill={lamp > 0 ? C.red : '#5a2a27'} stroke="#3a1a18" strokeWidth={0.02} />
    {lamp > 0 ? <ellipse cx={1.15} cy={-3.15} rx={0.04} ry={0.05} fill="#ffd0cc" opacity={lamp} /> : null}
    {children}
  </g>
);

// ---------------------------------------------------------------- the bench and the case board (front views)
/** A steel workbench, front view; (x, y) is the middle of its foot line, s px a unit. Things on it go at y - 1.4 s. */
export const Bench: React.FC<{x: number; y: number; s: number; w?: number; children?: React.ReactNode}> = ({x, y, s, w = 5, children}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={w * 0.55} ry={0.16} fill="#000" opacity={0.35} />
    {[-w / 2 + 0.2, w / 2 - 0.3].map(lx => <rect key={lx} x={lx} y={-1.35} width={0.1} height={1.35} fill="#3d454e" />)}
    <rect x={-w / 2 + 0.2} y={-0.45} width={w - 0.4} height={0.06} fill="#3d454e" />
    <rect x={-w / 2} y={-1.5} width={w} height={0.16} rx={0.03} fill="#59636d" stroke="#2a3037" strokeWidth={0.02} />
    <rect x={-w / 2} y={-1.5} width={w} height={0.04} fill="#7a8692" />
    <g transform="translate(0,-1.5)">{children}</g>
  </g>
);
/** The case board on its easel, front view: (x, y) the easel's foot, s px a unit. Board face is 3.6 x 2.4 units; children are drawn on it (origin top-left, units). */
export const CaseBoard: React.FC<{x: number; y: number; s: number; children?: React.ReactNode}> = ({x, y, s, children}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={1.8} ry={0.12} fill="#000" opacity={0.35} />
    <line x1={-1.3} y1={0} x2={-0.4} y2={-3.6} stroke="#5a4a36" strokeWidth={0.1} />
    <line x1={1.3} y1={0} x2={0.4} y2={-3.6} stroke="#5a4a36" strokeWidth={0.1} />
    <line x1={0} y1={-0.2} x2={0} y2={-3.6} stroke="#4a3c2c" strokeWidth={0.08} />
    <rect x={-1.95} y={-1.1} width={3.9} height={0.1} fill="#5a4a36" />
    <g transform="translate(-1.8,-3.55)">
      <rect x={-0.08} y={-0.08} width={3.76} height={2.56} rx={0.04} fill="#4a3c2c" />
      <rect x={0} y={0} width={3.6} height={2.4} fill="#26343a" />
      {children}
    </g>
  </g>
);
/** The fault beacon in the roof: a red dome whose beam turns while on. */
export const Beacon: React.FC<{x: number; y: number; s: number; on?: number; a?: number}> = ({x, y, s, on = 0, a = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-0.3} y={-0.1} width={0.6} height={0.14} fill="#2a3037" />
    {on > 0 ? <g opacity={on}>
      <path d={`M 0 -0.32 L ${Math.cos(a) * 4} ${-0.32 + Math.sin(a) * 0.9 - 0.4} L ${Math.cos(a) * 4} ${-0.32 + Math.sin(a) * 0.9 + 0.4} Z`} fill={rgba(C.red, 0.18 * Math.max(0.2, Math.abs(Math.cos(a))))} />
      <circle cx={0} cy={-0.32} r={0.6} fill={rgba(C.red, 0.22)} />
    </g> : null}
    <path d="M -0.22 -0.1 L -0.22 -0.32 Q 0 -0.62 0.22 -0.32 L 0.22 -0.1 Z" fill={on > 0 ? C.red : '#4a2422'} stroke="#2a1514" strokeWidth={0.02} />
    {on > 0 ? <ellipse cx={-0.06 + Math.cos(a) * 0.1} cy={-0.33} rx={0.05} ry={0.09} fill="#ffd0cc" /> : null}
  </g>
);
/** A wooden crate in perspective, with plank lines on its faces. */
export const Crate: React.FC<{pr: Proj; x: number; y?: number; z: number; w?: number; h?: number; d?: number; c?: string; yaw?: number; roll?: number; o?: number}> = ({pr, x, y = 0, z, w = 0.8, h = 0.6, d = 0.8, c = '#9a7a4f', yaw = 0, roll = 0, o = 1}) => {
  const faces = boxFaces(pr, x, y, z, w, h, d, c, yaw, roll).sort((a, b) => b.d - a.d);
  return <g opacity={o}>{faces.map((f, i) => {
    const [a, b, cc, dd] = f.pts;
    const mid = (p: [number, number], q: [number, number], t: number) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
    const l1 = [mid(a, dd, 0.33), mid(b, cc, 0.33)], l2 = [mid(a, dd, 0.66), mid(b, cc, 0.66)];
    return <g key={i}><polygon points={f.pts.map(p => p.join(',')).join(' ')} fill={f.c} stroke="#4a3822" strokeWidth={1.2} strokeLinejoin="round" />
      <line x1={l1[0][0]} y1={l1[0][1]} x2={l1[1][0]} y2={l1[1][1]} stroke="#5f4a2e" strokeWidth={1} opacity={0.6} />
      <line x1={l2[0][0]} y1={l2[0][1]} x2={l2[1][0]} y2={l2[1][1]} stroke="#5f4a2e" strokeWidth={1} opacity={0.6} /></g>;
  })}</g>;
};
/** A yellow rubber duck, side view, s px a unit; (x, y) its bottom. */
export const Duck: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={0.42} ry={0.05} fill="#000" opacity={0.3} />
    <path d="M -0.42 -0.2 Q -0.45 -0.02 -0.1 0 L 0.25 0 Q 0.45 -0.05 0.4 -0.25 Q 0.3 -0.38 0.05 -0.33 Q -0.2 -0.4 -0.42 -0.2 Z" fill="#f6cc2e" />
    <circle cx={0.2} cy={-0.48} r={0.19} fill="#f6cc2e" />
    <path d="M 0.36 -0.47 L 0.55 -0.43 L 0.37 -0.38 Z" fill="#ef8a2b" />
    <circle cx={0.25} cy={-0.53} r={0.03} fill="#1b1d20" />
    <path d="M -0.25 -0.22 Q -0.05 -0.12 0.15 -0.22" fill="none" stroke="#d9a91c" strokeWidth={0.03} />
  </g>
);
/** A dark backing panel with text, for anything written over the hangar. */
export const Label: React.FC<{x: number; y: number; children?: React.ReactNode; s?: number; c?: string; o?: number; anchor?: 'start' | 'middle' | 'end'; mono?: boolean; w?: number; style?: React.CSSProperties}> = ({x, y, children, s = 26, c = C.text, o = 1, anchor = 'start', mono, w, style}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, transform: anchor === 'middle' ? 'translateX(-50%)' : anchor === 'end' ? 'translateX(-100%)' : undefined,
    background: 'rgba(12,14,17,0.82)', border: `1.5px solid ${rgba(C.dim, 0.28)}`, borderRadius: 10, padding: '5px 14px', fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: 700, color: c, whiteSpace: 'nowrap', width: w, boxSizing: 'border-box', ...style}}>{children}</div>
);
export {HAND};
