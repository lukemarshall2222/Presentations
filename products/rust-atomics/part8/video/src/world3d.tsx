// three.js pieces of the monastery: a candle with a real flame and halo, an orthographic stage in pixel units
// (so 3D candles can stand in SVG cells), and canvas textures for stone and chalk.
import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import * as THREE from 'three';
import {drawTexture} from './lib3d';
import {M} from './world';
import {rnd} from './kit';

let HALO: THREE.CanvasTexture | null = null;
/** A soft radial glow, drawn once per tab. */
export const haloTex = () => HALO ?? (HALO = drawTexture(256, 256, g => {
  const r = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  r.addColorStop(0, 'rgba(255,214,150,0.95)'); r.addColorStop(0.25, 'rgba(255,180,94,0.42)'); r.addColorStop(0.6, 'rgba(255,160,80,0.1)'); r.addColorStop(1, 'rgba(255,150,70,0)');
  g.fillStyle = r; g.fillRect(0, 0, 256, 256);
}));
/** A stone texture: ashlar courses, seeded. */
export const stoneTex = (seed: string, w = 1024, h = 512, row = 48) => drawTexture(w, h, g => {
  g.fillStyle = M.mortar; g.fillRect(0, 0, w, h);
  for (let r = 0, y = 0; y < h; r++, y += row) {
    let x = -rnd(seed + 'o' + r) * 80;
    for (let k = 0; x < w; k++) {
      const bw = 90 + rnd(seed + r + 'b' + k) * 110, l = Math.round((rnd(seed + r + 'l' + k) - 0.5) * 16);
      g.fillStyle = `rgb(${43 + l},${45 + l},${53 + l})`; g.fillRect(x + 2, y + 2, bw - 4, row - 4); x += bw;
    }
  }
});

/** An orthographic stage in pixel units: px(x, y) turns a frame pixel into a world point (z toward the viewer). */
export const OrthoStage: React.FC<{children?: React.ReactNode; w?: number; h?: number; style?: React.CSSProperties}> = ({children, w = 1920, h = 1080, style}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, ...style}}>
    <ThreeCanvas width={w} height={h} orthographic camera={{zoom: 1, position: [0, 0, 1000], near: 1, far: 4000}} gl={{alpha: true, antialias: true}}>
      {children}
    </ThreeCanvas>
  </div>
);
export const px = (x: number, y: number, z = 0): [number, number, number] => [x - 960, 540 - y, z];

/** A 3D candle. Units are whatever the stage uses; `r` is the wax radius, `h` its height (base at `pos`).
    lit 0..1; `band` marks a ring band on the wax (from height a to b, colour c); `drips` are wax runs (0..1 each). */
export const Candle3D: React.FC<{pos: [number, number, number]; h: number; r: number; wax?: string; lit?: number; f?: number; seed?: number; flame?: string;
  band?: {a: number; b: number; c: string; o?: number}[]; drips?: number[]; light?: number; halo?: number; tilt?: number}> =
  ({pos, h, r, wax = '#f3efe6', lit = 1, f = 0, seed = 0, flame = M.flame, band = [], drips = [], light = 1, halo = 1, tilt = 0}) => {
    const tex = useMemo(() => haloTex(), []);
    const fl = 1 + 0.07 * Math.sin(f * 0.9 + seed * 2.1) + 0.04 * Math.sin(f * 2.3 + seed);
    const sway = 0.06 * Math.sin(f * 0.6 + seed * 1.3);
    const fh = r * 2.3 * lit * fl;
    return <group position={pos} rotation={[0, 0, tilt]}>
      <mesh position={[0, h / 2, 0]}><cylinderGeometry args={[r, r * 1.04, h, 40]} /><meshStandardMaterial color={wax} roughness={0.5} emissive={wax} emissiveIntensity={0.03} /></mesh>
      <mesh position={[0, h + r * 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[r * 0.96, 32]} /><meshStandardMaterial color={wax} roughness={0.4} /></mesh>
      {band.map((b, i) => <mesh key={i} position={[0, (b.a + b.b) / 2, 0]}><cylinderGeometry args={[r * 1.12, r * 1.12, Math.max(r * 0.03, b.b - b.a), 40, 1, true]} /><meshBasicMaterial color={b.c} transparent opacity={b.o ?? 0.55} side={THREE.DoubleSide} toneMapped={false} /></mesh>)}
      {drips.map((d, i) => d > 0 ? <mesh key={'d' + i} position={[Math.cos(i * 2.4 + seed) * r * 0.98, h - d * h * 0.55, Math.sin(i * 2.4 + seed) * r * 0.98]}><capsuleGeometry args={[r * 0.14, r * 0.5 * d + 0.01, 6, 10]} /><meshStandardMaterial color={wax} roughness={0.4} /></mesh> : null)}
      <mesh position={[0, h + r * 0.28, 0]}><cylinderGeometry args={[r * 0.05, r * 0.05, r * 0.5, 8]} /><meshStandardMaterial color="#2a2420" /></mesh>
      {lit > 0 ? <group position={[sway * r, h + r * 0.5, 0]}>
        <mesh position={[0, fh * 0.35, 0]} scale={[1, fl, 1]}><sphereGeometry args={[r * 0.42 * Math.max(0.4, lit), 20, 16]} /><meshBasicMaterial color="#fff4d6" toneMapped={false} /></mesh>
        <mesh position={[0, fh * 0.62, 0]}><coneGeometry args={[r * 0.4 * Math.max(0.4, lit), fh * 0.9, 20]} /><meshBasicMaterial color={flame} toneMapped={false} transparent opacity={0.92} /></mesh>
        {halo > 0 ? <sprite position={[0, fh * 0.45, r]} scale={[r * 16 * lit * halo, r * 16 * lit * halo, 1]}><spriteMaterial map={tex} transparent depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} opacity={0.85 * lit} /></sprite> : null}
        {light > 0 ? <pointLight position={[0, fh * 0.5, r * 2]} intensity={light * lit} color="#ffc27a" distance={0} decay={0} /> : null}
      </group> : null}
    </group>;
  };
export {THREE};
