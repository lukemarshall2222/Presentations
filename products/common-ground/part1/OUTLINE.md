# Bound to a Name
### Variables, types and the values they hold, in Rust: `let`, `mut`, constants and shadowing; the integer and floating-point types, overflow and the four ways to choose; `bool` and `char`; tuples, arrays and an index past the end
*An explainer for the first half of "Common Programming Concepts" in* The Rust Programming Language, *3rd edition (Rust 1.85, edition 2024), `material/The-Rust-PL.pdf`, PDF pp. 46–56: variables and mutability, constants, shadowing, scalar types (integers, literals, overflow, floats, numeric operations, `bool`, `char`), compound types (tuples, arrays) and invalid array element access. Every program, output and compiler message on screen is the old deck's, from real runs with rustc and cargo 1.98.1 (Appendix A).*

A rendered video (Remotion, 1920×1080) of 21 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 21 files `F01.mp3` … `F21.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no series line, no "part 1 of 2", nothing that says "last time" or "as we saw". The screen never says "the book", "chapter", "appendix", "listing" or a section name; page tags like *[pp. 50–51]* are production notes only. Two recorded lines point beyond this video ("for another time", F16; "which will matter soon", F17); they are left as recorded, and nothing on screen follows them up (Appendix D).
- **No people.** The recorded voice names none ("Rust programmers", "a person", "a user" are roles). The classroom is drawn empty: desks, cards, a blackboard, a register, never a figure.
- **Forward references are dropped** on screen. The voice's "for another time" (text handling) and "which will matter soon" (the unit value) get no caption, card or pointer.
- **Code is exact.** Every Rust snippet, command, terminal line and compiler message on screen is the one the old deck showed, which came from real runs with rustc/cargo 1.98.1 (old outline, *Corrections and additions*). Panic lines show the thread id as `(…)`, as the old deck did. Compiler messages keep rustc's layout (gutter, `-->` path, carets and labels, `help`); the old deck's line wraps, made to fit a 1000-pixel sketch, are undone, and nothing else is changed. Anything drawn that is not real output is labelled: the classroom pictures (*illustration*), the odometer (*illustration*, the narration's own picture), the chalk working on the pause answers (*worked by hand*). No version number is shown.
- **The voiceover is fixed.** Same 21 frames, same order, same words, same durations, same cue times; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (16.08 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "twice" (13.76 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, a 200 ms advance, no end holds).
- **Three pause beats** (S1.5 F07, S2.6 F14, S3.4 F20), found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring in the top-right corner; the question stays still, nothing else moves during the gap, and nothing else sits in the top-right corner while the ring is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S2-4 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: the compiler's markers reaching the lines they mean, a value written in pencil and rubbed out, a constant engraved, one name covered by the next, a value that won't fit a variable's type, the compiler unable to pick a type, two rulers with zero in different places, a carry falling off the last wheel, a count that wraps round a seating plan, a quotient drawn toward zero, an index stopped at the end of the rail. None is decoration.
  - No device is used twice. The exceptions are the four recurring elements below and the callbacks named as callbacks (S1.5 recalls S1.4's inner block; S2.6 recalls S2.5's seating plan; S3.3 recalls S3.2's peg rail; S3.4 recalls S3.1's pencil tray; S4.1 recalls S0.1's timetable and S0.2's chalk).
  - The metaphor world of this video is **a school classroom**: name cards on desks, a seating plan, the blackboard and its chalk, an exercise book, flash cards, rulers, a globe, a pencil tray, a coat-peg rail, the class register. Plain code motion (a caret under an error, a line lighting, a value moving between names) needs no world. Nothing is drawn from the other worlds of these Rust videos (a campsite, a market stall, a piano tuner's workshop, a canal with locks, moving house, a bicycle-share scheme, a cutting room, a drawing office, a driving school) or of earlier videos (control tower, search parties, workshop, studio, theatre, weather, sport, optics, post office, bank, garden, harbour, lab bench, railway, library, hotel, museum, border, kitchen, carpenter, shipping port, print shop, translation bureau, dry cleaner, mountain trail).
  - Nothing repeats the signature devices of earlier videos: no conveyor, staircase, lidded boxes, claim tickets, plate dispenser or *VERIFIED* stamp; no number line bent into a ring where 127 meets −128; no bars end to end against a maximum with the overhang in red; no name tag tied to a fixed value; no split-flap counter.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `bevelAlpha` (S1-3): the constant cut into a brass plaque, engraved rather than chalked: a value that can never change;
    - `radialProgressiveBlur` (S1-4): inside the braces, the nearest `x` sharp and the covered cards behind it going soft: from there, the name means only the newest one;
    - `hue` (S2-1): the highlight on a multiple-choice card cycling through the possible types, because nothing says which; it stops when `: u32` does;
    - `linearGradient` (S2-2): the shading along two rulers of the same length, dark below zero and light above, so `i8`'s zero sits mid-ruler and `u8`'s at the left end;
    - `sphere` (S2-8): a strip of characters from many scripts wrapped onto the classroom globe: everything a `char` can hold;
    - `checkerboard` (S3-3): the wall past the end of the peg rail turned into the image editor's "nothing here" pattern: memory an unchecked index would read, which isn't yours.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D, camera push-ins). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** ⇒ for steps, never ⟹; 1/2, never ½. Inside code and output, every character stays exactly as rustc and the program print it (`->`, `::`, `…`, `^^^^^`, `+++`).

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 11:46.8 of recorded speech (706.8 s over 21 frames, including three 4 s pauses), about **12:00** with ~0.65 s per scene for tails and gaps. 5 sections, 21 slides. |
| **Assumed audience** | Someone who has programmed in another language and has just installed Rust and run `cargo run`. No knowledge of ownership, traits or the standard library is assumed; the words *compile*, *variable*, *type* and *function* are taken as known. |
| **Thesis** | A name in Rust is bound once unless you say otherwise, and every value has one type the compiler knows; most mistakes about either are caught before the program runs, and the rest stop the program instead of doing quiet damage. |
| **One-line answer** | `let` binds once, `mut` says it will change, `const` never does, shadowing makes a new name; every number has one type and overflow is caught or chosen; tuples and arrays are fixed groups. |

**Terminology (all already in the recorded voiceover; on screen each is named once, when it first appears):**
- **Variable, binding, immutable:** `let x = 5;` binds the value to the name, and it stays. **`mut`** (`let mut x`): the value may change, and the reader is told so.
- **Constant** (`const`): never `mut`, its type written out, any scope, a value the compiler works out. Names in upper case with underscores.
- **Shadowing:** a second `let` with the same name makes a new variable that covers the old one, until its block ends.
- **Statically typed; type annotation** (`: u32`). **Signed / unsigned; `i8` … `i128`, `u8` … `u128`, `isize`, `usize`.** **Literal; type suffix** (`57u8`). **Default types:** `i32` for integers, `f64` for floats; `usize` for indexes.
- **Overflow; debug build, release build; panic; wrapping.** **`wrapping_add`, `checked_add`, `overflowing_add`, `saturating_add`.**
- **`f32`, `f64`; integer division; remainder** (`%`). **`bool`; `char`, Unicode scalar value.**
- **Tuple; destructure; `tup.0`; unit** (`()`, the empty tuple). **Array** (`[i32; 5]`, `[3; 5]`); **vector** (named only); **stack, heap** (named only); **index out of bounds.**

### Notation on screen
- **Code in JetBrains Mono with ligatures off,** so `->`, `!=` and `::` look as typed. At most 9 lines in a code card (the shadowing program, S1.4).
- **Numbers in captions** are plain: `300 − 256 = 44`, `−2⁷ … 2⁷ − 1`, `−5 / 3 → −1`. In code they are exactly as written (`-5 / 3`, `0b1111_0000`).
- **Results beside code** use `→` (`a.checked_add(10)  →  None`), as on the old deck; these are the printed values of real runs.
- **Captions are plain English,** at most ~3 lines beside a card. Lists build one item at a time.
- **Spoken forms** (Appendix B): u-size (`usize`), i-size (`isize`), i-thirty-twos (`i32`s), "b, quote, A" (`b'A'`), "zero x f f" (`0xff`), "tup dot zero" (`tup.0`), "wrapping add" (`wrapping_add`). The screen always writes the code form.

### Visual language
- **Ground and type,** from the Remotion kit (`kit.tsx` `C`): ground #16181d, panels #1f232b, warm white text #f3efe6, dim text #a3a9b6, Figtree for words, JetBrains Mono for code. Terminal panels sit on a darker ground, #0f1115.
- **One palette for the ten Rust videos,** with the kit's hex values:
  - **Rust keywords** violet #b39dff (`let`, `mut`, `const`, `fn`, `true`, `false`, `if`, `loop`, `for` …);
  - **types** teal #5ec4b6 (`i32`, `u8`, `usize`, `f64`, `bool`, `char`, `&str`, type tags);
  - **values and literals** gold #ffbf5e (numbers, `b'A'`, `'z'`); **strings** gold #ffbf5e as well, as the old deck drew them (it gave strings, chars and numbers one colour);
  - **functions and macros** blue #6aa9ff (`main`, `println!`, `wrapping_add`, `parse`);
  - **comments** dim #a3a9b6; **compiler errors** red #ff6b6b; **warnings** gold #ffbf5e; **success, checked answers** green #5fd99a; rustc's secondary labels (`-` under the first assignment) blue #6aa9ff, its `help` lines green;
  - **illustrations** in slate #9aa3b5 line work with the classroom's own warm accents (chalk #e8e4da on board green #24352e, brass #c9a45a, wood #8a6a48), kept to the drawings, never used for code.
  - The countdown ring is amber, the kit's #ffbf5e, and appears only on the three pause slides.
- **The classroom is drawn flat and empty:** a blackboard as a dark green panel with a wooden ledge, desks as simple front-on outlines, cards as folded tents, a globe on a stand. No people, no school names or crests.
- **The ground stays calm.** Cards are rounded; the camera moves only where a slide's animation says so.

### Recurring elements
1. **The Rust code card.** A dark panel (#1f232b) with Rust coloured token by token (roles above), a thin line-number gutter, and line highlights that slide in from the gutter. Every slide that shows Rust uses it.
2. **The terminal card.** A darker panel (#0f1115) headed *terminal* with three dim dots; `$ ` prompts dim, commands white, program output warm white, panics red. It shows only real output from the old deck.
3. **The compiler message card.** rustc's message as rustc prints it: `error[E…]: …` header in red, ` --> src/main.rs:L:C` dim, the gutter (`2 |`) dim, source lines white, primary carets `^^^` and their label red, secondary markers `-` and their labels blue, `help:` and `+++` green, `= note:` dim. Carets draw left to right when they first appear. Used in S0.1, S1.1, S1.3, S1.6, S2.1.
4. **The countdown ring.** Amber, top-right, empties over exactly 4 s with a soft *tick* on 4, 3, 2, 1; it runs only through the `<gap 4>` of S1.5, S2.6 and S3.4. Nothing else is in the top-right while it is up.

### Running examples (all from the old deck)
- **The `x` program** (S0.1, S1.1, S1.2): `let x = 5;` … `x = 6;`, which fails with E0384, then builds with `let mut x = 5;`.
- **`THREE_HOURS_IN_SECONDS`** (S1.3) and the **shadowing program** (S1.4, S1.5).
- **`spaces`** (S1.6) and **`"42".parse()`** (S2.1).
- **255 + 1 in a `u8`** (S2.4) and **250 + 10, four ways** (S2.5, S2.6).
- **`tup`** (S3.1, S3.4) and **`a = [1, 2, 3, 4, 5]`** (S3.2, S3.3).

### Pause beats (4 s countdown ring)
1. **S1.5, what does it print?** `let x = 2; let x = x * 3; { let x = x + 1; } println!("{x}");` *(Six. Two times three is six. The seven exists only inside the braces, and it's gone by the time we print.)*
2. **S2.6, wrap it.** `200u8.wrapping_add(100)` *(Forty four. Two hundred plus a hundred is three hundred, and wrapping takes away two fifty six. Checked add would have given None, and saturating add, two fifty five.)*
3. **S3.4, name the type.** `let t = ([1, 2], 'x', true);` *What is the type of t?* *(A tuple of: an array of two i32s, since integers default to i32; a char, because of the single quotes; and a bool: `([i32; 2], char, bool)`.)*

---

## S0. Cold open (~0.9 min) *[pp. 46–47]*

**S0.1: A mistake that never runs**
- A six-line program sets `x` to 5, prints it, sets it to 6 and prints again. In most languages that's fine.
  ```rust
  fn main() {
      let x = 5;
      println!("The value of x is: {x}");
      x = 6;
      println!("The value of x is: {x}");
  }
  ```
- In Rust it doesn't build:
  ```text
  error[E0384]: cannot assign twice to immutable variable `x`
   --> src/main.rs:4:5
  2 |     let x = 5;
    |         - first assignment to `x`
  4 |     x = 6;
    |     ^^^^^ cannot assign twice to immutable variable
  help: consider making this binding mutable
  2 |     let mut x = 5;
    |         +++
  ```
- So the mistake never runs: there is no program yet, and no bug to chase later.

*Voiceover (recorded, F01, 28.80 s; cues s1 9.68 · s2 16.08):*
> Here's a tiny program. It sets x to five, prints it, then sets x to six and prints it again. In most languages that's fine. {s1} In Rust, it doesn't build. The compiler says you can't assign twice to an immutable variable. {s2} So this mistake never runs. There's no program yet, and no bug to chase later. That's the habit to get used to: a lot of what goes wrong in other languages is caught here, before anything runs.

*Animation, slide S0-1 · A mistake that never runs*
- On "tiny" (0.48 s) the code card (recurring 1) sets in on the left; on "five," (2.88 s) line 2 `let x = 5;` lights; on "six" (5.52 s) line 4 `x = 6;` lights.
- **The device: a school timetable with two periods.** On "languages" (8.00 s) a timetable strip sets under the code card (*illustration*): two periods side by side, *build* and *run*, with a small bell drawn over *run*.
- s1 (9.68 s): on "build." (11.12 s) the *build* period fills red, and the compiler message card (recurring 3) opens on the right with `$ cargo run` above it; on "twice" (13.76 s) the `^^^^^` under `x = 6;` draws left to right; on "immutable" (14.48 s) the header's `immutable variable` underlines.
- s2 (16.08 s): on "never" (17.04 s) one chalk line strikes through the *run* period and its bell; on "program" (18.56 s) the period reads *no program yet*. On "caught" (26.24 s) a green caption sets under the strip, *stopped before the program exists*. Nothing moves after "runs." (28.08 s).

**S0.2: Title and road map**
- The title, *Bound to a Name*, and the subtitle *Variables, types and the values they hold, in Rust*.
- Three stops: names (`let`, `mut`, constants, shadowing) → numbers (the integer and floating-point types, overflow) → groups (tuples, arrays).

*Voiceover (recorded, F02, 22.48 s; cues s1 6.08):*
> Bound to a Name: how Rust handles variables, and the types of the values they hold. {s1} Three stops. First, names: let, mut, constants and shadowing. Then numbers: the integer and floating-point types, and what happens when a number gets too big. And last, groups of values: tuples and arrays.

*Animation, slide S0-2 · Title and road map*
- **The device: the lesson chalked on the blackboard.** On "Bound" (0.00 s) a blackboard fills the upper two-thirds (*illustration*) and the title *Bound to a Name* writes itself in chalk strokes (`evolvePath`), finishing on "how" (1.76 s); on "variables," (2.80 s) the subtitle sets under it in smaller chalk.
- s1 (6.08 s): on "stops." (6.40 s) three numbered chalk circles appear along the bottom of the board, joined by chalk arrows. On "names:" (8.16 s) circle 1 is captioned *names*; its four words chalk in under it as said, on "let," (9.12 s), "mut," (9.76 s), "constants" (10.64 s) and "shadowing." (11.20 s).
- On "numbers:" (12.80 s) circle 2, *numbers*; on "integer" (13.84 s) *types*; on "big." (17.76 s) *overflow*.
- On "groups" (19.52 s) circle 3, *groups*; on "tuples" (20.92 s) *tuples*, on "arrays." (21.88 s) *arrays*. Nothing moves after.

---

## S1. Names (~3.3 min) *[pp. 46–49]*

**S1.1: Immutable by default**
- Reading the error: it points at the first assignment (`let x = 5;`), then at the line that tries to change it. A variable made with plain `let` is immutable: once a value is bound to the name, it stays.
- It suggests the fix: add `mut` (`help: consider making this binding mutable`, `+++` under the place).
- Why immutable is the default: one piece of code assumes a value never changes, another changes it, but only sometimes. That bug is miserable to track down; when Rust says a value won't change, it won't.

*Voiceover (recorded, F03, 38.48 s; cues s1 4.72 · s2 8.96 · s3 17.68 · s4 21.12):*
> Let's read that error properly, because Rust errors are worth reading. {s1} It points at the first assignment, let x equals five. {s2} Then at the line that tries to change it. A variable made with plain let is immutable: once a value is bound to the name, it stays. {s3} And it suggests the fix: add mut. {s4} Why make immutable the default? Picture one piece of code that assumes a value never changes, and another that changes it, but only sometimes. That bug is miserable to track down. When Rust says a value won't change, it really won't, so you don't have to keep track of it yourself.

*Animation, slide S1-1 · Immutable by default*
- On "error" (0.72 s) the compiler message card from S0-1 moves to the centre at full width; the code card shrinks to a slim strip above it, all six lines readable.
- **The device: the message's own markers reaching the lines they mean.** s1 (4.72 s): on "points" (4.88 s) the blue `-` under `x` in the `2 |` row grows upward into a thin blue pointer that lands on `x` in line 2 of the code strip; on "assignment," (6.00 s) its label *first assignment to `x`* lights.
- s2 (8.96 s): on "line" (9.52 s) the red `^^^^^` stretches upward into a red pointer that lands on line 4; on "bound" (15.36 s) a short chalk link ties `x` to `5` in line 2, and on "stays." (16.64 s) it holds.
- s3 (17.68 s): on "fix:" (18.80 s) the three `help` rows light green; on "mut." (20.08 s) the `+++` lifts, and a green ghost `mut` slides into line 2 of the strip and waits there, unapplied (a suggestion, not an edit).
- s4 (21.12 s): on "Picture" (23.44 s) two small panels set below: *this code assumes x stays 5*; on "another" (27.32 s) *that code sometimes changes x*, with a dashed red arrow from it to the first; on "sometimes." (28.96 s) the arrow flickers once, on and off; on "miserable" (31.04 s) a red caption *a bug that is hard to find later*. On "really" (35.28 s) the dashed arrow is cut and the first panel takes a green ✓. Nothing moves after "yourself." (37.80 s).

**S1.2: mut**
- With `let mut x = 5;` the program builds and prints 5, then 6:
  ```console
  $ cargo run
  The value of x is: 5
  The value of x is: 6
  ```
- Mutability is still useful, and sometimes the clearest way to write something.
- `mut` is more than permission: anyone reading sees it on the declaration and expects the value to change further down.

*Voiceover (recorded, F04, 18.64 s; cues s1 10.40):*
> Add mut, and the program builds. It prints five, then six. Mutability is still useful, and sometimes it's the clearest way to write something. {s1} And mut is more than permission. Anyone reading the code sees it on the declaration and knows to expect this value to change further down.

*Animation, slide S1-2 · mut*
- On "Add" (0.00 s) the code card shows the program with `let mut x = 5;`, its `mut` lit green; on "builds." (1.76 s) the terminal card (recurring 2) opens on the right with `$ cargo run`.
- **The device: a value written in pencil, not ink.** On "prints" (2.80 s) an open exercise book lies under the code card (*illustration*), one ruled line headed `x`; on "five," (3.36 s) `5` is pencilled on it as the terminal prints `The value of x is: 5`; on "six." (4.16 s) an eraser rubs the `5` out and `6` is pencilled in its place, as the terminal prints the second line.
- s1 (10.40 s): on "mut" (10.56 s) a small pencil drawn beside the line's heading `x`, the same green as `mut`; on "reading" (13.12 s) the camera eases back to show the whole code card; on "declaration" (14.56 s) `mut` in line 2 and the pencil pulse together.
- On "change" (17.28 s) a faint dotted line runs from line 2 down to line 4, `x = 6;`, captioned *expect a change further down*. Nothing moves after.

**S1.3: Constants**
- `const THREE_HOURS_IN_SECONDS: u32 = 60 * 60 * 3;` Constants can never change, and are declared with `const` instead of `let`.
- Four differences from an immutable variable: never `mut`; the type must be written; any scope, including outside every function; the value must be a constant expression the compiler can work out.
- Set one from an ordinary variable and the build fails:
  ```rust
  let f = 3;
  const BAD: i32 = f;
  ```
  ```text
  error[E0435]: attempt to use a non-constant value in a constant
   --> src/main.rs:6:22
  6 |     const BAD: i32 = f;
    |                      ^ non-constant value
  ```
- Upper case with underscores, by convention. `60 * 60 * 3` instead of 10,800 keeps the meaning on the page and gives one place to change it.

*Voiceover (recorded, F05, 53.04 s; cues s1 13.44 · s2 32.48 · s3 39.44):*
> Constants are values that can never change, and they're declared with const instead of let. Here's one: three hours in seconds, a u32, sixty times sixty times three. {s1} Four differences from an immutable variable. You can never add mut to a constant. You must write its type. It can live in any scope, including outside every function, so the whole program can see it. And its value must be a constant expression, something the compiler can work out itself. {s2} Try to set one from an ordinary variable, and you get attempt to use a non-constant value in a constant. {s3} By convention constants are written in upper case, with underscores between words. Writing sixty times sixty times three, instead of ten thousand eight hundred, keeps the meaning on the page, and gives you one place to change it.

*Animation, slide S1-3 · Constants*
- On "const" (4.00 s) `const THREE_HOURS_IN_SECONDS: u32 = 60 * 60 * 3;` sets large in the code card, `const` lit violet; on "u32," (9.12 s) `: u32` lights teal; on "sixty" (10.48 s) `60 * 60 * 3` lights gold.
- **The device: a constant engraved in a brass plaque (`bevelAlpha`).** s1 (13.44 s): on "Four" (13.44 s) the line lifts off the card onto a brass plaque (*illustration*), and `bevelAlpha` cuts its letters into the metal, 13.44–15.52 s: engraved, not chalked. Four small engraved tabs hang under the plaque as the differences are said: on "never" (16.72 s) *never `mut`*; on "type." (20.00 s) *type written out*; on "scope," (22.08 s) *any scope*; on "outside" (23.44 s) the camera pulls back to a plain school floor plan (*illustration*) with two rooms labelled `fn main` and `fn other`, the plaque hanging in the corridor outside both; on "constant" (28.64 s) the fourth tab, *a constant expression*.
- s2 (32.48 s): on "ordinary" (33.84 s) the camera returns; a small code card sets below the plaque, `let f = 3;` / `const BAD: i32 = f;`, the `f` chalked rather than engraved. On "attempt" (35.76 s) the compiler message card opens beside it; on "non-constant" (36.56 s) its `^` draws under `f`.
- s3 (39.44 s): on "upper" (41.60 s) the plaque's name lights; on "underscores" (42.88 s) its four underscores brighten. On "ten" (48.00 s) a dim `10800` appears beside `60 * 60 * 3`; on "meaning" (50.12 s) it fades, leaving a caption, *60 * 60 * 3 says what 10,800 means*; on "one" (51.84 s) the plaque's outline glows once, *one place to change it*.

**S1.4: Shadowing**
- A new variable can take the same name as an old one: the first is shadowed by the second.
  ```rust
  fn main() {
      let x = 5;
      let x = x + 1;
      {
          let x = x * 2;
          println!("inner scope: {x}");
      }
      println!("x is: {x}");
  }
  ```
- `x` is 5; `let x = x + 1;` makes a new `x`, 6, covering the old one; inside the braces another `let` makes 6 × 2 = 12.
- That `x` belongs to the inner block: when the block ends, it's gone, and `x` is 6 again.
  ```console
  $ cargo run
  inner scope: 12
  x is: 6
  ```

*Voiceover (recorded, F06, 32.24 s; cues s1 8.40 · s2 10.64 · s3 17.04 · s4 22.96):*
> You can also declare a new variable with the same name as an old one. Rust programmers say the first is shadowed by the second. {s1} Here x starts as five. {s2} Then let x equals x plus one makes a new x, six, which covers the old one. {s3} Inside the curly brackets, another let makes another x: six times two, twelve. {s4} But that x belongs to the inner block. When the block ends, it's gone, and x is six again. So the program prints twelve, then six.

*Animation, slide S1-4 · Shadowing*
- On "declare" (0.84 s) the code card sets in on the left; on "same" (2.48 s) the three `let x` of lines 2, 3 and 5 underline together.
- **The device: name cards stacked on one desk.** On "shadowed" (6.68 s) a desk drawn front-on (*illustration*) appears on the right, empty. s1 (8.40 s): on "five." (9.76 s) a folded name card `x = 5` stands on it, line 2 lit.
- s2 (10.64 s): on "new" (13.92 s) a second card `x = 6` is set down in front of the first, hiding all but its top edge, line 3 lit; on "covers" (15.60 s) the card behind dims.
- s3 (17.04 s): on "Inside" (17.04 s) a dashed outline, a small group table labelled *inner block*, draws at the front of the desk, lines 4–7 bracketed; on "another" (19.76 s) a third card `x = 12` stands on it, line 5 lit. On "twelve." (22.16 s) `radialProgressiveBlur` centres on the `12` card, the cards behind going soft towards the edges, 22.16–26.08 s: inside the braces, `x` means only the nearest card.
- s4 (22.96 s): on "belongs" (23.76 s) the group table's outline brightens; on "ends," (26.08 s) the table and its card lift away, the blur clears, and `x = 6` stands in front again. On "prints" (30.08 s) the terminal card opens; on "twelve," (30.48 s) `inner scope: 12`, on "six." (31.52 s) `x is: 6`.

**S1.5: Your turn: what does it print?** *(pause beat)*
- Question: what does the last line print?
  ```rust
  let x = 2;
  let x = x * 3;
  {
      let x = x + 1;
  }
  println!("{x}");
  ```
- Answer: 6. Two times three is six; the 7 exists only inside the braces, and is gone by the time of the print (checked: the program prints 6).

*Voiceover (recorded, F07, 23.15 s; cues s1 15.15; pause 11.15–15.15):*
> Your turn. x is two, then a new x is x times three, then inside some braces, x plus one. What does the last line print? `<gap 4>` {s1} Six. Two times three is six. The seven exists only inside the braces, and it's gone by the time we print.

*Animation, slide S1-5 · Your turn: what does it print?*
- On "turn." (0.32 s) a gold question card sets in, holding a code card; its lines set as they are read: on "two," (1.84 s) `let x = 2;`, on "three," (4.96 s) `let x = x * 3;`, on "braces," (6.96 s) the `{` and `}`, on "one." (8.48 s) `let x = x + 1;` between them; on "last" (9.92 s) `println!("{x}");` and, beside the card, *What does the last line print?*
- Pause, 11.15–15.15 s: the countdown ring (recurring 4) empties in the top-right corner. Nothing else moves.
- **The device: the inner working wiped with a board duster**, a callback to S1-4's inner block. s1 (15.15 s): on "Six." (15.15 s) a green answer card opens under the question with a large `6`. On "Two" (16.23 s) chalk working sets beside lines 1–2, `2 × 3 = 6` (*worked by hand*); on "seven" (18.67 s) a chalk `7` appears inside the braces, by line 4.
- On "gone" (21.71 s) a board duster sweeps once across the braces and the `7` is wiped away, leaving `6` alone; on "print." (22.59 s) the caption *the 7 lived only inside the braces · checked: the program prints 6*. Nothing moves after.

**S1.6: Shadowing is not mut**
- Each `let` makes a new variable, still immutable afterwards; because it's new, it can have a new type. The first `spaces` is a string, the second a number, and one name serves both:
  ```rust
  let spaces = "   ";
  let spaces = spaces.len();
  ```
- With `mut`, it is one variable changing value, so the type can't change:
  ```rust
  let mut spaces = "   ";
  spaces = spaces.len();
  ```
  ```text
  error[E0308]: mismatched types
   --> src/main.rs:3:14
  2 |     let mut spaces = "   ";
    |                      ----- expected due to this value
  3 |     spaces = spaces.len();
    |              ^^^^^^^^^^^^ expected `&str`, found `usize`
  ```

*Voiceover (recorded, F08, 33.28 s; cues s1 22.00):*
> Shadowing isn't the same as mut, in two ways. Each let makes a new variable that's still immutable afterwards. And because it's a new variable, it can have a new type. Say you read some spaces from the user, then want to store how many there were. The first spaces is a string, the second is a number, and you don't need two names. {s1} Try that with mut, and you're changing one variable's value, so the type can't change. The compiler says mismatched types: it expected a string slice, and found a u-size.

*Animation, slide S1-6 · Shadowing is not mut*
- On "Shadowing" (0.00 s) the left code card sets in with the two shadowing lines; on "immutable" (6.24 s) both `let`s light violet together.
- **The device: a classroom cubby for each variable, shaped for its type.** On "type." (10.56 s) two cubbies stand under the left card (*illustration*), each with a teal label: `spaces: &str` and `spaces: usize`. On "spaces" (12.32 s) three spaces, drawn as three small gold dots, drop into the first; on "many" (14.88 s) a gold `3` drops into the second. On "names." (20.96 s) the first cubby's label dims (shadowed) and the green ✓ *two variables, two types* sets under them.
- s1 (22.00 s): on "mut," (22.64 s) the right code card sets in with the `mut` lines, and under it a single cubby labelled `spaces: &str`, holding the three dots; on "value," (24.80 s) the gold `3` slides towards it and stops at the opening, the wrong shape to go in.
- On "mismatched" (28.56 s) the compiler message card opens under the right card, and a red ✗ marks it; on "expected" (30.16 s) the blue `-----` under `"   "` and its label light; on "found" (31.92 s) the red `^^^^^^^^^^^^` under `spaces.len()` draws, with *expected `&str`, found `usize`*.

---

## S2. Numbers (~4.8 min) *[pp. 50–53]*

**S2.1: Every value has one type**
- Rust is statically typed: the compiler must know the type of every variable before the program runs. Usually it works the type out.
- Turning the text `"42"` into a number could give an `i32`, a `u32`, a float, and more:
  ```rust
  let guess = "42".parse().expect("Not a number!");
  ```
  ```text
  error[E0284]: type annotations needed
   --> src/main.rs:2:9
  2 |     let guess = "42".parse().expect("Not a number!");
    |         ^^^^^        ----- type must be known at this point
  help: consider giving `guess` an explicit type
  ```
- Say which: `let guess: u32 = "42".parse().expect("Not a number!");`

*Voiceover (recorded, F09, 29.44 s; cues s1 19.44 · s2 24.08):*
> Rust is statically typed: the compiler must know the type of every variable before the program runs. Usually it works the type out for you. But sometimes many types are possible. Turning the text forty two into a number could give an i32, a u32, a float, and more. {s1} So here the compiler stops and asks: type annotations needed. {s2} Add colon u32 after the name, and now it knows which type to produce.

*Animation, slide S2-1 · Every value has one type*
- On "statically" (0.84 s) a caption sets top-left, *statically typed: every type known before the program runs*. On "Turning" (12.08 s) the code card sets in with the `guess` line; on "text" (12.72 s) `"42"` lights gold.
- **The device: a multiple-choice question nobody can answer (`hue`).** On "i32," (15.28 s) a chalk multiple-choice card hangs under `guess` (*illustration*) with its first option, `A  i32`; on "u32," (16.64 s) `B  u32`; on "float," (17.96 s) `C  f64`; on "more." (18.64 s) `D  …`. From 15.28 s the `hue` effect sends the card's highlight cycling through the options' tints: no answer settles.
- s1 (19.44 s): on "asks:" (21.48 s) the compiler message card opens below; on "type" (22.16 s) its red `^^^^^` draws under `guess` and the blue `-----` under `parse`.
- s2 (24.08 s): on "colon" (24.48 s) a teal `: u32` slides into the code line after `guess`; on "u32" (25.04 s) the hue stops (15.28–25.04 s), option `B  u32` is ticked green and the others dim. On "knows" (27.68 s) a green ✓ sets beside the corrected line.

**S2.2: Integer types**
- Twelve integer types; the letter says signed (`i`, can be negative) or unsigned (`u`), the number says how many bits:

  | bits | signed | unsigned |
  |---|---|---|
  | 8 | `i8` | `u8` |
  | 16 | `i16` | `u16` |
  | 32 | `i32` | `u32` |
  | 64 | `i64` | `u64` |
  | 128 | `i128` | `u128` |
  | word | `isize` | `usize` |
- With n bits, signed holds −2ⁿ⁻¹ … 2ⁿ⁻¹ − 1, so `i8` is −128 … 127; unsigned holds 0 … 2ⁿ − 1, so `u8` is 0 … 255.
- `isize` and `usize` are the machine's word size: 64 bits on a 64-bit computer. Signed values are stored in two's complement.

*Voiceover (recorded, F10, 40.96 s; cues s1 12.56 · s2 34.16):*
> Integers come in twelve types. The letter says signed or unsigned: i for integers that can be negative, u for ones that can't. The number says how many bits. {s1} With n bits, a signed type holds from minus two to the n minus one, up to two to the n minus one, minus one. So an i8 runs from minus a hundred and twenty eight to a hundred and twenty seven. An unsigned type holds zero up to two to the n, minus one: a u8 is zero to two fifty five. {s2} i-size and u-size are the size of the machine's word: sixty four bits on a sixty-four-bit computer.

*Animation, slide S2-2 · Integer types*
- On "twelve" (1.04 s) a wall chart sets in on the left (*illustration*): six rows, *8-bit* to *128-bit* and *word*, and two columns of teal type names; on "signed" (3.60 s) the column heads *signed* and *unsigned*; on "i" (5.52 s) the `i` of every left entry lights; on "u" (8.16 s) the `u` of every right entry; on "bits." (11.60 s) the bit counts light.
- **The device: two rulers of the same length, with zero in different places (`linearGradient`).** s1 (12.56 s): on "signed" (13.76 s) the caption `−2ⁿ⁻¹ … 2ⁿ⁻¹ − 1` sets on the right; on "i8" (21.28 s) a wooden classroom ruler labelled `i8` slides in under it (*illustration*), 256 fine marks, and `linearGradient` shades it from dark at the left end to light at the right, the change of shade at its middle mark, `0`; on "eight" (23.84 s) `−128` at the left end, on "seven." (25.28 s) `127` at the right.
- On "unsigned" (26.68 s) the caption `0 … 2ⁿ − 1`, and a second ruler of the same length, `u8`, slides in under the first, its shading light all the way, `0` at its left end; on "five." (33.32 s) `255` at its right end. The two rulers sit one above the other: the same 256 marks, zero in different places.
- s2 (34.16 s): on "i-size" (34.16 s) the chart's *word* row lights; on "sixty" (38.16 s) a note, *isize, usize: 64 bits on a 64-bit machine*; on "computer." (40.44 s) a dim caption under it, *signed values are stored in two's complement*.

**S2.3: Writing numbers**
- Integer literals, with the value a real run printed:

  | literal | prints | |
  |---|---|---|
  | `98_222` | `98222` | decimal |
  | `0xff` | `255` | hex |
  | `0o77` | `63` | octal |
  | `0b1111_0000` | `240` | binary |
  | `b'A'` | `65` | byte, `u8` only |
  | `57u8` | `57` | with a type suffix |
- Defaults: integers are `i32`; indexes are `usize`.

*Voiceover (recorded, F11, 40.56 s; cues s1 32.24):*
> You can write integers several ways. Underscores are just for reading: ninety eight underscore two two two is ninety eight thousand two hundred and twenty two. Zero x f f is hexadecimal, two fifty five. Zero o seven seven is octal, sixty three. Zero b is binary. And b, quote, A, is the byte value of the letter A, sixty five, which is always a u8. You can also add a type to the end, like fifty seven u8. {s1} If you're not sure which type to use, the default for integers is i32, and for indexing into a collection you'll use u-size.

*Animation, slide S2-3 · Writing numbers*
- On "several" (1.28 s) six blank flash cards set in a row across the screen (*illustration*).
- **The device: flash cards, literal on the front, value on the back.** On "ninety" (4.80 s) card 1 shows `98_222`; on "is" (7.20 s) it flips to `98222`, captioned *decimal*. On "Zero" (10.60 s) card 2 shows `0xff`; on "two" (13.36 s) it flips to `255`, *hex*. On "Zero" (14.88 s) card 3, `0o77`; on "sixty" (17.44 s) it flips to `63`, *octal*. On "Zero" (18.72 s) card 4, `0b1111_0000`; on "binary." (20.08 s) it flips to `240`, *binary*.
- On "b," (21.20 s) card 5, `b'A'`; on "sixty" (24.92 s) it flips to `65`; on "u8." (26.96 s) a teal tag, *byte, `u8` only*. On "fifty" (30.40 s) card 6, `57u8`; on "u8." (31.12 s) it flips to `57`, *with a type suffix*. A dim caption under the row: *values printed by a real run*.
- s1 (32.24 s): on "default" (34.56 s) a teal pill, *integers default to i32*; on "indexing" (37.44 s) a second, *indexes are usize*.

**S2.4: When a number is too big**
- A `u8` holds 0 to 255. With `x` read while the program runs:
  ```rust
  let x: u8 = read_number(); // 255
  let y = x + 1;
  ```
- Debug build (`cargo run`): Rust checks, and the program panics:
  ```console
  thread 'main' (…) panicked at src/main.rs:20:13:
  attempt to add with overflow
  ```
- Release build: no check; the value wraps round like an odometer, 256 becomes 0, and the program prints `y = 0`. No crash, almost certainly a wrong answer; relying on the wrap is a bug.
  ```console
  $ cargo run --release
  y = 0
  ```
- If the compiler can see the overflow (a constant `x`), it won't build:
  ```text
  let x: u8 = 255;  let y = x + 1;
  error: this arithmetic operation will overflow
    attempt to compute `u8::MAX + 1_u8`, which would overflow
  ```

*Voiceover (recorded, F12, 41.12 s; cues s1 7.76 · s2 18.40 · s3 34.72):*
> A u8 holds zero to two fifty five. So what happens when x is two fifty five, and you add one? {s1} In a debug build, which is what cargo run gives you, Rust checks. The program panics, which means it stops with an error: attempt to add with overflow. {s2} In a release build, built with the release flag, there's no check. The number wraps around, the way an odometer does, and two fifty six becomes zero. No crash, but almost certainly a wrong answer. Relying on that wrapping is considered a bug. {s3} And if the compiler can already see the overflow, say x is a constant, it won't build the program at all.

*Animation, slide S2-4 · When a number is too big*
- On "u8" (0.24 s) the code card sets in, top-left, with a dim caption *x is read while the program runs*.
- **The device: an odometer with eight binary wheels** (*illustration*: the narration's own picture). On "zero" (1.36 s) it sets in on the right reading `0000 0000`; on "two" (5.16 s) the wheels spin up to `1111 1111`, with `= 255` beside them; on "one?" (6.80 s) a `+1` hovers over the rightmost wheel.
- s1 (7.76 s): on "debug" (8.08 s) a red label *debug build* over the left half; on "checks." (11.60 s) the wheels start to turn and jam, a red catch dropping between them; on "panics," (13.24 s) the terminal card (recurring 2) opens under the label with `thread 'main' (…) panicked at src/main.rs:20:13:`, and on "attempt" (16.00 s) the line `attempt to add with overflow`.
- s2 (18.40 s): on "release" (18.56 s) a gold label *release build* over the right half; on "flag," (20.72 s) a second terminal card, `$ cargo run --release`. On "wraps" (23.08 s) the wheels roll over from the right, each one carrying into the next; on "odometer" (24.48 s) the last carry, a `1`, reaches the left end where there is no ninth wheel and falls off; on "zero." (27.44 s) the wheels read `0000 0000` and the terminal prints `y = 0`; on "wrong" (30.48 s) `y = 0` takes a gold underline, *no crash, but a wrong answer*.
- s3 (34.72 s): on "constant," (38.56 s) a dim card sets along the bottom, `let x: u8 = 255;  let y = x + 1;`; on "build" (39.76 s) the red line `error: this arithmetic operation will overflow` and the dim line ``attempt to compute `u8::MAX + 1_u8`, which would overflow`` under it.

**S2.5: Say what you mean**
- If overflow is possible, say what you want. Every integer type has four families of methods. Take `250u8` plus 10:
  ```rust
  let a: u8 = 250;   // then a + 10, four ways
  ```
- Results from a real run:

  | call | result | |
  |---|---|---|
  | `a.wrapping_add(10)` | `4` | wraps on purpose, in every build |
  | `a.checked_add(10)` | `None` | did it fit? no |
  | `a.overflowing_add(10)` | `(4, true)` | the value and a flag |
  | `a.saturating_add(10)` | `255` | stops at the limit |

*Voiceover (recorded, F13, 32.32 s; cues s1 11.60 · s2 16.64 · s3 22.24 · s4 28.40):*
> If overflow is possible, say what you want instead. The standard library gives every integer type four families of methods. Take two fifty u8 plus ten. {s1} wrapping add wraps around on purpose, in every build: four. {s2} checked add gives back None when the result doesn't fit, so you have to handle that case. {s3} overflowing add gives you the wrapped value and a flag: four, and true for it overflowed. {s4} And saturating add stops at the limit: two fifty five.

*Animation, slide S2-5 · Say what you mean*
- On "standard" (4.00 s) a header sets, *four families of methods*; on "families" (6.88 s) four empty row frames stack under it. On "Take" (8.56 s) the code card sets in above them with `let a: u8 = 250;   // then a + 10, four ways`.
- **The device: a seating plan of 256 seats.** On "fifty" (9.12 s) a classroom seating plan sets in on the right (*illustration*): 16 rows of 16 seats, numbered 0 to 255 in reading order, a gold marker on seat 250; on "ten." (10.72 s) the five seats left, 251 to 255, glow faintly: ten steps are asked for.
- s1 (11.60 s): on "wrapping" (11.60 s) row 1 fills, `a.wrapping_add(10)`; on "around" (12.80 s) the marker steps to 255 and carries on from seat 0 at the front, stopping at seat 4; on "four." (15.68 s) the row's result `4`, *wraps on purpose*.
- s2 (16.64 s): on "checked" (16.64 s) the marker is back on 250 and row 2 fills, `a.checked_add(10)`; on "None" (18.00 s) it steps to 255 and stops against the back wall, no seat under it; result `None`, *did it fit? no*. s3 (22.24 s): on "overflowing" (22.24 s) row 3, `a.overflowing_add(10)`; on "four," (25.76 s) the marker wraps to seat 4 again, and on "true" (26.64 s) a small red flag goes up on it; result `(4, true)`, *the value and a flag*.
- s4 (28.40 s): on "saturating" (28.64 s) row 4, `a.saturating_add(10)`; on "limit:" (30.32 s) the marker steps to the last seat, 255, and stays; on "five." (31.60 s) result `255`, *stops at the limit*.

