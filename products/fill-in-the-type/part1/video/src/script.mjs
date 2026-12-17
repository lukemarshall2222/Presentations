// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) used in the narration, mapped back to code by tools/meta.mjs:
//   "I thirty-two" = i32;  "F thirty-two" = f32;  "F sixty-four" = f64;  "partial ord" = PartialOrd
//   "Largest I thirty-two" = largest_i32;  "Largest char" = largest_char;  "pow-I" = powi;  "square root" = sqrt
//   "point of T" = Point<T>;  "point of I thirty-two, char" = Point<i32, char>;  "X one / Y one / X two / Y two" = X1 / Y1 / X2 / Y2
//   "p one dot mixup of p two" = p1.mixup(p2);  "p one / p two" = p1 / p2;  "I-O error" = io::Error
//   "option" = Option;  "some five" = Some(5);  "some five point zero" = Some(5.0);  "greater-than" = >
//   "monomorphization": mon-oh-mor-fih-ZAY-shun, said once, in S0601
import { P1 } from './script/p1.mjs';
export const TITLE = 'Fill In the Type';
export const SLUG = 'fill-in-the-type';
export const CHAPTERS = ['Cold open', 'The same code twice', 'One function, any type', 'Generic structs', 'Generic enums', 'Generic methods', 'What it costs', 'Close'];
export const SCENES = [...P1];
