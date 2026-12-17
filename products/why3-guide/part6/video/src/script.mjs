// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'State, Ghosts and Loops';
export const SLUG = 'why3-guide-part6';
export const CHAPTERS = [
  'Cold open', 'The shape of a program function', 'Ghost code and assignment', 'References without bangs',
  'Who runs first', 'Loops', 'Function literals in programs', 'A value chosen by its contract',
];
export const SCENES = [...P1, ...P2];