**S2.6: Your turn: wrap it** *(pause beat)*
- Question: `200u8.wrapping_add(100)` = ?
- Answer: 44. 200 + 100 = 300, and wrapping takes away 256: `300 − 256 = 44`. `checked_add(100)` would give `None`, `saturating_add(100)` 255 (all from a real run).

*Voiceover (recorded, F14, 21.96 s; cues s1 9.48; pause 5.49–9.48):*
> Try one. Two hundred u8, wrapping add a hundred. What do you get? `<gap 4>` {s1} Forty four. Two hundred plus a hundred is three hundred, and wrapping takes away two fifty six. Checked add would have given None, and saturating add, two fifty five.

*Animation, slide S2-6 · Your turn: wrap it*
- On "Try" (0.00 s) a gold question card sets in; on "Two" (1.12 s) `200u8.wrapping_add(100)` sets in it, large; on "get?" (5.04 s) `= ?` under it.
- Pause, 5.49–9.48 s: the countdown ring (recurring 4) empties in the top-right corner. Nothing else moves.
- **The device: the marker round the seating plan again**, a callback to S2-5. s1 (9.48 s): on "Forty" (9.48 s) a green answer card opens with a large `44`. On "three" (12.76 s) S2-5's seating plan returns, small, beside it, the marker on seat 200; it steps to 255, carries on from seat 0 and stops at 44.
- On "away" (14.76 s) the working sets in the answer card, `300 − 256 = 44`. On "Checked" (16.84 s) a dim line, `checked_add(100) → None`; on "saturating" (19.24 s) the rest of it, `·  saturating_add(100) → 255`. Nothing moves after.

