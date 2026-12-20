// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) used in the narration, mapped back to code by tools/meta.mjs:
//   andThen "and-Then"; firstThird "first-Third"; sumAndFindEvens "sum-and-Find-Evens"; inorderSum "in-order-Sum";
//   WithLog "With-Log"; ~~> "wavy arrow"; infixl "infix-l"; infixr "infix-r"; ?. "question-mark-dot"; ok "okay";
//   IO "I-O"; ε "epsilon"; σ "sigma"; α "alpha"; x "ex" (some of ex, fun ex); n "en"; x < y < z "ex less than wye less than zee".
//   firstThirdFifthSeventh is never read ("the four-lookup version"). Narration avoids "parse" and lone letters elsewhere.
//   Listen for: and-Then (stressed, not "and then"), wavy arrow, infix-l / infix-r, ramsons, nasturtium (not said),
//   epsilon, sigma, "a, b, c, d, e" read as letters, "okay" for ok, "ex less than wye less than zee".
import { P1 } from './script/p1.mjs';
export const TITLE = "Say It Once";
export const SLUG = 'say-it-once';
export const CHAPTERS = ['Cold open', 'What you need', 'Checking for none', 'Errors that say why', 'Keeping a log', 'A counter', 'One shape'];
export const SCENES = [...P1];
