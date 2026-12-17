// Every listing, compiler message and output on screen, copied from ../../check (cases and expected, rustc/cargo
// 1.98.1) and ../check (this video's extra recordings). Trimmed or drawn text is listed in ILLUS.

// check/cases/three
export const ADD_TWO_TEST = `    #[test]
    fn add_two_and_two() {
        let result = add_two(2);
        assert_eq!(result, 4);
    }`;
export const NAMES = ['add_two_and_two', 'add_three_and_two', 'one_hundred'];

// part2/check/expected.txt: the two programs' own help
export const HELP_CARGO = 'Execute all unit and integration tests and build examples of a local package'; // soft-wrapped on screen
export const HELP_TEST = 'Usage: … [OPTIONS] [FILTERS...]';

// check/cases/clash
export const WRITES_ONE = `    #[test]
    fn writes_one() {
        let read = write_then_read("test-output.txt", "one", 0);
        assert_eq!(read, "one");
    }`;
export const WRITES_TWO = `    #[test]
    fn writes_two() {
        let read = write_then_read("test-output.txt", "two", 200);
        assert_eq!(read, "two");
    }`;
// check/expected/clash.txt
export const CLASH_FAIL = ['assertion `left == right` failed', '  left: "two"', ' right: "one"'];
export const ONE_FAILED = 'test tests::writes_one ... FAILED';
export const TWO_OK = 'test tests::writes_two ... ok';
// part2/check/expected.txt: the two runs' times
export const RUN_TOGETHER = 'test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.61s';
export const RUN_SERIAL = 'test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 1.01s';

// check/cases/prints, check/expected/prints.txt
export const PRINTS_FN = `fn prints_and_returns_10(a: i32) -> i32 {
    println!("I got the value {a}");
    10
}`;
export const PRINTS_HEAD = ['running 2 tests', 'test tests::this_test_will_fail ... FAILED', 'test tests::this_test_will_pass ... ok', ''];
export const PRINTS_FAIL = ['failures:', '', '---- tests::this_test_will_fail stdout ----', 'I got the value 8', '',
  "thread 'tests::this_test_will_fail' (75021866) panicked at src/lib.rs:19:9:", 'assertion `left == right` failed', '  left: 10', ' right: 5'];
export const PRINTS_SUCC = ['successes:', '', '---- tests::this_test_will_pass stdout ----', 'I got the value 4'];

// check/expected/three.txt
export const RUN_100 = ['running 1 test', 'test tests::one_hundred ... ok', '',
  'test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 2 filtered out; finished in 0.00s'];
export const TWO_NAMES_ERR = ["error: unexpected argument 'add_two_and_two' found", '', 'Usage: cargo test [OPTIONS] [TESTNAME] [-- [ARGS]...]'];
export const TWO_NAMES_OK = ['running 2 tests', 'test tests::add_two_and_two ... ok', 'test tests::one_hundred ... ok'];
export const TWO_NAMES_SUM = 'test result: ok. 2 passed; … 1 filtered out; …';
export const FILTER_ADD_SUM = 'test result: ok. 2 passed; … 1 filtered out; …';
export const FILTER_TESTS_SUM = 'test result: ok. 3 passed; … 0 filtered out; …';

// check/cases/ignored, check/expected/ignored.txt
export const IGNORED_SRC = `    #[test]
    fn it_works() {
        let result = add(2, 2);
        assert_eq!(result, 4);
    }

    #[test]
    #[ignore]
    fn expensive_test() {
        // code that takes an hour to run
    }`;
export const IGNORED_RUN = ['running 2 tests', 'test tests::expensive_test ... ignored', 'test tests::it_works ... ok'];
export const IGNORED_SUM = 'test result: ok. 1 passed; 0 failed; 1 ignored; …';
export const ONLY_IGNORED = ['running 1 test', 'test tests::expensive_test ... ok'];
export const ONLY_IGNORED_SUM = 'test result: ok. 1 passed; … 1 filtered out; …';
export const INCLUDE_IGNORED = ['running 2 tests', 'test tests::expensive_test ... ok', 'test tests::it_works ... ok'];
export const INCLUDE_IGNORED_SUM = 'test result: ok. 2 passed; … 0 filtered out; …';

