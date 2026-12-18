// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) used in the narration, mapped back to code by tools/meta.mjs:
//   1.0.1 "one dot oh dot one"; 1.0.0 "one dot oh dot oh"; 1.0 "one dot oh"; 0.1.0 "zero dot one dot oh";
//   opt-level "opt level"; --release "release"; --open "open"; --undo "undo"; target/doc "target, doc";
//   add_one "add one"; lib.rs "lib dot R-S"; Cargo.toml "Cargo dot toml"; Cargo.lock "Cargo dot lock";
//   crates.io "crates dot I-O"; SPDX "S-P-D-X"; MIT "M-I-T"; Apache-2.0 "Apache two"; license-file "license file";
//   PrimaryColor "primary color"; SecondaryColor "secondary color"; art::mix "art, mix"; x + 1 "X plus one"; ok "okay".
import { P1 } from './script/p1.mjs';
export const TITLE = "Pressed for Good";
export const SLUG = 'pressed-for-good';
export const CHAPTERS = ['Cold open', 'Two ways to build', 'Documentation that runs', 'The shape people see', 'Before you can publish', 'Publishing', 'When a release is bad', 'Recap'];
export const SCENES = [...P1];
