// Helpers for the physics devices, after js-animation-gallery/src/lib.tsx, timed with useS: a bake runs once
// per browser tab (cached by key) and holds the render until it is done.
import {useEffect, useState} from 'react';
import {continueRender, delayRender, random} from 'remotion';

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
