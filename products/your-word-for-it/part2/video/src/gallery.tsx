// Helpers copied from js-animation-gallery/src/lib.tsx and rough.tsx, timed by useS() instead of useCurrentFrame.
import React from 'react';
import rough from 'roughjs';
import {random} from 'remotion';
import {ThreeCanvas} from '@remotion/three';

export const gen = rough.generator();
export type Drawable = ReturnType<typeof gen.rectangle>;

/** Replaces Math.random while fn runs, for libraries that call it and take no seed. */
export const withSeed = <T,>(seed: string, fn: () => T): T => {
  const old = Math.random; let i = 0;
  Math.random = () => random(seed + i++);
  try { return fn(); } finally { Math.random = old; }
};

/** Draws a Rough.js shape; `t` 0..1 draws the outline on, `ft` fills it in. */
export const R: React.FC<{d: Drawable; t?: number; ft?: number}> = ({d, t = 1, ft = t}) => {
  const ps = gen.toPaths(d);
  return <>{ps.map((p, i) => {
    const outline = p.stroke === d.options.stroke && i === ps.length - 1, u = outline ? t : ft;
    return <path key={i} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill={p.fill && p.fill !== 'none' ? p.fill : 'none'} pathLength={1} strokeDasharray={u >= 1 ? undefined : '1 1'} strokeDashoffset={u >= 1 ? undefined : 1 - u} strokeLinecap="round" strokeLinejoin="round" opacity={u > 0 ? 1 : 0} />;
  })}</>;
};

/** The K04 boil: a seed that changes on purpose every 5 frames, cycling through 3 values. Frozen when `still`. */
export const boilSeed = (f: number, still = false) => (still ? 1 : 1 + (Math.floor(f / 5) % 3));

// ---------------------------------------------------------------------------------------- 3D, orthographic: 1 unit = 1 px
/** A transparent 3D canvas at (x, y) on the frame, orthographic, origin at its centre, y up. Pass frame-computed
    values in as props: the canvas is a separate React tree and cannot read useS(). */
export const Ortho: React.FC<{x: number; y: number; w: number; h: number; children?: React.ReactNode}> = ({x, y, w, h, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
    <ThreeCanvas width={w} height={h} orthographic camera={{zoom: 1, position: [0, 0, 2000], near: 1, far: 6000}} gl={{antialias: true, alpha: true}}>
      <ambientLight intensity={0.9} />
      <directionalLight position={[-500, 700, 900]} intensity={2.4} />
      <directionalLight position={[600, -200, 400]} intensity={0.6} />
      {children}
    </ThreeCanvas>
  </div>
);
