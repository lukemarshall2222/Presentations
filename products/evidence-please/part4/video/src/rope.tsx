// The coercion rope (S0503, and a small callback in S0605): links hung from hooks by spherical joints, baked once in Rapier.
// Which links hang, and in what order, comes from the instances; the physics only gives the swing.
import React from 'react';
import R from '@dimforge/rapier3d-compat';
import {C, rgba} from './kit';
import {mono, mix, dk, lt, LILAC, LILAC2, LILAC3} from './world';

export const SC = 140;            // px per metre
export const LINK = 1.1;          // a link's length, metres (154 px)
const RAD = 0.12;
const TAG_H = 0.22, TAG_W = 0.62, TAG_GAP = 0.1;

export type Hang = {rope: string; id: string; f: number; kind: 'link' | 'tag'; tilt?: number};
export type Hook = {id: string; x: number; y: number};
/** frame -> [top x, top y, bottom x, bottom y] in px, or null before the piece is hung */
export type Baked = Record<string, (number[] | null)[]>;

type Q = {x: number; y: number; z: number; w: number};
const qmul = (a: Q, b: Q): Q => ({w: a.w * b.w - a.x * b.x - a.y * b.y - a.z * b.z, x: a.w * b.x + a.x * b.w + a.y * b.z - a.z * b.y, y: a.w * b.y - a.x * b.z + a.y * b.w + a.z * b.x, z: a.w * b.z + a.x * b.y - a.y * b.x + a.z * b.w});
const rot = (q: Q, v: [number, number, number]): [number, number, number] => {
  const p = qmul(qmul(q, {x: v[0], y: v[1], z: v[2], w: 0}), {x: -q.x, y: -q.y, z: -q.z, w: q.w});
  return [p.x, p.y, p.z];
};
const half = (k: string) => (k === 'tag' ? TAG_H + TAG_GAP : LINK / 2);

/** Bakes every rope: each hook is a fixed point; each piece is hung on its frame below the last one on its rope. */
export const bakeRopes = async (hooks: Hook[], hangs: Hang[], frames: number): Promise<Baked> => {
  await R.init();
  const w = new R.World({x: 0, y: -9.81, z: 0});
  const SUB = 4; w.timestep = 1 / 30 / SUB;
  const ends: Record<string, {body: R.RigidBody; local: [number, number, number]}> = {};
  hooks.forEach(h => {
    const b = w.createRigidBody(R.RigidBodyDesc.fixed().setTranslation(h.x / SC, -h.y / SC, 0));
    ends[h.id] = {body: b, local: [0, 0, 0]};
  });
  const live: {id: string; body: R.RigidBody; kind: string}[] = [];
  const out: Baked = {};
  hangs.forEach(h => { out[h.id] = []; });
  for (let f = 0; f < frames; f++) {
    for (const h of hangs.filter(hh => hh.f === f)) {
      const end = ends[h.rope];
      const t = end.body.translation(), q0 = end.body.rotation() as Q;
      const a = rot(q0, end.local);
      const P: [number, number, number] = [t.x + a[0], t.y + a[1], t.z + a[2]];
      const th = h.tilt ?? 0.5, ph = 0.18;
      const q = qmul({x: 0, y: 0, z: Math.sin(th / 2), w: Math.cos(th / 2)}, {x: Math.sin(ph / 2), y: 0, z: 0, w: Math.cos(ph / 2)});
      const hh = half(h.kind);
      const c = rot(q, [0, hh, 0]);
      const body = w.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(P[0] - c[0], P[1] - c[1], P[2] - c[2]).setRotation(q).setLinearDamping(0.35).setAngularDamping(0.9));
      const col = h.kind === 'tag' ? R.ColliderDesc.cuboid(TAG_W / 2, TAG_H, 0.04) : R.ColliderDesc.capsule(LINK / 2 - RAD, RAD);
      w.createCollider(col.setDensity(h.kind === 'tag' ? 1.6 : 1).setCollisionGroups(0), body);
      w.createImpulseJoint(R.JointData.spherical({x: end.local[0], y: end.local[1], z: end.local[2]}, {x: 0, y: hh, z: 0}), end.body, body, true);
      ends[h.rope] = {body, local: [0, -hh, 0]};
      live.push({id: h.id, body, kind: h.kind});
    }
    for (const h of hangs) {
      const L = live.find(l => l.id === h.id);
      if (!L) { out[h.id].push(null); continue; }
      const t = L.body.translation(), q = L.body.rotation() as Q, hh = half(L.kind);
      const a = rot(q, [0, hh, 0]), b = rot(q, [0, -hh, 0]);
      out[h.id].push([(t.x + a[0]) * SC, -(t.y + a[1]) * SC, (t.x + b[0]) * SC, -(t.y + b[1]) * SC].map(v => +v.toFixed(2)));
    }
    for (let i = 0; i < SUB; i++) w.step();
  }
  w.free();
  return out;
};

