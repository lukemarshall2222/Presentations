// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms (outline Appendix B) are written straight into the narration and listed in spoken.mjs:
//   "R-T-I-C"; "c-x dot local", "c-x dot shared"; "a, a u thirty-two, equals zero"; "u thirty-twos";
//   "a static lifetime"; "Mutex"; "hex dead beef"; "lock free"; "single-producer, single-consumer";
//   "B, shared equals one"; "foo equals one"; "received message one"; "s1 one, s2 one, s3 one";
//   "the task's shared resources struct, then a, b and c, and two dots". ICPP and SRP are on screen only.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'Lock to the Ceiling';
export const SLUG = 'rtic-part4';
export const CHAPTERS = [
  'Cold open', 'Two structs and a list', 'Local resources', 'Shared resources and the lock',
  'Skipping the lock', 'Unpacking, and lasting forever', 'Outro',
];
export const SCENES = [...P1, ...P2];
