// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms, mapped back to the written ones by tools/meta.mjs: "R, C, U" = RCU.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'Yours to Build';
export const SLUG = 'rust-atomics-part10';
export const CHAPTERS = ['Cold open', 'The semaphore', 'Read, copy, update', 'A lock-free linked list', 'Queue-based locks', 'Parking-lot locks', 'The sequence lock', 'Close'];
export const SCENES = [...P1, ...P2];
