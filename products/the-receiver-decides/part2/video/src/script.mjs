// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const CHAPTERS = [
  'In one minute', 'A sieve of objects', 'Derived classes and information hiding', 'Objects in Smalltalk',
  'Smalltalk objects have a self', 'Close',
];
export const SCENES = [...P1, ...P2];
