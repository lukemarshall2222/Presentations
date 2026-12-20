// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) used in the narration, mapped back to code by tools/meta.mjs:
//   IO "I-O"; EIO "E-I-O"; EST "E-S-T"; EST.Out "E-S-T-dot-Out"; IO.Error "I-O-dot-Error";
//   IO.RealWorld "I-O-dot-Real-World"; String.toLower "String-dot-to-Lower"; List.head? "List-dot-head-question-mark";
//   BinTree.leaf "Bin-Tree-dot-leaf"; BinTree.branch "Bin-Tree-dot-branch"; #print "hash-print"; mapM "map-M";
//   isWeekend "is-Weekend"; getTheAlpha "get-The-Alpha"; getTheString "get-The-String"; := "colon-equals";
//   str "S-T-R"; hd "H-D"; tl "T-L"; n "en"; x "ex"; y "why"; f "eff"; u "the letter U" / "Type U";
//   the strings "a", "b", "c" "ay, bee and see"; the tree's letters "ay … ee".
//   firstThirdFifthSeventh is never read ("a function that looks up four entries").
//   Listen for: hash-print; E-S-T-dot-Out; I-O-dot-Real-World; epsilon, sigma; "en" and "ex" as letters;
//   "ay, zero; bee, one" in S0202; "the letter U"; S-T-R spelled out; map-M (not "mapum").
import { P1 } from './script/p1.mjs';
export const TITLE = "Behind the Do";
export const SLUG = 'behind-the-do';
export const CHAPTERS = ['Cold open', 'What do means', 'Do in any monad', 'The IO monad', 'More conveniences', 'Close'];
export const SCENES = [...P1];