**S2.7: Floats and arithmetic**
- Two float types, `f32` and `f64`; the default is `f64` (as fast on modern hardware, and more precise). IEEE-754.
  ```rust
  let x = 2.0;      // f64
  let y: f32 = 3.0; // f32
  ```
- Arithmetic works on every number type. Results from a real run: `5 + 10 → 15`, `95.5 - 4.3 → 91.2`, `4 * 30 → 120`, `56.7 / 32.2 → 1.7608695652173911`.
- Integer division drops the fraction, rounding toward zero: `-5 / 3 → -1`, not −2.
- The remainder keeps the sign of the left operand: `43 % 5 → 3`, `-43 % 5 → -3`.

*Voiceover (recorded, F15, 44.72 s; cues s1 24.16 · s2 33.92):*
> For numbers with a decimal point there are two types, f32 and f64. The default is f64: on modern hardware it's about as fast, and more precise. All the usual arithmetic works on every number type. Five plus ten, fifteen. Fifty six point seven divided by thirty two point two, about one point seven six. {s1} But integer division throws away the fraction, rounding toward zero. So minus five divided by three is minus one, not minus two. {s2} The remainder, written with percent, keeps the sign of the number on the left: forty three remainder five is three, and minus forty three remainder five is minus three.

*Animation, slide S2-7 · Floats and arithmetic*
- On "f32" (3.20 s) and "f64." (4.68 s) the code card's two lines set in, top-left; on "default" (6.24 s) a teal tag *default* clips onto `f64`; on "precise." (11.40 s) a dim caption, *f64 by default · IEEE-754*.
- On "arithmetic" (13.44 s) a column of operations sets on the right; on "type." (15.28 s) its four rows show with their real results; on "Five" (16.12 s) row 1, `5 + 10 → 15`, lights; on "Fifty" (18.40 s) row 4, `56.7 / 32.2 → 1.7608695652173911`; on "about" (22.12 s) its digits after `1.76` dim.
- **The device: a chalk number line with a blackboard magnet at zero.** s1 (24.16 s): on "division" (24.80 s) row 5, `-5 / 3 → -1`, is added; on "fraction," (26.16 s) a chalk number line from −2 to 2 sets under the code (*illustration*), with a round magnet on `0` and a chalk dot at −1.67 (the exact quotient); on "rounding" (26.96 s) the dot slides toward the magnet and snaps onto −1; on "two." (32.96 s) the −2 mark is crossed out.
- s2 (33.92 s): on "percent," (35.28 s) row 6, `43 % 5 → 3`; on "forty" (38.52 s) it lights. On "minus" (41.52 s) row 7, `-43 % 5 → -3`, sets in, and its left `-` travels along the row to the front of the result, landing on "three." (44.16 s); caption *a remainder takes the sign of the left side*.

