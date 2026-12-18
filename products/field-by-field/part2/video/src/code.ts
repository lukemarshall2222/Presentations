// Every listing, message and output on screen, copied by script from ../../check (cases and recorded outputs, rustc/cargo 1.98.1).
// Text that isn't in those files is listed in ILLUS with the reason, and tagged on screen.
// check/cases/t_fmt/src/main.rs
export const FMT_SQUASHED = "fn main(){let words=[\"async\",\"try\"];\nfor w in words{if w.len()>3{println!(\"{w} is long\");}}}";
// check/expected/t_fmt.txt (show src/main.rs, after cargo fmt)
export const FMT_FORMATTED = "fn main() {\n    let words = [\"async\", \"try\"];\n    for w in words {\n        if w.len() > 3 {\n            println!(\"{w} is long\");\n        }\n    }\n}";
// check/expected/t_fmt.txt (lines 4-6 of the formatted file, indent removed)
export const FMT_IF = "if w.len() > 3 {\n    println!(\"{w} is long\");\n}";
// check/expected/t_fmt.txt (cargo run -q)
export const FMT_OUT = "async is long";
// check/expected/t_fmt.txt (cargo fmt --check, stdout)
export const FMT_DIFF = "Diff in ./src/main.rs:1:\n-fn main(){let words=[\"async\",\"try\"];\n-for w in words{if w.len()>3{println!(\"{w} is long\");}}}\n+fn main() {\n+    let words = [\"async\", \"try\"];\n+    for w in words {\n+        if w.len() > 3 {\n+            println!(\"{w} is long\");\n+        }\n+    }\n+}";
// check/cases/t_fix/src/main.rs
export const FIX_SRC = "fn main() {\n    let mut x = 42;\n    println!(\"{x}\");\n}";
// check/expected/t_fix.txt (cargo build, stderr)
export const FIX_WARN = "warning: variable does not need to be mutable\n --> src/main.rs:2:9\n  |\n2 |     let mut x = 42;\n  |         ----^\n  |         |\n  |         help: remove this `mut`\n  |\n  = note: `#[warn(unused_mut)]` (part of `#[warn(unused)]`) on by default";
// check/expected/t_fix.txt (cargo build, stderr, last warning line)
export const FIX_SUMMARY = "warning: `myprogram` (bin \"myprogram\") generated 1 warning (run `cargo fix --bin \"myprogram\" -p myprogram` to apply 1 suggestion)";
// check/expected/t_fix.txt (cargo fix, stderr, first line)
export const FIX_REFUSE = "error: the working directory of this package has uncommitted changes, and `cargo fix` can potentially perform destructive changes; if you'd like to suppress this error pass `--allow-dirty`, or commit the changes to these files:";
// check/expected/t_fix.txt (cargo fix, stderr, the file list)
export const FIX_DIRTY = "  * .gitignore (dirty)\n  * Cargo.lock (dirty)\n  * Cargo.toml (dirty)\n  * src/ (dirty)";
// check/expected/t_fix.txt (cargo fix --allow-dirty)
export const FIX_FIXED = "       Fixed src/main.rs (1 fix)";
// check/expected/t_fix.txt (show src/main.rs)
export const FIX_AFTER = "fn main() {\n    let x = 42;\n    println!(\"{x}\");\n}";
// check/cases/t_clippy_pi/src/main.rs
export const CLIPPY_SRC = "fn main() {\n    let x = 3.1415;\n    let r = 8.0;\n    println!(\"the area of the circle is {}\", x * r * r);\n}";
// check/cases/t_clippy_ok/src/main.rs
export const CLIPPY_OK_SRC = "fn main() {\n    let x = std::f64::consts::PI;\n    let r = 8.0;\n    println!(\"the area of the circle is {}\", x * r * r);\n}";
// check/expected/t_clippy_pi.txt (cargo clippy, stderr)
export const CLIPPY_ERR = "error: approximate value of `f{32, 64}::consts::PI` found\n --> src/main.rs:2:13\n  |\n2 |     let x = 3.1415;\n  |             ^^^^^^\n  |\n  = help: consider using the constant directly\n  = help: for further information visit https://rust-lang.github.io/rust-clippy/rust-1.98.0/index.html#approx_constant\n  = note: `#[deny(clippy::approx_constant)]` on by default";
// check/expected/t_clippy_pi.txt (cargo run -q)
export const AREA_1 = "the area of the circle is 201.056";
// check/expected/t_clippy_ok.txt (cargo run -q)
export const AREA_2 = "the area of the circle is 201.06192982974676";
// check/expected/e_cargo_new.txt (show hello/Cargo.toml)
export const CARGO_NEW_TOML = "[package]\nname = \"hello\"\nversion = \"0.1.0\"\nedition = \"2024\"\n\n[dependencies]";
// check/expected/e_async_no_edition.txt (cargo run, first line)
export const NO_EDITION_WARN = "warning: Cargo.toml: `package.edition` is unspecified, defaulting to `2015` while the latest is `2024`";
// check/cases/e_async_2015/src/main.rs
export const ASYNC_SRC = "fn async(steps: u32) -> u32 {\n    steps * 2\n}\n\nfn main() {\n    let async = async(21);\n    println!(\"{}\", async);\n}";
// check/cases/e_async_2015/Cargo.toml
export const ASYNC_TOML_2015 = "[package]\nname = \"old\"\nversion = \"0.1.0\"\nedition = \"2015\"\n\n[dependencies]";
// check/expected/e_async_2015.txt (cargo run -q)
export const OUT_42 = "42";
// check/expected/e_async_2018.txt (the first of the three errors)
export const ASYNC_ERR_1 = "error: expected identifier, found keyword `async`\n --> src/main.rs:1:4\n  |\n1 | fn async(steps: u32) -> u32 {\n  |    ^^^^^ expected identifier, found keyword\n  |\nhelp: escape `async` to use it as an identifier\n  |\n1 | fn r#async(steps: u32) -> u32 {\n  |    ++";
// check/expected/e_async_2018.txt (last line)
export const ASYNC_ERR_END = "error: could not compile `old` (bin \"old\") due to 3 previous errors";
// check/expected/e_fix_edition.txt (first cargo fix --edition)
export const MIG_15 = "   Migrating src/main.rs from 2015 edition to 2018";
// check/expected/e_fix_edition.txt (first cargo fix --edition)
export const FIXED_4 = "       Fixed src/main.rs (4 fixes)";
// check/expected/e_fix_edition.txt (second run)
export const MIG_18 = "   Migrating src/main.rs from 2018 edition to 2021";
// check/expected/e_fix_edition.txt (third run)
export const MIG_21 = "   Migrating src/main.rs from 2021 edition to 2024";
// check/expected/e_fix_edition.txt (show src/main.rs)
export const ASYNC_FIXED = "fn r#async(steps: u32) -> u32 {\n    steps * 2\n}\n\nfn main() {\n    let r#async = r#async(21);\n    println!(\"{}\", r#async);\n}";
// check/cases/k_match/src/main.rs
export const MATCH_SRC = "fn match(needle: &str, haystack: &str) -> bool {\n    haystack.contains(needle)\n}\n\nfn main() {\n    assert!(match(\"foo\", \"foobar\"));\n}";
// check/expected/k_match.txt (first error, to its caret)
export const MATCH_ERR = "error: expected identifier, found keyword `match`\n --> src/main.rs:1:4\n  |\n1 | fn match(needle: &str, haystack: &str) -> bool {\n  |    ^^^^^ expected identifier, found keyword";
// check/cases/k_raw_match/src/main.rs
export const RAW_MATCH_SRC = "fn r#match(needle: &str, haystack: &str) -> bool {\n    haystack.contains(needle)\n}\n\nfn main() {\n    assert!(r#match(\"foo\", \"foobar\"));\n    println!(\"found\");\n}";
// check/expected/k_raw_match.txt
export const FOUND = "found";
// check/cases/e_link_new_lib/app/src/main.rs
export const NEWLIB_APP = "fn main() {\n    println!(\"{}\", oldlib::retries(3));\n}";
// check/cases/e_link_new_lib/oldlib/src/lib.rs
export const NEWLIB_LIB = "pub fn retries(attempts: u32) -> String {\n    format!(\"tried {} times\", attempts)\n}";
// check/expected/e_link_new_lib.txt
export const TRIED = "tried 3 times";
// check/cases/e_link_try/oldlib/src/lib.rs
export const TRY_LIB = "pub fn try(attempts: u32) -> String {\n    format!(\"tried {} times\", attempts)\n}";
// check/cases/e_link_try/app/src/main.rs
export const TRY_APP = "fn main() {\n    println!(\"{}\", oldlib::try(3));\n}";
// check/expected/e_link_try.txt (the error)
export const TRY_ERR = "error: expected identifier, found reserved keyword `try`\n --> src/main.rs:2:28\n  |\n2 |     println!(\"{}\", oldlib::try(3));\n  |                            ^^^ expected identifier, found reserved keyword\n  |\nhelp: escape `try` to use it as an identifier\n  |\n2 |     println!(\"{}\", oldlib::r#try(3));\n  |                            ++";
// check/cases/e_link_raw_try/app/src/main.rs
export const RAW_TRY_APP = "fn main() {\n    println!(\"{}\", oldlib::r#try(3));\n}";
// check/cases/r_gen_2024/src/main.rs
export const GEN_SRC = "use rand::Rng;\n\nfn main() {\n    let roll: u8 = rand::thread_rng().gen();\n    println!(\"{}\", roll <= u8::MAX);\n}";
// check/expected/r_gen_2024.txt (the error, to its caret)
export const GEN_ERR = "error: expected identifier, found reserved keyword `gen`\n --> src/main.rs:4:39\n  |\n4 |     let roll: u8 = rand::thread_rng().gen();\n  |                                       ^^^ expected identifier, found reserved keyword";
// check/cases/r_gen_raw/src/main.rs
export const GEN_RAW_SRC = "use rand::Rng;\n\nfn main() {\n    let roll: u8 = rand::thread_rng().r#gen();\n    println!(\"{}\", roll <= u8::MAX);\n}";
// check/expected/r_gen_09.txt (first line)
export const GEN_09_WARN = "warning: use of deprecated method `rand::Rng::r#gen`: Renamed to `random` to avoid conflict with the new `gen` keyword in Rust 2024.";
// check/cases/r_gen_09/src/main.rs
export const GEN_09_SRC = "use rand::Rng;\n\nfn main() {\n    let roll: u8 = rand::rng().r#gen();\n    println!(\"{}\", roll <= u8::MAX);\n}";
// check/cases (Cargo.toml edition lines)
export const ED_2015 = "edition = \"2015\"";
// check/cases (Cargo.toml edition lines)
export const ED_2018 = "edition = \"2018\"";
// check/cases (Cargo.toml edition lines)
export const ED_2024 = "edition = \"2024\"";
// check/editor_mock/main.rs (part2/check; compiled with rustc 1.98.1: warns that x needn't be mutable, prints false, true, 42)
export const EDITOR = `fn r#match(needle: &str, haystack: &str) -> bool {
    haystack.contains(needle)
}

fn main() {
    let words = ["async", "try"];
    for w in words {
        println!("{}", r#match(w, "trying"));
    }
    let mut x = 42;
    println!("{x}");
}`;
// check/editor_mock/warn.txt (the warning's first line, as an editor shows it inline)
export const EDITOR_WARN = 'warning: variable does not need to be mutable';

