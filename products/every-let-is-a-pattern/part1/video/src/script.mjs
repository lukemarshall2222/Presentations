// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) used in the narration, mapped back to code by tools/meta.mjs:
//   some_option_value "some option value"; print_coordinates "print coordinates"; ..= "dot dot equals"; .. "dot dot";
//   && "and-and"; u8 "you eight"; recv "receive"; let...else "let else"; a (the name) "ay";
//   Some(i) "Some of i"; Some(x) "Some of x"; Some(y) "Some of y"; Ok(value) "Ok of value"; Ok(age) "Ok of age".
//   Other single-letter names (x, y, z, i, b, c, j, k) are written as letters; if let / while let / else if let as words.
//   Listen for: "ay" (must not be the article), "you eight", "dot dot equals", "and-and", "receive", "i32" in S0208.
import { P1 } from './script/p1.mjs';
export const TITLE = "Every Let Is a Pattern";
export const SLUG = 'every-let-is-a-pattern';
export const CHAPTERS = ['Cold open', 'What a pattern is', 'Where patterns go', 'Refutable or irrefutable', 'Literals, names, or, and ranges', 'Close'];
export const SCENES = [...P1];
