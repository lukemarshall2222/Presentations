// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms (outline Appendix B): ML is "M L"; struct, sig as written; `:>` is "the opaque colon";
// S.x is "S dot x"; SIG is "sig"; COMPLEX, ORD, SET are "Complex", "Ord", "Set"; SymbolFun() is "Symbol Fun";
// AbstSyntax is "Abst Syntax"; PARSER_PIECES is "parser pieces"; stdIn "standard in"; inputN "input N";
// the exception Io is "I O"; abstype is "abs type"; 'a is "alpha"; i (imaginary unit) is "i"; numbers in words.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'Standard Issue · Part 5: Functors Do the Linking';
export const SLUG = 'standard-issue-5';
export const CHAPTERS = [
  'Cold open', 'Abstractions', 'Functors', 'The modules system in practice', 'Talking to the world', 'Close',
];
export const SCENES = [...P1, ...P2];