**S2.8: bool and char**
- `bool` is `true` or `false`, one byte; mostly met in conditions.
  ```rust
  let t = true;
  let f: bool = false;
  ```
- `char` is one Unicode scalar value, four bytes, so it holds far more than English letters: `'z'`, `'ℤ'`, an emoji (drawn as a badge; Appendix A). Valid values: U+0000 … U+D7FF and U+E000 … U+10FFFF.
  ```rust
  let c = 'z';
  let z: char = 'ℤ';
  ```
- Single quotes for `char`, double quotes for strings: `'z'` is a char, `"z"` is a string.
- What a person sees as one character can take several chars.

*Voiceover (recorded, F16, 35.84 s; cues s1 8.00 · s2 19.28 · s3 23.52):*
> Two more simple types. A bool is true or false, and takes one byte. You'll mostly meet it in conditions. {s1} A char is a single Unicode value, and takes four bytes, so it can hold far more than plain English letters: a z, a mathematical double-struck Z, an emoji. {s2} Write chars in single quotes; double quotes are for strings. {s3} One caution: a char is one Unicode scalar value, and what a person thinks of as one character isn't always one of those. Text handling comes with its own surprises, for another time.

*Animation, slide S2-8 · bool and char*
- On "bool" (2.08 s) a blue-edged card headed `bool` sets in on the left; on "true" (2.96 s) `let t = true;`, on "false," (3.52 s) `let f: bool = false;`; on "byte." (4.80 s) a single byte cell under them, *1 byte*.
- **The device: the classroom globe of characters (`sphere`).** s1 (8.00 s): on "char" (8.16 s) a violet-edged card headed `char` sets in on the right; on "four" (11.04 s) four byte cells under it, *4 bytes · one Unicode scalar value*. On "far" (12.72 s) a flat strip of characters from many scripts slides in (*illustration*), and `sphere` wraps it onto a classroom globe on its stand, turning slowly, 12.72–18.80 s; on "z," (15.20 s) `'z'` lifts off the globe into the card as `let c = 'z';`; on "double-struck" (16.72 s) `'ℤ'` as `let z: char = 'ℤ';`; on "emoji." (18.16 s) the drawn cat-face badge.
- s2 (19.28 s): on "single" (20.24 s) a gold line under the cards, `'z'` *is a char*; on "double" (21.36 s) a second, `"z"` *is a string*.
- s3 (23.52 s): on "scalar" (26.56 s) a range strip sets under the `char` card: `U+0000 … U+D7FF`, a dimmed gap, `U+E000 … U+10FFFF`; on "person" (28.08 s) a gold caution card along the bottom, *what a person sees as one character can take several chars*. Nothing moves after "time." (35.28 s).

