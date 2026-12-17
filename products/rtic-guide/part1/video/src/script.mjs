// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms (outline Appendix B), written straight into the narration; src/spoken.mjs lists them,
// and tools/meta.mjs maps them back to the written forms for captions:
//   RTIC "R-T-I-C" (always); NVIC "N-V-I-C"; CLIC "C-L-I-C"; RTFM "R-T-F-M"; RISC-V "RISC five";
//   Cortex-M "Cortex M", Cortex-M0 "Cortex M zero"; Luleå "Loo-leh-oh"; R1, R2 "R one", "R two";
//   written out, never abbreviated: RTOS ("real-time operating system"), SRP ("the Stack Resource Policy"),
//   BASEPRI ("the base-priority register"), HAL ("hardware abstraction layers"), LIFO ("last in, first out");
//   π(R) "R's ceiling", Π "the system ceiling".
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'The Interrupt Controller Schedules';
export const SLUG = 'rtic-part1';
export const CHAPTERS = [
  'Cold open', 'Kernel or no kernel', 'The Stack Resource Policy', 'Two rules for starting', 'The mapping',
  'What the policy guarantees', "Why threads can't", 'What async and await add', 'The whole model',
];
export const SCENES = [...P1, ...P2];
