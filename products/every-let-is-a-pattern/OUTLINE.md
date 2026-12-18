# Every Let Is a Pattern *(working title)*
### Patterns in Rust, in two parts: where patterns go and which of them may fail, then taking values apart, ignoring what you don't need, and testing what a pattern can't

*An outline for two videos on *The Rust Programming Language*, 3rd edition (Rust 1.85, edition 2024), "Patterns and Matching": `material/The-Rust-PL.pdf`, PDF pp. 355–372. Builder tags like *[p. 360]* name the source pages, for the builder only. Every program and compiler message on screen was compiled, and run where it compiles, with rustc/cargo 1.98.1. `check/check.py` rebuilds all 77 cases in a scratch copy and diffs against `check/expected/`: 77/77 match.*

Rendered videos (Remotion, 1920×1080) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.
- **Two videos, each standalone.**
  - ***Every Let Is a Pattern*** (Part 1 here, ~13 min): what a pattern is; the six places patterns go, including the ones nobody notices (`let`, `for`, parameters); refutable and irrefutable patterns, which construct takes which, and `let...else`; literals, names and shadowing, `|`, and ranges, with the compiler working out exactly which values a match leaves out.
  - ***Take It Apart*** (Part 2 here, ~12 min): destructuring structs, enums, nested enums and mixed tuples; ignoring with `_`, `_x` and `..`, and where each one bites; match guards; `@` bindings.

  "Part 1" and "Part 2" are labels for the builder. Neither video says them, and neither mentions the other. Part 2 recaps in one sentence what a pattern is, and in two what a name in a pattern does.
