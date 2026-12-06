# A Number to Guess *(series working title)*
### A two-part series that builds a guessing game in Rust, line by line: *A Line and a Crate* and *Too Big, Too Small*

*An outline for presenting Chapter 2, "Programming a Guessing Game", of* The Rust Programming Language, *3rd edition (Klabnik, Nichols and Krycho; `material/The-Rust-PL.pdf`, PDF pages 32–45). The chapter is one hands-on project. It is split where the program changes job: Part 1 reads a guess and brings in a crate, and Part 2 turns that guess into a working game.*

The format matches the earlier explainers: an animated reveal.js deck with an ElevenLabs voiceover (Clyde, eleven_v4), in the simplified Polylog style. The kit comes from `products/plus-one-proved` (a Rust highlighter, terminal panels and file trees).

- **Standalone.** Neither video mentions a book, chapter, listing, page or "part N", and neither points to the other. Each opens with its own cold open and recaps only what it needs. Cross-references to later topics, such as ownership, enums and traits, are made by idea, never by number.
- **Real code, real output.** Every program on screen was compiled and run with rustc and cargo 1.98.1 (2026-09-01), edition 2024, against rand 0.8 from the local cache (`--offline`, nothing downloaded). Compiler warnings, errors and panic messages are today's text. Where the shown output depends on randomness (the secret number, which guesses were typed), it is one real run or is labelled "one run". Build logs are trimmed and marked "…".
- **Audience.** Someone who has written code in another language and has Rust and Cargo installed, but has never written Rust. Every keyword is said aloud before it is used.
- **Mono rules carry over:** write 1/2, never ½, and use ⇒, never ⟹.

---

## Checked against today's tools (corrections and additions)

1. **The lock file pins the newest compatible version, not the one you typed.** `rand = "0.8.5"` means "at least 0.8.5 and below 0.9.0". On the first build Cargo picks the newest release in that range and writes *that* to `Cargo.lock`. Today it reports `Adding rand v0.8.8 (available: v0.10.4)`. The book's "your project will remain at 0.8.5" holds only if 0.8.5 was the newest 0.8 release on the day of the first build.
2. **Why the version pin matters.** It is shown, not just stated. With `rand = "0.10"`, the code `rand::thread_rng().gen_range(1..=100)` fails with `error[E0425]: cannot find function 'thread_rng' in crate 'rand'`. In rand 0.10 the same line is `rand::rng().random_range(1..=100)`, with `use rand::RngExt;` in place of `use rand::Rng;`. Both were compiled from the cached crate.
3. **Today's compiler text.**
   - The unused-`Result` note now reads ``= note: `#[warn(unused_must_use)]` (part of `#[warn(unused)]`) on by default``.
   - The mismatched-types error adds `note: method defined here`, pointing into `core/src/cmp.rs`.
   - Panics now show the thread id: `thread 'main' (20464166) panicked at src/main.rs:22:47:`.
   - `Locking 14 packages to latest Rust 1.98.1 compatible versions`.
4. **The blank line after "You guessed".** `read_line` keeps the newline, so `println!("You guessed: {guess}")` prints a blank line after the guess. The book's output omits it. This is the first visible motivation for `trim`.
5. **`read_line` appends.** Checked: a string holding `"hi\n"` becomes `"hi\n5\n"`. The `Ok` value is the number of bytes read (2 for `5⏎`).
6. **What `parse` rejects for a `u32`.** Checked:
   - `quit` and `-5` give `InvalidDigit` (a `u32` has no minus sign);
   - `5000000000` gives `PosOverflow`;
   - an empty line gives `Empty`.
7. **End of input loops forever (addition).** In the finished game, closing input (Ctrl-D, or a pipe that runs dry) makes `read_line` return `Ok(0)` with an empty string. `parse` then fails, the code calls `continue`, and the prompt prints forever: about 337,000 lines in one second when tested.
   - The fix, labelled as an extra, is to keep the byte count and `break` when it is 0. It was compiled and tested.
   - The video says plainly that this goes beyond the program as usually written.
