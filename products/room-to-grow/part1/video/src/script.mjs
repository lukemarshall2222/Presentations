// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms (outline Appendix B), written straight into the narration and mapped back to code for
// captions by tools/meta.mjs: Vec<T> "vec of T"; Vec<i32> "vec of i thirty-two"; vec! "the vec macro";
// Vec::new "vec new"; i32 "i thirty-two"; f64 "f sixty-four"; u8 "u eight"; &v[2] "a reference to v at two";
// v.get(2) "v dot get two"; Option<&i32> "option of a reference to i thirty-two"; push_str "push str";
// to_string "to string"; String::from "String from"; format! "the format macro"; println! "print line";
// &str "string slice"; fn add(self, s: &str) -> String "add takes self and a string slice and returns a
// String"; *i += 50 "i, dereferenced, plus-equals fifty"; E0502 "E zero five zero two"; E0382 "E zero three
// eight two"; E0308 "E zero three zero eight"; SpreadsheetCell "spreadsheet cell". Greetings are named by
// language, never read aloud.
import { P1 } from './script/p1.mjs';
export const TITLE = 'Room to Grow';
export const SLUG = 'room-to-grow-1';
export const CHAPTERS = ['Cold open', 'Making a vector', 'Reading elements', 'Walking a vector', 'Many kinds in one vector', 'A string is a collection too', 'Growing a String', 'Close'];
export const SCENES = [...P1];
