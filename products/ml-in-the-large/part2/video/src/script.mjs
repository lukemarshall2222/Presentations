// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// TITLE names the storyboard page; SLUG names the output files (tools/stills.mjs, tools/meta.mjs read both).
// Spoken forms (OUTLINE Appendix B): ML is "M L"; OTable/TTable are "O table", "T table"; SymTbl is "Sym table",
// SymTblFct "the Sym table functor", SymTblSig "Sym table sig", IntMap "Int map", FastIntMap "Fast int map",
// ParseFct "the parser functor", LexSig "Lex sig", MyTbl "My table", SmallTbl/BigTbl "Small table"/"Big table",
// MyPervasives "My pervasives"; eqtype is "eq type"; TBL is "T B L"; :> is "colon greater-than";
// Sym.sym is "Sym dot sym" (likewise every long identifier); "ab", "cd" are "A B", "C D"; sqrt is "square root".
import { P2 } from './script/p2.mjs';
export const TITLE = 'Signatures First';
export const SLUG = 'ml-in-the-large-2-signatures-first';
export const CHAPTERS = [
  'Cold open', 'Sketch with signatures', 'A structure, and different views of it', 'Functors close the gaps',
  'Substructures', 'Sharing', 'Building the system', 'Style',
];
export const SCENES = [...P2];
