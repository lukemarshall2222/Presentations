// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms (outline Appendix B) are written straight into the narration and listed in spoken.mjs.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
import { P3 } from './script/p3.mjs';
export const TITLE = 'Free to Be Wrong';
export const SLUG = 'free-to-be-wrong';
export const CHAPTERS = [
  'Cold open', 'What a schema says', 'Short descriptions win', "What you haven't seen", 'Finding the structure', 'One place decides',
  'Learning from real schemas', 'The proven core', 'Making sure', 'Every line has a reason', 'Honest edges', 'Close',
];
export const SCENES = [...P1, ...P2, ...P3];
