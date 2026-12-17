// Every listing, message and output on screen, copied by script from ../../check (cases and recorded outputs,
// rustc/cargo 1.98.1) and ../check (the session run with IGNORE_CASE exported, then unset). Build times are shown
// as 0.00s. Lines shown without their surroundings are listed in ILLUS with the reason, and tagged on screen.
// check/expected/library_split.txt
export const PANIC_MAIN = `thread 'main' (45050861) panicked at src/lib.rs:2:5:
not implemented`;
// check/cases/library_split/src/lib.rs
export const SEARCH_STUB = `pub fn search<'a>(query: &str, contents: &'a str) -> Vec<&'a str> {
    unimplemented!();
}`;
// check/cases/search/src/lib.rs
export const TEST_MOD = `#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn one_result() {
        let query = "duct";
        let contents = "\\
Rust:
safe, fast, productive.
Pick three.";

        assert_eq!(
            vec!["safe, fast, productive."],
            search(query, contents)
        );
    }
}`;
// check/expected/test_unimplemented.txt
export const T_FAILED = "test tests::one_result ... FAILED";
// check/expected/test_unimplemented.txt
export const T_UNIMPL = `thread 'tests::one_result' (45050861) panicked at src/lib.rs:2:5:
not implemented`;
// check/cases/test_empty_vec/src/lib.rs
export const EMPTY_VEC = "vec![]";
// check/expected/test_empty_vec.txt
export const T_EMPTY = `thread 'tests::one_result' (45050861) panicked at src/lib.rs:17:9:
assertion \`left == right\` failed
  left: ["safe, fast, productive."]
 right: []`;
// check/cases/no_lifetimes/src/lib.rs
export const SIG_NONE = "pub fn search(query: &str, contents: &str) -> Vec<&str> {";
// check/cases/search/src/lib.rs
export const SIG = "pub fn search<'a>(query: &str, contents: &'a str) -> Vec<&'a str> {";
// check/cases/lifetime_both/src/lib.rs
export const SIG_BOTH = "pub fn search<'a>(query: &'a str, contents: &'a str) -> Vec<&'a str> {";
// check/expected/no_lifetimes.txt
export const E0106 = `error[E0106]: missing lifetime specifier
 --> src/lib.rs:1:51
  |
1 | pub fn search(query: &str, contents: &str) -> Vec<&str> {
  |                      ----            ----         ^ expected named lifetime parameter`;
// check/expected/no_lifetimes.txt
export const E0106_HELP = `help: consider introducing a named lifetime parameter
  |
1 | pub fn search<'a>(query: &'a str, contents: &'a str) -> Vec<&'a str> {
  |              ++++         ++                 ++              ++`;
// check/cases/lifetime_both/src/main.rs
export const CALLER = `fn main() {
    let contents = String::from("safe, fast, productive.");
    let results;
    {
        let query = String::from("duct");
        results = search(&query, &contents);
    }
    println!("{results:?}");
}`;
// check/expected/lifetime_both.txt
export const E0597_HEAD = `error[E0597]: \`query\` does not live long enough
  --> src/main.rs:8:26
   |`;
// check/expected/lifetime_both.txt
export const E0597_BODY = ` 8 |         results = search(&query, &contents);
   |                          ^^^^^^ borrowed value does not live long enough
 9 |     }
   |     - \`query\` dropped here while still borrowed`;
// ../check/expected.txt
export const CALLER_CMD = "cargo run";
// check/expected/lifetime_contents.txt
export const CALLER_OUT = "[\"safe, fast, productive.\"]";
// check/cases/lines_only/src/lib.rs
export const LINES_FN = `pub fn search<'a>(query: &str, contents: &'a str) -> Vec<&'a str> {
    for line in contents.lines() {
        // do something with line
    }
}`;
// check/expected/lines_only.txt
export const E0308_HEAD = `error[E0308]: mismatched types
 --> src/lib.rs:2:5`;
// check/expected/lines_only.txt
export const E0308_BODY = `4 | |     }
  | |_____^ expected \`Vec<&str>\`, found \`()\``;
// OUTLINE.md S3.2; the middle of check/cases/search
export const CONTAINS_IF = `if line.contains(query) {
    // do something with line
}`;
// check/cases/search/src/lib.rs
export const SEARCH_FN = `pub fn search<'a>(query: &str, contents: &'a str) -> Vec<&'a str> {
    let mut results = Vec::new();

    for line in contents.lines() {
        if line.contains(query) {
            results.push(line);
        }
    }

    results
}`;
// check/expected/search.txt
export const T_OK = "test tests::one_result ... ok";
// check/expected/search.txt
export const T_OK_RESULT = "test result: ok. 1 passed; 0 failed; …";
// ../check/expected.txt
export const FROG_CMD = "cargo run -- frog poem.txt";
// check/expected/search.txt
export const FROG_OUT = "How public, like a frog";
// ../check/expected.txt
export const BODY_CMD = "cargo run -- body poem.txt";
// check/expected/search.txt
export const BODY_OUT = `I'm nobody! Who are you?
Are you nobody, too?
How dreary to be somebody!`;
// ../check/expected.txt
export const MONO_CMD = "cargo run -- monomorphization poem.txt";
// check/cases/ci_search/src/lib.rs
export const CS_HEAD = `fn case_sensitive() {
    let query = "duct";
    let contents = "\\`;
