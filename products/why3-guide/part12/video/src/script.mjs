// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'When It Says No';
export const SLUG = 'why3-guide-part12';
export const CHAPTERS = [
  'Opening', 'Asking for values', 'Reading the values', 'Checking the values by running them',
  'Running WhyML yourself', 'Counterexamples as data', 'Close',
];
export const SCENES = [...P1, ...P2];
