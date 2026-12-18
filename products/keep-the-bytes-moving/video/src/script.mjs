// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms (outline Appendix B) are written into the narration and listed in spoken.mjs.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
import { P3 } from './script/p3.mjs';
export const TITLE = 'Keep the Bytes Moving';
export const SLUG = 'keep-the-bytes-moving';
export const CHAPTERS = [
  'Cold open', 'The questions to ask', 'Two wires to a computer', 'SPI: a clock and a swap', 'Fewer wires',
  'More wires', 'Getting data without waiting', 'Round and round', 'Close',
];
export const SCENES = [...P1, ...P2, ...P3];
