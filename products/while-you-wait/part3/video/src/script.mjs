// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) used in the narration, mapped back to code by tools/meta.mjs:
//   trpl "T-R-P-L"; block_on "block on"; join_all "join all" ("Join all" at a sentence start); join! "the join macro";
//   dyn Future "dyn future" ("Dyn future" at a sentence start); Unpin "un-pin" ("Un-pin"); !Unpin "not un-pin";
//   pin! "the pin macro"; Box::pin "box pin" ("Box pin"); StreamExt "stream ext" ("Stream ext"); poll_next "poll next";
//   b1 / b2 "bee one" / "bee two"; CPU-bound "C-P-U bound"; I/O-bound "I-O bound"; 33,349,660 "thirty-three million".
//   async and await are written as words; .await is said "await", never "dot await".
import { P1 } from './script/p1.mjs';
export const TITLE = "Ask Again Later";
export const SLUG = 'ask-again-later';
export const CHAPTERS = ['Cold open', 'Asking', 'A list of futures', 'Pinned', 'Streams', 'Futures, tasks, threads', 'Close'];
export const SCENES = [...P1];
