// Helpers copied from js-animation-gallery/src/lib.tsx, adapted to this project:
// every frame number comes from the scene's useS() outside the canvas and is passed in as a prop
// (our scene and frame contexts do not reach inside a <ThreeCanvas>), and canvases can be any size.
import React, {useEffect, useLayoutEffect, useState} from 'react';
import {continueRender, delayRender, random} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {loadFont as loadFigtree} from '@remotion/google-fonts/Figtree';
import {loadFont as loadMono} from '@remotion/google-fonts/JetBrainsMono';
import {MONO, FONT} from './kit';

export type V3 = [number, number, number];

/** Moves the default camera; call with frame-computed values. */
export const Cam: React.FC<{p: V3; look?: V3; fov?: number}> = ({p, look = [0, 0, 0], fov = 40}) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  useLayoutEffect(() => { camera.position.set(...p); camera.fov = fov; camera.lookAt(...look); camera.updateProjectionMatrix(); camera.updateMatrixWorld(); });
  return null;
};

/** Where a 3D point lands in a w×h canvas (pixels from its top-left), and whether it is in front of the camera. */
export const project = (pt: V3, p: V3, look: V3, fov: number, w: number, h: number): [number, number, boolean] => {
  const c = new THREE.PerspectiveCamera(fov, w / h, 0.1, 1000); c.position.set(...p); c.lookAt(...look); c.updateMatrixWorld(); c.updateProjectionMatrix();
  const v = new THREE.Vector3(...pt).project(c);
  return [(v.x * 0.5 + 0.5) * w, (-v.y * 0.5 + 0.5) * h, v.z < 1];
};

/** A 3D canvas of any size, with a camera set from props. */
export const Stage3D: React.FC<{w: number; h: number; p: V3; look?: V3; fov?: number; shadows?: boolean; children?: React.ReactNode; gl?: any; style?: React.CSSProperties}> = ({w, h, p, look, fov, shadows = false, children, gl, style}) => (
  <ThreeCanvas width={w} height={h} shadows={shadows} gl={gl} style={style} camera={{position: p, fov: fov ?? 40, near: 0.1, far: 1000}}>
    <Cam p={p} look={look} fov={fov} />
    {children}
  </ThreeCanvas>
);

/** Put inside a canvas that uses post-processing or changes after mounting: redraws a few times for frame f. */
export const Settle: React.FC<{f: number; draws?: number}> = ({f, draws = 4}) => {
  const advance = useThree((s) => s.advance);
  useEffect(() => { const h = delayRender('settle'); let n = 0, id = 0; const go = () => { advance(performance.now()); if (++n < draws) id = requestAnimationFrame(go); else continueRender(h); }; id = requestAnimationFrame(go); return () => { cancelAnimationFrame(id); continueRender(h); }; }, [f]);
  return null;
};

/** Runs an async bake once per browser tab and holds the render until it is done. */
const bakes = new Map<string, Promise<unknown>>();
export const useBaked = <T,>(make: () => Promise<T>, key?: string): T | null => {
  const [v, set] = useState<T | null>(null); const [h] = useState(() => delayRender('bake', {timeoutInMilliseconds: 180000}));
  // one bake per key per browser tab: every instance (e.g. several tiles of one scene) shares it
  useEffect(() => { const p = key === undefined ? make() : (bakes.get(key) ?? (bakes.set(key, make()), bakes.get(key)!)) as Promise<T>; p.then((r) => set(() => r)); }, []);
  useEffect(() => { if (v) continueRender(h); }, [v]);
  return v;
};

/** Replaces Math.random while fn runs, for libraries that call it and take no seed. */
export const withSeed = <T,>(seed: string, fn: () => T): T => { const old = Math.random; let i = 0; Math.random = () => random(seed + i++); try { return fn(); } finally { Math.random = old; } };

/** Resolves once every face of the kit's fonts has loaded; await it in a bake before drawing text on a canvas.
 *  The font loader adds each face to document.fonts only when it has loaded, so document.fonts.load alone can resolve
 *  early and canvas text then comes out in a fallback or synthesized bold, differently per tab. Asking for the kit's
 *  fonts again with the same options returns the loader's own promises (no new requests). (After part 4's useFontsReady.) */
export const fontsReady = () =>
  Promise.all([loadMono('normal', {weights: ['400', '500', '700'], subsets: ['latin', 'latin-ext', 'greek']}).waitUntilDone(),
    loadFigtree('normal', {weights: ['400', '500', '600', '700', '800'], subsets: ['latin']}).waitUntilDone()])
    .then(() => Promise.all([document.fonts.load(`700 64px ${MONO}`), document.fonts.load(`500 64px ${MONO}`), document.fonts.load(`800 64px ${FONT}`), document.fonts.load(`700 64px ${FONT}`)]))
    .then(() => document.fonts.ready).then(() => undefined);
/** A 2D context for canvas-texture text. willReadFrequently keeps the canvas on the CPU: a GPU canvas rasterizes text
 *  differently from one page load to the next. */
export const ctx2d = (c: HTMLCanvasElement) => c.getContext('2d', {willReadFrequently: true})!;

/** Text drawn on a canvas, for a texture. Draw only after await fontsReady(). */
export const textTexture = (lines: string[], color: string, bg: string, size = 64, w = 1024, h = 640, font = 'JetBrains Mono, Menlo, monospace') => {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = ctx2d(c);
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.font = `700 ${size}px ${font}`; g.fillStyle = color; g.textBaseline = 'middle'; g.textAlign = 'center';
  lines.forEach((l, i) => g.fillText(l, w / 2, h / 2 + (i - (lines.length - 1) / 2) * size * 1.3));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
};

export {THREE};
