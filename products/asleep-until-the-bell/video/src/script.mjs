// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms (outline Appendix B) are written straight into the narration and listed in spoken.mjs.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
import { P3 } from './script/p3.mjs';
export const TITLE = 'Asleep Until the Bell';
export const SLUG = 'asleep-until-the-bell';
export const CHAPTERS = [
  'Cold open', 'Power, and time', 'Measuring it', 'The budget', 'Switch it off', 'Slow down', 'Sleep', 'The loop that sleeps', 'Wake rarely', 'Close',
];
export const SCENES = [...P1, ...P2, ...P3];
