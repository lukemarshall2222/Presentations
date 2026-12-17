// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) used in the narration, mapped back to code by tools/meta.mjs:
//   minigrep "mini-grep"; ripgrep "rip-grep"; crates.io "crates dot I-O"; env::args "env args";
//   env::args_os "env args O-S"; OsString "O-S string"; 0xFF "hex F-F"; std::env "std env";
//   Vec<String> "vec of strings"; [String] "slice of strings"; target/debug/minigrep "target, debug, mini-grep";
//   file_path "file path"; sample.txt, poem.txt "... dot T-X-T"; fs "F-S"; read_to_string "read to string";
//   io::Result<String> "I-O result of String"; main.rs, lib.rs "... dot R-S"; src/lib.rs "source, lib dot R-S";
//   parse_config "parse config"; config.query "config dot query"; Config::new, String::new "Config new", "String new";
//   Config::build "Config build"; args[1] "args one"; Ok, Err "okay", "err"; 'static "static"; 'a "tick A";
//   unwrap_or_else "unwrap or else"; process::exit "process exit"; () "unit"; Box<dyn Error> "box dyn error";
//   std::error "std error"; dyn "dyn" (say "dine", as in dynamic); ? "a question mark"; Ok(()) "okay, unit"; API "A-P-I".
import { P1 } from './script/p1.mjs';
export const TITLE = 'Too Much in Main';
export const SLUG = 'too-much-in-main';
export const CHAPTERS = ['Cold open', 'Reading the arguments', 'A working program', 'Four problems, one plan', 'Config', 'Too few arguments', 'The rest of the logic', 'Into a library', 'Close'];
export const SCENES = [...P1];