// check/cases/cfg_test, check/expected/cfg_test.txt
export const CFG_SRC = `pub fn add(left: u64, right: u64) -> u64 {
    left + right
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn it_works() {
        let result: u64 = "four";
        assert_eq!(result, add(2, 2));
    }
}`;
export const CFG_BUILD = ['   Compiling adder v0.1.0 (.)', '    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.05s'];
export const CFG_ERR = `error[E0308]: mismatched types
  --> src/lib.rs:11:27
   |
11 |         let result: u64 = "four";
   |                     ---   ^^^^^^ expected \`u64\`, found \`&str\`
   |                     |
   |                     expected due to this`;

// check/cases/private, check/expected/private.txt
export const PRIVATE_SRC = `pub fn add_two(a: u64) -> u64 {
    internal_adder(a, 2)
}

fn internal_adder(left: u64, right: u64) -> u64 {
    left + right
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn internal() {
        let result = internal_adder(2, 2);
        assert_eq!(result, 4);
    }
}`;
export const PRIVATE_OK = 'test tests::internal ... ok';

// part2/check/expected.txt: the project trees
export const TREE = `adder
├── Cargo.toml
├── src
│   └── lib.rs
└── tests
    └── integration_test.rs`;
export const TREE_COMMON = `└── tests
    ├── common.rs
    └── integration_test.rs`;
export const TREE_MOD = `└── tests
    ├── common
    │   └── mod.rs
    └── integration_test.rs`;

// check/cases/integration, check/expected/integration_private.txt
export const USE_ADD_TWO = 'use adder::add_two;';
export const PUB_ADD_TWO = 'pub fn add_two(a: u64) -> u64 {';
export const USE_PRIVATE = 'use adder::internal_adder;';
export const E0603 = `error[E0603]: function \`internal_adder\` is private
 --> tests/integration_test.rs:1:12
  |
1 | use adder::internal_adder;
  |            ^^^^^^^^^^^^^^ private function`;

// check/expected/unit_fails.txt; the path of each test program is trimmed from the `Running` lines
export const RUN_UNIT = '     Running unittests src/lib.rs';
export const RUN_INT = '     Running tests/integration_test.rs';
export const RUN_COMMON = '     Running tests/common.rs';
export const RUN_DOC = '   Doc-tests adder';
export const UNIT_FAILED = 'test tests::internal ... FAILED';
export const INT_FAILED = 'test it_adds_two ... FAILED';
export const TO_RERUN = 'error: test failed, to rerun pass `--lib`';
export const RUNNING_0 = 'running 0 tests';
export const RUNNING_1 = 'running 1 test';

// check/expected/integration.txt
export const INT_OK = 'test it_adds_two ... ok';
export const INT_SUM = 'test result: ok. 1 passed; 0 failed; …';

// check/cases/common_rs, common_mod
export const COMMON_RS = `pub fn setup() {
    // setup code specific to your library's tests would go here
}`;
export const COMMON_TEST = `use adder::add_two;

mod common;

#[test]
fn it_adds_two() {
    common::setup();

    let result = add_two(2);
    assert_eq!(result, 4);
}`;

// check/expected/binary_only.txt
export const E0432 = `error[E0432]: unresolved import \`adder\`
 --> tests/integration_test.rs:1:5
  |
1 | use adder::add_two;
  |     ^^^^^ use of unresolved module or unlinked crate \`adder\``;

// check/cases/thin_main, check/expected/thin_main.txt
export const THIN_LIB = `pub fn add_two(a: u64) -> u64 {
    a + 2
}`;
export const THIN_MAIN = `use adder::add_two;

fn main() {
    println!("{}", add_two(2));
}`;
export const THIN_PRINT = '    println!("{}", add_two(2));';
export const THIN_OUT = '4';

const SUM = 'a real summary line with some counts cut to "…"; tagged "output trimmed" on screen';
const RUN = 'a real `Running` line without the path of the test program it starts; tagged "output trimmed" on screen';
export const ILLUS: Record<string, string> = {
  HELP_TEST: 'the real usage line without the path of the test program; tagged "output trimmed" on screen',
  NAMES: 'the three test names alone, as written on the set list',
  TWO_NAMES_SUM: SUM, FILTER_ADD_SUM: SUM, FILTER_TESTS_SUM: SUM, IGNORED_SUM: SUM, ONLY_IGNORED_SUM: SUM,
  INCLUDE_IGNORED_SUM: SUM, INT_SUM: SUM,
  RUN_UNIT: RUN, RUN_INT: RUN, RUN_COMMON: RUN,
};
