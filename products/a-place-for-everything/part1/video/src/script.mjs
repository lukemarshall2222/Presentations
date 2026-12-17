// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms (outline Appendix B), written straight into the narration:
//   `::` paths read as segments with short pauses ("crate, front of house, hosting, add to waitlist");
//   rustc "rust-C"; Cargo.toml "cargo dot toml"; src/main.rs "source main dot R-S"; src/lib.rs "source lib dot R-S";
//   mod.rs "mod dot R-S"; --lib "dash dash lib"; --bin "dash dash bin"; E0603 "E zero six oh three" (E0616, E0451 likewise);
//   API "A-P-I"; front_of_house "front of house"; add_to_waitlist "add to waitlist"; eat_at_restaurant "eat at restaurant";
//   seasonal_fruit "seasonal fruit"; fix_incorrect_order "fix incorrect order"; deliver_order "deliver order".
// tools/meta.mjs maps these back to code in the captions.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'Private by Default';
export const SLUG = 'a-place-for-everything-1';
export const CHAPTERS = [
  'Cold open', 'Packages and crates', 'The rules on one card', 'Modules make a tree',
  'Paths', 'Opening up with pub', 'super, structs and enums', 'Close',
];
export const SCENES = [...P1, ...P2];
