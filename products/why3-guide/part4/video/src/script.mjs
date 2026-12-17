// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'What the Prover Is Asked';
export const SLUG = 'why3-guide-part4';
export const CHAPTERS = [
  'Cold open', 'One question per function', 'Keeping the question small', 'Must it stop?', 'What a call leaves behind',
  'Facts from types and lemmas', 'What a for loop proves', 'Splitting where you choose', 'Invariants Why3 can guess', 'Close',
];
export const SCENES = [...P1, ...P2];
