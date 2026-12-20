// The morph-target numeral (S0403, called back small in S0601): one gold tube mesh whose morph targets are the shapes of
// 0, 1, 2 and 3. Every target is a TubeGeometry with the same segment counts, so they share a vertex count and blend.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {Stage} from './gallery';

type P2 = [number, number];
// centre lines of each digit (height 2, width about 1.2), one continuous stroke each; REST is a short dash
const REST: P2[] = [[-0.5, 0], [-0.25, 0.02], [0, 0], [0.25, -0.02], [0.5, 0]];
const ell = (n: number, a0: number, a1: number, rx: number, ry: number, cx = 0, cy = 0): P2[] => Array.from({length: n}, (_, i) => { const a = a0 + (a1 - a0) * (i / (n - 1)); return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; });
const D0: P2[] = ell(25, Math.PI / 2, Math.PI / 2 + Math.PI * 2.04, 0.62, 1.0);
const D1: P2[] = [[-0.42, 0.62], [-0.12, 0.84], [0.1, 1.0], [0.1, 0.4], [0.1, -0.3], [0.1, -1.0], [-0.2, -1.0], [-0.42, -1.0], [0.05, -1.0], [0.6, -1.0]];
const D2: P2[] = [...ell(9, Math.PI * 0.95, Math.PI * -0.15, 0.6, 0.55, 0, 0.42), [0.18, -0.25], [-0.62, -1.0], [0, -1.0], [0.64, -1.0]];
const D3: P2[] = [...ell(8, Math.PI * 0.85, Math.PI * -0.45, 0.55, 0.5, 0, 0.5), [0.05, 0.02], [-0.1, 0.02], ...ell(9, Math.PI * 0.5, Math.PI * -0.85, 0.6, 0.52, 0, -0.48).slice(1)];
const SEG = 220, RAD = 18, R = 0.17;
const tube = (pts: P2[]) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal', 0.5), SEG, R, RAD, false);

const useNumeralGeometry = () => useMemo(() => {
  const base = tube(REST);
  const targets = [D0, D1, D2, D3].map(tube);
  base.morphAttributes.position = targets.map(t => t.getAttribute('position'));
  base.morphAttributes.normal = targets.map(t => t.getAttribute('normal'));
  return base;
}, []);

const Mesh: React.FC<{w: number[]; rotY: number; dx: number; scale: number}> = ({w, rotY, dx, scale}) => {
  const geo = useNumeralGeometry();
  return (
    <group rotation={[0.08, rotY, 0]} position={[dx, 0, 0]} scale={scale}>
      <mesh geometry={geo} morphTargetInfluences={w}>
        <meshStandardMaterial color="#ffbf5e" metalness={0.55} roughness={0.28} emissive="#5a3a08" emissiveIntensity={0.35} />
      </mesh>
    </group>
  );
};

/** w: influences of the 0, 1, 2, 3 targets (0..1 each). */
export const Numeral: React.FC<{x: number; y: number; w: number; h: number; inf: number[]; rotY?: number; dx?: number; scale?: number}> = ({x, y, w, h, inf, rotY = -0.35, dx = 0, scale = 1}) => (
  <Stage x={x} y={y} w={w} h={h} p={[0, 0, 6.2]} fov={40}>
    <ambientLight intensity={0.55} />
    <directionalLight position={[3, 4, 5]} intensity={2.4} color="#fff4e0" />
    <directionalLight position={[-4, -1, 2]} intensity={0.9} color="#9fc6ff" />
    <pointLight position={[0, 0, 3]} intensity={6} distance={10} color="#ffd9a0" />
    <Mesh w={inf} rotY={rotY} dx={dx} scale={scale} />
  </Stage>
);
