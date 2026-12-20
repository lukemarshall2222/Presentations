// 3D helpers, copied from js-animation-gallery/src/lib.tsx (via your-word-for-it) and read through the kit's useS().
import React, {useLayoutEffect} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';

export type V3 = [number, number, number];

/** Moves the default camera; call with frame-computed values. */
export const Cam: React.FC<{p: V3; look?: V3; fov?: number}> = ({p, look = [0, 0, 0], fov = 40}) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  useLayoutEffect(() => { camera.position.set(...p); camera.fov = fov; camera.lookAt(...look); camera.updateProjectionMatrix(); camera.updateMatrixWorld(); });
  return null;
};
/** A 3D canvas placed at (x, y), w x h, transparent. */
export const Stage: React.FC<{x: number; y: number; w: number; h: number; p: V3; look?: V3; fov?: number; shadows?: boolean; children?: React.ReactNode; style?: React.CSSProperties}> =
  ({x, y, w, h, p, look, fov = 40, shadows = false, children, style}) => (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, ...style}}>
      <ThreeCanvas width={w} height={h} shadows={shadows} gl={{alpha: true, antialias: true}} camera={{position: p, fov, near: 0.1, far: 1000}}>
        <Cam p={p} look={look} fov={fov} />
        {children}
      </ThreeCanvas>
    </div>
  );
export {THREE};