8. **"The Rust team provides rand."** rand is maintained by its own project, rust-random, not by the Rust language team. The video just calls it "a widely used crate".
9. **Leaving out `use rand::Rng;` (addition).** The real error is shown: `error[E0599]: no method named 'gen_range' found for struct 'ThreadRng' in the current scope`, with `help: trait 'Rng' which provides 'gen_range' is implemented but not in scope` and the suggested `1 + use rand::Rng;`.
10. **Real runs used on screen.** Secret 23 with input `  76` (Too big!, and no blank line once `guess` is a number). The full game uses secret 33 with inputs 8, 63, foo and 33. Typing `quit` in the looping `expect` version panics at `src/main.rs:22:47` with `ParseIntError { kind: InvalidDigit }`.
11. **Print glitch.** The book's example of an unparseable string shows a broken image ("A ▢ %"). The videos skip that example and use `-5`, `5000000000`, `quit` and `foo` instead.

---

## Part 1 · *A Line and a Crate* (22 frames; storyboard and voiced deck built in `part1/`)

**Thesis.** Before a program can play, it has to listen. Eight lines read what you type into a growable string, through a mutable reference, and either hand back a value or stop with a message. A one-line dependency then brings in code the standard library doesn't have.

1. **Cold open.** A finished game is played in a terminal: 50 is too big, 25 too small, … You win! "Every line of this program fits on one screen. By the end, you'll know what each one does."
   - **Title card:** *A Line and a Crate*, with four stops: a new project · reading a line · when reading fails · a crate for randomness.
2. **A new project.**
   - `cargo new guessing_game`, then the tree: Cargo.toml and src/main.rs.
   - Cargo.toml has `edition = "2024"` and an empty `[dependencies]`.
   - `cargo run` builds and runs in one step and prints Hello, world!
3. **Reading a line.** The whole eight-line program comes first, then one line at a time:
   - `use std::io;`: the prelude is what every program gets for free; anything else is brought in by name, or written in full as `std::io::stdin`.
   - `let` and `mut`: variables don't change unless marked (`let apples = 5;` against `let mut bananas = 5;`).
   - `String::new()`: `::` names an associated function, and `new` is the conventional "make an empty one". A String is growable UTF-8 text.
   - `io::stdin().read_line(&mut guess)`: a handle to standard input. `read_line` **appends** what was typed to the string. `&` lends the string without copying it, and `&mut` lets the method change it.
   - **Pause 1:** `guess` already holds `"hi\n"`, and you type `5`. What does it hold now? **Answer:** `"hi\n5\n"`. It appends, and the Enter key comes along.
4. **When reading fails.**
   - `read_line` returns a `Result`: an enum with two variants, `Ok`, holding the value (here the byte count), and `Err`, holding what went wrong.
   - `.expect("…")`: on `Ok` it hands back the value; on `Err` it stops the program with that message.
   - Leave it off and the program still compiles, with the real warning text and the `let _ =` hint. The real fix is to handle the error; for now, crashing is acceptable.
   - Method chains are split over lines for reading; it is still one statement.
   - `println!` placeholders: `{guess}` names a variable, and `{}` takes the next argument. `x = 5 and y + 2 = 12`.
   - First run: `6` gives "You guessed: 6", then a blank line.
   - **Pause 2:** why the blank line? **Answer:** the string still ends in the newline from Enter, and `println!` adds its own.
5. **A crate for randomness.**
   - The standard library has no random numbers. A **crate** is a bundle of Rust source; ours is a binary crate, and rand is a library crate.
   - Add `rand = "0.8.5"` under `[dependencies]`. That is shorthand for `^0.8.5`, meaning at least 0.8.5 and below 0.9.0; for 0.x versions the middle number is the breaking one.
   - **Pause 3:** which of 0.8.8, 0.9.0 and 0.10.4 may Cargo pick? **Answer:** only 0.8.8.
   - `cargo build`: it fetches from the registry, locks versions (today 0.8.8), and compiles rand and what rand needs.
   - Build again and nothing happens. Touch main.rs and only our crate recompiles.
   - `Cargo.lock` records the exact versions chosen, so every later build uses them. Commit it.
   - `cargo update` moves within the range only. A jump to a new range means editing Cargo.toml, and that can break code: with rand 0.10, `thread_rng` no longer exists. That is why the pin matters.
6. **Outro.** The program so far, plus the one-line Cargo.toml change. Still missing: a secret number, a comparison, and another try. *"Reading is done. Next it has to think."* (said without naming another video)

