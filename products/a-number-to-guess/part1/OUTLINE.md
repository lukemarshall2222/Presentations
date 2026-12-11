# A Line and a Crate
### Starting a Rust program with Cargo, reading a line of input into a growable `String` through `&mut`, handling the `Result` with `expect`, printing with placeholders, and bringing in the `rand` crate with one line in Cargo.toml and a lock file
*An explainer for the first half of "Programming a Guessing Game" in *The Rust Programming Language*, 3rd edition (Klabnik, Nichols and Krycho; `material/The-Rust-PL.pdf`, PDF pages 32–39: Setting Up a New Project, Processing a Guess, Storing Values with Variables, Receiving User Input, Handling Potential Failure with the Result Type, Printing Values with println! Placeholders, Testing the First Part, Generating a Secret Number up to Updating a Crate to Get a New Version). Every command, program, warning and error on screen was run with rustc and cargo 1.98.1 (2026-09-01), edition 2024, against rand 0.8 from the local cache, as the old outline records (Appendix A).*

A rendered video (Remotion, 1920×1080) of 22 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 22 files `F01.mp3` … `F22.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no series line ("part 1 of 2", "A Number to Guess"), and nothing says "the book", "the chapter", "listing", "appendix", "as we saw" or a section name; page tags like *[pp. 33–35]* are production notes only. The recorded voice refers to "this video" once (F01) and makes a few soft forward references ("later", "the line we'll use"); they are left as recorded and listed in Appendix D.
- **No people.** The recorded voice names none; "the player", "someone else's code" and "other people's code" are roles. Anything drawn is a stall, an awning, a tag, a crate, a cart, a slip, a lamp or a diagram, never a figure.
- **Forward references are dropped** on screen. The voice's "recovering gracefully comes later" (F12), "it causes trouble later" (F09) and "before this text can become a number" (F14) point past this video; the screen shows only what this video does.
- **Code, commands, terminal output and compiler messages are exact.** Each is the one the old deck showed (from the real 1.98.1 runs) or a line quoted verbatim in the old outline's "Checked against today's tools" (Appendix A). Long messages are trimmed as the old deck trimmed them, the cut shown with "…", and the card says *trimmed*. Version numbers that depend on the day (`v0.8.8`, `v0.10.4`, `libc v0.2.191`, `Locking 14 packages`) carry the tag *versions vary; yours will differ*. Anything drawn that is not real output is labelled: the game in the cold open (*one run, sketched*), the program silhouette (*sketch*), the `cargo update` line (*sketch: if 0.8.9 existed*), and the market pictures (*illustration*) wherever they could be mistaken for data.
- **The voiceover is fixed.** Same 22 frames, same order, same words, same durations, same cue times; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (24.88 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "appends" (12.76 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **Three pause beats** (S2.6, F09; S3.5, F14; S4.3, F17), found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring in the top-right corner; the question stays still, nothing else moves during the gap, and nothing else sits in the top-right corner while the ring is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S2-5 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: what `cargo new` puts on disk, a name brought under the light of scope, a value fixed in ink against one chalked to change, a function hanging on its type, an arrow that reaches the string instead of copying it, characters appended at the end, one face of a two-faced enum, a warning's carets under an unused value, a newline that is there but hard to see, a version requirement stretched into a range, the crates that arrive with the one you asked for, an order slip against a delivery note. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below and the callbacks named as callbacks (S2-6 recalls S2-5's struck eraser; S4-3 recalls S4-2's version ruler; S4-4 recalls S4-1's `rand` crate; S4-6 recalls S1-1's tree and S4-2's ruler and order slip; S4-7 recalls S4-6's delivery note; S5-1 recalls S0-1's job pills and price tag, S1-1's tree, S4-1's crate and S4-6's slip and note).
  - The metaphor world of this video is **a market stall**: the program is a stall being set up; a name in scope is stock under the stall's lamp; an immutable value is a price printed in ink, a mutable one a price in chalk; a format string is a price board with blank slots; a crate is a crate of stock, your own or bought in; the registry is the wholesaler's wall of crates; a version requirement is an order slip, and Cargo.lock is the supplier's delivery note pinned to the stall's post. Plain code motion (carets under a warning, a value moving through `expect`, characters appended to a string) needs no metaphor. Nothing is borrowed from the other worlds of this series (a camp, a piano tuner's workshop, a classroom, a canal, moving house, a bicycle-share scheme, a cutting room, a drawing office, a driving school) or of earlier videos.
  - Nothing repeats the signature devices of earlier videos: no conveyor, staircase, lidded boxes, claim tickets, *VERIFIED* stamp, split-flap board, shrink-wrap, sealed envelope, post-office counter, carry-on case, recipe card, kitchen scale or shipping container; no railway, harbour or library pictures.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `brightness` (S2-2): the stall's lamp brightening over `io` the moment `use std::io;` brings it into scope;
    - `waves` (S2-5): standard input as a stream, rippling along the pipe from the keyboard to `stdin()`;
    - `invert` (S3-2): the single fault beat, the frame inverting for a moment when `expect` meets an `Err` and crashes the program;
    - `contrast` (S3-5): the newline that is in the string but hard to see, pushed into view;
    - `pattern` (S4-1): the registry as a wall of crates, one crate tiled as far as the eye can see;
    - `shine` (S4-4): the newest release in range, `v0.8.8`, fresh stock catching the light.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D, camera push-ins). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** ⇒ never ⟹; 1/2, never ½. Inside Rust code and terminal text, every character stays exactly as printed (`::`, `&mut`, `..=`, `->`).

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 11:18.4 of recorded speech (678.42 s over 22 frames, including three 4 s pauses), about **11:33** with ~0.65 s per scene for tails and gaps. 6 sections, 22 slides. |
| **Assumed audience** | Someone who has written code in another language and has Rust and Cargo installed, but has never written Rust. Every keyword is said aloud before it is used. |
| **Thesis** | Before a program can play, it has to listen. Eight lines read what you type into a growable string, through a mutable reference, and either hand back a value or stop with a message. A one-line dependency then brings in code the standard library doesn't have, and a lock file keeps it steady. |
| **One-line answer** | `read_line(&mut guess).expect(…)` reads a line or stops; `rand = "0.8.5"` brings in a crate, and Cargo.lock pins what was chosen. |

**Terminology (all already in the recorded voiceover; on screen each is named once, when it first appears):**
- **Cargo** (Rust's build tool and package manager); **`cargo new`**, **`cargo run`**, **`cargo build`**, **`cargo update`**; **Cargo.toml**, **`[dependencies]`**, **edition**; **Cargo.lock**.
- **Prelude** (names already in scope in every program); **`use`**; a **path** (`std::io::stdin`).
- **`let`**, **immutable by default**, **`mut`**.
- **`String`** (growable, UTF-8 text); **associated function** (`::new`).
- **Handle**, **method**, **reference** (`&`), **mutable reference** (`&mut`).
- **`Result`**, **enum**, **variant**, **`Ok`**, **`Err`**; **`expect`**.
- **Macro** (`println!`), **placeholder** (`{}` and `{name}`).
- **Crate**: **binary crate**, **library crate**; **crates.io**, the **registry**; **semantic versioning**; **reproducible build**.

### Notation on screen
- **Code in JetBrains Mono with ligatures off,** so `::`, `=>`, `->` and `..=` look as typed. At most 14 lines in a code card (the first program, S2.1 and S5.1).
- **Terminal text** is shown as printed. Typed input is gold; the prompt `$` is dim. Build logs keep Cargo's right-aligned status words. Where the old deck trimmed, the card is titled *trimmed* and the cut is "…".
- **Compiler messages** keep rustc's layout: the header, the `-->` location, the gutter `|`, the carets and the `= note` / `help:` lines, cut to the old deck's lines.
- **Captions are plain English,** at most ~3 lines beside a card. Lists build one item at a time.
- **Spoken forms:** S-T-D (`std`), I-O (`io`), standard in (`stdin`), F-N (`fn`), print-line (`println!`), U-T-F eight (UTF-8), S-R-C (`src`), main dot R-S (`main.rs`), Cargo dot toml / dot lock, colon colon (`::`), ampersand mut guess (`&mut guess`), let underscore equals (`let _ =`), get-random, lib-C, thread R-N-G (`thread_rng`), R-N-G (`rng`), crates dot I-O. The screen always writes the code form (Appendix B).

### Visual language
- **Ground and type,** from the Remotion kit (`products/verified-rust/kit/remotion/src/kit.tsx`, `C`): near-black ground #16181d, panels #1f232b, warm white text #f3efe6, dim text #a3a9b6, Figtree for words, JetBrains Mono for code.
- **One palette for all ten Rust videos,** with the kit's hex values and the old decks' token roles:
  - **Rust keywords** violet #b39dff (`let`, `mut`, `fn`, `use`, `match`, `loop`, `break`, `continue`);
  - **types** teal #5ec4b6 (`String`, `Result`, `Ordering`, `u32`, and type cards);
  - **values and literals** gold #ffbf5e (numbers, typed input, version numbers);
  - **strings** gold #ffbf5e as well: the old decks coloured string literals with the literal gold and had no separate string colour, so the remakes keep that (Appendix D);
  - **functions and macros** blue #6aa9ff (`println!`, `read_line`, `stdin()`, `expect`, `cargo` commands);
  - **comments** dim #a3a9b6;
  - **compiler errors** red #ff6b6b (`error[E…]`, carets under an error, `Err`); **warnings** gold #ffbf5e (`warning`, its carets); **`help:` and `note:`** blue #6aa9ff, as the old deck drew them;
  - **success** green #5fd99a (`Compiling`, `Finished`, `Running`, `Ok`, ✓); Cargo's other status words (`Locking`, `Adding`, `Updating`) blue #6aa9ff;
  - **structure** slate #9aa3b5 (rulers, outlines, the registry); **crates and stall timber** orange #e08a5b, used only in the market pictures;
  - **terminal panels** a darker ground, #111318, with a 1 px #3a404d edge.
  - The countdown ring is amber, the kit's #ffbf5e.
- **The market is drawn flat:** a striped awning, a counter, crates as slatted boxes with stencilled names, paper tags on strings, a chalk slate, a hanging lamp, a hand cart. No people, no shop names or logos.
- **The ground stays calm.** Cards are rounded; the camera moves only where a slide's animation says so.

### Recurring elements
1. **The Rust code card.** One look for all Rust: a dark panel, Rust coloured token by token (roles above), with highlighted spans (a soft fill in the role's colour) and optional line labels. Every slide that shows Rust uses it.
2. **The terminal card.** Commands and real output: darker panel, a small title strip (*one run*, *trimmed*, *versions vary*), `$` dim, typed input gold, Cargo's status words coloured. Used in S0.1, S1.1, S2.1, S3.4, S3.5, S4.4–S4.6.
3. **The compiler message card.** rustc's message as printed: the coloured header (`error[E0384]`, `warning`, `error[E0425]`), the `-->` line, the gutter, the source line, the carets drawn left to right in the header's colour, then `= note` and `help:`. Used in S2.3, S3.3 and S4.7.
4. **The countdown ring.** Amber, top-right, empties over exactly 4 s with a soft *tick* on 4, 3, 2, 1; it runs only through the `<gap 4>` of S2.6, S3.5 and S4.3. Nothing else is in the top-right while it is up.
5. **The string strip.** A `String` drawn as a row of cells, one per character, its name on a tag at the left: letters and digits gold, a newline as a rose `\n` cell, an empty string as a bare pair of brackets with no cells. First drawn in S2.4; appears in S2.5, S2.6 and S3.5.

### Running examples (all from the old deck and the old outline)
- **The first program** (S2.1, S5.1):
  ```rust
  use std::io;

  fn main() {
      println!("Guess the number!");
      println!("Please input your guess.");

      let mut guess = String::new();

      io::stdin()
          .read_line(&mut guess)
          .expect("Failed to read line");

      println!("You guessed: {guess}");
  }
  ```
- **The Cargo.toml line** `rand = "0.8.5"` under `[dependencies]` (S4.2–S4.7).
- **`apples` and `bananas`** (S2.3); **`x` and `y`** (S3.4).
- **The run that types `6`** (S2.1, S3.5).

### Pause beats (4 s countdown ring)
1. **S2.6, what does guess hold?** `guess` already holds `"hi\n"`; the player types `5` and presses Enter. *What does guess hold afterwards?* *(h i, newline, five, newline: `"hi\n5\n"`. read line appends; it never clears the string first. And the Enter key comes along as a newline character.)*
2. **S3.5, where does the blank line come from?** A run: type `6`, `You guessed: 6`, then a blank line. *Where did that come from?* *(From the guess itself. The string holds six and the newline from the Enter key, and print-line adds a newline of its own. Two newlines, one blank line.)*
3. **S4.3, which version may Cargo pick?** `rand = "0.8.5"`; three versions exist: `0.8.8`, `0.9.0`, `0.10.4`. *Which may Cargo pick?* *(Only 0.8.8. 0.9 and 0.10 are outside the range; they're allowed to change things in ways that break your code.)*

---

## S0. Cold open (~0.8 min) *[p. 32]*

**S0.1: A game in a terminal**
- A tiny game: the computer picks a secret number between 1 and 100; you guess; it says too big or too small until you get it. Shown as a sketched run:
  ```console
  $ cargo run
  Guess the number!
  Please input your guess.
  50
  You guessed: 50
  Too big!
  Please input your guess.
  25
  You guessed: 25
  Too small!
  …
  You guessed: 37
  You win!
  ```
- The whole program is about thirty lines of Rust, and nearly every line introduces something used in every Rust program: variables, input, errors, other people's code, comparisons and loops.
- Four jobs: read a guess, pick a secret, compare the two, repeat. This video builds the first, reading, and gathers the ingredients for the second.

*Voiceover (recorded, F01, 36.00 s; cues s1 10.00 · s2 24.88):*
> Here's a tiny game. The computer picks a secret number between one and a hundred. You guess, and it tells you too big or too small, until you get it. {s1} The whole program is about thirty lines of Rust. Small, but nearly every line introduces something you'll use in every Rust program you ever write: variables, input, errors, other people's code, comparisons and loops. {s2} It does four jobs: read a guess, pick a secret, compare the two, and repeat. This video builds the first job, reading, and gathers the ingredients for the second.

*Animation, slide S0-1 · A game in a terminal*
- On "tiny" (0.56 s) the terminal card (recurring 2) opens on the left, titled *one run, sketched*, with `$ cargo run` and `Guess the number!`. On "secret" (2.72 s) a paper price tag on a string hangs above it, blank side out, marked *secret, 1 to 100* (*illustration*).
- The run plays as it is said: on "guess," (5.52 s) the gold `50` and `You guessed: 50`; on "big" (7.20 s) `Too big!`; on "small," (8.00 s) `25` and `Too small!`; on "get" (9.20 s) `…`, `You guessed: 37` and a green `You win!`, and the price tag turns over to show `37`.
- **The device: the program's silhouette, its lines tagged as each idea is named.** s1 (10.00 s): on "thirty" (11.36 s) about thirty dim bars rise on the right like lines of code seen from far off, captioned *about 30 lines* (*sketch*). One bar takes a small coloured tab per idea, as said: "variables," (19.28 s), "input," (20.40 s), "errors," (21.12 s), "other" (21.68 s) *other people's code*, "comparisons" (23.00 s), "loops." (23.92 s).
- s2 (24.88 s): on "four" (25.36 s) four empty pills sit under the silhouette and fill as named: "read" (26.68 s) blue, "pick" (27.68 s) gold, "compare" (28.92 s) violet, "repeat." (30.24 s) green. On "first" (32.32 s) a blue ring closes round *read*; on "ingredients" (34.40 s) *pick* fills halfway; caption *this video: read, plus the ingredients for pick*. Nothing moves after "second." (35.28 s).

**S0.2: Title and road map**
- The title, *A Line and a Crate*.
- Four stops: a new project; reading a line; when reading fails; a crate for randomness.

*Voiceover (recorded, F02, 13.68 s; cues s1 2.08):*
> A Line and a Crate. {s1} Four stops: a new project, reading a line from the keyboard, what happens when reading fails, and a crate, a package of someone else's code, for random numbers.

*Animation, slide S0-2 · Title and road map*
- On "Line" (0.36 s) a striped market awning unrolls across the top third (*illustration*), the title *A Line and a Crate* painted along its valance, complete on "Crate." (0.96 s).
- **The device: four tags hung from the awning rail.** s1 (2.08 s): each stop drops on its string from the rail as it is named, with a small number in its section's colour: on "new" (3.44 s) *1 · a new project*; on "reading" (4.64 s) *2 · reading a line*; on "what" (6.72 s) *3 · when reading fails*; on "crate," (9.36 s) *4 · a crate for randomness*.
- On "package" (10.32 s) a small slatted crate sets under tag 4, lid ajar, stencilled *someone else's code*. Nothing moves after "numbers." (12.88 s).

---

## S1. A new project (~0.7 min) *[pp. 32–33]*

**S1.1: cargo new**
- Cargo is Rust's build tool and package manager. Make the project and step into it:
  ```console
  $ cargo new guessing_game
  $ cd guessing_game
  ```
- Two files: `Cargo.toml` describes the project (name, version, and the edition, 2024; `[dependencies]` is empty for now), and `src/main.rs` holds the code, already a hello world program:
  ```toml
  [package]
  name = "guessing_game"
  version = "0.1.0"
  edition = "2024"

  [dependencies]
  ```
- `cargo run` compiles and runs in one step; every change from here on is tested the same way:
  ```console
  $ cargo run
     Compiling guessing_game v0.1.0 (…)
      Finished `dev` profile [unoptimized + debuginfo] target(s)
       Running `target/debug/guessing_game`
  Hello, world!
  ```

*Voiceover (recorded, F03, 40.56 s; cues s1 9.28 · s2 32.08):*
> Start with Cargo, Rust's build tool and package manager. cargo new guessing game makes a folder for the project, and we step into it. {s1} Inside are two files. Cargo dot toml describes the project: its name, its version, and the edition of the language it's written in, twenty twenty-four. The dependencies section is empty for now; it gets a line later. And S-R-C slash main dot R-S holds the code, which Cargo has already filled in with a hello world program. {s2} cargo run compiles it and runs it in one step. Hello, world. From here on, every change gets tested the same way.

*Animation, slide S1-1 · cargo new*
- On "Cargo," (0.48 s) the terminal card (recurring 2) opens top-left. On "cargo" (4.40 s) `$ cargo new guessing_game` types in.
- **The device: the command unfolding into a folder on disk, and the camera stepping in.** On "folder" (6.40 s) a blue folder icon labelled `guessing_game/` drops out of the end of the command line onto the ground below it; on "step" (8.08 s) `$ cd guessing_game` types in and the camera pushes gently into the folder, which opens into a file tree.
- s1 (9.28 s): on "two" (10.16 s) two files slide out of the folder into the tree: `Cargo.toml`, and `src/` with `main.rs` inside. On "Cargo" (11.36 s) `Cargo.toml` opens as a card on the right; its lines light as said: on "name," (14.32 s) `name = "guessing_game"`, on "version," (15.12 s) `version = "0.1.0"`, on "twenty" (18.16 s) `edition = "2024"`. On "dependencies" (20.12 s) `[dependencies]` lights and a dashed gold box opens under it, captioned *empty, for now*.
- On "S-R-C" (24.32 s) `src/main.rs` lights in the tree; on "hello" (30.16 s) a small caption beside it, *a hello world program, already written*.
- s2 (32.08 s): on "run" (32.56 s) a second terminal card sets in at the bottom with `$ cargo run`; on "compiles" (32.96 s) the green `Compiling` and `Finished` rows; on "runs" (34.08 s) `Running`; on "Hello," (35.76 s) `Hello, world!`. On "every" (38.24 s) a small blue loop arrow under the card, *edit, then cargo run*. Nothing moves after "way." (40.00 s).

---

## S2. Reading a line (~3.4 min) *[pp. 33–35]*

**S2.1: A program that listens**
- The first version asks for a guess, reads what you type, and prints it back (the first program, above).
- In order: bring in the input/output library; print a prompt; make an empty string; read a line from the keyboard into it; stop with a message if reading failed; print what was read.
- Run it and type 6:
  ```console
  $ cargo run
  Guess the number!
  Please input your guess.
  6
  You guessed: 6
  ```
  (Build lines omitted, as in the old deck.)

*Voiceover (recorded, F04, 26.88 s; cues s1 5.92 · s2 20.96):*
> Here's the first version. It asks for a guess, reads what you type, and prints it back. {s1} In order: bring in the input and output library. Print a prompt. Make an empty string to hold the answer. Read a line from the keyboard into it. Stop with a message if reading failed. And print what was read. {s2} Run it, type six, and it says you guessed six. Now, one line at a time.

*Animation, slide S2-1 · A program that listens*
- On "first" (0.48 s) the Rust code card (recurring 1) sets in on the left with the whole first program, 14 lines; on "asks" (1.84 s) the camera settles on it.
- **The device: shelf-edge labels clipped to the code, one per job.** s1 (5.92 s): each job is clipped to its line as a small paper label on the card's right edge, as said: on "bring" (7.04 s) *bring in input and output* on `use std::io;`; on "Print" (9.76 s) *print a prompt* on the two `println!` lines; on "Make" (11.04 s) *make an empty string* on `let mut guess = String::new();`; on "Read" (13.68 s) *read a line into it* on `io::stdin()` and `.read_line(&mut guess)`; on "Stop" (16.08 s) a red-edged *stop with a message if reading failed* on `.expect(…)`; on "print" (19.28 s) *print what was read* on the last `println!`.
- s2 (20.96 s): on "Run" (20.96 s) the terminal card (recurring 2) sets in at the bottom right, titled *one run · build lines omitted*: `$ cargo run`, `Guess the number!`, `Please input your guess.`; on "six," (22.08 s) the gold `6`; on "guessed" (23.44 s) `You guessed: 6`.
- On "one" (25.52 s) the labels fold flat against the card edge and line 1, `use std::io;`, brightens: *one line at a time*. Nothing moves after "time." (26.16 s).

**S2.2: use, and the prelude**
- Every program starts with a small set of names already in scope, the **prelude**: `String`, `Option`, `Result`, `Vec`, `Box`, …. Anything else is brought in by name. Reading input lives in the standard library's `io` module: `use std::io;`, after which `io::stdin()` is enough.
- That is a convenience, not a requirement: without it, write the full path every time, `std::io::stdin()`.
- `fn main() { … }`: empty parentheses because it takes no parameters, a curly bracket to open the body; `main` is where every program begins.

*Voiceover (recorded, F05, 41.28 s; cues s1 20.32 · s2 30.96):*
> Every Rust program starts with a small set of names already in scope, called the prelude: things like String, Option and Result. Anything else, you bring in by name. Reading input lives in the standard library's I-O module, so the first line says use S-T-D colon colon I-O. {s1} That's a convenience, not a requirement. Without it, you'd write the full path, S-T-D colon colon I-O colon colon standard in, every time. {s2} Then F-N main: empty parentheses because it takes no parameters, and a curly bracket to open the body. Main is where every program begins.

*Animation, slide S2-2 · use, and the prelude*
- On "prelude:" (4.88 s) a stall counter sets in on the left under a hanging lamp (*illustration*), its pool of light labelled *the prelude: in every program*; the names set on the counter in teal as said or shown: on "String," (6.56 s) `String`, on "Option" (7.28 s) `Option`, on "Result." (8.08 s) `Result`, then `Vec` and `Box`.
- On "else," (9.60 s) the right side of the frame stays in shadow, labelled *everything else: by name*; on "module," (14.64 s) a crate in the shadow stencilled `std::io` takes shape, dim.
- **The device: a name brought under the lamp (`brightness`).** On "use" (16.96 s) `use std::io;` types into the Rust code card (recurring 1) at the top right, and a second lamp lowers over the `io` crate; its brightness rises from dim to full between 16.96 s and "I-O." (19.12 s). Under it, `io::stdin()` sets in with a small dim note, *← now short*.
- s1 (20.32 s): on "full" (24.16 s) under it, dim caption *or the full path, every time:*, and `std::io::stdin()` builds segment by segment as said: "S-T-D" (25.20 s) `std`, "I-O" (27.04 s) `::io`, "standard" (28.40 s) `::stdin()`.
- s2 (30.96 s): on "F-N" (31.60 s) the code card at the bottom shows `fn main() {`, `    …`, `}`; on "empty" (33.36 s) `()` rings, *no parameters*; on "curly" (36.48 s) `{` rings, *opens the body*; on "begins." (40.48 s) a blue caption *where every program begins*.

**S2.3: Fixed unless marked**
- `let` creates a variable; variables are immutable by default:
  ```rust
  let apples = 5;        // immutable
  let mut bananas = 5;   // mutable
  ```
- `apples = 6;` is refused; `bananas = 6;` is fine. The compiler's words (trimmed):
  ```text
  error[E0384]: cannot assign twice to immutable variable `apples`
  help: consider making this binding mutable
  ```
- Our line, `let mut guess = String::new();`: a variable that has to change, because it is about to be filled.

*Voiceover (recorded, F06, 36.24 s; cues s1 15.04 · s2 28.64):*
> Next, a variable. let creates one: let apples equal five binds the name apples to the value five. In Rust, variables are immutable by default. Once bound, the value stays put. {s1} Try to give apples a new value, and the compiler refuses: cannot assign twice to an immutable variable. It even suggests the fix. Add mut, short for mutable, and bananas can change freely. {s2} Our line says let mut guess: a variable that has to change, because we're about to fill it with whatever the player types.

*Animation, slide S2-3 · Fixed unless marked*
- On "let" (2.08 s) `let apples = 5;        // immutable` types into the Rust code card (recurring 1). On "binds" (5.76 s) a paper tag `apples` ties on a short string to a price card printed in ink, gold `5` (*illustration*); on "immutable" (10.84 s) a small violet seal presses onto the knot, captioned *immutable by default*.
- s1 (15.04 s): on "new" (16.08 s) `apples = 6;` sets in under the first line, and a gold `6` slides toward the ink card and stops short at the seal; on "refuses:" (17.80 s) a red ✗ beside the line, and the compiler message card (recurring 3) sets in at the right, titled *cargo build · trimmed*; on "cannot" (18.88 s) ``error[E0384]: cannot assign twice to immutable variable `apples` `` underlines red; on "suggests" (22.40 s) the `help:` line lights blue.
- **The device: a price in ink against a price in chalk.** On "mut," (24.40 s) `let mut bananas = 5;   // mutable` sets in, and `bananas` ties to a small chalk slate with `5` chalked on it (*illustration*). On "change" (27.36 s) `bananas = 6;` sets in, the chalk `5` wipes away and `6` is chalked in its place; green ✓.
- s2 (28.64 s): the rest dims; on "let" (29.76 s) `let mut guess = String::new();` sets at the bottom, `mut` ringed gold; on "fill" (34.24 s) an empty chalk slate tagged `guess` sets beside it, captioned in gold *mut: it's about to be filled*.

**S2.4: String::new()**
- The right-hand side: `String::new()`.
- `String` is the standard library's text type: growable, and encoded as UTF-8, so it can hold text in any language.
- `::` says `new` is an **associated function** of `String`: it belongs to the type itself, not to any one string. `new` is the usual name for "make an empty one" (`String::new()`, `Vec::new()`). So `guess` starts out as an empty, mutable string.

*Voiceover (recorded, F07, 31.20 s; cues s1 4.80 · s2 13.68):*
> On the right of the equals sign: String colon colon new. {s1} String is the standard library's text type: growable, and encoded as U-T-F eight, so it can hold text in any language. {s2} The double colon says new is an associated function of String: a function that belongs to the type itself, not to any one string. New is the usual name for make an empty one, and you'll meet it on lots of types. So guess starts out as an empty, mutable string.

*Animation, slide S2-4 · String::new()*
- On "right" (0.32 s) `let mut guess = String::new();` sits large in the Rust code card (recurring 1); the left side dims and `String::new()` brightens; on "new." (3.76 s) `::new` underlines.
- s1 (4.80 s): on "String" (4.80 s) `String` takes a teal box and a teal card sets under it, *String: growable text, encoded as UTF-8*. On "growable," (7.72 s) the string strip (recurring 5) appears, tag `s` and three cells `h` `é` `日` (*for example*), and stretches one cell wider as a fourth cell `!` joins; on "language." (12.48 s) caption *any language* under the `é` and `日` cells.
- **The device: a function that hangs on the type, not on a value.** s2 (13.68 s): on "double" (13.88 s) `::` glows violet; on "associated" (15.96 s) the word `new` lifts out of the line and hangs from a small hook on the teal `String` box. On "itself," (19.44 s) two example strings sit to the right, `"hi"` and `"76"` (*for example*); on "not" (20.32 s) a dashed line from `new` toward them draws and is struck through: *belongs to the type, not to any one string*.
- On "lots" (26.12 s) `Vec::new()` sets beside it, its own `new` on its own hook, captioned *new: make an empty one*. On "empty," (29.44 s) the example cells clear, the strip resets to a bare pair of brackets, and its tag becomes `guess`: *empty, mutable*.

**S2.5: Reading into a borrowed string**
- `io::stdin()` returns a handle to the terminal's standard input; on it we call `read_line`, which takes what the player types and **appends** it to the string we pass in. Appends, not overwrites.
  ```rust
  io::stdin()
      .read_line(&mut guess)
  ```
- `&guess` is a **reference**: it lets `read_line` reach our string without copying it.
- References are immutable by default, like variables; `read_line` has to change the string, so it takes `&mut guess`.

*Voiceover (recorded, F08, 40.56 s; cues s1 17.76 · s2 30.00):*
> Now the reading. I-O colon colon standard in returns a handle to the terminal's standard input. On that handle we call read line. It takes whatever the player types and appends it to the string we pass in. Appends, not overwrites. {s1} We pass ampersand guess: a reference. A reference lets read line reach our string without copying it. References are one of Rust's biggest ideas, with a lot more to them than this. {s2} For now, one rule: like variables, references are immutable by default. read line has to change the string, so we write ampersand mut guess.

*Animation, slide S2-5 · Reading into a borrowed string*
- On "reading." (0.56 s) the two lines set in the Rust code card (recurring 1) on the left. On "I-O" (1.68 s) `io::stdin()` lights blue; on "handle" (5.04 s) on the right a keyboard outline (*illustration*) and a pipe from it into a blue box `stdin()`.
- **Standard input as a stream (`waves`).** On "input." (6.80 s) a band of typed characters runs along the pipe, and the band ripples with the `waves` effect from 6.80 s until "read" (9.36 s), when it reaches a second blue box, `read_line`, and settles.
- On "appends" (12.76 s) the string strip `guess` (recurring 5) sits after `read_line`, and the arriving cells join its right-hand end; on "Appends," (15.12 s) a small gold arrow marks the end, *appended at the end*; on "overwrites." (16.40 s) a dashed ghost of an eraser over the strip is struck through.
- **The device: an arrow that reaches the string instead of copying it.** s1 (17.76 s): on "ampersand" (18.40 s) the `&` in `&mut guess` rings; on "reference." (20.16 s) an arrow draws from `read_line` straight to the strip itself. On "copying" (24.16 s) a dashed duplicate of the strip starts to peel away and is struck through: *a reference: no copy*.
- s2 (30.00 s): on "rule:" (30.96 s) two lines set in under the card, `read_line(&guess)` and `read_line(&mut guess)`. On "immutable" (33.84 s) the first line's arrow redraws grey with a closed tip; on "change" (36.72 s) it fails to mark the strip, red ✗ *read-only*. On "mut" (39.44 s) the second line's arrow draws violet with an open pen-nib tip that touches the strip, green ✓ *may change it*.

**S2.6: Your turn: what does guess hold?** *(pause beat)*
- Question: `guess` already holds `"hi\n"`. The player types `5` and presses Enter. What does `guess` hold afterwards?
- Answer: `"hi\n5\n"`. `read_line` appends; it never clears the string first, and the Enter key comes along as a newline. (Checked: 2 bytes read; guess is `"hi\n5\n"`.)

*Voiceover (recorded, F09, 29.17 s; cues s1 14.37; pause 10.37–14.37):*
> Quick check. Suppose guess already holds h i and a newline. The player types five and presses Enter. What does guess hold afterwards? `<gap 4>` {s1} h i, newline, five, newline. read line appends; it never clears the string first. And the Enter key comes along as a newline character. Hold on to that newline. It causes trouble later.

*Animation, slide S2-6 · Your turn: what does guess hold?*
- On "Quick" (0.00 s) a gold question card sets in. On "holds" (2.64 s) the string strip (recurring 5) `guess` sets inside it, its cells appearing as said: "h" (3.20 s) `h`, "i" (3.60 s) `i`, "newline." (4.40 s) a rose `\n`.
- On "five" (6.32 s) a gold key cap `5` sets beside the strip, and on "Enter." (7.52 s) a key cap `Enter` (*what is typed*). On "afterwards?" (9.60 s) the question sets under them: *What does guess hold now?*
- Pause, 10.37–14.37 s: the countdown ring (recurring 4) empties in the top-right corner. Nothing else moves.
- **The device: new cells at the end, nothing cleared.** s1 (14.37 s): the old cells pulse once in place as they are read, "h" (14.37 s), "i," (14.77 s), "newline," (15.65 s); on "five," (16.53 s) the `5` key cap drops into a new gold cell at the right-hand end; on "newline." (17.21 s) the `Enter` key cap turns into a rose `\n` cell after it. The strip now reads `"hi\n5\n"`, set in mono under it.
- On "never" (20.05 s) the struck eraser ghost from S2-5 (callback) flickers over the old cells and is gone. On "Hold" (25.65 s) the last `\n` cell takes an amber outline that stays; on "trouble" (27.89 s) a small dim note: *checked: 2 bytes read; guess is "hi\n5\n"*.

---

## S3. When reading fails (~2.4 min) *[pp. 35–36]*

**S3.1: Result: Ok or Err**
- `read_line` also returns a value, of type `Result`.
- `Result` is an **enum**: a type whose value is exactly one of a fixed set of **variants**. It has two:
  - `Ok`: it worked, carrying the value produced (for `read_line`, the number of bytes read: `Ok(2)`);
  - `Err`: it failed, carrying why (for `read_line`, an error from the operating system: `Err(e)`).

*Voiceover (recorded, F10, 29.68 s; cues s1 5.92):*
> read line does one more thing: it returns a value, of a type called Result. {s1} Result is an enum, short for enumeration: a type whose value is exactly one of a fixed set of variants. Result has two. Ok means it worked, and carries the value produced; for read line, that's the number of bytes read. Err means it failed, and carries information about why. For read line, a failure would come from the operating system.

*Animation, slide S3-1 · Result: Ok or Err*
- On "returns" (2.48 s) `.read_line(&mut guess)` sets large, and an arrow draws from its end; on "Result." (4.72 s) teal `Result` sets at the arrow's tip.
- s1 (5.92 s): on "enum," (6.96 s) a teal banner across the bottom: *an enum: a value that is exactly one of a fixed set of variants*.
- **The device: a two-faced stall sign that shows one face at a time.** On "two." (14.56 s) a flat sign hangs from `Result` on two rings (*illustration*), one face green and one rose, edge-on. On "Ok" (15.60 s) it turns to show its green face, `Ok(2)`, *it worked*; on "bytes" (21.04 s) a caption on it, *carries the value: here, the number of bytes read*.
- On "Err" (22.32 s) the sign turns over to show its rose face, `Err(e)`, *it failed*; on "operating" (28.52 s) the caption *carries why: for read_line, an error from the operating system*. The sign never shows both faces at once.

**S3.2: expect**
- `expect` is a method on `Result`. On `Ok` it hands you the value inside; on `Err` it crashes the program with the message you gave it. Crude, but honest for a first program.
  ```rust
  io::stdin()
      .read_line(&mut guess)
      .expect("Failed to read line");
  ```
- Those three lines are one statement; breaking a chain of method calls at each dot just makes it easier to read:
  ```rust
  io::stdin().read_line(&mut guess).expect("Failed to read line");
  ```

*Voiceover (recorded, F11, 28.72 s; cues s1 19.28):*
> Values of type Result have methods, and expect is one of them. If the Result is Ok, expect hands you the value inside. If it's Err, expect crashes the program and prints the message you gave it. Crashing on failure is crude, but for a first program it's honest. {s1} By the way, those three lines are one statement. You could write it all on one line; breaking a chain of method calls at each dot just makes it easier to read.

*Animation, slide S3-2 · expect*
- On "expect" (3.28 s) the three lines set in the Rust code card (recurring 1), `.expect` underlined gold; below it, a blue gate labelled `expect`.
- **The device: one gate, two ways out.** On "Ok," (6.08 s) a green `Ok(2)` pill slides into the gate; on "hands" (7.68 s) it comes out the far side as a bare gold `2`, its `Ok( )` shell left behind: *you get the value*.
- **The fault beat (`invert`).** On "Err," (10.00 s) a rose `Err(e)` pill slides into the gate; on "crashes" (11.28 s) the whole frame inverts for about 0.6 s (11.28–11.90 s) and snaps back; on "prints" (12.56 s) a red line prints beyond the gate, *the program stops:* `Failed to read line: …`. On "crude," (15.68 s) a dim caption, *crude, but honest*.
- s1 (19.28 s): on "three" (20.48 s) the three code lines glow as one; on "one" (23.60 s) they slide together into a single line, `io::stdin().read_line(&mut guess).expect("Failed to read line");`; on "dot" (26.56 s) small ticks mark the two dots where it was split, captioned *one statement, split at each dot to read it*.

**S3.3: Leave it off, and Rust warns**
- Call `read_line` and ignore its `Result`, and the program still compiles, with a warning (trimmed):
  ```text
  warning: unused `Result` that must be used
    --> src/main.rs:10:5
     |
  10 |     io::stdin().read_line(&mut guess);
     |     ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
     = note: this `Result` may be an `Err` variant, which should be handled
  help: use `let _ = ...` to ignore the resulting value
  ```
- `let _ = …` silences it, but silencing isn't handling; the real answer is code that deals with the error. For now, `expect`: if reading fails, stop.

*Voiceover (recorded, F12, 30.08 s; cues s1 17.52):*
> What if you call read line and ignore its Result? The program still compiles, but Rust warns you: an unused Result, which must be used. It may be an Err, which should be handled. It even shows a way to silence it: let underscore equals. {s1} But silencing isn't handling. The real answer is code that deals with the error, and recovering gracefully comes later. For now, expect is the choice: if reading fails, stop.

*Animation, slide S3-3 · Leave it off, and Rust warns*
- On "ignore" (2.08 s) the line `io::stdin().read_line(&mut guess);` sits alone in the Rust code card (recurring 1). On "Result?" (2.88 s) a small teal parcel marked `Result` pops out of the end of the call and drops to the ground beside it, unopened (*illustration*).
- On "warns" (6.20 s) the compiler message card (recurring 3) sets in, titled *cargo build · trimmed*, with the gold `warning` header; on "unused" (7.36 s) the gold carets draw left to right under the call, all 33 of them; on "Err," (11.04 s) the `= note` line lights; on "silence" (14.36 s) the `help:` line lights blue.
- **The device: a cover thrown over the parcel against the parcel opened.** s1 (17.52 s): on "silencing" (17.68 s) a dim card *silence it* with `let _ = …`, and a grey cloth drops over the parcel: still unopened, red ✗ *the error is ignored*. On "handling." (18.88 s) the cloth stays and the card dims.
- On "error," (22.24 s) a green card *handle it* sets beside it; on "expect" (26.40 s) `.expect("…")` writes into it and the parcel's lid opens, green ✓ *for now: stop*. Nothing moves after "stop." (29.44 s).

**S3.4: Placeholders**
- `println!` ends in `!` because it is a macro, not a function. Curly brackets are a placeholder: a variable's name inside prints its value.
  ```rust
  println!("You guessed: {guess}");
  ```
- For anything more than a name, leave the brackets empty and list the expressions after the string, in order:
  ```rust
  let x = 5;
  let y = 10;
  println!("x = {x} and y + 2 = {}", y + 2);
  ```
  ```console
  x = 5 and y + 2 = 12
  ```

*Voiceover (recorded, F13, 26.64 s; cues s1 12.64):*
> Last line: print-line, with an exclamation mark because it's a macro, not a function. The curly brackets are a placeholder. Put a variable's name inside, and its value is printed there. {s1} For anything more than a name, leave the brackets empty and list the expressions after the string, in order. With x five and y ten, this prints: x equals five, and y plus two equals twelve.

*Animation, slide S3-4 · Placeholders*
- On "print-line," (1.28 s) `println!("You guessed: {guess}");` sets large in the Rust code card (recurring 1); on "exclamation" (2.56 s) the `!` glows blue, captioned *a macro, not a function*. On "placeholder." (7.52 s) `{guess}` rings gold; on "name" (9.60 s) a dim caption *a name inside { } prints its value*.
- **The device: a price board with blank slots, one filled by name, one by queue order.** s1 (12.64 s): on "anything" (13.00 s) the three-line example sets in below, and the format string is lifted onto a small chalk price board (*illustration*) with two slots: `{x}`, labelled *x*, and `{}`, blank. On "empty" (15.20 s) the blank slot outlines dashed; on "expressions" (16.32 s) `y + 2` lifts off the end of the line as a card and queues beside the board.
- On "x" (19.52 s) a gold `5` sets beside `let x = 5;`, and on "y" (20.48 s) a gold `10` beside `let y = 10;`. On "prints:" (21.76 s) the terminal card (recurring 2), titled *output*, opens under the board. On "x" (22.72 s) the `5` slides into the slot labelled *x*; on "y" (24.40 s) the queued card `y + 2` turns into `12`, and on "twelve." (25.92 s) it drops into the blank slot. The output line prints: `x = 5 and y + 2 = 12`.

**S3.5: Your turn: where does the blank line come from?** *(pause beat)*
- A run: type 6, and the output ends with a blank line:
  ```console
  $ cargo run
  Guess the number!
  Please input your guess.
  6
  You guessed: 6

  $
  ```
- Question: where did the blank line come from?
- Answer: from the guess itself. The string holds `"6\n"`, the 6 and the newline from Enter, and `println!` adds a newline of its own: two newlines, one blank line. Harmless here, but that newline has to be removed before the text can become a number.

*Voiceover (recorded, F14, 27.95 s; cues s1 11.15; pause 7.16–11.16):*
> Run it. Type six. You guessed: six. And then a blank line. Where did that come from? `<gap 4>` {s1} From the guess itself. The string holds six and the newline from the Enter key, and print-line adds a newline of its own. Two newlines, one blank line. It's harmless here, but that same newline has to be trimmed off before this text can become a number.

*Animation, slide S3-5 · Your turn: where does the blank line come from?*
- On "Run" (0.00 s) the terminal card (recurring 2) sets in on the left with `$ cargo run`, `Guess the number!`, `Please input your guess.`; on "six." (1.36 s) the gold `6`; on "guessed:" (2.48 s) `You guessed: 6`. On "blank" (4.64 s) the empty row under it takes a soft gold fill and a gold `?`, and the `$` prompt sets below it. On "Where" (5.84 s) the question sets on the right: *Where does the blank line come from?*
- Pause, 7.16–11.16 s: the countdown ring (recurring 4) empties in the top-right corner. Nothing else moves.
- **The device: the newline that is there but hard to see (`contrast`).** s1 (11.15 s): on "guess" (11.55 s) the string strip (recurring 5) `guess` sets in under the question with two cells: a gold `6`, and a `\n` cell drawn barely lighter than the ground. On "newline" (14.99 s) the `contrast` effect on the strip rises until the `\n` cell stands out rose (14.99–16.19 s).
- On "print-line" (16.87 s) a second rose `\n` cell drops in after it, labelled *println! adds its own*. On "Two" (19.42 s) two thin arrows run from the two `\n` cells to the terminal: the first to the end of `You guessed: 6`, the second to the gold blank row; caption *two newlines, one blank line*.
- On "trimmed" (25.15 s) a small amber bracket closes round the first `\n` cell, *has to go before this text can be a number*. Nothing moves after "number." (27.15 s).

---

## S4. A crate for randomness (~3.6 min) *[pp. 36–39]*

**S4.1: Borrowing code: crates**
- The standard library has no random numbers, so we borrow code.
- A bundle of Rust source code is a **crate**. Ours, `guessing_game`, is a **binary crate**: it builds into a program you run.
- What we want is a **library crate**: code for other programs, which can't run on its own. The widely used one for randomness is `rand`. Crates are published on **crates.io**, the registry, and Cargo fetches them.

*Voiceover (recorded, F15, 30.16 s; cues s1 15.68 · s2 25.84):*
> The game needs a secret number, and the standard library doesn't generate random numbers. So we borrow code. In Rust, a bundle of source code is called a crate. Ours is a binary crate: it builds into a program you can run. {s1} What we want is a library crate: code meant to be used by other programs, which can't run on its own. The widely used one for randomness is called rand. {s2} Crates are published on crates dot I-O, and Cargo fetches them for you.

*Animation, slide S4-1 · Borrowing code: crates*
- On "standard" (2.32 s) a dim caption across the top: *no random numbers in the standard library*.
- On "crate." (10.40 s) a slatted wooden crate sets on the stall's counter (*illustration*), a few `.rs` file corners showing over its rim; on "binary" (12.08 s) it is stencilled `guessing_game` and takes a blue tag, *binary crate*; on "run." (14.88 s) a small ▶ appears on its side, *builds into a program you run*.
- **The device: stock you make against stock you buy in.** s1 (15.68 s): on "library" (16.88 s) a second crate sets beside it, gold tag *library crate*; on "can't" (20.80 s) a ▶ on its side is struck through, *for other programs; can't run alone*; on "rand." (24.88 s) its stencil writes in: `rand`.
- **The registry as a wall of crates (`pattern`).** s2 (25.84 s): on "published" (26.44 s) the background behind the stall fills with one crate drawn small and tiled edge to edge by the `pattern` effect (26.44–29.76 s), as far as the frame reaches, labelled `crates.io · the registry`. On "fetches" (28.96 s) the `rand` crate is outlined in that wall, and a slate arrow runs from it to the counter: *Cargo fetches it*. The tiling fades back to a flat slate wall by "you." (29.76 s).

**S4.2: One line in Cargo.toml**
- Add one line under `[dependencies]`:
  ```toml
  [dependencies]
  rand = "0.8.5"
  ```
- That number is a range, not an exact version. Cargo follows semantic versioning: `"0.8.5"` is shorthand for `^0.8.5`, at least 0.8.5 and below 0.9.0.
- For versions that start with 0, the middle number signals breaking changes. Anything inside the range promises to work with code written for 0.8.5.

*Voiceover (recorded, F16, 33.28 s; cues s1 8.88 · s2 22.72):*
> To use rand, add one line to Cargo dot toml, under dependencies: rand equals zero point eight point five. {s1} That number is a range, not an exact version. Cargo follows semantic versioning, and zero point eight point five is shorthand for any version at least zero point eight point five, but below zero point nine. {s2} For versions that start with zero, the middle number is the one that signals breaking changes. Anything inside the range promises to work with code written for zero point eight point five.

*Animation, slide S4-2 · One line in Cargo.toml*
- On "one" (1.68 s) the `Cargo.toml` card sets in on the left, drawn as a paper order slip pinned to the stall's post (*illustration*); on "dependencies:" (4.48 s) `[dependencies]` writes in; on "rand" (5.36 s) `rand = "0.8.5"` writes under it, and a gold band lies under the line on "five." (7.96 s).
- **The device: the requirement stretched into a band on a version ruler.** s1 (8.88 s): on "range," (9.76 s) the quoted version lifts off the slip and stretches into a band along a slate ruler with two ticks, `0.8.5` and `0.9.0`. On "semantic" (13.32 s) `^0.8.5` sets at the right, captioned *shorthand for*. On "least" (18.32 s) the band's left end at `0.8.5` closes with a solid stop; on "below" (20.80 s) its right end stops just short of `0.9.0`, open; caption *at least 0.8.5, below 0.9.0*.
- s2 (22.72 s): on "zero," (23.92 s) the three numbers of `0.8.5` part into columns, `0` · `8` · `5`; on "middle" (24.80 s) the `8` column lifts and takes a rose underline, captioned in gold *for 0.x versions, the middle number marks breaking changes*. On "Anything" (28.28 s) the band fills green: *inside the range: works with code written for 0.8.5*.

**S4.3: Your turn: which version may Cargo pick?** *(pause beat)*
- Question: with `rand = "0.8.5"`, and three versions of rand that exist today, `0.8.8`, `0.9.0` and `0.10.4`, which may Cargo pick?
- Answer: only 0.8.8. 0.9 and 0.10 are outside the range; they are allowed to change things in ways that break your code.

*Voiceover (recorded, F17, 27.14 s; cues s1 16.82; pause 12.83–16.82):*
> Your turn. Three versions of rand exist: zero point eight point eight, zero point nine point zero, and zero point ten point four. With this line, which may Cargo pick? `<gap 4>` {s1} Only zero point eight point eight. Zero point nine and zero point ten are outside the range. They're allowed to change things in ways that break your code.

*Animation, slide S4-3 · Your turn: which version may Cargo pick?*
- On "turn." (0.40 s) a gold question card with `rand = "0.8.5"` sets in. On "Three" (1.20 s) a supplier's hand cart rolls in under it with three crates (*illustration*), stencilled as said: "zero" (3.68 s) `0.8.8`, "zero" (5.72 s) `0.9.0`, "zero" (8.04 s) `0.10.4`. On "pick?" (12.32 s) the question sets on the card: *Which version may Cargo pick?*
- Pause, 12.83–16.82 s: the countdown ring (recurring 4) empties in the top-right corner. Nothing else moves.
- **The device: one crate lifted off the cart onto the band.** s1 (16.82 s): on "Only" (16.82 s) S4-2's version ruler (callback) draws faint under the cart, its band from `0.8.5` to just short of `0.9.0`; on "eight." (18.66 s) the `0.8.8` crate lifts off the cart and sets down on the band, green ✓.
- On "Zero" (19.54 s) the `0.9.0` crate takes a red ✗, and on "ten" (21.46 s) the `0.10.4` crate; on "outside" (22.34 s) both stay on the cart beyond the band's open end. On "break" (25.86 s) a green card: *only 0.8.8: the others may change in ways that break your code*.

**S4.4: cargo build: fetch, lock, compile**
- Build without changing any code. Cargo updates its copy of the registry, works out which versions to use, downloads them and compiles everything (trimmed; versions vary, yours will differ):
  ```console
  $ cargo build
       Locking 14 packages to latest Rust 1.98.1 compatible versions
        Adding rand v0.8.8 (available: v0.10.4)
     Compiling libc v0.2.191
     Compiling getrandom v0.2.17
     Compiling rand_core v0.6.4
     …
     Compiling rand v0.8.8
     Compiling guessing_game v0.1.0 (…)
      Finished `dev` profile [unoptimized + debuginfo]
  ```
- It chose 0.8.8, the newest release inside the range, not the 0.8.5 typed; it mentions 0.10.4 exists and stays out of it.
- It compiled more than rand: rand depends on other crates, like getrandom and libc, and Cargo fetches and builds those too.

*Voiceover (recorded, F18, 32.88 s; cues s1 10.56 · s2 23.84):*
> Now build, without changing any code. Cargo updates its copy of the registry, works out which versions to use, downloads them, and compiles everything. {s1} Notice which rand it chose: zero point eight point eight, the newest release inside the range, not the zero point eight point five we typed. It even mentions that zero point ten exists, and stays out of it. {s2} And it compiled more than rand. rand depends on other crates, like get-random and lib-C, and Cargo fetches and builds those too.

*Animation, slide S4-4 · cargo build: fetch, lock, compile*
- On "build," (0.32 s) the terminal card (recurring 2) opens, titled *trimmed · versions vary*, with `$ cargo build`. The rows arrive as Cargo's steps are said: on "works" (5.68 s) the blue `Locking` row; on "use," (7.04 s) the blue `Adding` row; on "downloads" (7.88 s) the green `Compiling` rows begin to run down; on "everything." (9.44 s) the green `Finished` row.
- **The newest stock in range (`shine`).** s1 (10.56 s): on "chose:" (11.80 s) the `Adding rand v0.8.8 (available: v0.10.4)` row takes a soft gold fill; on "newest" (14.72 s) a `shine` sweeps across `v0.8.8` once (14.72–16.00 s); caption *the newest release in range, not 0.8.5*. On "mentions" (20.36 s) `(available: v0.10.4)` underlines dim; on "stays" (22.56 s) a small slate fence mark sets after it, *outside the range*.
- **The device: one crate ordered, its own crates delivered with it.** s2 (23.84 s): on "more" (24.64 s) S4-1's `rand` crate (callback) sets at the right of the terminal. On "depends" (26.68 s) its lid lifts, and on "crates," (27.36 s) three smaller crates step out of it, stencilled `rand_core`, then on "get-random" (28.32 s) `getrandom`, then on "lib-C," (29.28 s) `libc`; a thin line runs from each to its `Compiling` row.
- On "builds" (31.60 s) a violet bracket spans those three rows, captioned *rand's own dependencies, fetched and built too*. Nothing moves after "too." (32.48 s).

**S4.5: Build again**
- Build again straight away: almost no output, just `Finished`. Nothing changed, nothing to do.
  ```console
  $ cargo build
      Finished `dev` profile [unoptimized + debuginfo]
  ```
- Edit `src/main.rs` and build: only our own crate recompiles; Cargo reuses what it already built.
  ```console
  $ cargo build
     Compiling guessing_game v0.1.0 (…)
      Finished `dev` profile [unoptimized + debuginfo]
  ```

*Voiceover (recorded, F19, 18.24 s; cues s1 7.92):*
> Build again straight away, and there's almost no output: just Finished. Nothing changed, so there's nothing to do. {s1} Make a small edit to main dot R-S and build, and only our own crate recompiles. The dependencies haven't changed, so Cargo reuses what it already built.

*Animation, slide S4-5 · Build again*
- On "Build" (0.00 s) the terminal card (recurring 2) opens with `$ cargo build`; on "Finished." (4.00 s) the single green `Finished` row.
- **The device: a stocktake sheet with every crate already ticked.** On "Nothing" (4.96 s) a stall's stocktake sheet sets in on the right (*illustration*), one row per crate built a moment ago, `libc`, `getrandom`, `rand_core`, `…`, `rand`, `guessing_game`, each with a green tick; caption *nothing changed: nothing to do*.
- s1 (7.92 s): on "edit" (8.64 s) a small pencil mark appears on `main.rs` (beside the sheet), and the tick beside `guessing_game` rubs out. On "build," (10.56 s) a second terminal card sets in under the first, titled *after editing main.rs*, with `$ cargo build`; on "recompiles." (12.64 s) its `Compiling guessing_game v0.1.0 (…)` row prints and the tick beside `guessing_game` is redrawn, then `Finished`.
- On "reuses" (16.40 s) the other ticks pulse once without redrawing; caption in green *only what changed is rebuilt*.

**S4.6: Cargo.lock**
- The first build wrote a new file, `Cargo.lock`: the exact version of every crate chosen.
  ```toml
  [[package]]
  name = "rand"
  version = "0.8.8"
  ```
  Cargo.toml is what you asked for (`^0.8.5`); Cargo.lock is what was chosen (0.8.8).
- From now on every build uses those versions, even if a newer 0.8 release comes out: a reproducible build. The lock file goes into version control with your code.
- `cargo update` ignores the lock, picks the newest releases that still fit Cargo.toml, and writes them back; it never leaves the range. To move to 0.10, edit Cargo.toml yourself.
  ```console
  $ cargo update
      Updating rand v0.8.8 -> v0.8.9
  ```
  (*sketch: if 0.8.9 existed*)

*Voiceover (recorded, F20, 36.40 s; cues s1 8.24 · s2 21.60):*
> The first build also wrote a new file, Cargo dot lock. It records the exact version of every crate that was chosen. {s1} From now on, every build uses those versions, even if a newer zero point eight release comes out next week. That's a reproducible build, and it's why the lock file usually goes into version control with your code. {s2} When you do want newer versions, cargo update ignores the lock, picks the newest releases that still fit Cargo dot toml, and writes them back. It never leaves the range. To move to zero point ten, you'd edit Cargo dot toml yourself.

*Animation, slide S4-6 · Cargo.lock*
- On "new" (1.68 s) the project tree from S1-1 (callback) sets in on the left, `Cargo.toml` tagged dim *what you asked for: ^0.8.5*; on "lock." (3.52 s) a new gold row `Cargo.lock` slides into it, tagged *what was chosen: 0.8.8*.
- **The device: the order slip and the delivery note.** On "records" (4.64 s) the lock excerpt sets in on the right as a supplier's delivery note on a clipboard (*illustration*): `[[package]]`, `name = "rand"`, `version = "0.8.8"`; on "exact" (5.20 s) `version = "0.8.8"` underlines.
- s1 (8.24 s): on "uses" (9.92 s) the note is pinned to the stall's post beside S4-2's order slip (callback); on "newer" (11.84 s) a grey ghost crate stencilled `0.8.9 ?` (*for example*) rolls up and stops at the pin: the note still says `0.8.8`. On "reproducible" (15.68 s) a green card, *every build uses these versions*; on "version" (19.44 s) its second line, *commit it with your code*.
- s2 (21.60 s): on "update" (23.84 s) the terminal card (recurring 2) sets in, titled *sketch: if 0.8.9 existed*: `$ cargo update`, `Updating rand v0.8.8 -> v0.8.9`. On "ignores" (24.32 s) the pin lifts from the note; on "back." (29.60 s) the note's version is rewritten `0.8.9` (*sketch*) and the pin goes back in.
- On "range." (31.44 s) S4-2's ruler (callback) draws faint under the note, `0.8.9` inside the band, *stays inside ^0.8.5*; on "edit" (34.36 s) a pencil touches the order slip: *to reach 0.10, edit Cargo.toml yourself*.

**S4.7: Why the range matters**
- A real example. With rand 0.8 this compiles:
  ```rust
  use rand::Rng;
  rand::thread_rng().gen_range(1..=100)
  ```
- Point Cargo.toml at `rand = "0.10"`, and the same lines no longer compile:
  ```text
  error[E0425]: cannot find function `thread_rng` in crate `rand`
  ```
- The newer release renamed things; the same idea in rand 0.10 is:
  ```rust
  use rand::RngExt;
  rand::rng().random_range(1..=100)
  ```
  Both compiled; neither is wrong. The range in Cargo.toml, and the lock file, keep you on the version your code was written for.

*Voiceover (recorded, F21, 36.24 s; cues s1 19.52):*
> Why be so careful? Here's a real example. The line we'll use to pick a secret number works with any zero point eight release. Point Cargo dot toml at zero point ten instead, and the same line no longer compiles: cannot find function thread R-N-G in crate rand. {s1} The newer release renamed things. The same idea is now rand colon colon R-N-G, then random range. Neither is wrong; they're different versions. The range in Cargo dot toml, and the lock file, keep you on the one your code was written for.

*Animation, slide S4-7 · Why the range matters*
- On "careful?" (0.72 s) two cards set side by side, a green one on the left headed `rand = "0.8.5"` and a red one on the right, empty. On "line" (3.88 s) `use rand::Rng;` and `rand::thread_rng().gen_range(1..=100)` set in the left card; on "works" (5.84 s) green ✓ *compiles*.
- **The device: names looked up on the crate's packing list.** On "Point" (8.64 s) the right card's header writes `rand = "0.10"`, and the same two lines copy across, dimmer. On "instead," (11.84 s) under each card a packing list slides out from under a crate lid (*illustration: part of the list*): under 0.8, `thread_rng`, `gen_range`, `Rng`; under 0.10, `rng`, `random_range`, `RngExt`. On "compiles:" (14.16 s) a thin red line runs from `thread_rng` in the right card down the 0.10 list, finding no match; `thread_rng` takes a red underline.
- On "cannot" (15.52 s) the compiler message card (recurring 3) sets under the right card: ``error[E0425]: cannot find function `thread_rng` in crate `rand` ``.
- s1 (19.52 s): on "renamed" (20.56 s) `rng` and `random_range` glow in the 0.10 list. On "rand" (23.36 s) a teal card sets across the bottom, *the same idea in rand 0.10*, its lines building as said: `use rand::RngExt;` then `rand::rng()` on "R-N-G," (24.72 s), then `.random_range(1..=100)` on "random" (26.32 s). On "Neither" (27.76 s) both top cards take a small ✓, captioned *both compiled; neither is wrong*. On "lock" (32.80 s) S4-6's delivery note (callback) pins to the left card.

---

## S5. Outro (~0.4 min)

**S5.1: The game can listen**
- So far: a project made by Cargo; a mutable `String`; a line read into it through `&mut`; a `Result` that hands back a value or stops the program; one line in Cargo.toml, and a lock file that keeps it steady.
- Still needed: a secret to hide, a way to compare, a reason to ask again. The ingredients are in place.

*Voiceover (recorded, F22, 25.44 s; cues s1 16.08):*
> So far: a project made by Cargo, a mutable string, a line read into it through a mutable reference, and a Result that either hands back a value or stops the program. Plus one line in Cargo dot toml, and a lock file that keeps it steady. {s1} The game can listen. It still needs a secret to hide, a way to compare, and a reason to ask again. The ingredients are all in place.

*Animation, slide S5-1 · The game can listen*
- On "far:" (0.32 s) the first program sets small in the Rust code card (recurring 1) on the left, and an empty stock list on a clipboard on the right (*illustration*).
- **The device: the stall's stock list, five lines ticked and three left blank.** Each line is written and ticked as said, and the matching line of code or picture lights: on "Cargo," (2.16 s) *a project, made by Cargo*, with a thumbnail of S1-1's tree (callback); on "mutable" (3.20 s) *a mutable String*, `let mut guess` lighting; on "reference," (6.32 s) *read_line through &mut*, `&mut guess` lighting; on "Result" (7.44 s) *a Result, handled by expect*, `.expect(…)` lighting; on "toml," (13.12 s) *rand in Cargo.toml*, with S4-2's order slip (callback), and on "lock" (13.92 s) *pinned by Cargo.lock*, with S4-6's delivery note (callback).
- s1 (16.08 s): on "listen." (16.80 s) S0-1's four job pills (callback) set under the list with *read* filled. Three open lines follow, unticked, as said: on "secret" (18.56 s) *a secret to hide*, with S0-1's blank price tag (callback); on "compare," (20.16 s) *a way to compare*; on "again." (22.32 s) *a reason to ask again*.
- On "ingredients" (23.28 s) S4-1's `rand` crate (callback) slides onto the counter beside the open lines. Nothing moves after "place." (24.84 s).

---

## Appendix A: Facts and corrections

**Tool versions.** Every command, program, warning and error on screen is the old deck's, captured with rustc and cargo 1.98.1 (2026-09-01), edition 2024, against rand 0.8 from the local cache (`--offline`, nothing downloaded), as the old outline records. Build logs are trimmed and marked "…"; nothing was re-run for this outline.

**Corrections from the old outline's "Checked against today's tools" that bear on this video's screen:**
1. **The lock file pins the newest compatible version, not the one typed** (item 1). Cargo reports `Adding rand v0.8.8 (available: v0.10.4)` (S4.4), and Cargo.lock holds `version = "0.8.8"` (S4.6). The source's "your project will remain at 0.8.5" holds only if 0.8.5 was the newest 0.8 release on the day of the first build; the screen says *the newest release in range, not 0.8.5*.
2. **Why the pin matters** (item 2). With `rand = "0.10"`, `rand::thread_rng().gen_range(1..=100)` fails with `error[E0425]: cannot find function 'thread_rng' in crate 'rand'`; rand 0.10 spells it `rand::rng().random_range(1..=100)` with `use rand::RngExt;`. Both were compiled from the cached crate (S4.7).
3. **Today's compiler text** (item 3). `Locking 14 packages to latest Rust 1.98.1 compatible versions` (S4.4; see Appendix D). The unused-`Result` note's full form, ``= note: `#[warn(unused_must_use)]` (part of `#[warn(unused)]`) on by default``, is not shown: the old deck's trimmed warning (S3.3) stops at the `Err` variant note and the `help:` line.
4. **The blank line after "You guessed"** (item 4). `read_line` keeps the newline, so `println!("You guessed: {guess}")` prints a blank line after the guess; the source's output omits it. It is the S3.5 pause beat.
5. **`read_line` appends** (item 5). A string holding `"hi\n"` becomes `"hi\n5\n"`; the `Ok` value is the number of bytes read, 2 for `5⏎` (S2.6, and `Ok(2)` in S3.1 and S3.2).
6. **"The Rust team provides rand"** (item 8). rand is maintained by its own project, rust-random; the recorded voice calls it "the widely used one for randomness" (F15) and the screen says nothing about who maintains it.

**Real outputs used on screen (rustc/cargo 1.98.1):**

| Slide | Input | Output (as shown) |
|---|---|---|
| S1.1 | `cargo run` (new project) | `Compiling guessing_game v0.1.0 (…)`, ``Finished `dev` profile [unoptimized + debuginfo] target(s)``, ``Running `target/debug/guessing_game` ``, `Hello, world!` |
| S2.1, S3.5 | `cargo run`, typing `6` | `Guess the number!`, `Please input your guess.`, `6`, `You guessed: 6`, then a blank line |
| S2.3 | `apples = 6;` | ``error[E0384]: cannot assign twice to immutable variable `apples` `` / `help: consider making this binding mutable` (trimmed) |
| S2.6 | `"hi\n"` then typing `5` | 2 bytes; `"hi\n5\n"` |
| S3.3 | `read_line` with its `Result` ignored | ``warning: unused `Result` that must be used`` … ``help: use `let _ = ...` to ignore the resulting value`` (trimmed) |
| S3.4 | `println!("x = {x} and y + 2 = {}", y + 2);` | `x = 5 and y + 2 = 12` |
| S4.4 | `cargo build` with `rand = "0.8.5"` | `Locking 14 packages …`, `Adding rand v0.8.8 (available: v0.10.4)`, `Compiling libc v0.2.191`, `getrandom v0.2.17`, `rand_core v0.6.4`, …, `rand v0.8.8`, `guessing_game v0.1.0 (…)`, `Finished …` (trimmed) |
| S4.5 | `cargo build` again; after editing main.rs | `Finished …`; `Compiling guessing_game v0.1.0 (…)`, `Finished …` |
| S4.6 | Cargo.lock | `[[package]]` / `name = "rand"` / `version = "0.8.8"` |
| S4.7 | `thread_rng` against rand 0.10 | ``error[E0425]: cannot find function `thread_rng` in crate `rand` `` |

**Not real output, and labelled so:** the cold-open game (*one run, sketched*: 50, 25, …, 37); the program silhouette (*sketch*); `Updating rand v0.8.8 -> v0.8.9` (*sketch: if 0.8.9 existed*); the example cells `h é 日 !` and the example strings `"hi"` and `"76"` in S2.4 (*for example*); the ghost `0.8.9 ?` crate (*for example*); the packing lists in S4.7 (*illustration: part of the list*), which name only items the old deck showed.

**Illustrations, not from the source.** Each is labelled where it could be mistaken for data: the price tag (S0-1, S5-1); the awning and its tags (S0-2); the folder dropping out of the command (S1-1); the shelf-edge labels (S2-1); the lamp and counter (S2-2); the ink card, seal and chalk slates (S2-3); the hook on the `String` box (S2-4); the keyboard and pipe (S2-5); the key caps (S2-6); the two-faced sign (S3-1); the `expect` gate (S3-2); the parcel and its cloth (S3-3); the chalk price board (S3-4); the crates, the registry wall and the cart (S4-1, S4-3, S4-4); the order slip, the ruler and the delivery note (S4-2, S4-3, S4-6); the stocktake sheet (S4-5); the packing lists (S4-7); the stock list (S5-1).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used. `tools/gen-narr.mjs` (`SPOKEN`) supplied U-T-F eight, standard in, thread R-N-G, S-T-D, I-O, print-line, S-R-C, dot R-S, F-N, get-random, lib-C and R-N-G; the rest were written that way in the script (`narration/main/F*.txt`). Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| `cargo new guessing_game` | "cargo new guessing game" | F03 |
| `Cargo.toml`, `Cargo.lock` | "Cargo dot toml", "Cargo dot lock" | F03, F16, F20–F22 |
| `edition = "2024"` | "twenty twenty-four" | F03 |
| `src/main.rs` | "S-R-C slash main dot R-S" | F03 |
| `main.rs` | "main dot R-S" | F19 |
| `std::io` | "S-T-D colon colon I-O" | F05 |
| `std::io::stdin` | "S-T-D colon colon I-O colon colon standard in" | F05 |
| `io::stdin` | "I-O colon colon standard in" | F08 |
| `fn main` | "F-N main" | F05 |
| `let apples = 5` | "let apples equal five" | F06 |
| `mut` | "mut, short for mutable" | F06 |
| `String::new` | "String colon colon new" | F07 |
| UTF-8 | "U-T-F eight" | F07 |
| `read_line` | "read line" | F08–F12 |
| `&guess`, `&mut guess` | "ampersand guess", "ampersand mut guess" | F08 |
| `"hi\n"` | "h i and a newline" | F09 |
| `let _ =` | "let underscore equals" | F12 |
| `println!` | "print-line" | F13, F14 |
| crates.io | "crates dot I-O" | F15 |
| `"0.8.5"` | "zero point eight point five" | F16–F18 |
| `0.10.4` | "zero point ten point four" | F17 |
| `getrandom`, `libc` | "get-random", "lib-C" | F18 |
| `thread_rng` | "thread R-N-G" | F21 |
| `rand::rng` | "rand colon colon R-N-G" | F21 |
| `random_range` | "random range" | F21 |

## Appendix C: Build plan

A Remotion project in `products/a-number-to-guess/part1/video/`, from the Remotion kit, with the recorded audio instead of new TTS:
1. **Copy the kit** from `products/verified-rust/kit/remotion`: `package.json`, the Remotion config, `src/kit.tsx` (palette `C`, `secF` time keys, `useS`, `In`, `Card`, `Chip`, `Arrow`, `Num`, `Ring`), `src/chrome.tsx`, `src/lib.tsx`, `src/fx.tsx` (`Fx`, `Illus`), `src/Main.tsx` / `Root.tsx` / `index.ts`, `src/timeline.mjs`, and `tools/` (`frame.mjs`, `meta.mjs`, `stills.mjs`). The palette is the kit's `C` unchanged; the series roles in §0 map onto it (keywords `violet`, types `teal`, values and strings `gold`, functions and macros `blue`, errors `red`, success `green`, structure `slate`, market timber `orange`), plus one added constant for the terminal ground, #111318.
2. **A shared Rust kit, `src/rust.tsx`,** the same file in all ten Rust videos, replacing `verus.tsx`: the Rust highlighter (from `verus.tsx`'s `paintRust`, recoloured to the roles above: keywords violet, types teal, numbers and strings gold, macros and called functions blue, comments dim); `RustCard` (the code card, recurring 1, with highlighted spans and line labels); `TermCard` (recurring 2: title strip, `$` dim, typed input gold, Cargo status words green or blue, right-aligned as printed); and `RustcMsg` (recurring 3: header in red or gold, `-->` line, gutter, source line, carets drawn left to right in the header's colour, `= note` / `help:` lines). A `motifs.tsx` for this video adds `StringStrip` (recurring 5: cells, `\n` cells, the name tag, the empty state) and the market pieces (awning, tag, crate, cart, slip, note, sign).
3. **Audio.** Copy `deck/audio/F01.mp3 … F22.mp3` unchanged into `video/public/audio/`.
4. **Timing.** Build `video/src/timing.json` from the 22 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F22`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between the end of one voice and the start of the next (no end holds). Each animation step is keyed by a cue name (`'s2'`) or by a recorded time key (`'12.76s'`, the word's start as written in this outline); a helper `at('appends', 12.76)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks the outline's time.
5. **Pauses.** F09 has a 4.0 s gap at 10.371–14.368 s, F14 at 7.158–11.155 s, F17 at 12.826–16.823 s. The countdown ring runs exactly over each; every other element in those scenes is frozen for the gap's duration, and nothing else is drawn in the top-right corner while the ring is up.
6. **Heavy effects** (`@remotion/effects/<name>`, through `Fx` / `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), each gated to its window and layer:
   - `brightness` (S2-2, F05): on the `io` crate's layer only, from dim to full over 16.96–19.12 s, then held as plain DOM;
   - `waves` (S2-5, F08): on the pipe's band of characters only, 6.80–9.36 s, easing in and out over ~0.3 s;
   - `invert` (S3-2, F11): whole frame, 11.28–11.90 s, a hard cut in and out;
   - `contrast` (S3-5, F14): on the string strip only, rising over 14.99–16.19 s; after the window the `\n` cell is drawn rose in plain DOM;
   - `pattern` (S4-1, F15): on the background layer only, tiling one small crate, 26.44–29.76 s, then fading to a flat slate wall;
   - `shine` (S4-4, F18): on the `v0.8.8` span of the `Adding` row only, one sweep over 14.72–16.00 s.
   **Their parameters are unchecked;** read each `.d.ts` before building, and test each on a full-size still before building the scene round it. The `invert` beat must not fall inside a pause (it does not: F11 has none).
7. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, the top-right corner clear while the ring is up, no series line anywhere, code and output exactly as in Appendix A); then render to `out/a-line-and-a-crate.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 11:33.
8. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

**Build notes (Remotion storyboard, 2026-12-11): deviations from the plan above.**
- **Shared kit, not `rust.tsx`.** The series' shared `rustkit.tsx` (`RustCard`, `TerminalCard`, `CompilerMessage`) and `palette.ts` are used unchanged, so strings are the kit's soft gold #e8d48a, the terminal ground #101216, and the `$` prompt the kit's green. Cargo's blue status words (`Locking`, `Adding`, `Updating`) are drawn by a local `TermRow` in `motifs.tsx`, since the kit card colours only the green ones. `StringStrip` is `Strip` in `motifs.tsx`.
- **`waves` (F08).** `waves` generates stripes; it does not ripple existing pixels. It fills the pipe (masked to the pipe's shape) with blue wave stripes that flow from 6.80 s to 9.36 s; the typed characters (`6` and `\n`, the run that types 6) travel along the pipe in plain DOM and stop short of `read_line`.
- **`contrast` (F14).** `contrast` pushes values away from mid-grey, so a cell "barely lighter than the ground" would only get darker. The hidden `\n` cell is instead drawn faint (a mid-grey cell at low opacity, its glyph a few levels off the fill). In the window it comes up to full and the contrast (1 → 8) pulls the rose `\n` out of the grey; after the window the standard rose cell is drawn in DOM.
- **`brightness` (F05)**, **`invert` (F11, whole frame including a ground fill)**, **`pattern` (F15, one crate tile cropped and tiled over the wall, cross-fading to a flat slate wall)** and **`shine` (F18, over the `v0.8.8` span only, softened to core 0.6 / halo 0.3)** work as planned.
- **F21 ticks.** The outline puts a ✓ on both top cards on "Neither", but the right top card holds the 0.8 code that fails against 0.10. The ✓ goes on the left card and on the bottom *the same idea in rand 0.10* card instead, which are the two versions that compiled.
- **Typing.** "Types into" is a line entrance where the kit card cannot type a single line among hidden ones (F06); F05's `use std::io;` and F03's commands do type.
- **F01.** `Please input your guess.` sets in with the card, before the first guess, as the run prints it.
- **Small added captions**, each restating the narration: *a handle to standard input* (F08), *it even suggests the fix* (F06), *appended; nothing cleared* (F09), *next in line* and *queued* (F13), *edited* (F19), *the order slip* / *the delivery note* (F16, F20), *Cargo.lock keeps you here* (F21). Every scene also carries a headline (`H`) with its slide title.

## Appendix D: Decisions

- **Title.** *A Line and a Crate*, the old deck's title, kept: the recorded voice says it (F02). The old outline's alternative, *Read a Line*, is not used.
- **Recorded lines that break a rule, left as recorded:**
  - F01, "This video builds the first job, reading, and gathers the ingredients for the second": refers only to this video; fine.
  - F09, "It causes trouble later", and F14, "that same newline has to be trimmed off before this text can become a number": soft forward references to work this video does not do. The screen shows only the newline itself.
  - F12, "recovering gracefully comes later": a forward reference; the screen shows only *handle it: expect, for now*.
  - F21, "The line we'll use to pick a secret number": points to a later step that this video does not show; the screen shows the line only as the example that breaks across versions.
  - F08, "References are one of Rust's biggest ideas, with a lot more to them than this": vague, no pointer; fine.
  - No recorded line names a person, a book, a chapter or another video.
- **On screen versus the old reveal.js deck:**
  - No series line anywhere; the title card is the title and the four stops.
  - **`Locking` row (S4.4).** The old deck printed `Locking 14 packages to latest compatible versions`; the old outline's checked text is `Locking 14 packages to latest Rust 1.98.1 compatible versions`, and the remake uses that verbatim, so the row matches the real run.
  - The terminal of S2.1 is titled *one run · build lines omitted* (the old deck left the build lines out without saying so).
  - The old dim job labels (F04) become shelf-edge labels; the old two-card prelude (F05) becomes a lamp over a counter, with `brightness` on `io`; the old ✗/✓ pair (F06) becomes an ink card against a chalk slate; the old `::new` card (F07) becomes `new` hanging on the type; the old flow boxes (F08) gain the rippling stream and a reference arrow that does not copy.
  - The old Ok/Err cards (F10) become one two-faced sign; the old Ok/Err lanes (F11) become one gate with the `invert` crash; the old two cards (F12) become a parcel covered or opened; the old output panel (F13) becomes a price board with slots; the old highlighted blank row (F14) keeps its `?` and gains the hidden-newline strip with `contrast`.
  - The old crate cards (F15) become crates on a stall and a `pattern` wall; the old version line (F16) is kept as a ruler; the old pills (F17) become crates on a cart; the old bracket (F18) gains the crates stepping out of `rand` and the `shine`; the old two terminals (F19) gain a stocktake sheet; the old tree and excerpt (F20) become an order slip and a delivery note; the old two cards (F21) gain packing lists.
- **Colours.** The old deck drew types in #5fd3e0 and ink in #ebe7e0; the kit's teal #5ec4b6 and text #f3efe6 are used instead, so every Rust remake matches. **Strings** stay gold, the literal colour, because every old Rust deck in this series coloured string literals with the literal gold (`str || num` ⇒ gold in each `storyboard/frames.js`); the brief's "green-gold" was read as "as the old deck had them". If the series settles on a separate string colour, only `rust.tsx` changes.
- **Heavy effects.** All six were allotted to this video; each sits where its meaning is the slide's idea: `brightness` a name brought into scope, `waves` standard input as a stream, `invert` the crash, `contrast` the hard-to-see newline, `pattern` the registry's endless crates, `shine` the newest release in range.
- **The old outline's open decisions that touch this video:**
  - *Titles*: settled by the recording (*A Line and a Crate*).
  - *The rand 0.10 aside, shown twice across the two videos*: in this video it is the reason for the pin (S4.7) and is kept, since the voice is recorded; the other occurrence is not this video's to settle.
- **Device collisions avoided.** Crates appear only in S4 (and as callbacks in S5-1), where Rust's own word is "crate"; the market's crates are never lidded boxes on a shelf (an earlier signature device) but slatted stock crates, a cart and a wall. No envelope, shrink-wrap or post-office picture is used for the registry or the lock file.

## Appendix E: Coverage

| Frame | Slide | Old outline beat (`frames.js` `b`) | PDF pages |
|---|---|---|---|
| F01 | S0.1 | 1 (cold open) | 32 (and the finished game, 44–45) |
| F02 | S0.2 | 1 (title card) | — |
| F03 | S1.1 | 2 | 32–33 |
| F04 | S2.1 | 3 | 33 |
| F05 | S2.2 | 3 (`use`, prelude, `fn main`) | 33–34 |
| F06 | S2.3 | 3 (`let`, `mut`) | 34 |
| F07 | S2.4 | 3 (`String::new`) | 34 |
| F08 | S2.5 | 3 (`stdin`, `read_line`, `&mut`) | 34–35 |
| F09 | S2.6 | 3 (pause 1) | 34–35 (extended; Appendix A) |
| F10 | S3.1 | 4 (`Result`) | 35 |
| F11 | S3.2 | 4 (`expect`, method chains) | 35 |
| F12 | S3.3 | 4 (the warning) | 35–36 |
| F13 | S3.4 | 4 (placeholders) | 36 |
| F14 | S3.5 | 4 (first run; pause 2) | 36 (extended; Appendix A) |
| F15 | S4.1 | 5 (crates) | 36–37 |
| F16 | S4.2 | 5 (`rand = "0.8.5"`, semver) | 37 |
| F17 | S4.3 | 5 (pause 3) | 37 (extended; Appendix A) |
| F18 | S4.4 | 5 (`cargo build`) | 37–38 |
| F19 | S4.5 | 5 (rebuilds) | 38 |
| F20 | S4.6 | 5 (Cargo.lock, `cargo update`) | 38–39 |
| F21 | S4.7 | 5 (why the pin matters) | 39 (extended; Appendix A) |
| F22 | S5.1 | 6 (outro) | — |

Not used, as in the old deck: the source's pointers to later chapters (Cargo, ownership, error handling, generating the secret number in the next step), the `#[warn(unused_must_use)]` note line, and the example strings of its print glitch.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (the Rust code card, the terminal card, the compiler message card, the countdown ring, the string strip) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | the program's silhouette, a line tagged per idea; a price tag turned over on a win | — |
| S0-2 | a market awning unrolling; four tags dropping from its rail | — |
| S1-1 | the command dropping a folder onto disk; the camera stepping in with `cd` | — |
| S2-1 | shelf-edge labels clipped to each line's job | — |
| S2-2 | a name brought under the stall's lamp by `use` | `brightness` |
| S2-3 | a price in ink with a seal against a price in chalk | — |
| S2-4 | `new` hanging on a hook on the type, not on any string | — |
| S2-5 | standard input as a rippling stream; an arrow that reaches the string instead of copying it | `waves` |
| S2-6 | new cells joining the end of the strip, nothing cleared (pause ring) | — |
| S3-1 | a two-faced stall sign that shows one face at a time | — |
| S3-2 | one gate, two ways out; the frame inverting on the crash | `invert` |
| S3-3 | an unused `Result` parcel, covered by `let _ =`, opened by `expect` | — |
| S3-4 | a price board with slots, one filled by name, one by queue order | — |
| S3-5 | a newline that is there but hard to see, pushed into view (pause ring) | `contrast` |
| S4-1 | stock you make against stock you buy in; the registry as a wall of crates | `pattern` |
| S4-2 | an order slip's requirement stretched into a band on a version ruler; the middle digit lifted | — |
| S4-3 | one crate lifted off a supplier's cart onto the band (pause ring; callback S4-2) | — |
| S4-4 | the newest release catching the light; smaller crates stepping out of `rand` (callback S4-1) | `shine` |
| S4-5 | a stocktake sheet: an edit rubs out one tick, the build redraws only that one | — |
| S4-6 | the order slip and the supplier's delivery note pinned to the post (callback S4-2) | — |
| S4-7 | names looked up on a crate's packing list and not found (callback S4-6) | — |
| S5-1 | the stall's stock list, five lines ticked, three left blank (callbacks S0-1, S1-1, S4-1, S4-2, S4-6) | — |
