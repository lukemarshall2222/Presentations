# Too Big, Too Small
### Finishing a guessing game in Rust: a secret from the `rand` crate and its `Rng` trait, inclusive and exclusive ranges, `Ordering` and `match`, a type error that text and numbers can't be compared, shadowing with `trim` and `parse`, `loop` with `break` and `continue`, and what happens when the input runs out
*An explainer for the second half of "Programming a Guessing Game" in *The Rust Programming Language*, 3rd edition (Klabnik, Nichols and Krycho; `material/The-Rust-PL.pdf`, PDF pages 39–45: Generating a Random Number, Comparing the Guess to the Secret Number, Allowing Multiple Guesses with Looping, Quitting After a Correct Guess, Handling Invalid Input, Summary). Every program, run, error and panic on screen was run with rustc and cargo 1.98.1 (2026-09-01), edition 2024, against rand 0.8 from the local cache, as the old outline records (Appendix A).*

A rendered video (Remotion, 1920×1080) of 22 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 22 files `F01.mp3` … `F22.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no series line ("part 2 of 2", "A Number to Guess"), and nothing says "the book", "the chapter", "listing", "appendix", "last time" or a section name; page tags like *[pp. 40–41]* are production notes only. The one-guess program it starts from is shown in full in S0.1, with its real run. The recorded voice refers only to what is on screen; it never points to another video (Appendix D).
- **No people.** The recorded voice names none; "the player" is a role. Anything drawn is a tool, a fork, a meter, a pin block, a key, a sheet, a strip of felt, a stave or a diagram, never a figure.
- **Forward references are dropped** on screen. The voice's "Traits are a big topic of their own" (F04) points nowhere specific, and the screen shows nothing beyond this program.
- **Code, commands, terminal output, compiler messages and panics are exact.** Each is the one the old deck showed (from the real 1.98.1 runs) or a line quoted verbatim in the old outline's "Checked against today's tools" (Appendix A). Long messages are trimmed as the old deck trimmed them, the cut shown with "…", and the card says *trimmed*. Runs that depend on randomness or on what was typed are titled *one run*; the thread id in the panic line is tagged *varies from run to run*. Anything drawn that is not real output is labelled: the docs page (*sketch*), the end-of-input fix (*an extra, beyond the usual game*), and the workshop pictures (*illustration*) wherever they could be mistaken for data.
- **The voiceover is fixed.** Same 22 frames, same order, same words, same durations, same cue times; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (12.88 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "shadows" (15.68 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **Three pause beats** (S1.3, F05; S3.5, F15; S5.4, F21), found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring in the top-right corner; the question stays still, nothing else moves during the gap, and nothing else sits in the top-right corner while the ring is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S3-2 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: a secret set like a reference pitch, a trait's methods out of reach until `use` brings them, a range's last key in or out, three answers on one meter, a value tried against each arm in turn, where each inferred type came from, an old name under a dust sheet, whitespace leaving both ends, a type annotation travelling across a comparison, a number too big for its box, a loop's body played again and again, a way out of it, a bad line muted. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below and the callbacks named as callbacks (S1-4 recalls S1-1's fork; S2-3 recalls S1-1's fork and S2-1's meter; S3-4 recalls S2-1's meter; S4-2 recalls S4-1's repeat signs and playhead; S5-1 recalls S4-1's playhead; S5-2 recalls S2-1's meter and S1-4's peek; S5-3 recalls S0-1's tool stand; S5-4 recalls S4-1's playhead and S4-2's exit; S6-1 recalls S1-2, S2-1, S3-1 and S4-1).
  - The metaphor world of this video is **a piano tuner's workshop**: the secret is a tuning fork struck to a pitch you can't hear yet; the comparison is a tuning meter whose needle reads flat, in tune or sharp (Less, Equal, Greater); a trait is a tool roll that `use` unrolls on the bench; a range is a run of keys; a shadowed name sits under a dust sheet; a loop's body is a passage between repeat signs, played again by a playhead; bad input is muted with a strip of felt, as a tuner mutes a string. Plain code motion (a caret under a type error, a type tag travelling, a value unwrapped from `Ok`) needs no metaphor. Nothing is borrowed from the other worlds of this series (a camp, a market stall, a classroom, a canal, moving house, a bicycle-share scheme, a cutting room, a drawing office, a driving school) or of earlier videos.
  - Nothing repeats the signature devices of earlier videos: no conveyor, staircase, lidded boxes, claim tickets, *VERIFIED* stamp, split-flap board, modular dial, envelope, shrink-wrap, recipe card or kitchen timer; no filled-and-open dots on a ruler (the market stall's version ruler) and no price board or crates.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `lightLeak` (S1-4): light leaking in over the hidden secret, the peek you allow yourself while testing;
    - `burlap` (S3-1): the sacking dust sheet thrown over the old `guess`, still there but out of sight once a new `guess` shadows it;
    - `pixelDissolve` (S3-2): the spaces and the newline dissolving off both ends of the string when `trim` runs;
    - `barrelDistortion` (S3-5): five billion bulging the walls of a `u32`'s box, too big to fit;
    - `flannel` (S5-2): a felt mute laid over the `foo` line, bad input silenced and the game playing on;
    - `speckle` (S5-4): prompts scrolling too fast to read, hundreds of thousands a second, breaking up into specks.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D, camera push-ins). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** ⇒ never ⟹; 1/2, never ½. Inside Rust code and terminal text, every character stays exactly as printed (`::`, `=>`, `..=`, `&`, `_`).

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 10:07.7 of recorded speech (607.74 s over 22 frames, including three 4 s pauses), about **10:22** with ~0.65 s per scene for tails and gaps. 7 sections, 22 slides. |
| **Assumed audience** | Someone who has written code in another language and has Rust and Cargo installed, but has never written Rust. S0.1 shows the one-guess program the video starts from (reads a line, `rand` already in Cargo.toml), so nothing before it is assumed. |
| **Thesis** | A comparison returns one of three answers, and `match` makes the code handle each one. Text has to become a number before it can be compared, and that can fail. A loop with `break` and `continue` turns a single guess into a game that ignores bad input. |
| **One-line answer** | Pick with `gen_range(1..=100)`, convert with `trim().parse()`, compare with `cmp` and `match`, and repeat with `loop`, `break` and `continue`. |

**Terminology (all already in the recorded voiceover; on screen each is named once, when it first appears):**
- **Random number generator**, **thread** (of execution), **trait**, **in scope**, **method**.
- **Range**: `1..=100` (includes the end), `1..100` (excludes it).
- **`Ordering`**, an **enum** with **variants** `Less`, `Greater`, `Equal`; **`cmp`**; **`match`**, **arm**, **pattern**.
- **Static type system**, **type inference**, **mismatched types**; **`i32`** (signed, 32 bits), **`u32`** (unsigned, 32 bits), **`u64`**.
- **Shadowing**; **`trim`** (whitespace off both ends), **`parse`**, **type annotation**; `Result`, `Ok`, `Err`, `expect` (recapped as needed).
- **`loop`**, **`break`**, **`continue`**; **block** (an arm in curly brackets); **`_`** (matches anything).
- **`cargo doc --open`**.

### Notation on screen
- **Code in JetBrains Mono with ligatures off,** so `::`, `=>` and `..=` look as typed. At most 17 lines in one code card (the whole game is set in two cards, S5.3).
- **Terminal text** is shown as printed. Typed input is gold; the prompt `$` is dim. Runs are titled *one run*.
- **Compiler messages** keep rustc's layout: the header, the `-->` location, the gutter `|`, the carets with their labels, and `= help:` / `help:` / `note:` lines, cut to the old deck's lines.
- **Captions are plain English,** at most ~3 lines beside a card. Lists build one item at a time.
- **Spoken forms:** thread R-N-G (`thread_rng`), R-N-G (`Rng`, `rng`), gen range (`gen_range`), C-M-P (`cmp`), I-thirty-two (`i32`), U-thirty-two (`u32`), U-sixty-four (`u64`), one dot dot equals a hundred (`1..=100`), cargo doc dash dash open, Control C / Control D, Ok of num, underscore. The screen always writes the code form (Appendix B).

### Visual language
- **Ground and type,** from the Remotion kit (`products/verified-rust/kit/remotion/src/kit.tsx`, `C`): near-black ground #16181d, panels #1f232b, warm white text #f3efe6, dim text #a3a9b6, Figtree for words, JetBrains Mono for code.
- **One palette for all ten Rust videos,** with the kit's hex values and the old decks' token roles:
  - **Rust keywords** violet #b39dff (`let`, `mut`, `fn`, `use`, `match`, `loop`, `break`, `continue`);
  - **types** teal #5ec4b6 (`String`, `Result`, `Ordering`, `u32`, `i32`, and type cards);
  - **values and literals** gold #ffbf5e (numbers, typed input, the secret);
  - **strings** gold #ffbf5e as well, as the old decks coloured them (Appendix D);
  - **functions and macros** blue #6aa9ff (`println!`, `cmp`, `gen_range`, `trim`, `parse`, `expect`, `cargo` commands);
  - **comments** dim #a3a9b6;
  - **compiler errors and panics** red #ff6b6b; **warnings** gold #ffbf5e; **`help:` and `note:`** blue #6aa9ff, as the old deck drew them;
  - **success** green #5fd99a (`You win!`, `Ok`, ✓);
  - **structure** slate #9aa3b5 (the meter's dial, the stave, the pin block); **wood and felt of the workshop** orange #e08a5b, used only in its pictures;
  - **terminal panels** a darker ground, #111318, with a 1 px #3a404d edge.
  - The four jobs keep fixed colours wherever they appear: *read* blue, *pick* gold, *compare* violet, *repeat* green. The countdown ring is amber, the kit's #ffbf5e.
- **The workshop is drawn flat:** a bench edge, a tuning fork, a round meter with a needle, a pin block with tuning pins, a run of piano keys, a tool roll, a dust sheet, a felt strip, a five-line stave with repeat signs. No people, no maker's names or logos.
- **The ground stays calm.** Cards are rounded; the camera moves only where a slide's animation says so.

### Recurring elements
1. **The Rust code card.** One look for all Rust: a dark panel, Rust coloured token by token (roles above), with highlighted spans (a soft fill in the role's colour) and labels. Every slide that shows Rust uses it.
2. **The terminal card.** Commands and real output: darker panel, a small title strip (*one run*, *trimmed*), `$` dim, typed input gold. Used in S0.1, S1.4, S3.4, S3.5, S4.1, S5.2 and S5.4.
3. **The compiler message card.** rustc's message as printed: the coloured header (`error[E0599]`, `error[E0308]`), the `-->` line, the gutter, the source line, the carets and their labels drawn left to right, then `= help:`, `help:`, `note:`. Used in S1.2 and S2.4.
4. **The countdown ring.** Amber, top-right, empties over exactly 4 s with a soft *tick* on 4, 3, 2, 1; it runs only through the `<gap 4>` of S1.3, S3.5 and S5.4. Nothing else is in the top-right while it is up.
5. **The string strip.** A `String` drawn as a row of cells, one per character, its name on a tag at the left: digits gold, a space as a dim `·` cell, a newline as a rose `\n` cell, a carriage return as a rose `\r` cell, an empty string as a bare pair of brackets. Drawn in S3.2, S3.3, S3.4 and S5.4.

### Running examples (all from the old deck and the old outline)
- **The one-guess program** (S0.1), as it stands at the start:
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
  with `rand = "0.8.5"` under `[dependencies]`.
- **The secret line** `let secret_number = rand::thread_rng().gen_range(1..=100);` (S1).
- **The match** on `guess.cmp(&secret_number)` (S2, S4.2).
- **The conversion** `let guess: u32 = guess.trim().parse().expect("Please type a number!");` (S3), later a `match` (S5.1).
- **Real runs:** secret 23 with `  76` (S3.4); secret 63 with 50, 40 (S4.1); secret 33 with 8, 63, `foo`, 33 (S5.2).
- **The whole game** (S5.3; Appendix A).

### Pause beats (4 s countdown ring)
1. **S1.3, does the range include 100?** `1..=100` includes both ends. Drop the equals sign: *Could `gen_range(1..100)` ever return 100?* *(No. Two dots on their own exclude the end, so that range stops at 99. It's the equals sign that brings 100 in.)*
2. **S3.5, what if you type -5?** *What happens if the player types minus five?* *(The program stops. A `u32` is unsigned: it has no room for a minus sign. So `parse` fails with an invalid digit, and `expect` stops the program with our message. A number that's simply too big, like five billion, fails too: positive overflow.)*
3. **S5.4, when the input runs out.** The player presses Ctrl-D, which closes the input. *What does the finished game do?* *(It spins forever. With no input left, `read_line` returns `Ok` with zero bytes and `guess` stays empty; an empty string can't be parsed, so `continue` asks again, and again: hundreds of thousands of prompts a second. The fix, a step beyond the usual game: keep the byte count `read_line` returns, and if it's zero, `break`.)*

---

## S0. Cold open (~0.7 min) *[p. 39, the program so far]*

**S0.1: It listens, but it can't judge**
- A small Rust program (the one-guess program, above) asks for a guess, reads a line into a string, and prints it back. One run (build lines omitted):
  ```console
  $ cargo run
  Guess the number!
  Please input your guess.
  6
  You guessed: 6

  ```
- Its Cargo.toml already lists one dependency, `rand = "0.8.5"`, a widely used crate for random numbers.
- It can listen, but it can't judge. Still needed: a secret number, a way to compare a guess against it, and a loop that asks again until the player wins.

*Voiceover (recorded, F01, 27.44 s; cues s1 14.80):*
> Here's a small Rust program. It asks for a guess, reads a line from the keyboard into a string, and prints it back. Its Cargo dot toml already lists one dependency: rand, a widely used crate for random numbers. {s1} It can listen, but it can't judge. To become a guessing game, it needs three more things: a secret number, a way to compare a guess against it, and a loop that asks again until the player wins.

*Animation, slide S0-1 · It listens, but it can't judge*
- On "program." (1.20 s) the one-guess program sets small in the Rust code card (recurring 1) on the left. On "asks" (2.32 s) the terminal card (recurring 2) opens at the top right, titled *one run · build lines omitted*: `$ cargo run`, `Guess the number!`, `Please input your guess.`, the gold `6`; on "back." (6.64 s) `You guessed: 6`, and the blank row after it.
- On "Cargo" (7.96 s) a small `Cargo.toml` card sets under the terminal: `[dependencies]`, `rand = "0.8.5"`; on "rand," (11.28 s) the `rand` line takes a gold fill, *a widely used crate*.
- **The device: a tuner's tool stand with one tool in place and three sockets empty.** s1 (14.80 s): on "listen," (15.12 s) a slim tool stand (*illustration*) sets along the bottom with four sockets, labelled *read*, *pick*, *compare*, *repeat*; the *read* socket holds a blue tool and a ✓. On "judge." (16.56 s) caption *it can listen, but it can't judge*.
- On "three" (19.48 s) the three empty sockets outline; each takes its colour as it is named, still empty: "secret" (21.04 s) gold *pick*, "compare" (22.48 s) violet *compare*, "loop" (24.56 s) green *repeat*. On "wins." (26.72 s) caption *still to build: pick, compare, repeat*.

**S0.2: Title and road map**
- The title, *Too Big, Too Small*.
- Five stops: a secret number; comparing; text to number; again and again; bad input.

*Voiceover (recorded, F02, 14.16 s; cues s1 2.40):*
> Too Big, Too Small. {s1} Five stops: a secret number, comparing a guess with it, turning text into a number, asking again and again, and coping with input that isn't a number at all.

*Animation, slide S0-2 · Title and road map*
- On "Too" (0.00 s) the title *Too Big, Too Small* sets large, upper third. On "Big," (0.32 s) the words *Too Big* rise a few pixels above the line, and on "Small." (1.20 s) *Too Small* sinks a few below it, like a note sharp and a note flat; both hold there.
- **The device: five tuning pins in a pin block, each turned as its stop is named.** s1 (2.40 s): a pin block (*illustration*) lies across the lower half with five tuning pins. Each pin turns a quarter turn and its label sets under it, in its colour: on "secret" (3.84 s) *1 · a secret number*; on "comparing" (5.16 s) *2 · comparing*; on "turning" (6.80 s) *3 · text to number*; on "asking" (9.12 s) *4 · again and again*; on "coping" (11.28 s) *5 · bad input*. Nothing moves after "all." (13.52 s).

---

## S1. A secret number (~1.9 min) *[pp. 39–40]*

**S1.1: Pick a secret**
- Two lines:
  ```rust
  use rand::Rng;

  let secret_number = rand::thread_rng().gen_range(1..=100);
  ```
- `rand::thread_rng()` gives a random number generator, local to the current thread of execution and seeded by the operating system.
- `.gen_range(1..=100)` gives a number in the range 1 to 100: the secret number.
- This is how rand 0.8 spells it, the version in Cargo.toml. rand 0.10 spells the same idea `use rand::RngExt;` and `rand::rng().random_range(1..=100)`.

*Voiceover (recorded, F03, 32.56 s; cues s1 2.80 · s2 12.88 · s3 20.56):*
> Picking a secret takes two lines. {s1} rand colon colon thread R-N-G gives us a random number generator. It's local to the current thread of execution, and the operating system seeds it. {s2} On it, we call gen range with a range: from one up to a hundred. The result is our secret number. {s3} One caution: this is how rand zero point eight spells it, the version in our Cargo dot toml. The newer zero point ten calls the same things R-N-G and random range.

*Animation, slide S1-1 · Pick a secret*
- On "two" (1.44 s) the two lines set in the Rust code card (recurring 1).
- s1 (2.80 s): on "thread" (4.16 s) `rand::thread_rng()` takes a teal box; on "generator." (7.04 s) a teal card sets under it, *a random number generator*. On "local" (8.48 s) one long horizontal thread draws across the card, the generator sitting on it, labelled *this thread* (*illustration*). On "seeds" (11.76 s) a small gold seed drops into the generator from a slate box labelled *operating system*, and the generator lights: *seeded by the operating system*.
- **The device: a tuning fork struck to a pitch you can't hear yet.** s2 (12.88 s): on "gen" (14.00 s) `.gen_range(1..=100)` takes a gold box; on "range:" (15.04 s) a gold card, *a number in the range*, with `1 to 100`. On "result" (17.92 s) a tuning fork (*illustration*) rises beside the card and is struck: its tines shiver once and settle. On "secret" (18.96 s) a gold tag hangs from its stem, `secret_number` over a `?`: set, but not shown.
- s3 (20.56 s): on "caution:" (20.80 s) a dim note sets along the bottom, *this is rand 0.8, as Cargo.toml says. In rand 0.10:*; on "R-N-G" (30.32 s) `use rand::RngExt;` and `rand::rng()` set in beside it, and on "random" (31.44 s) `.random_range(1..=100)` completes the line.

**S1.2: A trait brings methods**
- `gen_range` is a method of a **trait** called `Rng`. A trait describes a set of methods that different types can share (`gen`, `gen_range`, `gen_bool`, `fill`, …).
- A trait's methods can only be called when the trait is in scope; that is what `use rand::Rng;` does.
- Leave it out, and the compiler stops, then explains and shows the line to add (trimmed):
  ```text
  error[E0599]: no method named `gen_range` found for struct `ThreadRng`
    in the current scope
    = help: items from traits can only be used if the trait is in scope
  help: trait `Rng` which provides `gen_range` is implemented but not in scope;
    perhaps you want to import it
    1 + use rand::Rng;
  ```
- When a crate's examples bring a trait in, do the same.

*Voiceover (recorded, F04, 36.24 s; cues s1 17.36):*
> Now the first line. gen range is a method of a trait called R-N-G. A trait describes a set of methods that different types can share. And a trait's methods can only be called when the trait is in scope; that's what use rand colon colon R-N-G does. {s1} Leave it out, and the compiler stops: no method named gen range. Then it explains: items from traits can only be used if the trait is in scope, and it shows the exact line to add. Traits are a big topic of their own. For now: when a crate's examples bring a trait in, do the same.

*Animation, slide S1-2 · A trait brings methods*
- On "first" (0.40 s) `use rand::Rng;` glows in the Rust code card (recurring 1). On "method" (2.96 s) `gen_range` underlines in the second line.
- **The device: a tool roll that `use` unrolls on the bench.** On "trait" (3.36 s) a rolled-up canvas tool roll (*illustration*) sets on a bench edge at the right, its strap tagged `trait Rng`. On "describes" (6.08 s) it unrolls, showing four pockets with a tool in each, labelled `gen`, `gen_range`, `gen_bool`, `fill`; on "different" (7.92 s) two small slate chips, *one type*, *another type* (*sketch*), each with a thin line to the open roll: *methods different types can share*.
- On "scope;" (12.80 s) the bench edge takes a soft outline, *in scope*; on "use" (14.16 s) an arrow runs from the `use` line to the open roll: *⇒ its methods can be called*.
- s1 (17.36 s): on "Leave" (17.36 s) the `use` line dims and is struck through, and the roll rolls itself back up, `gen_range` inside, out of reach. On "stops:" (19.12 s) the compiler message card (recurring 3) sets under the code, titled *without the use line · cargo build, trimmed*, with the red `error[E0599]` header; on "no" (19.84 s) ``no method named `gen_range` found for struct `ThreadRng` `` underlines red.
- On "explains:" (22.56 s) the `= help:` line lights blue; on "shows" (27.64 s) the ``help: trait `Rng` …`` line; on "add." (29.04 s) the green `1 + use rand::Rng;` lifts out of the card and flies up into the code card's first line, and the roll unrolls again. On "same." (35.68 s) caption *when a crate's examples bring a trait in, do the same*.

**S1.3: Your turn: does the range include 100?** *(pause beat)*
- `1..=100` includes both ends, 1 and 100.
- Question: drop the equals sign. Could `gen_range(1..100)` ever return 100?
- Answer: no. Two dots on their own exclude the end, so `1..100` stops at 99. It is the `=` that brings 100 in.

*Voiceover (recorded, F05, 26.04 s; cues s1 17.08; pause 13.09–17.08):*
> That range, one dot dot equals a hundred, includes both ends: one and a hundred. Now drop the equals sign. Could gen range of one dot dot a hundred ever return a hundred? `<gap 4>` {s1} No. Two dots on their own exclude the end, so that range stops at ninety-nine. It's the equals sign that brings a hundred in.

*Animation, slide S1-3 · Your turn: does the range include 100?*
- On "range," (0.24 s) `1..=100` sets large at the top left in gold mono.
- **The device: a range as a run of keys, its last key in or out.** On "includes" (3.68 s) a long run of narrow piano keys (*illustration*) draws across the frame, numbered `1` at the left and `100` at the right, and lights gold along its length; on "one" (5.28 s) key 1 presses down, and on "hundred." (5.84 s) key 100; caption *both ends*.
- On "drop" (7.12 s) the `=` of `..=` drops out of the code and falls off the bottom of the frame. On "Could" (8.88 s) a gold question card sets in the middle: `gen_range(1..100)` *can it ever return 100?*; on "hundred?" (12.48 s) key 100 of the run outlines in amber.
- Pause, 13.09–17.08 s: the countdown ring (recurring 4) empties in the top-right corner. Nothing else moves.
- s1 (17.08 s): on "No." (17.08 s) a second run of keys for `1..100` draws under the card. On "exclude" (19.44 s) its last key, 100, greys and sinks out of the run; on "ninety-nine." (21.88 s) key 99 lights as the run's last key: *No: 1 to 99*. On "equals" (23.64 s) the fallen `=` rises back into `..=`, and key 100 of the first run glows again: *`..=` is what brings the end in*.

**S1.4: Peek while testing**
- While building the game, it helps to see the secret. One temporary line prints it, and every run picks a different number:
  ```rust
  println!("The secret number is: {secret_number}");
  ```
  ```console
  The secret number is: 23
  ```
  ```console
  The secret number is: 63
  ```
- To discover a trait like `Rng`, or what `gen_range` expects, `cargo doc --open` builds reference pages for every crate the project depends on and opens them in the browser.

*Voiceover (recorded, F06, 20.64 s; cues s1 7.84):*
> While building the game, it helps to see the secret. One temporary line prints it, and every run picks a different number. {s1} And how would you discover a trait called R-N-G, or what gen range expects? cargo doc dash dash open builds reference pages for every crate your project depends on, and opens them in your browser.

*Animation, slide S1-4 · Peek while testing*
- On "see" (2.08 s) S1-1's fork (callback) stands at the right with its `secret_number` tag showing `?`. On "temporary" (3.68 s) `println!("The secret number is: {secret_number}");` sets in the Rust code card (recurring 1) with a gold tag, *temporary*.
- **The secret let out on purpose (`lightLeak`).** On "prints" (4.56 s) a warm light leak washes in from the right edge across the fork's tag (4.56–6.88 s), and the tag reads `23`; a small terminal card (recurring 2), *one run*, prints `The secret number is: 23`. On "different" (6.48 s) a second card, *another run*, prints `The secret number is: 63`, and the tag turns to `63`. The leak fades by "number." (6.88 s).
- **The device: a reference page assembled from the names in the code.** s1 (7.84 s): on "discover" (8.40 s) a dim `?` hangs over the `use rand::Rng;` and `gen_range` the video has used. On "cargo" (13.52 s) a terminal card sets in, `$ cargo doc --open`. On "builds" (15.44 s) a page builds on the right (*sketch*), each line flying across from where its name sits: `rand`, then `trait Rng`, then `fn gen_range`, then `fn gen_bool …`. On "every" (17.04 s) caption *docs for every dependency, built locally*; on "browser." (20.00 s) a plain browser frame closes round the page: *opened in your browser*.

---

## S2. Comparing (~1.9 min) *[pp. 40–41]*

**S2.1: Ordering: three answers**
- Another `use` line brings in `Ordering` from the standard library:
  ```rust
  use std::cmp::Ordering;
  ```
- `Ordering` is an enum with three variants: `Less`, `Greater`, `Equal`.
- Anything that can be put in order has a method `cmp`. `guess.cmp(&secret_number)` returns an `Ordering`: `Less` if the guess is smaller, `Greater` if bigger, `Equal` if they match.

*Voiceover (recorded, F07, 30.24 s; cues s1 15.36):*
> Next, comparing. Another use line brings in Ordering, from the standard library. Ordering is an enum, a type whose value is one of a fixed set of variants, and it has three: Less, Greater and Equal. {s1} Anything that can be put in order has a method called C-M-P. guess dot C-M-P, with a reference to the secret number, returns an Ordering: Less if the guess is smaller, Greater if it's bigger, Equal if they match.

*Animation, slide S2-1 · Ordering: three answers*
- On "use" (2.56 s) `use std::cmp::Ordering;` sets in the Rust code card (recurring 1); on "Ordering," (3.84 s) `Ordering` takes a teal box.
- On "enum," (7.28 s) a teal box `enum Ordering` sets on the right with three empty slots; on "three:" (11.92 s) they outline, and the variants fill them as said: "Less," (12.80 s), "Greater" (13.52 s), "Equal." (14.40 s).
- **The device: a tuning meter with three zones.** s1 (15.36 s): on "order" (16.64 s) a round tuner's meter (*illustration*) draws under the enum box, its dial in three zones: left `Less` (*flat*), centre `Equal` (*in tune*), right `Greater` (*sharp*), with a needle at rest. On "C-M-P." (18.24 s) a blue `cmp` sets beside it; on "guess" (19.68 s) `guess.cmp(&secret_number)` sets in the code card and a wire draws from it to the meter; on "reference" (21.72 s) the `&` rings.
- On "returns" (23.56 s) the needle wakes. It swings as each answer is said: on "Less" (25.12 s) left, caption *smaller ⇒ Less*; on "Greater" (27.12 s) right, *bigger ⇒ Greater*; on "Equal" (28.72 s) to the centre, *the same ⇒ Equal*.

**S2.2: match: one arm per answer**
- To act on the answer, `match`:
  ```rust
  match guess.cmp(&secret_number) {
      Ordering::Less => println!("Too small!"),
      Ordering::Greater => println!("Too big!"),
      Ordering::Equal => println!("You win!"),
  }
  ```
- A match is made of **arms**: a pattern, an arrow `=>`, and the code to run if the value fits. One arm per variant.
- Rust checks the arms in order, runs the first that matches, and the match is done. The compiler insists every variant has an arm, so no case can be forgotten.

*Voiceover (recorded, F08, 28.80 s; cues s1 3.04 · s2 18.24):*
> To act on the answer, we use match. {s1} A match is made of arms. Each arm has a pattern, an arrow, and the code to run if the value fits that pattern. Here there's one arm per variant: Less prints too small, Greater prints too big, Equal prints you win. {s2} Rust checks the arms in order, runs the first one that matches, and then the match is done. And the compiler insists that every variant has an arm, so no case can be forgotten.

*Animation, slide S2-2 · match: one arm per answer*
- On "match." (2.08 s) the five lines set in the Rust code card (recurring 1).
- s1 (3.04 s): on "arms." (4.08 s) the three arm lines part slightly, each on its own row. On "pattern," (5.96 s) `Ordering::Less` takes a gold box, labelled *pattern*; on "arrow," (6.56 s) its `=>` rings; on "code" (7.60 s) `println!("Too small!")` takes a blue box, *code to run*; a dim bracket round the whole line, *one arm*.
- On "Less" (12.80 s), "Greater" (14.48 s) and "Equal" (16.32 s), each arm's printed words lift out beside it on a small dark chip: `Too small!`, `Too big!`, `You win!`.
- **The device: the compiler's checklist of variants, ticked off against the arms.** s2 (18.24 s): a green rules card sets under the code, building as said: on "order," (19.52 s) *checked in order, top to bottom*; on "first" (20.64 s) *the first arm that matches runs*; on "done." (22.88 s) *then the whole match is done*. On "every" (25.36 s) a narrow checklist clips to the code card's right edge (*illustration*), listing `Less`, `Greater`, `Equal`; a line draws from each name to its arm and the name ticks. On "forgotten." (28.00 s) a green ✓ under the list: *every variant must have an arm*.

**S2.3: One guess, walked through**
- The player types 50, and the secret is 38. `50` compared with `38` is `Greater`.
- The first arm's pattern is `Less`: no match, skipped. The next is `Greater`: it matches, its code runs and prints `Too big!`. The match is finished; the last arm is never looked at.

*Voiceover (recorded, F09, 21.92 s; cues s1 5.72 · s2 8.80 · s3 13.28):*
> Walk through one guess. Say the player types fifty, and the secret is thirty-eight. {s1} Fifty compared with thirty-eight is Greater. {s2} The first arm's pattern is Less. That doesn't match, so it's skipped. {s3} The next is Greater. It matches, so its code runs and prints too big. The match is finished; the last arm is never even looked at.

*Animation, slide S2-3 · One guess, walked through*
- On "fifty," (2.96 s) a gold box `50` sets at the top left, labelled `guess`; on "thirty-eight." (4.56 s) a slate box `38` beside it, labelled `secret_number`, with a small fork from S1-1 (callback) on its corner. The match sets in the Rust code card (recurring 1) on the right.
- s1 (5.72 s): on "compared" (6.16 s) S2-1's meter (callback) sets under the two boxes, and on "Greater." (7.84 s) its needle swings hard right and a gold pill `Greater` drops out of it.
- **The device: one value tried against each arm in turn.** s2 (8.80 s): on "first" (9.00 s) the `Greater` pill slides up to the first arm and lies against `Ordering::Less`; on "match," (11.72 s) the two do not line up, and a red ✗ marks the arm, *Less: no match, skip*; on "skipped." (12.48 s) the pill drops to the next row.
- s3 (13.28 s): on "Greater." (14.08 s) the pill lies against `Ordering::Greater` and seats, green fill on the whole arm, ✓ *match, run it*; on "runs" (16.40 s) a small terminal card (recurring 2), *output*, opens beside it, and on "big." (17.60 s) prints `Too big!`. On "finished;" (18.88 s) the Equal arm dims, captioned *never checked*.

**S2.4: It doesn't compile**
- This version doesn't compile (trimmed):
  ```text
  error[E0308]: mismatched types
    --> src/main.rs:23:21
  23 |     match guess.cmp(&secret_number) {
     |                 --- ^^^^^^^^^^^^^^ expected `&String`, found `&{integer}`
     |                 |
     |                 arguments to this method are incorrect
  note: method defined here
  ```
- Rust has a strong, static type system and infers types where it can. `guess` was made with `String::new`, so it's a `String`. The secret is some kind of integer; with nothing else to go on, Rust picks `i32`, a signed 32-bit number.
- A string can't be compared with a number: the text has to become a number first.

*Voiceover (recorded, F10, 31.92 s; cues s1 8.64 · s2 26.00):*
> But this version doesn't compile. Mismatched types: expected a reference to a String, found a reference to an integer. {s1} Rust has a strong, static type system, and it infers types where it can. guess was made with String new, so it's a String. The secret is some kind of integer; with nothing else to go on, Rust picks I-thirty-two, a signed thirty-two-bit number. {s2} A string can't be compared with a number. The text the player typed has to become a number first.

*Animation, slide S2-4 · It doesn't compile*
- On "compile." (1.28 s) the compiler message card (recurring 3) sets in across the top, titled *cargo build · trimmed*; on "Mismatched" (2.48 s) the red `error[E0308]: mismatched types` header lights. On "expected" (4.08 s) the red carets draw left to right under `&secret_number` and the dim `---` under `cmp`; on "String," (5.36 s) ``expected `&String` `` lights; on "found" (6.24 s) ``found `&{integer}` `` lights.
- **The device: each inferred type traced back to where it came from.** s1 (8.64 s): on "infers" (11.84 s) two cards set under the message. On "guess" (14.08 s) the left, teal, reads `guess: String`, and a thin teal trace runs from it back to a ghost of `let mut guess = String::new();`; on "String." (16.88 s) the trace's end lights, *made by String::new: text*.
- On "secret" (18.08 s) the right card, gold, reads `secret_number: {integer}`, and its trace runs back to a ghost of `gen_range(1..=100)`. On "picks" (21.88 s) a small dim tag `i32` hangs on `{integer}`, *unless something says otherwise*; on "signed" (24.00 s) under it, *signed, 32 bits*.
- s2 (26.00 s): on "can't" (26.64 s) a red `≠` sets between the two cards; on "become" (30.48 s) caption in gold *text has to become a number first*.

---

## S3. Text to number (~2.5 min) *[pp. 41–42]*

**S3.1: One new line**
- The fix is one new line, right after reading:
  ```rust
  let mut guess = String::new();
  // … read_line …
  let guess: u32 = guess.trim().parse().expect("Please type a number!");
  ```
- It says `let guess` again, and Rust allows that: the new `guess` **shadows** the old one. From here on the name means the number; the string is out of sight.
- Shadowing is handy exactly here, when converting a value from one type to another: no need for two names like `guess_str` and `guess_num`.

*Voiceover (recorded, F11, 31.20 s; cues s1 10.88 · s2 22.16):*
> The fix is one new line, right after reading: let guess, colon U-thirty-two, equals guess dot trim, dot parse, dot expect. {s1} Notice it says let guess again. Rust allows that. The new guess shadows the old one: from here on, the name guess means the number, and the string is out of sight. {s2} Shadowing is handy exactly here, when converting a value from one type to another. There's no need for two names like guess str and guess num.

*Animation, slide S3-1 · One new line*
- On "line," (1.44 s) the three lines set in the Rust code card (recurring 1), the new one empty but for its indent; it types in as it is read: on "let" (3.44 s) `let guess`, on "colon" (4.60 s) `: u32 =`, on "trim," (7.68 s) `guess.trim()`, on "parse," (8.48 s) `.parse()`, on "expect." (9.28 s) `.expect("Please type a number!");`.
- **The device: the old name under a dust sheet (`burlap`).** s1 (10.88 s): on "again." (12.72 s) the `guess` in `let mut guess` and the `guess` in `let guess` both ring violet. On "shadows" (15.68 s) two name tags stand on the bench at the right: the old one, teal, `guess: String`, and the new one, gold, `guess: u32`, which steps in front of it. On "string" (20.48 s) a sacking dust sheet (*illustration*) drapes over the old tag, the `burlap` texture on the sheet from 20.48 s to 23.12 s; the tag's outline still shows under it. A violet card sets under the code: *shadowing: a new variable, same name; the old one is hidden from here on*.
- s2 (22.16 s): on "converting" (24.32 s) a short arrow runs from the sheet to the new tag, *String ⇒ u32*. On "names" (28.40 s) a dim pair `guess_str, guess_num` sets in, and on "num." (30.88 s) it is struck through: *no need for two names*.

**S3.2: trim**
- The string holds whatever was typed, plus the newline from Enter. `trim` removes whitespace from both ends, the newline included.
- Type two spaces, 7, 6 and Enter: `trim` leaves just `76`.
- On Windows, Enter adds a carriage return before the newline (`\r\n`); `trim` removes both.

*Voiceover (recorded, F12, 23.60 s; cues s1 18.24):*
> Start with trim. Remember, the string holds whatever was typed, plus the newline from the Enter key. trim removes whitespace from both ends, and that includes the newline. Type two spaces, seven, six, and Enter, and trim leaves just seven six. {s1} On Windows, Enter adds a carriage return before the newline. trim removes both.

*Animation, slide S3-2 · trim*
- On "trim." (0.64 s) `.trim()` in the line glows blue in a slim Rust code card (recurring 1) at the top. On "holds" (3.20 s) the string strip (recurring 5) `guess` sets under it, its cells dim; on "newline" (5.12 s) a rose `\n` cell at its end.
- **The device: whitespace dissolving off both ends (`pixelDissolve`).** On "removes" (7.52 s) the strip's two ends take a soft green glow, and on "both" (8.88 s) a small green bracket marks each end. On "Type" (11.92 s) the strip clears and rebuilds as it is said: "two" (12.24 s) two dim space cells `·` `·`, "seven," (13.56 s) a gold `7`, "six," (14.20 s) a gold `6`, "Enter," (14.88 s) a rose `\n`; caption *typed: two spaces, 76, Enter*.
- On "leaves" (16.16 s) the two `·` cells and the `\n` cell break up and dissolve pixel by pixel (16.16–17.28 s); on "seven" (16.88 s) the `7` and `6` slide together: `76`.
- s1 (18.24 s): on "Windows," (18.40 s) a second strip sets under the first, captioned *on Windows, Enter adds \r\n*: gold `7`, `6`, then on "carriage" (19.92 s) a rose `\r` cell and a rose `\n` cell. On "both." (23.16 s) the `\r` and `\n` cells fold away (a plain fold, not the dissolve), leaving `76`.

**S3.3: parse, guided by a type**
- `parse` converts a string into another type, such as a number. Which number type? `parse` can't tell on its own, so the annotation says: `: u32`, an unsigned 32-bit integer (0 to 4,294,967,295), a good fit for a small positive number. Others include `i32` and `u64` (and `i64`, `u8`).
- The annotation does double duty: `guess` is now a `u32`, and it is compared with the secret, so Rust infers that the secret is a `u32` as well. Both sides match.
- Parsing can fail, so `parse` returns a `Result` too, and `expect` handles it as before: `Ok(76)` gives `76`; an `Err` stops the program with `Please type a number!`.

*Voiceover (recorded, F13, 46.80 s; cues s1 21.12 · s2 33.84):*
> Then parse, which converts a string into another type, such as a number. But which number type? parse can't tell on its own, so we say: colon U-thirty-two, an unsigned thirty-two-bit integer, a good fit for a small positive number. Rust has others, like I-thirty-two and U-sixty-four. {s1} That annotation does double duty. guess is now a U-thirty-two, and it's compared with the secret number, so Rust infers that the secret is a U-thirty-two as well. Both sides match. {s2} Parsing can fail, so parse returns a Result too, and expect handles it the same way as before: if it's Ok, you get the number, and if it's an Err, the program stops with please type a number.

*Animation, slide S3-3 · parse, guided by a type*
- On "parse," (0.24 s) the new line sits in the Rust code card (recurring 1), `.parse()` underlined blue. On "converts" (1.44 s) the strip (recurring 5) with cells `7` `6` sets at the left, and a dashed arrow runs from it toward an empty number box at the right. On "type?" (6.08 s) a grey `?` sets in the box: *which number type?*
- On "colon" (9.76 s) `: u32` in the line rings gold, and the `?` in the box turns to `u32`. On "unsigned" (11.92 s) a gold card sets under it: `u32` *unsigned, 32 bits*, `0 to 4,294,967,295`. On "others," (17.64 s) a row of slate pills sets under the card, lighting as named: "I-thirty-two" (18.40 s) `i32`, "U-sixty-four." (19.68 s) `u64`, with `i64` and `u8` dim.
- **The device: the type annotation travelling across the comparison.** s1 (21.12 s): on "double" (22.32 s) a teal card sets at the right, `guess.cmp(&secret_number)`. On "guess" (23.60 s) a small gold tag `u32` clips onto `guess`; on "compared" (26.08 s) a copy of the tag slides along the `cmp` call, across the `&`; on "infers" (28.56 s) it clips onto `secret_number`, captioned *secret_number is a u32 too*. On "match." (32.72 s) both tags turn green: *both sides match*.
- s2 (33.84 s): on "Result" (36.40 s) a teal `Result` sets behind `.parse()`. On "Ok," (40.80 s) a green pill `Ok(76)` with an arrow to a gold `76`; on "Err," (43.28 s) a red pill `Err(…)` with an arrow to *stop:* `Please type a number!`.

**S3.4: It runs**
- One run, with the secret 23 and two spaces before 76:
  ```console
  $ cargo run
  Guess the number!
  The secret number is: 23
  Please input your guess.
    76
  You guessed: 76
  Too big!
  ```
- `trim` cleaned it up and `parse` made it a number. The blank line that used to follow `You guessed` has gone: `guess` is a number now, with no newline inside it.

*Voiceover (recorded, F14, 22.24 s; cues s1 14.40):*
> Run it. This time the secret is twenty-three. Type a couple of spaces and seventy-six. trim cleans it up, parse makes it a number, and the game says: you guessed seventy-six. Too big. {s1} And notice the blank line that used to follow you guessed has gone. guess is a number now, with no newline inside it.

*Animation, slide S3-4 · It runs*
- On "Run" (0.00 s) the terminal card (recurring 2) opens on the left, titled *one run*, with `$ cargo run` and `Guess the number!`; on "twenty-three." (2.32 s) `The secret number is: 23`, then `Please input your guess.`. On "spaces" (4.32 s) the gold `  76` types in, its two spaces shown for a moment as dim dots.
- On "trim" (6.96 s) the strip (recurring 5) sets at the right, `·` `·` `7` `6` `\n`, and its whitespace cells drop away (a plain fall); on "parse" (8.40 s) the remaining `7` `6` close into one solid gold block, `76`, no cells. On "says:" (10.48 s) `You guessed: 76` prints; on "Too" (13.28 s) `Too big!`, and a small copy of S2-1's meter (callback) beside it flicks right: *sharp*.
- **The device: the missing blank row.** s1 (14.40 s): on "blank" (15.12 s) a faint ghost row opens under `You guessed: 76`, the height of the blank line the text-only version printed (*as before*), and on "gone." (17.92 s) it folds shut. On "number" (19.60 s) a green note points at the join: *guess holds a number now, not text*; on "newline" (20.88 s) a tiny rose `\n` beside it is struck through.

**S3.5: Your turn: what if you type -5?** *(pause beat)*
- Question: what happens if the player types `-5`?
- Answer: the program stops. A `u32` is unsigned and has no room for a minus sign, so `parse` fails with an invalid digit, and `expect` stops the program with our message (trimmed):
  ```text
  Please type a number!: ParseIntError { kind: InvalidDigit }
  ```
- A number that's simply too big, like `5000000000`, fails too, for a different reason: `PosOverflow`.

*Voiceover (recorded, F15, 27.57 s; cues s1 7.97; pause 3.97–7.97):*
> Your turn. What happens if the player types minus five? `<gap 4>` {s1} The program stops. A U-thirty-two is unsigned: it has no room for a minus sign. So parse fails with an invalid digit, and expect stops the program with our message. A number that's simply too big, like five billion, fails too, with a different reason: positive overflow.

*Animation, slide S3-5 · Your turn: what if you type -5?*
- On "turn." (0.32 s) a gold question card sets in, *you type*; on "minus" (2.96 s) a large gold `-5` sets on it, and on "five?" (3.36 s) *What happens?*
- Pause, 3.97–7.97 s: the countdown ring (recurring 4) empties in the top-right corner. Nothing else moves.
- s1 (7.97 s): on "stops." (8.61 s) the terminal card (recurring 2) sets under the question, titled *the panic message · trimmed*, and prints in red `Please type a number!: ParseIntError { kind: InvalidDigit }`.
- On "unsigned:" (11.09 s) a slim gold box labelled `u32` sets at the right: a row of digit slots with no slot for a sign, captioned *0 to 4,294,967,295*. On "minus" (13.45 s) the `-` of `-5` floats to the box's left end and finds no slot; on "invalid" (15.89 s) it turns red and `InvalidDigit` underlines in the terminal.
- **The device: a number too big for its box (`barrelDistortion`).** On "big," (21.65 s) the box empties; on "five" (22.69 s) `5000000000` slides in, one digit more than the slots; on "fails" (23.75 s) the box's walls bulge outward round it with the `barrelDistortion` effect (23.75–25.17 s) and spring back, the number spilling past the edge. On "positive" (25.97 s) a dim note: `5000000000` *⇒ PosOverflow: too big for a u32*.

---

## S4. Again and again (~0.8 min) *[pp. 42–43]*

**S4.1: loop**
- Wrap everything from the prompt to the match in `loop`; `loop` repeats its body forever:
  ```rust
  loop {
      println!("Please input your guess.");
      // … read, parse, compare …
  }
  ```
- One run (secret 63): `50`, `Too small!`; `40`, `Too small!`; … Even a right answer just says you win, and asks again.
- To stop: Ctrl-C interrupts the program. Or type `quit`: it isn't a number, so `parse` fails and `expect` stops the program (trimmed; the number in brackets varies from run to run):
  ```console
  quit
  thread 'main' (20538317) panicked at src/main.rs:22:47:
  Please type a number!: ParseIntError { kind: InvalidDigit }
  ```
  That works, but only by accident.

*Voiceover (recorded, F16, 31.04 s; cues s1 7.92 · s2 18.40):*
> To let the player try again, wrap everything from the prompt to the match in loop. loop repeats its body forever. {s1} Now the player can guess and guess. Fifty, too small. Forty, too small. Even a right answer just says you win, and asks again. {s2} So how do you stop? Control C interrupts the program. Or type quit: it isn't a number, so parse fails and expect stops the program. That works, but only by accident.

*Animation, slide S4-1 · loop*
- On "wrap" (1.92 s) the body sits in the Rust code card (recurring 1) on the left, and a green bracket draws round it from the prompt line to the comment; on "loop." (4.56 s) `loop {` and the closing `}` set round it, `loop` in green.
- **The device: the loop's braces as repeat signs, a playhead playing the body again.** On "repeats" (5.76 s) the `{` and `}` turn for a moment into a stave's repeat signs, a double bar with two dots facing in at each end (*illustration*), and a slim playhead line runs down the body from top to bottom; on "forever." (6.80 s) it jumps back to the top and runs again, and the braces return.
- s1 (7.92 s): the terminal card (recurring 2) opens on the right, titled *one run · secret 63*. Each round, the playhead runs the body once and jumps back: on "Fifty," (10.80 s) gold `50`, `You guessed: 50`, and on "small." (11.76 s) `Too small!`, `Please input your guess.`; on "Forty," (12.72 s) gold `40`, `You guessed: 40`, and on "small." (13.52 s) `Too small!`, `Please input your guess.`. On "win," (16.40 s) a dim caption, *even a right answer loops back*, and on "again." (17.44 s) the playhead jumps back once more; *… forever*.
- s2 (18.40 s): on "stop?" (19.16 s) the playhead pauses mid-body. On "Control" (19.92 s) a key cap `Ctrl-C` sets under the code, *interrupts the program*. On "quit:" (23.20 s) a second terminal card sets across the bottom, titled *typing quit · trimmed*, with gold `quit`; on "fails" (25.76 s) `thread 'main' (20538317) panicked at src/main.rs:22:47:`; on "expect" (26.56 s) the red `Please type a number!: ParseIntError { kind: InvalidDigit }`. On "accident." (30.24 s) caption *it works, but only by accident · the number in brackets varies from run to run*.

**S4.2: break**
- For winning, `break`. The `Equal` arm becomes a block in curly brackets, so it can print *and* break:
  ```rust
  Ordering::Equal => {
      println!("You win!");
      break;
  }
  ```
- `break` leaves the loop. Nothing comes after the loop in `main`, so `main` ends, and with it the program.

*Voiceover (recorded, F17, 16.96 s; cues s1 11.76):*
> For winning, there's break. The Equal arm becomes a block, in curly brackets, so it can do two things: print you win, then break. break leaves the loop. {s1} Nothing comes after the loop in main, so main ends, and with it, the program.

*Animation, slide S4-2 · break*
- On "break." (1.20 s) the four lines set in the Rust code card (recurring 1), `break;` in green. On "block," (3.52 s) the arm's `{` and `}` ring, captioned *{ } lets an arm run several statements*. On "print" (7.64 s) `println!("You win!");` lights, and on "break." (8.96 s) `break;`: *break leaves the loop*.
- **The device: the playhead leaving the repeat through its final bar.** On "leaves" (10.48 s) a small `loop { … }` with S4-1's repeat signs (callback) sets on a stave at the right, the playhead running through its body; at the `break` it does not jump back but runs on, out through the closing repeat sign, which opens for it like a gate marked `break`.
- s1 (11.76 s): on "Nothing" (11.76 s) the stave runs on past the loop to a short empty stretch labelled *end of main*; on "ends," (14.64 s) the playhead reaches a final double bar (*illustration*) and stops; on "program." (16.16 s) caption *the program exits*.

---

## S5. Bad input (~1.8 min) *[pp. 43–45]*

**S5.1: Bad input: ask again**
- Quitting by accident shouldn't be possible: instead of crashing when `parse` fails, the game should ignore the bad input and ask again. `expect` is replaced by a `match` on `parse`'s `Result`:
  ```rust
  let guess: u32 = match guess.trim().parse() {
      Ok(num) => num,
      Err(_) => continue,
  };
  ```
- `Ok(num)` pulls out the number inside, and that arm's value, `num`, is what `guess` becomes.
- `Err(_)`: the underscore matches any error, whatever is inside, and `continue` skips straight to the next round of the loop: a fresh prompt.

*Voiceover (recorded, F18, 31.28 s; cues s1 13.20 · s2 22.32):*
> Quitting by accident shouldn't be possible. Instead of crashing when parse fails, the game should ignore the bad input and ask again. So expect is replaced by a match on parse's Result. {s1} If it's Ok, the pattern Ok of num pulls out the number inside, and that arm's value, num, is what guess becomes. {s2} If it's Err, the underscore matches any error, whatever is inside, and continue skips straight to the next round of the loop: a fresh prompt.

*Animation, slide S5-1 · Bad input: ask again*
- On "Quitting" (0.00 s) the old line `let guess: u32 = guess.trim().parse().expect("Please type a number!");` sits at the top of the Rust code card (recurring 1); on "crashing" (3.52 s) its `.expect(…)` takes a red fill. On "replaced" (10.32 s) the old line dims and is struck through, and the four-line `match` sets in under it.
- **The device: the number unwrapped from `Ok` and handed to `guess`.** s1 (13.20 s): on "Ok" (15.20 s) `Ok(num) => num` takes a green fill, and a green pill `Ok(76)` (*for example*) drops onto the arm; on "pulls" (16.72 s) its `Ok( )` shell splits open and a gold `76` slides out, labelled `num`; on "guess" (20.88 s) the `76` rides up the card into the `let guess: u32 =` at the top: *the number inside becomes guess*.
- s2 (22.32 s): on "Err," (22.80 s) `Err(_) => continue` takes a red fill, and a red pill `Err(…)` drops onto it; on "underscore" (23.68 s) the `_` rings, *_ matches any error*; on "whatever" (25.76 s) the pill's contents fade unread into the `_`. On "continue" (27.20 s) S4-1's playhead (callback) appears at the arm and jumps straight back to the top of the loop; on "prompt." (30.64 s) a fresh `Please input your guess.` prints in a small terminal chip.

**S5.2: A full game**
- One real game, with the secret still showing:
  ```console
  $ cargo run
  Guess the number!
  The secret number is: 33
  Please input your guess.
  8
  You guessed: 8
  Too small!
  Please input your guess.
  63
  You guessed: 63
  Too big!
  Please input your guess.
  foo
  Please input your guess.
  33
  You guessed: 33
  You win!
  ```
- `foo` is not a number, so it's ignored: no crash, just another prompt. 33 wins and the program ends.
- One last edit: delete the line that prints the secret.

*Voiceover (recorded, F19, 24.32 s; cues s1 8.72 · s2 18.64):*
> Here's a real game, with the secret still showing: thirty-three. Eight, too small. Sixty-three, too big. {s1} Then foo. It's not a number, so it's ignored: no crash, just another prompt. Thirty-three. You win, and the program ends. {s2} One last edit: delete the line that prints the secret. Otherwise, it's not much of a game.

*Animation, slide S5-2 · A full game*
- On "game," (0.88 s) the terminal card (recurring 2) opens on the left, titled *one run*, with `$ cargo run`, `Guess the number!`; on "thirty-three." (3.60 s) `The secret number is: 33`, then the prompt. S2-1's meter (callback) sits small at the right, needle at rest.
- On "Eight," (4.88 s) gold `8`, `You guessed: 8`, and on "small." (5.68 s) `Too small!`, the needle dipping flat. On "Sixty-three," (6.64 s) gold `63`, `You guessed: 63`, and on "big." (7.84 s) `Too big!`, the needle swinging sharp.
- **The device: a felt mute laid over a bad line (`flannel`).** s1 (8.72 s): on "foo." (9.36 s) the prompt, then gold `foo`. On "ignored:" (11.76 s) a strip of soft felt (*illustration*) lays across the `foo` row, as a tuner lays felt across a string to mute it, the `flannel` texture on the strip from 11.76 s to 13.84 s; the needle does not move. On "prompt." (13.84 s) the next `Please input your guess.` prints under it, *ignored, asked again*.
- On "Thirty-three." (14.88 s) gold `33`, `You guessed: 33`, and the needle settles in the centre; on "win," (16.24 s) the green `You win!`; on "ends." (17.60 s) the card's cursor stops.
- s2 (18.64 s): on "delete" (20.16 s) `println!("The secret number is: {secret_number}");` sets at the right and is struck through, and S1-4's peek (callback, plain, without the effect) closes: the tag turns back to `?`. On "game." (23.60 s) caption in gold *delete the peek: the game is done*.

**S5.3: The whole game**
- About thirty lines; all four jobs are here (rustc 1.98.1, rand 0.8):
  ```rust
  use std::cmp::Ordering;
  use std::io;
  use rand::Rng;

  fn main() {
      println!("Guess the number!");

      let secret_number = rand::thread_rng().gen_range(1..=100);

      loop {
          println!("Please input your guess.");

          let mut guess = String::new();
          io::stdin()
              .read_line(&mut guess)
              .expect("Failed to read line");

          let guess: u32 = match guess.trim().parse() {
              Ok(num) => num,
              Err(_) => continue,
          };

          println!("You guessed: {guess}");

          match guess.cmp(&secret_number) {
              Ordering::Less => println!("Too small!"),
              Ordering::Greater => println!("Too big!"),
              Ordering::Equal => {
                  println!("You win!");
                  break;
              }
          }
      }
  }
  ```
- Pick a secret, once, before the loop. Then every round: read a guess and turn it into a number, compare it with the secret, and repeat until the player wins.

*Voiceover (recorded, F20, 16.08 s; cues s1 3.36):*
> And that's the whole game, about thirty lines. {s1} All four jobs are here. Pick a secret, once, before the loop. Then, every round, read a guess and turn it into a number, compare it with the secret, and repeat, until the player wins.

*Animation, slide S5-3 · The whole game*
- On "whole" (0.76 s) the camera pulls back as the whole program sets in two Rust code cards (recurring 1) side by side, small: imports to `.expect(…)` on the left, the `parse` match to the last brace on the right. On "thirty" (2.08 s) a dim caption, *about 30 lines*.
- **The device: four coloured bars drawn down the margin, one per job, the repeat bar enclosing the rest.** s1 (3.36 s): on "All" (3.36 s) S0-1's tool stand (callback) sets along the bottom with its four sockets. Each bar draws as its job is said, and its socket fills: on "Pick" (5.20 s) a short gold bar beside `let secret_number = …`, the *pick* socket filling; on "once," (6.32 s) a small `1×` beside it; on "before" (6.96 s) the bar's end lines up above `loop {`.
- On "every" (8.92 s) a green bar starts at `loop {`; on "read" (9.84 s) a blue bar from the prompt through `read_line`, and on "number," (11.52 s) it extends through the `parse` match, the *read* socket brightening; on "compare" (12.32 s) a violet bar beside `match guess.cmp(&secret_number)` and its arms, the *compare* socket filling.
- On "repeat," (14.08 s) the green bar completes, running from `loop {` to its closing brace in both cards, the *repeat* socket filling; on "wins." (15.36 s) `break;` glows green. All four sockets now hold a tool.

**S5.4: Your turn: when the input runs out** *(pause beat)*
- Question: instead of typing a number, the player presses Ctrl-D, which closes the input. What does the finished game do?
- Answer: it spins forever. `read_line` returns `Ok` with zero bytes, `guess` stays empty, an empty string can't be parsed, so `continue` asks again, and again: about 337,000 prompts a second, in one test.
- The fix, a step beyond the usual game (compiled and tested): keep the byte count, and if it is zero, `break`:
  ```rust
  let bytes = io::stdin().read_line(&mut guess)
      .expect("Failed to read line");
  if bytes == 0 { break; }
  ```

*Voiceover (recorded, F21, 38.61 s; cues s1 13.17 · s2 30.85; pause 9.17–13.17):*
> One last question. Instead of typing a number, the player presses Control D, which closes the input. What does the finished game do? `<gap 4>` {s1} It spins forever. With no input left, read line returns Ok with zero bytes, and guess stays empty. An empty string can't be parsed as a number, so continue asks again, and again: hundreds of thousands of prompts a second. {s2} The fix goes a step beyond the usual game. Keep the number of bytes that read line returns, and if it's zero, break.

*Animation, slide S5-4 · Your turn: when the input runs out*
- On "question." (0.56 s) a gold question card sets in; on "Control" (4.24 s) a key cap `Ctrl-D` sets on it; on "closes" (5.72 s) *which closes the input*; on "finished" (8.00 s) *What does the finished game do?*
- Pause, 9.17–13.17 s: the countdown ring (recurring 4) empties in the top-right corner. Nothing else moves.
- s1 (13.17 s): on "spins" (13.41 s) the terminal card (recurring 2) opens on the left and `Please input your guess.` rows start to scroll up it, and S4-1's playhead (callback) runs and jumps on a small stave beside it without stopping. The reason builds as a chain on the right: on "zero" (18.77 s) `read_line` *returns* `Ok(0)`; on "empty." (20.85 s) the string strip (recurring 5) `guess` as a bare pair of brackets; on "parsed" (23.41 s) *parse fails*, red; on "continue" (25.25 s) `continue` *⇒ ask again, forever*.
- **Prompts too fast to read (`speckle`).** On "hundreds" (27.89 s) the scrolling rows speed up until they break into specks, the `speckle` effect on the terminal card from 27.89 s to 30.25 s; caption *≈ 337,000 prompts a second, in one test*.
- **The device: the byte count as the way out.** s2 (30.85 s): on "Keep" (33.89 s) a Rust code card (recurring 1) sets at the bottom right with the three-line fix, titled *an extra, beyond the usual game*; on "bytes" (34.69 s) `bytes` takes a gold fill; on "zero," (37.45 s) `bytes == 0` rings; on "break." (37.89 s) `break;` lights green and the playhead leaves through S4-2's exit (callback); caption *0 bytes means the input has ended*.

---

## S6. Outro (~0.5 min) *[p. 45]*

**S6.1: Every line earns its place**
- What one small game needed:
  - variables, mutable only when marked (`let mut guess`);
  - shadowing, to turn text into a number under the same name (`let guess: u32`);
  - `Result`, handled with `expect` or with a `match` (`Err(_) => continue`);
  - an enum and a `match`, for comparing (`Ordering::Less => …`);
  - a crate from outside, and a trait to call its methods (`use rand::Rng;`);
  - a loop, with `break` to finish and `continue` to carry on (`loop · break · continue`).
- About thirty lines, and every one earns its place.

*Voiceover (recorded, F22, 28.08 s; cues s1 24.40):*
> Look back at what one small game needed. Variables, mutable only when marked. Shadowing, to turn text into a number under the same name. Result, handled with expect, or with a match. An enum and a match, for comparing. A crate from outside, and a trait to call its methods. And a loop, with break to finish and continue to carry on. {s1} About thirty lines, and every one earns its place.

*Animation, slide S6-1 · Every line earns its place*
- On "Look" (0.00 s) a plain frame of six strings (*illustration*) stretches across the screen, each string slack and grey.
- **The device: six strings brought to pitch, one per idea.** Each string draws taut as its idea is named, and a small card hangs from it in its colour with its code: on "Variables," (3.04 s) blue, *variables* `let mut guess`; on "Shadowing," (6.24 s) violet, *shadowing* `let guess: u32`, with a thumbnail of S3-1's dust sheet (callback); on "Result," (10.32 s) red, *Result* `Err(_) => continue`; on "enum" (14.24 s) gold, *enums and match* `Ordering::Less => …`, with S2-1's meter (callback); on "crate" (17.04 s) teal, *a crate and a trait* `use rand::Rng;`, with S1-2's tool roll (callback); on "loop," (20.80 s) green, *loops* `loop · break · continue`, with S4-1's repeat signs (callback).
- s1 (24.40 s): on "About" (24.40 s) the closing line sets under the frame, *About thirty lines, and every one earns its place.*; on "every" (26.16 s) all six strings shimmer once together and fall still on "place." (27.36 s). Nothing moves after.

---

## Appendix A: Facts and corrections

**Tool versions.** Every program, run, error and panic on screen is the old deck's, captured with rustc and cargo 1.98.1 (2026-09-01), edition 2024, against rand 0.8 from the local cache (`--offline`, nothing downloaded), as the old outline records. Messages are trimmed as the old deck trimmed them; nothing was re-run for this outline.

**Corrections from the old outline's "Checked against today's tools" that bear on this video's screen:**
1. **Why the pin matters** (item 2). rand 0.10 spells the secret line `rand::rng().random_range(1..=100)` with `use rand::RngExt;`; both were compiled from the cached crate. S1.1 shows it as the last step, as the old deck did.
2. **Today's compiler text** (item 3). The mismatched-types error adds `note: method defined here`, pointing into `core/src/cmp.rs` (S2.4 shows the `note:` line, trimmed). Panics now show the thread id: `thread 'main' (20538317) panicked at src/main.rs:22:47:` (S4.1); the id varies from run to run, and the card says so.
3. **The blank line after "You guessed"** (item 4). `read_line` keeps the newline, so the one-guess program prints a blank line after the guess; S0.1's run shows it, and S3.4 shows it gone once `guess` is a number.
4. **What `parse` rejects for a `u32`** (item 6). `quit` and `-5` give `InvalidDigit` (a `u32` has no minus sign); `5000000000` gives `PosOverflow`; an empty line gives `Empty` (S3.5, S4.1; `Empty` is named only by the voice's "an empty string can't be parsed" in S5.4).
5. **End of input loops forever** (item 7). In the finished game, closing input makes `read_line` return `Ok(0)` with an empty string; `parse` fails, `continue` runs, and the prompt prints forever: about 337,000 lines in one second when tested. The fix (keep the byte count and `break` when it is 0) was compiled and tested; the screen labels it *an extra, beyond the usual game* (S5.4).
6. **"The Rust team provides rand"** (item 8). rand is maintained by its own project; the voice calls it "a widely used crate" (F01).
7. **Leaving out `use rand::Rng;`** (item 9). The real error, trimmed as the old deck trimmed it, is in S1.2.
8. **Real runs used on screen** (item 10). Secret 23 with input `  76` (S3.4: `Too big!`, and no blank line). The full game uses secret 33 with inputs 8, 63, `foo` and 33 (S5.2). Typing `quit` in the looping `expect` version panics at `src/main.rs:22:47` with `ParseIntError { kind: InvalidDigit }` (S4.1). The secret-printing runs show 23 and 63 (S1.4), and the loop run uses secret 63 (S4.1).
9. **Print glitch** (item 11). The source's example of an unparseable string has a broken glyph; the video uses `-5`, `5000000000`, `quit` and `foo` instead.

**Real outputs used on screen (rustc/cargo 1.98.1):**

| Slide | Input | Output (as shown) |
|---|---|---|
| S0.1 | the one-guess program, typing `6` | `Guess the number!`, `Please input your guess.`, `6`, `You guessed: 6`, a blank line |
| S1.2 | `gen_range` without `use rand::Rng;` | ``error[E0599]: no method named `gen_range` found for struct `ThreadRng` `` … `1 + use rand::Rng;` (trimmed) |
| S1.4 | printing the secret, two runs | `The secret number is: 23`; `The secret number is: 63` |
| S2.4 | comparing a `String` with the secret | `error[E0308]: mismatched types`, `--> src/main.rs:23:21`, ``expected `&String`, found `&{integer}` ``, `arguments to this method are incorrect`, `note: method defined here` (trimmed) |
| S3.4 | secret 23, typing `  76` | `You guessed: 76`, `Too big!` |
| S3.5 | typing `-5` | `Please type a number!: ParseIntError { kind: InvalidDigit }` (trimmed) |
| S3.5 | `5000000000` | `PosOverflow` (named, not shown as a full message) |
| S4.1 | secret 63, typing 50 and 40 | `Too small!`, `Too small!` |
| S4.1 | typing `quit` | `thread 'main' (20538317) panicked at src/main.rs:22:47:` / `Please type a number!: ParseIntError { kind: InvalidDigit }` |
| S5.2 | secret 33: 8, 63, `foo`, 33 | `Too small!`, `Too big!`, a fresh prompt, `You guessed: 33`, `You win!` |
| S5.4 | the finished game with input closed | `Please input your guess.` repeated, ≈ 337,000 a second in one test |

**Not real output, and labelled so:** the docs page in S1.4 (*sketch*); the `Ok(76)` and `Err(…)` pills (S3.3, S5.1: *for example*); the two type chips of S1.2 (*sketch*); the ghost blank row in S3.4 (*as before*).

**Illustrations, not from the source.** Each is labelled where it could be mistaken for data: the tool stand (S0-1, S5-3); the pin block (S0-2); the thread line, the operating-system box and the tuning fork (S1-1, S1-4, S2-3); the tool roll and bench (S1-2, S6-1); the runs of keys (S1-3); the meter (S2-1, S2-3, S3-4, S5-2, S6-1); the compiler's checklist (S2-2); the dust sheet (S3-1, S6-1); the digit-slot box (S3-5); the stave, repeat signs, playhead and final bar (S4-1, S4-2, S5-1, S5-4, S6-1); the felt strip (S5-2); the frame of strings (S6-1).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used. `tools/gen-narr.mjs` (`SPOKEN`) supplied thread R-N-G, R-N-G, C-M-P, I-thirty-two, U-thirty-two and U-sixty-four; the rest were written that way in the script (`narration/main/F*.txt`). Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| `Cargo.toml` | "Cargo dot toml" | F01, F03 |
| `thread_rng` | "thread R-N-G" | F03 |
| `Rng`, `rng` | "R-N-G" | F03, F04, F06 |
| `use rand::Rng` | "use rand colon colon R-N-G" | F04 |
| `gen_range` | "gen range" | F03–F06 |
| `random_range` | "random range" | F03 |
| `0.8`, `0.10` | "zero point eight", "zero point ten" | F03 |
| `1..=100` | "one dot dot equals a hundred" | F05 |
| `1..100` | "one dot dot a hundred" | F05 |
| `cargo doc --open` | "cargo doc dash dash open" | F06 |
| `cmp` | "C-M-P" | F07 |
| `guess.cmp(&secret_number)` | "guess dot C-M-P, with a reference to the secret number" | F07 |
| `String::new` | "String new" | F10 |
| `i32` | "I-thirty-two" | F10, F13 |
| `u32` | "U-thirty-two" | F11, F13, F15 |
| `u64` | "U-sixty-four" | F13 |
| `guess.trim().parse().expect(…)` | "guess dot trim, dot parse, dot expect" | F11 |
| `guess_str`, `guess_num` | "guess str", "guess num" | F11 |
| `-5` | "minus five" | F15 |
| `5000000000` | "five billion" | F15 |
| `InvalidDigit`, `PosOverflow` | "an invalid digit", "positive overflow" | F15 |
| Ctrl-C, Ctrl-D | "Control C", "Control D" | F16, F21 |
| `Ok(num)` | "Ok of num" | F18 |
| `_` | "the underscore" | F18 |
| `read_line` | "read line" | F21 |

## Appendix C: Build plan

A Remotion project in `products/a-number-to-guess/part2/video/`, from the Remotion kit, with the recorded audio instead of new TTS:
1. **Copy the kit** from `products/verified-rust/kit/remotion`: `package.json`, the Remotion config, `src/kit.tsx` (palette `C`, `secF` time keys, `useS`, `In`, `Card`, `Chip`, `Arrow`, `Num`, `Ring`), `src/chrome.tsx`, `src/lib.tsx`, `src/fx.tsx` (`Fx`, `Illus`), `src/Main.tsx` / `Root.tsx` / `index.ts`, `src/timeline.mjs`, and `tools/` (`frame.mjs`, `meta.mjs`, `stills.mjs`). The palette is the kit's `C` unchanged, the series roles in §0 mapped onto it, plus one added constant for the terminal ground, #111318.
2. **The shared Rust kit, `src/rust.tsx`,** the same file as in the other nine Rust videos, replacing `verus.tsx`: the Rust highlighter (from `verus.tsx`'s `paintRust`, recoloured: keywords violet, types teal, numbers and strings gold, macros and called functions blue, comments dim); `RustCard` (recurring 1); `TermCard` (recurring 2); `RustcMsg` (recurring 3: header, `-->` line, gutter, source line, carets and their labels drawn left to right, `= help:` / `help:` / `note:`). A `motifs.tsx` for this video adds `StringStrip` (recurring 5, with `·`, `\n` and `\r` cells) and the workshop pieces (tool stand, pin block, tuning fork, meter, key run, tool roll, dust sheet, felt strip, stave with repeat signs and playhead).
3. **Audio.** Copy `deck/audio/F01.mp3 … F22.mp3` unchanged into `video/public/audio/`.
4. **Timing.** Build `video/src/timing.json` from the 22 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F22`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between the end of one voice and the start of the next (no end holds). Each animation step is keyed by a cue name (`'s2'`) or by a recorded time key (`'15.68s'`, the word's start as written in this outline); a helper `at('shadows', 15.68)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks the outline's time.
5. **Pauses.** F05 has a 4.0 s gap at 13.087–17.084 s, F15 at 3.971–7.968 s, F21 at 9.169–13.166 s. The countdown ring runs exactly over each; every other element in those scenes is frozen for the gap's duration, and nothing else is drawn in the top-right corner while the ring is up.
6. **Heavy effects** (`@remotion/effects/<name>`, through `Fx` / `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), each gated to its window and layer:
   - `lightLeak` (S1-4, F06): over the fork and its tag only, 4.56–6.88 s, easing in and out;
   - `burlap` (S3-1, F11): on the dust sheet only, 20.48–23.12 s; after the window the sheet is a flat grey shape in plain DOM;
   - `pixelDissolve` (S3-2, F12): on the two space cells and the `\n` cell only, 16.16–17.28 s;
   - `barrelDistortion` (S3-5, F15): on the `u32` box and its number only, 23.75–25.17 s, out and back;
   - `flannel` (S5-2, F19): on the felt strip over the `foo` row only, 11.76–13.84 s; the strip stays as a flat shape afterwards;
   - `speckle` (S5-4, F21): on the terminal card only, 27.89–30.25 s.
   **Their parameters are unchecked;** read each `.d.ts` before building, and test each on a full-size still before building the scene round it. None falls inside a pause.
7. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, the top-right corner clear while the ring is up, no series line anywhere, code and output exactly as in Appendix A); then render to `out/too-big-too-small.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 10:22.
8. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

### Build notes (Remotion storyboard, 2026-12-11)

Built in `video/src/scenes/s0–s6.tsx` and `video/src/motifs.tsx` on the shared Rust kit (`rustkit.tsx`, `kit.tsx`), not the `rust.tsx`/`TermCard`/`RustcMsg` names planned in step 2. Deviations from the slide animations above:
- **Heavy effects, as built:** `lightLeak` (S1-4) runs on a copy of the fork layer laid over the plain one, at 80 % with a soft radial mask (progress 0→1 over 4.56–6.88 s, seed 3), because at full strength the leak filled its whole rectangle opaque; `burlap` (S3-1) amount 0.75, size 5, on the sheet 20.48–23.12 s, then a flat sheet; `pixelDissolve` (S3-2) progress 0→1, 48×10 cells, feather 0.15, on the space and `\n` cells only; `barrelDistortion` (S3-5) amount 0.75·sin(πt), clamped to 0–1, on the `u32` box 23.75–25.17 s; `flannel` (S5-2) amount 0.85, size 40, felt colours #8b5a44 / #3a2219, on the strip 11.76–13.84 s, then flat; `speckle` (S5-4) density 0.15–0.9 and size 3–16 px over 27.89–30.25 s on the terminal. Each checked at the first, middle and last frame of its window.
- **S3-5:** `5000000000` has ten digits, the same as the slot count (`4294967295` also has ten), so it does not run "one digit more than the slots": it fills all ten, the walls bulge, and after the bulge its leading `5` turns red (bigger than the `4` a `u32` allows). A caption *a minus sign is an invalid digit for a u32* sits under the box from "invalid" until "big,".
- **S2-2:** the code card keeps fixed line spacing, so on "arms." each arm row takes a faint band instead of parting; *pattern*, *=> arrow* and *code to run* are labelled to the right of the card (no leader lines across the code); *one arm* is a bracket at the card's left.
- **S5-1:** the card has no `loop` line, so on s2 a dim `loop { …` marker sets above the card; the playhead jumps to it on "continue". The `num` label sits under the `76`.
- **S5-4:** the reason chain sits top right (after the ring has gone), with *stays empty* beside the bare-bracket strip; the terminal is drawn locally (rows scroll at one per 8 frames, then fast from "hundreds").
- **Review round (layout):** S1-4 (F06) spreads over the full frame: larger fork, two run terminals stacked, the docs part with bigger chips and a taller browser page. S4-3 (F17) has a wider stave lower in the frame, with larger labels. S5-1 (F18) has a larger centred card (code 32 px), with captions and the terminal under it. The `Ok`/`Err` pills enter along their own rows from the card's right edge, so they never cross code. The `…` inside `Err(…)` fades in place. The `continue` playhead lands just above the `loop { …` marker, not through it.
- **S6-1:** the six cards sit at the right end of their strings, on the same rows, with small callback icons (sheet, meter, roll, repeat signs) inside the cards, rather than hanging under the strings.
- **Small additions in plain English:** S0-1 marks the blank output row with a dashed box, *a blank line*; S2-1 *an enum: one of a fixed set of variants*; S3-4 *trim: the whitespace drops away*, *parse: one number, no cells*, *no newline inside*; S4-1 *the body, played again*; S3-2 *whitespace off both ends*.
- **Colours:** strings use the series' soft gold (`R.str`); the rose of `\n`/`\r` cells is #f08cb0 (`ROSE` in motifs.tsx); S0-2's stops are gold, violet, blue, green, red.

## Appendix D: Decisions

- **Title.** *Too Big, Too Small*, the old deck's title, kept: the recorded voice says it (F02). The old outline's alternative, *Match, Loop, Win*, is not used.
- **Recorded lines that break a rule:** none. F01 recaps the program it starts from, which S0.1 shows in full, so nothing depends on another video. F14's "the blank line that used to follow you guessed" refers to S0.1's run, which shows that blank line. F04's "Traits are a big topic of their own" points nowhere specific. F21's "The fix goes a step beyond the usual game" is said, and shown, as an extra. The voice names no person, book, chapter or other video.
- **On screen versus the old reveal.js deck:**
  - No series line anywhere; the title card is the title and the five stops.
  - **S0.1's run shows the blank line** after `You guessed: 6` (the old deck stopped at that line). It is real output (Appendix A, item 3) and gives S3.4's "used to follow" its antecedent within this video.
  - The old four pills (F01) become a tool stand with sockets; the old five stops (F02) become tuning pins; the old marked spans (F03) gain the thread, the seed and the struck fork; the old trait box (F04) becomes a tool roll that rolls up when the `use` line goes; the old number lines (F05) become runs of keys (so no filled-and-open dots repeat the market video's version ruler); the old two terminals (F06) gain the `lightLeak` and a docs page built from the code's names.
  - The old enum box (F07) gains a tuning meter; the old rules card (F08) gains the compiler's checklist; the old arrows and marks (F09) become one pill tried against each arm; the old two cards (F10) gain traces back to where each type came from.
  - The old shadowing card (F11) gains a dust sheet with `burlap`; the old cell rows (F12) keep their cells and gain the `pixelDissolve`; the old cards (F13) gain the travelling type tag; the old green note (F14) gains the folding ghost row; the old panic line (F15) gains the digit-slot box and the `barrelDistortion`.
  - The old loop and break pictures (F16, F17) become repeat signs and a playhead; the old notes (F18) gain the unwrapped `Ok`; the old red box round `foo` (F19) becomes a felt mute with `flannel`; the old coloured bars (F20) are kept and fill S0-1's sockets; the old endless prompts (F21) gain the `speckle`; the old six cards (F22) hang from six strings.
- **Colours.** The old deck drew types in #5fd3e0 and ink in #ebe7e0; the kit's teal #5ec4b6 and text #f3efe6 are used instead. **Strings** stay gold, the literal colour, because the old Rust decks had no separate string colour (`str || num` ⇒ gold in each `storyboard/frames.js`). The four jobs keep the old deck's colours (read blue, pick gold, compare violet, repeat green).
- **Heavy effects.** All six were allotted to this video; each sits where its meaning is the slide's idea: `lightLeak` the deliberate peek, `burlap` the shadowed name out of sight, `pixelDissolve` what `trim` removes, `barrelDistortion` a number too big for its type, `flannel` bad input muted, `speckle` prompts too fast to read.
- **The old outline's open decisions that touch this video:**
  - *Titles*: settled by the recording (*Too Big, Too Small*).
  - *Pause 3 in Part 2* (end of input, or "type foo: what happens?"): the end-of-input question is recorded (F21) and kept; S5.2 already shows `foo` being ignored, so the simpler question would have repeated it.
  - *The rand 0.10 aside*: recorded as the last step of F03 and kept, as a dim note; it is not the main idea of any slide here.
- **Device collisions avoided.** The market stall's devices (crates, price board, order slip, ruler with filled and open ends, awning tags) are not used; the meter, fork, tool roll, key runs, dust sheet, felt and stave are this video's alone. The playhead and repeat signs are one device (S4-1) with named callbacks, not a reused conveyor or a lap counter.

## Appendix E: Coverage

| Frame | Slide | Old outline beat (`frames.js` `b`) | PDF pages |
|---|---|---|---|
| F01 | S0.1 | 1 (cold open) | 39 (the program so far) |
| F02 | S0.2 | 1 (title card) | — |
| F03 | S1.1 | 2 (`thread_rng`, `gen_range`; the 0.10 aside) | 39–40 (extended; Appendix A) |
| F04 | S1.2 | 2 (`use rand::Rng;`, the trait) | 39–40 (extended; Appendix A) |
| F05 | S1.3 | 2 (pause 1) | 40 (extended) |
| F06 | S1.4 | 2 (printing the secret, `cargo doc --open`) | 39–40 |
| F07 | S2.1 | 3 (`Ordering`, `cmp`) | 40 |
| F08 | S2.2 | 3 (`match`, arms) | 40–41 |
| F09 | S2.3 | 3 (50 against 38) | 41 |
| F10 | S2.4 | 3 (E0308) | 41 |
| F11 | S3.1 | 4 (shadowing) | 41 |
| F12 | S3.2 | 4 (`trim`) | 41 |
| F13 | S3.3 | 4 (`parse`, `u32`, inference) | 41–42 |
| F14 | S3.4 | 4 (a run with `  76`) | 42 |
| F15 | S3.5 | 4 (pause 2) | 42 (extended; Appendix A) |
| F16 | S4.1 | 5 (`loop`, Ctrl-C, `quit`) | 42–43 |
| F17 | S4.2 | 5 (`break`) | 43 |
| F18 | S5.1 | 6 (`match` on `parse`, `continue`) | 43–44 |
| F19 | S5.2 | 6 (a full game; delete the peek) | 44 |
| F20 | S5.3 | 6 (the whole program) | 44–45 |
| F21 | S5.4 | 6 (pause 3; the end-of-input fix) | 45 (extended; Appendix A) |
| F22 | S6.1 | 7 (outro) | 45 |

Not used, as in the old deck: the source's pointers to later chapters (traits, enums, error handling, integer types), its broken-glyph unparseable example, and its full-program listing before the secret line is deleted.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (the Rust code card, the terminal card, the compiler message card, the countdown ring, the string strip) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | a tuner's tool stand, one socket filled and three empty | — |
| S0-2 | the title sharp and flat; five tuning pins turned as their stops are named | — |
| S1-1 | a generator on a thread, seeded; a tuning fork struck to a pitch not yet shown | — |
| S1-2 | a tool roll that `use` unrolls on the bench, rolling up when the line goes | — |
| S1-3 | a range as a run of keys, its last key in or out (pause ring) | — |
| S1-4 | light leaking over the hidden secret (callback S1-1); a docs page built from the code's names | `lightLeak` |
| S2-1 | a tuning meter with three zones: flat, in tune, sharp | — |
| S2-2 | arm anatomy boxed; the compiler's checklist of variants ticked against the arms | — |
| S2-3 | one value tried against each arm in turn (callbacks S1-1, S2-1) | — |
| S2-4 | each inferred type traced back to where it came from | — |
| S3-1 | the old name under a sacking dust sheet, the new one in front | `burlap` |
| S3-2 | whitespace dissolving off both ends of the strip | `pixelDissolve` |
| S3-3 | a type annotation travelling across the comparison to the secret | — |
| S3-4 | the old blank row as a ghost that folds shut (callback S2-1) | — |
| S3-5 | a sign with no slot; a number too big bulging its box (pause ring) | `barrelDistortion` |
| S4-1 | the loop's braces as repeat signs, a playhead playing the body again | — |
| S4-2 | the playhead leaving through the repeat's final bar (callback S4-1) | — |
| S5-1 | the number unwrapped from `Ok` and handed to `guess`; `continue` jumping back (callback S4-1) | — |
| S5-2 | a felt mute laid over the bad line, the meter narrowing in (callbacks S2-1, S1-4) | `flannel` |
| S5-3 | four coloured bars down the margin filling the tool stand's sockets (callback S0-1) | — |
| S5-4 | prompts too fast to read; the byte count as the way out (pause ring; callbacks S4-1, S4-2) | `speckle` |
| S6-1 | six strings brought to pitch, one per idea (callbacks S1-2, S2-1, S3-1, S4-1) | — |
