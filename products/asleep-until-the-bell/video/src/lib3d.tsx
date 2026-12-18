// 3D and physics helpers, adapted from js-animation-gallery/src/lib.tsx. Every frame is a pure function of the
// kit's frame (useS().f), never of useCurrentFrame(), so storyboard boards that pin a frame draw the right one.
import React, {useEffect, useLayoutEffect, useState} from 'react';
import {continueRender, delayRender, random} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import Matter from 'matter-js';
import {C, FONT, MONO, HAND, useS, fontsReady} from './kit';

export type V3 = [number, number, number];
const W = 1920, H = 1080;
/** Moves the default camera; call with frame-computed values. */
export const Cam: React.FC<{p: V3; look?: V3; fov?: number}> = ({p, look = [0, 0, 0], fov = 40}) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  useLayoutEffect(() => { camera.position.set(...p); camera.fov = fov; camera.lookAt(...look); camera.updateProjectionMatrix(); camera.updateMatrixWorld(); });
  return null;
};
/** Where a 3D point lands on screen, so labels can be ordinary HTML above the canvas. */
export const project = (pt: V3, p: V3, look: V3 = [0, 0, 0], fov = 40, w = W, h = H): [number, number] => {
  const c = new THREE.PerspectiveCamera(fov, w / h, 0.1, 1000); c.position.set(...p); c.lookAt(...look); c.updateMatrixWorld(); c.updateProjectionMatrix();
  const v = new THREE.Vector3(...pt).project(c); return [(v.x * 0.5 + 0.5) * w, (-v.y * 0.5 + 0.5) * h];
};
/** A 3D stage with a warm desk-lamp key light and a cool fill. */
export const Stage3D: React.FC<{p: V3; look?: V3; fov?: number; shadows?: boolean; lights?: boolean; children?: React.ReactNode; gl?: any; w?: number; h?: number; style?: React.CSSProperties}> = ({p, look, fov, shadows = true, lights = true, children, gl, w = W, h = H, style}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, ...style}}>
    <ThreeCanvas width={w} height={h} shadows={shadows} gl={gl} camera={{position: p, fov: fov ?? 40, near: 0.1, far: 1000}}>
      <Cam p={p} look={look} fov={fov} />
      {lights && <><hemisphereLight args={['#fff1dc', '#2a201a', 0.9]} /><directionalLight position={[6, 14, 9]} intensity={2.6} color="#ffe2b8" castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-14} shadow-camera-right={14} shadow-camera-top={14} shadow-camera-bottom={-14} shadow-bias={-0.0005} /></>}
      {children}
    </ThreeCanvas>
  </div>);
/** The desk top in 3D. */
export const Desk: React.FC<{y?: number; s?: number; c?: string}> = ({y = 0, s = 80, c = '#3a2e27'}) => <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, y, 0]} receiveShadow><planeGeometry args={[s, s]} /><meshStandardMaterial color={c} roughness={0.85} /></mesh>;
/** Redraws a post-processed or texture-heavy canvas until it has settled, so no browser tab starts blank. */
export const Settle: React.FC<{draws?: number}> = ({draws = 4}) => {
  const advance = useThree((s) => s.advance), f = useS().f;
  useEffect(() => { const h = delayRender('settle'); let n = 0, id = 0; const go = () => { advance(performance.now()); if (++n < draws) id = requestAnimationFrame(go); else continueRender(h); }; id = requestAnimationFrame(go); return () => { cancelAnimationFrame(id); continueRender(h); }; }, [f]);
  return null;
};
/** Runs an async bake once per browser tab and holds the render until it is done. */
export const useBaked = <T,>(make: () => Promise<T>, deps: any[] = []): T | null => {
  const [v, set] = useState<T | null>(null); const [h] = useState(() => delayRender('bake', {timeoutInMilliseconds: 110000}));
  useEffect(() => { make().then((r) => set(() => r)); }, deps);
  useEffect(() => { if (v) continueRender(h); }, [v]);
  return v;
};
const ONCE = new Map<string, Promise<any>>();
/** Shares one async bake between every tile of a tab: Rapier crashes if two worlds are baked at once. */
export const once = <T,>(key: string, make: () => Promise<T>): Promise<T> => { if (!ONCE.has(key)) ONCE.set(key, make()); return ONCE.get(key)!; };
/** Replaces Math.random while fn runs, for libraries that call it and take no seed. */
export const withSeed = <T,>(seed: string, fn: () => T): T => { const old = Math.random; let i = 0; Math.random = () => random(seed + i++); try { return fn(); } finally { Math.random = old; } };
/** A canvas texture with lines of text: font 'mono' | 'hand' | 'sans'. */
/** True once the web fonts are loaded; holds the render until then. Put it in the deps of any canvas texture that draws text. */
export const useFontsReady = () => {
  const [ready, setReady] = useState(false);
  useLayoutEffect(() => { const h = delayRender('fonts'); fontsReady.then(() => { setReady(true); continueRender(h); }); }, []);
  return ready;
};
export const textTexture = (lines: string[], o: {color?: string; bg?: string; size?: number; font?: 'mono' | 'hand' | 'sans'; w?: number; h?: number; x?: number; y0?: number; lh?: number; weight?: number; align?: CanvasTextAlign} = {}) => {
  const {color = C.text, bg = C.panel, size = 64, font = 'mono', w = 1024, h = 640, x = 60, y0 = 110, lh = 1.45, weight = 600, align = 'left'} = o;
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d')!;
  if (bg !== 'none') { g.fillStyle = bg; g.fillRect(0, 0, w, h); }
  g.font = `${weight} ${size}px ${font === 'mono' ? MONO : font === 'hand' ? HAND : FONT}`; g.fillStyle = color; g.textBaseline = 'middle'; g.textAlign = align;
  lines.forEach((l, i) => g.fillText(l, x, y0 + i * size * lh));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
};
/** Draws on a canvas and returns it as a texture. */
export const drawTexture = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')!);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
};

export type Snap = {x: number; y: number; a: number}[];
/** Matter.js: runs a simulation once for `frames` video frames (STEPS fixed steps each) and keeps one snapshot per frame. */
export const bakeMatter = (frames: number, build: (e: Matter.Engine) => {track: Matter.Body[]; each?: (k: number) => void}, steps = 4) => {
  (Matter.Common as any)._seed = 0; (Matter.Common as any)._nextId = 0;   // ids order the collision pairs: reset them so a bake never depends on what ran before
  const e = Matter.Engine.create({positionIterations: 10, velocityIterations: 8}); const b = build(e), S: Snap[] = [];
  for (let k = 0; k < frames; k++) { b.each?.(k); S.push(b.track.map((o) => ({x: o.position.x, y: o.position.y, a: o.angle}))); for (let j = 0; j < steps; j++) Matter.Engine.update(e, 1000 / 30 / steps); }
  return S;
};
/** The snapshot for a frame counted from a start cue; holds the first before it and the last after the bake. */
export const snapAt = <T,>(S: T[], k: number) => S[Math.max(0, Math.min(S.length - 1, Math.floor(k)))];
export {THREE, Matter};
