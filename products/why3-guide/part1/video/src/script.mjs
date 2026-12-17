// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'First Proof';
export const SLUG = 'why3-guide-part1';
export const CHAPTERS = [
  'Opening', 'What Why3 is', 'A first file', 'In the graphical tool', 'What a session remembers', 'The command line', 'What the answers mean', 'Recap',
];
export const SCENES = [...P1, ...P2];
