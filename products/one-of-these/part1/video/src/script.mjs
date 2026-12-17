// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms (outline Appendix B), written straight into the narration and mapped back to code for
// captions by src/spoken.mjs: IpAddr "I-P adder"; IpAddrKind "I-P adder kind"; V4/V6 "vee four/six";
// Ipv4Addr "I-P vee four adder"; :: read as the next word; Option<T> "option of T"; i8 "i eight";
// i32 "i thirty-two"; u8 "u eight"; E0277 "E zero two seven seven"; "::1" "colon colon one".
import { P1 } from './script/p1.mjs';
export const TITLE = 'One of These';
export const SLUG = 'one-of-these-1';
export const CHAPTERS = ['Cold open', 'Defining an enum', 'Message: four shapes, one type', 'Option: something or nothing', 'Close'];
export const SCENES = [...P1];
