// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms (outline Appendix B) are written straight into the narration and listed in spoken.mjs:
//   "L E D"; "five hundred and six milliseconds"; "Kick The Dog", "Pet The Dog"; "north-south", "east-west".
//   init, NS, EW and 105 ms are on screen only. "mutex" may need a respelling: pretest it.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'What Runs Next';
export const SLUG = 'what-runs-next';
export const CHAPTERS = [
  'Cold open', 'Sharing is dangerous', 'States and events', 'Five ways to write it',
  'The dog at the gate', 'Six main loops', 'A real corner', 'Outro',
];
export const SCENES = [...P1, ...P2];