- **It never points at its source.** Not "the book", "chapter", "listing", or a page. It names no people. It makes no forward references: the source's pointers ahead ("Ignoring Values in a Pattern", "match guards") are answered on the spot or dropped.
- **Code and compiler messages are exact,** as rustc 1.98.1 prints them (Appendix A lists every difference from the printed text). A message is cropped to the lines being discussed and labelled *output trimmed*. Code that isn't in the source is tagged *for example*; anything drawn that isn't real output is tagged *illustration*.
- **Short gaps between scenes:** about 0.6 s, with no end holds. Each video has **three pause beats**, each with the 4-second countdown ring.
- **One animation per slide,** written under its beat. One moving idea at a time, moving only while the narration is on it. During a countdown only the question and the ring show, and nothing moves. No signature device repeats within a video, across the two, or from earlier outlines in `products/` (grepped; Appendix F). The exceptions are the named recurring elements, and callbacks named as such.
- **Heavy effects (Remotion), each used once, for one meaning:**
  - **Part 1:**
    - `bevelAlpha`, a pattern as a raised shape rather than a line of text (S1-1);
    - `lut`, the background colour the program chose, graded over the whole slide (S2-4);
    - `rainFall`, the sender gone: rain closes the nets, and `recv` returns an error (S2-6);
    - `contrast`, two kinds of pattern that looked alike, pushed apart (S3-1);
    - `tint`, the inner scope of a `match`, where the new `y` lives, draining away when the match ends (S4-3);
    - `waves`, a range as one continuous band of values (S4-5).
  - **Part 2:**
    - `translate` (the ledger's `xyTranslate`), a name written twice slid onto itself (S1-2);
    - `lines`, the ignored places of a tuple, ruled over like the unused boxes of a form (S3-3);
    - `fisheye`, the one field you asked for, swollen, with the rest pushed to the rim (S3-6);
    - `scale`, `..` stretching to cover however many elements there are (S3-7);
    - `zigzag`, a name jumping between places it might mean (S3-8);
    - `lightTrail`, a value tested and kept in one movement (S5-1).
- **JS devices** (from `JS_ANIMATION_CAPABILITIES.md`, each used once, for one meaning; Appendix C has the ledger rows):
  - **Part 1:** Matter.js **magnetism** *(untried)*, six patterns drawn out of six constructs (S2-9); **T07** focus pull, the outer `y` and the inner `y` at two depths (S4-2); **K01** fills, the values each arm covers and the one value nobody does (S4-7).
  - **Part 2:** **D03** territory, the points each arm claims, computed by running the match (S1-3, called back in S1-4); **D01** layout morph, a nested value's tree becoming nested circles that the pattern's brackets fit (S2-3); Rapier **dented-versus-intact** *(untried)*, `_s` that takes the string and `_` that takes nothing (S3-5); Matter.js **seesaw retry** *(untried)*, a guard that sends a matching value back to try the next arm (S4-1).
- **Mono rules:** ⇒ never ⟹; 1/2 never ½. Check `..=`, `..`, `|`, `@`, `&(x, y)`, `::`, `=>` and rustc's gutter in JetBrains Mono. Ligatures stay off (`=>` and `..=` must not join).

---

## 0. Production frame

| | Part 1 · *Every Let Is a Pattern* | Part 2 · *Take It Apart* |
|---|---|---|
| **Target runtime** | ≈ 13 min: S0–S5, 26 beats, about 10,900 characters at the real eleven_v4 rate (about 14 a second), plus three 4 s pauses | ≈ 12 min: S0–S6, 26 beats, about 9,900 characters, plus three 4 s pauses |
| **Assumed audience** | Writes simple Rust: `let`, functions, `for`, `Vec`, structs, `match` on an enum, `Option`, `Result`. Has seen a thread and a channel once; a channel gets a one-line recap. | Same. Knows `match` and `Option`. What a pattern is, that a match tries its arms in order and must cover every value, and that a name in a pattern makes a new variable, are each recapped in a sentence where they're needed. |
| **Thesis** | A pattern is the shape of a value with names where you want its parts. It isn't only a `match` thing: every `let`, every `for` loop, every parameter has one. Some places must accept every value, and only take patterns that can't fail; others exist to handle failure. Literals, names, `|` and ranges say which values fit, and in a `match` the compiler works out exactly which values nobody handles. | A pattern can take a value apart to any depth, in one line, by the same shape the value was built with. It can skip what you don't need, with `_`, `_name` and `..`, each with its own rule. What a pattern can't say, a guard says; and `@` keeps a value while testing it. |
| **One-line answer** | Every `let` is a pattern; some places may fail and some may not. | Write the shape, and Rust takes it apart. |

**Terminology** (say each once, where it first appears):
- **Part 1:** pattern; bind, binding; match arm; exhaustive; catch-all; wildcard (`_`); destructure; `if let`; shadow; scope; edition; let chain; `while let`; channel; sender, receiver; `enumerate`; parameter; closure; refutable; irrefutable; `let...else`; diverge; literal; or-pattern (`|`); range pattern (`..=`); `char`; `u8`.
- **Part 2:** destructure; field shorthand; variant (unit-like, struct-like, tuple-like); nested; wildcard; unused-variable warning; move, partially moved; `..` (rest); ambiguous; match guard; exhaustivity; or-pattern; `@` binding.

### Notation on screen: the Rust series' visual language
- **Palette** (the Remotion kit's `C`):
  - ground #16181d, panel #1f232b, text #f3efe6, dim #a3a9b6;
  - blue #6aa9ff, violet #b39dff, teal #5ec4b6, gold #ffbf5e, red #ff6b6b, green #5fd99a, orange #e08a5b, slate #9aa3b5.
- **Colour roles:**
  - Rust keywords (`let`, `match`, `if`, `while`, `for`, `fn`, `else`) violet;
  - types, traits and variants (`Point`, `Some`, `Ok`, `Message`, `Color`) teal;
  - values and literals gold (strings the kit's soft gold);
  - functions and methods (`recv`, `enumerate`, `print_coordinates`) blue;
  - compiler errors red; warnings orange; successful runs green;
  - terminal panels on a darker ground (#101216).
- **Recurring elements, both parts:** the Rust code card; the terminal card; the compiler message card, laid out as rustc prints it; the countdown ring; and **the template**:
  - a pattern drawn as a dark plate with one socket for each place in it. A literal's socket has its value engraved in it, and only that value seats. A name's socket is open, with a small tag carrying the name. An `_` socket is open with no tag, and has no floor;
  - values are gold tiles. When a tile seats in a named socket, the tag lights, and the same name lights in the code card.
- **Arm colours,** for drawings of one `match` (never on code cards): first arm gold, second violet, third teal, fourth blue.
- **Worlds:**
  - Both parts draw their few metaphors from **a cricket ground**: the bowler and the wicketkeeper's gloves at the two ends of the pitch, the covers pulled on when rain stops play, the scorer's book with its ruled columns, a pitch map, and the gold maker's stamp on a new ball.
  - It is used only where it shows the mechanism: Part 1 in S0-2, S2-6, S3-1 and S5-2; Part 2 in S0-2, S5-2 and S6-2. Code, terminals and compiler messages stay plain. No earlier outline uses this world (grepped: only *Chip to Grip* has a cricket ball, as one object a gripper picks up; no ground, scorebook, wicket, covers or pitch map; the standings board of earlier videos is a different place).
- **Never more than about 4 lines of text** besides a code, terminal or compiler card.

### Running examples (all compiled with rustc/cargo 1.98.1; `check/`)
- **Part 1:**
  - **Places:** `plus_one` on `Option<i32>` (`Some(6)`, `None`; without its `None` arm, E0004 ``pattern `None` not covered``); `let (x, y, z) = (1, 2, 3);` and the E0308 for `let (x, y) = (1, 2, 3);`; the background-colour program, which prints `Using purple as the background color`; the same test as a let chain, which compiles in edition 2024 and not in 2021; `while let Ok(value) = rx.recv()`, printing `1`, `2`, `3`; `for (index, value) in v.iter().enumerate()`; `print_coordinates(&(x, y): &(i32, i32))`, printing `Current location: (3, 5)`; a closure `|&(x, y)| x + y` (*for example*), printing `[8, 3]`.
  - **Refutability:** E0005 for `let Some(x) = some_option_value;`; `let...else` with `return` (*for example* prints `x = 7` and `nothing there`); without `return`, E0308 ``else` clause of `let...else` does not diverge``; `let x = 5 else { return; };`, ``warning: unreachable `else` clause``; refutable patterns in `for` and a parameter (*for example*: E0005 ``refutable pattern in `for` loop binding``, ``refutable pattern in function argument``); `if let x = 5`, ``warning: irrefutable `if let` pattern``.
  - **Syntax:** literals (`one`; without `_`, ``patterns `i32::MIN..=0_i32` and `4_i32..=i32::MAX` not covered``); shadowing (`Matched, y = 5`, `at the end: x = Some(5), y = 10`; with `None`, `Default case, x = None`); `1 | 2` (`one or two`); `1..=5` (`one through five`); `'a'..='j'` (`early ASCII letter`); `5..=1` (E0030); `"a"..="m"` (E0029); `1..5` (*for example*); a `u8` split at 99 and 101 (E0004 ``pattern `100_u8` not covered``) and at 99 and 100 (compiles, `large`).
- **Part 2:**
  - **Structs:** `Point { x: 0, y: 7 }` taken apart into `a` and `b`, then with the shorthand; the three-arm axis match (`On the y axis at 7`; at the origin, `On the x axis at 0`); a grid run of the same match, as written and with the first two arms swapped (*for example*), which draws the territories.
  - **Enums:** `Message` with four kinds of variant (`Change color to red 0, green 160, and blue 255`); two names for three fields (E0023); nested `Color` (`Change color to hue 0, saturation 160, value 255`); `let ((feet, inches), Point { x, y }) = …` (*for example* prints `3 ft 10 in; x = 3, y = -10`).
  - **Ignoring:** `fn foo(_: i32, y: i32)`; the setting rule (`Can't overwrite an existing customized value`, `setting is Some(5)`); `(first, _, third, _, fifth)` (`Some numbers: 2, 8, 32`); `let _x = 5;` (a warning for `y` only); `Some(_s)` (E0382 ``borrow of partially moved value: `s` ``) against `Some(_)` (`found a string`, `Some("Hello!")`); `Point { x, .. }` (`x is 0`; without `..`, E0027); `(first, .., last)` (`Some numbers: 2, 32`; with twelve numbers, `2, 4096`); `(.., second, ..)` (the error).
  - **Guards and `@`:** `Some(x) if x % 2 == 0` (`The number 4 is even`, `The number 5 is odd`); two guarded arms and `None` (E0004, ``match arms with guards don't count towards exhaustivity``); `Some(n) if n == y` (`Default case, x = Some(5)`); `4 | 5 | 6 if y` (`no`); `id: id @ 3..=7` with ids 5, 11 and 15 (*for example* runs all three); a range arm that asks for `id` (E0425); and one pattern that uses everything (*for example*): `Message::ChangeColor(Color::Hsv(h @ 0..=59, s, _)) if s > 100`, which prints `a strong warm colour: hue 0, saturation 160`.

### Pause beats (4 s countdown ring each)
- **Part 1:**
  1. **S3.3, `let Some(x)`.** `some_option_value` is an `Option<i32>`. Does `let Some(x) = some_option_value;` compile? *(No. E0005: if the value were `None` there'd be nothing to put in `x`, and a `let` has nowhere else to go.)*
  2. **S4.2, Which `y`?** `x` is `Some(5)`, `y` is 10; the arms are `Some(50)`, `Some(y)`, `_`; then both are printed. What comes out? *(`Matched, y = 5`, then `at the end: x = Some(5), y = 10`. The arm made a new `y`.)*
  3. **S4.7, The gap.** A `u8` matched against `0..=99` and `101..=255`, with no `_`. Does it compile? *(No: ``pattern `100_u8` not covered``.)*
- **Part 2:**
  1. **S1.4, The origin.** The point `(0, 0)` is on both axes. Which arm takes it? *(The first: `On the x axis at 0`. The first arm that fits wins.)*
  2. **S3.5, `_s`.** `if let Some(_s) = s { … }`, then `println!("{s:?}")`. Does it compile? *(No. `_s` is still a name, so the string moved into it.)*
  3. **S4.4, `4 | 5 | 6 if y`.** `x` is 4 and `y` is false. What's printed? *(`no`. The guard covers all three values, not only the 6.)*

---

# PART 1 · *Every Let Is a Pattern* (~13 min)

## S0. Cold open (~0.6 min) *[pp. 355–358]*

**S0.1: Four lines you've already written**
- Here are four lines of Rust you've probably written already. A let that stores a number. A for loop over a list. A function that takes a parameter. And one arm of a match. They look like four different things. But each one has the same thing inside it: a pattern. Once you can see the patterns, several of Rust's rules stop looking like separate rules.
- *On screen:* `let x = 5;`; `for (index, value) in v.iter().enumerate() {`; `fn foo(x: i32) {`; `Some(i) => Some(i + 1),`.

*Animation, slide S0-1*
- The four lines type on, one under another, in a single code card. On "A let", "A for loop", "A function", "one arm", each line's keyword lights in turn and fades.
- On "the same thing inside it", the rest of each line dims to the ground colour, and one piece of it stays bright: `x`; `(index, value)`; `x`; `Some(i)`. Each of the four rises a few pixels off its line and gains a thin rectangular outline, the template's shape in its simplest form.
- On "stop looking like separate rules", the four outlines pulse once, together. End state: four lines, four outlined pieces.

**S0.2: Title**
- Title "Every Let Is a Pattern"; subtitle "where patterns go, and which ones may fail".
- *On screen:* the title card.

*Animation, slide S0-2*
- Close up, a new cricket ball, the cricket ground's first appearance, turns slowly on the groundsman's bench. The gold maker's stamp on its leather comes round to face us, and what it says is the title.
- The ball is set down in a wicketkeeper's open glove, which closes round it, and the subtitle fades in under it. Nothing else moves.

## S1. What a pattern is (~0.7 min) *[p. 355]*

**S1.1: A shape with names in it**
- A pattern describes the shape of a value. It can name exact values, like the number three. It can take apart a tuple, a struct, an enum or an array. It can hold variable names, and wildcards: places that match anything. So `x` on its own is a pattern. So is a pair of `a` and three. So is Some of Color Red. To use a pattern, Rust compares it with a value. If the value has that shape, the pattern matches, and each name in it is bound to the part in its place. If not, the code that goes with it doesn't run.
- *On screen:* "literals · destructured tuples, structs, enums, arrays · variables · wildcards"; then `x`, `(a, 3)`, `Some(Color::Red)`.

*Animation, slide S1-1*
- The template's first full appearance: `(a, 3)` as a dark plate with two sockets, the left one open with a tag `a`, the right one with `3` engraved in its floor. On "describes the shape", `bevelAlpha` (its only use) raises the plate's edges and the rims of its sockets, so that it reads as a mould, something with a shape, not a line of text.
- On "compares it with a value", the pair of gold tiles `(7, 3)` comes down onto the plate. The `3` drops into the engraved `3`; the `7` drops into the open socket, and the tag `a` lights: `a = 7`.
- On "If not", the plate is cleared and `(7, 4)` comes down: the `4` rests on the engraved `3` without seating, the pair tilts, and slides off the plate. End state: the plate with `a = 7` written beside it, and the three examples in a column.

## S2. Where patterns go (~4.2 min) *[pp. 355–358]*

**S2.1: Match arms**
- The first place you meet patterns is a match. A match takes a value and a list of arms. Each arm is a pattern, an arrow, and an expression to run if the value matches. Here the value is an option holding a whole number. None is a pattern. Some of `i` is a pattern too, and it binds the number inside to `i`. Some of five gives Some of six. A match must be exhaustive: its arms must cover every possible value. Leave out None, and it doesn't compile: pattern None not covered. A last arm that matches anything solves that: a variable name, or an underscore, which matches anything and binds nothing.
- *On screen:* `match VALUE { PATTERN => EXPRESSION, … }`; `plus_one`'s match; output `Some(6)`, `None`; the E0004 message for the match without `None`, *output trimmed*.
  ```rust
  match x {
      None => None,
      Some(i) => Some(i + 1),
  }
  ```

*Animation, slide S2-1*
- The general form stands at the top, with its three `PATTERN` words outlined. On "Here the value", the real match types on below it, and its two patterns take the outlines from the general form, which fades.
- On "binds the number inside to `i`", a gold tile `Some(5)` comes down the arms: it passes `None`, settles into `Some(i)`, and its `5` drops into the socket tagged `i`. `Some(6)` prints on the terminal.
- On "Leave out None", the `None` arm is lifted out of the card. A `None` tile comes down the remaining arm, finds no socket that will take it, and falls out of the bottom of the card, where the compiler's message catches it: caret under `x`, *pattern `None` not covered*. End state: the code, the message.

**S2.2: Every let has one**
- Here's a place you might not expect. Every let statement has a pattern in it: let, then a pattern, an equals sign, and an expression. In let `x` equals five, the pattern is just `x`. A name on its own means: bind whatever is here to `x`. So it matches any value at all. Now give it a bigger pattern. Let `x`, `y`, `z`, in brackets, equals one, two, three. Rust compares the tuple with the pattern, sees three places on each side, and binds one to `x`, two to `y`, and three to `z`. Three variables, in one statement.
- *On screen:* `let PATTERN = EXPRESSION;`; `let x = 5;`; `let (x, y, z) = (1, 2, 3);`; output `x = 1, y = 2, z = 3` (*for example*: the print line is added).

*Animation, slide S2-2*
- `let x = 5;` types on, and under the `x` hangs a one-socket template tagged `x`. The `5` tile is lifted from the right-hand side and seats. On "matches any value at all", tiles `-3`, `42` and `"hi"` are tried in turn and each seats just as easily, then leaves.
- On "Now give it a bigger pattern", the socket splits along the plate into three, as `(x, y, z)` types on above it.
- On "binds one to `x`", the three tiles of `(1, 2, 3)` drop into the three sockets, left to right, each with a small settling bounce, and the three tags light in turn. End state: the line and its plate, all three tags lit, and the printed line.

**S2.3: Counting places**
- If the counts don't agree, the shapes don't either. Try to bind a tuple of three to a pattern with two names, and the compiler says: mismatched types, expected a tuple with three elements, found one with two. To fix it, make the shapes agree: one name for each element.
- *On screen:* `let (x, y) = (1, 2, 3);`; the E0308 message.

*Animation, slide S2-3*
- The two sides of the `let` are traced as silhouettes: the pattern `(x, y)` as a bracket with two cells, the value `(1, 2, 3)` as a bracket with three. On "the counts don't agree", the value's silhouette slides under the pattern's and they're seen not to line up: the third cell sticks out past the end.
- On "the compiler says", the two silhouettes drop onto the compiler message's two underlines: the pattern's onto `^^^^^^`, labelled *found one with 2 elements*; the value's onto `---------`, labelled *this expression has type `({integer}, {integer}, {integer})`*.
- End state: the message, its two underlines picked out in the silhouettes' colours.

**S2.4: if let, else if, else if let**
- if let runs a block only when one pattern matches, and it can have an else. You can also chain it with ordinary conditions. This program picks a background colour. If there's a favourite colour, use it. Otherwise, if it's Tuesday, green. Otherwise, if the age, read from a piece of text, is a number: purple over thirty, orange if not. Otherwise, blue. The conditions don't have to be about the same value. Here there's no favourite, it isn't Tuesday, and the age reads as thirty-four. So the program prints: using purple as the background color.
- *On screen:* the program; output `Using purple as the background color`.
  ```rust
  if let Some(color) = favorite_color {
      println!("Using your favorite, {color}, as the background");
  } else if is_tuesday {
      println!("Tuesday is green day!");
  } else if let Ok(age) = age {
      if age > 30 {
          println!("Using purple as the background color");
      } else {
          println!("Using orange as the background color");
      }
  } else {
      println!("Using blue as the background color");
  }
  ```
  with the three `let`s above it: `favorite_color: Option<&str> = None`, `is_tuesday = false`, `age: Result<u8, _> = "34".parse()`.

*Animation, slide S2-4*
- Beside the code, a column of paint swatches, one for each way out: *your favourite*, green, purple, orange, blue. On each condition as it's spoken, its line in the code lights, with a thin line to its swatch.
- On "Here there's no favourite", the program is walked: the first condition lights and goes grey with its swatch; *Tuesday* goes grey; `Ok(age)` lights, then `age > 30`, and the purple swatch is picked out.
- On "using purple", `lut` (its only use) grades the whole slide towards purple, ground, panels and all, as if the program's choice had been applied to the screen. The code stays readable. End state: a purple-graded slide, the printed line.

**S2.5: A new age**
- Look at the line if let Ok of `age` equals `age`. It makes a new variable called `age`, holding the number inside the Ok. Inside the block, it shadows the old `age`, the result: the old one is still there, but hidden by the new name. That's why the test for over thirty sits inside the block: the new `age` only exists there. Since the 2024 edition you can join the two with and-and, in what's called a let chain: the new `age` exists from the and-and onward. In older editions, that line doesn't compile. And one thing if let never does is check that you've covered every case. Drop the last else, and when nothing matches, nothing happens, without a word from the compiler.
- *On screen:* `} else if let Ok(age) = age {`; then `if let Ok(age) = age && age > 30 {` (*for example*), and from edition 2021, `error: let chains are only allowed in Rust 2024 or later`.

*Animation, slide S2-5*
- The two `age`s get two flags: outside the block, a flag on the `Result` value, `Ok(34)`; inside, a flag on the plain `34`. A bracket in the margin marks the block, from its `{` to its `}`. On "shadows", a cursor moving through the code shows the flag it can see: the outer one above the bracket, the inner one within it.
- On "join the two with and-and", the line changes to the let chain, and the top of the bracket slides up from the `{` to the `&&`: the new `age` begins earlier. On "In older editions", an edition label at the corner flips to *2021* and the line goes red with its one-line error, then flips back to *2024*.
- On "Drop the last else", the `else` branch is lifted away from S2-4's code, and its blue swatch with it. A value that matches nothing runs down the chain and out of the bottom; no line lights, no message appears. End state: the chain without its last branch, quiet.

**S2.6: while let**
- while let is the loop version: run the body again and again, for as long as the pattern keeps matching. Here, one thread sends the numbers one, two and three down a channel, a pipe between threads. The other end calls `recv`, which waits for the next value. While a sender still exists, each value comes back as Ok of that value, the pattern matches, and the body prints it. When the sending thread finishes, its sender is dropped, and `recv` returns an error instead. Ok of value no longer matches, and the loop ends. It prints one, two, three.
- *On screen:* the code; output `1`, `2`, `3`; `Err(RecvError)` (*for example*: `recv` once the sender is gone).
  ```rust
  let (tx, rx) = std::sync::mpsc::channel();
  std::thread::spawn(move || {
      for val in [1, 2, 3] {
          tx.send(val).unwrap();
      }
  });

  while let Ok(value) = rx.recv() {
      println!("{value}");
  }
  ```

*Animation, slide S2-6*
- The cricket ground from above, *illustration*: at the left end of the pitch the bowler, labelled `tx`; at the right end the wicketkeeper's gloves, labelled `rx`, held open in the shape of the template `Ok(value)`. The pitch between them is the channel.
- On "one, two and three", three balls are bowled down the pitch, each with its number printed on it. Each lands in the gloves: the gloves' shape is `Ok`, the number seats in `value`, and the terminal prints it.
- On "its sender is dropped", `rainFall` (its only use) begins over the ground, the bowler walks off, and the covers are pulled over the pitch: rain stops play. The next thing to reach the gloves is no ball at all, but a flat card, `Err(RecvError)`. It doesn't fit the gloves' shape, and the loop's bracket in the code closes. End state: the covers on in the rain, three printed lines.

**S2.7: for loops**
- In a for loop, whatever comes right after the word for is a pattern. Usually it's a plain name. But it can take values apart. `enumerate` turns each item into a pair: its index, and the item itself. The pattern index, value, in brackets, splits each pair as it arrives. The first pair is zero and `a`, so index is zero and value is `a`. The loop prints: `a` is at index zero, `b` is at index one, `c` is at index two.
- *On screen:* the code; output.
  ```rust
  let v = vec!['a', 'b', 'c'];

  for (index, value) in v.iter().enumerate() {
      println!("{value} is at index {index}");
  }
  ```

*Animation, slide S2-7*
- `v` as three gold tiles, `'a'`, `'b'`, `'c'`. On "`enumerate`", a small counter stamps `0`, `1`, `2` onto the front of each, and each becomes a two-part tile, a pair.
- On "splits each pair as it arrives", the pairs come one at a time to the template `(index, value)`: the pair lands, cracks along its middle, and its halves seat in the two sockets. The terminal prints the line; the plate empties for the next. The second and third go faster than the first.
- End state: an empty plate, three printed lines.

**S2.8: Function parameters**
- Function parameters are patterns too. In fn foo, `x` colon `i32`, the `x` is a pattern. So a function can take a value apart as it receives it. `print_coordinates` takes a reference to a pair of numbers, and its parameter is the pattern ampersand, `x`, `y`. Pass it a reference to three, five, and `x` is three, `y` is five: current location, three, five. Closures work the same way. Their parameters are patterns too.
- *On screen:* `fn foo(x: i32)`; the program below; output `Current location: (3, 5)`; then `points.iter().map(|&(x, y)| x + y)` and `[8, 3]` (*for example*).
  ```rust
  fn print_coordinates(&(x, y): &(i32, i32)) {
      println!("Current location: ({x}, {y})");
  }
  ```

*Animation, slide S2-8*
- The parameter list is drawn as a frame the value must pass through, shaped like `&(x, y)`: an outer frame for the `&`, and inside it two sockets.
- On "Pass it a reference", the value `&(3, 5)` arrives as a tile wrapped in a thin shell, the reference. On "`x` is three", the shell meets the outer frame and is peeled back, and the two numbers drop into `x` and `y`. The output prints.
- On "Closures", the same frame shrinks into the vertical bars of `|&(x, y)|`, and two pairs pass through it in quick succession: `[8, 3]`. End state: the closure line and its output.

**S2.9: Six places**
- So patterns turn up in six places: match arms, let statements, if let, while let, for loops, and the parameters of functions and closures. They aren't six features. They're one idea, the same everywhere. But the places don't all behave the same. Some of them can deal with a value that doesn't match. Some can't.
- *On screen:* six lines spread over the slide: `Some(i) => …`, `let (x, y, z) = …`, `if let Some(color) = …`, `while let Ok(value) = …`, `for (index, value) in …`, `fn print_coordinates(&(x, y): …)`.

*Animation, slide S2-9*
- Matter.js **magnetism** (*untried*; its only use). The six lines sit scattered across the slide. On "one idea", a magnet switches on at the centre, and each pattern is pulled out of its line as a small body with weight: `Some(i)`, `(x, y, z)`, `Some(color)`, `Ok(value)`, `(index, value)`, `&(x, y)`. Each leaves a gap in its line. They drift in and cluster at the centre, jostling until they settle, and a label forms under the cluster: *patterns*.
- On "don't all behave the same", the magnet switches off, and each body falls back into the gap in its own line.
- End state: six whole lines, every pattern outlined. The physics is for looks; nothing is computed from it.

## S3. Refutable or irrefutable (~2.6 min) *[pp. 358–360]*

**S3.1: Might fail, can't fail**
- That difference has a name. A pattern that matches every possible value is irrefutable: it can't fail. The `x` in let `x` equals five is one. A pattern that might not match is refutable. Some of `x` is refutable: if the value is None, it doesn't match. In a cricket scorebook, the column for balls bowled takes every delivery, whatever happens to it. The column for wickets can be wrong: most balls don't take one.
- *On screen:* "irrefutable: matches every possible value"; "refutable: may fail to match"; `let x = 5;`; `if let Some(x) = a_value`.

*Animation, slide S3-1*
- The six patterns from S2-9 stand in a row as chips, all the same mid-grey, their text hard to tell apart in weight. Above them, two columns of a scorebook, *illustration*: one headed *ball*, one headed *wicket*.
- On "can't fail", then "might not match", `contrast` (its only use) rises across the row. The chips were never quite the same grey: `x`, `(x, y, z)`, `(index, value)` and `&(x, y)` were a shade lighter, `Some(color)` and `Ok(value)` a shade darker. Pushed apart, the first four go nearly white and the last two nearly black.
- On "takes every delivery", a ball that nobody hits and that misses the stumps arrives, and the scorer's pencil ticks it into the *ball* column. On "can be wrong", the same ball is offered to the *wicket* column, and the pencil lifts without writing. End state: four white chips, two black ones, and the two columns, one ticked, one blank.

**S3.2: Who takes which**
- Function parameters, let statements and for loops accept only irrefutable patterns. If a value didn't match, there'd be nothing sensible for the program to do next, so a refutable pattern there is an error. if let, while let, and a form called let else accept both kinds. But they exist to handle failure, so if the pattern can never fail, the compiler warns you: the if let is useless. In a match, every arm but the last is normally refutable, and the last one catches whatever is left.
- *On screen:* a small table, built row by row: "only irrefutable: function parameters · `let` · `for`"; "either, with a warning if it can't fail: `if let` · `while let` · `let...else`"; "match: refutable arms, then a catch-all". Under it, *output trimmed*: ``error[E0005]: refutable pattern in `for` loop binding`` and ``warning: irrefutable `if let` pattern``, ``this pattern will always match, so the `if let` is useless`` (*for example*).

*Animation, slide S3-2*
- The table's rows are three narrow slots in a panel, each with its constructs written along it. The black and white chips from S3-1 wait at the left.
- On "accept only irrefutable patterns", the white chips slide along the first row and through. A black chip, `Some(x)`, is pushed after them; it stops at the slot's mouth, and the `for` error line types in under the row.
- On "accept both kinds", both colours slide through the second row. On "warns you", a white chip passes, and the `if let` warning hangs from the row on a thin thread. On "In a match", the third row fills with black chips and ends in one white. End state: the table, one error line, one warning.

**S3.3: let Some** *(pause beat)*
- So here's a question. `some_option_value` is an option holding a whole number. Can you write: let Some of `x` equals some option value?
- 4 s.
- It doesn't. Refutable pattern in local binding: pattern None not covered. If the value were None, there'd be nothing to put in `x`, and a let has nowhere else to go. The compiler suggests a fix: let else.
- *On screen:* `let Some(x) = some_option_value;`; then the E0005 message.
  ```text
  error[E0005]: refutable pattern in local binding
   --> src/main.rs:3:9
    |
  3 |     let Some(x) = some_option_value;
    |         ^^^^^^^ pattern `None` not covered
    |
    = note: `let` bindings require an "irrefutable pattern", like a `struct` or an `enum` with only one variant
    = note: for more information, visit https://doc.rust-lang.org/book/ch19-02-refutability.html
    = note: the matched value is of type `Option<i32>`
  help: you might want to use `let...else` to handle the variant that isn't matched
    |
  3 |     let Some(x) = some_option_value else { todo!() };
    |                                     ++++++++++++++++
  ```

*Animation, slide S3-3*
- The line of code, with the template `Some(x)` hanging under the pattern. Stillness; only the question and the ring.
- On "It doesn't", a `None` tile comes down to the template. It has no inner part to offer the socket `x`; it rests on the plate for a moment, and drops through the gap beside it.
- The compiler message opens beneath, caret under `Some(x)`. On "suggests a fix", the `+++` line of the help lights, and `else { todo!() }` is picked out in green. The link in the second note is shown but not read. End state: the message.

**S3.4: let...else**
- let else gives the pattern a way out. Write let, the pattern, equals, the value, then else and a block. If the pattern matches, `x` is bound, and the code below carries on with it. If not, the else block runs, and that block has to leave: return, break, or panic. It can't fall through, because there'd be no `x` to carry on with. Forget to leave, and the compiler says the else clause does not diverge. And mind the semicolon after the closing brace. A let else is still a let statement.
- *On screen:* the code; outputs `x = 7` and, with `None`, `nothing there` (*for example*); without `return`, ``error[E0308]: `else` clause of `let...else` does not diverge`` (*for example*, *output trimmed*).
  ```rust
  let Some(x) = some_option_value else {
      return;
  };
  println!("x = {x}");
  ```

*Animation, slide S3-4*
- The code card, with a bright cursor, the point the program has reached, standing at the `let`. On "If the pattern matches", with `Some(7)`, the cursor steps over the `else` block entirely and lands on the `println!`: `x = 7`.
- On "If not", with `None`, the cursor drops into the block, reaches `return`, and leaves the card by its left edge, out of the function. The `println!` is never reached.
- On "Forget to leave", the `return` line is lifted out. The cursor falls through the bottom of the block onto the `println!`, where `{x}` is a hollow outline with nothing in it; the line turns red, and the error types in. `return` is put back. On "mind the semicolon", the `;` after `}` pulses twice. End state: the corrected code.

**S3.5: A let else that can't fail**
- The opposite mistake gets a warning. Give let else a pattern that always matches, like a plain `x`, and the compiler points out that the else can never run: unreachable else clause; this pattern always matches. Match has the same idea. A match with one arm that catches everything compiles, but it's only a let written the long way.
- *On screen:* `let x = 5 else { return; };`; the warning, *output trimmed*; then `match (1, 2) { (a, b) => … }` beside `let (a, b) = (1, 2);` (*for example*).
  ```text
  warning: unreachable `else` clause
   --> src/main.rs:2:15
    |
  2 |     let x = 5 else {
    |     --------- ^^^^
    |     |
    |     assigning to binding pattern will always succeed
    |
    = note: this pattern always matches, so the `else` clause is unreachable
  ```

*Animation, slide S3-5*
- The cursor from S3-4 (callback) stands at `let x = 5 else {`. It steps straight to the line after the block, and the block it never enters fades to an outline: walls and no floor plan. The warning types in, its `^^^^` under `else`.
- On "Match has the same idea", the one-arm match is shown on its own. Its pattern `(a, b)` slides left out of the arm to sit after a `let`, the braces and arrow fold away, and the four lines become one: `let (a, b) = (1, 2);`.
- End state: the warning, and the folded line.

## S4. Literals, names, or, and ranges (~4.0 min) *[pp. 360–362]*

**S4.1: Literals**
- Now, what goes inside a pattern. The simplest thing is a literal: an exact value. Match `x` against one, two and three, with an underscore for anything else. `x` is one, so it prints one. The underscore arm matters. A thirty-two-bit integer has about four billion other values, and the compiler checks them all. Without the underscore, its message lists what's missing: everything from the minimum up to zero, and from four up to the maximum.
- *On screen:* the code; output `one`; without the last arm, the E0004 message, *output trimmed*: ``non-exhaustive patterns: `i32::MIN..=0_i32` and `4_i32..=i32::MAX` not covered``.
  ```rust
  match x {
      1 => println!("one"),
      2 => println!("two"),
      3 => println!("three"),
      _ => println!("anything"),
  }
  ```

*Animation, slide S4-1*
- A number line across the slide, broken at both ends: `i32::MIN … −1 0 1 2 3 4 5 … i32::MAX`. On "one, two and three", three engraved sockets sit on the line at `1`, `2` and `3`, gold, violet and teal for the three arms.
- On "`x` is one", a tile `1` drops onto the line and seats at `1`; `one` prints.
- On "Without the underscore", the line outside the three sockets is shaded red, left and right. Above the two red stretches, labels type on in exactly the message's words, `i32::MIN..=0_i32` and `4_i32..=i32::MAX`, and the message card opens below. End state: line, labels, message.

**S4.2: Which y?** *(pause beat)*
- A name in a pattern is a variable, and it matches anything. But inside a match, it's a new variable, in a new scope. It can shadow one with the same name outside. Here, `x` is Some of five, and `y` is ten. The arms are: Some of fifty; Some of `y`; and anything else. After the match, we print `x` and `y` again. What does it print?
- 4 s.
- Matched, `y` equals five. Then: at the end, `x` equals Some of five, `y` equals ten. The arm Some of `y` doesn't compare with the outer `y`. It makes a new `y`, which matches whatever is inside a Some, and five is bound to it. The outer `y` was never touched.
- *On screen:* the program; then the output.
  ```rust
  let x = Some(5);
  let y = 10;

  match x {
      Some(50) => println!("Got 50"),
      Some(y) => println!("Matched, y = {y}"),
      _ => println!("Default case, x = {x:?}"),
  }

  println!("at the end: x = {x:?}, y = {y}");
  ```
  ```text
  Matched, y = 5
  at the end: x = Some(5), y = 10
  ```

*Animation, slide S4-2*
- **T07** focus pull (its only use). Two code cards at two depths, *illustration* of one program: far back, the whole of `main`, with `let y = 10;`; near, larger, only the arm `Some(y) => println!("Matched, y = {y}"),`. Both are in focus while the question is asked. Stillness; the question and the ring.
- On "Matched", focus moves to the near card; the far one softens. The `5` from `Some(5)` seats under the near card's `y`, and its `{y}` fills with `5`.
- On "doesn't compare with the outer `y`", focus pulls back to the far card: its `let y = 10;` is sharp, its `10` unchanged, and the near card blurs. On "never touched", the second output line prints. End state: the far card sharp, both output lines.

**S4.3: When the match ends**
- If `x` had been None, neither Some arm would match, and the underscore would. That arm makes no `x` of its own, so the `x` it prints is the outer one: default case, `x` equals None. And when the match ends, its scope ends, and the inner `y` goes with it. So a pattern can't compare with a variable from outside. A name in a pattern always makes a new one.
- *On screen:* the same program with `let x: Option<i32> = None;` (*for example*); output `Default case, x = None`, `at the end: x = None, y = 10`; then "a name in a pattern always makes a new variable".

*Animation, slide S4-3*
- The program on one card. `tint` (its only use) washes the `match` block, and only it, in violet: the inner scope, where the arm's `y` lives. The outer `let x` and `let y` lines stay plain.
- On "If `x` had been None", the first line changes to `None`; a `None` tile passes both `Some` arms and seats in `_`. A thin line from the `{x:?}` in that arm reaches up, out of the violet, to the outer `let x`, and `Default case, x = None` prints.
- On "its scope ends", the violet drains off the block from top to bottom, and as it passes the `Some(y)` arm, that arm's `y` fades with it. The last `println!` lights. End state: the plain card, both lines printed, and the rule in one line.

**S4.4: One or the other**
- To match any one of several values in a single arm, separate them with a vertical bar. In a pattern, the bar means or. One bar two, then three, then anything else. `x` is one, and it prints: one or two.
- *On screen:* the code; output `one or two`.
  ```rust
  match x {
      1 | 2 => println!("one or two"),
      3 => println!("three"),
      _ => println!("anything"),
  }
  ```

*Animation, slide S4-4*
- The number line from S4-1 (callback), with gold sockets at `1` and `2`. On "separate them with a vertical bar", a bar is drawn between the two sockets, and they join under one wider gold rim: one arm, two openings.
- On "`x` is one", the tile `1` seats in the left opening; the whole rim lights, not just that opening. `one or two` prints.
- End state: one rim with two openings, and the teal `3` beside it.

**S4.5: Ranges**
- For a run of values, use a range: one, dot dot equals, five. It matches every value from one to five, with both ends included. You could write one bar two bar three bar four bar five instead. But the range is shorter, and it stays short from one to a thousand. Ranges work for characters too. `a` to `j` is an early letter, `k` to `z` a late one. The letter `c` falls in the first range: early ASCII letter.
- *On screen:* `1..=5 => println!("one through five"),`; output `one through five`; `1 | 2 | 3 | 4 | 5`; then the character match and `early ASCII letter`.
  ```rust
  match x {
      'a'..='j' => println!("early ASCII letter"),
      'k'..='z' => println!("late ASCII letter"),
      _ => println!("something else"),
  }
  ```

*Animation, slide S4-5*
- On the number line, two end markers stand at `1` and `5`. On "every value from one to five", `waves` (its only use) fills the stretch between them with an even band of gold stripes: one continuous run, not five sockets.
- On "one bar two bar three", the alternative types out under the range, `1 | 2 | 3 | 4 | 5`. On "from one to a thousand", the right marker slides to `1000` and the band runs with it, while the written-out version below keeps typing until it runs off the slide. The range text above it hasn't changed length.
- On "characters", the line relabels as the alphabet, `a` to `z`, with two bands, gold `a`–`j` and violet `k`–`z`. A tile `'c'` drops into the gold band. End state: the two bands, `early ASCII letter`.

**S4.6: Only numbers and characters**
- Ranges work only with numbers and characters, and here's why. The compiler checks every range while compiling. Write five, dot dot equals, one, and it says: lower bound larger than upper bound. To tell whether a range is empty, it has to know how the values are ordered, and it knows that for numbers and characters. Try a range of strings, and it says: only char and numeric types are allowed in range patterns. Today there's also a range without the equals sign, which leaves out its upper end: one, dot dot, five, matches one to four.
- *On screen:* E0030, ``lower bound for range pattern must be less than or equal to upper bound`` with its label; E0029, ``only `char` and numeric types are allowed in range patterns``; then `1..5`, with the output for 1, 4 and 5 (*for example*). All *output trimmed*.

*Animation, slide S4-6*
- The two end markers on the line, now `5` on the left and `1` on the right, *illustration* of `5..=1`. On "lower bound larger than upper bound", the band tries to fill between them: it has to run backwards, folds over on itself, and shrinks to nothing. The E0030 card types in.
- On "a range of strings", tiles `"a"` and `"m"` are offered to the line. There are no marks on the line where they could go; they hover over it without settling. The E0029 card types in, its two labels under the two strings.
- On "leaves out its upper end", `1..5` is drawn as a band whose right end is an open bracket, stopping just short of the `5`. The three outputs print. End state: the two messages and the open-ended band.

**S4.7: The gap** *(pause beat)*
- Ranges count when the compiler checks a match covers everything. A u8 is a whole number from zero to two hundred and fifty-five. This match has two arms: zero to ninety-nine, and a hundred and one to two hundred and fifty-five. There's no underscore. Does it compile?
- 4 s.
- It doesn't: pattern one hundred not covered. The compiler works out exactly which values the arms leave out, and here there's just one. Start the second arm at a hundred, and it compiles, with no underscore needed.
- *On screen:* the code; then the E0004 message, *output trimmed*; then `100..=255` and the output `large`.
  ```rust
  let x: u8 = 200;

  match x {
      0..=99 => println!("small"),
      101..=255 => println!("large"),
  }
  ```
  ```text
  error[E0004]: non-exhaustive patterns: `100_u8` not covered
   --> src/main.rs:4:11
    |
  4 |     match x {
    |           ^ pattern `100_u8` not covered
  ```

*Animation, slide S4-7*
- **K01** fills (its only use), on a sheet of paper laid over the dark slide: a hand-drawn strip of 256 cells, `0` to `255`, grouped in tens so that cell 100 can be seen. On "zero to ninety-nine", a blue hachure fill draws itself over the first hundred cells. On "a hundred and one", a gold cross-hatch fills from 101 to the end. Then stillness: the question and the ring, the strip as it stands.
- On "It doesn't", the camera comes in on the join. Between the two fills, one cell is still bare paper. Its label, `100`, is written in red, and the message's caret line is set beside it.
- On "Start the second arm at a hundred", the cross-hatch extends one cell to the left and covers it. `large` prints. End state: a strip filled from end to end in two fills.

## S5. Close (~0.7 min) *[pp. 359, 371]*

**S5.1: What fits where**
- So: a pattern is the shape of a value, with names where you want the parts. You've been writing them in every let, every for loop, and every parameter, and those have to fit every value. if let, while let, let else and match are where a pattern may fail, and each of them says what happens when it does. Literals, bars and ranges say which values fit. A name takes whatever is there. And a match makes you account for all the rest.
- *On screen:* "can't fail: `let` · `for` · parameters"; "may fail: `if let` · `while let` · `let...else` · `match` arms".

*Animation, slide S5-1*
- The four lines from the opening return (callback to S0-1), each with its outlined pattern. On "have to fit every value", the outlines of `x`, `(index, value)` and `x: i32` fill white, as the chips did (callback to S3-1).
- On "may fail", the outline of `Some(i)` fills black. On "says what happens when it does", it unfolds downward into its match, both arms showing, so that the black chip is seen to have a neighbour that catches what it doesn't.
- End state: the four lines, three white and one black with its partner, and the two lines of the summary.

**S5.2: Every let**
- Next time you write let `x` equals five, you'll know what's there: a pattern that can't fail, binding the whole value to `x`. And when the compiler says a pattern is refutable, you'll know what it means. There's a value it doesn't fit, and you haven't said what to do with that value.
- *On screen:* `let x = 5;`; then "Every let is a pattern."

*Animation, slide S5-2*
- The keeper's gloves from the title (callback to S0-2) lie open beside `let x = 5;`. On "binding the whole value", they close round the `x` and the `5` together: one catch, a name and its value.
- On "a value it doesn't fit", a set of stumps stands in for a refutable pattern: a `None` tile, the case from the pause (callback to S3-3), passes beside them without touching the bails, and nothing is taken. End state: `let x = 5;` in the closed gloves, the stumps with their bails still on, and the line *Every let is a pattern.*

---

# PART 2 · *Take It Apart* (~12 min)

## S0. Cold open (~0.7 min) *[pp. 355, 362]*

**S0.1: Getting the pieces out**
- A point has an `x` and a `y`. A message might hold a colour, which holds three numbers. Values are built out of other values, and a lot of a program's work is getting the pieces back out: using some of them, checking others, and ignoring the rest. Rust does all of that with patterns. A pattern describes a value's shape, with names in the places you want. If the value has that shape, each name is bound to the part in its place.
- *On screen:* `Point { x: 0, y: 7 }`; `Message::ChangeColor(Color::Hsv(0, 160, 255))`; then `let Point { x, y } = p;`.

*Animation, slide S0-1*
- The two values, drawn as their own text with a frame round each layer: the point a single frame with two gold numbers; the message three frames nested inside one another, the numbers in the innermost.
- On "getting the pieces back out", the template (recurring) for `Point { x, y }` slides up under the point. The two gold numbers drop out of their frame into the two sockets, and the tags `x` and `y` light.
- On "ignoring the rest", the message's three numbers dim, two of them a little more than the middle one, *illustration* of what's to come. End state: the point's parts in their sockets, the message waiting.

**S0.2: Title**
- Title "Take It Apart"; subtitle "destructuring, ignoring, guards and bindings".
- *On screen:* the title card.

*Animation, slide S0-2*
- A scorebook lies open on the scorer's table, the cricket ground's first appearance: ruled columns headed *over*, *bowler*, *runs*, *extras*. A pen fills in one row, and what it writes across the columns, one word to a column, is the title.
- The subtitle is written in the margin beneath. Nothing else moves.

## S1. Structs (~2.0 min) *[pp. 362–363]*

**S1.1: Fields into variables**
- Start with a struct. `Point` has two fields, `x` and `y`. To take one apart, write the struct's name, then, in braces, each field with a variable for it. Let Point, `x` colon `a`, `y` colon `b`, equals `p`. Now `a` holds the `x` field, zero, and `b` holds the `y` field, seven. The variables don't need the fields' names. The field name says which part to take, and the variable says where to put it.
- *On screen:* the code; output `a = 0, b = 7` (*for example*: the print line is added).
  ```rust
  struct Point {
      x: i32,
      y: i32,
  }

  let p = Point { x: 0, y: 7 };

  let Point { x: a, y: b } = p;
  assert_eq!(0, a);
  assert_eq!(7, b);
  ```

*Animation, slide S1-1*
- `p` drawn as a small cabinet with two labelled drawers, `x` holding `0` and `y` holding `7`. Under it, the pattern's text `Point { x: a, y: b }`, each `field: name` pair standing directly under its drawer.
- On "which part to take", the drawer `x` slides open and a copy of its `0` drops through the word `x:` beneath it into a slot labelled `a`. Then the same for `y` into `b`. The drawers close with their numbers still in them: an `i32` is copied, so `p` is unchanged.
- On "where to put it", the two asserts tick green. End state: the cabinet, `a = 0`, `b = 7`.

**S1.2: The shorthand**
- Usually you'd call them `x` and `y` anyway, and then you'd write each name twice: `x` colon `x`, `y` colon `y`. The compiler even warns you that the `x` colon is redundant. So there's a shorthand. Write just the field's name, and you get a variable with that same name. Let Point, `x`, `y`, equals `p`.
- *On screen:* `let Point { x: x, y: y } = p;` (*for example*) with ``warning: the `x:` in this pattern is redundant``, *output trimmed*; then `let Point { x, y } = p;`; output `x = 0, y = 7`.

*Animation, slide S1-2*
- `let Point { x: x, y: y } = p;` on its own. On "each name twice", the two copies of each name light in pairs.
- On "redundant", the warning's one line types in under the first pair, its `^^^^` under `x: x`. On "So there's a shorthand", `translate` (its only use) slides a ghost copy of the line to the left by exactly the width of `x: `, so that each field name lands on its variable. Where the two coincide they fuse into one bright `x`, one bright `y`, and the ghost and the doubled text fade.
- The line closes up to `let Point { x, y } = p;`. End state: the short line and its output.

**S1.3: Literals inside**
- A struct pattern can also hold literals, to test some fields while binding others. This match sorts points into three kinds. Point, `x`, `y` colon zero: any point whose `y` is zero, so it's on the `x` axis, and it binds `x`. Point, `x` colon zero, `y`: on the `y` axis. And Point, `x`, `y`: any other point. `p` is zero, seven. Its `y` isn't zero, but its `x` is, so it takes the second arm: on the `y` axis at seven.
- *On screen:* the code; output `On the y axis at 7`.
  ```rust
  match p {
      Point { x, y: 0 } => println!("On the x axis at {x}"),
      Point { x: 0, y } => println!("On the y axis at {y}"),
      Point { x, y } => {
          println!("On neither axis: ({x}, {y})");
      }
  }
  ```

*Animation, slide S1-3*
- **D03** territory (its only use, called back in S1-4). A field of points, `x` from −4 to 4 and `y` from −1 to 7, as dots in a plane, each with a soft cell round it, all grey. The colour of each cell is computed by running this match on that point (`check/cases/struct_territory`).
- On "on the `x` axis", the row `y = 0` takes the first arm's gold; on "on the `y` axis", the column `x = 0` takes violet, everywhere but where it crosses the gold row; on "any other point", every other cell takes teal. The three territories settle, with soft borders.
- On "`p` is zero, seven", the dot at `(0, 7)` pulses at the top of the violet column, and the output prints. End state: the coloured field, with one grey cell left at the origin, kept back for the question.

**S1.4: The origin** *(pause beat)*
- Here's a question. The point zero, zero lies on both axes. Which arm does it take?
- 4 s.
- The first: on the `x` axis at zero. A match tries its arms in order, and stops at the first one that fits. Swap the first two arms, and the same point would say `y` axis instead.
- *On screen:* `Point { x: 0, y: 0 }`; then `On the x axis at 0`; then the code with the first two arms swapped (*for example*).

*Animation, slide S1-4*
- The field from S1-3 (callback), with the origin's cell grey and a small question mark on it. Stillness; the question and the ring.
- On "The first", the origin cell turns gold, joining the row. On "in order", a marker runs down the code's arms and stops on the first.
- On "Swap the first two arms", the two lines change places in the code card, and the origin cell, alone of all the cells, turns violet: the second grid run in the case. End state: the field with a violet origin, and the swapped code.

## S2. Enums (~2.3 min) *[pp. 363–365]*

**S2.1: Shaped like the definition**
- Patterns for an enum follow the way each of its variants is defined. `Message` has four. Quit holds nothing, so its pattern is just its name, with nothing to bind. Move has named fields, like a struct, so its pattern uses braces: Move, `x`, `y`. Write holds one string, and ChangeColor three numbers, like tuples, so their patterns use round brackets, with one name per element. Make a ChangeColor of zero, one sixty, two fifty-five, and the last arm prints: change color to red zero, green one sixty, and blue two fifty-five.
- *On screen:* the enum and the match; output `Change color to red 0, green 160, and blue 255`.
  ```rust
  enum Message {
      Quit,
      Move { x: i32, y: i32 },
      Write(String),
      ChangeColor(i32, i32, i32),
  }
  ```
  ```rust
  match msg {
      Message::Quit => { … }
      Message::Move { x, y } => { … }
      Message::Write(text) => { … }
      Message::ChangeColor(r, g, b) => { … }
  }
  ```

*Animation, slide S2-1*
- The definition on the left, the match on the right, each variant level with its arm. On each variant as it's named, the brackets of its definition and of its pattern are drawn as outlines: nothing after `Quit`; a brace pair round two fields; a round pair round one; a round pair round three. The two outlines of each row are the same shape, one hollow where the other has types.
- On "Make a ChangeColor", a gold value `ChangeColor(0, 160, 255)` is set beside the definition's last row and slides across to the last arm. Its three numbers drop into `r`, `g`, `b`, and the line prints.
- End state: four rows of paired outlines, the last lit.

**S2.2: Count the places**
- The number of names has to match, too. Write ChangeColor with only `r` and `g`, and the compiler says: this pattern has two fields, but the corresponding tuple variant has three. It suggests an underscore for the one you don't want.
- *On screen:* `Message::ChangeColor(r, g) => …` (*for example*); the E0023 message, *output trimmed*.
  ```text
  error[E0023]: this pattern has 2 fields, but the corresponding tuple variant has 3 fields
    --> src/main.rs:11:30
     |
   3 |     ChangeColor(i32, i32, i32),
     |                 ---  ---  --- tuple variant has 3 fields
  ...
  11 |         Message::ChangeColor(r, g) => println!("{r} {g}"),
     |                              ^  ^ expected 3 fields, found 2
  help: use `_` to explicitly ignore each field
     |
  11 |         Message::ChangeColor(r, g, _) => println!("{r} {g}"),
     |                                  +++
  ```

*Animation, slide S2-2*
- The message card is laid out exactly as rustc prints it. On "has to match", the three `---` marks under the definition's types light one after another, and two `^` marks answer them from the pattern line below; a faint connector runs from each `---` to its `^`. The third connector has nothing to reach, and hangs.
- On "suggests an underscore", the help line's `+++` lights, and the hanging connector reaches the new `_`. End state: the message, all three connectors joined.

**S2.3: Nested**
- Patterns nest, the same way values do. Now ChangeColor holds a Color, and Color is an enum of its own: Rgb or Hsv, each with three numbers. One pattern can reach through both layers: ChangeColor of Color Hsv of `h`, `s`, `v`. The value is ChangeColor of Hsv of zero, one sixty, two fifty-five. The first arm wants Rgb inside, so it fails. The second fits all the way down, and prints: change color to hue zero, saturation one sixty, value two fifty-five.
- *On screen:* the code; output `Change color to hue 0, saturation 160, value 255`.
  ```rust
  enum Color {
      Rgb(i32, i32, i32),
      Hsv(i32, i32, i32),
  }

  match msg {
      Message::ChangeColor(Color::Rgb(r, g, b)) => { … }
      Message::ChangeColor(Color::Hsv(h, s, v)) => { … }
      _ => (),
  }
  ```

*Animation, slide S2-3*
- **D01** layout morph (its only use). The value drawn as a small tidy tree: `ChangeColor` at the root, one child `Hsv`, three leaves `0`, `160`, `255`.
- On "reach through both layers", the same nodes move from the tree layout to a nested-circle layout: `ChangeColor` a large circle, `Hsv` a circle inside it, the three numbers small circles inside that. The pattern's text is set over it, and its two pairs of round brackets sit on the two circles' rims: the brackets are the circles.
- On "The first arm wants Rgb", the first arm's pattern is laid over the circles: its outer bracket fits the outer rim, but its inner label `Rgb` meets `Hsv` and the inner rim flashes red. On "The second fits", the second arm's pattern is laid on: both rims light, and `h`, `s`, `v` seat in the three small circles. End state: nested circles, three bound names, the output.

**S2.4: Mix and match**
- Structs, enums and tuples can be nested in any combination, and so can their patterns. This let takes a tuple of a pair and a point, and in one line makes four variables: feet and inches from the pair, `x` and `y` from the point.
- *On screen:* the line; output `3 ft 10 in; x = 3, y = -10` (*for example*: the print line is added).
  ```rust
  let ((feet, inches), Point { x, y }) = ((3, 10), Point { x: 3, y: -10 });
  ```

*Animation, slide S2-4*
- The line is split at its `=`, and the right side is lifted and set directly under the left, aligned bracket by bracket: `((`, `,`, `)`, `Point {` and `}` stand above the same characters in the value. The brackets of the two lines are seen to stack exactly; only the names differ from the numbers.
- On "four variables", each number rises vertically into the name directly above it, `3` into `feet`, `10` into `inches`, `3` into `x`, `-10` into `y`, all four in one movement.
- End state: the pattern with four filled names, and the output.

## S3. Ignoring what you don't need (~4.2 min) *[pp. 365–369]*

**S3.1: An underscore for a whole value**
- Often you only want some of the parts. Patterns have a few ways to ignore the rest. The first is the underscore: it matches anything, and binds nothing. You can use it anywhere, even for a function parameter. `foo` ignores its first argument, and prints: this code only uses the `y` parameter, four. Why have a parameter you don't use? Sometimes the signature isn't yours to choose, because a trait you're implementing fixes it. Give the parameter a name you don't use, and the compiler warns you. Give it an underscore, and it doesn't.
- *On screen:* the code; output `This code only uses the y parameter: 4`; with a name, ``warning: unused variable: `x` `` (*for example*, *output trimmed*).
  ```rust
  fn foo(_: i32, y: i32) {
      println!("This code only uses the y parameter: {y}");
  }
  ```

*Animation, slide S3-1*
- The parameter list as a template with two sockets: `_`, open with no tag and no floor; `y`, with its tag. On "`foo` ignores its first argument", `foo(3, 4)` is called: the `3` falls into the `_` socket and straight through, out of sight below the plate. The `4` seats in `y`; the line prints.
- On "a name you don't use", the `_` is rewritten as `x`; the socket gets a floor and a tag, the next `3` stays in it, and an orange warning flag rises on its tag. On "an underscore", it's rewritten back, and the flag drops. End state: the signature with `_`, the output.

**S3.2: Part of a value**
- An underscore can also stand for part of a value. Here's a rule for a setting. You may set it if it's unset, and you may unset it. But you may not overwrite a value someone has already customised. So the match looks at both, as a pair. Some of underscore, Some of underscore: both are set. We don't care what the numbers are, only that they're there. That arm refuses. In any other case, the new value goes in. Here both are set, so it prints: can't overwrite an existing customized value. And the setting stays Some of five.
- *On screen:* the code; output `Can't overwrite an existing customized value`, `setting is Some(5)`; with `None` to start with (*for example*): `setting is Some(10)`.
  ```rust
  let mut setting_value = Some(5);
  let new_setting_value = Some(10);

  match (setting_value, new_setting_value) {
      (Some(_), Some(_)) => {
          println!("Can't overwrite an existing customized value");
      }
      _ => {
          setting_value = new_setting_value;
      }
  }

  println!("setting is {setting_value:?}");
  ```

*Animation, slide S3-2*
- Two small dials side by side, *illustration*, labelled `setting_value` and `new_setting_value`: one set to `5`, one to `10`. Each is a `Some`; the first arm's pattern is drawn below them as two empty-floored frames, `Some(_)`.
- On "only that they're there", each frame checks its dial and lights at its rim, without looking at the numbers: the `5` and `10` stay dim. The refusal line prints, and the first dial doesn't move.
- On "In any other case", the first dial is reset to *none*, *for example*; the first frame now finds nothing, the second arm is taken, and the second dial's `10` is copied across to the first. `setting is Some(10)`. End state: the dial back at `5` for the source's run, both lines printed.

**S3.3: Several underscores**
- You can put several underscores in one pattern. In a tuple of five numbers, first, underscore, third, underscore, fifth takes the first, the third and the fifth, and skips the other two. It prints: some numbers, two, eight, thirty-two.
- *On screen:* the code; output `Some numbers: 2, 8, 32`.
  ```rust
  let numbers = (2, 4, 8, 16, 32);

  match numbers {
      (first, _, third, _, fifth) => {
          println!("Some numbers: {first}, {third}, {fifth}");
      }
  }
  ```

*Animation, slide S3-3*
- The five numbers as five tiles in a row, over a plate with five sockets, three tagged and two not. On "skips the other two", `lines` (its only use) rules the second and fourth sockets over with fine diagonal lines, like the boxes on a form that you're told not to fill in, and the tiles `4` and `16` drop into them and are hidden under the ruling.
- On "takes the first, the third and the fifth", `2`, `8` and `32` seat, their tags light, and the line prints.
- End state: three lit tags and two ruled-over sockets.

**S3.4: A name that starts with an underscore**
- Rust warns you about a variable that's never used, because it might be a mistake. But while you're still sketching a program, that gets noisy. Start the name with an underscore, and the warning goes away. Here `_x` and `y` are both unused, and only `y` gets a warning.
- *On screen:* the code; ``warning: unused variable: `y` `` with its help line, *output trimmed*.
  ```rust
  fn main() {
      let _x = 5;
      let y = 10;
  }
  ```

*Animation, slide S3-4*
- The two lines, each with a small bell hung beside its name, *illustration* of a warning about to sound. On "never used", both bells sway.
- On "Start the name with an underscore", the underscore at the front of `_x` is drawn as a thumb laid on that bell, which stops. The other bell sounds, and the warning card types in under `y`, with its help: *prefix it with an underscore*.
- End state: one quiet bell, one warning.

**S3.5: An underscore, or a name** *(pause beat)*
- There's a difference, though, between underscore `s` and a bare underscore. A name that starts with an underscore is still a name: it binds the value. A bare underscore binds nothing at all. `s` is Some of a string. If let Some of underscore `s` equals `s`, print "found a string". Then print `s`. Does it compile?
- 4 s.
- It doesn't: borrow of partially moved value, `s`. The string inside was moved into underscore `s`, and a moved value can't be used again. Write a bare underscore instead, and nothing is moved. It prints found a string, and then Some of Hello.
- *On screen:* the code; then the E0382 message, *output trimmed*; then the version with `Some(_)` and its output `found a string`, `Some("Hello!")`.
  ```rust
  let s = Some(String::from("Hello!"));

  if let Some(_s) = s {
      println!("found a string");
  }

  println!("{s:?}");
  ```
  ```text
  error[E0382]: borrow of partially moved value: `s`
   --> src/main.rs:8:16
    |
  4 |     if let Some(_s) = s {
    |                 -- value partially moved here
  ...
  8 |     println!("{s:?}");
    |                ^ value borrowed here after partial move
  ```

*Animation, slide S3-5*
- Rapier **dented-versus-intact** (*untried*; its only use). Two identical soft blocks stand side by side, each labelled `s`, each with the string drawn as a gold core inside. Above the left hangs a press stamped `Some(_s)`; above the right, one stamped `Some(_)`. Stillness; the question and the ring. Nothing has been pressed yet.
- On "moved into underscore `s`", the left press comes down. The left block is plastic: the press takes the gold core with it as it rises, and the block keeps a deep dent where the string was. On "a moved value can't be used again", the `println!` line reaches for it and finds the dent; the message types in.
- On "nothing is moved", the right press comes down on an elastic block, which gives and springs back whole, its gold core still inside. Its two output lines print. End state: one dented block, one intact; the physics is for looks, and what each block shows is what the compiler says.

**S3.6: Dot dot for the rest of a struct**
- When a value has many parts and you want just one or two, writing an underscore for every other part gets tedious. Two dots, dot dot, mean: the rest, whatever it is. `Point` now has `x`, `y` and `z`. Point, `x`, dot dot, binds `x` and ignores `y` and `z`. It prints: `x` is zero. Without the dots, the compiler wants every field mentioned: pattern does not mention fields `y`, `z`.
- *On screen:* the code; output `x is 0`; without `..` (*for example*): ``error[E0027]: pattern does not mention fields `y`, `z` ``, *output trimmed*.
  ```rust
  struct Point {
      x: i32,
      y: i32,
      z: i32,
  }

  let origin = Point { x: 0, y: 0, z: 0 };

  match origin {
      Point { x, .. } => println!("x is {x}"),
  }
  ```

*Animation, slide S3-6*
- The struct value as a row of three labelled fields, `x: 0`, `y: 0`, `z: 0`, with `Point { x, .. }` beneath. On "binds `x` and ignores `y` and `z`", `fisheye` (its only use) is centred on the `x` field: it swells, readable and bright, while `y` and `z` are pushed out to the rim of the lens, small and bent, but still there. `x is 0` prints.
- On "Without the dots", the lens relaxes and all three fields are the same size again; the `..` is lifted out of the pattern, and the E0027 card types in, its label *missing fields `y`, `z`* under the pattern.
- End state: the even row, the message.

**S3.7: Dot dot in a tuple**
- In a tuple, the dots stand for as many elements as it takes. First, dot dot, last takes the first and the last, and skips everything in between. With five numbers, it prints: two and thirty-two. With twelve numbers, it prints two and four thousand and ninety-six, and the pattern hasn't changed at all.
- *On screen:* the code; output `Some numbers: 2, 32`; with twelve numbers (*for example*), `Some numbers: 2, 4096`.
  ```rust
  match numbers {
      (first, .., last) => {
          println!("Some numbers: {first}, {last}");
      }
  }
  ```

*Animation, slide S3-7*
- The pattern as a plate: a socket for `first`, a socket for `last`, and between them a flat band marked `..`. Above it, the five tiles. On "skips everything in between", the band lies under the middle three tiles, and `2` and `32` seat in the end sockets.
- On "With twelve numbers", the tuple grows to twelve tiles, and `scale` (its only use, horizontal only) stretches the `..` band sideways to lie under the ten in the middle. The two end sockets don't change size. `2` and `4096` seat.
- End state: the long band, the two outputs.

**S3.8: Only once**
- But the dots must never be ambiguous. Dot dot, second, dot dot: which number is second? It could be the second, or the third, or any other, depending on how many each set of dots takes. Rust can't tell, and the name second means nothing to it. So the compiler says: dot dot can only be used once per tuple pattern.
- *On screen:* the code; the error.
  ```rust
  match numbers {
      (.., second, ..) => {
          println!("Some numbers: {second}")
      },
  }
  ```
  ```text
  error: `..` can only be used once per tuple pattern
   --> src/main.rs:5:22
    |
  5 |         (.., second, ..) => {
    |          --          ^^ can only be used once per tuple pattern
    |          |
    |          previously used here
  ```

*Animation, slide S3-8*
- The five tiles again, with a socket `second` between two `..` bands. On "It could be the second, or the third", the socket jumps from under `4` to under `8`, to under `16`, to under `2`, and the two bands stretch and shrink at each jump to fill the gaps. `zigzag` (its only use) draws its band of zigzag stripes along the path the socket has taken, back and forth.
- On "can't tell", the socket stops in mid-air, under no tile, and the stripes fade. The error types in, its `--` under the first `..` and its `^^` under the second.
- End state: the error, and a socket that belongs nowhere.

## S4. Match guards (~2.3 min) *[pp. 369–370]*

**S4.1: An extra condition**
- Some tests can't be written as a pattern at all. Is the number even? For that, add a match guard: the word if, and a condition, after the pattern. The arm is chosen only if the pattern matches and the condition is true, and the condition can use the names the pattern just bound. Some of four matches Some of `x`, and four is even: the number four is even. With Some of five, the pattern still matches, but the guard is false, so the match goes on to the next arm: the number five is odd. Guards belong to match. In an if let, since the 2024 edition, you add a condition with and-and instead.
- *On screen:* the code; outputs `The number 4 is even` and, with `Some(5)` (*for example*), `The number 5 is odd`; then `if let Some(x) = num && x % 2 == 0 {` (*for example*).
  ```rust
  match num {
      Some(x) if x % 2 == 0 => println!("The number {x} is even"),
      Some(x) => println!("The number {x} is odd"),
      None => (),
  }
  ```

*Animation, slide S4-1*
- Matter.js **seesaw retry** (*untried*; its only use). The three arms are three shelves down the slide, each with its pattern written on its edge. The first shelf carries a short seesaw on a pivot; on the pivot, the guard: `if x % 2 == 0`. It isn't the coin-sorting track of earlier videos: no slope, no holes, one plank.
- On "Some of four", a gold ball marked `Some(4)` rolls onto the first plank. The pattern fits; the guard is checked and lights green; the plank tips forward and the ball drops into the arm. The line prints.
- On "With Some of five", a second ball, `Some(5)`, rolls onto the same plank. The guard lights red and the plank stays locked, so the ball's own weight rolls it back off the end, and it falls to the next shelf, `Some(x)`, where it stays. `odd` prints. Which arm each ball ends in is computed by running the match; the physics is for looks. End state: two balls in two arms.

**S4.2: What the compiler can't see**
- A match has to cover every possible value, and the compiler checks that it does. But it doesn't look inside a guard. Suppose you write the odd case as a guard too: Some of `x` if `x` isn't even. Add None, and to you that covers everything. But the compiler says: pattern Some of underscore not covered. Match arms with guards don't count towards exhaustivity. So end with an arm that has no guard.
- *On screen:* the two guarded arms and `None` (*for example*); the E0004 message, *output trimmed*: ``non-exhaustive patterns: `Some(_)` not covered``, `= note: match arms with guards don't count towards exhaustivity`.

*Animation, slide S4-2*
- The match's arms as three cards in a column. Behind them, a band that stands for every possible value of `Option<i32>`, with a `Some` half and a `None` half.
- On "to you that covers everything", the two guarded arms each throw a shadow onto the `Some` half: the even values and the odd ones, together all of it. On "the compiler says", the shadows are seen to be dashed outlines, not fills: the compiler counts only what's filled. Only `None` is filled, and the `Some` half shows red. The note line from the message is set under it.
- End state: the band, red where the compiler sees nothing, and the message.

**S4.3: The outer y, at last**
- A guard also solves a problem with names. In a pattern, a name always makes a new variable, so Some of `y` can't compare with a `y` from outside the match. It just makes a new `y`, which matches anything. Use a guard instead: Some of `n`, if `n` equals `y`. The pattern makes `n`, which hides nothing, and the guard compares it with the outer `y`, which is ten. `x` is Some of five, so the guard is false, and it prints: default case, `x` equals Some of five. With Some of ten, it would print: matched, `n` equals ten.
- *On screen:* the code; output `Default case, x = Some(5)`, `at the end: x = Some(5), y = 10`; with `Some(10)` (*for example*), `Matched, n = 10`.
  ```rust
  let x = Some(5);
  let y = 10;

  match x {
      Some(50) => println!("Got 50"),
      Some(n) if n == y => println!("Matched, n = {n}"),
      _ => println!("Default case, x = {x:?}"),
  }
  ```

*Animation, slide S4-3*
- The `match` block drawn with a visible wall round it; `let y = 10;` outside, above it. On "can't compare with a `y` from outside", the old arm `Some(y)` is shown first: a new `y` appears inside the wall, and nothing connects it to the one outside.
- On "Use a guard instead", the arm becomes `Some(n) if n == y`. `n` is made inside the wall, and the guard's `y` sends a thread out through the wall to the outer `y`. The two values are brought side by side at the guard, `5` and `10`, as two short gold rods of different lengths: they don't match, the arm is skipped, and `_` prints.
- On "With Some of ten", the rods are `10` and `10`, the same length; the arm is taken. End state: the wall, the thread, the two outputs.

**S4.4: Four, five or six, if y** *(pause beat)*
- One more. A guard after an or-pattern. `x` is four, `y` is false. The first arm is four bar five bar six, if `y`. The second, an underscore, prints no. What does it print?
- 4 s.
- It prints no. The guard applies to the whole pattern, four or five or six, and only then asks about `y`. It doesn't belong to the six alone. `x` is four, so the pattern fits, but `y` is false, so the arm is skipped. If the guard had belonged to the six alone, it would have printed yes.
- *On screen:* the code; then `no`; then `(4 | 5 | 6) if y => …` against `4 | 5 | (6 if y) => …`.
  ```rust
  let x = 4;
  let y = false;

  match x {
      4 | 5 | 6 if y => println!("yes"),
      _ => println!("no"),
  }
  ```

*Animation, slide S4-4*
- The code alone with the question. Stillness; only the ring.
- On "applies to the whole pattern", a bracket draws itself under `4 | 5 | 6`, and the `if y` hangs from the middle of that bracket on a short stem. On "doesn't belong to the six alone", a second, dashed bracket under only the `6` is drawn with `if y` hanging from it, and then fades, *illustration* of the reading that's wrong.
- On "`x` is four", the `4` lights; on "`y` is false", the hanging `if y` turns red, the whole bracket dims, and `no` prints. End state: the solid bracket, `no`.

## S5. The at sign (~1.3 min) *[pp. 370–371]*

**S5.1: Test it and keep it**
- Last, the at sign. Say a message carries an id, and you want to know whether it's between three and seven, and also use the number. A range tests a value, but doesn't name it. A name binds a value, but doesn't test it. The at sign does both. `id`, at, three to seven: the value is checked against the range, and if it fits, it's bound to `id`. With id five, it prints: found an id in range, five.
- *On screen:* the code; output `Found an id in range: 5`.
  ```rust
  match msg {
      Message::Hello { id: id @ 3..=7 } => println!("Found an id in range: {id}"),
      Message::Hello { id: 10..=12 } => println!("Found an id in another range"),
      Message::Hello { id } => println!("Some other id: {id}"),
  }
  ```

*Animation, slide S5-1*
- The first arm, large. The range `3..=7` is drawn as a gate: a frame with the numbers 3 to 7 marked on its sides. The name `id` sits to the left of the `@`, an open socket with its tag.
- On "checked against the range", a gold tile `5` passes through the gate and the gate lights. On "bound to `id`", `lightTrail` (its only use) streaks the tile's glow back along its path, from the gate to the socket `id`, as it seats there: one movement, both test and name. The line prints.
- End state: the lit gate, the trail fading into `id`, and the output.

**S5.2: One without the other**
- Look at the other two arms. The second has only a range, ten to twelve. It matches eleven, but the code in that arm can't know which number it was: there's no name, and asking for `id` there doesn't compile. The third has only a name, so it has the value, but tests nothing: any id matches it. Fifteen falls through to it: some other id, fifteen. At a cricket ground, judging where a ball pitched is the at sign: you check it landed in the good-length band, and you write the distance down.
- *On screen:* the three outputs for ids 5, 11 and 15 (*for example*), `Found an id in range: 5`, `Found an id in another range`, `Some other id: 15`; ``error[E0425]: cannot find value `id` in this scope`` for a second arm that prints `{id}` (*for example*, *output trimmed*: its help suggests importing `std::process::id`, which is beside the point).

*Animation, slide S5-2*
- A pitch map, *illustration*: the strip of the pitch seen from above, the stumps at one end, and two coloured bands painted across it at measured distances, `3..=7` and `10..=12`. Beside it, the scorebook from the title (callback to S0-2), with a column *id*.
- Three balls pitch in turn, *illustration* of three messages. `5`: inside the first band, and the distance is written in the book (the first arm, both). `11`: inside the second band, the band lights, but the book's cell stays blank (the second arm, a test without a name). `15`: outside both bands, nothing lights, but `15` is written in the book (the third arm, a name without a test).
- On "you check it landed in the good-length band", the first row's band and book entry light together. End state: three rows in the book, `5`, blank, `15`, and the three outputs.

## S6. Close (~0.8 min) *[p. 371]*

**S6.1: All of it at once**
- So a pattern can take a value apart to any depth: structs by field, enums by variant, tuples by position. It can ignore what you don't need: an underscore for one part, dot dot for the rest, and an underscore at the front of a name to keep it quiet. A guard adds a test that a pattern can't express. And the at sign keeps a value while it tests it. They all combine. This arm reaches into a ChangeColor, into an Hsv, keeps a hue between zero and fifty-nine, ignores the last number, and checks that the saturation is over a hundred.
- *On screen:* the arm, then its output `a strong warm colour: hue 0, saturation 160` (*for example*).
  ```rust
  Message::ChangeColor(Color::Hsv(h @ 0..=59, s, _)) if s > 100 => {
      println!("a strong warm colour: hue {h}, saturation {s}");
  }
  ```

*Animation, slide S6-1*
- The nested value from the opening (callback to S0-1), `ChangeColor(Hsv(0, 160, 255))`, in its three frames. Under it, the arm is built from the left, one tool at a time, as each is spoken in the last sentence: `Message::ChangeColor(` takes the outer frame; `Color::Hsv(` the inner one; `h @ 0..=59` takes the `0`; `s` the `160`; `_` the `255`, which dims; `if s > 100` lights last.
- On "checks that the saturation is over a hundred", the guard lights green, and the line prints.
- End state: the value, the arm laid along it, every part accounted for.

**S6.2: Take it apart**
- Every let, every match arm, every function parameter has a pattern in it. Write it in the shape of your data, put names where you want the pieces, and let Rust take the value apart for you. And in a match, the compiler still makes sure that every possible value has somewhere to go.
- *On screen:* the line "Write the shape. Rust takes it apart."

*Animation, slide S6-2*
- The scorebook (callback to S0-2) is closed, and its cover turns out to be ruled with the template's sockets: an embossed `Point { x, y }`.
- On "every possible value has somewhere to go", the camera draws back from the closed book to the whole scorer's table in the pavilion, *illustration*: the ball, the keeper's gloves, the pitch map, the covers rolled up by the window, nothing left out. The closing line is set across the foot of the frame. End state: the table, the line.

---

## Appendix A: Corrections and checks (rustc/cargo 1.98.1)
1. **`if let` and `&&` now combine.** The source (p. 357) says we "can't combine these two conditions into `if let Ok(age) = age && age > 30`". That was true of Rust 1.85. Let chains became stable in edition 2024 with Rust 1.88: `let_chain_2024` compiles and prints `Using purple as the background color`, and the new `age` is in scope after the `&&`. In edition 2021 the same line is `error: let chains are only allowed in Rust 2024 or later` (`let_chain_2021`). 1·S2.5 says both.
2. **Listing 19-9 is missing its semicolon.** As printed (checked on the rendered page), `let Some(x) = some_option_value else { return; }` ends without `;`, and that doesn't compile: ``error: expected `;`, found `}` `` (`let_else_nosemi`). On screen it has the semicolon, and 1·S3.4 mentions it.
3. **The irrefutable `let...else` warning has changed.** The print shows ``warning: irrefutable `let...else` pattern`` with *this pattern will always match, so the `else` clause is useless*. Today it's ``warning: unreachable `else` clause``, labelled *assigning to binding pattern will always succeed*, with *this pattern always matches, so the `else` clause is unreachable* (`let_else_irrefutable`). 1·S3.5 shows today's. It also warns that `x` is unused; trimmed.
4. **E0005's help line** now names ``let...else`` (the print has ``let else``) and suggests `else { todo!() }`, with spaces. The print breaks the first note and the URL across lines; the screen shows them as rustc prints them (`refutable_let`).
5. **Guards and exhaustiveness.** The source says "the compiler doesn't try to check for exhaustiveness when match guard expressions are involved". It still checks; it just doesn't count guarded arms. Two guarded arms that cover every `Some` plus `None` give E0004 ``pattern `Some(_)` not covered``, with the note *match arms with guards don't count towards exhaustivity* (`guard_nonexhaustive`). 2·S4.2 says it that way.
6. **Guards "only in match".** Still true of guards themselves. Since edition 2024 an `if let` or `while let` can take the same condition through a let chain: `if let Some(x) = num && x % 2 == 0` prints `The number 4 is even` (`guard_if_let_chain`). 2·S4.1 adds one sentence.
7. **"Match arms must use refutable patterns, except for the last arm"** (p. 360) is a convention, not a rule. An irrefutable arm earlier compiles, with ``warning: unreachable pattern`` on the arms after it (`match_irrefutable_first`). 1·S3.2 says "normally".
8. **Ranges without `=`.** The source shows only `..=`. Exclusive range patterns, `1..5`, are stable since Rust 1.80 (`range_exclusive`: 1 and 4 match, 5 doesn't). One sentence in 1·S4.6.
9. **Errors the source describes but doesn't print, now on screen:** `Some(_s)` gives E0382 ``borrow of partially moved value: `s` ``, with help to write `ref _s` (`underscore_move`); E0030 for `5..=1`; E0029 for a string range; E0023 for two names on a three-field variant; E0027 for `Point { x }`; E0004 for the `u8` gap; E0425 for a range arm that uses `id`, whose help (``use std::process::id;``) is misleading and trimmed.
10. **Warnings the source doesn't mention, trimmed from build output:** dead-code warnings for never-constructed variants in Listings 19-15 and 19-16 (`enum_destructure`, `enum_nested`) and for the never-read `y` and `z` in 19-23 (`rest_struct`); the unused `x` in 19-10.
11. **Messages that match the print exactly:** E0308 for `let (x, y) = (1, 2, 3)`; the `..` error for `(.., second, ..)`, including line and column; all program outputs.
12. **One-arm `match`.** The source says it "could be replaced with a simpler let statement". rustc accepts it silently; Clippy's `match_single_binding` says *this match could be written as a `let` statement* (run by hand on `match_one_arm`, not part of `check.py`).
13. **Code style.** The print sets struct patterns without inner spaces (`Point {x: 0, y: 7}`); the screen uses rustfmt's `Point { x: 0, y: 7 }`. Listing 19-15's `Move` line prints `Move in the x dir {x}, in the y dir {y}`, kept.
14. **Claims checked rather than taken on trust:** `x = None` takes the `_` arm and prints the outer `x` (`shadow_none`); `Point { x: 0, y: 0 }` takes the first arm, and the arms swapped take the second (`struct_origin`, `struct_territory`); `recv` returns `Err(RecvError)` once the sender is dropped (`while_let_err`); a `u8` split at `0..=99` / `100..=255` needs no `_` (`range_u8_full`); `'C'` and `'7'` fall to `_` in the character match (`range_char_all`); the `if let` chain picks green on a Tuesday and blue for an age that isn't a number (`if_let_chain_tuesday`, `if_let_chain_bad_age`).
15. **Added and compiled for the videos** (*for example*): `let Point { x: x, y: y } = p;`, which rustc accepts with ``warning: the `x:` in this pattern is redundant`` (lint `non_shorthand_field_patterns`; `struct_longhand`, not mentioned in the source); 19-6's `fn foo(x: i32)` with an empty body, which warns that `x` is unused (`fn_foo`); print lines after the asserts and the nested `let`; `plus_one`'s `main`; the closure; the `for`, parameter and `if let` refutability cases; `let...else` with `Some(7)` and `None`; the territory grid; ids 11 and 15; the closing arm (`close_all`).
    - Not compiled, tagged *illustration*: `5..=1` as a drawing, the dials, the bells, the pitch map, the blocks and the shelves.
16. **`check/check.py`:** 77 cases, each copied to a scratch folder and run there, 77/77 match. `python3 check/check.py`, or `--update` to re-record. Line numbers on screen are those of the cases. No output depends on thread timing: in `while_let` one thread sends and the main thread receives in order.

## Appendix B: Pronunciation (ElevenLabs)
- `if let` "if let"; `while let` "while let"; `let...else` "let else"; `else if let` "else if let". Never start a sentence with "Impl" (not needed here).
- `_` "an underscore", or "underscore"; `_x` "underscore x"; `_s` "underscore s"; `..` "dot dot"; `..=` "dot dot equals"; `|` "bar" (and "or" where the sense is said); `@` "at" or "the at sign"; `&&` "and-and"; `%` "remainder" (not spoken here).
- Single-letter names: `x` "ex", `y` "why", `z` "zed", `a` "ay" (not the article), `b` "bee", `c` "see", `i` "eye", `n` "en", `h` "aitch", `s` "ess", `v` "vee", `r` "ar", `g` "gee". **Listen to `a` first:** in "a pair of `a` and three" and "`a` is at index zero" it may come out as the article; if so, write it "ay" in the script.
- `u8` "you eight"; `i32` "eye thirty-two" (narration says "a whole number" instead where it can); `i32::MIN` "the minimum".
- `recv` "receive"; `enumerate` "enumerate"; `print_coordinates` "print coordinates"; `some_option_value` "some option value"; `setting_value` "setting value"; `new_setting_value` "new setting value"; `favorite_color` "favourite colour".
- `Some(x)` "Some of ex"; `Ok(value)` "Ok of value"; `Ok(age)` "Ok of age"; `Some(_)` "Some of underscore"; `Point { x, .. }` "Point, ex, dot dot"; `Color::Hsv` "Color H S V"; `Rgb` "R G B".
- `ChangeColor` "change color"; `Message::Quit` "Quit"; `Hello { id }` "Hello, id" (id as "eye dee").
- Avoid the word *parse* in narration (heard as "pass"): S2.4 says "read from a piece of text".
- Compiler codes (E0005 and the rest) are shown, not read.

## Appendix C: Build plan
- **Projects:** two Remotion projects, `part1/video` and `part2/video`, from the Rust series kit. Copy it from `too-much-in-main` (its `rustkit.tsx` and `palette.ts` have the orange attributes, multi-line spans and `+++` suggestion lines, which S3-3 and S2-2 need).
- **New components:**
  - Both parts: **the template** (plate, sockets: engraved, named with a tag, `_` with no floor; gold tiles that seat with a small settle). Build it once and copy it byte for byte into both projects.
  - Part 1: the broken number line with sockets and bands (S4-1, S4-4, S4-5, S4-6 share it); the paint swatches; the cursor for `let...else` (S3-4, S3-5); the ball with its stamp and the keeper's gloves; the ground from above with bowler, pitch and covers; two scorebook columns and stumps with bails.
  - Part 2: the point field for D03; the cabinet with drawers; the press blocks; the shelves and seesaw; the pitch map and the scorebook.
- **JS devices.** Install per the capabilities doc into each part's own `node_modules` (don't add to the shared link): Part 1 needs `@remotion/three`, three, drei, postprocessing (T07), matter-js, roughjs; Part 2 needs d3 (D01, D03), `@dimforge/rapier3d-compat` and three (dented-versus-intact), matter-js (seesaw). Render with `--gl=angle`; put `<Settle />` in the T07 canvas.
  - **Magnetism (1·S2-9):** a force towards the centre on each of the six bodies each step, `frictionAir` high so they settle within 2 s; bake, then read by `S.f`. Bodies drawn as the kit's code text, not shapes.
  - **T07 (1·S4-2):** two flat code cards in depth, `focusRange` about 2 (world units), `target` moved between the cards on the cues. Keep the text away from the card edges.
  - **K01 (1·S4-7):** `hachure` for `0..=99`, `cross-hatch` for `101..=255`, seed fixed; draw each fill once, then reveal it with `strokeDashoffset`. Cell 100 must be wide enough to see at 1080p: draw the strip with a magnified stretch from 90 to 110.
  - **D03 (2·S1-3, S1-4):** Voronoi cells from `Delaunay.from(points)`, coloured from `check/expected/struct_territory.txt`, not from a rule written in the scene. 81 points.
  - **D01 (2·S2-3):** `tree` and `pack` layouts of the same five nodes, mixed by one parameter.
  - **Dented-versus-intact (2·S3-5):** two Rapier soft cuboids, one with plastic material, one elastic; the "core" is a separate rigid body lifted out with the left press. Bake about 2 s; freeze it before the cue so nothing moves during the countdown.
  - **Seesaw retry (2·S4-1):** one plank on a revolute constraint, locked by a static stop that is removed only when the guard is true. Which shelf each ball ends on is set by the case's output.
- **Effect notes:**
  - `bevelAlpha` needs a shape with transparent surroundings: render the plate on its own layer.
  - `lut` takes `.cube` content: write a small 17³ LUT that pulls toward violet #b39dff in the shadows and mid-tones, and keep text contrast at least 4.5:1 after it.
  - `rainFall` over the left third only (the net), `appearance: 'soft-solid'`.
  - `contrast` pushes away from mid-grey: start the chips at #8a8f99 and #7a7f89, so they separate the right way.
  - `tint` on the `match` block's rectangle only, amount about 0.35; animate `amount` to 0 from the top down with a gradient mask.
  - `waves` draws its own stripes; mask it to the band between the two markers, colours gold and soft gold, `horizontal`.
  - `translate` moves a copy layer by the measured width of `x: ` in the code font; render the copy at 50 % opacity.
  - `lines` masked to the two ignored sockets.
  - `fisheye` centred on the `x` field; `zoom` up to about 1.6; the text must stay readable at the centre.
  - `scale` with `horizontal: true, vertical: false`, applied to the band layer only.
  - `zigzag` draws its own bands: mask it to a thin ribbon along the socket's path.
  - `lightTrail` with `direction` pointing from the gate back to the socket; it streaks bright pixels, so the tile must be the brightest thing in frame.
- **Values:** all outputs come from `check/expected/*.txt`; nothing on a terminal or compiler card is typed by hand.
- **JS device ledger rows,** ready to paste into `JS_ANIMATION_CAPABILITIES.md` §11:

| Video | Devices | What they stood for |
|---|---|---|
| Every Let Is a Pattern (Rust book ch. 19 part 1: cricket ground), outline 2026-12-17 | T07; K01; Matter.js magnetism (untried) | T07 the outer `y` and the arm's new `y` at two depths, focus moving between them (shadowing); K01 the values two range arms cover on a `u8`, with cell 100 left bare; magnetism six patterns pulled out of six constructs (match, let, if let, while let, for, parameters) into one cluster |
| Take It Apart (Rust book ch. 19 part 2: cricket ground), outline 2026-12-17 | D01; D03; Rapier dented-versus-intact (untried); Matter.js seesaw retry (untried) | D01 a nested enum value's tree becoming nested circles that the pattern's brackets fit; D03 the points each arm of the axis match claims, computed by running it, and the origin changing hands when two arms swap; dented-versus-intact `Some(_s)` moving the string out of `s` and `Some(_)` leaving it whole; seesaw retry a match guard tipping `Some(4)` into its arm and rolling `Some(5)` back to the next |

## Appendix D: Decisions and cuts
1. **Split as proposed:** Part 1 is where patterns go, refutability, and the simple kinds (literals, names, `|`, ranges); Part 2 is everything that takes a value apart or skips part of it, then guards and `@`. The source's order already breaks here (p. 362, "Destructuring to Break Apart Values"). Shadowing (Part 1) and the guard that fixes it (Part 2) are split across the two; Part 2 recaps the problem in two sentences, and Part 1 doesn't point ahead to the fix.
2. **The background-colour program is not a pause beat.** It was the obvious one, but its answer is the source's own sentence, and three better questions came up: one the compiler answers (`let Some(x)`), one people get wrong (which `y`), and one the source doesn't have (the `u8` gap), which shows that the compiler computes coverage over ranges.
3. **Let chains** get a sentence in each part, because today's compiler contradicts the source on both pages, and a viewer who tries the source's "can't" will find that they can.
4. **`let...else` must diverge** isn't stated in the source; 1·S3.4 says it, with the compiler's message, because without it "gives the pattern a way out" doesn't explain what the block may do.
5. **The source's forward pointers** ("we'll cover `_`", "match guards on page 470") are dropped in Part 1; S2.3 fixes the count error by matching the shapes, and S4.3 states the rule (a name always makes a new variable) without the fix.
6. **Small asides cut:** that the coin-sorting example used patterns (p. 355); that `_` will be covered "in more detail"; that ranges are "much shorter … between 1 and 1,000" is kept only as a sentence; that `match` with one arm "isn't particularly useful" is kept as one sentence; the source's suggestion to change `msg` and run again (p. 364) is done for `Move` and `Quit` in `check/` but not shown.
7. **Worlds.** The suggested locksmith's was used by *Proving Programs* (a locksmith's and safe-maker's shop, key blanks and gauges), so both parts use a cricket ground instead, and lightly. A world chosen first was dropped because a parallel outline builds its running example on it.
8. **JS devices.** drei **Fisheye** (in this chapter's pool) is not used: Part 2's `fisheye` effect already carries "look at one part, the rest still there", and a second magnifier in the series would repeat it. Seven of the pool's eight are used, three in Part 1 and four in Part 2.
9. **Effects** are as allotted; none swapped.
10. **Cuts if long, in order:**
    - Part 1: S4.6's last sentence (exclusive ranges); S2.5's last two sentences; S3.5's second half (one-arm match); S2.8's closure.
    - Part 2: S3.4 (fold `_x` into S3.5's set-up); S2.2; S5.2's last sentence; S4.2.

    Each list saves about 1.2 minutes.

## Appendix E: Coverage of the source

| Source pages | Heading or topic | Where |
|---|---|---|
| p. 355 | opening: what a pattern consists of; examples `x`, `(a, 3)`, `Some(Color::Red)`; matching and using the parts | 1·S1.1, 2·S0.1 |
| pp. 355–356 | *All the Places Patterns Can Be Used*; *match Arms*: form, exhaustive, catch-all, `_` | 1·S2.1 |
| pp. 356–357 | *let Statements*: `let PATTERN = EXPRESSION`; 19-1; 19-2 and its error | 1·S2.2, 1·S2.3 |
| pp. 357–358 | *Conditional if let Expressions*: 19-3; mixing with `else if`; shadowing `age`; can't combine with `&&` (now can); no exhaustiveness check | 1·S2.4, 1·S2.5 |
| p. 358 | *while let Conditional Loops*: 19-4; `recv` returns `Ok` until the sender disconnects | 1·S2.6 |
| pp. 358–359 | *for Loops*: 19-5 | 1·S2.7 |
| p. 359 | *Function Parameters*: 19-6, 19-7; closures | 1·S2.8 |
| pp. 359–360 | *Refutability*: definitions; which constructs take which; 19-8 and E0005; `let...else` 19-9; 19-10's warning; match arms | 1·S2.9, 1·S3 |
| p. 360 | *Pattern Syntax*; *Matching Literals* | 1·S4.1 |
| pp. 360–361 | *Matching Named Variables*: 19-11, shadowing, the `None` case, scope ends | 1·S4.2, 1·S4.3 |
| p. 361 | *Matching Multiple Patterns*: `|` | 1·S4.4 |
| pp. 361–362 | *Matching Ranges of Values*: `..=`, versus `|`, numbers and `char` only and why, `char` ranges | 1·S4.5–S4.7 |
| pp. 362–363 | *Destructuring to Break Apart Values*; *Structs*: 19-12, 19-13 shorthand, 19-14 literals, first match wins | 2·S1 |
| pp. 363–364 | *Enums*: 19-15, unit, struct-like and tuple-like variants; count must match | 2·S2.1, 2·S2.2 |
| pp. 364–365 | *Nested Structs and Enums*: 19-16 | 2·S2.3 |
| p. 365 | *Structs and Tuples* | 2·S2.4 |
| pp. 365–366 | *Ignoring Values in a Pattern*; *An Entire Value with `_`*: 19-17, traits, no warning | 2·S3.1 |
| pp. 366–367 | *Parts of a Value with a Nested `_`*: 19-18, 19-19 | 2·S3.2, 2·S3.3 |
| p. 367 | *An Unused Variable by Starting Its Name with `_`*: 19-20; `_x` binds, `_` doesn't: 19-21, 19-22 | 2·S3.4, 2·S3.5 |
| pp. 367–369 | *Remaining Parts of a Value with `..`*: 19-23, 19-24, 19-25 and its error | 2·S3.6–S3.8 |
| pp. 369–370 | *Adding Conditionals with Match Guards*: 19-26; no exhaustiveness for guards; only in `match`; 19-27 fixes shadowing; 19-28 precedence with `|` | 2·S4 |
| pp. 370–371 | *Using @ Bindings*: 19-29; the range-only and name-only arms | 2·S5 |
| p. 371 | *Summary* | 1·S5, 2·S6 |

**Left out:** the reference to the coin-sorting machine example (p. 355); the URL in E0005's note, which is shown but not read; the source's closing sentence about the next chapter.

## Appendix F: Device ledger

**Grepped before writing** (`products/*/OUTLINE.md`, `products/*/part*/OUTLINE.md`): the locksmith's world, key blanks and keyways (*Proving Programs*, *Not a Computer*); calipers (*Carry It With You*, *A Frame for Every Call* and others); a die-cut sheet (*Pressed for Good*); the coin-sorting track (*Every Case Covered*), which the shelves and seesaw of 2·S4-1 must not resemble; "socket" appears in many outlines as a word, but not as a pattern plate. None of the devices below matches an earlier signature device.

**Part 1:**
- S0-1: four familiar lines with one piece of each lifted and outlined.
- S0-2: a new cricket ball turning, the title in its gold maker's stamp; a keeper's glove closing round it.
- S1-1: **`bevelAlpha`**, the template (recurring) introduced: a raised plate with an engraved and an open socket.
- S2-1: a tile coming down the arms; a `None` that falls out of the card into the message.
- S2-2: one socket splitting into three.
- S2-3: two silhouettes that don't line up, dropped onto the message's underlines.
- S2-4: paint swatches; **`lut`**, the slide graded purple.
- S2-5: two flags for two `age`s; the scope's top edge sliding up to the `&&`; an edition label flipped.
- S2-6: bowler, pitch and keeper's gloves; **`rainFall`**, rain stops play and the covers come on when the sender is gone.
- S2-7: items stamped with an index and cracked into pairs.
- S2-8: a reference shell peeled off at the parameter's outer frame.
- S2-9: **Matter.js magnetism**, six patterns pulled out of six lines into one cluster.
- S3-1: **`contrast`** on chips that were never quite the same grey; a scorebook's *ball* and *wicket* columns.
- S3-2: three slots that admit chips by colour.
- S3-3: a `None` tile with nothing to give the socket (pause).
- S3-4: a cursor that steps over the `else` block, or leaves the function through it; a hollow `{x}`.
- S3-5: the cursor never entering the block (callback to S3-4); a one-arm match folding into a `let`.
- S4-1: the broken `i32` number line, red outside the sockets, labelled in the message's words.
- S4-2: **T07** focus pull between the inner and outer `y` (pause).
- S4-3: **`tint`**, the match's scope draining away.
- S4-4: two sockets joined under one rim.
- S4-5: **`waves`**, a range as one band; the written-out `|` version running off the slide.
- S4-6: a backwards band folding to nothing; string tiles with nowhere to settle; an open-ended band.
- S4-7: **K01** fills, one bare cell at 100 (pause).
- S5-1: the opening's lines with their patterns filled white or black (callbacks to S0-1, S3-1).
- S5-2: the keeper's gloves closed round `x` and `5` (callback to S0-2); stumps that a `None` passes without touching (callback to S3-3).

**Part 2:**
- S0-1: values as nested frames; the template (recurring) taking the point apart.
- S0-2: the title written across a scorebook's columns.
- S1-1: a cabinet with drawers; numbers dropping through field names into variables.
- S1-2: **`translate`**, a ghost copy slid onto itself so the doubled names fuse.
- S1-3: **D03** territory, computed by running the match.
- S1-4: the origin's cell changing colour when two arms swap (callback to S1-3; pause).
- S2-1: definitions and patterns as paired bracket outlines.
- S2-2: connectors from the message's `---` to its `^`, one left hanging.
- S2-3: **D01** layout morph, tree to nested circles; brackets on the rims.
- S2-4: value set under pattern, bracket for bracket; numbers rising into names.
- S3-1: a socket with no floor; a warning flag on a named parameter.
- S3-2: two dials checked for presence, not value.
- S3-3: **`lines`**, ignored sockets ruled over.
- S3-4: two warning bells, one stilled by the underscore.
- S3-5: **Rapier dented-versus-intact**, `_s` and `_` (pause).
- S3-6: **`fisheye`** on the one field asked for.
- S3-7: **`scale`**, the `..` band stretched sideways.
- S3-8: **`zigzag`**, a socket that can't settle.
- S4-1: **Matter.js seesaw retry**, a guard on a plank.
- S4-2: guarded arms' shadows drawn dashed; a red half the compiler can't see covered.
- S4-3: a wall round the match; a thread out to the outer `y`; two rods compared.
- S4-4: a bracket under the whole or-pattern with the guard hanging from it (pause).
- S5-1: a range drawn as a gate; **`lightTrail`** from the gate into `id`.
- S5-2: the pitch map and the scorebook (callback to S0-2).
- S6-1: the closing arm built along the opening's nested value (callback to S0-1).
- S6-2: the scorebook closed; the scorer's table in the pavilion.

**Words to listen for when voicing:** `a` as a name (may become the article); "underscore s" (may run together as "underscores"); "u8"; "recv" (write "receive" in the script if the voice reads "reck-v"); "Hsv" and "Rgb" (letters); "dot dot equals"; "and-and"; "id" (must be "eye dee", not "id" as in Freud); "zero, seven" read as a point; "two fifty-five"; "customised". Answers never open with a bare "No." (the voice has read it as "Number"); they open "It doesn't" or "It prints no".
