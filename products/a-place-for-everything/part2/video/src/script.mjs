// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms (outline Appendix B), written straight into the narration:
//   :: read as a short pause between segments ("crate, front of house, hosting"); std "standard", or "S-T-D" where the
//   code itself is read; io "I-O"; cmp "C-M-P"; Rng "R-N-G"; IoResult "I-O result"; Cargo.toml "Cargo dot toml";
//   lib.rs "lib dot R-S"; mod.rs "mod dot R-S"; crates.io "crates dot I-O"; E0433 "E zero four three three" (and the
//   other error codes the same way); 0.8.5 "zero point eight point five". tools/meta.mjs maps these back to code.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'Short Names, Same Tree';
export const SLUG = 'a-place-for-everything-2';
export const CHAPTERS = [
  'Cold open', 'use makes a shortcut', 'Re-exporting with pub use', 'External packages, and std',
  'Shorter use lists', 'Modules in their own files', 'Close',
];
export const SCENES = [...P1, ...P2];
