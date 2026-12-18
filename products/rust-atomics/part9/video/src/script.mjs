// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms, mapped back to the written ones by tools/meta.mjs:
//   "u-size" = usize; "u-thirty-two" = u32; "thirty-two-bit" = 32-bit; "lock contended" = lock_contended
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'Someone Is Waiting';
export const SLUG = 'rust-atomics-part9';
export const CHAPTERS = ['Cold open', 'Wait and wake', 'A mutex that sleeps', 'Only call if someone is waiting', 'Spin a little first',
  'A condition variable', 'A cheaper condition variable', 'A reader-writer lock', 'Close'];
export const SCENES = [...P1, ...P2];
