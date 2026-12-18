// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) used in the narration, mapped back to code by tools/meta.mjs:
//   "T-R-P-L" = trpl; "C-P-U bound" = CPU-bound; "I-O bound" = I/O-bound; "page title" (the function) = page_title;
//   "block on" = block_on; "TOH-kee-oh" is written "Tokio"; "T-R-P-L's join" = trpl::join; "an option" = an Option;
//   "a result" = a Result; "an either" = an Either; "left" / "right" (the variants) = Left / Right.
//   "slow done" = the printed string "slow: done"; "some title, or none" = Some(title), or None.
import { P1 } from './script/p1.mjs';
export const TITLE = "While You Wait";
export const SLUG = 'while-you-wait';
export const CHAPTERS = ['Cold open', 'Two ways of being slow', 'Concurrent, or parallel', 'Futures', 'A first async program', 'Who runs it?', 'Two at once', 'Close'];
export const SCENES = [...P1];
