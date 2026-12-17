// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const CHAPTERS = [
  'Cold open', 'A language of quilts', 'Expressions', 'Functions and names', 'Types: values and operations',
  'Types in ML', 'Declaring functions', 'Approaches to evaluation', 'Lexical scope', 'Type checking', 'Close',
];
export const SCENES = [...P1, ...P2];