---

## S3. Groups (~2.3 min) *[pp. 53–56]*

**S3.1: Tuples**
- A tuple bundles a fixed number of values, of different types:
  ```rust
  let tup: (i32, f64, u8) = (500, 6.4, 1);
  ```
- Destructure it with a pattern: `let (x, y, z) = tup;` and `y` is 6.4 (`The value of y is: 6.4`).
- Or reach in by position, from zero: `tup.0  // 500`, `tup.1  // 6.4`.
- The empty tuple, `()`, is called unit: the value of an expression that has no other value.

*Voiceover (recorded, F17, 36.96 s; cues s1 11.40 · s2 20.36 · s3 26.68):*
> Now groups of values. A tuple bundles a fixed number of values, and they can have different types: here an i32, an f64 and a u8. {s1} To get the parts out, you can destructure it with a pattern: let x, y, z equals tup. Now y is six point four. {s2} Or reach in with a dot and a position, counting from zero: tup dot zero is five hundred. {s3} And the tuple with nothing in it has a name of its own, unit, written as empty parentheses. It's the value of an expression that has no other value, which will matter soon.

*Animation, slide S3-1 · Tuples*
- On "tuple" (2.36 s) the code card sets in along the top with the `tup` line.
- **The device: a pencil tray with three moulded compartments.** On "different" (5.44 s) a tray sets in under the code (*illustration*), three compartments of different shapes, holding gold `500`, `6.4` and `1`; on "i32," (7.28 s), "f64" (8.72 s) and "u8." (10.24 s) a teal type label clips under each.
- s1 (11.40 s): on "destructure" (13.08 s) `let (x, y, z) = tup;` sets in the code card; on "x," (15.36 s), "y," (15.68 s) and "z" (16.20 s) the three pieces lift out of the tray onto three small desks labelled `x`, `y` and `z`. On "six" (18.96 s) the terminal card prints `The value of y is: 6.4`.
- s2 (20.36 s): the pieces settle back; on "position," (21.84 s) small numbers `.0`, `.1`, `.2` are pressed into the tray's rim over the compartments; on "zero:" (23.12 s) `.0` lights; on "tup" (23.96 s) `tup.0  // 500` and `tup.1  // 6.4` set in the code card, and on "five" (25.44 s) the `500` compartment lights.
- s3 (26.68 s): on "nothing" (27.52 s) a second tray with no compartments at all slides in beside the first; on "unit," (29.68 s) it is labelled `()`; on "parentheses." (31.36 s) a caption, *unit: the empty tuple*; on "expression" (33.64 s) a dim second line, *the value of an expression with no other value*.

