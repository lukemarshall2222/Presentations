// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) used in the narration, mapped back to code by tools/meta.mjs:
//   Box::new(5) "box new of five"; Box::new(x) "box new of x"; Box::new "box new"; MyBox "my box";
//   Deref / deref "dee-ref"; DerefMut "dee-ref mute"; deref coercion "dee-ref coercion"; *y "star y"; *m "star M";
//   Box<List> "box of list"; List "list" (only where the type itself is meant); Cons "cons"; ChangeColor "change color";
//   self.0 "self dot zero"; b "B"; Vec "vec"; Message "message"; String "string"; &str "a string slice".
import { P1 } from './script/p1.mjs';
export const TITLE = "More Than an Address";
export const SLUG = 'more-than-an-address';
export const CHAPTERS = ['Cold open', 'Pointers', 'Box', 'A type that contains itself', 'Following the pointer', 'Deref coercion', 'Close'];
export const SCENES = [...P1];
