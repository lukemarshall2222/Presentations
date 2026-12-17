# Too Much in Main *(working title)*
### Building a small search tool in Rust, in two parts: a working program whose `main` does everything, taken apart into pieces that can be tested; then the search itself, written test first, with an environment variable and errors sent where they belong

*An outline for two videos on *The Rust Programming Language*, 3rd edition (Rust 1.85, edition 2024), "An I/O Project: Building a Command Line Program": `material/The-Rust-PL.pdf`, PDF pp. 208–230. Builder tags like *[p. 209]* name the source pages, for the builder only. Every stage of the program, and every compiler message and run on screen, was built and run with rustc/cargo 1.98.1, including the stages that are meant to fail. `check/check.py` rebuilds all 32 stages in a scratch copy and diffs against `check/expected/`: 32/32 match.*

Rendered videos (Remotion, 1920×1080) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.
- **Two parts, each standalone.**
  - **Part 1, *Too Much in Main*** (~13 min): what grep does; reading command line arguments with `env::args` and `collect`; reading a file; the four problems with a `main` that does everything; the split between `main.rs` and `lib.rs`; `parse_config`, a `Config` struct and the cost of `clone`; from an index panic to a `Result` and a clean exit; `run`, `Box<dyn Error>`, `?` and `if let Err`; moving the search into a library.
  - **Part 2, *Red First*** (~12 min): the four steps of test-driven development; a failing test for `search`; which argument the result borrows from; `lines`, `contains` and `push`; a case-insensitive search, also test first; an option set by an environment variable; standard output, standard error and `eprintln!`.

  Neither says "part 2 of", and neither refers to the other. Part 2 recaps in one beat the program it starts from.
- **It never points at its source.** Not "the book", "chapter", "listing", "project", or a section name. No forward references: the source's pointers to iterators, closures and trait objects later on are dropped. Each idea is explained on the spot as far as it's needed. For example, an iterator "produces a series of values", a closure is "a small function written inline", and `Box<dyn Error>` is "any kind of error".
- **Code, commands and output are exact,** as rustc/cargo 1.98.1 prints them today (Appendix A). Three kinds of differences from the printed text are shown as today's:
  - the thread id that panics now print;
  - two line numbers, `25:21` and `17:5`, which are right for the code as shown;
  - the wording of the warning notes, and the extra sections `cargo test` prints.

  Version-dependent details (the thread id, `/rustc/` paths, build times) are labelled *yours will differ*. Anything drawn that isn't real output is tagged *illustration* or *for example*.
- **Short gaps between scenes:** about 0.6 s, with no end holds. Each part has **three pause beats**, each with the 4-second countdown ring.
- **One animation per slide,** written under its beat. One moving idea at a time, moving only while the narration is on it. During a countdown only the question and the ring show. No device repeats within a part, across the two parts, or from earlier videos. Each was grepped against every outline in `products/`; replacements are in Appendix F. The exceptions are the named recurring elements and callbacks named as such.
- **Heavy effects, each used once, for one meaning:**
  - **Part 1:**
    - `fisheye`, an argument that isn't valid text (S1-5);
    - `evolve`, the file's contents arriving in memory (S2-2);
    - `irisWipe`, the second file opening beside `main.rs` (S3-3);
    - `mirror`, a string cloned (S4-3);
    - `whiteBalance`, a message for programmers turned into one for users (S5-4);
    - `starburst`, the finished structure (S7-3).
  - **Part 2:**
    - `scanlines`, text read as separate lines (S3-1);
    - `magnify`, the query found inside a word (S3-2);
    - `grayscale`, a comparison that can't see case (S4-3);
    - `pixelate`, what lowercasing can't resolve (S4-5);
    - `levels`, the extra lines that ignoring case brings up (S5-3);
    - `paper`, results kept in a file (S6-4).
- **Mono rules:** ⇒ never ⟹; 1/2 never ½. Check `::`, `'a`, `&'static`, `->`, `|err|`, `--`, `>` and rustc's box-drawing gutter in JetBrains Mono. Also check `ß` and `É` (Part 2, S4.5). Ligatures off, so `--` and `->` stay as typed.

---

## 0. Production frame

| | Part 1 · *Too Much in Main* | Part 2 · *Red First* |
|---|---|---|
| **Target runtime** | ≈ 13 min: 9 sections, 29 beats, about 10,500 characters at the real eleven_v4 rate (about 14 characters a second) | ≈ 12 min: 8 sections, 29 beats, about 9,800 characters |
| **Assumed audience** | Has written a little Rust: `let`, functions, structs with methods, `match` on a `Result`, `Vec`, `cargo run`. | Same, plus a one-beat recap of the program. Has seen a test function; `#[test]` is explained in a phrase. |
| **Thesis** | A program that reads its arguments and a file can be written in a dozen lines, all in `main`. It works, and it has four problems: `main` does too many jobs, its variables have no clear purpose, every file error gets the same words from us, and a missing argument crashes it. Fix them in small steps, running the program after each. Put the configuration in a struct, return errors as `Result`, gather all the error handling in `main`, and move the logic into a library, where it can be called and tested. | Write the test first and watch it fail for the reason you expect, then write just enough code to make it pass. Along the way the compiler asks which argument the result borrows from, and the honest answer is the text, not the query. The same steps add a case-insensitive search. An environment variable turns it on, for a whole terminal session. Last, results go to standard output and errors to standard error, so redirecting one doesn't hide the other. |
| **One-line answer** | Keep `main` small enough to check by reading; everything else goes where a test can reach it. | See it fail first, then make it pass; and send errors where they'll still be seen. |

**Terminology** (say each once, where it first appears):
- **Part 1:** grep; command line argument; `--`; iterator (as "something that produces a series of values"); `collect`; invalid Unicode, `OsString`; refactoring; separation of concerns; binary crate and library crate; tuple; `Config`; `clone`; associated function; `panic!`; string literal, `'static`; `unwrap_or_else`; closure (as "a small function written inline"); exit status; unit type `()`; `Box<dyn Error>` (as "any kind of error"); `dyn`; side effects; public API.
- **Part 2:** test-driven development (TDD); refactor; `unimplemented!`; lifetime, `'a`; borrowed value; `lines`, `contains`, `push`; environment variable; terminal session; shadowing; `to_lowercase`; allocation; `env::var`, `is_ok`; precedence; standard output (stdout) and standard error (stderr); redirecting with `>`; `eprintln!`.

