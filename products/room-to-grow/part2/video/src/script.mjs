// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms (outline Appendix B), written straight into the narration:
//   s1[0] "s one at zero"; &hello[0..4] "a reference to hello, zero dot dot four"; str "str"; usize "u-size";
//   E0277 "E zero two seven seven"; E0382 "E zero three eight two"; Здравствуйте "zdrah-stvooy-tyeh";
//   З "Ze"; Зд "Ze De"; नमस्ते "namaste"; HashMap<K, V> "hash map of K to V"; std::collections "standard
//   collections"; Option<&i32> "option of a reference to i thirty-two"; unwrap_or "unwrap or"; or_insert
//   "or insert"; *count += 1 "count, dereferenced, plus-equals one"; SipHash "SipHash"; crates.io "crates dot io".
import { P2 } from './script/p2.mjs';
export const TITLE = 'Not by Index';
export const SLUG = 'not-by-index';
export const CHAPTERS = ['Cold open', 'The refusal', 'Bytes underneath', 'Three ways to look', 'Slicing and iterating', 'Hash maps', "Who owns what's inside", 'Updating', 'Close'];
export const SCENES = [...P2];
