// The lathe from a profile (three.js LatheGeometry): a type's declaration as a half profile, one notch per field or
// constructor, turned round its axis into a solid, the derived instance. Used in S0201 and S0202 only.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {C, FONT, MONO, rgba} from './kit';
import {Stage, project, V3, withSeed} from './gallery';

export type Notch = {name: string; shape: 'bead' | 'collar' | 'cone' | 'long'};
export const PROFILES: Record<string, Notch[]> = {
  Spider: [{name: 'name', shape: 'bead'}, {name: 'legs', shape: 'bead'}],
  Spider3: [{name: 'name', shape: 'bead'}, {name: 'legs', shape: 'bead'}, {name: 'venomous', shape: 'collar'}],
  Pos: [{name: 'one', shape: 'collar'}, {name: 'succ', shape: 'cone'}],
  NonEmptyList: [{name: 'head', shape: 'bead'}, {name: 'tail', shape: 'long'}],
};
const L = 3.6;
/** The half profile: (radius, height) points from the bottom cap to the top cap, and each notch's middle height. */
export const profilePts = (notches: Notch[]) => {
  const pts: THREE.Vector2[] = [new THREE.Vector2(0.001, -L / 2), new THREE.Vector2(0.55, -L / 2), new THREE.Vector2(0.55, -L / 2 + 0.22), new THREE.Vector2(0.34, -L / 2 + 0.34)];
  const span = (L - 0.68) / notches.length, mids: number[] = [];
  notches.forEach((n, i) => {
    const y0 = -L / 2 + 0.34 + i * span;
    mids.push(y0 + span / 2);
    for (let k = 1; k <= 14; k++) {
      const t = k / 15, y = y0 + t * span;
      let r = 0.34;
      if (n.shape === 'bead') r = 0.32 + 0.42 * Math.pow(Math.sin(Math.PI * t), 0.8);
      if (n.shape === 'collar') r = t > 0.18 && t < 0.82 ? 0.72 : 0.32 + 0.4 * Math.min(1, Math.min(t, 1 - t) / 0.18);
      if (n.shape === 'cone') r = 0.32 + 0.44 * Math.min(1, t * 1.3) * (t < 0.85 ? 1 : (1 - t) / 0.15);
      if (n.shape === 'long') r = 0.46 + 0.06 * Math.sin(t * Math.PI * 6);
      pts.push(new THREE.Vector2(r, y));
    }
    pts.push(new THREE.Vector2(0.3, y0 + span));
  });
  pts.push(new THREE.Vector2(0.5, L / 2 - 0.2), new THREE.Vector2(0.5, L / 2), new THREE.Vector2(0.001, L / 2));
  return {pts, mids};
};

export type Piece = {
  key: string; notches: Notch[]; sweep: number; profile: number;   // sweep 0..1 of the turn; profile = opacity of the template line
  pos: V3; upright: number; scale: number; o?: number; color?: string; carved?: boolean;
};

const Solid: React.FC<{p: Piece}> = ({p}) => {
  const {pts} = useMemo(() => profilePts(p.notches), [p.notches]);
  const carvedPts = useMemo(() => withSeed('carve' + p.key, () => pts.map((v, i) => new THREE.Vector2(Math.max(0.001, v.x * (0.86 + Math.random() * 0.22)), v.y + (i % 3 === 0 ? (Math.random() - 0.5) * 0.06 : 0)))), [pts, p.key]);
  const sweep = Math.max(0, Math.min(1, p.sweep));
  const geo = useMemo(() => sweep > 0.002 ? new THREE.LatheGeometry(p.carved ? carvedPts : pts, p.carved ? 9 : 72, Math.PI / 2, Math.PI * 2 * sweep) : null, [sweep, pts, carvedPts, p.carved]);
  const seg = useMemo(() => { const a: THREE.Vector3[] = []; for (let i = 0; i < pts.length - 1; i++) a.push(new THREE.Vector3(pts[i].x, pts[i].y, 0.002), new THREE.Vector3(pts[i + 1].x, pts[i + 1].y, 0.002)); return new THREE.BufferGeometry().setFromPoints(a); }, [pts]);
  const rotZ = -Math.PI / 2 * (1 - p.upright);
  const o = p.o ?? 1;
  return (
    <group position={p.pos} rotation={[0, 0, rotZ]} scale={p.scale}>
      {geo ? <mesh geometry={geo} castShadow receiveShadow>
        <meshStandardMaterial color={p.color ?? (p.carved ? '#c98a4d' : C.violet)} metalness={p.carved ? 0.05 : 0.45} roughness={p.carved ? 0.85 : 0.28} flatShading={p.carved} side={THREE.DoubleSide} transparent={o < 1} opacity={o} />
      </mesh> : null}
      {p.profile > 0 ? <lineSegments geometry={seg}>
        <lineBasicMaterial color={C.teal} transparent opacity={p.profile} toneMapped={false} linewidth={2} />
      </lineSegments> : null}
      {p.profile > 0 ? <mesh position={[0.36, 0, -0.01]}>
        <planeGeometry args={[0.72, L]} />
        <meshBasicMaterial color={C.teal} transparent opacity={0.07 * p.profile} toneMapped={false} />
      </mesh> : null}
    </group>
  );
};

