// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms (outline Appendix B and its Parts 4–5 additions): ML is "M L"; 'a is "alpha"; :: is "cons"; -> is "to";
// struct, sig as written; S.x is "S dot x", S.T.len "S dot T dot len", 'a T.List "alpha T dot List";
// SIG' "SIG prime", SIG'' "SIG double prime"; fn is "fn"; numbers are written as words. Code is never read symbol by symbol.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const CHAPTERS = [
  'Cold open', 'Structures', 'Signatures and matching', 'Types in signatures', 'Dependence and substructures', 'Close',
];
export const SCENES = [...P1, ...P2];
