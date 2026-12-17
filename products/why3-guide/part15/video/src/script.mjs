// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'Not Only WhyML';
export const SLUG = 'why3-guide-part15';
export const CHAPTERS = ['Other ways in', 'Two teaching languages', 'Graphs with gotos', 'Small commands', 'Older code', 'Close'];
export const SCENES = [...P1, ...P2];
