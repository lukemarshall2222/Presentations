// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms (outline Appendix B), written straight into the narration and mapped back to code for
// captions by tools/meta.mjs: Ok "okay"; Err "err"; io::Error "I-O error"; ? "question mark";
// fs::read_to_string "F-S read to string"; Box<dyn Error> "box dyn error"; FromResidual "from residual";
// ok_or "ok or"; u32 "U thirty-two"; i32 "I thirty-two"; E0277 "E zero two seven seven";
// hello.txt "hello dot T-X-T"; OurError "our error"; IpAddr "I-P address".
import { P2 } from './script/p2.mjs';
export const TITLE = 'Pass It Up';
export const SLUG = 'pass-it-up';
export const CHAPTERS = ['Cold open', 'Propagating by hand', 'The ? operator', 'Where ? works', 'main can return Result', 'To panic or not', 'Guidelines', 'A type that checks itself', 'Close'];
export const SCENES = [...P2];
