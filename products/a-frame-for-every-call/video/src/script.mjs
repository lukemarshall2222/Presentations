// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
import { P3 } from './script/p3.mjs';
export const CHAPTERS = [
  'Cold open', 'From a name to a value', 'Procedures', 'Value and reference', 'Copy in, copy out', 'Lexical and dynamic scope',
  'Macros and call by name', 'Nested scopes', 'Activation records', 'Procedures in C', 'Nested procedures in Pascal', 'Close',
];
export const SCENES = [...P1, ...P2, ...P3];