**S3.2: Arrays**
- An array holds several values of one type, with a fixed length: `let a = [1, 2, 3, 4, 5];`, indexes 0 to 4.
- Its type is the element type, a semicolon, the length: `let a: [i32; 5] = [1, 2, 3, 4, 5];`. The same notation builds repeats: `let a = [3; 5];` is five threes.
- Arrays live on the stack and suit data whose size never changes, like the twelve months. Something that can grow is a vector, on the heap; unsure? use a vector.

*Voiceover (recorded, F18, 34.24 s; cues s1 6.60 · s2 13.92 · s3 20.24):*
> An array also holds several values, but every one has the same type, and the length is fixed. {s1} Its type is written with the element type, a semicolon, and the length: an array of five i-thirty-twos. {s2} The same notation builds an array of repeats: three, semicolon, five, is five threes. {s3} Arrays live on the stack, and suit data whose size never changes, like the twelve months of the year. If you need something that can grow, that's a vector, which lives on the heap. And if you're unsure which to use, it's probably a vector.

*Animation, slide S3-2 · Arrays*
- On "array" (0.36 s) the code card sets in with `let a = [1, 2, 3, 4, 5];`.
- **The device: a rail of identical coat pegs.** On "several" (1.44 s) a coat-peg rail sets in under the code (*illustration*): five pegs numbered 0 to 4, with tags `1` to `5`; on "same" (3.76 s) all five tags take the same teal edge, `i32`; on "fixed." (5.52 s) end caps bolt onto both ends of the rail.
- s1 (6.60 s): on "element" (7.84 s) `let a: [i32; 5] = [1, 2, 3, 4, 5];` sets in, its `i32` lit; on "semicolon," (8.96 s) the `;` lights; on "length:" (10.16 s) the `5` lights and the rail's five pegs pulse once; caption *element type ; length*.
- s2 (13.92 s): on "repeats:" (15.68 s) `let a = [3; 5];` sets in; on "three," (16.80 s) a single `3` tag appears above the rail; on "five," (17.92 s) it is copied onto every peg, left to right.
- s3 (20.24 s): on "stack," (21.20 s) the rail is labelled *array · fixed length · on the stack*; on "twelve" (24.64 s) a wall calendar of twelve months hangs beside it (*illustration*), *e.g. the 12 months*. On "grow," (27.60 s) a pile of exercise books that can grow sets in on the right, *vector · can grow · on the heap*; on "vector." (33.60 s) a caption under it, *unsure? use a vector*.

**S3.3: Past the end**
- A program asks the user for an index and prints that element:
  ```rust
  let a = [1, 2, 3, 4, 5];
  // read a line from the user,
  // trim it, parse it as a usize
  let index: usize = /* … */;
  let element = a[index];
  println!("… {index} is: {element}");
  ```
- `3` prints `The value of the element at index 3 is: 4`. `10` panics, and the last line never runs:
  ```console
  $ cargo run
  Please enter an array index.
  10
  thread 'main' (…) panicked at src/main.rs:13:19:
  index out of bounds: the len is 5 but the index is 10
  ```
- Rust checks every index against the length while the program runs; many low-level languages don't, and would read memory that isn't yours. Rust stops instead.
- A bad index written in the code (`let element = a[10];`) is rejected before the program runs: `error: this operation will panic at runtime`.

*Voiceover (recorded, F19, 41.76 s; cues s1 7.20 · s2 9.60 · s3 19.04 · s4 33.92):*
> What if you index past the end? This program asks the user for an index, then prints that element. {s1} Type three, and it prints four. {s2} Type ten, and the program panics: index out of bounds, the length is five but the index is ten. The last line never runs. {s3} Rust checks every index like this against the length while the program runs, because it can't know what a user will type. In many low-level languages there's no check, and you'd quietly read memory that isn't yours. Rust stops instead. {s4} And if the bad index is right there in the code, like a ten written directly, the compiler rejects it before the program even runs.

*Animation, slide S3-3 · Past the end*
- On "index" (0.80 s) the code card sets in on the left; on "user" (4.08 s) its two comment lines and the `index` line light.
- s1 (7.20 s): on "three," (7.52 s) the terminal card prints `$ cargo run`, `Please enter an array index.`, `3`, and S3-2's peg rail returns under the code (callback), an index pointer stepping along to peg 3; on "four." (8.72 s) the `4` tag lifts, and the terminal prints `The value of the element at index 3 is: 4`.
- **The device: the index stopped at the end of the rail.** s2 (9.60 s): on "ten," (9.92 s) a second terminal card with `10`, and the pointer heads right past peg 4; on "panics:" (11.20 s) it hits the end cap and stops, red. On "index" (12.28 s) the panic lines print; on "five" (14.24 s) `the len is 5` lights, on "ten." (15.68 s) `the index is 10`; on "never" (17.44 s) the code's `println!` line dims.
- s3 (19.04 s): on "checks" (19.84 s) the end cap flashes, *checked*. On "low-level" (26.72 s) the end cap fades (*no check: illustration*), and the pointer slides off the rail onto the wall; on "memory" (30.24 s) the wall past the rail turns into a `checkerboard`, the image editor's sign for "nothing of yours here", 30.24–32.64 s; on "stops" (32.64 s) the end cap snaps back, the pointer returns to it, the checkerboard clears, and a green caption sets: *checked: stop, rather than read memory it doesn't own*.
- s4 (33.92 s): on "directly," (37.84 s) a dim card sets along the bottom, `let element = a[10];`; on "rejects" (39.44 s) the red line `error: this operation will panic at runtime` beside it.

**S3.4: Your turn: name the type** *(pause beat)*
- Question: `let t = ([1, 2], 'x', true);` What is the type of `t`?
- Answer: `([i32; 2], char, bool)`: an array of two `i32`s (integers default to `i32`), a `char` (single quotes) and a `bool`. Checked by compiling `let _: ([i32; 2], char, bool) = t;`.

*Voiceover (recorded, F20, 23.39 s; cues s1 12.83; pause 8.83–12.83):*
> Last one. A tuple holding an array of one and two, the letter x in single quotes, and true. What's its type? `<gap 4>` {s1} A tuple of: an array of two i-thirty-twos, since integers default to i32; a char, because of the single quotes; and a bool.

*Animation, slide S3-4 · Your turn: name the type*
- On "tuple" (1.28 s) a gold question card sets in, and `let t = (…);` builds in it as the parts are named: on "array" (2.16 s) `[1, 2]`, on "letter" (4.28 s) `'x'`, on "true." (6.72 s) `true`. On "type?" (8.24 s) the question *What is the type of t?* sets under it.
- Pause, 8.83–12.83 s: the countdown ring (recurring 4) empties in the top-right corner. Nothing else moves.
- **The device: the pencil tray labelled part by part**, a callback to S3-1. s1 (12.83 s): on "tuple" (12.99 s) a green answer card opens with a three-compartment tray in it; on "array" (14.51 s) `[1, 2]` drops into the first compartment, and on "i-thirty-twos," (15.55 s) its label `[i32; 2]` clips on; on "default" (17.83 s) a dim note under it, *integers default to i32*.
- On "char," (20.19 s) `'x'` drops into the second, labelled `char`; on "bool." (22.77 s) `true` into the third, labelled `bool`, and the whole answer `([i32; 2], char, bool)` sets in green above the tray, with the caption *checked by compiling* ``let _: ([i32; 2], char, bool) = t;``.

---

## S4. Outro (~0.6 min)

**S4.1: What the compiler knows**
- Names: `let` binds once; `mut` may change; `const` never; shadowing makes a new variable under an old name.
- Numbers: one type each; on overflow, a panic, a wrap, or the behaviour you chose.
- Groups: tuples (mixed types) and arrays (one type), both of fixed size.
- The thread: most mistakes stop at the compiler; the rest stop the program, before they can do quiet damage. *Bound to a Name.*

*Voiceover (recorded, F21, 33.44 s; cues s1 23.20 · s2 32.00):*
> So, a quick recap. Names are bound with let, and stay put unless you write mut; constants never change; and shadowing makes a new variable under an old name. Every number has one type, and when it overflows you either get a panic, a wrap, or the behaviour you chose. Tuples and arrays group values, with fixed sizes. {s1} And the thread through all of it: most mistakes stop at the compiler, and the rest stop the program, before they can do quiet damage. {s2} Bound to a Name.

