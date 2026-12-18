// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms (outline Appendix B) are written straight into the narration and listed in spoken.mjs.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
import { P3 } from './script/p3.mjs';
export const TITLE = 'Good Enough to Steer By';
export const SLUG = 'good-enough-to-steer-by';
export const CHAPTERS = [
  'Cold open', 'What things cost', 'Averages', 'A recipe already checked', 'Shape the sum', 'Look it up', 'Fake the fractions', 'Close',
];
export const SCENES = [...P1, ...P2, ...P3];