/** The lathe bed: rails, headstock and tailstock, and a spindle on the axis (y = 0, along x). */
const Bed: React.FC<{o: number}> = ({o}) => (
  <group>
    <mesh position={[0, -1.05, 0]} receiveShadow castShadow><boxGeometry args={[7.2, 0.28, 1.5]} /><meshStandardMaterial color="#3a3f48" metalness={0.6} roughness={0.45} transparent opacity={o} /></mesh>
    <mesh position={[0, -0.88, 0.45]}><boxGeometry args={[7.2, 0.08, 0.16]} /><meshStandardMaterial color="#8d949f" metalness={0.8} roughness={0.25} transparent opacity={o} /></mesh>
    <mesh position={[0, -0.88, -0.45]}><boxGeometry args={[7.2, 0.08, 0.16]} /><meshStandardMaterial color="#8d949f" metalness={0.8} roughness={0.25} transparent opacity={o} /></mesh>
    <mesh position={[-3.05, -0.25, 0]} castShadow><boxGeometry args={[0.9, 1.6, 1.3]} /><meshStandardMaterial color="#4a505b" metalness={0.5} roughness={0.4} transparent opacity={o} /></mesh>
    <mesh position={[-2.45, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.18, 0.18, 0.5, 24]} /><meshStandardMaterial color="#b7bdc6" metalness={0.85} roughness={0.2} transparent opacity={o} /></mesh>
    <mesh position={[2.95, -0.4, 0]} castShadow><boxGeometry args={[0.7, 1.2, 1.1]} /><meshStandardMaterial color="#4a505b" metalness={0.5} roughness={0.4} transparent opacity={o} /></mesh>
    <mesh position={[2.42, 0, 0]} rotation={[0, 0, -Math.PI / 2]}><coneGeometry args={[0.16, 0.42, 24]} /><meshStandardMaterial color="#b7bdc6" metalness={0.85} roughness={0.2} transparent opacity={o} /></mesh>
    {/* the rack at the back */}
    <mesh position={[0, -0.95, -2.1]} receiveShadow><boxGeometry args={[7.2, 0.12, 1.0]} /><meshStandardMaterial color="#2c3038" metalness={0.3} roughness={0.7} transparent opacity={o} /></mesh>
  </group>
);

export type LatheProps = {x: number; y: number; w: number; h: number; pieces: Piece[]; bed?: number; cam?: V3; look?: V3; fov?: number;
  labels?: {t: string; at: V3; dx?: number; dy?: number; c?: string; o?: number; s?: number; mono?: boolean}[]};
export const LATHE_CAM: V3 = [0.3, 2.4, 7.2];
export const LATHE_LOOK: V3 = [0.1, -0.35, -0.9];
/** The 3D lathe canvas, with HTML labels placed by projecting their 3D points. */
export const Lathe: React.FC<LatheProps> = ({x, y, w, h, pieces, bed = 1, cam = LATHE_CAM, look = LATHE_LOOK, fov = 35, labels = []}) => (
  <>
    <Stage x={x} y={y} w={w} h={h} p={cam} look={look} fov={fov}>
      <hemisphereLight args={['#e6ecff', '#22262e', 1.1]} />
      <directionalLight position={[3, 7, 6]} intensity={2.4} castShadow shadow-mapSize={[1024, 1024]} shadow-camera-left={-6} shadow-camera-right={6} shadow-camera-top={6} shadow-camera-bottom={-6} />
      <directionalLight position={[-6, 2, -3]} intensity={0.9} color="#9fb8ff" />
      {bed > 0 ? <Bed o={bed} /> : null}
      {pieces.map(p => <Solid key={p.key} p={p} />)}
    </Stage>
    {labels.map((l, i) => {
      if ((l.o ?? 1) <= 0) return null;
      const [px, py] = project(l.at, cam, look, fov, w, h);
      return <div key={i} style={{position: 'absolute', left: x + px + (l.dx ?? 0), top: y + py + (l.dy ?? 0), transform: 'translate(-50%, -50%)', opacity: l.o ?? 1, fontFamily: l.mono ? MONO : FONT, fontSize: l.s ?? 24, fontWeight: 700, color: l.c ?? C.teal, whiteSpace: 'nowrap', background: rgba(C.bg, 0.72), padding: '2px 10px', borderRadius: 8}}>{l.t}</div>;
    })}
  </>
);
/** Where a notch's label sits for a piece lying on the lathe (axis along x): under the profile. */
export const notchAt = (p: Piece, i: number): V3 => {
  const {mids} = profilePts(p.notches);
  return [p.pos[0] + mids[i] * p.scale, p.pos[1] - 1.0 * p.scale, p.pos[2]];
};
