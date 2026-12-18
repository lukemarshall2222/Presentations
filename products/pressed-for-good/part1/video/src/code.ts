// Every listing, message and output on screen, copied from ../../../check/cases and ../../../check/expected
// (cargo/rustc 1.98.1). Example output, trimmed and made-up text is in ILLUS, with the reason, and tagged on screen.
// check/expected/profile_default.txt (times: one run on 2026-12-17)
export const FIN_DEV = "    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.26s";
export const FIN_REL = "    Finished `release` profile [optimized] target(s) in 0.28s";
// check/cases/profile_one/Cargo.toml
export const TOML_ONE = `[profile.dev]
opt-level = 1`;
// check/cases/docs_one/src/lib.rs
export const ADD_ONE = `/// Adds one to the number given.
///
/// # Examples
///
/// \`\`\`
/// let arg = 5;
/// let answer = my_crate::add_one(arg);
///
/// assert_eq!(6, answer);
/// \`\`\`
pub fn add_one(x: i32) -> i32 {
    x + 1
}`;
// check/cases/docs_drift/src/lib.rs
export const BODY_TWO = `pub fn add_one(x: i32) -> i32 {
    x + 2
}`;
// check/expected/docs_one.txt (the words of target/doc/my_crate/fn.add_one.html)
export const FN_PAGE = {title: 'Function add_one', sig: 'pub fn add_one(x: i32) -> i32', sent: 'Adds one to the number given.', head: 'Examples',
  code: ['let arg = 5;', 'let answer = my_crate::add_one(arg);', 'assert_eq!(6, answer);']};
export const FN_TITLE = "Function add_one", FN_SIG = "pub fn add_one(x: i32) -> i32";
export const FN_CODE = `let arg = 5;
let answer = my_crate::add_one(arg);
assert_eq!(6, answer);`;
// check/expected/docs_one.txt
export const DT_HEAD = "   Doc-tests my_crate";
export const DT_OK = "test src/lib.rs - add_one (line 5) ... ok";
// check/expected/docs_drift.txt
export const DT_FAILED = "test src/lib.rs - add_one (line 5) ... FAILED";
export const DT_ASSERT = "assertion `left == right` failed\n  left: 6\n right: 7";
// check/cases/docs/src/lib.rs
export const LIB_TOP = `//! # My Crate
//!
//! \`my_crate\` is a collection of utilities to make performing
//! certain calculations more convenient.

/// Adds one to the number given.`;
// check/expected/docs.txt (the front page of my_crate)
export const MY_DESC = `my_crate is a collection of utilities to make performing
certain calculations more convenient.`;
// check/expected/art_deep.txt, art_flat.txt (the front pages of art)
export const ART_DESC = "A library for modeling artistic concepts.";
export const ART_RE = `pub use self::kinds::PrimaryColor;
pub use self::kinds::SecondaryColor;
pub use self::utils::mix;`;
// check/cases/art_deep/painter/src/main.rs
export const USE_LONG = `use art::kinds::PrimaryColor;
use art::utils::mix;`;
// check/cases/art_flat/painter/src/main.rs
export const USE_SHORT = `use art::PrimaryColor;
use art::mix;`;
// check/expected/art_wrong.txt
export const E0432_MIX = `error[E0432]: unresolved import \`art::mix\`
 --> src/main.rs:2:5
  |
2 | use art::mix;
  |     ^^^^^---
  |          |
  |          no \`mix\` in the root`;
// check/cases/bare/Cargo.toml
export const TOML_NAME = `[package]
name = "guessing_game"`;
// check/cases/ready/Cargo.toml
export const TOML_READY = `[package]
name = "guessing_game"
version = "0.1.0"
edition = "2024"
description = "A fun game where you guess what number the computer has chosen."
license = "MIT OR Apache-2.0"`;
export const DESC = "A fun game where you guess what number the computer has chosen.";
// check/expected/yank.txt
export const PIN_ERR = "error: failed to select a version for the requirement `guessing_game = \"=1.0.1\"`\n  version 1.0.1 is yanked";
// ---- quoted from the source, never run here (Appendix A.1), or trimmed
export const PUB_FAIL = `error: failed to publish to registry at https://crates.io

Caused by:
  the remote server responded with an error (status 400 Bad Request):
  missing or empty metadata fields: description, license.`;
export const PUB_WARN = "warning: manifest has no description, license, license-file, ...";
export const PUB_OK = [
  "   Packaging guessing_game v0.1.0",
  "   Verifying guessing_game v0.1.0",
  "   Compiling guessing_game v0.1.0",
  "    Finished `dev` profile in 0.19s",
  "   Uploading guessing_game v0.1.0",
  "   Published guessing_game v0.1.0",
];
export const YANK_OUT = "        Yank guessing_game@1.0.1";
export const UNYANK_OUT = "      Unyank guessing_game@1.0.1";
// check/expected/yank.txt: what each project prints (its dependency's version)
export const RUN_OLD = "1.0.1";
export const RUN_NEW = "1.0.0";
// the outline of art's modules: lines of check/cases/art_deep/art/src/lib.rs, with the bodies cut
export const ART_OUTLINE = `pub mod kinds {
    pub enum PrimaryColor { … }
    pub enum SecondaryColor { … }
}

pub mod utils {
    pub fn mix(…) -> SecondaryColor
}`;
export const ILLUS: Record<string, string> = {
  ART_OUTLINE: "the shape of art's lib.rs with bodies and arguments cut: tagged trimmed",
  FN_PAGE: 'an object; its strings are checked as FN_TITLE, FN_SIG, FN_CODE',
  DESC: 'the description value inside TOML_READY',
  PUB_FAIL: 'example output: the source\'s failed cargo publish, its last line cut after the field names',
  PUB_WARN: 'example output: the warning before that error, cut short',
  PUB_OK: 'example output: the source\'s successful cargo publish, with paths and other lines trimmed',
  YANK_OUT: 'example output: cargo yank, quoted from the source',
  UNYANK_OUT: 'example output: cargo yank --undo, quoted from the source',
};
