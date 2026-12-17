// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms (outline Appendix B): ML is "M L"; 'a is "alpha", 'b "beta"; :: is "cons"; ~24 is "minus twenty-four"
// (and "tilde" when naming the symbol); ^ is "caret" or "joined to"; div, mod as written; andalso "and also",
// orelse "or else"; fn is "fn"; -> "arrow"; #name "hash name"; hd and tl are spoken "h d" and "t l"; LCF "L C F";
// HOPE "Hope"; numbers are written as words.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const CHAPTERS = [
  'Cold open', 'Talking to ML', 'Basic types', 'Tuples, lists and records',
  'Bindings and environments', 'Patterns', 'Close',
];
export const SCENES = [...P1, ...P2];
