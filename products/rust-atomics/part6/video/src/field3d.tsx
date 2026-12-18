// The kite field in 3D (S0-1, S4-6, S5-2, S5-9, S6-2): same proportions and colours as the flat field in world.tsx.
import React, {useMemo} from 'react';
import {Line} from '@react-three/drei';
import {THREE, type V3} from './lib3d';
import {F} from './world';

/** Grass, sky colour and a far haze. */
export const Ground3D: React.FC<{dusk?: number; size?: number}> = ({dusk = 0, size = 90}) => {
  const g = useMemo(() => new THREE.Color(F.grass).lerp(new THREE.Color('#121c12'), dusk), [dusk]);
  return <>
    <color attach="background" args={[new THREE.Color(F.sky).lerp(new THREE.Color('#0a0f17'), dusk).getStyle()]} />
    <fog attach="fog" args={[new THREE.Color(F.horizon).lerp(new THREE.Color('#151b27'), dusk).getStyle(), 22, 70]} />
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[size, size]} /><meshStandardMaterial color={g} roughness={0.95} /></mesh>
  </>;
};

/** The ground stake with its brass ring; the ring's centre is at y = 1.32 above (x, z). */
export const RING_Y = 1.32;
export const Stake3D: React.FC<{p?: V3; lift?: number; ringScale?: number}> = ({p = [0, 0, 0], lift = 0, ringScale = 1}) => (
  <group position={[p[0], p[1] + lift, p[2]]}>
    <mesh position={[0, 0.55, 0]} castShadow><cylinderGeometry args={[0.07, 0.05, 1.2, 12]} /><meshStandardMaterial color={F.wood} roughness={0.7} /></mesh>
    <mesh position={[0, 1.18, 0]} castShadow><cylinderGeometry args={[0.1, 0.1, 0.08, 16]} /><meshStandardMaterial color={F.woodL} roughness={0.6} /></mesh>
    <mesh position={[0, RING_Y, 0]} scale={ringScale} castShadow><torusGeometry args={[0.11, 0.026, 12, 32]} /><meshStandardMaterial color={F.brass} metalness={0.8} roughness={0.3} /></mesh>
  </group>
);

/** The kite: a diamond sail with two spars. (p) is its bridle point; it faces +z. */
export const Kite3D: React.FC<{p: V3; s?: number; rot?: [number, number, number]; o?: number}> = ({p, s = 1, rot = [0, 0, 0], o = 1}) => {
  const shape = useMemo(() => {
    const sh = new THREE.Shape(); sh.moveTo(0, 1.2); sh.lineTo(0.86, 0.3); sh.lineTo(0, -1.5); sh.lineTo(-0.86, 0.3); sh.closePath(); return sh;
  }, []);
  return (
    <group position={p} rotation={rot} scale={s}>
      <mesh castShadow><shapeGeometry args={[shape]} /><meshStandardMaterial color={F.kite} side={THREE.DoubleSide} roughness={0.6} transparent opacity={o} /></mesh>
      <mesh position={[0, -0.15, 0.02]}><boxGeometry args={[0.035, 2.7, 0.035]} /><meshStandardMaterial color={F.spar} /></mesh>
      <mesh position={[0, 0.3, 0.02]}><boxGeometry args={[1.72, 0.035, 0.035]} /><meshStandardMaterial color={F.spar} /></mesh>
    </group>
  );
};

/** A flyer: legs, body in the thread's colour, head; the raised hand is at hand3(p). */
export const hand3 = (p: V3): V3 => [p[0] + 0.22, p[1] + 1.75, p[2]];
export const Flyer3D: React.FC<{p: V3; c: string; s?: number; lit?: number}> = ({p, c, s = 1, lit = 0}) => (
  <group position={p} scale={s}>
    <mesh position={[0, 0.42, 0]} castShadow><cylinderGeometry args={[0.13, 0.11, 0.84, 10]} /><meshStandardMaterial color="#2b2f3a" /></mesh>
    <mesh position={[0, 1.08, 0]} castShadow><capsuleGeometry args={[0.2, 0.5, 6, 12]} /><meshStandardMaterial color={c} emissive={c} emissiveIntensity={lit} /></mesh>
    <mesh position={[0, 1.6, 0]} castShadow><sphereGeometry args={[0.15, 16, 12]} /><meshStandardMaterial color={F.skin} emissive={F.skin} emissiveIntensity={lit * 0.6} /></mesh>
    <mesh position={[0.15, 1.45, 0]} rotation={[0, 0, -0.45]} castShadow><cylinderGeometry args={[0.045, 0.045, 0.5, 8]} /><meshStandardMaterial color={c} /></mesh>
  </group>
);

/** A kite line: hand → ring → bridle, sagging a little on each run. */
export const Line3D: React.FC<{pts: V3[]; c?: string; w?: number; o?: number}> = ({pts, c = F.line, w = 2, o = 1}) => {
  const all = useMemo(() => {
    const out: V3[] = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      for (let k = 0; k < 8; k++) { const t = k / 8; out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - Math.sin(Math.PI * t) * 0.12, a[2] + (b[2] - a[2]) * t]); }
    }
    out.push(pts[pts.length - 1]); return out;
  }, [JSON.stringify(pts)]);
  return <Line points={all} color={c} lineWidth={w} transparent opacity={o} />;
};
