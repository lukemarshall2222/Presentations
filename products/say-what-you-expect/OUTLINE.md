# Say What You Expect *(working title)*
### Automated tests in Rust, in two parts: how to write a test that says what your code should do, and how to choose which tests run and where they live

*An outline for two videos on *The Rust Programming Language*, 3rd edition (Rust 1.85, edition 2024), "Writing Automated Tests": `material/The-Rust-PL.pdf`, PDF pp. 187–207. Builder tags like *[p. 189]* name the source pages, for the builder only. Every program, test run and compiler message on screen was compiled and run with rustc/cargo 1.98.1. `check/check.py` rebuilds all 44 cases in a scratch copy and diffs against `check/expected/`: 44/44 match.*

Rendered videos (Remotion, 1920×1080) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.
- **Two videos, each standalone.**
  - ***Say What You Expect*** (Part 1 here, ~12 min): what tests can and can't show; `#[test]` and `cargo test`; reading a pass and a failure; `assert!`, `assert_eq!`, `assert_ne!`; custom messages; `should_panic`; tests that return `Result`.
  - ***Which Tests, and Where*** (Part 2 here, ~12 min): parallel runs and shared state; captured output; running tests by name; `#[ignore]`; unit tests, `#[cfg(test)]` and private functions; integration tests in `tests/`; sharing helpers; binary crates.

  "Part 1" and "Part 2" are labels for the builder. Neither video says them, and neither mentions the other. The second recaps in one beat what a test is.
- **It never points at its source.** Not "the book", "chapter", "listing", "appendix", or a section name. No forward references: the source's pointers to documentation tests, running subsets of tests and the next project are dropped or answered on the spot.
- **Code, commands and output are exact,** as rustc/cargo 1.98.1 prints them today (Appendix A lists every difference from the printed text). Details that change from run to run (thread ids, hashes, times, the order of the test lines) are labelled *yours will differ* where they're on screen long enough to read. Anything drawn that isn't real output, or code that isn't in the source, is tagged *illustration* or *for example*.
- **Short gaps between scenes:** about 0.6 s, with no end holds. Each video has **three pause beats**, each with the 4-second countdown ring.
- **One animation per slide,** written under its beat. One moving idea at a time, moving only while the narration is on it. During a countdown only the question and the ring show. No signature device repeats within a video, across the two, or from earlier outlines in `products/` (grepped; replacements are in Appendix F). The exceptions are the named recurring elements, and callbacks named as such.
- **Heavy effects, each used once, for one meaning:**
  - **Part 1:**
    - `gridlines`, the summary line read as a measurement, field by field (S2-3);
    - `zoomBlur`, the moment a test panics (S3-1);
    - `lensBlur`, outer code that isn't in scope yet (S4-2);
    - `thermalVision`, the two values a failed `assert_eq!` gives off (S5-2);
    - `noiseDisplacement`, a result nobody can predict (S5-4);
    - `cornerPin`, the expected text pinned onto the panic message (S7-4).
  - **Part 2:**
    - `whiteNoise`, two tests writing over each other (S2-2);
    - `regionBlur`, output that was captured (S3-1);
    - `glow`, the part of a name that matched the filter (S4-3);
    - `rings`, the whole library heard from outside (S5-1);
    - `venetianBlinds`, the tests module shut out of a normal build (S5-2);
    - `shine`, the few lines left in a thin `main.rs` (S8-2).
- **Mono rules:** ⇒ never ⟹; 1/2 never ½. Check `::`, `--`, `==`, `!=`, `#[…]`, `?`, `├──` and rustc's gutter in JetBrains Mono. Ligatures stay off, so that `--` reads as two hyphens.

---

## 0. Production frame

| | Part 1 · *Say What You Expect* | Part 2 · *Which Tests, and Where* |
|---|---|---|
| **Target runtime** | ≈ 12 min: 10 sections, 28 beats, about 9,900 characters at the real eleven_v4 rate (about 14 characters a second) | ≈ 12 min: 10 sections, 24 beats, about 9,800 characters |
| **Assumed audience** | Has written a little Rust: functions, structs, methods, `panic!`, `Result`, `cargo run`. | Same, and knows what a module and `pub` are. `#[test]` and `assert_eq!` get a 20-second recap. |
| **Thesis** | The compiler checks that the types fit, not that the code does what you meant. A test says what you meant: set something up, run the code, assert what you expect. `#[test]` marks the function and `cargo test` runs it. A test fails if it panics, and the assert macros panic for you; `assert_eq!` and `assert_ne!` also show both values. You can test that code panics, and with which message, and a test can return `Result` and use `?`. A test only checks what you wrote down, so write down exactly what you expect. | `cargo test` runs everything, at the same time, and hides what passing tests print. Each of those defaults can be changed, most of them after a `--`. You can pick tests by any part of their name, and set slow ones aside. Unit tests sit beside the code and can reach its private parts; integration tests sit in `tests/`, where each file is its own crate that sees only the public interface. |
| **One-line answer** | Set up, run, then say exactly what you expect. | Unit tests inside, integration tests outside, and a name to pick any of them. |

**Terminology** (say each once, where it first appears):
- **Part 1:** correctness; test function; attribute (as "a note attached to a piece of code"); test runner; test module; assertion; `assert!`; glob (as "everything in it"); `assert_eq!`, `assert_ne!`; left and right; `PartialEq`, `Debug`, derive; custom failure message; `should_panic`, `expected`; substring; `is_err`.
- **Part 2:** test program (the source says "test binary"); the separator `--`; thread; running in parallel; shared state; captured output; filter; filtered out; ignored; unit test; integration test; configuration (`cfg`); public interface; crate; `--test`; binary crate and library crate.

