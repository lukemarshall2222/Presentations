// Helpers copied from js-animation-gallery/src/lib.tsx (Cam, project, Settle, withSeed), changed to read the frame
// through the kit's useS(), so a storyboard tile pinned to a frame draws that frame inside a canvas too.
import React, {useEffect, useLayoutEffect} from 'react';
import {continueRender, delayRender, random} from 'remotion';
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
/** Where a 3D point lands on a W x H canvas, so labels can be ordinary HTML above it. */
export const project = (pt: V3, p: V3, look: V3 = [0, 0, 0], fov = 40, W = 1920, H = 1080): [number, number, number] => {
  const c = new THREE.PerspectiveCamera(fov, W / H, 0.1, 6000); c.position.set(...p); c.lookAt(...look); c.updateMatrixWorld(); c.updateProjectionMatrix();
  const v = new THREE.Vector3(...pt).project(c); return [(v.x * 0.5 + 0.5) * W, (-v.y * 0.5 + 0.5) * H, v.z];
};
/** Redraws until post-processing (or a WebGPU canvas) is ready, so the first frame of a browser tab isn't blank. */
export const Settle: React.FC<{draws?: number}> = ({draws = 4}) => {
  const advance = useThree((s) => s.advance), f = useS().f;
  useEffect(() => { const h = delayRender('settle'); let n = 0, id = 0; const go = () => { advance(performance.now()); if (++n < draws) id = requestAnimationFrame(go); else continueRender(h); }; id = requestAnimationFrame(go); return () => { cancelAnimationFrame(id); continueRender(h); }; }, [f]);
  return null;
};
/** Replaces Math.random while fn runs, for libraries that call it and take no seed. */
export const withSeed = <T,>(seed: string, fn: () => T): T => { const old = Math.random; let i = 0; Math.random = () => random(seed + i++); try { return fn(); } finally { Math.random = old; } };
