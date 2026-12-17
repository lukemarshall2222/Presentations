// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'Stops, Leaves Early, Keeps Its Shape';
export const SLUG = 'why3-guide-part3';
export const CHAPTERS = [
  'Three new promises', 'Searching a list', 'The same search, as a loop', 'N-queens: checking one row',
  'N-queens: the search', 'A queue from two lists', 'The rules of type invariants', 'What we added',
];
export const SCENES = [...P1, ...P2];
