// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) used in the narration, mapped back to code by tools/meta.mjs:
//   RefCell "ref cell"; Ref "a ref"; RefMut "ref mute"; borrow_mut "borrow mute"; try_borrow_mut "try borrow mute";
//   Rc "R-C"; Rc::downgrade "R-C downgrade"; Weak "weak" (where the type is meant); mut "mute" ("no mute on it");
//   v "V"; a, b, c "A", "B", "C" (written "the item A", "the list A" where a sentence would open with the letter).
import { P1 } from './script/p1.mjs';
export const TITLE = "Changed from the Inside";
export const SLUG = 'changed-from-the-inside';
export const CHAPTERS = ['Cold open', 'The rules, checked later', 'When you need it', 'Keeping count', 'Shared, and it can change', 'Cycles', 'Weak pointers', 'Close'];
export const SCENES = [...P1];
