// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
import { P3 } from './script/p3.mjs';
export const CHAPTERS = [
  'Cold open', 'Built for one job', 'Built here, runs there', 'Design ideas travel',
  'Debugging across a wire', 'Five things you will run short of', 'The hardware, the factory and the field',
  'The hardest constraint is change', 'Principles for a moving target', 'The prototype is not the product',
  'Before main()', 'Close',
];
export const SCENES = [...P1, ...P2, ...P3];
