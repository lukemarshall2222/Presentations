// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spellings for the voice: cdr = "could-er", cadr = "cad-er", eq? = "eek", let* = "let star", simpl = "simple".
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const CHAPTERS = [
  'Cold open', 'Talking to Scheme', 'The structure of lists', 'List manipulation',
  'Differentiation', 'Simplification', 'Lists in memory', 'Close',
];
export const SCENES = [...P1, ...P2];
