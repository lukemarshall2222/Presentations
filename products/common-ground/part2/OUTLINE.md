# The Last Line Returns
### Functions, expressions and control flow in Rust: `fn` and parameters, statements and expressions, blocks and return values, why one semicolon matters, comments, `if` as an expression, and the three loops, `loop`, `while` and `for`
*An explainer for the second half of "Common Programming Concepts" in* The Rust Programming Language, *3rd edition (Rust 1.85, edition 2024), `material/The-Rust-PL.pdf`, PDF pp. 56–68: functions, parameters, statements and expressions, functions with return values, comments, `if` expressions, `else if`, `if` in a `let`, repetition with `loop`, values from loops, loop labels, `while`, `for` and ranges, and the closing practice ideas. Every program, output and compiler message on screen is the old deck's, from real runs with rustc and cargo 1.98.1 (Appendix A).*

A rendered video (Remotion, 1920×1080) of 23 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 23 files `F01.mp3` … `F23.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no series line, no "part 2 of 2", nothing that says "last time" or "as we saw". The screen never says "the book", "chapter", "appendix", "listing" or a section name; page tags like *[pp. 63–64]* are production notes only. The recorded voice refers only to "the end" of this video (F01) and "the start" of it (F10); the closing practice ideas are said as "things to try" (Appendix D).
- **No people.** The recorded voice names none ("people", "Rust programmers" and "the people who will use it" are roles). The canal is drawn empty: water, locks, gates, boats, signposts, never a figure.
- **Forward references are dropped** on screen. The voice mentions `match` (F13) and a `let` in the condition of an `if` or `while` (F06) as other features; the screen shows the old deck's one-line band for `match` and the compiler's own note, and nothing more.
- **Code is exact.** Every Rust snippet, command, terminal line and compiler message on screen is the one the old deck showed, which came from real runs with rustc/cargo 1.98.1 (old outline, *Corrections and additions*). Compiler messages keep rustc's layout (gutter, `-->` path, carets and labels, `help`, `= note`); the old deck's line wraps, made to fit a 1000-pixel sketch, are undone, and nothing else is changed. Anything drawn that is not real output is labelled: the canal pictures (*illustration*), the worked counting on the pause answers (*worked by hand*). No version number is shown.
- **The voiceover is fixed.** Same 23 frames, same order, same words, same durations, same cue times; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (24.96 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "semicolon." (10.72 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, a 200 ms advance, no end holds).
- **Three pause beats** (S1.6 F08, S2.4 F15, S3.7 F22), found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring in the top-right corner; the question stays still, nothing else moves during the gap, and nothing else sits in the top-right corner while the ring is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S3-2 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: a semicolon closing the gate a value should leave by, a call finding a definition further down, types fixed at a function's edges, an action that carries nothing next to a value that is carried, a block letting out its last line, the compiler's view ending at `//`, a condition that must be a `bool`, the arms after the first true one never reached, two arms that must pour one type, a loop that never ends until it is interrupted, a `break` that carries a value out, a labelled `break` leaving two loops, an index walking off a shrunk array. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below and the callbacks named as callbacks (S1.6 recalls S1.5's chamber and S0.1's stop plank; S1.8 recalls S0.1's stop plank; S2.4 recalls S2.3's basin; S3.2 recalls S3.1's basin; S3.7 recalls S3.6's flight; S4.1 recalls S0.2's map and S0.1's stop plank).
  - The metaphor world of this video is **a canal with locks**: a function or a block is a lock whose out-gate lets its value go; a semicolon is a stop plank dropped into that gate; a condition is a gate that opens only on a `bool`; a loop is a basin a boat circles; a range is a flight of numbered locks; the last lock lets the boat out. Plain code motion (a caret under an error, a line lighting, a value moving to a name) needs no world. Nothing is drawn from the other worlds of these Rust videos (a campsite, a market stall, a piano tuner's workshop, a classroom, moving house, a bicycle-share scheme, a cutting room, a drawing office, a driving school) or of earlier videos (control tower, search parties, workshop, studio, theatre, weather, sport, optics, post office, bank, garden, harbour, lab bench, railway, library, hotel, museum, border, kitchen, carpenter, shipping port, print shop, translation bureau, dry cleaner, mountain trail): no containers, cranes or quays from the port, no signals, loading gauges or buffer stops from the railway.
  - Nothing repeats the signature devices of earlier videos: no conveyor, staircase (the lock flights here are never drawn as steps to climb), lidded boxes, claim tickets, plate dispenser or *VERIFIED* stamp; no loop unrolled towards a horizon; no lap tally or split-flap board.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `linearProgressiveBlur` (S1-9): a line's copy as the compiler reads it, sharp up to `//` and blurring away to the end of the line: the part it ignores;
    - `chromaticAberration` (S2-1): `number` in `if number {` with its colour channels pulled apart, an integer that would have to be read as something else; they snap back as the compiler refuses to guess;
    - `curves` (S2-2): a tone curve pulling every arm after the first true one down into shadow: never checked;
    - `tear` (S2-3): the basin's one type plate tearing in two when the arms would pour an integer and a `&str`;
    - `rainFall` (S3-1): rain over a basin a boat circles forever, falling until Ctrl-C;
    - `lightning` (S3-5): the one fault beat, striking the empty mooring a stale index walks to.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D, camera push-ins). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** ⇒ for steps, never ⟹; 1/2, never ½. Inside code and output, every character stays exactly as rustc and the program print it (`->`, `!=`, `..`, `'counting_up`, `^^^`).

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 11:52.5 of recorded speech (712.5 s over 23 frames, including three 4 s pauses), about **12:07** with ~0.65 s per scene for tails and gaps. 5 sections, 23 slides. |
| **Assumed audience** | Someone who has programmed in another language and has just installed Rust and run `cargo run`; who knows `let`, `mut` and the basic types (`i32`, `bool`, `char`, `()`), which the voice uses as known. No knowledge of ownership, traits or the standard library is assumed. |
| **Thesis** | Rust is built from expressions: a block has a value, a function returns the value of its last expression, `if` picks a value, and `loop` can hand one back; a semicolon turns an expression into a statement, which has none. |
| **One-line answer** | Types at a function's edges; the last line returns, unless a semicolon makes it a statement; `if` is an expression whose arms share one type; `loop` until `break`, `while` a condition holds, `for` over each element or a range. |

**Terminology (all already in the recorded voiceover; on screen each is named once, when it first appears):**
- **Function, `fn`, `main`, snake case; signature; parameter, argument.**
- **Statement** (performs an action, no value); **expression** (evaluates to a value); **block** (`{ … }`, an expression).
- **Return value, `->` (return type), `return`.** **Unit value** `()` ("empty parentheses").
- **Comment** `//`; **doc comment** `///` (named only).
- **`if` expression, condition, arm, `else`, `else if`;** `match` (named only).
- **`loop`, `break`, `continue`; Ctrl-C; loop label** (`'counting_up`); **`while`; `for`; range** (`1..4`), **`.rev()`.**

### Notation on screen
- **Code in JetBrains Mono with ligatures off,** so `->`, `!=`, `+=` and `..` look as typed. At most 13 lines in a code card at full size (`loop` with a value, S3.2); the 19-line labelled-loop program (S3.3) sits at a smaller size in a tall card.
- **Numbers in captions** are plain: `6 % 4 is 2`, `2..5 is 2, 3, 4`. In code they are exactly as written.
- **Captions are plain English,** at most ~3 lines beside a card. Lists build one item at a time.
- **Spoken forms** (Appendix B): "plus one" (`plus_one`), "a pair of empty parentheses" (`()`), "counting up" (`'counting_up`), "one dot dot four" (`1..4`), "control C" (Ctrl-C). The screen always writes the code form.

### Visual language
- **Ground and type,** from the Remotion kit (`kit.tsx` `C`): ground #16181d, panels #1f232b, warm white text #f3efe6, dim text #a3a9b6, Figtree for words, JetBrains Mono for code. Terminal panels sit on a darker ground, #0f1115.
- **One palette for the ten Rust videos,** with the kit's hex values:
  - **Rust keywords** violet #b39dff (`fn`, `let`, `mut`, `if`, `else`, `loop`, `while`, `for`, `in`, `break`, `continue`, `return`, `true`);
  - **types** teal #5ec4b6 (`i32`, `char`, `bool`, `&str`, `-> i32`);
  - **values and literals** gold #ffbf5e (numbers, `'h'`); **strings** gold #ffbf5e as well, as the old deck drew them;
  - **functions and macros** blue #6aa9ff (`main`, `plus_one`, `another_function`, `println!`, `print!`, `rev`);
  - **loop labels** orange #e08a5b (`'counting_up`), as the old deck gave them their own colour;
  - **comments** dim #a3a9b6; **compiler errors** red #ff6b6b; **warnings** gold #ffbf5e; **success, checked answers** green #5fd99a; rustc's secondary labels blue #6aa9ff, its `help` lines green;
  - **illustrations** in slate #9aa3b5 line work, with the canal's own accents (water #2b4a5e, lock walls #5a5f6b, balance beams #c9a45a), kept to the drawings, never used for code.
  - The countdown ring is amber, the kit's #ffbf5e, and appears only on the three pause slides.
- **The canal is drawn flat, from above or side-on:** water as a calm blue band, lock chambers as rectangles between two pairs of mitre gates (chevrons), boats as small rounded hulls with a value painted on the deck in its colour. No people, no boat names other than code.
- **The ground stays calm.** Cards are rounded; the camera moves only where a slide's animation says so.

