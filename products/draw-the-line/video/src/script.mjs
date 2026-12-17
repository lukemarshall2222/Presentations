// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
import { P3 } from './script/p3.mjs';
export const CHAPTERS = [
  'Cold open', 'Likelihoods or boundaries', 'The geometry of a straight boundary', 'Curved boundaries from straight ones',
  'From boundary to probability', 'Gradient descent', 'Logistic discrimination', 'Many classes, many labels', 'Learning to rank', 'Close',
];
export const SCENES = [...P1, ...P2, ...P3];
