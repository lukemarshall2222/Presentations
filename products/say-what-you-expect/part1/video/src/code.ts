// Every listing and output on screen, copied from ../../check/cases and ../../check/expected (rustc/cargo 1.98.1),
// plus ../check/minus_fifty for the `a - 50` body. tools/verify-code.mjs checks each string. Nothing is typed from memory.

// ---- cases/add_two, add_two_ten, add_two_bug; part1/check/minus_fifty
export const ADD_TWO = `pub fn add_two(a: u64) -> u64 {
    a + 2
}`;
export const ADD_TWO_TEN = `pub fn add_two(a: u64) -> u64 {
    a + 10
}`;
export const ADD_TWO_M50 = `pub fn add_two(a: u64) -> u64 {
    a - 50
}`;
export const ADD_TWO_BUG = `pub fn add_two(a: u64) -> u64 {
    a + 3
}`;
export const BODIES = {two: 'a + 2', ten: 'a + 10', m50: 'a - 50'};
// expected/add_two_str.txt
export const E0308_LABEL = '6 |     add_two(String::from("3"))\n  |     ------- ^^^^^^^^^^^^^^^^^ expected `u64`, found `String`';
export const e0308 = () => E0308_LABEL.slice(E0308_LABEL.indexOf('expected'));

// ---- expected/new_lib.txt: cargo new adder --lib, and its first run
export const NEW_LIB = `pub fn add(left: u64, right: u64) -> u64 {
    left + right
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn it_works() {
        let result = add(2, 2);
        assert_eq!(result, 4);
    }
}`;
export const HELPER = '    fn helper() { … }';
export const IT_WORKS = `#[test]
fn it_works() {
    let result = add(2, 2);
    assert_eq!(result, 4);
}`;
export const RUN_1 = ['running 1 test', 'test tests::it_works ... ok', '', 'test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s'];
export const DOC_0 = ['running 0 tests', '', 'test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s'];
export const DOC_HEAD = '   Doc-tests adder';

// ---- cases/another, expected/another.txt (the thread id is from a real run)
export const EXPLORATION = `#[test]
fn exploration() {
    let result = add(2, 2);
    assert_eq!(result, 4);
}`;
export const ANOTHER = `#[test]
fn another() {
    panic!("Make this test fail");
}`;
export const ANOTHER_PANIC = 'panic!("Make this test fail");';
export const ANOTHER_RUN = ['running 2 tests', 'test tests::another ... FAILED', 'test tests::exploration ... ok', '', 'failures:', '',
  '---- tests::another stdout ----', '', "thread 'tests::another' (75013240) panicked at src/lib.rs:17:9:", 'Make this test fail',
  'note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace', '', '', 'failures:', '    tests::another', '',
  'test result: FAILED. 1 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s'];
export const RERUN = 'error: test failed, to rerun pass `--lib`';

// ---- cases/rect_two, rect_bug, no_glob
export const CAN_HOLD = `fn can_hold(&self, other: &Rectangle) -> bool {
    self.width > other.width && self.height > other.height
}`;
export const CAN_HOLD_BUG = `fn can_hold(&self, other: &Rectangle) -> bool {
    self.width < other.width && self.height > other.height
}`;
export const RECT_OUTER = `#[derive(Debug)]
struct Rectangle {
    width: u32,
    height: u32,
}

impl Rectangle {
    fn can_hold(&self, other: &Rectangle) -> bool {
        self.width > other.width && self.height > other.height
    }
}`;
export const TEST_LARGER = `#[test]
fn larger_can_hold_smaller() {
    let larger = Rectangle {
        width: 8,
        height: 7,
    };
    let smaller = Rectangle {
        width: 5,
        height: 1,
    };

    assert!(larger.can_hold(&smaller));
}`;
export const MOD_OPEN = `mod tests {
    use super::*;

    #[test]
    fn larger_can_hold_smaller() {
        let larger = Rectangle {`;
export const ASSERT_LARGER = 'assert!(larger.can_hold(&smaller));';
export const ASSERT_NOT = 'assert!(!smaller.can_hold(&larger));';
export const TWO_PASS = ['running 2 tests', 'test tests::larger_can_hold_smaller ... ok', 'test tests::smaller_cannot_hold_larger ... ok'];
export const TWO_PASS_SUM = 'test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s';
export const E0422 = 'error[E0422]: cannot find struct, variant or union type `Rectangle` in this scope';
export const RECT_BUG_AT = "thread 'tests::larger_can_hold_smaller' (TID) panicked at src/lib.rs:28:9:";
export const RECT_BUG_MSG = 'assertion failed: larger.can_hold(&smaller)';

