// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'Proved, Then Compiled';
export const SLUG = 'why3-guide-part13';
export const CHAPTERS = [
  'Proved is not running', 'Extract, compile, run', 'Choosing what to extract', 'Functors from scopes',
  'A driver of your own', 'Drivers for the provers', 'Close',
];
export const SCENES = [...P1, ...P2];
