// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms, mapped back to the written ones by tools/meta.mjs:
//   "x eighty-six sixty-four" = x86-64; "x eighty-six" = x86; "arm sixty-four" = ARM64; "M, E, S, I" = MESI
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'Two Letters Short';
export const SLUG = 'rust-atomics-part7';
export const CHAPTERS = ['Cold open', "The machine's own words", 'Load and store', 'Read-modify-write on x86-64', 'ARM64: store only if nobody wrote',
  'Caching', 'Reordering', 'Memory ordering on real processors', 'The experiment', 'Close'];
export const SCENES = [...P1, ...P2];
