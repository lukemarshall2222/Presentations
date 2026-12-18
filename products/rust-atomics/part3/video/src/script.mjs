// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms, mapped back to code by tools/meta.mjs:
//   "seek C S T" = SeqCst;  "C plus plus" = C++;  results are read as two numbers ("zero twenty" = 0 20)
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'Happens Before';
export const SLUG = 'rust-atomics-part3';
export const CHAPTERS = ['Cold open', 'Who moved my code?', 'Happens before', 'What relaxed does promise', 'Release and acquire',
  'Two patterns built on it', "The one that isn't there", 'One order for everyone', 'Fences', 'Six myths', 'Recap'];
export const SCENES = [...P1, ...P2];
