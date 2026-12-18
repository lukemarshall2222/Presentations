// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) written into the narration, mapped back to code by tools/meta.mjs (WRITTEN):
//   single-letter names: x "ex", y "why", z "zed", a "ay", b "bee", n "en", h "aitch", s "ess", v "vee", r "ar", g "gee";
//   _x "underscore ex", _s "underscore ess"; id "eye dee"; .. "dot dot"; | "bar"; && "and-and"; @ "at" / "the at sign";
//   ChangeColor "Change Color"; Hsv "H S V"; Rgb "R G B"; Some(x) "Some of ex" (and the like); 2024 "twenty twenty-four".
//   The variable p is never named on its own: the narration says "the point".
//   "why" as a question word is only ever capitalised ("Why have a parameter…"), so lowercase "why" is always y.
import { P1 } from './script/p1.mjs';
export const TITLE = "Take It Apart";
export const SLUG = 'take-it-apart';
export const CHAPTERS = ['Cold open', 'Structs', 'Enums', "Ignoring what you don't need", 'Match guards', 'The at sign', 'Close'];
export const SCENES = [...P1];
