// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) used in the narration, mapped back to code by tools/meta.mjs:
//   add_one "add one"; Cargo.toml "Cargo dot toml"; Cargo.lock "Cargo dot lock"; -p "dash P";
//   cargo new add_one --lib "cargo new add one, lib"; cargo add add_one "cargo add add one";
//   cargo test -p add_one "cargo test dash P add one"; cargo --list "cargo list";
//   0.8.5 "zero dot eight dot five"; 0.8.8 "zero dot eight dot eight"; 0.8 / 0.9 "zero dot eight" / "zero dot nine";
//   ripgrep "rip grep"; rg "R-G"; PATH "path"; .cargo/bin "dot cargo slash bin"; cargo-hello "cargo dash hello".
import { P1 } from './script/p1.mjs';
export const TITLE = "Under One Roof";
export const SLUG = 'under-one-roof';
export const CHAPTERS = ['Cold open', 'From one package to several', 'Making one', 'Using each other', 'Outside code', 'Testing and sharing the pieces', 'Installing programs', 'Your own cargo command', 'Recap'];
export const SCENES = [...P1];
