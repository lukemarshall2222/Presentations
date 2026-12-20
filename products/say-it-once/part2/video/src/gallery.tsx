// 3D and physics helpers, copied from js-animation-gallery/src/lib.tsx (via products/your-word-for-it part 4 and
// every-let-is-a-pattern part 2) and changed to read the frame through the kit's useS(). useBaked runs a bake once per
// browser tab (cached by key) and holds the render until it is done.
import React, {useEffect, useLayoutEffect, useState} from 'react';
import {continueRender, delayRender, random} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {loadFont as loadFigtree} from '@remotion/google-fonts/Figtree';
import {loadFont as loadMono} from '@remotion/google-fonts/JetBrainsMono';
import {useS, MONO, FONT} from './kit';

export type V3 = [number, number, number];

/** Moves the default camera; call with frame-computed values. */
export const Cam: React.FC<{p: V3; look?: V3; fov?: number}> = ({p, look = [0, 0, 0], fov = 40}) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  useLayoutEffect(() => { camera.position.set(...p); camera.fov = fov; camera.lookAt(...look); camera.updateProjectionMatrix(); camera.updateMatrixWorld(); });
  return null;
};
/** Where a 3D point lands on a canvas of w x h (pixels, from the canvas's top left), so labels can be ordinary HTML. */
export const project = (pt: V3, p: V3, look: V3, fov: number, w: number, h: number): [number, number] => {
  const c = new THREE.PerspectiveCamera(fov, w / h, 0.1, 1000); c.position.set(...p); c.lookAt(...look); c.updateMatrixWorld(); c.updateProjectionMatrix();
  const v = new THREE.Vector3(...pt).project(c); return [(v.x * 0.5 + 0.5) * w, (-v.y * 0.5 + 0.5) * h];
};
/** A 3D canvas placed at (x, y), w x h, transparent unless bg is given. */
export const Stage: React.FC<{x: number; y: number; w: number; h: number; p: V3; look?: V3; fov?: number; shadows?: boolean; children?: React.ReactNode; gl?: any; style?: React.CSSProperties}> =
  ({x, y, w, h, p, look, fov = 40, shadows = true, children, gl, style}) => (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, ...style}}>
      <ThreeCanvas width={w} height={h} shadows={shadows} gl={{alpha: true, antialias: true, ...gl}} camera={{position: p, fov, near: 0.1, far: 1000}}>
        <Cam p={p} look={look} fov={fov} />
        {children}
      </ThreeCanvas>
    </div>
  );
/** Redraws a few times after each frame change, so portals and render targets are ready (the gallery's Settle, on useS). */
export const Settle: React.FC<{draws?: number}> = ({draws = 4}) => {
  const advance = useThree((s) => s.advance), S = useS();
  useEffect(() => { const h = delayRender('settle'); let n = 0, id = 0; const go = () => { advance(performance.now()); if (++n < draws) id = requestAnimationFrame(go); else continueRender(h); }; id = requestAnimationFrame(go); return () => { cancelAnimationFrame(id); continueRender(h); }; }, [S.f]);
  return null;
};
const cache = new Map<string, {p: Promise<unknown>; v?: unknown}>();
/** Runs make() once per tab for this key; returns its result, or null while it runs (the render waits). */
export const useBaked = <T,>(key: string, make: () => Promise<T>): T | null => {
  const hit = cache.get(key);
  const [v, set] = useState<T | null>(hit && 'v' in hit ? (hit.v as T) : null);
  const [h] = useState(() => (v ? null : delayRender('bake ' + key, {timeoutInMilliseconds: 120000})));
  useEffect(() => {
    if (v) { if (h !== null) continueRender(h); return; }
    let e = cache.get(key);
    if (!e) { const p = make(); e = {p}; cache.set(key, e); p.then(r => { e!.v = r; }); }
    e.p.then(r => set(() => r as T));
  }, [v]);
  return v;
};
/** Replaces Math.random while fn runs, for libraries that call it and take no seed. */
export const withSeed = <T,>(seed: string, fn: () => T): T => { const old = Math.random; let i = 0; Math.random = () => random(seed + i++); try { return fn(); } finally { Math.random = old; } };

/** True once the video's fonts are loaded; holds the render until then. Mount canvases with canvas-texture text only after it. */
export const useFontsReady = () => {
  const [ok, set] = useState(false);
  const [h] = useState(() => delayRender('fonts for canvas textures'));
  useEffect(() => {
    // The font loader adds each face to document.fonts only once it has loaded, so document.fonts.load alone can
    // resolve early and canvas text then comes out in synthesized bold. Asking for the kit's fonts again returns
    // the loader's own promises (no new requests), so this waits for every face first.
    Promise.all([loadMono('normal', {weights: ['400', '500', '700'], subsets: ['latin', 'latin-ext', 'greek']}).waitUntilDone(),
      loadFigtree('normal', {weights: ['400', '500', '600', '700', '800'], subsets: ['latin']}).waitUntilDone()])
      .then(() => Promise.all([document.fonts.load(`700 64px ${MONO}`), document.fonts.load(`500 64px ${MONO}`), document.fonts.load(`800 64px ${FONT}`), document.fonts.load(`700 64px ${FONT}`)]))
      .then(() => document.fonts.ready).then(() => { set(true); continueRender(h); });
  }, []);
  return ok;
};

/** A canvas texture: draw(ctx, w, h) paints it; sharp at the given pixel size. */
export const canvasTex = (w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  // willReadFrequently keeps the canvas on the CPU: a GPU canvas rasterizes text differently from one page load to the next.
  const g = c.getContext('2d', {willReadFrequently: true})!; draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true;
  return t;
};
/** A rounded rectangle path. */
export const rr = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
};
export {THREE};
