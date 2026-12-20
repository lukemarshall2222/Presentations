// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) used in the narration, mapped back to code by tools/meta.mjs:
//   IO "I-O"; IO.FS.Stream "I-O-F-S-Stream"; BaseIO "Base-I-O"; UInt32 "U-int-thirty-two"; USize "U-size"; size_t "size-T";
//   bufsize "buf-size"; /dev/random "slash-dev-slash-random"; Main.lean "Main-dot-lean"; fileStream "file-Stream";
//   fileExists "file-Exists"; IO.FS.Handle.mk "Handle-dot-em-kay" (m-k was heard as n-k); IO.FS.Stream.ofHandle "Stream-dot-of-Handle";
//   System.FilePath "File-Path"; int main(void) "int main of void"; argc / argv "arg-C" / "arg-V"; getNumA / getNumB
//   "get-Num-A" / "get-Num-B"; test2 "test-two"; trimAscii "trim-ASCII"; nope.txt "nope-dot-txt"; stdout "standard out";
//   () "empty parentheses". partial, dump, process, feline, cat, lake: as words.
//   Listen for: POSIX ("pozz-icks"), trim-ASCII ("trim-ask-ee"), I-O as two letters, U-size, size-T, arg-C, arg-V,
//   Handle-dot-em-kay, nope-dot-txt, slash-dev-slash-random, "ninety-seven thousand", "twenty times one thousand and twenty-four".
//   Lone letters are avoided: "prints the letter A", "The letter B is never printed".
import { P1 } from './script/p1.mjs';
export const TITLE = "A Bucket at a Time";
export const SLUG = 'a-bucket-at-a-time';
export const CHAPTERS = ['Cold open', 'What you need', 'A block at a time', 'Files, arguments and an exit code', 'Shorter ways to say it', 'Close'];
export const SCENES = [...P1];
