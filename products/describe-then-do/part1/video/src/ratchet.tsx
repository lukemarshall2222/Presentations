// Step by step's device: a Rapier revolute ratchet. A toothed brass wheel on a hinge, driven one tooth per executed
// statement by a position motor, with a spring-loaded pawl (a second revolute body, pressed down by its own motor) that
// rides up each tooth and drops into the next notch. The physics is for looks: the schedule of tooth counts comes from
// the scene's cues (the number of statements executed so far), and the counter under the wheel reads that number.
// Baked once per scene per tab (useBaked), then drawn in SVG from the baked angles.
import React from 'react';
import {C, FONT, useS, rgba} from './kit';
import {useBaked} from './gallery';
import {mix, useUid, BRASS, BRASS2, BRASS3} from './world';

const N = 12, TOOTH = 2 * Math.PI / N, RB = 0.78, RT = 1.0, Z = 0.15;
const PIV = {x: 1.0, y: 1.12}, TIP = {x: 0.093, y: 0.825}, KNEE = {x: 0.2, y: 1.08};
const OFF = Math.PI / 2 - 0.02; // tooth 0's steep face, just right of the top

/** A schedule: [frame, tooth count] steps; the count holds until the next step. Half counts hold the wheel part-turned. */
export type Sched = [number, number][];
const at = (s: Sched, f: number) => { let n = s[0][1]; for (const [g, v] of s) if (f >= g) n = v; return n; };

const bake = async (s: Sched, frames: number): Promise<number[][]> => {
  // @ts-ignore: the compat build carries its own wasm
  const R = (await import('@dimforge/rapier3d-compat')).default;
  await R.init();
  const w = new R.World({x: 0, y: 0, z: 0}); const SUB = 8; w.timestep = 1 / 30 / SUB;
  const ground = w.createRigidBody(R.RigidBodyDesc.fixed());
  const th0 = s[0][1] * TOOTH;
  const wheel = w.createRigidBody(R.RigidBodyDesc.dynamic().setRotation({x: 0, y: 0, z: Math.sin(th0 / 2), w: Math.cos(th0 / 2)}).setAngularDamping(2));
  for (let i = 0; i < N; i++) {
    const a = OFF + i * TOOTH, b = a + TOOTH; const P: number[] = [];
    for (const z of [-Z, Z]) P.push(0, 0, z, RT * Math.cos(a), RT * Math.sin(a), z, RB * Math.cos(b), RB * Math.sin(b), z, RB * Math.cos(a + TOOTH / 2) * 0.99, RB * Math.sin(a + TOOTH / 2) * 0.99, z);
    w.createCollider(R.ColliderDesc.convexHull(new Float32Array(P))!.setFriction(0.1).setDensity(2), wheel);
  }
  const wj: any = w.createImpulseJoint(R.JointData.revolute({x: 0, y: 0, z: 0}, {x: 0, y: 0, z: 0}, {x: 0, y: 0, z: 1}), ground, wheel, true);
  const pawl = w.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(PIV.x, PIV.y, 0).setAngularDamping(1));
  const rel = (q: {x: number; y: number}) => [q.x - PIV.x, q.y - PIV.y];
  const t = rel(TIP), k = rel(KNEE);
  const hullOf = (pts: number[][]) => { const HP: number[] = []; for (const z of [-0.1, 0.1]) for (const [x, y] of pts) HP.push(x, y, z); return new Float32Array(HP); };
  w.createCollider(R.ColliderDesc.convexHull(hullOf([t, [t[0] + 0.07, t[1] + 0.05], [k[0] + 0.05, k[1] - 0.04], [k[0] - 0.05, k[1] + 0.04], [t[0] - 0.03, t[1] + 0.07]]))!.setFriction(0.1).setDensity(1), pawl);
  w.createCollider(R.ColliderDesc.convexHull(hullOf([[k[0] - 0.04, k[1] + 0.05], [k[0] + 0.02, k[1] - 0.05], [0.0, -0.05], [0.0, 0.05]]))!.setFriction(0.1).setDensity(1), pawl);
  const pj: any = w.createImpulseJoint(R.JointData.revolute({x: PIV.x, y: PIV.y, z: 0}, {x: 0, y: 0, z: 0}, {x: 0, y: 0, z: 1}), ground, pawl, true);
  pj.configureMotorPosition(0.3, 150, 6);
  const out: number[][] = [];
  for (let f = 0; f < frames; f++) {
    wj.configureMotorPosition(at(s, f) * TOOTH, 120, 14);
    const q = wheel.rotation(), p = pawl.rotation();
    out.push([2 * Math.atan2(q.z, q.w), 2 * Math.atan2(p.z, p.w)]);
    for (let i = 0; i < SUB; i++) w.step();
  }
  w.free();
  return out;
};

/** The baked angles for this scene: [wheel, pawl] per frame (null until the bake is done; the render waits for it). */
export const useRatchet = (key: string, s: Sched, frames: number) => useBaked('ratchet:' + key + ':' + JSON.stringify(s) + ':' + frames, () => bake(s, frames));
/** The counter's value at frame f: whole teeth turned, shown a few frames after the motor is told (when the pawl drops). */
export const countAt = (s: Sched, f: number) => Math.floor(at(s, f - 9) + 1e-6);

