// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms (outline Appendix B) are written straight into the narration and listed in spoken.mjs.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
import { P3 } from './script/p3.mjs';
export const TITLE = 'Stop on the Mark';
export const SLUG = 'stop-on-the-mark';
export const CHAPTERS = [
  'Cold open', 'Things that move', 'Where is it?', 'How hard to push', 'Stopping on the mark', 'How it should move', 'What goes wrong', 'Close',
];
export const SCENES = [...P1, ...P2, ...P3];
