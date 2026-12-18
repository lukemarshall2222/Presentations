// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) used in the narration, mapped back to code by tools/meta.mjs:
//   Mutex::new(5) "mutex new, five"; m "M"; *num = 6 "star num equals six"; *num += 1 "star num plus equals one";
//   Rc "R-C"; Rc<Mutex> "R-C of mutex"; RefCell "ref cell"; <locked> "locked".
//   mutex, num, Arc, Send, Sync, Cell, lock, unwrap, spawn and counter stay as written
//   (mutex "mew-tex", Sync "sink", num rhymes with "some": check when voicing).
import { P1 } from './script/p1.mjs';
export const TITLE = "The Key Comes Back";
export const SLUG = 'the-key-comes-back';
export const CHAPTERS = ['Cold open', 'One value, several threads', 'The mutex', 'Ten threads, one counter', "What the compiler can't check", 'Send and Sync', 'Close'];
export const SCENES = [...P1];
