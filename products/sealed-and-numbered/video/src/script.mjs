// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms (outline Appendix B) are written straight into the narration and listed in spoken.mjs.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
import { P3 } from './script/p3.mjs';
import { P4 } from './script/p4.mjs';
export const TITLE = 'Sealed and Numbered';
export const SLUG = 'sealed-and-numbered';
export const CHAPTERS = [
  'Cold open', 'Just another thing to talk to', 'Three ways across the water', 'A shape both sides know', 'Did it arrive whole?', 'Locked and sealed',
  'New charts for the fleet', 'The lifeboat', 'A few ships at a time', 'Watching the fleet', 'The shipyard', 'Close',
];
export const SCENES = [...P1, ...P2, ...P3, ...P4];