// ---- cases/add_two*, the comparisons
export const IT_ADDS_TWO = `#[test]
fn it_adds_two() {
    let result = add_two(2);
    assert_eq!(result, 4);
}`;
export const ASSERT_PLAIN = 'assert!(result == 4);';
export const ASSERT_EQ = 'assert_eq!(result, 4);';
export const ASSERT_EQ_SWAP = 'assert_eq!(4, result);';
export const MSG_PLAIN = ['assertion failed: result == 4'];
export const MSG_EQ = ['assertion `left == right` failed', '  left: 5', ' right: 4'];
export const MSG_SWAP = ['assertion `left == right` failed', '  left: 4', ' right: 5'];
export const ASSERT_NE = 'assert_ne!(output, input);';
export const POINT_BARE = `struct Point {
    x: i32,
    y: i32,
}`;
export const POINT = `#[derive(PartialEq, Debug)]
struct Point {
    x: i32,
    y: i32,
}`;
export const SAME_POINT = `let a = Point { x: 1, y: 2 };
let b = Point { x: 1, y: 3 };
assert_eq!(a, b);`;
export const E0369 = 'error[E0369]: binary operation `==` cannot be applied to type `Point`';
export const E0277 = "error[E0277]: `Point` doesn't implement `Debug`";
export const POINT_MSG = ['assertion `left == right` failed', '  left: Point { x: 1, y: 2 }', ' right: Point { x: 1, y: 3 }'];

// ---- cases/greeting*
export const GREETING = `pub fn greeting(name: &str) -> String {
    format!("Hello {name}!")
}`;
export const GREETING_BUG = `pub fn greeting(name: &str) -> String {
    String::from("Hello!")
}`;
export const GREETING_TEST = `let result = greeting("Carol");
assert!(result.contains("Carol"));`;
export const CONTAINS = 'assert!(result.contains("Carol"));';
export const ASSERT_MSG = `assert!(
    result.contains("Carol"),
    "Greeting did not contain name, value was \`{result}\`"
);`;
export const GREET_DEFAULT = 'assertion failed: result.contains("Carol")';
export const GREET_CUSTOM = 'Greeting did not contain name, value was `Hello!`';

// ---- cases/guess*
export const GUESS_NEW = `pub fn new(value: i32) -> Guess {
    if value < 1 || value > 100 {
        panic!("Guess value must be between 1 and 100, got {value}.");
    }

    Guess { value }
}`;
export const GUESS_NEW_BUG = `pub fn new(value: i32) -> Guess {
    if value < 1 {
        panic!("Guess value must be between 1 and 100, got {value}.");
    }

    Guess { value }
}`;
export const GUESS_TEST = `#[test]
#[should_panic]
fn greater_than_100() {
    Guess::new(200);
}`;
export const GUESS_OK = 'test tests::greater_than_100 - should panic ... ok';
export const GUESS_BAD = 'test tests::greater_than_100 - should panic ... FAILED';
export const GUESS_NOTE = 'note: test did not panic as expected at src/lib.rs:21:8';
export const GUESS_TWO = `if value < 1 {
    panic!(
        "Guess value must be greater than or equal to 1, got {value}."
    );
} else if value > 100 {
    panic!(
        "Guess value must be less than or equal to 100, got {value}."
    );
}`;
export const GUESS_SWAPPED = `if value < 1 {
    panic!(
        "Guess value must be less than or equal to 100, got {value}."
    );
} else if value > 100 {
    panic!(
        "Guess value must be greater than or equal to 1, got {value}."
    );
}`;
export const GUESS_EXPECTED = `#[test]
#[should_panic(expected = "less than or equal to 100")]
fn greater_than_100() {
    Guess::new(200);
}`;
export const SWAP_NOTES = ['note: panic did not contain expected string',
  '      panic message: "Guess value must be greater than or equal to 1, got 200."',
  ' expected substring: "less than or equal to 100"'];
export const WANT = 'less than or equal to 100';
export const MSG_200 = 'Guess value must be less than or equal to 100, got 200.';

// ---- cases/result_*
export const RESULT_TEST = `#[test]
fn it_works() -> Result<(), String> {
    let result = add(2, 2);

    if result == 4 {
        Ok(())
    } else {
        Err(String::from("two plus two does not equal four"))
    }
}`;
export const RESULT_ERR = 'Error: "two plus two does not equal four"';
export const QUESTION = `#[test]
fn adds_parsed_numbers() -> Result<(), std::num::ParseIntError> {
    let left: u64 = "two".parse()?;
    assert_eq!(add(left, 2), 4);
    Ok(())
}`;
export const PARSE_ERR = 'Error: ParseIntError { kind: InvalidDigit }';
export const SHOULD_PANIC_ERR = 'error: functions using `#[should_panic]` must return `()`';
export const IS_ERR = `let value = "two".parse::<u64>();
assert!(value.is_err());`;
export const CHECKS_NOTHING = `#[test]
fn checks_nothing() {
    let _ = add(2, 2);
}`;

export const ILLUS: Record<string, string> = {
  BODIES: 'the three bodies as short labels painted on the cars; each is a line of a compiled function above',
  HELPER: "an ordinary function in the tests module, drawn only; tagged 'illustration'",
  ASSERT_NE: "the day-of-the-week example, which is described but never written out; tagged 'for example'",
  WANT: 'the expected text alone, a piece of GUESS_EXPECTED and MSG_200',
  MSG_200: "the correct message as 200 would print it (the format string is in GUESS_TWO; a passing should_panic test prints no message); tagged 'for example'",
};
