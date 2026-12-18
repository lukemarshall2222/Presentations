// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) used in the narration, mapped back to code by tools/meta.mjs:
//   i32 "i thirty-two"; u32 "u thirty-two"; usize "u size"; &str "ampersand str"; str "str" (listen: "stur" in the TTS text only if
//   it's read badly); s1 "ess one" ("let s one" was heard as "let's one"); ! "the never type" / "exclamation mark"; ?Sized "question mark Sized"; fn "f n" (lower case);
//   Fn "F N" (with a capital F); io "i o"; io::Error "i o Error"; io::Result<()> "i o Result of unit"; Result<T> "Result of T";
//   Rc<str> "R C of str"; Box<str> "box of str"; &dyn Display "ampersand dyn Display"; Box<dyn Fn() + Send + 'static>
//   "Box of dyn F N, plus Send, plus tick static"; impl Fn(i32) -> i32 "impl F N of i thirty-two to i thirty-two";
//   Box<dyn Fn(i32) -> i32> "box of dyn F N of i thirty-two to i thirty-two"; do_twice "do twice"; add_one "add one";
//   to_string "to string"; ToString::to_string "To String, colon colon, to string"; Status::Value "Status Value";
//   0u32..20 "nought to nineteen"; returns_closure "returns closure"; returns_initialized_closure "returns initialized closure";
//   Option::unwrap "Option unwrap"; dyn "dyn" (five times; listen); Thunk "thunk"; 'static "tick static".
//   No sentence starts with "Impl"; "parse" is never spoken; code is not read symbol by symbol.
import { P1 } from './script/p1.mjs';
export const TITLE = "Behind a Pointer";
export const SLUG = 'behind-a-pointer';
export const CHAPTERS = ['Cold open', 'A new type, or a new name', 'The never type', 'Types with no fixed size', 'Functions as values', 'Returning closures', 'Close'];
export const SCENES = [...P1];
