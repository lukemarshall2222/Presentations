// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
import { P3 } from './script/p3.mjs';
export const CHAPTERS = [
  'Cold open', 'Behavior and implementation', 'Procedures', 'Modules', 'Classes, and a comparison',
  'Information hiding', 'Designing with modules', 'Modules imitating types', 'Classes in C++',
  'Objects on the heap', 'Templates', 'How objects are implemented', 'Close',
];
export const SCENES = [...P1, ...P2, ...P3];