// ------------------------------------------------------------------ not program text (listed, tagged on screen)
// the same if with another brace style and a wider indent
export const IF_ALLMAN = `if w.len() > 3
{
        println!("{w} is long");
}`;
// the source's keyword lists (pp. 434-436), set as a dictionary page
export const KW_IN_USE = ['as', 'async', 'await', 'break', 'const', 'continue', 'crate', 'dyn', 'else', 'enum', 'extern', 'false', 'fn', 'for', 'if', 'impl', 'in', 'let', 'loop', 'match',
  'mod', 'move', 'mut', 'pub', 'ref', 'return', 'Self', 'self', 'static', 'struct', 'super', 'trait', 'true', 'type', 'union', 'unsafe', 'use', 'where', 'while'];
export const KW_RESERVED = ['abstract', 'become', 'box', 'do', 'final', 'gen', 'macro', 'override', 'priv', 'try', 'typeof', 'unsized', 'virtual', 'yield'];
// cargo's status lines with the path and the time cut off (both vary)
export const COMPILING_FIX = '   Compiling myprogram v0.1.0';
export const COMPILING_PI = '   Compiling t-clippy-pi v0.1.0';
export const CHECKING_PI = '    Checking t-clippy-pi v0.1.0';
export const FIN_TRIM = '    Finished `dev` profile [unoptimized + debuginfo] target(s)';
// a few of rand's Rng methods in 0.8.8 and 0.9.5 (src/rng.rs), as a name plate
export const RAND_08 = ['gen', 'gen_range', 'gen_bool'];
export const RAND_09 = ['r#gen', 'gen_range', 'gen_bool'];
export const RAND_09_NEW = ['random', 'random_range', 'random_bool'];

