// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
import { P3 } from './script/p3.mjs';
export const CHAPTERS = [
  'Cold open', 'Verus in one minute', 'Elements and goals', 'A first run', 'Reading the findings', 'Switches in the query',
  'Three checks per goal', 'From checks to statuses', "When Z3 won't play along", 'Vacuity and trust', 'Needed, or merely used',
  'Beyond one crate', 'Running it for real', 'Inside the tool', 'Where it stops', 'Close',
];
export const SCENES = [...P1, ...P2, ...P3];
