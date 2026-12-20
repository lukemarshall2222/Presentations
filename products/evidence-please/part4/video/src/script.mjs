// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) used in the narration, mapped back to code by tools/meta.mjs:
//   UInt64 "U-Int-sixty-four"; hashCode "hash-code"; == "double equals"; 64-bit "sixty-four-bit"; mixHash "mix-hash";
//   BEq "B-Eq"; ToString "To-String"; HAppend "H-Append"; HAdd "H-Add"; ++ "plus plus"; <$> "angle bracket, dollar,
//   angle bracket"; Functor.map "Functor dot map"; mapConst "map-const"; := "colon-equals"; #eval "hash-eval";
//   #check "hash-check"; readFile "read-file"; List.drop "List dot drop"; toNat "to-Nat"; Pos.toNat "Pos dot to-Nat";
//   List.last? "List dot last-question-mark"; x "ex"; 392 "three hundred ninety-two"; OfNat "Of-Nat"; ↑ "the up arrow";
//   CoeDep "Coe-Dep"; CoeSort "Coe-Sort"; CoeFun "Coe-Fun"; foldMap "Fold-map"; outParam "out-param";
//   Nat → Nat "Nat arrow Nat"; add5 "add-five"; JSON.string "JSON dot string"; buildResponse "build-response";
//   lastSpider "Last spider"; idahoSpiders "Idaho spiders"; n + k == k + n "en plus kay equals kay plus en".
//   Listen for: Pos (not "P-O-S" or "posse"), Coe (should be "co-ee"; respell as "Co-ee" if it comes out as "co"),
//   U-Int-sixty-four (not "unit"), JSON ("jay-son"), "Plus plus" at the start of S0301.
import { P1 } from './script/p1.mjs';
export const TITLE = "Written for You";
export const SLUG = 'written-for-you';
export const CHAPTERS = ['Cold open', 'Hashing', 'Deriving', 'Appending', 'Functors', 'Coercions', 'Types and functions', 'Two conveniences', 'Close'];
export const SCENES = [...P1];