// three places a name goes, each slot left empty (made up, to show where identifiers sit)
export const SLOTS = ['fn ____(needle: &str, haystack: &str) -> bool', 'let ____ = 42;', 'struct Entry { ____: u32 }'];

// the key as you would edit it between two cargo fix --edition runs (2018 and 2024 above are real files)
export const ED_2021 = 'edition = "2021"';

export const ILLUS: Record<string, string> = {
  ED_2021: 'the edition key set to 2021 by hand between runs (not a checked file); card tagged for example',
  SLOTS: 'made-up skeleton lines with an empty name slot (a function, a variable, a field); tagged illustration',
  IF_ALLMAN: 'the formatted if in another brace style and indent; tagged illustration',
  KW_IN_USE: "the source's keyword list (pp. 434-436), not program text; on an illustrated dictionary page",
  KW_RESERVED: "the source's reserved-keyword list (p. 435); on an illustrated dictionary page",
  COMPILING_FIX: "cargo's Compiling line with its path cut off; tagged output trimmed",
  COMPILING_PI: "cargo's Compiling line with its path cut off; tagged output trimmed",
  CHECKING_PI: "cargo's Checking line with its path cut off; tagged output trimmed",
  FIN_TRIM: "cargo's Finished line without its time; tagged output trimmed",
  RAND_08: "method names from rand 0.8.8's Rng trait (not compiled); plate tagged illustration",
  RAND_09: "method names from rand 0.9.5's Rng trait, deprecated there (not compiled); plate tagged illustration",
  RAND_09_NEW: "their 0.9 replacements, from rand 0.9.5's deprecation notes; plate tagged illustration",
};
