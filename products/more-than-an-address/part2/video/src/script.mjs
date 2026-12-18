// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) used in the narration, mapped back to code by tools/meta.mjs:
//   Rc "R-C"; Rc::clone "R-C clone"; Rc::clone(&a) "R-C clone of A"; Rc::strong_count "R-C strong count";
//   c.drop() "C dot drop"; drop(c) "drop of C"; a.clone() "A dot clone";
//   the variables a, b, c, d are written A, B, C, D (so the voice says the letter; "the list A" where A would open a sentence).
import { P1 } from './script/p1.mjs';
export const TITLE = "The Last One Out";
export const SLUG = 'the-last-one-out';
export const CHAPTERS = ['Cold open', 'Cleaning up', 'The Drop trait', 'Dropping early', 'More than one owner', 'Sharing a list', 'Counting', 'Close'];
export const SCENES = [...P1];
