// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms, mapped back to code by tools/meta.mjs: "x eighty-six" = x86; "I-S-B" = isb.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'Spinning in Place';
export const SLUG = 'rust-atomics-part4';
export const CHAPTERS = ['Cold open', 'Spin or sleep', 'One atomic boolean', 'Putting the data inside', 'A guard', 'Recap'];
export const SCENES = [...P1, ...P2];
