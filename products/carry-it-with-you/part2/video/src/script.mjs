// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) used in the narration, mapped back to code by tools/meta.mjs:
//   iter "itter"; iter_mut "itter mute"; into_iter "into itter"; mut "mute"; next, sum, map, filter, collect: ordinary words;
//   Some(&1) "Some of 1"; &1 "reference to 1"; shoe_size "shoe size"; env::args "the env args function" (a bare "env args" has
//   been heard as "env vars"); Config::build "build"; Vec<_> "Vec, and an underscore"; --release "dash dash release";
//   C++ "C plus plus"; |x| x + 1 "take x, give back x plus one"; impl Iterator only inside a sentence.
import { P1 } from './script/p1.mjs';
export const TITLE = "Nothing Until You Ask";
export const SLUG = 'nothing-until-you-ask';
export const CHAPTERS = ['Cold open', 'Going through things', 'The one method', 'Using it up', 'Changing it on the way', 'A program, rewritten', 'Does it cost anything?', 'The whole idea'];
export const SCENES = [...P1];
