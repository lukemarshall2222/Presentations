// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms (outline Appendix B) are written straight into the narration and listed in spoken.mjs.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
import { P3 } from './script/p3.mjs';
export const TITLE = 'Nobody Promised That';
export const SLUG = 'nobody-promised-that';
export const CHAPTERS = [
  'Cold open', 'Two kinds of promise', 'The idea', 'From a sentence to a formula', 'From words to code', 'The harness',
  'Nine answers', 'Suspicious by default', 'The number', 'Keeping it true', 'Is the tool itself right?', "What's left",
];
export const SCENES = [...P1, ...P2, ...P3];
