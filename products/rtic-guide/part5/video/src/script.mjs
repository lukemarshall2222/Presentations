// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms (outline Appendix B), written straight into the narration; src/spoken.mjs holds any respellings
// for the voice, and tools/meta.mjs maps the spoken forms back to code names for captions:
//   RTIC "R-T-I-C"; make_channel! "make channel"; recv "receive"; try_send / try_recv "try send" / "try receive";
//   Err(NoSender) "the error no sender"; Err(NoReceiver(1)) "no receiver ... the value itself, one";
//   Err(Full(2)) "full, holding two"; select_biased! "select biased"; hal_get(n) "the driver's get, get of n";
//   delay_until / timeout_at "delay until" / "timeout at"; SYST "the system tick timer"; RP2040 "R-P twenty forty";
//   nRF52 "N-R-F fifty-two"; P.alloc(128) "alloc of a hundred and twenty-eight"; 12_000_000 "twelve megahertz";
//   numbers as words throughout.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'Send, Wait, Time Out';
export const SLUG = 'rtic-part5';
export const CHAPTERS = [
  'Cold open', 'A queue between tasks', 'When the queue is full', 'When the other end is gone', 'Without waiting',
  'A timekeeper', 'Waiting with a limit', 'Inside the timekeeper', 'Big messages', 'Three tools',
];
export const SCENES = [...P1, ...P2];
