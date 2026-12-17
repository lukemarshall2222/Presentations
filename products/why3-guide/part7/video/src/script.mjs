// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'Types You Declare';
export const SLUG = 'why3-guide-part7';
export const CHAPTERS = [
  'Opening', 'Records', 'Private and abstract records', 'Algebraic types',
  'Numbers with built-in bounds', 'Function declarations', 'Close',
];
export const SCENES = [...P1, ...P2];
