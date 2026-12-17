// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms: ":-" is "if", "!" is "cut", [H|T] is "H bar T", _1 is "underscore one", appen2 is "append two".
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const CHAPTERS = [
  'Cold open', 'Computing with relations', 'Introduction to Prolog', 'Data structures',
  'Programming techniques', 'Control in Prolog', 'Cuts', 'Close',
];
export const SCENES = [...P1, ...P2];