/** A hook on the beam. */
export const HookG: React.FC<{x: number; y: number; label: string; o?: number; c?: string}> = ({x, y, label, o = 1, c = C.teal}) => (
  <g opacity={o}>
    <rect x={x - 34} y={y - 30} width={68} height={16} rx={5} fill="#5b6270" stroke="#2c3038" strokeWidth={1.5} />
    <path d={`M${x},${y - 14} L${x},${y - 4} M${x - 1},${y - 4} a9,9 0 1,0 9,9`} fill="none" stroke="#c9ced8" strokeWidth={5} strokeLinecap="round" />
    <rect x={x - 46} y={y - 76} width={92} height={36} rx={9} fill={rgba(c, 0.14)} stroke={c} strokeWidth={2} />
    <text x={x} y={y - 50} textAnchor="middle" fontFamily={mono} fontSize={24} fontWeight={700} fill={c}>{label}</text>
  </g>
);

/** One link of the rope, from (x1, y1) to (x2, y2), with its label beside it (horizontal, so it reads while it swings). */
export const LinkG: React.FC<{e: number[]; label?: string; o?: number; side?: 1 | -1; lit?: number}> = ({e, label, o = 1, side = 1, lit = 0}) => {
  const [x1, y1, x2, y2] = e;
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  const ang = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI - 90;
  const Lp = Math.hypot(x2 - x1, y2 - y1);
  const metal = mix('#b9bfcc', LILAC, 0.35 + 0.4 * lit);
  const lw = label ? label.length * 13.4 + 22 : 0;
  return (
    <g opacity={o}>
      <g transform={`translate(${mx},${my}) rotate(${ang})`}>
        <rect x={-17 + 3} y={-Lp / 2 - 6 + 5} width={34} height={Lp + 12} rx={17} fill="none" stroke="#000" strokeOpacity={0.35} strokeWidth={10} />
        <rect x={-17} y={-Lp / 2 - 6} width={34} height={Lp + 12} rx={17} fill="none" stroke={dk(metal, 0.25)} strokeWidth={11} />
        <rect x={-17} y={-Lp / 2 - 6} width={34} height={Lp + 12} rx={17} fill="none" stroke={metal} strokeWidth={7} />
        <path d={`M-13,${-Lp / 2 + 8} L-13,${Lp / 2 - 8}`} stroke={lt(metal, 0.55)} strokeWidth={2.5} strokeLinecap="round" opacity={0.8} />
      </g>
      {label ? <g transform={`translate(${mx + side * 34},${my})`}>
        <rect x={side > 0 ? 0 : -lw} y={-18} width={lw} height={36} rx={9} fill={mix(C.panel2, LILAC, 0.18)} stroke={LILAC} strokeWidth={2} />
        <text x={side > 0 ? lw / 2 : -lw / 2} y={8} textAnchor="middle" fontFamily={mono} fontSize={22} fontWeight={700} fill={LILAC3} style={{whiteSpace: 'pre'}}>{label}</text>
      </g> : null}
    </g>
  );
};

/** The tag at the bottom of a rope: the type you end with. */
export const TagG: React.FC<{e: number[]; label: string; o?: number; c?: string}> = ({e, label, o = 1, c = C.teal}) => {
  const [x1, y1, x2, y2] = e;
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  const ang = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI - 90;
  const W = TAG_W * SC, Hh = TAG_H * 2 * SC, g = TAG_GAP * SC;
  return (
    <g opacity={o} transform={`translate(${mx},${my}) rotate(${ang})`}>
      <line x1={0} y1={-Hh / 2 - g} x2={0} y2={-Hh / 2} stroke="#c9ced8" strokeWidth={4} />
      <rect x={-W / 2 + 3} y={-Hh / 2 + 5} width={W} height={Hh} rx={10} fill="#000" opacity={0.35} />
      <rect x={-W / 2} y={-Hh / 2} width={W} height={Hh} rx={10} fill={mix(C.panel2, c, 0.2)} stroke={c} strokeWidth={2.5} />
      <circle cx={0} cy={-Hh / 2 + 8} r={4} fill={C.bg} stroke={c} strokeWidth={1.5} />
      <text x={0} y={10} textAnchor="middle" fontFamily={mono} fontSize={26} fontWeight={700} fill={c}>{label}</text>
    </g>
  );
};
