// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) used in the narration, mapped back to code by tools/meta.mjs:
//   thread::spawn "thread spawn"; v "V"; mpsc "M-P-S-C"; mpsc::channel "M-P-S-C channel"; tx "T-X"; rx "R-X";
//   tx1 "T-X one"; recv "re-seev"; try_recv "try receive"; Got: hi "got, hi"; Result "a result";
//   JoinHandle "join handle" and val "val" stay as spoken.
import { P1 } from './script/p1.mjs';
export const TITLE = 'Sent and Gone';
export const SLUG = 'sent-and-gone';
export const CHAPTERS = ['Cold open', 'Two things at once', 'Starting a thread', 'Waiting for it', 'What a thread may use', 'A channel', 'Sending gives it away', 'Many messages', 'Many senders', 'Close'];
export const SCENES = [...P1];
