// Helpers copied from js-animation-gallery/src/lib.tsx (useBaked, withSeed), unchanged in behaviour.
import React, {useEffect, useState} from 'react';
import {continueRender, delayRender, random} from 'remotion';

/** Runs an async bake once per browser tab and holds the render until it is done. */
export const useBaked = <T,>(make: () => Promise<T>): T | null => {
  const [v, set] = useState<T | null>(null); const [h] = useState(() => delayRender('bake'));
  useEffect(() => { make().then((r) => set(() => r)); }, []);
  useEffect(() => { if (v) continueRender(h); }, [v]);
  return v;
};
/** Replaces Math.random while fn runs, for libraries that call it and take no seed. */
export const withSeed = <T,>(seed: string, fn: () => T): T => { const old = Math.random; let i = 0; Math.random = () => random(seed + i++); try { return fn(); } finally { Math.random = old; } };

// Rough.js drawing helper, after js-animation-gallery/src/rough.tsx's R (same behaviour, typed loosely).
import rough from 'roughjs';
export const roughGen = rough.generator();
type RD = ReturnType<typeof roughGen.rectangle>;
/** Draws a Rough.js shape; `t` 0..1 draws the outline on, `ft` fills it in afterwards. */
export const RoughShape: React.FC<{d: RD; t?: number; ft?: number; o?: number}> = ({d, t = 1, ft = t, o = 1}) => {
  const ps = roughGen.toPaths(d);
  return <g opacity={o}>{ps.map((p, i) => { const outline = p.stroke === d.options.stroke && i === ps.length - 1, u = outline ? t : ft; return <path key={i} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill={p.fill && p.fill !== 'none' ? p.fill : 'none'} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - u} strokeLinecap="round" strokeLinejoin="round" opacity={u > 0 ? 1 : 0} />; })}</g>;
};
