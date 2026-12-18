// Helpers copied from js-animation-gallery/src/lib.tsx (Stage3D, Cam, project, Settle, useBaked, withSeed), changed to
// read the frame from the kit's useS() and to draw into a canvas of any size (so it can stay clear of the chapter pill
// and the progress bar).
import React, {useEffect, useLayoutEffect, useState} from 'react';
import {continueRender, delayRender, random} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {useS} from './kit';

export type V3 = [number, number, number];
/** Moves the default camera; call with frame-computed values. */
export const Cam: React.FC<{p: V3; look?: V3; fov?: number}> = ({p, look = [0, 0, 0], fov = 40}) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  useLayoutEffect(() => { camera.position.set(...p); camera.fov = fov; camera.lookAt(...look); camera.updateProjectionMatrix(); camera.updateMatrixWorld(); });
  return null;
};
/** Where a 3D point lands inside a canvas of size w x h (add the canvas's own left/top for frame coordinates). */
export const project = (pt: V3, p: V3, look: V3 = [0, 0, 0], fov = 40, w = 1920, h = 1080): [number, number] => {
  const c = new THREE.PerspectiveCamera(fov, w / h, 0.1, 1000); c.position.set(...p); c.lookAt(...look); c.updateMatrixWorld(); c.updateProjectionMatrix();
  const v = new THREE.Vector3(...pt).project(c); return [(v.x * 0.5 + 0.5) * w, (-v.y * 0.5 + 0.5) * h];
};
export const Stage3D: React.FC<{w: number; h: number; p: V3; look?: V3; fov?: number; shadows?: boolean; lights?: boolean; children?: React.ReactNode; gl?: any; sun?: V3; sunI?: number; skyI?: number; shadowR?: number}> =
  ({w, h, p, look, fov, shadows = true, lights = true, children, gl, sun = [8, 14, 10], sunI = 2.6, skyI = 0.9, shadowR = 14}) => (
    <ThreeCanvas width={w} height={h} shadows={shadows} gl={gl} camera={{position: p, fov: fov ?? 40, near: 0.1, far: 1000}}>
      <Cam p={p} look={look} fov={fov} />
      {lights && <><hemisphereLight args={['#dfe8ff', '#20242e', skyI]} /><directionalLight position={sun} intensity={sunI} castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-shadowR} shadow-camera-right={shadowR} shadow-camera-top={shadowR} shadow-camera-bottom={-shadowR} shadow-bias={-0.0005} /></>}
      {children}
    </ThreeCanvas>
  );
/** Put inside a canvas with post-processing: redraws until the composer is ready (see JS_ANIMATION_CAPABILITIES §9). */
export const Settle: React.FC<{draws?: number}> = ({draws = 4}) => {
  const advance = useThree((s) => s.advance), f = useS().f;
  useEffect(() => { const hd = delayRender('settle'); let n = 0, id = 0; const go = () => { advance(performance.now()); if (++n < draws) id = requestAnimationFrame(go); else continueRender(hd); }; id = requestAnimationFrame(go); return () => { cancelAnimationFrame(id); continueRender(hd); }; }, [f]);
  return null;
};
/** Runs an async bake once per browser tab (shared by every user of the same key) and holds the render until it is done. */
const bakes = new Map<string, Promise<any>>();
export const useBaked = <T,>(key: string, make: () => Promise<T>): T | null => {
  const [v, set] = useState<T | null>(null); const [hd] = useState(() => delayRender('bake ' + key));
  useEffect(() => { if (!bakes.has(key)) bakes.set(key, make()); bakes.get(key)!.then((r) => set(() => r)); }, []);
  useEffect(() => { if (v) continueRender(hd); }, [v]);
  return v;
};
/** Replaces Math.random while fn runs, for libraries that call it and take no seed. */
export const withSeed = <T,>(seed: string, fn: () => T): T => { const old = Math.random; let i = 0; Math.random = () => random(seed + i++); try { return fn(); } finally { Math.random = old; } };
export {THREE};
