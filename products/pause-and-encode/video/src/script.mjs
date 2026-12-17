// Narration lives in src/script/p1.mjs, already in spoken form. Spoken forms (outline Appendix B), as used there:
//   'a, 'b -> "tick a", "tick b";  fn x => ... -> "a function of x";  printtree -> "print tree";
//   intLt/intEq -> "int less-than"/"int equals";  strLt/strEq -> "string less-than"/"string equals";
//   Int.toString -> "Int dot toString";  andalso/orelse -> "and also"/"or else";  varsInExp -> "vars in exp";
//   isTaut -> "is taut";  whilestat/repeatstat/ifstat -> "while stat"/"repeat stat"/"if stat";
//   assignx/assigny -> "assign x"/"assign y";  seq -> "seq";  gcd -> "G C D";  isqrt -> "the integer square root";
//   factcc -> "fact C C";  fibcc -> "fib C C";  k1, k2 -> "k one", "k two";  void * -> "void pointer";
//   strcmp -> "string compare";  BTREE -> "B TREE" (respell "Bee tree" if the voice says "btree");
//   :> -> "colon greater-than";  TextIO.print -> "Text I O dot print";  I.lt/I.eq -> "I dot L T"/"I dot E Q".
// src/spoken.mjs holds the few respellings the voice may still need (applied at TTS time, not here).
import { P1 } from './script/p1.mjs';
export const TITLE = 'Pause and Encode';
export const SLUG = 'pause-and-encode';
export const CHAPTERS = ['Intro', 'A search tree for any item', 'What the types promise', 'Logic as a datatype', 'Loops as functions', 'Passing the rest along', 'A tree from a functor', 'Outro'];
export const SCENES = P1;
