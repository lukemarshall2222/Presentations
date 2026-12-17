// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// TITLE names the storyboard page; SLUG names the output files (tools/stills.mjs, tools/meta.mjs read both).
// Spoken forms (OUTLINE Appendix B): ML is "M L"; n1, t23, m1, s1 are "n one", "t twenty-three", "m one", "s one";
// 'a is "alpha"; ↦ is "maps to" (narration says "realise m one as n one"); ^ is "joined to";
// identifiers are spoken as words: StackUser1 "Stack User One", Stack1 "Stack One", Stack1' "Stack One Prime",
// StackSigA "Stack Sig A", TranspSig "Transp Sig", OddStr "Odd Str", WrongSig "Wrong Sig", StackFct "Stack F C T" (STT heard "Stack Fct" as "Stack-fict"),
// StackFct' "Stack F C T Prime", MyPervasives "My Pervasives", MyPer "My Per", SymDir "Sym Dir", NewSym "New Sym",
// SymTbl "Sym Tbl", intTree "int tree"; elt is "elt"; the strings "ad" and "abc" are "the string A D", "A B C".
// TTS to test before the final: "Transp", "Odd Str", "Fct", "Tbl" (fall back to "Transparent Sig", "Odd String",
// "functor", "table" if they come out wrong; the screen shows the identifiers either way).
import { P3 } from './script/p3.mjs';
export const TITLE = 'Same Name, Same Type';
export const SLUG = 'ml-in-the-large-3-same-name-same-type';
export const CHAPTERS = [
  'Cold open', 'Names', 'Decorating structures', 'Decorating signatures', 'Instances and matching',
  'Signature constraints', 'Decorating functors', 'Functors with arguments', 'Close',
];
export const SCENES = [...P3];
