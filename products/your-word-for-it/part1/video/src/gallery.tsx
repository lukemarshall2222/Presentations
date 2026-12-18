// 3D helpers, adapted from js-animation-gallery/src/lib.tsx for this kit: the frame comes from useS() (so storyboard
// tiles pin the right moment), canvases can be any size, and bakes are shared per key within a browser tab.
import React, {useEffect, useLayoutEffect, useState} from 'react';
import {continueRender, delayRender, random} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {loadFont as loadFigtree} from '@remotion/google-fonts/Figtree';
import {loadFont as loadMono} from '@remotion/google-fonts/JetBrainsMono';
import {useS, C, FONT, MONO} from './kit';

export type V3 = [number, number, number];
/** Moves the canvas camera; call with frame-computed values. */
export const Cam: React.FC<{p: V3; look?: V3; fov?: number}> = ({p, look = [0, 0, 0], fov = 40}) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  useLayoutEffect(() => { camera.position.set(...p); camera.fov = fov; camera.lookAt(...look); camera.updateProjectionMatrix(); camera.updateMatrixWorld(); });
  return null;
};
/** Where a 3D point lands, in px of a w×h canvas, so labels can be sharp HTML above it. */
export const project = (pt: V3, p: V3, look: V3, fov: number, w: number, h: number): [number, number] => {
  const c = new THREE.PerspectiveCamera(fov, w / h, 0.1, 1000); c.position.set(...p); c.lookAt(...look); c.updateMatrixWorld(); c.updateProjectionMatrix();
  const v = new THREE.Vector3(...pt).project(c); return [(v.x * 0.5 + 0.5) * w, (-v.y * 0.5 + 0.5) * h];
};
/** A 3D canvas placed at (x, y) on the frame, with a camera, a soft sky light and one shadow-casting light. */
export const Stage3D: React.FC<{x?: number; y?: number; w: number; h: number; p: V3; look?: V3; fov?: number; shadows?: boolean; lights?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> = ({x = 0, y = 0, w, h, p, look = [0, 0, 0], fov = 40, shadows = true, lights = true, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, ...style}}>
    <ThreeCanvas width={w} height={h} shadows={shadows} camera={{position: p, fov, near: 0.1, far: 1000}} gl={{antialias: true, alpha: true}}>
      <Cam p={p} look={look} fov={fov} />
      {lights && <><hemisphereLight args={['#dfe8ff', '#20242e', 0.9]} /><directionalLight position={[8, 14, 10]} intensity={2.6} castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-14} shadow-camera-right={14} shadow-camera-top={14} shadow-camera-bottom={-14} shadow-bias={-0.0005} /></>}
      {children}
    </ThreeCanvas>
  </div>
);
/** Redraws a few times after each frame; required with EffectComposer (none is used here, kept for safety). */
export const Settle: React.FC<{draws?: number}> = ({draws = 4}) => {
  const advance = useThree((s) => s.advance), f = useS().f;
  useEffect(() => { const h = delayRender('settle'); let n = 0, id = 0; const go = () => { advance(performance.now()); if (++n < draws) id = requestAnimationFrame(go); else continueRender(h); }; id = requestAnimationFrame(go); return () => { cancelAnimationFrame(id); continueRender(h); }; }, [f]);
  return null;
};
const BAKES = new Map<string, Promise<unknown>>();
const DONE = new Map<string, unknown>();
/** Runs an async bake once per key per browser tab (shared by every tile that shows the scene) and holds the render until it is done. */
export const useBaked = <T,>(key: string, make: () => Promise<T>): T | null => {
  const [v, set] = useState<T | null>(() => (DONE.has(key) ? (DONE.get(key) as T) : null));
  const [h] = useState(() => (DONE.has(key) ? null : delayRender('bake ' + key, {timeoutInMilliseconds: 120000})));
  useEffect(() => {
    if (v) return;
    if (!BAKES.has(key)) BAKES.set(key, make().then((r) => { DONE.set(key, r); return r; }));
    (BAKES.get(key) as Promise<T>).then((r) => set(() => r));
  }, []);
  useEffect(() => { if (v && h !== null) continueRender(h); }, [v]);
  return v;
};
/** Replaces Math.random while fn runs, for libraries that call it and take no seed. */
export const withSeed = <T,>(seed: string, fn: () => T): T => { const old = Math.random; let i = 0; Math.random = () => random(seed + i++); try { return fn(); } finally { Math.random = old; } };
/** Waits for the kit's web fonts, so canvas textures don't fall back to a serif or a synthesized bold.
 *  The font loader adds each face to document.fonts only once it has loaded, so document.fonts.load alone can resolve
 *  early. Asking for the kit's fonts again (same options) returns the loader's own promises, so this waits for every
 *  face first, then loads each face used on canvas. (After part4's useFontsReady.) */
export const fontsReady = async () => {
  await Promise.all([loadMono('normal', {weights: ['400', '500', '700'], subsets: ['latin', 'latin-ext', 'greek']}).waitUntilDone(),
    loadFigtree('normal', {weights: ['400', '500', '600', '700', '800'], subsets: ['latin']}).waitUntilDone()]);
  await Promise.all([document.fonts.load(`800 64px ${FONT}`), document.fonts.load(`700 64px ${FONT}`), document.fonts.load(`700 64px ${MONO}`), document.fonts.load(`500 64px ${MONO}`), document.fonts.load(`400 64px ${MONO}`)]);
  await document.fonts.ready;
};
/** A canvas texture with centred lines of text. */
export const labelTexture = (draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, w = 256, h = 256) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  // willReadFrequently keeps the canvas on the CPU: a GPU canvas rasterizes text differently from one page load to the next.
  const g = c.getContext('2d', {willReadFrequently: true})!; draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
};
export {THREE, C};