// check/cases/ci_search/src/lib.rs
export const CS_TAIL = "Duct tape.\";";
// check/cases/ci_search/src/lib.rs
export const CI_HEAD = `fn case_insensitive() {
    let query = "rUsT";
    let contents = "\\`;
// check/cases/ci_search/src/lib.rs
export const CI_TAIL = "Trust me.\";";
// check/cases/ci_search/src/lib.rs
export const CI_ASSERT = `vec!["Rust:", "Trust me."],
search_case_insensitive(query, contents)`;
// check/expected/ci_test_first.txt
export const E0425 = `error[E0425]: cannot find function \`search_case_insensitive\` in this scope
  --> src/lib.rs:43:13
   |
43 |             search_case_insensitive(query, contents)
   |             ^^^^^^^^^^^^^^^^^^^^^^^ not found in this scope`;
// check/cases/ci_search/src/lib.rs
export const CI_FN = `pub fn search_case_insensitive<'a>(
    query: &str,
    contents: &'a str,
) -> Vec<&'a str> {
    let query = query.to_lowercase();
    let mut results = Vec::new();

    for line in contents.lines() {
        if line.to_lowercase().contains(&query) {
            results.push(line);
        }
    }

    results
}`;
// check/expected/ci_no_ampersand.txt
export const E0277_HEAD = "error[E0277]: the trait bound `String: Pattern` is not satisfied";
// check/expected/ci_no_ampersand.txt
export const E0277_HELP = `help: consider borrowing here
   |
21 |         if line.to_lowercase().contains(&query) {
   |                                         +`;
// check/expected/ci_search.txt
export const CI_OK = `test tests::case_insensitive ... ok
test tests::case_sensitive ... ok`;
// check/expected/ci_search.txt
export const CI_OK_RESULT = "test result: ok. 2 passed; 0 failed; …";
// check/cases/unicode_case/src/main.rs
export const UNI_CONTENTS = "let contents = \"Straße\\nSTRASSE\\nÉCOLE\";";
// check/cases/unicode_case/src/main.rs
export const UNI_CALL = "println!(\"{:?}\", search_case_insensitive(\"strasse\", contents));";
// check/expected/unicode_case.txt
export const UNI_OUT = "[\"STRASSE\"]";
// check/expected/unicode_case.txt
export const UNI_OUT_E = "[\"ÉCOLE\"]";
// check/cases/env_var/src/main.rs
export const USE_BOTH = "use minigrep::{search, search_case_insensitive};";
// check/cases/env_var/src/main.rs
export const CONFIG = `struct Config {
    query: String,
    file_path: String,
    ignore_case: bool,
}`;
// check/cases/env_var/src/main.rs
export const RUN_IF = `let results = if config.ignore_case {
    search_case_insensitive(&config.query, &contents)
} else {
    search(&config.query, &contents)
};`;
// check/expected/ignore_case_missing.txt
export const E0063 = `error[E0063]: missing field \`ignore_case\` in initializer of \`Config\`
  --> src/main.rs:53:12
   |
53 |         Ok(Config { query, file_path })
   |            ^^^^^^ missing \`ignore_case\``;
// check/cases/env_var/src/main.rs
export const IS_OK = "let ignore_case = env::var(\"IGNORE_CASE\").is_ok();";
// check/expected/env_var.txt
export const TO_CMD = "cargo run -- to poem.txt";
// check/expected/env_var.txt
export const TO_OUT = `Are you nobody, too?
How dreary to be somebody!`;
// ../check/expected.txt
export const IC1_CMD = "IGNORE_CASE=1 cargo run -- to poem.txt";
// check/expected/../part2/check/expected.txt
export const IC0_CMD = "IGNORE_CASE=0 cargo run -- to poem.txt";
// check/expected/env_var.txt
export const IC_OUT = `Are you nobody, too?
How dreary to be somebody!
To tell your name the livelong day
To an admiring bog!`;
// ../check/expected.txt
export const UNSET_CMD = "unset IGNORE_CASE";
// OUTLINE.md S5.5 (copied from the source; not run, no PowerShell here)
export const PS_LINES = `PS> $Env:IGNORE_CASE=1; cargo run -- to poem.txt
PS> Remove-Item Env:IGNORE_CASE`;
// check/expected/stderr.txt
export const REDIR_CMD = "cargo run > output.txt";
// check/expected/env_var.txt
export const REDIR_SCREEN_OLD = `    Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.00s
     Running \`target/debug/minigrep\``;
// check/expected/env_var.txt
export const PROBLEM = "Problem parsing arguments: not enough arguments";
// check/cases/stderr/src/main.rs
export const EPRINT_1 = "eprintln!(\"Problem parsing arguments: {err}\");";
// check/cases/stderr/src/main.rs
export const EPRINT_2 = "eprintln!(\"Application error: {e}\");";
// check/expected/stderr.txt
export const REDIR_SCREEN_NEW = `    Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.00s
     Running \`target/debug/minigrep\`
Problem parsing arguments: not enough arguments`;
// check/expected/stderr.txt
export const GOOD_CMD = "cargo run -- to poem.txt > output.txt";
// check/expected/stderr.txt
export const GOOD_SCREEN = `    Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.00s
     Running \`target/debug/minigrep to poem.txt\``;

export const ILLUS = {
  T_OK_RESULT: 'the real line, cut after the failed count; tagged "output trimmed"',
  CI_OK_RESULT: 'the real line, cut after the failed count; tagged "output trimmed"',
};
