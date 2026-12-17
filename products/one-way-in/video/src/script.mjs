// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
import { P3 } from './script/p3.mjs';
export const CHAPTERS = [
  'Cold open', 'Programs are not computations', 'A first invariant', 'One way in, one way out',
  'For and case', 'Syntax matters', 'Breaking out', 'Programming with invariants', 'Proof rules',
  'Control flow in C', 'Close',
];
export const SCENES = [...P1, ...P2, ...P3];
