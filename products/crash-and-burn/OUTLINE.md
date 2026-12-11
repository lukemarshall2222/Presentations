# Crash and Burn *(working title)*
### Error handling in Rust, in two parts: `panic!` for the errors that are bugs, `Result` for the ones you can recover from, and the `?` operator for handing an error to the code that knows what to do with it

*An outline for two videos on *The Rust Programming Language*, 3rd edition (Rust 1.85, edition 2024), "Error Handling": `material/The-Rust-PL.pdf`, PDF pp. 146–160. Builder tags like *[p. 147]* name the source pages, for the builder only. Every program, panic and compiler message on screen was compiled and run with rustc/cargo 1.98.1. `check/check.py` rebuilds all 20 cases in a scratch copy, with and without `hello.txt` where it matters, and diffs against `check/expected/`: 20/20 match.*

Rendered videos (Remotion, 1920×1080) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.
- **Two parts, each standalone.**
  - **Part 1, *Crash and Burn*** (~11 min): the two kinds of error; `panic!`, unwinding and aborting, reading a panic and its backtrace; `Result`, handling it with `match`, matching on the kind of error, and the `unwrap` and `expect` shortcuts.
  - **Part 2, *Pass It Up*** (~12 min): propagating errors by hand; the `?` operator and its conversions; where `?` can be used, on `Result` and on `Option`; a `main` that returns `Result`; when to panic and when to return `Result`; a type that checks its own values.

  Neither says "part 2 of", and neither refers to the other. Each recaps in one beat what it needs.
- **It never points at its source.** Not "the book", "chapter", "listing", "appendix", or a section name. No forward references: the source's pointers to closures, generics, trait objects, trait-based state and documentation later on are dropped. Each idea is explained on the spot as far as it's needed. For example, a closure is "a small function written inline", and `Box<dyn Error>` is "any kind of error".
- **Code, commands and output are exact,** as rustc/cargo 1.98.1 prints them today (Appendix A). Four kinds of differences from the printed text are shown as today's:
  - the thread id that panics now print;
  - the backtrace's frames;
  - the `?`-in-`main` error, which has one help line fewer;
  - the panic location of the `match` example, as its printed code really panics.

  Version-dependent details (the thread id, `/rustc/` paths) are labelled *yours will differ*. Anything drawn that isn't real output is tagged *illustration* or *for example*.
- **Short gaps between scenes:** about 0.6 s, with no end holds. Each part has **three pause beats**, each with the 4-second countdown ring.
- **One animation per slide,** written under its beat. One moving idea at a time, moving only while the narration is on it. During a countdown only the question and the ring show. No device repeats within a part, across the two parts, or from earlier videos. Each was grepped against every outline in `products/` and the shared Rust ledger; replacements are in Appendix F. The exceptions are the named recurring elements and callbacks named as such.
- **Heavy effects, each used once, for one meaning:**
  - **Part 1:**
    - `tvSignalOff`, an abort ending the program with no cleanup (S2-2);
    - `lightning`, the moment `panic!` fires (S2-3);
    - `whiteNoise`, whatever lies past the end of an array, read in C (S3-1);
    - `contrast`, your own frame standing out in the backtrace (S3-3);
    - `fractalNoise`, the uncertainty of the outside world around `File::open` (S4-2);
    - `tear`, `unwrap` tearing the `Result` open (S6-1).
  - **Part 2:**
    - `pixelDissolve`, the `match` boilerplate dissolving into `?` (S2-1);
    - `chromaticAberration`, an error converted from one type into another (S2-2);
    - `roughenEdges`, `?` that doesn't fit its function (S3-1);
    - `invert`, `ok` and `ok_or` swapping `Result` and `Option` (S3-4);
    - `turbulentDisplace`, a broken invariant (S6-1);
    - `filmBurn`, a contract violated at run time (S7-2).
- **Mono rules:** ⇒ never ⟹; 1/2 never ½. Check `::`, `?`, `=>`, `&mut`, `<>` and rustc's box-drawing gutter in JetBrains Mono.

---

## 0. Production frame

| | Part 1 · *Crash and Burn* | Part 2 · *Pass It Up* |
|---|---|---|
| **Target runtime** | ≈ 11 min: 8 sections, 21 beats, about 9,000 characters at the real eleven_v4 rate (about 14 characters a second) | ≈ 12 min: 9 sections, 23 beats, about 9,800 characters |
| **Assumed audience** | Has written a little Rust: `let`, functions, `match` on an enum, `Vec`, `cargo run`. | Same, plus a 30-second recap of `Result` and `match`. |
| **Thesis** | Rust splits errors in two. A bug is unrecoverable: `panic!` stops the program, printing where and why. With `RUST_BACKTRACE=1` it prints the whole call chain, which you read from the top until you reach your own code. A failure the program can expect, like a missing file, is recoverable: the function returns `Result<T, E>`, and the compiler won't let you use the value until you've said what happens in the `Err` case. You say it with `match`, by kind of error if you like. `unwrap` and `expect` are shortcuts for "panic on `Err`", and `expect` lets you say why. | A function that can fail often isn't the right place to decide what to do about it, so it hands the error up. Doing that with `match` is repetitive; `?` does it in one character, converting the error type on the way. `?` works only where the function itself returns a compatible `Result` or `Option`, including `main`. Return `Result` when failure is a possibility the caller should handle; panic when continuing would be a bug or unsafe; and make the type system do the checking, with a type that can only hold valid values. |
| **One-line answer** | Panic for bugs, `Result` for everything else, and read the first frame that's yours. | Hand the error up with `?`, and panic only when going on would be wrong. |

**Terminology** (say each once, where it first appears):
- **Part 1:** recoverable and unrecoverable error; `panic!`; unwinding; aborting; `Cargo.toml` profile; panic location (file, line, column); buffer overread; backtrace; `RUST_BACKTRACE`; debug symbols; `Result<T, E>`, `Ok`, `Err`; file handle; prelude; `io::Error` and `ErrorKind`; closure (as "a small function written inline"); `unwrap`, `expect`.
- **Part 2:** propagating an error; early `return`; the `?` operator; the `From` trait (as "the standard way to convert one type into another"); method chaining; `fs::read_to_string`; `FromResidual` (named only as the compiler names it); `Option` with `?`; `ok` and `ok_or`; `Box<dyn Error>` (as "any kind of error"); exit status; bad state, invariant, contract; validation type; getter.

