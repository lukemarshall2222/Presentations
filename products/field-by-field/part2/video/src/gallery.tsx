// Helpers copied from js-animation-gallery/src/lib.tsx, changed to read the frame through the kit's useS().
import React, {useEffect, useLayoutEffect, useState} from 'react';
import {continueRender, delayRender, random} from 'remotion';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {loadFont as loadFigtree} from '@remotion/google-fonts/Figtree';
import {loadFont as loadMono} from '@remotion/google-fonts/JetBrainsMono';
import {useS, FONT, MONO} from './kit';

export type V3 = [number, number, number];
/** Moves the default camera; call with frame-computed values. */
export const Cam: React.FC<{p: V3; look?: V3; fov?: number}> = ({p, look = [0, 0, 0], fov = 40}) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  useLayoutEffect(() => { camera.position.set(...p); camera.fov = fov; camera.lookAt(...look); camera.updateProjectionMatrix(); camera.updateMatrixWorld(); });
  return null;
};
/** Where a 3D point lands on a canvas of w×h, so labels can be ordinary HTML above it. */
export const project = (pt: V3, p: V3, look: V3 = [0, 0, 0], fov = 40, w = 1920, h = 1080): [number, number] => {
  const c = new THREE.PerspectiveCamera(fov, w / h, 0.1, 1000); c.position.set(...p); c.lookAt(...look); c.updateMatrixWorld(); c.updateProjectionMatrix();
  const v = new THREE.Vector3(...pt).project(c); return [(v.x * 0.5 + 0.5) * w, (-v.y * 0.5 + 0.5) * h];
};
/** Redraws a few times after each frame change, so passes that need several commits are ready. */
export const Settle: React.FC<{draws?: number}> = ({draws = 4}) => {
  const advance = useThree((s) => s.advance), f = useS().f;
  useEffect(() => { const h = delayRender('settle'); let n = 0, id = 0; const go = () => { advance(performance.now()); if (++n < draws) id = requestAnimationFrame(go); else continueRender(h); }; id = requestAnimationFrame(go); return () => { cancelAnimationFrame(id); continueRender(h); }; }, [f]);
  return null;
};
/** Runs an async bake once per browser tab and holds the render until it is done. */
export const useBaked = <T,>(make: () => Promise<T>): T | null => {
  const [v, set] = useState<T | null>(null); const [h] = useState(() => delayRender('bake'));
  useEffect(() => { make().then((r) => set(() => r)); }, []);
  useEffect(() => { if (v) continueRender(h); }, [v]);
  return v;
};
/** Replaces Math.random while fn runs, for libraries that call it and take no seed. */
export const withSeed = <T,>(seed: string, fn: () => T): T => { const old = Math.random; let i = 0; Math.random = () => random(seed + i++); try { return fn(); } finally { Math.random = old; } };
/** Holds rendering until the page's web fonts are loaded (canvas textures drawn before that come out in a fallback font). */
export const useFontsReady = () => {
  const [ok, set] = useState(false); const [h] = useState(() => delayRender('fonts for canvas textures'));
  useEffect(() => {
    // The font loader adds each face to document.fonts only once it has loaded, so document.fonts.load alone can
    // resolve early and canvas text then comes out in a fallback or synthesized bold. Asking for the kit's fonts again
    // (same options) returns the loader's own promises, no new requests, so this waits for every face first.
    Promise.all([loadMono('normal', {weights: ['400', '500', '700'], subsets: ['latin', 'latin-ext', 'greek']}).waitUntilDone(),
      loadFigtree('normal', {weights: ['400', '500', '600', '700', '800'], subsets: ['latin']}).waitUntilDone()])
      .then(() => Promise.all([document.fonts.load(`700 64px ${MONO}`), document.fonts.load(`500 64px ${MONO}`), document.fonts.load(`800 64px ${FONT}`), document.fonts.load(`700 64px ${FONT}`)]))
      .then(() => document.fonts.ready).then(() => { set(true); continueRender(h); });
  }, []);
  return ok;
};
export {THREE};
