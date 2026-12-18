// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) used in the narration, mapped back to code by tools/meta.mjs:
//   unwrap_or_else "unwrap or else"; most_stocked "most stocked"; sort_by_key "sort by key";
//   sort_by_cached_key "sort by cached key"; Vec::new "vec new"; FnOnce "F-N once";
//   FnMut "F-N mute" (as in mutate); Fn "F-N"; Some("red") "some red"; None "none"; F "the letter F".
//   The keywords move and mut are written as they are.
import { P1 } from './script/p1.mjs';
export const TITLE = 'Carry It With You';
export const SLUG = 'carry-it-with-you';
export const CHAPTERS = ['Cold open', 'A function you pass along', 'Writing one', 'Three ways to hold on', 'Take it along', 'How many times?', 'Asking for one', 'The whole idea'];
export const SCENES = [...P1];
