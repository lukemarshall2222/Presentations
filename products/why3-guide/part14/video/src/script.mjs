// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'Down to C and Java';
export const SLUG = 'why3-guide-part14';
export const CHAPTERS = [
  'Proved here, run there', 'Pointers, and a maximum in C', 'What C extraction accepts',
  'Java: modules become classes', 'The contract that vanished', 'Close',
];
export const SCENES = [...P1, ...P2];
