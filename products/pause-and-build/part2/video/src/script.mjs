// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p2.mjs.
// Spoken forms (series lexicon): void * is "void pointer" (or "void star" when the code is read); char * is "char pointer";
// t->left is "t's left"; &lss is "ampersand l-s-s"; *cmp is "star c-m-p"; StrorIntType is "StrorIntType";
// strcmp is "strcmp"; 'a tree is "a tree of alpha", "ML" as M L.
import { P2 } from './script/p2.mjs';
export const TITLE = 'Pause and Build: One Tree, Every Type';
export const SLUG = 'pause-and-build-2';
/** Chapter names (YouTube chapters, bumpers, the pill). KICKERS is the small label above each bumper title. */
export const CHAPTERS = [
  'Intro', 'An integer tree, four parts', 'One tree for integers or strings', 'Any element type', 'Weigh the three', 'Four problems, one tree',
];
export const KICKERS = ['', 'Problem 1 of 4', 'Problem 2 of 4', 'Problem 3 of 4', 'Problem 4 of 4', 'Recap'];
export const SCENES = [...P2];
