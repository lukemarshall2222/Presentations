// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms (outline Appendix B), written straight into the narration and mapped back to code for
// captions by tools/meta.mjs: panic! "panic"; Result<T, E> "result of T, E"; Ok "okay"; Err "err";
// io::Error "I-O error"; ErrorKind "error kind"; NotFound "not found"; RUST_BACKTRACE "rust backtrace";
// src/main.rs "source, main dot R-S"; hello.txt "hello dot T-X-T"; Cargo.toml "cargo dot toml";
// SIGABRT "sig-abort"; unwrap_or_else "unwrap or else"; File::open "file open"; File::create "file create".
import { P1 } from './script/p1.mjs';
export const TITLE = 'Crash and Burn';
export const SLUG = 'crash-and-burn-1';
export const CHAPTERS = ['Cold open', 'Two kinds of error', 'panic!', 'Past the end', 'Result', 'Different errors, different answers', 'unwrap and expect', 'Close'];
export const SCENES = [...P1];