/** The ratchet drawn at (x, y), r pixels to a tooth tip; physics y is up, SVG y is down. */
export const Ratchet: React.FC<{x: number; y: number; r?: number; ang: number[] | null; count: number; o?: number; label?: string}> = ({x, y, r = 150, ang, count, o = 1, label = 'statements executed'}) => {
  const S = useS();
  const id = useUid();
  const [th, pa] = ang ?? [0, 0];
  const P = (px: number, py: number): [number, number] => [x + px * r, y - py * r];
  // wheel outline: per tooth, the steep face then the long slope
  const pts: string[] = [];
  for (let i = 0; i < N; i++) {
    const a = OFF + i * TOOTH + th, b = a + TOOTH;
    pts.push(P(RB * Math.cos(a), RB * Math.sin(a)).join(','), P(RT * Math.cos(a), RT * Math.sin(a)).join(','));
    for (let j = 1; j <= 4; j++) { const u = j / 4; const cx = RT * Math.cos(a) * (1 - u) + RB * Math.cos(b) * u, cy = RT * Math.sin(a) * (1 - u) + RB * Math.sin(b) * u; pts.push(P(cx, cy).join(',')); }
  }
  // the pawl, rotated about its pivot
  const rot = (q: {x: number; y: number}): [number, number] => { const dx = q.x - PIV.x, dy = q.y - PIV.y; return P(PIV.x + Math.cos(pa) * dx - Math.sin(pa) * dy, PIV.y + Math.sin(pa) * dx + Math.cos(pa) * dy); };
  const [pvx, pvy] = P(PIV.x, PIV.y), [kx, ky] = rot(KNEE), [tx, ty] = rot(TIP);
  const mid = rot({x: (PIV.x + KNEE.x) / 2 + 0.12, y: (PIV.y + KNEE.y) / 2 + 0.02});
  // the spring: from a fixed bracket above the arm down to its middle
  const [sx, sy] = P(0.58, 1.5);
  const nz = 9, zz = Array.from({length: nz + 1}, (_, i) => { const u = i / nz; const px = sx + (mid[0] - sx) * u, py = sy + (mid[1] - sy) * u; const nx = -(mid[1] - sy), ny = mid[0] - sx; const L = Math.hypot(nx, ny) || 1; const k = i === 0 || i === nz ? 0 : (i % 2 ? 1 : -1) * 9; return `${px + nx / L * k},${py + ny / L * k}`; }).join(' ');
  // a short flash on the counter when it changes
  return (
    <g opacity={o}>
      <defs>
        <radialGradient id={id} cx="0.4" cy="0.35" r="0.75"><stop offset="0" stopColor={BRASS3} /><stop offset="0.6" stopColor={BRASS} /><stop offset="1" stopColor={BRASS2} /></radialGradient>
      </defs>
      {/* the frame the parts hang on */}
      <rect x={x - r * 0.18} y={y} width={r * 0.36} height={r * 1.32} rx={6} fill="#262a33" stroke="#3a404c" strokeWidth={2} />
      <path d={`M${sx - 22},${sy - 8} h44`} stroke="#5b6270" strokeWidth={8} strokeLinecap="round" />
      <line x1={sx} y1={sy - 8} x2={pvx} y2={pvy} stroke="#3a404c" strokeWidth={6} strokeLinecap="round" />
      {/* the wheel */}
      <polygon points={pts.join(' ')} transform={`translate(5,7)`} fill="#000" opacity={0.3} />
      <polygon points={pts.join(' ')} fill={`url(#${id})`} stroke={BRASS2} strokeWidth={2.5} strokeLinejoin="round" />
      <circle cx={x} cy={y} r={r * 0.6} fill="none" stroke={mix(BRASS2, '#000000', 0.1)} strokeWidth={2} opacity={0.7} />
      {[0, 1, 2, 3, 4, 5].map(i => { const a = th + i * Math.PI / 3; const [ax, ay] = P(0.36 * Math.cos(a), 0.36 * Math.sin(a)); return <circle key={i} cx={ax} cy={ay} r={r * 0.08} fill={mix(BRASS2, '#000000', 0.25)} />; })}
      <circle cx={x} cy={y} r={r * 0.12} fill="#2c3038" stroke={BRASS2} strokeWidth={3} />
      <circle cx={x} cy={y} r={r * 0.04} fill={BRASS3} />
      {/* spring and pawl */}
      <polyline points={zz} fill="none" stroke="#aab2c0" strokeWidth={3} strokeLinejoin="round" />
      <path d={`M${pvx},${pvy} L${kx},${ky} L${tx},${ty}`} fill="none" stroke="#1d2027" strokeWidth={r * 0.1 + 4} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${pvx},${pvy} L${kx},${ky} L${tx},${ty}`} fill="none" stroke="#c7ccd6" strokeWidth={r * 0.1} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={pvx} cy={pvy} r={r * 0.07} fill="#2c3038" stroke="#c7ccd6" strokeWidth={3} />
      {/* the counter */}
      <rect x={x - 64} y={y + r * 1.34} width={128} height={78} rx={12} fill="#101216" stroke={C.line} strokeWidth={2} />
      <text x={x} y={y + r * 1.34 + 58} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={52} fill={C.gold}>{count}</text>
      <text x={x} y={y + r * 1.34 + 112} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={24} fill={C.dim}>{label}</text>
    </g>
  );
};