### Recurring elements
1. **The Rust code card.** A dark panel (#1f232b) with Rust coloured token by token (roles above), a thin line-number gutter, and line highlights that slide in from the gutter. Every slide that shows Rust uses it.
2. **The terminal card.** A darker panel (#0f1115) headed *terminal* with three dim dots; `$ ` prompts dim, program output warm white. It shows only real output from the old deck.
3. **The compiler message card.** rustc's message as rustc prints it: `error[E…]: …` header in red, ` --> src/main.rs:L:C` dim, the gutter (`7 |`) dim, source lines white, primary carets `^^^` and their label red, secondary markers `---` and their labels blue, `help:` green, `= note:` dim. Carets draw left to right when they first appear. Used in S0.1, S1.4, S2.1, S2.3.
4. **The countdown ring.** Amber, top-right, empties over exactly 4 s with a soft *tick* on 4, 3, 2, 1; it runs only through the `<gap 4>` of S1.6, S2.4 and S3.7. Nothing else is in the top-right while it is up.
5. **The lock.** A function or a block drawn as one lock chamber (*illustration*): an in-gate on the left where its inputs enter, an out-gate on the right through which its value leaves on a boat. A boat with an empty deck is the unit value `()`. First drawn in S0.1; appears in S1.5, S1.6, S1.7 (two chambers and a bywash), S1.8 and S4.1.

### Running examples (all from the old deck)
- **`plus_one`** (S0.1, S1.8), the cold open's one semicolon and its explanation.
- **`another_function`, `print_labeled_measurement`** (S1.1, S1.2); **`five`** (S1.7).
- **The block `{ let x = 3; x + 1 }`** (S1.3, S1.5, S1.6).
- **`number`** (S2.1–S2.3): 3, 7, 6 and `if condition { 5 } else { 6 }`.
- **`counter`, `'counting_up`, the countdown** (S3.2–S3.4, S3.6), and **`a = [10, 20, 30, 40, 50]`** (S3.5).

### Pause beats (4 s countdown ring)
1. **S1.6, one more semicolon.** `let y = { let x = 3; x + 1; }; println!("{y}");` *What is y? Does the print still work?* *(y is the unit value, the empty parentheses: the block's last line is now a statement, so the block has nothing to give. And the print doesn't compile: the unit value can't be printed with plain curly brackets, because it doesn't implement Display; `error[E0277]`.)*
2. **S2.4, a missing else.** `let x = 5; let n = if x > 0 { 1 } else if x < 0 { -1 };` *Does this compile?* *(No: `if` may be missing an `else` clause (E0317). When x is zero neither arm runs, and an `if` with no `else` evaluates to the unit value; `n` can't be an integer some of the time and the unit value the rest. Add `else { 0 }` and it compiles.)*
3. **S3.7, count down.** `for n in (2..5).rev() { print!("{n} ") }` *What does it print?* *(4 3 2. The range stops before five, so it's 2, 3, 4, and `rev` runs it backwards.)*

---

## S0. Cold open (~0.9 min) *[pp. 59–60]*

**S0.1: One semicolon**
- A function that adds one: it takes an `i32`, promises to give back an `i32`, and its body is `x + 1;`, with a semicolon.
  ```rust
  fn main() {
      let x = plus_one(5);

      println!("The value of x is: {x}");
  }

  fn plus_one(x: i32) -> i32 {
      x + 1;
  }
  ```
- It doesn't compile:
  ```text
  error[E0308]: mismatched types
   --> src/main.rs:7:24
  7 | fn plus_one(x: i32) -> i32 {
    |    --------            ^^^ expected `i32`, found `()`
    |    |
    |    implicitly returns `()` as its body has no tail or `return` expression
  8 |     x + 1;
    |          - help: remove this semicolon
  ```
- One semicolon is the whole difference; the reason says a lot about how Rust is built.

*Voiceover (recorded, F01, 33.28 s; cues s1 11.92 · s2 24.96):*
> Here's a function that adds one to a number. It takes an i32, promises to give back an i32, and its body is x plus one, followed by a semicolon. {s1} It doesn't compile. Mismatched types: the function should give back an i32, and instead it gives back a pair of empty parentheses. And the help line says: remove this semicolon. {s2} One semicolon is the whole difference. By the end, you'll know exactly why, and the reason says a lot about how Rust is built.

*Animation, slide S0-1 · One semicolon*
- On "function" (0.64 s) the code card (recurring 1) sets in on the left. On "i32," (3.68 s) `x: i32` lights teal; on "promises" (5.04 s) `-> i32` lights teal; on "body" (8.00 s) line 8, `x + 1;`, lights.
- **The device: a semicolon dropped into the out-gate like a stop plank.** On "adds" (1.12 s) the lock (recurring 5) draws on the right: in-gate marked `x: i32`, out-gate marked `-> i32`. On "body" (8.00 s) a boat carrying `x + 1` floats into its chamber; on "semicolon." (10.72 s) the code's `;` turns red, and a red plank shaped like a semicolon drops into the out-gate's grooves.
- s1 (11.92 s): on "compile." (12.60 s) the lock shrinks to the upper right and the compiler message card (recurring 3) opens below it; on "Mismatched" (13.60 s) its header; on "i32," (16.64 s) the `^^^` under the return type draws, with *expected `i32`*; on "parentheses." (20.32 s) *found `()`* lights, and the out-gate lets out an empty boat, its deck marked `()`. On "help" (21.80 s) the green `- help: remove this semicolon` lights, its dash under the `;`.
- s2 (24.96 s): on "One" (24.96 s) the `;` in the code card glows; on "difference." (26.72 s) a gold card sets under the code, *why would one semicolon matter?* Nothing moves after "built." (32.72 s).

**S0.2: Title and road map**
- The title, *The Last Line Returns*, and the subtitle *Functions, expressions and control flow in Rust*.
- Four stops: functions (`fn` · parameters) → expressions (blocks · returns) → `if` (conditions · values) → loops (`loop` · `while` · `for`).

*Voiceover (recorded, F02, 22.88 s; cues s1 5.92):*
> The Last Line Returns: functions, expressions and control flow in Rust. {s1} Four stops. Functions and their parameters. Then the idea that ties everything together: statements and expressions, and how a function gives back a value. Then if, which turns out to be an expression too. And last, Rust's three kinds of loop.

*Animation, slide S0-2 · Title and road map*
- On "The" (0.00 s) the title *The Last Line Returns* sets large in the upper third, finishing on "Returns:" (0.88 s); on "functions," (2.08 s) the subtitle under it.
- **The device: a canal map with four locks on one line.** s1 (5.92 s): on "stops." (6.24 s) a towpath map draws along the lower half (*illustration*), one canal line running left to right with four lock symbols on it. On "Functions" (7.20 s) lock 1 is labelled *functions*, `fn · parameters`; on "statements" (12.24 s) lock 2, *expressions*, *blocks · returns*.
- On "if," (16.96 s) lock 3, `if`, *conditions · values*; on "Rust's" (20.96 s) lock 4, *loops*, `loop · while · for`; on "loop." (22.32 s) a small boat appears at the map's left end, before lock 1. Nothing moves after.

---

## S1. Functions and expressions (~4.7 min) *[pp. 56–61]*

**S1.1: Functions**
- A function starts with `fn`, a name, parentheses and a body in curly brackets; `main` is where every program starts.
- Functions and variables are named in snake case: all lower case, underscores between words.
- `main` calls `another_function`, which is only defined further down: order in the file doesn't matter, only that the function is defined somewhere the caller can see.
  ```rust
  fn main() {
      println!("Hello, world!");

      another_function();
  }

  fn another_function() {
      println!("Another function.");
  }
  ```
  ```console
  $ cargo run
  Hello, world!
  Another function.
  ```

*Voiceover (recorded, F03, 31.44 s; cues s1 9.84 · s2 16.48 · s3 27.60):*
> A function starts with fn, then a name, parentheses, and a body in curly brackets. main is the one every program starts from. {s1} Rust names functions and variables in snake case: all lower case, with underscores between words. {s2} Here main calls another function, which is only defined further down. That's fine. Rust doesn't care about order in the file, only that the function is defined somewhere the caller can see. {s3} Run it, and it prints hello, world, then another function.

*Animation, slide S1-1 · Functions*
- On "fn," (1.36 s) the code card sets in, the first `fn` lit violet; on "name," (2.64 s) `main` lights blue; on "parentheses," (3.36 s) its `()`; on "brackets." (5.52 s) its `{` and `}`. On "starts" (8.48 s) a small green start flag plants by line 1.
- s1 (9.84 s): on "snake" (12.08 s) `another_function` in line 7 lights, and a note sets to the right, `snake_case`; on "underscores" (14.40 s) the underscore in the name brightens, and the note's second line sets, *lower case, words joined by underscores*.
- **The device: a towpath signpost pointing downstream.** s2 (16.48 s): on "calls" (17.28 s) a small blue signpost stands in the gutter by line 4, `another_function();`, its arm pointing down; on "further" (19.60 s) a gold channel runs down the gutter from line 4 to line 7; on "order" (22.80 s) the signpost's arm reads `another_function`; on "somewhere" (25.60 s) a caption, *defined after main, and main can still call it*.
- s3 (27.60 s): on "Run" (27.60 s) the terminal card (recurring 2) opens on the right with `$ cargo run`; on "hello," (28.88 s) `Hello, world!`; on "another" (30.40 s) a small boat runs down the gold channel to line 7 and back up, as `Another function.` prints.

**S1.2: Parameters**
- Parameters are names in the signature, each with a type:
  ```rust
  fn main() {
      print_labeled_measurement(5, 'h');
  }

  fn print_labeled_measurement(value: i32, unit_label: char) {
      println!("The measurement is: {value}{unit_label}");
  }
  ```
- The type isn't optional: a deliberate trade. With the types fixed at a function's edges, the compiler almost never needs annotations anywhere else, and its errors point at exactly what went wrong.
- Parameters are the names in the definition (`value`, `unit_label`); arguments are the values in a call (`5`, `'h'`).
  ```console
  $ cargo run
  The measurement is: 5h
  ```

*Voiceover (recorded, F04, 38.40 s; cues s1 5.20 · s2 21.52 · s3 35.28):*
> Functions can take parameters: names in the signature, each with a type. {s1} The type isn't optional. You must write it for every parameter. That's a deliberate trade. With the types fixed at a function's edges, the compiler almost never needs annotations anywhere else, and its error messages can point at exactly what went wrong. {s2} Strictly, the parameters are the names in the definition, value and unit label, and the arguments are the actual values in a call, five and the letter h. People use the two words loosely, and that's fine. {s3} It prints: the measurement is five h.

*Animation, slide S1-2 · Parameters*
- On "parameters:" (0.96 s) the code card sets in; on "signature," (2.80 s) line 5 lights; on "type." (4.32 s) `i32` and `char` light teal.
- **The device: gauge plates at the lock's in-gate.** s1 (5.20 s): on "optional." (6.24 s) the two parameters lift out of the signature into two berths at a lock's in-gate on the right (*illustration*), each with a teal gauge plate, `value: i32` and `unit_label: char`; on "every" (8.32 s) both plates bolt down. On "edges," (13.60 s) the lock's interior stays unlabelled while the plates at its edge glow: types are written here, and only here. On "point" (19.00 s) a caption under it, *every parameter's type is written out · in return, types elsewhere can mostly be inferred*.
- s2 (21.52 s): on "names" (23.28 s) the two parameter names in line 5 light teal, and *parameters: the names in the definition* sets under the code; on "value" (24.96 s) and "unit" (25.68 s) each name pulses in turn. On "arguments" (26.96 s) `5` and `'h'` in line 2 light gold, and *arguments: the values in a call* sets under the first caption.
- On "five" (29.92 s) a gold boat `5` slides into the `value: i32` berth and fits; on "h." (31.12 s) a boat `'h'` into the `unit_label: char` berth.
- s3 (35.28 s): on "prints:" (35.44 s) the terminal card prints `$ cargo run` and `The measurement is: 5h`; on "h." (37.76 s) the `5h` lights.

**S1.3: Statements and expressions**
- Rust code is made of statements and expressions. A statement performs an action and gives back no value: `let y = 6;`, and a whole function definition, `fn main() { … }`.
- An expression evaluates to a value: `6`, `5 + 6`, a function call `plus_one(5)`, a macro call, a block `{ let x = 3; x + 1 }`.
- They nest: the `6` in `let y = 6;` is an expression inside a statement. Most of Rust is expressions.

*Voiceover (recorded, F05, 34.96 s; cues s1 15.28 · s2 26.24):*
> Now the idea behind that semicolon. Rust code is made of statements and expressions. A statement performs an action and gives back no value. Writing let y equals six is a statement, and so is a whole function definition. {s1} An expression evaluates to a value. Six is an expression. So is five plus six, calling a function, calling a macro, and even a block in curly brackets. {s2} They nest: the six in let y equals six is an expression, sitting inside a statement. And most of Rust is expressions.

*Animation, slide S1-3 · Statements and expressions*
- On "statements" (3.92 s) two cards set in side by side, blue *statement* and green *expression*, each with a one-line gloss: *performs an action; gives no value* and, waiting dim, *evaluates to a value*.
- **The device: things done at a lock, and boats that carry a value.** On "action" (7.48 s) a lock gate swings shut inside the statement card (*illustration*): something happens, nothing is carried out; on "no" (8.48 s) an empty deck outline under it, struck through. On "let" (10.24 s) `let y = 6;` sets in the card; on "definition." (14.16 s) `fn main() { … }`.
- s1 (15.28 s): on "value." (17.20 s) the expression card brightens and a small boat sets in it, a gold value painted on its deck; on "Six" (18.16 s) `6` with `6` on its deck; on "five" (20.40 s) `5 + 6`, deck `11`; on "function," (22.08 s) `plus_one(5)`, deck `6`; on "macro," (23.20 s) a dim line *a macro call*; on "block" (24.40 s) `{ let x = 3; x + 1 }`, deck `4`.
- s2 (26.24 s): on "nest:" (26.48 s) `let y = 6;` sets large along the bottom, framed blue like a lock chamber; on "six" (29.20 s) its `6` is framed green and floats as a boat inside the frame; on "inside" (31.28 s) a caption, *a statement, with an expression inside it*. On "expressions." (33.92 s) the expression card's border thickens.

**S1.4: let has no value**
- A `let` statement has no value, so it can't be used as one:
  ```rust
  let x = (let y = 6);
  ```
  ```text
  error: expected expression, found `let` statement
   --> src/main.rs:2:14
  2 |     let x = (let y = 6);
    |              ^^^
    = note: only supported directly in conditions of `if` and `while` expressions
  ```
- In C or Ruby an assignment gives back the value it assigned, so `x = y = 6` sets both. In Rust, `let y = 6;` is a statement: there is nothing to bind.

*Voiceover (recorded, F06, 35.92 s; cues s1 9.12 · s2 21.84):*
> So a let statement has no value, and you can't use it as one. Try to bind x to the result of let y equals six. {s1} The compiler says it expected an expression, and found a let statement. The note mentions the one place a let can appear inside an expression, the condition of an if or a while, which is a different feature. {s2} This is where Rust differs from languages like C or Ruby. There, an assignment gives back the value it assigned, so x equals y equals six sets both. In Rust, a let has nothing to give back.

*Animation, slide S1-4 · let has no value*
- On "let" (0.48 s) a caption sets top-left, *a statement has no value*. On "Try" (4.56 s) the code card sets in with `let x = (let y = 6);`.
- **The device: a towline that comes back with nothing on it.** On "bind" (5.04 s) a thin line runs from `x` into the parentheses; on "six." (8.00 s) it hooks onto `let y = 6`.
- s1 (9.12 s): on "compiler" (9.20 s) the compiler message card opens below; on "expected" (10.44 s) its header lights; on "statement." (12.56 s) the `^^^` draws under the inner `let`, and the towline goes slack, nothing on its end. On "note" (13.76 s) the `= note:` line lights; on "if" (18.72 s) `if` and `while` in the note underline; on "different" (20.48 s) the note dims back.
- s2 (21.84 s): on "C" (24.32 s) a dim card sets in, *C, Ruby*, with `x = y = 6`; on "assignment" (26.92 s) `y = 6` glows, and on "value" (27.92 s) a gold `6` leaves it and passes on to `x`, the way a boat passes from one lock into the next; on "both." (32.36 s) both `x` and `y` show `6`.
- On "Rust," (33.28 s) a blue card beside it, *Rust*, with `let y = 6;`; on "nothing" (34.72 s) its out-gate opens on empty water: *a statement: there is nothing to bind*.

**S1.5: Blocks are expressions**
- A block in curly brackets is an expression too:
  ```rust
  let y = {
      let x = 3;
      x + 1
  };

  println!("The value of y is: {y}");
  ```
- The last line has no semicolon: it's an expression, and the whole block takes its value. `y` is 4:
  ```console
  $ cargo run
  The value of y is: 4
  ```
- Put a semicolon after an expression, and it becomes a statement, with no value to give.

*Voiceover (recorded, F07, 22.72 s; cues s1 8.80 · s2 15.36):*
> A block in curly brackets is an expression too. Here a block makes an x of three, then ends with x plus one. {s1} Notice that last line has no semicolon. It's an expression, and the whole block takes its value. {s2} So y is four. Put a semicolon after an expression, and it becomes a statement, with no value to give.

*Animation, slide S1-5 · Blocks are expressions*
- On "block" (0.32 s) the code card sets in; on "expression" (2.12 s) the braces `{` and `};` light.
- **The device: the block as a lock that lets out its last line.** On "Here" (3.52 s) the lock (recurring 5) draws beside the code, its two side walls lined up with the braces; on "three," (5.52 s) the water in it rises one step as line 2, `let x = 3;`, lights: an action, nothing leaves; on "one." (7.84 s) a boat carrying `x + 1` floats up on it, as line 3 lights.
- s1 (8.80 s): on "semicolon." (10.64 s) line 3 lights green, with a small *no ;* tag at its end; on "value." (14.48 s) the out-gate swings open and the boat sails out with `4` on its deck, to a mooring post labelled `y`.
- s2 (15.36 s): on "four." (16.48 s) the terminal card prints `$ cargo run` and `The value of y is: 4`. On "statement," (20.40 s) a caption sets under the code, *a block evaluates to its last expression*. Nothing moves after.

**S1.6: Your turn: one more semicolon** *(pause beat)*
- The same block, but now `x + 1` ends with a semicolon:
  ```rust
  let y = {
      let x = 3;
      x + 1;
  };
  println!("{y}");
  ```
  What is `y`? Does the print still work?
- Answer: `y` is the unit value, `()`: the block ends in a statement, so it has nothing to give. And the print doesn't compile: ``error[E0277]: `()` doesn't implement `std::fmt::Display` ``.

*Voiceover (recorded, F08, 28.98 s; cues s1 12.98; pause 8.99–12.98):*
> Your turn. The same block, but now x plus one ends with a semicolon. What is y, and does the print still work? `<gap 4>` {s1} y is the unit value, the empty parentheses: the block's last line is now a statement, so the block has nothing to give. And the print doesn't compile. The unit value can't be printed with plain curly brackets, because it doesn't implement Display.

*Animation, slide S1-6 · Your turn: one more semicolon*
- On "turn." (0.32 s) a gold question card sets in; on "block," (1.60 s) the code card in it; on "semicolon." (4.64 s) the `;` after `x + 1` lights. On "y," (6.40 s) *What is y?* sets beside the code; on "print" (7.92 s) *Does the print still work?* under it.
- Pause, 8.99–12.98 s: the countdown ring (recurring 4) empties in the top-right corner. Nothing else moves.
- **The device: the plank in the block's gate**, a callback to S1-5's chamber and S0-1's stop plank. s1 (12.98 s): on "y" (12.98 s) a green answer card opens with S1-5's chamber in it, the semicolon plank already in its out-gate; on "unit" (13.78 s) the gate lets out an empty boat, its deck marked `()`, and the card reads `()` *y is the unit value: the block ends in a statement*; on "statement," (18.26 s) line 3, `x + 1;`, dims.
- On "compile." (22.74 s) the red line ``error[E0277]: `()` doesn't implement `std::fmt::Display` `` sets under it; on "Display." (28.38 s) a dim caption, *checked: the print line does not compile*.

**S1.7: Return values**
- Functions give back values. The return type goes after an arrow; the body is just `5`, with no semicolon:
  ```rust
  fn five() -> i32 {
      5
  }

  fn main() {
      let x = five();

      println!("The value of x is: {x}");
  }
  ```
- The value of the last expression in the body is the return value: `The value of x is: 5`.
- `return value;` leaves a function early; most functions simply end with the expression they give back.

*Voiceover (recorded, F09, 27.92 s; cues s1 2.56 · s2 8.32 · s3 18.16):*
> Functions can give back values. {s1} The type of the value goes after an arrow: five returns an i32. {s2} And its body is just the number five, with no semicolon. That's a complete function. The value of the last expression in the body is the return value. {s3} So x is five. You can also leave a function early, with the return keyword and a value, but most functions simply end with the expression they give back.

*Animation, slide S1-7 · Return values*
- On "Functions" (0.00 s) the code card sets in on the left.
- s1 (2.56 s): on "arrow:" (4.68 s) `-> i32` lights teal, and a card sets on the right, *after the arrow: the return type*; on "five" (5.44 s) the name `five` lights blue.
- s2 (8.32 s): on "five," (10.08 s) the `5` of line 2 lights green; on "semicolon." (11.12 s) a small *no ;* tag at its end; on "last" (15.04 s) a second card, *the last expression: the return value*.
- **The device: a flight of two locks with a bywash for `return`.** s3 (18.16 s): on "five." (19.20 s) the terminal card prints `The value of x is: 5`, and under the code a flight of two lock chambers draws (*illustration*), a boat with `5` on its deck leaving through the second one's out-gate. On "early," (21.60 s) a side channel (a bywash) opens from the first chamber round the second; on "return" (22.64 s) a violet card *`return value;` leaves early*, and a ghost boat takes the side channel out.
- On "simply" (25.52 s) the side channel dims; on "back." (27.36 s) the second chamber's out-gate glows: *most functions end with the value they give back*.

**S1.8: The semicolon, explained**
- Back to the start: the body of `plus_one` was `x + 1;`. The semicolon turns the expression into a statement, which has no value, so the body has no final expression and its value is `()`; the signature promised an `i32`: mismatched types.
- Take the semicolon away, and `x + 1` is the last expression; its value is returned:
  ```rust
  fn plus_one(x: i32) -> i32 {
      x + 1
  }
  ```
  ```console
  $ cargo run
  The value of x is: 6
  ```
- The last line returns.

*Voiceover (recorded, F10, 31.68 s; cues s1 22.24):*
> Now back to the start. The body of plus one was x plus one, with a semicolon. The semicolon turns that expression into a statement, and a statement has no value. So the body has no final expression, and its value is the unit value, the empty parentheses. But the signature promised an i32: mismatched types. {s1} Take the semicolon away, and x plus one is the last expression. Its value is returned, and the program prints six. The last line returns.

*Animation, slide S1-8 · The semicolon, explained*
- On "start." (0.88 s) a code card sets in on the left with `fn plus_one(x: i32) -> i32 {` / `    x + 1;` / `}`, and S0-1's lock returns beside it, plank in its out-gate (callback). On "semicolon" (6.48 s) the `;` lights red; on "statement," (8.60 s) a caption under the card, *`x + 1;` is a statement*.
- On "value." (10.48 s) the boat in the chamber shows an empty deck; on "unit" (15.04 s) a second caption, *the body's value is `()`*; on "promised" (18.56 s) `-> i32` lights teal, *the signature promised an `i32`*; on "mismatched" (20.64 s) a red ✗ beside the card.
- **The device: the stop plank lifted out.** s1 (22.24 s): on "away," (23.20 s) the plank rises out of the gate's grooves, and a second code card sets in on the right with the semicolon gone; on "last" (25.28 s) its `x + 1` lights green.
- On "returned," (27.20 s) the out-gate swings open and the boat leaves with `6` on its deck; on "six." (29.12 s) the terminal card under the right card prints `$ cargo run` and `The value of x is: 6`. On "returns." (31.04 s) a green ✓ beside the right card. Nothing moves after.

**S1.9: Comments**
- Two slashes start a comment, which runs to the end of the line; the compiler ignores it: `// hello, world`.
- A comment over several lines needs `//` on each:
  ```rust
  // So we’re doing something complicated here,
  // long enough to need several lines,
  // and each line starts with its own //.
  ```
- Beside the code: `let lucky_number = 7; // I’m feeling lucky today`. More often, above it:
  ```rust
  // I’m feeling lucky today
  let lucky_number = 7;
  ```
- Doc comments, written with `///`, describe code for the people who use it.

*Voiceover (recorded, F11, 27.36 s; cues s1 7.68 · s2 12.64 · s3 15.52):*
> A quick word on comments. Two slashes start a comment, which runs to the end of the line, and the compiler ignores it. {s1} For a comment over several lines, each line needs its own two slashes. {s2} A comment can sit at the end of a line of code. {s3} But more often you'll see it on its own line, just above the code it's about. Rust has one more kind, doc comments, written with three slashes, for describing code to the people who will use it.

*Animation, slide S1-9 · Comments*
- On "comments." (0.88 s) a code card sets in, `// hello, world`, dim; on "slashes" (2.24 s) the `//` lights.
- **The device: the line as the compiler reads it, gone soft after `//` (`linearProgressiveBlur`).** On "runs" (4.16 s) a copy of the line sets under the card, headed *what the compiler reads*; `linearProgressiveBlur` runs along it from the slashes to the line's end, sharp at `//` and fully soft at the far end, 4.16–7.68 s; on "ignores" (6.60 s) the caption *the compiler ignores the rest of the line*. The copy then fades.
- s1 (7.68 s): on "several" (8.64 s) the three-line comment sets in a second card; on "own" (10.88 s) the `//` at the start of each line lights in turn, top to bottom.
- s2 (12.64 s): on "end" (13.96 s) a third card, `let lucky_number = 7; // I’m feeling lucky today`, captioned *beside the code*. s3 (15.52 s): on "above" (18.16 s) the comment slides off the end of that line and settles on its own line above the code, `// I’m feeling lucky today` / `let lucky_number = 7;`, captioned in green *above it: more common*.
- On "three" (23.64 s) a dim caption along the bottom, *doc comments, written with ///, describe code for the people who use it*. Nothing moves after.

---

## S2. if (~2.3 min) *[pp. 61–64]*

**S2.1: if**
- An `if` expression checks a condition: if it's true one block runs, otherwise the `else` block.
  ```rust
  fn main() {
      let number = 3;

      if number < 5 {
          println!("condition was true");
      } else {
          println!("condition was false");
      }
  }
  ```
- `number` is 3: `condition was true`. With `let number = 7;`: `condition was false`.
- The condition must be a `bool`; Rust won't treat a number as true or false:
  ```text
  error[E0308]: mismatched types
   --> src/main.rs:4:8
  4 |     if number {
    |        ^^^^^^ expected `bool`, found integer
  ```
- If you mean not zero, write that: `if number != 0 {`.

*Voiceover (recorded, F12, 37.52 s; cues s1 9.44 · s2 14.88 · s3 18.88 · s4 32.80):*
> Now control flow. An if expression checks a condition. If it's true, one block runs, and if it isn't, the else block runs. {s1} number is three, three is less than five, so: condition was true. {s2} Change number to seven, and it prints condition was false. {s3} The condition must be a bool. Write if number, and Rust won't guess what you meant: mismatched types, expected bool, found integer. Unlike some languages, it won't treat a number as true or false. {s4} If you mean not zero, write that: number not equal to zero.

*Animation, slide S2-1 · if*
- On "if" (2.00 s) the code card sets in on the left; on "condition." (3.56 s) `number < 5` lights blue.
- **The device: a fork in the canal whose gates open only on a `bool`.** On "true," (4.72 s) a fork draws on the right (*illustration*): an upper arm labelled *if block* and a lower arm labelled *else block*, a gate across each, and at the fork a lock-box with a slot marked `bool`; on "else" (7.76 s) the lower arm's label lights.
- s1 (9.44 s): on "three," (10.00 s) a boat with `3` on its deck comes up to the fork; on "less" (11.36 s) `3 < 5` drops a green `true` into the slot; on "true." (14.00 s) the upper gate opens, the boat takes it, and the terminal card prints `condition was true`. s2 (14.88 s): on "seven," (15.68 s) the boat is `7`, with a caption *with let number = 7;*; on "false." (17.92 s) `false` drops into the slot, the lower gate opens, and the terminal prints `condition was false`.
- s3 (18.88 s): on "bool." (20.16 s) the slot's `bool` label brightens; on "number," (21.84 s) line 4 of the code reads `if number {` and the boat brings a bare `3` to the slot. On "guess" (23.36 s) `chromaticAberration` pulls `number`'s colour channels apart, in the code and on the boat, 23.36–27.68 s: an integer that would have to be read as something else. On "mismatched" (24.72 s) the compiler message card opens under the code; on "integer." (27.68 s) the channels snap back together, the `3` stays a `3`, and both gates stay shut.
- s4 (32.80 s): on "write" (34.68 s) a green card sets under the fork, `if number != 0 {` *say what you mean*; on "zero." (36.88 s) a green ✓ beside it.

**S2.2: else if**
- Several conditions, chained with `else if`:
  ```rust
  let number = 6;

  if number % 4 == 0 {
      println!("number is divisible by 4");
  } else if number % 3 == 0 {
      println!("number is divisible by 3");
  } else if number % 2 == 0 {
      println!("number is divisible by 2");
  } else {
      println!("number is not divisible by 4, 3, or 2");
  }
  ```
- `6 % 4` is 2: false. `6 % 3` is 0: this arm runs, `number is divisible by 3`. Then Rust stops: 6 is also divisible by 2, but that arm is never checked. Only the first true condition runs.
- A long chain of `else if`s gets hard to read; for that, Rust has `match`.

*Voiceover (recorded, F13, 33.36 s; cues s1 5.76 · s2 10.64 · s3 16.96 · s4 26.00):*
> To check several conditions, chain them with else if. number is six. {s1} Six divided by four leaves two, so the first condition is false. {s2} Six divided by three leaves nothing, so this arm runs: number is divisible by three. {s3} And then Rust stops. Six is also divisible by two, but that arm is never checked. Only the first true condition runs. {s4} A long chain of else ifs gets hard to read. For that, Rust has a more powerful way to branch, called match.

*Animation, slide S2-2 · else if*
- On "chain" (1.84 s) the code card sets in on the left; on "else" (2.72 s) each `else if` lights violet; on "six." (4.72 s) `let number = 6;` lights gold. Beside the code, a straight stretch of canal with four gates in a row (*illustration*), one beside each arm: `% 4`, `% 3`, `% 2`, `else`.
- s1 (5.76 s): on "four" (6.80 s) a boat with `6` on its deck reaches gate 1; on "two," (7.60 s) a note by gate 1, `6 % 4 is 2: false`; on "false." (9.60 s) gate 1 stays shut, red, and the boat moves on.
- s2 (10.64 s): on "three" (11.60 s) the boat reaches gate 2; on "nothing," (12.40 s) its note, `6 % 3 is 0: this arm runs`; on "runs:" (13.92 s) gate 2 opens and the boat turns out through it. On "divisible" (15.20 s) the terminal card prints `number is divisible by 3`.
- **The device: everything after the first true arm pulled into shadow (`curves`).** s3 (16.96 s): on "stops." (17.84 s) a `curves` adjustment drags the tones of gates 3 and 4 and their code lines down into shadow, 17.84–24.96 s; on "two," (20.72 s) the note `6 % 2 is 0` appears faintly by gate 3, and on "never" (22.20 s) it is labelled *never checked*; on "runs." (24.96 s) the curve eases back to normal, the two gates still unopened.
- s4 (26.00 s): on "long" (26.20 s) the four `else if` lines bracket together; on "powerful" (30.72 s) a violet band along the bottom, *many arms? Rust's match expression reads better*.

**S2.3: if in a let**
- Because `if` is an expression, it can sit on the right of a `let`:
  ```rust
  let condition = true;
  let number = if condition { 5 } else { 6 };

  println!("The value of number is: {number}");
  ```
  Each arm is a block; the blocks evaluate to their last expressions; the `if` takes the value of the arm that ran: `The value of number is: 5`.
- Both arms must have the same type:
  ```rust
  let number = if condition { 5 } else { "six" };
  ```
  ```text
  error[E0308]: `if` and `else` have incompatible types
   --> src/main.rs:4:44
  4 |     let number = if condition { 5 } else { "six" };
    |                                 -          ^^^^^ expected integer, found `&str`
    |                                 |
    |                                 expected because of this
  ```
- A variable has one type, fixed when compiling, and the compiler can't know in advance which arm will run.

*Voiceover (recorded, F14, 36.48 s; cues s1 18.00 · s2 19.52):*
> Because if is an expression, it can sit on the right of a let. Here number gets five if the condition is true, and six if not. Each arm is a block, the blocks evaluate to their last expressions, and the whole if takes the value of the arm that ran. {s1} It prints five. {s2} But both arms must have the same type. Make the else arm the string six, and the compiler objects: if and else have incompatible types. A variable has one type, fixed when compiling, and the compiler can't know in advance which arm will run.

*Animation, slide S2-3 · if in a let*
- On "expression," (1.40 s) the code card sets in; on "right" (3.04 s) everything right of `let number =` lights.
- **The device: two arms pouring into one basin with one type plate.** On "five" (6.00 s) `{ 5 }` lights gold, on "six" (8.24 s) `{ 6 }`; two short channels draw on the right (*illustration*), one from each arm, meeting in a single basin labelled `number`. On "block," (10.80 s) each channel's mouth is framed as a block; on "last" (13.04 s) a boat `5` waits at one mouth and a boat `6` at the other; on "ran." (17.24 s) the `5` flows into the basin (the condition is `true`), and the `6` stays.
- s1 (18.00 s): on "five." (18.48 s) the terminal card prints `The value of number is: 5`.
- s2 (19.52 s): on "same" (21.16 s) one teal plate bolts onto the basin, *one type*; on "string" (23.64 s) a second code line sets in, `let number = if condition { 5 } else { "six" };`, and the second boat's deck reads `"six"`. On "objects:" (25.44 s) the compiler message card opens; on "incompatible" (27.84 s) the basin's plate `tear`s down the middle, 27.84–30.96 s, one half reading *integer*, the other `&str`.
- On "type," (30.96 s) the torn halves drop away and a whole plate returns, *one variable, one type*; on "fixed" (31.60 s) the caption *both arms must agree*. Nothing moves after "run." (35.84 s).

**S2.4: Your turn: a missing else** *(pause beat)*
- Question: does this compile?
  ```rust
  let x = 5;
  let n = if x > 0 { 1 } else if x < 0 { -1 };
  ```
- Answer: no. ``error[E0317]: `if` may be missing an `else` clause``. When `x` is zero neither arm runs, and an `if` without `else` evaluates to `()`; `n` can't be an integer some of the time and the unit value the rest. Add `… else { 0 };` and it compiles.

*Voiceover (recorded, F15, 30.83 s; cues s1 11.47; pause 7.47–11.47):*
> Your turn. n is one if x is positive, and minus one if it's negative. Does this compile? `<gap 4>` {s1} No. The compiler says if may be missing an else clause. When x is zero, neither arm runs, and an if with no else evaluates to the unit value. n can't be an integer some of the time and the unit value the rest. Add an else with a zero, and it compiles.

*Animation, slide S2-4 · Your turn: a missing else*
- On "turn." (0.32 s) a gold question card sets in with the two code lines; on "one" (1.84 s) the `{ 1 }` arm lights; on "minus" (4.24 s) the `{ -1 }` arm; on "compile?" (6.72 s) *Does this compile?* sets under them.
- Pause, 7.47–11.47 s: the countdown ring (recurring 4) empties in the top-right corner. Nothing else moves.
- **The device: the channel that isn't there**, a callback to S2-3's basin. s1 (11.47 s): on "No." (11.47 s) a green answer card opens with a red *No.*; on "compiler" (12.51 s) the red line ``error[E0317]: `if` may be missing an `else` clause``. On "zero," (16.91 s) S2-3's basin returns with three inflows (*illustration*): *x > 0* carrying `1`, *x < 0* carrying `-1`, and a third, dry channel for *x = 0*.
- On "unit" (21.79 s) a boat with an empty deck, `()`, sits in the dry channel; on "integer" (24.43 s) the basin's plate, *n: integer*, lights, and the `()` boat is held back at its mouth.
- On "Add" (27.79 s) `… else { 0 };` sets in the card and water runs into the dry channel, carrying `0`; on "compiles." (29.71 s) a green ✓, *add an else, and it compiles*.

---

## S3. Loops (~3.2 min) *[pp. 64–68]*

**S3.1: loop**
- Three kinds of loop. Plain `loop` runs its body over and over, forever, until you tell it to stop:
  ```rust
  fn main() {
      loop {
          println!("again!");
      }
  }
  ```
  ```console
  $ cargo run
  again!
  again!
  again!
  again!
  ^Cagain!
  ```
- Ctrl-C interrupts the program.
- `break;` stops the loop; `continue;` skips the rest of this pass and goes back to the top for the next one.

*Voiceover (recorded, F16, 24.88 s; cues s1 9.28 · s2 16.96):*
> Rust has three kinds of loop. The first is plain loop, which runs its body over and over, forever, until you tell it to stop. {s1} Run this and it prints again, and again, and again, until you press control C, which interrupts the program. {s2} Inside a loop, the keyword break stops the loop, and continue skips the rest of this pass and goes back to the top for the next one.

*Animation, slide S3-1 · loop*
- On "loop." (1.60 s) the code card sets in on the left; on "plain" (3.28 s) `loop` lights violet.
- **The device: a boat circling a basin in rain that won't stop (`rainFall`).** On "over" (5.36 s) a round basin draws on the right (*illustration*), a small boat going round it, one lap per pass; on "forever," (6.80 s) `rainFall` begins over the basin.
- s1 (9.28 s): on "again," (10.48 s) the terminal card opens under the code and prints `again!`; each lap adds one, on "again," (11.52 s), "again," (12.40 s) and "until" (13.04 s). On "control" (13.76 s) a `Ctrl-C` key cap presses down; on "interrupts" (15.20 s) the terminal prints `^Cagain!`, the boat stops, the rain stops (6.80–15.20 s), and a caption sets, *Ctrl-C interrupts the program*.
- s2 (16.96 s): on "break" (18.72 s) a card `break;` *stop the loop* sets under the basin, and a gate opens in the basin's wall; on "continue" (20.48 s) a second card `continue;` *skip to the next pass*, and a short cut draws across the basin back to the top of the circle; on "top" (23.72 s) the boat takes the short cut once.

**S3.2: A value out of a loop**
- A loop can hand back a value, for example when you retry something until it succeeds:
  ```rust
  fn main() {
      let mut counter = 0;

      let result = loop {
          counter += 1;

          if counter == 10 {
              break counter * 2;
          }
      };

      println!("The result is {result}");
  }
  ```
- `break counter * 2;` gives the whole `loop` expression its value, bound to `result`: `The result is 20`.
- `break` leaves only the loop it's in; `return` leaves the whole function.

*Voiceover (recorded, F17, 29.04 s; cues s1 11.76 · s2 20.32 · s3 22.32):*
> A loop can also hand back a value. Say you retry something until it succeeds, and you want the result. Here the counter goes up by one each pass, until it reaches ten. {s1} Then break comes with a value: counter times two. That becomes the value of the whole loop expression, and it's bound to result. {s2} The result is twenty. {s3} break leaves only the loop it's in. To leave the whole function, from inside any loop, use return.

*Animation, slide S3-2 · A value out of a loop*
- On "hand" (1.12 s) the code card sets in on the left; on "retry" (3.28 s) `let result = loop` lights blue.
- On "counter" (7.76 s) S3-1's basin returns on the right, dry and calm (callback), with a small counter board beside it reading `0`; on "one" (8.80 s) the boat starts to circle, the board ticking up one per lap; on "ten." (10.88 s) it reads `10`.
- **The device: the break gate letting out a laden boat.** s1 (11.76 s): on "break" (12.16 s) `break counter * 2;` lights green; on "value:" (13.12 s) a gate opens in the basin's wall; on "two." (15.04 s) the boat leaves through it with `20` on its deck. On "whole" (17.12 s) the whole `loop { … }` in the code lights as one expression; on "result." (19.44 s) the boat ties up at a mooring post labelled `result`.
- s2 (20.32 s): on "twenty." (21.28 s) the terminal card prints `The result is 20`.
- s3 (22.32 s): on "break" (22.32 s) a short arrow out of the basin, labelled `break`; on "function," (25.44 s) a longer arrow from the basin out past the frame of the whole function, labelled `return`; on "return." (28.16 s) a violet band along the bottom, *break leaves the loop; return leaves the whole function*.

**S3.3: Loop labels**
- With loops inside loops, `break` and `continue` apply to the innermost one. A label (a single quote and a name) aims at an outer loop:
  ```rust
  let mut count = 0;
  'counting_up: loop {
      println!("count = {count}");
      let mut remaining = 10;

      loop {
          println!("remaining = {remaining}");
          if remaining == 9 {
              break;
          }
          if count == 2 {
              break 'counting_up;
          }
          remaining -= 1;
      }

      count += 1;
  }
  println!("End count = {count}");
  ```
- When `remaining` hits 9, the plain `break` leaves only the inner loop. Once `count` reaches 2, `break 'counting_up;` leaves both:
  ```console
  count = 0
  remaining = 10
  remaining = 9
  count = 1
  remaining = 10
  remaining = 9
  count = 2
  remaining = 10
  End count = 2
  ```

*Voiceover (recorded, F18, 35.60 s; cues s1 8.72 · s2 18.00 · s3 27.60):*
> With loops inside loops, break and continue apply to the innermost one. To aim at an outer loop, give it a label. {s1} A label is a single quote and a name, here counting up. The outer loop counts up, and the inner loop counts remaining down from ten. {s2} When remaining hits nine, the plain break leaves only the inner loop, and the outer loop goes round again: count one, remaining ten, nine. {s3} But once count reaches two, break counting up leaves both loops at once, and the program prints end count equals two.

*Animation, slide S3-3 · Loop labels*
- On "loops," (1.20 s) the tall code card sets in on the left at the small size; on "innermost" (4.24 s) the inner `loop {` lights violet.
- **The device: two nested circuits, the outer one with a painted name board.** s1 (8.72 s): on "label" (9.00 s) `'counting_up` lights orange, and on "quote" (10.00 s) its `'` brightens; a note, *a label: one quote and a name*. On "counting" (11.84 s) two circuits draw on the right (*illustration*), an inner one inside an outer one, the outer with an orange name board, `'counting_up`. On "outer" (13.28 s) the outer circuit lights, with a board `count = 0`; on "remaining" (16.16 s) the inner one, with a board `remaining = 10`.
- s2 (18.00 s): a tall terminal card opens beside the code, printing `count = 0` and `remaining = 10`; on "nine," (19.04 s) the boat on the inner circuit reaches the `9` mark and `remaining = 9` prints; on "break" (20.24 s) `break;` lights gold and the boat leaves the inner circuit for the outer one. On "again:" (23.68 s) it rounds the outer circuit; on "count" (24.40 s) `count = 1`, on "ten," (26.00 s) `remaining = 10`, on "nine." (26.72 s) `remaining = 9`.
- s3 (27.60 s): on "two," (28.88 s) `count = 2` and `remaining = 10` print; on "break" (29.60 s) `break 'counting_up;` lights red and the boat leaves both circuits at once, through a gate under the outer circuit's name board; a note, *leaves both loops*. On "end" (33.84 s) `End count = 2` prints.

**S3.4: while**
- A loop that runs while a condition holds could be built from `loop`, `if`, `else` and `break`; it's common enough to have its own keyword:
  ```rust
  fn main() {
      let mut number = 3;

      while number != 0 {
          println!("{number}!");

          number -= 1;
      }

      println!("LIFTOFF!!!");
  }
  ```
  ```console
  $ cargo run
  3!
  2!
  1!
  LIFTOFF!!!
  ```
- When the condition turns false, the loop ends. `while condition { … }`: loop, if, else and break, in one keyword.

*Voiceover (recorded, F19, 25.28 s; cues s1 14.64 · s2 18.08):*
> Often a loop should run while some condition holds. You could build that from loop, if, else and break, but it's common enough to have its own keyword: while. While the number isn't zero, print it, and count down. {s1} Three, two, one, liftoff. {s2} When the condition turns false, the loop ends. It saves all the nesting you'd need to write the same thing with loop and break.

*Animation, slide S3-4 · while*
- On "while" (1.44 s) a caption sets top-left, *while a condition holds*. On "loop," (4.56 s), "if," (5.28 s), "else" (5.76 s) and "break," (6.24 s) four dim chips set in a row; on "keyword:" (8.72 s) they slide together and fold into one violet chip, `while`.
- On "While" (10.88 s) the code card sets in, `while number != 0` lit blue.
- **The device: a lock emptying, read off its depth gauge.** On "number" (11.36 s) a lock chamber draws on the right (*illustration*) with a depth gauge board on its wall marked 0 to 3, the water at 3, a boat on it.
- s1 (14.64 s): on "Three," (14.64 s) the terminal prints `3!` and the water drops to 2; on "two," (15.52 s) `2!`, down to 1; on "one," (16.24 s) `1!`, down to 0; on "liftoff." (16.88 s) the out-gate opens and `LIFTOFF!!!` prints.
- s2 (18.08 s): on "false," (19.20 s) the gauge's `0` lights, with `number != 0` struck through beside it; on "ends." (20.24 s) the boat leaves the chamber. On "nesting" (21.92 s) a card sets under the code, `while condition { … }` *loop, if, else and break, in one keyword*.

**S3.5: while over an array, then for**
- Walking an array with `while` and an index:
  ```rust
  let a = [10, 20, 30, 40, 50];
  let mut index = 0;

  while index < 5 {
      println!("the value is: {}", a[index]);
      index += 1;
  }
  ```
  It prints 10, 20, 30, 40, 50. But it's fragile: shrink the array, keep the 5, and it panics; and each `a[index]` is checked against the length while the program runs.
- A `for` loop is the better tool: one pass per element, no index to get wrong, no way to run past the end, and it still fits when the array changes:
  ```rust
  let a = [10, 20, 30, 40, 50];

  for element in a {
      println!("the value is: {element}");
  }
  ```

*Voiceover (recorded, F20, 34.56 s; cues s1 7.92 · s2 22.88):*
> You can walk through an array with while and an index. Start at zero, and keep going while the index is less than five. {s1} It works: ten, twenty, thirty, forty, fifty. But it's fragile. Shrink the array and forget to change the five, and the program panics. And every a index is checked against the length while the program runs. {s2} A for loop is the better tool. For each element in a: one pass per element, no index to get wrong, and no way to run past the end. Change the array, and the loop still fits.

*Animation, slide S3-5 · while over an array, then for*
- On "array" (0.96 s) the `while` code card sets in on the left; on "index." (2.64 s) `index` lights; on "zero," (4.16 s) `let mut index = 0;`; on "five." (6.96 s) the `5` in `index < 5` lights red.
- **The device: five moored boats, found by number.** s1 (7.92 s): five boats moored along a bank on the right (*illustration*), decks `10` to `50`, mooring posts numbered 0 to 4. A pointer steps from post to post as each value is said, on "ten," (8.96 s), "twenty," (9.76 s), "thirty," (10.28 s), "forty," (11.00 s) and "fifty." (11.56 s), each deck lighting; caption *prints 10, 20, 30, 40, 50*.
- On "fragile." (12.96 s) a red caption, *fragile*; on "Shrink" (13.92 s) the last boat casts off and leaves: four boats, the code still saying `5`. On "panics." (17.20 s) the pointer steps to the empty post 4 and `lightning` strikes the empty mooring, 17.20–18.20 s: the one fault beat; caption *shrink the array, keep the 5, and it panics*. On "checked" (19.88 s) each `a[index]` in the code takes a small check mark, *each a[index] is checked against the length*.
- s2 (22.88 s): on "for" (23.16 s) the `for` code card sets in on the right; on "each" (25.20 s) a boat passes along the moored boats, alongside each in turn, with no numbers on the posts; on "one" (26.88 s) *one pass per element*; on "wrong," (29.28 s) *no index to get wrong; it can't run past the end*.
- On "Change" (31.92 s) a sixth boat moors at the end, and the passing boat goes alongside all six; on "fits." (33.84 s) a green band along the bottom, *to go through a collection: for*.

**S3.6: Ranges**
- `for` also works with ranges, for a set number of passes:
  ```rust
  fn main() {
      for number in (1..4).rev() {
          println!("{number}!");
      }
      println!("LIFTOFF!!!");
  }
  ```
- `1..4` runs from 1 up to, but not including, 4: 1, 2, 3. `.rev()` reverses it:
  ```console
  $ cargo run
  3!
  2!
  1!
  LIFTOFF!!!
  ```
- No counter to manage, which is why most counted loops in Rust are `for` loops over a range.

*Voiceover (recorded, F21, 24.88 s; cues s1 5.04 · s2 12.64 · s3 19.84):*
> for also works with ranges, when a loop should run a set number of times. {s1} One dot dot four is a range from one up to, but not including, four: one, two, three. {s2} rev reverses it. So this counts three, two, one, liftoff, with no counter to manage. {s3} That's why most Rust programmers reach for a for loop, even where a while would work.

*Animation, slide S3-6 · Ranges*
- On "ranges," (1.20 s) the code card sets in on the left.
- **The device: a flight of numbered locks.** s1 (5.04 s): on "One" (5.04 s) `1..4` lights gold, and a flight of three lock chambers draws on the right (*illustration*), numbered 1, 2, 3, with a fourth outlined in dashes, numbered 4; on "including," (8.96 s) the dashed 4 dims further, captioned *1..4: from 1 up to, not including, 4*. On "one," (10.64 s), "two," (11.32 s) and "three." (11.84 s) the chambers light in turn.
- s2 (12.64 s): on "rev" (12.64 s) `.rev()` lights green; on "reverses" (13.20 s) the numbers swap ends, reading 3, 2, 1 from the top; captioned *.rev(): the same range, backwards*. A boat sets off down the flight: on "three," (15.36 s) through 3, and the terminal card prints `3!`; on "two," (16.08 s) `2!`; on "one," (16.64 s) `1!`; on "liftoff," (17.08 s) it leaves the last chamber and `LIFTOFF!!!` prints. On "counter" (18.40 s) a caption, *no counter to manage*.
- s3 (19.84 s): on "most" (20.32 s) a green band along the bottom, *most counted loops in Rust are for loops over a range*. Nothing moves after.

**S3.7: Your turn: count down** *(pause beat)*
- Question: what does it print?
  ```rust
  for n in (2..5).rev() { print!("{n} ") }
  ```
- Answer: `4 3 2`. `2..5` is 2, 3, 4: it stops before 5; `rev` runs it backwards (checked by running it).

*Voiceover (recorded, F22, 20.52 s; cues s1 12.12; pause 8.12–12.12):*
> Last one. For n in two dot dot five, reversed, print n and a space. What does it print? `<gap 4>` {s1} Four, three, two. The range stops before five, so it's two, three, four, and rev runs it backwards.

*Animation, slide S3-7 · Your turn: count down*
- On "one." (0.40 s) a gold question card sets in; the line builds as it is read: on "two" (2.32 s) `for n in (2..5)`, on "reversed," (4.00 s) `.rev()`, on "space." (6.08 s) `{ print!("{n} ") }`. On "print?" (7.68 s) *What does it print?* under it.
- Pause, 8.12–12.12 s: the countdown ring (recurring 4) empties in the top-right corner. Nothing else moves.
- **The device: the numbered flight again**, a callback to S3-6. s1 (12.12 s): on "Four," (12.12 s) a green answer card opens and `4` sets in it; on "three," (12.92 s) `3`; on "two." (13.48 s) `2`, reading `4 3 2`.
- On "range" (14.44 s) a small flight draws beside it, chambers 2, 3, 4 and a dashed 5; on "before" (15.24 s) the 5 dims. On "two," (17.04 s), "three," (17.48 s) and "four," (17.96 s) the chambers light upward; on "rev" (18.84 s) a boat runs down the flight, 4, 3, 2, leaving on "backwards." (19.64 s); a dim caption, *checked by running it*.

---

## S4. Outro (~0.7 min) *[p. 68]*

**S4.1: The last line returns**
- Functions write their types at the edges and give back the value of their last expression; a semicolon turns an expression into a statement, with no value.
- `if` is an expression: its condition is a `bool`, and its arms share one type.
- Three loops: `loop` until you `break`, `while` a condition holds, `for` over each element or a range.
- Things to try: convert temperatures between Fahrenheit and Celsius; compute the nth Fibonacci number; print the words of a song with a repeating verse, using a loop. *The Last Line Returns.*

*Voiceover (recorded, F23, 44.00 s; cues s1 28.48 · s2 42.08):*
> So, a recap. Functions write their types at the edges, for parameters and the return value, and give back the value of their last expression. A semicolon turns an expression into a statement, with no value. if is an expression too: its condition is a bool, and its arms share one type. And there are three loops: loop until you break, while a condition holds, and for, over each element or a range. {s1} Some things to try with what you know now. Convert temperatures between Fahrenheit and Celsius. Compute the nth Fibonacci number. Or print the words of a song with a repeating verse, using a loop. {s2} The Last Line Returns.

*Animation, slide S4-1 · The last line returns*
- On "recap." (0.80 s) S0-2's canal map returns across the screen (callback), redrawn with three stretches, *functions*, *if*, *loops*, the boat at the left.
- The boat moves along as each stretch is summed up, and its notes set beside it: on "Functions" (1.68 s) the boat enters stretch 1; on "edges," (3.68 s) *types at the edges*; on "last" (8.08 s) *the last expression returns*; on "semicolon" (9.76 s) *a semicolon: no value*, with S0-1's small plank beside it (callback). On "if" (14.08 s) stretch 2; on "expression" (15.00 s) *an expression: a value*; on "bool," (17.04 s) *the condition: a bool*; on "share" (18.56 s) *arms share one type*. On "three" (20.52 s) stretch 3; on "loop" (21.68 s) *loop: until break*; on "while" (23.12 s) *while: a condition*; on "for," (24.96 s) *for: each element, a range*.
- s1 (28.48 s): on "try" (29.12 s) a gold card sets in under the map, *try it*; on "Fahrenheit" (32.72 s) *Fahrenheit ↔ Celsius*; on "Fibonacci" (35.68 s) *the nth Fibonacci number*; on "song" (38.56 s) *a song with a repeating verse*.
- **The device: the last lock letting the boat out.** s2 (42.08 s): on "Last" (42.24 s) the boat enters the map's last lock and its out-gate swings open; on "Returns." (42.96 s) the boat leaves and the title *The Last Line Returns* sets over the open gate. Nothing moves after.

---

## Appendix A: Facts and corrections

**Versions.** Every program, output and message on screen is the old deck's, compiled and run with rustc and cargo 1.98.1 (edition 2024). Error text is trimmed as the old deck trimmed it (the `For more information…` and `could not compile…` lines are dropped); paths are shown as `src/main.rs`. Messages the old deck wrapped to fit its sketch are shown unwrapped.

**The old outline's "Corrections and additions" that bear on this video's screen:**
3. **`for` and bounds checks.** The source says the `while` version is slow because of a bounds check on every pass; the optimiser can remove such checks. The screen says each `a[index]` is *checked* and that `for` can't run past the end, and promises no speed difference (S3.5).
6. **The missing `else`:** E0317, added as a pause beat (S2.4).
7. **`()` can't be printed:** E0277, added as a pause beat (S1.6).

**Real outputs and messages used on screen (rustc/cargo 1.98.1):**

| Slide | Input | Output |
|---|---|---|
| S0.1, S1.8 | `plus_one` with `x + 1;` | `error[E0308]: mismatched types` at `src/main.rs:7:24`, ``^^^ expected `i32`, found `()` ``, ``implicitly returns `()` as its body has no tail or `return` expression``, `- help: remove this semicolon` |
| S1.1 | `another_function` | `Hello, world!`, `Another function.` |
| S1.2 | `print_labeled_measurement(5, 'h')` | `The measurement is: 5h` |
| S1.4 | `let x = (let y = 6);` | ``error: expected expression, found `let` statement`` at `src/main.rs:2:14`, `^^^`, ``= note: only supported directly in conditions of `if` and `while` expressions`` |
| S1.5 | the block | `The value of y is: 4` |
| S1.6 | the block with `x + 1;`, then `println!("{y}")` | ``error[E0277]: `()` doesn't implement `std::fmt::Display` `` |
| S1.7 | `five()` | `The value of x is: 5` |
| S1.8 | `plus_one` without the semicolon | `The value of x is: 6` |
| S2.1 | `number` 3, 7; `if number {` | `condition was true`, `condition was false`; `error[E0308]: mismatched types` at `src/main.rs:4:8`, ``^^^^^^ expected `bool`, found integer`` |
| S2.2 | `number` 6 | `number is divisible by 3` |
| S2.3 | `if condition { 5 } else { 6 }`; `{ "six" }` | `The value of number is: 5`; ``error[E0308]: `if` and `else` have incompatible types`` at `src/main.rs:4:44`, ``^^^^^ expected integer, found `&str` ``, `expected because of this` |
| S2.4 | `if x > 0 { 1 } else if x < 0 { -1 }` | ``error[E0317]: `if` may be missing an `else` clause``; compiles with `else { 0 }` |
| S3.1 | `loop { println!("again!"); }` | `again!` ×4, `^Cagain!` |
| S3.2 | `break counter * 2;` | `The result is 20` |
| S3.3 | `'counting_up` | the nine lines from `count = 0` to `End count = 2` |
| S3.4, S3.6 | the countdowns | `3!`, `2!`, `1!`, `LIFTOFF!!!` |
| S3.5 | `while index < 5` | prints 10, 20, 30, 40, 50 (shown as a caption, as on the old deck) |
| S3.7 | `(2..5).rev()` | `4 3 2` |

**Illustrations, not from the source,** each labelled where it could be mistaken for data: the lock and its stop plank (S0.1, S1.5, S1.6, S1.8, S4.1); the canal map (S0.2, S4.1); the signpost and gutter channel (S1.1); the berths and gauge plates (S1.2); the lock gate and the boats with values on deck (S1.3); the towline (S1.4); the flight of two locks and its bywash (S1.7); the fork and its `bool` slot (S2.1); the row of gates (S2.2); the basin and its type plate (S2.3, S2.4); the circling basin (S3.1, S3.2); the nested circuits and name board (S3.3); the depth gauge (S3.4); the moored boats (S3.5); the numbered flight (S3.6, S3.7).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used. `tools/gen-narr.mjs` (`SPOKEN`) rewrote nothing in this video's script that is not also written below; the spoken forms were written that way in the script (`narration/main/F*.txt`). Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| `fn` | "fn" | F03 |
| `plus_one` | "plus one" | F10 |
| `another_function` | "another function" | F03 |
| `value`, `unit_label` | "value and unit label" | F04 |
| `'h'` | "the letter h" | F04 |
| `x + 1;` | "x plus one, followed by a semicolon" | F01 |
| `()` | "a pair of empty parentheses", "the unit value, the empty parentheses" | F01, F08, F10 |
| `let y = 6;` | "let y equals six" | F05, F06 |
| `x = y = 6` | "x equals y equals six" | F06 |
| `-> i32` | "after an arrow" | F09 |
| `//`, `///` | "two slashes", "three slashes" | F11 |
| `number != 0` | "number not equal to zero" | F12 |
| `6 % 4` | "six divided by four leaves two" | F13 |
| `"six"` | "the string six" | F14 |
| Ctrl-C | "control C" | F16 |
| `counter * 2` | "counter times two" | F17 |
| `'counting_up` | "counting up" | F18 |
| `break 'counting_up` | "break counting up" | F18 |
| `a[index]` | "a index" | F20 |
| `1..4`, `2..5` | "one dot dot four", "two dot dot five" | F21, F22 |
| `.rev()` | "rev" | F21, F22 |
| `LIFTOFF!!!` | "liftoff" | F19, F21 |
| `i32` | as written | F01, F09, F10 |

## Appendix C: Build plan

A Remotion project in `products/common-ground/part2/video/`, from the Remotion kit, with the recorded audio instead of new TTS:
1. **Copy the kit** from `products/verified-rust/kit/remotion/`: `package.json`, the Remotion config, `src/kit.tsx` (palette `C`, `secF`, `useS`, `In`, `Card`, `Chip`, `Arrow`, `Num`, `Ring`), `src/chrome.tsx`, `src/lib.tsx` (`Code`, `Tbl`, `Tag`, `Box`), `src/fx.tsx` (`Fx`, `Illus`), `src/Main.tsx`/`Root.tsx`/`index.ts`, `src/timeline.mjs` and `tools/` (`stills.mjs`, `frame.mjs`, `meta.mjs`). Set the roles of the Rust palette (§0) in `kit.tsx`.
2. **The shared Rust kit, `rust.tsx`,** the same file all ten Rust videos use (Rust highlighter with keywords violet, types teal, literals and strings gold, functions and macros blue, comments dim, labels orange; `RustCard`, `TermCard`, `RustcMsg`; see the part 1 outline's build plan). A `motifs.tsx` for this video holds the canal drawings: `Lock` (recurring 5: chamber, in-gate, out-gate, water level, an optional stop plank, a boat with a deck value), plus the map, fork, gate row, basin with type plate, circling basin, nested circuits, depth gauge, moorings and numbered flight.
3. **Audio.** Copy `deck/audio/F01.mp3 … F23.mp3` unchanged into `video/public/audio/`.
4. **Timing.** Build `video/src/timing.json` from the 23 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F23`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between one voice's end and the next one's start (no end holds). Each animation step is keyed by a cue name (`'s2'`) or by a recorded time key (`'10.72s'`, the word's start as written in this outline); a helper `at('semicolon.', 10.72)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks the outline's time.
5. **Pauses.** F08 8.986–12.983 s, F15 7.471–11.468 s, F22 8.124–12.121 s (each 3.997 s). The countdown ring runs exactly over each; every other element in those scenes is frozen for the gap, and nothing else is drawn in the top-right corner while the ring is up.
6. **Heavy effects** (`@remotion/effects/<name>`, through `Fx` / `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), each gated to its window and layer:
   - `linearProgressiveBlur` (S1-9, F11): on the copy of the comment line only, 4.16–7.68 s, its blur axis running from the `//` to the line's end;
   - `chromaticAberration` (S2-1, F12): on the `number` token and the boat's deck only, 23.36–27.68 s, easing back to zero offset over the last 0.3 s;
   - `curves` (S2-2, F13): on the layer holding gates 3–4 and code lines 7–11 only, 17.84–24.96 s, a curve pulling midtones and highlights down;
   - `tear` (S2-3, F14): on the basin's type plate only, 27.84–30.96 s;
   - `rainFall` (S3-1, F16): over the basin's area only, 6.80–15.20 s, stopping at once on 15.20 s;
   - `lightning` (S3-5, F20): one strike on the empty mooring, 17.20–18.20 s.
   **Their parameters are unchecked;** read each `.d.ts` before building, and test each on a full-size still before building the scene round it.
7. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, the top-right corner clear while the ring is up, no series line anywhere, code and messages exactly as in Appendix A); then render to `out/the-last-line-returns.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 12:07.
8. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.
9. **Build notes (Remotion storyboard, 2026-12-11).** Scenes in `video/src/scenes/s0–s4.tsx`, the canal pieces (lock, mitre gates, semicolon stop plank, boats, staged rustc message) in `video/src/motifs.tsx`; the shared kit is unchanged. Deviations from the slides above:
   - **Heavy effects,** all six used once, in their windows, checked at first, middle and last frame: `linearProgressiveBlur` (F11, endBlur 0→24 px, sharp at `//`); `chromaticAberration` (F12) on a copy of the `number` token and of the boat, each in its own small layer with an opaque ground (the effect keeps the centre sample's alpha), amount 0→9 px and back to 0 over the last 9 frames; `curves` (F13) on a duplicate layer of code lines 7–11 and gates 3–4, easing back over 0.5 s after 24.96 s; `tear` (F14) on the plate, whose text becomes *integer | &str* as the tear starts; `rainFall` (F16, `soft-solid`) over the basin's box only; `lightning` (F20) one strike on an empty layer over post 4.
   - The shared `RustCard` has no line-number gutter, so the code cards have none. Strings use the kit's soft gold (#e8d48a); `'counting_up` is laid over in orange, since the shared painter colours labels teal.
   - Layout: F01's gold question card sits right of the compiler message (no room under the code once the message opens); F04's gauge plates set in at the berths with dashed leaders from the card instead of lifting out of the signature (nothing in motion crosses code text); F06's towline arcs above the card and goes slack there; F11's cards are set at 32–36 px across the width: the blurred copy sits right of `// hello, world`, the three-line comment takes its place once it fades, the two `lucky_number` placements sit side by side (the comment above the code drops in on its own line, rather than sliding off the end of the first), and the doc-comment line is a card along the bottom; F12 shows each run in its own terminal card, in turn; F13's canal runs down beside the code, its gates at the side-channel mouths, labels at the channel ends; F14's first terminal fades as the `"six"` line takes its place; F17 adds a dashed `fn main` frame round the basin so the `return` arrow can leave it, and the counter board sits top-left of it; F19's struck `number != 0` is a caption under the lock; F20's fifth boat returns at s2 (the `for` card's array has five) and the sixth boat's deck is blank; F21–F22 draw the numbered flight top to bottom, from above, and F21's dashed 4 fades on "reverses"; F23's title sets right-aligned above the map's last lock.
   - Pause beats: the answer cards open below the question cards; the ring has the top-right corner to itself, and every element of F08, F15 and F22 settles before its gap starts.

## Appendix D: Decisions

- **Title.** *The Last Line Returns*, the old deck's title, kept: the recorded voice says it at the start and the end (F02, F23), and F10 ends on "The last line returns."
- **Recorded lines that break a rule:** none, left as recorded. F01's "By the end, you'll know exactly why" and F10's "Now back to the start" refer only to this video. F13 names `match` as "a more powerful way to branch" and F06 names a `let` in an `if` or `while` condition as "a different feature": both are features, not pointers to other material, and the screen adds nothing for them beyond the old deck's band and rustc's own note. F23's "Some things to try" carries the source's closing practice ideas as plain suggestions, with no "exercise" wording. The voice names no person, source, chapter or other video; "people" (F04, F11) and "most Rust programmers" (F21) are roles.
- **No new Rust.** Every snippet, output and message on screen is one the old deck showed. The voice's "calling a macro" (F05) has no code on the old deck, so it is a caption, *a macro call*, not an invented snippet. The `while` array loop's output (S3.5) stays a caption, as on the old deck.
- **Messages unwrapped.** The old deck wrapped E0308's `implicitly returns …` label (S0.1) to fit a 1000-pixel sketch; it is shown on rustc's own lines.
- **On screen versus the old reveal.js deck:**
  - The old rose-lit semicolon and gold question card (F01) stay, with a lock whose out-gate the semicolon closes; the old four stops (F02) become a canal map.
  - The old gold arrow from call to definition (F03) becomes a signpost and a channel down the gutter; the old teal type marks (F04) become gauge plates at a lock's in-gate.
  - The old two cards (F05) keep their words, with a gate for statements and boats for expressions; the old C/Ruby and Rust cards (F06) gain the value passed along and a towline that comes back empty.
  - The old arrow to *no semicolon: the block's value* (F07) becomes a chamber that lets its last line out; the pause answer (F08) reuses it with the plank.
  - The old *return value; leaves early* card (F09) gets a bywash; the old ✗/✓ pair (F10) keeps its captions, with the plank lifted out.
  - The old four comment cards (F11) stay, with the compiler's reading blurred after `//`.
  - The old condition highlights (F12, F13) gain a fork with a `bool` slot and a row of gates in shadow; the old error under the `if`-in-a-`let` (F14) gains a basin whose plate tears.
  - The old `loop` terminal (F16) gains a circling basin in rain; the old *break with a value* card (F17) a gate releasing a laden boat; the old labelled-loop trace (F18) two nested circuits.
  - The old countdown (F19) gains a lock emptying by its depth gauge; the old notes (F20) moored boats and the strike; the old range cells (F21, F22) a numbered flight.
  - The old three columns (F23) become three stretches of the map, and the title sits on the last lock's open gate.
- **Colours.** The old deck drew types in #5fd3e0, macros in rose and loop labels in a rust orange #f0845a. Here types use the kit's teal #5ec4b6, macros join functions in blue #6aa9ff, and labels use the kit's orange #e08a5b, so all ten Rust videos match.
- **The old outline's open decisions that touch this video:** comments keep a short slide of their own (S1.9), which mentions `///` doc comments; the bounds-check wording follows correction 3 (S3.5).
- **Heavy effects.** All six were allotted to this video; each is used once, where its meaning is the slide's idea: `linearProgressiveBlur` what the compiler ignores, `chromaticAberration` a number the compiler won't read as a `bool`, `curves` the arms never checked, `tear` a variable asked to hold two types, `rainFall` the loop that doesn't end, `lightning` the panic.
- **Device collisions avoided.** An earlier Creusot video drew a loop as a railway loop line and unrolled passes towards a horizon (with `linearProgressiveBlur`); here a loop is a basin a boat circles, and the progressive blur is used only on a comment. The *A Frame for Every Call* staircase is avoided: lock flights are drawn side-on as level chambers joined by gates, never as steps. The Lean port's containers and cranes are not used; boats carry a single value painted on the deck.

## Appendix E: Coverage

| Frame | Slide | Old outline beat (`frames.js` `b`) | PDF pages |
|---|---|---|---|
| F01 | S0.1 | 1 | 59–60 |
| F02 | S0.2 | 2 | — |
| F03 | S1.1 | 3 | 56–57 |
| F04 | S1.2 | 4 | 57–58 |
| F05 | S1.3 | 5 | 58 |
| F06 | S1.4 | 6 | 58–59 |
| F07 | S1.5 | 7 | 59 |
| F08 | S1.6 | 8 | 59 (extended; E0277 added) |
| F09 | S1.7 | 9 | 59–60 |
| F10 | S1.8 | 10 | 60 |
| F11 | S1.9 | 11 | 60–61 |
| F12 | S2.1 | 12 | 61–62 |
| F13 | S2.2 | 13 | 63 |
| F14 | S2.3 | 14 | 63–64 |
| F15 | S2.4 | 15 | 63–64 (extended; E0317 added) |
| F16 | S3.1 | 16 | 64–65 |
| F17 | S3.2 | 17 | 65 |
| F18 | S3.3 | 18 | 66 |
| F19 | S3.4 | 19 | 66–67 |
| F20 | S3.5 | 20 | 67 |
| F21 | S3.6 | 21 | 68 |
| F22 | S3.7 | 22 | 68 (extended) |
| F23 | S4.1 | 23 | 68 |

Not used, as in the old deck: the source's pointers to later material.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (the code card, the terminal card, the compiler message card, the countdown ring, the lock) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | a semicolon dropped into the lock's out-gate like a stop plank; an empty boat let out | — |
| S0-2 | a canal map with four locks on one line | — |
| S1-1 | a towpath signpost by the call, a channel down the gutter to the definition | — |
| S1-2 | gauge plates at a lock's in-gate; argument boats fitting their berths | — |
| S1-3 | a gate swung for a statement; boats with values on deck for expressions; a boat inside a statement | — |
| S1-4 | a towline into `(let y = 6)` that comes back slack; a value passed along `x = y = 6` | — |
| S1-5 | the block as a lock: water raised by a line, the last line floated out | — |
| S1-6 | the plank in the block's gate, an empty boat for `()` (pause ring; callbacks S1-5, S0-1) | — |
| S1-7 | a flight of two locks with a bywash for `return` | — |
| S1-8 | the stop plank lifted out, the boat leaving with 6 (callback S0-1) | — |
| S1-9 | the line as the compiler reads it, gone soft after `//` | `linearProgressiveBlur` |
| S2-1 | a fork whose gates open on a `bool` dropped in a slot; an integer that won't resolve | `chromaticAberration` |
| S2-2 | a row of gates, the ones after the first open gate pulled into shadow | `curves` |
| S2-3 | two arms pouring into one basin; its type plate torn | `tear` |
| S2-4 | a dry third inflow for `x = 0` (pause ring; callback S2-3) | — |
| S3-1 | a boat circling a basin in rain until Ctrl-C; a break gate and a continue short cut | `rainFall` |
| S3-2 | the break gate letting out a boat laden with 20 (callback S3-1) | — |
| S3-3 | two nested circuits, the outer one with a painted name board | — |
| S3-4 | a lock emptying, read off its depth gauge | — |
| S3-5 | moored boats found by number, a strike at the empty mooring; a boat passing each in turn | `lightning` |
| S3-6 | a flight of numbered locks, turned end for end by `.rev()` | — |
| S3-7 | the numbered flight again, 4 → 3 → 2 (pause ring; callback S3-6) | — |
| S4-1 | the map's three stretches summed up; the last lock letting the boat out (callbacks S0-2, S0-1) | — |
