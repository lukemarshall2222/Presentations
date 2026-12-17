import {interpolate} from 'remotion';
import timingJson from '../timing.json';
import {LEAD} from '../timeline.mjs';
import {CL, useS} from '../kit';

const TIMING = timingJson as Record<string, {words: {w: string; s: number}[]}>;
const norm = (w: string) => w.toLowerCase().replace(/[^a-z0-9'-]/g, '');
/** Scene-local frame of the nth occurrence of an exact word (compared without punctuation). Follows the real audio once it exists. */
export const wordF = (id: string, word: string, nth = 0) => {
  let k = 0;
  const want = norm(word);
  for (const w of TIMING[id].words) if (norm(w.w) === want && k++ === nth) return Math.round((w.s + LEAD) * 30) - 2;
  throw new Error(`${id}: no word ${word} #${nth}`);
};
type SS = ReturnType<typeof useS>;
/** Ease-out 0..1 from frame f0 over dur frames. */
export const ez = (S: SS, f0: number, dur = 18) => interpolate(S.f, [f0, f0 + dur], [0, 1], {...CL, easing: (t: number) => 1 - Math.pow(1 - t, 3)});
export const li = (S: SS, f0: number, dur = 18) => interpolate(S.f, [f0, f0 + dur], [0, 1], CL);
/** Frame at which the scene's first <gap> ends (the countdown is over). */
export const gapEnd = (S: SS) => { const g = S.gaps[0]; return g ? Math.round((g.at + LEAD + g.d) * 30) : 0; };
export const gapStart = (S: SS) => { const g = S.gaps[0]; return g ? Math.round((g.at + LEAD) * 30) : 0; };