### Notation on screen: the Rust series' visual language
- **Palette** (the Remotion kit's `C`):
  - ground #16181d, panel #1f232b, text #f3efe6, dim #a3a9b6;
  - blue #6aa9ff, violet #b39dff, teal #5ec4b6, gold #ffbf5e, red #ff6b6b, green #5fd99a, orange #e08a5b, slate #9aa3b5.
- **Colour roles:**
  - Rust keywords (`fn`, `let`, `match`, `use`, `return`, `impl`, `pub`, `if`) violet;
  - types and variants (`Result<String, io::Error>`, `Ok`, `Err`, `ErrorKind::NotFound`) teal;
  - values and literals gold;
  - functions and macros (`panic!`, `File::open`, `unwrap`, `expect`) blue;
  - compiler errors and panics red, warnings gold, successful runs green;
  - terminal panels on a darker ground (#101216).
- **Recurring elements:**
  1. **the Rust code card;**
  2. **the terminal card**, holding `cargo run` and its real output;
  3. **the compiler message card**, laid out as rustc prints it, with its `-->` line, gutter, underlines and labels;
  4. **the countdown ring;**
  5. **the navigation lights**, this series' own sign for a `Result`: a green starboard light for `Ok` and a red port light for `Err`, lit to show which one a value is. They appear in Part 1 (S1-2, S4-1, S4-3, S7-1) and Part 2 (S1-1, S8-1).
- **Worlds:**
  - Part 1 draws its few metaphors from **a ship at sea**: repairs, the abandon-ship signal, mustering, the deck plan, sea mist, the gangway, a message in a bottle.
  - Part 2 uses **a building site's chain of command**: a problem found on the ground and taken up to whoever can decide, the site office, the planning board, a gin wheel, a skip, pin flags, shoring, the site diary.

  Neither world is used by any earlier outline (grepped), nor by the chapter 1–7 Rust worlds.
- **Never more than about 4 lines of text** besides a code, terminal or compiler card.

### Running examples (all compiled and run with rustc/cargo 1.98.1; `check/`)
Blank lines are restored where the PDF's typesetting dropped them; the panic line numbers depend on them.

- **Part 1:**
  - **`panic!("crash and burn")`:**
    ```text
    thread 'main' (45050861) panicked at src/main.rs:2:5:
    crash and burn
    note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
    ```
    The number in parentheses is the OS thread id, new since the printed text and different on every run (*yours will differ*). The exit status is 101.
  - **`panic = 'abort'`** in `[profile.release]`: `cargo run --release` prints the same message, then the process ends on `SIGABRT` (signal 6) instead of exiting with 101.
  - **`v[99]`** on `vec![1, 2, 3]`: `index out of bounds: the len is 3 but the index is 99`, at `src/main.rs:4:6`.
  - **The backtrace** (`RUST_BACKTRACE=1 cargo run`), today's frames:
    ```text
    stack backtrace:
       0: __rustc::rust_begin_unwind
       1: core::panicking::panic_fmt
       2: core::panicking::panic_bounds_check
       3: <usize as core::slice::index::SliceIndex<[i32]>>::index
       4: <[i32] as core::ops::index::Index<usize>>::index
       5: <alloc::vec::Vec<i32> as core::ops::index::Index<usize>>::index
       6: panic::main
                 at ./src/main.rs:4:6
       7: <fn() as core::ops::function::FnOnce<()>>::call_once
    note: Some details are omitted, run with `RUST_BACKTRACE=full` for a verbose backtrace.
    ```
    Each library frame also has an `at /rustc/…/library/…` line (*yours will differ*).
  - **`File::open` with `match`,** as printed, with a block `Err` arm. With no `hello.txt` it panics at `src/main.rs:9:13`:
    `Problem opening the file: Os { code: 2, kind: NotFound, message: "No such file or directory" }`.
  - **Matching on the kind:** with no `hello.txt`, the nested `match` creates it and the program exits 0. Run with `ls` before and after: `hello.txt` appears.
  - **`unwrap_or_else`:** the same behaviour with no `match`.
  - **`unwrap`:** `called \`Result::unwrap()\` on an \`Err\` value: Os { code: 2, kind: NotFound, message: "No such file or directory" }`, at `src/main.rs:4:49`.
  - **`expect`:** `hello.txt should be included in this project: Os { code: 2, kind: NotFound, message: "No such file or directory" }`, at `src/main.rs:5:10`.
  - **Warnings:** several of these also print `warning: unused variable: \`greeting_file\``, shown faded where the terminal card shows the build.
- **Part 2:**
  - **`read_username_from_file`**, in four versions (`match`, `?`, chained `?`, `fs::read_to_string`), each run from a `main` that prints its result (*for example*). All four agree:
    - with no `hello.txt`: `Err(Os { code: 2, kind: NotFound, message: "No such file or directory" })`;
    - with `hello.txt` containing `ferris`: `Ok("ferris")`.
  - **`From`:** a small `OurError` enum with `impl From<io::Error> for OurError` (*for example*, compiled). The same `?` body returns `Err(Io(Os { code: 2, kind: NotFound, message: "No such file or directory" }))`.
  - **`?` in a `main` that returns `()`**, as printed today:
    ```text
    error[E0277]: the `?` operator can only be used in a function that returns `Result` or `Option` (or another type that implements `FromResidual`)
     --> src/main.rs:4:48
      |
    3 | fn main() {
      | --------- this function should return `Result` or `Option` to accept `?`
    4 |     let greeting_file = File::open("hello.txt")?;
      |                                                ^ cannot use the `?` operator in a function that returns `()`
      |
    help: consider adding return type
      |
    3 ~ fn main() -> Result<(), Box<dyn std::error::Error>> {
    4 |     let greeting_file = File::open("hello.txt")?;
    5 +     Ok(())
      |
    ```
  - **`last_char_of_first_line`:**
    - `"Hello, world\nHow are you today?"` gives `Some('d')`;
    - `""` gives `None`;
    - `"\nhi"` gives `None`.
  - **`ok` and `ok_or`** (*for example*):
    - `Err::<i32, String>("bad").ok()` gives `None`;
    - `None::<i32>.ok_or("nothing")` gives `Err("nothing")`;
    - `Ok(7)` and `Some(7)` give `Some(7)` and `Ok(7)`.
  - **`main` returning `Result<(), Box<dyn Error>>`:**
    - with no `hello.txt` it prints `Error: Os { code: 2, kind: NotFound, message: "No such file or directory" }` and exits with status 1;
    - with the file it exits 0.
  - **The hard-coded address:** `"127.0.0.1".parse().expect(...)` gives `127.0.0.1`.
  - **The range check in the guessing loop:**
    - run on the inputs `abc`, `0`, `150`, `-5`, `42` against a secret of 42 (*for example*), it prints "The secret number will be between 1 and 100." three times, skipping `abc` silently, then `You win!`.
  - **`Guess`:**
    - `Guess::new(50).value()` gives `50`;
    - `Guess::new(200)` panics at `src/guessing_game.rs:8:13` with `Guess value must be between 1 and 100, got 200.`

### Pause beats (4 s countdown ring each)
- **Part 1:**
  1. **S3.3, Which frame is yours?** Eight frames in the backtrace. Where do you start reading? *(At the top, reading down until the first frame in a file you wrote: frame 6, `panic::main` at `./src/main.rs:4:6`. The frames above it were called by your code; the one below called it.)*
  2. **S5.2, No file there.** There is no `hello.txt`, and you run the nested-`match` version. What happens? *(It doesn't panic. `File::open` fails with `NotFound`, so the inner `match` creates the file and hands back its handle. The program exits normally, and afterwards `hello.txt` exists.)*
  3. **S6.1, The file is there.** `hello.txt` exists. What does `File::open("hello.txt").unwrap()` do? *(It returns the file handle from inside the `Ok`. `unwrap` only panics on an `Err`.)*
- **Part 2:**
  1. **S2.3, No file.** `main` prints `read_username_from_file()` and there is no `hello.txt`. What does it print? *(`Err(Os { code: 2, kind: NotFound, message: "No such file or directory" })`. The `?` after `File::open` returned the error early, unchanged.)*
  2. **S3.3, A blank first line.** What does `last_char_of_first_line("\nhi")` return? *(`None`. The first line exists but is empty, so `chars().last()` has nothing to give; `hi` is on the second line and never looked at.)*
  3. **S6.2, Malformed input.** A function parses dates that users type in. Someone types `31/02/abc`. Panic, or return `Result`? *(Return `Result`. Bad input is an expected possibility, so the caller should decide what to do, perhaps ask again. Panicking would decide for them.)*

---

# PART 1 · *Crash and Burn* (~11 min)

## S0. Cold open (~0.6 min) *[p. 146]*

**S0.1: Acknowledge it first**
- Errors are a fact of life. Rust makes you acknowledge many of them before your code will even compile, so you find them and handle them before the program ships.
- *On screen:* a short code card with two calls that can fail, *for example*; the words "before it compiles".

*Animation, slide S0-1*
- A thin compile bar runs left to right under the code card. On "acknowledge", it halts at the first call that can fail, and the call's line lights red.
- On "handle them", the line gains its handling (`?` faded in, *illustration*), turns green, and the bar moves on to the second call, which also halts it until answered.
- On "before the program ships", the bar completes in green. End state: the card, both calls answered.

**S0.2: Title**
- Title "Crash and Burn"; subtitle "`panic!`, `Result`, and reading what went wrong".
- *On screen:* the title card.

*Animation, slide S0-2*
- A ship's bell hangs at the top of the frame, the ship-at-sea world's first appearance. It swings once, silently, as the title fades in beneath it.
- The subtitle types in under the title; the bell comes to rest. Nothing else moves.

## S1. Two kinds of error (~1 min) *[p. 146]*

**S1.1: Recoverable and unrecoverable**
- Some errors you can recover from: a file not found, so tell the user and try again. Others are symptoms of bugs, like reading past the end of an array, and the right thing is to stop at once.
- *On screen:* two columns, "recoverable" (*file not found*) and "unrecoverable" (*index past the end*).

*Animation, slide S1-1*
- Left, on "recover", a small repair crew (*illustration*) mends a cracked porthole and steps back; the column fills in green with *file not found ⇒ report, retry*.
- Right, on "symptoms of bugs", the abandon-ship signal, a red flag with a white diagonal, is hoisted; the column fills in red with *index past the end ⇒ stop*.
- End state: the two columns, each with its picture shrunk to a corner badge.

**S1.2: No exceptions**
- Many languages handle both kinds the same way, with exceptions. Rust has no exceptions. It has a type for the recoverable kind, `Result<T, E>`, and a macro that stops the program for the other, `panic!`.
- *On screen:* `Result<T, E>` and `panic!` under the two columns.

*Animation, slide S1-2*
- On "exceptions", the words `throw` / `catch` appear across both columns and are struck through on "no exceptions".
- On "`Result<T, E>`", the series' navigation lights switch on under the recoverable column: green starboard light labelled `Ok`, red port light labelled `Err`. They are introduced here as the sign for a `Result`.
- On "`panic!`", a general-alarm siren light under the unrecoverable column flashes once, then holds steady. End state: lights on the left, siren on the right.

## S2. `panic!` (~2.2 min) *[pp. 146–147]*

**S2.1: Two ways to panic**
- A panic happens two ways: your code does something that panics, like reading past the end of a vector, or you call the `panic!` macro yourself.
- By default a panic prints a message, unwinds, cleans up the stack, and quits.
- *On screen:* the two triggers; the four steps.

*Animation, slide S2-1*
- On "two ways", two short code lines slide in, `v[99]` and `panic!(…)`, *for example*, each with an arrow converging on one red alarm point.
- On "by default", a four-step shutdown sequence lights left to right on its words: **print**, **unwind**, **clean up**, **quit**.
- End state: both triggers wired to the sequence, all four steps lit.

**S2.2: Unwinding, or aborting**
- Unwinding means walking back up the stack, cleaning up each function's data on the way. That's a lot of work. The alternative is to abort: end at once, with no cleanup, and leave the memory to the operating system.
- If you need the smallest possible binary, ask for that in `Cargo.toml`:
  ```toml
  [profile.release]
  panic = 'abort'
  ```
  A release build then ends on a panic by aborting. The message still prints, but the process is ended by the abort signal instead of exiting with code 101.
- *On screen:* a stack of frames; the `Cargo.toml` lines; a terminal card with the release run's message.

*Animation, slide S2-2*
- On "walking back up", the frames are drawn as a ship's decks, top to bottom. A crew marker musters off each deck in turn, from the top down, and each deck dims as it's cleared: unwinding, with cleanup at every level.
- On "abort", the same decks are shown again and `tvSignalOff` blends the whole picture into colour bars at once (its only use): nothing is cleared, the program simply ends.
- On "`Cargo.toml`", the two lines type in on a code card, then the terminal card prints the release run's message. End state: decks dimmed on the left, bars on the right, the two lines and the run beneath.

**S2.3: Crash and burn**
- The smallest panic:
  ```rust
  fn main() {
      panic!("crash and burn");
  }
  ```
- Running it prints the panic, then a note about backtraces. `src/main.rs:2:5` means line 2, character 5: the place the panic happened. Today the first line also carries the thread's id in parentheses, a number that will differ on your machine.
- *On screen:* the code card; the terminal card with the real output.

*Animation, slide S2-3*
- On "`panic!`", `lightning` strikes the `panic!` call on the code card (its only use) and the terminal card prints the three lines.
- On "line 2", line 2 lights in the code card's gutter; on "character 5", a caret drops onto the `p` of `panic!`. The `2:5` in the output glows in the same colour.
- On "the thread's id", `(45050861)` gets a dim tag, *yours will differ*. End state: code, output, and the location joining them.

**S2.4: Sometimes it's not your line**
- Here the location is your own line. When a panic comes from code your code called, the location points into that code instead: the line where `panic!` really is, not the line of yours that led to it.
- *On screen:* a location pointing into a library file, *illustration*.

*Animation, slide S2-4*
- The S2-3 location arrow starts at `src/main.rs`; on "code your code called", it lifts and jumps out of your file into a greyed library file, landing on a line there.
- On "not the line of yours", your file's calling line glows faintly, unpointed-at. End state: the arrow in the library file, your line left glowing on its own.

## S3. Past the end (~2.4 min) *[pp. 147–148]*

**S3.1: What C would do**
- ```rust
  fn main() {
      let v = vec![1, 2, 3];

      v[99];
  }
  ```
  Index 99 is the hundredth element of a three-element vector. There's no right answer for `[]` to return.
- In C, reading past the end is undefined behaviour. You get whatever is in memory there, a buffer overread, and an attacker who controls the index can read data they shouldn't. Rust stops instead.
- *On screen:* the code card; three cells, then what lies beyond them.

*Animation, slide S3-1*
- Three cells, `1 2 3`, sit on a strip. On "in C", the strip extends past the third cell and `whiteNoise` fills the extension (its only use): whatever bytes happen to be there.
- On "an attacker", a gold key glyph (*illustration*) slides an index along into the noise and lifts a fragment out.
- On "Rust stops", the noise is cut off by a watertight bulkhead dropping at the vector's end; the index stops against it. End state: three cells, the bulkhead, nothing beyond.

**S3.2: Index out of bounds**
- Rust panics:
  ```text
  thread 'main' (45051035) panicked at src/main.rs:4:6:
  index out of bounds: the len is 3 but the index is 99
  note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
  ```
  Line 4 of `src/main.rs`, where we index `v`.
- The note offers a backtrace: the list of every function called to get here.
- *On screen:* the terminal card.

*Animation, slide S3-2*
- The terminal card prints the three lines. On "the len is 3", three small cells light above the output; on "the index is 99", an arrow labelled `99` trails off the right edge of the frame, far past them.
- On "a backtrace", the note line lights gold. End state: output, cells, the off-frame arrow.

**S3.3: Read from the top (pause)**
- Set `RUST_BACKTRACE` to anything but `0` and run again. The frames are listed top to bottom: functions your code called above, then your code, then what called it. Read from the top until the first file you wrote. Backtraces need debug symbols, which a plain `cargo run` has.
- **Pause:** which frame is yours?
- *Pause, 4 s.* Answer: frame 6, `panic::main`, at `./src/main.rs:4:6`. Frames 0 to 5 are standard-library code yours called; frame 7 is what called `main`.
- *On screen:* `RUST_BACKTRACE=1 cargo run`; the eight frames (today's names), `/rustc/…` lines dimmed and tagged *yours will differ*; the question.

*Animation, slide S3-3*
- The backtrace prints as a ship's deck plan: eight decks numbered 0 to 7 from the top, each labelled with its frame. A reading marker starts at deck 0.
- During the countdown only the question, the plan and the ring show; nothing moves.
- After the ring, the marker steps down deck by deck. At deck 6, `contrast` raises frame 6 sharply while the other decks flatten to grey (its only use). Its `at ./src/main.rs:4:6` line lights. End state: one deck in full contrast.

## S4. `Result`: errors you can recover from (~2 min) *[pp. 148–149]*

**S4.1: Two variants**
- Most errors aren't worth stopping for. Recall `Result`:
  ```rust
  enum Result<T, E> {
      Ok(T),
      Err(E),
  }
  ```
  `T` is the type of the value on success, inside `Ok`; `E` is the type of the error on failure, inside `Err`.
- *On screen:* the enum.

*Animation, slide S4-1*
- The enum types in. On "`Ok(T)`", the green starboard light (callback to S1-2) lights beside the `Ok` line; on "`Err(E)`", the red port light beside `Err`.
- On "the type of the value", `T` fills a cargo hold under the green light; on "the type of the error", `E` fills a second hold under the red. End state: two lights, two holds.

**S4.2: Opening a file can fail**
- ```rust
  use std::fs::File;

  fn main() {
      let greeting_file_result = File::open("hello.txt");
  }
  ```
  `File::open` returns a `Result`. On success it holds a `std::fs::File`, a file handle; on failure, an `std::io::Error`. The file might not exist, or we might not be allowed to read it.
- *On screen:* the code card; the return type, `Result<File, io::Error>`.

*Animation, slide S4-2*
- On "might not exist", `fractalNoise` rolls in as a sea mist around `File::open("hello.txt")` (its only use): from here you can't see whether the file is there.
- On "returns a `Result`", the return type appears beneath, `Result<File, io::Error>`, and both navigation lights glow dim: either could be the one. End state: the call in the mist, two dim lights.

**S4.3: Handle it with `match`**
- ```rust
  let greeting_file = match greeting_file_result {
      Ok(file) => file,
      Err(error) => {
          panic!("Problem opening the file: {error:?}");
      }
  };
  ```
  On `Ok`, the file handle comes out and is stored. On `Err`, this version panics. `Ok` and `Err` need no `Result::` in front, because the prelude brings them into scope. With no `hello.txt`, it prints:
  ```text
  thread 'main' (45051850) panicked at src/main.rs:9:13:
  Problem opening the file: Os { code: 2, kind: NotFound, message: "No such file or directory" }
  ```
- *On screen:* the code card; the terminal card.

*Animation, slide S4-3*
- On "On `Ok`", the green light lights alone: the `Ok(file)` arm highlights, and a file-handle glyph slides out of it into `greeting_file`.
- On "On `Err`", the scene resets and the red light lights alone: the `Err` arm highlights and the terminal card prints the panic.
- End state: the code with both arms, the red light lit, the output beneath.

## S5. Different errors, different answers (~1.8 min) *[pp. 149–150]*

**S5.1: Match on the kind**
- `error.kind()` says *why* it failed, as a value of the enum `io::ErrorKind`. If the kind is `NotFound`, create the file; for any other kind, such as permission denied, panic as before. `File::create` can fail too, so it needs its own `match`.
- *On screen:* the nested `match`, exactly as printed.

*Animation, slide S5-1*
- The code card builds the nested `match`. On "`error.kind()`", a barometer-style dial appears beside the `Err` arm, its scale marked with kinds: `NotFound`, `PermissionDenied`, `…`. Its needle swings and settles on `NotFound`.
- On "create the file", the `ErrorKind::NotFound` arm lights and the `File::create` match inside it builds out. On "any other kind", the `_` arm lights briefly in red.
- End state: the dial on `NotFound`, the inner match open.

**S5.2: No file there (pause)**
- **Pause:** there is no `hello.txt`, and you run this version. What happens?
- *Pause, 4 s.* Answer: no panic. `File::open` fails with `NotFound`, the inner `match` creates the file and hands back its handle, and the program finishes normally. Afterwards, `hello.txt` exists.
- *On screen:* the question; then a terminal card: `ls` (no `hello.txt`), `cargo run` (a clean finish), `ls` (`hello.txt` listed).

*Animation, slide S5-2*
- During the countdown only the question and the ring show.
- After the ring, the terminal card runs `ls`: `Cargo.lock Cargo.toml src target`. Then `cargo run`, finishing cleanly, with the unused-variable warning faded. Then `ls` again, and `hello.txt` slides into the listing in green. End state: before and after, the new file lit.

**S5.3: Less `match`**
- That's a lot of `match`. `Result` has methods that do the same with less: here `unwrap_or_else`, which takes a closure, a small function written inline, and calls it only on `Err`. Same behaviour, no `match` at all:
  ```rust
  let greeting_file = File::open("hello.txt").unwrap_or_else(|error| {
      if error.kind() == ErrorKind::NotFound {
          File::create("hello.txt").unwrap_or_else(|error| {
              panic!("Problem creating the file: {error:?}");
          })
      } else {
          panic!("Problem opening the file: {error:?}");
      }
  });
  ```
- *On screen:* the nested `match` beside the `unwrap_or_else` version.

*Animation, slide S5-3*
- The nested `match` from S5-1 sits on the left with its indentation drawn as steps down the left margin, like a ship's gangway.
- On "less", the gangway folds up step by step, each `match` keyword lifting away as its step folds, and the code re-forms on the right as the `unwrap_or_else` version.
- On "only on `Err`", the closure's `|error|` lights. End state: the shorter code, the gangway stowed.

## S6. Shortcuts: `unwrap` and `expect` (~1.6 min) *[pp. 150–151]*

**S6.1: `unwrap` (pause)**
- `unwrap` is the `match` from S4.3 in one call: `Ok` gives you the value inside, `Err` panics for you. With no `hello.txt`:
  ```text
  thread 'main' (45052699) panicked at src/main.rs:4:49:
  called `Result::unwrap()` on an `Err` value: Os { code: 2, kind: NotFound, message: "No such file or directory" }
  ```
- **Pause:** `hello.txt` exists. What does `File::open("hello.txt").unwrap()` do?
- *Pause, 4 s.* Answer: it returns the file handle inside the `Ok`. It panics only on `Err`.
- *On screen:* `let greeting_file = File::open("hello.txt").unwrap();`; the terminal card; the question.

*Animation, slide S6-1*
- The `Result` sits as a sealed wrapper with both navigation lights. On "`Err` panics", `tear` rips the wrapper open (its only use) and the panic text spills out into the terminal card.
- During the countdown only the question, the line of code and the ring show.
- After the ring, a fresh wrapper with the green light lit is torn open by the same motion, without the effect, and a file-handle glyph slides out into `greeting_file`; no panic text. End state: the handle stored.

**S6.2: `expect` says why**
- `expect` does the same, but you choose the message:
  ```rust
  let greeting_file = File::open("hello.txt")
      .expect("hello.txt should be included in this project");
  ```
  ```text
  thread 'main' (45052831) panicked at src/main.rs:5:10:
  hello.txt should be included in this project: Os { code: 2, kind: NotFound, message: "No such file or directory" }
  ```
- *On screen:* the code card and the terminal card.

*Animation, slide S6-2*
- On "you choose the message", the string `"hello.txt should be included in this project"` lifts off the code card and travels down into the terminal card, settling as the first words of the panic line, which then completes with the error value.
- On "5:10", line 5 of the code lights: the `.expect` line. End state: the code, the output, the travelled words outlined in both.

**S6.3: Say what you assumed**
- In production code, most Rustaceans choose `expect` over `unwrap` and write *why* the operation should always succeed. If that assumption ever turns out wrong, the message tells you which one it was.
- *On screen:* `expect` with its message; the words "why it should succeed".

*Animation, slide S6-3*
- On "why", the `expect` message rolls up into a message in a bottle (*illustration*) and floats off to the right.
- On "turns out wrong", the bottle drifts back in, uncorks, and the same message unrolls beside a panic line, addressed to whoever reads it. End state: message and panic side by side.

## S7. Close (~0.4 min)

**S7.1: Stop, or decide**
- Two kinds of error. For bugs, `panic!`: it stops, says where, and with a backtrace says how you got there. For failures you can expect, `Result`: `match` it, by kind if you need to, or `unwrap` and `expect` when panicking really is the answer.
- End line: "Panic for bugs, `Result` for everything else, and read the first frame that's yours."
- *On screen:* the two columns of S1-1, filled in; the end line.

*Animation, slide S7-1*
- Callback to S1-1: the repair crew and the abandon-ship signal return as the two column headers.
- Under them the summary fills in: under the crew, the navigation lights with `match` / `unwrap` / `expect`; under the signal, `panic!` and a small deck plan.
- On the end line, the ship's bell from S0-2 swings once. End state: the two columns and the end line.

---

# PART 2 · *Pass It Up* (~12 min)

## S0. Cold open (~0.6 min) *[p. 151]*

**S0.1: Not your decision**
- A function that reads a username from a file can fail. But should it be the one to decide what happens then? The code that called it might want to crash, use a default name, or look somewhere else. Often the right move is to hand the error up.
- *On screen:* a function and the three things its caller might do.

*Animation, slide S0-1*
- A problem slip, labelled `file not found` (*illustration*), lands in a labourer's hands at the bottom of a simple building-site chain of command. Above are the foreman and the site office (*illustration*), the world's first appearance.
- On "should it be the one", a question mark hovers over the labourer. On "hand the error up", the slip travels up one level to the foreman's hands.
- End state: the three levels, the slip one level up.

**S0.2: Title**
- Title "Pass It Up"; subtitle "Propagating errors, the `?` operator, and when to panic".
- *On screen:* the title card.

*Animation, slide S0-2*
- A gin wheel at the top of the frame hauls a bucket up on its rope; the title rides in the bucket and is lifted into place.
- The subtitle types beneath; the rope goes still. Nothing else moves.

## S1. Propagating by hand (~2 min) *[pp. 151–152]*

**S1.1: A function that returns `Result`**
- ```rust
  fn read_username_from_file() -> Result<String, io::Error> {
  ```
  On success the caller gets `Ok` with the username as a `String`; on failure, `Err` with an `io::Error`. That's the error type both of its fallible calls return.
- *On screen:* the signature.

*Animation, slide S1-1*
- The signature types in. On "on success", the series' navigation lights appear on the return type: the green light beside `String`, Ok's side; on "on failure", the red light beside `io::Error`, Err's side.
- On "both of its fallible calls", two small call labels, `File::open` and `read_to_string`, drop under the red light, each tagged `io::Error`. End state: signature, lights, the two calls.

**S1.2: Two `match`es and an early return**
- ```rust
  let username_file_result = File::open("hello.txt");

  let mut username_file = match username_file_result {
      Ok(file) => file,
      Err(e) => return Err(e),
  };

  let mut username = String::new();

  match username_file.read_to_string(&mut username) {
      Ok(_) => Ok(username),
      Err(e) => Err(e),
  }
  ```
  If opening fails, `return Err(e)` leaves the function at once, handing the error back. If reading fails, the last `match` is the function's value, so no `return` is needed.
- *On screen:* the full body.

*Animation, slide S1-2*
- The body builds. On "leaves the function at once", the `Err(e) => return Err(e)` arm lights red and a dashed exit route draws from that line straight out of the function's top edge to a caller box; every line below greys out.
- On "the last `match`", the scene resets; the final `match` lights, and its value, `Ok(username)` or `Err(e)`, slides down to become the function's value.
- End state: both paths drawn, the early exit dashed.

**S1.3: The caller decides**
- The caller gets `Ok` with a username or `Err` with an error, and decides: panic, fall back to a default name, look the name up elsewhere. This function doesn't know enough to choose, so it passes everything up.
- Run from a `main` that prints the result: with `hello.txt` containing `ferris`, `Ok("ferris")`.
- *On screen:* the caller's three choices; the terminal card.

*Animation, slide S1-3*
- At the site office (callback to S0-1's chain), a planning board shows three routes, chalked on in turn on their words: **panic**, **default name**, **look elsewhere**.
- On "passes everything up", the function's result arrives on the board. On "`ferris`", the terminal card prints `Ok("ferris")`. End state: the board with three routes, the result beside it.

## S2. The `?` operator (~2.4 min) *[pp. 152–154]*

**S2.1: One character**
- Propagating errors is so common that Rust has an operator for it:
  ```rust
  fn read_username_from_file() -> Result<String, io::Error> {
      let mut username_file = File::open("hello.txt")?;
      let mut username = String::new();
      username_file.read_to_string(&mut username)?;
      Ok(username)
  }
  ```
  `?` after a `Result`: if it's `Ok`, the value inside is the result and the function carries on; if it's `Err`, the function returns that error, as if with `return`.
- *On screen:* the `match` version beside the `?` version.

*Animation, slide S2-1*
- The `match` version from S1-2 sits on the left. On "an operator for it", `pixelDissolve` breaks each `match` block into pixels (its only use), and the pixels stream into a single gold `?` at the end of the matching line on the right.
- On "if it's `Ok`", the first `?` lights green and the value passes through; on "if it's `Err`", it lights red and an early-exit mark appears beside it.
- End state: the short version, two `?`s.

**S2.2: `?` converts the error**
- One difference from the `match`: an error passing through `?` goes through `from`, from the `From` trait, the standard way to convert one type into another. It's converted to the error type the function returns. So a function can return its own error type, here `OurError` (*for example*), and `?` converts each `io::Error` into it, given `impl From<io::Error> for OurError`.
- Run with no `hello.txt`: `Err(Io(Os { code: 2, kind: NotFound, message: "No such file or directory" }))`.
- *On screen:* the `OurError` enum and its `From` impl; the same body returning `Result<String, OurError>`; the output.

*Animation, slide S2-2*
- An `io::Error` card travels toward the `?`. As it passes through on "converted", `chromaticAberration` splits its colour channels apart and back together (its only use), and it emerges as an `OurError` card wrapping the original.
- On "given `impl From`", the impl card lights as the route the conversion took. End state: the output line with `Io(…)` wrapping the original error.

**S2.3: Shorter still (pause)**
- Chain straight off the `?`:
  ```rust
  let mut username = String::new();

  File::open("hello.txt")?.read_to_string(&mut username)?;

  Ok(username)
  ```
  And reading a file into a `String` is common enough that the standard library does it in one call:
  ```rust
  fn read_username_from_file() -> Result<String, io::Error> {
      fs::read_to_string("hello.txt")
  }
  ```
- **Pause:** `main` prints `read_username_from_file()` and there's no `hello.txt`. What does it print?
- *Pause, 4 s.* Answer: `Err(Os { code: 2, kind: NotFound, message: "No such file or directory" })`. All four versions agree.
- *On screen:* the two shorter versions; the question; then the terminal card.

*Animation, slide S2-3*
- On "chain", the `?` version's middle lines are tipped into a site skip at the side of the frame and the chained line remains; on "one call", the chained version's lines go into the skip too, leaving `fs::read_to_string("hello.txt")`.
- During the countdown only the question and the ring show.
- After the ring, four small terminal cards, one per version, print the same `Err(Os { … })` line in unison. End state: one line of code, four agreeing outputs.

## S3. Where `?` works (~2.6 min) *[pp. 154–155]*

**S3.1: Not in a function that returns `()`**
- `?` can return early only if the function's return type can hold what it returns. Use it in a `main` that returns `()`:
  ```rust
  use std::fs::File;

  fn main() {
      let greeting_file = File::open("hello.txt")?;
  }
  ```
  and the compiler refuses (E0277, shown in full on the compiler card). `?` works only in a function returning `Result`, `Option`, or another type that implements `FromResidual`. rustc even suggests the fix.
- *On screen:* the code card; the compiler message card with today's text.

*Animation, slide S3-1*
- The compiler card prints. On "can't hold", `roughenEdges` frays the edge of the card where the `^` under `?` meets the `---------` under `fn main()` (its only use): two parts that don't fit.
- On "suggests the fix", the `help: consider adding return type` block lights green, line by line. End state: the card, its fray, the help lit.

**S3.2: Two ways out**
- Two fixes: give the function a return type that `?` fits, as long as nothing stops you; or handle the `Result` right there, with `match` or one of `Result`'s methods.
- *On screen:* the two fixes side by side.

*Animation, slide S3-2*
- The compiler card from S3-1 splits down the middle on "two fixes". The left half becomes the suggested signature with `Ok(())` added; the right half becomes the same call handled by a short `match`, *for example*.
- Each half gets a green tick on its words. End state: two compiled fixes.

**S3.3: `?` on `Option` (pause)**
- `?` works on `Option` too, in a function that returns `Option`. `None` returns early; `Some` gives up its value.
  ```rust
  fn last_char_of_first_line(text: &str) -> Option<char> {
      text.lines().next()?.chars().last()
  }
  ```
  For `"Hello, world\nHow are you today?"` it gives `Some('d')`. For `""` there is no first line, so `next()` gives `None` and `?` returns it.
- **Pause:** what does `last_char_of_first_line("\nhi")` return?
- *Pause, 4 s.* Answer: `None`. The first line exists but is empty, so `chars().last()` has nothing; `hi` is on the second line.
- *On screen:* the function; the three inputs and results; the question.

*Animation, slide S3-3*
- The method chain is laid out as five links, `text → .lines() → .next()? → .chars() → .last()`. On "Hello, world", the value passes along, each link lighting as it's reached, and `Some('d')` comes out the end.
- On "`""`", the value reaches `.next()?` as `None` and leaves sideways at the `?`, back to the caller; the last two links stay dark.
- During the countdown only the question, the chain and the ring show. After the ring, `"\nhi"` passes `.next()?` as `Some("")`, and `.last()` gives `None`. End state: three results listed.

**S3.4: Don't mix them**
- `?` on a `Result` needs a function returning `Result`; on an `Option`, one returning `Option`. It won't convert one into the other. Do that yourself: `ok` turns a `Result` into an `Option`, and `ok_or` turns an `Option` into a `Result`.
- Run (*for example*):
  ```text
  None
  Err("nothing")
  Some(7) Ok(7)
  ```
- *On screen:* the two methods and the output.

*Animation, slide S3-4*
- A `Result` card and an `Option` card sit side by side. On "`ok`", `invert` flips the `Result` card's colours (its only use), and it becomes an `Option`: `Err("bad")` becomes `None`. On "`ok_or`", the `Option` card is inverted the other way into a `Result`.
- The terminal card prints the three lines. End state: each card in its converted form, with its output line beside it.

## S4. `main` can return `Result` (~1.2 min) *[p. 155]*

**S4.1: `Box<dyn Error>`**
- `main` may return `Result<(), E>`:
  ```rust
  use std::error::Error;
  use std::fs::File;

  fn main() -> Result<(), Box<dyn Error>> {
      let greeting_file = File::open("hello.txt")?;

      Ok(())
  }
  ```
  Read `Box<dyn Error>` as "any kind of error". Today this `main` only meets `io::Error`, but the signature stays right if code that fails differently is added.
- *On screen:* the code card.

*Animation, slide S4-1*
- On "any kind of error", `Box<dyn Error>` becomes a walkie-talkie channel (*illustration*). Error cards of different shapes, `io::Error`, `ParseIntError` and `…`, each call in on it and are received.
- On "stays right", a new fallible line slides into `main` and its error also comes in on the same channel. End state: one channel, several callers.

**S4.2: Exit status**
- A `main` returning `Ok(())` makes the program exit with status 0. Returning `Err` exits nonzero, as programs have since C. With no `hello.txt` this one prints:
  ```text
  Error: Os { code: 2, kind: NotFound, message: "No such file or directory" }
  ```
  and exits with status 1. `main` may return any type that implements `std::process::Termination`.
- *On screen:* two runs with their exit statuses.

*Animation, slide S4-2*
- The terminal card runs it with no file: the `Error: …` line prints, then the shell's exit status, `1`, appears in red below.
- On "returning `Ok`", the card is rerun with `hello.txt` present: no output, and the status reads `0` in green. End state: both runs, `1` and `0`.

## S5. To `panic!` or not (~1.6 min) *[pp. 156–157]*

**S5.1: `Result` is the default**
- A panic decides for the caller that the situation is unrecoverable, with no way back. Returning `Result` leaves the caller the choice: recover, or panic itself. So for a function that might fail, `Result` is the good default.
- *On screen:* the two choices.

*Animation, slide S5-1*
- The problem slip of S0-1 returns, in two outcomes. On "decides for the caller", it's crumpled and binned where it was found; the levels above never see it.
- On "leaves the caller the choice", it's carried up to the site office instead, where both options, recover or panic, are open. End state: the two outcomes side by side.

**S5.2: Examples, prototypes and tests**
- In examples, prototypes and tests, `unwrap` and `expect` are fine. In an example, full error handling hides the point. In a prototype, they mark the places to come back to. In a test, a panic is exactly how a test fails.
- *On screen:* the three cases.

*Animation, slide S5-2*
- Three short code cards (*for example*) carry an `unwrap` or an `expect` each. On "mark the places", a small orange pin flag is pushed in beside each call.
- On "in a test", the third card's flag turns red and the card reads `test failed` (*illustration*). End state: three cards, three flags.

**S5.3: When you know more than the compiler**
- Sometimes you can see that an `Err` can't happen, but the compiler can't:
  ```rust
  use std::net::IpAddr;

  let home: IpAddr = "127.0.0.1"
      .parse()
      .expect("Hardcoded IP address should be valid");
  ```
  `parse` still returns a `Result`, but this string is hard-coded and valid; it prints `127.0.0.1`. `expect` is fine here, and its message records the assumption, in case the address ever comes from a user instead.
- *On screen:* the code card; the terminal card.

*Animation, slide S5-3*
- On "hard-coded", the string `"127.0.0.1"` is outlined in gold. On "records the assumption", a site diary page (*illustration*) opens beside the `.expect` line with the entry *address is hard-coded, so this can't fail*.
- The terminal card prints `127.0.0.1`. End state: code, diary entry, output.

## S6. Guidelines (~1.8 min) *[p. 157]*

**S6.1: A bad state**
- Panic when your code could end up in a bad state, where an assumption, guarantee, contract or invariant has been broken. That applies when, as well:
  - the bad state is unexpected, not something that happens now and then;
  - the code after this point relies on not being in it;
  - there's no good way to say it with types.
- *On screen:* "bad state" and the three conditions.

*Animation, slide S6-1*
- On "invariant has been broken", a tidy grid of values (*illustration*) is warped by `turbulentDisplace` (its only use): the shape the code relied on no longer holds.
- On the three conditions, three shoring props are wedged in under the warped grid, one per condition as it's said. End state: the warped grid, three props.

**S6.2: Expected failure (pause)**
- When failure is expected, return `Result`: a parser given malformed data, or a web request told it has hit a rate limit. Failure is a normal possibility there, and the caller has to decide.
- **Pause:** a function parses dates that users type in. Someone types `31/02/abc`. Panic, or return `Result`?
- *Pause, 4 s.* Answer: return `Result`. Bad input is expected, and the caller should decide, perhaps by asking again.
- *On screen:* the two examples; the question.

*Animation, slide S6-2*
- An incident book opens. On "malformed data" and "rate limit", each is logged on a ruled line in calm grey, marked *routine*.
- During the countdown only the question and the ring show.
- After the ring, `31/02/abc` is logged as routine too, and a `Result` badge appears beside the entry. End state: three routine entries, one badged.

**S6.3: Contracts, and letting types check**
- When invalid values could put users at risk, check them and panic if they're wrong. That's why reading past the end of a vector panics. A function's contract, what its inputs must satisfy, belongs in its documentation, and breaking it is a bug in the caller.
- Checking everything everywhere would be tedious, so let types do it. A parameter of type `T` rather than `Option<T>` always has a value; a `u32` is never negative.
- *On screen:* the bounds-check example; two signatures.

*Animation, slide S6-3*
- On "contract", a sign is fixed over a function's parameter list, listing what may enter.
- On "let types do it", the sign over `fn f(x: u32)` reads *no negatives*, and a `-5` bounces off it. Over `fn g(x: String)`, the sign reads *always present*, and an empty-handed caller is turned away. End state: two parameters, two signs.

## S7. A type that checks itself (~1.6 min) *[pp. 157–159]*

**S7.1: Checking in the loop**
- A guessing game should only accept numbers from 1 to 100. One way: parse as `i32` and check every guess in the loop.
  ```rust
  let guess: i32 = match guess.trim().parse() {
      Ok(num) => num,
      Err(_) => continue,
  };

  if guess < 1 || guess > 100 {
      println!("The secret number will be between 1 and 100.");
      continue;
  }
  ```
  On the inputs `abc`, `0`, `150`, `-5`, `42`, against a secret of 42 (*for example*), it prints the range message three times, skipping `abc` silently, then `You win!`.
- If many functions need that guarantee, though, repeating the check in every one is tedious, and costs time.
- *On screen:* the loop; the run.

*Animation, slide S7-1*
- The terminal card prints the run line by line as each input is tried.
- On "every one", the `if guess < 1 || guess > 100` check is copied onto one function card after another, a growing pile (*illustration*), each copy identical. End state: the run and the pile.

**S7.2: The `Guess` type**
- Put the check in one place, a type:
  ```rust
  pub struct Guess {
      value: i32,
  }

  impl Guess {
      pub fn new(value: i32) -> Guess {
          if value < 1 || value > 100 {
              panic!(
                  "Guess value must be between 1 and 100, got {value}.",
              );
          }

          Guess { value }
      }

      pub fn value(&self) -> i32 {
          self.value
      }
  }
  ```
  `value` is private, so code outside the module can't set it; the only way to make a `Guess` is `new`, which checks. `value()` is a getter. A function that takes a `Guess` needs no check of its own.
- Run: `Guess::new(50).value()` gives `50`. `Guess::new(200)` panics: `Guess value must be between 1 and 100, got 200.`, at `src/guessing_game.rs:8:13`.
- *On screen:* the code card; the terminal card.

*Animation, slide S7-2*
- On "private", the `value` field is set behind the site office's hatch. On "the only way", a `50` is passed through the hatch, inspected, and handed back as a `Guess`.
- On "`Guess::new(200)`", a `200` is passed in. `filmBurn` burns across the hatch (its only use), and the terminal card prints the panic.
- End state: the struct, one `Guess` made, one refused.

## S8. Close (~0.4 min)

**S8.1: Pass it up, or stop**
- Hand errors up with `Result`, and let `?` do the work. Panic only when going on would be a bug or unsafe. Make types carry the checks you'd otherwise repeat.
- End line: "Hand the error up with `?`, and panic only when going on would be wrong."
- *On screen:* the three points; the end line.

*Animation, slide S8-1*
- Callbacks: the navigation lights from S1-1, the problem slip from S0-1 carried up again, and the gin wheel from S0-2 lowering the bucket, now holding a single `?`.
- The three points list beneath them. End state: lights, slip, `?`, the end line.

---

## Appendix A: Corrections and checks (rustc/cargo 1.98.1)
1. **Panic messages now carry the thread id.** Today's panics print `thread 'main' (45050861) panicked at …`; the number is the OS thread id and differs on every run. The printed text has `thread 'main' panicked at …`. The video shows today's form, with the id tagged *yours will differ*; `check.py` normalises it to `(TID)`.
2. **Listing 9-4's printed location doesn't match its printed code.** The code is printed with a block `Err` arm (`Err(error) => {` / `panic!(…);` / `}`), but its output says `src/main.rs:8:23`. That position belongs to a one-line arm, `Err(error) => panic!(…),`. Compiled as printed, it panics at `src/main.rs:9:13`. The video shows the printed code and its real location.
3. **The `Os { … }` spacing.** The printed text sets `Os {code: 2, kind: NotFound, …}`; `Debug` prints `Os { code: 2, kind: NotFound, message: "No such file or directory" }`. Today's form is shown.
4. **The backtrace's frames have changed.** Frame 0 is `__rustc::rust_begin_unwind` (printed: `rust_begin_unwind`). Frames 3–5 name the element type, `SliceIndex<[i32]>`, `<[i32] as core::ops::index::Index<usize>>::index` and `Vec<i32>`, where the print has `[T]` and `Vec<T,A>`. Frame 7 is `<fn() as core::ops::function::FnOnce<()>>::call_once`. All source paths are `/rustc/HASH/library/…`, where the print has the toolchain's `lib/rustlib/src` paths. Frame 6 is still `panic::main` at `./src/main.rs:4:6`, which is the point of the beat.
5. **E0277 for `?` in `main` has one line fewer.** Today's message is identical except that it no longer prints `= help: the trait \`FromResidual<Result<Infallible, std::io::Error>>\` is not implemented for \`()\``. The label after `^` is on one line.
6. **Warnings the print omits.** Every program that binds `greeting_file` and never uses it draws `warning: unused variable: \`greeting_file\``, with today's note `` `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default ``. Where a build is shown these are faded; otherwise they are left out, labelled *build output trimmed*.
7. **`panic = 'abort'`, checked.** With `[profile.release] panic = 'abort'`, `cargo run --release` prints the same panic message and the process ends on `SIGABRT` (cargo reports exit −6 = signal 6), not status 101.
8. **Added and compiled for the video** (*for example*):
   - `main`s that print each `read_username_from_file` version, run with no file and with `hello.txt` = `ferris`;
   - the `OurError` enum with `impl From<io::Error> for OurError`, which the source describes but doesn't show (it adds a `dead_code` warning, not shown);
   - the `last_char_of_first_line` asserts;
   - the `ok` / `ok_or` demo;
   - the range-check loop as a runnable program over fixed inputs;
   - `Guess` in `src/guessing_game.rs`, with `mod guessing_game;` in `src/lib.rs` as the source says, and a `main` calling `Guess::new(50)` and `Guess::new(200)`.
9. **Source slips:**
   - The file name is set as "src/guessing _game.rs", with a stray space; it is `src/guessing_game.rs`.
   - The PDF drops blank lines from listings, so line numbers in its outputs (`4:6`, `4:49`, `5:10`) only match once the blank lines are restored. They are restored on screen.
10. **`check/check.py`:** 20 cases, each run in a scratch copy. Outputs are normalised for the scratch path, build times, the `/rustc/` hash and the thread id: 20/20 match. Run with `python3 check/check.py`, or `--update` to re-record.

## Appendix B: Pronunciation (ElevenLabs)
- `panic!` "panic"; `Result<T, E>` "result of T, E"; `Ok` "okay"; `Err` "err" (rhymes with "her"); `io::Error` "I-O error"; `ErrorKind::NotFound` "error-kind not-found".
- `RUST_BACKTRACE=1` "rust backtrace equals one"; `src/main.rs:4:6` "source, main dot R-S, line four, column six".
- `?` "the question-mark operator", or "question mark" in code; `From` "from"; `fs::read_to_string` "F-S read to string".
- `Box<dyn Error>` "box dyn error"; `FromResidual` "from residual"; `ok_or` "ok or"; `unwrap_or_else` "unwrap or else".
- `Cargo.toml` "cargo dot toml"; `SIGABRT` "sig-abort"; `u32` "U thirty-two"; `i32` "I thirty-two".
- Rustaceans "Rust-AY-shuns".
- Keep the panic texts as written; read only their gist aloud.

## Appendix C: Build plan
- **Projects:** two Remotion projects, `part1/video` and `part2/video`, from the Rust series kit: palette, code card, terminal card, compiler message card, countdown ring.
- **New components:**
  - navigation lights, shared by both parts;
  - the deck plan;
  - the barometer dial;
  - the gangway indentation;
  - the method-chain links;
  - the chain-of-command levels;
  - the planning board.
- **Effect notes:**
  - `tvSignalOff` blends into SMPTE colour bars; it doesn't collapse to a line.
  - `contrast` needs a mid-grey ground under the deck plan to show.
  - `tear`, `filmBurn` and `pixelDissolve` act on one rasterised card each.
- **Values:** all outputs come from `check/expected/*.txt`; nothing on a terminal or compiler card is typed by hand.

## Appendix D: Decisions and cuts
1. **Split in two.** The chapter's two halves (`panic!` and handling `Result`; propagation and judgement) each run about 11–12 minutes and stand alone.
2. **Closures** are explained only as "a small function written inline"; **`From`** as "the standard way to convert one type into another"; **`Box<dyn Error>`** as "any kind of error". The source's forward pointers are dropped.
3. **The `OurError` example is shown compiled,** where the source only describes it, because `?`'s conversion is easier to see than to hear.
4. **The panic location of listing 9-4** follows the code as printed (A.2).
5. **Cuts if long, in order:**
   - Part 1: S2.4, someone else's line; the C overread detail in S3.1.
   - Part 2: the `Termination` mention in S4.2; S5.2's test case; S3.2.

   Together they save about 1 minute per part.

## Appendix E: Coverage of the source

| Source pages | Topic | Where |
|---|---|---|
| p. 146 | two kinds of error; no exceptions | 1·S0, 1·S1 |
| pp. 146–147 | `panic!`; unwinding vs aborting; `crash and burn`; location in other code | 1·S2 |
| pp. 147–148 | `v[99]`; buffer overread; backtrace; debug symbols | 1·S3 |
| pp. 148–149 | `Result`; `File::open`; `match`; prelude | 1·S4 |
| pp. 149–150 | matching on `ErrorKind`; `unwrap_or_else` | 1·S5 |
| pp. 150–151 | `unwrap`; `expect`; production practice | 1·S6 |
| pp. 151–152 | propagating with `match` | 2·S0, 2·S1 |
| pp. 152–154 | `?`; `From`; chaining; `fs::read_to_string` | 2·S2 |
| pp. 154–155 | where `?` works; E0277; `?` on `Option`; `ok` / `ok_or` | 2·S3 |
| p. 155 | `main` returning `Result`; exit status; `Termination` | 2·S4 |
| pp. 156–157 | to panic or not; examples, prototypes, tests; more information than the compiler | 2·S5 |
| p. 157 | guidelines; bad state; expected failure; contracts; types as checks | 2·S6 |
| pp. 157–159 | custom types for validation; `Guess` | 2·S7 |
| p. 159 | summary | 1·S7, 2·S8 |

## Appendix F: Device ledger

**Part 1:**
- S0-1: a compile bar halting at each fallible call until it's answered.
- S0-2: the ship's bell under the title.
- S1-1: a repair crew mending a cracked porthole; the abandon-ship signal.
- S1-2: `throw`/`catch` struck out; the navigation lights (recurring) introduced; the general-alarm siren.
- S2-1: two triggers wired to a four-step shutdown sequence.
- S2-2: crew mustering deck by deck (unwinding); **`tvSignalOff`** for abort.
- S2-3: **`lightning`** on `panic!`; the gutter line and a caret on column 5.
- S2-4: the location arrow jumping into a library file.
- S3-1: **`whiteNoise`** past the end in C; a watertight bulkhead at the vector's end.
- S3-2: three cells and an index arrow trailing off-frame.
- S3-3: the backtrace as a deck plan; **`contrast`** on frame 6 (pause).
- S4-1: navigation-light callback; `T` and `E` as two cargo holds.
- S4-2: **`fractalNoise`** sea mist around `File::open`.
- S4-3: the arm chosen by which light is lit; the handle settling into its variable.
- S5-1: a barometer dial reading `error.kind()`.
- S5-2: a directory listing, before and after (pause).
- S5-3: the indentation folding up like a gangway.
- S6-1: **`tear`**, unwrap tearing the `Result` open (pause).
- S6-2: expect's message travelling into the panic output.
- S6-3: a message in a bottle.
- S7-1: callbacks to the crew, signal, lights and bell.

**Part 2:**
- S0-1: a problem slip in a labourer's hands, taken up the chain.
- S0-2: a gin wheel hauling the title up.
- S1-1: navigation lights on the return type.
- S1-2: a dashed early-exit route; the rest of the body greying.
- S1-3: three routes chalked on the site planning board.
- S2-1: **`pixelDissolve`**, the `match` boilerplate into `?`.
- S2-2: **`chromaticAberration`**, `io::Error` converted into `OurError`.
- S2-3: lines tipped into a site skip (pause).
- S3-1: **`roughenEdges`**, `?` that doesn't fit its function.
- S3-2: the compiler card splitting into two fixes.
- S3-3: the method chain lighting link by link, with a sideways exit at `next()?` (pause).
- S3-4: **`invert`**, `ok` / `ok_or` swapping `Result` and `Option`.
- S4-1: `Box<dyn Error>` as a walkie-talkie channel.
- S4-2: the shell's exit status, 1 then 0.
- S5-1: the slip crumpled and binned, or carried up.
- S5-2: pin flags beside `unwrap` and `expect`.
- S5-3: a site diary entry beside the `expect`.
- S6-1: **`turbulentDisplace`**, a broken invariant; three shoring props.
- S6-2: the incident book (pause).
- S6-3: a sign over the parameter listing what its type lets in.
- S7-1: the same check copied onto card after card.
- S7-2: the site-office hatch; **`filmBurn`** on `Guess::new(200)`.
- S8-1: callbacks to the lights, the slip and the gin wheel.

**First choices replaced** because earlier outlines use them:
- crosshairs (line and column), now the gutter line and a caret;
- a number line or ruler for the index, now cells and an off-frame arrow;
- sea fog, now sea mist;
- a tide line for indentation, now a gangway;
- a hard hat and a hoist, now the labourer and a gin wheel;
- a chute for the early return, now a dashed exit route;
- survey pegs, now pin flags;
- load-bearing columns, now shoring props;
- a type as a mould or stencil, now a sign over the parameter;
- checkboxes, now the compile bar;
- a card flipping to its kind, now the barometer;
- option cards, now the planning board;
- a counter of `match` keywords, now the gangway;
- tearing for the binned slip, which would repeat Part 1's `tear`, now crumpled and binned;
- signposts for the two fixes, now the splitting card;
- a trapdoor for `?`, now a sideways exit.