### Notation on screen: the Rust series' visual language
- **Palette** (the Remotion kit's `C`):
  - ground #16181d, panel #1f232b, text #f3efe6, dim #a3a9b6;
  - blue #6aa9ff, violet #b39dff, teal #5ec4b6, gold #ffbf5e, red #ff6b6b, green #5fd99a, orange #e08a5b, slate #9aa3b5.
- **Colour roles:**
  - Rust keywords (`fn`, `let`, `use`, `impl`, `pub`, `struct`, `if`, `for`, `return`) violet;
  - types and variants (`Vec<String>`, `Config`, `Result`, `Ok`, `Err`) teal;
  - values and literals gold;
  - functions and macros (`env::args`, `collect`, `clone`, `println!`, `search`) blue;
  - lifetimes (`'a`, `'static`) orange;
  - compiler errors and panics red, warnings gold, successful runs and passing tests green;
  - terminal panels on a darker ground (#101216).
- **Recurring elements:**
  1. **the Rust code card**, with the file name on its tab, `src/main.rs` or `src/lib.rs`. New or changed lines are tinted; the rest stay dim;
  2. **the terminal card**, holding the command and its real output;
  3. **the compiler message card**, laid out as rustc prints it, with its `-->` line, gutter, underlines and labels;
  4. **the countdown ring;**
  5. **the poem card**, the eight lines of `poem.txt` with the blank line after the fourth. It appears in both parts;
  6. **the unicyclist** (Part 1 only), the sign for `main`: one performer doing every act. Appears in S0-2, S2-3 and S8-1;
  7. **the neon sign** (Part 2 only), outside the office window, the sign for the `IGNORE_CASE` environment variable. Appears in S4-1, S5-2, S5-3, S5-4 and S5-5. It means one thing: lit is set, unlit is not set.
- **Worlds:**
  - Part 1 draws its few metaphors from **a circus**: one performer doing every act, then a troupe with one act each.
  - Part 2 uses **a detective at work**: a case file, an identikit sketch, handcuffs, house-to-house enquiries, a neon sign outside the window.

  Neither world is used by any earlier outline (grepped).
- **Never more than about 4 lines of text** besides a code, terminal, poem or compiler card.

### Running examples (all built and run with rustc/cargo 1.98.1; `check/`)
Blank lines are restored where the PDF's typesetting dropped them, in the code and in the poem. The panic line numbers depend on them.

- **The sample file, `poem.txt`,** eight lines by Emily Dickinson:
  ```text
  I'm nobody! Who are you?
  Are you nobody, too?
  Then there's a pair of us - don't tell!
  They'd banish us, you know.

  How dreary to be somebody!
  How public, like a frog
  To tell your name the livelong day
  To an admiring bog!
  ```
- **Part 1:**
  - **`dbg!(args)`:** `cargo run` prints `[src/main.rs:5:5] args = [` / `    "target/debug/minigrep",` / `]`. With `-- needle haystack`, the list also holds `"needle"` and `"haystack"`.
  - **No type annotation:** `error[E0283]: type annotations needed`, at `src/main.rs:4:9`, with the label `type must be known at this point` under `collect`.
  - **An argument that isn't valid Unicode** (the single byte `0xFF`, *for example*): `env::args` panics with ``called `Result::unwrap()` on an `Err` value: "\xFF"``, exit status 101. `env::args_os` prints `"\xFF"` and exits 0.
  - **Two variables:** `cargo run -- test sample.txt` prints `Searching for test` and `In file sample.txt`.
  - **Reading the file:** `cargo run -- the poem.txt` prints `Searching for the`, `In file poem.txt`, `With text:` and the poem.
  - **Reading what can't be read,** with `expect`. Both panic at `src/main.rs:14:10`:
    - a missing file: `Should have been able to read the file: Os { code: 2, kind: NotFound, message: "No such file or directory" }`;
    - a directory, `src` (*for example*): `Should have been able to read the file: Os { code: 21, kind: IsADirectory, message: "Is a directory" }`.
  - **`Config` without `clone`:** ``error[E0508]: cannot move out of type `[String]`, a non-copy slice``, at `24:17` and again at `25:21`. The help ends: `consider cloning the value if the performance cost is acceptable`.
  - **`Config::new`, no arguments:**
    ```text
    thread 'main' (45050861) panicked at src/main.rs:25:21:
    index out of bounds: the len is 1 but the index is 1
    note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
    ```
    The number in parentheses is the thread's id (*yours will differ*).
  - **With the length check:** `panicked at src/main.rs:26:13:` / `not enough arguments`, plus the same note.
  - **`Config::build` with `main` not yet updated:** ``error[E0599]: no associated function or constant named `new` found for struct `Config` in the current scope``.
  - **`Config::build`, no arguments:** `Problem parsing arguments: not enough arguments`, exit status 1. Passing only `frog` gives the same.
  - **`run(config);` with its `Result` ignored:** ``warning: unused `Result` that must be used``, at `src/main.rs:17:5`. Run on `missing.txt` it prints `Searching for the` and `In file missing.txt`, nothing more, and exits **0**.
  - **With `if let Err(e)`:**
    - a missing file: `Application error: No such file or directory (os error 2)`, exit status 1;
    - a directory: `Application error: Is a directory (os error 21)`, exit status 1.
  - **After the split:** it builds with two unused-variable warnings. Running it panics at `src/lib.rs:2:5` with `not implemented`.
- **Part 2:**
  - **`one_result` against `unimplemented!()`:** `test tests::one_result ... FAILED`, panicked at `src/lib.rs:2:5` with `not implemented`.
  - **Against `vec![]`:**
    ```text
    thread 'tests::one_result' (45050861) panicked at src/lib.rs:17:9:
    assertion `left == right` failed
      left: ["safe, fast, productive."]
     right: []
    ```
  - **No lifetimes:**
    ```text
    error[E0106]: missing lifetime specifier
     --> src/lib.rs:1:51
      |
    1 | pub fn search(query: &str, contents: &str) -> Vec<&str> {
      |                      ----            ----         ^ expected named lifetime parameter
      |
      = help: this function's return type contains a borrowed value, but the signature does not say whether it is borrowed from `query` or `contents`
    help: consider introducing a named lifetime parameter
      |
    1 | pub fn search<'a>(query: &'a str, contents: &'a str) -> Vec<&'a str> {
      |              ++++         ++                 ++              ++
    ```
  - **The suggested signature, with a caller whose query ends first** (*for example*): ``error[E0597]: `query` does not live long enough``. With `'a` on `contents` only, the same caller compiles and prints `["safe, fast, productive."]`.
  - **Only the loop:** ``error[E0308]: mismatched types``, ``expected `Vec<&str>`, found `()` ``.
  - **The finished `search`:** `cargo test` passes. Then:
    - `frog` gives `How public, like a frog`;
    - `body` gives `I'm nobody! Who are you?`, `Are you nobody, too?` and `How dreary to be somebody!`;
    - `monomorphization` gives nothing, and exits 0.
  - **The case-insensitive test, with no function yet:** ``error[E0425]: cannot find function `search_case_insensitive` in this scope``.
  - **`contains(query)` with a `String`:** ``error[E0277]: the trait bound `String: Pattern` is not satisfied``, with the help `consider borrowing here`.
  - **Both tests:** `test tests::case_insensitive ... ok`, `test tests::case_sensitive ... ok`, `2 passed`.
  - **Unicode** (*for example*), over the lines `Straße`, `STRASSE`, `ÉCOLE`:
    - `strasse` finds only `STRASSE`;
    - `école` finds `ÉCOLE`;
    - `ecole` finds nothing.
  - **`ignore_case` added to `Config` only:** ``error[E0063]: missing field `ignore_case` in initializer of `Config` ``.
  - **`cargo run -- to poem.txt`:** `Are you nobody, too?` and `How dreary to be somebody!`.
  - **With `IGNORE_CASE` set** to `1`, to `0`, or to nothing at all: the same two, then `To tell your name the livelong day` and `To an admiring bog!`.
  - **`cargo run > output.txt`, errors on `println!`:** the screen shows only Cargo's own lines. `output.txt` holds `Problem parsing arguments: not enough arguments`.
  - **The same, errors on `eprintln!`:** the message is on the screen and `output.txt` is 0 bytes.
  - **`cargo run -- to poem.txt > output.txt`:** nothing from the program on the screen; `output.txt` holds the two lines.

### Pause beats (4 s countdown ring each)
- **Part 1:**
  1. **S1.4, How many?** `cargo run -- needle haystack`. How many values does `args` hold, and what's the first one? *(Three. The first is `"target/debug/minigrep"`, the name the program was run by; `needle` is at index 1 and `haystack` at index 2.)*
  2. **S5.1, No arguments.** You run the program with no arguments at all. What does the user see? *(A panic: `index out of bounds: the len is 1 but the index is 1`. `args` holds only the program's name, so `args[1]` isn't there.)*
  3. **S6.3, Nobody's listening.** `main` calls `run(config);` and ignores what it returns. The file is missing. What does the program print after the two opening lines, and what's its exit status? *(Nothing, and 0. The error came back in the `Result` and was dropped, so the program looks as if it succeeded.)*
- **Part 2:**
  1. **S2.1, Borrowed from whom?** `search` takes a `query` and `contents`, and returns some lines. Which of the two arguments do the results borrow from? *(`contents`. The lines returned are slices of the text being searched; nothing in them points into the query.)*
  2. **S5.4, Set to zero.** You run it with `IGNORE_CASE=0` and the query `to`. How many lines come back? *(Four. `is_ok` asks whether the variable is set, not what it says, and `0` is set.)*
  3. **S6.2, Where did it go?** You run `cargo run > output.txt` with no arguments, so the program fails. Where does its error message end up? *(In `output.txt`. `println!` writes to standard output, and standard output now goes to the file.)*

---

# PART 1 · *Too Much in Main* (~13 min)

## S0. Cold open (~0.6 min) *[p. 208]*

**S0.1: What grep does**
- Give grep a word and a file. It reads the file, finds the lines that contain the word, and prints them. We'll build a small version of it in Rust.
- Rust suits command line tools: it's fast, it's safe, it builds to a single file, and it runs on every major platform. There's already a full grep written in it, ripgrep, by Andrew Gallant. Ours will be much simpler.
- *On screen:* the poem card; the word `frog`; "fast, safe, one binary, cross-platform".

*Animation, slide S0-1*
- The poem card stands beside a fairground high striker, the test-your-strength tower with a bell on top. On "lines that contain the word", each poem line in turn strikes the pad and its puck climbs. Seven fall short. The line `How public, like a frog` sends the puck all the way up, and the bell swings.
- On "Rust suits", the four words list beside the tower, one as each is said.
- End state: one line lit at the top, the rest dim.

**S0.2: Title**
- Title "Too Much in Main"; subtitle "Build it, then take it apart".
- *On screen:* the title card.

*Animation, slide S0-2*
- A unicyclist wobbles in along the title's baseline from the left, and keeps balance under the middle of it. This is the recurring sign for `main`.
- The subtitle fades in on "take it apart". The wobble settles. Nothing else moves.

## S1. Reading the arguments (~2.2 min) *[pp. 209–210]*

**S1.1: Two hyphens**
- Make a project with `cargo new minigrep`. We want to run it like this, with a string to search for and a file to search in:
  ```text
  $ cargo run -- searchstring example-filename.txt
  ```
  The two hyphens divide the line. What comes before is for Cargo; what comes after is for our program. There are libraries on crates.io that read arguments for you, but doing it by hand shows how it works.
- *On screen:* the command, in two colours either side of `--`.

*Animation, slide S1-1*
- A ticket booth stands at the circus entrance, under the `--`. On "for Cargo", the word `run` walks up and is kept at the booth.
- On "for our program", `searchstring` and `example-filename.txt` walk past it and in. End state: the command split at the booth, each half labelled.

**S1.2: A series of values, then a collection**
- ```rust
  use std::env;

  fn main() {
      let args: Vec<String> = env::args().collect();
      dbg!(args);
  }
  ```
  `env::args` gives an iterator: something that produces a series of values, one after another. `collect` gathers everything it produces into a collection, here a vector.
- We bring in `std::env`, the module, not the function itself. `env::args` is clear; a bare `args` could look like a function of our own.
- *On screen:* the code card.

*Animation, slide S1-2*
- A tiny car drives in, labelled `env::args()`. On "one after another", clowns climb out of it, one at a time, far more than the car could hold, each wearing one argument.
- On "`collect` gathers", they sit down in a row of numbered places, and a bracket `Vec<String>` closes around the row. End state: an empty car, a full row.

**S1.3: Say which collection**
- `collect` can build many kinds of collection, so you have to say which one you want. You rarely need to write types in Rust, but here you often do. Leave it out, and the compiler stops: "type annotations needed".
- *On screen:* the line with and without `: Vec<String>`; the E0283 compiler card, shortened and marked so.

*Animation, slide S1-3*
- The annotation lifts off the line and the compiler card prints. Beside it, a candyfloss machine spins, its sugar threads whirling round the drum with nothing to gather on (*illustration*).
- On "say which one", `: Vec<String>` drops back into the line, a stick labelled `Vec` dips into the drum, and the threads wind onto it. End state: the annotated line, green, and one full stick.

**S1.4: The first value (pause)**
- Run it with two arguments.
- **Pause:** `cargo run -- needle haystack`. How many values does `args` hold, and what's the first one?
- *Pause, 4 s.* Answer: three. The first is `"target/debug/minigrep"`, the name our program was run by. C does the same. It's handy if you want to print the program's name, or behave differently under another name. Our two arguments are at index 1 and index 2.
- *On screen:* the command; the question; then the real `dbg!` output.

*Animation, slide S1-4*
- During the countdown only the command, the question and the ring show; nothing moves.
- After the ring, the terminal card prints the list. A banner-bearer marches in at the head of the line carrying `target/debug/minigrep`, with `needle` and `haystack` behind.
- On "index 1 and index 2", the numbers `0 1 2` appear at their feet. End state: the marching order beside the output.

**S1.5: When an argument isn't text**
- One warning. `env::args` panics if any argument isn't valid Unicode. If your program must accept those, use `env::args_os`, which gives `OsString` values. They differ from platform to platform and take more work to handle, so we'll stay with `args`.
- Given the single byte `0xFF`, *for example*, the first panics and the second prints `"\xFF"`.
- *On screen:* two terminal cards, `env::args` in red and `env::args_os` in green.

*Animation, slide S1-5*
- On "isn't valid Unicode", the argument's card slides behind a goldfish bowl, and `fisheye` bends it out of shape (its only use): something is there, but it can't be read as text.
- On "`args_os`", it slides out the other side labelled `OsString`, still `"\xFF"`, flat again. End state: the panic on the left, the byte kept as it is on the right.

## S2. A working program (~1.1 min) *[pp. 210–212]*

**S2.1: Two names**
- Give the two arguments names:
  ```rust
  let query = &args[1];
  let file_path = &args[2];
  ```
  Index 0 is the program, so ours start at 1. For now, print them, to check. Run it with `test` and `sample.txt`, and both land in the right places.
- *On screen:* the code card; the terminal card: `Searching for test`, `In file sample.txt`.

*Animation, slide S2-1*
- The three values stand in a row. On "`query`", a sash reading `query` is looped over the one at index 1; on "`file_path`", a second sash over the one at index 2. The one at index 0 gets none and dims.
- On "run it", the terminal card prints its two lines. End state: two sashes, two lines of output.

**S2.2: Reading the file**
- For something to search, put a short poem in `poem.txt`, in the project's root folder. Then:
  ```rust
  let contents = fs::read_to_string(file_path)
      .expect("Should have been able to read the file");

  println!("With text:\n{contents}");
  ```
  `use std::fs` at the top. `read_to_string` opens the file and returns an `io::Result<String>`: the whole text, or an error. Run it, and the poem prints.
- *On screen:* the code card; the poem card.

*Animation, slide S2-2*
- On "`read_to_string`", an aerial silk drops from the top of the frame. `evolve` reveals it from the top down (its only use), with the poem on it line by line: the file's contents arriving in memory.
- On "the poem prints", the same lines appear on the terminal card. End state: the code, the silk, the output.

**S2.3: It works, but**
- It works. But `main` now reads the arguments, names them, opens the file, deals with errors, and prints. And its error handling is thin. In a program this size that's not a big problem. It becomes one as the program grows, and a small program is much easier to fix. So refactor early: change the structure without changing what it does.
- *On screen:* `main`, with five jobs marked down its side.

*Animation, slide S2-3*
- The unicyclist is back. On each job, a spinning plate goes up: one on each hand, one on each elbow, one on the chin: *read*, *name*, *open*, *handle errors*, *print*.
- On "as the program grows", a sixth plate, unlabelled, is held out from the edge of the frame, with nowhere to put it. End state: the performer, five plates, one waiting.

## S3. Four problems, one plan (~1.9 min) *[pp. 212–213]*

**S3.1: Jobs and names**
- First problem: `main` has more than one job, reading arguments and reading files. The more jobs a function has, the harder it is to reason about, to test, and to change safely. One function, one job.
- Second: its variables are mixed together. `query` and `file_path` say how the program should run. `contents` is the data it works on. The more there are in scope, the harder it is to remember what each is for. Group the settings into one structure.
- *On screen:* the two problems; the variable names.

*Animation, slide S3-1*
- A giant clown shoe is tipped up, and the names `args`, `query`, `file_path`, `contents` tumble out in a heap, one after another.
- On "group the settings", a shoelace loops round `query` and `file_path` and ties them together with a bow. `contents` is left on its own. End state: one tied pair, two loose names.

**S3.2: Errors that don't help**
- Third: our own message for a file error never changes. A file may be missing, or you may not be allowed to open it. Either way we print *Should have been able to read the file*, and the real cause trails after it as debugging text.
- Fourth: with too few arguments, the user gets an index-out-of-bounds error from Rust, which explains nothing to them. All the error handling should be in one place, with messages meant for the people who use the program.
- *On screen:* the two real panics, missing file and directory, with the shared part lit and the differing part dim; the fourth problem in words.

*Animation, slide S3-2*
- Two different mishaps are announced, *file missing* and *it's a directory*. Each gets an identical custard pie, labelled *Should have been able to read the file* (*illustration*). The shared words light in both outputs.
- On "in one place", a single tray slides in, empty, labelled *errors, for users*. End state: two identical pies and the tray.

**S3.3: Where things should live**
- Rust programmers have a usual answer. Split the program into `main.rs` and `lib.rs`, and move the logic into `lib.rs`. Small argument parsing can stay in `main`; when it grows, take it out into its own functions or types.
- What's left in `main` is four things: call the argument parsing, set up any other configuration, call a `run` function, and handle its error.
- You can't test `main` directly. So make it small enough to check by reading, and put everything else where a test can reach it.
- *On screen:* two file tabs; `main`'s four jobs.

*Animation, slide S3-3*
- The frame holds one circus tent, `src/main.rs`. On "`lib.rs`", `irisWipe` opens a round hole in its canvas wall (its only use), and through it you see a second tent, `src/lib.rs`, lit and empty.
- On the four jobs, four lines list in the first tent. On "where a test can reach it", *the logic* appears in the second. End state: two tents, side by side.

## S4. `Config` (~1.8 min) *[pp. 213–215]*

**S4.1: Take the parsing out**
- Small steps. First, move the two lines that pick out the arguments into a function:
  ```rust
  let (query, file_path) = parse_config(&args);
  ```
  ```rust
  fn parse_config(args: &[String]) -> (&str, &str) {
      let query = &args[1];
      let file_path = &args[2];

      (query, file_path)
  }
  ```
  `main` no longer decides which argument is which. It may look like a lot of fuss for two lines. But run it again after each small step, and if something breaks, you know which step did it.
- *On screen:* the code card, before and after; the same run.

*Animation, slide S4-1*
- A tightrope runs from `main` to `parse_config`. On "move the two lines", the two lines walk across it, one careful step at a time, and settle inside the function.
- On "run it again", the terminal card reruns and prints the same output. A net under the rope is labelled *run it after every step*. End state: both functions, the rope, the same output.

**S4.2: Two values that belong together**
- We return a tuple, then pull it straight apart again. That's a hint that something is missing. So is the name: *parse config*. These two values are one thing, a configuration. Say so, with a struct:
  ```rust
  struct Config {
      query: String,
      file_path: String,
  }
  ```
  Now `main` uses `config.query` and `config.file_path`, and anyone reading knows what they are for.
- *On screen:* `(&str, &str)` beside the struct; the changed lines of `main`.

*Animation, slide S4-2*
- Two performers labelled `query` and `file_path` run on together, then split up at once: the tuple. They do it twice.
- On "one thing, a configuration", a pantomime-horse costume labelled `Config` drops over them: `query` in front, `file_path` behind. It trots across `main` as one. End state: the horse beside the struct.

**S4.3: Who owns the strings**
- `Config` holds owned `String`s. But `args` owns them already, and `parse_config` only borrows `args`. Try to take them, and the compiler refuses: "cannot move out of type `[String]`".
- The simplest way out is to copy them:
  ```rust
  let query = args[1].clone();
  let file_path = args[2].clone();
  ```
  A clone costs some time and memory. Many Rust programmers avoid it for that reason. But here it happens once, on two short strings; `the` and `poem.txt` are eleven bytes between them. In return there are no references to keep track of. A working program that's slightly inefficient beats one you never finish tuning.
- *On screen:* the E0508 card, shortened and marked so; the two `.clone()` lines.

*Animation, slide S4-3*
- On "refuses", `Config` reaches for the string `"the"` in `args`, which stays fixed in place; the compiler card prints.
- On "copy them", `mirror` reflects the string across the frame's centre line (its only use). The reflection settles into `Config`, as a string of its own, with the original still in `args`.
- On "eleven bytes", two kernels of popcorn drop into a tub, *for example*: the whole cost. End state: two strings, two owners.

**S4.4: A function that belongs to `Config`**
- `parse_config` exists to make a `Config`, so attach it to `Config`. Put it in an `impl` block and call it `new`:
  ```rust
  impl Config {
      fn new(args: &[String]) -> Config {
          let query = args[1].clone();
          let file_path = args[2].clone();

          Config { query, file_path }
      }
  }
  ```
  Now you write `Config::new`, just as you'd write `String::new`.
- *On screen:* the code card; `String::new()` above `Config::new(&args)`.

*Animation, slide S4-4*
- A circus caravan stands with `parse_config` painted on its door. On "attach it", the caravan is hitched behind a wagon labelled `impl Config`.
- On "call it `new`", a brush paints over the old name, and `new` is lettered in its place. End state: one convoy, reading `Config` then `new`.

## S5. Too few arguments (~2 min) *[pp. 215–217]*

**S5.1: No arguments (pause)**
- The parsing is tidy. The error handling isn't.
- **Pause:** you run the program with no arguments at all. What does the user see?
- *Pause, 4 s.* Answer: a panic. "index out of bounds: the len is 1 but the index is 1". `args` holds only the program's name, so there is no `args[1]`. That message is for a programmer. It doesn't tell a user what to do.
- *On screen:* `$ cargo run`; the question; then the real panic.

*Animation, slide S5-1*
- During the countdown only the command, the question and the ring show; nothing moves.
- After the ring, an elephant stands on a tub numbered 0. It puts a foot out for tub 1, which isn't there, and stays with the foot in the air.
- The panic prints on the terminal card, and `25:21` lights with the `args[1]` it points to. End state: the elephant, one tub, the message.

**S5.2: Check first**
- Check the length before using it:
  ```rust
  if args.len() < 3 {
      panic!("not enough arguments");
  }
  ```
  After this check, the rest of the function can rely on three items being there. The message is better. But the user still sees the thread name and a note about backtraces. And a panic is for mistakes in the program. This is a mistake in how it was used.
- *On screen:* the code card; the terminal card, with the useful line bright and the rest dim.

*Animation, slide S5-2*
- A human pyramid needs three in its bottom row. One steps up, labelled `args[0]`; the places for 1 and 2 stay as dotted outlines. On "check the length", a count under the row reads `1 < 3`, and the climb stops before it starts.
- On "still sees", the terminal card prints; only `not enough arguments` stays bright. End state: an incomplete row, a half-useful message.

**S5.3: Return the problem instead**
- So return a `Result`, and let the caller decide. And change the name: people expect a function called `new` never to fail, so call this one `build`.
  ```rust
  fn build(args: &[String]) -> Result<Config, &'static str> {
      if args.len() < 3 {
          return Err("not enough arguments");
      }

      let query = args[1].clone();
      let file_path = args[2].clone();

      Ok(Config { query, file_path })
  }
  ```
  The error is a string literal, and `'static` says it lasts as long as the program. `main` still calls `new`, so this won't compile until we change `main` too.
- *On screen:* the code card, with the three changes tinted: the return type, the `Err`, the `Ok`.

*Animation, slide S5-3*
- A circus cannon labelled `build` is fed `args`. On "`Ok`", with three items, it fires, and a `Config` sails out and lands on its feet.
- On "`Err`", with one item, the cannon goes off and only a small flag pops out of the barrel, reading `not enough arguments`. Nothing explodes. End state: both shots, side by side.

**S5.4: A message for people**
- ```rust
  let config = Config::build(&args).unwrap_or_else(|err| {
      println!("Problem parsing arguments: {err}");
      process::exit(1);
  });
  ```
  `unwrap_or_else` gives you the value inside an `Ok`. On an `Err`, it calls the small function you wrote inline, a closure, and passes it the error, here as `err`.
- We print the message and call `process::exit(1)`, which stops the program at once with exit status 1. Any status but zero tells whatever ran us that something went wrong.
- Run it: *Problem parsing arguments: not enough arguments*. One line, for people.
- *On screen:* the code card; the old output above, the new output below.

*Animation, slide S5-4*
- The old three-line panic stands in cold blue light. On "for people", `whiteBalance` warms the terminal card from cold to amber (its only use). The thread line and the backtrace note fade out, and the one new line is left.
- On "exit status 1", a small `1` appears after the prompt. End state: one warm line and its status.

## S6. The rest of the logic (~1.9 min) *[pp. 217–219]*

**S6.1: A function called `run`**
- Now the rest. Everything in `main` that isn't configuration or error handling goes into a function called `run`:
  ```rust
  fn run(config: Config) {
      let contents = fs::read_to_string(config.file_path)
          .expect("Should have been able to read the file");

      println!("With text:\n{contents}");
  }
  ```
  `main` just calls `run(config)`.
- *On screen:* `main` before and after; `run`.

*Animation, slide S6-1*
- A strongman bends to the block of lines in `main`, gets both hands under it, lifts it out whole, and sets it down under `fn run`.
- Where it stood, the single line `run(config);` is left, light as a feather. End state: a short `main`, a solid `run`.

**S6.2: Three changes**
- `run` still panics if the file can't be read. Make it return its errors, with three changes:
  ```rust
  fn run(config: Config) -> Result<(), Box<dyn Error>> {
      let contents = fs::read_to_string(config.file_path)?;

      println!("With text:\n{contents}");

      Ok(())
  }
  ```
- One: the return type. On success, nothing, written as the unit type `()`. On failure, `Box<dyn Error>`: any kind of error. `dyn` is short for dynamic. Bring in `std::error::Error` for it.
- Two: `expect` becomes `?`, which hands an error back to the caller instead of panicking.
- Three: `Ok(())` at the end. It looks odd, but it's the usual way to say "this ran for what it does, not for a value".
- *On screen:* the code card, each change tinted as it's said.

*Animation, slide S6-2*
- The signature stands over a trampoline. On "one", "two" and "three" the function bounces once each, and at the top of each bounce one part changes: the return type, then `.expect(…)` into `?`, then the closing `Ok(())`.
- On "any kind of error", three differently shaped error cards drop into one `Box`. End state: the finished function, at rest.

**S6.3: Nobody's listening (pause)**
- This compiles, and works.
- **Pause:** `main` calls `run(config);` and ignores what comes back. The file is missing. What does the program print after its two opening lines, and what's its exit status?
- *Pause, 4 s.* Answer: nothing, and zero. `run` returned an error, and `main` dropped it, so the program looks as if it succeeded.
- The compiler did notice. "unused `Result` that must be used": this `Result` may be an `Err`, which should be handled.
- *On screen:* the line `run(config);`; the question; then the real run on `missing.txt` and the warning card.

*Animation, slide S6-3*
- During the countdown only the line, the question and the ring show; nothing moves.
- After the ring, the terminal card prints its two lines and an exit status of `0`. Beside it, a mime labelled `Err` presses both palms against a wall no one else can see, mouthing words no one hears.
- On "the compiler did notice", the warning card prints beneath, with `17:5` lit. End state: the mime, a `0`, the warning.

**S6.4: Say what went wrong**
- ```rust
  if let Err(e) = run(config) {
      println!("Application error: {e}");
      process::exit(1);
  }
  ```
  `if let` and not `unwrap_or_else`, because on success there's no value to unwrap. We only care whether there was an error. The bodies do the same job: print, then exit.
- Now a missing file says *No such file or directory*. A directory says *Is a directory*. Each cause has its own message, and all of it is handled in `main`.
- *On screen:* the code card; the two real runs, each with exit status 1.

*Animation, slide S6-4*
- A ringmaster steps into `main` and raises a megaphone. On "a missing file", the first message rolls out of it and onto the terminal card; on "a directory", the second, in different words.
- On "handled in `main`", the empty tray from S3-2 slides in beneath and both messages settle on it (a callback). End state: two messages, one tray.

## S7. Into a library (~1.1 min) *[pp. 219–220]*

**S7.1: `search` gets its own file**
- Last, the search itself. It goes in `src/lib.rs`:
  ```rust
  pub fn search<'a>(query: &str, contents: &'a str) -> Vec<&'a str> {
      unimplemented!();
  }
  ```
  It takes the word and the text, and returns the matching lines. The `'a` says those lines are slices of `contents`, not copies. The body isn't written yet, and `unimplemented!` says so.
- `pub` makes it public, part of the library's API. Our own program can call it, a test can call it, and so can anyone else's program.
- *On screen:* the code card, tab `src/lib.rs`.

*Animation, slide S7-1*
- Back at the second tent of S3-3, its tent flap is laced shut. On "`pub`", the lace is pulled and the flap is tied open.
- Three visitors walk up to it in turn, *our program*, *a test*, *someone else's program*, and all three can see in. End state: an open tent, three callers.

**S7.2: Call it**
- In `main.rs`, bring it in with `use minigrep::search;`, and `run` prints what it returns:
  ```rust
  for line in search(&config.query, &contents) {
      println!("{line}");
  }
  ```
  The two *Searching for* and *In file* lines can go, so that the output is only results.
- It builds. Running it panics with *not implemented*, as it should: there's no search yet, only a place for one.
- *On screen:* the code card; the terminal card with `src/lib.rs:2:5` and `not implemented`.

*Animation, slide S7-2*
- A drummer outside the tent begins a drum roll, sticks blurring, as `run` calls `search`. The roll builds; the flap stays empty. No one comes out.
- On "not implemented", the sticks stop, and the terminal card prints the panic. End state: a quiet drum, an open tent, the message.

**S7.3: What's left in main**
- ```rust
  fn main() {
      let args: Vec<String> = env::args().collect();

      let config = Config::build(&args).unwrap_or_else(|err| {
          println!("Problem parsing arguments: {err}");
          process::exit(1);
      });

      if let Err(e) = run(config) {
          println!("Application error: {e}");
          process::exit(1);
      }
  }
  ```
  Collect the arguments. Build the configuration. Run. Handle the errors. You can check it by reading it. Everything else has one job and a name: `Config::build`, `run`, `search`.
- *On screen:* all of `main`; the three names; the four problems, ticked.

*Animation, slide S7-3*
- The troupe walks on for its bow: the horse for `Config`, the strongman for `run`, the open tent for `search`, and the ringmaster for `main` (callbacks). Each takes its place under its name.
- On "one job and a name", `starburst` opens its rays behind the line (its only use). The four problems tick off beneath. End state: the line-up, four ticks.

## S8. Close (~0.4 min)

**S8.1: One job each**
- A program can work and still be badly arranged. Keep `main` small, gather the settings in a struct, return errors as `Result`, and put the logic in a library. And do it in small steps while the program is still small.
- End line: "Keep `main` small enough to check by reading."
- *On screen:* the four points; the end line.

*Animation, slide S8-1*
- The unicyclist returns, plates gone, hands free, and rides steadily out along the baseline of the end line, past the four points as they list.
- End state: the four points and the end line.

---

# PART 2 · *Red First* (~12 min)

## S0. Cold open (~0.8 min) *[pp. 219–220]*

**S0.1: Where we start**
- Here's a small Rust program, `minigrep`. Give it a word and a file, and it should print the lines that contain the word.
- `main` reads the arguments and builds a `Config`, which holds the query and the file path. Then it calls `run`. `run` reads the file, hands the text to a function called `search` in the library, and prints what comes back. If anything fails, `main` prints the error and exits with status 1.
- One thing is missing. The body of `search` is `unimplemented!()`, so running the program panics: *not implemented*.
- *On screen:* four boxes, `main` ⇒ `Config` ⇒ `run` ⇒ `search`; the real panic, at `src/lib.rs:2:5`.

*Animation, slide S0-1*
- A case file drops onto a desk and opens. On each name, a page turns up: `main`, `Config` and `run`, each filled in, with its one job written across it.
- On "one thing is missing", the last page turns up blank, headed `search`, and the panic prints beside it. End state: the open file at its empty page.

**S0.2: Title**
- Title "Red First"; subtitle "A search, written test first".
- *On screen:* the title card.

*Animation, slide S0-2*
- A matchbook lies on the dark desk. Its cover opens, one match is struck, and the red flare lights the title from below.
- The flame steadies as the subtitle fades in. Nothing else moves.

## S1. Test first (~1.4 min) *[pp. 220–222]*

**S1.1: Four steps**
- We'll write `search` by test-driven development. Four steps.
  1. Write a test that fails, and run it, to see it fail for the reason you expect.
  2. Write just enough code to make it pass.
  3. Refactor, and make sure it still passes.
  4. Go back to step one.
- It's one way of many to write software. But it helps shape the code, and it means nothing gets written without a test.
- *On screen:* the four steps.

*Animation, slide S1-1*
- A night watchman makes the rounds of a building with four stations. At each, he turns a key in the watch-clock he carries, and one step prints on its paper dial, at a quarter of the way round.
- On "back to step one", he walks on past the fourth station and arrives at the first again. End state: one dial, four marks, a full circle.

**S1.2: Say what you want**
- The test goes in `src/lib.rs`, in a `tests` module:
  ```rust
  #[cfg(test)]
  mod tests {
      use super::*;

      #[test]
      fn one_result() {
          let query = "duct";
          let contents = "\
  Rust:
  safe, fast, productive.
  Pick three.";

          assert_eq!(
              vec!["safe, fast, productive."],
              search(query, contents)
          );
      }
  }
  ```
  `#[test]` marks the function as a test. The query is `duct`. The text has three lines, and only one contains it, inside *productive*. So we expect a vector holding that one line. The backslash after the quote tells Rust not to start the text with a newline.
- *On screen:* the code card.

*Animation, slide S1-2*
- A police artist's identikit board stands by the code card. On "we expect", its strips slide in one by one and make up a portrait of the answer: one line, `safe, fast, productive.`. No one has gone looking yet; this is only the description.
- On "the backslash", the `\` lights and the gap before `Rust:` closes up. End state: the test, and the description of what it's looking for.

**S1.3: Fail for the right reason**
- Run it. It fails, but only because `unimplemented!` panics. That tells us nothing about searching. So write just enough code to not panic:
  ```rust
  vec![]
  ```
  Return an empty vector. Now it fails for the reason we want: we expected one line, and got none.
- *On screen:* two terminal cards, `not implemented`, then `left: ["safe, fast, productive."]` / ` right: []`.

*Animation, slide S1-3*
- On "got none", the identikit portrait slides up next to a mugshot wall, ruled with height lines, with no one standing in front of it. `left:` labels the portrait; `right:` labels the bare wall.
- The first terminal card dims as the second prints. End state: a portrait, an empty wall, and a test that's red for the right reason.

## S2. Whose lines are they? (~1.9 min) *[p. 222]*

**S2.1: Borrowed from whom? (pause)**
- Look at the signature. If you leave out its lifetimes, the compiler stops with "missing lifetime specifier". The return type contains borrowed strings, and the signature doesn't say which argument they're borrowed from.
- **Pause:** `search` takes a `query` and `contents`, and returns some lines. Which of the two do the results borrow from?
- *Pause, 4 s.* Answer: `contents`. The lines we return are pieces of the text we searched. Nothing in them points into the query.
- *On screen:* the E0106 card, with its `help` suggestion held back for S2.3; the question.

*Animation, slide S2-1*
- The compiler card prints. During the countdown only the question and the ring show; nothing moves.
- After the ring, a ransom note assembles on the desk: the line `safe, fast, productive.` lifts out of the `contents` page and onto the note, leaving a hole exactly its shape. The page labelled `query` has no holes.
- End state: the note, and the page it was cut from.

**S2.2: Say so, with `'a`**
- ```rust
  pub fn search<'a>(query: &str, contents: &'a str) -> Vec<&'a str> {
  ```
  The same `'a` on `contents` and on the result says: what comes back is good for as long as `contents` is. `query` has no part in it. If Rust had to guess, and guessed the query, it would be checking the wrong thing.
- Many languages never ask you for this. Rust does, because a reference is only good while the data behind it is.
- *On screen:* the signature, with the two `'a` in orange.

*Animation, slide S2-2*
- On "the same `'a`", a pair of handcuffs closes: one cuff round `contents`, the other round the result. They can't be separated now.
- On "`query` has no part in it", `query` strolls off to the side, free. End state: two cuffed, one not.

**S2.3: The suggestion that goes too far**
- The compiler offered a fix: put `'a` on both arguments. That compiles. But it says the results borrow from the query too, and they don't.
- Here's a caller, *for example*, whose query goes away before the results are used. With the suggested signature, it's refused: "`query` does not live long enough". With ours, it runs. You know what the function means; the compiler only knows what the signature says.
- *On screen:* the suggestion, struck through in gold; the caller, with its inner block; the E0597 card, shortened and marked so; then the good run.

*Animation, slide S2-3*
- The cuffs of S2-2 again (a continuation): this time `query` is cuffed to the result as well. The inner block's closing brace slides down like a shutter at closing time. `query` has to leave and can't, and E0597 prints.
- On "with ours", the extra cuff clicks open, `query` ducks out under the shutter, and the output prints in green. End state: the shutter down, `query` gone, the result still there.

## S3. Make it pass (~2 min) *[pp. 220, 222–224]*

**S3.1: Line by line**
- Now the search. Go through the text one line at a time. If a line contains the query, keep it. If not, do nothing. At the end, return what you kept.
- `lines` does the first part:
  ```rust
  for line in contents.lines() {
      // do something with line
  }
  ```
  It returns an iterator, which gives the lines one after another. This won't compile yet, because the function promises a vector and returns nothing.
- *On screen:* the steps; the code card; the one-line gist of E0308.

*Animation, slide S3-1*
- The three-line text sits in a microfilm reader. On "one line at a time", `scanlines` passes over its screen (its only use), and the text comes apart into three separate strips as the reel winds on.
- On "won't compile yet", ``expected `Vec<&str>`, found `()` `` appears below in red. End state: three strips, one reel.

**S3.2: Does it contain the word?**
- Strings have a method for this too, `contains`:
  ```rust
  if line.contains(query) {
      // do something with line
  }
  ```
  It's true if the query appears anywhere in the line, even in the middle of a word.
- *On screen:* the code card; the three lines.

*Animation, slide S3-2*
- A lens slides along each line in turn. On "in the middle of a word", it stops over `productive`, and `magnify` enlarges `duct` inside it (its only use), in gold.
- The other two lines dim. End state: one line under the lens.

**S3.3: Keep the matches**
- ```rust
  pub fn search<'a>(query: &str, contents: &'a str) -> Vec<&'a str> {
      let mut results = Vec::new();

      for line in contents.lines() {
          if line.contains(query) {
              results.push(line);
          }
      }

      results
  }
  ```
  Make an empty vector before the loop. Push each matching line onto it. Return it at the end.
- *On screen:* the code card, the new lines tinted.

*Animation, slide S3-3*
- A bulldog clip labelled `results` lies open and empty. On "push", the matching strip from S3-1 slides in and the clip snaps shut on it. The other two strips drop away.
- On "return it", the clip slides off the end of the function. End state: the code, one clipped strip.

**S3.4: Green**
- Run the test. It passes. Now is the time for step three: tidy the code if you want to, and the test will tell you if you break it.
- *On screen:* the terminal card: `test tests::one_result ... ok`, `test result: ok. 1 passed; …`, marked *shortened*.

*Animation, slide S3-4*
- The portrait and the mugshot wall of S1-3 return (a callback). This time someone is standing there: the strip `safe, fast, productive.`. The portrait slides across and lies over it, edge to edge.
- `ok` prints in green. End state: portrait and face as one.

**S3.5: On the real file**
- Now the whole program, on a poem by Emily Dickinson. `frog` should match one line, and does. `body` matches three: *nobody*, *nobody*, *somebody*. And a word that isn't there, `monomorphization`, prints nothing at all.
- *On screen:* the poem card; the three real runs.

*Animation, slide S3-5*
- House-to-house enquiries: the eight lines of the poem are eight houses in a terrace, and an officer calls at each with the query. For `frog`, one lights its window and passes out its line. For `body`, three do. For `monomorphization`, the officer goes down the whole terrace and no light comes on.
- Each run prints on the terminal card as its round ends. End state: the dark terrace, the three outputs: one line, three lines, none.

**S3.6: All at once**
- One thing to know. `search` collects every match before `run` prints the first one. On a very large file, you'd wait for the whole search before seeing anything.
- *On screen:* a timeline, *illustration*: search, search, search, then print.

*Animation, slide S3-6*
- Reporters wait on the station steps, notebooks out. Inside, strip after strip goes onto the clip; no one comes out.
- On "before seeing anything", the door opens at last and all the strips are handed over at once. End state: the steps, every reporter writing.

## S4. Ignore the case (~2.1 min) *[pp. 224–226]*

**S4.1: An option you set once**
- Next, an option: search without caring about capitals. It could be an argument you type every time. We'll use an environment variable instead. You set it once, and every search in that terminal session follows it.
- *On screen:* "argument: every time"; "environment variable: once a session".

*Animation, slide S4-1*
- The office window looks out on a dark street, with an unlit neon sign opposite: `IGNORE_CASE`. This is its first appearance.
- On "every time", a hand torch is switched on for one page on the desk, and off again, twice. On "set it once", the neon sign flickers on, and its glow falls across everything on the desk and stays. End state: the sign lit, the torch put down.

**S4.2: Red again**
- Same steps, so first a failing test. Rename the old one `case_sensitive`, and give its text one more line, `Duct tape.` Its capital D must not match `duct`. That guards what already works.
- The new test asks for `rUsT`, and expects two lines back:
  ```rust
  assert_eq!(
      vec!["Rust:", "Trust me."],
      search_case_insensitive(query, contents)
  );
  ```
  There's no such function yet, so this doesn't even compile. If you want to see it compile and fail, return an empty vector first, as before.
- *On screen:* the two tests, shortened and marked so; the one-line gist of E0425.

*Animation, slide S4-2*
- A speakeasy door with a sliding hatch. The password is `duct`. On "must not match", `Duct tape.` gives its name, and the hatch snaps shut. That's the old test doing its job.
- On "`rUsT`", a second door stands beside it, marked `case_insensitive`, with two callers waiting, `Rust:` and `Trust me.`. There's no one behind that door yet; E0425 prints. End state: one door answered, one not.

**S4.3: Lowercase both sides**
- ```rust
  pub fn search_case_insensitive<'a>(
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
  }
  ```
  It's almost the same function. Lowercase the query once, lowercase each line, then compare. Whether you typed `rust`, `RUST` or `rUsT`, it's `rust` by the time we look. The line we push is the original, capitals and all.
- *On screen:* the code card, the two changed lines tinted.

*Animation, slide S4-3*
- Capitals are drawn in gold and small letters in teal: `rUsT`, `Rust:`, `Trust me.`. On "then compare", `grayscale` drains the colour from them all (its only use), and with it the difference: the letters of `rust` line up in all three.
- On "the original", the two lines are clipped with their colours back. End state: two lines kept, in full colour.

**S4.4: A new string**
- The query was borrowed text. `to_lowercase` can't just point at part of it, because the small `u` and `t` aren't there. So it makes a new `String`. The new one takes over the name `query`, which is called shadowing.
- And `contains` wants a borrowed string, so we pass `&query`. Forget the `&`, and the compiler tells you to add it.
- *On screen:* `&str` `"rUsT"` beside `String` `"rust"`; the help line from E0277.

*Animation, slide S4-4*
- A witness says `rUsT`. A stenographer who only writes small letters takes it down on a fresh pad: `rust`. The speech bubble is still there, unchanged; the pad is new.
- On "`&query`", the pad is held up for `contains` to read, not handed over. End state: the words spoken, the words written down.

**S4.5: Green, with a footnote**
- Run the tests. Both pass: the new one, and the old one.
- A footnote. Lowercasing handles ordinary Unicode, but it isn't perfect. German can write *Straße* or, in capitals, *STRASSE*. Search for `strasse`, and you find only the second. A serious tool would do more.
- *On screen:* `2 passed`; the three words and the real results, *for example*.

*Animation, slide S4-5*
- The two `ok` lines print in green. On "isn't perfect", `Straße` and `STRASSE` are held up side by side, as on two bad photographs. `pixelate` breaks the first into blocks around its `ß` (its only use): to this comparison, that letter is unreadable.
- `STRASSE` is picked out; `Straße` isn't. End state: one found, one missed, marked *for example*.

## S5. Switched on from outside (~1.9 min) *[pp. 226–228]*

**S5.1: One more setting**
- The program has to know which search to use. Add a field to `Config`, `ignore_case: bool`, and let `run` choose:
  ```rust
  let results = if config.ignore_case {
      search_case_insensitive(&config.query, &contents)
  } else {
      search(&config.query, &contents)
  };
  ```
  Bring both functions in with one `use`. It won't compile yet: we've added a field that nothing fills in, and the compiler says so.
- *On screen:* the code card; the one-line gist of E0063.

*Animation, slide S5-1*
- Two detectives sit back to back on one swivel chair, `search` and `search_case_insensitive`. On "let `run` choose", the chair turns to bring one to face the desk, then the other, as `config.ignore_case` reads `false`, then `true`.
- On "won't compile yet", the value goes blank and the chair stops halfway. End state: the chair side-on, the missing field in red.

**S5.2: Is it set?**
- In `Config::build`:
  ```rust
  let ignore_case = env::var("IGNORE_CASE").is_ok();
  ```
  `env::var` returns a `Result`: the variable's value if it's set, an error if it isn't. We don't want the value. We only want to know whether there is one, and `is_ok` says exactly that: true or false.
- *On screen:* the code card; `Ok("…")` ⇒ `true`; `Err(…)` ⇒ `false`.

*Animation, slide S5-2*
- Through the window, the sign opposite is seen from behind, so its lettering is back to front and unreadable. But anyone can see whether it's lit.
- On "true", it's lit, and the note on the desk reads `true`; on "false", it's dark, and the note reads `false`. End state: the sign from behind, `is_ok` beneath it.

**S5.3: Try it**
- First without it. The query is `to`, all in small letters: two lines. Then with the variable set, for this one command:
  ```text
  $ IGNORE_CASE=1 cargo run -- to poem.txt
  ```
  Four lines. The two new ones begin with a capital *To*.
- *On screen:* the poem card; both real runs.

*Animation, slide S5-3*
- The poem lies on the desk in near darkness, with only the first run's two lines bright. On "set", the neon sign lights, and `levels` lifts the shadows on the page (its only use): two more lines come up out of the dark, each with its `To` in gold.
- The second run prints. End state: four bright lines.

**S5.4: Set to zero (pause)**
- **Pause:** you run it with `IGNORE_CASE=0`, and the query `to`. How many lines come back?
- *Pause, 4 s.* Answer: four. `is_ok` asks whether the variable is set, not what it says. Zero is set. Even an empty value is set. To turn the option off, unset the variable.
- *On screen:* the command; the question; then the real run.

*Animation, slide S5-4*
- During the countdown only the command, the question and the ring show; nothing moves.
- After the ring, the sign's lettering changes to `0`, then goes blank, with the tube round the edge still glowing each time: still lit. The four lines print.
- On "unset", it goes dark. End state: a dark sign, and the only way it got there.

**S5.5: Keeping it, and who wins**
- On PowerShell, you set it as a separate command, and it stays set for the rest of the session until you remove it:
  ```text
  PS> $Env:IGNORE_CASE=1; cargo run -- to poem.txt
  PS> Remove-Item Env:IGNORE_CASE
  ```
- Some programs take the same option both ways, as an argument and as a variable. Then you have to decide which one wins when they disagree. It's a good exercise to try.
- *On screen:* the two commands; `argument` and `variable`, disagreeing.

*Animation, slide S5-5*
- On "until you remove it", the sign burns on while the window goes from night to dawn. At `Remove-Item`, it goes out.
- On "disagree", it's lit again, and a sergeant puts a note on the desk that says the opposite: *match case*. The detective looks from one to the other. A question mark is left over both. End state: the sign, the note, undecided.

## S6. Two ways out (~1.5 min) *[pp. 228–229]*

**S6.1: Output and errors**
- A program has two ways to write to the terminal. Standard output, for results. Standard error, for error messages. Usually both end up on your screen, so you can't tell them apart. But you can send results to a file and still see the errors. If the program uses them properly.
- `println!` only ever writes to standard output.
- *On screen:* stdout and stderr, both leading to the screen.

*Animation, slide S6-1*
- The station building in cross-section, with the street outside labelled *screen*. On "standard output", a figure comes down the main staircase and out; on "standard error", another comes down the fire escape. Both reach the same street.
- On "`println!`", its label is fixed to the staircase only. End state: one building, two ways down.

**S6.2: Where did it go? (pause)**
- The greater-than sign sends standard output to a file.
- **Pause:** you run `cargo run > output.txt` with no arguments, so the program fails. Where does its error message end up?
- *Pause, 4 s.* Answer: in `output.txt`. The message was printed with `println!`, so it went where the results go. Nothing on the screen says what went wrong; all you see is Cargo's own lines.
- *On screen:* the command; the question; then the screen, and the contents of `output.txt`.

*Animation, slide S6-2*
- During the countdown only the command, the question and the ring show; nothing moves.
- After the ring, a filing cabinet labelled `output.txt` stands at the foot of the staircase. The error message comes down the stairs and straight into the drawer, which slides shut. The street is empty.
- End state: the closed drawer, with `Problem parsing arguments: not enough arguments` shown inside.

**S6.3: `eprintln!`**
- `eprintln!` writes to standard error. We need it in two places, and because all the error handling is in `main`, both are there:
  ```rust
  eprintln!("Problem parsing arguments: {err}");
  ```
  ```rust
  eprintln!("Application error: {e}");
  ```
  Run the same command. Now the message is on the screen, and `output.txt` is empty.
- *On screen:* the two lines, the new `e` tinted; the terminal card; `output.txt`, 0 bytes.

*Animation, slide S6-3*
- The letter `e` slides in front of each `println!`. With it, the message turns at the top of the stairs, climbs out of the window and goes down the fire escape to the street.
- The drawer of S6-2 opens: empty, `0 bytes`. End state: the message on the screen, an empty drawer.

**S6.4: And when it works**
- Run it with arguments that work, and redirect the output:
  ```text
  $ cargo run -- to poem.txt > output.txt
  ```
  Nothing from our program on the screen. The file holds the two matching lines. Results in the file, errors on the screen: that's what people expect of a command line tool.
- *On screen:* the command; the contents of `output.txt`.

*Animation, slide S6-4*
- Two lines come down the staircase and into the drawer. It opens, and a sheet is lifted out, with `paper` giving it its fibre and shading (its only use): the results, now something you can keep.
- The two lines read `Are you nobody, too?` and `How dreary to be somebody!`. End state: one sheet, held up.

## S7. Close (~0.4 min) *[pp. 229–230]*

**S7.1: Case closed**
- Write the test first and see it fail. Write just enough to make it pass. Tell the compiler where a borrowed result comes from. Let the environment set options that should last. And send results and errors out by different doors.
- End line: "See it fail first, then make it pass."
- *On screen:* the five points; the end line.

*Animation, slide S7-1*
- The case file of S0-1 again, open at the page headed `search`. It's filled in now, with the finished function. The pages turn back over, `run`, `Config`, `main`, and the cover closes.
- The match of S0-2 is blown out, and the end line is left in its last light. End state: a closed file, the end line.

---

## Appendix A: Corrections and checks (rustc/cargo 1.98.1)
1. **Panic messages now carry the thread id.** Today's panics print `thread 'main' (45050861) panicked at …`. The number differs on every run. The printed text has `thread 'main' panicked at …`. The video shows today's form, tagged *yours will differ*; `check.py` normalises it to `(TID)`.
2. **Two printed line numbers don't match the code as shown.** Both are off by two. That would fit outputs made from files with two extra comment lines, but this is a guess.
   - The index panic after `Config::new` is printed as `src/main.rs:27:21`. The code as shown panics at `25:21`.
   - The unused-`Result` warning is printed as `src/main.rs:19:5`. It is at `17:5`.

   The length-check panic, `26:13`, does match.
3. **Warning notes have new wording.** The `unused_must_use` and `unused_variables` notes now end ``(part of `#[warn(unused)]`) on by default``.
4. **"We'd print the same error message for everything" is overstated.** *(Third problem, p. 212.)* `expect` adds the error's debug form after the message, so the causes do differ in print: `Os { code: 2, kind: NotFound, … }` for a missing file, `Os { code: 21, kind: IsADirectory, … }` for a directory. What never changes is our own part of the message. S3.2 says it that way.
5. **The fourth problem names the wrong cause.** The source says "we use `expect` to handle an error", and then describes the index-out-of-bounds panic. That panic comes from `args[1]`, not from `expect`. S3.2 doesn't link them.
6. **`run` stays in `main.rs`.** The source lists "Calling a `run` function in `lib.rs`" among `main`'s remaining jobs. In its own final code, `run` and `Config` are in `src/main.rs`, and only the search functions move to `src/lib.rs`. The video follows the code: S3.3 says "call a `run` function", with no file named.
7. **What the compiler says when `Config` takes the strings.** The source says this would "violate Rust's borrowing rules". The error is E0508, ``cannot move out of type `[String]`, a non-copy slice``. Its own help suggests `.clone()` "if the performance cost is acceptable", which makes the source's point. S4.3 quotes it.
8. **E0106's suggestion is too strict, not broken.** The source calls it "incorrect!". Followed to the letter, with `'a` on both arguments, it compiles and the test passes. It ties the results to the query as well, so correct callers can be refused. S2.3 shows one: E0597 with the suggested signature, a clean run with ours. Adding `'a` to `query` only gives E0621 instead.
9. **"Set to any value" has one exception.** *(p. 227.)* `env::var` returns `Ok` for `1`, for `0` and for an empty value, all checked. It returns `Err` if the value isn't valid Unicode, so `IGNORE_CASE` set to the byte `0xFF` gives a case-*sensitive* search. This is too rare to say in the video; S5.4 says only what holds for ordinary values.
10. **Cargo's own lines go to standard error.** With `cargo run > output.txt`, the `Finished` and `Running` lines still appear on the screen, even when the program's message has gone to the file. The source's run after the fix leaves them out too. S6.2 mentions them.
11. **An ignored `Result` fails silently.** The source shows the warning but doesn't run the program. On a missing file it prints its two opening lines and exits 0. This became the third pause of Part 1.
12. **`cargo test` prints more than the source shows.** Today there are three sections: `src/lib.rs` (1 test), `src/main.rs` (0) and doc tests (0). The source shows the first. The on-screen card is marked *shortened*. At the `unimplemented!` and `vec![]` stages there are also two unused-variable warnings for `search`.
13. **E0283 isn't shown in the source,** which says only that `collect` often needs an annotation. The message was recorded by leaving the annotation out. Its help suggests `Vec<_>`, which is enough; the video keeps the source's `Vec<String>`.
14. **The PDF drops every blank line,** in the code and between the poem's two stanzas. They are restored on screen; the panic line numbers depend on them. The source's spacing in `Config {query, file_path}` is typesetting, and rustfmt's `Config { query, file_path }` is shown.
15. **Not checked:** the two PowerShell commands (S5.5) are copied from the source. There was no PowerShell on the build machine. Before the final, run them once or keep them as quoted.
16. **Added for the videos and run** (*for example*):
    - the arguments with an invalid byte, for `args` and `args_os`;
    - reading a directory, before and after the error handling;
    - the caller whose query goes out of scope first, with `'a` on both arguments and on `contents` only;
    - `Straße`, `STRASSE` and `ÉCOLE`;
    - `IGNORE_CASE` set to `0`, to nothing, and to an invalid byte;
    - redirecting the output while the file is missing.
17. **`check/check.py`:** 32 stages, each a small Cargo project in `check/cases/`, copied to a scratch folder and run there. Outputs are normalised for the scratch path, build times, the `/rustc/` hash, the thread id, the test binary's hash, and the order of tests that run in parallel: 32/32 match. Run with `python3 check/check.py`, or `--update` to re-record.

## Appendix B: Pronunciation (ElevenLabs)
- `minigrep` "mini-grep"; grep rhymes with "prep"; `ripgrep` "rip-grep"; Gallant "GAL-ant" (check).
- `env::args` "env args"; `args_os` "args O-S"; `OsString` "O-S string"; `collect` as the word; `dbg!` "debug".
- `--` "two hyphens"; `>` "the greater-than sign"; `cargo run -- to poem.txt` is shown, not read out.
- `Vec<String>` "vec of strings"; `&[String]` "a slice of strings"; `(&str, &str)` is not read out.
- `parse_config` "parse config"; `Config::new` "config new"; `Config::build` "config build"; `file_path` "file path".
- `&'static str` "a static string"; `'static` "static"; `'a` "tick A".
- `unwrap_or_else` "unwrap or else"; `process::exit(1)` "process exit, one"; `|err|` not read out.
- `Box<dyn Error>` "box dyn error"; `dyn` "dine", as in dynamic; `Ok(())` "okay, unit"; `()` "unit".
- `src/lib.rs` "lib dot R-S"; `main.rs` "main dot R-S"; `search_case_insensitive` "search case insensitive".
- `rUsT`, `RUST` "rust"; `to_lowercase` "to lowercase"; `IGNORE_CASE` "ignore case"; `is_ok` "is okay"; `env::var` "env var".
- stdout "standard out", stderr "standard error", spelled out in the script; `eprintln!` "E print line"; `println!` "print line".
- Straße "SHTRAH-seh"; `monomorphization` "mono-MOR-fih-ZAY-shun"; Dickinson as written.
- Keep error texts as written on screen; read only their gist aloud.

## Appendix C: Build plan
- **Projects:** two Remotion projects, `part1/video` and `part2/video`, from the Rust series kit: palette, code card, terminal card, compiler message card, countdown ring.
- **New components:**
  - the poem card, shared by both parts, with per-line states (dim, lit, passed out);
  - Part 1: the unicyclist with nought to five plates; the high striker; the two tents; the pantomime horse; a small set of troupe figures that can stand in a row for S7-3;
  - Part 2: the case file with turning pages; the neon sign (lit, unlit, from behind, re-lettered); the identikit board and mugshot wall; the terrace of eight houses; the station cross-section with staircase, fire escape and cabinet.
- **Figures** are plain flat silhouettes with a label, no faces. They are signs for parts of the program, not characters.
- **Effect notes:**
  - `irisWipe` erases *inside* its polygon, so put it on the first tent's canvas with the second tent behind it.
  - `evolve` goes on the silk layer, `direction` top, with a soft feather. The terminal card is separate.
  - `whiteBalance` runs its `temperature` from about −0.6 to +0.4, on the terminal card only.
  - `mirror` works on one rasterised string; swap to a plain second string as it settles.
  - `levels` raises dark text only if it is drawn slightly above the ground colour; keep the hidden lines at about 12% rather than 0%.
  - `pixelate` is confined to the `ß` and its neighbours; the rest of the word stays sharp.
  - `grayscale` needs the gold and teal to have the same lightness, or the difference will survive as grey.
- **Values:** all outputs come from `check/expected/*.txt`; nothing on a terminal or compiler card is typed by hand. Shortened cards are cut by line, never reworded, and carry the tag *shortened*.

## Appendix D: Decisions and cuts
*Length:* the spoken text in the beats above comes to about 9,000 characters (Part 1) and 7,500 (Part 2). The scripts add the walk through each code card, which the outline only shows. The runtimes allow for that; measure them again from the storyboard scripts.

1. **Split in two** where the source turns from structure to tests. Part 1 ends with the structure finished and `search` unwritten, and says so. Part 2 opens on that state.
2. **Iterators, closures and trait objects** are explained only as "something that produces a series of values", "a small function written inline" and "any kind of error". The source's forward pointers are dropped, including the remark that iterators will make `search` both tidier and quicker to show results.
3. **The unused-`Result` warning is a pause,** because running the program shows why the warning matters.
4. **The too-strict suggestion is demonstrated** (S2.3), because "incorrect" needs a reason.
5. **`IGNORE_CASE=0` is a pause,** because it's the surprise that the source only implies.
6. **A caveat in the recap:** `search` in Part 2 starts with its lifetimes already written. S2 takes them off to ask the question, then puts them back.
7. **Cuts if long, in order:**
   - Part 1: S1.5, invalid Unicode; the ripgrep sentence in S0.1; the run in S7.2.
   - Part 2: S3.6, all at once; the PowerShell half of S5.5; the footnote in S4.5.

   Together they save about 1 minute per part.

## Appendix E: Coverage of the source

| Source section | Pages | Topic | Where |
|---|---|---|---|
| Opening | pp. 208–209 | what grep does; why Rust; ripgrep | 1·S0.1 |
| | | stderr and the environment variable announced | 2·S4.1, 2·S6.1 |
| | | list of earlier topics combined | not listed on screen; a look back at the source's own chapters |
| Accepting Command Line Arguments | p. 209 | `cargo new minigrep`; `--`; crates.io libraries | 1·S1.1 |
| Reading the Argument Values | pp. 209–210 | `env::args`; iterator; `collect`; bringing in the parent module; type annotation; `dbg!`; the binary's name; same as C | 1·S1.2–S1.4 |
| *Box: the args function and invalid Unicode* | pp. 209–210 | panic; `args_os`; `OsString` | 1·S1.5 |
| Saving the Argument Values in Variables | pp. 210–211 | `query`, `file_path`; indexes 1 and 2 | 1·S2.1 |
| Reading a File | pp. 211–212 | `poem.txt`; `fs::read_to_string`; `io::Result<String>`; refactor early | 1·S2.2, 1·S2.3 |
| Refactoring to Improve Modularity and Error Handling | p. 212 | the four problems | 1·S3.1, 1·S3.2 |
| Separating Concerns in Binary Projects | pp. 212–213 | `main.rs` and `lib.rs`; the three steps; the four jobs left in `main`; testing | 1·S3.3 |
| Extracting the Argument Parser | p. 213 | `parse_config`; small steps | 1·S4.1 |
| Grouping Configuration Values | pp. 213–214 | tuple to `Config`; ownership; `clone` | 1·S4.2, 1·S4.3 |
| *Box: the trade-offs of using clone* | p. 214 | cost, and why it's fine here | 1·S4.3 |
| Creating a Constructor for Config | pp. 214–215 | `Config::new`; `String::new` | 1·S4.4 |
| Fixing the Error Handling | p. 215 | the index panic | 1·S5.1 |
| Improving the Error Message | pp. 215–216 | the length check; what a panic is for | 1·S5.2 |
| Returning a Result Instead of Calling panic! | pp. 216–217 | `Config::build`; `&'static str`; why not `new` | 1·S5.3 |
| Calling Config::build and Handling Errors | p. 217 | `unwrap_or_else`; closure; `process::exit`; exit status | 1·S5.4 |
| Extracting Logic from main | pp. 217–218 | `run` | 1·S6.1 |
| Returning Errors from the run Function | pp. 218–219 | `Result<(), Box<dyn Error>>`; `dyn`; `?`; `Ok(())`; the warning | 1·S6.2, 1·S6.3 |
| Handling Errors Returned from run in main | p. 219 | `if let Err(e)`; why not `unwrap_or_else` | 1·S6.4 |
| Splitting Code into a Library Crate | pp. 219–220 | `pub fn search`; `unimplemented!`; `use minigrep::search`; the `for` loop; dropping the `println!`s | 1·S7.1–S7.3; recap 2·S0.1 |
| | | results collected before printing | 2·S3.6 |
| Adding Functionality with Test-Driven Development | pp. 220–221 | the four steps; why | 2·S1.1 |
| Writing a Failing Test | pp. 221–222 | `one_result`; the backslash; `unimplemented!` then `vec![]`; `'a`; E0106 and its help | 2·S1.2, 2·S1.3, 2·S2 |
| Writing Code to Pass the Test | p. 222 | the five steps | 2·S3.1 |
| Iterating Through Lines with the lines Method | pp. 222–223 | `lines`; doesn't compile yet | 2·S3.1 |
| Searching Each Line for the Query | p. 223 | `contains` | 2·S3.2 |
| Storing Matching Lines | pp. 223–224 | `push`; green; refactoring with tests; `frog`, `body`, `monomorphization` | 2·S3.3–S3.5 |
| Working with Environment Variables | p. 224 | argument or environment variable | 2·S4.1 |
| Writing a Failing Test for Case-Insensitive Search | pp. 224–225 | renaming; `Duct tape.`; `rUsT`; fails to compile; optional skeleton | 2·S4.2 |
| Implementing the search_case_insensitive Function | pp. 225–228 | `to_lowercase`; shadowing; new `String`; `&query`; Unicode caveat | 2·S4.3–S4.5 |
| | | `ignore_case`; choosing in `run`; `env::var`, `is_ok` | 2·S5.1, 2·S5.2 |
| | | the two runs; PowerShell; precedence | 2·S5.3–S5.5 |
| | | "check out the `std::env` documentation" | cut |
| Redirecting Errors to Standard Error | p. 228 | stdout and stderr; `println!` | 2·S6.1 |
| Checking Where Errors Are Written | pp. 228–229 | `> output.txt` | 2·S6.2 |
| Printing Errors to Standard Error | p. 229 | `eprintln!`; both final runs | 2·S6.3, 2·S6.4 |
| Summary | pp. 229–230 | recap | 1·S8, 2·S7 |

## Appendix F: Device ledger

**Part 1 (circus):**
- S0-1: the high striker; one line of the poem rings the bell.
- S0-2: the unicyclist under the title (recurring: `main`).
- S1-1: a ticket booth at the `--`.
- S1-2: clowns climbing out of a tiny car (iterator), seated in a row (vector).
- S1-3: candyfloss with no stick to gather on, then with one.
- S1-4: a banner-bearer at the head of the line, for `args[0]` (pause).
- S1-5: **`fisheye`**, the unreadable argument behind a goldfish bowl.
- S2-1: sashes reading `query` and `file_path`.
- S2-2: **`evolve`**, an aerial silk with the poem on it.
- S2-3: spinning plates, one per job.
- S3-1: names tumbling from a giant clown shoe; a shoelace tying the two settings.
- S3-2: identical custard pies for different mishaps; the empty tray.
- S3-3: **`irisWipe`**, the tent wall opening on a second tent.
- S4-1: a tightrope, with a net for "run it after every step".
- S4-2: a pantomime horse, two performers in one costume.
- S4-3: **`mirror`**, the cloned string; two kernels of popcorn for its cost.
- S4-4: a caravan repainted from `parse_config` to `new` and hitched to `Config`.
- S5-1: an elephant with one tub and a foot in the air (pause).
- S5-2: a human pyramid short of its bottom row.
- S5-3: a circus cannon: a `Config`, or a joke flag.
- S5-4: **`whiteBalance`**, the cold message warmed.
- S6-1: a strongman lifting the block out of `main`.
- S6-2: a trampoline, one change per bounce.
- S6-3: a mime, the error no one hears (pause).
- S6-4: the ringmaster's megaphone; callback to the tray.
- S7-1: the tent flap untied by `pub`; three callers.
- S7-2: a drum roll for an act that doesn't appear.
- S7-3: callbacks to the troupe; **`starburst`**.
- S8-1: callback to the unicyclist, hands free.

**Part 2 (detective at work):**
- S0-1: the case file, its last page blank.
- S0-2: a match struck from a matchbook.
- S1-1: a night watchman's round, four stations on one clock dial.
- S1-2: an identikit portrait of the expected answer.
- S1-3: the portrait beside an empty mugshot wall.
- S2-1: a ransom note cut from the `contents` page (pause).
- S2-2: handcuffs joining `contents` and the result.
- S2-3: the cuffs again (a continuation), and a shutter at closing time.
- S3-1: **`scanlines`**, a microfilm reader.
- S3-2: **`magnify`**, `duct` inside `productive`.
- S3-3: a bulldog clip for `results`.
- S3-4: callback to the portrait and the wall.
- S3-5: house-to-house enquiries along a terrace of eight lines.
- S3-6: reporters waiting on the steps.
- S4-1: the neon sign (recurring: `IGNORE_CASE`), against a hand torch.
- S4-2: two speakeasy doors.
- S4-3: **`grayscale`**, case as colour, drained.
- S4-4: a stenographer who writes only small letters.
- S4-5: **`pixelate`**, the `ß` that can't be resolved.
- S5-1: two detectives on one swivel chair.
- S5-2: the neon sign from behind: lit or not, never readable.
- S5-3: **`levels`**, two more lines lifted out of the dark.
- S5-4: the sign re-lettered `0`, then blank, still lit (pause).
- S5-5: the sign burning until dawn; a sergeant's note that contradicts it.
- S6-1: the main staircase and the fire escape.
- S6-2: a filing cabinet at the foot of the stairs (pause).
- S6-3: the message turning off to the fire escape; callback to the drawer.
- S6-4: **`paper`**, the sheet lifted from the drawer.
- S7-1: callbacks to the case file and the match.

**First choices replaced** because earlier outlines use them:
- a ring kerb for `--`, now the ticket booth;
- balloon animals for the annotation, now candyfloss;
- a parade for `args[0]`, now the banner-bearer alone;
- a hall of mirrors for the invalid byte, then a crystal ball, now the goldfish bowl;
- a carpet or a painted backdrop for the poem, then a rope ladder, now the aerial silk;
- juggling clubs for `main`'s jobs, now spinning plates;
- a props trunk, then pockets, for the mixed names, now the clown shoe;
- the same placard for every error, now custard pies;
- a trapeze or a ring-toss peg for the missing index, now the elephant's tub;
- a quick-change act, then a springboard, for `run`'s three changes, now the trampoline;
- a wanted poster for the test, now the identikit portrait;
- an evidence bag, then an empty chair, for `right: []`, now the mugshot wall;
- a torn edge for the borrowed lines, now the ransom note;
- a holding cell for the trapped query, now the cuffs and the shutter;
- a photocopier for `lines`, now the microfilm reader;
- a desk lamp turning green, now the portrait that fits;
- a standing order or roll call for the environment variable, then a hat on a stand, now the neon sign;
- a false moustache for `Duct tape.`, now the speakeasy door;
- a plaster cast, a cut key or a pencil rubbing for the new `String`, now the stenographer;
- an ultraviolet torch for the extra lines, now the neon sign with `levels`;
- telephones for choosing a search, now the swivel chair;
- couriers for the two streams, now the staircase and the fire escape.
