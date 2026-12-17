// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const CHAPTERS = [
  'Cold open', 'Why kernel machines', 'The margin', 'Finding it by eye', 'The dual', 'Overlapping classes', 'A second dial', 'Close',
];
export const SCENES = [...P1, ...P2];
