// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
import { P3 } from './script/p3.mjs';
export const CHAPTERS = [
  'Cold open', 'Start from the hardware', 'The context diagram', 'The block diagram',
  'The organigram', 'The layering diagram', 'Designing for change', 'Drivers that all look alike',
  'Interfaces and a logging module', 'Hiding the state', 'A sandbox for the algorithm', 'Back to the drawing board',
];
export const SCENES = [...P1, ...P2, ...P3];
