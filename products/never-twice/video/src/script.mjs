// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
import { P3 } from './script/p3.mjs';
export const CHAPTERS = [
  'Cold open', 'IronOxide in two minutes', 'Reading a bug', 'First runs', "The rig's first weeks",
  'The once-an-hour fault', 'The first audit', 'When the proof would not go through', 'Hardening the Kernel',
  'The tools that build and check', 'Bugs in the proofs themselves', 'Checks that passed for the wrong reason',
  'The second user', 'Still open', 'What the record shows', 'Close',
];
export const SCENES = [...P1, ...P2, ...P3];
