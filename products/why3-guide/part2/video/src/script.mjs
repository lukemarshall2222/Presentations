// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'Puzzles and Programs';
export const SLUG = 'why3-guide-part2';
export const CHAPTERS = ['Two kinds of file', 'A puzzle in pure logic', 'Sum and maximum', 'Inverting an injection', 'Close'];
export const SCENES = [...P1, ...P2];
