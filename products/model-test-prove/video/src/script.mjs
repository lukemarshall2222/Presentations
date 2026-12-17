// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms (outline Appendix B), written straight into the narration: Aeneas "uh-NEE-us" (spelled as is);
// LLBC "L-L-B-C"; core.result.Result.map "core result Result map"; rust_fun "rust fun"; #[verify::test] "verify test";
// #guard "hash guard"; reducesTo "reduces to"; partial_fixpoint "partial fixpoint"; step* "step star";
// +inferPost "infer post"; step_simps "step simps"; make extract-lean-std "make extract lean std"; --wfail "W-fail";
// translation.json "translation dot JSON"; -emit-json "emit JSON"; def_id "def I-D"; U32::MAX "U thirty-two max";
// results.rs "results dot R-S". tools/meta.mjs maps these back to code in the captions.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'Model, Test, Prove';
export const SLUG = 'model-test-prove';
export const CHAPTERS = [
  'Cold open', 'Thirty seconds of Aeneas', 'The model', 'The examples become tests', 'The spec theorem',
  'Specs of the examples', 'The manifest', 'The map of a project', 'Close',
];
export const SCENES = [...P1, ...P2];
