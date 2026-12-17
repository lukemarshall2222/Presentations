// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'Why3 as a Library';
export const SLUG = 'why3-guide-part17';
export const CHAPTERS = [
  'The tool behind the tools', 'Formulas and tasks', 'Calling a prover', 'Terms and theories',
  'Your own transformation', 'Programs, three ways', 'Counterexamples', "For Why3's developers",
];
export const SCENES = [...P1, ...P2];
