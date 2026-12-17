// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'Proofs on Record';
export const SLUG = 'why3-guide-part11';
export const CHAPTERS = [
  'Opening', 'What a session holds', 'Replay, every night', 'The session command', 'Strategies', 'Close',
];
export const SCENES = [...P1, ...P2];
