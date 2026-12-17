// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'Reshape the Task';
export const SLUG = 'why3-guide-part9';
export const CHAPTERS = [
  'Opening', 'Where you type them', 'Splitting', 'Goal and context', 'Backwards', 'Forwards', 'Cases', 'Hiding', 'Close',
];
export const SCENES = [...P1, ...P2];