### Notation on screen: the Rust series' visual language
- **Palette** (the Remotion kit's `C`):
  - ground #16181d, panel #1f232b, text #f3efe6, dim #a3a9b6;
  - blue #6aa9ff, violet #b39dff, teal #5ec4b6, gold #ffbf5e, red #ff6b6b, green #5fd99a, orange #e08a5b, slate #9aa3b5.
- **Colour roles:**
  - Rust keywords (`fn`, `let`, `use`, `mod`, `pub`, `impl`, `struct`) violet;
  - types and variants (`u64`, `Rectangle`, `Guess`, `Result<(), String>`, `Ok`, `Err`) teal;
  - values and literals gold;
  - functions and macros (`add_two`, `can_hold`, `assert_eq!`) blue;
  - attributes (`#[test]`, `#[should_panic]`, `#[ignore]`, `#[cfg(test)]`) orange;
  - compiler errors, panics and `FAILED` red; warnings gold; `ok` and successful runs green;
  - terminal panels on a darker ground (#101216).
- **Recurring elements:**
  1. **the Rust code card;**
  2. **the terminal card**, holding the command and its real output;
  3. **the compiler message card**, laid out as rustc prints it, with its `-->` line, gutter, underlines and labels;
  4. **the countdown ring;**
  5. **the verdict tab**, these two videos' own sign for a test's result: a small tab on the right edge of a test's card, green `ok`, red `FAILED`, or gold `ignored`. It appears wherever a test is shown with its result, and it only ever says what the terminal says.
- **Worlds:**
  - Part 1 draws its few metaphors from **a crash-test lab**: the impact barrier, checkered targets, the run-up rail, the measuring grid, sensor leads, a belt pretensioner.
  - Part 2 uses **a sound check at a small venue**: the set list, the stage box, channel strips, the solo button, headphones, the stage door, the box office, pedals in a row.

  Neither world is used by any earlier outline (grepped).
- **Never more than about 4 lines of text** besides a code, terminal or compiler card.

### Running examples (all compiled and run with rustc/cargo 1.98.1; `check/`)
Blank lines are restored where the PDF's typesetting dropped them; the panic line numbers depend on them. Where `cargo test` on screen shows only the unit-test part, the empty `Doc-tests` section is trimmed and labelled so.

- **Part 1:**
  - **`add_two` written wrong:** with `a + 10` in the body it compiles without a word. Passing it `String::from("3")` gives (*for example*):
    ```text
    error[E0308]: mismatched types
     --> src/lib.rs:6:13
      |
    6 |     add_two(String::from("3"))
      |     ------- ^^^^^^^^^^^^^^^^^ expected `u64`, found `String`
      |     |
      |     arguments to this function are incorrect
    ```
  - **The generated library:** `cargo new adder --lib` writes `add` and a `tests` module with `it_works`. `cargo test`:
    ```text
    running 1 test
    test tests::it_works ... ok

    test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

       Doc-tests adder

    running 0 tests

    test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
    ```
  - **`another`,** a second test that calls `panic!("Make this test fail")`:
    ```text
    running 2 tests
    test tests::another ... FAILED
    test tests::exploration ... ok

    failures:

    ---- tests::another stdout ----

    thread 'tests::another' (75013240) panicked at src/lib.rs:17:9:
    Make this test fail
    note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace


    failures:
        tests::another

    test result: FAILED. 1 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

    error: test failed, to rerun pass `--lib`
    ```
    The number in parentheses is the thread's id (*yours will differ*). The exit status is 101.
  - **A test with no assertion** (*for example*): it calls `add(2, 2)`, checks nothing, and passes.
  - **`Rectangle` and `can_hold`,** an 8×7 and a 5×1:
    - `larger_can_hold_smaller` and `smaller_cannot_hold_larger` both pass;
    - with `<` in place of `>` for the widths, `larger_can_hold_smaller` fails at `src/lib.rs:28:9` with `assertion failed: larger.can_hold(&smaller)`, and the other still passes;
    - without `use super::*;` (*for example*): ``error[E0422]: cannot find struct, variant or union type `Rectangle` in this scope``, twice.
  - **`it_adds_two` with the body changed to `a + 3`,** at `src/lib.rs:12:9`:
    ```text
    assertion `left == right` failed
      left: 5
     right: 4
    ```
    - `assert_eq!(4, result)` gives `left: 4`, `right: 5`;
    - `assert!(result == 4)` gives only `assertion failed: result == 4` (*for example*).
  - **`assert_ne!(result, 2)`** on an `add_two` that adds 0 (*for example*): ``assertion `left != right` failed``, `left: 2`, `right: 2`.
  - **`Point` with no derives** (*for example*): `assert_eq!` on two of them gives E0369 (``binary operation `==` cannot be applied to type `Point` ``) and E0277 (`` `Point` doesn't implement `Debug` ``). With `#[derive(PartialEq, Debug)]` it compiles, and fails with `left: Point { x: 1, y: 2 }`, `right: Point { x: 1, y: 3 }`.
  - **`greeting` that forgets the name,** at `src/lib.rs:12:9`:
    - default message: `assertion failed: result.contains("Carol")`;
    - custom message: ``Greeting did not contain name, value was `Hello!` ``.
  - **`Guess`,** values from 1 to 100:
    - passing: `test tests::greater_than_100 - should panic ... ok`;
    - with the upper check removed: `note: test did not panic as expected at src/lib.rs:21:8`;
    - with the two messages swapped and `expected = "less than or equal to 100"`:
      ```text
      thread 'tests::greater_than_100' (TID) panicked at src/lib.rs:12:13:
      Guess value must be greater than or equal to 1, got 200.
      note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
      note: panic did not contain expected string
            panic message: "Guess value must be greater than or equal to 1, got 200."
       expected substring: "less than or equal to 100"
      ```
    - with the messages swapped and a bare `#[should_panic]` (*for example*): passes.
  - **Tests returning `Result`:**
    - `it_works` returning `Ok(())` passes; when `add` is wrong it fails with `Error: "two plus two does not equal four"`;
    - `"two".parse()?` in a test (*for example*) fails with `Error: ParseIntError { kind: InvalidDigit }`;
    - `assert!("two".parse::<u64>().is_err())` (*for example*) passes;
    - `#[should_panic]` on such a test (*for example*): ``error: functions using `#[should_panic]` must return `()` ``.
- **Part 2:**
  - **Two tests, one file** (*for example*; short waits are added so that the timing is the same on every run). `writes_one` and `writes_two` each write a word to `test-output.txt`, then read it back:
    - each passes alone;
    - together, `writes_one` fails with `left: "two"`, `right: "one"`;
    - with `-- --test-threads=1` both pass; with a file each, both pass in parallel.
  - **`prints_and_returns_10`:**
    - by default only `I got the value 8` is shown, in the failing test's block;
    - with `-- --show-output` a `successes:` section appears, with `I got the value 4`.
  - **Three tests of `add_two`,** `add_two_and_two`, `add_three_and_two` and `one_hundred`:

    | Command | Runs | Filtered out |
    |---|---|---|
    | `cargo test` | 3 | 0 |
    | `cargo test one_hundred` | 1 | 2 |
    | `cargo test add` | 2 | 1 |
    | `cargo test tests` | 3 | 0 |
    | `cargo test one_hundred add_two_and_two` | ``error: unexpected argument 'add_two_and_two' found`` | |
    | `cargo test -- one_hundred add_two_and_two` | 2 | 1 |
  - **`#[ignore]`:**
    - by default `test tests::expensive_test ... ignored`, and `1 passed; 0 failed; 1 ignored`;
    - `cargo test -- --ignored` runs only that one;
    - `cargo test -- --include-ignored` runs both.
  - **`#[cfg(test)]`** with a type error inside the tests module (*for example*): `cargo build` succeeds; `cargo test` stops with E0308, ``expected `u64`, found `&str` ``.
  - **`internal_adder`,** private, tested from the module inside its own file: passes. Imported from `tests/` (*for example*): ``error[E0603]: function `internal_adder` is private``.
  - **The integration test** `tests/integration_test.rs`: `cargo test` prints three sections, `unittests src/lib.rs`, `tests/integration_test.rs` and `Doc-tests adder`.
    - `cargo test --test integration_test` prints one;
    - with a bug that makes the unit test fail (*for example*), only the first section runs; `--no-fail-fast` runs them all.
  - **`tests/common.rs`:** an extra section, `Running tests/common.rs`, `running 0 tests`. As `tests/common/mod.rs`, the section is gone and `common::setup()` still works.
  - **Binary only** (*for example*), with no `src/lib.rs`: ``error[E0432]: unresolved import `adder` ``. With a thin `main.rs` over a library, `cargo run` prints `4` and the integration test passes.

### Pause beats (4 s countdown ring each)
- **Part 1:**
  1. **S4.4, One sign flipped.** In `can_hold`, the width comparison changes from `>` to `<`. Two tests: *larger can hold smaller*, and *smaller cannot hold larger*. Which fail? *(Only the first. 8 < 5 is false, so `can_hold` says no when it should say yes. For the second, 5 < 8 is true, but the height check 1 > 7 is still false, so the answer is still no, as expected.)*
  2. **S7.3, The wrong message.** `#[should_panic]`, and `Guess::new(200)` panics, but with the message meant for numbers below 1. Pass or fail? *(It passes. Any panic will do.)*
  3. **S8.2, Not a number.** A test returns `Result`. Its first line is `let left: u64 = "two".parse()?;`. What happens? *(It fails, with `Error: ParseIntError { kind: InvalidDigit }`. The `?` returns the `Err`, and a test that returns `Err` has failed.)*
- **Part 2:**
  1. **S2.2, One file, two tests.** One test writes "one" to a file and reads it back. Another writes "two" to the same file and reads it back. Each passes alone. Run together? *(They can fail. Here `writes_one` reads back "two". Nothing is wrong with the code; the tests got in each other's way.)*
  2. **S4.3, A filter called `tests`.** The three tests sit in a module called `tests`. What does `cargo test tests` run? *(All three. The module's name is part of each test's name.)*
  3. **S6.2, A unit test fails.** The project has a unit test and an integration test, and the unit test fails. Does the integration test run? *(No. When a section fails, the sections after it don't run, unless you add `--no-fail-fast`.)*

---

# PART 1 · *Say What You Expect* (~12 min)

## S0. Cold open (~0.6 min) *[p. 187]*

**S0.1: It compiles. It's wrong.**
- `add_two` should add two. Pass it a `String` and the compiler stops you. Write `a + 10` in its body, or `a - 50`, and it compiles without a word. The types fit. The answer is wrong. The compiler can't know what you meant, so you have to tell it, and the way to do that is a test.
- *On screen:* `fn add_two(a: u64) -> u64`, with three bodies: `a + 2`, `a + 10`, `a - 50`.

*Animation, slide S0-1*
- A light gate, two posts with a thin beam between them, stands across the lab's entrance, labelled *types*. On "pass it a `String`", a block marked `String` rolls up, breaks the beam, and the gate turns red with *expected `u64`, found `String`*.
- On "a plus ten", "a minus fifty", the three bodies roll through as three identical white test cars, one after another, with the same green light for each.
- On "the answer is wrong", the second and third cars show their results for 3 on the door: `5`, `13`, `3 - 50`. End state: three cars inside the lab, one right and two wrong, and a gate that's still green.

**S0.2: Title**
- Title "Say What You Expect"; subtitle "writing tests in Rust".
- *On screen:* the title card.

*Animation, slide S0-2*
- A concrete crash barrier slides in from the right and settles with a small shudder, the crash-test lab's first full view. The title is stencil-cut into its face, readable once it stops.
- The subtitle is painted on the floor line in front of it. Nothing else moves.

## S1. What tests are for (~0.5 min) *[p. 187]*

**S1.1: Where you look**
- Correct code is code that does what you meant. A test can show that something is wrong. No pile of tests can show that nothing is wrong: each one checks a single case you thought of. That's still worth a lot, because you can run them all again after every change, and find out at once if something that worked has stopped working.
- *On screen:* "a test: one case, one expected answer"; "run again after every change".

*Animation, slide S1-1*
- A bare car body, seen from the side. On "each one checks a single case", round checkered targets are stuck on one at a time: door, sill, roof. Each is labelled with a case, *for example* `add_two(3)` ⇒ `5`.
- On "nothing is wrong", the body between the targets is shaded in slate, the part nobody measured. It's plainly most of the car.
- On "every change", the door panel is swapped for a new one, and all the targets are read again in a single pass, left to right. End state: the car with its targets, and the two lines of text.

## S2. The first test (~1.9 min) *[pp. 187–189]*

**S2.1: Three steps**
- Almost every test does three things. Set up what the code needs. Run the code. Assert that the result is what you expect.
- *On screen:* the body of `it_works` with its steps marked: `let result = add(2, 2);` and `assert_eq!(result, 4);`.

*Animation, slide S2-1*
- A run-up rail is drawn along the bottom of the frame, with three painted marks: **set up**, **run**, **assert**. The barrier stands at the end.
- A test car waits on the first mark, with the `2, 2` on its roof. On "run", it rolls to the second mark as `add(2, 2)` lights in the code. On "assert", it reaches the third as `assert_eq!(result, 4)` lights.
- End state: the car stopped at the third mark, just short of the barrier, and the code lines tied to their marks by thin rules.

**S2.2: `#[test]`**
- A new library project, `cargo new adder --lib`, already comes with a test in it. What makes it a test is the line above it: `#[test]`. That's an attribute, a note attached to a piece of code. Functions without it, even in the same module, are ordinary helpers.
- *On screen:* the generated `src/lib.rs`, the `tests` module large.

*Animation, slide S2-2*
- The generated code types on at reading speed, `add` first, then the module.
- On "the line above it", sensor leads drop from the lab ceiling and clip onto `#[test]`, and the function below it gains a faint instrument glow along its left edge.
- On "ordinary helpers", a second function, `fn helper() { … }` (*illustration*), fades in under it. A lead swings over, finds no `#[test]`, and retracts. End state: one function wired up, one not. The helper then fades.

**S2.3: `cargo test`**
- `cargo test` builds a program whose whole job is to run those functions and report on each. Here's the report. *Running 1 test.* Then the test's full name, `tests::it_works`: the module, then the function. It says `ok`. Then one line for the whole run: 1 passed, 0 failed.
- *On screen:* the terminal card with the first five lines of the run.

*Animation, slide S2-3*
- The output prints line by line, each as it's spoken. The verdict tab `ok` appears on the test's line: the first use of the recurring sign.
- On "one line for the whole run", `gridlines` (its only use) rules the lab's measuring grid behind the summary line alone. Its fields, `1 passed`, `0 failed`, `0 ignored`, `0 measured`, `0 filtered out`, settle one into each square.
- End state: the grid steady behind the summary, the first two fields bright and the other three dim.

**S2.4: The zeros**
- The zeros count things we haven't used. *Ignored*: tests you've marked to skip. *Filtered out*: tests left out because you asked for others by name. *Measured*: performance tests, which need the nightly compiler. And a second section, *Doc-tests*, runs any code examples in your documentation, so the docs can't drift from the code. There are none here.
- *On screen:* the same summary; the `Doc-tests adder` section below it.

*Animation, slide S2-4*
- The three dim fields lower out of the grid and become three parked counters reading `0`. On each one's word, a wheel chock slides in front of it with its meaning written on it: *marked to skip*, *not asked for*, *speed tests, nightly*.
- On "Doc-tests", the terminal card scrolls up to show the section. A page of documentation (*illustration*) sits beside it, its code example outlined in green with a thin rule to the word `Doc-tests`.
- End state: three chocked counters, the Doc-tests section, `running 0 tests`.

## S3. A test that fails (~1.1 min) *[pp. 189–190]*

**S3.1: Failing means panicking**
- Rename the first test `exploration`, and add one called `another` that just panics. A test fails when something in it panics. Each test gets its own thread. When the main thread sees that a test's thread has died, it marks that test as failed, and the other tests carry on.
- *On screen:* the two tests; `panic!("Make this test fail");`.

*Animation, slide S3-1*
- Two run-up rails side by side, one car on each, named for its test. Behind a long observation window at the back stands a single figure, labelled *main thread*.
- Both cars set off on "its own thread". On "panics", `zoomBlur` (its only use) pulls the frame in on `another` for a few frames as it meets the barrier, then clears.
- On "marks that test as failed", the figure behind the window raises a red card, and the red verdict tab appears on `another`. `exploration` rolls on to its mark and gets `ok`. End state: one car stopped at the barrier, one at its mark.

**S3.2: Reading the failure**
- The report now has four parts. A line for each test, in whatever order they finished. Then the details: which test, the file and line, and the message it panicked with. Then just the names of the failures, handy when there are many. Then the summary: `FAILED`, 1 passed, 1 failed.
- *On screen:* the full terminal card for `another`.

*Animation, slide S3-2*
- The whole report is on the bench, dimmed. An inspection lamp on a sliding arm moves down it and stops over each part as it's named: the per-test lines, the details, the names, the summary. The part under the lamp reads at full brightness with a one-word label beside it: **which**, **why**, **names**, **total**.
- On "file and line", `src/lib.rs:17:9` is tied by a short rule to line 17 in a small code card, `panic!("Make this test fail");`.
- End state: the lamp switched off and the whole report bright, the four labels in the margin. The thread id carries *yours will differ*.

## S4. `assert!` (~1.9 min) *[pp. 190–193]*

**S4.1: True, or panic**
- Calling `panic!` yourself isn't much of a test. `assert!` takes a condition. If it's true, nothing happens. If it's false, it panics. Take a `Rectangle` with a method `can_hold`: is this one both wider and taller than that one? An 8 by 7 should hold a 5 by 1, so assert it.
- *On screen:* `can_hold`; the test `larger_can_hold_smaller`.

*Animation, slide S4-1*
- A shear pin, the part built to snap under load, joins the two halves of a tow link labelled `assert!( )`. On "true, nothing happens", `true` is pulled through and the pin holds. On "false", the link is pulled again with `false` and the pin snaps cleanly, with `panic!` on the broken end. The link then fades.
- On "8 by 7", the two rectangles are drawn to scale beside the code, and the 5×1 slides across and rests inside the 8×7 with room on both sides.
- End state: rectangle in rectangle, the test's code, and `ok`.

**S4.2: `use super::*`**
- The test sits in an inner module, and an inner module doesn't automatically see the names outside it. `use super::*` brings them in: `super` is the module around this one, and the star means everything in it. Leave it out and the compiler can't find `Rectangle`.
- *On screen:* `Rectangle` outside, `mod tests` inside, `use super::*;`; the E0422 line.

*Animation, slide S4-2*
- The view is from inside the `tests` module, looking out through its window at the outer code. With no `use` line, the outer code is under `lensBlur` (its only use), and the compiler's line stands on the sill: ``cannot find struct, variant or union type `Rectangle` in this scope``.
- On "`use super::*`", the line types in at the top of the module. The blur pulls to sharp over half a second, and `Rectangle` and `can_hold` are readable through the window.
- The error line lifts away. End state: both modules sharp, the `use` line lit.

**S4.3: And the other way round**
- One test isn't enough. Add the opposite: the smaller rectangle can't hold the larger. Here the right answer is *false*, so put a `!` in front, and assert *not* `can_hold`. Two tests, two passes.
- *On screen:* `assert!(!smaller.can_hold(&larger));`; `2 passed`.

*Animation, slide S4-3*
- `smaller.can_hold(&larger)` is wired by two jump leads to an LED, a lamp that lights only one way round. It reads `false`, and the LED is dark.
- On "put a `!` in front", the two clips lift and cross over onto each other's terminals, with `!` at the crossing. The LED lights, and the reading beside it is now `true`.
- Both verdict tabs show `ok`. End state: the crossed leads, the lit LED, `2 passed`.

**S4.4: One sign flipped** *(pause beat)*
- Now break the code on purpose. In `can_hold`, the width check changes from *greater than* to *less than*. Which of the two tests fails?
- 4 s.
- Only the first. Is 8 less than 5? No, so the larger one claims it can't hold the smaller. The second test still passes: 5 is less than 8, but 1 isn't greater than 7, so the answer is still no. One of two tests caught it, which is why you write both.
- *On screen:* the changed line, `self.width < other.width && self.height > other.height`; then both comparisons worked out.

*Animation, slide S4-4*
- The `>` in the width check rotates to `<` and turns red. Then everything holds still; only the question and the ring show.
- On "only the first", two rows of arithmetic are written in under the code, one for each test, in the order they're spoken: `8 < 5` **false** ⇒ `false`, expected `true`; then `5 < 8` **true**, `1 > 7` **false** ⇒ `false`, expected `false`.
- The first row gets the red tab and the real message, `assertion failed: larger.can_hold(&smaller)`, `src/lib.rs:28:9`. The second gets `ok`. End state: both rows.

## S5. Comparing values (~2.2 min) *[pp. 193–194]*

**S5.1: `assert_eq!`**
- Most tests ask one thing: is this result equal to that value? You could write `assert!` with two equals signs. There's a macro made for it: `assert_eq!`, with two arguments. `add_two(2)` should be 4, and it is.
- *On screen:* `add_two`; `assert_eq!(result, 4);`.

*Animation, slide S5-1*
- The wheel-alignment rig, seen from above: two front wheels, each throwing a thin line of light forward, labelled `left` and `right`. `result` is lettered on the left wheel, `4` on the right.
- On "is this equal", the left wheel turns a few degrees until the two lines run parallel, and `4` reads at the end of each.
- On "and it is", the verdict tab `ok`. End state: two parallel lines, two fours.

**S5.2: It shows you both**
- Break `add_two` so it adds three. `assert_eq!` fails, and tells you why: left was 5, right was 4. With a plain `assert!`, all you'd get is *assertion failed, result equals equals 4*. It knows the answer was no. It doesn't know what the two values were.
- *On screen:* two failure messages side by side, from `assert!(result == 4)` and `assert_eq!(result, 4)`.

*Animation, slide S5-2*
- Two terminal cards, still and equally bright: on the left, `assertion failed: result == 4`; on the right, ``assertion `left == right` failed``, `left: 5`, `right: 4`.
- On "tells you why", `thermalVision` (its only use) is drawn over both cards like a heat camera. The left card stays cold all over. On the right, two spots burn hot: the `5` and the `4`.
- The heat camera lifts off; the two values keep a warm gold. End state: the two cards, one with values and one without.

**S5.3: Either way round**
- Some languages call the two arguments *expected* and *actual*, and mix up their messages if you swap them. In Rust they're just *left* and *right*. Write them in either order: the test means the same.
- *On screen:* `assert_eq!(result, 4)` and `assert_eq!(4, result)`, with their messages.

*Animation, slide S5-3*
- A car interior seen from behind the seats, left-hand drive, with `result` at the wheel and `4` in the passenger seat. Its message is under it: `left: 5`, `right: 4`.
- On "swap them", the whole interior mirrors to right-hand drive. The seats trade places and the message follows: `left: 4`, `right: 5`.
- On "means the same", both cars stand side by side with the same red `FAILED` tab. End state: two layouts, one verdict.

**S5.4: `assert_ne!`**
- The opposite is `assert_ne!`: it passes if the two values are different. It's for when you don't know what a result will be, but you know what it mustn't be. Say a function always changes its input, and how it changes depends on the day of the week. You can't write down the answer, but you can say: not the input.
- *On screen:* `assert_ne!(output, input);`; seven days and seven outputs, *for example*.

*Animation, slide S5-4*
- A skid pad seen from above, a wide ring of wet asphalt, with one square marked `input`. On "depends on the day", a car labelled `output` slides and comes to rest somewhere different for each of seven day letters. `noiseDisplacement` (its only use) warps its path so that no two are alike.
- On "not the input", the marked square alone is ringed in red. Every resting place outside it counts as green.
- The effect has ended before the last line. End state: seven green resting places, one red square, the `assert_ne!` line.

**S5.5: Your own types**
- To compare two values and print them, Rust needs to know how. Numbers and strings can do both. Your own struct can't, until you say so, and the compiler tells you which two are missing: `PartialEq` to compare, `Debug` to print. Usually one line is enough: derive both.
- *On screen:* the compiler message card, trimmed to its two error lines; then `#[derive(PartialEq, Debug)]` on `Point`, *for example*.

*Animation, slide S5-5*
- `Point` sits on the bench as a bare metal part. Two compiler lines hang over it, E0369 about `==` and E0277 about `Debug`.
- On "compare", a thin strain gauge marked `PartialEq` is pressed onto its surface and the first line clears. On "print", a second, marked `Debug`, and the second line clears. As both seat, the derive line completes itself above the struct.
- The test now runs, and the failure prints the structs in full: `left: Point { x: 1, y: 2 }`, `right: Point { x: 1, y: 3 }`. End state: the derived struct and its message.

## S6. Say what went wrong (~0.8 min) *[pp. 194–195]*

**S6.1: Assert only what you mean**
- `greeting` takes a name and returns "Hello Carol!". The wording will probably change, so don't test the whole sentence. Test the part you're sure of: that the result contains the name.
- *On screen:* `assert!(result.contains("Carol"));`.

*Animation, slide S6-1*
- The sentence is a car's nose in three parts, with `Carol` as the fixed centre section and an interchangeable front panel reading `Hello`.
- On "will probably change", the front panel is unclipped and swapped for `Hi`, then `Welcome` (*for example*), while the centre stays put. A thin bracket joins `Carol` to `contains("Carol")` the whole time, and the tab stays `ok`.
- End state: `Hello` back in place, the bracket lit.

**S6.2: Your own message**
- Now break it, so the name is left out. The test fails with *assertion failed: result dot contains Carol*. True, but what did we get? Add a message after the condition, with the value in it, and the failure says: *Greeting did not contain name, value was Hello!* Anything after the required arguments is formatted just like `println!`. `assert_eq!` and `assert_ne!` take one too.
- *On screen:* the assertion with its second argument; both failure messages.

*Animation, slide S6-2*
- The failed test comes off the rail with a damage tag wired to its bumper. The tag is printed with the default text and has an empty line: *value:*.
- On "add a message", the string types into the code. On "value was", `{result}` is pulled out of the code and written onto the tag's empty line as `Hello!`.
- End state: the code, and the tag reading ``Greeting did not contain name, value was `Hello!` ``.

## S7. Code that should panic (~1.7 min) *[pp. 195–198]*

**S7.1: `#[should_panic]`**
- Sometimes a panic is the right answer. `Guess` holds numbers from 1 to 100, and `Guess::new(200)` should panic. Put `#[should_panic]` under `#[test]`, and the verdict turns round: the test passes if the code panics, and fails if it doesn't.
- *On screen:* the `Guess::new` check; the test `greater_than_100`; `test tests::greater_than_100 - should panic ... ok`.

*Animation, slide S7-1*
- A seat-belt pretensioner on the bench: the small charge that snaps a belt tight in a crash. It's a part you test by checking that it fires. A slack belt runs from it across the frame, labelled `#[should_panic]`.
- On "two hundred", `200` is passed in. The charge fires and the belt snaps straight in three frames.
- On "passes if the code panics", the taut belt reads `panicked`, and the green tab `ok` appears. End state: the taut belt, the terminal's line with *should panic* in it.

**S7.2: No panic**
- Now lose the check for numbers above 100. Nothing panics, so the test fails. There's no panic message to show. All it can say is: *test did not panic as expected*, and where the test is.
- *On screen:* the condition cut to `if value < 1`; `note: test did not panic as expected at src/lib.rs:21:8`.

*Animation, slide S7-2*
- In the code, `|| value > 100` is deleted character by character.
- `200` is tried again. On "nothing panics", it rolls the length of a silent speed strip, past its end line, and off the right edge of the frame, with no stop of any kind. A beat of stillness follows: the absence is the event.
- On "did not panic", the note types in where the message would have been, and the red tab appears. End state: an empty strip, one note.

**S7.3: The wrong message** *(pause beat)*
- `Guess::new` now has two messages, one for too small and one for too big. Suppose someone swaps them. `Guess::new(200)` panics, and says the number must be greater than or equal to 1. The test has a plain `#[should_panic]`. Does it pass or fail?
- 4 s.
- It passes. Any panic will do, even one for the wrong reason.
- *On screen:* the swapped messages; the question; then `... ok`.

*Animation, slide S7-3*
- The two messages trade places in the code, sliding past each other once. Then stillness: the question and the ring.
- On "it passes", a plan of the lab: one set of skid marks leads to the wall marked *too big*, where the impact was meant to be. The real one veers off to the wall marked *too small*. The wall it hit is the wrong one, and the tab still says `ok`.
- End state: the two walls, the stray marks, the undeserved green tab.

**S7.4: `expected`**
- So say which panic you expect. `expected` takes a piece of the message, *less than or equal to 100*, and now the test passes only if the panic's message contains it. Run it on the swapped version: it fails, and prints both the message it got and the text it wanted. Use as much of the message as makes it unmistakable, and leave out the parts that change.
- *On screen:* `#[should_panic(expected = "less than or equal to 100")]`; the two-note failure.

*Animation, slide S7-4*
- The correct message lies on the bench at an angle. On "contains it", a clear strip carrying the expected text is mapped onto it with `cornerPin` (its only use): its four corners lock on one by one, and its words lie exactly over the same words. Green.
- On "the swapped version", the strip is offered to the wrong message. It fits nowhere, so it slides off flat and lies underneath. The two stay stacked just as the terminal prints them: *panic message*, *expected substring*.
- End state: the failure's two lines, the attribute, the red tab.

## S8. Tests that return `Result` (~1.3 min) *[p. 198]*

**S8.1: Fail without panicking**
- A test doesn't have to panic to fail. It can return a `Result`: `Ok` with nothing in it when it passes, `Err` with a reason when it doesn't.
- *On screen:* `fn it_works() -> Result<(), String>` and its body.

*Animation, slide S8-1*
- The rail now ends in a run-off area instead of a barrier, with two painted boxes: `Ok(())` and `Err(…)`.
- On "when it passes", the car rolls quietly into the `Ok` box and stops. On "when it doesn't", a second run steers into the `Err` box, also without a bump, and its reason prints under it: `Error: "two plus two does not equal four"`.
- End state: both boxes, the tabs `ok` and `FAILED`, no impact anywhere.

**S8.2: The question mark** *(pause beat)*
- The gain is that you can use `?`. This test starts by parsing a number out of the word "two". What happens?
- 4 s.
- It fails, with *parse int error, invalid digit*. The `?` returned the error from the test, and a test that returns an error has failed. Any step that can go wrong needs just the one character.
- *On screen:* the test with `let left: u64 = "two".parse()?;`, *for example*; then `Error: ParseIntError { kind: InvalidDigit }`.

*Animation, slide S8-2*
- The test's three lines sit along the rail as three stages. Then stillness: the question and the ring.
- On "the `?` returned", a red abort line painted across the rail at the first stage lights up. The car is turned off the rail there, and the error is written beside the turn-off. The two stages past it never light.
- End state: one stage tried, two untouched, the error line.

**S8.3: Checking for an `Err`**
- Two things to know. A test that returns `Result` can't also be `#[should_panic]`; the compiler refuses. And if an `Err` is what you *want*, don't use the question mark, which would fail the test. Ask the value instead: assert that it's an error.
- *On screen:* the compiler's line; then `assert!(value.is_err());`.

*Animation, slide S8-3*
- `#[should_panic]` is lowered over the test and stopped a finger's width above it by the compiler's own line: ``functions using `#[should_panic]` must return `()` ``. It's lifted away.
- On "ask the value", a continuity tester, two probes and a small bulb, is touched to the two ends of `Err(…)`. The bulb lights: `is_err()` is `true`.
- `true` drops into `assert!( )`, and the tab says `ok`. End state: the probes, the lit bulb, the assertion.

## S9. Close (~0.4 min)

**S9.1: Say what you expect**
- A test sets something up, runs it, and says what it expects. `assert!` for a condition, `assert_eq!` and `assert_ne!` for values, `should_panic` for panics, `Result` for anything with steps that can fail. But a test with no assertion passes too. It only checks what you wrote down. So write down what you mean, and run it after every change.
- *On screen:* the four tools; the line "It only checks what you wrote down."

*Animation, slide S9-1*
- The white test car from the opening stands against the dark. A crash rating appears under it as a row of four empty stars, and each fills on its word: `assert!`, `assert_eq!` / `assert_ne!`, `should_panic`, `Result`.
- On "no assertion", a fifth card slides past, the test that checks nothing (*for example*), with its own `ok` tab and no star to its name.
- On "after every change", the checkered targets (callback to S1-1) reappear on the car's body and are read once, left to right. End state: the car, four stars, the closing line.

---

# PART 2 · *Which Tests, and Where* (~12 min)

## S0. Cold open (~0.6 min) *[pp. 198, 201]*

**S0.1: Same tests, different runs**
- In Rust a test is a function marked `#[test]`. It passes unless it panics, usually through `assert!` or `assert_eq!`. Here are three of them. `cargo test` runs all three. `cargo test add` runs two. `cargo test one_hundred` runs one. Same code each time. So what decides which tests run, how they run, and where they should live?
- *On screen:* three test names; three commands and their counts.

*Animation, slide S0-1*
- A handwritten set list is taped to a stage floor: `add_two_and_two`, `add_three_and_two`, `one_hundred`.
- For each command, as it's spoken, the titles it would run are underlined in green and the rest go faint, with its count at the foot: **3**, then **2**, then **1**.
- End state: the set list and the three counts in a column beside their commands.

**S0.2: Title**
- Title "Which Tests, and Where"; subtitle "running and organising tests in Rust".
- *On screen:* the title card.

*Animation, slide S0-2*
- A folding sandwich board is opened on the pavement outside a small venue, the sound-check world's first full view. The title is already painted on its face, and reads as the board tilts into the light.
- Its small lower panel carries the subtitle. Nothing else moves.

## S1. Two programs, one command (~0.6 min) *[p. 199]*

**S1.1: The two dashes**
- `cargo test` does two jobs: it builds your code as a test program, then it runs that program. Both take options, so there has to be a way to say which is which. Options before two dashes are for `cargo test`. Options after them go to the test program. Ask each for its own help: `cargo test --help`, and `cargo test -- --help`.
- *On screen:* `cargo test [for cargo] -- [for the test program]`; the two help commands.

*Animation, slide S1-1*
- A stage box, the metal box of sockets that sends each cable to the right place, sits under the command line with a divider down its middle. The divider is the `--`.
- On "before", an option is plugged in left of the divider, and its line runs back to a panel labelled *cargo*. On "after", one is plugged in on the right, and its line runs forward to *test program*.
- On "help", the two help commands take the two sides. End state: the box, the divider lit gold, a cable on each side.

## S2. All at once (~1.8 min) *[pp. 199–200]*

**S2.1: In parallel**
- By default the tests run at the same time, on several threads, so you hear back sooner. The price: they mustn't depend on each other, or on anything they share. That includes a file, an environment variable, or the current directory.
- *On screen:* four tests running at once, *for example*; "no shared state".

*Animation, slide S2-1*
- Four channel strips stand side by side on a desk, one for each thread. On "at the same time", their level lights all climb together. Beside them, a ghosted single strip plays the same four one after the other, and is still on its second when the four have finished.
- On "anything they share", three small icons appear between the strips on their words: a file, an environment variable, a folder. Each briefly lights every strip at once, which is the problem.
- End state: four finished strips and the three shared things.

**S2.2: One file, two tests** *(pause beat)*
- Two tests. Each writes a word to the same file, then reads it back and checks it. One writes "one", the other "two". Each passes on its own. What happens when you run them together?
- 4 s.
- They can fail. Here the second test wrote "two" after the first had written "one" and before it read it back. So the first expected "one" and found "two". Nothing is wrong with the code. The tests got in each other's way. And since it depends on timing, it may not happen every time.
- *On screen:* the two tests, *for example*; then `left: "two"`, `right: "one"`.

*Animation, slide S2-2*
- One microphone on a stand, labelled `test-output.txt`, with a test on either side of it. Then stillness: the question and the ring.
- On "the second test wrote", both lean in. The file's contents, drawn as a strip of text under the stand, go from `one` to `two`, and for the moment between the two, `whiteNoise` (its only use) fills the strip.
- On "found two", the first test reads the strip, and the real failure lines print beside it with the red tab. The second has `ok`. End state: one microphone, one word, one failure.

**S2.3: Two ways out**
- Two fixes. Give each test its own file, and they can still run together. Or run them one at a time: after the two dashes, `--test-threads=1`. That takes longer, but nothing can collide.
- *On screen:* `cargo test -- --test-threads=1`; "or: a file each".

*Animation, slide S2-3*
- On "its own file", a second microphone is set down beside S2-2's (callback). The stands now read `test-output-1.txt` and `test-output-2.txt`. Both tests turn green at the same moment.
- On "one at a time", the channel strips return (callback to S2-1), and the solo button lights on the first: all the others go dark. It finishes, its button goes out, and the second's lights.
- End state: the command, the solo buttons, and a longer total time beside it.

## S3. What gets printed (~1.1 min) *[pp. 200–201]*

**S3.1: Captured**
- This function prints its argument. Two tests call it, one with 4, one with 8. The test with 8 fails, and its line, *I got the value 8*, is in the report with the failure. The test with 4 passes, and its line is nowhere. Rust captures what a passing test prints, to keep the report readable.
- *On screen:* `prints_and_returns_10`; the default run's output.

*Animation, slide S3-1*
- Two players behind acoustic panels, each with a printed line in front of it. `I got the value 8` passes over its panel into the terminal card, and lands in the failing test's block.
- On "is nowhere", `I got the value 4` stays behind its panel, under `regionBlur` (its only use): it's there, but you can't read it.
- End state: the real terminal output, with 8 in it, and the blurred line outside.

**S3.2: `--show-output`**
- To see it anyway, ask for it: two dashes, then `--show-output`. Now there's a section called *successes*, and *I got the value 4* is in it.
- *On screen:* `cargo test -- --show-output`; the `successes:` section.

*Animation, slide S3-2*
- A pair of headphones is plugged in beside the passing test. The line that was blurred is now sharp, and is written out along the headphone lead.
- On "successes", the terminal card opens a gap above `failures:` and the new section prints into it, ending with `I got the value 4`.
- End state: `successes:` above `failures:`, the new section lit.

## S4. Picking tests (~2.3 min) *[pp. 201–203]*

**S4.1: By name**
- A full run can take a while. To run one test, give its name: `cargo test one_hundred`. One passed, two filtered out. *Filtered out* is the report's way of saying there were more, and you didn't ask for them.
- *On screen:* the command and its output.

*Animation, slide S4-1*
- The three tests stand at the back of a dim stage. On "give its name", the talkback mic at the sound desk is keyed, and `one_hundred` is said into it. Only that one steps forward into the light and gets its `ok` tab.
- On "two filtered out", the summary prints, and a short rule ties `2 filtered out` to the two still standing at the back.
- End state: one forward, two back, the summary line.

**S4.2: More than one name**
- What about two names? `cargo test` takes only one, and a second is an error. But the test program itself takes as many as you like. So put them after the two dashes, and both run.
- *On screen:* both commands; `error: unexpected argument 'add_two_and_two' found`; then `2 passed`.

*Animation, slide S4-2*
- A narrow stage step, wide enough for one, is labelled `[TESTNAME]`. The first name stands on it. The second steps up, finds no room, and steps back down, as the real error line prints.
- On "after the two dashes", the `--` is set down in the command, and a wide riser rolls in behind it, labelled `[ARGS]...`. Both names step onto it side by side.
- End state: both commands, the error under the first and `2 passed; … 1 filtered out` under the second.

**S4.3: Part of a name** *(pause beat)*
- You don't need the whole name. `cargo test add` runs every test with *add* in it: two of our three. Now, all three tests sit in a module called `tests`. What does `cargo test tests` run?
- 4 s.
- All three. A test's full name starts with its module, `tests::one_hundred`. So you can run everything in one module by giving the module's name.
- *On screen:* the three full names; the filter `add`; then the filter `tests`.

*Animation, slide S4-3*
- The three full names stand in a column: `tests::add_two_and_two`, `tests::add_three_and_two`, `tests::one_hundred`, with the `tests::` part dim. On "`add`", the matching letters light inside the first two names. `one_hundred` has none and dims.
- The letters go out. Then stillness: the question and the ring.
- On "all three", `glow` (its only use) rises on the same five letters, `tests`, at the front of every name. End state: three names, one shared prefix, `3 passed`.

**S4.4: Set one aside**
- Some tests take so long that you don't want them in every run. Put `#[ignore]` under `#[test]`. The test still shows up in the report, but as *ignored*, and it doesn't run.
- *On screen:* `expensive_test` with `#[ignore]`; `test tests::expensive_test ... ignored`.

*Animation, slide S4-4*
- Back on the set list (callback to S0-1), now with `it_works` and `expensive_test`. On "put `#[ignore]`", a line is ruled across the sheet under `it_works`, and `expensive_test` slides below it, under the word **encore**: still on the list, not played unless somebody asks.
- The gold verdict tab, `ignored`, appears beside it, its first use. The summary prints with `1 ignored`.
- End state: one title above the line, one below.

**S4.5: And run it later**
- When you have the time, ask for it. `--ignored` runs only the ignored tests. `--include-ignored` runs everything. Both go after the two dashes.
- *On screen:* the two commands and their counts.

*Animation, slide S4-5*
- The encore is called. On "only the ignored", the lower half of the set list lights and the upper half goes faint: `1 passed; … 1 filtered out`.
- On "everything", the ruled line itself is rubbed out, and both titles light together: `2 passed`.
- End state: the two commands stacked, each beside a small picture of its half or whole list.

## S5. Unit tests (~1.7 min) *[pp. 203–204]*

**S5.1: Two kinds of test**
- Rust programmers sort tests into two kinds. A unit test checks one small piece by itself, from the inside, so when it fails you know where to look. An integration test uses your library from the outside, the way another program would, and checks that the pieces work together. You want both: pieces that work alone can still fail together.
- *On screen:* "unit: one piece, from inside"; "integration: the whole, from outside".

*Animation, slide S5-1*
- The venue from above: a stage at the top with four players, an empty hall below. On "one small piece", a microphone stands close in front of a single player, and only that player lights.
- On "from the outside", a listener's seat lights in the middle of the hall. All four play, and `rings` (its only use) spread from the stage across the hall and over the seat.
- End state: the close microphone labelled *unit*, the seat labelled *integration*.

**S5.2: `#[cfg(test)]`**
- Unit tests go in the same file as the code they test, in a module called `tests`, marked `#[cfg(test)]`. `cfg` is for *configuration*: compile this only when testing. So `cargo build` skips the whole module, helpers and all. That saves compile time, and keeps the tests out of what you ship. Here's the proof: with a type error inside the module, `cargo build` still succeeds. `cargo test` finds it.
- *On screen:* the module with its attribute and a deliberate error, *for example*; both commands.

*Animation, slide S5-2*
- The file is a tall card, code above, `mod tests` below. On "skips the whole module", `cargo build` passes down the card, and `venetianBlinds` (its only use) closes over the lower half. The build ends in green, never having seen it.
- On "`cargo test` finds it", the blinds open and the second command passes over the whole card. The bad line turns red: ``expected `u64`, found `&str` ``.
- End state: the two commands side by side, one `Finished`, one `error[E0308]`.

**S5.3: Private functions**
- `internal_adder` isn't public. Can you test it? In Rust, yes. The `tests` module is inside the same file, and a module can use what belongs to the modules around it, private or not. Whether you *should* test private functions is an old argument. Rust lets you, and doesn't make you.
- *On screen:* `add_two`, the private `internal_adder`, and the test `internal`.

*Animation, slide S5-3*
- The building's back wall. The stage door has `internal_adder` behind it and no sign on it. On "in Rust, yes", the `tests` module, which is already inside the building, walks along the corridor and opens that door from within: no key, no question asked.
- The test `internal` runs, and the tab says `ok`.
- On "doesn't make you", the door swings shut again on its own. End state: the corridor, the closed door, the passing test.

## S6. Integration tests (~1.9 min) *[pp. 204–206]*

**S6.1: The `tests` directory**
- Integration tests go in a directory called `tests`, next to `src`. Cargo knows to look there, and only compiles it for `cargo test`, so there's no `#[cfg(test)]`. Each file is compiled as a crate of its own. So it has to bring your library in with `use`, like anybody else, and it gets only what's public. Ask for `internal_adder`, and you're refused.
- *On screen:* the directory tree; `use adder::add_two;`; the E0603 line.

*Animation, slide S6-1*
- The directory tree draws itself line by line, `tests/` level with `src/`. On "a crate of its own", a frame closes around `integration_test.rs`, separate from the one around `src`.
- Between the two frames stands the venue's box office window, with the list of what it gives out pinned up beside it: `pub fn add_two`. On "with `use`", a request for `add_two` is passed in, and a ticket comes back. On "you're refused", a request for `internal_adder` is handed straight back with the compiler's line: ``function `internal_adder` is private``.
- End state: the tree, the window, one ticket, one refusal.

**S6.2: Three sections** *(pause beat)*
- Now the report has three sections: the unit tests, then each integration test file, then the documentation tests. Suppose a unit test fails. Does the integration test run?
- 4 s.
- No. When a section has a failure, the ones after it don't run at all, so their lines are simply missing. To run them anyway, add `--no-fail-fast`, before any dashes.
- *On screen:* the three section headers; then the cut-off report; then the flag.

*Animation, slide S6-2*
- Three effects pedals in a row on the stage floor, joined by one cable, labelled `unittests src/lib.rs`, `tests/integration_test.rs`, `Doc-tests adder`. A signal passes through all three, and each lamp lights as its section is named. The lamps go out. Then stillness: the question and the ring.
- On "no", the first pedal's lamp turns red and the signal stops inside it. The other two stay dark, and the terminal card below ends after the first section.
- On "`--no-fail-fast`", a second cable is run straight past the red pedal to the next two, which wake up. The integration test shares the bug here, so its lamp is red too; `Doc-tests` is green. End state: two red pedals, one green, the bypass cable, the flag.

**S6.3: One file at a time**
- Every file in `tests` gets its own section. To run just one file, use `--test` and the file's name, without the `.rs`. To run a single function, give its name, as before.
- *On screen:* `cargo test --test integration_test`; `cargo test it_adds_two`.

*Animation, slide S6-3*
- A lighting rig hangs across the top, one lamp for each file in `tests/`, *for example* three. On "`--test`", one lamp swings to point straight down and lights its file's section. The others stay off.
- On "a single function", its beam narrows from the whole section to one line, `test it_adds_two ... ok`.
- End state: the two commands, one wide beam and one narrow.

## S7. Sharing a helper (~1.1 min) *[pp. 206–207]*

**S7.1: A section with nothing in it**
- Suppose several integration test files need the same `setup` function. Put it in `tests/common.rs`, and it works, but there's a new section in the report: *Running tests/common.rs, running 0 tests*. Every file in `tests` is taken to be a test file, and this one isn't.
- *On screen:* `tests/common.rs`; the extra section in the report.

*Animation, slide S7-1*
- The report as a stage with a drum riser for each section. On "a new section", a third riser rolls out between the other two, lit and miked up, with nobody on it. Its nameplate reads `tests/common.rs`.
- On "0 tests", the lights stay on the empty riser a moment too long, and the real lines print below it.
- End state: two players, and one empty riser between them.

**S7.2: `tests/common/mod.rs`**
- Move it into a folder: `tests/common/mod.rs`. Cargo doesn't make test crates out of files in subfolders, so the section disappears. In a test file, say `mod common;`, then call `common::setup()`. That `mod.rs` is the older way of naming a module's file. Here it's exactly what you want.
- *On screen:* the new tree; `mod common;`; `common::setup();`.

*Animation, slide S7-2*
- In the tree, `common.rs` drops one level into a new folder `common/` and is renamed `mod.rs`.
- At the same moment the empty riser (callback to S7-1) is rolled away behind the backline, the row of gear at the rear of the stage. It's out of the show, but within reach.
- On "call `common::setup()`", a cable is run from the backline to the test that needs it, and it lights `ok`. End state: the new tree, the two sections left, the cable.

## S8. Programs, not libraries (~0.9 min) *[p. 207]*

**S8.1: Nothing to import**
- What if your project is a program, with only a `main.rs`? Then an integration test has nothing to `use`. A library offers functions to other crates. A program is only meant to be run.
- *On screen:* the E0432 line, with no `src/lib.rs`, *for example*.

*Animation, slide S8-1*
- A sealed amplifier head labelled `src/main.rs`: a power switch on the front, `add_two` visible through the grille. The test comes round the back with a lead, looking for an output socket. On "nothing to `use`", the back panel is turned to face us, and it's blank.
- The compiler's line prints beside the dangling lead: ``unresolved import `adder` ``.
- End state: the blank back panel, the lead, the error.

**S8.2: Keep `main` thin**
- So put the logic in `src/lib.rs`, and leave `main.rs` a few lines that call it. Now integration tests can reach everything that matters. If the library works, the little that's left in `main` will too, so it doesn't need tests of its own.
- *On screen:* `lib.rs` with `add_two`; the short `main.rs`; `cargo run` prints `4`.

*Animation, slide S8-2*
- The head opens and its insides slide out as a drawer into an equipment rack labelled `src/lib.rs`, which has a whole row of sockets on its back. `add_two` goes with it. The test plugs in and gets `ok`.
- On "a few lines", what's left of `main.rs` closes up into a thin front plate with one switch: `println!("{}", add_two(2));`. `shine` (its only use) passes across it once.
- End state: a full rack, a thin plate, the terminal's `4`.

## S9. Close (~0.4 min)

**S9.1: Inside and outside**
- So: names pick the tests, and options after the two dashes change how they run. Unit tests sit beside the code and check each piece. Integration tests sit outside and check the whole. The type system rules out a lot of mistakes, but only tests check that your code does what you meant. Run the quick ones often, and the slow ones before you need them.
- *On screen:* "inside: each piece"; "outside: the whole"; the closing line.

*Animation, slide S9-1*
- The set list once more (callback to S0-1). Four lines are ticked on their words: *names pick*, *`--` changes how*, *unit tests inside*, *integration tests outside*.
- On the last sentence, the sandwich board from the title (callback to S0-2) is turned round. The back has the closing line painted on it: *Check each piece. Then check the whole.*
- End state: the board, still, in the light from the venue's window.

---

## Appendix A: Corrections and checks (rustc/cargo 1.98.1)
1. **Two names after `cargo test` is now an error.** The source says "only the first value given to cargo test will be used". Today `cargo test one_hundred add_two_and_two` runs nothing: ``error: unexpected argument 'add_two_and_two' found``, usage `cargo test [OPTIONS] [TESTNAME] [-- [ARGS]...]`, exit 1. But `cargo test -- one_hundred add_two_and_two` runs both (2 passed, 1 filtered out), because the test program takes any number of filters. S4.2 of Part 2 says this. The source's "name or names of the test(s)" a page earlier is true only in the second form.
2. **`test test::expensive_test` is a slip.** The printed output of `cargo test -- --ignored` (p. 203) has `test::`; the module is `tests`, and the real line is `test tests::expensive_test ... ok`.
3. **Panic messages now carry the thread id:** `thread 'tests::another' (75013240) panicked at src/lib.rs:17:9:`. The number differs on every run. `check.py` normalises it to `(TID)`.
4. **The `should_panic` notes have changed:**
   - a missing panic now gives its place: `note: test did not panic as expected at src/lib.rs:21:8` (printed without the location);
   - a wrong message is printed as plain quoted strings, `panic message: "…"` and `expected substring: "…"`. The print wraps both in backticks and puts a comma after the first.
5. **`cargo new adder --lib`** prints ``Creating library `adder` package`` and a note about `Cargo.toml` keys. The print has ``Created library `adder` project``. The generated code is the same.
6. **Layout differences, shown as today's:**
   - the `test result:` line is one line (the print wraps it);
   - there's a blank line between `---- … stdout ----` and `thread …`;
   - ` right:` is indented one space more than the print shows, so that the colons of `left` and `right` line up;
   - the closing ``error: test failed, to rerun pass `--lib` `` appears after every failing unit-test run, where the print shows it only once.
7. **Test order isn't fixed.** Tests finish in any order, so the per-test lines may differ from one run to the next. `check.py` sorts them, and also normalises times, hashes, paths and thread ids. The `Compiling`, `Running` and `Doc-tests` lines go to standard error and the results to standard output; on screen they're interleaved as a terminal shows them.
8. **Warnings the print omits.** The `Guess` cases warn ``field `value` is never read``, and the broken `greeting` warns ``unused variable: `name` ``. They're left out, labelled *build output trimmed*.
9. **Line numbers match** the print in every case once the blank lines the PDF drops are restored: `17:9`, `28:9`, `12:9`, `12:13`, `19:9`.
10. **Claims checked rather than taken on trust:**
    - after a failed unit test, the integration and documentation sections don't run; with `--no-fail-fast` they do. The source doesn't name that flag;
    - `cargo build` really skips the tests module: a type error inside it goes unnoticed until `cargo test`;
    - `tests/common.rs` gives its own empty section, and `tests/common/mod.rs` doesn't;
    - `#[should_panic]` on a test that returns `Result` is a compile error;
    - without `use super::*;` the test doesn't compile (E0422).
11. **Added and compiled for the videos** (*for example*):
    - Part 1: `add_two` with `a + 10` and with a `String` argument; a test with no assertion; `assert!(result == 4)`; `assert_ne!` on an `add_two` that adds 0; `Point` with and without its derives; a bare `#[should_panic]` on the swapped messages; `"two".parse()?` in a test; `is_err`.
    - Part 2: the two tests that share a file, with short waits added so that the clash happens every time, and their fix; the type error under `#[cfg(test)]`; `internal_adder` imported from `tests/`; a shared bug that fails the unit test; the binary-only and thin-`main` projects.
    - `a - 50` was compiled by hand, with no case of its own: no error. On screen it's only written as `3 - 50`, because running it panics on overflow in a debug build.
    - Not compiled, tagged *illustration* or drawn only: `helper()` in Part 1 S2-2, and the day-of-the-week function in S5-4, which the source describes but doesn't write.
12. **`check/check.py`:** 44 cases, each in a scratch copy, 44/44 match. Run with `python3 check/check.py`, or `--update` to re-record. A run takes a few minutes. No `target/` folders are left in `check/`.

## Appendix B: Pronunciation (ElevenLabs)
- `#[test]` "the test attribute", or "hash test" in a code reading; `#[should_panic]` "should panic"; `#[cfg(test)]` "C-F-G test"; `#[ignore]` "ignore".
- `assert!` "assert"; `assert_eq!` "assert E-Q"; `assert_ne!` "assert N-E"; `is_err()` "is err" (rhymes with "her").
- `use super::*` "use super star"; `tests::it_works` "tests, it works".
- `--` "two dashes"; `--test-threads=1` "test threads equals one"; `--show-output` "show output"; `--no-fail-fast` "no fail fast"; `--include-ignored` "include ignored".
- `cargo test -- --help` "cargo test, dash dash, dash dash help".
- `add_two` "add two"; `u64` "U sixty-four"; `PartialEq` "partial E-Q"; `ParseIntError` "parse int error".
- `src/lib.rs` "source lib dot R-S"; `tests/common/mod.rs` "tests, common, mod dot R-S"; `src/lib.rs:17:9` "line seventeen".
- E0308 and the other codes are shown, not read.
- In Part 2 `tests` is both a module and a directory. Say "the tests module" and "the tests directory" every time.

## Appendix C: Build plan
- **Projects:** two Remotion projects, `part1/video` and `part2/video`, from the Rust series kit: palette, code card, terminal card, compiler message card, countdown ring.
- **New components:**
  - the verdict tab, shared by both videos;
  - Part 1: the test car (one side view, one top view), the run-up rail, the barrier, the checkered target, the skid pad, the belt pretensioner, the star row;
  - Part 2: the set list, the stage box, the channel strip, the microphone, the hall plan, the pedals, the lighting rig, the riser, the equipment rack.
- **Effect notes:**
  - `zoomBlur`, `noiseDisplacement` and `whiteNoise` each last well under a second. Every one ends before the text in its area has to be read.
  - `thermalVision` recolours the whole picture, so it acts on one rasterised layer holding both cards. The values must be the brightest pixels in that layer.
  - `cornerPin` needs the clear strip to be the same size as the matching words on the message.
  - `rings` and `venetianBlinds` act on the hall plan and on the lower half of the file card only.
  - Wrap each in a still-frame check, because an effect's first and last frames are easy to misplace.
- **Values:** all outputs come from `check/expected/*.txt`; nothing on a terminal or compiler card is typed by hand.

## Appendix D: Decisions and cuts
1. **Split in two.** Writing tests, and running and organising them, each fill about 12 minutes and stand alone.
2. **The opening quotation** (that testing can show bugs, never their absence) is put in plain words, with nobody named.
3. **Benchmark tests** get one phrase ("performance tests, which need the nightly compiler"), and **documentation tests** one sentence each.
4. **A test that checks nothing** isn't in the source. It's the shortest way to make the closing point, so it's compiled and shown.
5. **`--no-fail-fast`** isn't in the source either. It answers the question the pause beat raises.
6. **Private functions:** the argument is reported, with no side taken, as the source does.
7. **`tests/common/mod.rs`** is called "the older way of naming a module's file", with no account of the newer one.
8. **Cuts if long, in order:**
   - Part 1: S5.3; the second half of S2.4; S6.1 folded into S6.2.
   - Part 2: S6.3's second command; S4.5 folded into S4.4; the last two sentences of S5.3.

   Together they save about 1 minute per part.

## Appendix E: Coverage of the source

| Source pages | Heading or topic | Where |
|---|---|---|
| p. 187 | opening: correctness; what types can't check; what tests are for | 1·S0, 1·S1 |
| pp. 187–188 | *How to Write Tests*: the three actions | 1·S2.1 |
| pp. 188–190 | *Structuring Test Functions*: `#[test]`; the generated library; reading the output; zeros, Doc-tests; a failing test | 1·S2, 1·S3 |
| pp. 190–193 | *Checking Results with the `assert!` Macro*: `Rectangle`; `use super::*`; the negated test; the injected bug | 1·S4 |
| pp. 193–194 | *Testing Equality with `assert_eq!` and `assert_ne!`*: left and right; argument order; `PartialEq` and `Debug` | 1·S5 |
| pp. 194–195 | *Adding Custom Failure Messages* | 1·S6 |
| pp. 195–198 | *Checking for Panics with `should_panic`*: `Guess`; the missing panic; `expected`; the swapped messages | 1·S7 |
| p. 198 | *Using `Result<T, E>` in Tests*: `?`; no `should_panic`; `is_err` | 1·S8 |
| p. 199 | *Controlling How Tests Are Run*: the test binary; the separator; `--help` | 2·S1 |
| p. 199 | *Running Tests in Parallel or Consecutively*: shared state; `--test-threads=1` | 2·S2 |
| pp. 199–201 | *Showing Function Output*: capture; `--show-output` | 2·S3 |
| p. 201 | *Running a Subset of Tests by Name*; *Running Single Tests* | 2·S0.1, 2·S4.1, 2·S4.2 |
| p. 202 | *Filtering to Run Multiple Tests*: part of a name; module names | 2·S4.3 |
| pp. 202–203 | *Ignoring Tests Unless Specifically Requested* | 2·S4.4, 2·S4.5 |
| p. 203 | *Test Organization*: the two kinds | 2·S5.1 |
| pp. 203–204 | *Unit Tests*; *The `tests` Module and `#[cfg(test)]`* | 2·S5.2 |
| p. 204 | *Private Function Tests* | 2·S5.3 |
| pp. 204–206 | *Integration Tests*; *The `tests` Directory*: own crates; three sections; stopping at a failed section; `--test` | 2·S6 |
| pp. 206–207 | *Submodules in Integration Tests*: `common.rs` and `common/mod.rs` | 2·S7 |
| p. 207 | *Integration Tests for Binary Crates* | 2·S8 |
| p. 207 | *Summary* | 1·S9, 2·S9 |

## Appendix F: Device ledger

**Part 1:**
- S0-1: a light gate that only checks types; three identical cars pass it.
- S0-2: the title cut into a concrete crash barrier.
- S1-1: checkered targets on a car body, with most of it unmeasured.
- S2-1: three marks on the run-up rail.
- S2-2: sensor leads that clip onto `#[test]` and nothing else.
- S2-3: **`gridlines`** behind the summary line; the verdict tab (recurring) introduced.
- S2-4: wheel chocks holding the counters at zero.
- S3-1: two rails and a figure behind the observation window; **`zoomBlur`** on the panic.
- S3-2: an inspection lamp moving down the report.
- S4-1: a shear pin that holds on `true` and snaps on `false`; rectangles to scale.
- S4-2: **`lensBlur`** on the outer module until `use super::*`.
- S4-3: crossed jump leads for `!`.
- S4-4: two rows of arithmetic (pause).
- S5-1: wheel-alignment lines running parallel.
- S5-2: **`thermalVision`**, the two values showing hot.
- S5-3: left-hand and right-hand drive.
- S5-4: the skid pad; **`noiseDisplacement`** on the unpredictable path.
- S5-5: two strain gauges, `PartialEq` and `Debug`.
- S6-1: an interchangeable front panel around a fixed name.
- S6-2: a damage tag whose empty line is filled in.
- S7-1: a seat-belt pretensioner, tested by firing it.
- S7-2: a speed strip with nothing at the end of it.
- S7-3: skid marks leading to the wrong wall (pause).
- S7-4: **`cornerPin`**, the expected text locked over the message.
- S8-1: a run-off area with two painted boxes.
- S8-2: an abort line across the rail (pause).
- S8-3: a continuity tester on `Err(…)`.
- S9-1: a four-star crash rating; callbacks to the car and the targets.

**Part 2:**
- S0-1: a set list taped to the stage floor.
- S0-2: the title on a sandwich board.
- S1-1: a stage box divided by the `--`.
- S2-1: four channel strips against one.
- S2-2: two tests on one microphone; **`whiteNoise`** in the file (pause).
- S2-3: a second microphone; the solo button.
- S3-1: acoustic panels; **`regionBlur`** on the captured line.
- S3-2: headphones on the passing test.
- S4-1: the talkback mic calling one name.
- S4-2: a step for one and a riser for many.
- S4-3: matching letters lit; **`glow`** on the shared prefix (pause).
- S4-4: the encore, below a ruled line on the set list; the gold tab.
- S4-5: the encore called; the line rubbed out.
- S5-1: the close microphone and the listener's seat; **`rings`** across the hall.
- S5-2: **`venetianBlinds`** over the tests module during `cargo build`.
- S5-3: the stage door opened from inside.
- S6-1: the box office window, giving out public items only.
- S6-2: three pedals in series, and a bypass cable (pause).
- S6-3: one lamp of the lighting rig, wide then narrow.
- S7-1: a lit drum riser with nobody on it.
- S7-2: the riser rolled behind the backline.
- S8-1: an amplifier head with no output socket.
- S8-2: an equipment rack and a thin front plate; **`shine`**.
- S9-1: the set list ticked; the sandwich board turned round.

**First choices replaced** because earlier outlines use them:
- a crash sled, now the run-up rail;
- an umbilical cable for `#[test]`, now sensor leads;
- numbered evidence markers, now the inspection lamp;
- dust sheets and roller shutters for the unused counters, now wheel chocks;
- a gear lever in reverse for `!`, now crossed jump leads;
- twin seat-belt buckles for `&&`, now plain arithmetic;
- a black box recorder for the custom message, now the damage tag;
- an airbag for `should_panic`, now the pretensioner;
- a litmus strip for `is_err`, now the continuity tester;
- navigation lights for `Ok` and `Err`, which belong to *Crash and Burn*, now the run-off boxes;
- a recording studio (seven earlier uses), now the venue's sound check;
- a patch bay for the `--`, now the stage box;
- a level meter for parallel runs, now whole channel strips;
- two plugs and one jack socket for two names, now the step and the riser;
- a lanyard or backstage pass for private functions, now the stage door;
- a bouncer with a guest list for `pub`, now the box office window;
- house lights and a follow spot for `--test`, now a lamp on the rig;
- a stagehand wrongly on stage for `common.rs`, now the empty riser.
