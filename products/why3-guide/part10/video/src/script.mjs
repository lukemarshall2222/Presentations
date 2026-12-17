// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'Rewrite, Compute, Induct';
export const SLUG = 'why3-guide-part10';
export const CHAPTERS = [
  'When the prover needs a hand', 'Using an equation', 'Opening definitions', 'Letting Why3 calculate',
  'Induction', 'Cleaning the context', 'What the drivers do for you', 'Close',
];
export const SCENES = [...P1, ...P2];
