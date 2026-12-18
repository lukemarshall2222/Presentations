// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) used in the narration, mapped back to code by tools/meta.mjs:
//   rustfmt "rust-format"; cargo fmt "cargo-format"; rustfix "rust-fix"; rust-analyzer "rust analyzer";
//   --allow-dirty "allow-dirty"; --check "dash dash check"; --edition "dash dash edition"; Cargo.toml "Cargo dot toml";
//   r#match / r#async / r#try / r#gen "r-hash match / async / try / gen"; oldlib::try "old-lib colon colon try"; fn "F-N";
//   mut "mute" (never after "no"); 3.1415 "three point one four one five"; 201.056 "two hundred and one point oh five six";
//   201.06192982974676 "two hundred and one point oh six one nine, and so on"; 0.8 / 0.9 "zero point eight / nine".
//   async, gen, try, let, match, rand, cargo fix, cargo clippy, Clippy are read as words (listen: async "a-sink", gen "jen").
import { P1 } from './script/p1.mjs';
export const TITLE = "Old Code, New Compiler";
export const SLUG = 'old-code-new-compiler';
export const CHAPTERS = ['Cold open', 'rustfmt', 'cargo fix', 'Clippy', 'rust-analyzer', 'Editions', 'Keywords and raw identifiers', 'When an edition adds a keyword', 'Crates of different editions'];
export const SCENES = [...P1];
