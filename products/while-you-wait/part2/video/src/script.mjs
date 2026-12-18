// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) used in the narration, mapped back to code by tools/meta.mjs:
//   trpl "T-R-P-L"; trpl::sleep / trpl::join / trpl::channel / trpl::yield_now "T-R-P-L's sleep / join / channel / yield now";
//   spawn_task "spawn task"; block_on "block on"; tx "T-X"; rx "R-X"; recv "receive" (as a noun or a name only);
//   fut1 / fut2 "fut one" / "fut two"; join! "the join macro". Tokio is written "Tokio".
import { P1 } from './script/p1.mjs';
export const TITLE = "Whose Turn Is It?";
export const SLUG = 'whose-turn-is-it';
export const CHAPTERS = ['Cold open', 'Two things at a time', 'Sending messages', 'Giving way', 'Building your own', 'Close'];
export const SCENES = [...P1];