## Part 2 · *Too Big, Too Small* (22 frames; storyboard and voiced deck built in `part2/`)

**Thesis.** A comparison returns one of three answers, and `match` makes the code handle each one. Text has to become a number before it can be compared, and that can fail. A loop with `break` and `continue` turns a single guess into a game that ignores bad input.

1. **Cold open.** The one-guess program from before; it can read but not judge.
   - **Title card:** *Too Big, Too Small*. Roadmap: a secret number · comparing · text to number · again and again · bad input.
2. **A secret number.**
   - `use rand::Rng;`: the methods live on a **trait**, which has to be in scope before they can be called.
   - `rand::thread_rng().gen_range(1..=100)`: a generator local to this thread and seeded by the operating system.
   - `1..=100` includes both ends, while `1..100` stops at 99.
   - **Pause 1:** can `gen_range(1..100)` return 100? **Answer:** no; `..` excludes the end, so only `..=` includes 100.
   - Printing the secret while testing; two runs give two different numbers.
   - `cargo doc --open` builds reference pages for every dependency locally.
   - Aside, shown as the last step of the "pick a secret" frame: rand 0.10 spells it `rand::rng().random_range(1..=100)` with `use rand::RngExt;`.
   - As built, Pause 1 shows the inclusive range first, then asks about `1..100`.
3. **Comparing.**
   - `use std::cmp::Ordering;`: an enum with Less, Greater and Equal.
   - `guess.cmp(&secret_number)` returns one of them, and `match` has an arm per pattern: checked in order, first match wins, then done.
   - Walkthrough: guess 50 against secret 38 gives Greater, so it skips Less, matches Greater and prints "Too big!".
   - It doesn't compile. The real E0308 is shown: expected `&String`, found `&{integer}`. Rust infers that `guess` is a String; the secret is "some integer", i32 by default. Text and numbers can't be compared.
4. **Text to number.**
   - `let guess: u32 = guess.trim().parse().expect("Please type a number!");`.
   - **Shadowing** reuses the name, so there is no need for `guess_str`.
   - `trim` removes the `\n` (or `\r\n` on Windows) and any spaces.
   - `: u32` tells `parse` the target. Inference also makes `secret_number` a u32, so the comparison now type-checks.
   - `parse` returns a Result too, and `expect` again.
   - A run with `  76` (leading spaces) prints "You guessed: 76" and "Too big!".
   - **Pause 2:** what happens if you type `-5`? **Answer:** the program stops: `ParseIntError { kind: InvalidDigit }`, because a u32 can't be negative. (`5000000000` gives `PosOverflow`.)
5. **Again and again.**
   - `loop { … }` repeats forever. Ctrl-C quits, and so does typing `quit`, because the parse fails; the real panic text is shown.
   - `break` in the Equal arm. An arm can be a block in braces, and leaving the loop ends main.
6. **Bad input.**
   - Swap `expect` for a `match` on parse's Result: `Ok(num) => num` hands the number out, and `Err(_) => continue` goes back for another guess. `_` means "whatever is inside".
   - A real run: 10 too small, 99 too big, foo ignored, 61 You win!
   - Delete the line that prints the secret, then show the complete program, with its four jobs marked (pick, read, compare, repeat).
   - **Pause 3:** with the finished game, what happens when input runs out (Ctrl-D)? **Answer:** it loops forever. `read_line` returns `Ok(0)`, the empty string fails to parse, and `continue` asks again. The extra fix is to check for 0 bytes and `break`.
7. **Outro.** Every line of the final program tagged with its idea: `let`/`mut`, shadowing, `Result` and `expect`, enums and `match`, a crate and a trait, and `loop`/`break`/`continue`. "A small program, but every line earns its place."

---

## Open decisions

- **Titles.** Series: *A Number to Guess*, or *Guess, Check, Repeat*. Part 1: *A Line and a Crate*, or *Read a Line*. Part 2: *Too Big, Too Small*, or *Match, Loop, Win*.
- **Pause 3 in Part 2.** The end-of-input loop goes beyond the usual program. It could be replaced by a simpler question ("type foo: what happens?").
- **The rand 0.10 aside.** It is shown twice: as the reason for the pin, and as the new spelling. Either could be cut.