*Animation, slide S4-1 · What the compiler knows*
- **The device: the class register, filled in column by column.** On "recap." (0.96 s) an open register sets in (*illustration*), three ruled columns headed *names*, *numbers* and *groups*.
- The *names* column fills as said: on "let," (3.12 s) *let: bound once*; on "mut;" (5.60 s) *mut: may change*; on "constants" (6.80 s) *const: never*; on "shadowing" (8.56 s) *shadowing: a new x*. The *numbers* column: on "number" (12.48 s) *one type each*; on "panic," (16.12 s) *overflow: panic,*; on "wrap," (16.72 s) *wrap, or your choice*. The *groups* column: on "Tuples" (19.36 s) *tuples: mixed types*; on "arrays" (20.16 s) *arrays: one type*; on "fixed" (21.68 s) *both fixed length*.
- s1 (23.20 s): on "thread" (23.44 s) S0-1's two-period timetable, *build | run*, slides in under the register (callback); on "compiler," (26.32 s) a green tick lands in *build*, *most mistakes stop here*; on "program," (28.60 s) a gold tick in *run*, *the rest stop the program*; on "damage." (30.48 s) a green band joins them: *most mistakes stop at the compiler; the rest stop the program*.
- s2 (32.00 s): on "Bound" (32.00 s) the title *Bound to a Name* chalks across the top of the register (callback to S0-2's chalk), finishing on "Name." (32.80 s). Nothing moves after.

---

## Appendix A: Facts and corrections

**Versions.** Every program, output and message on screen is the old deck's, compiled and run with rustc and cargo 1.98.1 (edition 2024). Error text is trimmed as the old deck trimmed it (the `For more information…` and `could not compile…` lines are dropped); paths are shown as `src/main.rs`. Messages the old deck wrapped to fit its sketch are shown unwrapped.

**The old outline's "Corrections and additions" that bear on this video's screen:**
1. **Panic messages carry a thread id now** (`thread 'main' (20464585) panicked at …`); the screen shows it as `(…)` (S2.4, S3.3).
2. **Known values fail at compile time.** `let x: u8 = 255; x + 1` and `a[10]` are rejected by the deny-by-default lints `arithmetic_overflow` and `unconditional_panic`; the panics on screen use values read at run time, and the compile-time cases are the bottom cards of S2.4 and S3.3.
4. **Remainder sign:** `-43 % 5` is −3 (S2.7).
5. **Constant error:** the real E0435 (S1.3).
8. **The heart-eyed-cat emoji** in the `char` example is lost in the PDF; the screen uses a drawn cat-face badge, not a mono glyph (S2.8).

**Real outputs and messages used on screen (rustc/cargo 1.98.1):**

| Slide | Input | Output |
|---|---|---|
| S0.1, S1.1 | `x = 6;` after `let x = 5;` | ``error[E0384]: cannot assign twice to immutable variable `x` `` at `src/main.rs:4:5`, with ``- first assignment to `x` ``, `^^^^^ cannot assign twice to immutable variable`, `help: consider making this binding mutable`, `let mut x = 5;` / `+++` |
| S1.2 | `let mut x = 5;` … | `The value of x is: 5`, `The value of x is: 6` |
| S1.3 | `const BAD: i32 = f;` | `error[E0435]: attempt to use a non-constant value in a constant` at `src/main.rs:6:22`, `^ non-constant value` |
| S1.4 | the shadowing program (strings shortened, as on the old deck) | `inner scope: 12`, `x is: 6` |
| S1.5 | the pause program | prints `6` |
| S1.6 | `spaces = spaces.len();` | `error[E0308]: mismatched types` at `src/main.rs:3:14`, `----- expected due to this value`, ``^^^^^^^^^^^^ expected `&str`, found `usize`` |
| S2.1 | `let guess = "42".parse()…` | `error[E0284]: type annotations needed` at `src/main.rs:2:9`, `type must be known at this point`, ``help: consider giving `guess` an explicit type`` |
| S2.3 | the six literals | `98222`, `255`, `63`, `240`, `65`, `57` |
| S2.4 | `x + 1` with `x = 255` read at run time | debug: `thread 'main' (…) panicked at src/main.rs:20:13:` / `attempt to add with overflow`; release: `y = 0`; constant `x`: `error: this arithmetic operation will overflow`, ``attempt to compute `u8::MAX + 1_u8`, which would overflow`` |
| S2.5 | `250u8` + 10, four ways | `4`, `None`, `(4, true)`, `255` |
| S2.6 | `200u8` + 100 | `wrapping_add` 44, `checked_add` `None`, `saturating_add` 255 |
| S2.7 | the arithmetic column | `15`, `91.2`, `120`, `1.7608695652173911`, `-1`, `3`, `-3` |
| S3.1 | `let (x, y, z) = tup;` | `The value of y is: 6.4` |
| S3.3 | index 3, index 10 | `The value of the element at index 3 is: 4`; `thread 'main' (…) panicked at src/main.rs:13:19:` / `index out of bounds: the len is 5 but the index is 10`; `a[10]` written directly: `error: this operation will panic at runtime` |
| S3.4 | `let _: ([i32; 2], char, bool) = t;` | compiles |

**Shortened code, as on the old deck.** The `x` in S2.4 is read with `read_number()`, the old deck's stand-in for the source's input code (the panic's line 20 is in the full program); S3.3's input lines are comments and `/* … */`; S1.4's strings are shortened (`inner scope: {x}`, `x is: {x}`) and its output matches them. None of these is presented as a complete program.

**Illustrations, not from the source,** each labelled where it could be mistaken for data: the timetable (S0.1, S4.1); the blackboard (S0.2); the exercise book and pencil (S1.2); the brass plaque and floor plan (S1.3); the desk and name cards (S1.4); the chalk working and duster (S1.5); the cubbies (S1.6); the multiple-choice card (S2.1); the wall chart and rulers (S2.2); the flash cards (S2.3); the binary odometer (S2.4); the seating plan (S2.5, S2.6); the magnet number line (S2.7); the globe and its strip of scripts (S2.8); the pencil trays and desks (S3.1, S3.4); the peg rail, calendar and pile of books (S3.2, S3.3); the checkerboard wall (S3.3); the register (S4.1).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used. `tools/gen-narr.mjs` (`SPOKEN`) rewrote `usize` → "u-size", `isize` → "i-size" and `i32s` → "i-thirty-twos" (its `u8s` → "u-eights" did not occur); the rest were written that way in the script (`narration/main/F*.txt`). Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| `usize` | "u-size" | F08, F10, F11 |
| `isize` | "i-size" | F10 |
| `[i32; 5]`, `[i32; 2]` | "five i-thirty-twos", "two i-thirty-twos" | F18, F20 |
| `i8`, `u8`, `i32`, `u32`, `f32`, `f64` | as written | throughout |
| `mut` | "mut" (reads "mute" on eleven_v4, as the old outline notes) | F02–F05, F08, F21 |
| `let x = 5;` | "let x equals five" | F03 |
| `98_222` | "ninety eight underscore two two two" | F11 |
| `0xff`, `0o77`, `0b` | "zero x f f", "zero o seven seven", "zero b" | F11 |
| `b'A'` | "b, quote, A" | F11 |
| `57u8`, `250u8`, `200u8` | "fifty seven u8", "two fifty u8", "two hundred u8" | F11, F13, F14 |
| `255`, `256` | "two fifty five", "two fifty six" | F10, F12–F14 |
| `wrapping_add` etc. | "wrapping add", "checked add", "overflowing add", "saturating add" | F13, F14 |
| `--release` | "the release flag" | F12 |
| `%` | "percent", "remainder" | F15 |
| `'ℤ'` | "a mathematical double-struck Z" | F16 |
| `&str` | "a string slice" | F08 |
| `let (x, y, z) = tup;` | "let x, y, z equals tup" | F17 |
| `tup.0` | "tup dot zero" | F17 |
| `()` | "empty parentheses" | F17 |
| `[3; 5]` | "three, semicolon, five" | F18 |
| `: u32` | "colon u32" | F09 |

## Appendix C: Build plan

A Remotion project in `products/common-ground/part1/video/`, from the Remotion kit, with the recorded audio instead of new TTS:
1. **Copy the kit** from `products/verified-rust/kit/remotion/`: `package.json`, the Remotion config, `src/kit.tsx` (palette `C`, `secF`, `useS`, `In`, `Card`, `Chip`, `Arrow`, `Num`, `Ring`), `src/chrome.tsx`, `src/lib.tsx` (`Code`, `Tbl`, `Tag`, `Box`), `src/fx.tsx` (`Fx`, `Illus`), `src/Main.tsx`/`Root.tsx`/`index.ts`, `src/timeline.mjs` and `tools/` (`stills.mjs`, `frame.mjs`, `meta.mjs`). Set the roles of the Rust palette (§0) in `kit.tsx`.
2. **A shared Rust kit, `rust.tsx`,** used by all ten Rust videos (write it once, from `verus.tsx` and the old storyboards' `rl`/`term`/`tline` in `storyboard/frames.js`): the Rust highlighter (keywords violet, types teal, literals and strings gold, functions and macros blue, comments dim, labels orange); `RustCard` (recurring 1: line gutter, line highlights, ghost insertions such as S1.1's `mut`); `TermCard` (recurring 2: `$ ` prompts dim, panics red); `RustcMsg` (recurring 3: header, `-->`, gutter, source lines, primary `^^^` red and secondary `---` blue drawn left to right, labels, `help` and `+++` green, `= note` dim). The countdown ring is the kit's `Ring`. A `motifs.tsx` for this video holds the classroom drawings (blackboard, desk and name card, plaque, cubby, ruler, flash card, odometer, seating plan, globe stand, pencil tray, peg rail, register, timetable).
3. **Audio.** Copy `deck/audio/F01.mp3 … F21.mp3` unchanged into `video/public/audio/`.
4. **Timing.** Build `video/src/timing.json` from the 21 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F21`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between one voice's end and the next one's start (no end holds). Each animation step is keyed by a cue name (`'s2'`) or by a recorded time key (`'13.76s'`, the word's start as written in this outline); a helper `at('twice', 13.76)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks the outline's time.
5. **Pauses.** F07 11.154–15.151 s, F14 5.486–9.483 s, F20 8.829–12.826 s (each 3.997 s). The countdown ring runs exactly over each; every other element in those scenes is frozen for the gap, and nothing else is drawn in the top-right corner while the ring is up.
6. **Heavy effects** (`@remotion/effects/<name>`, through `Fx` / `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), each gated to its window and layer:
   - `bevelAlpha` (S1-3, F05): on the plaque's lettering only, 13.44–15.52 s, then held as a static bevel (render the final frame as an image so later steps don't re-run the effect);
   - `radialProgressiveBlur` (S1-4, F06): on the desk layer, centred on the `12` card, 22.16–26.08 s, easing in and out over ~0.3 s;
   - `hue` (S2-1, F09): on the multiple-choice card's highlight only, 15.28–25.04 s, a slow rotation stopping on teal;
   - `linearGradient` (S2-2, F10): on the two rulers only, set on 21.28 s (`i8`) and 26.68 s (`u8`), the `i8` stop at the ruler's middle;
   - `sphere` (S2-8, F16): on the strip of characters, 12.72–18.80 s, with a slow rotation;
   - `checkerboard` (S3-3, F19): on the wall area right of the rail's end only, 30.24–32.64 s.
   **Their parameters are unchecked;** read each `.d.ts` before building, and test each on a full-size still before building the scene round it.
7. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, the top-right corner clear while the ring is up, no series line anywhere, code and messages exactly as in Appendix A); then render to `out/bound-to-a-name.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 12:00.
8. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.
9. **As built (Remotion storyboard, 2026-12-11).** Deviations from the slide animations above:
   - **Kit colours:** strings use the shared kit's soft gold (`R.str` #e8d48a) and the terminal ground #101216, per the series palette.
   - **S1-1:** the two *why* panels sit in a right-hand column beside the message (not below it). The `+++` "lifts" as a green glow in place, so nothing travels over code text; the ghost `mut` then grows into line 2.
   - **S1-3:** `THREE_HOURS_IN_SECONDS` has three underscores, not four; all three brighten. `bevelAlpha` bevels the plaque surface with the letters knocked out (so they read as cut in). After 15.52 s a CSS drop-shadow keeps the engraved look.
   - **S1-5:** the board duster sweeps down through the right of the braces, where the chalk 7 is, so it never passes over code text.
   - **S2-1:** the `hue` rotation runs 0° → 720°, so it settles on the teal highlight at 25.04 s. The highlight also hops among the options already shown.
   - **S2-2:** `linearGradient` replaces the ruler body. On `i8` the dark shade spreads from the left end to the zero mark (21.28 s + ~4 s). On `u8` it is static, the boundary at the left end (26.68 s + 4 s). Outside those windows a CSS gradient with the same stops keeps the shading.
   - **S2-4:** the debug terminal shows only the two panic lines, as above (no `$` line). The binary odometer's carry hops left with the roll before it falls off.
   - **S2-5:** the moving marker carries a small seat-number tag. The back wall is labelled *no seat 256*.
   - **S2-7:** the travelling `-` arcs below its row, not over the code.
   - **S2-8:** there is no separate flat slide-in. The strip of scripts is wrapped by `sphere` with its radius easing from 1000 to 200 (the strip curling onto the globe), turning 0–70° about Y. From 18.80 s the globe is a plain DOM disc with the same strip and shading.
   - **S3-3:** the `checkerboard` fades in and out through a wall-coloured overlay: `HtmlInCanvas` refused to render with a wrapper opacity below 1. The faded end cap is labelled *no check*.
   - **S3-1, S2-4 (release), S3-3:** terminal cards show `$ cargo run` / `$ cargo run --release` only where the outline's own console blocks have them.

## Appendix D: Decisions

- **Title.** *Bound to a Name*, the old deck's title, kept: the recorded voice opens and closes on it (F02, F21).
- **Recorded lines that break a rule, left as recorded:**
  - F16, "Text handling comes with its own surprises, for another time." A forward reference to material outside this video. Nothing on screen follows it up; the caution card says only what is true here.
  - F17, "which will matter soon." It points past this video (to a block ending in a semicolon). No caption or pointer is drawn for it.
  - No recorded line names a person, a source, a chapter or another video. "Rust programmers" (F06), "a person" (F16) and "a user" (F19) are roles.
- **No new Rust.** Every snippet, output and message on screen is one the old deck showed. Nothing is taken from the source beyond it; the four arithmetic rows the voice skips (`95.5 - 4.3`, `4 * 30`) are the old deck's own rows.
- **Messages unwrapped.** The old deck wrapped E0384 (S0.1), E0435, E0308 and the PO-style labels to fit a 1000-pixel sketch, and its S0.1 copy of E0384 shortened the label to `cannot assign twice`. At 1920 pixels every message is shown on rustc's own lines; S0.1 and S1.1 show the same full E0384, as S1.1 did on the old deck.
- **On screen versus the old reveal.js deck:**
  - The old green caption (F01) stays, under a new two-period timetable whose *run* period is struck out. The old three numbered stops (F02) are chalked on a blackboard.
  - The old coloured row boxes over the error (F03) become the message's own `-` and `^^^^^` reaching up into the code; the old two boxes and dashed arrow keep their words.
  - The old tag on `mut` (F04) becomes a value pencilled and rubbed out.
  - The old four cards (F05) become engraved tabs under a plaque, and "any scope, even global" is shown as the corridor of a floor plan.
  - The old stack of name tags and dashed inner box (F06) become name cards on a desk and a group table, with the blur.
  - The old type pills (F08) become cubbies, and the mismatch is shown as a value that won't go in.
  - The old dim fan of types (F09) becomes a multiple-choice card with `hue`.
  - The old two number lines (F10) become two rulers of the same length; the old literal table (F11) becomes flash cards.
  - The old dial (F12) becomes the binary odometer the voice describes; the old four rows (F13) keep their results and gain a seating plan.
  - The old results column (F15) stays, with a magnet number line for rounding toward zero.
  - The old emoji badge and range strip (F16) stay, with a globe for the breadth of `char`.
  - The old three coloured slots (F17) become a pencil tray; the old cells (F18) become a peg rail; the old cards (F19) gain the rail's end cap and the checkerboard.
  - The old three columns (F21) become a register.
- **Colours.** The old deck drew types in #5fd3e0, macros in rose and strings in the literals' gold. Here types use the kit's teal #5ec4b6 and macros join functions in blue #6aa9ff, so all ten Rust videos match; strings keep the old gold (there was no separate string colour to keep).
- **The old outline's open decisions that touch this video:** the overflow-at-compile-time aside stays as the bottom card of S2.4, and the constant out-of-bounds index as the bottom card of S3.3, as decided in production. The emoji is a drawn badge (S2.8). Titles kept.
- **Heavy effects.** All six were allotted to this video; each is used once, where its meaning is the slide's idea: `bevelAlpha` the engraved constant, `radialProgressiveBlur` the nearest name in focus, `hue` the type nobody named, `linearGradient` where zero sits, `sphere` the breadth of `char`, `checkerboard` memory that isn't yours.
- **Device collisions avoided.** The Verus series bent the `i8` line into a cylinder and an earlier Aeneas video stacked two bars against a maximum with a red overhang; overflow here is a binary odometer (the voice's own image) and a seating plan. The Lean series tied a name tag to a fixed value; the name cards here stack and are covered, and the immutable value is shown by ink and engraving instead.

## Appendix E: Coverage

| Frame | Slide | Old outline beat (`frames.js` `b`) | PDF pages |
|---|---|---|---|
| F01 | S0.1 | 1 | 46–47 |
| F02 | S0.2 | 2 | — |
| F03 | S1.1 | 3 | 46–47 |
| F04 | S1.2 | 4 | 47 |
| F05 | S1.3 | 5 | 48 (E0435 added) |
| F06 | S1.4 | 6 | 48–49 |
| F07 | S1.5 | 7 | 48–49 (extended) |
| F08 | S1.6 | 8 | 49 |
| F09 | S2.1 | 9 | 50 |
| F10 | S2.2 | 10 | 50–51 |
| F11 | S2.3 | 11 | 51 |
| F12 | S2.4 | 12 | 51–52 (compile-time case added) |
| F13 | S2.5 | 13 | 52 |
| F14 | S2.6 | 14 | 52 (extended) |
| F15 | S2.7 | 15 | 52–53 (`-43 % 5` added) |
| F16 | S2.8 | 16 | 53 |
| F17 | S3.1 | 17 | 53–54 |
| F18 | S3.2 | 18 | 54–55 |
| F19 | S3.3 | 19 | 55–56 (compile-time case added) |
| F20 | S3.4 | 20 | 53–55 (extended) |
| F21 | S4.1 | 21 | — |

Not used, as in the old deck: the source's full input-reading program for the index example (shown shortened), and its pointers to later material.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (the code card, the terminal card, the compiler message card, the countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | a two-period timetable, *build* failed and *run* struck out | — |
| S0-2 | the title and three stops chalked on a blackboard | — |
| S1-1 | the message's own `-` and `^^^^^` reaching up to the lines they mean; a `+++` ghost waiting in place | — |
| S1-2 | a value pencilled in an exercise book, rubbed out and rewritten | — |
| S1-3 | a constant engraved in a brass plaque, hung in the corridor of a floor plan | `bevelAlpha` |
| S1-4 | name cards stacked on one desk; a group table for the inner block | `radialProgressiveBlur` |
| S1-5 | chalk working, the inner 7 wiped by a board duster (pause ring; callback S1-4) | — |
| S1-6 | a cubby shaped for each type; a value that won't go in | — |
| S2-1 | a multiple-choice card whose highlight can't settle | `hue` |
| S2-2 | two rulers of the same length with zero in different places | `linearGradient` |
| S2-3 | flash cards flipping from literal to value | — |
| S2-4 | a binary odometer: jammed in debug, rolled over in release, its carry falling off | — |
| S2-5 | a 256-seat seating plan, the marker counting ten seats four ways | — |
| S2-6 | the marker round the seating plan again (pause ring; callback S2-5) | — |
| S2-7 | a chalk number line with a magnet at zero; a sign travelling with the left operand | — |
| S2-8 | a classroom globe of characters | `sphere` |
| S3-1 | a pencil tray with three moulded compartments, emptied onto three desks | — |
| S3-2 | a rail of identical coat pegs; a twelve-month calendar; a pile of books that grows | — |
| S3-3 | the index stopped by the rail's end cap; past it, a wall that isn't yours | `checkerboard` |
| S3-4 | the pencil tray labelled part by part (pause ring; callback S3-1) | — |
| S4-1 | the class register filled in column by column (callbacks S0-1, S0-2) | — |
